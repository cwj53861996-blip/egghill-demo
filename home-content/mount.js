(function () {
  'use strict';
  var FRAME_ID = 'mera-home-content-frame';
  var STYLE_ID = 'egg-shell-style';
  var CREATE_HUMAN_URL = '/home-content/create-digital-human.html';
  var sidebarCopy = {
    '首页': 'EGG工作台',
    '工作台': '我的数字人',
    '资产中心': '资产',
    '商业中心': '创作者中心'
  };

  function isHomePage() {
    return location.pathname === '/homePage' || location.pathname === '/homePage/';
  }

  function injectShellStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      'html.egg-prototype .baiyin-sidebar__header > .baiyin-sidebar__brand{display:none!important}',
      'html.egg-prototype .baiyin-sidebar:not(.baiyin-sidebar--collapsed){width:196px!important;flex-basis:196px!important}',
      'html.egg-prototype .baiyin-sidebar:not(.baiyin-sidebar--collapsed) .baiyin-sidebar__nav{align-self:stretch;width:100%!important;max-width:none!important;box-sizing:border-box}',
      'html.egg-prototype .baiyin-sidebar:not(.baiyin-sidebar--collapsed) .baiyin-menu-item{width:100%!important}',
      'html.egg-prototype .baiyin-sidebar:not(.baiyin-sidebar--collapsed) .baiyin-sidebar__header{width:100%!important;height:72px!important;min-height:72px!important;align-items:center!important}',
      'html.egg-prototype .egg-brand{display:flex;align-items:center;justify-content:center;width:100%;height:56px;gap:10px;padding:0;color:#f1f4f0;text-decoration:none;border-radius:12px;box-sizing:border-box}',
      'html.egg-prototype .egg-brand__full{display:none!important}',
      'html.egg-prototype .egg-brand__word{display:block;color:#f1f4f0;font-family:"MiSans Egghill","PingFang SC",sans-serif;font-size:20px;font-weight:800;line-height:1;letter-spacing:.08em;white-space:nowrap}',
      'html.egg-prototype .egg-brand__mark-img{display:block;width:auto;height:36px;object-fit:contain;filter:drop-shadow(0 0 10px rgba(255,255,255,.05))}',
      'html.egg-prototype .egg-brand:hover{background:rgba(255,255,255,.035)}',
      'html.egg-prototype [data-egg-suppressed="wechat-bind"]{display:none!important;visibility:hidden!important;pointer-events:none!important}',
      'html.egg-prototype .baiyin-sidebar__header{position:relative}',
      'html.egg-prototype .baiyin-sidebar__collapse{display:none!important}',
      'html.egg-prototype .egg-create-human{display:flex;align-items:center;flex:0 0 42px;width:100%;height:42px;gap:9px;padding:0 12px;margin:0 0 4px;color:#f1f4f0;font-size:15px;font-weight:600;line-height:1;text-decoration:none;white-space:nowrap;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.11);border-radius:12px;box-sizing:border-box;transition:color .18s ease,background .18s ease,border-color .18s ease,transform .18s ease}',
      'html.egg-prototype .egg-create-human__plus{display:grid;flex:0 0 20px;place-items:center;width:20px;height:20px;color:#baff38;font-size:23px;font-weight:300;line-height:1}',
      'html.egg-prototype .egg-create-human:hover{color:#fff;background:rgba(186,255,56,.09);border-color:rgba(186,255,56,.38);transform:translateY(-1px)}',
      'html.egg-prototype .egg-create-human[hidden]{display:none!important}',
      'html.egg-prototype .baiyin-sidebar--collapsed .egg-brand{justify-content:center;height:40px;padding:0}',
      'html.egg-prototype .baiyin-sidebar--collapsed .egg-brand__full{display:none}',
      'html.egg-prototype .baiyin-sidebar--collapsed .egg-brand__mark-img{display:block;height:32px}',
      'html.egg-prototype .baiyin-sidebar--collapsed .egg-brand__word{display:none}',
      'html.egg-prototype .baiyin-sidebar--collapsed .egg-create-human{justify-content:center;width:46px;padding:0;margin-right:auto;margin-left:auto}',
      'html.egg-prototype .baiyin-sidebar--collapsed .egg-create-human__label{display:none}',
      'html.egg-prototype .egg-create-intro{position:fixed;inset:0;z-index:6000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(6,7,9,.66);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);animation:egg-intro-fade .18s ease both}',
      'html.egg-prototype .egg-create-intro[hidden]{display:none!important}',
      'html.egg-prototype .egg-create-intro__card{position:relative;width:min(480px,92vw);padding:38px 36px 34px;color:#f4f6f3;text-align:center;background:#17181b;border:1px solid rgba(255,255,255,.10);border-radius:24px;box-shadow:0 24px 70px rgba(0,0,0,.5);box-sizing:border-box;animation:egg-intro-pop .24s cubic-bezier(.2,.8,.25,1) both}',
      'html.egg-prototype .egg-create-intro__mark{display:grid;place-items:center;width:54px;height:54px;margin:0 auto 13px;color:#0c1104;font-size:34px;font-weight:400;line-height:1;background:#baff38;border-radius:17px;box-shadow:0 10px 30px rgba(186,255,56,.22)}',
      'html.egg-prototype .egg-create-intro__card h1{margin:0 0 8px;color:#f4f6f3;font-size:24px;font-weight:700;line-height:1.35}',
      'html.egg-prototype .egg-create-intro__card p{margin:0 0 22px;color:#929a95;font-size:13px;line-height:1.65}',
      'html.egg-prototype .egg-create-intro__primary{display:inline-flex;align-items:center;justify-content:center;height:42px;padding:0 22px;margin-bottom:13px;color:#0c1104;font-size:13px;font-weight:700;background:#baff38;border:0;border-radius:12px;cursor:pointer;transition:transform .18s ease,box-shadow .18s ease,filter .18s ease}',
      'html.egg-prototype .egg-create-intro__primary:hover{filter:brightness(1.05);box-shadow:0 8px 24px rgba(186,255,56,.26);transform:translateY(-1px)}',
      'html.egg-prototype .egg-create-intro__back{display:block;width:100%;padding:4px 0;margin:0 auto;color:#8e9691;font-size:11px;background:transparent;border:0;cursor:pointer;transition:color .18s ease}',
      'html.egg-prototype .egg-create-intro__back:hover{color:#baff38}',
      'html.egg-prototype .egg-create-intro__close{position:absolute;top:14px;right:14px;display:grid;place-items:center;width:28px;height:28px;padding:0;color:#8e9691;font-size:19px;line-height:1;background:transparent;border:0;border-radius:8px;cursor:pointer;transition:color .18s ease,background .18s ease}',
      'html.egg-prototype .egg-create-intro__close:hover{color:#fff;background:rgba(255,255,255,.08)}',
      'html.egg-prototype .egg-create-intro__primary:focus-visible,html.egg-prototype .egg-create-intro__back:focus-visible,html.egg-prototype .egg-create-intro__close:focus-visible{outline:2px solid #baff38;outline-offset:2px}',
      '@keyframes egg-intro-fade{from{opacity:0}to{opacity:1}}',
      '@keyframes egg-intro-pop{from{opacity:0;transform:translateY(10px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}',
      'html.egg-prototype .workspace-list__default-item{display:none!important}',
      'html.egg-prototype .egg-human-sidebar-list{display:grid;gap:2px;width:100%;padding:2px 0 4px 18px;box-sizing:border-box}',
      'html.egg-prototype .egg-human-sidebar-item{display:grid;grid-template-columns:28px minmax(0,1fr);align-items:center;width:100%;height:36px;gap:8px;padding:0 8px;color:#9ca59f;font-family:inherit;font-size:13px;font-weight:450;line-height:1;text-align:left;background:transparent;border:0;border-radius:9px;cursor:pointer;transition:color .16s ease,background .16s ease,transform .16s ease}',
      'html.egg-prototype .egg-human-sidebar-item:hover{color:#f3f5f1;background:rgba(255,255,255,.065);transform:translateX(1px)}',
      'html.egg-prototype .egg-human-sidebar-item.is-active{color:#baff38;font-weight:650;background:rgba(186,255,56,.08)}',
      'html.egg-prototype .egg-human-sidebar-avatar{display:block;width:28px;height:28px;overflow:hidden;background:#202421;border:1px solid rgba(255,255,255,.11);border-radius:7px}',
      'html.egg-prototype .egg-human-sidebar-avatar img{display:block;width:100%;height:100%;object-fit:cover;object-position:center 22%}',
      'html.egg-prototype .egg-human-sidebar-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      'html.egg-prototype .egg-human-sidebar-item:focus-visible{outline:2px solid #baff38;outline-offset:1px}',
      'html.egg-prototype .egg-humans-section[hidden]{display:none!important}',
      'html.egg-prototype .egg-humans-section.is-checking .workspace-inline{display:none!important}',
      'html.egg-prototype .egg-toolbox-toggle>span{flex:1}',
      'html.egg-prototype .egg-toolbox-chevron{flex:0 0 1rem;width:1rem;height:1rem;margin-left:auto;color:currentColor;transform:rotate(-90deg);transition:transform .16s ease}',
      'html.egg-prototype .egg-toolbox-chevron.is-open{transform:rotate(0)}',
      'html.egg-prototype .egg-toolbox-toggle--active{color:#9fe84b!important;font-weight:400!important}',
      'html.egg-prototype .egg-toolbox-toggle--active .n-icon{filter:drop-shadow(0 0 4px rgba(106,174,49,.2))}',
      'html.egg-prototype .egg-toolbox-inline{padding:.125rem 0 .25rem 1.125rem}',
      'html.egg-prototype .egg-toolbox-inline[hidden]{display:none!important}',
      'html.egg-prototype .egg-toolbox-inline__list{display:grid;gap:.1875rem;margin:.3125rem 0}',
      'html.egg-prototype .egg-toolbox-item{display:grid;grid-template-columns:1.75rem minmax(0,1fr);align-items:center;gap:.5625rem;width:100%;height:2.5rem;padding:0 .5rem;border:0;border-radius:.625rem;background:transparent;color:#9ba49f;font-family:inherit;font-size:14px;line-height:1.2;text-align:left;cursor:pointer;transition:background .15s ease,color .15s ease}',
      'html.egg-prototype .egg-toolbox-item:hover{background:rgba(241,244,240,.07);color:#f1f4f0}',
      'html.egg-prototype .egg-toolbox-item.is-active{background:rgba(186,255,56,.10);color:#baff38;font-weight:600}',
      'html.egg-prototype .egg-toolbox-item.is-active:hover{background:rgba(186,255,56,.14);color:#c8ff66}',
      'html.egg-prototype .egg-toolbox-item__icon{display:grid;place-items:center;width:1.75rem;height:1.75rem;border:1px solid rgba(119,149,128,.12);border-radius:.5625rem;background:#121c1d;color:inherit}',
      'html.egg-prototype .egg-toolbox-item__icon svg{width:15px;height:15px}',
      'html.egg-prototype main.digital-human-overview .default-entry{display:none!important}',
      'html.egg-prototype main.digital-human-overview.egg-digital-empty .digital-human-overview__grid{display:none!important}',
      'html.egg-prototype main.digital-human-overview.egg-digital-empty .digital-human-overview__header small,html.egg-prototype main.digital-human-overview.egg-digital-empty .digital-human-overview__count,html.egg-prototype main.digital-human-overview.egg-digital-empty .digital-human-overview__search{display:none!important}',
      'html.egg-prototype main.digital-human-overview.egg-digital-empty .digital-human-overview__header{margin-bottom:1.25rem}',
      'html.egg-prototype main.digital-human-overview.egg-digital-empty .digital-human-overview__header .primary{margin-left:auto!important}',
      'html.egg-prototype .egg-human-hero{position:relative;display:grid;grid-template-columns:minmax(300px,1.02fr) minmax(0,1.08fr);align-items:center;gap:clamp(20px,3vw,48px);width:100%;max-width:1280px;min-height:clamp(300px,34vw,430px);margin:0 auto;padding:clamp(12px,2vw,28px) 0;box-sizing:border-box}',
      'html.egg-prototype .egg-human-hero__copy{position:relative;z-index:2;min-width:0;font-family:"PingFang SC","Microsoft YaHei UI","Microsoft YaHei","Noto Sans CJK SC",sans-serif}',
      'html.egg-prototype .egg-human-hero__copy h2{margin:0;color:#f7f8f5;font-size:clamp(27px,2.35vw,34px);font-weight:800;line-height:1.28;letter-spacing:.01em}',
      'html.egg-prototype .egg-human-hero__copy p{margin:.1em 0 0;color:rgba(241,244,240,.40);font-size:clamp(20px,2vw,29px);font-weight:700;line-height:1.35;letter-spacing:.01em}',
      'html.egg-prototype .egg-human-hero__cta{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;height:46px;padding:0 20px;margin-top:clamp(20px,2.4vw,32px);color:#f4f6f2;font-family:inherit;font-size:16px;font-weight:700;line-height:1;background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.16);border-radius:999px;cursor:pointer;transition:color .18s ease,background .18s ease,border-color .18s ease,transform .18s ease,box-shadow .18s ease}',
      'html.egg-prototype .egg-human-hero__cta svg{width:16px;height:16px;transition:transform .18s ease}',
      'html.egg-prototype .egg-human-hero__cta:hover{color:#0c1104;background:#baff38;border-color:#baff38;box-shadow:0 12px 34px rgba(186,255,56,.20);transform:translateY(-1px)}',
      'html.egg-prototype .egg-human-hero__cta:hover svg{transform:translateY(2px)}',
      'html.egg-prototype .egg-human-hero__visual{position:relative;justify-self:end;width:100%;min-width:0}',
      'html.egg-prototype .egg-human-hero__visual::before{content:"";position:absolute;inset:12% 8% 8% 10%;background:radial-gradient(ellipse at center,rgba(186,255,56,.10),transparent 68%);filter:blur(28px);pointer-events:none}',
      'html.egg-prototype .egg-human-hero__visual img{position:relative;z-index:1;display:block;width:100%;height:auto;max-height:440px;object-fit:contain;border-radius:18px;filter:saturate(.92) contrast(1.02);pointer-events:none;user-select:none}',
      'html.egg-prototype .egg-human-hero__visual::after{content:"";position:absolute;z-index:2;right:0;bottom:0;left:0;height:58%;background:linear-gradient(180deg,rgba(9,11,10,0) 0%,rgba(9,11,10,.18) 22%,rgba(9,11,10,.54) 54%,rgba(9,11,10,.88) 82%,#090b0a 100%);border-radius:0 0 18px 18px;pointer-events:none}',
      '@media (max-width:880px){html.egg-prototype .egg-human-hero{grid-template-columns:1fr;gap:18px;min-height:0;padding:8px 0}html.egg-prototype .egg-human-hero__visual{justify-self:stretch}html.egg-prototype .egg-human-hero__visual img{max-height:none}}',
      '@media (prefers-reduced-motion:reduce){html.egg-prototype .egg-human-hero__cta,html.egg-prototype .egg-toolbox-chevron{transition:none!important}}',
      'html.egg-prototype main.workspace-page{flex-direction:row!important}',
      'html.egg-prototype main.workspace-page>.workspace-page__content{margin-right:0!important;margin-left:var(--workspace-chat-offset)!important;transition:margin-left .16s ease}',
      'html.egg-prototype main.workspace-page>.workspace-page__chat{left:1rem!important;right:auto!important}',
      'html.egg-prototype main.workspace-page>.workspace-page__chat.workspace-page__chat--collapsed{left:auto!important;right:1.75rem!important}',
      'html.egg-prototype main.workspace-page>.workspace-page__chat>.workspace-page__chat-resizer{display:none!important}',
      'html.egg-prototype .egg-chat-resizer{position:absolute;top:0;bottom:0;right:-9px;z-index:6;width:18px;padding:0;border:0;background:transparent;cursor:col-resize;touch-action:none}',
      'html.egg-prototype .egg-chat-resizer::before{content:"";position:absolute;top:50%;left:50%;width:3px;height:44px;border-radius:999px;background:rgba(255,255,255,.18);transform:translate(-50%,-50%);transition:background .15s ease,height .15s ease}',
      'html.egg-prototype .egg-chat-resizer:hover::before,html.egg-prototype .egg-chat-resizer.is-dragging::before{height:60px;background:#baff38}',
      'html.egg-prototype .workspace-page__chat--collapsed .egg-chat-resizer{display:none!important}',
      'html.egg-prototype body.egg-chat-resizing{cursor:col-resize!important;user-select:none!important}'
    ].join('');
    document.head.appendChild(style);
    document.documentElement.classList.add('egg-prototype');
  }

  function suppressWechatBindingDialog() {
    var dialogs = document.querySelectorAll('.mera-system-dialog');
    Array.prototype.forEach.call(dialogs, function (dialog) {
      if ((dialog.textContent || '').indexOf('绑定微信服务号') === -1) return;
      var portal = dialog.closest('.n-modal-container');
      if (!portal) {
        var wrapper = dialog.closest('.n-modal-body-wrapper');
        var candidate = wrapper && wrapper.parentElement;
        portal = candidate && candidate.querySelector('.n-modal-mask') ? candidate : (wrapper || dialog);
      }
      portal.setAttribute('data-egg-suppressed', 'wechat-bind');
      portal.setAttribute('aria-hidden', 'true');
      portal.style.setProperty('display', 'none', 'important');
      portal.style.setProperty('pointer-events', 'none', 'important');
    });
  }

  function patchBrand(sidebar) {
    var header = sidebar.querySelector('.baiyin-sidebar__header');
    if (!header) return;
    if (sidebar.classList.contains('baiyin-sidebar--collapsed')) {
      var nativeBrand = sidebar.querySelector('.baiyin-sidebar__brand');
      if (nativeBrand) nativeBrand.click();
    }
    var oldToggle = header.querySelector('.egg-sidebar-toggle');
    if (oldToggle) oldToggle.remove();
    var brand = header.querySelector('.egg-brand');
    if (!brand) {
      brand = document.createElement('a');
      brand.className = 'egg-brand';
      brand.href = '/homePage';
      brand.innerHTML = '<img class="egg-brand__mark-img" src="/home-content/assets/egghill-mark.png?v=20261217-1" alt=""><span class="egg-brand__word">EGGHILL</span>';
      header.appendChild(brand);
    }
    brand.setAttribute('aria-label', 'Egghill 首页');
  }

  function patchSidebarPopovers() {
    var roots = document.querySelectorAll('.sidebar-label-popover, .workspace-flyout-popover');
    Array.prototype.forEach.call(roots, function (root) {
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
      var nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (node) {
        var text = node.nodeValue.trim();
        if (sidebarCopy[text]) node.nodeValue = node.nodeValue.replace(text, sidebarCopy[text]);
      });
    });
  }

  function patchSidebarOrder(sidebar) {
    var nav = sidebar.querySelector('.baiyin-sidebar__nav');
    if (!nav) return;
    var children = Array.prototype.slice.call(nav.children);
    var humans = children.find(function (node) { return node.classList && node.classList.contains('egg-humans-section'); });
    var home = children.find(function (node) { return node.matches && node.matches('button.baiyin-menu-item[data-egg-workspace-home-bound="1"]'); });
    if (humans && home && home.previousElementSibling !== humans) humans.insertAdjacentElement('afterend', home);
  }

  function patchMenuCopy(sidebar) {
    var labels = sidebar.querySelectorAll('.baiyin-menu-item > span');
    Array.prototype.forEach.call(labels, function (span) {
      var current = span.textContent.trim();
      if (!span.dataset.eggOriginalLabel || sidebarCopy[current]) {
        span.dataset.eggOriginalLabel = current;
      }
      var source = span.dataset.eggOriginalLabel;
      if (sidebarCopy[source]) span.textContent = sidebarCopy[source];
      if (source === '工作台' || span.textContent.trim() === '我的数字人') {
        var item = span.closest('.baiyin-menu-item');
        var icon = item && item.querySelector('.n-icon');
        if (icon && icon.dataset.eggIcon !== 'humans') {
          icon.dataset.eggIcon = 'humans';
          icon.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3.4 19c.5-3.4 2.5-5.2 5.6-5.2s5.1 1.8 5.6 5.2"/><path d="M15.6 5.4a2.9 2.9 0 0 1 0 5.5M16.5 13.8c2.3.4 3.7 2 4.1 4.8"/></svg>';
        }
      }
      if (span.dataset.eggOriginalLabel === '首页' || span.textContent.trim() === 'EGG工作台') {
        var homeButton = span.closest('.baiyin-menu-item');
        if (homeButton && homeButton.dataset.eggWorkspaceHomeBound !== '1') {
          homeButton.dataset.eggWorkspaceHomeBound = '1';
          homeButton.addEventListener('click', function (event) {
            event.preventDefault();
            event.stopImmediatePropagation();
            if (!isDefaultWorkbenchPath()) window.location.href = '/workspace/default';
          }, true);
        }
      }
    });
  }

  var createIntro = null;
  var createIntroTrigger = null;

  function ensureCreateIntro() {
    if (createIntro) return createIntro;
    var overlay = document.createElement('div');
    overlay.className = 'egg-create-intro';
    overlay.id = 'eggCreateIntro';
    overlay.hidden = true;
    overlay.innerHTML = [
      '<section class="egg-create-intro__card" role="dialog" aria-modal="true" aria-labelledby="eggCreateIntroTitle">',
      '<button class="egg-create-intro__close" type="button" aria-label="关闭弹窗" data-egg-intro-dismiss>×</button>',
      '<span class="egg-create-intro__mark" aria-hidden="true">+</span>',
      '<h1 id="eggCreateIntroTitle">开始创建你的数字人</h1>',
      '<p>上传形象、设定声音与性格，让每个作品都有独特的表演者。</p>',
      '<button class="egg-create-intro__primary" type="button" id="eggCreateIntroOpen">创建数字人</button>',
      '<button class="egg-create-intro__back" type="button" data-egg-intro-dismiss>返回 Egghill 首页</button>',
      '</section>'
    ].join('');
    overlay.addEventListener('click', function (event) {
      if (event.target === overlay || event.target.closest('[data-egg-intro-dismiss]')) closeCreateIntro();
    });
    overlay.querySelector('#eggCreateIntroOpen').addEventListener('click', function () {
      var opened = window.open(CREATE_HUMAN_URL, '_blank');
      if (opened) {
        try { opened.opener = null; } catch (error) {}
      } else {
        window.location.href = CREATE_HUMAN_URL;
      }
      closeCreateIntro();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && createIntro && !createIntro.hidden) closeCreateIntro();
    });
    document.body.appendChild(overlay);
    createIntro = overlay;
    return createIntro;
  }

  function openCreateIntro(trigger) {
    var overlay = ensureCreateIntro();
    createIntroTrigger = trigger || null;
    overlay.hidden = false;
    var primary = overlay.querySelector('#eggCreateIntroOpen');
    if (primary) window.setTimeout(function () { primary.focus(); }, 40);
  }

  function closeCreateIntro() {
    if (!createIntro || createIntro.hidden) return;
    createIntro.hidden = true;
    if (createIntroTrigger && document.contains(createIntroTrigger)) createIntroTrigger.focus();
  }

  function patchCreateHuman(sidebar) {
    var nav = sidebar.querySelector('.baiyin-sidebar__nav');
    if (!nav) return;
    var hasHumans = getEggHumans().length > 0;
    var link = nav.querySelector('[data-egg-create-human]');
    if (!link) {
      link = document.createElement('a');
      link.className = 'egg-create-human';
      link.href = CREATE_HUMAN_URL;
      link.target = '_blank';
      link.rel = 'noopener';
      link.dataset.eggCreateHuman = 'true';
      link.title = '创建数字人';
      link.innerHTML = '<span class="egg-create-human__plus" aria-hidden="true">+</span><span class="egg-create-human__label">创建数字人</span>';
      link.addEventListener('click', function (event) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        openCreateIntro(link);
      });
      nav.insertBefore(link, nav.firstChild);
    }
    link.hidden = hasHumans;
    document.documentElement.classList.toggle('egg-has-humans', hasHumans);
  }

  var toolboxExpanded = null;
  var suppressHumansClick = false;
  var eggSidebarHumansTouched = false;
  var TOOLBOX_GRID_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1.4"/><rect x="14" y="4" width="6" height="6" rx="1.4"/><rect x="4" y="14" width="6" height="6" rx="1.4"/><rect x="14" y="14" width="6" height="6" rx="1.4"/></svg>';
  var TOOLBOX_TOOLS_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5-5L12 3.6 8.6 7 6.3 4.7a4 4 0 0 0 5 5L3 18l3 3 8.3-8.3a4 4 0 0 0 5-5L17 10l-3.4-3.4 2.3-2.3Z"/></svg>';

  function isDefaultWorkbenchPath() {
    return location.pathname === '/workspace/default' || location.pathname === '/workspace' || location.pathname === '/workspace/';
  }

  function isToolLibraryPath() {
    return location.pathname === '/tool-library' || location.pathname.indexOf('/tool-library/') === 0;
  }

  function updateToolboxState(section, btn) {
    if (typeof toolboxExpanded !== 'boolean') toolboxExpanded = isDefaultWorkbenchPath() || isToolLibraryPath();
    if (!btn) return;
    btn.classList.add('egg-toolbox-toggle');
    btn.setAttribute('aria-expanded', String(toolboxExpanded));
    btn.classList.toggle('egg-toolbox-toggle--active', isDefaultWorkbenchPath() || isToolLibraryPath());
    var chevron = btn.querySelector('.egg-toolbox-chevron');
    if (!chevron) {
      btn.insertAdjacentHTML('beforeend', '<svg class="egg-toolbox-chevron" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>');
      chevron = btn.querySelector('.egg-toolbox-chevron');
    }
    if (chevron) chevron.classList.toggle('is-open', toolboxExpanded);
    var inline = section.querySelector('.egg-toolbox-inline');
    if (!inline) return;
    inline.hidden = !toolboxExpanded;
    Array.prototype.forEach.call(inline.querySelectorAll('[data-egg-toolbox-target]'), function (item) {
      var target = item.getAttribute('data-egg-toolbox-target');
      var active = target === '/workspace/default' ? isDefaultWorkbenchPath() : (target === '/tool-library' && isToolLibraryPath());
      item.classList.toggle('is-active', active);
      if (active) item.setAttribute('aria-current', 'page');
      else item.removeAttribute('aria-current');
    });
  }

  function navigateSpa(target) {
    try {
      window.history.pushState({}, '', target);
      window.dispatchEvent(new PopStateEvent('popstate', { state: window.history.state }));
    } catch (error) {
      window.location.href = target;
    }
  }

  function ensureToolboxInline(section) {
    var inline = section.querySelector('.egg-toolbox-inline');
    if (inline) return inline;
    inline = document.createElement('div');
    inline.className = 'egg-toolbox-inline';
    inline.innerHTML = '<div class="egg-toolbox-inline__list">' +
      '<button class="egg-toolbox-item" type="button" data-egg-toolbox-target="/workspace/default"><span class="egg-toolbox-item__icon">' + TOOLBOX_GRID_ICON + '</span><span>默认工作台</span></button>' +
      '<button class="egg-toolbox-item" type="button" data-egg-toolbox-target="/tool-library"><span class="egg-toolbox-item__icon">' + TOOLBOX_TOOLS_ICON + '</span><span>全部工具</span></button>' +
      '</div>';
    inline.addEventListener('click', function (event) {
      var item = event.target.closest ? event.target.closest('[data-egg-toolbox-target]') : null;
      if (!item) return;
      var target = item.getAttribute('data-egg-toolbox-target');
      if (location.pathname === target || location.pathname.indexOf(target + '/') === 0) return;
      navigateSpa(target);
    });
    section.appendChild(inline);
    return inline;
  }

  function bindToolboxCapture(section) {
    if (section.dataset.eggToolboxCapture === '1') return;
    section.dataset.eggToolboxCapture = '1';
    section.addEventListener('click', function (event) {
      var target = event.target.closest ? event.target.closest('.egg-toolbox-toggle') : null;
      if (!target || !section.contains(target)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      toolboxExpanded = !toolboxExpanded;
      updateToolboxState(section, section.querySelector('.egg-toolbox-toggle'));
    }, true);
  }

  function patchToolboxGroup(sidebar) {
    var section = sidebar.querySelector('section[data-tour="sidebar-toolbox"]');
    if (!section) {
      var sections = sidebar.querySelectorAll('.baiyin-menu-section');
      Array.prototype.forEach.call(sections, function (item) {
        var span = item.querySelector('.baiyin-menu-item > span');
        if (!section && span && span.textContent.trim() === '工具箱') section = item;
      });
    }
    if (!section) return;
    var btn = section.querySelector('.baiyin-menu-item');
    if (!btn) return;
    var inline = section.querySelector('.egg-toolbox-inline');
    if (inline) inline.remove();
    btn.classList.remove('egg-toolbox-toggle', 'egg-toolbox-toggle--active');
    btn.removeAttribute('aria-expanded');
    btn.removeAttribute('aria-current');
    var chevron = btn.querySelector('.egg-toolbox-chevron');
    if (chevron) chevron.remove();
    btn.classList.toggle('baiyin-menu-item--active', isToolLibraryPath());
    if (section.dataset.eggToolboxNavigation === '1') return;
    section.dataset.eggToolboxNavigation = '1';
    section.addEventListener('click', function (event) {
      var target = event.target.closest ? event.target.closest('.baiyin-menu-item') : null;
      if (!target || target !== btn || !section.contains(target)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (!isToolLibraryPath()) window.location.href = '/tool-library';
    }, true);
  }

  function findMyHumansSection(sidebar) {
    var sections = sidebar.querySelectorAll('.baiyin-menu-section');
    for (var i = 0; i < sections.length; i++) {
      var span = sections[i].querySelector('.baiyin-menu-item > span');
      if (!span) continue;
      var label = span.textContent.trim();
      if (label === '我的数字人' || label === '工作台' || span.dataset.eggOriginalLabel === '工作台') {
        return { section: sections[i], btn: sections[i].querySelector('.baiyin-menu-item') };
      }
    }
    return null;
  }

  function renderEggHumanSidebarList(section, btn) {
    var humans = getEggHumans();
    var previous = section.querySelector('.egg-human-sidebar-list');
    if (!humans.length) {
      if (previous) previous.remove();
      return;
    }
    var inline = section.querySelector('.workspace-inline');
    var expanded = btn.getAttribute('aria-expanded') === 'true';
    var onAllPage = location.pathname === '/digital-humans' || location.pathname === '/digital-humans/';
    if (onAllPage && !eggSidebarHumansTouched && !expanded) {
      eggSidebarHumansTouched = true;
      window.setTimeout(function () {
        if (!document.contains(btn) || btn.getAttribute('aria-expanded') === 'true') return;
        suppressHumansClick = true;
        btn.click();
        suppressHumansClick = false;
      }, 30);
      return;
    }
    if (!inline && !expanded) return;
    var list = previous;
    if (!list) {
      list = document.createElement('div');
      list.className = 'egg-human-sidebar-list';
      list.setAttribute('role', 'group');
      list.setAttribute('aria-label', '数字人列表');
    }
    if (inline) {
      var nativeList = inline.querySelector('.workspace-inline__list');
      var targetParent = nativeList || inline;
      if (list.parentElement !== targetParent) {
        var allItem = targetParent.querySelector('.workspace-list__all-item');
        targetParent.insertBefore(list, allItem || null);
      }
    } else if (list.parentElement !== section) {
      section.appendChild(list);
    }
    var currentWorkspace = '';
    if (location.pathname.indexOf('/workspace/') === 0) {
      try { currentWorkspace = decodeURIComponent(location.pathname.split('/')[2] || ''); } catch (error) { currentWorkspace = location.pathname.split('/')[2] || ''; }
    }
    var currentHumanId = '';
    if ((location.pathname === '/digital-humans' || location.pathname === '/digital-humans/') && new URLSearchParams(location.search).get('view') === 'human') {
      currentHumanId = new URLSearchParams(location.search).get('id') || '';
    }
    var signature = JSON.stringify(humans.map(function (human) { var sidebarAvatar = human.avatar || human.portrait || ''; return [human.id, human.name, human.updatedAt, sidebarAvatar.length, sidebarAvatar.slice(-24), human.workspaceId || human.id, currentWorkspace, currentHumanId]; }));
    if (list.dataset.eggSignature !== signature) {
      list.dataset.eggSignature = signature;
      list.innerHTML = humans.map(function (human) {
        var id = human.id || '';
        var name = escapeEggHtml(human.name || '未命名数字人');
        var workspaceId = human.workspaceId || id;
        var active = currentWorkspace === workspaceId || currentHumanId === id;
        var avatar = escapeEggHtml(human.avatar || human.portrait || '/home-content/assets/digital-human-placeholder.svg');
        return '<button type="button" class="egg-human-sidebar-item' + (active ? ' is-active' : '') + '" data-egg-sidebar-human="' + escapeEggHtml(id) + '"' + (active ? ' aria-current="page"' : '') + ' title="打开' + name + '的数字人主页">' +
          '<span class="egg-human-sidebar-avatar"><img src="' + avatar + '" alt=""></span>' +
          '<span class="egg-human-sidebar-name">' + name + '</span>' +
        '</button>';
      }).join('');
    }
    if (section.dataset.eggSidebarHumansBound === '1') return;
    section.dataset.eggSidebarHumansBound = '1';
    section.addEventListener('click', function (event) {
      var item = event.target.closest('[data-egg-sidebar-human]');
      if (!item) return;
      event.preventDefault();
      event.stopPropagation();
      var human = findEggHuman(item.getAttribute('data-egg-sidebar-human'));
      if (human) openEggHumanWorkspace(human);
    });
  }

  function patchMyHumansGroup(sidebar) {
    var found = findMyHumansSection(sidebar);
    if (!found || !found.btn) return;
    var section = found.section;
    var btn = found.btn;
    section.classList.add('egg-humans-section');
    var hasHumans = getEggHumans().length > 0;
    section.hidden = !hasHumans;
    if (!hasHumans) { section.classList.remove('is-checking'); return; }
    if (isDefaultWorkbenchPath()) btn.classList.remove('baiyin-menu-item--active');
    renderEggHumanSidebarList(section, btn);
    if (btn.dataset.eggHumansBound === '1') return;
    btn.dataset.eggHumansBound = '1';
    btn.addEventListener('click', function () {
      if (suppressHumansClick) return;
      eggSidebarHumansTouched = true;
      if (btn.getAttribute('aria-expanded') !== 'true') {
        section.classList.remove('is-checking');
        return;
      }
      section.classList.add('is-checking');
      var tries = 0;
      function settle() {
        tries += 1;
        if (!document.contains(btn)) return;
        if (btn.getAttribute('aria-expanded') !== 'true') {
          section.classList.remove('is-checking');
          return;
        }
        var inline = section.querySelector('.workspace-inline');
        if (!inline && tries < 6) {
          window.setTimeout(settle, 25);
          return;
        }
        if (getEggHumans().length > 0) {
          renderEggHumanSidebarList(section, btn);
          section.classList.remove('is-checking');
          return;
        }
        var humanCount = section.querySelectorAll('.workspace-inline .workspace-list__digital-item').length;
        if (humanCount > 0) {
          section.classList.remove('is-checking');
          return;
        }
        var allItem = section.querySelector('.workspace-inline .workspace-list__all-item');
        var onAllPage = location.pathname === '/digital-humans' || location.pathname === '/digital-humans/';
        suppressHumansClick = true;
        if (allItem && !onAllPage) allItem.click();
        btn.click();
        suppressHumansClick = false;
        section.classList.remove('is-checking');
        if (!allItem && !onAllPage) window.location.href = '/digital-humans';
      }
      window.setTimeout(settle, 30);
    });
  }

  var CREATE_HUMAN_PAGE = '/home-content/create-digital-human.html';
  var eggHumanQuery = '';
  var draggedEggHumanId = '';

  function escapeEggHtml(value) {
    return String(value || '').replace(/[&<>"']/g, function (char) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
    });
  }

  function getEggHumans() {
    if (!window.EgghillHumans) return [];
    try { return window.EgghillHumans.list(); } catch (error) { return []; }
  }

  function findEggHuman(id) {
    if (!window.EgghillHumans) return null;
    try { return window.EgghillHumans.get(id); } catch (error) { return null; }
  }

  function openEggHumanWorkspace(human) {
    window.location.href = '/digital-humans?view=human&id=' + encodeURIComponent(human.id || '');
  }

  function removeEggHumanHomeFrame() {
    var frame = document.getElementById('eggHumanHomeFrame');
    if (frame) frame.remove();
    var main = document.querySelector('main.digital-human-overview');
    if (main) {
      main.inert = false;
      main.removeAttribute('aria-hidden');
      main.style.removeProperty('pointer-events');
    }
    document.documentElement.classList.remove('egg-human-home-open');
  }

  function ensureEggHumanHomeFrame(main) {
    var params = new URLSearchParams(location.search);
    var isHumanHome = (location.pathname === '/digital-humans' || location.pathname === '/digital-humans/') && params.get('view') === 'human';
    if (!isHumanHome) { removeEggHumanHomeFrame(); return false; }
    var humans = getEggHumans();
    if (!humans.length) {
      removeEggHumanHomeFrame();
      history.replaceState({}, '', '/digital-humans');
      return false;
    }
    var askedId = params.get('id') || '';
    var human = findEggHuman(askedId) || humans[0];
    if (askedId !== human.id) {
      var corrected = new URLSearchParams(location.search);
      corrected.set('view', 'human');
      corrected.set('id', human.id);
      history.replaceState({}, '', '/digital-humans?' + corrected.toString());
    }
    var sidebar = document.querySelector('.baiyin-sidebar');
    var sidebarRight = sidebar ? Math.max(0, sidebar.getBoundingClientRect().right) : 0;
    var frame = document.getElementById('eggHumanHomeFrame');
    if (!frame) {
      frame = document.createElement('iframe');
      frame.id = 'eggHumanHomeFrame';
      frame.setAttribute('frameborder', '0');
      frame.style.position = 'fixed';
      frame.style.top = '0';
      frame.style.right = '0';
      frame.style.bottom = '0';
      frame.style.width = 'auto';
      frame.style.height = 'auto';
      frame.style.border = '0';
      frame.style.zIndex = '50';
      frame.style.background = '#050505';
      frame.style.boxShadow = '-12px 0 32px rgba(0,0,0,.18)';
      document.body.appendChild(frame);
    }
    frame.title = human.name + '的数字人主页';
    frame.dataset.eggHumanId = human.id;
    frame.style.left = sidebarRight + 'px';
    frame.style.width = 'calc(100vw - ' + sidebarRight + 'px)';
    frame.style.height = '100vh';
    var wantedSrc = '/home-content/dh-workspace.html?embedded=1&id=' + encodeURIComponent(human.id) + '&v=20261217-5';
    if (frame.getAttribute('src') !== wantedSrc) frame.src = wantedSrc;
    main.inert = true;
    main.style.pointerEvents = 'none';
    main.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.add('egg-human-home-open');
    return true;
  }

  function eggHumanMeta(human) {
    if (human.contentTone) return human.contentTone;
    var meta = [human.style, human.worldType].filter(Boolean);
    return meta.join(' · ') || '专属数字人';
  }

  function eggHumanTags(human) {
    var tags = Array.isArray(human.traits) ? human.traits.filter(Boolean).slice() : [];
    if (human.style && tags.indexOf(human.style) === -1) tags.push(human.style);
    if (!tags.length) tags.push('专属声线', '待训练', '可创作');
    return tags.slice(0, 3);
  }

  function eggHumanCardHtml(human, index) {
    var id = escapeEggHtml(human.id);
    var name = escapeEggHtml(human.name || '未命名数字人');
    var rawPortrait = human.portrait || human.avatar || '/home-content/assets/digital-human-placeholder.svg';
    var useFallbackPortrait = /avatar-(?:girl|girl2|account)\.png|digital-human-placeholder\.svg/i.test(rawPortrait);
    var portrait = escapeEggHtml(useFallbackPortrait ? '/home-content/assets/digital-human-placeholder.svg' : rawPortrait);
    var role = escapeEggHtml(eggHumanMeta(human));
    var story = escapeEggHtml(human.bio || human.persona || '刚刚加入 EGGHILL，等待和你一起完成第一首作品。');
    var tags = eggHumanTags(human).map(function (tag) { return '<span>' + escapeEggHtml(tag) + '</span>'; }).join('');
    return '<article class="egg-human-profile-card" data-human-id="' + id + '">' +
        '<button type="button" class="egg-human-profile-card__drag" draggable="true" data-drag-human="' + id + '" aria-label="调整' + name + '的顺序，可拖动或按 Alt 加左右方向键" title="拖动调整顺序">⋮⋮</button>' +
        '<button class="egg-human-profile-card__portrait' + (useFallbackPortrait ? ' is-fallback' : '') + '" type="button" data-open-human aria-label="打开' + name + '的数字人主页">' +
          '<img src="' + portrait + '" alt="' + name + '的数字人形象" draggable="false">' +
          '<span class="egg-human-profile-card__status">已就绪</span>' +
        '</button>' +
        '<div class="egg-human-profile-card__details">' +
          '<span class="egg-human-profile-card__eyebrow">DIGITAL HUMAN · ' + String(index + 1).padStart(2, '0') + '</span>' +
          '<h3 class="egg-human-profile-card__name">' + name + '</h3>' +
          '<p class="egg-human-profile-card__role">' + role + '</p>' +
          '<p class="egg-human-profile-card__story">' + story + '</p>' +
          '<div class="egg-human-profile-card__tags">' + tags + '</div>' +
          '<div class="egg-human-profile-card__footer">' +
            '<button class="egg-human-profile-card__action" type="button" data-open-human aria-label="打开' + name + '的数字人主页">打开主页<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M14 7l5 5-5 5"/></svg></button>' +
            '<div class="egg-human-profile-card__manage">' +
              '<button type="button" data-edit-human="' + id + '" aria-label="编辑' + name + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/></svg><span>编辑</span></button>' +
              '<button class="is-danger" type="button" data-delete-human="' + id + '" aria-label="删除' + name + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5"/></svg><span>删除</span></button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  var eggDeleteReturnFocus = null;

  function closeEggDeleteDialog() {
    var modal = document.getElementById('eggHumanDeleteModal');
    if (modal) modal.hidden = true;
    if (eggDeleteReturnFocus && document.contains(eggDeleteReturnFocus)) {
      window.requestAnimationFrame(function () { try { eggDeleteReturnFocus.focus(); } catch (error) {} });
    }
    eggDeleteReturnFocus = null;
  }

  function openEggDeleteDialog(human) {
    var modal = document.getElementById('eggHumanDeleteModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'eggHumanDeleteModal';
      modal.className = 'egg-human-delete-modal';
      modal.hidden = true;
      document.body.appendChild(modal);
      modal.addEventListener('mousedown', function (event) { if (event.target === modal) closeEggDeleteDialog(); });
      modal.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') { event.preventDefault(); closeEggDeleteDialog(); return; }
        if (event.key !== 'Tab') return;
        var buttons = Array.prototype.slice.call(modal.querySelectorAll('button'));
        if (!buttons.length) return;
        var first = buttons[0], last = buttons[buttons.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      });
    }
    eggDeleteReturnFocus = document.activeElement;
    modal.innerHTML = '<section class="egg-human-delete-modal__card" role="alertdialog" aria-modal="true" aria-labelledby="eggHumanDeleteTitle" aria-describedby="eggHumanDeleteCopy">' +
        '<span class="egg-human-delete-modal__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5"/></svg></span>' +
        '<h2 id="eggHumanDeleteTitle">删除「' + escapeEggHtml(human.name) + '」？</h2>' +
        '<p id="eggHumanDeleteCopy">删除后，这个数字人会从本地列表和专属工作台入口中移除，资料无法恢复。</p>' +
        '<p class="egg-human-delete-modal__error" role="alert" hidden></p>' +
        '<div class="egg-human-delete-modal__actions"><button class="is-ghost" type="button" data-cancel-delete>再想想</button><button class="is-danger" type="button" data-confirm-delete>确认删除</button></div>' +
      '</section>';
    modal.hidden = false;
    var cancel = modal.querySelector('[data-cancel-delete]');
    var confirm = modal.querySelector('[data-confirm-delete]');
    var error = modal.querySelector('.egg-human-delete-modal__error');
    cancel.addEventListener('click', closeEggDeleteDialog);
    confirm.addEventListener('click', function () {
      var removed = window.EgghillHumans && window.EgghillHumans.remove(human.id);
      if (!removed) {
        error.textContent = '本次删除没有保存成功，请检查浏览器本地存储后重试。';
        error.hidden = false;
        return;
      }
      closeEggDeleteDialog();
      var main = document.querySelector('main.digital-human-overview');
      if (main) patchDigitalHumansPage();
    });
    window.setTimeout(function () { cancel.focus(); }, 30);
  }

  function filteredEggHumans(humans) {
    var query = eggHumanQuery.trim().toLocaleLowerCase();
    if (!query) return humans;
    return humans.filter(function (human) {
      var haystack = [human.name, eggHumanMeta(human), human.bio, human.persona, human.style, human.worldType].concat(human.traits || []).join(' ').toLocaleLowerCase();
      return haystack.indexOf(query) !== -1;
    });
  }

  function eggHumanListHtml(humans) {
    var visible = filteredEggHumans(humans);
    if (!visible.length) {
      return '<div class="egg-human-search-empty"><strong>没有找到匹配的数字人</strong><p>换个名称、风格或关键词试试。</p><button type="button" data-reset-human-search>清除搜索</button></div>';
    }
    return '<div class="egg-human-showcase__grid">' + visible.map(eggHumanCardHtml).join('') + '</div>';
  }

  function renderEggHumanCards(showcase, humans) {
    var host = showcase.querySelector('#eggHumanCardsHost');
    if (!host) return;
    showcase.classList.toggle('is-filtering', Boolean(eggHumanQuery.trim()));
    host.innerHTML = eggHumanListHtml(humans);
  }

  function persistEggHumanOrder(ids, focusId) {
    if (!window.EgghillHumans || !window.EgghillHumans.reorder(ids)) return;
    var main = document.querySelector('main.digital-human-overview');
    if (main) renderEggHumanShowcase(main);
    if (focusId) {
      window.requestAnimationFrame(function () {
        var handle = document.querySelector('[data-drag-human="' + focusId + '"]');
        if (handle) handle.focus();
      });
    }
  }

  function moveEggHumanByStep(id, direction) {
    var humans = getEggHumans();
    var index = humans.findIndex(function (human) { return human.id === id; });
    var next = index + direction;
    if (index < 0 || next < 0 || next >= humans.length) return;
    var ids = humans.map(function (human) { return human.id; });
    var moved = ids.splice(index, 1)[0];
    ids.splice(next, 0, moved);
    persistEggHumanOrder(ids, id);
  }

  function bindEggHumanShowcase(showcase, main) {
    if (showcase.dataset.eggBound === '1') return;
    showcase.dataset.eggBound = '1';
    showcase.addEventListener('input', function (event) {
      var search = event.target.closest('[data-egg-human-search]');
      if (!search) return;
      eggHumanQuery = search.value;
      renderEggHumanCards(showcase, getEggHumans());
    });
    showcase.addEventListener('click', function (event) {
      var resetSearch = event.target.closest('[data-reset-human-search]');
      if (resetSearch) {
        eggHumanQuery = '';
        var searchInput = showcase.querySelector('[data-egg-human-search]');
        if (searchInput) { searchInput.value = ''; searchInput.focus(); }
        renderEggHumanCards(showcase, getEggHumans());
        return;
      }
      var createButton = event.target.closest('[data-egg-create-human]');
      if (createButton) {
        window.location.href = CREATE_HUMAN_PAGE;
        return;
      }
      var editButton = event.target.closest('[data-edit-human]');
      if (editButton) {
        window.location.href = CREATE_HUMAN_PAGE + '?edit=' + encodeURIComponent(editButton.getAttribute('data-edit-human'));
        return;
      }
      var deleteButton = event.target.closest('[data-delete-human]');
      if (deleteButton) {
        var toDelete = findEggHuman(deleteButton.getAttribute('data-delete-human'));
        if (toDelete) openEggDeleteDialog(toDelete);
        return;
      }
      var card = event.target.closest('[data-human-id]');
      if (card && (event.target.closest('[data-open-human]') || !event.target.closest('button'))) {
        var human = findEggHuman(card.getAttribute('data-human-id'));
        if (human) openEggHumanWorkspace(human);
      }
    });
    showcase.addEventListener('dragstart', function (event) {
      var handle = event.target.closest('[data-drag-human]');
      if (!handle || eggHumanQuery.trim()) { event.preventDefault(); return; }
      draggedEggHumanId = handle.getAttribute('data-drag-human');
      handle.closest('[data-human-id]').classList.add('is-dragging');
      if (event.dataTransfer) {
        event.dataTransfer.effectAllowed = 'move';
        try { event.dataTransfer.setData('text/plain', draggedEggHumanId); } catch (error) {}
      }
    });
    showcase.addEventListener('dragover', function (event) {
      if (!draggedEggHumanId) return;
      var card = event.target.closest('[data-human-id]');
      if (!card || card.getAttribute('data-human-id') === draggedEggHumanId) return;
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
      showcase.querySelectorAll('.egg-human-profile-card.is-drop-target').forEach(function (item) { if (item !== card) item.classList.remove('is-drop-target'); });
      card.classList.add('is-drop-target');
      var rect = card.getBoundingClientRect();
      card.classList.toggle('is-drop-after', event.clientY > rect.top + rect.height / 2 || event.clientX > rect.left + rect.width / 2);
    });
    showcase.addEventListener('drop', function (event) {
      var card = event.target.closest('[data-human-id]');
      if (!draggedEggHumanId || !card) return;
      event.preventDefault();
      var targetId = card.getAttribute('data-human-id');
      var sourceId = draggedEggHumanId;
      var after = card.classList.contains('is-drop-after');
      if (targetId === sourceId) return;
      var ids = getEggHumans().map(function (human) { return human.id; });
      ids.splice(ids.indexOf(sourceId), 1);
      var targetIndex = ids.indexOf(targetId);
      ids.splice(after ? targetIndex + 1 : targetIndex, 0, sourceId);
      draggedEggHumanId = '';
      persistEggHumanOrder(ids, sourceId);
    });
    showcase.addEventListener('dragend', function () {
      draggedEggHumanId = '';
      showcase.querySelectorAll('.is-dragging, .is-drop-target, .is-drop-after').forEach(function (item) { item.classList.remove('is-dragging', 'is-drop-target', 'is-drop-after'); });
    });
    showcase.addEventListener('keydown', function (event) {
      var handle = event.target.closest('[data-drag-human]');
      if (!handle || !event.altKey || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
      event.preventDefault();
      moveEggHumanByStep(handle.getAttribute('data-drag-human'), event.key === 'ArrowLeft' ? -1 : 1);
    });
    var nativeCreate = main.querySelector('.digital-human-overview__header button.primary');
    if (nativeCreate && nativeCreate.dataset.eggCrudCreate !== '1') {
      nativeCreate.dataset.eggCrudCreate = '1';
      nativeCreate.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopImmediatePropagation();
        openCreateIntro(nativeCreate);
      }, true);
    }
  }

  function removeEggHumanShowcase(main) {
    var showcase = main.querySelector('.egg-human-showcase');
    if (showcase) showcase.remove();
    main.classList.remove('egg-digital-showcase');
  }

  function renderEggHumanShowcase(main) {
    main.classList.remove('egg-digital-empty');
    main.classList.add('egg-digital-showcase');
    var count = main.querySelector('.digital-human-overview__count');
    var humans = getEggHumans();
    var countText = humans.length + ' 个数字人';
    if (count && count.textContent.trim() !== countText) count.textContent = countText;
    var showcase = main.querySelector('.egg-human-showcase');
    if (!showcase) {
      showcase = document.createElement('section');
      showcase.className = 'egg-human-showcase';
      showcase.setAttribute('aria-label', '数字人列表');
      var header = main.querySelector('.digital-human-overview__header');
      if (header) header.insertAdjacentElement('afterend', showcase);
      else main.insertBefore(showcase, main.firstChild);
    }
    bindEggHumanShowcase(showcase, main);
    var signature = JSON.stringify(humans.map(function (human) { return [human.id, human.updatedAt, human.name, human.avatar, human.portrait, human.bio]; }));
    if (showcase.dataset.eggSignature === signature) return;
    showcase.dataset.eggSignature = signature;
    showcase.innerHTML = '<div id="eggHumanCardsHost"></div>';
    renderEggHumanCards(showcase, humans);
  }

  function patchDigitalHumansPage() {
    var main = document.querySelector('main.digital-human-overview');
    if (!main) { removeEggHumanHomeFrame(); document.documentElement.classList.remove('egg-digital-humans-page'); return; }
    document.documentElement.classList.add('egg-digital-humans-page');
    if (ensureEggHumanHomeFrame(main)) return;
    removeEggHumanHomeFrame();
    var countEl = main.querySelector('.digital-human-overview__count');
    var countText = countEl ? countEl.textContent : '';
    var cards = main.querySelectorAll('.digital-human-card.profile').length;
    var loading = (main.textContent || '').indexOf('正在加载') !== -1;
    var nativeEmpty = !loading && cards === 0;
    var wantsEmptyPreview = new URLSearchParams(window.location.search).get('view') === 'empty';
    var isEmpty = nativeEmpty && (wantsEmptyPreview || getEggHumans().length === 0);
    main.classList.toggle('egg-digital-empty', isEmpty);
    var hero = main.querySelector('.egg-human-hero');
    if (!isEmpty) {
      if (hero) hero.remove();
      if (nativeEmpty) renderEggHumanShowcase(main);
      else removeEggHumanShowcase(main);
      return;
    }
    removeEggHumanShowcase(main);
    if (hero) return;
    hero = document.createElement('section');
    hero.id = 'eggHumanHero';
    hero.className = 'egg-human-hero';
    hero.setAttribute('aria-labelledby', 'eggHumanHeroTitle');
    hero.innerHTML = '<div class="egg-human-hero__copy">' +
      '<h2 id="eggHumanHeroTitle">打造独你的专属数字人</h2>' +
      '<p>随心演绎歌曲与故事</p>' +
      '<button class="egg-human-hero__cta" type="button"><span>开始创建</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>' +
      '</div>' +
      '<div class="egg-human-hero__visual" aria-hidden="true"><img src="/home-content/assets/digital-human-hero.png" alt="" draggable="false"></div>';
    var grid = main.querySelector('.digital-human-overview__grid');
    main.insertBefore(hero, grid || null);
    hero.querySelector('.egg-human-hero__cta').addEventListener('click', function () {
      var nativeCreate = document.querySelector('main.digital-human-overview .digital-human-overview__header button.primary');
      if (nativeCreate) nativeCreate.click();
    });
  }

  var eggChatWidth = null;

  function bindChatResizer(main, chat, handle) {
    if (handle.dataset.eggBound === '1') return;
    handle.dataset.eggBound = '1';
    handle.addEventListener('pointerdown', function (event) {
      if (chat.classList.contains('workspace-page__chat--collapsed')) return;
      if (event.button !== undefined && event.button !== 0) return;
      event.preventDefault();
      var startX = event.clientX;
      var startWidth = chat.getBoundingClientRect().width;
      var content = main.querySelector(':scope > .workspace-page__content');
      handle.classList.add('is-dragging');
      document.body.classList.add('egg-chat-resizing');
      function onMove(moveEvent) {
        var mainWidth = main.getBoundingClientRect().width;
        var maxWidth = Math.max(280, Math.min(560, mainWidth * 0.5));
        var minWidth = Math.min(300, maxWidth);
        var next = Math.max(minWidth, Math.min(maxWidth, startWidth + (moveEvent.clientX - startX)));
        eggChatWidth = Math.round(next);
        chat.style.width = eggChatWidth + 'px';
        chat.style.minWidth = minWidth + 'px';
        if (content) content.style.setProperty('--workspace-chat-offset', (eggChatWidth + 18) + 'px');
      }
      function onUp() {
        handle.classList.remove('is-dragging');
        document.body.classList.remove('egg-chat-resizing');
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
      }
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    });
  }

  function patchWorkspaceLayout() {
    var main = document.querySelector('main.workspace-page');
    if (!main) return;
    var chat = main.querySelector(':scope > .workspace-page__chat');
    var content = main.querySelector(':scope > .workspace-page__content');
    if (!chat) return;
    var handle = chat.querySelector('.egg-chat-resizer');
    if (!handle) {
      handle = document.createElement('button');
      handle.type = 'button';
      handle.className = 'egg-chat-resizer';
      handle.setAttribute('aria-label', '调整聊天框宽度');
      handle.title = '拖动调整工作助手宽度';
      chat.appendChild(handle);
    }
    bindChatResizer(main, chat, handle);
    var collapsed = chat.classList.contains('workspace-page__chat--collapsed');
    if (eggChatWidth && !collapsed) {
      if (chat.style.width !== eggChatWidth + 'px') chat.style.width = eggChatWidth + 'px';
      chat.style.minWidth = Math.min(eggChatWidth, 300) + 'px';
      if (content && content.style.getPropertyValue('--workspace-chat-offset') !== (eggChatWidth + 18) + 'px') {
        content.style.setProperty('--workspace-chat-offset', (eggChatWidth + 18) + 'px');
      }
    }
  }

  var EGG_RAIL_ITEMS = [
    { id: 'create', label: '创建数字人', detail: '上传形象并设定角色', icon: 'plus', action: 'create', emphasis: true },
    { group: '快速进入' },
    { id: 'home', label: '首页', detail: 'EGG 工作台与创作入口', icon: 'home', route: '/homePage' },
    { id: 'humans', label: '我的数字人', detail: '角色管理与专属工作台', icon: 'humans', route: '/digital-humans' },
    { group: '创作空间' },
    { id: 'workspace', label: '默认工作台', detail: '对话、音乐、视频与工具页签', icon: 'workspace', route: '/workspace/default' },
    { id: 'assets', label: '资产', detail: '管理图片、视频与音频素材', icon: 'assets', route: '/asset-center' },
    { id: 'music', label: '词曲库', detail: '发现音乐与创作灵感', icon: 'music', route: '/music' },
    { id: 'tools', label: '工具箱', detail: '浏览全部创作工具', icon: 'tools', route: '/tool-library' },
    { id: 'creator', label: '创作者中心', detail: '创作订单与商业合作', icon: 'creator', route: '/market' },
    { id: 'publish', label: '发行中心', detail: '发布与管理音乐作品', icon: 'publish', route: '/publish' },
    { group: '其他' },
    { id: 'messages', label: '消息', detail: '查看平台通知与互动', icon: 'messages', action: 'messages' }
  ];

  var EGG_RAIL_ICONS = {
    home: '<path d="M3 11 12 3l9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    humans: '<circle cx="9" cy="8" r="3.1"/><path d="M3.5 19c.5-3.3 2.4-5 5.5-5s5 1.7 5.5 5M15.5 5.3a2.9 2.9 0 0 1 0 5.5M16.5 13.8c2.3.4 3.7 2 4 4.8"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    workspace: '<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
    assets: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7"/>',
    music: '<path d="M9 18V5l10-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
    tools: '<path d="M14.7 6.3a4 4 0 0 0-5-5L12 3.6 8.6 7 6.3 4.7a4 4 0 0 0 5 5L3 18l3 3 8.3-8.3a4 4 0 0 0 5-5L17 10l-3.4-3.4 2.3-2.3Z"/>',
    creator: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/>',
    publish: '<path d="m21 3-7.5 18-3.2-7.3L3 10.5 21 3Z"/><path d="M10.3 13.7 21 3"/>',
    messages: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 20h4"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>'
  };

  function eggRailIcon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (EGG_RAIL_ICONS[name] || '') + '</svg>';
  }

  function eggRailActiveId() {
    if (document.documentElement.classList.contains('egg-asset-files-open')) return 'assets';
    var path = location.pathname;
    if (path === '/homePage' || path === '/homePage/') return 'home';
    if (path.indexOf('/digital-humans') === 0) return 'humans';
    if (path.indexOf('/workspace') === 0) return 'workspace';
    if (/asset|library|cover-center|image-center|video-center|music-library/i.test(path)) return 'assets';
    if (path.indexOf('/tool-library') === 0 || path.indexOf('/moreTools') === 0 || path.indexOf('/aiHuman') === 0) return 'tools';
    if (/market|creation-orders|dispatch/i.test(path)) return 'creator';
    if (path.indexOf('/publish') === 0) return 'publish';
    if (path === '/music' || path.indexOf('/music/') === 0 || /digital-singer-voice-library|my-voices/i.test(path)) return 'music';
    return '';
  }

  function injectEggRailStyle() {
    if (document.getElementById('egg-rail-style')) return;
    var style = document.createElement('style');
    style.id = 'egg-rail-style';
    style.textContent =
      'html.egg-prototype .baiyin-sidebar{width:76px!important;min-width:76px!important;max-width:76px!important;flex:0 0 76px!important;background:#090b0d!important;overflow:hidden!important}' +
      'html.egg-prototype .baiyin-sidebar>*{opacity:0!important;pointer-events:none!important;user-select:none!important;visibility:hidden!important}' +
      '.egg-rail{position:fixed;inset:0 auto 0 0;z-index:1500;display:flex;width:76px;flex-direction:column;align-items:center;gap:12px;padding:14px 0 12px;color:#f2f4f1;background:linear-gradient(180deg,#0c0f0e 0%,#090b0d 46%,#080a0c 100%);border-right:1px solid rgba(255,255,255,.075);box-shadow:8px 0 28px rgba(0,0,0,.16);box-sizing:border-box;font-family:"MiSans Egghill","PingFang SC","Microsoft YaHei UI",sans-serif}' +
      '.egg-rail *{box-sizing:border-box}.egg-rail button{font-family:inherit}' +
      '.egg-rail__logo{position:relative;display:grid;place-items:center;width:48px;height:48px;padding:0;color:#eef2ed;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.11);border-radius:15px;cursor:pointer;transition:background .18s ease,border-color .18s ease,box-shadow .18s ease,transform .18s ease}' +
      '.egg-rail__logo:hover,.egg-rail__logo[aria-expanded="true"]{background:rgba(186,255,56,.09);border-color:rgba(186,255,56,.36);box-shadow:0 8px 22px rgba(0,0,0,.28),0 0 0 3px rgba(186,255,56,.045);transform:translateY(-1px)}' +
      '.egg-rail__logo img{display:block;width:32px;height:32px;object-fit:contain;filter:drop-shadow(0 0 8px rgba(255,255,255,.08))}' +
      '.egg-rail__chevron{position:absolute;right:-3px;bottom:-3px;display:grid;place-items:center;width:17px;height:17px;color:#0b1104;font-size:12px;font-weight:800;background:#baff38;border:2px solid #090b0d;border-radius:50%;transition:transform .18s ease}' +
      '.egg-rail__logo[aria-expanded="true"] .egg-rail__chevron{transform:rotate(180deg)}' +
      '.egg-rail__spacer{flex:1 1 auto}.egg-rail__avatar{width:38px;height:38px;padding:0;overflow:hidden;background:#24272b;border:1px solid rgba(255,255,255,.14);border-radius:50%;cursor:pointer;transition:border-color .18s ease,transform .18s ease}.egg-rail__avatar:hover{border-color:rgba(186,255,56,.5);transform:scale(1.04)}.egg-rail__avatar img{display:block;width:100%;height:100%;object-fit:cover}' +
      '.egg-rail__logo:focus-visible,.egg-rail__avatar:focus-visible,.egg-rail-flyout button:focus-visible{outline:2px solid #baff38;outline-offset:2px}' +
      '.egg-rail-flyout{position:fixed;z-index:1601;top:14px;left:70px;width:266px;max-height:calc(100vh - 28px);overflow-y:auto;color:#f3f5f1;background:#141716;border:1px solid rgba(255,255,255,.11);border-radius:18px;box-shadow:0 24px 70px rgba(0,0,0,.58);scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.16) transparent}' +
      '.egg-rail-flyout[hidden],.egg-rail-item[hidden]{display:none!important}.egg-rail-flyout__head{display:flex;align-items:center;gap:10px;padding:15px 15px 12px;border-bottom:1px solid rgba(255,255,255,.07)}' +
      '.egg-rail-flyout__head img{width:32px;height:32px;object-fit:contain}.egg-rail-flyout__head div{display:flex;min-width:0;flex:1;flex-direction:column}.egg-rail-flyout__head strong{font-size:14px;letter-spacing:.08em}.egg-rail-flyout__head small{margin-top:2px;color:rgba(255,255,255,.35);font-size:9px}.egg-rail-flyout__close{display:grid;place-items:center;width:28px;height:28px;padding:0;color:rgba(255,255,255,.55);background:transparent;border:0;border-radius:8px;cursor:pointer}.egg-rail-flyout__close:hover{color:#fff;background:rgba(255,255,255,.07)}.egg-rail-flyout__close svg{width:15px;height:15px}' +
      '.egg-rail-flyout__body{padding:8px}.egg-rail-group-label{padding:9px 9px 5px;color:rgba(255,255,255,.29);font-size:9px;font-weight:650;letter-spacing:.08em}.egg-rail-item{display:grid;grid-template-columns:34px minmax(0,1fr) auto;align-items:center;width:100%;gap:9px;padding:8px;color:rgba(242,244,241,.72);text-align:left;background:transparent;border:0;border-radius:11px;cursor:pointer;transition:color .15s ease,background .15s ease,transform .15s ease}.egg-rail-item:hover{color:#fff;background:rgba(255,255,255,.055);transform:translateX(1px)}.egg-rail-item.is-active{color:#dfffb0;background:rgba(186,255,56,.09)}.egg-rail-item__icon{display:grid;place-items:center;width:34px;height:34px;color:rgba(255,255,255,.58);background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.055);border-radius:10px}.egg-rail-item__icon svg{width:17px;height:17px}.egg-rail-item.is-active .egg-rail-item__icon{color:#baff38;background:rgba(186,255,56,.08);border-color:rgba(186,255,56,.16)}.egg-rail-item__copy{display:flex;min-width:0;flex-direction:column;gap:2px}.egg-rail-item__copy strong{font-size:12px;font-weight:620}.egg-rail-item__copy small{overflow:hidden;color:rgba(255,255,255,.32);font-size:9px;text-overflow:ellipsis;white-space:nowrap}.egg-rail-item__arrow{color:rgba(255,255,255,.22);font-size:15px}.egg-rail-item.is-emphasis{margin-bottom:4px;color:#efffd5;background:rgba(186,255,56,.075);border:1px solid rgba(186,255,56,.16)}.egg-rail-item.is-emphasis .egg-rail-item__icon{color:#0b1104;background:#baff38}.egg-rail-item.is-emphasis small{color:rgba(223,255,176,.52)}' +
      '.egg-rail-flyout__foot{display:flex;align-items:center;gap:9px;margin:0 8px;padding:11px 8px 13px;border-top:1px solid rgba(255,255,255,.07)}.egg-rail-flyout__foot img{width:28px;height:28px;object-fit:cover;border-radius:50%}.egg-rail-flyout__foot div{display:flex;min-width:0;flex-direction:column}.egg-rail-flyout__foot strong{font-size:11px}.egg-rail-flyout__foot small{margin-top:2px;color:rgba(255,255,255,.3);font-size:9px}' +
      'html.egg-soda-fullscreen .egg-rail,html.egg-soda-fullscreen .egg-rail-flyout{display:none!important}' +
      '@media(max-width:720px){html.egg-prototype .baiyin-sidebar{width:64px!important;min-width:64px!important;max-width:64px!important;flex-basis:64px!important}.egg-rail{width:64px}.egg-rail-flyout{left:58px}.egg-rail__logo{width:44px;height:44px}}' +
      'html.egg-prototype:not(.egg-workspace-topnav) .baiyin-sidebar{width:196px!important;min-width:196px!important;max-width:196px!important;flex:0 0 196px!important;background:inherit!important;overflow:visible!important}html.egg-prototype:not(.egg-workspace-topnav) .baiyin-sidebar>*{opacity:1!important;visibility:visible!important;pointer-events:auto!important;user-select:auto!important}.egg-rail{display:none!important}.egg-rail__word{display:none}.egg-rail__spacer{display:none}' +
      'html.egg-workspace-topnav .baiyin-sidebar{width:0!important;min-width:0!important;max-width:0!important;flex:0 0 0!important;border:0!important;overflow:hidden!important}html.egg-workspace-topnav .egg-rail{position:fixed!important;inset:11px auto auto 16px!important;display:flex!important;width:auto!important;height:40px!important;flex-direction:row!important;align-items:center!important;gap:0!important;padding:0!important;background:transparent!important;border:0!important;box-shadow:none!important}html.egg-workspace-topnav .egg-rail__logo{display:flex!important;width:auto!important;height:40px!important;align-items:center!important;gap:7px!important;padding:0 13px 0 8px!important;background:#171a18!important;border:1px solid rgba(255,255,255,.11)!important;border-radius:13px!important}html.egg-workspace-topnav .egg-rail__logo img{width:27px!important;height:27px!important}html.egg-workspace-topnav .egg-rail__word{display:block!important;color:#f2f5ef!important;font-family:"MiSans Egghill","PingFang SC",sans-serif!important;font-size:13px!important;font-weight:800!important;letter-spacing:.08em!important}html.egg-workspace-topnav .egg-rail__chevron{position:static!important;display:grid!important;width:16px!important;height:16px!important;margin-left:1px!important;color:#baff38!important;background:transparent!important;border:0!important;font-size:12px!important}html.egg-workspace-topnav .egg-rail__avatar{display:none!important}html.egg-workspace-topnav .egg-rail-flyout{top:58px!important;left:16px!important;max-height:calc(100vh - 72px)!important}html.egg-workspace-topnav .egg-soda:not(.is-fullscreen){top:58px!important;left:0!important}html.egg-workspace-topnav .egg-soda.is-fullscreen{top:0!important;left:0!important}html.egg-workspace-topnav,html.egg-workspace-topnav body{background:#090b0d!important}html.egg-workspace-topnav main.workspace-page{visibility:hidden!important}html.egg-workspace-topnav body::before{position:fixed;z-index:1450;top:0;right:0;left:0;height:58px;content:\"\";background:#090b0d;border-bottom:1px solid rgba(255,255,255,.06);pointer-events:none}' +
      'html.egg-workspace-sidebar:not(.egg-workspace-rail) .egg-soda:not(.is-fullscreen){top:0!important;left:196px!important}html.egg-workspace-sidebar .egg-rail__expand{display:none!important}html.egg-workspace-rail .baiyin-sidebar{width:0!important;min-width:0!important;max-width:0!important;flex:0 0 0!important;border:0!important;overflow:hidden!important}html.egg-workspace-rail .baiyin-sidebar *{visibility:hidden!important;pointer-events:none!important}html.egg-workspace-rail.egg-prototype .egg-rail{position:fixed!important;inset:0 auto 0 0!important;z-index:1500!important;display:flex!important;width:76px!important;height:100vh!important;flex-direction:column!important;align-items:center!important;gap:12px!important;padding:14px 0 12px!important;background:linear-gradient(180deg,#0c0f0e 0%,#090b0d 46%,#080a0c 100%)!important;border-right:1px solid rgba(255,255,255,.075)!important;box-shadow:8px 0 28px rgba(0,0,0,.16)!important}html.egg-workspace-rail .egg-rail__spacer{display:block!important;flex:1 1 auto!important}html.egg-workspace-rail .egg-rail__logo{display:grid!important;width:48px!important;height:48px!important;padding:0!important}html.egg-workspace-rail .egg-rail__chevron{display:grid!important}html.egg-workspace-rail .egg-rail__avatar{display:block!important}html.egg-workspace-rail .egg-rail__expand{display:grid!important;place-items:center!important;width:40px!important;height:34px!important;padding:0!important;color:#dfffb0!important;background:rgba(186,255,56,.09)!important;border:1px solid rgba(186,255,56,.2)!important;border-radius:11px!important;cursor:pointer!important}html.egg-workspace-rail .egg-rail__expand:hover{color:#101605!important;background:#baff38!important;border-color:#baff38!important}html.egg-workspace-rail .egg-rail__expand svg{width:17px!important;height:17px!important}html.egg-workspace-rail .egg-rail-flyout{top:14px!important;left:70px!important;max-height:calc(100vh - 28px)!important}html.egg-workspace-rail .egg-soda:not(.is-fullscreen){top:0!important;left:76px!important}html.egg-workspace-rail .egg-soda.is-fullscreen{top:0!important;left:0!important}html.egg-workspace-sidebar,html.egg-workspace-sidebar body{background:#090b0d!important}html.egg-workspace-sidebar:not(.egg-workspace-rail) main.workspace-page{visibility:hidden!important}html.egg-prototype .egg-workspace-rail-toggle{position:absolute!important;z-index:4!important;top:23px!important;right:-12px!important;display:grid!important;place-items:center!important;width:28px!important;height:28px!important;padding:0!important;color:rgba(255,255,255,.6)!important;background:rgba(255,255,255,.045)!important;border:1px solid rgba(255,255,255,.09)!important;border-radius:9px!important;cursor:pointer!important;transition:color .16s ease,background .16s ease,border-color .16s ease!important}html.egg-prototype .egg-workspace-rail-toggle:hover{color:#0c1205!important;background:#baff38!important;border-color:#baff38!important}html.egg-prototype .egg-workspace-rail-toggle svg{width:15px!important;height:15px!important}html.egg-prototype .egg-workspace-rail-toggle:focus-visible,html.egg-workspace-rail .egg-rail__expand:focus-visible{outline:2px solid #baff38!important;outline-offset:2px!important}@media(max-width:720px){html.egg-workspace-rail.egg-prototype .egg-rail{width:64px!important}html.egg-workspace-rail .egg-rail-flyout{left:58px!important}html.egg-workspace-rail .egg-soda:not(.is-fullscreen){left:64px!important}}html.egg-workspace-rail .egg-rail__logo{width:46px!important;height:46px!important;background:linear-gradient(145deg,rgba(255,255,255,.075),rgba(255,255,255,.025))!important;border-color:rgba(255,255,255,.13)!important;border-radius:15px!important;box-shadow:inset 0 1px rgba(255,255,255,.06),0 10px 24px rgba(0,0,0,.24)!important}html.egg-workspace-rail .egg-rail__logo img{width:29px!important;height:29px!important}html.egg-workspace-rail .egg-rail__chevron{right:-3px!important;bottom:-3px!important;width:16px!important;height:16px!important;font-size:10px!important;box-shadow:0 0 0 2px #090b0d,0 0 10px rgba(186,255,56,.28)!important}html.egg-workspace-rail .egg-rail__quicknav{display:flex!important;flex-direction:column;align-items:center;width:100%;gap:6px;padding:2px 0 0}html.egg-workspace-rail .egg-rail-nav-item{position:relative;display:grid!important;place-items:center!important;width:42px!important;height:42px!important;padding:0!important;color:rgba(255,255,255,.48)!important;background:transparent!important;border:1px solid transparent!important;border-radius:13px!important;cursor:pointer!important;transition:color .16s ease,background .16s ease,border-color .16s ease,transform .16s ease!important}html.egg-workspace-rail .egg-rail-nav-item:hover{color:#fff!important;background:rgba(255,255,255,.065)!important;border-color:rgba(255,255,255,.075)!important;transform:translateY(-1px)!important}html.egg-workspace-rail .egg-rail-nav-item.is-active{color:#baff38!important;background:linear-gradient(145deg,rgba(186,255,56,.15),rgba(186,255,56,.055))!important;border-color:rgba(186,255,56,.24)!important;box-shadow:inset 0 1px rgba(255,255,255,.055),0 7px 18px rgba(0,0,0,.2)!important}html.egg-workspace-rail .egg-rail-nav-item.is-active::before{position:absolute;top:11px;left:-18px;width:3px;height:20px;content:"";background:#baff38;border-radius:0 999px 999px 0;box-shadow:0 0 10px rgba(186,255,56,.5)}html.egg-workspace-rail .egg-rail-nav-item__icon{display:grid;place-items:center}html.egg-workspace-rail .egg-rail-nav-item__icon svg{display:block;width:19px!important;height:19px!important}html.egg-workspace-rail .egg-rail-nav-item[data-rail-label]:hover::after{position:absolute;z-index:1700;top:50%;left:50px;padding:7px 10px;content:attr(data-rail-label);color:#f4f6f2;font-size:12px;font-weight:600;line-height:1;white-space:nowrap;background:#171a18;border:1px solid rgba(255,255,255,.11);border-radius:9px;box-shadow:0 10px 24px rgba(0,0,0,.42);transform:translateY(-50%);pointer-events:none}html.egg-workspace-rail .egg-rail__expand{width:42px!important;height:36px!important;color:rgba(255,255,255,.68)!important;background:rgba(255,255,255,.04)!important;border:1px solid rgba(255,255,255,.085)!important;border-radius:12px!important;box-shadow:inset 0 1px rgba(255,255,255,.035)!important}html.egg-workspace-rail .egg-rail__avatar{width:36px!important;height:36px!important;border-color:rgba(255,255,255,.16)!important;box-shadow:0 6px 18px rgba(0,0,0,.24)!important}html.egg-workspace-rail + body .egg-rail-flyout{left:82px!important}';
    document.head.appendChild(style);
  }

  function setEggWorkspaceRail(collapsed, restoreFocus) {
    var html = document.documentElement;
    html.classList.remove('egg-workspace-topnav');
    html.classList.add('egg-workspace-sidebar');
    html.classList.toggle('egg-workspace-rail', Boolean(collapsed));
    try { window.localStorage.setItem('egghill-workspace-sidebar-v1', collapsed ? 'collapsed' : 'expanded'); } catch (error) {}
    var rail = document.getElementById('eggRailSidebar');
    var flyout = rail && rail.querySelector('#eggRailFlyout');
    if (flyout) flyout.hidden = true;
    var nativeToggle = document.querySelector('.egg-workspace-rail-toggle');
    if (nativeToggle) {
      nativeToggle.setAttribute('aria-expanded', String(!collapsed));
      nativeToggle.setAttribute('aria-label', collapsed ? '展开导航栏' : '收起导航栏');
      nativeToggle.title = collapsed ? '展开导航栏' : '收起导航栏';
    }
    if (!restoreFocus) return;
    window.requestAnimationFrame(function () {
      var target = collapsed ? document.querySelector('.egg-rail__expand') : document.querySelector('.egg-workspace-rail-toggle');
      if (target) try { target.focus({ preventScroll: true }); } catch (error) { target.focus(); }
    });
  }

  function patchWorkspaceSidebarToggle(sidebar) {
    var workspaceMode = location.pathname.indexOf('/workspace') === 0;
    var existing = sidebar.querySelector('.egg-workspace-rail-toggle');
    if (!workspaceMode) {
      if (existing) existing.remove();
      return;
    }
    var header = sidebar.querySelector('.baiyin-sidebar__header');
    if (!header) return;
    if (!existing) {
      existing = document.createElement('button');
      existing.type = 'button';
      existing.className = 'egg-workspace-rail-toggle';
      existing.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>';
      header.appendChild(existing);
      existing.addEventListener('click', function () { setEggWorkspaceRail(true, true); });
    }
    var collapsed = document.documentElement.classList.contains('egg-workspace-rail');
    existing.setAttribute('aria-expanded', String(!collapsed));
    existing.setAttribute('aria-label', collapsed ? '展开导航栏' : '收起导航栏');
    existing.title = collapsed ? '展开导航栏' : '收起导航栏';
  }

  function ensureEggRailSidebar() {
    injectEggRailStyle();
    var workspaceMode = location.pathname.indexOf('/workspace') === 0;
    var workspaceCollapsed = false;
    if (workspaceMode) { try { workspaceCollapsed = window.localStorage.getItem('egghill-workspace-sidebar-v1') !== 'expanded'; } catch (error) {} }
    document.documentElement.classList.remove('egg-workspace-topnav');
    document.documentElement.classList.toggle('egg-workspace-sidebar', workspaceMode);
    document.documentElement.classList.toggle('egg-workspace-rail', workspaceMode && workspaceCollapsed);
    var rail = document.getElementById('eggRailSidebar');
    var items = EGG_RAIL_ITEMS.map(function (item) {
      if (item.group) return '<div class="egg-rail-group-label">' + escapeEggHtml(item.group) + '</div>';
      return '<button type="button" class="egg-rail-item' + (item.emphasis ? ' is-emphasis' : '') + '" data-rail-item="' + item.id + '">' +
          '<span class="egg-rail-item__icon">' + eggRailIcon(item.icon) + '</span>' +
          '<span class="egg-rail-item__copy"><strong>' + escapeEggHtml(item.label) + '</strong><small>' + escapeEggHtml(item.detail || '') + '</small></span>' +
          '<span class="egg-rail-item__arrow">›</span>' +
        '</button>';
    }).join('');
    var quickIds = ['home', 'humans', 'assets', 'music', 'tools'];
    var quickItems = EGG_RAIL_ITEMS.filter(function (item) { return quickIds.indexOf(item.id) !== -1; }).map(function (item) {
      return '<button type="button" class="egg-rail-nav-item" data-rail-item="' + item.id + '" data-rail-label="' + escapeEggHtml(item.label) + '" aria-label="' + escapeEggHtml(item.label) + '"><span class="egg-rail-nav-item__icon">' + eggRailIcon(item.icon) + '</span></button>';
    }).join('');
    if (!rail) {
      rail = document.createElement('aside');
      rail.id = 'eggRailSidebar';
      rail.className = 'egg-rail';
      rail.setAttribute('aria-label', 'Egghill 导航栏');
      rail.innerHTML = '<button type="button" class="egg-rail__logo" aria-label="打开导航菜单" aria-expanded="false" aria-controls="eggRailFlyout"><img src="/home-content/assets/egghill-mark.png?v=20261217-1" alt=""><span class="egg-rail__word">EGGHILL</span><span class="egg-rail__chevron">⌃</span></button>' +
        '<nav class="egg-rail__quicknav" aria-label="快捷导航">' + quickItems + '</nav>' +
        '<div class="egg-rail__spacer"></div>' +
        '<button type="button" class="egg-rail__expand" aria-label="展开导航栏" title="展开导航栏"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg></button>' +
        '<button type="button" class="egg-rail__avatar" aria-label="打开导航菜单" title="账户与导航"><img src="/home-content/assets/avatar-account.png" alt=""></button>' +
        '<div class="egg-rail-flyout" id="eggRailFlyout" role="dialog" aria-label="主导航菜单" hidden><div class="egg-rail-flyout__head"><img src="/home-content/assets/egghill-mark.png?v=20261217-1" alt=""><div><strong>EGGHILL</strong><small>创作导航</small></div><button type="button" class="egg-rail-flyout__close" data-rail-close aria-label="关闭导航菜单">' + eggRailIcon('close') + '</button></div>' +
          '<div class="egg-rail-flyout__body">' + items + '</div>' +
          '<div class="egg-rail-flyout__foot"><img src="/home-content/assets/avatar-account.png" alt=""><div><strong>程文军</strong><small>本地演示账号</small></div></div></div>';
      document.body.appendChild(rail);
      function setFlyout(open, restoreFocus) {
        var flyout = rail.querySelector('#eggRailFlyout');
        var triggers = rail.querySelectorAll('.egg-rail__logo, .egg-rail__avatar');
        flyout.hidden = !open;
        Array.prototype.forEach.call(triggers, function (trigger) { trigger.setAttribute('aria-expanded', String(open)); });
        if (open) {
          window.requestAnimationFrame(function () {
            var first = flyout.querySelector('[data-rail-item="create"]:not([hidden])') || flyout.querySelector('[data-rail-item]:not([hidden])');
            if (first) first.focus();
          });
        } else if (restoreFocus) {
          window.requestAnimationFrame(function () { rail.querySelector('.egg-rail__logo').focus(); });
        }
      }
      rail.addEventListener('click', function (event) {
        var expandButton = event.target.closest('.egg-rail__expand');
        if (expandButton) { setFlyout(false, false); setEggWorkspaceRail(false, true); return; }
        var trigger = event.target.closest('.egg-rail__logo, .egg-rail__avatar');
        if (trigger) {
          var flyout = rail.querySelector('#eggRailFlyout');
          setFlyout(flyout.hidden, true);
          return;
        }
        if (event.target.closest('[data-rail-close]')) { setFlyout(false, true); return; }
        var itemEl = event.target.closest('[data-rail-item]');
        if (!itemEl) return;
        var item = EGG_RAIL_ITEMS.find(function (entry) { return entry.id === itemEl.getAttribute('data-rail-item'); });
        if (!item) return;
        if (item.action === 'create') {
          setFlyout(false, false);
          openCreateIntro(rail.querySelector('.egg-rail__logo'));
          return;
        }
        if (item.action === 'messages') {
          setFlyout(false, false);
          var nativeItems = document.querySelectorAll('.baiyin-sidebar .baiyin-menu-item');
          Array.prototype.some.call(nativeItems, function (button) {
            if ((button.textContent || '').indexOf('消息') !== -1) { button.click(); return true; }
            return false;
          });
          return;
        }
        setFlyout(false, false);
        if (item.id === 'assets') {
          if (window.EgghillAssetFiles) window.EgghillAssetFiles.open();
          return;
        }
        if (window.EgghillAssetFiles) window.EgghillAssetFiles.close();
        if (location.pathname === item.route) window.scrollTo({ top: 0, behavior: 'smooth' });
        else window.location.href = item.route;
      });
      rail.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && !rail.querySelector('#eggRailFlyout').hidden) { event.preventDefault(); setFlyout(false, true); }
      });
      document.addEventListener('mousedown', function (event) {
        var flyout = rail.querySelector('#eggRailFlyout');
        if (!flyout.hidden && !rail.contains(event.target) && !(event.target.closest && event.target.closest('.egg-create-intro'))) setFlyout(false, false);
      });
      rail._setEggFlyout = setFlyout;
    }
    var railCreateItem = rail.querySelector('[data-rail-item="create"]');
    if (railCreateItem) railCreateItem.hidden = getEggHumans().length > 0;
    var activeId = eggRailActiveId();
    Array.prototype.forEach.call(rail.querySelectorAll('[data-rail-item]'), function (item) {
      var active = item.getAttribute('data-rail-item') === activeId;
      item.classList.toggle('is-active', active);
      if (active) item.setAttribute('aria-current', 'page'); else item.removeAttribute('aria-current');
    });
  }

  var eggAssetHumanFilter = 'all';
  var eggAssetCountsSnapshot = null;

  function injectEggAssetFilterStyle() {
    if (document.getElementById('egg-asset-filter-style')) return;
    var style = document.createElement('style');
    style.id = 'egg-asset-filter-style';
    style.textContent = [
      'html.egg-prototype .egg-asset-filters{flex:0 0 auto;display:grid;gap:7px;margin:0 0 12px;padding:10px 13px;border:1px solid rgba(255,255,255,.08);border-radius:14px;background:linear-gradient(180deg,rgba(16,17,18,.96),rgba(10,11,12,.96));box-shadow:0 12px 32px rgba(0,0,0,.16)}',
      'html.egg-prototype .egg-asset-filters__row{display:flex;align-items:center;gap:10px;min-width:0}',
      'html.egg-prototype .egg-asset-filters__label{flex:0 0 48px;color:#777b77;font-family:inherit;font-size:11px;font-weight:600;line-height:1;letter-spacing:.08em}',
      'html.egg-prototype .egg-asset-filters__chips{display:flex;align-items:center;gap:6px;min-width:0;overflow-x:auto;scrollbar-width:none;padding:1px}',
      'html.egg-prototype .egg-asset-filters__chips::-webkit-scrollbar{display:none}',
      'html.egg-prototype .egg-asset-filter{display:inline-flex;align-items:center;gap:6px;height:29px;flex:none;padding:0 11px;border:1px solid rgba(255,255,255,.11);border-radius:999px;background:rgba(255,255,255,.025);color:#b9bdb8;font-family:inherit;font-size:12px;font-weight:550;line-height:1;white-space:nowrap;cursor:pointer;transition:color .16s ease,background .16s ease,border-color .16s ease,transform .16s ease}',
      'html.egg-prototype .egg-asset-filter:hover{color:#fff;border-color:rgba(255,255,255,.22);background:rgba(255,255,255,.055);transform:translateY(-1px)}',
      'html.egg-prototype .egg-asset-filter.is-active{color:#10130a;border-color:#baff38;background:#baff38;font-weight:700;box-shadow:0 5px 16px rgba(186,255,56,.13)}',
      'html.egg-prototype .egg-asset-filter em{min-width:14px;color:inherit;font-size:11px;font-style:normal;font-variant-numeric:tabular-nums;opacity:.72}',
      'html.egg-prototype .egg-asset-filter svg{width:13px;height:13px;flex:none}',
      'html.egg-prototype .egg-asset-human-tree{display:grid;gap:3px;padding:6px 0 8px}',
      'html.egg-prototype .egg-asset-human-tree__title{padding:4px 9px 5px;color:#666a66;font-size:10px;font-weight:650;letter-spacing:.12em}',
      'html.egg-prototype .egg-asset-human-tree__item{display:grid;grid-template-columns:17px minmax(0,1fr) auto;align-items:center;gap:6px;width:100%;height:32px;padding:0 9px;border:0;border-radius:9px;background:transparent;color:#9ca19c;font-family:inherit;font-size:12px;text-align:left;cursor:pointer;transition:color .15s ease,background .15s ease}',
      'html.egg-prototype .egg-asset-human-tree__item:hover{color:#f3f5f1;background:rgba(255,255,255,.055)}',
      'html.egg-prototype .egg-asset-human-tree__item.is-active{color:#c8ff65;background:rgba(186,255,56,.09);font-weight:650}',
      'html.egg-prototype .egg-asset-human-tree__item svg{width:15px;height:15px}',
      'html.egg-prototype .egg-asset-human-tree__name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      'html.egg-prototype .egg-asset-human-tree__count{color:#666b66;font-size:11px;font-variant-numeric:tabular-nums}',
      'html.egg-prototype .egg-asset-human-tree__item.is-active .egg-asset-human-tree__count{color:#b8e95d}',
      'html.egg-prototype .egg-asset-human-empty{display:grid;justify-items:center;align-content:center;gap:8px;min-height:250px;padding:30px;color:#858b86;text-align:center}',
      'html.egg-prototype .egg-asset-human-empty[hidden]{display:none!important}',
      'html.egg-prototype .egg-asset-human-empty__icon{display:grid;place-items:center;width:48px;height:48px;border:1px solid rgba(186,255,56,.18);border-radius:15px;background:rgba(186,255,56,.07);color:#baff38}',
      'html.egg-prototype .egg-asset-human-empty__icon svg{width:23px;height:23px}',
      'html.egg-prototype .egg-asset-human-empty strong{color:#e9ece7;font-size:14px;font-weight:650}',
      'html.egg-prototype .egg-asset-human-empty p{margin:0;color:#777d78;font-size:12px;line-height:1.6}',
      'html.egg-prototype .egg-asset-human-empty button{height:30px;padding:0 13px;border:1px solid rgba(255,255,255,.14);border-radius:999px;background:rgba(255,255,255,.04);color:#e9ece7;font-size:12px}',
      'html.egg-prototype .egg-asset-human-empty button:hover{border-color:rgba(186,255,56,.5);color:#c8ff65}',
      '@media(max-width:760px){html.egg-prototype .egg-asset-filters{padding:9px 10px}html.egg-prototype .egg-asset-filters__label{flex-basis:44px;font-size:10px}html.egg-prototype .egg-asset-filter{height:27px;padding:0 9px;font-size:11px}}',
      '@media(prefers-reduced-motion:reduce){html.egg-prototype .egg-asset-filter{transition:none!important}}'
    ].join('');
    document.head.appendChild(style);
  }

  function eggAssetFolderIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 7.5h6l2 2H20a1 1 0 0 1 1 1v7.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9a1 1 0 0 1 .5-1.5Z"/><path d="M3.5 10h18"/></svg>';
  }

  function eggAssetTypeFromText(text) {
    var value = String(text || '').trim().toLowerCase();
    if (/音乐|音频|music|audio/.test(value)) return 'music';
    if (/图片|图像|image/.test(value)) return 'image';
    if (/视频|video/.test(value)) return 'video';
    if (/文档|document/.test(value)) return 'document';
    return 'other';
  }

  function eggAssetNativeType() {
    var trigger = document.querySelector('.asset-center-page .cover-filter-select__trigger');
    var text = trigger ? trigger.textContent.trim() : '';
    if (!text || text === '全部类型') return 'all';
    return eggAssetTypeFromText(text);
  }

  function eggAssetTypeOptionLabel(type) {
    return ({ all: '全部类型', music: '音频', image: '图片', video: '视频', document: '文档', other: '其他' })[type] || '全部类型';
  }

  function eggAssetTypeDisplayLabel(type) {
    return ({ music: '音乐', image: '图片', video: '视频', document: '文档', other: '其他' })[type] || '';
  }

  function eggAssetItems(main) {
    var found = main.querySelectorAll('.list-content .table-row:not(.table-row--creating), .list-content .asset-card, .list-content .asset-folder-card');
    return Array.prototype.slice.call(found);
  }

  function eggAssetIsFolder(el) {
    return el.classList.contains('table-row--folder') || el.classList.contains('asset-folder-card');
  }

  function eggAssetItemType(el) {
    if (eggAssetIsFolder(el)) return 'folder';
    var typeCell = el.querySelector('.td.type');
    if (typeCell) return eggAssetTypeFromText(typeCell.textContent);
    var className = String(el.className || '');
    if (/asset-card--music|type-music|music/.test(className)) return 'music';
    if (/asset-card--image|type-image|image/.test(className)) return 'image';
    if (/asset-card--video|type-video|video/.test(className)) return 'video';
    if (/document/.test(className)) return 'document';
    var icon = el.querySelector('.type-icon--music, .type-badge');
    if (icon) return eggAssetTypeFromText(icon.textContent);
    return 'other';
  }

  function eggAssetItemHaystack(el) {
    var bits = [el.textContent || '', el.getAttribute('title') || '', el.getAttribute('aria-label') || ''];
    Array.prototype.forEach.call(el.attributes || [], function (attr) {
      if (/^data-/.test(attr.name)) bits.push(attr.value);
    });
    Array.prototype.forEach.call(el.querySelectorAll('[src],[href],[title],[data-id]'), function (node) {
      bits.push(node.getAttribute('src') || '', node.getAttribute('href') || '', node.getAttribute('title') || '', node.getAttribute('data-id') || '');
    });
    return bits.join(' ').toLocaleLowerCase();
  }

  function eggAssetMatchesHuman(el, human) {
    if (!human || eggAssetIsFolder(el)) return false;
    var haystack = eggAssetItemHaystack(el);
    var keys = [human.id, human.workspaceId, human.name].filter(Boolean);
    return keys.some(function (key) { return haystack.indexOf(String(key).toLocaleLowerCase()) !== -1; });
  }

  function eggAssetCounts(items, humans) {
    var result = { total: 0, types: { music: 0, image: 0, video: 0, document: 0, other: 0 }, humans: {} };
    humans.forEach(function (human) { result.humans[human.id] = 0; });
    items.forEach(function (el) {
      if (eggAssetIsFolder(el)) return;
      var type = eggAssetItemType(el);
      result.total += 1;
      result.types[type] = (result.types[type] || 0) + 1;
      humans.forEach(function (human) { if (eggAssetMatchesHuman(el, human)) result.humans[human.id] += 1; });
    });
    return result;
  }

  function eggAssetSyncHidden(el, hide) {
    if (hide) {
      if (!el.hidden) {
        el.hidden = true;
        el.setAttribute('data-egg-asset-filter-hidden', '1');
      }
    } else if (el.getAttribute('data-egg-asset-filter-hidden') === '1') {
      el.hidden = false;
      el.removeAttribute('data-egg-asset-filter-hidden');
    }
  }

  function eggAssetApplyHumanFilter(main, humans, activeHuman) {
    var items = eggAssetItems(main);
    var visibleFiles = 0;
    items.forEach(function (el) {
      var show = activeHuman === 'all' ? true : eggAssetMatchesHuman(el, activeHuman);
      eggAssetSyncHidden(el, !show);
      if (show && !eggAssetIsFolder(el)) visibleFiles += 1;
    });
    var nativeEmpty = main.querySelector('.list-content > .empty-state');
    if (nativeEmpty) eggAssetSyncHidden(nativeEmpty, activeHuman !== 'all');
    var list = main.querySelector('.list-content');
    if (!list) return;
    var hint = list.querySelector('#eggAssetHumanEmpty');
    if (activeHuman !== 'all' && visibleFiles === 0) {
      if (!hint) {
        hint = document.createElement('div');
        hint.id = 'eggAssetHumanEmpty';
        hint.className = 'egg-asset-human-empty';
        list.appendChild(hint);
      }
      hint.hidden = false;
      var hintSignature = activeHuman.id + '|' + (activeHuman.name || '');
      if (hint.dataset.eggHintSignature !== hintSignature) {
        hint.dataset.eggHintSignature = hintSignature;
        hint.innerHTML = '<span class="egg-asset-human-empty__icon">' + eggAssetFolderIcon() + '</span>' +
          '<strong>「' + escapeEggHtml(activeHuman.name || '数字人') + '」文件夹里还没有文件</strong>' +
          '<p>当前筛选下没有属于这个数字人的文件，可以换一个类型或查看全部文件。</p>' +
          '<button type="button" data-egg-asset-human="all">查看全部文件</button>';
      }
    } else if (hint) {
      hint.hidden = true;
    }
  }

  function eggAssetFilterHtml(humans, counts, activeType) {
    var humanButtons = '<button type="button" class="egg-asset-filter' + (eggAssetHumanFilter === 'all' ? ' is-active' : '') + '" data-egg-asset-human="all" aria-pressed="' + (eggAssetHumanFilter === 'all') + '">全部 <em>' + counts.total + '</em></button>' +
      humans.map(function (human) {
        var active = eggAssetHumanFilter === human.id;
        return '<button type="button" class="egg-asset-filter' + (active ? ' is-active' : '') + '" data-egg-asset-human="' + escapeEggHtml(human.id) + '" aria-pressed="' + active + '" title="打开' + escapeEggHtml(human.name || '数字人') + '的数字人文件夹">' +
          eggAssetFolderIcon() + '<span>' + escapeEggHtml(human.name || '未命名数字人') + '</span><em>' + (counts.humans[human.id] || 0) + '</em>' +
        '</button>';
      }).join('');
    var types = ['music', 'image', 'video', 'document', 'other'];
    var typeButtons = '<button type="button" class="egg-asset-filter' + (activeType === 'all' ? ' is-active' : '') + '" data-egg-asset-type="all" aria-pressed="' + (activeType === 'all') + '">全部 <em>' + counts.total + '</em></button>' +
      types.map(function (type) {
        var active = activeType === type;
        return '<button type="button" class="egg-asset-filter' + (active ? ' is-active' : '') + '" data-egg-asset-type="' + type + '" aria-pressed="' + active + '">' +
          eggAssetTypeDisplayLabel(type) + ' <em>' + (counts.types[type] || 0) + '</em>' +
        '</button>';
      }).join('');
    return '<div class="egg-asset-filters__row"><span class="egg-asset-filters__label">数字人</span><div class="egg-asset-filters__chips" aria-label="按数字人筛选文件">' + humanButtons + '</div></div>' +
      '<div class="egg-asset-filters__row"><span class="egg-asset-filters__label">类型</span><div class="egg-asset-filters__chips" aria-label="按类型筛选文件">' + typeButtons + '</div></div>';
  }

  function eggAssetHumanTreeHtml(humans, counts) {
    if (!humans.length) return '';
    return '<div class="egg-asset-human-tree__title">数字人文件夹</div>' + humans.map(function (human) {
      var active = eggAssetHumanFilter === human.id;
      return '<button type="button" class="egg-asset-human-tree__item' + (active ? ' is-active' : '') + '" data-egg-asset-human="' + escapeEggHtml(human.id) + '" aria-pressed="' + active + '" title="' + escapeEggHtml(human.name || '未命名数字人') + '的数字人文件夹">' +
        eggAssetFolderIcon() + '<span class="egg-asset-human-tree__name">' + escapeEggHtml(human.name || '未命名数字人') + '</span><span class="egg-asset-human-tree__count">' + (counts.humans[human.id] || 0) + '</span>' +
      '</button>';
    }).join('');
  }

  function eggAssetRequestNativeType(type) {
    var label = eggAssetTypeOptionLabel(type);
    var select = document.querySelector('.asset-center-page .cover-filter-select');
    if (!select) return;
    var trigger = select.querySelector('.cover-filter-select__trigger');
    if (!trigger) return;
    if (!select.classList.contains('open')) trigger.click();
    window.setTimeout(function () {
      var options = select.querySelectorAll('.cover-filter-select__option');
      var hit = Array.prototype.find.call(options, function (option) { return option.textContent.trim() === label; });
      if (hit) hit.click();
      window.setTimeout(function () { patchAssetCenter(); }, 30);
    }, 25);
  }

  function eggAssetHandleClick(event) {
    var typeButton = event.target.closest('[data-egg-asset-type]');
    if (typeButton) {
      event.preventDefault();
      eggAssetRequestNativeType(typeButton.getAttribute('data-egg-asset-type'));
      return;
    }
    var humanButton = event.target.closest('[data-egg-asset-human]');
    if (!humanButton) return;
    event.preventDefault();
    var wanted = humanButton.getAttribute('data-egg-asset-human') || 'all';
    eggAssetHumanFilter = wanted;
    patchAssetCenter();
  }

  function bindEggAssetFilesNav() {
    if (window.__eggAssetFilesNavBound) return;
    window.__eggAssetFilesNavBound = true;
    document.addEventListener('click', function (event) {
      if (!event.target.closest || event.target.closest('#eggAssetFiles') || event.target.closest('#eggRailSidebar')) return;
      var link = event.target.closest('a[href]');
      var href = link ? (link.getAttribute('href') || '') : '';
      var actionable = event.target.closest('a, button, .baiyin-menu-item');
      var label = actionable ? String(actionable.innerText || '').trim().split('\n')[0].trim() : '';
      var toFiles = href.indexOf('/asset-center') === 0 || label === '我的文件' || label.indexOf('我的文件') === 0;
      if (!toFiles) return;
      event.preventDefault();
      event.stopPropagation();
      if (window.EgghillAssetFiles) window.EgghillAssetFiles.open();
    }, true);
  }

  function patchAssetCenter() {
    bindEggAssetFilesNav();
    if (window.EgghillAssetFiles) window.EgghillAssetFiles.sync();
    return;
    injectEggAssetFilterStyle();
    if (location.pathname !== '/asset-center' && location.pathname !== '/asset-center/') return;
    if (!window.__eggAssetFilterClickBound) {
      window.__eggAssetFilterClickBound = true;
      document.addEventListener('click', eggAssetHandleClick);
      window.addEventListener('egghill:humans-changed', function () { patchAssetCenter(); });
      window.addEventListener('storage', function () { patchAssetCenter(); });
    }
    var page = document.querySelector('.asset-center-page');
    if (!page) return;
    var main = page.querySelector('.main-container');
    if (!main) return;
    var humans = getEggHumans();
    if (eggAssetHumanFilter !== 'all' && !humans.some(function (human) { return human.id === eggAssetHumanFilter; })) eggAssetHumanFilter = 'all';
    var items = eggAssetItems(main);
    var nativeType = eggAssetNativeType();
    var liveCounts = eggAssetCounts(items, humans);
    if (nativeType === 'all' || !eggAssetCountsSnapshot) eggAssetCountsSnapshot = liveCounts;
    var counts = eggAssetCountsSnapshot;
    var filters = document.getElementById('eggAssetFilters');
    if (!filters) {
      filters = document.createElement('section');
      filters.id = 'eggAssetFilters';
      filters.className = 'egg-asset-filters';
      filters.setAttribute('aria-label', '我的文件筛选');
      page.insertBefore(filters, main);
    }
    var signature = JSON.stringify({ type: nativeType, active: eggAssetHumanFilter, humans: humans.map(function (h) { return [h.id, h.name, counts.humans[h.id] || 0]; }), counts: counts });
    if (filters.dataset.eggSignature !== signature) {
      filters.dataset.eggSignature = signature;
      filters.innerHTML = eggAssetFilterHtml(humans, counts, nativeType);
    }
    var activeHuman = eggAssetHumanFilter === 'all' ? null : humans.find(function (human) { return human.id === eggAssetHumanFilter; });
    eggAssetApplyHumanFilter(main, humans, activeHuman || 'all');
    var panelContent = page.querySelector('.folder-panel-inner .panel-content');
    if (panelContent) {
      var tree = document.getElementById('eggAssetHumanFolders');
      if (!humans.length) {
        if (tree) tree.remove();
      } else {
        if (!tree) {
          tree = document.createElement('div');
          tree.id = 'eggAssetHumanFolders';
          tree.className = 'egg-asset-human-tree';
          var createButton = panelContent.querySelector('.folder-root-create');
          panelContent.insertBefore(tree, createButton || null);
        }
        var treeHtml = eggAssetHumanTreeHtml(humans, counts);
        if (tree.dataset.eggSignature !== treeHtml) {
          tree.dataset.eggSignature = treeHtml;
          tree.innerHTML = treeHtml;
        }
      }
    }
  }

  function patchShell() {
    injectShellStyle();
    ensureEggRailSidebar();
    suppressWechatBindingDialog();
    var sidebar = document.querySelector('.baiyin-sidebar');
    if (sidebar) {
      patchBrand(sidebar);
      patchWorkspaceSidebarToggle(sidebar);
      patchMenuCopy(sidebar);
      patchCreateHuman(sidebar);
      patchToolboxGroup(sidebar);
      patchMyHumansGroup(sidebar);
      patchSidebarOrder(sidebar);
    }
    patchSidebarPopovers();
    patchDigitalHumansPage();
    patchAssetCenter();
    patchWorkspaceLayout();
    if (isHomePage()) {
      document.title = 'Egghill · 智能创作平台';
    } else if (/Mera/i.test(document.title)) {
      document.title = document.title.replace(/MeraAI/gi, 'Egghill').replace(/Mera/g, 'Egghill');
    }
  }

  function findHost() {
    var main = document.querySelector('main.home-page');
    if (!main) return null;
    return main.closest('.z-40') || main.closest('.n-layout-content') || main.parentElement;
  }

  function removeFrame() {
    var frame = document.getElementById(FRAME_ID);
    if (frame) frame.remove();
    var main = document.querySelector('main.home-page');
    if (main) {
      main.style.removeProperty('visibility');
      main.style.removeProperty('pointer-events');
      main.removeAttribute('aria-hidden');
    }
  }

  function ensureFrame() {
    patchShell();
    if (!isHomePage()) {
      removeFrame();
      return;
    }
    var host = findHost();
    if (!host) return;
    var main = document.querySelector('main.home-page');
    var frame = document.getElementById(FRAME_ID);
    if (frame && frame.parentElement === host) return;
    if (frame) frame.remove();
    frame = document.createElement('iframe');
    frame.id = FRAME_ID;
    frame.title = 'Egghill 创作首页';
    frame.src = '/home-content/frame.html?embedded=1&v=20261218-1';
    frame.setAttribute('frameborder', '0');
    Object.assign(frame.style, {
      position: 'absolute',
      inset: '0',
      zIndex: '2000',
      display: 'block',
      width: '100%',
      height: '100%',
      border: '0',
      background: '#0b0b10'
    });
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    if (main) {
      main.style.visibility = 'hidden';
      main.style.pointerEvents = 'none';
      main.setAttribute('aria-hidden', 'true');
    }
    host.appendChild(frame);
  }

  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      ensureFrame();
    });
  }

  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  window.addEventListener('popstate', schedule);
  window.addEventListener('pushState', schedule);
  window.addEventListener('replaceState', schedule);
  window.addEventListener('egghill:humans-changed', schedule);
  window.addEventListener('storage', schedule);
  if (!window.__eggHomeHistoryPatched) {
    window.__eggHomeHistoryPatched = true;
    ['pushState', 'replaceState'].forEach(function (name) {
      var original = history[name];
      history[name] = function () {
        var result = original.apply(this, arguments);
        window.dispatchEvent(new Event(name));
        return result;
      };
    });
  }
  setInterval(ensureFrame, 400);
  schedule();
})();
