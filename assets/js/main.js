/* ==========================================================================
   Amir Abdelhamid Portfolio — Vanilla Dimension Router & Interactive Logic
   ========================================================================== */

(function () {
  'use strict';

  /**
   * CONFIGURATION
   * 1. Place your CV PDF at `assets/Amir_Abdelhamid_CV.pdf` and set
   *    CV_PDF_URL = 'assets/Amir_Abdelhamid_CV.pdf' to enable direct download.
   *    When empty, CV buttons open the clean Print / Save as PDF resume view.
   * 2. To swap a Power BI placeholder for a real screenshot, set `image: 'images/file.png'`
   *    on the project object below and optionally add `liveUrl` / `githubUrl`.
   */
  var CV_PDF_URL = 'assets/Amir_Abdelhamid_CV.pdf';
  var EMAIL_ADDRESS = 'amirabdelhamid227@gmail.com';

  var PROJECTS = [
    {
      id: 'must-analytics',
      category: 'power-bi',
      domain: 'Higher Education BI',
      period: '2026 – Present',
      title: 'MUST University Analytics Platform',
      summary:
        'A three-view university analytics suite pairing an executive hierarchy drill-down with a scroll-through narrative and an intake-vs.-risk analysis—helping academic leadership spot where rapid growth meets student support needs.',
      metrics: [
        { value: '4-Level', label: 'Hierarchy Drill-Down' },
        { value: '3 Views', label: 'Dashboard · Story · Matrix' },
        { value: 'Risk Framing', label: 'Advising Support Focus' },
        { value: 'Validated', label: 'Student Data Model' }
      ],
      tags: ['Power BI', 'DAX', 'Python', 'SQL Server', 'Data Validation'],
      badge: 'Interactive Walkthrough · 3 Views',
      confidentialityNote: 'Mock Data · Data shown is generated to mock real figures for confidentiality; the designs shown are the delivered ones.',
      schematic: 'executive',
      image: 'images/must-dashboard.gif',
      gallery: [
        {
          id: 'dashboard',
          label: '01 Executive Dashboard',
          src: 'images/must-dashboard.gif',
          caption: 'Executive Summary & 4-level drill-down (University → Sector → College → Department)'
        },
        {
          id: 'story',
          label: '02 Scroll Story',
          src: 'images/must-scroll-story.gif',
          caption: 'Scroll-through hierarchy narrative connecting intake growth with academic risk'
        },
        {
          id: 'visual',
          label: '03 Intake Analysis',
          src: 'images/must-visual-analysis.gif',
          caption: 'College growth vs. at-risk comparison, bubble plot, and breakdown table'
        }
      ],
      liveUrl: '',
      githubUrl: '',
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
      id: 'pebble-pine-next-key',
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
      badge: 'Power BI Competition · Animated Tour',
      schematic: 'executive',
      image: 'images/pebble-pine-tour.gif',
      liveUrl: '',
      githubUrl: '',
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
      id: 'aramco-hse',
      category: 'power-bi',
      domain: 'HSE & Industrial Safety BI',
      period: 'Sep 2025 – Dec 2025',
      title: 'HSE Reporting Dashboard — Aramco, Saudi Arabia',
      summary:
        'Replaced fragmented multi-spreadsheet safety tracking across operational sites with a unified five-page Power BI workspace—giving site managers and safety leads single-click drill-through from executive posture to corrective actions.',
      metrics: [
        { value: '5 Pages', label: 'Unified Safety Workspace' },
        { value: '1-Click', label: 'Site Drill-Through' },
        { value: 'Star Schema', label: 'Standardized HSE Model' }
      ],
      tags: ['Power BI', 'DAX', 'Star Schema', 'HSE Analytics', 'Governance'],
      badge: 'Power BI · Guided Walkthrough',
      confidentialityNote: 'Mock Data · Data shown is generated to mock real figures for confidentiality; the designs shown are the delivered ones.',
      schematic: 'hse',
      image: 'images/hse-dashboard-walkthrough.gif',
      liveUrl: '',
      githubUrl: '',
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
    },
    {
      id: 'egx-wealth-study',
      category: 'case-study',
      isEditorial: true,
      domain: 'Data Journalism · Interactive Essay',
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
      badge: 'Interactive Publication · Scroll to Read',
      schematic: 'executive',
      image: 'images/egx-wealth-study-preview.png',
      embedUrl: 'https://amirabdelhamid77.github.io/egx-wealth-study/',
      liveUrl: 'https://amirabdelhamid77.github.io/egx-wealth-study/',
      liveLabel: 'Open Live Case Study ↗',
      githubUrl: '',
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
    }
  ];

  /* --------------------------------------------------------------------------
     SVG Dashboard Schematic Generator
     -------------------------------------------------------------------------- */
  function buildSchematicSVG(type) {
    if (type === 'hse') {
      return (
        '<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="HSE Power BI Dashboard Schematic">' +
        '<rect width="640" height="360" fill="var(--surface-subtle)"/>' +
        '<rect x="24" y="24" width="592" height="36" rx="4" fill="var(--panel-bg)" stroke="var(--border-hairline)"/>' +
        '<rect x="38" y="36" width="140" height="12" rx="2" fill="var(--accent)" opacity="0.85"/>' +
        '<rect x="24" y="76" width="138" height="72" rx="4" fill="var(--panel-bg)" stroke="var(--border-hairline)"/>' +
        '<rect x="38" y="110" width="76" height="20" rx="3" fill="var(--accent)" opacity="0.9"/>' +
        '<rect x="175" y="76" width="138" height="72" rx="4" fill="var(--panel-bg)" stroke="var(--border-hairline)"/>' +
        '<rect x="189" y="110" width="76" height="20" rx="3" fill="var(--secondary-accent)" opacity="0.85"/>' +
        '<rect x="326" y="76" width="138" height="72" rx="4" fill="var(--panel-bg)" stroke="var(--border-hairline)"/>' +
        '<rect x="340" y="110" width="76" height="20" rx="3" fill="var(--success)" opacity="0.85"/>' +
        '<rect x="477" y="76" width="139" height="72" rx="4" fill="var(--panel-bg)" stroke="var(--border-hairline)"/>' +
        '<rect x="491" y="110" width="70" height="20" rx="3" fill="var(--text-muted)" opacity="0.5"/>' +
        '<rect x="24" y="164" width="368" height="172" rx="4" fill="var(--panel-bg)" stroke="var(--border-hairline)"/>' +
        '<rect x="52" y="268" width="26" height="48" rx="2" fill="var(--secondary-accent)" opacity="0.8"/>' +
        '<rect x="92" y="238" width="26" height="78" rx="2" fill="var(--accent)" opacity="0.85"/>' +
        '<rect x="132" y="252" width="26" height="64" rx="2" fill="var(--secondary-accent)" opacity="0.8"/>' +
        '<rect x="172" y="214" width="26" height="102" rx="2" fill="var(--accent)" opacity="0.9"/>' +
        '<rect x="212" y="246" width="26" height="70" rx="2" fill="var(--secondary-accent)" opacity="0.8"/>' +
        '<rect x="252" y="226" width="26" height="90" rx="2" fill="var(--accent)" opacity="0.85"/>' +
        '<rect x="292" y="260" width="26" height="56" rx="2" fill="var(--secondary-accent)" opacity="0.8"/>' +
        '<rect x="332" y="232" width="26" height="84" rx="2" fill="var(--success)" opacity="0.85"/>' +
        '<rect x="408" y="164" width="208" height="172" rx="4" fill="var(--panel-bg)" stroke="var(--border-hairline)"/>' +
        '<circle cx="512" cy="252" r="50" fill="none" stroke="var(--border-hairline)" stroke-width="14"/>' +
        '<circle cx="512" cy="252" r="50" fill="none" stroke="var(--accent)" stroke-width="14" stroke-dasharray="200 314" stroke-linecap="round"/>' +
        '<circle cx="512" cy="252" r="50" fill="none" stroke="var(--secondary-accent)" stroke-width="14" stroke-dasharray="75 314" stroke-dashoffset="-210" stroke-linecap="round"/>' +
        '</svg>'
      );
    }

    return (
      '<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Executive Power BI Dashboard Schematic">' +
      '<rect width="640" height="360" fill="var(--surface-subtle)"/>' +
      '<rect x="24" y="24" width="112" height="312" rx="4" fill="var(--panel-bg)" stroke="var(--border-hairline)"/>' +
      '<rect x="40" y="44" width="80" height="12" rx="2" fill="var(--accent)" opacity="0.9"/>' +
      '<rect x="40" y="78" width="80" height="8" rx="2" fill="var(--border)"/>' +
      '<rect x="40" y="100" width="66" height="8" rx="2" fill="var(--border-hairline)"/>' +
      '<rect x="40" y="122" width="74" height="8" rx="2" fill="var(--border-hairline)"/>' +
      '<rect x="152" y="24" width="144" height="84" rx="4" fill="var(--panel-bg)" stroke="var(--border-hairline)"/>' +
      '<rect x="168" y="62" width="88" height="22" rx="3" fill="var(--accent)" opacity="0.9"/>' +
      '<rect x="312" y="24" width="144" height="84" rx="4" fill="var(--panel-bg)" stroke="var(--border-hairline)"/>' +
      '<rect x="328" y="62" width="88" height="22" rx="3" fill="var(--secondary-accent)" opacity="0.85"/>' +
      '<rect x="472" y="24" width="144" height="84" rx="4" fill="var(--panel-bg)" stroke="var(--border-hairline)"/>' +
      '<rect x="488" y="62" width="88" height="22" rx="3" fill="var(--success)" opacity="0.85"/>' +
      '<rect x="152" y="124" width="464" height="212" rx="4" fill="var(--panel-bg)" stroke="var(--border-hairline)"/>' +
      '<path d="M178 286 L236 254 L294 264 L352 214 L410 226 L468 178 L526 192 L586 154" fill="none" stroke="var(--accent)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M178 302 L236 286 L294 290 L352 262 L410 268 L468 242 L526 248 L586 226" fill="none" stroke="var(--secondary-accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.75"/>' +
      '</svg>'
    );
  }

  /* --------------------------------------------------------------------------
     Dimension Panel Router (Vanilla JS)
     -------------------------------------------------------------------------- */
  var body = document.body;
  var header = document.getElementById('header');
  var footer = document.getElementById('footer');
  var main = document.getElementById('main');
  var articles = Array.prototype.slice.call(main.querySelectorAll('article'));
  var delay = 325;
  var locked = false;

  // Initial preload reveal
  window.addEventListener('load', function () {
    setTimeout(function () {
      body.classList.remove('is-preload');
    }, 100);
  });

  // Inject circular close button into each article
  articles.forEach(function (article) {
    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'close';
    closeBtn.setAttribute('aria-label', 'Close panel');
    closeBtn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<line x1="18" y1="6" x2="6" y2="18"></line>' +
      '<line x1="6" y1="6" x2="18" y2="18"></line>' +
      '</svg>';
    closeBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      hideArticle(true);
    });
    article.appendChild(closeBtn);

    article.addEventListener('click', function (e) {
      e.stopPropagation();
    });
  });

  function showArticle(id, initial) {
    var target = articles.find(function (a) {
      return a.id === id;
    });
    if (!target) return;

    if (locked || initial === true) {
      body.classList.add('is-article-visible');
      articles.forEach(function (a) {
        a.classList.remove('active');
        a.style.display = 'none';
      });
      header.style.display = 'none';
      footer.style.display = 'none';
      main.style.display = 'flex';
      target.style.display = 'block';
      target.classList.add('active');
      locked = false;
      return;
    }

    locked = true;

    if (body.classList.contains('is-article-visible')) {
      var current = articles.find(function (a) {
        return a.classList.contains('active');
      });
      if (current) current.classList.remove('active');

      setTimeout(function () {
        if (current) current.style.display = 'none';
        target.style.display = 'block';
        setTimeout(function () {
          target.classList.add('active');
          window.scrollTo(0, 0);
          setTimeout(function () {
            locked = false;
          }, delay);
        }, 25);
      }, delay);
    } else {
      body.classList.add('is-article-visible');
      setTimeout(function () {
        header.style.display = 'none';
        footer.style.display = 'none';
        main.style.display = 'flex';
        target.style.display = 'block';
        setTimeout(function () {
          target.classList.add('active');
          window.scrollTo(0, 0);
          setTimeout(function () {
            locked = false;
          }, delay);
        }, 25);
      }, delay);
    }
  }

  function hideArticle(addState) {
    if (!body.classList.contains('is-article-visible')) return;
    var active = articles.find(function (a) {
      return a.classList.contains('active');
    });

    if (addState === true) {
      history.pushState(null, '', '#');
    }

    if (locked) {
      if (active) {
        active.classList.remove('active');
        active.style.display = 'none';
      }
      main.style.display = 'none';
      footer.style.display = 'block';
      header.style.display = 'flex';
      body.classList.remove('is-article-visible');
      locked = false;
      return;
    }

    locked = true;
    if (active) active.classList.remove('active');

    setTimeout(function () {
      if (active) active.style.display = 'none';
      main.style.display = 'none';
      footer.style.display = 'block';
      header.style.display = 'flex';
      setTimeout(function () {
        body.classList.remove('is-article-visible');
        window.scrollTo(0, 0);
        setTimeout(function () {
          locked = false;
        }, delay);
      }, 25);
    }, delay);
  }

  // Initialize hidden state
  main.style.display = 'none';
  articles.forEach(function (a) {
    a.style.display = 'none';
  });

  if (location.hash && location.hash !== '#') {
    var initialId = location.hash.slice(1);
    window.addEventListener('load', function () {
      showArticle(initialId, true);
    });
  }

  window.addEventListener('hashchange', function (e) {
    if (!location.hash || location.hash === '#') {
      e.preventDefault();
      hideArticle(false);
    } else {
      var id = location.hash.slice(1);
      if (articles.some(function (a) { return a.id === id; })) {
        e.preventDefault();
        showArticle(id, false);
      }
    }
  });

  // Close on backdrop click or Escape key
  body.addEventListener('click', function (e) {
    if (e.target.closest('.utility-bar')) return;
    if (body.classList.contains('is-article-visible')) {
      hideArticle(true);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && body.classList.contains('is-article-visible')) {
      hideArticle(true);
    }
  });

  /* --------------------------------------------------------------------------
     Theme Toggle (Dark Default + Light Mode)
     -------------------------------------------------------------------------- */
  var themeToggleBtn = document.getElementById('theme-toggle');

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      // Ignore storage errors
    }
    if (themeToggleBtn) {
      var isLight = theme === 'light';
      themeToggleBtn.setAttribute('aria-pressed', String(isLight));
      themeToggleBtn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    }
  }

  if (themeToggleBtn) {
    applyTheme(document.documentElement.getAttribute('data-theme') || 'light');
    themeToggleBtn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  /* --------------------------------------------------------------------------
     CV Download / Print Trigger
     -------------------------------------------------------------------------- */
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

  document.querySelectorAll('[data-cv-trigger]').forEach(function (btn) {
    btn.addEventListener('click', handleCvTrigger);
  });

  /* --------------------------------------------------------------------------
     Projects Rendering, Filtering & Case Study Drawer
     -------------------------------------------------------------------------- */
  var projectsList = document.getElementById('projects-list');
  var filterButtons = document.querySelectorAll('.filter-btn');

  function renderProjectPreview(project) {
    if (project.embedUrl) {
      return (
        '<iframe src="' +
        project.embedUrl +
        '" title="' +
        project.title +
        ' live interactive preview" class="project-iframe" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>'
      );
    }
    if (project.image) {
      return '<img src="' + project.image + '" alt="' + project.title + ' preview" loading="lazy" />';
    }
    return buildSchematicSVG(project.schematic);
  }

  function renderProjects(filter) {
    if (!projectsList) return;
    var items = PROJECTS.filter(function (p) {
      return filter === 'all' || p.category === filter;
    });

    projectsList.innerHTML = items
      .map(function (project) {
        var metricsHtml = project.metrics
          .map(function (m) {
            return '<span><strong>' + m.value + '</strong> ' + m.label + '</span>';
          })
          .join('');

        var tagsHtml = project.tags
          .map(function (tag) {
            return '<span class="tag">' + tag + '</span>';
          })
          .join('');

        var detailsHtml = '';
        if (project.details.sections) {
          var introHtml = (project.details.intro || [])
            .map(function (p) {
              return '<p>' + p + '</p>';
            })
            .join('');
          var sectionsHtml = project.details.sections
            .map(function (sec) {
              var leadHtml = sec.lead ? '<p>' + sec.lead + '</p>' : '';
              var bulletsHtml = sec.bullets
                .map(function (b) {
                  return '<li>' + b + '</li>';
                })
                .join('');
              return (
                '<h4>' +
                sec.title +
                '</h4>' +
                leadHtml +
                '<ul class="clean-list">' +
                bulletsHtml +
                '</ul>'
              );
            })
            .join('');
          detailsHtml =
            (project.details.heading ? '<h3>' + project.details.heading + '</h3>' : '') +
            introHtml +
            sectionsHtml;
        } else {
          var archList = project.details.architecture
            .map(function (item) {
              return '<li>' + item + '</li>';
            })
            .join('');
          detailsHtml =
            '<h4>Business Problem</h4>' +
            '<p>' +
            project.details.problem +
            '</p>' +
            '<h4>Data Model, DAX &amp; Architecture</h4>' +
            '<ul class="clean-list">' +
            archList +
            '</ul>' +
            '<h4>Impact &amp; Outcome</h4>' +
            '<p>' +
            project.details.outcome +
            '</p>';
        }

        var externalLinks = '';
        if (project.liveUrl) {
          externalLinks +=
            '<a href="' +
            project.liveUrl +
            '" target="_blank" rel="noopener noreferrer" class="button small primary">' +
            (project.liveLabel || 'Open Live Project ↗') +
            '</a>';
        }
        if (project.githubUrl) {
          externalLinks +=
            '<a href="' + project.githubUrl + '" target="_blank" rel="noopener noreferrer" class="button small">GitHub</a>';
        }

        var previewBlock = '';
        if (project.gallery && project.gallery.length) {
          var firstSlide = project.gallery[0];
          var tabsHtml = project.gallery
            .map(function (slide, idx) {
              return (
                '<button type="button" class="gallery-tab-btn' +
                (idx === 0 ? ' active' : '') +
                '" data-gallery-project="' +
                project.id +
                '" data-gallery-src="' +
                slide.src +
                '" data-gallery-caption="' +
                slide.caption +
                '" aria-selected="' +
                String(idx === 0) +
                '">' +
                slide.label +
                '</button>'
              );
            })
            .join('');

          previewBlock =
            '<div class="project-gallery-shell" id="gallery-' +
            project.id +
            '">' +
            '<div class="project-gallery-tabs" role="tablist" aria-label="' +
            project.title +
            ' views">' +
            tabsHtml +
            '</div>' +
            '<div class="project-preview">' +
            '<img src="' +
            firstSlide.src +
            '" alt="' +
            project.title +
            ' — ' +
            firstSlide.label +
            '" loading="lazy" />' +
            '<span class="preview-badge">' +
            project.badge +
            '</span>' +
            '</div>' +
            '<div class="project-gallery-caption">' +
            firstSlide.caption +
            '</div>' +
            '</div>';
        } else if (project.embedUrl) {
          previewBlock =
            '<div class="project-embed-shell">' +
            '<div class="project-embed-bar">' +
            '<span class="embed-status"><span class="embed-dot" aria-hidden="true"></span>' +
            project.badge +
            '</span>' +
            '<a href="' +
            project.liveUrl +
            '" target="_blank" rel="noopener noreferrer" class="preview-open-link">Open Fullscreen ↗</a>' +
            '</div>' +
            '<div class="project-embed-frame">' +
            '<iframe src="' +
            project.embedUrl +
            '" title="' +
            project.title +
            ' live interactive preview" class="project-iframe" loading="eager" referrerpolicy="no-referrer-when-downgrade"></iframe>' +
            '</div>' +
            '</div>';
        } else {
          var previewInner =
            '<div class="project-preview">' +
            renderProjectPreview(project) +
            '<span class="preview-badge">' +
            project.badge +
            '</span>' +
            '</div>';

          previewBlock = project.liveUrl
            ? '<a href="' +
              project.liveUrl +
              '" target="_blank" rel="noopener noreferrer" class="project-preview-link" aria-label="Open ' +
              project.title +
              ' live site">' +
              previewInner +
              '</a>'
            : previewInner;
        }

        var confidentialityHtml = project.confidentialityNote
          ? '<div class="project-confidentiality-note" role="note">' +
            '<span class="conf-dot" aria-hidden="true"></span>' +
            '<span>' +
            project.confidentialityNote +
            '</span>' +
            '</div>'
          : '';

        var editorialDivider = project.isEditorial
          ? '<div class="editorial-divider" aria-hidden="true"><span>Data Journalism &amp; Interactive Essay</span></div>'
          : '';

        return (
          editorialDivider +
          '<section class="project-item' +
          (project.isUpcoming ? ' is-upcoming' : '') +
          (project.isEditorial ? ' is-editorial' : '') +
          '">' +
          previewBlock +
          '<div class="project-content">' +
          '<div class="project-meta">' +
          '<span class="project-domain">' +
          project.domain +
          '</span>' +
          '<span>' +
          project.period +
          '</span>' +
          '</div>' +
          '<h3>' +
          project.title +
          '</h3>' +
          confidentialityHtml +
          '<p>' +
          project.summary +
          '</p>' +
          '<div class="project-metrics">' +
          metricsHtml +
          '</div>' +
          '<div class="tag-row">' +
          tagsHtml +
          '</div>' +
          '<div class="project-actions">' +
          '<button type="button" class="button small" data-toggle-details="' +
          project.id +
          '" aria-expanded="false">Case Study Details</button>' +
          externalLinks +
          '</div>' +
          '<div class="case-study-drawer" id="details-' +
          project.id +
          '" hidden>' +
          detailsHtml +
          '</div>' +
          '</div>' +
          '</section>'
        );
      })
      .join('');
  }

  renderProjects('all');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      filterButtons.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderProjects(filter);
    });
  });

  if (projectsList) {
    projectsList.addEventListener('click', function (e) {
      var galleryTab = e.target.closest('[data-gallery-project]');
      if (galleryTab) {
        var pid = galleryTab.getAttribute('data-gallery-project');
        var shell = document.getElementById('gallery-' + pid);
        if (!shell) return;
        shell.querySelectorAll('.gallery-tab-btn').forEach(function (btn) {
          var isActive = btn === galleryTab;
          btn.classList.toggle('active', isActive);
          btn.setAttribute('aria-selected', String(isActive));
        });
        var img = shell.querySelector('.project-preview img');
        var cap = shell.querySelector('.project-gallery-caption');
        if (img) {
          img.src = galleryTab.getAttribute('data-gallery-src');
          img.alt = pid + ' — ' + galleryTab.textContent.trim();
        }
        if (cap) {
          cap.textContent = galleryTab.getAttribute('data-gallery-caption');
        }
        return;
      }

      var toggle = e.target.closest('[data-toggle-details]');
      if (!toggle) return;
      var id = toggle.getAttribute('data-toggle-details');
      var drawer = document.getElementById('details-' + id);
      if (!drawer) return;
      var isHidden = drawer.hidden;
      drawer.hidden = !isHidden;
      toggle.setAttribute('aria-expanded', String(isHidden));
      toggle.textContent = isHidden ? 'Hide Details' : 'Case Study Details';
    });
  }

  /* --------------------------------------------------------------------------
     Toast & Copy Email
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
    }, 2600);
  }

  var copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(EMAIL_ADDRESS)
          .then(function () {
            copyEmailBtn.textContent = 'Copied!';
            showToast('Email copied to clipboard');
            setTimeout(function () {
              copyEmailBtn.textContent = 'Copy Email';
            }, 2000);
          })
          .catch(function () {
            showToast(EMAIL_ADDRESS);
          });
      } else {
        showToast(EMAIL_ADDRESS);
      }
    });
  }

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
})();
