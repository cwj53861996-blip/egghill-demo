(function () {
  'use strict';

  var $ = function (selector, scope) { return (scope || document).querySelector(selector); };
  var $$ = function (selector, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(selector)); };

  var people = [
    { id: 'p1', name: '张三', avatar: '/home-content/assets/avatar-girl.png' },
    { id: 'p2', name: '王靖雯', avatar: '' },
    { id: 'p3', name: '王靖雯', avatar: '' },
    { id: 'p4', name: '小黄', avatar: '/home-content/assets/avatar-girl2.png' },
    { id: 'p5', name: '雷锋', avatar: '' },
    { id: 'p6', name: '张三', avatar: '' },
    { id: 'p7', name: '王靖雯', avatar: '' },
    { id: 'p8', name: '王靖雯', avatar: '' },
    { id: 'p9', name: '王靖雯', avatar: '' },
    { id: 'p10', name: '数字人12', avatar: '' },
    { id: 'p11', name: '数字人13', avatar: '' },
    { id: 'p12', name: '数字人14', avatar: '' },
    { id: 'p13', name: '数字人15', avatar: '' },
    { id: 'p14', name: '数字人16', avatar: '' },
    { id: 'p15', name: '数字人17', avatar: '' },
    { id: 'p16', name: '数字人18', avatar: '' }
  ];

  var histories = {
    p1: ['我想找一首歌，合适给我翻唱', '你对 后面的发展 有什么建议', '为我的 数字人 找一首歌', '为我的 数字人 找一首歌', '给我的数字人找一首歌'],
    p2: ['为我的数字人写一段开场白', '把这首歌唱得更有故事感一点', '帮我给新歌设计一张封面', '生成一个适合短视频的副歌'],
    p3: ['写一首关于夏夜海风的新歌', '为我的数字人设计新造型', '把歌词改得更口语一点', '做一段三分钟的情绪短片'],
    p4: ['给这首歌增加一点民谣气质', '帮我的数字人排练一段舞蹈', '唱一段温柔的晚安曲', '把这段旋律改成轻快版本']
  };

  var toolboxItems = [
    { id: 'superResolution', row: 1, kind: 'tool', art: 'upscale', tone: 'lime', title: '视频超分', badge: '热门', preview: '/home-content/assets/toolbelt/video-upscale.jpg', description: '将低清视频智能提升到 4K / 8K 清晰度', tags: ['4K / 8K', '细节重建'] },
    { id: 'audioSeparation', row: 1, kind: 'tool', art: 'separation', tone: 'cyan', title: '音频分离', preview: '/home-content/assets/toolbelt/audio-separation.jpg', description: '分离人声、伴奏、鼓和乐器音轨', tags: ['人声 / 伴奏', '多轨导出'] },
    { id: 'aiMaster', row: 1, kind: 'tool', art: 'master', tone: 'amber', title: 'AI 母带', badge: '本地', preview: '/home-content/assets/toolbelt/ai-master.jpg', description: '自动优化响度、动态和频段平衡', tags: ['智能响度', '动态平衡'] },
    { id: 'oneClickMv', row: 1, weight: 1.174, kind: 'tool', art: 'storyboard', tone: 'violet', title: '一键 MV', badge: '支持批量', preview: '/home-content/assets/toolbelt/one-click-mv.jpg', description: '根据歌曲情绪自动生成完整 MV', tags: ['分镜生成', '节奏卡点'] },
    { id: 'pitchSpeed', row: 1, weight: 1, kind: 'tool', art: 'pitch', tone: 'teal', title: '变调变速', badge: '上新', preview: '/home-content/assets/toolbelt/pitch-speed.jpg', description: '保持自然音色，自由调整音高与速度', tags: ['自然音色', '音高 / 速度'] },
    { id: 'voiceClone', row: 2, weight: 1, kind: 'skill', art: 'voice', tone: 'rose', title: '声音克隆', preview: '/home-content/assets/toolbelt/voice-clone.jpg', description: '用一段清晰人声创建专属音色', tags: ['专属音色', '一段人声'] },
    { id: 'smartLyrics', row: 2, weight: 1, kind: 'skill', art: 'lyrics', tone: 'gold', title: '智能写词', preview: '/home-content/assets/toolbelt/smart-lyrics.jpg', description: '根据主题、情绪和韵脚生成歌词', tags: ['主题押韵', '逐句生成'] },
    { id: 'styleArrange', row: 2, kind: 'skill', art: 'arrange', tone: 'lime', title: '风格编曲', preview: '/home-content/assets/toolbelt/style-arrange.jpg', description: '为旋律匹配完整的编曲与乐器层次', tags: ['多轨编曲', '风格迁移'] },
    { id: 'aiCover', row: 2, kind: 'tool', art: 'cover', tone: 'blue', title: 'AI 翻唱', preview: '/home-content/assets/toolbelt/ai-cover.jpg', description: '保留旋律与节奏，换一种声音重新演绎', tags: ['一键翻唱', '音色融合'], href: '/aiHuman/aiCover' },
    { id: 'lipSync', row: 2, kind: 'tool', art: 'lipsync', tone: 'violet', title: '对口型', preview: '/home-content/assets/toolbelt/lip-sync.jpg', description: '驱动数字人口型与表情，精准贴合人声', tags: ['口型同步', '数字人演绎'], href: '/aiHuman/aiLip' }
  ];

  var toolboxModeMap = {
    superResolution: ['mv'],
    audioSeparation: ['music', 'agent'],
    aiMaster: ['music', 'agent'],
    oneClickMv: ['mv'],
    pitchSpeed: ['music'],
    voiceClone: ['music'],
    smartLyrics: ['music', 'agent'],
    styleArrange: ['music', 'agent'],
    aiCover: ['music'],
    lipSync: ['mv']
  };
  var recentItems = [
    { title: '视频超分', category: 'tool', tag: '工具上线', image: '/home-content/assets/toolbelt/video-upscale.jpg', description: '低清视频智能提升到 4K / 8K', message: '已打开「视频超分」入口，可以继续处理低清视频。' },
    { title: 'Egghill 2.0', category: 'model', tag: '模型上新', image: '/home-content/assets/soda/cover-1.jpg', description: '旋律、歌词与编曲能力升级', message: '已查看 Egghill 2.0 模型更新。' },
    { title: '数字人形象库升级', category: 'announcement', tag: '内容更新公告', image: '/home-content/assets/digital-human-hero.png', description: '角色设定与三视图流程更完整', message: '已查看数字人形象库升级公告。' },
    { title: '一键 MV', category: 'tool', tag: '工具上线', image: '/home-content/assets/toolbelt/one-click-mv.jpg', description: '按歌曲情绪生成完整 MV', message: '已打开「一键 MV」入口，可以继续生成音乐视频。' },
    { title: 'Suno V5.5', category: 'model', tag: '模型上新', image: '/home-content/assets/soda/cover-2.jpg', description: '更自然的人声与情绪表达', message: '已查看 Suno V5.5 模型更新。' }
  ];

  var modes = {
    music: { title: 'Egghill 音乐创作 Agent', placeholder: [
      '描述你的创作需求，也可以试试使用 Skill 技能、模板',
      '想给新歌做一支 MV？上传歌曲，试试一键 MV 功能',
      '输入 @ 可以直接选择数字人，输入 / 可以调用创作技能'
    ] },
    mv: { title: 'Egghill 视频创作 Agent', placeholder: [
      '告诉我歌曲的情绪和画面风格，我来为你生成视频',
      '上传歌曲或素材，再选择一个故事氛围，开始视频创作',
      '输入 @ 可以直接选择数字人，让它成为视频里的主角'
    ] },
    persona: { title: 'Egghill 数字人训练 Agent', placeholder: [
      '描述数字人的形象、声音和性格，也可以直接上传参考资料',
      '想让它更像真人？补充更多日常表达和性格细节',
      '输入 @ 可以直接选择已有数字人，输入 / 可以调用训练技能'
    ] },
    short: { title: 'Egghill 图片创作 Agent', placeholder: [
      '输入图片主题或粘贴画面描述，选择 Skill 技能快速开始创作',
      '想做一张海报或封面？描述你的用途，我来生成画面与构图',
      '输入 @ 可以直接选择数字人，让它出现在你的图片作品里'
    ] },
    agent: { title: 'Egghill Agent 模式', placeholder: [
      '把想法告诉我，我会先拆解需求，再给出可执行的创作方案',
      '可以描述品牌、歌曲、视频、图片或数字人相关的任何任务',
      '输入 @ 选择数字人，输入 / 调用创作技能'
    ] },
    audio: { title: 'Egghill 创作 Agent · 待补充', placeholder: [
      '该创作场景正在补充中，敬请期待',
      '新能力准备就绪后会在这里开放',
      '现在可以先使用上方其他创作场景'
    ] }
  };
  var styles = ['电影感', '国风新声', '复古港风', '清晨电子', '治愈民谣', '燃系舞台'];
  var AGENT_MODEL_CATEGORIES = [
    { id: 'image', label: '图片' },
    { id: 'video', label: '视频' },
    { id: 'audio', label: '音频' }
  ];
  var AGENT_MODELS = [
    { id: 'egghill-image-2', category: 'image', name: 'Egghill Image 2.0', icon: 'spark', tone: 'lime', badges: [{ text: 'New', tone: 'new' }, { text: 'Best', tone: 'best' }], description: '文字理解更准确，海报、封面与角色设定一并完成' },
    { id: 'seedream-4', category: 'image', name: 'Seedream 4.0', icon: 'grid', tone: 'cyan', badges: [{ text: 'New', tone: 'new' }], description: '高细节写实与多图一致性，适合角色和商品视觉' },
    { id: 'nano-banana-pro', category: 'image', name: 'Nano Banana Pro', icon: 'sliders', tone: 'violet', badges: [{ text: 'Best', tone: 'best' }], description: '精准局部编辑，保留人物身份与画面风格' },
    { id: 'flux-12-pro', category: 'image', name: 'Flux 1.2 Pro', icon: 'box', tone: 'rose', badges: [], description: '电影级光影和真实质感，适合高质量主视觉' },
    { id: 'happywan', category: 'video', name: 'HappyWan', icon: 'spark', tone: 'violet', badges: [{ text: 'New', tone: 'new' }, { text: 'Best', tone: 'best' }, { text: '限时7折', tone: 'discount' }], description: '2.5 的效果，1/3 的价格，45 秒直出，70+ 参考' },
    { id: 'seedance-25', category: 'video', name: 'Seedance 2.5', icon: 'box', tone: 'blue', badges: [{ text: 'Best', tone: 'best' }], description: '30 秒长镜头，精准控帧，工业级出品标准' },
    { id: 'kling-45', category: 'video', name: 'Kling 4.5', icon: 'tools', tone: 'cyan', badges: [{ text: 'New', tone: 'new' }, { text: '限时7折', tone: 'discount' }], description: '45s 一镜到底，支持样片模式，大场面稳、小细节真' },
    { id: 'pixverse-v7', category: 'video', name: 'PixVerse V7', icon: 'grid', tone: 'amber', badges: [{ text: 'New', tone: 'new' }, { text: '限时7折', tone: 'discount' }], description: '60 秒生成 · 指令精确到 0.1 秒 · 高频率视觉改编' },
    { id: 'hailuo-25', category: 'video', name: 'Hailuo 2.5', icon: 'case', tone: 'rose', badges: [], description: '人物表演更自然，适合广告与剧情短片' },
    { id: 'egghill-music-2', category: 'audio', name: 'Egghill Music 2.0', icon: 'spark', tone: 'lime', badges: [{ text: 'New', tone: 'new' }, { text: 'Best', tone: 'best' }], description: '旋律、歌词与编曲协同生成，支持完整歌曲结构' },
    { id: 'suno-v6', category: 'audio', name: 'Suno V6', icon: 'mic', tone: 'violet', badges: [{ text: 'Best', tone: 'best' }], description: '人声自然细腻，适合流行、民谣与舞台感作品' },
    { id: 'mureka-v8', category: 'audio', name: 'Mureka V8', icon: 'chat', tone: 'cyan', badges: [{ text: 'New', tone: 'new' }], description: '多语言演唱与风格控制更灵活，适合快速 Demo' },
    { id: 'udio-25', category: 'audio', name: 'Udio 2.5', icon: 'sliders', tone: 'amber', badges: [], description: '高保真音色和精细段落控制，适合进阶编曲' },
    { id: 'doubao-music', category: 'audio', name: 'Doubao Music', icon: 'mic', tone: 'rose', badges: [], description: '中文咬字清晰，适合短视频配乐与品牌歌曲' }
  ];
  var activeAgentModelCategory = 'audio';
  var selectedAgentModelId = '';
  var selectedAgentModelIds = { image: '', video: '', audio: '' };
  var agentModelQuery = '';
  var agentEnabled = true;
  var HUMAN_SELECTION_KEY = 'egghill-home-human-selection-v1';
  var currentMode = 'persona';
  var agentMessages = [];
  var agentModeExpanded = false;
  var agentReplySeq = 0;
  var localHumanCount = 0;
  var localHumanIds = {};
  var selectedTool = null;
  var selectedHuman = null;
  var placeholderOverride = '';
  var placeholderIndex = 0;
  var placeholderTimer = null;
  var placeholderFadeTimer = null;
  var selectedChipId = 'p2';
  var currentPersonId = 'p1';
  var toastTimer = null;

  function showToast(message) {
    var toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove('show'); }, 2400);
  }

  function renderPersonTabs() {
    var host = $('#personTabs');
    if (!host) return;
    host.innerHTML = people.map(function (person) {
      var classes = 'person-chip with-avatar' + (person.id === selectedChipId ? ' selected' : '');
      var preview = person.avatar ? '<img src="' + person.avatar + '" alt="">' : '<span class="chip-orb"></span>';
      return '<button class="' + classes + '" type="button" data-person="' + person.id + '">' + preview + '<span>' + person.name + '</span></button>';
    }).join('');
  }

  function renderToolArt(item) {
    var src = item.preview;
    if (item.art === 'upscale') {
      return '<img class="art-upscale-soft" src="' + src + '" alt=""><span class="art-upscale-divider"></span>' +
        '<span class="art-chip art-chip--before">HD</span><span class="art-chip art-chip--after">8K</span><span class="art-scanline"></span>';
    }
    if (item.art === 'separation') {
      return '<span class="sep-lanes">' +
        '<span class="sep-lane lane-vocal"><b>人声</b><i></i></span>' +
        '<span class="sep-lane lane-music"><b>伴奏</b><i></i></span>' +
        '<span class="sep-lane lane-drum"><b>鼓组</b><i></i></span>' +
        '<span class="sep-lane lane-bass"><b>贝斯</b><i></i></span>' +
      '</span>';
    }
    if (item.art === 'master') {
      return '<svg class="master-curve" viewBox="0 0 220 78" aria-hidden="true"><path class="master-grid" d="M0 20H220M0 40H220M0 60H220M44 0V78M88 0V78M132 0V78M176 0V78"/><path class="master-line" d="M4 53C24 53 24 30 45 30S63 55 84 55 104 39 121 39s18 16 35 16 23-21 43-21 17 13 17 13"/></svg>' +
        '<span class="master-meter"><i style="--level:78%"></i><i style="--level:64%"></i><i style="--level:88%"></i></span><span class="master-db">-8.4 LUFS</span>';
    }
    if (item.art === 'storyboard') {
      return '<span class="story-frames"><i style="background-image:url(&quot;' + src + '&quot;)"></i><i style="background-image:url(&quot;' + src + '&quot;)"></i><i style="background-image:url(&quot;' + src + '&quot;)"></i></span>' +
        '<span class="story-play"><i></i></span><span class="story-timeline"><b></b></span>';
    }
    if (item.art === 'pitch') {
      return '<span class="pitch-grid"></span><svg class="pitch-line" viewBox="0 0 220 78" aria-hidden="true"><path d="M8 56C34 56 42 24 66 24s26 28 48 28 30-38 54-38 26 26 42 26"/></svg>' +
        '<span class="pitch-dot"></span><span class="pitch-pill pitch-pill--low">-2 st</span><span class="pitch-pill pitch-pill--high">+6%</span>';
    }
    if (item.art === 'voice') {
      return '<span class="voice-rings"></span><span class="voice-avatar" style="background-image:url(&quot;' + src + '&quot;)"></span>' +
        '<span class="voice-wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>';
    }
    if (item.art === 'lyrics') {
      return '<span class="lyrics-window"><span class="lyrics-line"><em>01</em><b>晚风</b>把故事写成旋律</span><span class="lyrics-line"><em>02</em>月光落进<mark>每一句押韵</mark></span><span class="lyrics-line"><em>03</em>让未说完的话有了回音<span class="lyrics-caret"></span></span></span>';
    }
    if (item.art === 'arrange') {
      return '<span class="arrange-ruler"></span><span class="arrange-tracks"><i class="track track-a"></i><i class="track track-b"></i><i class="track track-c"></i><i class="track track-d"></i></span><span class="arrange-playhead"></span>';
    }
    if (item.art === 'cover') {
      return '<span class="cover-node cover-node--a" style="background-image:url(&quot;' + src + '&quot;)"><b>A</b></span><span class="cover-arrow">⇄</span><span class="cover-node cover-node--b" style="background-image:url(&quot;/home-content/assets/avatar-girl.png&quot;)"><b>B</b></span>' +
        '<span class="cover-wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>';
    }
    return '<span class="lip-pulse"></span><span class="lip-face" style="background-image:url(&quot;' + src + '&quot;)"></span><span class="lip-wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="lip-badge">98% 同步</span>';
  }

  function renderToolCard(item) {
    var selected = selectedTool && selectedTool.id === item.id;
    var action = selected ? '已加载' : (item.kind === 'tool' ? '→' : '使用');
    var roleLabel = item.kind === 'tool' ? 'TOOL' : 'SKILL';
    var tags = (item.tags || []).map(function (tag) { return '<b>' + tag + '</b>'; }).join('');
    var weight = item.weight ? ' style="--weight:' + item.weight + '"' : '';
    return '<button class="tool-launch-card ' + item.kind + ' ' + item.id + ' art-' + item.art + ' tone-' + item.tone + (selected ? ' selected' : '') + '" type="button" data-tool="' + item.id + '" data-kind="' + item.kind + '" data-art="' + item.art + '" title="' + item.description + '"' + weight + '>' +
      '<span class="tool-preview art-' + item.art + '"><img src="' + item.preview + '" alt=""></span>' +
      '<span class="tool-copy"><strong>' + item.title + '</strong></span>' +
      (item.badge ? '<span class="tool-badge">' + item.badge + '</span>' : '') +
      '<span class="tool-action">' + action + '</span>' +
      '<span class="tool-tooltip" role="tooltip">' +
        '<span class="tool-tip-media art-' + item.art + '"><img class="tool-tip-backdrop" src="' + item.preview + '" alt=""><span class="tool-art" aria-hidden="true">' + renderToolArt(item) + '</span></span>' +
        '<span class="tool-tip-body">' +
          '<span class="tool-tip-heading"><strong>' + item.title + '</strong><small>' + roleLabel + '</small></span>' +
          '<span class="tool-tip-desc">' + item.description + '</span>' +
          '<span class="tool-tip-tags">' + tags + '</span>' +
        '</span>' +
      '</span>' +
    '</button>';
  }

  function renderToolbelt() {
    var host = $('#toolbelt');
    if (!host) return;
    var items = toolboxItems.filter(function (item) {
      var assigned = toolboxModeMap[item.id] || [];
      return assigned.indexOf(currentMode) !== -1;
    });
    host.dataset.mode = currentMode;
    if (!items.length) {
      host.innerHTML = '';
      host.hidden = true;
      return;
    }
    host.hidden = false;
    var rowCount = Math.ceil(items.length / 5);
    var perRow = Math.ceil(items.length / rowCount);
    var rows = [];
    for (var start = 0; start < items.length; start += perRow) rows.push(items.slice(start, start + perRow));
    host.innerHTML = rows.map(function (rowItems, rowIndex) {
      var cards = rowItems.map(renderToolCard).join('');
      var more = rowIndex === rows.length - 1 ? '<button class="tool-launch-more" type="button" data-tools-all aria-label="查看全部工具" title="查看全部工具"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg></button>' : '';
      return '<div class="toolbelt-row row-' + (rowIndex + 1) + '">' + cards + more + '</div>';
    }).join('');
  }

  function navigateToToolbox() {
    var target = '/tool-library';
    if (window.parent !== window) window.parent.location.href = target;
    else window.location.href = target;
  }

  function openToolInNewTab(tool) {
    var url = tool.href || ('/tool-library?tool=' + encodeURIComponent(tool.id));
    var opened = window.open(url, '_blank');
    if (opened) opened.opener = null;
    showToast('已在新页签打开「' + tool.title + '」。');
  }

  function loadSkillIntoComposer(tool) {
    var existing = $('#promptInput').value.trim();
    var prompt = '使用「' + tool.title + '」：' + (existing ? existing + ' ' : '');
    handoffToWorkspace(prompt, 'skill-card');
  }

  function renderHistory() {
    var items = histories[currentPersonId] || [
      '为我的数字人策划一个新作品',
      '把最近的灵感整理成歌词',
      '生成一首适合短视频的歌曲',
      '给下一支 MV 设计一个开场'
    ];
    $('#historyList').innerHTML = items.map(function (text, index) {
      return '<button class="history-item' + (index === 0 ? ' active' : '') + '" type="button" data-history="' + index + '">' + escapeHtml(text) + '</button>';
    }).join('');
  }

  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, function (char) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
    });
  }

  function renderRecentCards() {
    $('#recentGrid').innerHTML = recentItems.map(function (item, index) {
      return '<button class="recent-card recent-card--' + item.category + '" type="button" data-recent="' + index + '">' +
        '<span class="recent-thumb"><img src="' + item.image + '" alt="' + escapeHtml(item.title) + '"><span class="recent-tag">' + escapeHtml(item.tag) + '</span></span>' +
        '<span class="recent-meta"><span class="recent-title">' + escapeHtml(item.title) + '</span><span class="recent-desc">' + escapeHtml(item.description) + '</span></span>' +
        '</button>';
    }).join('');
  }

  function syncLocalHumans() {
    var hostWindow = window.parent !== window ? window.parent : window;
    var store = null;
    try { store = hostWindow.EgghillHumans; } catch (error) {}
    if (!store) { localHumanCount = 0; return; }
    var localHumans = [];
    try { localHumans = store.list(); } catch (error) {}
    localHumanCount = localHumans.length;
    var localIds = {};
    var localPeople = localHumans.map(function (human) {
      localIds[human.id] = true;
      return {
        id: human.id,
        name: human.name,
        avatar: human.avatar || '/home-content/assets/digital-human-placeholder.svg',
        workspaceId: human.workspaceId || human.id
      };
    });
    people = localPeople.concat(people.filter(function (person) { return !localIds[person.id] && !localHumanIds[person.id]; }));
    localHumanIds = localIds;
  }

  function humanAvatar(person) {
    return (person && person.avatar) || '/home-content/assets/digital-human-placeholder.svg';
  }

  function renderHumanMenu() {
    var menu = $('#humanMenu');
    if (!menu) return;
    menu.innerHTML = people.map(function (person) {
      var active = selectedHuman && selectedHuman.id === person.id;
      return '<button type="button" role="menuitem" data-human-option="' + person.id + '" class="' + (active ? 'selected' : '') + '">' +
        '<img src="' + humanAvatar(person) + '" alt=""><span><b>' + escapeHtml(person.name) + '</b><small>' + (person.id === 'p1' ? '最近使用' : '可用数字人') + '</small></span><i>✓</i></button>';
    }).join('');
  }

  function syncHumanSelection() {
    var button = $('#humanPickerButton');
    var avatar = $('#humanPickerAvatar');
    var label = $('#humanPickerLabel');
    var chip = $('#composerHumanChip');
    if (!button || !avatar || !label || !chip) return;
    if (selectedHuman) {
      button.classList.add('has-human');
      avatar.innerHTML = '<img src="' + humanAvatar(selectedHuman) + '" alt="">';
      label.textContent = selectedHuman.name;
      chip.hidden = false;
      $('#composerHumanAvatar').src = humanAvatar(selectedHuman);
      $('#composerHumanName').textContent = selectedHuman.name;
    } else {
      button.classList.remove('has-human');
      avatar.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-mic"/></svg>';
      label.textContent = '数字人';
      chip.hidden = true;
      $('#composerHumanAvatar').removeAttribute('src');
      $('#composerHumanName').textContent = '';
    }
    renderHumanMenu();
  }

  function restoreHomeHumanSelection() {
    var id = '';
    try { id = window.sessionStorage.getItem(HUMAN_SELECTION_KEY) || ''; } catch (error) {}
    var person = id && people.find(function (item) { return item.id === id; });
    if (!person) return;
    selectedHuman = person;
    currentPersonId = person.id;
  }

  function selectHuman(id) {
    var person = people.find(function (item) { return item.id === id; });
    if (!person) return;
    selectedHuman = person;
    currentPersonId = person.id;
    try { window.sessionStorage.setItem(HUMAN_SELECTION_KEY, person.id); } catch (error) {}
    syncHumanSelection();
    showToast('已选择数字人：' + person.name);
  }

  function workspaceIdForHuman(human) {
    if (!human) return '';
    if (human.workspaceId) return String(human.workspaceId);
    var id = String(human.id || '').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
    if (!id) return '';
    return id.indexOf('dh-') === 0 ? id : 'dh-' + id;
  }

  function workspaceTabForMode(mode) {
    if (mode === 'music') return 'music';
    if (mode === 'agent') return 'music';
    if (mode === 'mv') return 'video';
    if (mode === 'short') return 'image';
    if (mode === 'persona') return selectedHuman ? 'profile' : 'image';
    return 'image';
  }

  function handoffToWorkspace(prompt, source, preferredTab) {
    var hostWindow = window.parent !== window ? window.parent : window;
    var payload = {
      prompt: prompt || '',
      human: selectedHuman ? { id: selectedHuman.id, name: selectedHuman.name, avatar: humanAvatar(selectedHuman) } : null,
      source: source || 'home',
      workspaceTab: preferredTab || workspaceTabForMode(currentMode),
      createdAt: Date.now()
    };
    try {
      hostWindow.sessionStorage.setItem('egghill-workspace-handoff-v1', JSON.stringify(payload));
    } catch (error) {}
    var destination = '/workspace/default';
    var humanWorkspaceId = workspaceIdForHuman(selectedHuman);
    if (selectedHuman && humanWorkspaceId) destination = '/workspace/' + encodeURIComponent(humanWorkspaceId);
    hostWindow.location.href = destination;
  }

  function inferAgentWorkspaceTab(prompt) {
    var text = String(prompt || '').toLowerCase();
    if (/视频|短片|镜头|mv|动画|分镜/.test(text)) return 'video';
    if (/图片|海报|封面|插画|构图|视觉/.test(text)) return 'image';
    return 'music';
  }

  function agentReplyFor(prompt) {
    var text = String(prompt || '').trim();
    var excerpt = text.length > 28 ? text.slice(0, 28) + '…' : text;
    if (/视频|短片|镜头|mv|动画|分镜/.test(text.toLowerCase())) {
      return '可以。我会把「' + excerpt + '」拆成一个可执行的短片方案：\n\n1. 先确定情绪与节奏：用一句核心信息贯穿全片，避免镜头过多。\n2. 再安排三个镜头：开场建立场景，中段展示重点，结尾落回品牌或角色记忆点。\n3. 最后匹配音乐、旁白与字幕，并把时长控制在发布平台最适合的范围。\n\n如果你认可这个方向，可以点下方按钮把方案带入工作台继续生成。';
    }
    if (/图片|海报|封面|插画|构图|视觉/.test(text.toLowerCase())) {
      return '可以。我会先把「' + excerpt + '」整理成一张图片的创作框架：\n\n1. 主体：明确产品、人物或角色在画面中的位置。\n2. 风格：统一光线、色彩和质感，避免元素互相抢占。\n3. 版式：先留出标题与卖点区域，再补足背景细节。\n\n确定方向后，可以把这份描述直接带入图片工作台。';
    }
    if (/音乐|歌曲|歌词|旋律|编曲|声音|配音|品牌/.test(text.toLowerCase())) {
      return '可以。围绕「' + excerpt + '」，我建议先锁定三件事：\n\n1. 情绪：用 2–3 个形容词确定整体气质。\n2. 结构：主歌负责叙述，副歌给出最容易记住的一句话。\n3. 声音：明确人声类型、速度与主要乐器，再补充参考风格。\n\n这样进入工作台后，模型会更准确地生成完整作品。';
    }
    return '收到。我会先把「' + excerpt + '」整理成清晰的创作任务：先确认目标与受众，再拆成内容方向、风格和交付形式，最后给出可执行的第一步。你可以继续补充限制条件，我会据此细化方案。';
  }

  var AGENT_FLUID_EASE = 'cubic-bezier(.16,1,.3,1)';
  function captureAgentMotion() {
    function box(selector) {
      var element = $(selector);
      if (!element) return null;
      var rect = element.getBoundingClientRect();
      return { x: rect.left, y: rect.top, width: rect.width, height: rect.height };
    }
    return { composer: box('#composer'), heading: box('.agent-heading'), tabs: box('#industryTabs'), inspiration: box('.inspiration-section') };
  }
  function flipAgentElement(element, fromRect, duration) {
    if (!element || !fromRect) return;
    var to = element.getBoundingClientRect();
    if (!to.width || !to.height) return;
    var dx = fromRect.x - to.left;
    var dy = fromRect.y - to.top;
    var sx = fromRect.width / to.width;
    var sy = fromRect.height / to.height;
    if (Math.abs(dx) < .5 && Math.abs(dy) < .5 && Math.abs(sx - 1) < .005 && Math.abs(sy - 1) < .005) return;
    element.animate([
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + sx + ',' + sy + ')', transformOrigin: 'top left' },
      { transform: 'translate(0,0) scale(1,1)', transformOrigin: 'top left' }
    ], { duration: duration, easing: AGENT_FLUID_EASE });
  }
  function animateAgentSelection(fromRects) {
    if (!fromRects || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    flipAgentElement($('#composer'), fromRects.composer, 430);
    flipAgentElement($('.agent-heading'), fromRects.heading, 390);
    flipAgentElement($('#industryTabs'), fromRects.tabs, 410);
    flipAgentElement($('.inspiration-section'), fromRects.inspiration, 460);
  }
  function expandAgentMode(fromRects) {
    if (agentModeExpanded) return;
    agentModeExpanded = true;
    var mainScroller = $('.main-content');
    if (mainScroller) mainScroller.scrollTop = 0;
    document.body.classList.add('is-agent-expanded');
    var hero = $('#agentHero');
    if (hero) hero.classList.add('is-agent-expanded');
    var conversation = $('#agentConversation');
    if (conversation) conversation.hidden = false;
    renderAgentConversation();
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    flipAgentElement($('#composer'), fromRects && fromRects.composer, 860);
    flipAgentElement($('.agent-heading'), fromRects && fromRects.heading, 720);
    flipAgentElement($('#industryTabs'), fromRects && fromRects.tabs, 760);
    if (conversation) {
      conversation.animate([
        { opacity: 0, clipPath: 'inset(100% 0 0 round 1.2rem)', transform: 'translateY(1rem)' },
        { opacity: 1, clipPath: 'inset(0 0 0 round 0)', transform: 'translateY(0)' }
      ], { duration: 820, delay: 70, easing: AGENT_FLUID_EASE });
    }
  }
  function animateAgentCollapse(fromRects) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    flipAgentElement($('#composer'), fromRects && fromRects.composer, 760);
    flipAgentElement($('.agent-heading'), fromRects && fromRects.heading, 620);
    flipAgentElement($('#industryTabs'), fromRects && fromRects.tabs, 680);
  }

  function renderAgentConversation() {
    var host = $('#agentConversation');
    if (!host) return;
    if (!agentMessages.length) {
      host.innerHTML = '';
      return;
    }
    host.innerHTML = '<div class="agent-chat-thread">' + agentMessages.map(function (message, index) {
      var text = escapeHtml(message.text).replace(/\n/g, '<br>');
      if (message.role === 'user') {
        return '<article class="agent-chat-message is-user"><div class="agent-chat-message__bubble"><p>' + text + '</p><time>刚刚</time></div></article>';
      }
      var action = message.handoffPrompt ? '<button type="button" class="agent-chat-message__handoff" data-agent-handoff-index="' + index + '"><span>带入工作台</span><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-up"></use></svg></button>' : '';
      return '<article class="agent-chat-message is-assistant"><div class="agent-chat-message__meta"><span class="agent-chat-avatar" aria-hidden="true">E</span><strong>Egghill Agent</strong><time>刚刚</time></div><div class="agent-chat-message__bubble"><p>' + text + '</p>' + action + '</div></article>';
    }).join('') + '</div>';
    scrollAgentConversation();
  }

  function scrollAgentConversation() {
    var host = $('#agentConversation');
    if (!host || host.hidden) return;
    window.requestAnimationFrame(function () { host.scrollTop = host.scrollHeight; });
  }

  function appendAgentMessage(role, text, handoffPrompt) {
    agentMessages.push({ role: role, text: text, handoffPrompt: handoffPrompt || '' });
    renderAgentConversation();
  }

  function appendAgentTyping() {
    var thread = $('#agentConversation .agent-chat-thread');
    if (!thread) return '';
    var id = 'agent-typing-' + (++agentReplySeq);
    thread.insertAdjacentHTML('beforeend', '<article class="agent-chat-message is-assistant agent-chat-message--typing" data-agent-typing="' + id + '"><div class="agent-chat-message__meta"><span class="agent-chat-avatar" aria-hidden="true">E</span><strong>Egghill Agent</strong><time>正在思考</time></div><div class="agent-chat-message__bubble"><span class="agent-typing-dots"><i></i><i></i><i></i></span></div></article>');
    scrollAgentConversation();
    return id;
  }

  function sendAgentPrompt(prompt) {
    var text = String(prompt || '').trim();
    if (!text) return;
    var openingMotion = agentModeExpanded ? null : captureAgentMotion();
    addNewHistory(text);
    appendAgentMessage('user', text);
    var input = $('#promptInput');
    input.value = '';
    $('#attachedFile').hidden = true;
    $('#fileInput').value = '';
    syncPromptState();
    closePopovers();
    if (!agentModeExpanded) expandAgentMode(openingMotion);
    input.focus();
    var typingId = appendAgentTyping();
    window.setTimeout(function () {
      var typing = typingId ? $('[data-agent-typing="' + typingId + '"]', $('#agentConversation')) : null;
      if (typing) typing.remove();
      appendAgentMessage('assistant', agentReplyFor(text), text);
    }, openingMotion ? 1080 : 680);
  }

  function closePopovers(except) {
    ['#uploadMenu', '#modelMenu', '#skillMenu', '#styleMenu', '#autoMenu', '#mentionMenu', '#humanMenu'].forEach(function (selector) {
      if (selector !== except) $(selector).hidden = true;
    });
    if (except !== '#humanMenu' && $('#humanPickerButton')) $('#humanPickerButton').setAttribute('aria-expanded', 'false');
    if (except !== '#modelMenu' && $('#modelButton')) $('#modelButton').setAttribute('aria-expanded', 'false');
  }

  function positionPopover(menu) {
    closePopovers();
    menu.hidden = false;
    var anchorSelector = menu.id === 'modelMenu' ? '#modelButton' : menu.id === 'humanMenu' ? '#humanPickerButton' : '';
    if (!anchorSelector) return;
    var anchor = $(anchorSelector);
    var composer = menu.parentElement;
    var parentRect = composer.getBoundingClientRect();
    var anchorRect = anchor.getBoundingClientRect();
    var gutter = 8;
    var left = anchorRect.left - parentRect.left;
    if (menu.id === 'humanMenu') {
      left = anchorRect.left - parentRect.left + anchorRect.width / 2 - menu.offsetWidth / 2;
      menu.style.right = 'auto';
    }
    var maxLeft = Math.max(gutter, parentRect.width - menu.offsetWidth - gutter);
    menu.style.left = Math.min(Math.max(gutter, left), maxLeft) + 'px';
    menu.style.maxHeight = Math.max(160, anchorRect.top - gutter * 2) + 'px';
    menu.style.bottom = Math.max(gutter, parentRect.bottom - anchorRect.top + gutter) + 'px';
    anchor.setAttribute('aria-expanded', 'true');
  }

  function agentModelIcon(icon) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-' + icon + '"></use></svg>';
  }

  function agentModelBadges(model) {
    return (model.badges || []).map(function (badge) {
      return '<span class="agent-model-badge is-' + badge.tone + '">' + badge.text + '</span>';
    }).join('');
  }

  function agentModelOptionHtml(model) {
    var selected = selectedAgentModelId === model.id;
    return '<button type="button" role="option" aria-selected="' + selected + '" data-agent-model="' + model.id + '" class="agent-model-option is-' + model.tone + (selected ? ' is-selected' : '') + '">' +
      '<span class="agent-model-option__icon">' + agentModelIcon(model.icon) + '</span>' +
      '<span class="agent-model-option__copy"><span class="agent-model-option__title"><strong>' + model.name + '</strong><span class="agent-model-badges">' + agentModelBadges(model) + '</span></span><small>' + model.description + '</small></span>' +
      '<span class="agent-model-option__pick"><span class="agent-model-option__check"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-check"></use></svg></span><span>' + (selected ? '已选择' : '使用') + '</span></span>' +
    '</button>';
  }

  function agentModelCategoryForMode(mode) {
    if (mode === 'short') return 'image';
    if (mode === 'mv') return 'video';
    return 'audio';
  }

  function renderAgentModelPicker() {
    var menu = $('#modelMenu');
    if (!menu) return;
    if (!menu.querySelector('.agent-model-picker__shell')) {
      menu.innerHTML = '<div class="agent-model-picker__shell">' +
        '<div class="agent-model-picker__head"><label class="agent-model-search"><input id="agentModelSearch" type="search" autocomplete="off" spellcheck="false" placeholder="搜索模型" aria-label="搜索模型"><button type="button" class="agent-model-search__clear" data-agent-model-clear aria-label="清空搜索" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-x"></use></svg></button><svg class="agent-model-search__icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"></use></svg></label></div>' +
        '<div class="agent-model-list" id="agentModelList" role="listbox" aria-label="可用模型"></div>' +
        '<div class="agent-model-picker__foot"><span>选择模型后自动应用</span><button type="button" class="agent-mode-toggle" data-agent-toggle aria-pressed="' + agentEnabled + '">' + agentModelIcon('box') + '<span>Agent ' + (agentEnabled ? '已启用' : '已停用') + '</span><i></i></button></div>' +
      '</div>';
    }
    var list = $('#agentModelList');
    var search = $('#agentModelSearch');
    if (!list || !search) return;
    search.value = agentModelQuery;
    var query = agentModelQuery.trim().toLowerCase();
    var visible = AGENT_MODELS.filter(function (model) {
      if (model.category !== activeAgentModelCategory) return false;
      if (!query) return true;
      var haystack = (model.name + ' ' + model.description + ' ' + (model.badges || []).map(function (badge) { return badge.text; }).join(' ')).toLowerCase();
      return haystack.indexOf(query) !== -1;
    });
    list.innerHTML = visible.length ? visible.map(agentModelOptionHtml).join('') : '<div class="agent-model-empty"><span>' + agentModelIcon('search') + '</span><strong>没有找到匹配的模型</strong><p>换个关键词试试。</p><button type="button" data-agent-model-reset>清除搜索</button></div>';
    var clear = menu.querySelector('[data-agent-model-clear]');
    if (clear) clear.hidden = !agentModelQuery;
    var toggle = menu.querySelector('[data-agent-toggle]');
    if (toggle) {
      toggle.classList.toggle('is-off', !agentEnabled);
      toggle.setAttribute('aria-pressed', String(agentEnabled));
      toggle.querySelector('span').textContent = 'Agent ' + (agentEnabled ? '已启用' : '已停用');
    }
    var button = $('#modelButton');
    if (button) {
      button.classList.toggle('has-model', Boolean(selectedAgentModelId));
      button.classList.toggle('is-agent-off', !agentEnabled);
    }
  }

  function fillMenus() {
    renderAgentModelPicker();
    var skills = ['写歌词', '帮我作曲', '一键 MV', '音轨分离', '声音克隆'];
    $('#skillMenu').innerHTML = skills.map(function (name) {
      return '<button type="button" data-skill="' + name + '">' + name + '<span>使用</span></button>';
    }).join('');
    $('#styleMenu').innerHTML = styles.map(function (name, index) {
      return '<button type="button" data-style="' + name + '" class="' + (index === 0 ? 'selected' : '') + '">' + name + '<span>选择</span></button>';
    }).join('');
    $('#autoMenu').innerHTML = ['自动', '快速', '精品'].map(function (name) {
      return '<button type="button" data-auto="' + name + '" class="' + (name === '自动' ? 'selected' : '') + '">' + name + '</button>';
    }).join('');
    $('#mentionMenu').innerHTML = people.slice(0, 6).map(function (person) {
      return '<button type="button" data-mention="' + person.name + '">@' + person.name + '<span>' + (person.avatar ? '常用' : '数字人') + '</span></button>';
    }).join('');
  }

  function insertAtCursor(text) {
    var input = $('#promptInput');
    input.focus();
    var start = input.selectionStart || input.value.length;
    var end = input.selectionEnd || input.value.length;
    input.value = input.value.slice(0, start) + text + input.value.slice(end);
    input.selectionStart = input.selectionEnd = start + text.length;
    syncPromptState();
  }

  function appendPrompt(text) {
    var input = $('#promptInput');
    input.value = input.value ? input.value.replace(/\s+$/, '') + ' ' + text : text;
    input.focus();
    input.selectionStart = input.selectionEnd = input.value.length;
    syncPromptState();
  }

  function replaceTrailingShortcut(shortcut, replacement) {
    var input = $('#promptInput');
    if (input.value.slice(-1) === shortcut) {
      input.value = input.value.slice(0, -1) + replacement;
    } else {
      appendPrompt(replacement);
    }
    input.selectionStart = input.selectionEnd = input.value.length;
    syncPromptState();
  }

  function placeholderPrompts() {
    if (placeholderOverride) return [placeholderOverride];
    var list = modes[currentMode].placeholder;
    return Array.isArray(list) ? list : [list];
  }

  function renderPlaceholder(text) {
    var host = $('#promptHint');
    host.classList.remove('is-leaving');
    host.innerHTML = '';
    Array.prototype.forEach.call(text, function (char, index) {
      var span = document.createElement('span');
      span.className = char === ' ' ? 'placeholder-space' : 'placeholder-char';
      span.textContent = char;
      span.style.animationDelay = (index * 38) + 'ms';
      host.appendChild(span);
    });
  }

  function startPlaceholderTimer() {
    window.clearInterval(placeholderTimer);
    placeholderTimer = window.setInterval(function () {
      var input = $('#promptInput');
      var host = $('#promptHint');
      var prompts = placeholderPrompts();
      if (!input || !host || input.value.length > 0 || placeholderOverride || host.hidden || prompts.length < 2) return;
      host.classList.add('is-leaving');
      window.clearTimeout(placeholderFadeTimer);
      placeholderFadeTimer = window.setTimeout(function () {
        if (input.value.length > 0 || placeholderOverride) return;
        placeholderIndex = (placeholderIndex + 1) % prompts.length;
        renderPlaceholder(prompts[placeholderIndex]);
      }, 240);
    }, 3000);
  }

  function syncPromptState() {
    var input = $('#promptInput');
    var empty = input.value.length === 0;
    $('#promptHint').hidden = !empty;
    if (empty) {
      var prompts = placeholderPrompts();
      placeholderIndex = placeholderIndex % prompts.length;
      renderPlaceholder(prompts[placeholderIndex]);
    }
    var ready = input.value.trim().length > 0 || !$('#attachedFile').hidden;
    $('#sendButton').classList.toggle('ready', ready);
    $('#sendButton').setAttribute('aria-disabled', String(!ready));
  }

  function addNewHistory(text) {
    if (!histories[currentPersonId]) histories[currentPersonId] = [];
    histories[currentPersonId].unshift(text);
    renderHistory();
  }

  function openModal(id) {
    closePopovers();
    $('#' + id).hidden = false;
  }

  function closeModals() {
    $$('.modal-backdrop').forEach(function (modal) { modal.hidden = true; });
  }

  function switchPerson(personId) {
    selectedChipId = personId;
    currentPersonId = personId;
    var person = people.find(function (item) { return item.id === personId; });
    if (!person) return;
    $('#activePersonName').textContent = person.name;
    var avatar = $('.person-heading-avatar');
    if (person.avatar) avatar.src = person.avatar;
    renderPersonTabs();
    renderHistory();
    showToast('已切换数字人：' + person.name);
  }

  syncLocalHumans();
  restoreHomeHumanSelection();
  renderPersonTabs();
  renderToolbelt();
  renderHistory();
  renderRecentCards();
  fillMenus();
  renderHumanMenu();
  syncHumanSelection();
  syncPromptState();
  startPlaceholderTimer();
  initInspirationSlider();
  initInspirationCardTilt();
  syncHumanTrainingAvailability();
  bindHomeHumanStoreSync();

  if ($('#toolbelt')) {
    $('#toolbelt').addEventListener('click', function (event) {
      if (event.target.closest('[data-tools-all]')) {
        navigateToToolbox();
        return;
      }
      var card = event.target.closest('[data-tool]');
      if (!card) return;
      var tool = toolboxItems.find(function (item) { return item.id === card.getAttribute('data-tool'); });
      if (!tool) return;
      if (tool.kind === 'tool') openToolInNewTab(tool);
      else loadSkillIntoComposer(tool);
    });
  }

  if ($('#personTabs')) {
    $('#personTabs').addEventListener('click', function (event) {
      var chip = event.target.closest('[data-person]');
      if (!chip) return;
      switchPerson(chip.getAttribute('data-person'));
    });
  }

  $('#historyList').addEventListener('click', function (event) {
    var item = event.target.closest('[data-history]');
    if (!item) return;
    $$('.history-item', $$('#historyList')).forEach(function (button) { button.classList.remove('active'); });
    item.classList.add('active');
    appendPrompt(item.textContent);
  });

  $('#personHeading').addEventListener('click', function () {
    var expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!expanded));
    $('#historyList').classList.toggle('collapsed', expanded);
  });

  $('#toolsToggle').addEventListener('click', function () {
    var expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!expanded));
    $('#toolSubmenu').classList.toggle('collapsed', expanded);
  });

  $('.primary-nav').addEventListener('click', function (event) {
    var nav = event.target.closest('[data-nav]');
    var sub = event.target.closest('[data-subnav]');
    if (nav) {
      if (nav.getAttribute('data-nav') === 'create') return;
      showToast('「' + nav.textContent.trim() + '」入口已保留为本地原型演示。');
      return;
    }
    if (sub) {
      $$('.sub-nav').forEach(function (item) { item.classList.remove('active'); });
      sub.classList.add('active');
      showToast('已切换到' + sub.textContent.trim() + '。');
    }
  });

  $('#collapseButton').addEventListener('click', function () {
    $('#sidebar').classList.add('is-collapsed');
  });
  $('#expandButton').addEventListener('click', function () {
    $('#sidebar').classList.remove('is-collapsed');
  });

  $('#promptInput').addEventListener('input', function () {
    syncPromptState();
    var value = this.value;
    if (value.slice(-1) === '@') positionPopover($('#mentionMenu'));
    else if (value.slice(-1) === '/') positionPopover($('#skillMenu'));
    else closePopovers();
  });

  $$('.hint-key[data-insert]').forEach(function (button) {
    button.addEventListener('click', function () {
      var key = this.getAttribute('data-insert');
      insertAtCursor(key);
      if (key === '@') positionPopover($('#mentionMenu'));
      else if (key === '/') positionPopover($('#skillMenu'));
      else showToast('点击左下角的加号选择要上传的资料。');
    });
  });

  $('#attachButton').addEventListener('click', function (event) {
    event.stopPropagation();
    var menu = $('#uploadMenu');
    var opening = menu.hidden;
    closePopovers();
    menu.hidden = !opening;
    this.setAttribute('aria-expanded', String(opening));
  });
  $('#uploadMenu').addEventListener('click', function (event) {
    var option = event.target.closest('[data-upload-accept]');
    if (!option) return;
    var accept = option.getAttribute('data-upload-accept');
    this.hidden = true;
    $('#attachButton').setAttribute('aria-expanded', 'false');
    if (accept) {
      $('#fileInput').accept = accept;
      $('#fileInput').click();
    } else {
      showToast('已打开资产库，可以从已有项目中挑选素材。');
    }
  });
  $('#fileInput').addEventListener('change', function () {
    var file = this.files && this.files[0];
    if (!file) return;
    $('#attachedName').textContent = file.name;
    $('#attachedFile').hidden = false;
    syncPromptState();
    showToast('已在本地加入资料：' + file.name);
  });
  $('#removeFile').addEventListener('click', function () {
    $('#attachedFile').hidden = true;
    $('#fileInput').value = '';
    syncPromptState();
  });

  $('#modelButton').addEventListener('click', function (event) {
    event.stopPropagation();
    var menu = $('#modelMenu');
    if (!menu.hidden) {
      menu.hidden = true;
      this.setAttribute('aria-expanded', 'false');
      return;
    }
    renderAgentModelPicker();
    positionPopover(menu);
    window.requestAnimationFrame(function () {
      var search = $('#agentModelSearch');
      if (search) try { search.focus({ preventScroll: true }); } catch (error) { search.focus(); }
    });
  });
  $('#skillButton').addEventListener('click', function (event) {
    event.stopPropagation();
    positionPopover($('#skillMenu'));
  });
  $('#autoButton').addEventListener('click', function (event) {
    event.stopPropagation();
    positionPopover($('#autoMenu'));
  });
  $('#styleButton').addEventListener('click', function (event) {
    event.stopPropagation();
    positionPopover($('#styleMenu'));
  });
  $('#assetButton').addEventListener('click', function (event) {
    event.stopPropagation();
    closePopovers();
    var hostWindow = window.parent !== window ? window.parent : window;
    if (hostWindow.EgghillAssetFiles) hostWindow.EgghillAssetFiles.open();
    else hostWindow.location.href = '/asset-center';
  });

  $('#styleMenu').addEventListener('click', function (event) {
    var button = event.target.closest('[data-style]');
    if (!button) return;
    var style = button.getAttribute('data-style');
    $('#styleLabel').textContent = '风格 · ' + style;
    $$('button', this).forEach(function (item) { item.classList.toggle('selected', item === button); });
    this.hidden = true;
  });

  function enterCanvasMode() {
    document.body.classList.remove('is-canvas-mode');
    $('#composer').classList.remove('is-sending');
    void document.body.offsetWidth;
    document.body.classList.add('is-canvas-mode');
    showToast('已进入画布模式：现在可以开始描述你的创作需求。');
    window.setTimeout(function () { document.body.classList.remove('is-canvas-mode'); }, 1400);
    $('#promptInput').focus();
  }

  $('#canvasHint').addEventListener('click', enterCanvasMode);
  $('#composer').addEventListener('dblclick', function (event) {
    if (event.target.closest('button, input, a')) return;
    enterCanvasMode();
  });
  function activateIndustryMode(tab) {
    if (!tab) return;
    var nextMode = tab.getAttribute('data-mode');
    var selectionMotion = captureAgentMotion();
    var collapseMotion = currentMode === 'agent' && agentModeExpanded && nextMode !== 'agent' ? selectionMotion : null;
    currentMode = nextMode;
    activeAgentModelCategory = agentModelCategoryForMode(currentMode);
    selectedAgentModelId = selectedAgentModelIds[activeAgentModelCategory] || '';
    var activeModel = AGENT_MODELS.find(function (model) { return model.id === selectedAgentModelId; });
    $('#modelLabel').textContent = activeModel ? activeModel.name : '模型';
    agentModelQuery = '';
    renderAgentModelPicker();
    $$('.industry-tab', $('#industryTabs')).forEach(function (item) {
      var active = item === tab;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
    });
    selectedTool = null;
    placeholderOverride = '';
    placeholderIndex = 0;
    window.clearTimeout(placeholderFadeTimer);
    $('#skillButton span').textContent = '技能';
    $('#composer').classList.remove('has-tool');
    renderToolbelt();
    $('#heroTitle').textContent = modes[currentMode].title;
    var isAgentMode = currentMode === 'agent';
    document.body.classList.toggle('is-agent-mode', isAgentMode);
    document.body.classList.remove('is-agent-expanded');
    var agentHero = $('#agentHero');
    if (agentHero) {
      agentHero.classList.toggle('is-agent-mode', isAgentMode);
      agentHero.classList.remove('is-agent-expanded');
    }
    agentModeExpanded = false;
    var conversation = $('#agentConversation');
    if (conversation) conversation.hidden = true;
    if (isAgentMode) {
      window.setTimeout(function () { $('#promptInput').focus({ preventScroll: true }); }, 60);
    }
    if (collapseMotion) animateAgentCollapse(collapseMotion);
    else animateAgentSelection(selectionMotion);
    syncPromptState();
    startPlaceholderTimer();
  }

  function syncHumanTrainingAvailability() {
    var personaTab = $('#industryTabs [data-mode="persona"]');
    if (!personaTab) return;
    var hasHumans = localHumanCount > 0;
    personaTab.hidden = !hasHumans;
    personaTab.style.display = hasHumans ? '' : 'none';
    personaTab.setAttribute('aria-hidden', String(!hasHumans));
    personaTab.tabIndex = hasHumans ? 0 : -1;
    if (!hasHumans && selectedHuman && /^dh-/i.test(selectedHuman.id || '')) {
      selectedHuman = null;
      try { window.sessionStorage.removeItem(HUMAN_SELECTION_KEY); } catch (error) {}
      syncHumanSelection();
    }
    if (!hasHumans && currentMode === 'persona') {
      var fallback = $('#industryTabs [data-mode="music"]');
      if (fallback) activateIndustryMode(fallback);
    }
  }

  function bindHomeHumanStoreSync() {
    var hostWindow = window.parent !== window ? window.parent : window;
    if (!hostWindow) return;
    if (typeof hostWindow.__eggHomeHumanSyncCleanup === 'function') {
      try { hostWindow.__eggHomeHumanSyncCleanup(); } catch (error) {}
    }
    function refresh() {
      syncLocalHumans();
      if (selectedHuman && !people.some(function (person) { return person.id === selectedHuman.id; })) {
        selectedHuman = null;
        try { window.sessionStorage.removeItem(HUMAN_SELECTION_KEY); } catch (error) {}
      }
      restoreHomeHumanSelection();
      syncHumanTrainingAvailability();
      renderHumanMenu();
      syncHumanSelection();
      syncPromptState();
    }
    function onStorage(event) {
      if (!event || !event.key || event.key === 'egghill-digital-humans-v1') refresh();
    }
    hostWindow.addEventListener('egghill:humans-changed', refresh);
    hostWindow.addEventListener('storage', onStorage);
    hostWindow.__eggHomeHumanSyncCleanup = function () {
      hostWindow.removeEventListener('egghill:humans-changed', refresh);
      hostWindow.removeEventListener('storage', onStorage);
    };
    window.addEventListener('beforeunload', function () {
      if (typeof hostWindow.__eggHomeHumanSyncCleanup === 'function') hostWindow.__eggHomeHumanSyncCleanup();
    }, { once: true });
  }

  $('#industryTabs').addEventListener('click', function (event) {
    var tab = event.target.closest('[data-mode]');
    if (!tab || tab.hidden || tab.classList.contains('active')) return;
    activateIndustryMode(tab);
  });

  $('#modelMenu').addEventListener('input', function (event) {
    if (event.target.id !== 'agentModelSearch') return;
    agentModelQuery = event.target.value;
    renderAgentModelPicker();
  });

  $('#modelMenu').addEventListener('click', function (event) {
    event.stopPropagation();
    var reset = event.target.closest('[data-agent-model-reset]');
    if (reset) {
      agentModelQuery = '';
      renderAgentModelPicker();
      var resetSearch = $('#agentModelSearch');
      if (resetSearch) resetSearch.focus();
      return;
    }
    var clear = event.target.closest('[data-agent-model-clear]');
    if (clear) {
      agentModelQuery = '';
      renderAgentModelPicker();
      var search = $('#agentModelSearch');
      if (search) search.focus();
      return;
    }
    var toggle = event.target.closest('[data-agent-toggle]');
    if (toggle) {
      agentEnabled = !agentEnabled;
      renderAgentModelPicker();
      var nextToggle = this.querySelector('[data-agent-toggle]');
      if (nextToggle) nextToggle.focus();
      showToast(agentEnabled ? 'Agent 已启用' : 'Agent 已停用');
      return;
    }
    var button = event.target.closest('[data-agent-model]');
    if (!button) return;
    var model = AGENT_MODELS.find(function (item) { return item.id === button.getAttribute('data-agent-model'); });
    if (!model) return;
    selectedAgentModelId = model.id;
    selectedAgentModelIds[activeAgentModelCategory] = model.id;
    $('#modelLabel').textContent = model.name;
    agentModelQuery = '';
    renderAgentModelPicker();
    this.hidden = true;
    $('#modelButton').setAttribute('aria-expanded', 'false');
    showToast('已切换模型：' + model.name);
    $('#modelButton').focus();
  });

  $('#modelMenu').addEventListener('keydown', function (event) {
    var options = $('[data-agent-model]', this);
    var option = event.target.closest('[data-agent-model]');
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.hidden = true;
      $('#modelButton').setAttribute('aria-expanded', 'false');
      $('#modelButton').focus();
      return;
    }
    if (event.key === 'ArrowDown' && event.target.id === 'agentModelSearch' && options.length) {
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

  $('#autoMenu').addEventListener('click', function (event) {
    var button = event.target.closest('[data-auto]');
    if (!button) return;
    $('#autoLabel').textContent = button.getAttribute('data-auto');
    $$('button', this).forEach(function (item) { item.classList.toggle('selected', item === button); });
    this.hidden = true;
  });

  $('#skillMenu').addEventListener('click', function (event) {
    var button = event.target.closest('[data-skill]');
    if (!button) return;
    var input = $('#promptInput');
    var existing = input.value.trim();
    if (existing.slice(-1) === '/') existing = existing.slice(0, -1).trim();
    this.hidden = true;
    if (currentMode === 'agent') {
      appendPrompt('使用「' + button.getAttribute('data-skill') + '」：');
      $('#promptInput').focus();
      return;
    }
    handoffToWorkspace('使用「' + button.getAttribute('data-skill') + '」：' + (existing ? existing + ' ' : ''), 'skill-menu');
  });
  $('#mentionMenu').addEventListener('click', function (event) {
    var button = event.target.closest('[data-mention]');
    if (!button) return;
    replaceTrailingShortcut('@', '@' + button.getAttribute('data-mention') + ' ');
    this.hidden = true;
  });

  $('#agentConversation').addEventListener('click', function (event) {
    var button = event.target.closest('[data-agent-handoff-index]');
    if (!button) return;
    var message = agentMessages[Number(button.getAttribute('data-agent-handoff-index'))];
    if (!message || !message.handoffPrompt) return;
    handoffToWorkspace(message.handoffPrompt, 'agent-chat', inferAgentWorkspaceTab(message.handoffPrompt));
  });

  (function bindSendButtonPhysics() {
    var sendButton = $('#sendButton');
    if (!sendButton) return;
    function compressSendButton() {
      sendButton.classList.add('is-pressing');
    }
    function releaseSendButton() {
      sendButton.classList.remove('is-pressing');
    }
    sendButton.addEventListener('pointerdown', function (event) {
      if (event.button && event.button !== 0) return;
      compressSendButton();
    });
    sendButton.addEventListener('pointerup', releaseSendButton);
    sendButton.addEventListener('pointercancel', releaseSendButton);
    sendButton.addEventListener('pointerleave', releaseSendButton);
    sendButton.addEventListener('keydown', function (event) {
      if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) compressSendButton();
    });
    sendButton.addEventListener('keyup', function (event) {
      if (event.key === ' ' || event.key === 'Enter') releaseSendButton();
    });
    sendButton.addEventListener('blur', releaseSendButton);
  })();

  $('#sendButton').addEventListener('click', function () {
    var input = $('#promptInput');
    var text = input.value.trim();
    var hasFile = !$('#attachedFile').hidden;
    if (!text && !hasFile) {
      showToast('先输入想创作的内容，或点击加号添加参考资料。');
      input.focus();
      return;
    }
    var summary = text || ('根据资料「' + $('#attachedName').textContent + '」开始创作');
    if (currentMode === 'agent') {
      sendAgentPrompt(summary);
      return;
    }
    addNewHistory(summary);
    closePopovers();
    handoffToWorkspace(summary, 'home-composer');
  });

  $('#promptInput').addEventListener('keydown', function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      $('#sendButton').click();
    }
  });

  if ($('#humanPickerButton')) {
    $('#humanPickerButton').addEventListener('click', function (event) {
      event.stopPropagation();
      var menu = $('#humanMenu');
      if (!menu.hidden) {
        menu.hidden = true;
        this.setAttribute('aria-expanded', 'false');
        return;
      }
      positionPopover(menu);
    });
    $('#humanMenu').addEventListener('click', function (event) {
      var option = event.target.closest('[data-human-option]');
      if (!option) return;
      selectHuman(option.getAttribute('data-human-option'));
      closePopovers();
    });
    $('#removeComposerHuman').addEventListener('click', function () {
      selectedHuman = null;
      try { window.sessionStorage.removeItem(HUMAN_SELECTION_KEY); } catch (error) {}
      syncHumanSelection();
      showToast('已移除已选数字人。');
    });
  }

  $('#guideButton').addEventListener('click', function () { openModal('guideModal'); });
  $('#walletButton').addEventListener('click', function () { openModal('memberModal'); });
  $$('[data-close-modal]').forEach(function (button) {
    button.addEventListener('click', closeModals);
  });
  $$('.modal-backdrop').forEach(function (modal) {
    modal.addEventListener('mousedown', function (event) {
      if (event.target === modal) closeModals();
    });
  });

  $('#accountButton').addEventListener('click', function (event) {
    event.stopPropagation();
    var menu = $('#accountMenu');
    menu.hidden = !menu.hidden;
    this.setAttribute('aria-expanded', String(!menu.hidden));
  });
  $('#accountMenu').addEventListener('click', function (event) {
    var button = event.target.closest('[data-account-action]');
    if (!button) return;
    $('#accountMenu').hidden = true;
    $('#accountButton').setAttribute('aria-expanded', 'false');
    showToast('已打开「' + button.textContent + '」本地演示入口。');
  });

  $('#promoBanner').addEventListener('click', function () {
    showToast('正在打开词曲库…');
    window.setTimeout(function () { if (window.parent !== window) window.parent.location.href = '/digital-singer-voice-library'; else window.location.href = '/digital-singer-voice-library'; }, 260);
  });

  $('#recentGrid').addEventListener('click', function (event) {
    var card = event.target.closest('[data-recent]');
    if (!card) return;
    var item = recentItems[Number(card.getAttribute('data-recent'))];
    showToast(item.message);
  });

  function initInspirationSlider() {
    var grid = $('#inspirationGrid');
    var prev = $('[data-inspiration-prev]');
    var next = $('[data-inspiration-next]');
    var nav = $('.inspiration-nav');
    if (!grid || !prev || !next || !nav) return;
    function updateSliderControls() {
      var maxScroll = Math.max(0, grid.scrollWidth - grid.clientWidth);
      var overflowing = maxScroll > 2;
      nav.hidden = !overflowing;
      prev.disabled = !overflowing || grid.scrollLeft <= 2;
      next.disabled = !overflowing || grid.scrollLeft >= maxScroll - 2;
    }
    function step(direction) {
      var card = grid.querySelector('.inspiration-card');
      var gap = parseFloat(window.getComputedStyle(grid).columnGap) || 16;
      var distance = Math.max(220, (card ? card.getBoundingClientRect().width : grid.clientWidth * .72) + gap);
      grid.scrollBy({ left: direction * distance, behavior: 'smooth' });
    }
    prev.addEventListener('click', function () { step(-1); });
    next.addEventListener('click', function () { step(1); });
    grid.addEventListener('scroll', updateSliderControls, { passive: true });
    window.addEventListener('resize', updateSliderControls);
    window.requestAnimationFrame(updateSliderControls);
    window.setTimeout(updateSliderControls, 260);
  }

  function initInspirationCardTilt() {
    var cards = $$('.inspiration-card');
    if (!cards.length) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    cards.forEach(function (card) {
      var frame = 0;
      var target = { x: 50, y: 50, rx: 0, ry: 0 };
      function applyTilt() {
        frame = 0;
        card.style.setProperty('--tilt-x', target.rx.toFixed(2) + 'deg');
        card.style.setProperty('--tilt-y', target.ry.toFixed(2) + 'deg');
        card.style.setProperty('--glare-x', target.x.toFixed(1) + '%');
        card.style.setProperty('--glare-y', target.y.toFixed(1) + '%');
        card.style.setProperty('--glare-opacity', '.96');
      }
      function onMove(event) {
        if (event.pointerType === 'touch') return;
        card.classList.add('is-tilting');
        var rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var px = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
        var py = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
        target.x = px * 100;
        target.y = py * 100;
        target.ry = (px - .5) * 10;
        target.rx = (.5 - py) * 7.5;
        if (!frame) frame = window.requestAnimationFrame(applyTilt);
      }
      function resetTilt() {
        if (frame) { window.cancelAnimationFrame(frame); frame = 0; }
        card.classList.remove('is-tilting');
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
        card.style.setProperty('--glare-x', '50%');
        card.style.setProperty('--glare-y', '50%');
        card.style.setProperty('--glare-opacity', '0');
      }
      card.addEventListener('pointerenter', function (event) {
        if (event.pointerType === 'touch') return;
        card.classList.add('is-tilting');
      });
      card.addEventListener('pointermove', onMove, { passive: true });
      card.addEventListener('pointerleave', resetTilt);
      card.addEventListener('pointercancel', resetTilt);
      card.addEventListener('blur', resetTilt);
    });
  }

  $('#inspirationGrid').addEventListener('click', function (event) {
    var card = event.target.closest('[data-opportunity]');
    if (!card) return;
    var action = card.getAttribute('data-opportunity');
    if (action === 'tutorial') {
      openModal('guideModal');
      return;
    }
    var messages = {
      event: '已打开「AI 数字人创作季」演示入口。选择数字人，就能开始规划你的第一首代表作。',
      creator: '「超级创作者计划」每期提供 1,000 积分与官方推广资源。',
      community: '已打开「社区创作热点」。快从热门主题里挑一个开始创作吧。'
    };
    showToast(messages[action] || '已打开灵感与机会入口。');
  });

  document.addEventListener('click', function (event) {
    if (!event.target.closest('.composer')) closePopovers();
    if (!event.target.closest('.sidebar-footer')) {
      $('#accountMenu').hidden = true;
      $('#accountButton').setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closePopovers();
      closeModals();
      $('#accountMenu').hidden = true;
      $('#accountButton').setAttribute('aria-expanded', 'false');
    }
  });

  (function initPointerDotField() {
    var canvas = document.getElementById('dotField');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    var spacing = 24;
    var baseRadius = 1.08;
    var influenceRadius = 148;
    var width = 0;
    var height = 0;
    var dpr = 1;
    var pointer = { x: -999, y: -999, tx: -999, ty: -999, inside: false };
    var trail = [];
    var frame = 0;
    var lastTime = 0;

    function energyAt(x, y) {
      var best = 0;
      if (pointer.inside) {
        var dx = x - pointer.x;
        var dy = y - pointer.y;
        var distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < influenceRadius) {
          var withPointer = 1 - distance / influenceRadius;
          best = withPointer * withPointer * .94;
        }
      }
      for (var i = 0; i < trail.length; i++) {
        var point = trail[i];
        var px = x - point.x;
        var py = y - point.y;
        var pd = Math.sqrt(px * px + py * py);
        if (pd < influenceRadius * .82) {
          var impact = 1 - pd / (influenceRadius * .82);
          var energy = impact * impact * point.life * .78;
          if (energy > best) best = energy;
        }
      }
      return best;
    }

    function drawDots(now) {
      ctx.clearRect(0, 0, width, height);
      var offsetX = (width % spacing) / 2;
      var offsetY = (height % spacing) / 2;

      if (pointer.inside && !reduced.matches) {
        var glow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, influenceRadius * 1.15);
        glow.addColorStop(0, 'rgba(186, 255, 56, .035)');
        glow.addColorStop(.42, 'rgba(186, 255, 56, .013)');
        glow.addColorStop(1, 'rgba(186, 255, 56, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(pointer.x - influenceRadius * 1.2, pointer.y - influenceRadius * 1.2, influenceRadius * 2.4, influenceRadius * 2.4);
      }

      ctx.beginPath();
      for (var x = offsetX; x < width; x += spacing) {
        for (var y = offsetY; y < height; y += spacing) {
          ctx.moveTo(x + baseRadius, y);
          ctx.arc(x, y, baseRadius, 0, Math.PI * 2);
        }
      }
      ctx.fillStyle = 'rgba(241, 244, 240, .115)';
      ctx.fill();

      if (reduced.matches) return;
      for (var ax = offsetX; ax < width; ax += spacing) {
        for (var ay = offsetY; ay < height; ay += spacing) {
          var energy = energyAt(ax, ay);
          if (energy <= .012) continue;
          var red = Math.round(241 + (186 - 241) * energy);
          var green = Math.round(244 + (255 - 244) * energy);
          var blue = Math.round(240 + (56 - 240) * energy);
          var pulse = energy > .72 ? Math.sin(now * .012 + ax * .06 + ay * .04) : 0;
          var radius = baseRadius + energy * 1.15 + pulse * .12 * energy;
          if (energy > .08) {
            ctx.beginPath();
            ctx.arc(ax, ay, radius + 2.6 + energy * 3.8, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(186, 255, 56, ' + (energy * .075).toFixed(3) + ')';
            ctx.fill();
          }
          ctx.beginPath();
          ctx.arc(ax, ay, radius, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(' + red + ',' + green + ',' + blue + ',' + (.15 + energy * .82).toFixed(3) + ')';
          ctx.fill();
        }
      }
    }

    function tick(now) {
      frame = 0;
      var dt = lastTime ? Math.min(34, now - lastTime) : 16.7;
      lastTime = now;
      var ease = Math.min(1, dt / 64);
      pointer.x += (pointer.tx - pointer.x) * ease;
      pointer.y += (pointer.ty - pointer.y) * ease;
      for (var i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= dt / trail[i].duration;
        if (trail[i].life <= .02) trail.splice(i, 1);
      }
      drawDots(now);
      var settling = pointer.inside && (Math.abs(pointer.tx - pointer.x) > .18 || Math.abs(pointer.ty - pointer.y) > .18);
      if (trail.length || settling) {
        frame = requestAnimationFrame(tick);
      } else {
        lastTime = 0;
      }
    }

    function requestDraw() {
      if (reduced.matches) return;
      if (!frame) frame = requestAnimationFrame(tick);
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawDots(performance.now());
    }

    function onPointerMove(event) {
      var nx = event.clientX;
      var ny = event.clientY;
      if (!pointer.inside) {
        pointer.x = pointer.tx = nx;
        pointer.y = pointer.ty = ny;
        pointer.inside = true;
      } else {
        var moved = Math.sqrt(Math.pow(nx - pointer.tx, 2) + Math.pow(ny - pointer.ty, 2));
        if (moved > 3.2) {
          trail.push({ x: pointer.tx, y: pointer.ty, life: .88, duration: 520 + Math.min(280, moved * 6) });
          if (trail.length > 13) trail.shift();
        }
      }
      pointer.tx = nx;
      pointer.ty = ny;
      requestDraw();
    }

    function onPointerLeave() {
      pointer.inside = false;
      requestDraw();
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('blur', onPointerLeave);
    window.addEventListener('resize', resize);
    if (reduced.addEventListener) reduced.addEventListener('change', resize);
    resize();
  })();
})();