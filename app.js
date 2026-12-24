/* ==========================================================================
   CIE 9701 · AS Organic Chemistry — page behaviour
   Plain, dependency-free script. Works from file:// (no modules, no fetch).
   ========================================================================== */
(function () {
  'use strict';

  var THEME_KEY = 'ochem-theme';
  var SPY_RATIO = 0.75;
  var MOBILE_QUERY = '(max-width: 860px)';

  var root = document.documentElement;
  var chaptersRoot = document.getElementById('chapters');
  if (!chaptersRoot) return;

  var tocEl = document.getElementById('toc');
  var sidebarEl = document.getElementById('sidebar');
  var mainEl = document.getElementById('main');
  var menuToggle = document.getElementById('menu-toggle');
  var drawerClose = document.getElementById('drawer-close');
  var backdropEl = document.getElementById('sidebar-backdrop');
  var themeToggle = document.getElementById('theme-toggle');
  var metaThemeColor = document.getElementById('meta-theme-color');

  var themeQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var mobileQuery = window.matchMedia ? window.matchMedia(MOBILE_QUERY) : null;

  function reduceMotion() {
    return !!(motionQuery && motionQuery.matches);
  }

  function isMobileViewport() {
    return mobileQuery ? mobileQuery.matches : window.innerWidth <= 860;
  }

  /* ------------------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------------------ */

  function textOf(value) {
    return value == null ? '' : String(value);
  }

  function escapeHtml(value) {
    return textOf(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------------------
     Theme: white / black. The early inline script has already set data-theme
     before first paint; here we keep the button and localStorage in sync.
     ------------------------------------------------------------------------ */

  var currentTheme = 'light';
  var themeIsExplicit = false;

  function readStoredTheme() {
    try {
      var value = window.localStorage.getItem(THEME_KEY);
      return value === 'dark' || value === 'light' ? value : null;
    } catch (error) {
      return null;
    }
  }

  function systemTheme() {
    return themeQuery && themeQuery.matches ? 'dark' : 'light';
  }

  function setTheme(theme, animate) {
    if (theme !== 'dark' && theme !== 'light') theme = 'light';
    /* Theme changes are applied instantly: no colour transition is run. */
    root.classList.add('theme-switching');
    root.setAttribute('data-theme', theme);
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        root.classList.remove('theme-switching');
      });
    });
    currentTheme = theme;
    if (themeToggle) {
      var dark = theme === 'dark';
      themeToggle.setAttribute('aria-pressed', dark ? 'true' : 'false');
      themeToggle.setAttribute('title', dark ? 'Switch to white theme' : 'Switch to black theme');
    }
    if (metaThemeColor) {
    metaThemeColor.setAttribute('content', theme === 'dark' ? '#06090f' : '#ffffff');
    }
  }

  function initTheme() {
    var stored = readStoredTheme();
    themeIsExplicit = stored !== null;
    var theme = stored;
    if (!theme) {
      var attr = root.getAttribute('data-theme');
      theme = attr === 'dark' || attr === 'light' ? attr : systemTheme();
    }
    setTheme(theme, false);
  }

  initTheme();

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = currentTheme === 'dark' ? 'light' : 'dark';
      themeIsExplicit = true;
      setTheme(next, true);
      try { window.localStorage.setItem(THEME_KEY, next); } catch (error) { /* storage unavailable */ }
    });
  }

  function onSystemThemeChange(event) {
    if (themeIsExplicit) return;
    setTheme(event.matches ? 'dark' : 'light', true);
  }

  if (themeQuery) {
    if (typeof themeQuery.addEventListener === 'function') {
      themeQuery.addEventListener('change', onSystemThemeChange);
    } else if (typeof themeQuery.addListener === 'function') {
      themeQuery.addListener(onSystemThemeChange);
    }
  }

  /* Keep tabs in step when another tab changes the saved preference. */
  window.addEventListener('storage', function (event) {
    if (event.key !== THEME_KEY) return;
    if (event.newValue === 'dark' || event.newValue === 'light') {
      themeIsExplicit = true;
      setTheme(event.newValue, true);
    } else if (event.newValue === null) {
      themeIsExplicit = false;
      setTheme(systemTheme(), true);
    }
  });

  /* ------------------------------------------------------------------------
     Chapters: normalise the data contract and render the page.
     Contract: window.OCHEM.chapters = [{ id, number, title, sections: [...] }]
     ------------------------------------------------------------------------ */

  var ochem = window.OCHEM && typeof window.OCHEM === 'object' ? window.OCHEM : {};
  var svgMap = ochem.svg && typeof ochem.svg === 'object' ? ochem.svg : {};

  function missingDiagram(key) {
    return '<div class="diagram-missing">Diagram unavailable: <code>' + escapeHtml(key) + '</code></div>';
  }

  function resolveDiagrams(html) {
    if (typeof html !== 'string') return '';
    return html.replace(/\{\{\s*svg\s*:\s*([A-Za-z0-9_.-]+)\s*\}\}/g, function (match, key) {
      if (Object.prototype.hasOwnProperty.call(svgMap, key)) {
        var svg = svgMap[key];
        if (typeof svg === 'string' && svg.replace(/\s/g, '') !== '') return svg;
      }
      return missingDiagram(key);
    });
  }

  function normalizeChapters(raw) {
    var list = [];
    if (!Array.isArray(raw)) return list;
    for (var i = 0; i < raw.length; i++) {
      var chapter = raw[i];
      if (!chapter || typeof chapter !== 'object') continue;
      var number = chapter.number == null || chapter.number === '' ? String(i + 1) : String(chapter.number);
      var title = textOf(chapter.title).trim() || ('Chapter ' + number);
      var rawSections = Array.isArray(chapter.sections) ? chapter.sections : [];
      var sections = [];
      for (var j = 0; j < rawSections.length; j++) {
        var section = rawSections[j];
        if (!section || typeof section !== 'object') continue;
        sections.push({
          id: textOf(section.id) || ('section-' + (j + 1)),
          title: textOf(section.title).trim() || ('Section ' + (j + 1)),
          html: resolveDiagrams(section.html)
        });
      }
      list.push({
        id: textOf(chapter.id) || ('chapter-' + (i + 1)),
        number: number,
        title: title,
        sections: sections
      });
    }
    return list;
  }

  var chapters = normalizeChapters(ochem.chapters);

  function displayNumber(chapter) {
    var text = String(chapter.number);
    if (/^\d+$/.test(text) && text.length < 2) text = '0' + text;
    return text;
  }

  var CHEVRON_SVG = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 6l6 6-6 6"/></svg>';

  function buildContent() {
    var out = '';
    for (var i = 0; i < chapters.length; i++) {
      var chapter = chapters[i];
      out += '<section class="chapter" id="chapter-' + i + '" data-chapter-index="' + i + '" data-chapter-id="' + escapeHtml(chapter.id) + '" aria-labelledby="chapter-' + i + '-title">';
      out += '<header class="chapter-head">';
      out += '<p class="chapter-number">Chapter ' + escapeHtml(displayNumber(chapter)) + '</p>';
      out += '<h2 id="chapter-' + i + '-title">' + escapeHtml(chapter.title) + '</h2>';
      out += '</header>';
      for (var j = 0; j < chapter.sections.length; j++) {
        var section = chapter.sections[j];
        out += '<section class="section" id="chapter-' + i + '-section-' + j + '" data-section-index="' + j + '" data-section-id="' + escapeHtml(section.id) + '">';
        out += '<h3 class="section-title">' + escapeHtml(section.title) + '</h3>';
        out += '<div class="section-body">' + section.html + '</div>';
        out += '</section>';
      }
      out += '</section>';
    }
    return out;
  }

  function buildToc() {
    var out = '';
    for (var i = 0; i < chapters.length; i++) {
      var chapter = chapters[i];
      out += '<li class="toc-item">';
      out += '<button class="toc-chapter" type="button" data-chapter-index="' + i + '" aria-expanded="false" aria-controls="toc-panel-' + i + '">';
      out += '<span class="toc-num" aria-hidden="true">' + escapeHtml(displayNumber(chapter)) + '</span>';
      out += '<span class="toc-chapter-title">' + escapeHtml(chapter.title) + '</span>';
      out += '<span class="toc-chevron" aria-hidden="true">' + CHEVRON_SVG + '</span>';
      out += '</button>';
      out += '<div class="toc-panel" id="toc-panel-' + i + '" aria-hidden="true" inert>';
      out += '<div class="toc-panel-inner">';
      if (chapter.sections.length) {
        out += '<ol class="toc-sections">';
        for (var j = 0; j < chapter.sections.length; j++) {
          out += '<li><button class="toc-section" type="button" data-chapter-index="' + i + '" data-section-index="' + j + '">' + escapeHtml(chapter.sections[j].title) + '</button></li>';
        }
        out += '</ol>';
      }
      out += '</div></div></li>';
    }
    return out;
  }

  function wrapTables(scope) {
    var tables = scope.querySelectorAll('table');
    for (var i = 0; i < tables.length; i++) {
      var table = tables[i];
      if (table.parentElement && table.parentElement.classList.contains('table-scroll')) continue;
      var wrapper = document.createElement('div');
      wrapper.className = 'table-scroll';
      wrapper.tabIndex = 0;
      wrapper.setAttribute('role', 'region');
      var caption = table.querySelector('caption');
      var label = caption ? caption.textContent.replace(/\s+/g, ' ').trim() : '';
      wrapper.setAttribute('aria-label', label || 'Data table');
      if (table.parentNode) {
        table.parentNode.insertBefore(wrapper, table);
        wrapper.appendChild(table);
      }
    }
  }

  var chapterEls = [];
  var headingEls = [];
  var sectionEls = [];

  if (chapters.length) {
    chaptersRoot.innerHTML = buildContent();
    wrapTables(chaptersRoot);
    for (var ci = 0; ci < chapters.length; ci++) {
      chapterEls.push(document.getElementById('chapter-' + ci));
      headingEls.push(document.getElementById('chapter-' + ci + '-title'));
      var secs = [];
      for (var si = 0; si < chapters[ci].sections.length; si++) {
        secs.push(document.getElementById('chapter-' + ci + '-section-' + si));
      }
      sectionEls.push(secs);
    }
    if (tocEl) tocEl.innerHTML = buildToc();
  } else {
    chaptersRoot.innerHTML = '<div class="empty-state">' +
      '<p class="empty-state-kicker">CIE 9701 · AS Organic Chemistry</p>' +
      '<h2 class="empty-state-title">Revision notes, chapter by chapter.</h2>' +
      '<p>No chapters have loaded yet. Check that the chapter scripts sit next to <code>index.html</code>, then reload the page.</p>' +
      '</div>';
    if (tocEl) tocEl.innerHTML = '<li class="toc-empty">No chapters loaded yet.</li>';
  }

  /* ------------------------------------------------------------------------
     Landing page (before chapter 1): stats and chapter jump cards are built
     from the loaded data, so the numbers can never drift from the content.
     ------------------------------------------------------------------------ */

  function buildLanding() {
    var statsEl = document.getElementById('landing-stats');
    var indexEl = document.getElementById('landing-index');
    if (!statsEl && !indexEl) return;
    var sections = 0;
    var diagrams = 0;
    var tables = 0;
    for (var i = 0; i < chapters.length; i++) {
      sections += chapters[i].sections.length;
      for (var j = 0; j < chapters[i].sections.length; j++) {
        var html = chapters[i].sections[j].html;
        diagrams += (html.match(/<svg\b/g) || []).length;
        tables += (html.match(/<table\b/g) || []).length;
      }
    }
    if (statsEl) {
      var stats = [
        [chapters.length, 'chapters'],
        [sections, 'sections'],
        [diagrams, 'mechanism diagrams'],
        [tables, 'tables']
      ];
      var out = '';
      for (var s = 0; s < stats.length; s++) {
        out += '<li class="landing-stat"><span class="landing-stat-value">' + escapeHtml(stats[s][0]) +
          '</span><span class="landing-stat-label">' + escapeHtml(stats[s][1]) + '</span></li>';
      }
      statsEl.innerHTML = out;
    }
    if (indexEl) {
      var cards = '';
      for (var c = 0; c < chapters.length; c++) {
        cards += '<button class="landing-card" type="button" data-chapter-index="' + c + '">' +
          '<span class="landing-card-num" aria-hidden="true">' + escapeHtml(displayNumber(chapters[c])) + '</span>' +
          '<span class="landing-card-title">' + escapeHtml(chapters[c].title) + '</span>' +
          '<span class="landing-card-count" aria-hidden="true">' + chapters[c].sections.length + ' sections</span>' +
          '</button>';
      }
      indexEl.innerHTML = cards;
    }
  }

  buildLanding();

  var landingIndex = document.getElementById('landing-index');
  if (landingIndex) {
    landingIndex.addEventListener('click', function (event) {
      var target = event.target;
      if (!target || typeof target.closest !== 'function') return;
      var card = target.closest('.landing-card');
      if (!card || !landingIndex.contains(card)) return;
      var index = Number(card.getAttribute('data-chapter-index'));
      if (!isNaN(index)) goToChapter(index);
    });
  }

  var chapterButtons = tocEl ? Array.prototype.slice.call(tocEl.querySelectorAll('.toc-chapter')) : [];
  var tocItems = tocEl ? Array.prototype.slice.call(tocEl.querySelectorAll('.toc-item')) : [];
  var panels = tocEl ? Array.prototype.slice.call(tocEl.querySelectorAll('.toc-panel')) : [];

  /* ------------------------------------------------------------------------
     Mobile drawer (<= 860px): off-canvas sidebar, backdrop, scroll lock.
     ------------------------------------------------------------------------ */

  var drawerOpen = false;

  /* ------------------------------------------------------------------------
     Desktop sidebar collapse (>= 861px). The sidebar slides out on its own
     and the reading column takes the width. The choice is remembered.
     ------------------------------------------------------------------------ */

  var SIDEBAR_KEY = 'ochem-sidebar-collapsed';
  var sidebarCollapse = document.getElementById('sidebar-collapse');
  var sidebarReopen = document.getElementById('sidebar-reopen');
  var sidebarCollapsed = false;

  function readSidebarState() {
    try {
      return window.localStorage.getItem(SIDEBAR_KEY) === '1';
    } catch (error) {
      return false;
    }
  }

  function setSidebarCollapsed(collapsed, persist) {
    sidebarCollapsed = !!collapsed;
    root.classList.toggle('sidebar-collapsed', sidebarCollapsed);
    if (sidebarCollapse) sidebarCollapse.setAttribute('aria-expanded', sidebarCollapsed ? 'false' : 'true');
    if (sidebarReopen) {
      sidebarReopen.hidden = !sidebarCollapsed;
      sidebarReopen.setAttribute('aria-expanded', sidebarCollapsed ? 'true' : 'false');
    }
    if (persist) {
      try { window.localStorage.setItem(SIDEBAR_KEY, sidebarCollapsed ? '1' : '0'); } catch (error) { /* storage unavailable */ }
    }
    /* Widths change, so chapter offsets must be re-measured once the
       transition has settled (and once more immediately, for reduced motion). */
    scheduleMeasure();
    window.setTimeout(scheduleMeasure, 380);
  }

  function initSidebarCollapse() {
    setSidebarCollapsed(readSidebarState(), false);
  }

  if (sidebarCollapse) {
    sidebarCollapse.addEventListener('click', function () {
      setSidebarCollapsed(true, true);
      if (sidebarReopen) focusWithoutScroll(sidebarReopen);
    });
  }
  if (sidebarReopen) {
    sidebarReopen.addEventListener('click', function () {
      setSidebarCollapsed(false, true);
      if (sidebarCollapse) focusWithoutScroll(sidebarCollapse);
    });
  }

  function focusWithoutScroll(el) {
    if (!el || typeof el.focus !== 'function') return;
    try {
      el.focus({ preventScroll: true });
    } catch (error) {
      try { el.focus(); } catch (error2) { /* nothing else to try */ }
    }
  }

  function syncSidebarInert() {
    if (!sidebarEl) return;
    sidebarEl.inert = isMobileViewport() && !drawerOpen;
  }

  function setMenuState(open) {
    if (!menuToggle) return;
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', open ? 'Close contents' : 'Open contents');
  }

  function openDrawer() {
    if (drawerOpen || !isMobileViewport()) return;
    drawerOpen = true;
    root.classList.add('drawer-open');
    setMenuState(true);
    if (backdropEl) backdropEl.setAttribute('aria-hidden', 'false');
    if (sidebarEl) sidebarEl.inert = false;
    if (mainEl) mainEl.inert = true;
    focusWithoutScroll(drawerClose || menuToggle);
  }

  function closeDrawer(options) {
    if (!drawerOpen) return;
    var restoreFocus = !options || options.restoreFocus !== false;
    drawerOpen = false;
    root.classList.remove('drawer-open');
    setMenuState(false);
    if (backdropEl) backdropEl.setAttribute('aria-hidden', 'true');
    if (mainEl) mainEl.inert = false;
    syncSidebarInert();
    if (restoreFocus) focusWithoutScroll(menuToggle);
  }

  function handleViewportModeChange() {
    if (drawerOpen && !isMobileViewport()) closeDrawer({ restoreFocus: false });
    syncSidebarInert();
    if (mainEl && !drawerOpen) mainEl.inert = false;
    scheduleMeasure();
  }

  syncSidebarInert();
  initSidebarCollapse();

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      if (drawerOpen) closeDrawer(); else openDrawer();
    });
  }
  if (drawerClose) drawerClose.addEventListener('click', function () { closeDrawer(); });
  if (backdropEl) backdropEl.addEventListener('click', function () { closeDrawer(); });

  if (mobileQuery) {
    if (typeof mobileQuery.addEventListener === 'function') {
      mobileQuery.addEventListener('change', handleViewportModeChange);
    } else if (typeof mobileQuery.addListener === 'function') {
      mobileQuery.addListener(handleViewportModeChange);
    }
  }

  function getDrawerFocusables() {
    if (!sidebarEl) return [];
    var all = sidebarEl.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])');
    var out = [];
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (el.closest && el.closest('[inert]')) continue;
      if (el.getClientRects().length === 0) continue;
      out.push(el);
    }
    return out;
  }

  document.addEventListener('keydown', function (event) {
    if (!drawerOpen) return;
    if (event.key === 'Escape' || event.key === 'Esc') {
      event.preventDefault();
      closeDrawer();
      return;
    }
    if (event.key !== 'Tab') return;
    if (!sidebarEl) return;
    var focusables = getDrawerFocusables();
    if (!focusables.length) { event.preventDefault(); return; }
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    var active = document.activeElement;
    if (event.shiftKey) {
      if (active === first || !sidebarEl.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last || !sidebarEl.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  });

  /* ------------------------------------------------------------------------
     Scroll spy. Chapter offsets are measured only on load / resize / content
     changes; the passive scroll listener only reads scrollY inside a rAF.
     activeChapter = last chapter whose heading top < 0.75 * viewport height.
     ------------------------------------------------------------------------ */

  var tops = [];
  var viewportHeight = window.innerHeight || 0;
  var activeIndex = -2;
  var expandedIndex = -2;
  var measureFrame = 0;
  var scrollFrame = 0;
  var resizeTimer = 0;
  var spySuspended = false;
  var spyUnlockTimer = 0;

  function measure() {
    var y = window.scrollY || window.pageYOffset || 0;
    viewportHeight = window.innerHeight || document.documentElement.clientHeight || 0;
    tops = [];
    for (var i = 0; i < headingEls.length; i++) {
      var heading = headingEls[i];
      tops.push(heading ? heading.getBoundingClientRect().top + y : Infinity);
    }
  }

  function computeActiveIndex() {
    var line = (window.scrollY || window.pageYOffset || 0) + viewportHeight * SPY_RATIO;
    var index = -1;
    for (var i = 0; i < tops.length; i++) {
      if (tops[i] < line) index = i;
    }
    return index;
  }

  function applyExpanded(index) {
    if (index === expandedIndex) return;
    for (var i = 0; i < panels.length; i++) {
      var open = i === index;
      panels[i].classList.toggle('is-open', open);
      if (open) {
        panels[i].removeAttribute('inert');
        panels[i].removeAttribute('aria-hidden');
      } else {
        panels[i].setAttribute('inert', '');
        panels[i].setAttribute('aria-hidden', 'true');
      }
      if (chapterButtons[i]) chapterButtons[i].setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    expandedIndex = index;
  }

  function applyActive(index) {
    activeIndex = index;
    for (var i = 0; i < tocItems.length; i++) {
      var isActive = i === index;
      tocItems[i].classList.toggle('is-active', isActive);
      if (chapterButtons[i]) {
        if (isActive) chapterButtons[i].setAttribute('aria-current', 'true');
        else chapterButtons[i].removeAttribute('aria-current');
      }
    }
    applyExpanded(index);
  }

  function syncActiveFromScroll() {
    var next = computeActiveIndex();
    if (next !== activeIndex) applyActive(next);
  }

  function scheduleMeasure() {
    if (measureFrame) return;
    measureFrame = window.requestAnimationFrame(function () {
      measureFrame = 0;
      measure();
      if (!spySuspended) syncActiveFromScroll();
    });
  }

  function resumeSpy() {
    spyUnlockTimer = 0;
    if (!spySuspended) return;
    spySuspended = false;
    syncActiveFromScroll();
  }

  function suspendSpy(ms) {
    spySuspended = true;
    window.clearTimeout(spyUnlockTimer);
    spyUnlockTimer = window.setTimeout(resumeSpy, ms);
  }

  function handleScroll() {
    if (spySuspended) {
      /* A programmatic smooth scroll is in flight: keep the clicked chapter
         expanded, and resume once scrolling has settled. */
      suspendSpy(180);
      return;
    }
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(function () {
      scrollFrame = 0;
      syncActiveFromScroll();
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  /* ------------------------------------------------------------------------
     Sidebar navigation
     ------------------------------------------------------------------------ */

  function scrollToElement(el) {
    if (!el || typeof el.scrollIntoView !== 'function') return;
    try {
      el.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
    } catch (error) {
      el.scrollIntoView();
    }
  }

  function goToChapter(index) {
    if (index < 0 || index >= chapters.length) return;
    if (drawerOpen) closeDrawer();
    applyActive(index);
    suspendSpy(700);
    scrollToElement(chapterEls[index] || headingEls[index]);
  }

  function goToSection(chapterIndex, sectionIndex) {
    if (chapterIndex < 0 || chapterIndex >= chapters.length) return;
    if (drawerOpen) closeDrawer();
    var target = sectionEls[chapterIndex] && sectionEls[chapterIndex][sectionIndex];
    if (target) scrollToElement(target);
    else scrollToElement(chapterEls[chapterIndex] || headingEls[chapterIndex]);
  }

  if (tocEl) {
    tocEl.addEventListener('click', function (event) {
      var target = event.target;
      if (!target || typeof target.closest !== 'function') return;

      var sectionButton = target.closest('.toc-section');
      if (sectionButton && tocEl.contains(sectionButton)) {
        var sc = Number(sectionButton.getAttribute('data-chapter-index'));
        var ss = Number(sectionButton.getAttribute('data-section-index'));
        if (!isNaN(sc) && !isNaN(ss)) goToSection(sc, ss);
        return;
      }

      var chapterButton = target.closest('.toc-chapter');
      if (chapterButton && tocEl.contains(chapterButton)) {
        var cc = Number(chapterButton.getAttribute('data-chapter-index'));
        if (!isNaN(cc)) goToChapter(cc);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Initial state, observers and resize handling
     ------------------------------------------------------------------------ */

  measure();

  if (tocEl) {
    tocEl.classList.add('no-anim');
    applyActive(computeActiveIndex());
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        if (tocEl) tocEl.classList.remove('no-anim');
      });
    });
  } else {
    applyActive(computeActiveIndex());
  }

  if (typeof ResizeObserver === 'function') {
    var contentObserver = new ResizeObserver(scheduleMeasure);
    contentObserver.observe(chaptersRoot);
  }

  window.addEventListener('load', scheduleMeasure, { once: true });
  if (document.readyState === 'complete') scheduleMeasure();

  if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === 'function') {
    document.fonts.ready.then(scheduleMeasure).catch(function () { /* ignore */ });
  }

  window.addEventListener('resize', function () {
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      resizeTimer = 0;
      measure();
      if (!spySuspended) syncActiveFromScroll();
    }, 120);
  }, { passive: true });
})();
