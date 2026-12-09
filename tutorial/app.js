import {
  UI_TEXT,
  PIPELINE_STAGES,
  ROSETTA_CONCEPTS,
  MODEL_CLASSES,
  SLICE_SCENARIOS,
  LINEAGE_STEPS,
  PROFILE_RULES,
  QUIZ_QUESTIONS,
  CLI_COMMANDS
} from './data.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

const state = {
  lang: 'en',
  activePipelineId: 'sdtm',
  activeRosettaKey: 'ItemGroup',
  activeClassId: 'MetaDataVersion',
  activeSliceId: 'sysbp',
  activeLineageStep: 0,
  versionSimV2: false,
  profileFlags: Object.fromEntries(PROFILE_RULES.map(r => [r.id, r.defaultOn])),
  quizAnswers: {}
};

function t(key) {
  return UI_TEXT[state.lang]?.[key] ?? UI_TEXT.en[key] ?? key;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function svgEl(tag, attrs = {}, textContent = null) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  if (textContent !== null) {
    el.textContent = textContent;
  }
  return el;
}

/* ==========================================================================
   1. Two-state Dark/Light Theme Toggle (Modern Web Guidance)
   ========================================================================== */
function initThemeToggle() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const toggleBtn = document.getElementById('theme-toggle');
  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function getStoredScheme() {
    try {
      const val = localStorage.getItem('color-scheme');
      return val === 'light' || val === 'dark' ? val : null;
    } catch (_) {
      return null;
    }
  }

  function applyMetaFromStorage() {
    const stored = getStoredScheme();
    meta.content = stored ?? 'light dark';
  }

  toggleBtn.addEventListener('click', () => {
    const systemPref = darkQuery.matches ? 'dark' : 'light';
    const currentRendered = getStoredScheme() ?? systemPref;
    const targetScheme = currentRendered === 'dark' ? 'light' : 'dark';

    try {
      if (targetScheme === systemPref) {
        localStorage.removeItem('color-scheme');
        meta.content = 'light dark';
      } else {
        localStorage.setItem('color-scheme', targetScheme);
        meta.content = targetScheme;
      }
    } catch (_) {
      // Still apply override visually even when storage is blocked
      meta.content = targetScheme === systemPref ? 'light dark' : targetScheme;
    }
  });

  window.addEventListener('storage', (event) => {
    if (event.key === 'color-scheme') {
      applyMetaFromStorage();
    }
  });
}

/* ==========================================================================
   2. Language Switcher (EN / ZH)
   ========================================================================== */
function initLanguageSwitcher() {
  try {
    const saved = localStorage.getItem('dds-tutorial-lang');
    if (saved === 'en' || saved === 'zh') {
      state.lang = saved;
    } else if (navigator.language && navigator.language.toLowerCase().startsWith('zh')) {
      state.lang = 'zh';
    }
  } catch (_) {}

  const buttons = document.querySelectorAll('.lang-option');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const nextLang = btn.dataset.lang;
      if (nextLang && nextLang !== state.lang) {
        state.lang = nextLang;
        try {
          localStorage.setItem('dds-tutorial-lang', state.lang);
        } catch (_) {}
        applyLanguage();
      }
    });
  });
}

function applyLanguage() {
  document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
  document.title = t('pageTitle');

  document.querySelectorAll('.lang-option').forEach(btn => {
    btn.setAttribute('aria-checked', String(btn.dataset.lang === state.lang));
  });

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key) {
      el.textContent = t(key);
    }
  });

  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    if (key) {
      el.setAttribute('aria-label', t(key));
    }
  });

  renderPipeline();
  renderRosetta();
  renderAnatomy();
  renderSlicePlayground();
  renderLineage();
  renderVersioning();
  renderProfileLab();
  renderQuiz();
  renderCliList();
}

/* ==========================================================================
   3. Scroll Progress & Scrollspy Fallbacks (Modern Web Guidance)
   ========================================================================== */
function initScrollEnhancements() {
  // Fallback for scroll-driven progress indicator
  if (!CSS.supports('animation-timeline', 'scroll()')) {
    const progressEl = document.getElementById('scroll-progress');
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressEl.style.transform = `scaleX(${ratio})`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();
  }

  // Scrollspy with scroll-target-group + IntersectionObserver fallback
  const tocLinks = Array.from(document.querySelectorAll('#toc-nav a'));
  const sections = Array.from(document.querySelectorAll('main > section[id]'));

  if (CSS.supports('scroll-target-group: auto')) {
    const syncAriaCurrent = () => {
      const currentLink = document.querySelector('#toc-nav a:target-current');
      tocLinks.forEach(link => {
        link.setAttribute('aria-current', link === currentLink ? 'true' : 'false');
      });
    };
    syncAriaCurrent();
    document.addEventListener('scrollend', syncAriaCurrent);
  } else {
    const setActive = (id) => {
      tocLinks.forEach(link => {
        const isActive = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('target-current', isActive);
        link.setAttribute('aria-current', isActive ? 'true' : 'false');
      });
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    sections.forEach(section => observer.observe(section));
    if (sections[0]) setActive(sections[0].id);
  }
}

/* ==========================================================================
   4. Accessible Tabs Utility (Modern Web Guidance)
   ========================================================================== */
function wireTabs(tablistEl, onSelect) {
  const tabs = Array.from(tablistEl.querySelectorAll('[role="tab"]'));

  function activate(tab, moveFocus = false) {
    tabs.forEach(item => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.toggleAttribute('focusgroupstart', selected);
      if (!Object.hasOwn(HTMLElement.prototype, 'focusGroup')) {
        item.tabIndex = selected ? 0 : -1;
      }
    });
    if (moveFocus) {
      tab.focus();
    }
    tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    onSelect(tab);
  }

  tabs.forEach((tab, idx) => {
    if (!Object.hasOwn(HTMLElement.prototype, 'focusGroup')) {
      tab.tabIndex = tab.getAttribute('aria-selected') === 'true' ? 0 : -1;
    }
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', (e) => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabs.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        activate(tabs[nextIdx], true);
      }
    });
  });
}

/* ==========================================================================
   5. Chapter 1: Interactive Clinical Pipeline SVG Diagram
   ========================================================================== */
function renderPipeline() {
  const svg = document.getElementById('pipeline-svg');
  const detail = document.getElementById('pipeline-detail');
  svg.replaceChildren();

  // Definitions for arrowheads
  const defs = svgEl('defs');
  const marker = svgEl('marker', {
    id: 'pipe-arrow',
    viewBox: '0 0 10 10',
    refX: '8',
    refY: '5',
    markerWidth: '6',
    markerHeight: '6',
    orient: 'auto-start-reverse'
  });
  marker.appendChild(svgEl('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: 'var(--ink-muted)' }));
  defs.appendChild(marker);
  svg.appendChild(defs);

  // DDS Backbone bar underneath
  const backboneLabel = state.lang === 'zh'
    ? 'DDS 机器可读元数据骨干契约 (LinkML / JSON)'
    : 'DDS Machine-Readable Metadata Backbone (LinkML / JSON)';

  svg.appendChild(svgEl('rect', {
    x: 24, y: 158, width: 912, height: 42, rx: 8,
    fill: 'var(--accent-soft)', stroke: 'var(--accent)', 'stroke-width': 1.5
  }));
  svg.appendChild(svgEl('text', {
    x: 480, y: 184, 'text-anchor': 'middle',
    fill: 'var(--accent)', 'font-size': 13, 'font-weight': 700
  }, backboneLabel));

  const boxW = 136;
  const boxH = 82;
  const boxY = 30;

  PIPELINE_STAGES.forEach((stage, i) => {
    const x = 24 + i * 155;
    const isActive = stage.id === state.activePipelineId;

    // Horizontal connector arrow to next stage
    if (i < PIPELINE_STAGES.length - 1) {
      svg.appendChild(svgEl('line', {
        x1: x + boxW + 3, y1: boxY + boxH / 2,
        x2: x + 152, y2: boxY + boxH / 2,
        stroke: 'var(--ink-muted)', 'stroke-width': 1.5,
        'marker-end': 'url(#pipe-arrow)'
      }));
    }

    // Vertical tap into DDS backbone
    svg.appendChild(svgEl('line', {
      x1: x + boxW / 2, y1: boxY + boxH,
      x2: x + boxW / 2, y2: 158,
      stroke: isActive ? `var(${stage.colorVar})` : 'var(--border)',
      'stroke-width': isActive ? 2.5 : 1.5,
      'stroke-dasharray': isActive ? '' : '4 3'
    }));
    svg.appendChild(svgEl('circle', {
      cx: x + boxW / 2, cy: 158, r: isActive ? 5 : 3.5,
      fill: isActive ? `var(${stage.colorVar})` : 'var(--border)'
    }));

    const g = svgEl('g', {
      class: 'svg-node',
      tabindex: '0',
      role: 'button',
      'aria-pressed': String(isActive),
      'aria-label': state.lang === 'zh' ? stage.titleZh : stage.titleEn
    });

    g.appendChild(svgEl('rect', {
      x, y: boxY, width: boxW, height: boxH, rx: 10,
      fill: isActive ? 'var(--surface)' : 'var(--surface)',
      stroke: isActive ? `var(${stage.colorVar})` : 'var(--border)',
      'stroke-width': isActive ? 2.5 : 1.25
    }));

    // Top color bar inside box
    g.appendChild(svgEl('rect', {
      x: x + 1, y: boxY + 1, width: boxW - 2, height: 6, rx: 4,
      fill: `var(${stage.colorVar})`,
      opacity: isActive ? 1 : 0.4
    }));

    g.appendChild(svgEl('text', {
      x: x + boxW / 2, y: boxY + 34, 'text-anchor': 'middle',
      fill: 'var(--ink-muted)', 'font-size': 12, 'font-weight': 600
    }, `0${i + 1}`));

    g.appendChild(svgEl('text', {
      x: x + boxW / 2, y: boxY + 58, 'text-anchor': 'middle',
      fill: isActive ? 'var(--ink)' : 'var(--ink)',
      'font-size': 13, 'font-weight': isActive ? 700 : 600
    }, state.lang === 'zh' ? stage.shortZh : stage.shortEn));

    const selectStage = () => {
      state.activePipelineId = stage.id;
      renderPipeline();
    };
    g.addEventListener('click', selectStage);
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectStage();
      }
    });
    svg.appendChild(g);
  });

  const active = PIPELINE_STAGES.find(s => s.id === state.activePipelineId) ?? PIPELINE_STAGES[0];
  detail.innerHTML = `
    <div class="inspector-grid">
      <div>
        <h3>${escapeHtml(state.lang === 'zh' ? active.titleZh : active.titleEn)}</h3>
        <p class="stage-note" style="margin-bottom: 10px;"><strong>${escapeHtml(t('pipelineCharterLabel'))}:</strong> ${escapeHtml(state.lang === 'zh' ? active.priorityZh : active.priorityEn)}</p>
        <p style="margin: 0; color: var(--ink-muted);">${escapeHtml(state.lang === 'zh' ? active.descZh : active.descEn)}</p>
      </div>
      <div>
        <span class="inspector-meta-label">${escapeHtml(t('pipelineClassesLabel'))}</span>
        <ul class="mono-list">
          ${active.classes.map(c => `<li>${escapeHtml(c)}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
}

/* ==========================================================================
   6. Chapter 2: Interactive Rosetta Stone Hub Diagram
   ========================================================================== */
function initRosettaTabs() {
  const tablist = document.getElementById('rosetta-tabs');
  tablist.replaceChildren();
  const keys = Object.keys(ROSETTA_CONCEPTS);

  keys.forEach((key, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.role = 'tab';
    btn.id = `rosetta-tab-${key}`;
    btn.dataset.concept = key;
    btn.textContent = key;
    const isSel = key === state.activeRosettaKey;
    btn.setAttribute('aria-selected', String(isSel));
    if (idx === 0) btn.setAttribute('focusgroupstart', '');
    tablist.appendChild(btn);
  });

  wireTabs(tablist, (tab) => {
    state.activeRosettaKey = tab.dataset.concept;
    renderRosetta();
  });
}

function renderRosetta() {
  const concept = ROSETTA_CONCEPTS[state.activeRosettaKey];
  const svg = document.getElementById('rosetta-svg');
  const detail = document.getElementById('rosetta-detail');
  svg.replaceChildren();

  const relColor = {
    exact: 'var(--accent-teal)',
    close: 'var(--accent)',
    narrow: 'var(--accent-violet)',
    related: 'var(--accent-amber)'
  };
  const relLabel = {
    exact: state.lang === 'zh' ? '精确映射' : 'exact',
    close: state.lang === 'zh' ? '近似映射' : 'close',
    narrow: state.lang === 'zh' ? '窄化映射' : 'narrow',
    related: state.lang === 'zh' ? '相关映射' : 'related'
  };

  // Layout: Hub on left-center (cx=115, cy=190), 5 target standards cleanly stacked on right (x=344)
  const hubX = 115;
  const hubY = 190;
  const targetX = 344;
  const targetW = 336;
  const startY = 38;
  const stepY = 74;

  concept.targets.forEach((tgt, i) => {
    const ty = startY + i * stepY;
    const midX = 242;
    const color = relColor[tgt.rel];
    const rawUri = tgt.uris[0];
    const displayUri = rawUri.length > 38 ? `${rawUri.slice(0, 35)}...` : rawUri;

    // Smooth cubic bezier link
    svg.appendChild(svgEl('path', {
      d: `M ${hubX + 86} ${hubY} C ${midX} ${hubY}, ${midX} ${ty}, ${targetX} ${ty}`,
      fill: 'none',
      stroke: color,
      'stroke-width': 2.2
    }));

    // Relationship label pill along curve
    const lx = 270;
    const ly = ty + (hubY - ty) * 0.16;
    svg.appendChild(svgEl('rect', {
      x: lx - 32, y: ly - 10, width: 64, height: 20, rx: 4,
      fill: 'var(--surface)', stroke: color, 'stroke-width': 1
    }));
    svg.appendChild(svgEl('text', {
      x: lx, y: ly + 4, 'text-anchor': 'middle',
      fill: color, 'font-size': 11.5, 'font-weight': 700
    }, relLabel[tgt.rel]));

    // Target standard box
    svg.appendChild(svgEl('rect', {
      x: targetX, y: ty - 26, width: targetW, height: 52, rx: 8,
      fill: 'var(--surface)', stroke: color, 'stroke-width': 1.5
    }));
    svg.appendChild(svgEl('text', {
      x: targetX + 14, y: ty - 5,
      fill: 'var(--ink)', 'font-size': 13, 'font-weight': 700
    }, tgt.std));
    svg.appendChild(svgEl('text', {
      x: targetX + 14, y: ty + 14,
      fill: 'var(--ink-muted)', 'font-size': 11.5, 'font-family': 'var(--font-mono)'
    }, displayUri));
  });

  // Central DDS Hub box
  svg.appendChild(svgEl('rect', {
    x: 24, y: hubY - 46, width: 178, height: 92, rx: 12,
    fill: 'var(--accent)', stroke: 'var(--accent)', 'stroke-width': 2
  }));
  svg.appendChild(svgEl('text', {
    x: 113, y: hubY - 12, 'text-anchor': 'middle',
    fill: 'var(--accent-ink)', 'font-size': 12, 'font-weight': 600, opacity: 0.85
  }, 'DDS LinkML Class'));
  svg.appendChild(svgEl('text', {
    x: 113, y: hubY + 14, 'text-anchor': 'middle',
    fill: 'var(--accent-ink)', 'font-size': 16, 'font-weight': 800, 'font-family': 'var(--font-mono)'
  }, concept.name));

  // Right-hand inspector
  detail.innerHTML = `
    <h3>${escapeHtml(concept.name)}</h3>
    <p class="rosetta-summary">${escapeHtml(state.lang === 'zh' ? concept.summaryZh : concept.summaryEn)}</p>
    <p class="inspector-meta-label">${escapeHtml(t('rosettaDetailHeading'))}</p>
    <div class="mapping-rows">
      ${concept.targets.map(tgt => `
        <div class="mapping-row">
          <div class="mapping-row-head">
            <span class="mapping-std">${escapeHtml(tgt.std)}</span>
            <span class="mapping-rel rel-${tgt.rel}">${escapeHtml(relLabel[tgt.rel])}</span>
          </div>
          <div class="mapping-uris">${tgt.uris.map(escapeHtml).join(', ')}</div>
        </div>
      `).join('')}
    </div>
  `;
}

/* ==========================================================================
   7. Chapter 3: Interactive Class & Mixin Architecture Map
   ========================================================================== */
const ANATOMY_NODES = {
  MetaDataVersion:         { x: 240, y: 46,  w: 200, h: 46, color: '--accent' },
  ItemGroup:               { x: 40,  y: 176, w: 170, h: 46, color: '--accent' },
  Item:                    { x: 255, y: 176, w: 170, h: 46, color: '--accent' },
  CodeList:                { x: 470, y: 176, w: 170, h: 46, color: '--accent' },
  Origin:                  { x: 24,  y: 306, w: 136, h: 46, color: '--accent-teal' },
  Method:                  { x: 184, y: 306, w: 136, h: 46, color: '--accent-teal' },
  WhereClause:             { x: 344, y: 306, w: 142, h: 46, color: '--accent-teal' },
  Condition:               { x: 510, y: 306, w: 144, h: 46, color: '--accent-teal' },
  ReifiedConcept:          { x: 24,  y: 446, w: 185, h: 46, color: '--accent-violet' },
  DataStructureDefinition: { x: 235, y: 446, w: 224, h: 46, color: '--accent-amber' },
  DataProduct:             { x: 485, y: 446, w: 170, h: 46, color: '--accent-amber' }
};

const ANATOMY_EDGES = [
  ['MetaDataVersion', 'ItemGroup'],
  ['MetaDataVersion', 'Item'],
  ['MetaDataVersion', 'CodeList'],
  ['ItemGroup', 'Item'],
  ['Item', 'CodeList'],
  ['Item', 'Origin'],
  ['Item', 'Method'],
  ['Item', 'WhereClause'],
  ['WhereClause', 'Condition'],
  ['ItemGroup', 'DataStructureDefinition'],
  ['ItemGroup', 'ReifiedConcept'],
  ['MetaDataVersion', 'DataProduct']
];

function renderAnatomy() {
  const svg = document.getElementById('anatomy-svg');
  const inspector = document.getElementById('anatomy-inspector');
  svg.replaceChildren();

  const bands = [
    { y: 12,  h: 98,  label: t('anatomyLayerRoot') },
    { y: 134, h: 106, label: t('anatomyLayerCore') },
    { y: 264, h: 108, label: t('anatomyLayerLogic') },
    { y: 400, h: 114, label: t('anatomyLayerCube') }
  ];

  bands.forEach(b => {
    svg.appendChild(svgEl('rect', {
      x: 10, y: b.y, width: 660, height: b.h, rx: 10,
      fill: 'var(--surface)', opacity: 0.55,
      stroke: 'var(--border)', 'stroke-width': 1, 'stroke-dasharray': '4 4'
    }));
    svg.appendChild(svgEl('text', {
      x: 22, y: b.y + 20,
      fill: 'var(--ink-muted)', 'font-size': 12, 'font-weight': 700
    }, b.label));
  });

  // Edges
  ANATOMY_EDGES.forEach(([fromId, toId]) => {
    const a = ANATOMY_NODES[fromId];
    const b = ANATOMY_NODES[toId];
    const highlight = fromId === state.activeClassId || toId === state.activeClassId;
    svg.appendChild(svgEl('line', {
      x1: a.x + a.w / 2, y1: a.y + a.h / 2,
      x2: b.x + b.w / 2, y2: b.y + b.h / 2,
      stroke: highlight ? 'var(--accent)' : 'var(--border)',
      'stroke-width': highlight ? 2.2 : 1.25,
      opacity: highlight ? 1 : 0.75
    }));
  });

  // Nodes
  MODEL_CLASSES.forEach(cls => {
    const pos = ANATOMY_NODES[cls.id];
    const isActive = cls.id === state.activeClassId;
    const g = svgEl('g', {
      class: 'svg-node',
      tabindex: '0',
      role: 'button',
      'aria-pressed': String(isActive),
      'aria-label': cls.id
    });

    g.appendChild(svgEl('rect', {
      x: pos.x, y: pos.y, width: pos.w, height: pos.h, rx: 8,
      fill: isActive ? `var(${pos.color})` : 'var(--surface)',
      stroke: `var(${pos.color})`,
      'stroke-width': isActive ? 2.5 : 1.5
    }));

    g.appendChild(svgEl('text', {
      x: pos.x + pos.w / 2, y: pos.y + 29, 'text-anchor': 'middle',
      fill: isActive ? 'var(--accent-ink)' : 'var(--ink)',
      'font-size': 13, 'font-weight': 700, 'font-family': 'var(--font-mono)'
    }, cls.id));

    const onSelect = () => {
      state.activeClassId = cls.id;
      renderAnatomy();
    };
    g.addEventListener('click', onSelect);
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onSelect();
      }
    });
    svg.appendChild(g);
  });

  const active = MODEL_CLASSES.find(c => c.id === state.activeClassId) ?? MODEL_CLASSES[0];
  inspector.innerHTML = `
    <h3>${escapeHtml(active.id)}</h3>
    <p class="stage-note" style="margin-bottom: 10px;">${escapeHtml(state.lang === 'zh' ? active.roleZh : active.roleEn)}</p>
    <p style="margin: 0 0 12px; color: var(--ink-muted);">${escapeHtml(state.lang === 'zh' ? active.descZh : active.descEn)}</p>
    <dl class="meta-kv">
      <dt>${escapeHtml(t('anatomyInspectorInherits'))}</dt>
      <dd>${escapeHtml(active.inherits)}</dd>
      <dt>${escapeHtml(t('anatomyInspectorMixins'))}</dt>
      <dd>${active.mixins.length ? active.mixins.map(escapeHtml).join(', ') : 'None'}</dd>
    </dl>
    <span class="inspector-meta-label">${escapeHtml(t('anatomyInspectorSlots'))}</span>
    <ul class="mono-list" style="margin-bottom: 14px;">
      ${active.slots.map(s => `<li>${escapeHtml(s)}</li>`).join('')}
    </ul>
    <span class="inspector-meta-label">${escapeHtml(t('anatomyInspectorJson'))}</span>
    <pre class="code-block"><code>${escapeHtml(active.json)}</code></pre>
  `;
}

/* ==========================================================================
   8. Chapter 4: Interactive ValueList Slice & WhereClause Evaluator
   ========================================================================== */
function renderSlicePlayground() {
  const controls = document.getElementById('slice-controls');
  const preview = document.getElementById('slice-record-preview');
  const svg = document.getElementById('slice-svg');
  const result = document.getElementById('slice-result');

  controls.replaceChildren();
  SLICE_SCENARIOS.forEach(sc => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'seg-btn';
    btn.role = 'radio';
    btn.setAttribute('aria-checked', String(sc.id === state.activeSliceId));
    btn.textContent = state.lang === 'zh' ? sc.labelZh : sc.labelEn;
    btn.addEventListener('click', () => {
      state.activeSliceId = sc.id;
      renderSlicePlayground();
    });
    controls.appendChild(btn);
  });

  const active = SLICE_SCENARIOS.find(s => s.id === state.activeSliceId) ?? SLICE_SCENARIOS[0];

  preview.innerHTML = `
    <table class="data-table">
      <thead>
        <tr><th>DOMAIN</th><th>VSTESTCD</th><th>VSORRES</th><th>VSORRESU</th><th>VSSTAT</th></tr>
      </thead>
      <tbody>
        <tr>
          <td>VS</td>
          <td><strong>${escapeHtml(active.row.VSTESTCD)}</strong></td>
          <td>${escapeHtml(active.row.VSORRES || '(empty)')}</td>
          <td>${escapeHtml(active.row.VSORRESU || '(empty)')}</td>
          <td><strong>${escapeHtml(active.row.VSSTAT || '(empty)')}</strong></td>
        </tr>
      </tbody>
    </table>
  `;

  // Render SVG Boolean evaluation tree
  svg.replaceChildren();

  const condNodes = [
    { id: 'cSysbp', y: 24,  label: 'VSTESTCD EQ "SYSBP"', val: active.conds.cSysbp },
    { id: 'cDiabp', y: 94,  label: 'VSTESTCD EQ "DIABP"', val: active.conds.cDiabp },
    { id: 'cDone',  y: 164, label: 'VSSTAT NE "NOT DONE"', val: active.conds.cDone },
    { id: 'cTemp',  y: 234, label: 'VSTESTCD EQ "TEMP"', val: active.conds.cTemp }
  ];

  const wcNodes = [
    { id: 'wcSysbp', y: 40,  label: 'WC.SYSBP', sub: 'AND', val: active.wcs.wcSysbp },
    { id: 'wcDiabp', y: 132, label: 'WC.DIABP', sub: 'AND', val: active.wcs.wcDiabp },
    { id: 'wcTemp',  y: 224, label: 'WC.TEMP',  sub: 'AND', val: active.wcs.wcTemp }
  ];

  const itemNodes = [
    { id: 'IT.VS.VSORRES.BP',   y: 66,  label: 'IT.VS.VSORRES.BP',   sub: 'applicableWhen: OR', matched: active.matchedItem === 'IT.VS.VSORRES.BP' },
    { id: 'IT.VS.VSORRES.TEMP', y: 204, label: 'IT.VS.VSORRES.TEMP', sub: 'applicableWhen: [WC.TEMP]', matched: active.matchedItem === 'IT.VS.VSORRES.TEMP' }
  ];

  const cMap = Object.fromEntries(condNodes.map(n => [n.id, n]));
  const wMap = Object.fromEntries(wcNodes.map(n => [n.id, n]));

  const condToWc = [
    ['cSysbp', 'wcSysbp'],
    ['cDone',  'wcSysbp'],
    ['cDiabp', 'wcDiabp'],
    ['cDone',  'wcDiabp'],
    ['cTemp',  'wcTemp'],
    ['cDone',  'wcTemp']
  ];

  const wcToItem = [
    ['wcSysbp', itemNodes[0]],
    ['wcDiabp', itemNodes[0]],
    ['wcTemp',  itemNodes[1]]
  ];

  // Draw Cond -> WC edges
  condToWc.forEach(([cid, wid]) => {
    const c = cMap[cid];
    const w = wMap[wid];
    const activeEdge = c.val && w.val;
    svg.appendChild(svgEl('path', {
      d: `M 250 ${c.y + 24} C 305 ${c.y + 24}, 305 ${w.y + 26}, 360 ${w.y + 26}`,
      fill: 'none',
      stroke: activeEdge ? 'var(--accent-teal)' : 'var(--border)',
      'stroke-width': activeEdge ? 2.5 : 1.3
    }));
  });

  // Draw WC -> ValueList Item edges
  wcToItem.forEach(([wid, item]) => {
    const w = wMap[wid];
    const activeEdge = w.val && item.matched;
    svg.appendChild(svgEl('path', {
      d: `M 548 ${w.y + 26} C 600 ${w.y + 26}, 600 ${item.y + 32}, 652 ${item.y + 32}`,
      fill: 'none',
      stroke: activeEdge ? 'var(--accent)' : 'var(--border)',
      'stroke-width': activeEdge ? 2.8 : 1.3
    }));
  });

  // Column labels
  svg.appendChild(svgEl('text', { x: 24, y: 14, fill: 'var(--ink-muted)', 'font-size': 12, 'font-weight': 700 }, 'Condition (RangeCheck)'));
  svg.appendChild(svgEl('text', { x: 360, y: 14, fill: 'var(--ink-muted)', 'font-size': 12, 'font-weight': 700 }, `WhereClause (${t('sliceAndLabel')})`));
  svg.appendChild(svgEl('text', { x: 652, y: 14, fill: 'var(--ink-muted)', 'font-size': 12, 'font-weight': 700 }, `ValueList Slice (${t('sliceOrLabel')})`));

  // Draw Conditions
  condNodes.forEach(c => {
    svg.appendChild(svgEl('rect', {
      x: 24, y: c.y, width: 226, height: 48, rx: 8,
      fill: c.val ? 'var(--accent-teal-soft)' : 'var(--surface)',
      stroke: c.val ? 'var(--accent-teal)' : 'var(--border)',
      'stroke-width': c.val ? 2 : 1.2
    }));
    svg.appendChild(svgEl('text', {
      x: 36, y: c.y + 21, fill: 'var(--ink)', 'font-size': 12, 'font-family': 'var(--font-mono)', 'font-weight': 600
    }, c.label));
    svg.appendChild(svgEl('text', {
      x: 36, y: c.y + 39, fill: c.val ? 'var(--accent-teal)' : 'var(--ink-muted)', 'font-size': 12, 'font-weight': 700
    }, c.val ? 'TRUE' : 'FALSE'));
  });

  // Draw WhereClauses
  wcNodes.forEach(w => {
    svg.appendChild(svgEl('rect', {
      x: 360, y: w.y, width: 188, height: 52, rx: 8,
      fill: w.val ? 'var(--accent-teal-soft)' : 'var(--surface)',
      stroke: w.val ? 'var(--accent-teal)' : 'var(--border)',
      'stroke-width': w.val ? 2.2 : 1.2
    }));
    svg.appendChild(svgEl('text', {
      x: 374, y: w.y + 22, fill: 'var(--ink)', 'font-size': 13, 'font-family': 'var(--font-mono)', 'font-weight': 700
    }, w.label));
    svg.appendChild(svgEl('text', {
      x: 374, y: w.y + 41, fill: w.val ? 'var(--accent-teal)' : 'var(--ink-muted)', 'font-size': 12, 'font-weight': 700
    }, `${w.sub} -> ${w.val ? 'TRUE' : 'FALSE'}`));
  });

  // Draw ValueList Items
  itemNodes.forEach(it => {
    svg.appendChild(svgEl('rect', {
      x: 652, y: it.y, width: 244, height: 64, rx: 10,
      fill: it.matched ? 'var(--accent)' : 'var(--surface)',
      stroke: it.matched ? 'var(--accent)' : 'var(--border)',
      'stroke-width': it.matched ? 2.5 : 1.2
    }));
    svg.appendChild(svgEl('text', {
      x: 668, y: it.y + 27,
      fill: it.matched ? 'var(--accent-ink)' : 'var(--ink)',
      'font-size': 13, 'font-family': 'var(--font-mono)', 'font-weight': 700
    }, it.label));
    svg.appendChild(svgEl('text', {
      x: 668, y: it.y + 48,
      fill: it.matched ? 'var(--accent-ink)' : 'var(--ink-muted)',
      'font-size': 12, opacity: it.matched ? 0.92 : 1
    }, it.sub));
  });

  result.innerHTML = `
    <h3>${escapeHtml(active.matchedItem ? `${t('sliceResultMatched')}: ${active.matchedItem}` : t('sliceResultNone'))}</h3>
    <p class="stage-note" style="margin-bottom: 6px;"><strong>${escapeHtml(state.lang === 'zh' ? active.matchedLabelZh : active.matchedLabelEn)}</strong></p>
    <p style="margin: 0; color: var(--ink-muted);">${escapeHtml(state.lang === 'zh' ? active.reasonZh : active.reasonEn)}</p>
  `;
}

/* ==========================================================================
   9. Chapter 5: Interactive Lineage & Method Stepper
   ========================================================================== */
function initLineageControls() {
  document.getElementById('lineage-prev').addEventListener('click', () => {
    if (state.activeLineageStep > 0) {
      state.activeLineageStep -= 1;
      renderLineage();
    }
  });
  document.getElementById('lineage-next').addEventListener('click', () => {
    if (state.activeLineageStep < LINEAGE_STEPS.length - 1) {
      state.activeLineageStep += 1;
      renderLineage();
    }
  });
}

function renderLineage() {
  const svg = document.getElementById('lineage-svg');
  const detail = document.getElementById('lineage-detail');
  const counter = document.getElementById('lineage-counter');
  const prevBtn = document.getElementById('lineage-prev');
  const nextBtn = document.getElementById('lineage-next');

  const idx = state.activeLineageStep;
  counter.textContent = `${t('lineageStepLabel')} ${idx + 1} / ${LINEAGE_STEPS.length}`;
  prevBtn.disabled = idx === 0;
  nextBtn.disabled = idx === LINEAGE_STEPS.length - 1;

  svg.replaceChildren();
  const defs = svgEl('defs');
  const marker = svgEl('marker', {
    id: 'lin-arrow', viewBox: '0 0 10 10', refX: '8', refY: '5',
    markerWidth: '6', markerHeight: '6', orient: 'auto-start-reverse'
  });
  marker.appendChild(svgEl('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: 'var(--accent)' }));
  defs.appendChild(marker);
  svg.appendChild(defs);

  const nodes = [
    { x: 20,  title: 'RAW_VS.BP_SYS',    sub: 'Origin: Collected',     color: '--accent-teal' },
    { x: 252, title: 'MT.VS.STD_BP_NUM', sub: 'FormalExpression (SQL)', color: '--accent-amber' },
    { x: 484, title: 'VS.VSSTRESN',      sub: 'Origin: Derived',       color: '--accent' },
    { x: 716, title: 'ADVS.AVAL',        sub: 'Origin: Predecessor',   color: '--accent-violet' }
  ];

  const edgeLabels = ['Parameter.items', 'Item.method', 'wasDerivedFrom'];

  nodes.forEach((n, i) => {
    const isCurrent = i === idx;
    const isReached = i <= idx;

    if (i < nodes.length - 1) {
      const activeLine = i < idx;
      svg.appendChild(svgEl('line', {
        x1: n.x + 188, y1: 102, x2: nodes[i + 1].x - 6, y2: 102,
        stroke: activeLine ? 'var(--accent)' : 'var(--border)',
        'stroke-width': activeLine ? 2.5 : 1.5,
        'marker-end': activeLine ? 'url(#lin-arrow)' : ''
      }));
      svg.appendChild(svgEl('text', {
        x: (n.x + 188 + nodes[i + 1].x) / 2, y: 88, 'text-anchor': 'middle',
        fill: activeLine ? 'var(--accent)' : 'var(--ink-muted)',
        'font-size': 11, 'font-family': 'var(--font-mono)', 'font-weight': 600
      }, edgeLabels[i]));
    }

    const g = svgEl('g', {
      class: 'svg-node',
      tabindex: '0',
      role: 'button',
      'aria-pressed': String(isCurrent),
      'aria-label': n.title
    });

    g.appendChild(svgEl('rect', {
      x: n.x, y: 54, width: 184, height: 96, rx: 10,
      fill: isCurrent ? `var(${n.color})` : 'var(--surface)',
      stroke: isReached ? `var(${n.color})` : 'var(--border)',
      'stroke-width': isCurrent ? 2.5 : 1.5
    }));

    g.appendChild(svgEl('text', {
      x: n.x + 92, y: 82, 'text-anchor': 'middle',
      fill: isCurrent ? 'var(--accent-ink)' : 'var(--ink-muted)',
      'font-size': 12, 'font-weight': 700, opacity: isCurrent ? 0.85 : 1
    }, `${state.lang === 'zh' ? LINEAGE_STEPS[i].badgeZh : LINEAGE_STEPS[i].badgeEn} · 0${i + 1}`));

    g.appendChild(svgEl('text', {
      x: n.x + 92, y: 108, 'text-anchor': 'middle',
      fill: isCurrent ? 'var(--accent-ink)' : 'var(--ink)',
      'font-size': 13.5, 'font-weight': 700, 'font-family': 'var(--font-mono)'
    }, n.title));

    g.appendChild(svgEl('text', {
      x: n.x + 92, y: 132, 'text-anchor': 'middle',
      fill: isCurrent ? 'var(--accent-ink)' : 'var(--ink-muted)',
      'font-size': 12
    }, n.sub));

    const selectStep = () => {
      state.activeLineageStep = i;
      renderLineage();
    };
    g.addEventListener('click', selectStep);
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectStep();
      }
    });
    svg.appendChild(g);
  });

  const stepData = LINEAGE_STEPS[idx];
  detail.innerHTML = `
    <div>
      <h3>${escapeHtml(state.lang === 'zh' ? stepData.titleZh : stepData.titleEn)}</h3>
      <p style="margin: 0; color: var(--ink-muted);">${escapeHtml(state.lang === 'zh' ? stepData.descZh : stepData.descEn)}</p>
    </div>
    <div>
      <pre class="code-block" style="margin-top: 0;"><code>${escapeHtml(stepData.json)}</code></pre>
    </div>
  `;
}

/* ==========================================================================
   10. Chapter 6: Copy-and-Link vs Traditional Inheritance Simulator
   ========================================================================== */
function initVersioningToggle() {
  const input = document.getElementById('version-sim-toggle');
  input.addEventListener('change', () => {
    state.versionSimV2 = input.checked;
    renderVersioning();
  });
}

function renderVersioning() {
  const v2 = state.versionSimV2;
  document.getElementById('version-sim-state').textContent = v2
    ? t('versioningToggleOn')
    : t('versioningToggleOff');

  // Traditional Inheritance SVG
  const tradSvg = document.getElementById('version-trad-svg');
  tradSvg.replaceChildren();
  const tradStroke = v2 ? 'var(--danger)' : 'var(--accent)';
  const stdLabel = v2 ? 'CDISC Standard v2.0 (Updated)' : 'CDISC Standard v1.0';
  const studySub = v2
    ? (state.lang === 'zh' ? '级联变更：已递交规范被意外改写' : 'Cascade change: submitted study altered')
    : (state.lang === 'zh' ? '动态继承自 Standard v1.0' : 'Inherits live from Standard v1.0');

  tradSvg.appendChild(svgEl('rect', {
    x: 85, y: 20, width: 250, height: 54, rx: 8,
    fill: v2 ? 'var(--danger-soft)' : 'var(--surface)',
    stroke: tradStroke, 'stroke-width': 2
  }));
  tradSvg.appendChild(svgEl('text', {
    x: 210, y: 52, 'text-anchor': 'middle',
    fill: v2 ? 'var(--danger)' : 'var(--ink)', 'font-size': 13, 'font-weight': 700
  }, stdLabel));

  tradSvg.appendChild(svgEl('line', {
    x1: 210, y1: 74, x2: 210, y2: 146,
    stroke: tradStroke, 'stroke-width': 2.5, 'stroke-dasharray': v2 ? '5 3' : ''
  }));
  tradSvg.appendChild(svgEl('text', {
    x: 222, y: 115, fill: tradStroke, 'font-size': 12, 'font-weight': 600
  }, state.lang === 'zh' ? '实时继承 (extends)' : 'live extends'));

  tradSvg.appendChild(svgEl('rect', {
    x: 55, y: 148, width: 310, height: 74, rx: 8,
    fill: v2 ? 'var(--danger-soft)' : 'var(--surface)',
    stroke: tradStroke, 'stroke-width': 2
  }));
  tradSvg.appendChild(svgEl('text', {
    x: 210, y: 178, 'text-anchor': 'middle',
    fill: 'var(--ink)', 'font-size': 13.5, 'font-weight': 700
  }, 'Study ABC v1.3 (Locked Submission)'));
  tradSvg.appendChild(svgEl('text', {
    x: 210, y: 202, 'text-anchor': 'middle',
    fill: v2 ? 'var(--danger)' : 'var(--ink-muted)', 'font-size': 12, 'font-weight': 600
  }, studySub));

  // DDS Copy-and-Link SVG
  const ddsSvg = document.getElementById('version-dds-svg');
  ddsSvg.replaceChildren();

  // Standard v1.0 box
  ddsSvg.appendChild(svgEl('rect', {
    x: 18, y: 20, width: 175, height: 50, rx: 8,
    fill: 'var(--surface)', stroke: 'var(--accent-teal)', 'stroke-width': 1.8
  }));
  ddsSvg.appendChild(svgEl('text', {
    x: 105, y: 49, 'text-anchor': 'middle',
    fill: 'var(--ink)', 'font-size': 12.5, 'font-weight': 700
  }, 'Standard v1.0'));

  // Standard v2.0 box (appears clearly when simulated)
  ddsSvg.appendChild(svgEl('rect', {
    x: 226, y: 20, width: 175, height: 50, rx: 8,
    fill: v2 ? 'var(--accent-soft)' : 'var(--surface)',
    stroke: v2 ? 'var(--accent)' : 'var(--border)',
    'stroke-width': v2 ? 2 : 1.2,
    opacity: v2 ? 1 : 0.4
  }));
  ddsSvg.appendChild(svgEl('text', {
    x: 313, y: 49, 'text-anchor': 'middle',
    fill: v2 ? 'var(--accent)' : 'var(--ink-muted)', 'font-size': 12.5, 'font-weight': 700,
    opacity: v2 ? 1 : 0.55
  }, 'Standard v2.0'));

  // Link Study ABC -> Standard v1.0
  ddsSvg.appendChild(svgEl('line', {
    x1: 105, y1: 148, x2: 105, y2: 72,
    stroke: 'var(--accent-teal)', 'stroke-width': 2
  }));
  ddsSvg.appendChild(svgEl('text', {
    x: 105, y: 115, 'text-anchor': 'middle',
    fill: 'var(--accent-teal)', 'font-size': 11, 'font-family': 'var(--font-mono)', 'font-weight': 700
  }, 'wasDerivedFrom'));

  // Study ABC immutable snapshot
  ddsSvg.appendChild(svgEl('rect', {
    x: 18, y: 148, width: 175, height: 74, rx: 8,
    fill: 'var(--accent-teal-soft)', stroke: 'var(--accent-teal)', 'stroke-width': 2
  }));
  ddsSvg.appendChild(svgEl('text', {
    x: 105, y: 178, 'text-anchor': 'middle',
    fill: 'var(--ink)', 'font-size': 13, 'font-weight': 700
  }, 'Study ABC v1.3'));
  ddsSvg.appendChild(svgEl('text', {
    x: 105, y: 200, 'text-anchor': 'middle',
    fill: 'var(--accent-teal)', 'font-size': 11.5, 'font-weight': 700
  }, state.lang === 'zh' ? '不可变完整快照' : 'Immutable Snapshot'));

  // Optional Study XYZ adopting v2.0
  if (v2) {
    ddsSvg.appendChild(svgEl('line', {
      x1: 313, y1: 148, x2: 313, y2: 72,
      stroke: 'var(--accent)', 'stroke-width': 2
    }));
    ddsSvg.appendChild(svgEl('text', {
      x: 313, y: 115, 'text-anchor': 'middle',
      fill: 'var(--accent)', 'font-size': 11, 'font-family': 'var(--font-mono)', 'font-weight': 700
    }, 'wasDerivedFrom'));

    ddsSvg.appendChild(svgEl('rect', {
      x: 226, y: 148, width: 175, height: 74, rx: 8,
      fill: 'var(--accent-soft)', stroke: 'var(--accent)', 'stroke-width': 2
    }));
    ddsSvg.appendChild(svgEl('text', {
      x: 313, y: 178, 'text-anchor': 'middle',
      fill: 'var(--ink)', 'font-size': 13, 'font-weight': 700
    }, 'Study XYZ v1.0'));
    ddsSvg.appendChild(svgEl('text', {
      x: 313, y: 200, 'text-anchor': 'middle',
      fill: 'var(--accent)', 'font-size': 11.5, 'font-weight': 700
    }, state.lang === 'zh' ? '显式采用 v2.0' : 'Adopts v2.0 explicitly'));
  }

  const tradStatus = document.getElementById('version-trad-status');
  const ddsStatus = document.getElementById('version-dds-status');
  tradStatus.textContent = v2 ? t('versioningTradStatusBreak') : t('versioningTradStatusOk');
  tradStatus.className = `compare-status ${v2 ? 'status-danger' : ''}`;
  ddsStatus.textContent = v2 ? t('versioningDdsStatusSafe') : t('versioningDdsStatusOk');
  ddsStatus.className = `compare-status ${v2 ? 'status-safe' : ''}`;
}

/* ==========================================================================
   11. Chapter 7: Interactive DDS Profile Resolver (R1-R7 Simulator)
   ========================================================================== */
function initProfileTabs() {
  const tablist = document.getElementById('profile-output-tabs');
  const panels = [
    document.getElementById('panel-yaml'),
    document.getElementById('panel-schema')
  ];

  function selectPanel(tab) {
    const isYaml = tab.id === 'tab-yaml';
    panels[0].hidden = !isYaml;
    panels[1].hidden = isYaml ? 'until-found' : false;
    panels[0].tabIndex = isYaml ? 0 : -1;
    panels[1].tabIndex = isYaml ? -1 : 0;
  }

  wireTabs(tablist, selectPanel);

  // Sync tab state when browser Find-in-Page reveals a hidden="until-found" panel
  panels.forEach((panel, i) => {
    panel.addEventListener('beforematch', () => {
      const targetTab = document.getElementById(i === 0 ? 'tab-yaml' : 'tab-schema');
      targetTab.click();
    });
  });
}

function renderProfileLab() {
  const list = document.getElementById('profile-rules-list');
  const svg = document.getElementById('profile-svg');
  const banner = document.getElementById('profile-status-banner');
  const yamlOut = document.getElementById('profile-yaml-out');
  const schemaOut = document.getElementById('profile-schema-out');

  list.replaceChildren();
  PROFILE_RULES.forEach(rule => {
    const checked = Boolean(state.profileFlags[rule.id]);
    const label = document.createElement('label');
    label.className = `rule-toggle-row${!rule.valid && checked ? ' is-invalid-rule' : ''}`;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = checked;
    checkbox.addEventListener('change', () => {
      state.profileFlags[rule.id] = checkbox.checked;
      renderProfileLab();
    });

    const textWrap = document.createElement('span');
    textWrap.innerHTML = `
      <strong>${escapeHtml(state.lang === 'zh' ? rule.labelZh : rule.labelEn)}</strong>
      <span class="rule-tag-inline">${escapeHtml(rule.ruleTag)}</span>
    `;

    label.appendChild(checkbox);
    label.appendChild(textWrap);
    list.appendChild(label);
  });

  // Evaluate reachability and validity
  const pruned = Boolean(state.profileFlags.pruneCube);
  const hasExt = Boolean(state.profileFlags.declaredExt);
  const hasError = Boolean(state.profileFlags.illegalLoosen);

  // Draw reachability SVG
  svg.replaceChildren();

  const root = { x: 165, y: 16, w: 170, h: 42 };
  const coreNodes = [
    { x: 16,  y: 108, w: 138, h: 40, label: 'ItemGroup & Slices', active: true },
    { x: 178, y: 108, w: 142, h: 40, label: 'Item & Origin',      active: true },
    { x: 344, y: 108, w: 138, h: 40, label: 'CodeList & WC',      active: true }
  ];
  const optNodes = [
    { x: 16,  y: 212, w: 142, h: 44, label: 'SDMX DataCube', active: !pruned },
    { x: 178, y: 212, w: 142, h: 44, label: 'DataProduct',   active: !pruned },
    { x: 340, y: 212, w: 142, h: 44, label: 'Analysis / Display', active: !pruned }
  ];

  // Edges root -> core
  coreNodes.forEach(n => {
    svg.appendChild(svgEl('line', {
      x1: root.x + root.w / 2, y1: root.y + root.h,
      x2: n.x + n.w / 2, y2: n.y,
      stroke: 'var(--accent)', 'stroke-width': 2
    }));
  });

  // Edges root -> optional subtrees (pruned when max_cardinality: 0)
  optNodes.forEach(n => {
    svg.appendChild(svgEl('line', {
      x1: root.x + root.w / 2, y1: root.y + root.h,
      x2: n.x + n.w / 2, y2: n.y,
      stroke: n.active ? 'var(--accent-amber)' : 'var(--border)',
      'stroke-width': n.active ? 1.8 : 1.2,
      'stroke-dasharray': n.active ? '' : '4 4',
      opacity: n.active ? 0.9 : 0.45
    }));
  });

  // Root node
  svg.appendChild(svgEl('rect', {
    x: root.x, y: root.y, width: root.w, height: root.h, rx: 8,
    fill: hasError ? 'var(--danger)' : 'var(--accent)',
    stroke: hasError ? 'var(--danger)' : 'var(--accent)', 'stroke-width': 2
  }));
  svg.appendChild(svgEl('text', {
    x: root.x + root.w / 2, y: root.y + 26, 'text-anchor': 'middle',
    fill: 'var(--accent-ink)', 'font-size': 13, 'font-weight': 700, 'font-family': 'var(--font-mono)'
  }, 'MetaDataVersion'));

  // Core nodes
  coreNodes.forEach(n => {
    svg.appendChild(svgEl('rect', {
      x: n.x, y: n.y, width: n.w, height: n.h, rx: 7,
      fill: 'var(--accent-soft)', stroke: 'var(--accent)', 'stroke-width': 1.6
    }));
    svg.appendChild(svgEl('text', {
      x: n.x + n.w / 2, y: n.y + 25, 'text-anchor': 'middle',
      fill: 'var(--ink)', 'font-size': 12, 'font-weight': 700
    }, n.label));
  });

  // Extension bubble attached to Item if active
  if (hasExt) {
    svg.appendChild(svgEl('rect', {
      x: 162, y: 158, width: 174, height: 30, rx: 6,
      fill: 'var(--violet-soft)', stroke: 'var(--accent-violet)', 'stroke-width': 1.5
    }));
    svg.appendChild(svgEl('text', {
      x: 249, y: 177, 'text-anchor': 'middle',
      fill: 'var(--accent-violet)', 'font-size': 11, 'font-family': 'var(--font-mono)', 'font-weight': 700
    }, '+ ddsp:acrfRenderingHint'));
  }

  // Optional subtree nodes
  optNodes.forEach(n => {
    svg.appendChild(svgEl('rect', {
      x: n.x, y: n.y, width: n.w, height: n.h, rx: 7,
      fill: n.active ? 'var(--accent-amber-soft)' : 'var(--surface)',
      stroke: n.active ? 'var(--accent-amber)' : 'var(--border)',
      'stroke-width': 1.5,
      'stroke-dasharray': n.active ? '' : '4 3',
      opacity: n.active ? 1 : 0.55
    }));
    svg.appendChild(svgEl('text', {
      x: n.x + n.w / 2, y: n.y + 20, 'text-anchor': 'middle',
      fill: n.active ? 'var(--ink)' : 'var(--ink-muted)',
      'font-size': 12, 'font-weight': 600
    }, n.label));
    svg.appendChild(svgEl('text', {
      x: n.x + n.w / 2, y: n.y + 36, 'text-anchor': 'middle',
      fill: n.active ? 'var(--accent-amber)' : 'var(--ink-muted)',
      'font-size': 11, 'font-weight': 700
    }, n.active ? (state.lang === 'zh' ? '保留在快照中' : 'In snapshot') : (state.lang === 'zh' ? 'R6 已剪枝移除' : 'Pruned by R6')));
  });

  // Status Banner
  banner.className = `status-banner ${hasError ? 'fail' : 'pass'}`;
  banner.textContent = hasError ? t('labStatusFail') : t('labStatusPass');

  // Active YAML differential output
  const activeRules = PROFILE_RULES.filter(r => state.profileFlags[r.id]);
  const yamlHeader = `id: https://cdisc.org/dds/profiles/define-xml\nname: dds-profile-define-xml\nannotations:\n  dds.profile.baseModel: https://cdisc.org/dds\n  dds.profile.baseVersion: "1.0.0"\nclasses:\n`;
  yamlOut.textContent = activeRules.length
    ? yamlHeader + activeRules.map(r => r.yaml).join('\n')
    : yamlHeader + '  # (No tightening overrides selected yet)';

  // Schema effect list
  schemaOut.innerHTML = activeRules.map(r => `
    <div class="schema-effect-item${r.valid ? '' : ' effect-error'}">
      <strong>${escapeHtml(r.ruleTag)}:</strong>
      ${escapeHtml(state.lang === 'zh' ? r.schemaEffectZh : r.schemaEffectEn)}
    </div>
  `).join('');
}

/* ==========================================================================
   12. Chapter 8: Practice Quiz & CLI Commands
   ========================================================================== */
function initQuizControls() {
  document.getElementById('quiz-reset').addEventListener('click', () => {
    state.quizAnswers = {};
    renderQuiz();
  });
}

function renderQuiz() {
  const container = document.getElementById('quiz-container');
  const scoreEl = document.getElementById('quiz-score');
  container.replaceChildren();

  let correctCount = 0;

  QUIZ_QUESTIONS.forEach((item, qIdx) => {
    const chosen = state.quizAnswers[item.id];
    const hasAnswered = chosen !== undefined;
    const isRight = hasAnswered && chosen === item.answer;
    if (isRight) correctCount += 1;

    const wrapper = document.createElement('div');
    wrapper.className = 'quiz-item';

    const qText = document.createElement('p');
    qText.className = 'quiz-question';
    qText.textContent = `${qIdx + 1}. ${state.lang === 'zh' ? item.qZh : item.qEn}`;
    wrapper.appendChild(qText);

    const optsWrap = document.createElement('div');
    optsWrap.className = 'quiz-options';

    const opts = state.lang === 'zh' ? item.optionsZh : item.optionsEn;
    opts.forEach((optText, oIdx) => {
      const label = document.createElement('label');
      let cls = 'quiz-opt-label';
      if (hasAnswered) {
        if (oIdx === item.answer) cls += ' opt-correct';
        else if (oIdx === chosen) cls += ' opt-wrong';
      }
      label.className = cls;

      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = `quiz-${item.id}`;
      radio.checked = chosen === oIdx;
      radio.addEventListener('change', () => {
        state.quizAnswers[item.id] = oIdx;
        renderQuiz();
      });

      const span = document.createElement('span');
      span.textContent = optText;

      label.appendChild(radio);
      label.appendChild(span);
      optsWrap.appendChild(label);
    });

    wrapper.appendChild(optsWrap);

    if (hasAnswered) {
      const fb = document.createElement('p');
      fb.className = 'quiz-feedback';
      fb.innerHTML = `<strong class="${isRight ? 'fb-ok' : 'fb-err'}">${escapeHtml(isRight ? t('quizCorrect') : t('quizIncorrect'))}</strong> ${escapeHtml(state.lang === 'zh' ? item.expZh : item.expEn)}`;
      wrapper.appendChild(fb);
    }

    container.appendChild(wrapper);
  });

  scoreEl.textContent = `${correctCount} / ${QUIZ_QUESTIONS.length}`;
}

function renderCliList() {
  const list = document.getElementById('cli-list');
  list.replaceChildren();

  CLI_COMMANDS.forEach(item => {
    const row = document.createElement('div');
    row.className = 'cli-row';

    const head = document.createElement('div');
    head.className = 'cli-row-head';

    const label = document.createElement('span');
    label.className = 'cli-row-label';
    label.textContent = state.lang === 'zh' ? item.labelZh : item.labelEn;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.textContent = t('cliCopy');
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(item.cmd);
        btn.textContent = t('cliCopied');
        setTimeout(() => { btn.textContent = t('cliCopy'); }, 1500);
      } catch (_) {}
    });

    head.appendChild(label);
    head.appendChild(btn);

    const pre = document.createElement('pre');
    pre.className = 'code-block';
    pre.style.marginTop = '0';
    const code = document.createElement('code');
    code.textContent = item.cmd;
    pre.appendChild(code);

    row.appendChild(head);
    row.appendChild(pre);
    list.appendChild(row);
  });
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */
function bootstrap() {
  initThemeToggle();
  initLanguageSwitcher();
  initScrollEnhancements();
  initRosettaTabs();
  initLineageControls();
  initVersioningToggle();
  initProfileTabs();
  initQuizControls();
  applyLanguage();
}

bootstrap();
