/* ==========================================================================
   CIE 9701 · AS Organic Chemistry — page behaviour
   Plain, dependency-free script. Works from file:// (no modules, no fetch).
   ========================================================================== */
(function () {
  'use strict';

  var SPY_RATIO = 0.75;
  /* A chapter becomes active only once its title/header has climbed into the
     top 15% of the viewport, so the new chapter covers 85% of the page. */
  var CHAPTER_COVER_RATIO = 0.85;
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
  var metaThemeColor = document.getElementById('meta-theme-color');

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

  /* The pure black neon theme is the only theme. The inline script in
     index.html sets data-theme="dark" before first paint. */
  root.setAttribute('data-theme', 'dark');
  if (metaThemeColor) metaThemeColor.setAttribute('content', '#000000');

  /* ------------------------------------------------------------------------
     Chapters: normalise the data contract and render the page.
     Contract: window.OCHEM.chapters = [{ id, number, title, sections: [...] }]

     Substance chapters are plotted as:
       chapter -> Properties / Production / Reaction / Determination -> topics
     Foundations (intro) and IR & MS keep a direct topic list.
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

  var GROUP_DEFS = [
    { id: 'properties', title: 'Properties', blurb: 'Structure, naming and physical properties' },
    { id: 'production', title: 'Production', blurb: 'How the substance is made' },
    { id: 'reaction', title: 'Reaction', blurb: 'Reactions, mechanisms and conditions' },
    { id: 'determination', title: 'Determination', blurb: 'Tests and identification' }
  ];

  /* Which topics belong to each of the four subchapters, in display order.
     A chapter with direct: true keeps its topics at the top level. */
  var CHAPTER_GROUPS = {
    intro: { direct: true },

    alkanes: {
      properties: ['alkane-structure', 'alkane-naming', 'alkane-properties', 'alkane-reactivity'],
      production: ['fractional-distillation', 'cracking', 'hydrogenation'],
      reaction: ['combustion', 'environment', 'free-radical-substitution', 'mechanism', 'summary'],
      determination: ['alkane-tests', 'alkane-identification']
    },

    alkenes: {
      properties: ['alkene-structure', 'alkene-naming', 'alkene-reactivity', 'alkene-properties', 'alkene-structural-isomerism', 'alkene-geometric-isomerism'],
      production: ['alkene-elimination', 'alkene-dehydration', 'alkene-cracking'],
      reaction: ['alkene-addition-hydrogen', 'alkene-addition-steam', 'alkene-addition-hx', 'alkene-addition-halogens', 'alkene-mechanism-hbr', 'alkene-mechanism-br2', 'markovnikov', 'oxidation', 'polymerisation', 'summary'],
      determination: ['bromine-test']
    },

    polymerisation: {
      properties: ['what-is-polymerisation', 'polymer-naming', 'polyethene', 'pvc', 'other-polymers', 'disposal'],
      production: [],
      reaction: ['summary'],
      determination: ['repeat-units-from-monomer', 'repeat-units-from-polymer']
    },

    halogenoalkanes: {
      properties: ['halogenoalkane-group', 'halogenoalkane-naming', 'halogenoalkane-classification', 'halogenoalkane-properties'],
      production: ['halogenoalkane-from-alkane', 'halogenoalkane-from-alkene', 'halogenoalkane-from-alcohol'],
      reaction: ['halogenoalkane-hydrolysis', 'halogenoalkane-cyanide', 'halogenoalkane-ammonia', 'halogenoalkane-halide-test', 'sn2-mechanism', 'sn1-mechanism', 'sn1-sn2-comparison', 'elimination', 'halogenoalkane-summary'],
      determination: ['halogenoalkane-reactivity', 'halogenoalkane-testing']
    },

    alcohols: {
      properties: ['alcohol-group', 'alcohol-naming', 'alcohol-properties', 'alcohol-acidity'],
      production: ['alcohol-from-alkene-hydration', 'alcohol-from-alkene-diol', 'alcohol-from-halogenoalkane', 'alcohol-from-carbonyl', 'alcohol-from-carboxylic-acid', 'alcohol-from-ester'],
      reaction: ['oxidation-of-alcohols', 'alcohol-reaction-hx', 'alcohol-reaction-pcl3', 'alcohol-reaction-pcl5', 'alcohol-reaction-socl2', 'alcohol-reaction-sodium', 'alcohol-dehydration', 'alcohol-combustion', 'esterification-of-alcohols', 'alcohols-summary'],
      determination: ['iodoform-test']
    },

    'carboxylic-acids': {
      properties: ['carboxyl-group', 'carboxyl-naming', 'ester-naming', 'carboxyl-properties', 'carboxyl-acidity'],
      production: ['acid-from-oxidation', 'acid-from-nitrile', 'acid-from-ester'],
      reaction: ['acid-with-metals', 'acid-with-alkali', 'acid-with-carbonates', 'acid-with-ammonia', 'acid-alcohol-carbonyl-comparison', 'esterification', 'ester-hydrolysis', 'acid-reduction-lialh4', 'acid-interconversions', 'acids-and-esters-summary'],
      determination: ['acid-tests', 'acid-test-interpretation']
    },

    carbonyls: {
      properties: ['carbonyl-group', 'carbonyl-naming', 'carbonyl-properties'],
      production: ['carbonyl-from-primary-alcohol', 'carbonyl-from-secondary-alcohol', 'carbonyl-from-alkene'],
      reaction: ['carbonyl-reduction-nabh4', 'carbonyl-reduction-lialh4', 'nucleophilic-addition-hcn'],
      determination: ['test-24-dnph', 'test-fehling-tollens', 'test-iodoform-carbonyl', 'identifying-an-unknown']
    },

    nitriles: {
      properties: ['nitrile-group', 'nitrile-naming', 'nitrile-properties', 'amine-naming'],
      production: ['making-nitriles', 'hydroxynitriles', 'amines-from-halogenoalkanes'],
      reaction: ['nitrile-acid-hydrolysis', 'nitrile-alkaline-hydrolysis', 'nitrogen-compound-summary'],
      determination: ['nitrile-determination']
    },

    'ir-ms': { direct: true }
  };

  var NEON_CYCLE = ['red', 'blue'];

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
      var rawOverviews = Array.isArray(chapter.overviews) ? chapter.overviews : [];
      var overviews = [];
      for (var oi = 0; oi < rawOverviews.length; oi++) {
        var ovHtml = resolveDiagrams(textOf(rawOverviews[oi]));
        if (ovHtml.replace(/<[^>]+>/g, '').trim()) overviews.push(ovHtml);
      }

      for (var j = 0; j < rawSections.length; j++) {
        var section = rawSections[j];
        if (!section || typeof section !== 'object') continue;
        sections.push({
          id: textOf(section.id) || ('section-' + (j + 1)),
          title: textOf(section.title).trim() || ('Section ' + (j + 1)),
          html: resolveDiagrams(section.html),
          groupId: 'topics',
          groupTitle: '',
          groupIndex: -1
        });
      }

      var chapterId = textOf(chapter.id) || ('chapter-' + (i + 1));
      var plan = Object.prototype.hasOwnProperty.call(CHAPTER_GROUPS, chapterId) ? CHAPTER_GROUPS[chapterId] : null;
      var direct = !plan || plan.direct === true;
      var groups = [];
      var ordered = [];

      if (direct) {
        for (var d = 0; d < sections.length; d++) {
          sections[d].groupId = 'topics';
          sections[d].groupTitle = '';
          sections[d].groupIndex = -1;
          ordered.push(sections[d]);
        }
        groups.push({ id: 'topics', title: '', blurb: '', sections: ordered });
      } else {
        var byId = {};
        var used = {};
        for (var k = 0; k < sections.length; k++) byId[sections[k].id] = sections[k];

        for (var g = 0; g < GROUP_DEFS.length; g++) {
          var def = GROUP_DEFS[g];
          var ids = Array.isArray(plan[def.id]) ? plan[def.id] : [];
          var members = [];
          for (var m = 0; m < ids.length; m++) {
            var id = ids[m];
            if (!byId[id] || used[id]) continue;
            used[id] = true;
            var member = byId[id];
            member.groupId = def.id;
            member.groupTitle = def.title;
            member.groupIndex = groups.length;
            members.push(member);
            ordered.push(member);
          }
          if (members.length) {
            groups.push({ id: def.id, title: def.title, blurb: def.blurb, sections: members });
          }
        }

        /* Never lose a topic: anything not listed in the plan goes into a
           final "Further topics" group rather than disappearing. */
        var leftovers = [];
        for (var l = 0; l < sections.length; l++) {
          if (used[sections[l].id]) continue;
          var extra = sections[l];
          extra.groupId = 'more';
          extra.groupTitle = 'Further topics';
          extra.groupIndex = groups.length;
          leftovers.push(extra);
          ordered.push(extra);
        }
        if (leftovers.length) {
          groups.push({ id: 'more', title: 'Further topics', blurb: 'Additional notes for this chapter', sections: leftovers });
        }
      }

      list.push({
        id: chapterId,
        number: number,
        supplement: chapter.supplement === true,
        title: title,
        sections: ordered,
        overviews: overviews,
        groups: groups,
        direct: direct,
        neon: NEON_CYCLE[list.length % NEON_CYCLE.length]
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

  function renderSection(chapterIndex, sectionIndex, section, headingTag) {
    var out = '';
    var isTopic = headingTag === 'h4';
    out += '<section class="section' + (isTopic ? ' topic' : '') + '" id="chapter-' + chapterIndex + '-section-' + sectionIndex + '" data-section-index="' + sectionIndex + '" data-section-id="' + escapeHtml(section.id) + '">';
    out += '<' + headingTag + ' class="section-title">' + escapeHtml(section.title) + '</' + headingTag + '>';
    out += '<div class="section-body">' + section.html + '</div>';
    out += '</section>';
    return out;
  }

  function buildContent() {
    var out = '';
    for (var i = 0; i < chapters.length; i++) {
      var chapter = chapters[i];
      out += '<section class="chapter' + (chapter.direct ? ' chapter-direct' : '') + '" id="chapter-' + i + '" data-chapter-index="' + i + '" data-chapter-id="' + escapeHtml(chapter.id) + '" data-neon="' + escapeHtml(chapter.neon) + '" aria-labelledby="chapter-' + i + '-title">';
      out += '<header class="chapter-head">';
      out += '<p class="chapter-number">' + (chapter.supplement ? 'Supplement' : 'Chapter ' + escapeHtml(displayNumber(chapter))) + '</p>';
      out += '<h2 id="chapter-' + i + '-title">' + escapeHtml(chapter.title) + '</h2>';
      out += '</header>';

      if (chapter.overviews.length) {
        out += '<div class="chapter-overview">';
        for (var ov = 0; ov < chapter.overviews.length; ov++) {
          out += '<div class="overview-block">' + chapter.overviews[ov] + '</div>';
        }
        out += '</div>';
      }

      if (chapter.direct) {
        for (var s = 0; s < chapter.sections.length; s++) {
          out += renderSection(i, s, chapter.sections[s], 'h3');
        }
      } else {
        for (var g = 0; g < chapter.groups.length; g++) {
          var group = chapter.groups[g];
          out += '<section class="group" id="chapter-' + i + '-group-' + g + '" data-group-index="' + g + '" data-group-id="' + escapeHtml(group.id) + '">';
          out += '<header class="group-head">';
          out += '<p class="group-index">' + escapeHtml(('0' + (g + 1)).slice(-2)) + ' / ' + escapeHtml(('0' + chapter.groups.length).slice(-2)) + '</p>';
          out += '<h3 class="group-title">' + escapeHtml(group.title) + '</h3>';
          out += '<p class="group-blurb">' + escapeHtml(group.blurb) + '</p>';
          out += '</header>';
          for (var t = 0; t < group.sections.length; t++) {
            var topic = group.sections[t];
            var topicIndex = chapter.sections.indexOf(topic);
            out += renderSection(i, topicIndex, topic, 'h4');
          }
          out += '</section>';
        }
      }
      out += '</section>';
    }
    return out;
  }

  /* ------------------------------------------------------------------------
     Worked examples: each section's worked examples are pulled out of the
     flow into one collapsible group, "Worked Examples: <topic>", with each
     example collapsed inside it. The global switch (landing page / top bar)
     shows or hides every group; it starts off.
     ------------------------------------------------------------------------ */

  var WE_KEY = 'ochem-show-worked-examples';

  function titleCaseFirst(text) {
    var value = textOf(text).replace(/\s+/g, ' ').trim();
    if (!value) return '';
    return value.charAt(0).toUpperCase() + value.slice(1);
  }

  function cleanTopicTitle(title) {
    var raw = textOf(title).replace(/\s+/g, ' ').trim();
    var value = raw.replace(/\s*[:—–-]?\s*worked\s+examples?\s*$/i, '').trim();
    return value || raw || 'this topic';
  }

  function workedExampleItemTitle(rawTitle) {
    var value = textOf(rawTitle).replace(/\s+/g, ' ').trim();
    value = value.replace(/^worked\s+examples?\b/i, '');
    value = value.replace(/^\s*\d+\s*/, '');
    value = value.replace(/^[\s:—–-]+/, '').trim();
    value = value.replace(/^with\s+/i, '').trim();
    return titleCaseFirst(value);
  }

  function setupWorkedExamples() {
    var sections = chaptersRoot.querySelectorAll('.section');
    for (var s = 0; s < sections.length; s++) {
      var sectionEl = sections[s];
      var body = sectionEl.querySelector('.section-body');
      if (!body) continue;
      var sectionTitleEl = sectionEl.querySelector('.section-title');
      var sectionTitle = sectionTitleEl ? sectionTitleEl.textContent.replace(/\s+/g, ' ').trim() : '';
      var children = Array.prototype.slice.call(body.children);
      var blocks = [];

      for (var i = 0; i < children.length; i++) {
        var el = children[i];
        var isH4 = el.tagName === 'H4' && el.classList.contains('worked-example');
        var isInline = el.tagName === 'P' && !!el.querySelector('strong.worked-example-label');
        if (!isH4 && !isInline) continue;

        var nodes = [];
        var j = i + 1;
        var headingTopic = '';

        if (isH4) {
          var next = children[j];
          if (next && (next.tagName === 'UL' || next.tagName === 'OL')) {
            nodes.push(next);
            j++;
          } else {
            while (j < children.length) {
              var cand = children[j];
              if (cand.tagName === 'P' || (cand.tagName === 'DIV' && (cand.classList.contains('eq') || cand.classList.contains('formula')))) {
                nodes.push(cand);
                j++;
              } else {
                break;
              }
            }
          }
        } else {
          for (var h = i - 1; h >= 0; h--) {
            if (/^H[3-6]$/.test(children[h].tagName)) {
              headingTopic = children[h].textContent.replace(/\s+/g, ' ').trim();
              break;
            }
          }
          nodes.push(el);
          var j2 = i + 1;
          while (j2 < children.length && children[j2].tagName === 'DIV' && children[j2].classList.contains('eq')) {
            nodes.push(children[j2]);
            j2++;
          }
          j = j2;
        }

        var rawTitle = isH4 ? el.textContent : headingTopic;
        var itemTitle = workedExampleItemTitle(rawTitle);
        if (!itemTitle) {
          itemTitle = (nodes[0] && (nodes[0].tagName === 'UL' || nodes[0].tagName === 'OL'))
            ? 'Practice examples'
            : 'Step-by-step example';
        }
        blocks.push({
          marker: el,
          inline: isInline,
          headingTopic: headingTopic,
          title: itemTitle,
          nodes: nodes
        });
        i = j - 1;
      }

      if (!blocks.length) continue;

      var allInline = true;
      for (var b = 0; b < blocks.length; b++) {
        if (!blocks[b].inline) { allInline = false; break; }
      }
      var topic = allInline && blocks[0].headingTopic
        ? cleanTopicTitle(blocks[0].headingTopic)
        : cleanTopicTitle(sectionTitle);

      var group = document.createElement('details');
      group.className = 'we-group';
      var groupSummary = document.createElement('summary');
      groupSummary.className = 'we-group-summary';
      groupSummary.innerHTML = '<span class="we-group-title">Worked Examples: ' + escapeHtml(topic) + '</span>' +
        '<span class="we-chevron" aria-hidden="true">' + CHEVRON_SVG + '</span>';
      group.appendChild(groupSummary);

      var groupBody = document.createElement('div');
      groupBody.className = 'we-group-body';
      group.appendChild(groupBody);

      /* Put the group where the first worked example sat, before its nodes
         are moved into the collapsed items. */
      body.insertBefore(group, blocks[0].marker);

      for (var k = 0; k < blocks.length; k++) {
        var block = blocks[k];
        var item = document.createElement('details');
        item.className = 'we-item';

        var itemSummary = document.createElement('summary');
        itemSummary.className = 'we-item-summary';
        itemSummary.innerHTML = '<span class="we-item-text"><span class="we-kicker">Worked example</span>' +
          '<span class="we-item-title">' + escapeHtml(block.title) + '</span></span>' +
          '<span class="we-chevron" aria-hidden="true">' + CHEVRON_SVG + '</span>';
        item.appendChild(itemSummary);

        var itemBody = document.createElement('div');
        itemBody.className = 'we-item-body';

        if (block.inline) {
          var label = block.marker.querySelector('strong.worked-example-label');
          if (label && label.parentNode) label.parentNode.removeChild(label);
          var first = block.marker.firstChild;
          while (first && first.nodeType === 3 && !first.nodeValue.replace(/^[\s:—–-]+/, '')) {
            var after = first.nextSibling;
            block.marker.removeChild(first);
            first = after;
          }
          if (block.marker.firstChild && block.marker.firstChild.nodeType === 3) {
            block.marker.firstChild.nodeValue = block.marker.firstChild.nodeValue.replace(/^[\s:—–-]+/, '');
          }
        }

        for (var n = 0; n < block.nodes.length; n++) {
          itemBody.appendChild(block.nodes[n]);
        }
        item.appendChild(itemBody);
        groupBody.appendChild(item);
      }

      for (var r = 0; r < blocks.length; r++) {
        var marker = blocks[r].marker;
        if (marker.parentNode === body) body.removeChild(marker);
      }
    }
  }

  /* ------------------------------------------------------------------------
     Sidebar table of contents
       chapter -> (category -> topics)   for substance chapters
       chapter -> topics                 for direct chapters
     ------------------------------------------------------------------------ */

  function buildTopicList(chapterIndex, sectionList, direct) {
    var chapter = chapters[chapterIndex];
    var out = '<ol class="toc-topics' + (direct ? ' toc-topics-direct' : '') + '">';
    for (var i = 0; i < sectionList.length; i++) {
      var section = sectionList[i];
      var sectionIndex = chapter.sections.indexOf(section);
      out += '<li><button class="toc-topic" type="button" data-chapter-index="' + chapterIndex + '" data-section-index="' + sectionIndex + '">' +
        escapeHtml(section.title) +
        '</button></li>';
    }
    out += '</ol>';
    return out;
  }

  function buildToc() {
    var out = '';
    for (var c = 0; c < chapters.length; c++) {
      var chapter = chapters[c];
      out += '<li class="toc-chapter-item" data-chapter-index="' + c + '">';
      out += '<button class="toc-chapter" type="button" data-chapter-index="' + c + '" aria-expanded="false" aria-controls="toc-chapter-panel-' + c + '">';
      out += '<span class="toc-num" aria-hidden="true">' + escapeHtml(displayNumber(chapter)) + '</span>';
      out += '<span class="toc-chapter-title">' + escapeHtml(chapter.title) + '</span>';
      out += '<span class="toc-chevron" aria-hidden="true">' + CHEVRON_SVG + '</span>';
      out += '</button>';
      out += '<div class="toc-chapter-panel" id="toc-chapter-panel-' + c + '" data-chapter-index="' + c + '" aria-hidden="true" inert>';
      out += '<div class="toc-chapter-inner">';

      if (chapter.direct) {
        out += buildTopicList(c, chapter.sections, true);
      } else {
        for (var g = 0; g < chapter.groups.length; g++) {
          var group = chapter.groups[g];
          out += '<div class="toc-group" data-group-index="' + g + '">';
          out += '<button class="toc-group-toggle" type="button" data-chapter-index="' + c + '" data-group-index="' + g + '" aria-expanded="false" aria-controls="toc-group-panel-' + c + '-' + g + '">';
          out += '<span class="toc-group-name">' + escapeHtml(group.title) + '</span>';
          out += '<span class="toc-chevron" aria-hidden="true">' + CHEVRON_SVG + '</span>';
          out += '</button>';
          out += '<div class="toc-group-panel" id="toc-group-panel-' + c + '-' + g + '" data-chapter-index="' + c + '" data-group-index="' + g + '" aria-hidden="true" inert>';
          out += '<div class="toc-group-inner">';
          out += buildTopicList(c, group.sections, false);
          out += '</div></div></div>';
        }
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
    setupWorkedExamples();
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

  var tocChapterButtons = tocEl ? Array.prototype.slice.call(tocEl.querySelectorAll('.toc-chapter')) : [];
  var tocChapterPanels = tocEl ? Array.prototype.slice.call(tocEl.querySelectorAll('.toc-chapter-panel')) : [];
  var tocGroupToggles = tocEl ? Array.prototype.slice.call(tocEl.querySelectorAll('.toc-group-toggle')) : [];
  var tocGroupPanels = tocEl ? Array.prototype.slice.call(tocEl.querySelectorAll('.toc-group-panel')) : [];
  var tocTopicButtons = tocEl ? Array.prototype.slice.call(tocEl.querySelectorAll('.toc-topic')) : [];

  /* ------------------------------------------------------------------------
     Landing page (before chapter 1): stats and chapter jump cards are built
     from the loaded data, so the numbers can never drift from the content.
     ------------------------------------------------------------------------ */

  function buildLanding() {
    var statsEl = document.getElementById('landing-stats');
    var indexEl = document.getElementById('landing-index');
    if (!statsEl && !indexEl) return;
    var diagrams = 0;
    var tables = 0;
    for (var i = 0; i < chapters.length; i++) {
      for (var j = 0; j < chapters[i].sections.length; j++) {
        var html = chapters[i].sections[j].html;
        diagrams += (html.match(/<svg\b/g) || []).length;
        tables += (html.match(/<table\b/g) || []).length;
      }
      for (var oi = 0; oi < chapters[i].overviews.length; oi++) {
        var overviewHtml = chapters[i].overviews[oi];
        diagrams += (overviewHtml.match(/<svg\b/g) || []).length;
        tables += (overviewHtml.match(/<table\b/g) || []).length;
      }
    }
    if (statsEl) {
      var stats = [
        [chapters.length, 'chapters'],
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
      if (!isNaN(index)) {
        event.preventDefault();
        expandChapterFromCard(index);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Mobile drawer (<= 860px): off-canvas sidebar, backdrop, scroll lock.
     ------------------------------------------------------------------------ */

  var drawerOpen = false;

  /* ------------------------------------------------------------------------
     Desktop sidebar collapse (>= 861px). The sidebar slides out and the
     reading column glides into the centre via a transform transition.
     The choice is remembered. The expand button sits in the top-left corner
     and fades out on click.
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
      sidebarReopen.setAttribute('aria-expanded', sidebarCollapsed ? 'true' : 'false');
      sidebarReopen.setAttribute('aria-hidden', sidebarCollapsed ? 'false' : 'true');
      sidebarReopen.tabIndex = sidebarCollapsed ? 0 : -1;
    }
    if (persist) {
      try { window.localStorage.setItem(SIDEBAR_KEY, sidebarCollapsed ? '1' : '0'); } catch (error) { /* storage unavailable */ }
    }
    /* The reading column's max-width changes in one layout pass at the start
       of the toggle; one deferred measurement is enough. */
    scheduleMeasure();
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
     Sidebar accordion: one chapter open at a time. Its subchapters
     (Properties / Production / Reaction / Determination) start collapsed and
     only open when the reader clicks one. Direct chapters (intro, IR & MS)
     show topics immediately.
     ------------------------------------------------------------------------ */

  var expandedChapter = -2;
  var expandedGroup = -2;

  function chapterButtonAt(chapterIndex) {
    for (var i = 0; i < tocChapterButtons.length; i++) {
      if (Number(tocChapterButtons[i].getAttribute('data-chapter-index')) === chapterIndex) return tocChapterButtons[i];
    }
    return null;
  }

  function groupToggleAt(chapterIndex, groupIndex) {
    for (var i = 0; i < tocGroupToggles.length; i++) {
      var el = tocGroupToggles[i];
      if (Number(el.getAttribute('data-chapter-index')) === chapterIndex &&
          Number(el.getAttribute('data-group-index')) === groupIndex) return el;
    }
    return null;
  }

  function groupPanelAt(chapterIndex, groupIndex) {
    for (var i = 0; i < tocGroupPanels.length; i++) {
      var el = tocGroupPanels[i];
      if (Number(el.getAttribute('data-chapter-index')) === chapterIndex &&
          Number(el.getAttribute('data-group-index')) === groupIndex) return el;
    }
    return null;
  }

  function setPanelOpen(panel, toggle, open) {
    if (!panel) return;
    panel.classList.toggle('is-open', open);
    if (open) {
      panel.removeAttribute('inert');
      panel.removeAttribute('aria-hidden');
    } else {
      panel.setAttribute('inert', '');
      panel.setAttribute('aria-hidden', 'true');
    }
    if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function setGroupOpen(chapterIndex, groupIndex) {
    var chapter = chapters[chapterIndex];
    if (!chapter || chapter.direct) {
      expandedGroup = -1;
      return;
    }
    for (var i = 0; i < tocGroupToggles.length; i++) {
      var toggle = tocGroupToggles[i];
      if (Number(toggle.getAttribute('data-chapter-index')) !== chapterIndex) continue;
      var gi = Number(toggle.getAttribute('data-group-index'));
      var open = gi === groupIndex;
      setPanelOpen(groupPanelAt(chapterIndex, gi), toggle, open);
    }
    expandedGroup = groupIndex;
  }

  function setChapterOpen(chapterIndex, groupIndex) {
    for (var i = 0; i < tocChapterPanels.length; i++) {
      var panel = tocChapterPanels[i];
      var ci = Number(panel.getAttribute('data-chapter-index'));
      var open = ci === chapterIndex;
      setPanelOpen(panel, chapterButtonAt(ci), open);
      var item = panel.parentNode;
      if (item && item.classList) item.classList.toggle('is-open', open);
    }
    /* Collapse categories in every chapter that is not being opened, so no
       stale group panel stays expanded in the background. */
    for (var t = 0; t < tocGroupToggles.length; t++) {
      var toggle = tocGroupToggles[t];
      var tc = Number(toggle.getAttribute('data-chapter-index'));
      if (tc === chapterIndex) continue;
      var tg = Number(toggle.getAttribute('data-group-index'));
      setPanelOpen(groupPanelAt(tc, tg), toggle, false);
    }
    expandedChapter = chapterIndex;
    /* Subchapters (Properties / Production / Reaction / Determination) stay
       collapsed whenever a chapter opens: the sidebar lists their headings
       only, and the reader can expand one by clicking it. */
    for (var cg = 0; cg < tocGroupToggles.length; cg++) {
      var groupToggle = tocGroupToggles[cg];
      if (Number(groupToggle.getAttribute('data-chapter-index')) !== chapterIndex) continue;
      var cgi = Number(groupToggle.getAttribute('data-group-index'));
      setPanelOpen(groupPanelAt(chapterIndex, cgi), groupToggle, false);
    }
    expandedGroup = -1;
  }

  /* ------------------------------------------------------------------------
     Scroll spy. Chapter offsets are measured only on load / resize / content
     changes; the passive scroll listener only reads scrollY inside a rAF.
     A chapter takes over only when its header covers 85% of the page, and
     clicking the last sub-sub chapter (topic) of a chapter never auto-skips
     to the next chapter.
     ------------------------------------------------------------------------ */

  var tops = [];
  var viewportHeight = window.innerHeight || 0;
  var activeIndex = -2;
  var activeSectionIndex = -2;
  var measureFrame = 0;
  var scrollFrame = 0;
  var resizeTimer = 0;
  var spySuspended = false;
  var spyUnlockTimer = 0;
  var lastTopicPinnedChapter = -1;
  var lastTopicPinnedScrollY = 0;

  function scrollPaddingTop() {
    if (!window.getComputedStyle) return 0;
    var value = parseFloat(window.getComputedStyle(root).scrollPaddingTop);
    return isNaN(value) ? 0 : value;
  }

  function chapterSwitchLine() {
    var vh = viewportHeight || window.innerHeight || document.documentElement.clientHeight || 0;
    /* Keep the sticky header's scroll padding as a floor so an explicit
       chapter jump still activates that chapter on short viewports. */
    return Math.max(vh * (1 - CHAPTER_COVER_RATIO), scrollPaddingTop() + 8);
  }

  function measure() {
    var y = window.scrollY || window.pageYOffset || 0;
    viewportHeight = window.innerHeight || document.documentElement.clientHeight || 0;
    tops = [];
    for (var i = 0; i < chapterEls.length; i++) {
      var chapter = chapterEls[i];
      tops.push(chapter ? chapter.getBoundingClientRect().top + y : Infinity);
    }
    updateLandingPassed();
  }

  function computeActiveIndex() {
    var y = window.scrollY || window.pageYOffset || 0;
    var line = y + chapterSwitchLine();
    var index = -1;
    for (var i = 0; i < tops.length; i++) {
      if (tops[i] < line) index = i;
    }
    /* Exception for the last sub-sub chapter: clicking it keeps the current
       chapter active. Only a deliberate further downward scroll releases it. */
    if (lastTopicPinnedChapter >= 0 && index > lastTopicPinnedChapter) {
      if (y <= lastTopicPinnedScrollY + 24) {
        index = lastTopicPinnedChapter;
      } else {
        lastTopicPinnedChapter = -1;
      }
    }
    return index;
  }

  function computeActiveSectionIndex(chapterIndex) {
    if (chapterIndex < 0) return -1;
    var line = (window.scrollY || window.pageYOffset || 0) + viewportHeight * SPY_RATIO;
    var secs = sectionEls[chapterIndex] || [];
    var found = -1;
    for (var s = 0; s < secs.length; s++) {
      if (!secs[s]) continue;
      var top = secs[s].getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0);
      if (top < line) found = s;
    }
    return found;
  }

  function highlightActive(chapterIndex, sectionIndex) {
    for (var i = 0; i < tocChapterButtons.length; i++) {
      var btn = tocChapterButtons[i];
      var ci = Number(btn.getAttribute('data-chapter-index'));
      var active = ci === chapterIndex;
      var item = btn.parentNode;
      if (item && item.classList) item.classList.toggle('is-active', active);
      if (active) btn.setAttribute('aria-current', 'true');
      else btn.removeAttribute('aria-current');
    }
    for (var t = 0; t < tocTopicButtons.length; t++) {
      var topic = tocTopicButtons[t];
      var tc = Number(topic.getAttribute('data-chapter-index'));
      var ts = Number(topic.getAttribute('data-section-index'));
      var isActive = tc === chapterIndex && ts === sectionIndex;
      topic.classList.toggle('is-active', isActive);
      if (isActive) topic.setAttribute('aria-current', 'true');
      else topic.removeAttribute('aria-current');
    }
  }

  function applyActive(index) {
    activeIndex = index;
    var secIndex = computeActiveSectionIndex(index);
    activeSectionIndex = secIndex;
    highlightActive(index, secIndex);

    if (index < 0) {
      if (expandedChapter !== -1) setChapterOpen(-1);
      return;
    }
    var chapter = chapters[index];
    if (!chapter) return;

    var groupIndex = -1;
    if (!chapter.direct) {
      var ref = secIndex >= 0 ? chapter.sections[secIndex] : chapter.sections[0];
      groupIndex = ref && typeof ref.groupIndex === 'number' ? ref.groupIndex : 0;
    }

    /* Scrolling only switches the open chapter. Subchapters are left exactly
       as the reader set them: they never auto-expand on scroll. */
    if (expandedChapter !== index) {
      setChapterOpen(index, groupIndex);
    }
  }

  function syncActiveFromScroll() {
    var next = computeActiveIndex();
    var sec = computeActiveSectionIndex(next);
    if (next !== activeIndex || sec !== activeSectionIndex) applyActive(next);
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
    updateLandingPassed();
    if (spySuspended) {
      /* A programmatic smooth scroll is in flight: keep the clicked chapter
         and category open, and resume once scrolling has settled. */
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

  /* ------------------------------------------------------------------------
     Programmatic scrolling.

     Every jump is a rAF-driven cubic Hermite curve. If another jump starts
     while one is still in flight, the current velocity is carried straight
     into the new curve, so rapid chapter/topic clicks bend the motion toward
     the new target instead of stopping dead and restarting. Each curve
     arrives with zero velocity (soft brake).

     When the carried velocity points away from the new target it is allowed
     to bleed off only within a small on-screen cushion; beyond that the page
     first eases to rest with a short brake, then starts the jump from zero —
     still smooth, never a hard cut. The same ease-out releases the motion
     when the reader takes over with wheel/touch/keys, unless the page has
     already moved under them, in which case the script yields at once
     without fighting.
     ------------------------------------------------------------------------ */

  var scrollAnimFrame = 0;
  var scrollAnim = null;

  var SCROLL_MIN_DURATION = 260;
  var SCROLL_MAX_DURATION = 1700;
  var SCROLL_LEAD_MAX = 2.2;     // max normalized launch speed toward target
  var SCROLL_TRAIL_MAX = 1.5;    // max normalized drift away from target

  function readScrollY() {
    return window.scrollY || window.pageYOffset || 0;
  }

  function maxScrollY() {
    var vh = window.innerHeight || document.documentElement.clientHeight || 0;
    return Math.max(0, Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) - vh);
  }

  function clampScrollTarget(target) {
    return Math.max(0, Math.min(maxScrollY(), target));
  }

  function scrollCushion() {
    var vh = window.innerHeight || document.documentElement.clientHeight || 0;
    return Math.max(100, Math.min(220, vh * 0.22));
  }

  /* Cubic Hermite from 0 to 1 over u in [0, 1], taking off with slope m0 and
     landing with slope 0. For -1 < m0 < 3 it stays close to [0, 1]; a
     negative m0 only dips briefly in the opposite direction (turnaround). */
  function hermiteValue(u, m0) {
    var inv = 1 - u;
    return m0 * u * inv * inv + u * u * (3 - 2 * u);
  }

  function hermiteSlope(u, m0) {
    var inv = 1 - u;
    return m0 * inv * (1 - 3 * u) + 6 * u * inv;
  }

  /* Fraction of the distance the curve drifts backwards for a launch slope
     of -a. Used to keep the turnaround cushion on screen. */
  function turnaroundDip(a) {
    if (a <= 0) return 0;
    var u = a / (6 + 3 * a);
    var inv = 1 - u;
    return a * u * inv * inv - u * u * (3 - 2 * u);
  }

  function maxTurnaroundSlope(distance) {
    var allowed = scrollCushion() / Math.max(1, distance);
    if (allowed <= 0) return 0;
    if (turnaroundDip(4) <= allowed) return 4;
    var lo = 0;
    var hi = 4;
    for (var i = 0; i < 16; i++) {
      var mid = (lo + hi) / 2;
      if (turnaroundDip(mid) <= allowed) lo = mid; else hi = mid;
    }
    return lo;
  }

  function baseScrollDuration(distance) {
    return Math.min(SCROLL_MAX_DURATION, Math.max(SCROLL_MIN_DURATION, Math.pow(distance, 0.55) * 7));
  }

  function stopScrollFrame() {
    if (scrollAnimFrame) {
      window.cancelAnimationFrame(scrollAnimFrame);
      scrollAnimFrame = 0;
    }
  }

  function cancelScrollAnim() {
    stopScrollFrame();
    scrollAnim = null;
  }

  function finishUserRelease() {
    spySuspended = false;
    if (spyUnlockTimer) {
      window.clearTimeout(spyUnlockTimer);
      spyUnlockTimer = 0;
    }
    syncActiveFromScroll();
  }

  function scheduleScrollTick() {
    if (!scrollAnim) return;
    if (!scrollAnimFrame) scrollAnimFrame = window.requestAnimationFrame(scrollTick);
  }

  function scrollTick(now) {
    scrollAnimFrame = 0;
    var anim = scrollAnim;
    if (!anim) return;

    /* Someone else moved the page (scrollbar drag, native wheel/touch
       scrolling): hand control back instead of tugging against them. */
    var actual = readScrollY();
    if (Math.abs(actual - anim.lastWritten) > 3) {
      scrollAnim = null;
      if (spySuspended) finishUserRelease();
      return;
    }

    if (!anim.lastFrameTime) anim.lastFrameTime = now;
    /* After a dropped frame slow the clock down rather than skipping ahead:
       the curve stays continuous and never snaps onto the target. */
    var dt = Math.min(50, now - anim.lastFrameTime);
    anim.lastFrameTime = now;
    anim.elapsed += dt;
    var u = Math.min(1, anim.elapsed / anim.duration);

    if (anim.kind === 'jump') {
      if (u >= 1) {
        window.scrollTo({ top: anim.target, behavior: 'instant' });
        scrollAnim = null;
        return;
      }
      var pos = clampScrollTarget(anim.from + anim.delta * hermiteValue(u, anim.m0));
      anim.velocity = anim.delta * hermiteSlope(u, anim.m0) / anim.duration;
      anim.lastWritten = pos;
      window.scrollTo({ top: pos, behavior: 'instant' });
      scheduleScrollTick();
      return;
    }

    /* 'brake' and 'coast' share the same ease-out: velocity(u) = v0(1-u)^2. */
    if (u >= 1) {
      var rest = clampScrollTarget(anim.from + anim.velocity0 * anim.duration / 3);
      window.scrollTo({ top: rest, behavior: 'instant' });
      anim.lastWritten = rest;
      scrollAnim = null;
      if (anim.kind === 'brake') {
        startScrollJump(rest, anim.targetAfter, 0);
      } else if (anim.syncOnEnd) {
        finishUserRelease();
      }
      return;
    }

    var inv = 1 - u;
    var eased = clampScrollTarget(anim.from + anim.velocity0 * anim.duration * (u - u * u + u * u * u / 3));
    anim.velocity = anim.velocity0 * inv * inv;
    anim.lastWritten = eased;
    window.scrollTo({ top: eased, behavior: 'instant' });
    scheduleScrollTick();
  }

  function startScrollJump(from, target, carryVel) {
    target = clampScrollTarget(target);
    var delta = target - from;
    var distance = Math.abs(delta);
    if (distance < 0.5) {
      window.scrollTo({ top: target, behavior: 'instant' });
      scrollAnim = null;
      return;
    }

    var duration = baseScrollDuration(distance);
    var m0 = 0;

    if (Math.abs(carryVel) > 0.01) {
      m0 = carryVel * duration / delta;
      if (m0 > SCROLL_LEAD_MAX) {
        /* Already moving fast toward this target: keep the pace, shorten
           the leg so the launch speed stays continuous. */
        duration = Math.max(110, SCROLL_LEAD_MAX * delta / carryVel);
        m0 = SCROLL_LEAD_MAX;
      }
    }

    suspendSpy(duration + 400);
    scrollAnim = {
      kind: 'jump',
      from: from,
      target: target,
      delta: delta,
      duration: duration,
      elapsed: 0,
      lastFrameTime: 0,
      m0: m0,
      velocity: carryVel,
      lastWritten: from
    };
    scheduleScrollTick();
  }

  function startScrollBrake(from, velocity, targetAfter) {
    var speed = Math.abs(velocity);
    var duration = Math.min(260, Math.max(55, 3 * scrollCushion() / Math.max(0.1, speed)));
    var distanceAfter = Math.abs(targetAfter - from);
    suspendSpy(duration + baseScrollDuration(distanceAfter) + 500);
    scrollAnim = {
      kind: 'brake',
      from: from,
      velocity0: velocity,
      velocity: velocity,
      duration: duration,
      elapsed: 0,
      lastFrameTime: 0,
      targetAfter: targetAfter,
      lastWritten: from
    };
    scheduleScrollTick();
  }

  /* Let the in-flight motion glide to rest instead of cutting it off. */
  function releaseScrollAnim(syncOnEnd) {
    var anim = scrollAnim;
    if (!anim) {
      if (syncOnEnd) finishUserRelease();
      return;
    }
    stopScrollFrame();
    scrollAnim = null;

    var y = readScrollY();
    var v = anim.velocity;
    if (reduceMotion() || Math.abs(y - anim.lastWritten) > 3 || Math.abs(v) < 0.35) {
      if (syncOnEnd) finishUserRelease();
      return;
    }

    var speed = Math.abs(v);
    var duration = Math.min(240, Math.max(110, speed * 26));
    scrollAnim = {
      kind: 'coast',
      from: y,
      velocity0: v,
      velocity: v,
      duration: duration,
      elapsed: 0,
      lastFrameTime: 0,
      lastWritten: y,
      syncOnEnd: !!syncOnEnd
    };
    scheduleScrollTick();
  }

  function stopScrollAnimOnUserInput() {
    if (!scrollAnim) return;
    /* A coast is already a release: another input means the reader is in
       control, so stop at once and resync. */
    if (scrollAnim.kind === 'coast') {
      var sync = scrollAnim.syncOnEnd;
      cancelScrollAnim();
      if (sync) finishUserRelease();
      return;
    }
    releaseScrollAnim(true);
  }

  window.addEventListener('wheel', stopScrollAnimOnUserInput, { passive: true });
  window.addEventListener('touchstart', stopScrollAnimOnUserInput, { passive: true });
  window.addEventListener('keydown', function (event) {
    if (/^(ArrowUp|ArrowDown|PageUp|PageDown|Home|End| )$/.test(event.key)) {
      stopScrollAnimOnUserInput();
    }
  });

  /* Animated scroll to an absolute document position. Shared by chapter/topic
     jumps (scrollToElement) and the header title's "back to top". */
  function scrollToPosition(target) {
    target = clampScrollTarget(target);
    var y = readScrollY();

    if (reduceMotion()) {
      cancelScrollAnim();
      window.scrollTo({ top: target, behavior: 'instant' });
      return;
    }

    /* Already heading for this exact place: let the current curve finish. */
    if (scrollAnim) {
      var heading = scrollAnim.kind === 'jump' ? scrollAnim.target
        : scrollAnim.kind === 'brake' ? scrollAnim.targetAfter
        : null;
      if (heading != null && Math.abs(heading - target) < 1.5) return;
    }

    var distance = Math.abs(target - y);
    if (distance < 2 && !scrollAnim) {
      window.scrollTo({ top: target, behavior: 'instant' });
      return;
    }

    /* Carry the in-flight velocity into the new leg; only trust it when the
       page still sits where the animation put it. This is the cushion that
       makes rapid jumps blend instead of stopping dead. */
    var carryVel = 0;
    if (scrollAnim && Math.abs(y - scrollAnim.lastWritten) <= 3) {
      carryVel = scrollAnim.velocity;
    }
    cancelScrollAnim();

    var delta = target - y;
    if (Math.abs(delta) > 0.5 && Math.abs(carryVel) > 0.01) {
      var tentative = carryVel * baseScrollDuration(Math.abs(delta)) / delta;
      if (tentative < 0) {
        var trailLimit = Math.min(SCROLL_TRAIL_MAX, maxTurnaroundSlope(Math.abs(delta)));
        if (tentative < -trailLimit) {
          /* Moving away too fast to curve back within the cushion: brake to
             rest first, then jump from zero. No velocity jump, no hard cut. */
          startScrollBrake(y, carryVel, target);
          return;
        }
      }
    }
    startScrollJump(y, target, carryVel);
  }

  function scrollToElement(el, block) {
    if (!el || typeof el.getBoundingClientRect !== 'function') return;
    var y = window.scrollY || window.pageYOffset || 0;
    var vh = window.innerHeight || document.documentElement.clientHeight || 0;
    var rect = el.getBoundingClientRect();
    var offset = block === 'center' ? (vh - rect.height) / 2 : scrollPaddingTop();
    scrollToPosition(y + rect.top - offset);
  }

  var pageVeil = null;
  var veilActive = false;
  var veilJumpTimer = 0;
  var veilLiftTimer = 0;

  function ensureVeil() {
    if (!pageVeil) {
      pageVeil = document.createElement('div');
      pageVeil.className = 'page-veil';
      pageVeil.setAttribute('aria-hidden', 'true');
      document.body.appendChild(pageVeil);
    }
    return pageVeil;
  }

  function goToTop() {
    if (drawerOpen) closeDrawer();
    if (veilActive) return;
    var y = window.scrollY || window.pageYOffset || 0;
    var vh = window.innerHeight || document.documentElement.clientHeight || 0;
    lastTopicPinnedChapter = -1;
    if (y < 2) return;
    /* A short hop still glides. From further away the page dips to black,
       jumps to the top in one step, then fades back in, so every chapter in
       between is skipped instead of streaking past. */
    if (reduceMotion() || y <= vh * 1.25) {
      scrollToPosition(0);
      return;
    }
    var veil = ensureVeil();
    veilActive = true;
    /* Keep the current glide easing out under the darkening veil rather than
       freezing it mid-flight before the jump. */
    releaseScrollAnim(false);
    suspendSpy(900);
    veil.classList.add('is-active');
    window.clearTimeout(veilJumpTimer);
    window.clearTimeout(veilLiftTimer);
    veilJumpTimer = window.setTimeout(function () {
      cancelScrollAnim();
      window.scrollTo({ top: 0, behavior: 'instant' });
      lastTopicPinnedChapter = -1;
      applyActive(-1);
      veilLiftTimer = window.setTimeout(function () {
        veil.classList.remove('is-active');
        veilActive = false;
      }, 70);
    }, 170);
  }

  /* The header title always returns to the very top of the page. Intercepting
     the anchor also makes repeated clicks work (a plain #top link is a no-op
     once the URL already ends in #top). */
  var titleLink = document.querySelector('.site-title a');
  if (titleLink) {
    titleLink.addEventListener('click', function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
      event.preventDefault();
      goToTop();
    });
  }

  /* Keep the opened chapter header inside the sidebar's own scroll view
     without moving the main page. */
  function revealChapterInSidebar(chapterIndex) {
    var btn = chapterButtonAt(chapterIndex);
    var scroller = sidebarEl ? sidebarEl.querySelector('.sidebar-inner') : null;
    if (!btn || !scroller) return;
    var box = scroller.getBoundingClientRect();
    var row = btn.getBoundingClientRect();
    if (row.top < box.top + 12) scroller.scrollTop += row.top - box.top - 12;
    else if (row.bottom > box.bottom - 16) scroller.scrollTop += row.bottom - box.bottom + 16;
  }

  /* Chapter cards in the landing page expand the chapter in the sidebar
     instead of jumping down the page. On mobile the contents drawer opens
     with that chapter expanded. */
  function expandChapterFromCard(chapterIndex) {
    if (chapterIndex < 0 || chapterIndex >= chapters.length) return;
    if (scrollAnim) stopScrollAnimOnUserInput();
    if (isMobileViewport()) {
      openDrawer();
    } else if (sidebarCollapsed) {
      setSidebarCollapsed(false, true);
    }
    setChapterOpen(chapterIndex, 0);
    revealChapterInSidebar(chapterIndex);
  }

  function goToChapter(index) {
    if (index < 0 || index >= chapters.length) return;
    if (drawerOpen) closeDrawer();
    lastTopicPinnedChapter = -1;
    applyActive(index);
    suspendSpy(700);
    scrollToElement(chapterEls[index] || headingEls[index]);
  }

  function goToSection(chapterIndex, sectionIndex) {
    if (chapterIndex < 0 || chapterIndex >= chapters.length) return;
    if (drawerOpen) closeDrawer();
    var chapter = chapters[chapterIndex];
    var target = sectionEls[chapterIndex] && sectionEls[chapterIndex][sectionIndex];
    var isLastTopic = !!(chapter && chapter.sections.length &&
      sectionIndex === chapter.sections.length - 1 && chapterIndex < chapters.length - 1);
    lastTopicPinnedChapter = isLastTopic ? chapterIndex : -1;
    lastTopicPinnedScrollY = 0;
    if (isLastTopic) {
      var y = window.scrollY || window.pageYOffset || 0;
      var targetTop = target ? target.getBoundingClientRect().top + y : 0;
      lastTopicPinnedScrollY = Math.max(0, targetTop - scrollPaddingTop());
    }
    if (chapter) {
      var groupIndex = (!chapter.direct && chapter.sections[sectionIndex]) ? chapter.sections[sectionIndex].groupIndex : -1;
      activeIndex = chapterIndex;
      activeSectionIndex = sectionIndex;
      highlightActive(chapterIndex, sectionIndex);
      setChapterOpen(chapterIndex, groupIndex);
    }
    suspendSpy(700);
    if (target) scrollToElement(target);
    else scrollToElement(chapterEls[chapterIndex] || headingEls[chapterIndex]);
  }

  if (tocEl) {
    tocEl.addEventListener('click', function (event) {
      var target = event.target;
      if (!target || typeof target.closest !== 'function') return;

      var chapterBtn = target.closest('.toc-chapter');
      if (chapterBtn && tocEl.contains(chapterBtn)) {
        var chapterIndex = Number(chapterBtn.getAttribute('data-chapter-index'));
        if (!isNaN(chapterIndex)) {
          if (expandedChapter === chapterIndex) setChapterOpen(-1);
          else setChapterOpen(chapterIndex, 0);
        }
        return;
      }

      var groupBtn = target.closest('.toc-group-toggle');
      if (groupBtn && tocEl.contains(groupBtn)) {
        var gc = Number(groupBtn.getAttribute('data-chapter-index'));
        var gg = Number(groupBtn.getAttribute('data-group-index'));
        if (!isNaN(gc) && !isNaN(gg)) {
          if (expandedChapter !== gc) setChapterOpen(gc, gg);
          else if (expandedGroup === gg) setGroupOpen(gc, -1);
          else setGroupOpen(gc, gg);
        }
        return;
      }

      var topicBtn = target.closest('.toc-topic');
      if (topicBtn && tocEl.contains(topicBtn)) {
        var tc = Number(topicBtn.getAttribute('data-chapter-index'));
        var ts = Number(topicBtn.getAttribute('data-section-index'));
        if (!isNaN(tc) && !isNaN(ts)) goToSection(tc, ts);
        return;
      }
    });
  }

  /* ------------------------------------------------------------------------
     Search (/): finds chapters, sections and paragraphs. Matches inside the
     rendered text are wrapped in <mark class="search-hit"> and the first one
     is scrolled to, then briefly highlighted.
     ------------------------------------------------------------------------ */

  var searchTrigger = document.getElementById('search-trigger');
  var searchOverlay = document.getElementById('search-overlay');
  var searchInput = document.getElementById('search-input');
  var searchClose = document.getElementById('search-close');
  var searchResults = document.getElementById('search-results');
  var searchHint = document.getElementById('search-hint');
  var searchOpen = false;
  var searchIndex = [];
  var searchActive = -1;
  var searchReturnFocus = null;

  function buildSearchIndex() {
    searchIndex = [];
    for (var c = 0; c < chapters.length; c++) {
      var chapter = chapters[c];
      for (var s = 0; s < chapter.sections.length; s++) {
        var section = chapter.sections[s];
        var sectionEl = sectionEls[c] && sectionEls[c][s];
        if (!sectionEl) continue;
        var body = sectionEl.querySelector('.section-body');
        var bodyText = body ? body.textContent : '';
        if (body && !showWorkedExamples) {
          var clone = body.cloneNode(true);
          var cloneGroups = clone.querySelectorAll('.we-group');
          for (var cg = 0; cg < cloneGroups.length; cg++) {
            if (cloneGroups[cg].parentNode) cloneGroups[cg].parentNode.removeChild(cloneGroups[cg]);
          }
          bodyText = clone.textContent;
        }
        searchIndex.push({
          kind: 'section',
          chapterIndex: c,
          sectionIndex: s,
          title: section.title,
          groupTitle: chapter.direct ? '' : section.groupTitle,
          text: (section.title + ' ' + bodyText).replace(/\s+/g, ' ').trim(),
          el: sectionEl
        });
        if (body) {
          var blocks = body.querySelectorAll('p, li, h4, h5, td, th, caption, figcaption, div.eq');
          for (var b = 0; b < blocks.length; b++) {
            if (!showWorkedExamples && blocks[b].closest && blocks[b].closest('.we-group')) continue;
            var text = blocks[b].textContent.replace(/\s+/g, ' ').trim();
            if (text.length < 25) continue;
            searchIndex.push({
              kind: 'block',
              chapterIndex: c,
              sectionIndex: s,
              title: section.title,
              groupTitle: chapter.direct ? '' : section.groupTitle,
              text: text,
              el: blocks[b]
            });
          }
        }
      }

      /* Chapter-overview blocks are outside the section list, so index them
         separately; otherwise definitions and summary tables would be
         unsearchable after being moved out of the subchapters. */
      var overviewBlocks = chapterEls[c] ? chapterEls[c].querySelectorAll('.chapter-overview .overview-block') : [];
      for (var ob = 0; ob < overviewBlocks.length; ob++) {
        var obEl = overviewBlocks[ob];
        var obText = obEl.textContent.replace(/\s+/g, ' ').trim();
        searchIndex.push({
          kind: 'overview',
          chapterIndex: c,
          sectionIndex: -1,
          title: 'Chapter overview',
          groupTitle: '',
          text: 'Chapter overview ' + obText,
          el: obEl
        });
        var obParts = obEl.querySelectorAll('p, li, h4, h5, td, th, caption, figcaption, div.eq');
        for (var op = 0; op < obParts.length; op++) {
          var opText = obParts[op].textContent.replace(/\s+/g, ' ').trim();
          if (opText.length < 25) continue;
          searchIndex.push({
            kind: 'overview-block',
            chapterIndex: c,
            sectionIndex: -1,
            title: 'Chapter overview',
            groupTitle: '',
            text: opText,
            el: obParts[op]
          });
        }
      }
    }
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function searchQuery() {
    return searchInput ? searchInput.value.replace(/\s+/g, ' ').trim() : '';
  }

  function runSearch(query) {
    if (!searchResults) return;
    searchActive = -1;
    var q = query.toLowerCase();
    if (q.length < 2) {
      searchResults.innerHTML = '';
      if (searchHint) searchHint.textContent = 'Type at least 2 characters. Use the up and down keys to pick a result, Enter to jump.';
      return;
    }
    var hits = [];
    var seen = {};
    for (var i = 0; i < searchIndex.length; i++) {
      var item = searchIndex[i];
      var pos = item.text.toLowerCase().indexOf(q);
      if (pos < 0) continue;
      var key = item.kind + ':' + item.chapterIndex + ':' + item.sectionIndex + ':' + (item.el ? item.el.textContent.slice(0, 60) : '');
      if (seen[key]) continue;
      seen[key] = true;
      hits.push({ item: item, pos: pos });
      if (hits.length >= 40) break;
    }
    if (!hits.length) {
      searchResults.innerHTML = '<li class="search-empty">No match for this word. Try a shorter word, or a term such as ester, alkene or iodoform.</li>';
      if (searchHint) searchHint.textContent = '0 results';
      return;
    }
    if (searchHint) searchHint.textContent = hits.length + ' result' + (hits.length === 1 ? '' : 's') + ' — use the up and down keys and Enter.';
    var out = '';
    for (var h = 0; h < hits.length; h++) {
      var it = hits[h].item;
      var start = Math.max(0, hits[h].pos - 36);
      var end = Math.min(it.text.length, hits[h].pos + query.length + 60);
      var pre = (start > 0 ? '…' : '') + escapeHtml(it.text.slice(start, hits[h].pos));
      var mid = '<mark>' + escapeHtml(it.text.slice(hits[h].pos, hits[h].pos + query.length)) + '</mark>';
      var post = escapeHtml(it.text.slice(hits[h].pos + query.length, end)) + (end < it.text.length ? '…' : '');
      var where = chapters[it.chapterIndex].title + (it.groupTitle ? ' · ' + it.groupTitle : '') + ' · ' + it.title;
      out += '<li style="--i:' + Math.min(h, 9) + '"><button class="search-result" type="button" role="option" aria-selected="false" data-hit="' + h + '">' +
        '<span class="search-result-where">' + escapeHtml(where) + '</span>' +
        '<span class="search-result-snippet">' + pre + mid + post + '</span>' +
        '</button></li>';
    }
    searchResults.innerHTML = out;
    searchResults._hits = hits;
    setSearchActive(0);
  }

  function setSearchActive(n) {
    if (!searchResults) return;
    var buttons = searchResults.querySelectorAll('.search-result');
    if (!buttons.length) { searchActive = -1; return; }
    if (n < 0) n = buttons.length - 1;
    if (n >= buttons.length) n = 0;
    searchActive = n;
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-selected', i === n ? 'true' : 'false');
      if (i === n && typeof buttons[i].scrollIntoView === 'function') {
        try { buttons[i].scrollIntoView({ block: 'nearest' }); } catch (error) { /* ignore */ }
      }
    }
  }

  /* If el sits inside a hidden formula tab panel, switch to that tab. */
  function revealTabFor(el) {
    if (!el || !el.closest) return;
    var panel = el.closest('[role="tabpanel"][hidden]');
    if (!panel) return;
    var host = panel.closest('[data-formula-tabs]');
    if (!host) return;
    var btn = host.querySelector('[role="tab"][aria-controls="' + panel.id + '"]');
    if (btn) btn.click();
  }

  /* Open any collapsed worked-example group/item that contains el. */
  function openAncestorDetails(el) {
    var node = el;
    while (node && node !== document.body) {
      if (node.tagName === 'DETAILS') node.open = true;
      node = node.parentElement;
    }
  }

  function activateSearchHit(hitIndex) {
    var hits = searchResults && searchResults._hits;
    if (!hits || !hits[hitIndex]) return;
    var hit = hits[hitIndex];
    var item = hit.item;
    var q = searchQuery();
    closeSearch(false);
    var targetEl = item.el;
    if (!targetEl) return;

    /* A hit inside a hidden formula tab: switch to that tab first so the
       highlight is visible and the element has a real position to scroll to. */
    openAncestorDetails(targetEl);
    revealTabFor(targetEl);

    var old = document.querySelectorAll('mark.search-hit');
    for (var o = 0; o < old.length; o++) {
      var parent = old[o].parentNode;
      while (old[o].firstChild) parent.insertBefore(old[o].firstChild, old[o]);
      parent.removeChild(old[o]);
      parent.normalize();
    }

    var regex = new RegExp(escapeRegExp(q), 'i');
    var walker = document.createTreeWalker(targetEl, NodeFilter.SHOW_TEXT, null, false);
    var node;
    var marked = null;
    while ((node = walker.nextNode())) {
      if (!node.nodeValue || !regex.test(node.nodeValue)) continue;
      revealTabFor(node.parentElement);
      var m = regex.exec(node.nodeValue);
      var span = document.createElement('mark');
      span.className = 'search-hit';
      span.textContent = node.nodeValue.slice(m.index, m.index + m[0].length);
      var rest = node.splitText(m.index);
      rest.nodeValue = rest.nodeValue.slice(m[0].length);
      rest.parentNode.insertBefore(span, rest);
      marked = span;
      break;
    }

    /* Open the chapter and category that contain the hit. */
    lastTopicPinnedChapter = -1;
    var chapter = chapters[item.chapterIndex];
    if (chapter) {
      var g = (!chapter.direct && chapter.sections[item.sectionIndex]) ? chapter.sections[item.sectionIndex].groupIndex : -1;
      activeIndex = item.chapterIndex;
      activeSectionIndex = item.sectionIndex;
      highlightActive(item.chapterIndex, item.sectionIndex);
      setChapterOpen(item.chapterIndex, g >= 0 ? g : 0);
    }

    var anchorEl = marked ? marked.closest('p, li, h4, h5, td, th, figcaption, div.eq') : targetEl;
    if (anchorEl) {
      suspendSpy(700);
      scrollToElement(anchorEl, 'center');
    }
    if (marked) {
      window.setTimeout(function () { marked.classList.remove('search-hit'); }, 2600);
    }
  }

  var searchCloseTimer = 0;

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function openSearch() {
    if (!searchOverlay) return;
    if (searchCloseTimer) {
      window.clearTimeout(searchCloseTimer);
      searchCloseTimer = 0;
    }
    searchOverlay.classList.remove('is-closing');
    searchReturnFocus = document.activeElement;
    searchOverlay.hidden = false;
    searchOpen = true;
    root.classList.add('search-open');
    if (searchInput) {
      searchInput.value = '';
      focusWithoutScroll(searchInput);
    }
    if (searchResults) searchResults.innerHTML = '';
    if (searchHint) searchHint.textContent = 'Type at least 2 characters. Use the up and down keys to pick a result, Enter to jump.';
  }

  function closeSearch(restoreFocus) {
    if (!searchOverlay || !searchOpen) return;
    searchOpen = false;
    root.classList.remove('search-open');
    if (restoreFocus !== false && searchReturnFocus && typeof searchReturnFocus.focus === 'function') {
      focusWithoutScroll(searchReturnFocus);
    }
    var finishClose = function () {
      searchCloseTimer = 0;
      searchOverlay.hidden = true;
      searchOverlay.classList.remove('is-closing');
    };
    if (prefersReducedMotion()) {
      finishClose();
      return;
    }
    /* Let the dialog float up and fade before hiding it; pointer-events are
       switched off by .is-closing so it cannot be clicked mid-transition. */
    searchOverlay.classList.add('is-closing');
    searchCloseTimer = window.setTimeout(finishClose, 180);
  }

  if (searchTrigger) searchTrigger.addEventListener('click', openSearch);
  if (searchClose) searchClose.addEventListener('click', function () { closeSearch(); });
  if (searchOverlay) {
    searchOverlay.addEventListener('click', function (event) {
      if (event.target === searchOverlay) closeSearch();
    });
  }
  if (searchInput) {
    searchInput.addEventListener('input', function () { runSearch(searchQuery()); });
    searchInput.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowDown') { event.preventDefault(); setSearchActive(searchActive + 1); }
      else if (event.key === 'ArrowUp') { event.preventDefault(); setSearchActive(searchActive - 1); }
      else if (event.key === 'Enter') {
        event.preventDefault();
        if (searchActive >= 0) activateSearchHit(searchActive);
      }
    });
  }
  if (searchResults) {
    searchResults.addEventListener('click', function (event) {
      var btn = event.target && event.target.closest ? event.target.closest('.search-result') : null;
      if (btn) activateSearchHit(Number(btn.getAttribute('data-hit')));
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey) {
      var tag = (event.target && event.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (event.target && event.target.isContentEditable)) return;
      event.preventDefault();
      openSearch();
      return;
    }
    if (searchOpen && (event.key === 'Escape' || event.key === 'Esc')) {
      event.preventDefault();
      closeSearch();
    }
  });

  /* ------------------------------------------------------------------------
     Worked examples visibility switch
       - On the landing page it sits under the chapter cards, before chapter 1.
       - Once the landing page has scrolled past it appears in the top bar,
         immediately left of the search button.
       - Off by default, so no worked examples are shown.
     ------------------------------------------------------------------------ */

  var landingEl = document.getElementById('landing');
  var siteHeaderEl = document.querySelector('.site-header');
  var workedToggles = Array.prototype.slice.call(document.querySelectorAll('.worked-toggle'));
  var showWorkedExamples = false;
  var searchInitialised = false;

  function readWorkedState() {
    try {
      return window.localStorage.getItem(WE_KEY) === '1';
    } catch (error) {
      return false;
    }
  }

  function syncWorkedToggleUI() {
    for (var i = 0; i < workedToggles.length; i++) {
      workedToggles[i].setAttribute('aria-checked', showWorkedExamples ? 'true' : 'false');
    }
  }

  function setShowWorkedExamples(on, persist) {
    showWorkedExamples = !!on;
    root.classList.toggle('show-worked-examples', showWorkedExamples);
    syncWorkedToggleUI();
    if (persist) {
      try { window.localStorage.setItem(WE_KEY, showWorkedExamples ? '1' : '0'); } catch (error) { /* storage unavailable */ }
    }
    if (searchInitialised) buildSearchIndex();
    scheduleMeasure();
  }

  for (var wt = 0; wt < workedToggles.length; wt++) {
    workedToggles[wt].addEventListener('click', function () {
      setShowWorkedExamples(!showWorkedExamples, true);
    });
  }

  function updateLandingPassed() {
    if (!landingEl) return;
    var headerHeight = siteHeaderEl ? siteHeaderEl.offsetHeight : 0;
    var passed = landingEl.getBoundingClientRect().bottom <= headerHeight + 1;
    root.classList.toggle('landing-passed', passed);
  }

  if (chaptersRoot) {
    chaptersRoot.addEventListener('toggle', function () { scheduleMeasure(); }, true);
  }

  showWorkedExamples = readWorkedState();
  root.classList.toggle('show-worked-examples', showWorkedExamples);
  syncWorkedToggleUI();
  updateLandingPassed();

  buildSearchIndex();
  searchInitialised = true;

  /* ------------------------------------------------------------------------
     Formula tabs (section 1.2): role="tablist" widgets inside chapter HTML.
     Click, or use the arrow keys / Home / End, to switch the visible panel.
     ------------------------------------------------------------------------ */

  function setupFormulaTabs() {
    var widgets = chaptersRoot.querySelectorAll('[data-formula-tabs]');
    for (var w = 0; w < widgets.length; w++) {
      (function (widget) {
        var tabs = Array.prototype.slice.call(widget.querySelectorAll('[role="tab"]'));
        var panels = Array.prototype.slice.call(widget.querySelectorAll('[role="tabpanel"]'));
        if (!tabs.length) return;

        function select(index, moveFocus) {
          for (var i = 0; i < tabs.length; i++) {
            var on = i === index;
            tabs[i].setAttribute('aria-selected', on ? 'true' : 'false');
            tabs[i].tabIndex = on ? 0 : -1;
            if (panels[i]) {
              if (on) panels[i].removeAttribute('hidden');
              else panels[i].setAttribute('hidden', '');
            }
          }
          if (moveFocus && tabs[index]) focusWithoutScroll(tabs[index]);
          scheduleMeasure();
        }

        widget.addEventListener('click', function (event) {
          var btn = event.target && event.target.closest ? event.target.closest('[role="tab"]') : null;
          if (!btn || !widget.contains(btn)) return;
          var index = tabs.indexOf(btn);
          if (index >= 0) select(index, false);
        });

        widget.addEventListener('keydown', function (event) {
          var btn = event.target && event.target.closest ? event.target.closest('[role="tab"]') : null;
          if (!btn || !widget.contains(btn)) return;
          var index = tabs.indexOf(btn);
          if (index < 0) return;
          var next = -1;
          if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
          else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
          else if (event.key === 'Home') next = 0;
          else if (event.key === 'End') next = tabs.length - 1;
          if (next < 0) return;
          event.preventDefault();
          select(next, true);
        });
      })(widgets[w]);
    }
  }

  setupFormulaTabs();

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
