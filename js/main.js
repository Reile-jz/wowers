(function () {
  'use strict';

  /* ── utils ───────────────────────────────────────────────────────────── */
  function pad(n) { return String(n).padStart(2, '0'); }
  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* ── nav: stuck state + mobile menu ──────────────────────────────────── */
  var nav = document.getElementById('nav');
  var toggle = document.getElementById('nav-toggle');
  var menu = document.getElementById('nav-menu');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('is-locked', open);
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) { setMenu(false); }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860 && menu.classList.contains('is-open')) {
        setMenu(false);
      }
    });
  }

  /* ── tape counter (nav + hero timestamp) ─────────────────────────────── */
  var tapeCounter = document.getElementById('tape-counter');
  var heroStamp = document.getElementById('hero-timestamp');
  var started = Date.now();

  function tick() {
    var elapsed = Math.floor((Date.now() - started) / 1000);
    var h = Math.floor(elapsed / 3600);
    var m = Math.floor((elapsed % 3600) / 60);
    var s = elapsed % 60;
    if (tapeCounter) { tapeCounter.textContent = pad(h) + ':' + pad(m) + ':' + pad(s); }
    if (heroStamp) {
      var now = new Date();
      heroStamp.textContent = pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds());
    }
  }

  tick();
  setInterval(tick, 1000);

  /* ── scroll spy ──────────────────────────────────────────────────────── */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__link'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var toTop = document.getElementById('to-top');

  function setCurrent(id) {
    links.forEach(function (link) {
      link.classList.toggle('is-current', link.getAttribute('href') === '#' + id);
    });
  }

  function onScroll() {
    var y = window.scrollY;
    var atBottom = y + window.innerHeight >= document.documentElement.scrollHeight - 4;

    if (nav) { nav.classList.toggle('is-stuck', y > 40); }
    if (toTop) { toTop.classList.toggle('is-visible', y > window.innerHeight * 0.6); }

    if (atBottom && sections.length) {
      setCurrent(sections[sections.length - 1].id);
      return;
    }

    var probe = y + window.innerHeight * 0.32;
    var current = sections[0] ? sections[0].id : '';

    for (var i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= probe) { current = sections[i].id; }
    }
    setCurrent(current);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ── back to top ─────────────────────────────────────────────────────── */
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
      });
    });
  }

  /* ── footer year ─────────────────────────────────────────────────────── */
  var year = document.getElementById('year');
  if (year) { year.textContent = new Date().getFullYear(); }

  /* ── project data (edit URLs or add image paths here later) ──────────── */
  var WALL_META = [
    { label: 'WALL 01 / 03', room: 'NORTH WALL · WEB ARCHIVES' },
    { label: 'WALL 02 / 03', room: 'EAST WALL · SYSTEMS & ENGINE' },
    { label: 'WALL 03 / 03', room: 'WEST WALL · AI AUTOMATION & QA' }
  ];

  var PROJECTS = [
    {
      id: 'wtc',
      wall: 0,
      stamp: 'TAPE 01',
      glyph: 'WTC',
      title: 'Winter Tape Club',
      year: '2026',
      status: 'Live Demo',
      role: 'Designer & Developer',
      entry: 'index.html · Vanilla JS',
      image: null, // optional: e.g. 'assets/wtc.png'
      summary: 'An analog-inspired digital memory archive featuring a camcorder HUD, dreamcore palette, accessible markup, and zero runtime dependencies.',
      tags: ['HTML', 'CSS', 'Vanilla JS'],
      highlights: [
        'Custom VHS viewfinder aesthetic with grain, scanlines, and tabular tape timing.',
        'Built with semantic, accessible markup and zero external JS libraries.',
        'Deployed live on Vercel.'
      ],
      githubUrl: null,
      demoUrl: 'https://winter-tape-club-fiad2q9vq-reile.vercel.app/'
    },
    {
      id: 'terra',
      wall: 0,
      stamp: 'TAPE 02',
      glyph: 'TERRA',
      title: 'Terra Strides',
      year: '2026',
      status: 'GitHub',
      role: 'Full-Stack Developer',
      entry: 'PHP · MySQL',
      image: null,
      summary: 'A footwear e-commerce storefront backed by PHP and MySQL — covering product browsing, shopping cart state, customer orders, and an admin panel for stock management.',
      tags: ['PHP', 'MySQL', 'JavaScript'],
      highlights: [
        'Relational schema managing footwear catalogue, variants, carts, and orders.',
        'Dedicated admin interface for updating stock levels and reviewing order status.',
        'Source files published openly on GitHub.'
      ],
      githubUrl: 'https://github.com/Reile-jz/terra_strides-files',
      demoUrl: null // add live demo URL here later to display both buttons
    },
    {
      id: 'cost',
      wall: 1,
      stamp: 'TAPE 03',
      glyph: 'COST',
      title: 'C.O.S.T. · Canteen Ordering',
      year: '2026',
      status: 'GitHub',
      role: 'Full-Stack Developer',
      entry: 'PHP · MySQL',
      image: null,
      summary: 'A pre-ordering platform designed for Quezon City University canteens with separate buyer and seller workflows, carts, e-receipts, and stall sales tracking.',
      tags: ['PHP', 'MySQL', 'HTML/CSS'],
      highlights: [
        'Buyer view supports browsing campus stalls, managing carts, and issuing e-receipts.',
        'Seller view handles menu items, incoming order queues, and sales summaries.',
        'Repository files available on GitHub.'
      ],
      githubUrl: 'https://github.com/Reile-jz/canteen-ordering-system-files',
      demoUrl: null // add live demo URL here later to display both buttons
    },
    {
      id: 'sticknimation',
      wall: 1,
      stamp: 'TAPE 04',
      glyph: 'STICK',
      title: 'Sticknimation',
      year: '2026',
      status: 'Public Showcase',
      role: 'Autonomous 2D Stick-Figure Animation Pipeline',
      entry: 'SVG + CSS + GSAP · Python · Node.js · FFmpeg',
      image: null,
      video: 'assets/sticknimation-demo.mp4',
      videoLabel: 'DEMO REEL: "NIGHT COUNTER" (22.3s · Clipster Lane · 9:16 Loop)',
      videoAriaLabel: 'Sticknimation Night Counter 22-second vertical demo',
      summary: 'AI-orchestrated 2D animation studio producing deterministic 1080×1920 @ 30 fps vertical shorts — authored on an 8 GB RAM laptop with headless encoding, dual-model orchestration (invoke-worker.ps1), a 22-check Python geometry/token audit, hyperframes lint/check, and EBU R128 loudness gating (−14.0 ± 0.5 LUFS, TP ≤ −1.0 dBTP) plus mandatory human eye-checks.',
      tags: ['SVG + CSS + GSAP', 'Python', 'Node.js', 'FFmpeg', 'PowerShell'],
      highlights: [
        'Autonomous 2D Stick-Figure Animation Pipeline · Public Showcase.',
        'Includes 3 canonical workflows (clipster, story, affiliate) and clamped 2-bone IK rig specs.',
        'Engineering post-mortems: v2.2 brow-gap fix, SSIM 1.000000 seam-glow bridge, worker tuning 387 s → 284 s.',
        'MIT code/docs and 109 CC0 1.0 SFX.',
        'DEMO REEL: "NIGHT COUNTER" (22.3s · Clipster Lane · 9:16 Loop).'
      ],
      githubUrl: 'https://github.com/Reile-jz/sticknimation-showcase',
      demoUrl: null
    },
    {
      id: 'lead-qa-cli',
      wall: 2,
      stamp: 'TAPE 05',
      glyph: 'CLI',
      title: 'lead-research-qa-cli',
      year: '2026',
      status: 'GitHub',
      role: 'Python Automation Developer',
      entry: 'main.py · evaluator.py · prompts.py',
      image: null,
      summary: 'A CLI B2B e-commerce lead research tool and dual-LLM QA benchmark comparing Gemini 3.5 Flash-Lite and Nemotron-3.5-Lightning through OmniRoute with automated failover.',
      tags: ['Python', 'Pydantic', 'OmniRoute', 'CSV Pipeline'],
      highlights: [
        'Async dual-LLM failover between Gemini 3.5 Flash-Lite and Nemotron-3.5-Lightning.',
        'Runs a 100-point Style GE QA benchmark across 15 test cases with strict Pydantic schema validation.',
        'Handles batch lead research and ticket triage CSV pipelines from the command line.'
      ],
      githubUrl: 'https://github.com/Reile-jz/lead-research-qa-cli',
      demoUrl: null
    },
    {
      id: 'ops-triage-bot',
      wall: 2,
      stamp: 'TAPE 06',
      glyph: 'BOT',
      title: 'ops-triage-bot',
      year: '2026',
      status: 'GitHub',
      role: 'Python Automation Developer',
      entry: 'bot.py · db.py · ai_engine.py',
      image: null,
      summary: 'An asynchronous Discord client-operations and real-time ticket-triage bot with interactive approval buttons, dual-LLM failover, and persistent SQLite auditing.',
      tags: ['Python', 'Discord.py', 'SQLite', 'Pydantic'],
      highlights: [
        'Slash commands for /triage, /research, /tickets, /bulk-triage, and /export-csv.',
        'Validates LLM output with Pydantic schemas and fails over automatically between models.',
        'Persists full ticket history and approval actions in SQLite with CSV export support.'
      ],
      githubUrl: 'https://github.com/Reile-jz/ops-triage-bot',
      demoUrl: null
    }
  ];

  /* ── wall-turning Backrooms corridor ─────────────────────────────────── */
  var corridor = document.getElementById('corridor');
  var wallViewport = document.getElementById('corridor-viewport');
  var walls = Array.prototype.slice.call(document.querySelectorAll('.wall'));
  var wallTabs = Array.prototype.slice.call(document.querySelectorAll('.wall-tab'));
  var wallPrevBtn = document.getElementById('wall-prev');
  var wallNextBtn = document.getElementById('wall-next');
  var wallLabel = document.getElementById('wall-label');
  var wallRoom = document.getElementById('wall-room');
  var currentWall = 0;
  var turnTimer = null;

  function applyWallStates(nextIndex, animateFlash) {
    var total = walls.length;
    if (!total) { return; }
    nextIndex = (nextIndex + total) % total;

    walls.forEach(function (wall, i) {
      var oldState = wall.getAttribute('data-state');
      var diff = (i - nextIndex + total) % total;
      var newState = diff === 0 ? 'active' : (diff === 1 ? 'next' : 'prev');

      // avoid non-active panels sliding invisibly across the room when wrapping
      var wrappingHidden = oldState && oldState !== 'active' && newState !== 'active' && oldState !== newState;
      if (wrappingHidden) {
        wall.classList.add('no-trans');
        wall.setAttribute('data-state', newState);
        void wall.offsetWidth;
        wall.classList.remove('no-trans');
      } else {
        wall.setAttribute('data-state', newState);
      }

      if (newState === 'active') {
        wall.removeAttribute('aria-hidden');
        wall.removeAttribute('inert');
      } else {
        wall.setAttribute('aria-hidden', 'true');
        wall.setAttribute('inert', '');
      }
    });

    wallTabs.forEach(function (tab, i) {
      var isSelected = i === nextIndex;
      tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      tab.tabIndex = isSelected ? 0 : -1;
    });

    if (WALL_META[nextIndex]) {
      if (wallLabel) { wallLabel.textContent = WALL_META[nextIndex].label; }
      if (wallRoom) { wallRoom.textContent = WALL_META[nextIndex].room; }
    }

    if (animateFlash && corridor && !prefersReducedMotion()) {
      clearTimeout(turnTimer);
      corridor.classList.add('is-turning');
      turnTimer = setTimeout(function () {
        corridor.classList.remove('is-turning');
      }, 360);
    }

    currentWall = nextIndex;
  }

  function turnWall(delta) {
    applyWallStates(currentWall + delta, true);
  }

  if (wallPrevBtn) {
    wallPrevBtn.addEventListener('click', function () { turnWall(-1); });
  }
  if (wallNextBtn) {
    wallNextBtn.addEventListener('click', function () { turnWall(1); });
  }

  wallTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = parseInt(tab.getAttribute('data-wall-target'), 10);
      if (!isNaN(target) && target !== currentWall) {
        applyWallStates(target, true);
      }
    });
  });

  /* mobile swipe on the wall stage */
  var touchStartX = 0;
  var touchStartY = 0;

  if (wallViewport) {
    wallViewport.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) { return; }
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    wallViewport.addEventListener('touchend', function (e) {
      if (!e.changedTouches.length) { return; }
      var dx = e.changedTouches[0].clientX - touchStartX;
      var dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        turnWall(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
  }

  /* ── sub-level modal (falling deeper into a tape) ────────────────────── */
  var dropVeil = document.getElementById('drop-veil');
  var dropVeilLabel = document.getElementById('drop-veil-label');
  var modal = document.getElementById('tape-modal');
  var modalClose = document.getElementById('tape-modal-close');
  var modalStamp = document.getElementById('tape-modal-stamp');
  var modalStatus = document.getElementById('tape-modal-status');
  var modalScreen = document.getElementById('tape-modal-screen');
  var modalSpecs = document.getElementById('tape-modal-specs');
  var modalTitle = document.getElementById('tape-modal-title');
  var modalYear = document.getElementById('tape-modal-year');
  var modalSummary = document.getElementById('tape-modal-summary');
  var modalTags = document.getElementById('tape-modal-tags');
  var modalHighlights = document.getElementById('tape-modal-highlights');
  var modalActions = document.getElementById('tape-modal-actions');
  var modalPrev = document.getElementById('tape-modal-prev');
  var modalNext = document.getElementById('tape-modal-next');
  var modalPos = document.getElementById('tape-modal-pos');

  var activeProjectIndex = -1;
  var lastFocusedEl = null;
  var isTransitioning = false;

  function makeExternalIcon() {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.6');
    svg.setAttribute('aria-hidden', 'true');
    var path = document.createElementNS(ns, 'path');
    path.setAttribute('d', 'M7 17 17 7M9 7h8v8');
    svg.appendChild(path);
    return svg;
  }

  function makeSpecRow(label, value) {
    var row = document.createElement('div');
    var dt = document.createElement('dt');
    var dd = document.createElement('dd');
    dt.textContent = label;
    dd.textContent = value;
    row.appendChild(dt);
    row.appendChild(dd);
    return row;
  }

  function resetVideoPlayer() {
    if (!modalScreen) { return; }
    var video = modalScreen.querySelector('video');
    if (video) {
      video.pause();
      video.currentTime = 0;
      video.removeAttribute('src');
      video.load();
    }
    modalScreen.classList.remove('is-video-mode');
    var logView = modalScreen.querySelector('.tape-room__screen-log');
    var videoView = modalScreen.querySelector('.tape-room__screen-video');
    if (logView) { logView.hidden = false; }
    if (videoView) { videoView.hidden = true; }
  }

  function renderProject(index) {
    var project = PROJECTS[index];
    if (!project) { return; }

    resetVideoPlayer();
    activeProjectIndex = index;

    if (modalStamp) { modalStamp.textContent = project.stamp; }
    if (modalStatus) { modalStatus.textContent = project.status; }
    if (modalTitle) { modalTitle.textContent = project.title; }
    if (modalYear) { modalYear.textContent = project.year; }
    if (modalSummary) { modalSummary.textContent = project.summary; }
    if (modalPos) { modalPos.textContent = pad(index + 1) + ' / ' + pad(PROJECTS.length); }

    if (modalScreen) {
      modalScreen.innerHTML = '';

      if (project.video) {
        var logView = document.createElement('div');
        logView.className = 'tape-room__screen-log';

        var logGlyph = document.createElement('span');
        logGlyph.className = 'tape-room__glyph';
        logGlyph.setAttribute('aria-hidden', 'true');
        logGlyph.textContent = project.glyph;
        logView.appendChild(logGlyph);

        if (project.videoLabel) {
          var caption = document.createElement('p');
          caption.className = 'tape-room__screen-caption';
          caption.textContent = project.videoLabel;
          logView.appendChild(caption);
        }

        var controls = document.createElement('div');
        controls.className = 'tape-room__screen-controls';

        if (project.githubUrl) {
          var repoBtn = document.createElement('a');
          repoBtn.className = 'tape-room__screen-btn';
          repoBtn.href = project.githubUrl;
          repoBtn.target = '_blank';
          repoBtn.rel = 'noopener noreferrer';
          repoBtn.textContent = 'VIEW REPO';
          controls.appendChild(repoBtn);
        }

        var playBtn = document.createElement('button');
        playBtn.type = 'button';
        playBtn.className = 'tape-room__screen-btn tape-room__screen-btn--primary';
        playBtn.textContent = 'PLAY DEMO (22s)';
        controls.appendChild(playBtn);

        logView.appendChild(controls);
        modalScreen.appendChild(logView);

        var videoView = document.createElement('div');
        videoView.className = 'tape-room__screen-video';
        videoView.hidden = true;

        var videoBar = document.createElement('div');
        videoBar.className = 'tape-room__video-bar';

        var backBtn = document.createElement('button');
        backBtn.type = 'button';
        backBtn.className = 'tape-room__back-btn';
        backBtn.textContent = '← BACK TO LOG';
        videoBar.appendChild(backBtn);

        if (project.videoLabel) {
          var videoCap = document.createElement('span');
          videoCap.className = 'tape-room__video-caption';
          videoCap.textContent = project.videoLabel;
          videoBar.appendChild(videoCap);
        }

        videoView.appendChild(videoBar);

        var videoEl = document.createElement('video');
        videoEl.controls = true;
        videoEl.loop = true;
        videoEl.playsInline = true;
        videoEl.setAttribute('playsinline', '');
        videoEl.preload = 'none';
        videoEl.setAttribute('aria-label', project.videoAriaLabel || (project.title + ' demo video'));
        videoView.appendChild(videoEl);

        modalScreen.appendChild(videoView);

        playBtn.addEventListener('click', function () {
          if (!videoEl.getAttribute('src')) {
            videoEl.setAttribute('src', project.video);
          }
          logView.hidden = true;
          videoView.hidden = false;
          modalScreen.classList.add('is-video-mode');
          videoEl.play().catch(function () {});
          backBtn.focus();
        });

        backBtn.addEventListener('click', function () {
          resetVideoPlayer();
          playBtn.focus();
        });
      } else if (project.image) {
        var img = document.createElement('img');
        img.src = project.image;
        img.alt = project.title + ' preview';
        modalScreen.appendChild(img);
      } else {
        var glyph = document.createElement('span');
        glyph.className = 'tape-room__glyph';
        glyph.setAttribute('aria-hidden', 'true');
        glyph.textContent = project.glyph;
        modalScreen.appendChild(glyph);
      }

      var screenHud = document.createElement('span');
      screenHud.className = 'tape-room__screen-hud';
      screenHud.textContent = 'SP · ' + project.stamp + ' · PLAY';
      modalScreen.appendChild(screenHud);
    }

    if (modalSpecs) {
      modalSpecs.innerHTML = '';
      modalSpecs.appendChild(makeSpecRow('Role', project.role));
      modalSpecs.appendChild(makeSpecRow('Stack / Entry', project.entry));
      modalSpecs.appendChild(makeSpecRow('Availability', project.status));
    }

    if (modalTags) {
      modalTags.innerHTML = '';
      project.tags.forEach(function (t) {
        var span = document.createElement('span');
        span.className = 'tag';
        span.textContent = t;
        modalTags.appendChild(span);
      });
    }

    if (modalHighlights) {
      modalHighlights.innerHTML = '';
      project.highlights.forEach(function (h) {
        var li = document.createElement('li');
        li.textContent = h;
        modalHighlights.appendChild(li);
      });
    }

    if (modalActions) {
      modalActions.innerHTML = '';
      var hasGithub = Boolean(project.githubUrl);
      var hasDemo = Boolean(project.demoUrl);

      if (hasGithub) {
        var ghLink = document.createElement('a');
        ghLink.className = 'tape-btn tape-btn--primary';
        ghLink.href = project.githubUrl;
        ghLink.target = '_blank';
        ghLink.rel = 'noopener noreferrer';
        ghLink.textContent = 'View the Project on GitHub ';
        ghLink.appendChild(makeExternalIcon());
        modalActions.appendChild(ghLink);
      }

      if (hasDemo) {
        var demoLink = document.createElement('a');
        demoLink.className = hasGithub ? 'tape-btn tape-btn--secondary' : 'tape-btn tape-btn--primary';
        demoLink.href = project.demoUrl;
        demoLink.target = '_blank';
        demoLink.rel = 'noopener noreferrer';
        demoLink.textContent = 'View Live Demo ';
        demoLink.appendChild(makeExternalIcon());
        modalActions.appendChild(demoLink);
      }

      if (!hasGithub && !hasDemo) {
        var pending = document.createElement('span');
        pending.className = 'tape-btn tape-btn--pending';
        pending.textContent = 'Ongoing · GitHub upload coming soon';
        modalActions.appendChild(pending);
      }
    }

    // silently keep the background wall synced to the tape being viewed
    if (project.wall !== currentWall) {
      applyWallStates(project.wall, false);
    }
  }

  function findProjectIndex(id) {
    for (var i = 0; i < PROJECTS.length; i++) {
      if (PROJECTS[i].id === id) { return i; }
    }
    return -1;
  }

  function openProject(id, triggerEl) {
    if (!modal || isTransitioning) { return; }
    var index = findProjectIndex(id);
    if (index === -1) { return; }

    lastFocusedEl = triggerEl || document.activeElement;

    if (prefersReducedMotion() || !dropVeil) {
      renderProject(index);
      modal.hidden = false;
      modal.classList.add('is-open');
      document.body.classList.add('is-locked');
      if (modalClose) { modalClose.focus(); }
      return;
    }

    isTransitioning = true;
    if (dropVeilLabel) {
      dropVeilLabel.textContent = 'FALLING TO SUB-LEVEL 01 · ' + PROJECTS[index].stamp + '…';
    }
    if (corridor) { corridor.classList.add('is-falling'); }

    dropVeil.hidden = false;
    void dropVeil.offsetWidth;
    dropVeil.classList.add('is-active');

    setTimeout(function () {
      renderProject(index);
      modal.hidden = false;
      void modal.offsetWidth;
      modal.classList.add('is-open');
      document.body.classList.add('is-locked');
      if (modalClose) { modalClose.focus(); }
    }, 240);

    setTimeout(function () {
      dropVeil.classList.remove('is-active');
      if (corridor) { corridor.classList.remove('is-falling'); }
    }, 520);

    setTimeout(function () {
      dropVeil.hidden = true;
      isTransitioning = false;
    }, 820);
  }

  function closeModal() {
    if (!modal || modal.hidden || isTransitioning) { return; }

    resetVideoPlayer();
    var activeProject = PROJECTS[activeProjectIndex];
    modal.classList.remove('is-open');

    setTimeout(function () {
      modal.hidden = true;
      if (!menu || !menu.classList.contains('is-open')) {
        document.body.classList.remove('is-locked');
      }
      if (activeProject) {
        var matchingBtn = document.querySelector('.project__inspect[data-project-id="' + activeProject.id + '"]');
        if (matchingBtn) {
          matchingBtn.focus();
          return;
        }
      }
      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
        lastFocusedEl.focus();
      }
    }, prefersReducedMotion() ? 0 : 240);
  }

  function stepModal(delta) {
    if (activeProjectIndex === -1) { return; }
    resetVideoPlayer();
    var nextIndex = (activeProjectIndex + delta + PROJECTS.length) % PROJECTS.length;
    if (modalScreen && !prefersReducedMotion()) {
      modalScreen.classList.add('is-scrubbing');
      setTimeout(function () { modalScreen.classList.remove('is-scrubbing'); }, 180);
    }
    renderProject(nextIndex);
  }

  /* click handler on cards + inspect buttons */
  var cards = Array.prototype.slice.call(document.querySelectorAll('.project__card[data-project-id]'));
  cards.forEach(function (card) {
    var id = card.getAttribute('data-project-id');
    var btn = card.querySelector('.project__inspect');

    card.addEventListener('click', function (e) {
      if (e.target.closest('a')) { return; }
      openProject(id, btn || card);
    });
  });

  if (modalClose) { modalClose.addEventListener('click', closeModal); }
  if (modalPrev) { modalPrev.addEventListener('click', function () { stepModal(-1); }); }
  if (modalNext) { modalNext.addEventListener('click', function () { stepModal(1); }); }

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target.hasAttribute('data-close-modal')) {
        closeModal();
      }
    });
  }

  /* keyboard navigation (wall turning + modal controls + focus trap) */
  document.addEventListener('keydown', function (e) {
    var modalOpen = modal && !modal.hidden;

    if (modalOpen) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepModal(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepModal(1);
      } else if (e.key === 'Tab') {
        var focusable = Array.prototype.slice.call(
          modal.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
        ).filter(function (el) {
          return !el.closest('[hidden]');
        });
        if (!focusable.length) { return; }
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
      return;
    }

    // wall turning with arrow keys when focus is inside the projects section
    var active = document.activeElement;
    if (corridor && active && corridor.contains(active)) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        turnWall(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        turnWall(1);
      }
    }
  });
})();