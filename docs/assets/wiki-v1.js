// The groups of the side menu fold: the one of the current page is open, and the others as they were left in this tab.
// Without JavaScript they are all open. It runs before the position of the menu is restored (below).
;(function () {
  const KEY = 'oversight-wiki-side-menu-open'
  let open = {}
  try { open = JSON.parse(sessionStorage.getItem(KEY) || '{}') } catch (e) { /* no storage: nothing kept */ }
  document.querySelectorAll('.wy-menu-vertical > p.caption').forEach((caption, index) => {
    const list = caption.nextElementSibling
    const text = caption.querySelector('.caption-text')
    if (!list || list.tagName !== 'UL' || !text) return
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'menu-group'
    button.append(...caption.childNodes)
    caption.append(button)
    const show = (value) => {
      list.hidden = !value
      button.setAttribute('aria-expanded', String(value))
    }
    show(list.classList.contains('current') || open[index] === true)
    button.addEventListener('click', () => {
      open[index] = list.hidden
      show(list.hidden)
      try { sessionStorage.setItem(KEY, JSON.stringify(open)) } catch (e) { /* no storage */ }
    })
  })
})()

// The sections of the current page are open: its link and every parent are marked current.
;(function () {
    const links = document.querySelectorAll('.wy-menu-vertical a.reference.internal, .wy-menu-vertical a');
    const here = location.pathname.replace(/\/index\.html?$/, '/');
    let activeLi = null;
  
    links.forEach(a => {
      const href = a.getAttribute('href') || '';
      // compared as "folder/", not as "folder/index.html"
      const norm = href.replace(/\/index\.html?$/, '/');
      if (norm && (norm === here || (norm !== '#' && here.endsWith(norm)))) {
        const li = a.closest('li');
        if (li) {
          li.classList.add('current');
          activeLi = li;
          // its parents are marked too, so that they are unfolded
          let p = li.parentElement;
          while (p) {
            const pli = p.closest('li');
            if (!pli) break;
            pli.classList.add('current');
            p = pli.parentElement;
          }
        }
      }
    });
})()

// The side menu stays where it was: the theme scrolled it on every page (scrollIntoView of the current link) and
// moved it with the page while reading (its "sticky" navigation). Its position is kept per tab, and the current page
// is brought into view only when it is out of sight.
;(function () {
  const KEY = 'oversight-wiki-side-menu-scroll'
  const nav = window.SphinxRtdTheme && window.SphinxRtdTheme.Navigation
  if (nav) {
    // the menu doesn't follow the scroll of the page
    nav.onScroll = function () { this.winScroll = false }
    // the current page is marked and its sections opened, without scrolling the menu
    const reset = nav.reset
    nav.reset = function () {
      const scrollIntoView = Element.prototype.scrollIntoView
      Element.prototype.scrollIntoView = function () {}
      try { return reset.apply(this, arguments) } finally { Element.prototype.scrollIntoView = scrollIntoView }
    }
  }
  const sidebar = () => document.querySelector('.wy-side-scroll')
  const save = () => {
    const el = sidebar()
    if (!el) return
    try { sessionStorage.setItem(KEY, String(el.scrollTop)) } catch (e) { /* no storage: nothing kept */ }
  }
  const restore = () => {
    const el = sidebar()
    if (!el) return
    let saved = null
    try { saved = sessionStorage.getItem(KEY) } catch (e) { /* no storage */ }
    if (saved !== null) el.scrollTop = +saved
    // the current page, in view only if it is out of sight
    // the link of the page itself: the deepest one marked current
    const marked = el.querySelectorAll('.wy-menu-vertical a.current, .wy-menu-vertical li.current > a:not([href^="#"])')
    const current = marked.length ? marked[marked.length - 1] : null
    if (current) {
      const box = el.getBoundingClientRect()
      const link = current.getBoundingClientRect()
      if (link.top < box.top || link.bottom > box.bottom) el.scrollTop += link.top - box.top - box.height / 3
    }
  }
  document.addEventListener('click', (event) => { if (event.target.closest && event.target.closest('.wy-menu-vertical a')) save() })
  window.addEventListener('pagehide', save)
  // after the theme has marked the current page (jQuery ready)
  if (document.readyState === 'complete') restore()
  else window.addEventListener('load', restore)
})()
