/**
 * AI 母带（本地）实时处理 Worklet
 *
 * 在 AudioWorkletGlobalScope 里不能用 import()，所以 wasm 二进制由主线程
 * fetch 后通过 processorOptions.wasmBinary 传进来，这里用 WebAssembly.instantiate
 * 手动实例化（与引擎 ui-preview 的写法一致）。
 *
 * 一次实例 = 一条 SignalChain：Gain → ParametricEQ → Compressor → TruePeakLimiter → LoudnessMeter。
 */
function asArrayBuffer(value) {
  if (value instanceof ArrayBuffer)
    return value
  if (ArrayBuffer.isView(value))
    return value.buffer.slice(value.byteOffset, value.byteOffset + value.byteLength)
  return null
}

function createMasteringWasmRuntime() {
  const runtime = {
    memory: null,
    HEAPU8: null,
    HEAPU32: null,
    HEAPF32: null,
    refreshViews() {
      const buffer = runtime.memory.buffer
      runtime.HEAPU8 = new Uint8Array(buffer)
      runtime.HEAPU32 = new Uint32Array(buffer)
      runtime.HEAPF32 = new Float32Array(buffer)
    },
    resizeHeap(requestedSize) {
      const pageSize = 65536
      const oldSize = runtime.memory.buffer.byteLength
      if (requestedSize <= oldSize)
        return 1
      const pages = Math.ceil(requestedSize / pageSize) - (oldSize / pageSize)
      try {
        runtime.memory.grow(pages)
        runtime.refreshViews()
        return 1
      }
      catch {
        return 0
      }
    },
  }

  const abort = reason => {
    throw new Error(String(reason || 'WASM abort'))
  }
  const rawImports = {
    __assert_fail: () => abort('__assert_fail'),
    __cxa_throw: () => abort('__cxa_throw'),
    _abort_js: () => abort('_abort_js'),
    emscripten_resize_heap: requestedSize => runtime.resizeHeap(requestedSize >>> 0),
    fd_close: () => 0,
    fd_seek: () => 0,
    fd_write: () => 0,
  }
  // 不同 Emscripten 版本会带不同的 env import（invoke_*、setjmp 之类），
  // 未登记的按空实现兜底，避免实例化直接失败；真正用到的 resize/abort 已在上面显式实现。
  const imports = new Proxy(rawImports, {
    get(target, prop) {
      if (prop in target)
        return target[prop]
      if (typeof prop === 'symbol')
        return undefined
      const stub = () => 0
      target[prop] = stub
      return stub
    },
  })

  return { runtime, importObject: { env: imports, wasi_snapshot_preview1: imports } }
}

async function instantiateMasteringWasm(wasmBinary) {
  const binary = asArrayBuffer(wasmBinary)
  if (!binary || binary.byteLength === 0)
    throw new Error('WASM binary was not provided by the main thread')

  const { runtime, importObject } = createMasteringWasmRuntime()
  const { instance } = await WebAssembly.instantiate(binary, importObject)
  const exports = instance.exports
  if (!exports.memory || typeof exports.malloc !== 'function')
    throw new Error('WASM module is missing memory or malloc exports')

  runtime.memory = exports.memory
  runtime.refreshViews()
  if (typeof exports.emscripten_stack_init === 'function')
    exports.emscripten_stack_init()
  if (typeof exports.__wasm_call_ctors === 'function')
    exports.__wasm_call_ctors()

  return {
    exports,
    memory: exports.memory,
    HEAPU32: runtime.HEAPU32,
    HEAPF32: runtime.HEAPF32,
    refreshViews() {
      runtime.refreshViews()
      this.HEAPU32 = runtime.HEAPU32
      this.HEAPF32 = runtime.HEAPF32
    },
    _malloc: bytes => exports.malloc(bytes),
    _free: pointer => exports.free(pointer),
  }
}

const EQ_TYPE_INDEX = { lowPass: 0, highPass: 1, peaking: 2, lowShelf: 3, highShelf: 4 }

const DEFAULT_PARAMS = {
  gainDb: 0,
  eqEnabled: false,
  eqType: 'peaking',
  eqFrequencyHz: 1000,
  eqGainDecibels: 0,
  eqQ: 0.707,
  eqSlope: 1,
  compEnabled: false,
  compDetector: 'rms',
  compThresholdDecibels: -18,
  compRatio: 2,
  compAttackMilliseconds: 10,
  compReleaseMilliseconds: 100,
  compMakeupGainDecibels: 0,
  compKneeDecibels: 6,
  limiterEnabled: false,
  limiterCeilingDecibels: -1,
  limiterLookaheadMilliseconds: 5,
  limiterReleaseMilliseconds: 100,
}

function num(value, fallback) {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

class MasteringChainProcessor extends AudioWorkletProcessor {
  constructor(options) {
    super()
    this.module = null
    this.handle = 0
    this.bufferPointer = 0
    this.channelPointers = 0
    this.loudnessPointer = 0
    this.channelCount = options.processorOptions?.channelCount || 2
    this.frameCapacity = options.processorOptions?.maxBlockSize || 2048
    this.totalFrames = num(options.processorOptions?.totalFrames, 0)
    this.reportEveryFrames = Math.max(Math.round(sampleRate * 0.5), this.frameCapacity)
    this.sampleCursor = 0
    this.lastReportAt = 0
    this.ready = false
    this.failed = false
    this.initializing = false
    this.pending = { ...DEFAULT_PARAMS, ...(options.processorOptions?.parameters || {}) }
    this.port.onmessage = event => {
      const data = event.data || {}
      if (data.type === 'init-wasm')
        this.initialize(data.wasmBinary)
      else if (data.type === 'set-parameters') {
        this.pending = { ...DEFAULT_PARAMS, ...(data.parameters || {}) }
        if (this.ready)
          this.applyParameters()
      }
    }
    this.initialize(options.processorOptions?.wasmBinary)
  }

  reportFailure(message) {
    if (this.failed)
      return
    this.ready = false
    this.failed = true
    this.port.postMessage({ type: 'error', message: String(message) })
  }

  expectOk(status, operation) {
    if (status === 0)
      return true
    this.reportFailure(`${operation} failed (status ${status})`)
    return false
  }

  bindExports(exports) {
    this.createFunction = () => exports.mastering_wasm_chain_create()
    this.prepareFunction = (handle, sampleRateHz, maximumBlockSize, channelCount) =>
      exports.mastering_wasm_chain_prepare(handle, sampleRateHz, maximumBlockSize, channelCount)
    this.setGainFunction = (handle, gainDb) =>
      exports.mastering_wasm_chain_set_gain_db(handle, gainDb)
    this.setEqFunction = (handle, enabled, filterType, frequencyHz, gainDb, q, slope) =>
      exports.mastering_wasm_chain_set_eq_ex
        ? exports.mastering_wasm_chain_set_eq_ex(handle, enabled, filterType, frequencyHz, gainDb, q, slope)
        : exports.mastering_wasm_chain_set_eq(handle, enabled, frequencyHz, gainDb, q)
    this.setCompressorFunction = (handle, enabled, detector, thresholdDb, ratio,
      attackMs, releaseMs, makeupDb, kneeDb) =>
      exports.mastering_wasm_chain_set_compressor_ex
        ? exports.mastering_wasm_chain_set_compressor_ex(handle, enabled, detector, thresholdDb,
          ratio, attackMs, releaseMs, makeupDb, kneeDb)
        : exports.mastering_wasm_chain_set_compressor(handle, enabled, thresholdDb,
          ratio, attackMs, releaseMs, makeupDb)
    this.setLimiterFunction = (handle, enabled, ceilingDb, lookaheadMs, releaseMs) =>
      exports.mastering_wasm_chain_set_limiter(handle, enabled, ceilingDb, lookaheadMs, releaseMs)
    this.processFunction = (handle, channels, frameCount, channelCount, startSample, bypass) =>
      exports.mastering_wasm_chain_process_planar(handle, channels, frameCount,
        channelCount, startSample, bypass)
    this.loudnessFunction = exports.mastering_wasm_chain_get_loudness || null
  }

  async initialize(wasmBinary) {
    if (this.ready || this.failed || this.initializing)
      return
    this.initializing = true
    try {
      this.module = await instantiateMasteringWasm(wasmBinary)
      this.bindExports(this.module.exports)
      this.handle = this.createFunction()
      if (!this.handle || this.channelCount < 1 || this.channelCount > 2)
        throw new Error('WASM mastering chain creation failed')

      this.bufferPointer = this.module._malloc(this.channelCount * this.frameCapacity * 4)
      this.channelPointers = this.module._malloc(this.channelCount * 4)
      this.loudnessPointer = this.module._malloc(4)
      this.module.refreshViews()
      if (!this.bufferPointer || !this.channelPointers || !this.loudnessPointer)
        throw new Error('WASM mastering chain buffer allocation failed')
      const pointers = this.module.HEAPU32
      const pointerOffset = this.channelPointers >> 2
      for (let channel = 0; channel < this.channelCount; channel += 1)
        pointers[pointerOffset + channel] = this.bufferPointer + channel * this.frameCapacity * 4

      if (!this.expectOk(this.prepareFunction(this.handle, sampleRate,
        this.frameCapacity, this.channelCount), 'WASM chain prepare'))
        return
      this.ready = true
      this.applyParameters()
      if (!this.failed)
        this.port.postMessage({ type: 'ready', hasLoudness: !!this.loudnessFunction })
    }
    catch (error) {
      this.reportFailure(error instanceof Error ? error.message : error)
    }
    finally {
      this.initializing = false
    }
  }

  applyParameters() {
    if (this.failed)
      return
    const p = this.pending
    const eqType = EQ_TYPE_INDEX[p.eqType] ?? 2
    this.expectOk(this.setGainFunction(this.handle, num(p.gainDb, 0)), 'WASM gain update')
      && this.expectOk(this.setEqFunction(this.handle, p.eqEnabled ? 1 : 0, eqType,
        num(p.eqFrequencyHz, 1000), num(p.eqGainDecibels, 0), num(p.eqQ, 0.707),
        num(p.eqSlope, 1)), 'WASM EQ update')
      && this.expectOk(this.setCompressorFunction(this.handle, p.compEnabled ? 1 : 0,
        p.compDetector === 'peak' ? 0 : 1, num(p.compThresholdDecibels, -18),
        num(p.compRatio, 2), num(p.compAttackMilliseconds, 10),
        num(p.compReleaseMilliseconds, 100), num(p.compMakeupGainDecibels, 0),
        num(p.compKneeDecibels, 6)), 'WASM compressor update')
      && this.expectOk(this.setLimiterFunction(this.handle, p.limiterEnabled ? 1 : 0,
        num(p.limiterCeilingDecibels, -1), num(p.limiterLookaheadMilliseconds, 5),
        num(p.limiterReleaseMilliseconds, 100)), 'WASM limiter update')
  }

  readLoudness() {
    if (!this.loudnessFunction || !this.loudnessPointer)
      return null
    if (this.loudnessFunction(this.handle, this.loudnessPointer, 0, 0) !== 0)
      return null
    const value = this.module.HEAPF32[this.loudnessPointer >> 2]
    return Number.isFinite(value) ? value : null
  }

  copyThrough(input, output, frameCount) {
    for (let channel = 0; channel < output.length; channel += 1) {
      const source = input[channel] || input[0]
      if (source)
        output[channel].set(source.subarray(0, frameCount))
      else
        output[channel].fill(0)
    }
  }

  process(inputs, outputs) {
    const input = inputs[0]
    const output = outputs[0]
    if (!input || input.length === 0 || !output || output.length === 0)
      return true
    const frameCount = output[0].length
    if (!this.ready || this.failed || frameCount > this.frameCapacity) {
      this.copyThrough(input, output, frameCount)
      return true
    }

    if (this.module.HEAPF32.buffer !== this.module.memory.buffer)
      this.module.refreshViews()

    const memory = this.module.HEAPF32
    for (let channel = 0; channel < this.channelCount; channel += 1) {
      const source = input[channel] || input[0]
      const offset = (this.bufferPointer >> 2) + channel * this.frameCapacity
      if (source)
        memory.set(source.subarray(0, frameCount), offset)
      else
        memory.fill(0, offset, offset + frameCount)
    }
    if (!this.expectOk(this.processFunction(this.handle, this.channelPointers, frameCount,
      this.channelCount, this.sampleCursor, 0), 'WASM chain process')) {
      this.copyThrough(input, output, frameCount)
      return true
    }
    for (let channel = 0; channel < output.length; channel += 1) {
      const sourceOffset = (this.bufferPointer >> 2)
        + Math.min(channel, this.channelCount - 1) * this.frameCapacity
      output[channel].set(memory.subarray(sourceOffset, sourceOffset + frameCount))
    }
    this.sampleCursor += frameCount

    // 离线渲染（给了 totalFrames）只在结尾回报一次；实时试听按 0.5s 节流回报，供 UI 显示当前响度
    const reachedEnd = this.totalFrames > 0 && this.sampleCursor >= this.totalFrames
    if (reachedEnd || this.sampleCursor - this.lastReportAt >= this.reportEveryFrames) {
      this.lastReportAt = this.sampleCursor
      const integrated = this.readLoudness()
      if (integrated !== null)
        this.port.postMessage({ type: 'loudness', integrated, done: reachedEnd })
    }
    return true
  }
}

registerProcessor('mastering-chain-local', MasteringChainProcessor)
