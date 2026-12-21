/* Egghill AI Creation Studio — high-fidelity 汽水-style workspace clone for /workspace/default */
(function () {
  'use strict';
  var STUDIO_ID = 'eggSodaStudio';
  var TRACKS = [
    { id: 't1', title: '书页上的日光浴', artist: '香水有毒', tags: ['轻松', '爵士'], cover: '/home-content/assets/soda/cover-1.jpg' },
    { id: 't2', title: '一班地铁错身', artist: '陈安可 & 纪劼', tags: ['怀念', '伤感', '爵士'], cover: '/home-content/assets/soda/cover-2.jpg' },
    { id: 't3', title: '秋天是个大果盘', artist: '静好', tags: ['温馨', '快乐', '儿童'], cover: '/home-content/assets/soda/cover-3.jpg' },
    { id: 't4', title: '晚班的面包店', artist: '屿辰', tags: ['温馨', '怀念', '爵士'], cover: '/home-content/assets/soda/cover-4.jpg' },
    { id: 't5', title: '醒来的每一秒', artist: '小雨', tags: ['轻松', 'R&B/灵魂乐'], cover: '/home-content/assets/soda/cover-5.jpg' },
    { id: 't6', title: '热血破风', artist: '朝章', tags: ['励志', '摇滚'], cover: '/home-content/assets/soda/cover-6.jpg' },
    { id: 't7', title: 'OUT OF GREY', artist: 'Superb Studio', tags: ['励志', '怀念', '电子/舞曲'], cover: '/home-content/assets/soda/cover-7.jpg' },
    { id: 't8', title: '数数拍拍乐', artist: '咕唧大懒橙', tags: ['活泼', '快乐', '儿童'], cover: '/home-content/assets/soda/cover-8.jpg' },
    { id: 't9', title: '孟婆嫌我烦', artist: '楠波', tags: ['励志', '嘻哈/说唱'], cover: '/home-content/assets/soda/cover-9.jpg' }
  ];
  var CREATIONS_KEY = 'egghill-workspace-creations-v1';
  var WORKSPACE_TABS_KEY = 'egghill-workspace-tabs-v1';
  var CHAT_STORE_KEY = 'egghill-workspace-chats-v1';
  var WORK_LAYOUT_KEY = 'egghill-workspace-media-layout-v1';
  var HUMAN_MASCOT_POSITIONS_KEY = 'egghill-workspace-mascot-positions-v1';
  var MUSIC_WORK_ASSETS_KEY = 'egghill-music-work-assets-v1';
  var ROUTE_HUMANS = {
    'dh-luna': { id: 'dh-luna', name: '露娜', avatar: '/home-content/assets/digital-human-luna-avatar.png' }
  };
  var WORKSPACE_TOOLS = [
    { id: 'aiMaster', title: 'AI 母带', icon: 'sliders', tone: 'lime', action: '开始母带处理', preview: 'master', meta: 'WAV · 44.1 kHz · 立体声', description: '自动修正响度、动态与频段平衡，让作品更接近发行质感。', controls: [
      { label: '母带风格', type: 'select', options: ['智能推荐', '流行通透', '温暖人声', '现场动态'], value: '智能推荐' },
      { label: '目标响度', type: 'select', options: ['-14 LUFS', '-11 LUFS', '-9 LUFS'], value: '-14 LUFS' },
      { label: '清晰度', type: 'range', value: 62 }, { label: '低频厚度', type: 'range', value: 48 }, { label: '动态范围', type: 'range', value: 35 }
    ] },
    { id: 'videoTrim', title: '视频裁剪', icon: 'scissors', tone: 'cyan', action: '应用裁剪', preview: 'video', meta: 'MP4 · 1920×1080 · 00:30', description: '截取精彩片段，自由设置起止时间和画面比例。', controls: [
      { label: '画面比例', type: 'select', options: ['原始比例', '16:9 横屏', '9:16 竖屏', '1:1 方形'], value: '16:9 横屏' },
      { label: '开始时间', type: 'text', value: '00:00', placeholder: '00:00' }, { label: '结束时间', type: 'text', value: '00:15', placeholder: '00:15' },
      { label: '裁剪精度', type: 'select', options: ['智能关键帧', '逐帧精确'], value: '智能关键帧' }
    ] },
    { id: 'audioSeparation', title: '音频分离', icon: 'layers', tone: 'violet', action: '开始分离', preview: 'stems', meta: 'MP3 · 03:42 · 立体声', description: '把歌曲拆成人声、鼓、贝斯和伴奏，便于重新编曲或翻唱。', controls: [
      { label: '分离模型', type: 'select', options: ['高质量 · 推荐', '极速', '保留更多和声'], value: '高质量 · 推荐' },
      { label: '导出音轨', type: 'select', options: ['人声 + 伴奏', '四轨完整分离', '纯人声'], value: '四轨完整分离' }, { label: '去混响强度', type: 'range', value: 38 }
    ] },
    { id: 'superResolution', title: '视频超分', icon: 'maximize', tone: 'blue', action: '开始超分', preview: 'video', meta: 'MP4 · 1280×720 · 00:18', description: '重建低清视频的纹理与边缘细节，提升至 4K 或 8K。', controls: [
      { label: '输出分辨率', type: 'select', options: ['2K', '4K · 推荐', '8K'], value: '4K · 推荐' },
      { label: '细节修复', type: 'range', value: 70 }, { label: '降噪强度', type: 'range', value: 25 }
    ] },
    { id: 'pitchSpeed', title: '变调变速', icon: 'music', tone: 'teal', action: '生成新版本', preview: 'wave', meta: 'WAV · 02:56 · 人声轨道', description: '独立调整音高与速度，尽量保持自然音色与节奏细节。', controls: [
      { label: '变调', type: 'select', options: ['-3 半音', '-2 半音', '-1 半音', '原调', '+1 半音', '+2 半音', '+3 半音'], value: '原调' },
      { label: '速度', type: 'range', value: 35 }, { label: '保持伴奏同步', type: 'select', options: ['开启', '关闭'], value: '开启' }
    ] },
    { id: 'oneClickMv', title: '一键 MV', icon: 'video', tone: 'violet', action: '生成 MV', preview: 'video', meta: '歌曲 · 03:28 · 自动分镜', description: '根据歌曲情绪自动安排镜头、转场和节奏卡点。', controls: [
      { label: '视觉风格', type: 'select', options: ['电影叙事', '清新日系', '复古胶片', '霓虹夜景'], value: '电影叙事' },
      { label: '画面比例', type: 'select', options: ['16:9', '9:16', '1:1'], value: '16:9' }, { label: '镜头密度', type: 'range', value: 54 }
    ] },
    { id: 'voiceClone', title: '声音克隆', icon: 'mic', tone: 'rose', action: '创建专属音色', preview: 'wave', meta: '参考音频 · 00:24 · 清晰人声', description: '使用一段干净人声创建专属音色，并用于演唱或对白。', controls: [
      { label: '音色类型', type: 'select', options: ['通用角色', '歌唱音色', '旁白'], value: '通用角色' },
      { label: '试听文本', type: 'textarea', value: '晚风翻开故事的下一页，我们把没说完的话唱成歌。' }
    ] },
    { id: 'smartLyrics', title: '智能写词', icon: 'sparkles', tone: 'gold', action: '生成歌词', preview: 'text', meta: '流行 · 押韵 · 两段主歌 + 副歌', description: '描述主题与画面，自动整理段落、韵脚和可演唱的句子。', controls: [
      { label: '歌词主题', type: 'text', value: '夏夜海边的重逢', placeholder: '输入主题' },
      { label: '音乐风格', type: 'select', options: ['流行', '民谣', '说唱', 'R&B', '国风'], value: '流行' },
      { label: '补充要求', type: 'textarea', value: '克制、有画面感，副歌便于记忆。' }
    ] },
    { id: 'styleArrange', title: '风格编曲', icon: 'editor', tone: 'lime', action: '生成编曲', preview: 'stems', meta: '旋律草稿 · 00:32 · C 大调', description: '保留旋律，为作品匹配完整的乐器层次与节奏气质。', controls: [
      { label: '编曲风格', type: 'select', options: ['轻快电子', '温暖民谣', '复古爵士', '电影管弦'], value: '轻快电子' },
      { label: '主奏乐器', type: 'select', options: ['电钢琴', '木吉他', '合成器', '弦乐'], value: '电钢琴' }, { label: '律动强度', type: 'range', value: 58 }
    ] },
    { id: 'aiCover', title: 'AI 翻唱', icon: 'mic', tone: 'pink', action: '生成翻唱', preview: 'wave', meta: '原曲 · 03:24 · 保留旋律与节奏', description: '保留原曲旋律与节奏，选择数字人或音色重新演绎。', controls: [
      { label: '演唱音色', type: 'select', options: ['露娜 · 清冷少女音', '晨星 · 清澈流行', '磁性男声', '温柔女声'], value: '露娜 · 清冷少女音' },
      { label: '演唱风格', type: 'select', options: ['忠于原曲', '抒情慢板', '现场乐队', '梦幻电子'], value: '忠于原曲' }, { label: '人声细节', type: 'range', value: 52 }
    ] }
  ];
  var AGENT_MODELS = [
    { id: 'egghill-image-2', category: 'image', name: 'Egghill Image 2.0', icon: 'sparkles', tone: 'lime', badges: [{ text: 'New', tone: 'new' }, { text: 'Best', tone: 'best' }], description: '文字理解更准确，海报、封面与角色设定一并完成' },
    { id: 'seedream-4', category: 'image', name: 'Seedream 4.0', icon: 'grid', tone: 'cyan', badges: [{ text: 'New', tone: 'new' }], description: '高细节写实与多图一致性，适合角色和商品视觉' },
    { id: 'nano-banana-pro', category: 'image', name: 'Nano Banana Pro', icon: 'sliders', tone: 'violet', badges: [{ text: 'Best', tone: 'best' }], description: '精准局部编辑，保留人物身份与画面风格' },
    { id: 'flux-12-pro', category: 'image', name: 'Flux 1.2 Pro', icon: 'cube', tone: 'rose', badges: [], description: '电影级光影和真实质感，适合高质量主视觉' },
    { id: 'happywan', category: 'video', name: 'HappyWan', icon: 'sparkles', tone: 'violet', badges: [{ text: 'New', tone: 'new' }, { text: 'Best', tone: 'best' }, { text: '限时7折', tone: 'discount' }], description: '2.5 的效果，1/3 的价格，45 秒直出，70+ 参考' },
    { id: 'seedance-25', category: 'video', name: 'Seedance 2.5', icon: 'cube', tone: 'blue', badges: [{ text: 'Best', tone: 'best' }], description: '30 秒长镜头，精准控帧，工业级出品标准' },
    { id: 'kling-45', category: 'video', name: 'Kling 4.5', icon: 'sliders', tone: 'cyan', badges: [{ text: 'New', tone: 'new' }, { text: '限时7折', tone: 'discount' }], description: '45s 一镜到底，支持样片模式，大场面稳、小细节真' },
    { id: 'pixverse-v7', category: 'video', name: 'PixVerse V7', icon: 'grid', tone: 'amber', badges: [{ text: 'New', tone: 'new' }, { text: '限时7折', tone: 'discount' }], description: '60 秒生成 · 指令精确到 0.1 秒 · 高频率视觉改编' },
    { id: 'hailuo-25', category: 'video', name: 'Hailuo 2.5', icon: 'video', tone: 'rose', badges: [], description: '人物表演更自然，适合广告与剧情短片' },
    { id: 'egghill-music-2', category: 'audio', name: 'Egghill Music 2.0', icon: 'sparkles', tone: 'lime', badges: [{ text: 'New', tone: 'new' }, { text: 'Best', tone: 'best' }], description: '旋律、歌词与编曲协同生成，支持完整歌曲结构' },
    { id: 'suno-v6', category: 'audio', name: 'Suno V6', icon: 'mic', tone: 'violet', badges: [{ text: 'Best', tone: 'best' }], description: '人声自然细腻，适合流行、民谣与舞台感作品' },
    { id: 'mureka-v8', category: 'audio', name: 'Mureka V8', icon: 'chatList', tone: 'cyan', badges: [{ text: 'New', tone: 'new' }], description: '多语言演唱与风格控制更灵活，适合快速 Demo' },
    { id: 'udio-25', category: 'audio', name: 'Udio 2.5', icon: 'sliders', tone: 'amber', badges: [], description: '高保真音色和精细段落控制，适合进阶编曲' },
    { id: 'doubao-music', category: 'audio', name: 'Doubao Music', icon: 'mic', tone: 'rose', badges: [], description: '中文咬字清晰，适合短视频配乐与品牌歌曲' }
  ];

  var ICONS = {
    chatList: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h5M8 17h3"/>',
    home: '<path d="m3 11 9-8 9 8"/><path d="M5.5 10v10h13V10M9.5 20v-6h5v6"/>',
    grid: '<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>',
    archive: '<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M9.5 13h5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    panel: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16M15.5 9 12.5 12l3 3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    cube: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
    arrowUp: '<path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15-4.5-4.5L7 20"/>',
    imagePlus: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15-4.5-4.5L7 20"/><path d="M18 3v6M15 6h6"/>',
    upload: '<path d="M12 16V4M7 8l5-4 5 4M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8.5 21h7"/>',
    play: '<path d="M7 4.5v15l12-7.5-12-7.5Z" fill="currentColor" stroke="none"/>',
    pause: '<rect x="6.5" y="4.5" width="4" height="15" rx="1" fill="currentColor" stroke="none"/><rect x="13.5" y="4.5" width="4" height="15" rx="1" fill="currentColor" stroke="none"/>',
    fullscreen: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    exitFullscreen: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
    user: '<circle cx="12" cy="8" r="3.2"/><path d="M5 20c.8-3.6 3.4-5.4 7-5.4s6.2 1.8 7 5.4"/>',
    editor: '<path d="M6 4v16M12 4v16M18 4v16"/><circle cx="6" cy="10" r="1.9" fill="currentColor"/><circle cx="12" cy="15" r="1.9" fill="currentColor"/><circle cx="18" cy="8" r="1.9" fill="currentColor"/>',
    video: '<rect x="3" y="5" width="18" height="14" rx="4"/><path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none"/>',
    music: '<path d="M9 18V5l10-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
    chevronRight: '<path d="m9 5 7 7-7 7"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>',
    sliders: '<path d="M4 6h7M15 6h5M4 12h3M11 12h9M4 18h9M17 18h3"/><circle cx="13" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="15" cy="18" r="2"/>',
    scissors: '<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="m8 8 12 10M8 16 20 6"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    maximize: '<path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/>',
    sparkles: '<path d="m12 3 1.3 4.2L17.5 8.5l-4.2 1.3L12 14l-1.3-4.2-4.2-1.3 4.2-1.3L12 3ZM19 14l.7 2.3L22 17l-2.3.7L19 20l-.7-2.3L16 17l2.3-.7L19 14Z"/>',
    filter: '<path d="M4 5h16M7 12h10M10 19h4"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M6.2 8.2A7 7 0 0 1 18 6l2 3M17.8 15.8A7 7 0 0 1 6 18l-2-3"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
    share: '<circle cx="18" cy="5" r="2"/><circle cx="6" cy="12" r="2"/><circle cx="18" cy="19" r="2"/><path d="m8 11 8-5M8 13l8 5"/>',
    edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>',
    heart: '<path d="M20.8 4.8a5.2 5.2 0 0 0-7.4 0L12 6.2l-1.4-1.4a5.2 5.2 0 0 0-7.4 7.4L12 21l8.8-8.8a5.2 5.2 0 0 0 0-7.4Z"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5"/>'
  };
  function svg(name, size) {
    return '<svg viewBox="0 0 24 24" width="' + (size || 18) + '" height="' + (size || 18) + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>';
  }
  function esc(value) {
    return String(value || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function trackCardHtml(track) {
    var tags = track.tags.map(function (tag) { return '<span class="egg-soda-track__tag">' + esc(tag) + '</span>'; }).join('');
    return '<div class="egg-soda-track" data-track-id="' + track.id + '">' +
      '<div class="egg-soda-cover" role="button" tabindex="0" aria-label="播放 ' + esc(track.title) + '">' +
        '<img src="' + track.cover + '" alt="' + esc(track.title) + '" loading="lazy">' +
        '<span class="egg-soda-cover__mask"></span>' +
        '<button class="egg-soda-play" type="button" aria-label="播放">' + svg('play', 16) + '</button>' +
      '</div>' +
      '<button class="egg-soda-analyze" type="button">查看音乐解析</button>' +
      '<div class="egg-soda-track__title">' + esc(track.title) + '</div>' +
      '<div class="egg-soda-track__artist">' + esc(track.artist) + '</div>' +
      '<div class="egg-soda-track__tags">' + tags + '</div>' +
    '</div>';
  }

  var state = {
    tabs: [],
    creations: [],
    creationFilter: 'all',
    activeTabId: null,
    seq: 1,
    chats: null,
    chatModuleKey: 'home',
    workPrompts: null,
    workLayout: 'list',
    musicWorksFilter: 'all',
    musicWorkFavorites: {},
    musicWorkSavedAssets: {},
    selectedModels: { image: '', video: '', audio: '' },
    modelQuery: '',
    agentEnabled: true,
    profileTab: 'archive',
    humanMode: 'test',
    playingTrackId: null,
    trackPaused: false,
    trackProgress: 0,
    editorPlaying: false,
    editorProgress: 0,
    videoStyle: 0,
    videoScene: 0,
    chatWidth: 420,
    chatCollapsed: false,
    fullscreen: false,
    activePopover: null
  };
  var CHAT_MODULE_META = {
    home: { label: '图片助手', shortLabel: '图片', placeholder: '描述画面、风格与细节，让灵感成为图片', model: 'GT Image 2.6 flare', welcomeTitle: '想生成一张什么样的图片？', welcomeText: '描述画面、主体与氛围，让灵感变成看得见的作品' },
    video: { label: '视频助手', shortLabel: '视频', placeholder: '描述镜头、动作与氛围，开始创作视频', model: 'Seedance 2.0', welcomeTitle: '想拍一段什么样的画面？', welcomeText: '描述镜头、动作与节奏，把想法变成一段视频' },
    editor: { label: '音乐助手', shortLabel: '音乐', placeholder: '描述旋律、歌词与情绪，开始创作音乐', model: 'Suno V6', welcomeTitle: '今天想创作什么样的音乐？', welcomeText: '从一个想法开始，写下一首属于你的歌' },
    'profile-train': { label: '训练模式', shortLabel: '训', placeholder: '描述希望数字人学会的表达、声音或性格细节…', model: 'Egghill Agent', welcomeTitle: '一起完善数字人档案', welcomeText: '补充表达习惯、声音细节和性格设定，让它越来越像你期待的角色' },
    'profile-test': { label: '测试模式', shortLabel: '测', placeholder: '和数字人聊点什么，测试它的声音、性格与表达…', model: 'Egghill Agent', welcomeTitle: '测试你的数字人', welcomeText: '像和真实用户聊天一样，验证它是否理解并保持角色设定' }
  };
  function createChatModule() {
    return { activeHistoryId: null, histories: [], draft: '', attachments: [], previewOpen: false };
  }
  function createWorkPrompt() {
    return { draft: '', refs: [], previewOpen: false, busy: false, modelIndex: 0, quality: 'auto', resolution: '1K', format: 'JPEG', scale: '1x' };
  }
  var WORK_IMAGE_MODELS = ['GT Image 2.6 flare', 'Seedream 4.0', 'Nano Banana Pro'];
  function chatKeyForView(view) {
    if (view === 'video') return 'video';
    if (view === 'editor') return 'editor';
    if (view === 'home') return 'home';
    if (view === 'profile') return state.humanMode === 'train' ? 'profile-train' : 'profile-test';
    return '';
  }
  function loadChatStore() {
    var chats = { home: createChatModule(), video: createChatModule(), editor: createChatModule(), 'profile-train': createChatModule(), 'profile-test': createChatModule() };
    var saved = null;
    try { saved = JSON.parse(window.localStorage.getItem(CHAT_STORE_KEY) || 'null'); } catch (error) {}
    if (saved && typeof saved === 'object') {
      Object.keys(chats).forEach(function (key) {
        var source = saved[key];
        if (!source || typeof source !== 'object') return;
        var target = chats[key];
        target.draft = typeof source.draft === 'string' ? source.draft : '';
        target.attachments = Array.isArray(source.attachments) ? source.attachments.filter(function (item) { return item && item.name && item.kind !== 'human'; }).map(function (item) { return { name: String(item.name), kind: String(item.kind || 'image'), avatar: item.avatar || '' }; }) : [];
        target.histories = Array.isArray(source.histories) ? source.histories.slice(0, 30).map(function (item) {
          if (!item || typeof item !== 'object') return null;
          var messages = Array.isArray(item.messages) ? item.messages.filter(function (message) { return message && (message.role === 'user' || message.role === 'assistant'); }).map(function (message) {
            if (!message.loading) return { role: message.role, text: String(message.text || ''), actions: Array.isArray(message.actions) ? message.actions.slice() : [] };
            return { role: 'assistant', loading: false, text: '上次生成已中断，可以重新发送这条需求。', actions: [] };
          }) : [];
          return { id: String(item.id || ('chat-' + Date.now().toString(36))), title: String(item.title || '新对话'), createdAt: Number(item.createdAt) || Date.now(), updatedAt: Number(item.updatedAt) || Number(item.createdAt) || Date.now(), messages: messages, sending: false };
        }).filter(Boolean) : [];
        target.activeHistoryId = target.histories.some(function (item) { return item.id === source.activeHistoryId; }) ? source.activeHistoryId : null;
      });
    }
    state.chats = chats;
    state.workPrompts = { image: createWorkPrompt(), video: createWorkPrompt() };
  }
  function saveChatStore() {
    if (!state.chats) return;
    var payload = {};
    Object.keys(state.chats).forEach(function (key) {
      var chat = state.chats[key];
      payload[key] = { activeHistoryId: chat.activeHistoryId, draft: chat.draft, attachments: chat.attachments, histories: chat.histories };
    });
    try { window.localStorage.setItem(CHAT_STORE_KEY, JSON.stringify(payload)); } catch (error) {}
  }
  function getCurrentChat() { return state.chats && state.chats[state.chatModuleKey || 'home']; }
  function getCurrentHistory(chat) {
    chat = chat || getCurrentChat();
    if (!chat || !chat.activeHistoryId) return null;
    return chat.histories.find(function (item) { return item.id === chat.activeHistoryId; }) || null;
  }
  function currentMessages() { var history = getCurrentHistory(); return history ? history.messages : []; }
  function isChatSending(chat) { var history = getCurrentHistory(chat); return !!(history && history.sending); }
  function formatHistoryTitle(text) {
    var clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return '新对话';
    return clean.length > 26 ? clean.slice(0, 26) + '…' : clean;
  }
  function formatHistoryDate(timestamp) {
    var date = new Date(Number(timestamp) || Date.now());
    function pad(value) { return value < 10 ? '0' + value : String(value); }
    return pad(date.getMonth() + 1) + '/' + pad(date.getDate()) + ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes());
  }
  function formatHistoryDay(timestamp) {
    var date = new Date(Number(timestamp) || Date.now());
    function pad(value) { return value < 10 ? '0' + value : String(value); }
    return pad(date.getMonth() + 1) + '/' + pad(date.getDate());
  }
  function attachmentNames(items) {
    return (items || []).map(function (item) { return typeof item === 'string' ? item : String(item && item.name || ''); }).filter(Boolean);
  }
  function modelCategoryForModule(moduleKey) {
    if (moduleKey === 'home') return 'image';
    if (moduleKey === 'video') return 'video';
    return 'audio';
  }
  function currentModelCategory() { return modelCategoryForModule(state.chatModuleKey || 'home'); }
  function selectedModelFor(moduleKey) {
    if (!state.selectedModels) state.selectedModels = { image: '', video: '', audio: '' };
    var category = modelCategoryForModule(moduleKey || state.chatModuleKey || 'home');
    var id = state.selectedModels[category] || '';
    return AGENT_MODELS.find(function (model) { return model.id === id; }) || null;
  }
  function activeModelName(moduleKey) {
    var selected = selectedModelFor(moduleKey);
    if (selected) return selected.name;
    return CHAT_MODULE_META[moduleKey || state.chatModuleKey || 'home'].model;
  }
  function updateModelButton() {
    if (!els.modelBtn) return;
    var selected = selectedModelFor(state.chatModuleKey);
    var label = selected ? selected.name : '模型';
    els.modelBtn.classList.toggle('has-model', Boolean(selected));
    els.modelBtn.classList.toggle('is-agent-off', !state.agentEnabled);
    if (els.modelBtnLabel) els.modelBtnLabel.textContent = label;
    els.modelBtn.setAttribute('aria-label', selected ? '选择模型，当前 ' + selected.name : '选择模型');
    els.modelBtn.title = selected ? '当前模型：' + selected.name : '模型选择';
  }
  function modelBadgesHtml(model) {
    return (model.badges || []).map(function (badge) { return '<span class="egg-soda-modelbadge is-' + badge.tone + '">' + esc(badge.text) + '</span>'; }).join('');
  }
  function modelOptionHtml(model, selectedId) {
    var selected = model.id === selectedId;
    return '<button type="button" role="option" aria-selected="' + selected + '" data-soda-model="' + model.id + '" class="egg-soda-modeloption is-' + model.tone + (selected ? ' is-selected' : '') + '">' +
      '<span class="egg-soda-modeloption__icon">' + svg(model.icon, 19) + '</span>' +
      '<span class="egg-soda-modeloption__copy"><span class="egg-soda-modeloption__title"><strong>' + esc(model.name) + '</strong><span class="egg-soda-modelbadges">' + modelBadgesHtml(model) + '</span></span><small>' + esc(model.description) + '</small></span>' +
      '<span class="egg-soda-modeloption__pick"><i>' + svg('check', 12) + '</i><span>' + (selected ? '已选择' : '使用') + '</span></span>' +
    '</button>';
  }
  function renderModelPicker() {
    if (!els.modelPop) return;
    if (!els.modelPop.querySelector('.egg-soda-agent-picker__shell')) {
      els.modelPop.innerHTML = '<div class="egg-soda-agent-picker__shell">' +
        '<div class="egg-soda-agent-picker__head"><label class="egg-soda-agent-search"><input type="search" autocomplete="off" spellcheck="false" placeholder="搜索模型" aria-label="搜索模型" data-soda-model-search><button type="button" data-soda-model-clear aria-label="清空搜索" hidden>' + svg('close', 12) + '</button><span>' + svg('search', 15) + '</span></label></div>' +
        '<div class="egg-soda-agent-list" role="listbox" aria-label="可用模型"></div>' +
        '<div class="egg-soda-agent-picker__foot"><span>选择模型后自动应用</span><button type="button" class="egg-soda-agent-toggle" data-soda-agent-toggle aria-pressed="' + state.agentEnabled + '">' + svg('cube', 14) + '<span>Agent ' + (state.agentEnabled ? '已启用' : '已停用') + '</span><i></i></button></div>' +
      '</div>';
    }
    var category = currentModelCategory();
    var categoryLabel = category === 'image' ? '图片模型' : (category === 'video' ? '视频模型' : '音频模型');
    var search = els.modelPop.querySelector('[data-soda-model-search]');
    var list = els.modelPop.querySelector('.egg-soda-agent-list');
    var clear = els.modelPop.querySelector('[data-soda-model-clear]');
    if (!search || !list) return;
    if (search.value !== state.modelQuery) search.value = state.modelQuery;
    var query = state.modelQuery.trim().toLowerCase();
    var visible = AGENT_MODELS.filter(function (model) {
      if (model.category !== category) return false;
      if (!query) return true;
      var haystack = (model.name + ' ' + model.description + ' ' + (model.badges || []).map(function (badge) { return badge.text; }).join(' ')).toLowerCase();
      return haystack.indexOf(query) !== -1;
    });
    list.setAttribute('aria-label', categoryLabel);
    var selectedId = state.selectedModels[category] || '';
    list.innerHTML = visible.length ? visible.map(function (model) { return modelOptionHtml(model, selectedId); }).join('') : '<div class="egg-soda-agent-empty"><span>' + svg('search', 19) + '</span><strong>没有找到匹配的模型</strong><p>换个关键词试试。</p><button type="button" data-soda-model-reset>清除搜索</button></div>';
    if (clear) clear.hidden = !state.modelQuery;
    var toggle = els.modelPop.querySelector('[data-soda-agent-toggle]');
    if (toggle) {
      toggle.classList.toggle('is-off', !state.agentEnabled);
      toggle.setAttribute('aria-pressed', String(state.agentEnabled));
      var toggleLabel = toggle.querySelector('span');
      if (toggleLabel) toggleLabel.textContent = 'Agent ' + (state.agentEnabled ? '已启用' : '已停用');
    }
    updateModelButton();
  }

  function buildPromptPreview(moduleKey, text, attachments, scope, modelOverride) {
    var meta = CHAT_MODULE_META[moduleKey] || CHAT_MODULE_META.home;
    var label = scope === 'workspace' ? (moduleKey === 'video' ? '视频创作' : '图片创作') : meta.label;
    var raw = String(text || '').trim();
    if (!raw) return scope === 'workspace' ? '先输入创作描述，再查看将交给模型的完整提示词。' : '先输入你的想法，再查看将要发送给模型的提示词。';
    var parts = ['【' + label + '】', raw];
    var names = attachmentNames(attachments);
    if (names.length) parts.push('\n参考素材：' + names.join('、'));
    parts.push('\n模型：' + (scope === 'workspace' ? (modelOverride || meta.model) : activeModelName(moduleKey)));
    return parts.join('\n');
  }
  function renderPromptPreview() {
    if (!els.promptPreview) return;
    var chat = getCurrentChat();
    if (!chat) return;
    els.promptPreview.hidden = !chat.previewOpen;
    els.previewPrompt.setAttribute('aria-expanded', String(!!chat.previewOpen));
    if (chat.previewOpen) els.promptPreviewBody.textContent = buildPromptPreview(state.chatModuleKey, chat.draft, chat.attachments, 'chat');
  }
  function updateWorkPromptCounter(composer) {
    if (!composer) return;
    var input = composer.querySelector('[data-work-prompt]');
    var count = composer.querySelector('[data-work-count]');
    if (input && count) count.textContent = input.value.length;
  }
  function updateWorkPromptPreview(composer, kind) {
    if (!composer) return;
    var prompt = state.workPrompts && state.workPrompts[kind];
    var body = composer.querySelector('.egg-soda-work-preview__body');
    if (body && prompt) body.textContent = buildPromptPreview(kind === 'video' ? 'video' : 'home', prompt.draft, prompt.refs, 'workspace', kind === 'image' ? WORK_IMAGE_MODELS[(prompt.modelIndex || 0) % WORK_IMAGE_MODELS.length] : '');
  }
  function copyTextToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { showToast('提示词已复制'); }).catch(function () { showToast('复制失败，请手动选择文本'); });
      return;
    }
    showToast('当前浏览器不支持自动复制');
  }
  function attachHumanToAllChats(human) {
    if (!human || !state.chats) return;
    Object.keys(state.chats).forEach(function (key) {
      if (key.indexOf('profile-') === 0) return;
      var chat = state.chats[key];
      chat.attachments = chat.attachments.filter(function (item) { return item.kind !== 'human'; });
      chat.attachments.unshift({ name: human.name, kind: 'human', avatar: human.avatar || '/home-content/assets/digital-human-placeholder.svg' });
    });
  }
  function renderHistoryMenu() {
    if (!els.historyMenu) return;
    var chat = getCurrentChat();
    var meta = CHAT_MODULE_META[state.chatModuleKey || 'home'];
    var items = chat.histories;
    els.historyMenu.setAttribute('aria-label', meta.label + '历史对话');
    els.historyMenu.innerHTML = '<div class="egg-soda-historymenu__head"><strong>' + esc(meta.label) + '历史</strong><span>仅当前模块可见</span></div>' + (items.length ? items.map(function (item) {
      var active = item.id === chat.activeHistoryId;
      return '<div class="egg-soda-historyrow' + (active ? ' is-active' : '') + '"><button type="button" class="egg-soda-historyitem' + (active ? ' is-active' : '') + '" role="option" aria-selected="' + active + '" data-history-id="' + esc(item.id) + '"><span class="egg-soda-historyitem__title">' + esc(item.title) + '</span><span class="egg-soda-historyitem__date">' + formatHistoryDate(item.updatedAt) + '</span>' + (active ? '<i>' + svg('check', 14) + '</i>' : '') + '</button><button type="button" class="egg-soda-historydelete" data-history-delete="' + esc(item.id) + '" aria-label="删除这段历史对话" title="删除历史对话">' + svg('trash', 14) + '</button></div>';
    }).join('') : '<div class="egg-soda-historymenu__empty"><strong>还没有历史对话</strong><span>发送第一条' + esc(meta.shortLabel) + '创作需求后，会自动保存在这里。</span></div>');
  }
  function renderHistoryBar() {
    if (!els.historyTrigger) return;
    var chat = getCurrentChat();
    if (!chat) return;
    var meta = CHAT_MODULE_META[state.chatModuleKey || 'home'];
    var active = getCurrentHistory(chat);
    var humanMatch = location.pathname.match(/^\/workspace\/(dh-[a-z0-9-]+)\/?$/i);
    var currentHuman = humanMatch ? getRouteHuman(humanMatch[1]) : null;
    var chatTop = els.chat && els.chat.querySelector('.egg-soda-chat__top');
    if (currentHuman) {
      var avatar = currentHuman.avatar || '/home-content/assets/digital-human-placeholder.svg';
      var identitySignature = currentHuman.id + '|' + currentHuman.name + '|' + avatar;
      if (els.historyIcon && els.historyIcon.dataset.eggHumanIdentity !== identitySignature) {
        els.historyIcon.dataset.eggHumanIdentity = identitySignature;
        els.historyIcon.classList.add('egg-soda-human-identity-avatar');
        els.historyIcon.innerHTML = '<img src="' + esc(avatar) + '" alt=""><span class="egg-soda-human-identity-dot" aria-hidden="true"></span>';
        var identityImage = els.historyIcon.querySelector('img');
        if (identityImage) identityImage.addEventListener('error', function () { this.onerror = null; this.src = '/home-content/assets/digital-human-placeholder.svg'; }, { once: true });
      }
      if (els.historyIcon) {
        els.historyIcon.title = '当前为' + currentHuman.name + '生成内容';
        els.historyIcon.setAttribute('aria-hidden', 'true');
      }
      if (chatTop) {
        chatTop.classList.add('is-digital-human');
        chatTop.dataset.humanId = currentHuman.id;
        chatTop.dataset.humanName = currentHuman.name || '';
      }
      els.historyContext.textContent = currentHuman.name + ' · ' + meta.label + (active ? ' · ' + formatHistoryDate(active.updatedAt) : ' · 暂无记录');
    } else {
      if (els.historyIcon) {
        els.historyIcon.removeAttribute('data-egg-human-identity');
        els.historyIcon.classList.remove('egg-soda-human-identity-avatar');
        els.historyIcon.title = '';
        els.historyIcon.removeAttribute('aria-hidden');
        if (els.historyIcon.dataset.eggHumanDefaultIcon !== '1') {
          els.historyIcon.dataset.eggHumanDefaultIcon = '1';
          els.historyIcon.innerHTML = svg('chatList', 16);
        }
      }
      if (chatTop) {
        chatTop.classList.remove('is-digital-human');
        chatTop.removeAttribute('data-human-id');
        chatTop.removeAttribute('data-human-name');
      }
      els.historyContext.textContent = meta.label + (active ? ' · ' + formatHistoryDate(active.updatedAt) : ' · 暂无记录');
    }
    els.historyCurrent.textContent = active ? active.title : '开始一段新的创作';
    els.historyCount.textContent = chat.histories.length + ' 条';
    els.historyTrigger.setAttribute('aria-label', (currentHuman ? '当前数字人' + currentHuman.name + '，' : '') + '历史对话，' + meta.label + '，共 ' + chat.histories.length + ' 条');
    if (!els.historyMenu.hidden) renderHistoryMenu();
  }
  function closeHistoryMenu() {
    if (!els.historyMenu) return;
    els.historyMenu.hidden = true;
    els.historyTrigger.setAttribute('aria-expanded', 'false');
  }
  function deleteHistory(id) {
    var chat = getCurrentChat();
    if (!chat) return;
    var index = chat.histories.findIndex(function (item) { return item.id === id; });
    if (index < 0) return;
    if (chat.histories[index].sending) { showToast('这段对话正在生成，请稍后再删除'); return; }
    chat.histories.splice(index, 1);
    if (chat.activeHistoryId === id) {
      chat.activeHistoryId = null;
      chat.previewOpen = false;
      renderMessages();
      scrollChatToBottom();
    }
    saveChatStore();
    renderHistoryBar();
    renderHistoryMenu();
    renderPromptPreview();
    showToast('已删除这段历史对话');
  }
  function selectHistory(id) {
    var chat = getCurrentChat();
    if (!chat || !chat.histories.some(function (item) { return item.id === id; })) return;
    chat.activeHistoryId = id;
    chat.previewOpen = false;
    closeHistoryMenu();
    saveChatStore();
    renderMessages();
    renderHistoryBar();
    renderPromptPreview();
    scrollChatToBottom();
  }
  function refreshChatModule(loadDraft) {
    var chat = getCurrentChat();
    if (!chat) return;
    if (loadDraft) els.input.value = chat.draft || '';
    state.modelQuery = '';
    closeHistoryMenu();
    renderModelPicker();
    renderAttachments();
    updateComposerState();
    renderPlaceholder();
    renderMessages();
    renderHistoryBar();
    renderPromptPreview();
  }
  var activeRouteHumanId = '';
  var humanSpriteRequest = 0;
  var humanSpriteCache = { source: '', promise: null, canvas: null };
  var mascotPositionHumanId = '';
  var mascotDragState = null;
  var suppressMascotClick = false;
  var suppressMascotTimer = 0;
  var studio = null;
  var els = {};
  var viewEls = {};
  var trackTimer = null, editorTimer = null, videoTimer = null, toastTimer = null;
  var dotCanvas = null, dotCtx = null, dotRaf = null, dotSize = { w: 0, h: 0 };
  var dotPointer = { x: -9999, y: -9999 };
  var dotsVisible = false;
  var resizeBound = false;
  var moreReturnFocus = null;

  function buildStudio() {
    if (studio) return;
    studio = document.createElement('div');
    studio.id = STUDIO_ID;
    studio.className = 'egg-soda';
    studio.setAttribute('aria-label', 'Egghill AI 创作平台');
    studio.hidden = true;
    studio.innerHTML =
      '<div class="egg-soda__shell">' +
        '<section class="egg-soda-chat" id="eggSodaChat" aria-label="AI 创作对话">' +
          '<header class="egg-soda-chat__top egg-soda-chat__top--single">' +
            '<button type="button" class="egg-soda-iconbtn" id="eggSodaCollapseChat" aria-label="收起对话区" title="收起对话区">' + svg('panel', 18) + '</button>' +
            '<div class="egg-soda-historybar" id="eggSodaHistoryBar">' +
              '<button type="button" class="egg-soda-historybar__trigger" id="eggSodaHistoryTrigger" aria-haspopup="listbox" aria-expanded="false" aria-controls="eggSodaHistoryMenu">' +
                '<span class="egg-soda-historybar__icon" id="eggSodaHistoryIcon">' + svg('chatList', 16) + '</span>' +
                '<span class="egg-soda-historybar__copy"><span class="egg-soda-historybar__line"><strong>历史对话</strong><em id="eggSodaHistoryContext">图片助手</em></span><span class="egg-soda-historybar__current" id="eggSodaHistoryCurrent">开始一段新的创作</span></span>' +
                '<span class="egg-soda-historybar__count" id="eggSodaHistoryCount">0 条</span>' +
                '<span class="egg-soda-historybar__chevron">' + svg('chevronRight', 14) + '</span>' +
              '</button>' +
              '<div class="egg-soda-historymenu" id="eggSodaHistoryMenu" role="listbox" aria-label="历史对话" hidden></div>' +
            '</div>' +
            '<button type="button" class="egg-soda-chat__new" id="eggSodaNewChat" title="新对话"><span>新对话</span></button>' +
          '</header>' +
          '<div class="egg-soda-humanmode" id="eggSodaHumanMode" role="tablist" aria-label="数字人模式" hidden>' +
            '<button type="button" role="tab" data-human-mode="train" aria-selected="false">训练模式</button>' +
            '<button type="button" role="tab" data-human-mode="test" aria-selected="true">测试模式</button>' +
          '</div>' +
          '<div class="egg-soda-chat__scroll" id="eggSodaChatScroll">' +
            '<div class="egg-soda-welcome" id="eggSodaWelcome"><h1>今天想创作点什么？</h1><p>从一个想法开始，写首歌、做支音乐视频吧</p></div>' +
            '<div class="egg-soda-messages" id="eggSodaMessages" hidden></div>' +
          '</div>' +
          '<div class="egg-soda-composer-wrap">' +
            '<div class="egg-soda-composer" id="eggSodaComposer">' +
              '<div class="egg-soda-composer__fields">' +
                '<div class="egg-soda-attachments" id="eggSodaAttachments" hidden></div>' +
                '<div class="egg-soda-inputwrap">' +
                  '<textarea id="eggSodaInput" rows="1" aria-label="输入你的想法，支持创作音乐、MV视频" spellcheck="false"></textarea>' +
                  '<div class="egg-soda-placeholder" id="eggSodaPlaceholder" aria-hidden="true"></div>' +
                '</div>' +
              '</div>' +
              '<div class="egg-soda-composer__actions">' +
                '<div class="egg-soda-tools">' +
                  '<button type="button" class="egg-soda-tool" id="eggSodaUploadBtn" aria-label="更多上传能力" aria-haspopup="menu" aria-expanded="false" title="添加素材">' + svg('plus', 17) + '</button>' +
                  '<button type="button" class="egg-soda-tool egg-soda-tool--model" id="eggSodaModelBtn" aria-label="选择模型" aria-haspopup="dialog" aria-expanded="false" title="模型选择">' + svg('cube', 17) + '<span class="egg-soda-model-btn__label" id="eggSodaModelBtnLabel">模型</span></button>' +
                  '<button type="button" class="egg-soda-tool" id="eggSodaAssetBtn" aria-label="从素材库添加" aria-haspopup="dialog" aria-expanded="false" title="从素材库添加"><span style="font-size:17px;font-weight:500;line-height:1">@</span></button>' +
                  '<button type="button" class="egg-soda-tool egg-soda-tool--text" id="eggSodaPreviewPrompt" aria-label="预览提示词" aria-expanded="false" aria-controls="eggSodaPromptPreview" title="预览将要发送给模型的提示词">' + svg('sparkles', 15) + '<span>预览提示词</span></button>' +
                '</div>' +
                '<button type="button" class="egg-soda-send" id="eggSodaSend" aria-label="发送" aria-disabled="true" disabled>' + svg('arrowUp', 18) + '</button>' +
              '</div>' +
              '<div class="egg-soda-prompt-preview" id="eggSodaPromptPreview" role="dialog" aria-label="提示词预览" hidden>' +
                '<div class="egg-soda-prompt-preview__head"><strong>提示词预览</strong><button type="button" id="eggSodaCopyPromptPreview">复制</button></div>' +
                '<div class="egg-soda-prompt-preview__body" id="eggSodaPromptPreviewBody"></div>' +
              '</div>' +
            '</div>' +
            '<input type="file" id="eggSodaFileInput" accept="image/*" multiple hidden>' +
          '</div>' +
        '</section>' +
        '<div class="egg-soda-splitter" id="eggSodaSplitter" role="separator" aria-orientation="vertical" aria-label="调整对话区宽度" tabindex="0" title="拖动调整对话区宽度"></div>' +
        '<section class="egg-soda-workspace" id="eggSodaWorkspace" aria-label="创作工作区">' +
          '<header class="egg-soda-tabs">' +
            '<button type="button" class="egg-soda-iconbtn egg-soda-tabs__expand" id="eggSodaExpandChat" aria-label="展开对话区" title="展开对话区" hidden>' + svg('panel', 18) + '</button>' +
            '<div class="egg-soda-tabs__list" id="eggSodaTabList" role="tablist" aria-label="工作区标签页"></div>' +
          '<button type="button" class="egg-soda-human-mascot" id="eggSodaHumanHomeWidget" aria-label="打开数字人主页" title="数字人主页" hidden>' +
            '<canvas id="eggSodaHumanHomeSprite" width="152" height="128" aria-hidden="true"></canvas>' +
            '<img id="eggSodaHumanHomeImage" alt="" decoding="async">' +
            '<span class="egg-soda-visually-hidden" id="eggSodaHumanHomeName"></span>' +
          '</button>' +
            '<button type="button" class="egg-soda-iconbtn egg-soda-tabs__add" id="eggSodaAddTab" aria-label="新增页签" title="新增页签" aria-haspopup="dialog">' + svg('plus', 17) + '</button>' +
            '<div class="egg-soda-tabs__spacer"></div>' +
            '<button type="button" class="egg-soda-iconbtn egg-soda-gallerytoggle" id="eggSodaGalleryToggle" aria-label="切换到画廊视图" aria-pressed="false" title="画廊视图">' + svg('grid', 17) + '</button>' +
            '<button type="button" class="egg-soda-iconbtn egg-soda-tabs__fullscreen" id="eggSodaFullscreen" aria-label="全屏" title="全屏">' + svg('fullscreen', 17) + '</button>' +
            '<button type="button" class="egg-soda-exitfs" id="eggSodaExitFullscreen" hidden>' + svg('exitFullscreen', 15) + '<span>退出全屏</span></button>' +
          '</header>' +
          '<section class="egg-soda-music-works" id="eggSodaMusicWorks" role="dialog" aria-label="作品列表" aria-hidden="true" hidden>' +
            '<header class="egg-soda-music-works__head"><div class="egg-soda-music-works__title"><span class="egg-soda-music-works__mark" aria-hidden="true">' + svg('music', 16) + '</span><div><h2>作品列表</h2><p><b id="eggSodaMusicWorksCount">0</b> 首已完成音乐</p></div></div><button type="button" class="egg-soda-music-works__close" id="eggSodaMusicWorksClose" aria-label="关闭作品列表" title="关闭">' + svg('close', 17) + '</button></header>' +
            '<div class="egg-soda-music-works__filters" id="eggSodaMusicWorksFilters" role="tablist" aria-label="筛选音乐作品"><button type="button" role="tab" data-music-works-filter="all" aria-selected="true" class="is-active">全部</button><button type="button" role="tab" data-music-works-filter="suno" aria-selected="false">Suno</button><button type="button" role="tab" data-music-works-filter="mureka" aria-selected="false">Mureka</button><button type="button" role="tab" data-music-works-filter="favorite" aria-selected="false">已收藏</button></div>' +
            '<div class="egg-soda-music-works__body" id="eggSodaMusicWorksBody"></div>' +
          '</section>' +
          '<div class="egg-soda-views" id="eggSodaViews"></div>' +
          '<div class="egg-soda-player" id="eggSodaPlayer" hidden>' +
            '<img class="egg-soda-player__cover" id="eggSodaPlayerCover" alt="">' +
            '<div class="egg-soda-player__info"><div class="egg-soda-player__title" id="eggSodaPlayerTitle"></div><div class="egg-soda-player__artist" id="eggSodaPlayerArtist"></div></div>' +
            '<button type="button" class="egg-soda-player__play" id="eggSodaPlayerPlay" aria-label="暂停">' + svg('pause', 14) + '</button>' +
            '<button type="button" class="egg-soda-player__close" id="eggSodaPlayerClose" aria-label="关闭播放">×</button>' +
            '<div class="egg-soda-player__bar"><i id="eggSodaPlayerBar"></i></div>' +
          '</div>' +
        '</section>' +
      '</div>' +
      '<div class="egg-soda-pop egg-soda-pop--model egg-soda-agent-picker" id="eggSodaModelPop" role="dialog" aria-label="模型选择" hidden></div>' +
      '<div class="egg-soda-pop egg-soda-pop--upload" id="eggSodaUploadPop" role="menu" aria-label="上传" hidden>' +
        '<button type="button" class="egg-soda-menu-item" data-egg-soda-upload="image">' + svg('image', 16) + '<span>上传图片</span></button>' +
        '<button type="button" class="egg-soda-menu-item" data-egg-soda-upload="audio">' + svg('upload', 16) + '<span>添加音频</span></button>' +
        '<button type="button" class="egg-soda-menu-item" data-egg-soda-upload="record">' + svg('mic', 16) + '<span>录制音频</span></button>' +
      '</div>' +
      '<div class="egg-soda-pop egg-soda-pop--assets" id="eggSodaAssetPop" role="dialog" aria-label="素材库" hidden>' +
        '<div class="egg-soda-assets-empty"><span>' + svg('folder', 19) + '</span><strong>暂无可引用素材</strong><small>上传过的图片与音频会出现在这里</small><button type="button" data-egg-soda-upload="image">上传素材</button></div>' +
      '</div>' +
      '<div class="egg-soda-more" id="eggSodaMore" hidden></div>' +
      '<div class="egg-soda-toast" id="eggSodaToast" role="status" aria-live="polite"></div>';

    document.body.appendChild(studio);
    els = {
      topbar: studio.querySelector('.egg-soda__topbar'),
      chat: studio.querySelector('#eggSodaChat'),
      newChat: studio.querySelector('#eggSodaNewChat'),
      historyBar: studio.querySelector('#eggSodaHistoryBar'),
      historyTrigger: studio.querySelector('#eggSodaHistoryTrigger'),
      historyIcon: studio.querySelector('#eggSodaHistoryIcon'),
      historyContext: studio.querySelector('#eggSodaHistoryContext'),
      historyCurrent: studio.querySelector('#eggSodaHistoryCurrent'),
      historyCount: studio.querySelector('#eggSodaHistoryCount'),
      historyMenu: studio.querySelector('#eggSodaHistoryMenu'),
      collapseChat: studio.querySelector('#eggSodaCollapseChat'),
      humanMode: studio.querySelector('#eggSodaHumanMode'),
      expandChat: studio.querySelector('#eggSodaExpandChat'),
      chatScroll: studio.querySelector('#eggSodaChatScroll'),
      welcome: studio.querySelector('#eggSodaWelcome'),
      messages: studio.querySelector('#eggSodaMessages'),
      composer: studio.querySelector('#eggSodaComposer'),
      input: studio.querySelector('#eggSodaInput'),
      placeholder: studio.querySelector('#eggSodaPlaceholder'),
      attachments: studio.querySelector('#eggSodaAttachments'),
      uploadBtn: studio.querySelector('#eggSodaUploadBtn'),
      modelBtn: studio.querySelector('#eggSodaModelBtn'),
      assetBtn: studio.querySelector('#eggSodaAssetBtn'),
      previewPrompt: studio.querySelector('#eggSodaPreviewPrompt'),
      promptPreview: studio.querySelector('#eggSodaPromptPreview'),
      promptPreviewBody: studio.querySelector('#eggSodaPromptPreviewBody'),
      copyPromptPreview: studio.querySelector('#eggSodaCopyPromptPreview'),
      send: studio.querySelector('#eggSodaSend'),
      fileInput: studio.querySelector('#eggSodaFileInput'),
      splitter: studio.querySelector('#eggSodaSplitter'),
      humanHome: studio.querySelector('#eggSodaHumanHomeWidget'),
      humanHomeSprite: studio.querySelector('#eggSodaHumanHomeSprite'),
      humanHomeImage: studio.querySelector('#eggSodaHumanHomeImage'),
      humanHomeName: studio.querySelector('#eggSodaHumanHomeName'),
      tabsHeader: studio.querySelector('.egg-soda-tabs'),
      tabList: studio.querySelector('#eggSodaTabList'),
      addTab: studio.querySelector('#eggSodaAddTab'),
      musicWorksTrigger: null,
      musicWorksTriggerCount: null,
      musicWorks: studio.querySelector('#eggSodaMusicWorks'),
      musicWorksBody: studio.querySelector('#eggSodaMusicWorksBody'),
      musicWorksCount: studio.querySelector('#eggSodaMusicWorksCount'),
      musicWorksFilters: studio.querySelector('#eggSodaMusicWorksFilters'),
      musicWorksClose: studio.querySelector('#eggSodaMusicWorksClose'),
      galleryToggle: studio.querySelector('#eggSodaGalleryToggle'),
      fullscreen: studio.querySelector('#eggSodaFullscreen'),
      exitFullscreen: studio.querySelector('#eggSodaExitFullscreen'),
      workspace: studio.querySelector('#eggSodaWorkspace'),
      views: studio.querySelector('#eggSodaViews'),
      player: studio.querySelector('#eggSodaPlayer'),
      playerCover: studio.querySelector('#eggSodaPlayerCover'),
      playerTitle: studio.querySelector('#eggSodaPlayerTitle'),
      playerArtist: studio.querySelector('#eggSodaPlayerArtist'),
      playerPlay: studio.querySelector('#eggSodaPlayerPlay'),
      playerClose: studio.querySelector('#eggSodaPlayerClose'),
      playerBar: studio.querySelector('#eggSodaPlayerBar'),
      modelPop: studio.querySelector('#eggSodaModelPop'),
      modelBtnLabel: studio.querySelector('#eggSodaModelBtnLabel'),
      uploadPop: studio.querySelector('#eggSodaUploadPop'),
      assetPop: studio.querySelector('#eggSodaAssetPop'),
      more: studio.querySelector('#eggSodaMore'),
      toast: studio.querySelector('#eggSodaToast')
    };
    buildViews();
    els.musicWorksTrigger = studio.querySelector('#eggSodaMusicWorksTrigger');
    els.musicWorksTriggerCount = studio.querySelector('#eggSodaMusicWorksTriggerCount');
    initState();
    bindEvents();
    setupHumanMascotDrag();
  }

  function saveWorkspaceTabs() {
    var toolIds = state.tabs.filter(function (tab) { return tab.removable && tab.toolId; }).map(function (tab) { return tab.toolId; });
    var active = state.tabs.find(function (tab) { return tab.id === state.activeTabId; });
    try {
      window.localStorage.setItem(WORKSPACE_TABS_KEY, JSON.stringify({ toolIds: toolIds, activeView: active ? (active.view || active.type) : 'home' }));
    } catch (error) {}
  }

  function restoreWorkspaceTabs() {
    var saved = null;
    try { saved = JSON.parse(window.localStorage.getItem(WORKSPACE_TABS_KEY) || 'null'); } catch (error) {}
    if (!saved || typeof saved !== 'object') return;
    var ids = Array.isArray(saved.toolIds) ? saved.toolIds : [];
    ids.forEach(function (id) {
      var tool = WORKSPACE_TOOLS.find(function (item) { return item.id === id; });
      if (!tool || state.tabs.some(function (tab) { return tab.toolId === id; })) return;
      state.tabs.push({ id: 'tab-tool-' + tool.id, type: 'tool', view: 'tool-' + tool.id, title: tool.title, icon: tool.icon, toolId: tool.id, removable: true });
    });
    var active = state.tabs.find(function (tab) { return (tab.view || tab.type) === saved.activeView; });
    if (active) state.activeTabId = active.id;
  }

  function initState() {
    var hasHumanProfile = /^\/workspace\/dh-[a-z0-9-]+\/?$/i.test(location.pathname);
    state.tabs = [];
    state.tabs.push(
      { id: 'tab-image', type: 'home', view: 'home', title: '图片', icon: 'image' },
      { id: 'tab-video', type: 'video', view: 'video', title: '视频', icon: 'video' },
      { id: 'tab-music', type: 'editor', view: 'editor', title: '音乐', icon: 'music' }
    );
    if (hasHumanProfile) state.tabs.push({ id: 'tab-profile', type: 'profile', view: 'profile', title: '档案', icon: 'archive' });
    state.activeTabId = hasHumanProfile ? 'tab-profile' : 'tab-image';
    state.seq = 2;
    loadChatStore();
    loadWorkLayout();
    restoreWorkspaceTabs();
    var initialTab = state.tabs.find(function (tab) { return tab.id === state.activeTabId; }) || state.tabs[0];
    state.chatModuleKey = chatKeyForView(initialTab && (initialTab.view || initialTab.type)) || 'home';
    renderTabs();
    updateViewVisibility();
    refreshChatModule(true);
    loadCreations();
    loadMusicWorkSavedAssets();
    renderHomeState();
    renderProfileView();
  }

  function buildViews() {
    viewEls.home = buildHomeView();
    viewEls.editor = buildEditorView();
    viewEls.video = buildVideoView();
    viewEls.profile = buildProfileView();
    els.views.appendChild(viewEls.home);
    els.views.appendChild(viewEls.editor);
    els.views.appendChild(viewEls.video);
    els.views.appendChild(viewEls.profile);
    WORKSPACE_TOOLS.forEach(function (tool) {
      var key = 'tool-' + tool.id;
      viewEls[key] = buildToolView(tool);
      els.views.appendChild(viewEls[key]);
    });
  }

  function buildHomeView() {
    var view = document.createElement('div');
    view.className = 'egg-soda-view egg-soda-homeview';
    view.dataset.view = 'home';
    view.innerHTML =
      '<canvas class="egg-soda-dots" id="eggSodaDots" aria-hidden="true"></canvas>' +
      '<div class="egg-soda-home" id="eggSodaHome">' +
        '<div class="egg-soda-home__default" id="eggSodaHomeDefault">' +
          '<div class="egg-soda-home__hero">' +
            '<span class="egg-soda-home__mark" role="img" aria-label="Egghill"></span>' +
            '<div class="egg-soda-home__brandtext"><h1>Egghill AI 创作平台</h1><p>创作歌曲或音乐视频，打造你的虚拟歌手</p></div>' +
          '</div>' +
          '<div class="egg-soda-entry-grid">' +
            '<button type="button" class="egg-soda-entry egg-soda-entry--editor" data-soda-open="editor">' +
              '<span class="egg-soda-entry__icon">' + svg('editor', 24) + '</span>' +
              '<span class="egg-soda-entry__text"><strong>音乐编辑器</strong><small>精修编排音乐作品</small></span>' +
            '</button>' +
            '<button type="button" class="egg-soda-entry egg-soda-entry--video" data-soda-open="video">' +
              '<span class="egg-soda-entry__icon">' + svg('video', 24) + '</span>' +
              '<span class="egg-soda-entry__text"><strong>音乐视频</strong><small>自由创作音乐视频</small></span>' +
            '</button>' +
          '</div>' +
          '<section class="egg-soda-featured" aria-labelledby="eggSodaFeaturedTitle">' +
            '<div class="egg-soda-featured__head"><h2 id="eggSodaFeaturedTitle">精选音乐</h2><button type="button" class="egg-soda-viewmore" data-soda-more="tracks">查看更多 ' + svg('chevronRight', 14) + '</button></div>' +
            '<div class="egg-soda-tracks" id="eggSodaTracks"></div>' +
          '</section>' +
        '</div>' +
        '<section class="egg-soda-library" id="eggSodaLibrary" aria-label="我的作品" hidden></section>' +
      '</div>';
    view.querySelector('#eggSodaTracks').innerHTML = TRACKS.map(trackCardHtml).join('');
    var tracksEl = view.querySelector('#eggSodaTracks');
    tracksEl.addEventListener('wheel', function (event) {
      if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
        tracksEl.scrollLeft += event.deltaY;
        event.preventDefault();
      }
    }, { passive: false });
    dotCanvas = view.querySelector('#eggSodaDots');
    dotCtx = dotCanvas.getContext('2d');
    return view;
  }

  function getProfileHuman() {
    var store = window.EgghillHumans;
    if (!store || typeof store.list !== 'function') return null;
    try {
      if (activeRouteHumanId && typeof store.get === 'function') {
        var routed = store.get(activeRouteHumanId);
        if (routed) return routed;
      }
      if (activeRouteHumanId) {
        var routeHuman = getRouteHuman(activeRouteHumanId);
        if (routeHuman) return { id: routeHuman.id, name: routeHuman.name, avatar: routeHuman.avatar, traits: [] };
      }
      var all = store.list();
      return Array.isArray(all) && all.length ? all[0] : null;
    } catch (error) { return null; }
  }
  function profileFieldHtml(label, value) {
    var text = String(value || '').trim();
    return '<div class="egg-soda-profile-field"><span>' + esc(label) + '</span><p' + (text ? '' : ' class="is-empty"') + '>' + esc(text || '暂未填写') + '</p></div>';
  }
  function renderProfileView() {
    var view = viewEls.profile;
    if (!view) return;
    var human = getProfileHuman();
    if (!human) {
      view.innerHTML = '<div class="egg-soda-profile-empty"><span>' + svg('archive', 30) + '</span><h2>还没有数字人档案</h2><p>创建或选择一个数字人后，它的形象、性格、偏好和世界观会汇总在这里。</p><button type="button" data-egg-soda-go="/digital-humans">前往我的数字人</button></div>';
      return;
    }
    var traits = (human.traits || []).filter(Boolean).map(function (trait) { return '<span>' + esc(trait) + '</span>'; }).join('');
    var avatar = human.avatar || '/home-content/assets/digital-human-placeholder.svg';
    var avatarHtml = /digital-human-placeholder\.svg/i.test(avatar) ? '<b>' + esc(String(human.name || '数').slice(0, 1)) + '</b>' : '<img src="' + esc(avatar) + '" alt="' + esc(human.name) + '">';
    var threeView = human.threeView || human.portrait || avatar;
    var fields = [
      ['角色简介', human.bio], ['姓名', human.name], ['性别', human.customGender || human.gender], ['TA 是怎样的人', human.persona],
      ['稳定喜好与排斥', human.preferences], ['内容禁忌', human.taboos], ['基础表达风格', human.expression], ['擅长与能力', human.skill],
      ['角色风格', human.style], ['内容气质', human.contentTone], ['世界名称', human.worldName], ['世界规则', human.worldRules],
      ['文化背景', human.worldCulture], ['整体基调', human.worldTone]
    ];
    var filled = [human.bio, human.name, human.customGender || human.gender, human.persona, human.preferences, human.taboos, human.expression, human.skill, human.style, human.contentTone, human.worldName, human.worldRules, human.worldCulture, human.worldTone].filter(function (value) { return String(value || '').trim().length > 0; }).length;
    var progress = Math.max(1, Math.min(100, Math.round(filled / 14 * 100)));
    var fieldCards = fields.map(function (item) { return '<div class="egg-soda-archive-fieldcard">' + profileFieldHtml(item[0], item[1]) + '</div>'; }).join('');
    var archivePanel = '<section class="egg-soda-archive-board">' +
      '<header class="egg-soda-archive-board__head"><div><h2>' + esc(human.worldType || '现实世界') + '</h2></div><button type="button" data-egg-soda-go="/digital-humans">' + svg('edit', 15) + '<span>修改</span></button></header>' +
      '<div class="egg-soda-archive-board__grid egg-soda-archive-board__grid--two"><div class="egg-soda-archive-fieldcard">' + profileFieldHtml('当前时间', human.worldTime) + '</div><div class="egg-soda-archive-fieldcard">' + profileFieldHtml('数字人主要活动地点', human.worldPlace) + '</div></div>' +
      '<div class="egg-soda-archive-board__stack">' + fieldCards + '</div>' +
    '</section>';
    var extractPanel = '<div class="egg-soda-archive-extract">' +
      '<div class="egg-soda-archive-extract__head"><span>' + svg('sparkles', 21) + '</span><div><strong>AI 档案提炼</strong><p>从档案字段和角色设定里提炼出稳定特征，方便后续训练与测试时快速引用。</p></div><button type="button" data-archive-refresh>重新提炼</button></div>' +
      '<div class="egg-soda-archive-extract__grid">' +
        '<section><small>角色摘要</small><p>' + esc(human.persona || human.bio || '暂未填写数字人设定') + '</p></section>' +
        '<section><small>特征关键词</small><div>' + (traits || '<span>待补充特征</span>') + '</div></section>' +
        '<section><small>表达风格</small><p>' + esc(human.expression || '暂未填写') + '</p></section>' +
        '<section><small>擅长与内容方向</small><p>' + esc([human.skill, human.contentTone].filter(Boolean).join(' · ') || '暂未填写') + '</p></section>' +
        '<section class="egg-soda-archive-extract__wide"><small>世界观摘要</small><p>' + esc([human.worldType, human.worldName, human.worldPlace, human.worldRules].filter(Boolean).join(' · ') || '暂未填写') + '</p></section>' +
      '</div></div>';
    var threePanel = '<div class="egg-soda-profile-threeview"><div class="egg-soda-profile-threeview__visual"><img src="' + esc(threeView) + '" alt="' + esc(human.name) + ' 角色三视图"></div><div class="egg-soda-profile-threeview__note"><span class="egg-soda-archive-kicker">角色参考</span><h3>角色三视图</h3><p>用于统一角色在不同镜头、海报和视频中的造型与气质。更换数字人形象后，这里会同步更新。</p><button type="button" data-egg-soda-go="/digital-humans">管理形象</button></div></div>';
    var panel = state.profileTab === 'extract' ? extractPanel : (state.profileTab === 'threeview' ? threePanel : archivePanel);
    view.innerHTML = '<div class="egg-soda-archive">' +
      '<header class="egg-soda-archive__top"><div class="egg-soda-archive__avatar">' + avatarHtml + '</div><div class="egg-soda-archive__identity"><h1>' + esc(human.name) + '</h1><p>' + esc(human.bio || human.persona || '这个数字人还没有补充简介。') + '</p></div>' +
        '<div class="egg-soda-archive-tabs" role="tablist" aria-label="数字人档案内容"><button type="button" role="tab" data-profile-tab="archive" aria-selected="' + (state.profileTab === 'archive') + '" class="' + (state.profileTab === 'archive' ? 'is-active' : '') + '">档案</button><button type="button" role="tab" data-profile-tab="extract" aria-selected="' + (state.profileTab === 'extract') + '" class="' + (state.profileTab === 'extract' ? 'is-active' : '') + '">提炼</button><button type="button" role="tab" data-profile-tab="threeview" aria-selected="' + (state.profileTab === 'threeview') + '" class="' + (state.profileTab === 'threeview' ? 'is-active' : '') + '">三视图</button></div>' +
        '<div class="egg-soda-archive__status"><span>训练进度 <b>' + progress + '%</b><i title="根据本地档案已填写字段估算">?</i></span><button type="button" data-archive-refresh>' + svg('sparkles', 14) + '<span>AI 档案更新</span></button></div>' +
      '</header>' +
      '<div class="egg-soda-archive__panel" role="tabpanel">' + panel + '</div>' +
    '</div>';
  }
  function buildProfileView() {
    var view = document.createElement('div');
    view.className = 'egg-soda-view egg-soda-profileview';
    view.dataset.view = 'profile';
    view.hidden = true;
    view.addEventListener('click', function (event) {
      var refresh = event.target.closest('[data-archive-refresh]');
      if (refresh) { state.profileTab = 'extract'; renderProfileView(); showToast('已根据当前档案生成提炼结果'); return; }
      var tab = event.target.closest('[data-profile-tab]');
      if (!tab) return;
      state.profileTab = tab.getAttribute('data-profile-tab') || 'archive';
      renderProfileView();
    });
    window.requestAnimationFrame(renderProfileView);
    return view;
  }

  function buildEditorView() {
    var view = document.createElement('div');
    view.className = 'egg-soda-view';
    view.dataset.view = 'editor';
    view.hidden = true;
    var clips = [
      [{ l: 3, w: 19, t: '主歌 · 人声', c: 'vocal' }, { l: 25, w: 17, t: '预副歌 · 和声', c: 'vocal' }, { l: 45, w: 21, t: '桥段 · 低吟', c: 'vocal' }, { l: 69, w: 25, t: '副歌 · 高八度', c: 'vocal' }],
      [{ l: 0, w: 23, t: 'Cmaj7', c: 'chord' }, { l: 23, w: 19, t: 'Am7', c: 'chord' }, { l: 42, w: 24, t: 'Fmaj7', c: 'chord' }, { l: 66, w: 28, t: 'G6', c: 'chord' }],
      [{ l: 5, w: 28, t: 'Bass · 低音线条', c: 'bass' }, { l: 40, w: 22, t: 'Bass · 切分', c: 'bass' }, { l: 66, w: 28, t: 'Bass · 副歌', c: 'bass' }],
      [{ l: 0, w: 100, t: 'Drum loop · 轻快四拍', c: 'drum' }]
    ];
    var rows = ['人声', '和弦', '贝斯', '鼓'].map(function (name, i) {
      var colors = ['#baff38', '#69a7ff', '#ff9fb2', '#ffd36a'];
      var blocks = clips[i].map(function (clip) {
        return '<span class="egg-soda-clip egg-soda-clip--' + clip.c + '" data-clip="1" style="left:' + clip.l + '%;width:' + clip.w + '%">' + clip.t + '</span>';
      }).join('');
      return '<div class="egg-soda-editor__track">' +
        '<div class="egg-soda-editor__track-head"><span class="egg-soda-editor__track-dot" style="background:' + colors[i] + '"></span>' + name +
          '<button type="button" aria-label="静音 ' + name + '" title="静音">M</button></div>' +
        '<div class="egg-soda-editor__lane">' + blocks + '</div>' +
      '</div>';
    }).join('');
    view.innerHTML =
      '<section class="egg-music-form" id="eggSodaMusicForm" aria-label="音乐创作工作台">' +
        '<div class="egg-music-form__top"><div class="egg-music-models"><span>模型</span><button type="button" class="music-model is-active" data-music-model="Suno">Suno</button><button type="button" class="music-model" data-music-model="Mureka">Mureka</button></div><button type="button" class="egg-music-voice" id="eggMusicVoice"><span>' + svg('mic', 15) + '</span>选择音色：不限</button><div class="egg-music-form__toplinks"><button type="button" class="egg-soda-music-works__trigger" id="eggSodaMusicWorksTrigger" aria-label="打开作品列表" aria-controls="eggSodaMusicWorks" aria-expanded="false"><i class="egg-soda-music-works__trigger-icon" aria-hidden="true">' + svg('music', 13) + '</i><span>作品列表</span><b id="eggSodaMusicWorksTriggerCount">0</b></button><button type="button" id="eggMusicTutorial">使用教程</button></div></div>' +
        '<div class="egg-music-form__body"><div class="egg-music-grid"><label><span>歌曲名称</span><input id="eggMusicName" type="text" maxlength="80" placeholder="请输入歌曲名称"></label><label><span>模型版本</span><select id="eggMusicVersion"><option>Suno V6</option><option>Suno V5.5</option><option>Suno V4.5</option></select></label></div>' +
          '<button type="button" class="egg-music-ref-toggle" id="eggMusicRefToggle" aria-expanded="false"><span>上传参考音频</span><i>⌄</i></button><div class="egg-music-ref-body" id="eggMusicRefBody" hidden><input type="file" id="eggMusicAudioInput" accept="audio/*" hidden><button type="button" id="eggMusicUploadAudio">' + svg('upload', 16) + '选择音频文件</button><span id="eggMusicAudioName">支持 MP3 / WAV / M4A</span></div>' +
          '<div class="egg-music-style-head"><div><strong>风格</strong><small>?</small></div><div><button type="button" id="eggMusicStyleEdit" aria-label="编辑风格">' + svg('edit', 15) + '</button><button type="button" class="is-accent" id="eggMusicStyleSuggest" aria-label="智能补充风格">' + svg('sparkles', 15) + '</button></div></div><div class="egg-music-style-box"><textarea id="eggMusicStyle" maxlength="1000" placeholder="自由描述风格，如 pop ballad, piano, female vocal，英文效果更佳"></textarea><span><b id="eggMusicStyleCount">0</b> / 1000</span></div>' +
          '<div class="egg-music-vocal-row"><span>演唱人声</span><div id="eggMusicVocalChoices"><button type="button" class="is-active" data-vocal="不限">不限</button><button type="button" data-vocal="男声">男声</button><button type="button" data-vocal="女声">女声</button></div><button type="button" class="egg-music-translate" id="eggMusicTranslate">翻译为中文</button></div></div>' +
        '<div class="egg-music-form__footer"><span>音乐生成 · <b id="eggMusicSelectedModel">Suno V6</b></span><button type="button" class="egg-soda-primary egg-music-generate" id="eggMusicGenerate">' + svg('music', 16) + '生成音乐</button></div>' +
      '</section>' +
      '<div class="egg-music-editor-shell" id="eggMusicEditorShell" hidden><div class="egg-soda-subview-bar"><button type="button" data-music-form-back>← 返回音乐生成</button><span>时间线编辑器</span></div>' +
        '<div class="egg-soda-editor">' +
          '<div class="egg-soda-editor__head"><div><span class="egg-soda-kicker">EGGHILL MUSIC EDITOR</span><h2>音乐编辑器<small>未命名作品 · 草稿</small></h2></div><div class="egg-soda-editor__head-actions"><button type="button" class="egg-soda-chip" data-editor-action="save">保存草稿</button><button type="button" class="egg-soda-primary" data-editor-action="export">导出作品</button></div></div>' +
          '<div class="egg-soda-editor__toolbar"><button type="button" class="egg-soda-transport" id="eggSodaEditorPlay" aria-label="播放">' + svg('play', 15) + '</button><div class="egg-soda-editor__time"><b id="eggSodaEditorTime">00:00</b><span>/ 00:30</span></div><div class="egg-soda-editor__sep"></div><div class="egg-soda-editor__meta"><span>BPM <b>120</b></span><span>4/4</span><span>C 大调</span><span>人声 / 和声 / 节奏</span></div><div class="egg-soda-editor__spacer"></div><button type="button" class="egg-soda-chip" data-editor-action="add-track">+ 添加音轨</button></div>' +
          '<div class="egg-soda-editor__timeline" id="eggSodaTimeline"><div class="egg-soda-editor__ruler"><span>00:00</span><span>00:05</span><span>00:10</span><span>00:15</span><span>00:20</span><span>00:25</span><span>00:30</span></div><div class="egg-soda-editor__tracks" id="eggSodaTracksRows">' + rows + '</div><div class="egg-soda-editor__playhead" id="eggSodaEditorPlayhead"></div></div>' +
        '</div>' +
      '</div>';
    var form = view.querySelector('#eggSodaMusicForm');
    var editorShell = view.querySelector('#eggMusicEditorShell');
    view.querySelector('[data-music-form-back]').addEventListener('click', function () { editorShell.hidden = true; form.hidden = false; });
    var modelButtons = view.querySelectorAll('[data-music-model]');
    var selectedModel = 'Suno';
    modelButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        selectedModel = button.getAttribute('data-music-model');
        modelButtons.forEach(function (item) { item.classList.toggle('is-active', item === button); });
        var version = view.querySelector('#eggMusicVersion');
        var options = selectedModel === 'Mureka' ? ['Mureka V2', 'Mureka V1.5'] : ['Suno V6', 'Suno V5.5', 'Suno V4.5'];
        version.innerHTML = options.map(function (option) { return '<option>' + option + '</option>'; }).join('');
        view.querySelector('#eggMusicSelectedModel').textContent = options[0];
        showToast('已切换模型：' + selectedModel);
      });
    });
    var voices = ['不限', '露娜 · 清冷少女音', '晨星 · 清澈流行', '温暖女声', '磁性男声'];
    var voiceIndex = 0;
    view.querySelector('#eggMusicVoice').addEventListener('click', function () {
      voiceIndex = (voiceIndex + 1) % voices.length;
      this.innerHTML = '<span>' + svg('mic', 15) + '</span>选择音色：' + voices[voiceIndex];
      showToast('已选择音色：' + voices[voiceIndex]);
    });
    view.querySelector('#eggMusicTutorial').addEventListener('click', function () { showToast('教程：填写歌曲名称和风格，即可生成第一首作品'); });
    view.querySelector('#eggMusicRefToggle').addEventListener('click', function () {
      var body = view.querySelector('#eggMusicRefBody');
      body.hidden = !body.hidden;
      this.setAttribute('aria-expanded', String(!body.hidden));
    });
    view.querySelector('#eggMusicUploadAudio').addEventListener('click', function () { view.querySelector('#eggMusicAudioInput').click(); });
    view.querySelector('#eggMusicAudioInput').addEventListener('change', function () {
      var file = this.files && this.files[0];
      view.querySelector('#eggMusicAudioName').textContent = file ? file.name : '支持 MP3 / WAV / M4A';
    });
    var styleInput = view.querySelector('#eggMusicStyle');
    var styleCount = view.querySelector('#eggMusicStyleCount');
    styleInput.addEventListener('input', function () { styleCount.textContent = styleInput.value.length; });
    view.querySelector('#eggMusicStyleEdit').addEventListener('click', function () { styleInput.focus(); });
    view.querySelector('#eggMusicStyleSuggest').addEventListener('click', function () {
      styleInput.value = 'Pop ballad, warm female vocal, piano and soft strings, gentle summer night atmosphere';
      styleCount.textContent = styleInput.value.length;
      styleInput.focus();
      showToast('已补充一段示例风格');
    });
    var vocalButtons = view.querySelectorAll('#eggMusicVocalChoices button');
    var selectedVocal = '不限';
    vocalButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        selectedVocal = button.getAttribute('data-vocal');
        vocalButtons.forEach(function (item) { item.classList.toggle('is-active', item === button); });
      });
    });
    var translated = false;
    view.querySelector('#eggMusicTranslate').addEventListener('click', function () {
      translated = !translated;
      if (translated) styleInput.value = (styleInput.value ? styleInput.value + ', ' : '') + '中文演唱，自然细腻的人声';
      else styleInput.value = styleInput.value.replace(/,?s*中文演唱，自然细腻的人声/, '');
      styleCount.textContent = styleInput.value.length;
      this.textContent = translated ? '已翻译' : '翻译为中文';
    });
    view.querySelector('#eggMusicGenerate').addEventListener('click', function () {
      var button = this;
      if (button.disabled) return;
      var style = styleInput.value.trim() || '温暖治愈的流行歌曲';
      var songName = view.querySelector('#eggMusicName').value.trim() || style.slice(0, 12);
      var version = view.querySelector('#eggMusicVersion').value;
      button.disabled = true;
      button.textContent = '生成中…';
      window.setTimeout(function () {
        button.disabled = false;
        button.innerHTML = svg('music', 16) + '生成音乐';
        var generatedTrack = TRACKS[Math.floor(Math.random() * TRACKS.length)];
        pushCreation({ id: 'work-music-form', title: songName, type: 'music', cover: generatedTrack.cover, trackId: generatedTrack.id, meta: 'AI 音乐 · ' + version + ' · 人声：' + selectedVocal });
        var homeTab = state.tabs.find(function (tab) { return tab.view === 'home'; });
        if (homeTab) activateTab(homeTab.id);
        showToast('音乐生成完成，结果已展示在右侧');
      }, 1200);
    });
    var editorPlay = view.querySelector('#eggSodaEditorPlay');
    editorPlay.addEventListener('click', toggleEditorPlayback);
    view.querySelector('#eggSodaTimeline').addEventListener('click', function (event) {
      var clip = event.target.closest('.egg-soda-clip');
      if (clip) { view.querySelectorAll('.egg-soda-clip.is-selected').forEach(function (item) { item.classList.remove('is-selected'); }); clip.classList.add('is-selected'); return; }
      var mute = event.target.closest('[aria-label^="静音"]');
      if (mute) mute.classList.toggle('is-muted');
    });
    function handleEditorAction(event) {
      var button = event.target.closest('[data-editor-action]');
      if (!button) return;
      if (button.getAttribute('data-editor-action') === 'save') { pushCreation({ id: 'work-editor-draft', title: '未命名作品 · 编曲草稿', type: 'music', cover: TRACKS[0].cover, meta: '音乐编辑器 · 4 条音轨 · 30 秒' }); showToast('草稿已保存到我的作品'); }
      if (button.getAttribute('data-editor-action') === 'export') { pushCreation({ id: 'work-editor-export', title: '未命名作品 · 导出版', type: 'music', cover: TRACKS[0].cover, meta: '音乐编辑器 · WAV · 30 秒' }); showToast('已导出演示音频并加入我的作品'); }
      if (button.getAttribute('data-editor-action') === 'add-track') { var row = document.createElement('div'); row.className = 'egg-soda-editor__empty-track'; row.textContent = '+ 新音轨 · 拖入素材或录制一段旋律'; view.querySelector('#eggSodaTracksRows').appendChild(row); showToast('已添加空白音轨'); }
    }
    view.querySelector('.egg-soda-editor__head').addEventListener('click', handleEditorAction);
    view.querySelector('.egg-soda-editor__toolbar').addEventListener('click', handleEditorAction);
    return view;
  }

  function renderVideoResults() {
    var view = viewEls.video;
    if (!view || !view._videoResults) return;
    var items = state.creations.filter(function (item) { return item.type === 'video'; });
    view._videoResults.innerHTML = items.length ? '<div class="egg-soda-work-scroll"><div class="egg-soda-classic-list">' + items.map(classicWorkHtml).join('') + '</div></div>' + workPromptHtml('video') : '<div class="egg-soda-result-empty"><span>' + svg('video', 30) + '</span><h3>暂无视频生成结果</h3><p>在左侧描述你想要的画面，生成结果会保存在这里。</p></div>';
  }

  function buildVideoView() {
    var view = document.createElement('div');
    view.className = 'egg-soda-view';
    view.dataset.view = 'video';
    view.hidden = true;
    view.innerHTML =
      '<section class="egg-soda-video-results" id="eggSodaVideoResults"></section>' +
      '<div class="egg-soda-video-creator" id="eggSodaVideoCreator" hidden>' +
        '<div class="egg-soda-subview-bar"><button type="button" data-video-back>← 返回视频结果</button><span>新建音乐视频</span></div>' +
        '<div class="egg-soda-video">' +
          '<div class="egg-soda-video__main">' +
            '<div class="egg-soda-video__preview" id="eggSodaVideoPreview">' +
              '<button type="button" class="egg-soda-video__play" id="eggSodaVideoPlay" aria-label="预览视频">' + svg('play', 19) + '</button>' +
              '<div class="egg-soda-video__caption" id="eggSodaVideoCaption">选择一段音乐与画面风格，开始生成你的音乐视频</div>' +
            '</div>' +
            '<div class="egg-soda-video__progress" id="eggSodaVideoProgress" hidden><i></i></div>' +
          '</div>' +
          '<aside class="egg-soda-video__side">' +
            '<span class="egg-soda-kicker">EGGHILL MUSIC VIDEO</span>' +
            '<h2>音乐视频</h2>' +
            '<p>选好音乐与画面风格，AI 会按节拍自动生成镜头与转场。</p>' +
            '<label>画面风格</label>' +
            '<div class="egg-soda-video__styles" id="eggSodaVideoStyles"><button type="button" class="is-active">电影感</button><button type="button">清新日系</button><button type="button">复古胶片</button><button type="button">霓虹夜色</button></div>' +
            '<label>分镜脚本</label>' +
            '<div class="egg-soda-video__scenes" id="eggSodaVideoScenes">' +
              '<button type="button" class="is-active"><b>01</b><span>开场：<em>夏夜的海边街道</em></span></button>' +
              '<button type="button"><b>02</b><span>主歌：<em>耳机里的轻快鼓点</em></span></button>' +
              '<button type="button"><b>03</b><span>副歌：<em>烟花在海岸线升起</em></span></button>' +
            '</div>' +
            '<button type="button" class="egg-soda-primary egg-soda-video__generate" id="eggSodaVideoGenerate">生成音乐视频</button>' +
          '</aside>' +
        '</div>' +
      '</div>';
    view._videoResults = view.querySelector('#eggSodaVideoResults');
    var creator = view.querySelector('#eggSodaVideoCreator');
    view._videoResults.addEventListener('click', function (event) {
      if (!event.target.closest('[data-video-new]')) return;
      event.stopPropagation();
      view._videoResults.hidden = true;
      creator.hidden = false;
    });
    view.querySelector('[data-video-back]').addEventListener('click', function () {
      creator.hidden = true;
      view._videoResults.hidden = false;
      renderVideoResults();
    });
    var preview = view.querySelector('#eggSodaVideoPreview');
    var caption = view.querySelector('#eggSodaVideoCaption');
    var styleButtons = view.querySelectorAll('#eggSodaVideoStyles button');
    var sceneButtons = view.querySelectorAll('#eggSodaVideoScenes button');
    styleButtons.forEach(function (button, index) {
      button.addEventListener('click', function () {
        state.videoStyle = index;
        styleButtons.forEach(function (item, i) { item.classList.toggle('is-active', i === index); });
        preview.className = 'egg-soda-video__preview' + (index ? ' is-style-' + index : '');
        showToast('已切换画面风格：' + button.textContent);
      });
    });
    sceneButtons.forEach(function (button, index) {
      button.addEventListener('click', function () {
        state.videoScene = index;
        sceneButtons.forEach(function (item, i) { item.classList.toggle('is-active', i === index); });
        var text = button.querySelector('em') ? button.querySelector('em').textContent : button.textContent;
        caption.textContent = '分镜 ' + (index + 1) + ' · ' + text;
      });
    });
    view.querySelector('#eggSodaVideoPlay').addEventListener('click', function () {
      showToast('正在预览分镜 ' + (state.videoScene + 1));
    });
    view.querySelector('#eggSodaVideoGenerate').addEventListener('click', function () {
      var button = this;
      if (videoTimer) return;
      var bar = view.querySelector('#eggSodaVideoProgress');
      var fill = bar.querySelector('i');
      bar.hidden = false;
      var p = 0;
      button.disabled = true;
      button.textContent = '生成中 0%';
      caption.textContent = 'AI 正在根据节拍安排镜头…';
      videoTimer = setInterval(function () {
        p += 4;
        fill.style.width = p + '%';
        button.textContent = p < 100 ? '生成中 ' + p + '%' : '重新生成';
        if (p < 100) return;
        clearInterval(videoTimer);
        videoTimer = null;
        button.disabled = false;
        bar.hidden = true;
        fill.style.width = '0%';
        var activeStyle = view.querySelector('#eggSodaVideoStyles .is-active').textContent;
        caption.textContent = '已生成 · 3 个镜头 · 30 秒 · 画面风格：' + activeStyle;
        pushCreation({ id: 'work-video-final', title: '音乐视频 · ' + activeStyle, type: 'video', cover: TRACKS[8].cover, meta: 'AI 音乐视频 · 3 个镜头 · 30 秒' });
        creator.hidden = true;
        view._videoResults.hidden = false;
        renderVideoResults();
        showToast('视频生成完成，结果已展示在右侧');
      }, 60);
    });
    renderVideoResults();
    return view;
  }

  function loadCreations() {
    try {
      var parsed = JSON.parse(window.localStorage.getItem(CREATIONS_KEY) || '[]');
      state.creations = Array.isArray(parsed) ? parsed.filter(function (item) { return item && item.id && item.title; }) : [];
    } catch (error) {
      state.creations = [];
    }
  }

  function saveCreations() {
    try { window.localStorage.setItem(CREATIONS_KEY, JSON.stringify(state.creations.slice(0, 40))); } catch (error) {}
  }

  function creationLabel(type) {
    return ({ music: '音乐', video: '视频', tool: '工具', image: '图片' })[type] || '作品';
  }

  function pushCreation(data) {
    var now = Date.now();
    var item = {
      id: data.id || ('work-' + now.toString(36) + '-' + Math.random().toString(36).slice(2, 5)),
      title: data.title || '未命名作品',
      type: data.type || 'music',
      meta: data.meta || '刚刚生成 · 本地草稿',
      cover: data.cover || '',
      trackId: data.trackId || '',
      toolId: data.toolId || '',
      savedToAssets: !!data.savedToAssets,
      createdAt: data.createdAt || now
    };
    var index = state.creations.findIndex(function (entry) { return entry.id === item.id; });
    if (index >= 0) state.creations[index] = item;
    else state.creations.unshift(item);
    state.creations = state.creations.slice(0, 40);
    saveCreations();
    renderHomeState();
    if (viewEls.video) renderVideoResults();
    return item;
  }

  function loadMusicWorkSavedAssets() {
    try {
      var parsed = JSON.parse(window.localStorage.getItem(MUSIC_WORK_ASSETS_KEY) || '{}');
      state.musicWorkSavedAssets = parsed && typeof parsed === 'object' ? parsed : {};
    } catch (error) {
      state.musicWorkSavedAssets = {};
    }
  }

  function saveMusicWorkSavedAssets() {
    try { window.localStorage.setItem(MUSIC_WORK_ASSETS_KEY, JSON.stringify(state.musicWorkSavedAssets || {})); } catch (error) {}
  }

  function saveCreationToAssets(button, item) {
    if (!button || !item || button.classList.contains('is-loading') || button.classList.contains('is-saved')) return;
    button.classList.add('is-loading');
    button.setAttribute('aria-label', '正在保存到资产');
    button.setAttribute('aria-busy', 'true');
    button.setAttribute('aria-disabled', 'true');
    window.setTimeout(function () {
      item.savedToAssets = true;
      saveCreations();
      if (button.isConnected) {
        button.classList.remove('is-loading');
        button.classList.add('is-saved');
        button.setAttribute('aria-busy', 'false');
        button.setAttribute('aria-disabled', 'false');
        button.setAttribute('aria-pressed', 'true');
        button.setAttribute('aria-label', '已保存到资产');
        button.setAttribute('title', '已保存到资产');
      }
      showToast('已保存到资产');
    }, 1200);
  }

  function saveMusicWorkToAssets(button, item) {
    if (!button || !item || button.classList.contains('is-loading') || button.classList.contains('is-saved')) return;
    button.classList.add('is-loading');
    button.setAttribute('aria-label', '正在保存到资产');
    button.setAttribute('aria-busy', 'true');
    button.setAttribute('aria-disabled', 'true');
    window.setTimeout(function () {
      if (item.local) {
        var creation = state.creations.find(function (entry) { return entry.id === item.id; });
        if (creation) {
          creation.savedToAssets = true;
          saveCreations();
        }
      } else {
        state.musicWorkSavedAssets['preset:' + item.trackId] = true;
        saveMusicWorkSavedAssets();
      }
      if (button.isConnected) {
        button.classList.remove('is-loading');
        button.classList.add('is-saved');
        button.setAttribute('aria-busy', 'false');
        button.setAttribute('aria-disabled', 'false');
        button.setAttribute('aria-pressed', 'true');
        button.setAttribute('aria-label', '已保存到资产');
        button.setAttribute('title', '已保存到资产');
      }
      showToast('已保存到资产');
    }, 1200);
  }

  function removeCreation(id) {
    state.creations = state.creations.filter(function (item) { return item.id !== id; });
    saveCreations();
    renderHomeState();
    if (viewEls.video) renderVideoResults();
    showToast('已从本地列表移除');
  }

  function creationTimeText(timestamp) {
    var diff = Math.max(0, Date.now() - Number(timestamp || Date.now()));
    if (diff < 60000) return '刚刚';
    if (diff < 3600000) return Math.floor(diff / 60000) + ' 分钟前';
    if (diff < 86400000) return Math.floor(diff / 3600000) + ' 小时前';
    return new Date(Number(timestamp)).toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' });
  }

  function classicModelName(item) {
    if (item.type === 'video') return item.modelName || 'Seedance 2.0';
    if (item.type === 'image') return item.modelName || 'GT Image 2.6 flare';
    if (item.type === 'music') return item.modelName || 'Suno V6';
    var tool = WORKSPACE_TOOLS.find(function (entry) { return entry.id === item.toolId; });
    return tool ? tool.title : 'Egghill AI';
  }

  function classicWorkTitle(item) {
    if (item.type === 'music') return '音乐生成';
    if (item.type === 'video') return '视频生成';
    if (item.type === 'image') return '图片生成';
    return '工具处理';
  }

  function classicDate(timestamp) {
    var date = new Date(Number(timestamp || Date.now()));
    function pad(value) { return value < 10 ? '0' + value : String(value); }
    return date.getFullYear() + '/' + pad(date.getMonth() + 1) + '/' + pad(date.getDate()) + ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes()) + ':' + pad(date.getSeconds());
  }

  function assetSaveStateLabel(saved) {
    return saved ? '已保存到资产' : '保存到资产';
  }

  function classicWorkHtml(item) {
    var cover = item.cover ? '<img src="' + esc(item.cover) + '" alt="">' : '<span class="egg-soda-classic-work__placeholder">' + esc(creationLabel(item.type).slice(0, 1)) + '</span>';
    var saved = !!item.savedToAssets;
    return '<article class="egg-soda-classic-work" data-work-id="' + esc(item.id) + '">' +
        '<button type="button" class="egg-soda-classic-work__thumb" data-work-open aria-label="打开' + esc(item.title) + '">' + cover + '</button>' +
        '<div class="egg-soda-classic-work__main">' +
          '<div class="egg-soda-classic-work__head"><div><h3>' + classicWorkTitle(item) + '</h3><span>模型: ' + esc(classicModelName(item)) + '</span></div><i>生成成功</i></div>' +
          '<p class="egg-soda-classic-work__time">创建时间: ' + classicDate(item.createdAt) + '</p>' +
          '<p class="egg-soda-classic-work__subject">' + esc(item.title) + '</p>' +
          '<div class="egg-soda-classic-work__bottom"><div class="egg-soda-classic-work__tools">' +
            '<button type="button" data-work-action="retry" aria-label="重新生成" title="重新生成">' + svg('refresh', 15) + '</button>' +
            '<button type="button" data-work-action="download" aria-label="下载" title="下载">' + svg('download', 15) + '</button>' +
            '<button type="button" data-work-action="share" aria-label="分享" title="分享">' + svg('share', 15) + '</button>' +
            '<button type="button" data-work-action="edit" aria-label="继续编辑" title="继续编辑">' + svg('edit', 15) + '</button>' +
            '<button type="button" data-work-action="favorite" class="' + (item.favorite ? 'is-favorite' : '') + '" aria-label="收藏" title="收藏">' + svg('sparkles', 15) + '</button>' +
            '<button type="button" data-work-action="asset" aria-label="加入素材库" title="加入素材库">' + svg('imagePlus', 15) + '</button>' +
            '<button type="button" data-work-remove aria-label="删除' + esc(item.title) + '" title="删除">' + svg('trash', 15) + '</button>' +
          '</div><div class="egg-soda-classic-work__meta"><button type="button" class="egg-soda-asset-save' + (saved ? ' is-saved' : '') + '" data-work-save-asset="' + esc(item.id) + '" aria-label="' + assetSaveStateLabel(saved) + '" aria-pressed="' + saved + '" title="' + assetSaveStateLabel(saved) + '">' +
            '<span class="egg-soda-asset-save__label">' + svg('folder', 14) + '<b>保存到资产</b></span>' +
            '<span class="egg-soda-asset-save__loader" aria-hidden="true"></span>' +
            '<span class="egg-soda-asset-save__check" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="m5.2 12.4 4.2 4.2 9.4-9.5"/></svg></span>' +
          '</button></div></div>' +
        '</div>' +
      '</article>';
  }

  function getMusicWorksItems() {
    var localItems = state.creations.filter(function (item) { return item.type === 'music'; }).map(function (item, index) {
      var linked = item.trackId ? TRACKS.find(function (track) { return track.id === item.trackId; }) : TRACKS.find(function (track) { return track.cover === item.cover; });
      if (!linked) linked = TRACKS[index % TRACKS.length] || null;
      var model = /mureka/i.test((item.meta || '') + ' ' + (item.modelName || '')) ? 'Mureka' : 'Suno';
      return {
        id: item.id,
        trackId: item.id,
        title: item.title,
        artist: '我的作品',
        cover: item.cover || (linked ? linked.cover : ''),
        model: model,
        date: classicDate(item.createdAt),
        favorite: !!item.favorite,
        savedToAssets: !!item.savedToAssets,
        local: true
      };
    });
    var presetItems = TRACKS.map(function (track) {
      return {
        id: 'preset-' + track.id,
        trackId: track.id,
        title: track.title,
        artist: track.artist,
        cover: track.cover,
        model: 'Suno',
        date: '2026/12/17',
        favorite: !!state.musicWorkFavorites['preset:' + track.id],
        savedToAssets: !!state.musicWorkSavedAssets['preset:' + track.id],
        local: false
      };
    });
    return localItems.concat(presetItems);
  }

  function musicWorksRowHtml(item) {
    var active = state.playingTrackId === item.trackId && !state.trackPaused;
    var cover = item.cover ? '<img src="' + esc(item.cover) + '" alt="">' : '<span class="egg-soda-music-work__placeholder">' + svg('music', 20) + '</span>';
    var modelBadge = item.model === 'Mureka' ? 'Mureka/V2' : (item.model || 'Suno') + '/V6';
    var timeText = String(item.date || '').replace(/\//g, '-');
    return '<article class="egg-soda-music-work" data-music-work-id="' + esc(item.id) + '">' +
      '<button type="button" class="egg-soda-music-work__cover' + (active ? ' is-playing' : '') + '" data-music-work-play="' + esc(item.trackId) + '" aria-label="' + (active ? '暂停 ' : '播放 ') + esc(item.title) + '">' + cover + '<span>' + svg(active ? 'pause' : 'play', 14) + '</span></button>' +
      '<div class="egg-soda-music-work__info"><div class="egg-soda-music-work__title"><strong>' + esc(item.title) + '</strong><em>' + esc(modelBadge) + '</em></div><p class="egg-soda-music-work__meta"><time>' + esc(timeText) + '</time><small>已完成</small></p></div>' +
      '<div class="egg-soda-music-work__actions"><i class="egg-soda-music-work__status" title="已完成" aria-label="已完成"></i>' +
        '<button type="button" class="egg-soda-music-work__iconbtn egg-soda-music-work__favorite' + (item.favorite ? ' is-favorite' : '') + '" data-music-work-favorite="' + esc(item.id) + '" aria-label="' + (item.favorite ? '取消收藏 ' : '收藏 ') + esc(item.title) + '" aria-pressed="' + (!!item.favorite) + '" title="' + (item.favorite ? '取消收藏' : '收藏') + '">' + svg('heart', 15) + '</button>' +
        '<button type="button" class="egg-soda-asset-save egg-soda-music-work__asset-save' + (item.savedToAssets ? ' is-saved' : '') + '" data-music-work-save-asset="' + esc(item.id) + '" aria-label="' + (item.savedToAssets ? '已保存到资产' : '保存到资产') + '" aria-pressed="' + (!!item.savedToAssets) + '" title="' + (item.savedToAssets ? '已保存到资产' : '保存') + '">' +
          '<span class="egg-soda-asset-save__label">' + svg('folder', 13) + '<b>保存</b></span>' +
          '<span class="egg-soda-asset-save__loader" aria-hidden="true"></span>' +
          '<span class="egg-soda-asset-save__check" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="m5.2 12.4 4.2 4.2 9.4-9.5"/></svg></span>' +
        '</button>' +
        '<button type="button" class="egg-soda-music-work__iconbtn egg-soda-music-work__more" data-music-work-more="' + esc(item.id) + '" aria-label="更多操作" title="更多操作"><span aria-hidden="true">⋯</span></button></div>' +
    '</article>';
  }

  function renderMusicWorksList() {
    if (!els.musicWorksBody) return;
    var allItems = getMusicWorksItems();
    var filter = state.musicWorksFilter || 'all';
    var items = allItems.filter(function (item) {
      if (filter === 'favorite') return item.favorite;
      if (filter === 'suno' || filter === 'mureka') return item.model.toLowerCase() === filter;
      return true;
    });
    if (els.musicWorksTriggerCount) els.musicWorksTriggerCount.textContent = String(allItems.length);
    if (els.musicWorksCount) els.musicWorksCount.textContent = String(items.length);
    if (els.musicWorksFilters) {
      Array.prototype.forEach.call(els.musicWorksFilters.querySelectorAll('[data-music-works-filter]'), function (button) {
        var active = button.getAttribute('data-music-works-filter') === filter;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-selected', String(active));
      });
    }
    if (items.length) {
      els.musicWorksBody.innerHTML = items.map(musicWorksRowHtml).join('');
    } else {
      var emptyTitle = filter === 'favorite' ? '还没有收藏的音乐' : '这个模型下还没有作品';
      var emptyText = filter === 'favorite' ? '点一下作品右侧的星标，就能把它收进这里。' : '切换到“全部”查看其他已完成作品。';
      els.musicWorksBody.innerHTML = '<div class="egg-soda-music-works__empty"><span>' + svg(filter === 'favorite' ? 'star' : 'music', 25) + '</span><strong>' + emptyTitle + '</strong><p>' + emptyText + '</p></div>';
    }
  }

  var musicWorksAnimations = [];
  var musicWorksToken = 0;
  var MUSIC_WORKS_MOTION = 'cubic-bezier(.16,1,.3,1)';
  function cancelMusicWorksAnimations() {
    musicWorksAnimations.forEach(function (animation) { animation.cancel(); });
    musicWorksAnimations = [];
  }
  function musicWorksLocalRect(element) {
    var workspaceRect = els.workspace.getBoundingClientRect();
    var elementRect = element.getBoundingClientRect();
    return {
      left: elementRect.left - workspaceRect.left,
      top: elementRect.top - workspaceRect.top,
      width: elementRect.width,
      height: elementRect.height
    };
  }
  function musicWorksMotionFrame(rect, radius, opacity) {
    return {
      left: rect.left + 'px',
      top: rect.top + 'px',
      width: rect.width + 'px',
      height: rect.height + 'px',
      borderRadius: radius + 'px',
      opacity: opacity
    };
  }
  function openMusicWorksList() {
    if (!els.musicWorks || !els.musicWorksTrigger) return;
    cancelMusicWorksAnimations();
    var token = ++musicWorksToken;
    renderMusicWorksList();
    var triggerRect = musicWorksLocalRect(els.musicWorksTrigger);
    els.musicWorks.hidden = false;
    els.musicWorks.classList.add('is-open');
    els.musicWorks.setAttribute('aria-hidden', 'false');
    els.workspace.classList.add('is-music-works-open');
    els.musicWorksTrigger.setAttribute('aria-expanded', 'true');
    els.musicWorksTrigger.setAttribute('aria-label', '关闭作品列表');
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var settledTriggerRect = musicWorksLocalRect(els.musicWorksTrigger);
    var triggerAnimation = els.musicWorksTrigger.animate([
      { transform: 'translate(' + (triggerRect.left - settledTriggerRect.left) + 'px,' + (triggerRect.top - settledTriggerRect.top) + 'px) scale(' + (triggerRect.width / settledTriggerRect.width) + ',' + (triggerRect.height / settledTriggerRect.height) + ')', transformOrigin: 'top left' },
      { transform: 'translate(0,0) scale(1,1)', transformOrigin: 'top left' }
    ], { duration: 620, easing: MUSIC_WORKS_MOTION });
    musicWorksAnimations.push(triggerAnimation);
    var targetRect = musicWorksLocalRect(els.musicWorks);
    var panelAnimation = els.musicWorks.animate([
      musicWorksMotionFrame(triggerRect, 9, .86),
      musicWorksMotionFrame(targetRect, 0, 1)
    ], { duration: 720, easing: MUSIC_WORKS_MOTION, fill: 'both' });
    musicWorksAnimations.push(panelAnimation);
    Array.prototype.forEach.call(els.musicWorks.querySelectorAll('.egg-soda-music-works__head, .egg-soda-music-works__filters, .egg-soda-music-works__body'), function (child) {
      musicWorksAnimations.push(child.animate([
        { opacity: 0, transform: 'translateX(14px)' },
        { opacity: 0, offset: .2 },
        { opacity: 1, transform: 'translateX(0)' }
      ], { duration: 500, delay: 140, easing: MUSIC_WORKS_MOTION }));
    });
    panelAnimation.finished.then(function () {
      if (token !== musicWorksToken) return;
      panelAnimation.cancel();
      musicWorksAnimations = [];
    }).catch(function () {});
  }
  function closeMusicWorksList(immediate, restoreFocus) {
    if (!els.musicWorks || !els.musicWorksTrigger || els.musicWorks.hidden) return;
    cancelMusicWorksAnimations();
    var token = ++musicWorksToken;
    els.musicWorksTrigger.setAttribute('aria-expanded', 'false');
    els.musicWorksTrigger.setAttribute('aria-label', '打开作品列表');
    if (restoreFocus) els.musicWorksTrigger.focus();
    if (immediate || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      els.musicWorks.hidden = true;
      els.musicWorks.classList.remove('is-open');
      els.workspace.classList.remove('is-music-works-open');
      els.musicWorks.setAttribute('aria-hidden', 'true');
      return;
    }
    var panelRect = musicWorksLocalRect(els.musicWorks);
    var triggerRect = musicWorksLocalRect(els.musicWorksTrigger);
    if (els.views) {
      els.views.style.transition = 'none';
      els.workspace.classList.remove('is-music-works-open');
      els.views.getBoundingClientRect();
      triggerRect = musicWorksLocalRect(els.musicWorksTrigger);
      els.workspace.classList.add('is-music-works-open');
      els.views.getBoundingClientRect();
      els.views.style.transition = '';
      els.workspace.classList.remove('is-music-works-open');
    }
    var panelAnimation = els.musicWorks.animate([
      musicWorksMotionFrame(panelRect, 0, 1),
      musicWorksMotionFrame(triggerRect, 9, .18)
    ], { duration: 680, easing: MUSIC_WORKS_MOTION, fill: 'both' });
    musicWorksAnimations.push(panelAnimation);
    Array.prototype.forEach.call(els.musicWorks.querySelectorAll('.egg-soda-music-works__head, .egg-soda-music-works__filters, .egg-soda-music-works__body'), function (child) {
      musicWorksAnimations.push(child.animate([
        { opacity: 1, transform: 'translateX(0)' },
        { opacity: 0, transform: 'translateX(10px)' }
      ], { duration: 180, easing: 'ease-in' }));
    });
    panelAnimation.finished.then(function () {
      if (token !== musicWorksToken) return;
      panelAnimation.cancel();
      els.musicWorks.hidden = true;
      els.musicWorks.classList.remove('is-open');
      els.workspace.classList.remove('is-music-works-open');
      els.musicWorks.setAttribute('aria-hidden', 'true');
      musicWorksAnimations = [];
    }).catch(function () {});
  }

  function getWorkPrompt(kind) {
    if (!state.workPrompts) state.workPrompts = { image: createWorkPrompt(), video: createWorkPrompt() };
    if (!state.workPrompts[kind]) state.workPrompts[kind] = createWorkPrompt();
    return state.workPrompts[kind];
  }
  function workPromptHtml(kind) {
    var prompt = getWorkPrompt(kind);
    var isVideo = kind === 'video';
    var label = isVideo ? '视频创作' : '图片创作';
    var model = isVideo ? 'Seedance 2.0' : WORK_IMAGE_MODELS[(prompt.modelIndex || 0) % WORK_IMAGE_MODELS.length];
    var refs = prompt.refs.length ? '<div class="egg-soda-work-refs">' + prompt.refs.map(function (name, index) { return '<span>' + esc(name) + '<button type="button" data-work-ref-remove="' + index + '" aria-label="移除' + esc(name) + '">×</button></span>'; }).join('') + '</div>' : '';
    var preview = buildPromptPreview(isVideo ? 'video' : 'home', prompt.draft, prompt.refs, 'workspace');
    if (!isVideo) {
      var imageHint = '温馨提示: 描述你想要生成的内容，并在下方调整生成参数。使用@可快速引用上传的文件。&#10;单张参考图建议小于 10MB，最多 5 张参考图 | 图片：10张 &lt; 10M';
      return '<section class="egg-soda-work-composer egg-soda-work-composer--image" data-work-composer="image" aria-label="图片创作提示词">' +
        '<div class="egg-soda-imageprompt__top">' +
          '<button type="button" class="egg-soda-work-upload egg-soda-imageprompt__upload" data-work-upload="image" title="添加参考素材">' + svg('imagePlus', 18) + '<span>上传<br>图片</span></button>' +
          '<div class="egg-soda-imageprompt__top-actions">' +
            '<button type="button" data-work-expand-prompt aria-expanded="false" aria-label="展开提示词编辑区" title="展开编辑">' + svg('maximize', 17) + '</button>' +
            '<button type="button" data-work-preview="image" aria-expanded="' + (prompt.previewOpen ? 'true' : 'false') + '" aria-label="预览提示词" title="预览提示词">' + svg('sparkles', 18) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="egg-soda-imageprompt__editor">' +
          '<textarea class="egg-soda-work-composer__input" data-work-prompt rows="3" maxlength="100000" aria-label="图片创作描述" placeholder="' + imageHint + '">' + esc(prompt.draft) + '</textarea>' +
          refs +
          '<span class="egg-soda-imageprompt__count"><b data-work-count>' + prompt.draft.length + '</b>/100000</span>' +
        '</div>' +
        '<div class="egg-soda-work-preview"' + (prompt.previewOpen ? '' : ' hidden') + '><div class="egg-soda-work-preview__head"><strong>提示词预览</strong><button type="button" data-work-copy-preview="image">复制</button></div><div class="egg-soda-work-preview__body">' + esc(preview) + '</div></div>' +
        '<div class="egg-soda-imageprompt__toolbar">' +
          '<div class="egg-soda-imageprompt__params">' +
            '<button type="button" class="egg-soda-imageprompt__select" data-work-cycle-model="image" title="切换模型"><span>' + esc(model) + '</span>' + svg('chevronRight', 12) + '</button>' +
            '<button type="button" data-work-param="quality" title="切换生成质量">' + esc(prompt.quality) + '</button>' +
            '<i>·</i><button type="button" data-work-param="resolution" title="切换分辨率">' + esc(prompt.resolution) + '</button>' +
            '<i>·</i><button type="button" data-work-param="format" title="切换输出格式">' + esc(prompt.format) + '</button>' +
            '<button type="button" class="egg-soda-imageprompt__insert" data-work-insert><span>' + svg('edit', 14) + '</span>插入提示词</button>' +
          '</div>' +
          '<div class="egg-soda-imageprompt__end">' +
            '<button type="button" class="egg-soda-imageprompt__scale" data-work-cycle-scale="image" title="切换生成倍率"><span>1x</span>' + svg('chevronRight', 12) + '</button>' +
            '<span class="egg-soda-imageprompt__credit">' + svg('sparkles', 14) + '<b>3积分</b></span>' +
            '<button type="button" class="egg-soda-work-composer__send' + (prompt.busy ? ' is-busy' : '') + '" data-work-submit="image" aria-label="生成图片" title="生成图片"' + (prompt.busy ? ' disabled aria-busy="true"' : '') + '><span class="egg-soda-visually-hidden">生成图片</span>' + svg('arrowUp', 17) + '</button>' +
          '</div>' +
        '</div>' +
        '<input type="file" accept="image/*" multiple hidden data-work-file="image">' +
      '</section>';
    }
    var placeholder = '描述你想生成的视频画面、镜头运动与氛围…';
    return '<section class="egg-soda-work-composer" data-work-composer="video" aria-label="视频创作提示词">' +
      '<div class="egg-soda-work-composer__body">' +
        '<button type="button" class="egg-soda-work-upload" data-work-upload="video" title="添加参考素材">' + svg('video', 18) + '<span>上传视频</span></button>' +
        '<div class="egg-soda-work-composer__field">' +
          '<textarea class="egg-soda-work-composer__input" data-work-prompt rows="3" maxlength="2000" aria-label="视频创作描述" placeholder="' + placeholder + '">' + esc(prompt.draft) + '</textarea>' +
          refs +
        '</div>' +
      '</div>' +
      '<div class="egg-soda-work-composer__actions">' +
        '<div class="egg-soda-work-composer__tools">' +
          '<button type="button" data-work-preview="video" aria-expanded="' + (prompt.previewOpen ? 'true' : 'false') + '">' + svg('sparkles', 15) + '<span>预览提示词</span></button>' +
        '</div>' +
        '<span class="egg-soda-work-composer__model">模型 · ' + model + '</span>' +
        '<button type="button" class="egg-soda-work-composer__send' + (prompt.busy ? ' is-busy' : '') + '" data-work-submit="video" aria-label="生成视频" title="生成视频"' + (prompt.busy ? ' disabled aria-busy="true"' : '') + '><span class="egg-soda-visually-hidden">生成视频</span>' + svg('arrowUp', 17) + '</button>' +
      '</div>' +
      '<div class="egg-soda-work-preview"' + (prompt.previewOpen ? '' : ' hidden') + '><div class="egg-soda-work-preview__head"><strong>提示词预览</strong><button type="button" data-work-copy-preview="video">复制</button></div><div class="egg-soda-work-preview__body">' + esc(preview) + '</div></div>' +
      '<input type="file" accept="image/*,video/*" multiple hidden data-work-file="video">' +
    '</section>';
  }
  function submitWorkPrompt(kind, button) {
    var prompt = getWorkPrompt(kind);
    var composer = button.closest('[data-work-composer]');
    var input = composer && composer.querySelector('[data-work-prompt]');
    if (input) prompt.draft = input.value;
    if (!prompt.draft.trim()) {
      if (composer) { composer.classList.remove('needs-input'); void composer.offsetWidth; composer.classList.add('needs-input'); window.setTimeout(function () { composer.classList.remove('needs-input'); }, 620); }
      if (input) input.focus();
      showToast('先描述你想创作的内容');
      return;
    }
    if (prompt.busy) return;
    var text = prompt.draft.trim();
    prompt.busy = true;
    button.disabled = true;
    button.classList.add('is-busy');
    button.setAttribute('aria-busy', 'true');
    window.setTimeout(function () {
      prompt.busy = false;
      prompt.draft = '';
      prompt.refs = [];
      prompt.previewOpen = false;
      var isVideo = kind === 'video';
      pushCreation({ title: text.slice(0, 18) + (isVideo ? ' · 视频草稿' : ' · 图片草稿'), type: isVideo ? 'video' : 'image', cover: isVideo ? TRACKS[8].cover : '/home-content/assets/toolbelt/ai-cover.jpg', meta: isVideo ? 'AI 视频 · Seedance 2.0 · 5 秒镜头' : 'AI 图片 · ' + WORK_IMAGE_MODELS[(prompt.modelIndex || 0) % WORK_IMAGE_MODELS.length] + ' · ' + prompt.resolution + ' · ' + prompt.format });
      showToast(isVideo ? '视频已生成，结果已加入作品列表' : '图片已生成，结果已加入作品列表');
    }, 900);
  }

  function renderHomeState() {
    if (!viewEls.home) return;
    var home = viewEls.home.querySelector('#eggSodaHome');
    var homeDefault = viewEls.home.querySelector('#eggSodaHomeDefault');
    var library = viewEls.home.querySelector('#eggSodaLibrary');
    if (!home || !homeDefault || !library) return;
    renderMusicWorksList();
    var imageItems = state.creations.filter(function (item) { return item.type === 'image'; });
    var hasData = imageItems.length > 0;
    homeDefault.hidden = hasData;
    library.hidden = !hasData;
    home.classList.toggle('has-library', hasData);
    home.classList.toggle('is-media-empty', !hasData);
    viewEls.home.classList.toggle('is-media-empty', !hasData);
    if (!hasData) {
      homeDefault.innerHTML = '<div class="egg-soda-result-empty"><span>' + svg('image', 30) + '</span><h3>暂无图片生成结果</h3><p>在左侧描述你想要的画面，生成结果会保存在这里。</p></div>';
      library.innerHTML = '';
      if (viewEls.video) renderVideoResults();
      return;
    }
    homeDefault.innerHTML = '';
    library.innerHTML = '<div class="egg-soda-work-scroll"><div class="egg-soda-classic-list">' + imageItems.map(classicWorkHtml).join('') + '</div></div>' + workPromptHtml('image');
    if (viewEls.video) renderVideoResults();
  }

  function openCreationItem(id) {
    var item = state.creations.find(function (entry) { return entry.id === id; });
    if (!item) return;
    if (item.type === 'video') addTab('video');
    else if (item.type === 'tool' && item.toolId && WORKSPACE_TOOLS.some(function (tool) { return tool.id === item.toolId; })) addToolTab(item.toolId);
    else addTab('editor');
  }

  function toolControlHtml(control, index) {
    var key = index;
    if (control.type === 'select') {
      return '<label class="egg-soda-control"><span>' + esc(control.label) + '</span><select data-tool-control="' + key + '">' + control.options.map(function (option) { return '<option' + (option === control.value ? ' selected' : '') + '>' + esc(option) + '</option>'; }).join('') + '</select></label>';
    }
    if (control.type === 'range') {
      return '<label class="egg-soda-control egg-soda-control--range"><span>' + esc(control.label) + '<output>' + Number(control.value) + '%</output></span><input type="range" min="0" max="100" value="' + Number(control.value) + '" data-tool-control="' + key + '"></label>';
    }
    if (control.type === 'textarea') {
      return '<label class="egg-soda-control"><span>' + esc(control.label) + '</span><textarea rows="3" data-tool-control="' + key + '" placeholder="' + esc(control.placeholder || '') + '">' + esc(control.value || '') + '</textarea></label>';
    }
    return '<label class="egg-soda-control"><span>' + esc(control.label) + '</span><input type="text" value="' + esc(control.value || '') + '" data-tool-control="' + key + '" placeholder="' + esc(control.placeholder || '') + '"></label>';
  }

  function toolPreviewHtml(tool) {
    if (tool.preview === 'video') {
      return '<div class="egg-soda-tool-preview__video"><div class="egg-soda-tool-preview__scene"><span>' + svg('video', 24) + '</span><strong>源视频预览</strong><small>拖动时间线，在下方选择裁剪范围</small></div><div class="egg-soda-tool-preview__crop"><i></i><i></i></div><div class="egg-soda-tool-preview__timeline">' + Array.from({ length: 18 }).map(function (_, i) { return '<span style="opacity:' + (0.35 + (i % 5) * 0.1) + '"></span>'; }).join('') + '</div></div>';
    }
    if (tool.preview === 'stems') {
      return '<div class="egg-soda-tool-preview__stems">' + ['人声', '鼓组', '贝斯', '伴奏'].map(function (name, row) { return '<div><span>' + name + '</span><p>' + Array.from({ length: 32 }).map(function (_, i) { return '<i style="height:' + (18 + Math.abs(Math.sin((i + 1) * (row + 1.4) * 0.7)) * 64) + '%"></i>'; }).join('') + '</p></div>'; }).join('') + '</div>';
    }
    if (tool.preview === 'master') {
      return '<div class="egg-soda-tool-preview__master"><div class="egg-soda-tool-preview__disc">' + svg('sliders', 26) + '</div><div><span class="egg-soda-kicker">MASTER PREVIEW</span><h3>母带前后对比</h3><p>处理后将在这里实时展示响度、动态与频谱变化。</p><div class="egg-soda-tool-preview__eq">' + Array.from({ length: 24 }).map(function (_, i) { return '<i style="height:' + (18 + Math.abs(Math.sin(i * 0.8)) * 66) + '%"></i>'; }).join('') + '</div></div></div>';
    }
    if (tool.preview === 'text') {
      return '<div class="egg-soda-tool-preview__lyrics"><span class="egg-soda-kicker">LYRIC DRAFT</span><h3>歌词会显示在这里</h3><p>输入主题和创作要求后，AI 会按主歌、副歌结构生成可继续修改的歌词。</p><div><i></i><i></i><i></i><i></i></div></div>';
    }
    return '<div class="egg-soda-tool-preview__wave"><span class="egg-soda-kicker">AUDIO PREVIEW</span><div>' + Array.from({ length: 54 }).map(function (_, i) { return '<i style="height:' + (12 + Math.abs(Math.sin(i * 0.72)) * 74) + '%"></i>'; }).join('') + '</div><p>调整右侧参数后开始生成，可在此试听处理结果。</p></div>';
  }

  function buildToolView(tool) {
    var view = document.createElement('div');
    view.className = 'egg-soda-view egg-soda-toolview';
    view.dataset.view = 'tool-' + tool.id;
    view.hidden = true;
    view.innerHTML = '<div class="egg-soda-toolpage" data-tool-page="' + tool.id + '">' +
        '<div class="egg-soda-toolpage__head"><div><span class="egg-soda-kicker">WORKSPACE TOOL · ' + esc(tool.title.toUpperCase()) + '</span><h1>' + esc(tool.title) + '</h1><p>' + esc(tool.description) + '</p></div><span class="egg-soda-toolpage__meta">' + esc(tool.meta) + '</span></div>' +
        '<div class="egg-soda-toolpage__body"><section class="egg-soda-tool-preview egg-soda-tool-preview--' + tool.preview + '" data-tool-tone="' + tool.tone + '">' + toolPreviewHtml(tool) + '<div class="egg-soda-tool-result" hidden></div></section>' +
          '<aside class="egg-soda-tool-settings"><div class="egg-soda-tool-settings__title"><span>处理设置</span><button type="button" data-tool-reset>恢复默认</button></div>' + tool.controls.map(toolControlHtml).join('') +
            '<div class="egg-soda-tool-progress" hidden><i></i></div><button type="button" class="egg-soda-primary egg-soda-tool-run" data-tool-run>' + esc(tool.action) + '</button><small>演示模式 · 结果仅保存在本地浏览器</small>' +
          '</aside></div></div>';
    var runButton = view.querySelector('[data-tool-run]');
    var progress = view.querySelector('.egg-soda-tool-progress');
    var fill = progress.querySelector('i');
    var result = view.querySelector('.egg-soda-tool-result');
    var timer = null;
    view.addEventListener('input', function (event) {
      if (event.target.matches('input[type="range"]')) {
        var output = event.target.closest('.egg-soda-control').querySelector('output');
        if (output) output.textContent = event.target.value + '%';
      }
    });
    runButton.addEventListener('click', function () {
      if (timer) return;
      var progressValue = 0;
      runButton.disabled = true;
      runButton.textContent = '处理中 0%';
      progress.hidden = false;
      result.hidden = true;
      timer = window.setInterval(function () {
        progressValue += 8;
        fill.style.width = progressValue + '%';
        runButton.textContent = progressValue < 100 ? '处理中 ' + progressValue + '%' : '处理完成';
        if (progressValue < 100) return;
        window.clearInterval(timer);
        timer = null;
        view._toolTimer = null;
        runButton.disabled = false;
        runButton.textContent = '再处理一次';
        var firstControl = view.querySelector('[data-tool-control]');
        var selected = firstControl && firstControl.value ? firstControl.value : tool.title + '结果';
        result.innerHTML = '<span>' + svg('check', 17) + '</span><div><strong>' + esc(tool.title) + '处理完成</strong><small>' + esc(selected) + ' · 已保存到我的作品</small></div>';
        result.hidden = false;
        pushCreation({ title: tool.title + ' · ' + selected, type: 'tool', toolId: tool.id, meta: tool.title + ' · 本地处理结果', cover: TRACKS[WORKSPACE_TOOLS.indexOf(tool) % TRACKS.length].cover });
        showToast(tool.title + '结果已加入「我的作品」');
      }, 95);
      view._toolTimer = timer;
    });
    view.querySelector('[data-tool-reset]').addEventListener('click', function () {
      if (timer) { window.clearInterval(timer); timer = null; view._toolTimer = null; }
      view.querySelectorAll('[data-tool-control]').forEach(function (control, index) {
        var config = tool.controls[index];
        control.value = config.value;
        if (control.type === 'range') control.closest('.egg-soda-control').querySelector('output').textContent = config.value + '%';
      });
      result.hidden = true;
      progress.hidden = true;
      fill.style.width = '0%';
      runButton.disabled = false;
      runButton.textContent = tool.action;
      showToast('已恢复默认设置');
    });
    return view;
  }

  function initDots() {
    if (!dotCanvas || !dotCtx) return;
    function resize() {
      var rect = dotCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      dotCanvas.width = Math.round(rect.width * dpr);
      dotCanvas.height = Math.round(rect.height * dpr);
      dotCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dotSize = { w: rect.width, h: rect.height };
    }
    resize();
    window.addEventListener('resize', resize);
    var host = dotCanvas.parentElement;
    host.addEventListener('pointermove', function (event) {
      var r = dotCanvas.getBoundingClientRect();
      dotPointer.x = event.clientX - r.left;
      dotPointer.y = event.clientY - r.top;
    });
    host.addEventListener('pointerleave', function () { dotPointer.x = -9999; dotPointer.y = -9999; });
    function draw(ts) {
      if (dotsVisible && dotSize.w > 0 && dotSize.h > 0) {
        var w = dotSize.w, h = dotSize.h;
        dotCtx.clearRect(0, 0, w, h);
        var gap = 20;
        var cx = w * 0.5, cy = h * 0.34;
        var t = ts * 0.001;
        for (var y = gap / 2; y < h; y += gap) {
          for (var x = gap / 2; x < w; x += gap) {
            var dx = x - cx, dy = (y - cy) * 1.15;
            var d = Math.sqrt(dx * dx + dy * dy);
            var falloff = Math.max(0, 1 - d / (Math.min(w * 0.46, h * 0.62)));
            if (falloff <= 0) continue;
            var pulse = 0.5 + 0.5 * Math.sin(t * 1.35 + d * 0.045);
            var alpha = falloff * falloff * (0.16 + 0.22 * pulse);
            var pd = Math.sqrt((x - dotPointer.x) * (x - dotPointer.x) + (y - dotPointer.y) * (y - dotPointer.y));
            if (pd < 70) alpha += (1 - pd / 70) * 0.35;
            dotCtx.fillStyle = 'rgba(' + Math.round(118 + 68 * falloff) + ',' + Math.round(182 + 45 * falloff) + ',' + Math.round(110 + 35 * falloff) + ',' + alpha.toFixed(3) + ')';
            dotCtx.beginPath();
            dotCtx.arc(x, y, 1.15 + falloff * 0.65, 0, Math.PI * 2);
            dotCtx.fill();
          }
        }
      }
      dotRaf = requestAnimationFrame(draw);
    }
    if (!dotRaf) dotRaf = requestAnimationFrame(draw);
  }

  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { els.toast.classList.remove('is-visible'); }, 2200);
  }

  function applyWorkLayout() {
    var gallery = state.workLayout === 'gallery';
    if (studio) studio.classList.toggle('is-gallery', gallery);
    if (els.galleryToggle) {
      els.galleryToggle.innerHTML = svg(gallery ? 'chatList' : 'grid', 17);
      els.galleryToggle.setAttribute('aria-pressed', String(gallery));
      els.galleryToggle.setAttribute('aria-label', gallery ? '切换到列表视图' : '切换到画廊视图');
      els.galleryToggle.title = gallery ? '列表视图' : '画廊视图';
    }
  }
  function loadWorkLayout() {
    state.workLayout = 'list';
    try { if (window.localStorage.getItem(WORK_LAYOUT_KEY) === 'gallery') state.workLayout = 'gallery'; } catch (error) {}
    applyWorkLayout();
  }
  function toggleWorkLayout() {
    state.workLayout = state.workLayout === 'gallery' ? 'list' : 'gallery';
    try { window.localStorage.setItem(WORK_LAYOUT_KEY, state.workLayout); } catch (error) {}
    applyWorkLayout();
    showToast(state.workLayout === 'gallery' ? '已切换到画廊视图' : '已切换到列表视图');
  }

  function renderHumanModeSwitch() {
    if (!els.humanMode) return;
    var active = state.tabs.find(function (tab) { return tab.id === state.activeTabId; });
    var activeView = active && (active.view || active.type);
    els.humanMode.hidden = activeView !== 'profile';
    if (studio) studio.classList.toggle('is-profile-chat', activeView === 'profile');
    if (els.modelBtn) els.modelBtn.hidden = activeView === 'profile';
    if (els.assetBtn) els.assetBtn.hidden = activeView === 'profile';
    Array.prototype.forEach.call(els.humanMode.querySelectorAll('[data-human-mode]'), function (button) {
      var selected = button.getAttribute('data-human-mode') === state.humanMode;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
  }
  function setHumanMode(mode) {
    if (mode !== 'train' && mode !== 'test') return;
    var active = state.tabs.find(function (tab) { return tab.id === state.activeTabId; });
    if (!active || (active.view || active.type) !== 'profile') return;
    state.humanMode = mode;
    var nextKey = chatKeyForView('profile');
    if (state.chatModuleKey !== nextKey) {
      if (state.activePopover) closePopovers();
      state.chatModuleKey = nextKey;
      refreshChatModule(true);
    }
    renderHumanModeSwitch();
  }

  function renderTabs() {
    els.tabList.innerHTML = state.tabs.map(function (tab) {
      var active = tab.id === state.activeTabId;
      return '<div class="egg-soda-tab' + (active ? ' is-active' : '') + '" role="tab" tabindex="0" aria-selected="' + active + '" data-tab-id="' + tab.id + '">' +
        '<span class="egg-soda-tab__icon" aria-hidden="true">' + svg(tab.icon || 'image', 18) + '</span>' +
        '<span class="egg-soda-tab__label">' + esc(tab.title) + '</span>' +
        (tab.removable ? '<button type="button" class="egg-soda-tab__close" data-close-tab="' + tab.id + '" aria-label="关闭' + esc(tab.title) + '页签" title="关闭页签">×</button>' : '') +
      '</div>';
    }).join('');
    window.requestAnimationFrame(function () {
      var active = els.tabList.querySelector('.egg-soda-tab.is-active');
      if (!active) return;
      var left = active.offsetLeft;
      var right = left + active.offsetWidth;
      if (left < els.tabList.scrollLeft) els.tabList.scrollLeft = left;
      else if (right > els.tabList.scrollLeft + els.tabList.clientWidth) els.tabList.scrollLeft = right - els.tabList.clientWidth;
    });
  }

  function updateViewVisibility() {
    var active = state.tabs.find(function (tab) { return tab.id === state.activeTabId; }) || state.tabs[0];
    if (!active) return;
    var activeView = active.view || active.type;
    Object.keys(viewEls).forEach(function (key) {
      viewEls[key].hidden = key !== activeView;
    });
    dotsVisible = !!studio && !studio.hidden && activeView === 'home';
    if (els.musicWorksTrigger) els.musicWorksTrigger.hidden = activeView !== 'editor';
    if (activeView !== 'editor' && els.musicWorks && !els.musicWorks.hidden) closeMusicWorksList(true, false);
    if (els.galleryToggle) els.galleryToggle.hidden = activeView !== 'home' && activeView !== 'video';
    renderHumanModeSwitch();
    if (activeView === 'editor') updateEditorProgress();
  }

  function activateTab(id) {
    var nextTab = state.tabs.find(function (tab) { return tab.id === id; });
    if (!nextTab) return;
    state.activeTabId = id;
    var nextChatKey = chatKeyForView(nextTab.view || nextTab.type);
    if (nextChatKey && nextChatKey !== state.chatModuleKey) {
      if (state.activePopover) closePopovers();
      state.chatModuleKey = nextChatKey;
      refreshChatModule(true);
    }
    renderTabs();
    updateViewVisibility();
    saveWorkspaceTabs();
  }

  function addTab(type) {
    closeMore();
    var wanted = type === 'profile' ? 'profile' : (type === 'editor' || type === 'music' ? 'editor' : (type === 'video' ? 'video' : 'home'));
    var tab = state.tabs.find(function (item) { return item.view === wanted; });
    if (tab) activateTab(tab.id);
  }

  function addToolTab(toolId) {
    var tool = WORKSPACE_TOOLS.find(function (item) { return item.id === toolId; });
    if (!tool) return;
    var id = 'tab-tool-' + tool.id;
    var existing = state.tabs.find(function (tab) { return tab.id === id; });
    if (!existing) {
      var viewKey = 'tool-' + tool.id;
      if (!viewEls[viewKey]) {
        viewEls[viewKey] = buildToolView(tool);
        els.views.appendChild(viewEls[viewKey]);
      }
      state.tabs.push({ id: id, type: 'tool', view: viewKey, title: tool.title, icon: tool.icon, toolId: tool.id, removable: true });
    }
    closeMore();
    activateTab(id);
    showToast('已打开工具：' + tool.title);
  }

  function closeToolTab(id) {
    var index = state.tabs.findIndex(function (tab) { return tab.id === id && tab.removable; });
    if (index < 0) return;
    var wasActive = state.activeTabId === id;
    var removed = state.tabs.splice(index, 1)[0];
    var view = viewEls[removed.view];
    if (view) {
      if (view._toolTimer) window.clearInterval(view._toolTimer);
      view.remove();
    }
    delete viewEls[removed.view];
    if (wasActive) {
      var fallback = state.tabs[Math.max(0, index - 1)] || state.tabs[0];
      state.activeTabId = fallback.id;
    }
    renderTabs();
    updateViewVisibility();
    saveWorkspaceTabs();
  }

  function openToolPicker() {
    var cards = WORKSPACE_TOOLS.map(function (tool) {
      var opened = state.tabs.some(function (tab) { return tab.toolId === tool.id; });
      return '<button type="button" class="egg-soda-toolpick" data-soda-add-tool="' + tool.id + '">' +
          '<span class="egg-soda-toolpick__icon" data-tone="' + tool.tone + '">' + svg(tool.icon, 20) + '</span>' +
          '<span><strong>' + esc(tool.title) + '</strong><small>' + esc(tool.description.slice(0, 29)) + '</small></span>' +
          '<i>' + (opened ? '已打开' : '添加页签') + '</i>' +
        '</button>';
    }).join('');
    openMoreModal('<div class="egg-soda-more__panel egg-soda-toolpicker" role="dialog" aria-modal="true" aria-labelledby="eggSodaToolPickerTitle">' +
      '<div class="egg-soda-more__head"><div><h2 id="eggSodaToolPickerTitle">从工具箱添加页签</h2><p>选择工具后会在固定页签后追加使用页，可随时切换或关闭。</p></div><button type="button" class="egg-soda-more__close" data-soda-close-modal aria-label="关闭">×</button></div>' +
      '<div class="egg-soda-toolpicker__grid">' + cards + '</div></div>', els.addTab);
  }

  function renderPlaceholder() {
    if (!els.placeholder) return;
    var meta = CHAT_MODULE_META[state.chatModuleKey || 'home'];
    var text = meta ? meta.placeholder : '输入你的想法';
    if (meta) {
      els.input.setAttribute('aria-label', meta.placeholder);
      var welcomeTitle = els.welcome.querySelector('h1');
      var welcomeText = els.welcome.querySelector('p');
      if (welcomeTitle) welcomeTitle.textContent = meta.welcomeTitle;
      if (welcomeText) welcomeText.textContent = meta.welcomeText;
    }
    els.placeholder.innerHTML = text.split('').map(function (ch, index) {
      if (ch === ' ') return '<span class="egg-hint-char egg-hint-space" style="animation-delay:' + (index * 78) + 'ms">&nbsp;</span>';
      return '<span class="egg-hint-char" style="animation-delay:' + (index * 78) + 'ms">' + esc(ch) + '</span>';
    }).join('');
  }

  function updateComposerState() {
    if (!els.input) return;
    var value = els.input.value;
    var hasText = value.length > 0;
    els.placeholder.classList.toggle('is-hidden', hasText);
    els.composer.classList.toggle('has-text', hasText);
    els.input.style.height = 'auto';
    els.input.style.height = Math.min(120, Math.max(24, els.input.scrollHeight || 24)) + 'px';
    var chat = getCurrentChat();
    var sending = isChatSending(chat);
    var ready = !sending && (value.trim().length > 0 || (chat && chat.attachments.length > 0));
    els.send.classList.toggle('is-ready', ready);
    els.send.disabled = !ready;
    els.send.setAttribute('aria-disabled', String(!ready));
    els.send.setAttribute('aria-busy', String(!!sending));
    els.send.title = sending ? '正在生成中' : '发送';
  }

  function renderAttachments() {
    var chat = getCurrentChat();
    var attachments = chat ? chat.attachments : [];
    if (!attachments.length) {
      els.attachments.hidden = true;
      els.attachments.innerHTML = '';
      return;
    }
    els.attachments.hidden = false;
    els.attachments.innerHTML = attachments.map(function (item, index) {
      if (item.kind === 'human') {
        var avatar = item.avatar || '/home-content/assets/digital-human-placeholder.svg';
        return '<span class="egg-soda-attach-chip egg-soda-attach-chip--human"><img src="' + esc(avatar) + '" alt=""><span>' + esc(item.name) + '</span><button type="button" data-remove-attachment="' + index + '" aria-label="移除数字人">×</button></span>';
      }
      return '<span class="egg-soda-attach-chip"><span>' + esc(item.name) + '</span><button type="button" data-remove-attachment="' + index + '" aria-label="移除素材">×</button></span>';
    }).join('');
  }

  var WORKSPACE_HANDOFF_KEY = 'egghill-workspace-handoff-v1';

  function consumeWorkspaceHandoff() {
    var payload = null;
    try {
      var raw = window.sessionStorage.getItem(WORKSPACE_HANDOFF_KEY);
      if (raw) {
        window.sessionStorage.removeItem(WORKSPACE_HANDOFF_KEY);
        payload = JSON.parse(raw);
      }
    } catch (error) {
      payload = null;
    }
    if (!payload) return;
    if (payload.human && payload.human.id) {
      var handoffHumanId = String(payload.human.id).toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
      if (handoffHumanId) {
        var handoffWorkspaceId = handoffHumanId.indexOf('dh-') === 0 ? handoffHumanId : 'dh-' + handoffHumanId;
        ROUTE_HUMANS[handoffWorkspaceId] = { id: handoffWorkspaceId, name: payload.human.name, avatar: payload.human.avatar || '/home-content/assets/digital-human-placeholder.svg' };
        payload.human.workspaceId = handoffWorkspaceId;
      }
    }
    if (payload.source === 'digital-human-home') {
      var homeTabMap = { image: 'tab-image', video: 'tab-video', music: 'tab-music' };
      activateTab(homeTabMap[payload.workspaceTab] || 'tab-image');
      return;
    }
    if (payload.workspaceTab) {
      var handoffTabMap = { image: 'tab-image', video: 'tab-video', music: 'tab-music', profile: 'tab-profile' };
      var requestedTabId = handoffTabMap[payload.workspaceTab];
      if (requestedTabId && state.tabs.some(function (item) { return item.id === requestedTabId; })) activateTab(requestedTabId);
    }
    if (payload.source === 'digital-human-card') activateTab('tab-profile');
    var chat = getCurrentChat();
    if (!chat) return;
    if (payload.human && payload.human.name && payload.source !== 'digital-human-card') attachHumanToAllChats(payload.human);
    if (typeof payload.prompt === 'string') {
      chat.draft = payload.prompt;
      els.input.value = payload.prompt;
    }
    saveChatStore();
    renderAttachments();
    updateComposerState();
    renderPlaceholder();
    if (els.input.value) {
      window.setTimeout(function () {
        els.input.focus();
        els.input.setSelectionRange(els.input.value.length, els.input.value.length);
      }, 120);
    }
    var autoRunSources = ['home-composer', 'skill-card', 'skill-menu'];
    if (payload.prompt && typeof payload.prompt === 'string' && autoRunSources.indexOf(payload.source) !== -1) {
      var handoffPrompt = payload.prompt;
      window.setTimeout(function () {
        if (isChatSending(chat) || !els.input || els.input.value.trim() !== handoffPrompt.trim()) return;
        sendPrompt();
      }, 320);
    }
    els.chatScroll.scrollTop = els.chatScroll.scrollHeight;
  }

  function getRouteHuman(id) {
    var record = null;
    try { record = window.EgghillHumans && window.EgghillHumans.get(id); } catch (error) {}
    if (record) return { id: record.id, name: record.name, avatar: record.avatar };
    return ROUTE_HUMANS[id.toLowerCase()] || null;
  }

  function getRoutedHumanRecord() {
    if (!activeRouteHumanId) return null;
    var record = null;
    try {
      record = window.EgghillHumans && typeof window.EgghillHumans.get === 'function' && window.EgghillHumans.get(activeRouteHumanId);
    } catch (error) {}
    return record || getRouteHuman(activeRouteHumanId);
  }

  function loadHumanSpriteImage(source) {
    return new Promise(function (resolve, reject) {
      var image = new Image();
      image.onload = function () { resolve(image); };
      image.onerror = function () { reject(new Error('human sprite image failed to load')); };
      image.src = source;
    });
  }

  function extractHumanSpritePart(image, crop) {
    var width = Math.max(1, Math.round(crop[2] * image.naturalWidth / 640));
    var height = Math.max(1, Math.round(crop[3] * image.naturalHeight / 430));
    var canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    var context = canvas.getContext('2d', { willReadFrequently: true });
    context.drawImage(image, crop[0] * image.naturalWidth / 640, crop[1] * image.naturalHeight / 430, crop[2] * image.naturalWidth / 640, crop[3] * image.naturalHeight / 430, 0, 0, width, height);
    var frame = context.getImageData(0, 0, width, height);
    var pixels = frame.data;
    var leftColor = new Float32Array(height * 3);
    var rightColor = new Float32Array(height * 3);
    for (var y = 0; y < height; y += 1) {
      for (var side = 0; side < 2; side += 1) {
        var sumR = 0, sumG = 0, sumB = 0;
        for (var sample = 0; sample < 3; sample += 1) {
          var sx = side === 0 ? sample : width - 1 - sample;
          var sp = (y * width + sx) * 4;
          sumR += pixels[sp]; sumG += pixels[sp + 1]; sumB += pixels[sp + 2];
        }
        var target = side === 0 ? leftColor : rightColor;
        target[y * 3] = sumR / 3; target[y * 3 + 1] = sumG / 3; target[y * 3 + 2] = sumB / 3;
      }
    }
    function colorLuminance(p) { return (pixels[p] + pixels[p + 1] + pixels[p + 2]) / 3; }
    function colorSpread(p) { return Math.max(pixels[p], pixels[p + 1], pixels[p + 2]) - Math.min(pixels[p], pixels[p + 1], pixels[p + 2]); }
    function isBackground(index, previousIndex) {
      var p = index * 4;
      if (pixels[p + 3] < 16 || colorLuminance(p) < 78 || colorSpread(p) > 42) return false;
      var x = index % width;
      var row = Math.floor(index / width);
      var ratio = width > 1 ? x / (width - 1) : 0;
      var expectedR = leftColor[row * 3] + (rightColor[row * 3] - leftColor[row * 3]) * ratio;
      var expectedG = leftColor[row * 3 + 1] + (rightColor[row * 3 + 1] - leftColor[row * 3 + 1]) * ratio;
      var expectedB = leftColor[row * 3 + 2] + (rightColor[row * 3 + 2] - leftColor[row * 3 + 2]) * ratio;
      var distance = Math.sqrt(Math.pow(pixels[p] - expectedR, 2) + Math.pow(pixels[p + 1] - expectedG, 2) + Math.pow(pixels[p + 2] - expectedB, 2));
      if (distance > 48) return false;
      if (previousIndex >= 0) {
        var q = previousIndex * 4;
        var localDistance = Math.sqrt(Math.pow(pixels[p] - pixels[q], 2) + Math.pow(pixels[p + 1] - pixels[q + 1], 2) + Math.pow(pixels[p + 2] - pixels[q + 2], 2));
        if (localDistance > 34) return false;
      }
      return true;
    }
    var total = width * height;
    var background = new Uint8Array(total);
    var queue = new Int32Array(total);
    var head = 0, tail = 0;
    function enqueue(index) {
      if (!background[index] && isBackground(index, -1)) {
        background[index] = 1;
        queue[tail++] = index;
      }
    }
    for (var bx = 0; bx < width; bx += 1) { enqueue(bx); enqueue((height - 1) * width + bx); }
    for (var by = 0; by < height; by += 1) { enqueue(by * width); enqueue(by * width + width - 1); }
    while (head < tail) {
      var current = queue[head++];
      var cx = current % width, cy = Math.floor(current / width);
      var neighbors = [];
      if (cx > 0) neighbors.push(current - 1);
      if (cx < width - 1) neighbors.push(current + 1);
      if (cy > 0) neighbors.push(current - width);
      if (cy < height - 1) neighbors.push(current + width);
      for (var n = 0; n < neighbors.length; n += 1) {
        var next = neighbors[n];
        if (!background[next] && isBackground(next, current)) {
          background[next] = 1;
          queue[tail++] = next;
        }
      }
    }
    var labels = new Int32Array(total);
    var component = 0, bestComponent = 0, bestSize = 0;
    for (var start = 0; start < total; start += 1) {
      if (background[start] || labels[start] || pixels[start * 4 + 3] < 16) continue;
      component += 1;
      var labelHead = 0, labelTail = 0, componentSize = 0;
      queue[labelTail++] = start;
      labels[start] = component;
      while (labelHead < labelTail) {
        var at = queue[labelHead++];
        componentSize += 1;
        var ax = at % width, ay = Math.floor(at / width);
        var adjacent = [];
        if (ax > 0) adjacent.push(at - 1);
        if (ax < width - 1) adjacent.push(at + 1);
        if (ay > 0) adjacent.push(at - width);
        if (ay < height - 1) adjacent.push(at + width);
        for (var j = 0; j < adjacent.length; j += 1) {
          var candidate = adjacent[j];
          if (!background[candidate] && !labels[candidate] && pixels[candidate * 4 + 3] >= 16) {
            labels[candidate] = component;
            queue[labelTail++] = candidate;
          }
        }
      }
      if (componentSize > bestSize) { bestSize = componentSize; bestComponent = component; }
    }
    if (bestSize < 160) return null;
    var minX = width, minY = height, maxX = -1, maxY = -1;
    for (var index = 0; index < total; index += 1) {
      var pixel = index * 4;
      if (background[index] || labels[index] !== bestComponent) {
        pixels[pixel + 3] = 0;
      } else {
        var px = index % width, py = Math.floor(index / width);
        if (px < minX) minX = px;
        if (px > maxX) maxX = px;
        if (py < minY) minY = py;
        if (py > maxY) maxY = py;
      }
    }
    context.putImageData(frame, 0, 0);
    if (maxX < minX || maxY < minY) return null;
    var trimmed = document.createElement('canvas');
    trimmed.width = maxX - minX + 1;
    trimmed.height = maxY - minY + 1;
    trimmed.getContext('2d').drawImage(canvas, minX, minY, trimmed.width, trimmed.height, 0, 0, trimmed.width, trimmed.height);
    return trimmed;
  }

  function createStandaloneHumanSprite(source) {
    return loadHumanSpriteImage(source).then(function (image) {
      var canvas = document.createElement('canvas');
      canvas.width = 152;
      canvas.height = 128;
      var context = canvas.getContext('2d');
      context.scale(2, 2);
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = 'high';
      var maxWidth = 72, maxHeight = 62;
      var scale = Math.min(maxWidth / image.naturalWidth, maxHeight / image.naturalHeight);
      var drawWidth = image.naturalWidth * scale;
      var drawHeight = image.naturalHeight * scale;
      context.drawImage(image, (76 - drawWidth) / 2, 63 - drawHeight, drawWidth, drawHeight);
      return canvas;
    });
  }

  function createHumanSprite(source) {
    return loadHumanSpriteImage(source).then(function (image) {
      var ratio = image.naturalWidth / Math.max(1, image.naturalHeight);
      if (image.naturalWidth < 300 || ratio < 1.2 || ratio > 1.9) throw new Error('unsupported three-view sheet');
      var crops = [
        [270, 22, 88, 198],
        [375, 22, 88, 198],
        [518, 22, 80, 198]
      ];
      var parts = crops.map(function (crop) { return extractHumanSpritePart(image, crop); });
      if (parts.some(function (part) { return !part; })) throw new Error('three-view figures not found');
      var canvas = document.createElement('canvas');
      canvas.width = 152;
      canvas.height = 128;
      var context = canvas.getContext('2d');
      context.scale(2, 2);
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = 'high';
      var layout = [
        { part: parts[0], height: 58, bottom: 2 },
        { part: parts[1], height: 52, bottom: 6 },
        { part: parts[2], height: 52, bottom: 6 }
      ];
      var gap = 1;
      var totalWidth = layout.reduce(function (sum, item) { return sum + item.part.width / item.part.height * item.height; }, 0) + gap * (layout.length - 1);
      var fit = totalWidth > 70 ? 70 / totalWidth : 1;
      totalWidth *= fit;
      var x = (76 - totalWidth) / 2;
      layout.forEach(function (item) {
        var drawHeight = item.height * fit;
        var drawWidth = item.part.width / item.part.height * drawHeight;
        context.drawImage(item.part, x, 62 - item.bottom * fit - drawHeight, drawWidth, drawHeight);
        x += drawWidth + gap * fit;
      });
      return canvas;
    });
  }

  function paintHumanSprite(sprite) {
    var target = els.humanHomeSprite;
    var widget = els.humanHome;
    if (!target || !widget || !sprite) return;
    target.width = sprite.width;
    target.height = sprite.height;
    var context = target.getContext('2d');
    context.clearRect(0, 0, target.width, target.height);
    context.drawImage(sprite, 0, 0);
    widget.classList.remove('is-loading', 'is-fallback');
  }

  function showHumanSpriteFallback(source, name) {
    var widget = els.humanHome;
    if (!widget) return;
    if (els.humanHomeImage) {
      els.humanHomeImage.src = source;
      els.humanHomeImage.alt = name + '形象';
    }
    widget.classList.remove('is-loading');
    widget.classList.add('is-fallback');
  }

  function readHumanMascotPositions() {
    try {
      var parsed = JSON.parse(window.localStorage.getItem(HUMAN_MASCOT_POSITIONS_KEY) || '{}');
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (error) { return {}; }
  }

  function writeHumanMascotPositions(positions) {
    try { window.localStorage.setItem(HUMAN_MASCOT_POSITIONS_KEY, JSON.stringify(positions)); } catch (error) {}
  }

  function getHumanMascotBounds() {
    var studioRect = studio.getBoundingClientRect();
    var width = els.humanHome ? els.humanHome.offsetWidth || 76 : 76;
    var height = els.humanHome ? els.humanHome.offsetHeight || 64 : 64;
    return {
      studio: studioRect,
      minLeft: studioRect.left + 2,
      maxLeft: studioRect.right - width - 2,
      minTop: studioRect.top + 2,
      maxTop: studioRect.bottom - height - 2
    };
  }

  function setHumanMascotPosition(relativeLeft, relativeTop, persist) {
    var widget = els.humanHome;
    if (!widget || !studio) return;
    var bounds = getHumanMascotBounds();
    var left = bounds.studio.left + Number(relativeLeft || 0);
    var top = bounds.studio.top + Number(relativeTop || 0);
    left = Math.max(bounds.minLeft, Math.min(bounds.maxLeft, left));
    top = Math.max(bounds.minTop, Math.min(bounds.maxTop, top));
    widget.style.left = Math.round(left) + 'px';
    widget.style.top = Math.round(top) + 'px';
    if (persist && activeRouteHumanId) {
      var positions = readHumanMascotPositions();
      positions[activeRouteHumanId] = {
        left: Math.round(left - bounds.studio.left),
        top: Math.round(top - bounds.studio.top)
      };
      writeHumanMascotPositions(positions);
    }
  }

  function getDefaultHumanMascotPosition() {
    var studioRect = studio.getBoundingClientRect();
    var chat = studio.querySelector('#eggSodaChat');
    if (!chat) return { left: 12, top: 2 };
    var chatRect = chat.getBoundingClientRect();
    return {
      left: Math.max(2, chatRect.left - studioRect.left + 12),
      top: Math.max(2, chatRect.top - studioRect.top - 12)
    };
  }

  function placeHumanMascot(force) {
    if (!activeRouteHumanId || !els.humanHome || !studio) return;
    if (!force && mascotPositionHumanId === activeRouteHumanId) return;
    mascotPositionHumanId = activeRouteHumanId;
    var positions = readHumanMascotPositions();
    var saved = positions[activeRouteHumanId];
    var position = saved && Number.isFinite(Number(saved.left)) && Number.isFinite(Number(saved.top)) ? saved : getDefaultHumanMascotPosition();
    setHumanMascotPosition(position.left, position.top, false);
  }

  function saveHumanMascotPosition() {
    var widget = els.humanHome;
    if (!widget || !studio || !activeRouteHumanId) return;
    var rect = widget.getBoundingClientRect();
    var studioRect = studio.getBoundingClientRect();
    setHumanMascotPosition(rect.left - studioRect.left, rect.top - studioRect.top, true);
  }

  function keepHumanMascotInBounds() {
    var widget = els.humanHome;
    if (!widget || widget.hidden || !studio || !mascotPositionHumanId) return;
    var rect = widget.getBoundingClientRect();
    var studioRect = studio.getBoundingClientRect();
    setHumanMascotPosition(rect.left - studioRect.left, rect.top - studioRect.top, false);
  }

  function setupHumanMascotDrag() {
    var widget = els.humanHome;
    if (!widget) return;
    widget.addEventListener('pointerdown', function (event) {
      if (event.button !== 0 || widget.classList.contains('is-loading')) return;
      var rect = widget.getBoundingClientRect();
      mascotDragState = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        left: rect.left,
        top: rect.top,
        moved: false
      };
      suppressMascotClick = false;
      try { widget.setPointerCapture(event.pointerId); } catch (error) {}
    });
    widget.addEventListener('pointermove', function (event) {
      var drag = mascotDragState;
      if (!drag || drag.pointerId !== event.pointerId) return;
      var dx = event.clientX - drag.startX;
      var dy = event.clientY - drag.startY;
      if (!drag.moved && Math.sqrt(dx * dx + dy * dy) < 4) return;
      if (!drag.moved) {
        drag.moved = true;
        widget.classList.add('is-dragging');
      }
      event.preventDefault();
      var bounds = getHumanMascotBounds();
      var left = Math.max(bounds.minLeft, Math.min(bounds.maxLeft, drag.left + dx));
      var top = Math.max(bounds.minTop, Math.min(bounds.maxTop, drag.top + dy));
      widget.style.left = Math.round(left) + 'px';
      widget.style.top = Math.round(top) + 'px';
    });
    function finishMascotDrag(event, cancelled) {
      var drag = mascotDragState;
      if (!drag || drag.pointerId !== event.pointerId) return;
      try { widget.releasePointerCapture(event.pointerId); } catch (error) {}
      widget.classList.remove('is-dragging');
      mascotDragState = null;
      if (drag.moved && !cancelled) {
        saveHumanMascotPosition();
        suppressMascotClick = true;
        window.clearTimeout(suppressMascotTimer);
        suppressMascotTimer = window.setTimeout(function () { suppressMascotClick = false; }, 400);
      }
    }
    widget.addEventListener('pointerup', function (event) { finishMascotDrag(event, false); });
    widget.addEventListener('pointercancel', function (event) { finishMascotDrag(event, true); });
    widget.addEventListener('dragstart', function (event) { event.preventDefault(); });
    widget.addEventListener('click', function (event) {
      if (!suppressMascotClick) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      suppressMascotClick = false;
      window.clearTimeout(suppressMascotTimer);
    }, true);
  }

  function renderHumanHomeWidget() {
    var widget = els.humanHome;
    if (!widget) return;
    var human = getRoutedHumanRecord();
    var visible = Boolean(human && activeRouteHumanId);
    humanSpriteRequest += 1;
    var request = humanSpriteRequest;
    widget.hidden = !visible;
    if (els.tabsHeader) els.tabsHeader.classList.toggle('has-human-home', visible);
    if (!visible) {
      mascotPositionHumanId = '';
      widget.classList.remove('is-loading', 'is-fallback', 'is-dragging');
      widget.removeAttribute('data-egg-soda-go');
      widget.removeAttribute('aria-label');
      return;
    }
    var name = String(human.name || '当前数字人');
    var avatar = human.avatar || '/home-content/assets/digital-human-placeholder.svg';
    var customSprite = human.widgetSprite || '';
    var threeView = human.threeView || human.portrait || '';
    var spriteSource = customSprite || threeView;
    var destination = '/digital-humans?view=human&id=' + encodeURIComponent(human.id || activeRouteHumanId);
    widget.setAttribute('data-egg-soda-go', destination);
    widget.setAttribute('aria-label', '打开' + name + '的数字人主页');
    widget.title = name + ' · 数字人主页';
    placeHumanMascot(false);
    if (els.humanHomeName) els.humanHomeName.textContent = name;
    if (!spriteSource || /digital-human-placeholder.svg/i.test(spriteSource)) {
      showHumanSpriteFallback(avatar, name);
      return;
    }
    widget.classList.remove('is-fallback');
    if (humanSpriteCache.source === spriteSource && humanSpriteCache.canvas) {
      paintHumanSprite(humanSpriteCache.canvas);
      return;
    }
    widget.classList.add('is-loading');
    if (humanSpriteCache.source !== spriteSource) {
      humanSpriteCache = { source: spriteSource, promise: customSprite ? createStandaloneHumanSprite(spriteSource) : createHumanSprite(spriteSource), canvas: null };
    }
    var pending = humanSpriteCache.promise;
    pending.then(function (sprite) {
      if (request !== humanSpriteRequest) return;
      humanSpriteCache.canvas = sprite;
      paintHumanSprite(sprite);
    }).catch(function () {
      if (request === humanSpriteRequest) showHumanSpriteFallback(spriteSource, name);
    });
  }

  function applyRouteHuman() {
    var match = location.pathname.match(/^\/workspace\/(dh-[a-z0-9-]+)\/?$/i);
    var human = match && getRouteHuman(match[1]);
    if (!human) {
      if (activeRouteHumanId) { activeRouteHumanId = ''; renderProfileView(); }
      renderHumanHomeWidget();
      return;
    }
    if (activeRouteHumanId === human.id) return;
    activeRouteHumanId = human.id;
    renderProfileView();
    renderHistoryBar();
    renderHumanHomeWidget();
  }

  function closePopovers() {
    if (!els.modelPop) return;
    [els.modelPop, els.uploadPop, els.assetPop].forEach(function (pop) { pop.hidden = true; });
    [els.modelBtn, els.uploadBtn, els.assetBtn].forEach(function (btn) { btn.setAttribute('aria-expanded', 'false'); });
    state.activePopover = null;
  }

  function positionPopover(pop, anchor, mode) {
    pop.hidden = false;
    var pr = pop.getBoundingClientRect();
    var ar = anchor.getBoundingClientRect();
    var left = ar.left;
    if (mode === 'center') left = ar.left + ar.width / 2 - pr.width / 2;
    var top = ar.top - pr.height - 10;
    left = Math.max(10, Math.min(window.innerWidth - pr.width - 10, left));
    top = Math.max(10, top);
    pop.style.left = Math.round(left) + 'px';
    pop.style.top = Math.round(top) + 'px';
  }

  function togglePopover(name) {
    var map = {
      model: { pop: els.modelPop, btn: els.modelBtn, mode: 'left' },
      upload: { pop: els.uploadPop, btn: els.uploadBtn, mode: 'left' },
      assets: { pop: els.assetPop, btn: els.assetBtn, mode: 'center' }
    };
    var item = map[name];
    if (!item) return;
    var reopening = item.pop.hidden;
    closePopovers();
    if (!reopening) return;
    positionPopover(item.pop, item.btn, item.mode);
    item.btn.setAttribute('aria-expanded', 'true');
    state.activePopover = name;
  }

  function scrollChatToBottom() {
    window.requestAnimationFrame(function () {
      els.chatScroll.scrollTop = els.chatScroll.scrollHeight;
    });
  }

  function renderMessages() {
    var messages = currentMessages();
    if (!messages.length) {
      els.welcome.hidden = false;
      els.messages.hidden = true;
      els.messages.innerHTML = '';
      return;
    }
    var meta = CHAT_MODULE_META[state.chatModuleKey || 'home'];
    els.welcome.hidden = true;
    els.messages.hidden = false;
    els.messages.innerHTML = messages.map(function (message) {
      if (message.role === 'user') {
        return '<div class="egg-soda-msg egg-soda-msg--user">' + esc(message.text) + '</div>';
      }
      var body;
      if (message.loading) {
        body = '<span class="egg-soda-typing"><i></i><i></i><i></i><span>正在理解你的想法…</span></span>';
      } else {
        body = esc(message.text);
        if (message.actions && message.actions.length) {
          body += '<div class="egg-soda-msg__actions">' + message.actions.map(function (action) {
            return '<button type="button" data-soda-msg-action="' + action.action + '">' + esc(action.label) + '</button>';
          }).join('') + '</div>';
        }
      }
      return '<div class="egg-soda-msg egg-soda-msg--assistant"><span class="egg-soda-msg__avatar">' + esc(meta.shortLabel) + '</span><div class="egg-soda-msg__body">' + body + '</div></div>';
    }).join('');
  }

  function ensureHistoryForSend(chat, displayText) {
    var history = getCurrentHistory(chat);
    if (history) return history;
    var now = Date.now();
    history = { id: 'chat-' + now.toString(36) + '-' + Math.random().toString(36).slice(2, 6), title: formatHistoryTitle(displayText), createdAt: now, updatedAt: now, messages: [], sending: false };
    chat.histories.unshift(history);
    chat.activeHistoryId = history.id;
    return history;
  }

  function buildAssistantReply(moduleKey, prompt) {
    if (moduleKey === 'profile-train') {
      return {
        text: '收到！我会把「' + prompt + '」作为训练补充记录下来，用于完善数字人的表达习惯、性格细节和声音表现。你可以继续描述更多日常场景，右侧档案会作为角色设定的统一参考。',
        actions: [{ label: '查看角色档案', action: 'profile' }],
        toast: '训练补充已记录到当前对话'
      };
    }
    if (moduleKey === 'profile-test') {
      return {
        text: '测试回复：我会按照当前角色档案理解「' + prompt + '」。如果这句话的语气、性格或用词还不够贴合，可以切换到训练模式继续补充设定。',
        actions: [{ label: '查看角色档案', action: 'profile' }],
        toast: '数字人测试回复已生成'
      };
    }
    if (moduleKey === 'video') {
      return {
        text: '收到！我先把「' + prompt + '」整理成视频创作方案：先交代环境，再用中景呈现主体动作，最后以节奏明确的转场收束。右侧已经生成一条视频草稿，可以继续调整镜头与风格。',
        actions: [{ label: '打开视频工作台', action: 'video' }],
        creation: { title: prompt.slice(0, 18) + ' · 视频草稿', type: 'video', cover: TRACKS[8].cover, meta: 'AI 视频 · ' + activeModelName('video') + ' · 5 秒镜头' },
        toast: '视频草稿已生成，结果已展示在右侧'
      };
    }
    if (moduleKey === 'editor') {
      return {
        text: '收到！我先把「' + prompt + '」整理成一段音乐草稿：用清晰的主旋律建立记忆点，再安排和声、低音与鼓组逐步推进情绪。右侧音乐工作台可以继续精修编曲。',
        actions: [{ label: '打开音乐工作台', action: 'editor' }],
        creation: { title: prompt.slice(0, 18) + ' · 歌曲草稿', type: 'music', cover: TRACKS[5].cover, meta: 'AI 音乐 · ' + activeModelName('editor') + ' · 30 秒创作草稿' },
        toast: '音乐草稿已生成并保存'
      };
    }
    return {
      text: '收到！我先把「' + prompt + '」整理成图片创作方案：明确主体、环境、光线与画面风格，并保留足够的构图空间。右侧已经生成一条图片草稿，可以继续修改画面描述。',
      actions: [{ label: '打开图片工作台', action: 'home' }],
      creation: { title: prompt.slice(0, 18) + ' · 图片草稿', type: 'image', cover: '/home-content/assets/toolbelt/ai-cover.jpg', meta: 'AI 图片 · ' + activeModelName('home') + ' · 1:1' },
      toast: '图片草稿已生成，结果已展示在右侧'
    };
  }

  function sendPrompt() {
    var chat = getCurrentChat();
    if (!els.input || !chat || isChatSending(chat)) return;
    var raw = els.input.value.trim();
    if (!raw && !chat.attachments.length) return;
    var moduleKey = state.chatModuleKey || 'home';
    var displayed = raw || ('已添加素材：' + attachmentNames(chat.attachments).join('、'));
    if (!raw) raw = attachmentNames(chat.attachments).join('、') || '附件创作';
    var history = ensureHistoryForSend(chat, displayed);
    history.sending = true;
    history.updatedAt = Date.now();
    history.messages.push({ role: 'user', text: displayed });
    var pending = { role: 'assistant', loading: true };
    history.messages.push(pending);
    closePopovers();
    closeHistoryMenu();
    els.input.value = '';
    chat.draft = '';
    chat.attachments = [];
    chat.previewOpen = false;
    saveChatStore();
    renderAttachments();
    updateComposerState();
    renderPlaceholder();
    renderMessages();
    renderHistoryBar();
    renderPromptPreview();
    scrollChatToBottom();
    window.setTimeout(function () {
      pending.loading = false;
      var reply = buildAssistantReply(moduleKey, raw);
      pending.text = reply.text;
      pending.actions = reply.actions;
      if (reply.creation) pushCreation(reply.creation);
      history.sending = false;
      history.updatedAt = Date.now();
      saveChatStore();
      if (state.chatModuleKey === moduleKey && getCurrentHistory() === history) {
        renderMessages();
        renderHistoryBar();
        updateComposerState();
        renderPromptPreview();
        scrollChatToBottom();
      }
      showToast(reply.toast);
    }, 1100);
  }

  function startNewChat() {
    var chat = getCurrentChat();
    if (!chat) return;
    chat.activeHistoryId = null;
    chat.draft = '';
    chat.attachments = [];
    chat.previewOpen = false;
    els.input.value = '';
    closePopovers();
    closeMore();
    closeHistoryMenu();
    saveChatStore();
    refreshChatModule(false);
    els.chatScroll.scrollTop = 0;
  }
  function toggleEditorPlayback() {
    var view = viewEls.editor;
    var button = view.querySelector('#eggSodaEditorPlay');
    state.editorPlaying = !state.editorPlaying;
    button.innerHTML = svg(state.editorPlaying ? 'pause' : 'play', 15);
    button.setAttribute('aria-label', state.editorPlaying ? '暂停' : '播放');
    if (state.editorPlaying) {
      if (!editorTimer) {
        editorTimer = setInterval(function () {
          if (!state.editorPlaying) return;
          state.editorProgress += 0.1;
          if (state.editorProgress >= 30) {
            state.editorProgress = 0;
            state.editorPlaying = false;
            clearInterval(editorTimer);
            editorTimer = null;
            var b = view.querySelector('#eggSodaEditorPlay');
            b.innerHTML = svg('play', 15);
            b.setAttribute('aria-label', '播放');
          }
          updateEditorProgress();
        }, 100);
      }
    } else {
      clearInterval(editorTimer);
      editorTimer = null;
    }
  }

  function updateEditorProgress() {
    var view = viewEls.editor;
    if (!view) return;
    var t = state.editorProgress;
    var time = view.querySelector('#eggSodaEditorTime');
    if (time) time.textContent = '00:' + (t < 10 ? '0' : '') + Math.floor(t);
    var playhead = view.querySelector('#eggSodaEditorPlayhead');
    var timeline = view.querySelector('#eggSodaTimeline');
    if (playhead && timeline) {
      var head = view.querySelector('.egg-soda-editor__track-head');
      var headW = head ? head.getBoundingClientRect().width : 110;
      var width = Math.max(0, timeline.getBoundingClientRect().width - headW);
      var ratio = Math.max(0, Math.min(1, t / 30));
      playhead.style.left = (headW + ratio * width) + 'px';
    }
  }

  function getTrack(id) {
    for (var i = 0; i < TRACKS.length; i++) if (TRACKS[i].id === id) return TRACKS[i];
    var creation = state.creations.find(function (item) { return item.type === 'music' && item.id === id; });
    if (!creation) return null;
    var linked = TRACKS.find(function (track) { return track.id === creation.trackId || track.cover === creation.cover; });
    return { id: creation.id, title: creation.title, artist: '我的作品 · Egghill AI', cover: creation.cover || (linked ? linked.cover : '') };
  }

  function updatePlayingState() {
    if (!studio) return;
    var playingId = state.playingTrackId;
    var paused = state.trackPaused;
    studio.querySelectorAll('.egg-soda-track').forEach(function (card) {
      var active = card.dataset.trackId === playingId;
      var actuallyPlaying = active && !paused;
      card.classList.toggle('is-playing', actuallyPlaying);
      var playButton = card.querySelector('.egg-soda-play');
      var cover = card.querySelector('.egg-soda-cover');
      if (playButton) {
        playButton.innerHTML = svg(actuallyPlaying ? 'pause' : 'play', 16);
        playButton.setAttribute('aria-label', actuallyPlaying ? '暂停' : '播放');
      }
      if (cover) {
        var track = getTrack(card.dataset.trackId);
        cover.setAttribute('aria-label', (actuallyPlaying ? '暂停 ' : '播放 ') + (track ? track.title : ''));
      }
    });
  }

  function updatePlayerBar() {
    if (!els.playerBar) return;
    els.playerBar.style.width = Math.max(0, Math.min(100, state.trackProgress)) + '%';
  }

  function updatePlayer() {
    var track = getTrack(state.playingTrackId);
    if (!track) {
      els.player.hidden = true;
      if (els.musicWorks) els.musicWorks.classList.remove('has-player');
      return;
    }
    els.player.hidden = false;
    if (els.musicWorks) els.musicWorks.classList.add('has-player');
    els.playerCover.src = track.cover;
    els.playerCover.alt = track.title;
    els.playerTitle.textContent = track.title;
    els.playerArtist.textContent = track.artist;
    var actuallyPlaying = !state.trackPaused;
    els.playerPlay.innerHTML = svg(actuallyPlaying ? 'pause' : 'play', 14);
    els.playerPlay.setAttribute('aria-label', actuallyPlaying ? '暂停' : '播放');
    updatePlayerBar();
  }

  function toggleTrack(id) {
    if (state.playingTrackId === id) {
      state.trackPaused = !state.trackPaused;
    } else {
      state.playingTrackId = id;
      state.trackPaused = false;
      state.trackProgress = 0;
    }
    updatePlayingState();
    updatePlayer();
    if (!trackTimer) {
      trackTimer = setInterval(function () {
        if (!state.playingTrackId || state.trackPaused) return;
        state.trackProgress += 0.33;
        if (state.trackProgress >= 100) state.trackProgress = 0;
        updatePlayerBar();
      }, 100);
    }
  }

  function stopTrack() {
    clearInterval(trackTimer);
    trackTimer = null;
    state.playingTrackId = null;
    state.trackPaused = false;
    state.trackProgress = 0;
    if (els.player) els.player.hidden = true;
    updatePlayingState();
  }

  function closeMore() {
    if (!els.more) return;
    var wasOpen = !els.more.hidden;
    els.more.hidden = true;
    els.more.innerHTML = '';
    if (wasOpen && moreReturnFocus && document.contains(moreReturnFocus)) {
      var focusTarget = moreReturnFocus;
      window.setTimeout(function () { try { focusTarget.focus(); } catch (error) {} }, 20);
    }
    moreReturnFocus = null;
  }

  function openMoreModal(html, preferredReturnFocus) {
    moreReturnFocus = preferredReturnFocus || (document.activeElement && document.activeElement !== document.body ? document.activeElement : null);
    els.more.innerHTML = html;
    els.more.hidden = false;
    updatePlayingState();
    window.requestAnimationFrame(function () {
      var first = els.more.querySelector('.egg-soda-toolpick') || els.more.querySelector('.egg-soda-more__close, button, [tabindex="0"]');
      if (first) first.focus();
    });
  }

  function openTracksModal() {
    openMoreModal(
      '<div class="egg-soda-more__panel" role="dialog" aria-modal="true" aria-label="精选音乐">' +
        '<div class="egg-soda-more__head"><h2>精选音乐</h2><button type="button" class="egg-soda-more__close" data-soda-close-modal aria-label="关闭">×</button></div>' +
        '<div class="egg-soda-more__grid">' + TRACKS.map(trackCardHtml).join('') + '</div>' +
      '</div>'
    );
  }

  function openAnalysisModal(id) {
    var track = getTrack(id);
    if (!track) return;
    openMoreModal(
      '<div class="egg-soda-more__panel" role="dialog" aria-modal="true" aria-label="音乐解析">' +
        '<div class="egg-soda-more__head"><h2>音乐解析 · ' + esc(track.title) + '</h2><button type="button" class="egg-soda-more__close" data-soda-close-modal aria-label="关闭">×</button></div>' +
        '<div class="egg-soda-analysis">' +
          '<div class="egg-soda-analysis__cover"><img src="' + track.cover + '" alt=""></div>' +
          '<div class="egg-soda-analysis__meta">' +
            '<span class="egg-soda-kicker">MUSIC ANALYSIS</span>' +
            '<h3>' + esc(track.title) + '</h3>' +
            '<p>' + esc(track.artist) + ' · ' + esc(track.tags.join(' / ')) + '</p>' +
            '<div class="egg-soda-analysis__stats"><span><b>92</b>BPM</span><span><b>4/4</b>拍号</span><span><b>30s</b>建议片段</span></div>' +
            '<div class="egg-soda-analysis__wave">' + Array.from({ length: 42 }).map(function (_, i) { return '<i style="height:' + (12 + (Math.sin(i * 1.7) * 0.5 + 0.5) * 28) + 'px"></i>'; }).join('') + '</div>' +
            '<p class="egg-soda-analysis__note">情绪关键词：' + esc(track.tags.join(' · ')) + '。适合用作短视频背景音乐、播客片头或直接交给工作助手继续编曲。</p>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function setFullscreen(on) {
    state.fullscreen = !!on;
    studio.classList.toggle('is-fullscreen', state.fullscreen);
    document.documentElement.classList.toggle('egg-soda-fullscreen', state.fullscreen);
    els.fullscreen.hidden = state.fullscreen;
    els.exitFullscreen.hidden = !state.fullscreen;
  }

  function bindEvents() {
    els.input.addEventListener('input', function () {
      var chat = getCurrentChat();
      if (chat) chat.draft = els.input.value;
      saveChatStore();
      if (els.input.value.length === 0) renderPlaceholder();
      updateComposerState();
      renderPromptPreview();
    });
    els.input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
        event.preventDefault();
        sendPrompt();
      }
    });
    els.send.addEventListener('click', sendPrompt);
    els.newChat.addEventListener('click', startNewChat);
    els.humanMode.addEventListener('click', function (event) {
      var button = event.target.closest('[data-human-mode]');
      if (button) setHumanMode(button.getAttribute('data-human-mode'));
    });
    els.humanMode.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      setHumanMode(state.humanMode === 'train' ? 'test' : 'train');
      var selected = els.humanMode.querySelector('[data-human-mode="' + state.humanMode + '"]');
      if (selected) selected.focus();
    });
    els.previewPrompt.addEventListener('click', function () {
      var chat = getCurrentChat();
      if (!chat) return;
      chat.previewOpen = !chat.previewOpen;
      renderPromptPreview();
    });
    els.copyPromptPreview.addEventListener('click', function () {
      var chat = getCurrentChat();
      if (!chat || !chat.draft.trim()) { showToast('先输入创作描述再复制提示词'); return; }
      copyTextToClipboard(buildPromptPreview(state.chatModuleKey, chat.draft, chat.attachments, 'chat'));
    });
    els.historyTrigger.addEventListener('click', function () {
      var opening = els.historyMenu.hidden;
      closeHistoryMenu();
      if (!opening) return;
      renderHistoryMenu();
      els.historyMenu.hidden = false;
      els.historyTrigger.setAttribute('aria-expanded', 'true');
      window.requestAnimationFrame(function () {
        var first = els.historyMenu.querySelector('.is-active, .egg-soda-historyitem');
        if (first) first.focus();
      });
    });
    els.historyMenu.addEventListener('click', function (event) {
      var remove = event.target.closest('[data-history-delete]');
      if (remove) { event.stopPropagation(); deleteHistory(remove.getAttribute('data-history-delete')); return; }
      var item = event.target.closest('[data-history-id]');
      if (item) selectHistory(item.getAttribute('data-history-id'));
    });
    els.collapseChat.addEventListener('click', function () {
      state.chatCollapsed = true;
      studio.classList.add('is-chat-collapsed');
      els.expandChat.hidden = false;
      closePopovers();
    });
    els.expandChat.addEventListener('click', function () {
      state.chatCollapsed = false;
      studio.classList.remove('is-chat-collapsed');
      els.expandChat.hidden = true;
      window.setTimeout(function () { els.input.focus(); }, 300);
    });
    els.uploadBtn.addEventListener('click', function () { togglePopover('upload'); });
    els.modelBtn.addEventListener('click', function () {
      var willOpen = els.modelPop.hidden;
      renderModelPicker();
      togglePopover('model');
      if (willOpen) window.requestAnimationFrame(function () {
        var search = els.modelPop.querySelector('[data-soda-model-search]');
        if (search) try { search.focus({ preventScroll: true }); } catch (error) { search.focus(); }
      });
    });
    els.assetBtn.addEventListener('click', function () { togglePopover('assets'); });
    els.modelPop.addEventListener('input', function (event) {
      var search = event.target.closest('[data-soda-model-search]');
      if (!search) return;
      state.modelQuery = search.value;
      renderModelPicker();
    });
    els.modelPop.addEventListener('click', function (event) {
      event.stopPropagation();
      var reset = event.target.closest('[data-soda-model-reset], [data-soda-model-clear]');
      if (reset) {
        state.modelQuery = '';
        renderModelPicker();
        var resetSearch = els.modelPop.querySelector('[data-soda-model-search]');
        if (resetSearch) resetSearch.focus();
        return;
      }
      var toggle = event.target.closest('[data-soda-agent-toggle]');
      if (toggle) {
        state.agentEnabled = !state.agentEnabled;
        renderModelPicker();
        var nextToggle = els.modelPop.querySelector('[data-soda-agent-toggle]');
        if (nextToggle) nextToggle.focus();
        showToast(state.agentEnabled ? 'Agent 已启用' : 'Agent 已停用');
        return;
      }
      var option = event.target.closest('[data-soda-model]');
      if (!option) return;
      var model = AGENT_MODELS.find(function (item) { return item.id === option.getAttribute('data-soda-model'); });
      if (!model) return;
      state.selectedModels[model.category] = model.id;
      state.modelQuery = '';
      renderModelPicker();
      renderPromptPreview();
      closePopovers();
      els.modelBtn.focus();
      showToast('已切换模型：' + model.name);
    });
    els.modelPop.addEventListener('keydown', function (event) {
      var options = Array.prototype.slice.call(this.querySelectorAll('[data-soda-model]'));
      var option = event.target.closest('[data-soda-model]');
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        closePopovers();
        els.modelBtn.focus();
        return;
      }
      if (event.key === 'ArrowDown' && event.target.matches('[data-soda-model-search]') && options.length) {
        event.preventDefault();
        options[0].focus();
        return;
      }
      if (!option || ['ArrowDown', 'ArrowUp', 'Home', 'End'].indexOf(event.key) === -1) return;
      event.preventDefault();
      var current = options.indexOf(option);
      var next = current;
      if (event.key === 'ArrowDown') next = Math.min(options.length - 1, current + 1);
      if (event.key === 'ArrowUp') next = Math.max(0, current - 1);
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = options.length - 1;
      if (options[next]) options[next].focus();
    });
    els.fileInput.addEventListener('change', function () {
      var files = Array.prototype.slice.call(this.files || []);
      var kind = this.dataset.kind || 'image';
      var chat = getCurrentChat();
      if (chat) files.forEach(function (file) { chat.attachments.push({ name: file.name, kind: kind }); });
      saveChatStore();
      this.value = '';
      renderAttachments();
      updateComposerState();
      if (files.length) showToast('已添加 ' + files.length + ' 个素材');
    });
    els.addTab.addEventListener('click', function () { openToolPicker(); });
    els.galleryToggle.addEventListener('click', toggleWorkLayout);
    window.addEventListener('egghill:humans-changed', function () {
      renderHumanHomeWidget();
      if (viewEls.profile) renderProfileView();
    });
    window.addEventListener('storage', function (event) {
      if (window.EgghillHumans && event.key === window.EgghillHumans.storageKey) {
        renderHumanHomeWidget();
        if (viewEls.profile) renderProfileView();
      }
    });
    els.tabList.addEventListener('keydown', function (event) {
      var tab = event.target.closest('[data-tab-id]');
      if (!tab) return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        activateTab(tab.dataset.tabId);
        return;
      }
      var currentIndex = state.tabs.findIndex(function (item) { return item.id === tab.dataset.tabId; });
      if (currentIndex < 0) return;
      var nextIndex = currentIndex;
      if (event.key === 'ArrowRight') nextIndex = Math.min(state.tabs.length - 1, currentIndex + 1);
      else if (event.key === 'ArrowLeft') nextIndex = Math.max(0, currentIndex - 1);
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = state.tabs.length - 1;
      else if (event.key === 'Delete' || event.key === 'Backspace') {
        if (!state.tabs[currentIndex].removable) return;
        event.preventDefault();
        var closingId = tab.dataset.tabId;
        closeToolTab(closingId);
        var nextTab = els.tabList.querySelector('.egg-soda-tab.is-active');
        if (nextTab) nextTab.focus();
        return;
      } else return;
      event.preventDefault();
      var nextTabId = state.tabs[nextIndex].id;
      activateTab(nextTabId);
      window.requestAnimationFrame(function () {
        var focused = els.tabList.querySelector('[data-tab-id="' + nextTabId + '"]');
        if (focused) focused.focus();
      });
    });
    els.fullscreen.addEventListener('click', function () { setFullscreen(true); });
    els.exitFullscreen.addEventListener('click', function () { setFullscreen(false); });
    els.playerPlay.addEventListener('click', function () {
      if (!state.playingTrackId) return;
      state.trackPaused = !state.trackPaused;
      updatePlayingState();
      updatePlayer();
    });
    els.playerClose.addEventListener('click', stopTrack);
    els.attachments.addEventListener('click', function (event) {
      var button = event.target.closest('[data-remove-attachment]');
      if (!button) return;
      var chat = getCurrentChat();
      if (chat) chat.attachments.splice(Number(button.getAttribute('data-remove-attachment')), 1);
      saveChatStore();
      renderAttachments();
      updateComposerState();
    });
    els.splitter.addEventListener('pointerdown', function (event) {
      if (state.chatCollapsed) return;
      if (event.button !== undefined && event.button !== 0) return;
      event.preventDefault();
      var startX = event.clientX;
      var startWidth = els.chat.getBoundingClientRect().width;
      els.splitter.classList.add('is-dragging');
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
      function onMove(moveEvent) {
        var shellW = studio.querySelector('.egg-soda__shell').getBoundingClientRect().width;
        var maxW = Math.max(300, Math.min(560, shellW * 0.56));
        var next = Math.max(300, Math.min(maxW, startWidth + (moveEvent.clientX - startX)));
        state.chatWidth = Math.round(next);
        studio.style.setProperty('--egg-soda-chat-w', state.chatWidth + 'px');
      }
      function onUp() {
        els.splitter.classList.remove('is-dragging');
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
      }
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    });
    els.splitter.addEventListener('keydown', function (event) {
      if (state.chatCollapsed) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      var currentW = els.chat.getBoundingClientRect().width || state.chatWidth;
      state.chatWidth = Math.max(280, Math.min(560, currentW + (event.key === 'ArrowRight' ? 16 : -16)));
      studio.style.setProperty('--egg-soda-chat-w', state.chatWidth + 'px');
    });

    studio.addEventListener('click', function (event) {
      var target = event.target;
      var musicWorksTrigger = target.closest('[id="eggSodaMusicWorksTrigger"]');
      if (musicWorksTrigger) {
        if (musicWorksTrigger.getAttribute('aria-expanded') === 'true') closeMusicWorksList(false, false);
        else openMusicWorksList();
        return;
      }
      var musicWorksClose = target.closest('[id="eggSodaMusicWorksClose"]');
      if (musicWorksClose) { closeMusicWorksList(false, true); return; }
      var musicWorksFilter = target.closest('[data-music-works-filter]');
      if (musicWorksFilter) {
        state.musicWorksFilter = musicWorksFilter.getAttribute('data-music-works-filter') || 'all';
        renderMusicWorksList();
        return;
      }
      var musicWorkPlay = target.closest('[data-music-work-play]');
      if (musicWorkPlay) {
        var musicTrackId = musicWorkPlay.getAttribute('data-music-work-play');
        if (musicTrackId) { toggleTrack(musicTrackId); renderMusicWorksList(); }
        return;
      }
      var musicWorkFavorite = target.closest('[data-music-work-favorite]');
      if (musicWorkFavorite) {
        var favoriteId = musicWorkFavorite.getAttribute('data-music-work-favorite');
        var favoriteItem = getMusicWorksItems().find(function (item) { return item.id === favoriteId; });
        if (!favoriteItem) return;
        var nextFavorite = !favoriteItem.favorite;
        if (favoriteItem.local) {
          var localFavorite = state.creations.find(function (item) { return item.id === favoriteId; });
          if (localFavorite) { localFavorite.favorite = nextFavorite; saveCreations(); }
        } else {
          state.musicWorkFavorites['preset:' + favoriteItem.trackId] = nextFavorite;
        }
        renderMusicWorksList();
        showToast(nextFavorite ? '已收藏到作品列表' : '已取消收藏');
        return;
      }
      var musicWorkSave = target.closest('[data-music-work-save-asset]');
      if (musicWorkSave) {
        var saveId = musicWorkSave.getAttribute('data-music-work-save-asset');
        var saveItem = getMusicWorksItems().find(function (item) { return item.id === saveId; });
        if (saveItem) saveMusicWorkToAssets(musicWorkSave, saveItem);
        return;
      }
      var musicWorkMore = target.closest('[data-music-work-more]');
      if (musicWorkMore) {
        var moreId = musicWorkMore.getAttribute('data-music-work-more');
        var moreItem = getMusicWorksItems().find(function (item) { return item.id === moreId; });
        if (moreItem) showToast('更多操作：' + moreItem.title + ' · 可收藏或保存到资产');
        return;
      }
      var workUpload = target.closest('[data-work-upload]');
      if (workUpload) {
        var uploadComposer = workUpload.closest('[data-work-composer]');
        var workFile = uploadComposer && uploadComposer.querySelector('[data-work-file]');
        if (workFile) workFile.click();
        return;
      }
      var workExpand = target.closest('[data-work-expand-prompt]');
      if (workExpand) {
        var expandComposer = workExpand.closest('[data-work-composer]');
        if (expandComposer) {
          var expanded = expandComposer.classList.toggle('is-expanded');
          workExpand.setAttribute('aria-expanded', String(expanded));
          workExpand.setAttribute('aria-label', expanded ? '收起提示词编辑区' : '展开提示词编辑区');
          var expandedInput = expandComposer.querySelector('[data-work-prompt]');
          if (expandedInput) expandedInput.focus();
        }
        return;
      }
      var workModelCycle = target.closest('[data-work-cycle-model]');
      if (workModelCycle) {
        var modelPrompt = getWorkPrompt('image');
        modelPrompt.modelIndex = ((modelPrompt.modelIndex || 0) + 1) % WORK_IMAGE_MODELS.length;
        var nextModelName = WORK_IMAGE_MODELS[modelPrompt.modelIndex];
        var modelLabel = workModelCycle.querySelector('span');
        if (modelLabel) modelLabel.textContent = nextModelName;
        updateWorkPromptPreview(workModelCycle.closest('[data-work-composer]'), 'image');
        showToast('已切换图片模型：' + nextModelName);
        return;
      }
      var workParamCycle = target.closest('[data-work-param]');
      if (workParamCycle) {
        var paramPrompt = getWorkPrompt('image');
        var paramKey = workParamCycle.getAttribute('data-work-param');
        var paramOptions = { quality: ['auto', 'high', 'ultra'], resolution: ['1K', '2K', '4K'], format: ['JPEG', 'PNG', 'WEBP'] };
        var paramValues = paramOptions[paramKey] || [];
        if (paramValues.length) {
          var nextParamIndex = (paramValues.indexOf(paramPrompt[paramKey]) + 1) % paramValues.length;
          paramPrompt[paramKey] = paramValues[nextParamIndex];
          workParamCycle.textContent = paramPrompt[paramKey];
          showToast('图片参数已更新');
        }
        return;
      }
      var workScaleCycle = target.closest('[data-work-cycle-scale]');
      if (workScaleCycle) {
        var scalePrompt = getWorkPrompt('image');
        var scaleValues = ['1x', '2x', '4x'];
        scalePrompt.scale = scaleValues[(scaleValues.indexOf(scalePrompt.scale) + 1) % scaleValues.length];
        var scaleLabel = workScaleCycle.querySelector('span');
        if (scaleLabel) scaleLabel.textContent = scalePrompt.scale;
        return;
      }
      var workInsert = target.closest('[data-work-insert]');
      if (workInsert) {
        var insertComposer = workInsert.closest('[data-work-composer]');
        var insertPrompt = getWorkPrompt('image');
        var insertInput = insertComposer && insertComposer.querySelector('[data-work-prompt]');
        var template = '画面主体：\n画面风格：\n光线与色彩：\n构图与镜头：\n补充细节：';
        insertPrompt.draft = insertPrompt.draft.trim() ? insertPrompt.draft.replace(/\s+$/, '') + '\n' + template : template;
        if (insertInput) {
          insertInput.value = insertPrompt.draft;
          insertInput.focus();
          insertInput.setSelectionRange(insertInput.value.length, insertInput.value.length);
        }
        updateWorkPromptCounter(insertComposer);
        updateWorkPromptPreview(insertComposer, 'image');
        return;
      }
      var workPreview = target.closest('[data-work-preview]');
      if (workPreview) {
        var previewKind = workPreview.getAttribute('data-work-preview');
        var workPrompt = getWorkPrompt(previewKind);
        var previewComposer = workPreview.closest('[data-work-composer]');
        var previewPanel = previewComposer && previewComposer.querySelector('.egg-soda-work-preview');
        workPrompt.previewOpen = !workPrompt.previewOpen;
        if (previewPanel) previewPanel.hidden = !workPrompt.previewOpen;
        workPreview.setAttribute('aria-expanded', String(workPrompt.previewOpen));
        updateWorkPromptPreview(previewComposer, previewKind);
        return;
      }
      var workCopy = target.closest('[data-work-copy-preview]');
      if (workCopy) {
        var copyKind = workCopy.getAttribute('data-work-copy-preview');
        var copyPrompt = getWorkPrompt(copyKind);
        if (!copyPrompt.draft.trim()) { showToast('先输入创作描述再复制提示词'); return; }
        copyTextToClipboard(buildPromptPreview(copyKind === 'video' ? 'video' : 'home', copyPrompt.draft, copyPrompt.refs, 'workspace', copyKind === 'image' ? WORK_IMAGE_MODELS[(copyPrompt.modelIndex || 0) % WORK_IMAGE_MODELS.length] : ''));
        return;
      }
      var workSubmit = target.closest('[data-work-submit]');
      if (workSubmit) { submitWorkPrompt(workSubmit.getAttribute('data-work-submit'), workSubmit); return; }
      var workRefRemove = target.closest('[data-work-ref-remove]');
      if (workRefRemove) {
        var refComposer = workRefRemove.closest('[data-work-composer]');
        var refKind = refComposer && refComposer.getAttribute('data-work-composer');
        if (refKind) {
          getWorkPrompt(refKind).refs.splice(Number(workRefRemove.getAttribute('data-work-ref-remove')), 1);
          renderHomeState();
          renderVideoResults();
        }
        return;
      }
      var go = target.closest('[data-egg-soda-go]');
      if (go) { window.location.href = go.getAttribute('data-egg-soda-go'); return; }
      var avatar = target.closest('[data-egg-soda-avatar]');
      if (avatar) { showToast('当前账号：程文军 · 演示账号'); return; }
      var nav = target.closest('[data-egg-soda-nav="create"]');
      if (nav) { var homeTab = state.tabs.find(function (t) { return t.type === 'home'; }); if (homeTab) activateTab(homeTab.id); return; }
      var closeTab = target.closest('[data-close-tab]');
      if (closeTab) { event.stopPropagation(); closeToolTab(closeTab.getAttribute('data-close-tab')); return; }
      var addTool = target.closest('[data-soda-add-tool]');
      if (addTool) { addToolTab(addTool.getAttribute('data-soda-add-tool')); return; }
      var workFilter = target.closest('[data-work-filter]');
      if (workFilter) { state.creationFilter = workFilter.getAttribute('data-work-filter'); renderHomeState(); return; }
      var workSaveAsset = target.closest('[data-work-save-asset]');
      if (workSaveAsset) {
        var assetSaveCard = workSaveAsset.closest('[data-work-id]');
        var assetSaveItem = assetSaveCard && state.creations.find(function (entry) { return entry.id === assetSaveCard.getAttribute('data-work-id'); });
        saveCreationToAssets(workSaveAsset, assetSaveItem);
        return;
      }
      var workRemove = target.closest('[data-work-remove]');
      if (workRemove) { var removeCard = workRemove.closest('[data-work-id]'); if (removeCard) removeCreation(removeCard.getAttribute('data-work-id')); return; }
      var workClear = target.closest('[data-work-clear]');
      if (workClear) { state.creations = []; saveCreations(); renderHomeState(); showToast('已清空本地作品列表'); return; }
      var workNew = target.closest('[data-work-new]');
      if (workNew) { startNewChat(); els.input.focus(); showToast('新的创作对话已准备好'); return; }
      var workAction = target.closest('[data-work-action]');
      if (workAction) {
        var actionCard = workAction.closest('[data-work-id]');
        var actionItem = actionCard && state.creations.find(function (entry) { return entry.id === actionCard.getAttribute('data-work-id'); });
        if (!actionItem) return;
        var actionName = workAction.getAttribute('data-work-action');
        if (actionName === 'favorite') {
          actionItem.favorite = !actionItem.favorite;
          saveCreations();
          renderHomeState();
          if (viewEls.video) renderVideoResults();
          showToast(actionItem.favorite ? '已收藏到本地' : '已取消收藏');
        } else if (actionName === 'retry') {
          showToast('已重新提交生成任务');
        } else if (actionName === 'download') {
          showToast('已下载演示结果');
        } else if (actionName === 'share') {
          showToast('已复制分享链接');
        } else if (actionName === 'asset') {
          showToast('已加入素材库');
        } else {
          openCreationItem(actionItem.id);
        }
        return;
      }
      var workOpen = target.closest('[data-work-open]');
      if (workOpen) { var workCard = workOpen.closest('[data-work-id]'); if (workCard) openCreationItem(workCard.getAttribute('data-work-id')); return; }
      var tabEl = target.closest('[data-tab-id]');
      if (tabEl) { activateTab(tabEl.getAttribute('data-tab-id')); return; }
      var open = target.closest('[data-soda-open]');
      if (open) { addTab(open.getAttribute('data-soda-open')); return; }
      var more = target.closest('[data-soda-more]');
      if (more) { openTracksModal(); return; }
      var closeModal = target.closest('[data-soda-close-modal]');
      if (closeModal) { closeMore(); return; }
      if (target === els.more) { closeMore(); return; }
      var upload = target.closest('[data-egg-soda-upload]');
      if (upload) {
        var kind = upload.getAttribute('data-egg-soda-upload');
        closePopovers();
        if (kind === 'record') {
          var chat = getCurrentChat();
          if (chat) chat.attachments.push({ name: '录音 · 00:03', kind: 'audio' });
          saveChatStore();
          renderAttachments(); updateComposerState(); renderPromptPreview(); showToast('已添加一段 3 秒录音');
        } else {
          els.fileInput.accept = kind === 'audio' ? 'audio/*' : 'image/*';
          els.fileInput.dataset.kind = kind;
          els.fileInput.click();
        }
        return;
      }
      var msgAction = target.closest('[data-soda-msg-action]');
      if (msgAction) { addTab(msgAction.getAttribute('data-soda-msg-action')); return; }
      var analyze = target.closest('.egg-soda-analyze');
      if (analyze) {
        var anCard = analyze.closest('.egg-soda-track');
        if (anCard) openAnalysisModal(anCard.dataset.trackId);
        return;
      }
      var track = target.closest('.egg-soda-track');
      if (track && target.closest('.egg-soda-cover, .egg-soda-play, .egg-soda-track__title')) {
        toggleTrack(track.dataset.trackId);
        return;
      }
    });

    studio.addEventListener('input', function (event) {
      var promptInput = event.target.closest && event.target.closest('[data-work-prompt]');
      if (!promptInput) return;
      var promptComposer = promptInput.closest('[data-work-composer]');
      var promptKind = promptComposer && promptComposer.getAttribute('data-work-composer');
      if (!promptKind) return;
      getWorkPrompt(promptKind).draft = promptInput.value;
      updateWorkPromptCounter(promptComposer);
      updateWorkPromptPreview(promptComposer, promptKind);
    });
    studio.addEventListener('change', function (event) {
      var workFileInput = event.target.closest && event.target.closest('[data-work-file]');
      if (!workFileInput) return;
      var fileKind = workFileInput.getAttribute('data-work-file');
      var filePrompt = getWorkPrompt(fileKind);
      var files = Array.prototype.slice.call(workFileInput.files || []);
      files.forEach(function (file) { if (filePrompt.refs.length < 9) filePrompt.refs.push(file.name); });
      workFileInput.value = '';
      renderHomeState();
      renderVideoResults();
      if (files.length) showToast('已添加 ' + files.length + ' 个参考素材');
      window.requestAnimationFrame(function () { var input = studio.querySelector('[data-work-prompt][data-work-composer="' + fileKind + '"]'); if (!input) { var composer = studio.querySelector('[data-work-composer="' + fileKind + '"]'); input = composer && composer.querySelector('[data-work-prompt]'); } if (input) input.focus(); });
    });

    studio.addEventListener('keydown', function (event) {
      var workPromptKey = event.target.closest && event.target.closest('[data-work-prompt]');
      if (workPromptKey && event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
        event.preventDefault();
        var promptComposerKey = workPromptKey.closest('[data-work-composer]');
        var submitButton = promptComposerKey && promptComposerKey.querySelector('[data-work-submit]');
        if (submitButton) submitWorkPrompt(promptComposerKey.getAttribute('data-work-composer'), submitButton);
        return;
      }
      if (event.key !== 'Enter' && event.key !== ' ') return;
      var cover = event.target.closest && event.target.closest('.egg-soda-cover');
      if (cover) {
        event.preventDefault();
        var track = cover.closest('.egg-soda-track');
        if (track) toggleTrack(track.dataset.trackId);
      }
    });

    document.addEventListener('pointerdown', function (event) {
      if (!studio || studio.hidden) return;
      if (!els.historyMenu.hidden && !event.target.closest('#eggSodaHistoryBar')) closeHistoryMenu();
      if (!state.activePopover) return;
      if (event.target.closest('.egg-soda-pop') || event.target.closest('#eggSodaModelBtn, #eggSodaUploadBtn, #eggSodaAssetBtn')) return;
      closePopovers();
    }, true);

    document.addEventListener('keydown', function (event) {
      if (!studio || studio.hidden) return;
      if (!els.more.hidden && event.key === 'Tab') {
        var modalFocusable = Array.prototype.slice.call(els.more.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]')).filter(function (item) { return item.offsetParent !== null; });
        if (modalFocusable.length) {
          var firstItem = modalFocusable[0], lastItem = modalFocusable[modalFocusable.length - 1];
          if (event.shiftKey && document.activeElement === firstItem) { event.preventDefault(); lastItem.focus(); }
          else if (!event.shiftKey && document.activeElement === lastItem) { event.preventDefault(); firstItem.focus(); }
        }
        return;
      }
      if (event.key !== 'Escape') return;
      if (els.musicWorks && !els.musicWorks.hidden) { closeMusicWorksList(false, true); return; }
      if (!els.more.hidden) { closeMore(); return; }
      if (!els.historyMenu.hidden) { closeHistoryMenu(); els.historyTrigger.focus(); return; }
      if (state.activePopover) { closePopovers(); return; }
      if (state.fullscreen) setFullscreen(false);
    });
    window.addEventListener('resize', function () {
      closePopovers();
      updateEditorProgress();
      keepHumanMascotInBounds();
    });
  }

  function isStudioRoute() {
    return location.pathname === '/workspace/default' || location.pathname === '/workspace/default/' || /^\/workspace\/dh-[a-z0-9-]+\/?$/i.test(location.pathname);
  }

  function syncVisibility() {
    var active = isStudioRoute();
    if (active && !studio) buildStudio();
    if (!studio) return;
    if (!active && state.fullscreen) setFullscreen(false);
    studio.hidden = !active;
    if (!active) {
      closePopovers();
      closeMore();
      if (state.playingTrackId) stopTrack();
      dotsVisible = false;
    } else {
      updateViewVisibility();
      consumeWorkspaceHandoff();
      applyRouteHuman();
      if (!dotRaf) initDots();
    }
    var nativeMain = document.querySelector('main.workspace-page');
    if (nativeMain) {
      nativeMain.inert = active;
      if (active) nativeMain.setAttribute('aria-hidden', 'true');
      else nativeMain.removeAttribute('aria-hidden');
    }
  }

  window.addEventListener('popstate', syncVisibility);
  window.addEventListener('pushState', syncVisibility);
  window.addEventListener('replaceState', syncVisibility);
  window.addEventListener('load', syncVisibility);
  document.addEventListener('DOMContentLoaded', syncVisibility);
  setInterval(syncVisibility, 250);
  syncVisibility();
})();
