/* ==========================================================================
   Amir Abdelhamid Portfolio — Spatial Stage Controller & Workbench Engine
   ========================================================================== */

(function () {
  'use strict';

  /**
   * CONFIGURATION
   * 1. Place your CV PDF at `assets/Amir_Abdelhamid_CV.pdf` and set
   *    CV_PDF_URL = 'assets/Amir_Abdelhamid_CV.pdf' to enable direct download.
   *    When empty, CV buttons open the clean Print / Save as PDF dossier view.
   */
  var CV_PDF_URL = '';
  var EMAIL_ADDRESS = 'amirabdelhamid227@gmail.com';
  var VALID_STAGES = ['overview', 'projects', 'experience', 'skills', 'cv', 'contact'];

  var PROJECTS = [
    {
      id: 'pebble-pine-next-key',
      shortTitle: 'Pebble & Pine',
      category: 'power-bi',
      domain: 'Microsoft Power BI DataViz Competition',
      period: '2026 · Pillow & Key Challenge',
      title: 'Pebble & Pine: The Next Key',
      summary:
        'A two-page decision-support report ("Diagnose" → "Decide") built so leadership can isolate seasonal margin pressure across resort groups and booking channels, then test investment scenarios to see the impact of their decisions before committing capital.',
      metrics: [
        { value: 'Diagnose → Decide', label: 'Decision Flow' },
        { value: 'Scenario', label: 'Impact Modeling' },
        { value: 'Cohort', label: 'Calendar Matrix' },
        { value: 'Provenance', label: 'Fact / Estimate Tags' }
      ],
      tags: ['Power BI', 'DAX', 'Data Storytelling', 'Scenario Modeling', 'Custom UX'],
      badge: 'Power BI Competition · Walkthrough',
      video: 'images/pebble-pine-tour.mp4',
      poster: 'images/pebble-pine-tour-poster.png',
      liveUrl: '',
      githubUrl: '',
      xrayCaption:
        'Semantic model: Booking & cost facts + Resort/Channel/Calendar dimensions → Custom storytelling bridge, focus & panel-mode tables → Diagnose & Decide stages with explicit provenance tags.',
      details: {
        heading: 'Decision-First Architecture & Analytical Transparency',
        intro: [
          'Designed as an editorial Power BI experience rather than a static scorecard—moving stakeholders from root-cause diagnosis to evaluating the best capital-allocation scenarios.'
        ],
        sections: [
          {
            title: '1. Two-Stage Decision Flow (Diagnose → Decide)',
            bullets: [
              '<strong>Separate diagnosis from action:</strong> Page 1 isolates where profit eroded across seasonal resort cohorts and booking channels; Page 2 lets stakeholders compare strategic bets and see the projected impact of their decisions under different scenarios.',
              '<strong>Interactive cohort focus:</strong> Selecting a resort group dynamically updates the narrative explanations, cost-vs.-revenue comparisons, and channel attribution while keeping all three seasonal calendars aligned on one shared scale.'
            ]
          },
          {
            title: '2. Custom Power BI Visual & UX Engineering',
            bullets: [
              '<strong>Bespoke storytelling tables:</strong> Engineered dedicated bridge, focus, panel-mode, and narrative-row tables inside the semantic model so text, visual highlights, and KPI cards respond together.',
              '<strong>Calendar &amp; occupancy cues:</strong> Paired small-multiple monthly calendars with shaded peak-occupancy windows so seasonal patterns stand out without clutter.'
            ]
          },
          {
            title: '3. Methodological Transparency & Auditability',
            bullets: [
              '<strong>Explicit provenance tags:</strong> Every figure carries a clear tag separating recorded workbook facts, stated estimates, and modeling assumptions.',
              '<strong>Built-in methodology toggle:</strong> A dedicated <em>"How is this measured?"</em> view documents formulas, scope boundaries, and limits right inside the report.'
            ]
          }
        ]
      }
    },
    {
      id: 'egx-wealth-study',
      shortTitle: 'EGX Wealth Study',
      category: 'case-study',
      domain: 'Interactive Financial Case Study',
      period: 'Egypt · 2016–2025',
      title: 'Egyptians Investment Alternatives - Case Study',
      summary:
        'An interactive data-journalism study that invites readers to sketch their own expectation first, then reveals how the same equity market tells a different story depending on the purchasing-power ruler and entry date.',
      metrics: [
        { value: 'Data Journalism', label: 'Draw-It-First UX' },
        { value: 'Five Rulers', label: 'EGP · Real · USD · Gold' },
        { value: '4-Layer QA', label: 'Data & Logic Gates' },
        { value: 'Live Sandbox', label: 'URL-Synced Controls' }
      ],
      tags: ['SQL Warehouse', 'Python', 'Data Journalism', 'Interactive SVG/Canvas', 'QA Validation'],
      badge: 'Live Interactive Study · 5 Rulers',
      embedUrl: 'https://amirabdelhamid77.github.io/egx-wealth-study/',
      liveUrl: 'https://amirabdelhamid77.github.io/egx-wealth-study/',
      liveLabel: 'Open Live Case Study ↗',
      githubUrl: '',
      xrayCaption:
        '4-Layer QA Pipeline: Immutable raw snapshots → 15 automated quality gates → 13 dated local 21k gold & London GDR cross-checks → 160+ E2E decimal assertions → Blind fresh-eyes review.',
      details: {
        heading: 'How We Kept the Data Honest: Quality Gates & Verification',
        intro: [
          'Financial data from emerging markets is notoriously messy—vendor feeds routinely miss stock splits, insert placeholder prices on holidays, or drift away from local market reality. Because this case study measures a decade of Egyptian purchasing power, even a single unnoticed data error could distort the entire story.',
          'To make sure every chart and headline can be trusted, the study follows a strict, four-layer quality assurance system:'
        ],
        sections: [
          {
            title: '1. Automated Data Quality Gates (Before Any Analysis Begins)',
            lead: 'Every dataset must pass 15 automated checks before it is allowed into the final analysis, split into three clear tiers:',
            bullets: [
              '<strong>Hard Stops (Blockers):</strong> If the data has missing or negative prices, duplicate entries, broken dates, or incomplete event windows, the pipeline halts immediately. No broken numbers are allowed downstream.',
              '<strong>Investigate-Before-Trusting (Warnings):</strong> Unusual market behavior—such as a stock jumping more than 20–25% in a single day or sitting frozen for over 10 trading sessions—is flagged for manual review rather than silently accepted or quietly deleted.',
              '<strong>Noise Filtering:</strong> Fake placeholder rows created by data vendors on local holidays (zero trading volume) are automatically filtered out so they never dilute real returns.'
            ]
          },
          {
            title: '2. Real-World Cross-Checks (Beyond Internal Math)',
            lead: 'Passing a math check only proves a formula worked—not that the underlying data reflects reality. Before release, key metrics were validated against independent, dated outside sources:',
            bullets: [
              '<strong>Local Market Reality Check:</strong> Our calculated gold purchasing-power ruler was verified against 13 dated local Egyptian 21k gold quotes across major market turning points.',
              '<strong>Catching Vendor Errors:</strong> Cross-checking Cairo stock prices against London trading receipts caught a hidden vendor mistake (an unadjusted 2025 bonus-share issue) that had created an artificial ~10% gap—allowing us to correct it before publication.'
            ]
          },
          {
            title: '3. Immutable Raw Data & Continuous Re-Verification',
            bullets: [
              '<strong>Raw sources are never overwritten:</strong> Original vendor snapshots stay frozen. Any verified correction (such as a documented stock split or corporate action) is applied in a separate, transparent layer with a dated source trail.',
              '<strong>End-to-end automated testing:</strong> Every time the data or interactive visuals are updated, an automated test suite (160+ checks, plus automated checks on the live web pages) confirms that every number shown to the reader still matches the underlying database down to the decimal.'
            ]
          },
          {
            title: '4. Independent "Fresh-Eyes" Review & Honest Boundaries',
            bullets: [
              '<strong>Blind review against a written standard:</strong> Major conclusions and methodology updates go through an independent review that checks only the claims and raw evidence—ensuring every result names its exact group of stocks, avoids hindsight bias (such as only looking at surviving companies), and separates what happened from why it happened.',
              '<strong>Clear disclosure of limits:</strong> Where data is missing, imputed, or influenced by overlapping real-world events, it is labeled openly rather than smoothed over.',
              '<strong>Human sign-off:</strong> Automated checks confirm consistency, never permission to publish—every scope change, data correction, and public release requires explicit review and approval.'
            ]
          }
        ]
      }
    },
    {
      id: 'must-analytics',
      shortTitle: 'MUST University BI',
      category: 'power-bi',
      domain: 'Higher Education BI',
      period: '2026 – Present',
      title: 'MUST University Analytics Platform',
      summary:
        'A three-view university analytics suite pairing an executive hierarchy drill-down with a scroll-through narrative and an intake-vs.-risk analysis—helping academic leadership spot where rapid growth meets student support needs.',
      metrics: [
        { value: '155K+', label: 'Student Records' },
        { value: '271', label: 'DAX Measures' },
        { value: '4-Level', label: 'Hierarchy Drill-Down' },
        { value: '8 hrs/wk', label: 'Saved via MS Graph' }
      ],
      tags: ['Power BI', 'DAX', 'Python', 'SQL Server', 'Data Validation'],
      badge: 'Interactive Walkthrough · 3 Views',
      confidentialityNote: 'Mock Data · Figures and visuals shown use synthetic data for confidentiality.',
      gallery: [
        {
          id: 'dashboard',
          label: '01 Executive Dashboard',
          video: 'images/must-dashboard.mp4',
          poster: 'images/must-dashboard-poster.png',
          caption: 'Executive Summary & 4-level drill-down (University → Sector → College → Department)'
        },
        {
          id: 'story',
          label: '02 Scroll Story',
          video: 'images/must-scroll-story.mp4',
          poster: 'images/must-scroll-story-poster.png',
          caption: 'Scroll-through hierarchy narrative connecting intake growth with academic risk'
        },
        {
          id: 'visual',
          label: '03 Intake Analysis',
          video: 'images/must-visual-analysis.mp4',
          poster: 'images/must-visual-analysis-poster.png',
          caption: 'College growth vs. at-risk comparison, bubble plot, and breakdown table'
        }
      ],
      liveUrl: '',
      githubUrl: '',
      xrayCaption:
        'Architecture: SQL Server (155K+ records) → Validation & freshmen CGPA boundary isolation → Star Schema (271 DAX measures across 14 colleges) → PowerShell + MS Graph API automated delivery.',
      details: {
        heading: 'From Executive Drill-Down to Guided Academic Narrative',
        intro: [
          'Built for university leadership, the CTO, and the Steering Committee to serve both day-to-day operational drill-down and high-level strategic alignment across sectors, colleges, and departments.'
        ],
        sections: [
          {
            title: '1. Executive Dashboard — Hierarchical Drill-Down',
            bullets: [
              '<strong>4-level structure navigation:</strong> An interactive node tree lets leaders move seamlessly from university-wide posture down through sectors, colleges, and individual departments without losing context.',
              '<strong>Operational filters &amp; retention view:</strong> Term switchers, admissions-vs.-still-enrolled curves, and student-status distributions surface where students persist, graduate, or exit early.'
            ]
          },
          {
            title: '2. Scroll Story — Guided Narrative for Decision-Makers',
            bullets: [
              '<strong>Step-by-step hierarchy framing:</strong> Guides non-technical stakeholders from campus-wide intake trends down to the specific colleges driving growth and academic risk.',
              '<strong>Honest causal boundaries:</strong> Explicitly separates active-student risk from incoming freshmen who have no CGPA yet, ensuring teams target first-year advising and early-warning support without misreading correlation as causation.'
            ]
          },
          {
            title: '3. Intake Analysis &amp; Data Quality Validation',
            bullets: [
              '<strong>Visual comparison:</strong> Pairs retention trajectories, a growth-vs.-risk quadrant plot, and a ranked college table so leadership can weigh expansion against academic readiness at a glance.',
              '<strong>Cleaned &amp; automated pipeline:</strong> Backed by validated multi-year student records and automated compliance delivery via PowerShell and Microsoft Graph API.'
            ]
          }
        ]
      }
    },
    {
      id: 'aramco-hse',
      shortTitle: 'Aramco HSE',
      category: 'power-bi',
      domain: 'HSE & Industrial Safety BI',
      period: 'Sep 2025 – Dec 2025',
      title: 'HSE Reporting Dashboard — Aramco, Saudi Arabia',
      summary:
        'Replaced fragmented multi-spreadsheet safety tracking across 24 operational sites with a unified five-page Power BI workspace—giving site managers and safety leads single-click drill-through from executive posture to corrective actions.',
      metrics: [
        { value: '24', label: 'Operational Sites' },
        { value: '229+', label: 'DAX KPI Measures' },
        { value: '5 Pages', label: 'Unified Workspace' },
        { value: '1-Click', label: 'Site Drill-Through' }
      ],
      tags: ['Power BI', 'DAX', 'Star Schema', 'HSE Analytics', 'Governance'],
      badge: 'Power BI · Guided Walkthrough',
      confidentialityNote: 'Mock Data · Figures and visuals shown use synthetic data for confidentiality.',
      video: 'images/hse-dashboard-walkthrough.mp4',
      poster: 'images/hse-dashboard-walkthrough-poster.png',
      liveUrl: '',
      githubUrl: '',
      xrayCaption:
        'Architecture: 24 fragmented site spreadsheets → Standardized schema & KPI governance → Unified Star Schema (229+ DAX KPIs: TRIR, LTIFR, DART) → 5-page workspace with 1-click drill-through.',
      details: {
        heading: 'Unified Multi-Site Safety Reporting & Governance',
        intro: [
          'Designed as an independent BI engagement to turn disconnected site spreadsheets into one consistent decision workspace for safety leadership.'
        ],
        sections: [
          {
            title: '1. Five-Page Analytical Workspace',
            bullets: [
              '<strong>End-to-end safety coverage:</strong> Organized into five focused views—<em>Executive Overview</em>, <em>Incident Tracking</em>, <em>Observation &amp; Actions</em>, <em>Environmental</em>, and <em>Operational Excellence</em>—all powered by one star-schema model.'
            ]
          },
          {
            title: '2. Single-Click Drill-Through &amp; Accountability',
            bullets: [
              '<strong>From posture to root cause:</strong> Site managers and safety leads can move directly from high-level safety indicators to site-level observations, environmental events, and open corrective actions.'
            ]
          },
          {
            title: '3. Standardized Metric Definitions &amp; Validation',
            bullets: [
              '<strong>Comparable across every site:</strong> Unified KPI definitions for incident rates, observation quality, and departmental engagement eliminate manual spreadsheet reconciliation errors.'
            ]
          }
        ]
      }
    }
  ];

  /* Illustrative purchasing-power ruler profiles for the native EGX preview */
  var EGX_RULERS = {
    nominal: {
      label: 'Nominal EGP',
      headline: 'Headline EGP Illusion',
      metric: 'Nominal Index ↑',
      points: '10,82 55,78 100,72 145,68 190,62 235,44 280,26 325,14',
      insight: 'In unadjusted EGP, equity indices look like an uninterrupted steep climb—masking currency & inflation shifts.'
    },
    real: {
      label: 'Real (CPI)',
      headline: 'Inflation-Adjusted Reality',
      metric: 'Real Purchasing Power',
      points: '10,82 55,74 100,66 145,68 190,64 235,58 280,52 325,45',
      insight: 'Deflating by Egyptian CPI reveals long flat stretches where nominal gains barely kept pace with local living costs.'
    },
    usd: {
      label: 'USD',
      headline: 'Hard-Currency Benchmark',
      metric: 'USD-Converted Trajectory',
      points: '10,82 55,68 100,60 145,63 190,56 235,72 280,76 325,64',
      insight: 'Measured in US Dollars, multi-step FX devaluations repeatedly reset local equity compounding.'
    },
    gold: {
      label: '21k Gold',
      headline: 'Local 21k Gold Ruler',
      metric: 'Grams of 21k Gold',
      points: '10,82 55,72 100,70 145,74 190,72 235,84 280,86 325,79',
      insight: 'Cross-checked against 13 dated local 21k gold quotes, gold acted as a resilient household store of value.'
    }
  };

  /* --------------------------------------------------------------------------
     Toast Helper
     -------------------------------------------------------------------------- */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 2800);
  }

  /* --------------------------------------------------------------------------
     OS-Aware Theme Manager
     -------------------------------------------------------------------------- */
  var themeButtons = Array.prototype.slice.call(document.querySelectorAll('[data-theme-toggle]'));
  var colorSchemeQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function syncThemeButtons(theme) {
    var isDark = theme === 'dark';
    themeButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    });
  }

  function applyTheme(theme, source) {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-theme-source', source || 'manual');
    if (source === 'manual') {
      try {
        localStorage.setItem('theme', theme);
      } catch (e) {
        // Ignore storage errors
      }
    } else if (source === 'system') {
      try {
        localStorage.removeItem('theme');
      } catch (e) {
        // Ignore storage errors
      }
    }
    syncThemeButtons(theme);
  }

  syncThemeButtons(document.documentElement.getAttribute('data-theme') || 'dark');

  themeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') || 'dark';
      applyTheme(current === 'dark' ? 'light' : 'dark', 'manual');
    });
  });

  if (colorSchemeQuery && colorSchemeQuery.addEventListener) {
    colorSchemeQuery.addEventListener('change', function (e) {
      if (document.documentElement.getAttribute('data-theme-source') !== 'manual') {
        applyTheme(e.matches ? 'dark' : 'light', 'system');
      }
    });
  }

  /* Platform shortcut badge (⌘K on macOS, Ctrl K elsewhere) */
  var isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
  document.querySelectorAll('[data-cmdk-kbd]').forEach(function (el) {
    el.textContent = isMac ? '⌘K' : 'Ctrl K';
  });

  /* --------------------------------------------------------------------------
     Interruptible Spatial Stage Router
     -------------------------------------------------------------------------- */
  var stagePanels = Array.prototype.slice.call(document.querySelectorAll('.stage-panel'));
  var navItems = Array.prototype.slice.call(document.querySelectorAll('[data-stage-nav]'));
  var activeStage = 'overview';
  var activeProjectId = PROJECTS[0].id;
  var activeProjectMode = 'walkthrough';
  var activeGallerySlideId = 'dashboard';
  var activeEgxRuler = 'nominal';
  var egxEmbedLoaded = false;

  function pauseOffstageVideos() {
    document.querySelectorAll('video').forEach(function (vid) {
      var panel = vid.closest('.stage-panel');
      if (panel && panel.hidden && !vid.paused) {
        vid.pause();
      }
    });
  }

  function resumeOverviewVideoIfAllowed() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var overviewVid = document.querySelector('#stage-overview video');
    if (overviewVid && activeStage === 'overview') {
      var playPromise = overviewVid.play();
      if (playPromise && playPromise.catch) playPromise.catch(function () {});
    }
  }

  function navigateTo(stageId, opts) {
    opts = opts || {};
    var targetStage = VALID_STAGES.indexOf(stageId) !== -1 ? stageId : 'overview';
    activeStage = targetStage;

    if (opts.instant) {
      document.documentElement.setAttribute('data-instant', 'true');
    } else {
      document.documentElement.removeAttribute('data-instant');
    }

    stagePanels.forEach(function (panel) {
      var match = panel.getAttribute('data-stage') === targetStage;
      panel.hidden = !match;
      panel.classList.toggle('is-active', match);
    });

    navItems.forEach(function (item) {
      var match = item.getAttribute('data-stage-nav') === targetStage;
      item.classList.toggle('is-active', match);
      if (match) {
        item.setAttribute('aria-current', 'page');
      } else {
        item.removeAttribute('aria-current');
      }
    });

    if (opts.updateHash !== false) {
      var nextHash =
        targetStage === 'overview'
          ? '#overview'
          : targetStage === 'projects' && activeProjectId
          ? '#projects/' + activeProjectId
          : '#' + targetStage;
      if (location.hash !== nextHash) {
        history.pushState(null, '', nextHash);
      }
    }

    pauseOffstageVideos();
    resumeOverviewVideoIfAllowed();

    if (!opts.preserveScroll) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  function openProjectInWorkbench(projectId, mode, instant) {
    var project = PROJECTS.find(function (p) { return p.id === projectId; }) || PROJECTS[0];
    activeProjectId = project.id;
    if (mode) {
      activeProjectMode = mode;
    } else {
      activeProjectMode = project.id === 'egx-wealth-study' ? 'ruler' : 'walkthrough';
    }
    if (project.gallery && project.gallery.length) {
      activeGallerySlideId = project.gallery[0].id;
    }
    egxEmbedLoaded = activeProjectMode === 'embed';
    renderWorkbench();
    navigateTo('projects', { instant: Boolean(instant) });
  }

  function parseHashAndRoute(instant) {
    var raw = (location.hash || '').replace(/^#/, '');
    if (!raw || raw === 'overview') {
      navigateTo('overview', { updateHash: false, instant: instant });
      return;
    }
    if (raw.indexOf('projects/') === 0) {
      var pid = raw.slice('projects/'.length);
      var found = PROJECTS.find(function (p) { return p.id === pid; });
      if (found) {
        activeProjectId = found.id;
        activeProjectMode = found.id === 'egx-wealth-study' ? 'ruler' : 'walkthrough';
        renderWorkbench();
      }
      navigateTo('projects', { updateHash: false, instant: instant });
      return;
    }
    if (VALID_STAGES.indexOf(raw) !== -1) {
      navigateTo(raw, { updateHash: false, instant: instant });
    } else {
      navigateTo('overview', { updateHash: false, instant: instant });
    }
  }

  window.addEventListener('hashchange', function () {
    parseHashAndRoute(false);
  });

  /* --------------------------------------------------------------------------
     EGX 5-Ruler Interactive SVG Renderer (Overview + Workbench)
     -------------------------------------------------------------------------- */
  function renderEgxWidgetInto(container, compact) {
    if (!container) return;
    var ruler = EGX_RULERS[activeEgxRuler] || EGX_RULERS.nominal;
    var rulerKeys = Object.keys(EGX_RULERS);

    var pillsHtml = rulerKeys
      .map(function (key) {
        var isActive = key === activeEgxRuler;
        return (
          '<button type="button" class="ruler-pill' +
          (isActive ? ' is-active' : '') +
          '" data-egx-ruler="' +
          key +
          '">' +
          EGX_RULERS[key].label +
          '</button>'
        );
      })
      .join('');

    var bgGhostLines = rulerKeys
      .filter(function (k) { return k !== activeEgxRuler; })
      .map(function (k) {
        return (
          '<polyline fill="none" stroke="var(--border-strong)" stroke-width="1.25" stroke-dasharray="3 3" opacity="0.55" points="' +
          EGX_RULERS[k].points +
          '"></polyline>'
        );
      })
      .join('');

    var svgHeight = compact ? 105 : 175;
    container.innerHTML =
      '<div class="egx-ruler-pills" role="group" aria-label="Select purchasing-power ruler">' +
      pillsHtml +
      '</div>' +
      '<div class="egx-chart-box">' +
      '<div class="egx-chart-stat">' +
      '<strong>' + ruler.headline + '</strong>' +
      '<span>' + ruler.metric + '</span>' +
      '</div>' +
      '<svg class="egx-svg" viewBox="0 0 340 100" height="' + svgHeight + '" role="img" aria-label="EGX relative trajectory under ' + ruler.label + ' ruler">' +
      '<line x1="10" y1="86" x2="328" y2="86" stroke="var(--border-subtle)" stroke-width="1" />' +
      '<line x1="10" y1="50" x2="328" y2="50" stroke="var(--border-subtle)" stroke-width="1" stroke-dasharray="2 4" />' +
      '<line x1="10" y1="16" x2="328" y2="16" stroke="var(--border-subtle)" stroke-width="1" stroke-dasharray="2 4" />' +
      bgGhostLines +
      '<polyline fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" points="' +
      ruler.points +
      '"></polyline>' +
      '<text x="10" y="97" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="8">2016</text>' +
      '<text x="160" y="97" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="8">2020</text>' +
      '<text x="304" y="97" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="8">2025</text>' +
      '</svg>' +
      '</div>' +
      '<p class="egx-insight">' +
      ruler.insight +
      '</p>';
  }

  /* --------------------------------------------------------------------------
     Bespoke SVG Architecture X-Ray Schematics
     -------------------------------------------------------------------------- */
  function buildXRaySVG(projectId) {
    if (projectId === 'pebble-pine-next-key') {
      return (
        '<svg viewBox="0 0 920 410" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pebble &amp; Pine Star Schema and Storytelling Architecture">' +
        '<defs><marker id="arrow-pp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)"/></marker></defs>' +
        '<rect width="920" height="410" rx="10" fill="var(--bg-canvas)"/>' +
        '<text x="28" y="34" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="11">PEBBLE &amp; PINE · SEMANTIC MODEL &amp; DECISION FLOW X-RAY</text>' +
        // Left: Star Schema Dimensions & Fact
        '<rect x="28" y="56" width="230" height="84" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)"/>' +
        '<text x="44" y="80" fill="var(--accent)" font-family="var(--font-mono)" font-size="11">FACT TABLE</text>' +
        '<text x="44" y="102" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="14" font-weight="600">FactBookings &amp; Costs</text>' +
        '<text x="44" y="122" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="10">Revenue · Margin · Occupancy</text>' +
        '<rect x="28" y="156" width="230" height="106" rx="8" fill="var(--bg-surface)" stroke="var(--border-subtle)"/>' +
        '<text x="44" y="180" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="11">DIMENSIONS</text>' +
        '<text x="44" y="202" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="13">DimResortGroup · DimChannel</text>' +
        '<text x="44" y="224" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="13">DimCalendar (Aligned Scale)</text>' +
        '<text x="44" y="246" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="10">Seasonal Cohort Windows</text>' +
        // Middle: Storytelling Bridge Tables
        '<line x1="258" y1="98" x2="328" y2="145" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arrow-pp)"/>' +
        '<line x1="258" y1="206" x2="328" y2="175" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arrow-pp)"/>' +
        '<rect x="334" y="92" width="244" height="142" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)"/>' +
        '<text x="352" y="118" fill="var(--accent)" font-family="var(--font-mono)" font-size="11">CUSTOM UX LAYER</text>' +
        '<text x="352" y="140" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="14" font-weight="600">Storytelling Bridge Tables</text>' +
        '<text x="352" y="164" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• Cohort Focus &amp; Panel-Mode Switcher</text>' +
        '<text x="352" y="184" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• Dynamic Narrative Row Binding</text>' +
        '<text x="352" y="204" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• Capital Scenario Parameters</text>' +
        // Right: Two-Page Decision Flow
        '<line x1="578" y1="138" x2="642" y2="108" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arrow-pp)"/>' +
        '<line x1="578" y1="186" x2="642" y2="222" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arrow-pp)"/>' +
        '<rect x="648" y="64" width="244" height="92" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)"/>' +
        '<text x="664" y="88" fill="var(--accent)" font-family="var(--font-mono)" font-size="11">PAGE 01 · DIAGNOSE</text>' +
        '<text x="664" y="110" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="14" font-weight="600">Margin Pressure Matrix</text>' +
        '<text x="664" y="132" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="10">Resort × Channel × Peak Occupancy</text>' +
        '<rect x="648" y="176" width="244" height="92" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)"/>' +
        '<text x="664" y="200" fill="var(--status-ok)" font-family="var(--font-mono)" font-size="11">PAGE 02 · DECIDE</text>' +
        '<text x="664" y="222" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="14" font-weight="600">Capital Allocation Simulator</text>' +
        '<text x="664" y="244" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="10">Projected Scenario ROI &amp; Tradeoffs</text>' +
        // Bottom Provenance Bar
        '<rect x="28" y="294" width="864" height="88" rx="8" fill="var(--bg-surface)" stroke="var(--border-subtle)"/>' +
        '<text x="46" y="320" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="11">AUDITABILITY &amp; PROVENANCE LAYER</text>' +
        '<text x="46" y="344" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13">[Fact] Recorded Workbook Values   ·   [Estimate] Stated Assumptions   ·   [Model] Scenario Projections</text>' +
        '<text x="46" y="366" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="10">Built-in "How is this measured?" toggle documents every DAX formula and scope boundary inside the report.</text>' +
        '</svg>'
      );
    }

    if (projectId === 'egx-wealth-study') {
      return (
        '<svg viewBox="0 0 920 410" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="EGX Wealth Study 4-Layer Data Quality Pipeline">' +
        '<defs><marker id="arrow-egx" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)"/></marker></defs>' +
        '<rect width="920" height="410" rx="10" fill="var(--bg-canvas)"/>' +
        '<text x="28" y="34" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="11">EGX WEALTH STUDY · 4-LAYER QA &amp; VERIFICATION PIPELINE</text>' +
        // Layer 1
        '<rect x="28" y="64" width="194" height="210" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)"/>' +
        '<text x="44" y="90" fill="var(--accent)" font-family="var(--font-mono)" font-size="11">LAYER 01 · GATES</text>' +
        '<text x="44" y="114" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="14" font-weight="600">15 Auto Checks</text>' +
        '<text x="44" y="142" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• Hard Stops: null/neg</text>' +
        '<text x="44" y="164" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• Warnings: &gt;20% jumps</text>' +
        '<text x="44" y="186" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• Filter: 0-vol holidays</text>' +
        '<text x="44" y="250" fill="var(--status-ok)" font-family="var(--font-mono)" font-size="10">PASS BEFORE ANALYSIS</text>' +
        '<line x1="222" y1="168" x2="248" y2="168" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arrow-egx)"/>' +
        // Layer 2
        '<rect x="254" y="64" width="194" height="210" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)"/>' +
        '<text x="270" y="90" fill="var(--accent)" font-family="var(--font-mono)" font-size="11">LAYER 02 · REALITY</text>' +
        '<text x="270" y="114" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="14" font-weight="600">External Audits</text>' +
        '<text x="270" y="142" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• 13 dated 21k gold</text>' +
        '<text x="270" y="164" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• London GDR vs Cairo</text>' +
        '<text x="270" y="186" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• Caught ~10% split gap</text>' +
        '<text x="270" y="250" fill="var(--status-ok)" font-family="var(--font-mono)" font-size="10">VENDOR ERRORS FIXED</text>' +
        '<line x1="448" y1="168" x2="474" y2="168" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arrow-egx)"/>' +
        // Layer 3
        '<rect x="480" y="64" width="194" height="210" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)"/>' +
        '<text x="496" y="90" fill="var(--accent)" font-family="var(--font-mono)" font-size="11">LAYER 03 · TESTS</text>' +
        '<text x="496" y="114" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="14" font-weight="600">Immutable + E2E</text>' +
        '<text x="496" y="142" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• Raw feeds frozen</text>' +
        '<text x="496" y="164" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• Dated adjustment layer</text>' +
        '<text x="496" y="186" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• 160+ E2E assertions</text>' +
        '<text x="496" y="250" fill="var(--status-ok)" font-family="var(--font-mono)" font-size="10">DECIMAL-EXACT UI</text>' +
        '<line x1="674" y1="168" x2="700" y2="168" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arrow-egx)"/>' +
        // Layer 4
        '<rect x="706" y="64" width="186" height="210" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)"/>' +
        '<text x="722" y="90" fill="var(--accent)" font-family="var(--font-mono)" font-size="11">LAYER 04 · REVIEW</text>' +
        '<text x="722" y="114" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="14" font-weight="600">Fresh-Eyes Gate</text>' +
        '<text x="722" y="142" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• Survivorship check</text>' +
        '<text x="722" y="164" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• Explicit limit labels</text>' +
        '<text x="722" y="186" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• Human sign-off</text>' +
        '<text x="722" y="250" fill="var(--status-ok)" font-family="var(--font-mono)" font-size="10">PUBLICATION READY</text>' +
        // Output bar
        '<rect x="28" y="298" width="864" height="84" rx="8" fill="var(--bg-surface)" stroke="var(--border-subtle)"/>' +
        '<text x="46" y="324" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="11">OUTPUT: 5 PURCHASING-POWER RULERS &amp; DRAW-IT-FIRST SANDBOX</text>' +
        '<text x="46" y="348" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13">Nominal EGP · Real CPI · USD · 21k Gold · Sovereign Equivalents — synced cleanly to shareable URL state.</text>' +
        '</svg>'
      );
    }

    if (projectId === 'must-analytics') {
      return (
        '<svg viewBox="0 0 920 410" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MUST University Analytics Platform Architecture">' +
        '<defs><marker id="arrow-must" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)"/></marker></defs>' +
        '<rect width="920" height="410" rx="10" fill="var(--bg-canvas)"/>' +
        '<text x="28" y="34" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="11">MUST UNIVERSITY · 155K+ STUDENT RECORDS &amp; AUTOMATION ARCHITECTURE</text>' +
        // Source
        '<rect x="28" y="64" width="210" height="190" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)"/>' +
        '<text x="44" y="90" fill="var(--accent)" font-family="var(--font-mono)" font-size="11">DATA FOUNDATION</text>' +
        '<text x="44" y="114" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="14" font-weight="600">SQL Server + Python</text>' +
        '<text x="44" y="142" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• 155K+ student records</text>' +
        '<text x="44" y="164" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• 14 colleges validated</text>' +
        '<text x="44" y="186" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• Freshmen CGPA boundary</text>' +
        '<text x="44" y="208" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">  isolated from active risk</text>' +
        '<line x1="238" y1="158" x2="294" y2="158" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arrow-must)"/>' +
        // Semantic Model
        '<rect x="300" y="64" width="266" height="190" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)"/>' +
        '<text x="318" y="90" fill="var(--accent)" font-family="var(--font-mono)" font-size="11">SEMANTIC ENGINE</text>' +
        '<text x="318" y="114" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="14" font-weight="600">271 DAX Measures</text>' +
        '<text x="318" y="142" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">4-Level Hierarchy Drill-Down:</text>' +
        '<text x="318" y="164" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="11">University → Sector → College → Dept</text>' +
        '<text x="318" y="192" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• Admissions vs. Enrolled Curves</text>' +
        '<text x="318" y="214" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• Growth vs. Academic Risk Matrix</text>' +
        '<line x1="566" y1="158" x2="622" y2="158" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arrow-must)"/>' +
        // Outputs
        '<rect x="628" y="64" width="264" height="190" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)"/>' +
        '<text x="644" y="90" fill="var(--status-ok)" font-family="var(--font-mono)" font-size="11">EXECUTIVE SUITE</text>' +
        '<text x="644" y="114" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="14" font-weight="600">3 Analytical Views</text>' +
        '<text x="644" y="142" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">01. Executive Node Tree</text>' +
        '<text x="644" y="166" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">02. Scroll-Through Story</text>' +
        '<text x="644" y="190" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">03. Intake vs. Risk Quadrant</text>' +
        '<text x="644" y="226" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="10">CTO &amp; Steering Committee</text>' +
        // Automation Strip
        '<rect x="28" y="284" width="864" height="98" rx="8" fill="var(--bg-surface)" stroke="var(--border-subtle)"/>' +
        '<text x="46" y="312" fill="var(--status-ok)" font-family="var(--font-mono)" font-size="11">WORKFLOW AUTOMATION · 8 HOURS/WEEK SAVED</text>' +
        '<text x="46" y="338" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="13" font-weight="600">PowerShell + Microsoft Graph API → On-Demand Compliance Delivery</text>' +
        '<text x="46" y="362" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="10">Eliminated manual export cycles and standardized recurring compliance distribution to university departments.</text>' +
        '</svg>'
      );
    }

    // aramco-hse
    return (
      '<svg viewBox="0 0 920 410" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aramco HSE Multi-Site Star Schema Architecture">' +
      '<defs><marker id="arrow-hse" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)"/></marker></defs>' +
      '<rect width="920" height="410" rx="10" fill="var(--bg-canvas)"/>' +
      '<text x="28" y="34" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="11">ARAMCO HSE · 24-SITE UNIFIED STAR SCHEMA &amp; DRILL-THROUGH ARCHITECTURE</text>' +
      // Left
      '<rect x="28" y="68" width="218" height="196" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)"/>' +
      '<text x="44" y="94" fill="var(--accent)" font-family="var(--font-mono)" font-size="11">INGESTION</text>' +
      '<text x="44" y="118" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="14" font-weight="600">24 Operational Sites</text>' +
      '<text x="44" y="146" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">Replaced fragmented site</text>' +
      '<text x="44" y="166" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">Excel workbooks with one</text>' +
      '<text x="44" y="186" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">standardized data contract.</text>' +
      '<line x1="246" y1="166" x2="304" y2="166" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arrow-hse)"/>' +
      // Center
      '<rect x="310" y="68" width="276" height="196" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)"/>' +
      '<text x="328" y="94" fill="var(--accent)" font-family="var(--font-mono)" font-size="11">GOVERNED STAR SCHEMA</text>' +
      '<text x="328" y="118" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="14" font-weight="600">229+ DAX Safety KPIs</text>' +
      '<text x="328" y="148" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="12">TRIR · LTIFR · DART</text>' +
      '<text x="328" y="176" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• Incident &amp; Near-Miss Facts</text>' +
      '<text x="328" y="198" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• Observation Quality &amp; Actions</text>' +
      '<text x="328" y="220" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">• Environmental &amp; Site Dims</text>' +
      '<line x1="586" y1="166" x2="644" y2="166" stroke="var(--accent)" stroke-width="1.8" marker-end="url(#arrow-hse)"/>' +
      // Right
      '<rect x="650" y="68" width="242" height="196" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)"/>' +
      '<text x="666" y="94" fill="var(--status-ok)" font-family="var(--font-mono)" font-size="11">5-PAGE WORKSPACE</text>' +
      '<text x="666" y="118" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="14" font-weight="600">1-Click Drill-Through</text>' +
      '<text x="666" y="146" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">1. Executive Overview</text>' +
      '<text x="666" y="168" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">2. Incident Tracking</text>' +
      '<text x="666" y="190" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">3. Observation &amp; Actions</text>' +
      '<text x="666" y="212" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">4. Environmental</text>' +
      '<text x="666" y="234" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12">5. Operational Excellence</text>' +
      // Bottom
      '<rect x="28" y="294" width="864" height="88" rx="8" fill="var(--bg-surface)" stroke="var(--border-subtle)"/>' +
      '<text x="46" y="320" fill="var(--text-primary)" font-family="var(--font-mono)" font-size="11">OPERATIONAL IMPACT</text>' +
      '<text x="46" y="346" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13">Site managers and safety leads move from executive posture straight to open corrective actions in a single click.</text>' +
      '</svg>'
    );
  }

  /* --------------------------------------------------------------------------
     Project Workbench Renderer & Custom Video Scrubber
     -------------------------------------------------------------------------- */
  var workbenchTabsEl = document.getElementById('workbench-tabs');
  var workbenchBodyEl = document.getElementById('workbench-body');

  function formatSeconds(sec) {
    if (!isFinite(sec) || sec < 0) return '00:00';
    var mins = Math.floor(sec / 60);
    var secs = Math.floor(sec % 60);
    return (mins < 10 ? '0' : '') + mins + ':' + (secs < 10 ? '0' : '') + secs;
  }

  function renderProjectSpecHTML(project) {
    var introHtml = (project.details.intro || [])
      .map(function (p) { return '<p>' + p + '</p>'; })
      .join('');
    var sectionsHtml = (project.details.sections || [])
      .map(function (sec) {
        var leadHtml = sec.lead ? '<p>' + sec.lead + '</p>' : '';
        var bulletsHtml = sec.bullets
          .map(function (b) { return '<li>' + b + '</li>'; })
          .join('');
        return '<h4>' + sec.title + '</h4>' + leadHtml + '<ul class="clean-list">' + bulletsHtml + '</ul>';
      })
      .join('');
    return (
      '<div class="spec-stage">' +
      (project.details.heading ? '<h3>' + project.details.heading + '</h3>' : '') +
      introHtml +
      sectionsHtml +
      '</div>'
    );
  }

  function bindVideoPlayer(container) {
    var video = container.querySelector('.wb-video');
    var playBtn = container.querySelector('[data-video-play]');
    var scrubber = container.querySelector('.video-scrubber');
    var timeEl = container.querySelector('.video-time');
    var speedBtn = container.querySelector('[data-video-speed]');
    var fsBtn = container.querySelector('[data-video-fs]');
    if (!video || !playBtn || !scrubber || !timeEl) return;

    function syncPlayIcon() {
      playBtn.setAttribute('aria-label', video.paused ? 'Play walkthrough' : 'Pause walkthrough');
      playBtn.innerHTML = video.paused
        ? '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>'
        : '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>';
    }

    function syncTime() {
      var dur = video.duration || 0;
      var cur = video.currentTime || 0;
      timeEl.textContent = formatSeconds(cur) + ' / ' + formatSeconds(dur);
      if (dur > 0) {
        scrubber.value = String(Math.round((cur / dur) * 1000));
      }
    }

    function togglePlay() {
      if (video.paused) {
        var p = video.play();
        if (p && p.catch) p.catch(function () {});
      } else {
        video.pause();
      }
    }

    playBtn.addEventListener('click', togglePlay);
    video.addEventListener('click', togglePlay);
    video.addEventListener('play', syncPlayIcon);
    video.addEventListener('pause', syncPlayIcon);
    video.addEventListener('loadedmetadata', syncTime);
    video.addEventListener('timeupdate', syncTime);

    function seekFromScrubber() {
      if (!video.duration) return;
      video.currentTime = (Number(scrubber.value) / 1000) * video.duration;
      syncTime();
    }

    scrubber.addEventListener('input', seekFromScrubber);
    scrubber.addEventListener('change', seekFromScrubber);

    if (speedBtn) {
      speedBtn.addEventListener('click', function () {
        var nextRate = video.playbackRate === 1.5 ? 1 : 1.5;
        video.playbackRate = nextRate;
        speedBtn.textContent = nextRate + 'x';
      });
    }

    if (fsBtn) {
      fsBtn.addEventListener('click', function () {
        if (video.requestFullscreen) {
          video.requestFullscreen();
        }
      });
    }

    syncPlayIcon();
    syncTime();
  }

  function renderWorkbench() {
    if (!workbenchTabsEl || !workbenchBodyEl) return;

    workbenchTabsEl.innerHTML = PROJECTS.map(function (p, idx) {
      var isActive = p.id === activeProjectId;
      return (
        '<button type="button" role="tab" aria-selected="' +
        String(isActive) +
        '" class="wb-tab' +
        (isActive ? ' is-active' : '') +
        '" data-wb-project="' +
        p.id +
        '">' +
        '<span class="wb-tab-meta">0' +
        (idx + 1) +
        ' &middot; ' +
        p.domain +
        '</span>' +
        '<span class="wb-tab-title">' +
        p.shortTitle +
        '</span>' +
        '</button>'
      );
    }).join('');

    var project = PROJECTS.find(function (p) { return p.id === activeProjectId; }) || PROJECTS[0];
    var isEgx = project.id === 'egx-wealth-study';

    var modes = isEgx
      ? [
          { id: 'ruler', label: '5-Ruler Interactive' },
          { id: 'embed', label: 'Live Study Embed' },
          { id: 'xray', label: '4-Layer QA X-Ray' },
          { id: 'spec', label: 'Case Study Spec' }
        ]
      : [
          { id: 'walkthrough', label: 'Visual Walkthrough' },
          { id: 'xray', label: 'Architecture X-Ray' },
          { id: 'spec', label: 'Case Study Spec' }
        ];

    if (!modes.some(function (m) { return m.id === activeProjectMode; })) {
      activeProjectMode = modes[0].id;
    }

    var modeBarHtml = modes
      .map(function (m) {
        var isActive = m.id === activeProjectMode;
        return (
          '<button type="button" class="wb-mode-btn' +
          (isActive ? ' is-active' : '') +
          '" data-wb-mode="' +
          m.id +
          '">' +
          m.label +
          '</button>'
        );
      })
      .join('');

    var stageContentHtml = '';

    if (activeProjectMode === 'xray') {
      stageContentHtml =
        '<div class="xray-stage">' +
        buildXRaySVG(project.id) +
        '<div class="xray-caption">' +
        project.xrayCaption +
        '</div>' +
        '</div>';
    } else if (activeProjectMode === 'spec') {
      stageContentHtml = renderProjectSpecHTML(project);
    } else if (isEgx && activeProjectMode === 'ruler') {
      stageContentHtml =
        '<div class="spec-stage">' +
        '<div id="wb-egx-widget" class="egx-mini-widget"></div>' +
        '<div class="bento-dossier-actions">' +
        '<button type="button" class="btn btn-secondary btn-sm" data-wb-mode="embed">Load Live Study Embed</button>' +
        '<a href="' +
        project.liveUrl +
        '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">' +
        (project.liveLabel || 'Open Live Case Study ↗') +
        '</a>' +
        '</div>' +
        '</div>';
    } else if (isEgx && activeProjectMode === 'embed') {
      stageContentHtml =
        '<div class="embed-stage">' +
        '<div class="embed-bar">' +
        '<span>Live Interactive Sandbox &middot; egyptians-investment-alternatives</span>' +
        '<a href="' +
        project.liveUrl +
        '" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-xs">Open Fullscreen ↗</a>' +
        '</div>' +
        '<div class="embed-frame-wrap">' +
        '<iframe src="' +
        project.embedUrl +
        '" title="' +
        project.title +
        ' live interactive preview" class="project-iframe" loading="eager" referrerpolicy="no-referrer-when-downgrade"></iframe>' +
        '</div>' +
        '</div>';
    } else {
      // Visual Walkthrough (Scrubbable MP4)
      var videoSrc = project.video;
      var posterSrc = project.poster;
      var subtabsHtml = '';

      if (project.gallery && project.gallery.length) {
        var currentSlide =
          project.gallery.find(function (s) { return s.id === activeGallerySlideId; }) ||
          project.gallery[0];
        videoSrc = currentSlide.video;
        posterSrc = currentSlide.poster;

        subtabsHtml =
          '<div class="wb-subtabs">' +
          '<div class="wb-subtab-group" role="tablist" aria-label="' +
          project.title +
          ' views">' +
          project.gallery
            .map(function (slide) {
              var active = slide.id === currentSlide.id;
              return (
                '<button type="button" class="wb-subtab-btn' +
                (active ? ' is-active' : '') +
                '" data-wb-slide="' +
                slide.id +
                '" aria-selected="' +
                String(active) +
                '">' +
                slide.label +
                '</button>'
              );
            })
            .join('') +
          '</div>' +
          '<span class="mono-dim">' +
          currentSlide.caption +
          '</span>' +
          '</div>';
      }

      var reducedMotion =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      stageContentHtml =
        subtabsHtml +
        '<div class="video-stage">' +
        '<div class="video-viewport">' +
        '<video class="wb-video" src="' +
        videoSrc +
        '" poster="' +
        posterSrc +
        '" ' +
        (reducedMotion ? '' : 'autoplay ') +
        'loop muted playsinline preload="metadata"></video>' +
        '</div>' +
        '<div class="video-controls">' +
        '<button type="button" class="icon-btn" data-video-play aria-label="Pause walkthrough"></button>' +
        '<input type="range" class="video-scrubber" min="0" max="1000" value="0" aria-label="Seek walkthrough timeline" />' +
        '<span class="video-time">00:00 / 00:00</span>' +
        '<button type="button" class="btn btn-ghost btn-xs" data-video-speed aria-label="Toggle playback speed">1x</button>' +
        '<button type="button" class="btn btn-ghost btn-xs" data-video-fs aria-label="Fullscreen video">Fullscreen</button>' +
        '</div>' +
        '</div>';
    }

    var metricsHtml = project.metrics
      .map(function (m) {
        return '<span class="wb-metric-pill"><strong>' + m.value + '</strong><span>' + m.label + '</span></span>';
      })
      .join('');

    var tagsHtml = project.tags
      .map(function (t) { return '<span class="tag">' + t + '</span>'; })
      .join('');

    var confidentialityHtml = project.confidentialityNote
      ? '<div class="project-confidentiality-note" role="note">' +
        '<span class="conf-dot" aria-hidden="true"></span>' +
        '<span>' +
        project.confidentialityNote +
        '</span>' +
        '</div>'
      : '';

    workbenchBodyEl.innerHTML =
      '<div class="workbench-shell">' +
      '<div class="wb-top">' +
      '<div>' +
      '<span class="mono-badge badge-accent">' +
      project.domain +
      ' &middot; ' +
      project.period +
      '</span>' +
      '<h3 class="wb-title">' +
      project.title +
      '</h3>' +
      confidentialityHtml +
      '<p class="wb-summary">' +
      project.summary +
      '</p>' +
      '</div>' +
      '<div class="wb-mode-bar" role="group" aria-label="Workbench view mode">' +
      modeBarHtml +
      '</div>' +
      '</div>' +
      stageContentHtml +
      '<div class="wb-footer">' +
      '<div class="wb-metrics">' +
      metricsHtml +
      '</div>' +
      '<div class="tag-row">' +
      tagsHtml +
      '</div>' +
      '</div>' +
      '</div>';

    if (activeProjectMode === 'walkthrough' && !isEgx) {
      bindVideoPlayer(workbenchBodyEl);
    }
    if (isEgx && activeProjectMode === 'ruler') {
      renderEgxWidgetInto(document.getElementById('wb-egx-widget'), false);
    }
  }

  /* --------------------------------------------------------------------------
     Overview Mini EGX Widget Initialization
     -------------------------------------------------------------------------- */
  var overviewEgxEl = document.getElementById('overview-egx-widget');
  renderEgxWidgetInto(overviewEgxEl, true);
  renderWorkbench();

  /* --------------------------------------------------------------------------
     Provenance Telemetry Highlighting
     -------------------------------------------------------------------------- */
  function triggerProvenance(el) {
    var stage = el.getAttribute('data-provenance-stage');
    var project = el.getAttribute('data-provenance-project');
    var targetId = el.getAttribute('data-provenance-target');
    var msg = el.getAttribute('data-provenance-msg');

    if (project) {
      openProjectInWorkbench(project, 'walkthrough', false);
    } else if (stage) {
      navigateTo(stage, { instant: false });
    }

    if (targetId) {
      var targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.classList.remove('is-provenance-highlight');
        void targetEl.offsetWidth;
        targetEl.classList.add('is-provenance-highlight');
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        setTimeout(function () {
          targetEl.classList.remove('is-provenance-highlight');
        }, 2200);
      }
    }

    if (msg) showToast(msg);
  }

  /* --------------------------------------------------------------------------
     ATS Plain-Text CV Copy & Print / Download CV
     -------------------------------------------------------------------------- */
  var ATS_SUMMARY = [
    'AMIR ABDELHAMID MOHAMED — Data Analyst & BI Developer',
    'Location: 6th of October City, Giza, Egypt | Phone: +20 100 270 9694 | Email: amirabdelhamid227@gmail.com',
    'LinkedIn: https://linkedin.com/in/amir-abdelhamid-55093a19a | GitHub: https://github.com/AmirAbdelhamid77',
    '',
    'SUMMARY',
    'Data Analyst and BI Developer specializing in Power BI, DAX, Star-Schema Data Modeling, SQL, Python, Microsoft Fabric, and workflow automation.',
    '',
    'EXPERIENCE',
    '- MUST University | BI Developer & Data Automation Specialist (Jan 2026 – Present): Modeled 155K+ student records, built 271 DAX measures across 14 colleges, and automated compliance reporting via PowerShell & Microsoft Graph API (saving 8 hrs/week).',
    '- Aramco – HSE Department | Data Analyst – HSE Analytics (Sep 2025 – Dec 2025): Delivered unified 5-page Power BI safety dashboard across 24 operational sites with 229+ DAX KPIs (TRIR, LTIFR, DART) and 1-click drill-through.',
    '',
    'CERTIFICATIONS & EDUCATION',
    '- Microsoft Certified: Fabric Analytics Engineer Associate (DP-600) — In Progress',
    '- Associate Data Analyst in SQL – DataCamp (Completed 2026)',
    '- Microsoft Power BI Data Analyst Professional Certificate – Coursera (Completed 2025)',
    '- B.Sc. in Electronics and Communication Engineering, Sohag University (2025)'
  ].join('\n');

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          showToast(successMsg);
        })
        .catch(function () {
          showToast(EMAIL_ADDRESS);
        });
    } else {
      showToast(EMAIL_ADDRESS);
    }
  }

  function handleCvTrigger() {
    if (CV_PDF_URL) {
      var link = document.createElement('a');
      link.href = CV_PDF_URL;
      link.download = 'Amir_Abdelhamid_CV.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    window.print();
  }

  /* --------------------------------------------------------------------------
     Global Delegated Click Handler
     -------------------------------------------------------------------------- */
  document.addEventListener('click', function (e) {
    var navEl = e.target.closest('[data-stage-nav]');
    if (navEl) {
      e.preventDefault();
      navigateTo(navEl.getAttribute('data-stage-nav'), { instant: false });
      return;
    }

    var jumpEl = e.target.closest('[data-stage-jump]');
    if (jumpEl) {
      e.preventDefault();
      navigateTo(jumpEl.getAttribute('data-stage-jump'), { instant: false });
      return;
    }

    var openProjEl = e.target.closest('[data-open-project]');
    if (openProjEl) {
      e.preventDefault();
      openProjectInWorkbench(
        openProjEl.getAttribute('data-open-project'),
        openProjEl.getAttribute('data-open-mode') || '',
        false
      );
      return;
    }

    var wbTab = e.target.closest('[data-wb-project]');
    if (wbTab) {
      openProjectInWorkbench(wbTab.getAttribute('data-wb-project'), '', true);
      return;
    }

    var wbModeBtn = e.target.closest('[data-wb-mode]');
    if (wbModeBtn) {
      activeProjectMode = wbModeBtn.getAttribute('data-wb-mode');
      renderWorkbench();
      return;
    }

    var wbSlideBtn = e.target.closest('[data-wb-slide]');
    if (wbSlideBtn) {
      activeGallerySlideId = wbSlideBtn.getAttribute('data-wb-slide');
      renderWorkbench();
      return;
    }

    var rulerBtn = e.target.closest('[data-egx-ruler]');
    if (rulerBtn) {
      activeEgxRuler = rulerBtn.getAttribute('data-egx-ruler');
      renderEgxWidgetInto(overviewEgxEl, true);
      var wbEgxEl = document.getElementById('wb-egx-widget');
      if (wbEgxEl) renderEgxWidgetInto(wbEgxEl, false);
      return;
    }

    var provEl = e.target.closest('[data-provenance-stage]');
    if (provEl) {
      triggerProvenance(provEl);
      return;
    }

    if (e.target.closest('[data-cv-trigger]')) {
      handleCvTrigger();
      return;
    }

    if (e.target.closest('[data-copy-ats]')) {
      copyText(ATS_SUMMARY, 'ATS plain-text CV summary copied');
      return;
    }

    if (e.target.closest('[data-copy-email]')) {
      copyText(EMAIL_ADDRESS, 'Email copied to clipboard');
      return;
    }

    if (e.target.closest('[data-open-cmdk]')) {
      openCmdk();
    }
  });

  /* --------------------------------------------------------------------------
     Raycast-Style Command Palette (0ms Open/Close)
     -------------------------------------------------------------------------- */
  var cmdkOverlay = document.getElementById('cmdk-overlay');
  var cmdkInput = document.getElementById('cmdk-input');
  var cmdkList = document.getElementById('cmdk-list');
  var cmdkSelectedIndex = 0;
  var lastFocusedEl = null;

  var COMMANDS = [
    { group: 'Navigate', label: 'Go to Overview', hint: '1', action: function () { navigateTo('overview', { instant: true }); } },
    { group: 'Navigate', label: 'Go to Project Workbench', hint: '2', action: function () { navigateTo('projects', { instant: true }); } },
    { group: 'Navigate', label: 'Go to Experience', hint: '3', action: function () { navigateTo('experience', { instant: true }); } },
    { group: 'Navigate', label: 'Go to Skills', hint: '4', action: function () { navigateTo('skills', { instant: true }); } },
    { group: 'Navigate', label: 'Go to Curriculum Vitae', hint: '5', action: function () { navigateTo('cv', { instant: true }); } },
    { group: 'Navigate', label: 'Go to Contact', hint: '6', action: function () { navigateTo('contact', { instant: true }); } },
    { group: 'Projects & X-Ray', label: 'Pebble & Pine: The Next Key', hint: 'Workbench', action: function () { openProjectInWorkbench('pebble-pine-next-key', 'walkthrough', true); } },
    { group: 'Projects & X-Ray', label: 'Pebble & Pine — Architecture X-Ray', hint: 'X-Ray', action: function () { openProjectInWorkbench('pebble-pine-next-key', 'xray', true); } },
    { group: 'Projects & X-Ray', label: 'EGX Wealth Study (5-Ruler Interactive)', hint: 'Workbench', action: function () { openProjectInWorkbench('egx-wealth-study', 'ruler', true); } },
    { group: 'Projects & X-Ray', label: 'EGX Wealth Study — 4-Layer QA X-Ray', hint: 'X-Ray', action: function () { openProjectInWorkbench('egx-wealth-study', 'xray', true); } },
    { group: 'Projects & X-Ray', label: 'MUST University Analytics Platform', hint: 'Workbench', action: function () { openProjectInWorkbench('must-analytics', 'walkthrough', true); } },
    { group: 'Projects & X-Ray', label: 'MUST University — Architecture X-Ray', hint: 'X-Ray', action: function () { openProjectInWorkbench('must-analytics', 'xray', true); } },
    { group: 'Projects & X-Ray', label: 'Aramco HSE Reporting Dashboard', hint: 'Workbench', action: function () { openProjectInWorkbench('aramco-hse', 'walkthrough', true); } },
    { group: 'Projects & X-Ray', label: 'Aramco HSE — Architecture X-Ray', hint: 'X-Ray', action: function () { openProjectInWorkbench('aramco-hse', 'xray', true); } },
    { group: 'Actions', label: 'Toggle Dark / Light Theme', hint: 'Theme', action: function () {
      var cur = document.documentElement.getAttribute('data-theme') || 'dark';
      applyTheme(cur === 'dark' ? 'light' : 'dark', 'manual');
    } },
    { group: 'Actions', label: 'Reset Theme to System Preference', hint: 'OS Auto', action: function () {
      var prefersDark = colorSchemeQuery && colorSchemeQuery.matches;
      applyTheme(prefersDark ? 'dark' : 'light', 'system');
      showToast('Theme synced to OS preference');
    } },
    { group: 'Actions', label: 'Copy ATS Plain-Text CV Summary', hint: 'Clipboard', action: function () { copyText(ATS_SUMMARY, 'ATS plain-text CV summary copied'); } },
    { group: 'Actions', label: 'Save / Print CV (PDF)', hint: 'Print', action: handleCvTrigger },
    { group: 'Actions', label: 'Copy Email Address', hint: EMAIL_ADDRESS, action: function () { copyText(EMAIL_ADDRESS, 'Email copied to clipboard'); } }
  ];

  function getFilteredCommands() {
    var q = (cmdkInput ? cmdkInput.value : '').trim().toLowerCase();
    if (!q) return COMMANDS;
    return COMMANDS.filter(function (c) {
      return c.label.toLowerCase().indexOf(q) !== -1 || c.group.toLowerCase().indexOf(q) !== -1;
    });
  }

  function renderCmdkList() {
    if (!cmdkList) return;
    var items = getFilteredCommands();
    if (!items.length) {
      cmdkList.innerHTML = '<div class="cmdk-empty">No matching commands found.</div>';
      return;
    }
    if (cmdkSelectedIndex >= items.length) cmdkSelectedIndex = 0;
    if (cmdkSelectedIndex < 0) cmdkSelectedIndex = items.length - 1;

    var html = '';
    var lastGroup = '';
    items.forEach(function (cmd, idx) {
      if (cmd.group !== lastGroup) {
        html += '<div class="cmdk-group-label">' + cmd.group + '</div>';
        lastGroup = cmd.group;
      }
      html +=
        '<button type="button" role="option" aria-selected="' +
        String(idx === cmdkSelectedIndex) +
        '" class="cmdk-item' +
        (idx === cmdkSelectedIndex ? ' is-selected' : '') +
        '" data-cmdk-idx="' +
        idx +
        '">' +
        '<span>' +
        cmd.label +
        '</span>' +
        '<span class="cmdk-item-hint">' +
        cmd.hint +
        '</span>' +
        '</button>';
    });
    cmdkList.innerHTML = html;
  }

  function openCmdk() {
    if (!cmdkOverlay || !cmdkInput) return;
    lastFocusedEl = document.activeElement;
    cmdkOverlay.hidden = false;
    cmdkInput.value = '';
    cmdkSelectedIndex = 0;
    renderCmdkList();
    cmdkInput.focus();
  }

  function closeCmdk() {
    if (!cmdkOverlay) return;
    cmdkOverlay.hidden = true;
    if (lastFocusedEl && lastFocusedEl.focus) {
      lastFocusedEl.focus();
    }
  }

  function runCmdkIndex(idx) {
    var items = getFilteredCommands();
    var cmd = items[idx];
    if (!cmd) return;
    closeCmdk();
    cmd.action();
  }

  if (cmdkInput) {
    cmdkInput.addEventListener('input', function () {
      cmdkSelectedIndex = 0;
      renderCmdkList();
    });
    cmdkInput.addEventListener('keydown', function (e) {
      var items = getFilteredCommands();
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        cmdkSelectedIndex = items.length ? (cmdkSelectedIndex + 1) % items.length : 0;
        renderCmdkList();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        cmdkSelectedIndex = items.length ? (cmdkSelectedIndex - 1 + items.length) % items.length : 0;
        renderCmdkList();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        runCmdkIndex(cmdkSelectedIndex);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeCmdk();
      }
    });
  }

  if (cmdkList) {
    cmdkList.addEventListener('click', function (e) {
      var itemBtn = e.target.closest('[data-cmdk-idx]');
      if (!itemBtn) return;
      runCmdkIndex(Number(itemBtn.getAttribute('data-cmdk-idx')));
    });
  }

  if (cmdkOverlay) {
    cmdkOverlay.addEventListener('click', function (e) {
      if (e.target === cmdkOverlay) closeCmdk();
    });
  }

  /* Global Keyboard Shortcuts (⌘K / Ctrl+K + 1–6 Stages) */
  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdkOverlay && !cmdkOverlay.hidden) {
        closeCmdk();
      } else {
        openCmdk();
      }
      return;
    }

    if (e.key === 'Escape' && cmdkOverlay && !cmdkOverlay.hidden) {
      e.preventDefault();
      closeCmdk();
      return;
    }

    if (cmdkOverlay && !cmdkOverlay.hidden) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || (e.target && e.target.isContentEditable)) return;

    var num = Number(e.key);
    if (num >= 1 && num <= 6) {
      e.preventDefault();
      navigateTo(VALID_STAGES[num - 1], { instant: true });
    }
  });

  /* --------------------------------------------------------------------------
     Contact Form (Validation + mailto: handoff)
     -------------------------------------------------------------------------- */
  var contactForm = document.getElementById('contact-form');
  var formFeedback = document.getElementById('form-feedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = contactForm.name.value.trim();
      var email = contactForm.email.value.trim();
      var message = contactForm.message.value.trim();

      if (!name || !email || !message) {
        formFeedback.textContent = 'Please complete all fields before sending.';
        formFeedback.className = 'form-feedback is-error';
        return;
      }

      var mailtoSubject = encodeURIComponent('[Portfolio] Inquiry from ' + name);
      var mailtoBody = encodeURIComponent(
        'Name: ' + name + '\nEmail: ' + email + '\n\n' + message
      );

      formFeedback.textContent = 'Opening your email client...';
      formFeedback.className = 'form-feedback is-success';
      window.location.href =
        'mailto:' + EMAIL_ADDRESS + '?subject=' + mailtoSubject + '&body=' + mailtoBody;
    });
  }

  /* Initial Route Hydration */
  parseHashAndRoute(true);
})();
