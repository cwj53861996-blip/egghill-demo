(function () {
  var STORAGE_KEY = 'egghill-asset-files-v1';
  var TYPE_LABELS = { all: '全部类型', music: '音乐', image: '图片', video: '视频', document: '文档' };
  var SOURCE_LABELS = { all: '全部来源', upload: '上传', create: '创作', ai: 'AI 生成' };
  var DATE_LABELS = { updated: '更新时间', created: '创建时间' };
  var STATUS_LABELS = { pending: '草稿 · 待发行', draft: '草稿', online: '已上线' };

  var FOLDERS = [
    { id: 'lin', name: '林晚舟' },
    { id: 'yiran', name: '依然饭特稀' },
    { id: 'beidao', name: '北岛' },
    { id: 'suwan', name: '苏晚' },
    { id: 'ahe', name: '阿禾' },
    { id: 'xiaoshan', name: '小山' },
    { id: 'chenxia', name: '陈夏' },
    { id: 'nanfeng', name: '南风' },
    { id: 'bailu', name: '白露' },
    { id: 'jiangwan', name: '江晚' },
    { id: 'muzi', name: '木子' },
    { id: 'qinghe', name: '清和' },
    { id: 'aning', name: '阿宁' }
  ];

  var FILES = [
    { id: 'f1', seq: 1, folderId: 'lin', title: '山丘回声', type: 'music', source: 'upload', status: 'pending', created: '2026-12-10', updated: '2026-12-17', author: '林晚舟', cover: '/home-content/assets/toolbelt/ai-cover.jpg' },
    { id: 'f2', seq: 2, folderId: '', title: '远山', type: 'music', source: 'create', status: 'draft', created: '2026-12-07', updated: '2026-12-17', author: '远山', cover: '/home-content/assets/toolbelt/one-click-mv.jpg' },
    { id: 'f3', seq: 3, folderId: 'lin', title: '晚风', type: 'music', source: 'upload', status: 'online', created: '2026-12-08', updated: '2026-12-16', author: '林晚舟', cover: '/home-content/assets/soda/cover-4.jpg' },
    { id: 'f4', seq: 4, folderId: 'ahe', title: '夜航', type: 'music', source: 'ai', status: 'draft', created: '2026-12-06', updated: '2026-12-16', author: '阿禾', cover: '/home-content/assets/toolbelt/audio-separation.jpg' },
    { id: 'f5', seq: 5, folderId: 'lin', title: '雨夜封面', type: 'image', source: 'upload', status: '', created: '2026-12-11', updated: '2026-12-15', author: '林晚舟', cover: '/home-content/assets/toolbelt/voice-clone.jpg' },
    { id: 'f6', seq: 6, folderId: 'lin', title: '山风', type: 'music', source: 'create', status: 'draft', created: '2026-12-05', updated: '2026-12-14', author: '林晚舟', cover: '/home-content/assets/toolbelt/style-arrange.jpg' },
    { id: 'f7', seq: 7, folderId: 'yiran', title: '橙磁带', type: 'video', source: 'upload', status: '', created: '2026-12-04', updated: '2026-12-13', author: '依然饭特稀', cover: 'cassette' },
    { id: 'f8', seq: 8, folderId: 'suwan', title: '发行说明', type: 'document', source: 'upload', status: '', created: '2026-12-06', updated: '2026-12-12', author: '苏晚', cover: 'doc' },
    { id: 'f9', seq: 9, folderId: 'beidao', title: '北岛手记', type: 'document', source: 'create', status: '', created: '2026-12-02', updated: '2026-12-11', author: '北岛', cover: 'doc' },
    { id: 'f10', seq: 10, folderId: 'ahe', title: '夜场混音', type: 'music', source: 'upload', status: 'online', created: '2026-12-03', updated: '2026-12-10', author: '阿禾', cover: 'dj' },
    { id: 'f11', seq: 11, folderId: 'lin', title: '回声小样', type: 'music', source: 'ai', status: 'draft', created: '2026-12-09', updated: '2026-12-09', author: '林晚舟', cover: '/home-content/assets/soda/cover-1.jpg' },
    { id: 'f12', seq: 12, folderId: 'lin', title: '舟歌', type: 'music', source: 'upload', status: 'online', created: '2026-12-02', updated: '2026-12-08', author: '林晚舟', cover: '/home-content/assets/toolbelt/pitch-speed.jpg' },
    { id: 'f13', seq: 13, folderId: 'yiran', title: '稀声', type: 'music', source: 'create', status: 'draft', created: '2026-12-01', updated: '2026-12-09', author: '依然饭特稀', cover: '/home-content/assets/soda/cover-2.jpg' },
    { id: 'f14', seq: 14, folderId: 'beidao', title: '城南', type: 'music', source: 'upload', status: 'draft', created: '2026-12-03', updated: '2026-12-07', author: '北岛', cover: '/home-content/assets/toolbelt/smart-lyrics.jpg' },
    { id: 'f15', seq: 15, folderId: 'beidao', title: '白日', type: 'image', source: 'ai', status: '', created: '2026-12-01', updated: '2026-12-06', author: '北岛', cover: '/home-content/assets/soda/cover-3.jpg' },
    { id: 'f16', seq: 16, folderId: 'suwan', title: '晚课', type: 'music', source: 'upload', status: 'pending', created: '2026-12-04', updated: '2026-12-05', author: '苏晚', cover: '/home-content/assets/toolbelt/lip-sync.jpg' },
    { id: 'f17', seq: 17, folderId: 'suwan', title: '窗灯', type: 'image', source: 'create', status: '', created: '2026-11-28', updated: '2026-12-04', author: '苏晚', cover: '/home-content/assets/toolbelt/video-upscale.jpg' },
    { id: 'f18', seq: 18, folderId: 'xiaoshan', title: '小山', type: 'music', source: 'upload', status: 'draft', created: '2026-12-02', updated: '2026-12-03', author: '小山', cover: '/home-content/assets/card-lyrics.png' },
    { id: 'f19', seq: 19, folderId: 'chenxia', title: '夏至', type: 'image', source: 'create', status: '', created: '2026-11-30', updated: '2026-12-03', author: '陈夏', cover: '/home-content/assets/card-release.png' },
    { id: 'f20', seq: 20, folderId: 'nanfeng', title: '南风起', type: 'music', source: 'ai', status: 'online', created: '2026-11-26', updated: '2026-12-02', author: '南风', cover: '/home-content/assets/toolbelt/ai-master.jpg' },
    { id: 'f21', seq: 21, folderId: 'bailu', title: '白露词', type: 'document', source: 'upload', status: '', created: '2026-11-22', updated: '2026-12-01', author: '白露', cover: 'doc' },
    { id: 'f22', seq: 22, folderId: 'jiangwan', title: '江晚', type: 'video', source: 'create', status: '', created: '2026-11-20', updated: '2026-11-30', author: '江晚', cover: 'cassette' },
    { id: 'f23', seq: 23, folderId: 'muzi', title: '木子信', type: 'document', source: 'create', status: '', created: '2026-11-18', updated: '2026-11-28', author: '木子', cover: 'doc' },
    { id: 'f24', seq: 24, folderId: 'qinghe', title: '清和曲', type: 'music', source: 'upload', status: 'draft', created: '2026-11-16', updated: '2026-11-26', author: '清和', cover: '/home-content/assets/soda/cover-5.jpg' },
    { id: 'f25', seq: 25, folderId: 'aning', title: '宁歌', type: 'music', source: 'ai', status: 'pending', created: '2026-11-12', updated: '2026-11-24', author: '阿宁', cover: '/home-content/assets/toolbelt/one-click-mv.jpg' },
    { id: 'f26', seq: 26, folderId: '', title: '未命名片段', type: 'music', source: 'upload', status: 'draft', created: '2026-12-01', updated: '2026-12-05', author: '未归档', cover: '/home-content/assets/soda/cover-2.jpg' }
  ];

  var state = {
    folderId: 'all',
    type: 'all',
    source: 'all',
    dateField: 'updated',
    dateStart: '',
    dateEnd: '',
    query: '',
    menu: '',
    view: 'grid',
    treeOpen: false,
    modalOpen: false,
    selectedId: '',
    expanded: {}
  };
  var openedPath = '';
  var closedOnAsset = false;
  var root = null;
  var styleReady = false;

  function escapeHtml(value) {
    return String(value || '').replace(/[&<>"']/g, function (char) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
    });
  }

  function loadExtra() {
    try {
      var parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        folders: Array.isArray(parsed.folders) ? parsed.folders : [],
        files: Array.isArray(parsed.files) ? parsed.files : []
      };
    } catch (error) {
      return { folders: [], files: [] };
    }
  }

  function saveExtra(extra) {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(extra)); } catch (error) {}
  }

  function folders() { return FOLDERS.concat(loadExtra().folders); }

  function files() { return FILES.concat(loadExtra().files); }

  function folderById(id) {
    var list = folders();
    for (var i = 0; i < list.length; i += 1) if (list[i].id === id) return list[i];
    return null;
  }

  function folderName(id) {
    if (!id) return '全部文件';
    var folder = folderById(id);
    return folder ? folder.name : '全部文件';
  }

  function countOf(folderId) {
    return files().filter(function (file) { return file.folderId === folderId; }).length;
  }

  function visibleFiles() {
    var query = state.query.trim().toLowerCase();
    var rangeStart = state.dateStart;
    var rangeEnd = state.dateEnd;
    if (rangeStart && rangeEnd && rangeStart > rangeEnd) {
      var swapped = rangeStart;
      rangeStart = rangeEnd;
      rangeEnd = swapped;
    }
    return files().filter(function (file) {
      if (state.folderId !== 'all' && file.folderId !== state.folderId) return false;
      if (state.type !== 'all' && file.type !== state.type) return false;
      if (state.source !== 'all' && file.source !== state.source) return false;
      var dateValue = state.dateField === 'created' ? file.created : file.updated;
      if (rangeStart && dateValue < rangeStart) return false;
      if (rangeEnd && dateValue > rangeEnd) return false;
      if (query) {
        var blob = (file.title + ' ' + file.author + ' ' + folderName(file.folderId)).toLowerCase();
        if (blob.indexOf(query) === -1) return false;
      }
      return true;
    }).sort(function (a, b) {
      if (a.updated !== b.updated) return a.updated < b.updated ? 1 : -1;
      return a.seq - b.seq;
    });
  }

  function icon(name) {
    var paths = {
      folder: '<path d="M3.5 7.2h5.2l1.6 1.8H20a1.4 1.4 0 0 1 1.4 1.4v7.2A1.8 1.8 0 0 1 19.6 19.4H4.4A1.8 1.8 0 0 1 2.6 17.6V8.6c0-.8.6-1.4 1.4-1.4Z"/>',
      chevron: '<path d="m6 9 6 6 6-6"/>',
      search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
      upload: '<path d="M12 16V5"/><path d="m8 8 4-4 4 4"/><path d="M5 19h14"/>',
      list: '<path d="M8 7h12M8 12h12M8 17h12"/><path d="M4 7h.01M4 12h.01M4 17h.01"/>',
      grid: '<rect x="4" y="4" width="7" height="7" rx="1.2"/><rect x="13" y="4" width="7" height="7" rx="1.2"/><rect x="4" y="13" width="7" height="7" rx="1.2"/><rect x="13" y="13" width="7" height="7" rx="1.2"/>',
      plus: '<path d="M12 5v14M5 12h14"/>',
      close: '<path d="m6 6 12 12M18 6 6 18"/>'
    };
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (paths[name] || '') + '</svg>';
  }

  function coverHtml(file) {
    var badge = '<span class="egg-files-card__badge">' + escapeHtml(TYPE_LABELS[file.type] || '文件') + '</span>';
    if (file.cover === 'cassette') {
      return '<div class="egg-files-card__art is-cassette">' + badge +
        '<svg viewBox="0 0 160 104" aria-hidden="true"><rect x="18" y="22" width="124" height="60" rx="8" fill="#f6f3ee"/><circle cx="58" cy="52" r="14" fill="none" stroke="#222" stroke-width="3"/><circle cx="102" cy="52" r="14" fill="none" stroke="#222" stroke-width="3"/><circle cx="58" cy="52" r="4" fill="#222"/><circle cx="102" cy="52" r="4" fill="#222"/><path d="M72 52h16" stroke="#e23b2f" stroke-width="3"/><path d="M46 18c18 10 50 10 68-8" fill="none" stroke="#ffd2bf" stroke-width="3"/></svg></div>';
    }
    if (file.cover === 'doc') {
      return '<div class="egg-files-card__art is-doc">' + badge +
        '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 8h13l9 9v23a2 2 0 0 1-2 2H14a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2Z" fill="none" stroke="#8d8d8d" stroke-width="1.7"/><path d="M27 8v9h9M18 26h12M18 32h12" fill="none" stroke="#8d8d8d" stroke-width="1.7"/></svg></div>';
    }
    if (file.cover === 'dj') {
      return '<div class="egg-files-card__art is-dj">' + badge +
        '<svg viewBox="0 0 200 130" aria-hidden="true"><circle cx="62" cy="78" r="28" fill="none" stroke="#d7c7ff" stroke-width="6"/><circle cx="138" cy="78" r="28" fill="none" stroke="#d7c7ff" stroke-width="6"/><circle cx="62" cy="78" r="6" fill="#efe8ff"/><circle cx="138" cy="78" r="6" fill="#efe8ff"/><path d="M28 96c18-8 34-6 48 4M124 100c16-12 34-12 52-2" fill="none" stroke="#f2e9ff" stroke-width="5" stroke-linecap="round"/></svg></div>';
    }
    if (file.cover && file.cover.indexOf('/') === 0 || (file.cover && file.cover.indexOf('data:') === 0)) {
      return '<div class="egg-files-card__art">' + badge + '<img src="' + escapeHtml(file.cover) + '" alt=""></div>';
    }
    return '<div class="egg-files-card__art">' + badge + '</div>';
  }

  function statusText(file) {
    if (file.type !== 'music') return TYPE_LABELS[file.type] || '文件';
    return STATUS_LABELS[file.status] || '草稿';
  }

  function chipsHtml() {
    var total = files().length;
    var allActive = state.folderId === 'all';
    var html = '<button type="button" class="egg-files-chip' + (allActive ? ' is-active' : '') + '" data-egg-files-folder="all" aria-pressed="' + allActive + '">' +
      icon('folder') + '<span>全部文件</span><em>' + total + '</em></button>';
    folders().forEach(function (folder) {
      var active = state.folderId === folder.id;
      html += '<button type="button" class="egg-files-chip' + (active ? ' is-active' : '') + '" data-egg-files-folder="' + escapeHtml(folder.id) + '" aria-pressed="' + active + '" title="' + escapeHtml(folder.name) + '">' +
        icon('folder') + '<span>' + escapeHtml(folder.name) + '</span><em>' + countOf(folder.id) + '</em></button>';
    });
    return html;
  }

  function listTypeLabel(file) {
    return ({ music: '音频', image: '图片', video: '视频', document: '其他' })[file.type] || '其他';
  }

  function listFormat(file) {
    return ({ music: 'MP3', image: 'JPG', video: 'MP4', document: 'DOC' })[file.type] || '—';
  }

  function listSize(file) {
    var base = (file.seq || 1) * 137 + (file.title ? file.title.length * 19 : 0);
    if (file.type === 'video') return ((base % 90) + 12) + '.' + (base % 9) + ' MB';
    if (file.type === 'image') return ((base % 800) + 120) + '.' + (base % 9) + ' KB';
    if (file.type === 'document') return ((base % 40) + 2) + '.' + (base % 9) + ' KB';
    return ((base % 12) + 1) + '.' + (base % 9) + ' MB';
  }

  function listSource(file) {
    if (file.source === 'create') return '默认工作台';
    return SOURCE_LABELS[file.source] || '上传';
  }

  function listTime(file) {
    var parts = String(file.updated || '').split('-');
    if (parts.length !== 3) return file.updated || '—';
    var updated = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    var today = new Date(2026, 11, 18);
    var days = Math.round((today - updated) / 86400000);
    if (days <= 0) return '2 小时前';
    if (days === 1) return '1 天前';
    if (days < 7) return days + ' 天前';
    return file.updated;
  }

  function listThumbHtml(file) {
    if (file.cover === 'cassette' || file.cover === 'doc' || file.cover === 'dj') {
      return coverHtml(file).replace(/egg-files-card__art/g, 'egg-files-row__art').replace(/egg-files-card__badge/g, 'egg-files-row__badge');
    }
    if (file.cover && (file.cover.indexOf('/') === 0 || file.cover.indexOf('data:') === 0)) {
      return '<span class="egg-files-row__art"><img src="' + escapeHtml(file.cover) + '" alt=""></span>';
    }
    return '<span class="egg-files-row__art is-' + escapeHtml(file.type || 'file') + '"></span>';
  }

  function listHtml() {
    var list = visibleFiles();
    if (!list.length) {
      return '<div class="egg-files-empty"><strong>没有匹配的文件</strong><p>换一个目录，或清空类型、来源、时间和搜索条件。</p></div>';
    }
    var head =
      '<div class="egg-files-thead" aria-hidden="true">' +
        '<span class="egg-files-col check"></span>' +
        '<span class="egg-files-col name">文件名</span>' +
        '<span class="egg-files-col source">来源</span>' +
        '<span class="egg-files-col size">大小</span>' +
        '<span class="egg-files-col type">类型</span>' +
        '<span class="egg-files-col format">格式</span>' +
        '<span class="egg-files-col date is-sort">更新时间</span>' +
      '</div>';
    var rows = list.map(function (file) {
      var selected = state.selectedId === file.id;
      var typeLabel = listTypeLabel(file);
      return '<button type="button" class="egg-files-row' + (selected ? ' is-selected' : '') + '" data-egg-files-card="' + escapeHtml(file.id) + '" aria-pressed="' + selected + '">' +
        '<span class="egg-files-col check" aria-hidden="true"><i></i></span>' +
        '<span class="egg-files-col name">' + listThumbHtml(file) + '<strong>' + escapeHtml(file.title) + '</strong></span>' +
        '<span class="egg-files-col source">' + escapeHtml(listSource(file)) + '</span>' +
        '<span class="egg-files-col size">' + escapeHtml(listSize(file)) + '</span>' +
        '<span class="egg-files-col type"><em class="egg-files-tag is-' + escapeHtml(file.type || 'other') + '">' + escapeHtml(typeLabel) + '</em></span>' +
        '<span class="egg-files-col format">' + escapeHtml(listFormat(file)) + '</span>' +
        '<span class="egg-files-col date">' + escapeHtml(listTime(file)) + '</span>' +
      '</button>';
    }).join('');
    return '<div class="egg-files-table">' + head + '<div class="egg-files-list">' + rows + '</div></div>';
  }

  function gridHtml() {
    var list = visibleFiles();
    if (!list.length) {
      return '<div class="egg-files-empty"><strong>没有匹配的文件</strong><p>换一个目录，或清空类型、来源、时间和搜索条件。</p></div>';
    }
    if (state.view === 'list') return listHtml();
    return '<div class="egg-files-grid">' + list.map(function (file) {
      var selected = state.selectedId === file.id;
      return '<button type="button" class="egg-files-card' + (selected ? ' is-selected' : '') + '" data-egg-files-card="' + escapeHtml(file.id) + '" aria-pressed="' + selected + '">' +
        coverHtml(file) +
        '<span class="egg-files-card__meta"><strong>' + escapeHtml(file.title) + '</strong></span>' +
      '</button>';
    }).join('') + '</div>';
  }

  function treeHtml() {
    var rows = folders().map(function (folder) {
      var open = !!state.expanded[folder.id];
      var active = state.folderId === folder.id;
      var kids = open ? '<div class="egg-files-tree__kids">' + files().filter(function (file) { return file.folderId === folder.id; }).map(function (file) {
        return '<button type="button" class="egg-files-tree__file" data-egg-files-card="' + escapeHtml(file.id) + '">' + escapeHtml(file.title) + '</button>';
      }).join('') + '</div>' : '';
      return '<div class="egg-files-tree__branch' + (open ? ' is-open' : '') + '"><div class="egg-files-tree__row' + (active ? ' is-active' : '') + '">' +
        '<button type="button" class="egg-files-tree__chev" data-egg-files-expand="' + escapeHtml(folder.id) + '" aria-expanded="' + open + '" aria-label="' + (open ? '折叠' : '展开') + escapeHtml(folder.name) + '">›</button>' +
        '<button type="button" class="egg-files-tree__pick" data-egg-files-folder="' + escapeHtml(folder.id) + '">' + icon('folder') + '<span>' + escapeHtml(folder.name) + '</span></button>' +
        '<em>' + countOf(folder.id) + '</em></div>' + kids + '</div>';
    }).join('');
    return '<button type="button" class="egg-files-tree__all" data-egg-files-folder="all"><span>全部文件</span><em>' + files().length + '</em><i aria-hidden="true">›</i></button>' +
      '<div class="egg-files-tree__list">' + rows + '</div>' +
      '<button type="button" class="egg-files-tree__new" data-egg-files-create>' + icon('folder') + '<span>新建文件夹</span></button>';
  }

  function menuHtml(kind, labels, current) {
    return Object.keys(labels).map(function (key) {
      return '<button type="button" data-egg-files-option="' + kind + ':' + key + '"' + (current === key ? ' class="is-active"' : '') + '>' + escapeHtml(labels[key]) + '</button>';
    }).join('');
  }

  function ensureStyle() {
    if (styleReady || document.getElementById('egg-asset-files-style')) { styleReady = true; return; }
    var link = document.createElement('link');
    link.id = 'egg-asset-files-style';
    link.rel = 'stylesheet';
    link.href = '/home-content/asset-files.css?v=20261218-13';
    document.head.appendChild(link);
    styleReady = true;
  }

  function sideLeft() {
    var left = 0;
    var sidebar = document.querySelector('.baiyin-sidebar');
    var rail = document.getElementById('eggRailSidebar');
    if (sidebar) {
      var box = sidebar.getBoundingClientRect();
      if (box.width > 8) left = Math.max(left, box.right);
    }
    if (rail && window.getComputedStyle(rail).display !== 'none') left = Math.max(left, rail.getBoundingClientRect().right);
    return Math.max(0, Math.round(left));
  }

  function position() {
    if (!root) return;
    root.style.left = sideLeft() + 'px';
    fitChips();
    if (state.treeOpen) placeTree();
  }

  function fitChips() {
    var trail = root.querySelector('.egg-files-trail');
    var box = root.querySelector('.egg-files-chips');
    var acts = root.querySelector('.egg-files-diracts');
    var more = root.querySelector('.egg-files-more');
    if (!trail || !box || !acts || !more || !trail.clientWidth) return;
    var chips = Array.prototype.filter.call(box.children, function (node) { return node.classList.contains('egg-files-chip'); });
    Array.prototype.forEach.call(chips, function (chip) { chip.hidden = false; });
    more.hidden = true;
    more.setAttribute('aria-expanded', String(state.treeOpen));
    var gap = 8;
    void trail.offsetWidth;
    var widths = Array.prototype.map.call(chips, function (chip) { return Math.ceil(chip.getBoundingClientRect().width); });
    function total(indexes) {
      var sum = 0;
      indexes.forEach(function (index, order) { sum += widths[index] + (order ? gap : 0); });
      return sum;
    }
    function room() {
      return trail.clientWidth - Math.ceil(acts.getBoundingClientRect().width) - gap;
    }
    var indexes = Array.prototype.map.call(chips, function (_, index) { return index; });
    var allFit = total(indexes) <= room() + 1;
    if (!allFit) {
      more.hidden = false;
      void trail.offsetWidth;
    }
    var available = room();
    var activeIndex = -1;
    Array.prototype.forEach.call(chips, function (chip, index) {
      if (chip.classList.contains('is-active')) activeIndex = index;
    });
    var picked = [];
    if (allFit) {
      picked = indexes;
    } else {
      for (var i = 0; i < chips.length; i += 1) {
        var trial = picked.concat([i]);
        if (total(trial) > available + 1) break;
        picked.push(i);
      }
      if (!picked.length && chips.length) picked = [0];
      if (activeIndex >= 0 && picked.indexOf(activeIndex) === -1) {
        var head = [];
        var names = [];
        picked.forEach(function (index) {
          if (chips[index].getAttribute('data-egg-files-folder') === 'all') head.push(index);
          else names.push(index);
        });
        while (names.length && total(head.concat(names, [activeIndex])) > available + 1) names.pop();
        var next = head.concat(names, [activeIndex]);
        picked = total(next) <= available + 1 ? next : head.concat([activeIndex]);
      }
    }
    var chosen = {};
    picked.forEach(function (index) { chosen[index] = true; });
    var hiddenCount = 0;
    Array.prototype.forEach.call(chips, function (chip, index) {
      chip.hidden = !chosen[index];
      if (chip.hidden) hiddenCount += 1;
    });
    more.hidden = hiddenCount === 0;
    if (more.hidden && state.treeOpen) {
      state.treeOpen = false;
      var tree = root.querySelector('.egg-files-tree');
      if (tree) tree.hidden = true;
      more.setAttribute('aria-expanded', 'false');
    } else if (!more.hidden) {
      more.setAttribute('aria-expanded', String(state.treeOpen));
      if (state.treeOpen) placeTree();
    }
  }

  function placeTree() {
    var tree = root.querySelector('.egg-files-tree');
    var button = root.querySelector('.egg-files-more[data-egg-files-tree]');
    if (!tree || !button || button.hidden) return;
    var rootBox = root.getBoundingClientRect();
    var buttonBox = button.getBoundingClientRect();
    var width = 280;
    var left = buttonBox.right - rootBox.left - width;
    tree.style.top = (buttonBox.bottom - rootBox.top + 8) + 'px';
    tree.style.left = Math.max(16, Math.min(left, rootBox.width - width - 16)) + 'px';
  }

  function markNativeNav(on) {
    Array.prototype.forEach.call(document.querySelectorAll('.baiyin-menu-item'), function (item) {
      var label = String(item.innerText || '').trim().split('\n')[0].trim();
      item.classList.toggle('egg-files-current', !!(on && label.indexOf('我的文件') === 0));
    });
  }

  function suppressLogin(on) {
    Array.prototype.forEach.call(document.querySelectorAll('.n-modal, .n-card, .el-dialog'), function (dialog) {
      if ((dialog.textContent || '').indexOf('验证码登录') === -1) return;
      var portal = dialog.closest('.n-modal-container') || dialog.closest('.el-overlay') || dialog;
      if (on) {
        portal.setAttribute('data-egg-files-login', '1');
        portal.style.setProperty('display', 'none', 'important');
      } else if (portal.getAttribute('data-egg-files-login') === '1') {
        portal.style.removeProperty('display');
        portal.removeAttribute('data-egg-files-login');
      }
    });
  }

  function renderMenus() {
    root.querySelector('[data-egg-files-menu="type"] span').textContent = TYPE_LABELS[state.type];
    root.querySelector('[data-egg-files-menu="source"] span').textContent = SOURCE_LABELS[state.source];
    root.querySelector('[data-egg-files-menu="date"] span').textContent = DATE_LABELS[state.dateField];
    ['type', 'source', 'date'].forEach(function (kind) {
      var pop = root.querySelector('[data-egg-files-pop="' + kind + '"]');
      var trigger = root.querySelector('[data-egg-files-menu="' + kind + '"]');
      var open = state.menu === kind;
      pop.hidden = !open;
      trigger.setAttribute('aria-expanded', String(open));
      trigger.classList.toggle('is-on', (kind === 'type' && state.type !== 'all') || (kind === 'source' && state.source !== 'all') || open);
    });
  }

  function renderDates() {
    var start = root.querySelector('[data-egg-files-date="start"]');
    var end = root.querySelector('[data-egg-files-date="end"]');
    if (start && start.value !== state.dateStart) start.value = state.dateStart;
    if (end && end.value !== state.dateEnd) end.value = state.dateEnd;
    if (start) start.parentElement.classList.toggle('is-set', !!state.dateStart);
    if (end) end.parentElement.classList.toggle('is-set', !!state.dateEnd);
  }

  function render() {
    if (!root) return;
    root.querySelector('.egg-files-chips').innerHTML = chipsHtml();
    fitChips();
    window.requestAnimationFrame(fitChips);
    root.querySelector('.egg-files-heading').textContent = state.folderId === 'all' ? '全部文件' : folderName(state.folderId);
    root.querySelector('.egg-files-scroll .egg-files-body').innerHTML = gridHtml();
    Array.prototype.forEach.call(root.querySelectorAll('[data-egg-files-view]'), function (button) {
      var active = button.getAttribute('data-egg-files-view') === state.view;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    var tree = root.querySelector('.egg-files-tree');
    tree.hidden = !state.treeOpen;
    var treeButton = root.querySelector('[data-egg-files-tree]');
    if (treeButton) treeButton.setAttribute('aria-expanded', String(state.treeOpen));
    if (state.treeOpen) {
      tree.innerHTML = treeHtml();
      placeTree();
    }
    root.querySelector('.egg-files-modal').hidden = !state.modalOpen;
    renderMenus();
    renderDates();
    var createButton = root.querySelector('.egg-files-modal__ok');
    var nameInput = root.querySelector('[data-egg-files-name]');
    if (document.activeElement !== nameInput) createButton.disabled = !nameInput.value.trim();
  }

  function build() {
    ensureStyle();
    root = document.createElement('section');
    root.id = 'eggAssetFiles';
    root.className = 'egg-files';
    root.setAttribute('aria-label', '我的文件');
    root.innerHTML =
      '<div class="egg-files-top">' +
        '<div class="egg-files-tabs" role="tablist" aria-label="资产分页">' +
          '<button type="button" class="egg-files-tab" role="tab" aria-selected="true" data-egg-files-tab="files">我的文件</button>' +
          '<button type="button" class="egg-files-tab" role="tab" aria-selected="false" data-egg-files-tab="voices">音色库</button>' +
        '</div>' +
      '</div>' +
      '<div class="egg-files-dirs">' +
        '<span class="egg-files-dirs__label">一级目录</span>' +
        '<div class="egg-files-trail">' +
          '<div class="egg-files-chips" aria-label="一级目录"></div>' +
          '<div class="egg-files-diracts">' +
            '<button type="button" class="egg-files-dirbtn is-strong egg-files-more" data-egg-files-tree hidden aria-expanded="false" aria-label="全部目录">' + icon('list') + '全部目录</button>' +
            '<button type="button" class="egg-files-dirbtn" data-egg-files-create>' + icon('plus') + '新建目录</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="egg-files-titlebar">' +
        '<h2 class="egg-files-heading">全部文件</h2>' +
        '<div class="egg-files-tools">' +
          '<div class="egg-files-menu"><button type="button" class="egg-files-ghost" data-egg-files-menu="type" aria-expanded="false" aria-haspopup="listbox"><span>全部类型</span>' + icon('chevron') + '</button><div class="egg-files-pop" data-egg-files-pop="type" hidden>' + menuHtml('type', TYPE_LABELS, 'all') + '</div></div>' +
          '<div class="egg-files-menu"><button type="button" class="egg-files-ghost" data-egg-files-menu="source" aria-expanded="false" aria-haspopup="listbox"><span>全部来源</span>' + icon('chevron') + '</button><div class="egg-files-pop" data-egg-files-pop="source" hidden>' + menuHtml('source', SOURCE_LABELS, 'all') + '</div></div>' +
          '<div class="egg-files-menu"><button type="button" class="egg-files-ghost" data-egg-files-menu="date" aria-expanded="false" aria-haspopup="listbox"><span>更新时间</span>' + icon('chevron') + '</button><div class="egg-files-pop" data-egg-files-pop="date" hidden>' + menuHtml('date', DATE_LABELS, 'updated') + '</div></div>' +
          '<div class="egg-files-range"><label><span>开始</span><input type="date" data-egg-files-date="start" aria-label="开始日期"></label><span>至</span><label><span>结束</span><input type="date" data-egg-files-date="end" aria-label="结束日期"></label></div>' +
          '<label class="egg-files-search">' + icon('search') + '<input type="search" data-egg-files-search placeholder="搜索" aria-label="搜索文件"></label>' +
          '<div class="egg-files-views" role="group" aria-label="视图切换">' +
            '<button type="button" class="egg-files-view is-active" data-egg-files-view="grid" aria-pressed="true" title="图片模式" aria-label="图片模式">' + icon('grid') + '</button>' +
            '<button type="button" class="egg-files-view" data-egg-files-view="list" aria-pressed="false" title="列表模式" aria-label="列表模式">' + icon('list') + '</button>' +
          '</div>' +
          '<button type="button" class="egg-files-upload" data-egg-files-upload>' + icon('upload') + '上传</button>' +
        '</div>' +
        '<input type="file" data-egg-files-file hidden multiple>' +
      '</div>' +
      '<div class="egg-files-scroll"><div class="egg-files-body"></div></div>' +
      '<div class="egg-files-tree" hidden></div>' +
      '<div class="egg-files-modal" hidden><form class="egg-files-modal__panel">' +
        '<div class="egg-files-modal__head"><h3>新建目录</h3><button type="button" class="egg-files-modal__close" data-egg-files-modal-close aria-label="关闭">' + icon('close') + '</button></div>' +
        '<label for="eggFilesDirName">目录名称</label>' +
        '<input id="eggFilesDirName" type="text" maxlength="24" data-egg-files-name placeholder="例如：直播素材" autocomplete="off">' +
        '<p class="egg-files-modal__error" data-egg-files-error></p>' +
        '<div class="egg-files-modal__actions"><button type="button" class="egg-files-modal__cancel" data-egg-files-modal-close>取消</button><button type="submit" class="egg-files-modal__ok" disabled>创建</button></div>' +
      '</form></div>';
    document.body.appendChild(root);
    root.addEventListener('click', function (event) {
      root.dataset.eggClickInside = '1';
      onClick(event);
    });
    root.addEventListener('submit', onSubmit);
    root.querySelector('[data-egg-files-search]').addEventListener('input', function (event) {
      state.query = event.target.value;
      render();
    });
    root.querySelector('[data-egg-files-name]').addEventListener('input', function (event) {
      root.querySelector('[data-egg-files-error]').textContent = '';
      root.querySelector('.egg-files-modal__ok').disabled = !event.target.value.trim();
    });
    Array.prototype.forEach.call(root.querySelectorAll('[data-egg-files-date]'), function (input) {
      input.addEventListener('change', function () {
        if (input.getAttribute('data-egg-files-date') === 'start') state.dateStart = input.value;
        else state.dateEnd = input.value;
        render();
      });
    });
    root.querySelector('[data-egg-files-file]').addEventListener('change', onUpload);
    render();
  }

  function onClick(event) {
    var tab = event.target.closest('[data-egg-files-tab]');
    if (tab) {
      if (tab.getAttribute('data-egg-files-tab') === 'voices') {
        window.location.href = '/digital-singer-voice-library';
      }
      return;
    }
    var menu = event.target.closest('[data-egg-files-menu]');
    if (menu) {
      var kind = menu.getAttribute('data-egg-files-menu');
      state.menu = state.menu === kind ? '' : kind;
      state.treeOpen = false;
      render();
      return;
    }
    var option = event.target.closest('[data-egg-files-option]');
    if (option) {
      var parts = option.getAttribute('data-egg-files-option').split(':');
      if (parts[0] === 'type') state.type = parts[1];
      if (parts[0] === 'source') state.source = parts[1];
      if (parts[0] === 'date') state.dateField = parts[1];
      state.menu = '';
      render();
      var pop = root.querySelector('[data-egg-files-pop="' + parts[0] + '"]');
      if (pop) pop.innerHTML = menuHtml(parts[0], parts[0] === 'type' ? TYPE_LABELS : parts[0] === 'source' ? SOURCE_LABELS : DATE_LABELS, parts[1]);
      return;
    }
    var expand = event.target.closest('[data-egg-files-expand]');
    if (expand) {
      var expandId = expand.getAttribute('data-egg-files-expand');
      state.expanded[expandId] = !state.expanded[expandId];
      render();
      return;
    }
    var folder = event.target.closest('[data-egg-files-folder]');
    if (folder) {
      state.folderId = folder.getAttribute('data-egg-files-folder') || 'all';
      state.selectedId = '';
      render();
      return;
    }
    if (event.target.closest('[data-egg-files-tree]')) {
      state.treeOpen = !state.treeOpen;
      state.menu = '';
      render();
      return;
    }
    if (event.target.closest('[data-egg-files-create]')) {
      openModal();
      return;
    }
    if (event.target.closest('[data-egg-files-modal-close]')) {
      closeModal();
      return;
    }
    if (event.target.classList.contains('egg-files-modal')) {
      closeModal();
      return;
    }
    var viewButton = event.target.closest('[data-egg-files-view]');
    if (viewButton) {
      state.view = viewButton.getAttribute('data-egg-files-view') === 'list' ? 'list' : 'grid';
      state.menu = '';
      render();
      return;
    }
    if (event.target.closest('[data-egg-files-upload]')) {
      root.querySelector('[data-egg-files-file]').click();
      return;
    }
    var card = event.target.closest('[data-egg-files-card]');
    if (card) {
      var cardId = card.getAttribute('data-egg-files-card');
      var file = files().filter(function (item) { return item.id === cardId; })[0];
      if (file && event.target.closest('.egg-files-tree__file')) state.folderId = file.folderId || 'all';
      state.selectedId = cardId;
      render();
      var selected = root.querySelector('[data-egg-files-card="' + cardId + '"]');
      if (selected) selected.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }

  function openModal() {
    state.modalOpen = true;
    state.menu = '';
    render();
    var input = root.querySelector('[data-egg-files-name]');
    input.value = '';
    root.querySelector('[data-egg-files-error]').textContent = '';
    root.querySelector('.egg-files-modal__ok').disabled = true;
    window.setTimeout(function () { input.focus(); }, 20);
  }

  function closeModal() {
    state.modalOpen = false;
    render();
  }

  function onSubmit(event) {
    event.preventDefault();
    var input = root.querySelector('[data-egg-files-name]');
    var name = input.value.trim();
    var error = root.querySelector('[data-egg-files-error]');
    if (!name) {
      error.textContent = '请填写目录名称';
      input.focus();
      return;
    }
    var duplicated = folders().some(function (folder) { return folder.name === name; });
    if (duplicated) {
      error.textContent = '已有同名目录';
      input.focus();
      return;
    }
    var extra = loadExtra();
    var folder = { id: 'dir-' + Date.now().toString(36), name: name };
    extra.folders.push(folder);
    saveExtra(extra);
    state.folderId = folder.id;
    state.modalOpen = false;
    state.treeOpen = false;
    render();
  }

  function todayStamp() {
    var now = new Date();
    var month = String(now.getMonth() + 1).padStart(2, '0');
    var day = String(now.getDate()).padStart(2, '0');
    return now.getFullYear() + '-' + month + '-' + day;
  }

  function typeFromFile(file) {
    var mime = file.type || '';
    var name = file.name.toLowerCase();
    if (mime.indexOf('image/') === 0 || /\.(png|jpe?g|gif|webp|bmp|svg)$/.test(name)) return 'image';
    if (mime.indexOf('video/') === 0 || /\.(mp4|mov|webm|mkv)$/.test(name)) return 'video';
    if (mime.indexOf('audio/') === 0 || /\.(mp3|wav|flac|m4a|aac|ogg)$/.test(name)) return 'music';
    return 'document';
  }

  function onUpload(event) {
    var input = event.target;
    var list = Array.prototype.slice.call(input.files || []);
    if (!list.length) return;
    var extra = loadExtra();
    var today = todayStamp();
    var folderId = state.folderId === 'all' ? '' : state.folderId;
    var author = folderId ? folderName(folderId) : '本地上传';
    list.forEach(function (file, index) {
      var item = {
        id: 'up-' + Date.now().toString(36) + index,
        seq: Date.now() + index,
        folderId: folderId,
        title: file.name.replace(/\.[^.]+$/, '') || file.name,
        type: typeFromFile(file),
        source: 'upload',
        status: 'draft',
        created: today,
        updated: today,
        author: author,
        cover: ''
      };
      if (item.type === 'document') item.cover = 'doc';
      if (item.type === 'video') item.cover = 'cassette';
      extra.files.unshift(item);
      if (item.type === 'image' && file.size < 700000) {
        var reader = new FileReader();
        reader.onload = function () {
          var saved = loadExtra();
          saved.files.forEach(function (entry) { if (entry.id === item.id) entry.cover = String(reader.result || ''); });
          saveExtra(saved);
          render();
        };
        reader.readAsDataURL(file);
      }
    });
    saveExtra(extra);
    input.value = '';
    render();
  }

  function isAssetPath() {
    return location.pathname === '/asset-center' || location.pathname === '/asset-center/';
  }

  function isOpen() {
    return !!(root && !root.hidden);
  }

  function toggleHostFrame(hidden) {
    var frame = document.getElementById('mera-home-content-frame');
    if (!frame) return;
    if (hidden) {
      frame.dataset.eggFilesHidden = '1';
      frame.style.setProperty('visibility', 'hidden', 'important');
      frame.style.setProperty('pointer-events', 'none', 'important');
    } else if (frame.dataset.eggFilesHidden) {
      frame.style.removeProperty('visibility');
      frame.style.removeProperty('pointer-events');
      delete frame.dataset.eggFilesHidden;
    }
  }

  function open() {
    closedOnAsset = false;
    openedPath = location.pathname;
    if (!root) build();
    root.hidden = false;
    document.documentElement.classList.add('egg-asset-files-open');
    toggleHostFrame(true);
    suppressLogin(true);
    markNativeNav(true);
    position();
    render();
  }

  function close() {
    if (isAssetPath()) closedOnAsset = true;
    if (root) root.hidden = true;
    document.documentElement.classList.remove('egg-asset-files-open');
    toggleHostFrame(false);
    suppressLogin(false);
    markNativeNav(false);
  }

  function sync() {
    if (isOpen() && openedPath && location.pathname !== openedPath && !isAssetPath()) {
      close();
      return;
    }
    if (isAssetPath() && !closedOnAsset) open();
    if (!isOpen()) return;
    suppressLogin(true);
    markNativeNav(true);
    position();
  }

  document.addEventListener('click', function (event) {
    if (!isOpen() || !root) return;
    if (root.dataset.eggClickInside === '1' || root.contains(event.target)) {
      delete root.dataset.eggClickInside;
      return;
    }
    var changed = false;
    if (state.menu) { state.menu = ''; changed = true; }
    if (state.treeOpen) { state.treeOpen = false; changed = true; }
    if (changed) render();
  });

  document.addEventListener('keydown', function (event) {
    if (!isOpen() || event.key !== 'Escape') return;
    if (state.modalOpen) { event.preventDefault(); closeModal(); return; }
    if (state.menu || state.treeOpen) {
      event.preventDefault();
      state.menu = '';
      state.treeOpen = false;
      render();
    }
  });

  window.addEventListener('resize', function () { if (isOpen()) position(); });

  window.EgghillAssetFiles = { open: open, close: close, sync: sync, isOpen: isOpen };
})();
