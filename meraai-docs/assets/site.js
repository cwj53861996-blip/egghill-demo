(() => {
  const body = document.body
  const modal = document.querySelector('.search-modal')
  const input = modal.querySelector('input')
  const results = modal.querySelector('.search-results')
  const openSearch = () => {
    modal.classList.add('open')
    renderResults('')
    setTimeout(() => input.focus(), 40)
  }
  const closeSearch = () => modal.classList.remove('open')
  const renderResults = query => {
    const q = query.trim().toLowerCase()
    const matches = window.DOCS_SEARCH.filter(x => !q || `${x.title} ${x.group} ${x.text || ''}`.toLowerCase().includes(q)).slice(0, 12)
    const snippet = item => {
      const content = item.text || ''
      if (!content) return ''
      const index = q ? content.toLowerCase().indexOf(q) : 0
      const start = Math.max(0, index < 0 ? 0 : index - 34)
      return `${start ? '…' : ''}${content.slice(start, start + 92)}${start + 92 < content.length ? '…' : ''}`
    }
    results.innerHTML = matches.length ? matches.map(x => `<a href="${x.href}"><span><strong>${x.title}</strong><em>${snippet(x)}</em></span><small>${x.group}</small></a>`).join('') : '<p>没有找到相关文档</p>'
  }
  document.querySelector('.search-trigger').addEventListener('click', openSearch)
  input.addEventListener('input', () => renderResults(input.value))
  modal.addEventListener('click', event => { if (event.target === modal) closeSearch() })
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); openSearch() }
    if (event.key === 'Escape') {
      closeSearch()
      closeQr()
      if (location.hash === '#customer-qr' || location.hash === '#community-qr') history.replaceState(null, '', location.pathname + location.search)
      body.classList.remove('nav-open')
    }
  })
  const closeDrawer = () => { body.classList.remove('drawer-open'); body.classList.remove('nav-open') }
  document.querySelector('.menu-btn').addEventListener('click', () => {
    if (window.matchMedia('(max-width: 820px)').matches) body.classList.add('drawer-open')
    else if (window.matchMedia('(max-width: 1320px)').matches) body.classList.toggle('nav-open')
    else body.classList.toggle('sidebar-collapsed')
  })
  document.querySelector('.drawer-close').addEventListener('click', closeDrawer)
  document.querySelector('.drawer-backdrop').addEventListener('click', closeDrawer)
  document.querySelector('.sidebar-mask').addEventListener('click', closeDrawer)
  document.querySelectorAll('.nav-heading').forEach(button => button.addEventListener('click', () => button.parentElement.classList.toggle('collapsed')))
  document.querySelectorAll('.sidebar, .drawer-scroll').forEach(scroller => {
    const scrollKey = scroller.classList.contains('sidebar') ? 'mera-docs-sidebar-scroll' : 'mera-docs-drawer-scroll'
    const savedScroll = Number(sessionStorage.getItem(scrollKey) || 0)
    if (savedScroll) scroller.scrollTop = savedScroll
    let scrollTimer
    scroller.addEventListener('scroll', () => {
      sessionStorage.setItem(scrollKey, String(scroller.scrollTop))
      scroller.classList.add('is-scrolling')
      clearTimeout(scrollTimer)
      scrollTimer = setTimeout(() => scroller.classList.remove('is-scrolling'), 700)
    }, { passive: true })
  })
  const tocLinks = [...document.querySelectorAll('.page-toc a')]
  const tocTargets = tocLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean)
  if (tocTargets.length) {
    const syncToc = () => {
      let active = tocTargets[0]
      tocTargets.forEach(target => { if (target.getBoundingClientRect().top <= 150) active = target })
      tocLinks.forEach(link => link.classList.toggle('active', link.hash === `#${active.id}`))
    }
    window.addEventListener('scroll', syncToc, { passive: true })
    syncToc()
  }
  document.querySelector('.theme-toggle').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    localStorage.setItem('mera-docs-theme', next)
  })
  const language = document.querySelector('.language')
  document.querySelector('.language-trigger').addEventListener('click', event => {
    event.stopPropagation()
    language.classList.toggle('open')
  })
  document.addEventListener('click', () => language.classList.remove('open'))

  const qrModal = document.querySelector('.qr-modal')
  const qrContent = {
    customer: {
      title: '联系官方客服',
      description: '使用微信扫一扫，添加 EGGHILL 官方客服',
      tip: '扫码后即可获得产品咨询与使用支持',
      image: 'assets/customer-service-qr.png',
      alt: 'EGGHILL 官方客服二维码',
    },
    community: {
      title: '加入微信社群',
      description: '使用微信扫一扫，加入 EGGHILL 创作者社群',
      tip: '与创作者交流经验，及时了解产品动态',
      image: 'assets/community-qr.png',
      alt: 'EGGHILL 微信社群二维码',
    },
  }
  function closeQr() {
    if (!qrModal) return
    qrModal.classList.remove('open')
    qrModal.setAttribute('aria-hidden', 'true')
    body.classList.remove('modal-open')
  }
  if (qrModal) {
    const title = qrModal.querySelector('#qr-title')
    const description = qrModal.querySelector('.qr-description')
    const tip = qrModal.querySelector('.qr-tip')
    const image = qrModal.querySelector('.qr-frame img')
    document.querySelectorAll('[data-qr]').forEach(button => button.addEventListener('click', () => {
      const item = qrContent[button.dataset.qr]
      title.textContent = item.title
      description.textContent = item.description
      tip.textContent = item.tip
      image.src = item.image
      image.alt = item.alt
      qrModal.classList.add('open')
      qrModal.setAttribute('aria-hidden', 'false')
      body.classList.add('modal-open')
      qrModal.querySelector('.qr-close').focus()
    }))
    qrModal.querySelector('.qr-close').addEventListener('click', closeQr)
    qrModal.addEventListener('click', event => { if (event.target === qrModal) closeQr() })
  }
})()
