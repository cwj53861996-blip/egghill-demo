/* Local CRUD store shared by the digital-human gallery, editor and workspace. */
(function () {
  'use strict';
  var STORAGE_KEY = 'egghill-digital-humans-v1';
  var memoryValue = null;

  var seed = {
    id: 'dh-luna',
    workspaceId: 'dh-luna',
    name: '露娜',
    bio: '银发、黑礼帽与暗红玫瑰，适合演绎暗黑童话、哥特流行和有故事感的舞台作品。',
    style: '清冷叙事',
    gender: '女',
    customGender: '',
    traits: ['清冷少女音', '哥特流行', '舞台叙事'],
    persona: '外表安静疏离，熟悉之后会分享天马行空的童话故事。唱歌时情绪细腻，擅长把歌词唱成有画面的独白。',
    skill: '流行演唱、叙事歌曲、舞台表演',
    preferences: '喜欢旧剧场、雨夜、古典乐器和收藏蝴蝶标本；偏爱暗红、墨绿与月光白。',
    taboos: '不演绎低俗、暴力或伤害他人的内容。',
    expression: '语速偏慢，句子简短，偶尔用诗意比喻。',
    worldType: '自定义世界',
    worldTime: '永夜之前',
    worldPlace: '暮色剧场',
    worldName: '暮色剧场',
    worldRules: '每逢满月，舞台会替角色说出藏在心底的故事。',
    worldCulture: '以音乐和童话记录记忆。',
    worldTone: '复古、神秘、克制、浪漫。',
    avatar: '/home-content/assets/digital-human-luna-avatar.png',
    portrait: '/home-content/assets/digital-human-luna.png',
    threeView: '/home-content/assets/digital-human-hero.png',
    contentTone: '哥特人偶 · 舞台歌手',
    createdAt: '2026-12-16T08:00:00.000Z',
    updatedAt: '2026-12-16T08:00:00.000Z',
    seeded: true
  };

  var dafeiyuSeed = {
    id: 'dh-dafeiyu',
    workspaceId: 'dh-dafeiyu',
    name: '大肥鱼',
    bio: '住在珊瑚泡泡湾的橘红色小肥鱼，圆滚滚、软乎乎，喜欢吐泡泡、听轻音乐和陪人聊天。',
    style: '海洋软萌',
    gender: '其他',
    customGender: '',
    traits: ['圆滚滚', '软萌治愈', '泡泡音'],
    persona: '慢热但亲近人，开心时头顶会冒出一串小泡泡。说话软糯，喜欢用海洋里的小发现安慰朋友。',
    skill: '治愈陪伴、轻快旁白、儿童故事、气泡音角色演绎',
    preferences: '喜欢海盐汽水、奶油泡芙、晴天和会发光的贝壳；偏爱橘色、奶油白与海盐蓝。',
    dislikes: '不喜欢太吵的环境和急急忙忙的对话。',
    taboos: '不传播焦虑、伤害或不适龄的内容。',
    expression: '语速偏慢，尾音软软的，常用“咕噜噜”和“泡泡”表达心情。',
    worldType: '幻想世界',
    worldTime: '永不退潮的午后',
    worldPlace: '珊瑚泡泡湾',
    worldName: '珊瑚泡泡湾',
    worldRules: '情绪越开心，头顶的泡泡就越大；把愿望装进泡泡，潮水会替它带回回声。',
    worldCulture: '这里的居民用泡泡保存歌声，也用水草写信。',
    worldTone: '明亮、松弛、软萌、治愈。',
    avatar: '/home-content/assets/digital-human-dafeiyu-widget.svg',
    portrait: '/home-content/assets/digital-human-dafeiyu-widget.svg',
    threeView: '/home-content/assets/digital-human-dafeiyu-threeview.svg',
    widgetSprite: '/home-content/assets/digital-human-dafeiyu-widget.svg',
    contentTone: '海洋软萌 · 治愈陪伴',
    createdAt: '2026-12-18T04:00:00.000Z',
    updatedAt: '2026-12-18T04:00:00.000Z',
    seeded: true
  };

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function readRaw() {
    var raw;
    try { raw = window.localStorage.getItem(STORAGE_KEY); } catch (error) { raw = memoryValue; }
    if (raw === null || typeof raw === 'undefined') {
      var initial = [clone(dafeiyuSeed), clone(seed)];
      writeRaw(initial);
      return initial;
    }
    try {
      var parsed = JSON.parse(raw);
      var list = Array.isArray(parsed) ? parsed.filter(function (item) { return item && item.id; }) : [];
      if (!list.some(function (item) { return item.id === dafeiyuSeed.id; })) {
        list.unshift(clone(dafeiyuSeed));
        writeRaw(list);
      }
      return list;
    } catch (error) {
      return [];
    }
  }

  function writeRaw(list) {
    var serialized = JSON.stringify(list);
    memoryValue = serialized;
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
      return true;
    } catch (error) {
      return false;
    }
  }

  function emitChange(type, record) {
    try {
      window.dispatchEvent(new CustomEvent('egghill:humans-changed', { detail: { type: type, human: record ? clone(record) : null } }));
    } catch (error) {}
  }

  function normalize(input) {
    var now = new Date().toISOString();
    var source = input || {};
    var id = String(source.id || ('dh-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6)));
    var name = String(source.name || '未命名数字人').trim().slice(0, 30) || '未命名数字人';
    var style = String(source.style || '自然表达').trim();
    var worldType = String(source.worldType || '现实世界').trim();
    return {
      id: id,
      workspaceId: id,
      name: name,
      bio: String(source.bio || ''),
      style: style,
      gender: String(source.gender || ''),
      customGender: String(source.customGender || ''),
      traits: Array.isArray(source.traits) ? source.traits.map(String).slice(0, 8) : [],
      persona: String(source.persona || ''),
      skill: String(source.skill || ''),
      preferences: String(source.preferences || ''),
      dislikes: String(source.dislikes || ''),
      taboos: String(source.taboos || ''),
      expression: String(source.expression || ''),
      worldType: worldType,
      worldTime: String(source.worldTime || ''),
      worldPlace: String(source.worldPlace || ''),
      worldName: String(source.worldName || ''),
      worldRules: String(source.worldRules || ''),
      worldCulture: String(source.worldCulture || ''),
      worldTone: String(source.worldTone || ''),
      avatar: String(source.avatar || '/home-content/assets/digital-human-placeholder.svg'),
      portrait: String(source.portrait || source.avatar || '/home-content/assets/digital-human-placeholder.svg'),
      threeView: String(source.threeView || ''),
      widgetSprite: String(source.widgetSprite || ''),
      contentTone: String(source.contentTone || ''),
      createdAt: source.createdAt || now,
      updatedAt: source.updatedAt || now,
      seeded: Boolean(source.seeded)
    };
  }

  function list() {
    return clone(readRaw());
  }

  function get(id) {
    var found = readRaw().find(function (item) { return item.id === id || item.workspaceId === id; });
    return found ? clone(found) : null;
  }

  function create(data) {
    var all = readRaw();
    var record = normalize(data);
    var exists = all.some(function (item) { return item.id === record.id; });
    if (exists) record.id = 'dh-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6);
    record.workspaceId = record.id;
    record.updatedAt = new Date().toISOString();
    all.unshift(record);
    if (!writeRaw(all)) return null;
    emitChange('create', record);
    return clone(record);
  }

  function update(id, data) {
    var all = readRaw();
    var index = all.findIndex(function (item) { return item.id === id || item.workspaceId === id; });
    if (index === -1) return null;
    var previous = all[index];
    var merged = normalize(Object.assign({}, previous, data, {
      id: previous.id,
      workspaceId: previous.workspaceId || previous.id,
      createdAt: previous.createdAt,
      updatedAt: new Date().toISOString()
    }));
    merged.workspaceId = previous.workspaceId || previous.id;
    merged.seeded = Boolean(previous.seeded);
    all[index] = merged;
    if (!writeRaw(all)) return null;
    emitChange('update', merged);
    return clone(merged);
  }

  function remove(id) {
    var all = readRaw();
    var index = all.findIndex(function (item) { return item.id === id || item.workspaceId === id; });
    if (index === -1) return false;
    var removed = all[index];
    all.splice(index, 1);
    if (!writeRaw(all)) return false;
    emitChange('remove', removed);
    return true;
  }

  function reorder(orderedIds) {
    var all = readRaw();
    var rank = {};
    (orderedIds || []).forEach(function (id, index) { rank[id] = index; });
    all.sort(function (a, b) {
      var ar = Object.prototype.hasOwnProperty.call(rank, a.id) ? rank[a.id] : Number.MAX_SAFE_INTEGER;
      var br = Object.prototype.hasOwnProperty.call(rank, b.id) ? rank[b.id] : Number.MAX_SAFE_INTEGER;
      return ar - br;
    });
    if (!writeRaw(all)) return false;
    emitChange('reorder', null);
    return true;
  }

  window.EgghillHumans = {
    storageKey: STORAGE_KEY,
    list: list,
    get: get,
    create: create,
    update: update,
    remove: remove,
    reorder: reorder
  };
})();
