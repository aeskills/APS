/* ==========================================================================
   components.js : Navbar (Student/Educator toggle + YouTube 4s tooltip),
   YoutubeArrivalPromo, Animated Timeline HeroBanner (fixed copy),
   VideoCard, Footer (minimal), CredentialLookup
   ========================================================================== */
(function () {
  'use strict';

  var APS = (window.APS = window.APS || {});
  var C = APS.config || window.APP_CONFIG || {};
  var h = APS.h;

  function withGoldX(text) {
    var s = String(text || '');
    var parts = s.split(/\s+X\s+/);
    if (parts.length < 2) return [s];
    var out = [];
    parts.forEach(function (part, i) {
      if (i > 0) out.push(' ', h('span', { class: 'brand-x' }, 'X'), ' ');
      out.push(part);
    });
    return out;
  }

  /* --------------------------------------------------------------- Navbar */
  function Navbar() {
    var school = C.school || {};
    var appName = school.appName || 'Army Public School X Adobe Express for Education';
    var yt = C.youtubePromo || {};
    var activeSection = 'student';

    /* Left: Brand title text only (no crest logo) */
    var brandLink = h('a', {
      class: 'brand brand-text-only',
      href: '#/student',
      'aria-label': appName + ' — scroll to top',
      onClick: function (e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: APS.reducedMotion() ? 'auto' : 'smooth' });
      }
    }, h('span', { class: 'brand-inline-title' }, withGoldX(appName)));

    /* Right 1: YouTube Tutorials button + 4-second pointing tooltip */
    var ytWrap = null;
    if (yt.enabled !== false && yt.channelUrl) {
      var btnLabel = yt.navButtonLabel || 'YouTube Tutorials';
      var calloutText = yt.navCalloutText || 'Subscribe on YouTube to explore Adobe Express independently.';
      var tooltipMs = Number(yt.tooltipDurationMs) || 4000;

      var ytBtn = h('a', Object.assign({
        class: 'header-yt-btn',
        'aria-label': btnLabel + ' — ' + calloutText,
        'aria-describedby': 'yt-nav-tooltip'
      }, APS.linkAttrs(yt.channelUrl)),
        h('span', { class: 'header-yt-icon', 'aria-hidden': 'true' }, APS.icon('play', 11)),
        h('span', { class: 'header-yt-label' }, btnLabel));

      var ytClose = h('button', {
        type: 'button',
        class: 'yt-tooltip-close',
        'aria-label': 'Dismiss YouTube tooltip'
      }, '×');

      var ytTooltip = h('div', {
        id: 'yt-nav-tooltip',
        class: 'yt-tooltip',
        role: 'tooltip'
      },
        h('span', { class: 'yt-tooltip-arrow', 'aria-hidden': 'true' }),
        h('span', { class: 'yt-tooltip-dot', 'aria-hidden': 'true' }),
        h('span', { class: 'yt-tooltip-text' }, calloutText),
        ytClose);

      ytWrap = h('div', { class: 'header-yt-wrap' }, ytBtn, ytTooltip);

      var hideTimer = null;
      var dismissed = false;

      function hideTooltip() {
        ytWrap.classList.remove('is-tooltip-open');
        clearTimeout(hideTimer);
        hideTimer = null;
      }
      function showTooltipFor(ms) {
        if (dismissed) return;
        clearTimeout(hideTimer);
        ytWrap.classList.add('is-tooltip-open');
        hideTimer = setTimeout(hideTooltip, ms || tooltipMs);
      }

      ytClose.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        dismissed = true;
        hideTooltip();
      });
      ytBtn.addEventListener('click', function () {
        APS.track('youtube_click', { location: 'navbar', section: activeSection });
        dismissed = true;
        hideTooltip();
      });
      ytWrap.addEventListener('mouseenter', function () {
        clearTimeout(hideTimer);
        ytWrap.classList.add('is-tooltip-open');
      });
      ytWrap.addEventListener('mouseleave', function () {
        clearTimeout(hideTimer);
        hideTimer = setTimeout(hideTooltip, 1200);
      });

      /* Trigger 4-second tooltip right after arrival promo closes */
      window.addEventListener('aps:yt-promo-closed', function (ev) {
        if (dismissed || (ev && ev.detail && ev.detail.subscribed)) return;
        setTimeout(function () { showTooltipFor(tooltipMs); }, 300);
      });
    }

    /* Right 2: Student <-> Educator segmented pill toggle */
    var studentLink = h('a', {
      href: '#/student',
      class: 'switch-btn',
      dataset: { section: 'student' },
      'aria-current': 'true',
      onClick: function () { APS.track('section_switch', { target_section: 'student' }); }
    }, APS.icon('users', 16), h('span', null, 'Student'));

    var educatorLink = h('a', {
      href: '#/educator',
      class: 'switch-btn',
      dataset: { section: 'educator' },
      onClick: function () { APS.track('section_switch', { target_section: 'educator' }); }
    }, APS.icon('presentation', 16), h('span', null, 'Educator'));

    var toggle = h('nav', {
      class: 'section-switch',
      'aria-label': 'Switch between Student and Educator portal'
    }, studentLink, educatorLink);

    var headerEl = h('div', { class: 'site-header' },
      h('div', { class: 'tricolour-strip', 'aria-hidden': 'true' }),
      h('div', { class: 'container header-inner' },
        brandLink,
        h('div', { class: 'header-controls' }, ytWrap, toggle)));

    window.addEventListener('scroll', function () {
      headerEl.classList.toggle('is-scrolled', window.scrollY > 10);
    }, { passive: true });

    function update(section) {
      activeSection = section === 'educator' ? 'educator' : 'student';
      brandLink.href = '#/' + activeSection;
      [studentLink, educatorLink].forEach(function (link) {
        var on = link.dataset.section === activeSection;
        link.classList.toggle('is-active', on);
        if (on) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
      document.body.dataset.section = activeSection;
    }

    return { header: headerEl, update: update };
  }

  /* -------------------------------------------- YouTube Arrival Promo Modal */
  var ytPromoShown = false;

  function showYoutubeArrivalPromo() {
    var yt = C.youtubePromo;
    if (!yt || yt.enabled !== true || !yt.channelUrl) return;
    if (ytPromoShown) return;
    ytPromoShown = true;

    var base = String(yt.channelUrl).trim();
    var subUrl = base.indexOf('?') > -1 ? base + '&sub_confirmation=1' : base + '?sub_confirmation=1';
    var delayMs = Number(yt.arrivalDelayMs) || 450;

    setTimeout(function () {
      var prevFocus = document.activeElement;
      var closed = false;

      var closeBtn = h('button', {
        type: 'button',
        class: 'yt-promo-close',
        'aria-label': 'Close YouTube promotion'
      }, '×');

      var subBtn = h('a', Object.assign({
        class: 'yt-promo-sub-btn',
        onClick: function () {
          APS.track('youtube_click', { location: 'arrival_modal' });
          setTimeout(function () { close(true); }, 180);
        }
      }, APS.linkAttrs(subUrl)),
        h('span', { class: 'yt-promo-btn-play', 'aria-hidden': 'true' }, APS.icon('play', 12)),
        h('span', null, yt.ctaLabel || 'Subscribe on YouTube'),
        APS.icon('external', 15));

      var skipBtn = h('button', {
        type: 'button',
        class: 'yt-promo-skip-btn',
        onClick: function () { close(false); }
      }, yt.skipLabel || 'Continue to Portal →');

      var chips = Array.isArray(yt.chips) && yt.chips.length
        ? h('div', { class: 'yt-promo-chips' }, yt.chips.map(function (c) { return h('span', { class: 'yt-promo-chip' }, c); }))
        : null;

      var card = h('div', {
        class: 'yt-promo-card',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-labelledby': 'yt-promo-title',
        tabindex: '-1'
      },
        h('div', { class: 'yt-promo-hero' },
          closeBtn,
          h('span', { class: 'yt-promo-pill' },
            h('span', { class: 'yt-promo-live-dot', 'aria-hidden': 'true' }),
            h('span', null, yt.pillLabel || 'YOUTUBE CHANNEL')),
          h('div', { class: 'yt-promo-brand-row' },
            h('span', { class: 'yt-promo-logo-badge', 'aria-hidden': 'true' }, APS.icon('play', 22)),
            h('div', { class: 'yt-promo-brand-text' },
              h('strong', { class: 'yt-promo-channel-name' }, yt.channelName || 'Create Joy Happiness'),
              yt.channelHandle ? h('span', { class: 'yt-promo-handle' }, yt.channelHandle) : null))),
        h('div', { class: 'yt-promo-body' },
          h('h2', { id: 'yt-promo-title', class: 'yt-promo-title' }, yt.modalTitle || 'Explore Adobe Express Independently!'),
          yt.modalDescription ? h('p', { class: 'yt-promo-desc' }, yt.modalDescription) : null,
          chips,
          h('div', { class: 'yt-promo-actions' }, subBtn, skipBtn)));

      var overlay = h('div', { class: 'yt-promo-overlay' }, card);

      function onKey(e) {
        if (e.key === 'Escape') { e.preventDefault(); close(false); }
      }
      function close(subscribed) {
        if (closed) return;
        closed = true;
        document.removeEventListener('keydown', onKey);
        overlay.classList.remove('is-open');
        document.body.classList.remove('is-locked');
        setTimeout(function () { overlay.remove(); }, 250);
        if (prevFocus && prevFocus.focus) prevFocus.focus({ preventScroll: true });
        window.dispatchEvent(new CustomEvent('aps:yt-promo-closed', { detail: { subscribed: !!subscribed } }));
      }

      closeBtn.addEventListener('click', function () { close(false); });
      overlay.addEventListener('click', function (e) { if (e.target === overlay) close(false); });
      document.addEventListener('keydown', onKey);

      (document.getElementById('overlay-root') || document.body).appendChild(overlay);
      document.body.classList.add('is-locked');
      requestAnimationFrame(function () {
        overlay.classList.add('is-open');
        subBtn.focus({ preventScroll: true });
      });
    }, delayMs);
  }

  /* ---------------------------------------- HeroBanner (Timeline + Fixed Copy) */
  function HeroBanner(opts) {
    var sectionType = opts.section === 'educator' ? 'educator' : 'student';
    var cfg = C.heroBanner || {};
    var slides = Array.isArray(cfg.slides) && cfg.slides.length ? cfg.slides : [];
    var interval = Math.max(3000, Number(cfg.intervalMs) || 5500);
    var fallbackImg = (C.assets && C.assets.heroFallback) || 'assets/banners/hero-fallback.svg';
    var expressUrl = (C.links && C.links.adobeExpress) || 'https://new.express.adobe.com/';

    var index = 0;
    var userPaused = APS.reducedMotion();
    var hoverPaused = false;
    var timer = null;

    var bgEls = slides.map(function (s, i) {
      var smSrc = s.image ? s.image.replace(/\.jpg$/i, '-sm.jpg') : '';
      var img = h('img', {
        src: s.image || fallbackImg,
        srcset: smSrc ? (smSrc + ' 860w, ' + s.image + ' 1344w') : null,
        sizes: '100vw',
        alt: s.alt || '',
        width: 1344,
        height: 756,
        loading: 'eager',
        decoding: i === 0 ? 'sync' : 'async',
        fetchpriority: i === 0 ? 'high' : 'auto'
      });
      img.addEventListener('error', function () {
        if (img.dataset.fb) return;
        img.dataset.fb = '1';
        img.removeAttribute('srcset');
        img.src = fallbackImg;
      });
      return h('div', { class: 'hero-bg-slide' + (i === 0 ? ' is-active' : ''), 'aria-hidden': 'true' }, img);
    });

    function smoothScrollTo(targetId) {
      var el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: APS.reducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }

    var pillText = sectionType === 'educator'
      ? (cfg.educatorPill || 'For Educator')
      : (cfg.studentPill || 'For Student');

    var fixedActions;
    if (sectionType === 'student') {
      fixedActions = h('div', { class: 'hero-actions-stack' },
        h('div', { class: 'hero-actions' },
          h('a', {
            class: 'btn btn-primary btn-lg',
            href: '#/student/activities',
            onClick: function (e) {
              e.preventDefault();
              smoothScrollTo('student-activities');
              try { history.replaceState(null, '', '#/student/activities'); } catch (err) {}
            }
          }, APS.icon('sparkles', 18), 'Student Activities', APS.icon('arrow-right', 17))),
        h('a', Object.assign({
          class: 'hero-text-link',
          onClick: function () { APS.track('open_adobe_express', { location: 'student_hero' }); }
        }, APS.linkAttrs(expressUrl)), 'Login to Adobe Express →'));
    } else {
      fixedActions = h('div', { class: 'hero-actions' },
        h('a', {
          class: 'btn btn-primary btn-lg',
          href: '#/educator/login',
          onClick: function (e) {
            e.preventDefault();
            smoothScrollTo('teacher-login');
            try { history.replaceState(null, '', '#/educator/login'); } catch (err) {}
          }
        }, APS.icon('user', 18), 'Sign Up', APS.icon('arrow-right', 17)),
        h('a', Object.assign({
          class: 'btn btn-outline-light btn-lg',
          onClick: function () { APS.track('open_adobe_express', { location: 'educator_hero' }); }
        }, APS.linkAttrs(expressUrl)), APS.icon('log-in', 18), 'Sign In'));
    }

    var dotBtns = slides.map(function (_, i) {
      return h('button', {
        class: 'hero-dot',
        type: 'button',
        'aria-label': 'Banner image ' + (i + 1) + ' of ' + slides.length,
        'aria-current': i === 0 ? 'true' : 'false',
        onClick: function () { goTo(i); }
      });
    });

    var progressBar = h('div', { class: 'hero-progress', 'aria-hidden': 'true' }, h('span'));

    var sectionEl = h('section', {
      class: 'hero hero-fixed',
      id: sectionType + '-hero',
      'aria-label': cfg.title || 'Army Public School X Adobe Express for Education',
      style: { '--hero-interval': interval + 'ms' }
    },
      h('div', { class: 'hero-bg-stage' }, bgEls),
      h('div', { class: 'hero-overlay', 'aria-hidden': 'true' }),
      h('div', { class: 'container hero-content' },
        h('div', { class: 'hero-copy is-fixed' },
          h('span', { class: 'eyebrow hero-audience-pill' },
            APS.icon(sectionType === 'educator' ? 'presentation' : 'graduation', 14),
            pillText),
          h('h1', { class: 'hero-title' }, withGoldX(cfg.title || 'Army Public School X Adobe Express for Education')),
          h('p', { class: 'hero-text' }, cfg.subtitle || 'Empowering the Army Public School community with next-gen digital creativity.'),
          fixedActions)),
      slides.length > 1
        ? h('div', { class: 'hero-controls hero-timeline-bar' },
            h('div', { class: 'container' },
              h('div', { class: 'hero-dots', role: 'group', 'aria-label': 'Banner timeline' }, dotBtns)))
        : null,
      slides.length > 1 ? progressBar : null);

    function resetProgress() {
      sectionEl.classList.remove('is-running');
      void sectionEl.offsetWidth;
      if (!userPaused && slides.length > 1) sectionEl.classList.add('is-running');
    }

    function goTo(nextIdx) {
      if (!slides.length) return;
      var target = ((nextIdx % slides.length) + slides.length) % slides.length;
      bgEls.forEach(function (el, i) { el.classList.toggle('is-active', i === target); });
      dotBtns.forEach(function (d, i) { d.setAttribute('aria-current', i === target ? 'true' : 'false'); });
      index = target;
      resetProgress();
      syncTimer();
    }

    function syncTimer() {
      clearInterval(timer);
      var paused = userPaused || hoverPaused || slides.length <= 1;
      sectionEl.classList.toggle('is-paused', paused);
      if (paused) return;
      timer = setInterval(function () { goTo(index + 1); }, interval);
    }

    sectionEl.addEventListener('mouseenter', function () { hoverPaused = true; syncTimer(); });
    sectionEl.addEventListener('mouseleave', function () { hoverPaused = false; syncTimer(); });

    /* Swipe support */
    var sx = null, sy = null;
    sectionEl.addEventListener('touchstart', function (e) {
      if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }
    }, { passive: true });
    sectionEl.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      sx = sy = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) goTo(dx < 0 ? index + 1 : index - 1);
    }, { passive: true });

    function onVis() { if (document.hidden) clearInterval(timer); else syncTimer(); }
    document.addEventListener('visibilitychange', onVis);

    goTo(0);
    return {
      el: sectionEl,
      destroy: function () {
        clearInterval(timer);
        document.removeEventListener('visibilitychange', onVis);
      }
    };
  }

  /* ------------------------------------------------------------ VideoCard */
  function VideoCard(opts) {
    var vid = APS.youtubeId(opts.url);
    var frame = h('div', { class: 'video-frame' });
    var posterArtKey = opts.posterArt || 'video';

    if (vid) {
      var posterImg = h('img', {
        src: 'https://i.ytimg.com/vi/' + vid + '/hqdefault.jpg',
        alt: '',
        loading: 'lazy',
        style: { width: '100%', height: '100%', objectFit: 'cover', opacity: '.62' }
      });
      var playBtn = h('button', {
        class: 'video-poster',
        type: 'button',
        'aria-label': 'Play tutorial video: ' + (opts.title || 'Tutorial')
      },
        h('span', { class: 'poster-art', 'aria-hidden': 'true' }, posterImg),
        h('span', { class: 'play-btn', 'aria-hidden': 'true' }, APS.icon('play', 30)),
        h('span', { class: 'poster-copy' },
          h('strong', null, opts.title || 'Watch Video Tutorial'),
          h('span', null, 'Click to play tutorial')));
      playBtn.addEventListener('click', function () {
        APS.track('video_play', { video_title: opts.title || '', youtube_id: vid });
        frame.replaceChildren(h('iframe', {
          src: 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(vid) + '?autoplay=1&rel=0&modestbranding=1',
          title: opts.title || 'Tutorial video',
          loading: 'lazy',
          allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',
          allowfullscreen: true
        }));
      });
      frame.appendChild(playBtn);
    } else {
      frame.appendChild(
        h('div', { class: 'video-poster is-placeholder', role: 'img', 'aria-label': (opts.title || 'Tutorial video') + ' — coming soon' },
          h('span', { class: 'poster-art', 'aria-hidden': 'true' }, APS.art(posterArtKey)),
          opts.badge ? h('span', { class: 'video-corner-badge' }, opts.badge) : null,
          h('span', { class: 'play-btn', 'aria-hidden': 'true' }, APS.icon('play', 26)),
          h('span', { class: 'poster-copy' },
            h('strong', null, opts.placeholderTitle || 'Tutorial Video Coming Soon'),
            h('span', null, opts.placeholderSub || 'A step-by-step walkthrough video will appear here shortly.'))));
    }

    return h('div', { class: 'video-player-box' }, frame);
  }

  /* --------------------------------------------------------------- Footer */
  function Footer() {
    var appName = (C.school && C.school.appName) || 'Army Public School X Adobe Express for Education';

    var backTop = h('button', {
      class: 'back-top',
      type: 'button',
      'aria-label': 'Back to top',
      onClick: function () { window.scrollTo({ top: 0, behavior: APS.reducedMotion() ? 'auto' : 'smooth' }); }
    }, APS.icon('arrow-up', 20));
    window.addEventListener('scroll', function () {
      backTop.classList.toggle('is-visible', window.scrollY > 360);
    }, { passive: true });

    return h('div', { class: 'site-footer simple-footer' },
      h('div', { class: 'container simple-footer-inner' },
        h('span', { class: 'simple-footer-brand' }, withGoldX(appName))),
      backTop);
  }

  /* ----------------------------------------------------- CredentialLookup */
  function CredentialLookup(opts) {
    var kind = opts.kind === 'teachers' ? 'teachers' : 'students';
    var isTeacher = kind === 'teachers';
    var schools = Array.isArray(C.schools) ? C.schools : [];
    var limitCfg = (C.data && C.data.lookupRateLimit) || { max: 10, windowMinutes: 10 };
    var rlKey = 'aps_lookup_rl_' + kind;
    var state = { loaded: false, loading: false, demo: false, rows: [], mode: 'name', school: null };

    var demoBadge = h('span', { class: 'pill pill-demo', style: { display: 'none' } }, APS.icon('info', 13), 'Demo Data');
    var schoolSelect = h('select', { class: 'select', id: 'lookup-school-' + kind, 'aria-required': 'true' },
      h('option', { value: '' }, '— Choose your APS school —'),
      schools.map(function (s) { return h('option', { value: s.id }, s.name + (s.city ? ' (' + s.city + ')' : '')); }));

    var tabName = h('button', { type: 'button', role: 'tab', 'aria-selected': 'true' }, 'Search by Name');
    var tabId = h('button', { type: 'button', role: 'tab', 'aria-selected': 'false' }, isTeacher ? 'Employee ID' : 'Admission / Roll No');
    var searchInput = h('input', { class: 'input', type: 'search', id: 'lookup-query-' + kind, placeholder: 'Type at least 2 letters…', disabled: true, autocomplete: 'off' });
    var searchBtn = h('button', { class: 'btn btn-olive', type: 'submit', disabled: true }, APS.icon('search', 17), 'Find');
    var output = h('div', { 'aria-live': 'polite' },
      h('div', { class: 'lookup-info' }, APS.icon('school', 19), h('span', null, 'Select your school above to find your login ID and password.')));

    function checkRateLimit() {
      var now = Date.now(), winMs = (limitCfg.windowMinutes || 10) * 60000;
      var stamps = (APS.store.get(rlKey, []) || []).filter(function (t) { return now - t < winMs; });
      if (stamps.length >= (limitCfg.max || 10)) return { allowed: false, waitMin: Math.max(1, Math.ceil((winMs - (now - stamps[0])) / 60000)) };
      stamps.push(now); APS.store.set(rlKey, stamps); return { allowed: true };
    }
    function ensureData() {
      if (state.loaded) return Promise.resolve();
      if (state.loading) return state.loading;
      output.replaceChildren(h('div', { class: 'lookup-info' }, h('span', { class: 'spinner', 'aria-hidden': 'true' }), h('span', null, 'Loading directory…')));
      state.loading = APS.loadPeople(kind).then(function (res) {
        state.loaded = true; state.loading = false; state.rows = res.rows || []; state.demo = !!res.demo;
        demoBadge.style.display = state.demo ? 'inline-flex' : 'none';
      });
      return state.loading;
    }
    function openCredModal(person) {
      var rl = checkRateLimit();
      if (!rl.allowed) { APS.toast('Too many lookups. Try again in ' + rl.waitMin + ' min.', { type: 'err' }); return; }
      var showPass = false, passEl = h('code', null, '••••••••');
      var toggleBtn = h('button', { class: 'btn btn-outline btn-sm', type: 'button', 'aria-label': 'Show password' }, APS.icon('eye', 15));
      toggleBtn.addEventListener('click', function () {
        showPass = !showPass; passEl.textContent = showPass ? (person.password || '—') : '••••••••';
        toggleBtn.replaceChildren(APS.icon(showPass ? 'eye-off' : 'eye', 15));
      });
      function copyBtn(val, label) {
        var b = h('button', { class: 'btn btn-olive btn-sm', type: 'button' }, APS.icon('copy', 15), label);
        b.addEventListener('click', function () {
          if (!val) return;
          APS.copyText(val).then(function () { APS.toast('Copied!', { type: 'ok' }); });
        });
        return b;
      }
      APS.openModal({
        eyebrow: isTeacher ? 'Educator Credentials' : 'Student Credentials',
        title: 'Your Adobe Express Login Details',
        content: [
          h('div', { class: 'cred-person' },
            h('span', { class: 'avatar', 'aria-hidden': 'true' }, APS.initials(person.name)),
            h('div', null, h('strong', null, person.name), h('span', null, state.school ? state.school.name : ''))),
          h('div', { class: 'cred-box' },
            h('div', { class: 'cred-row' }, h('label', null, 'Login ID'), h('div', { class: 'cred-value' }, h('code', null, person.login || '—'), copyBtn(person.login, 'Copy ID'))),
            h('div', { class: 'cred-row' }, h('label', null, 'Password'), h('div', { class: 'cred-value' }, passEl, toggleBtn, copyBtn(person.password, 'Copy Password'))))
        ]
      });
    }
    function runSearch() {
      if (!state.school) return;
      var q = searchInput.value.trim();
      if (state.mode === 'name' && q.length < 2) return;
      var ql = q.toLowerCase();
      var matches = state.rows.filter(function (r) {
        if (!APS.rowMatchesSchool(r, state.school)) return false;
        return r.name.toLowerCase().indexOf(ql) > -1 || r.admission.toLowerCase().indexOf(ql) > -1 || r.employee.toLowerCase().indexOf(ql) > -1 || r.roll.toLowerCase() === ql;
      }).slice(0, 30);
      if (!matches.length) {
        output.replaceChildren(h('div', { class: 'lookup-empty' }, APS.icon('alert', 18), h('span', null, 'No matching record found. Please contact your school teacher.')));
        return;
      }
      output.replaceChildren(h('div', { class: 'results' }, matches.map(function (p) {
        return h('div', { class: 'result-item' },
          h('span', { class: 'avatar', 'aria-hidden': 'true' }, APS.initials(p.name)),
          h('div', { class: 'result-main' }, h('strong', null, p.name), h('span', null, [p.cls, p.section, p.admission, p.employee].filter(Boolean).join(' · '))),
          h('button', { class: 'btn btn-gold btn-sm', type: 'button', onClick: function () { openCredModal(p); } }, APS.icon('key', 15), 'View Login'));
      })));
    }
    tabName.addEventListener('click', function () { state.mode = 'name'; tabName.setAttribute('aria-selected', 'true'); tabId.setAttribute('aria-selected', 'false'); });
    tabId.addEventListener('click', function () { state.mode = 'id'; tabId.setAttribute('aria-selected', 'true'); tabName.setAttribute('aria-selected', 'false'); });
    schoolSelect.addEventListener('change', function () {
      state.school = schools.find(function (s) { return s.id === schoolSelect.value; }) || null;
      searchInput.disabled = !state.school; searchBtn.disabled = !state.school;
      if (state.school) ensureData().then(function () { searchInput.focus(); });
    });
    searchInput.addEventListener('input', APS.debounce(runSearch, 200));

    return h('section', { class: 'card lookup-card', style: { marginTop: '1.25rem' } },
      h('div', { class: 'lookup-head' },
        h('div', null, h('h3', { style: { margin: '0 0 .2rem' } }, opts.heading || 'Get Your Credentials'), h('p', null, opts.subheading || '')),
        demoBadge),
      h('form', { onSubmit: function (e) { e.preventDefault(); ensureData().then(runSearch); } },
        h('div', { class: 'lookup-grid' },
          h('div', { class: 'field' }, h('label', { for: 'lookup-school-' + kind }, 'Select Your School'), schoolSelect),
          h('div', { class: 'field' },
            h('div', { class: 'seg-tabs', role: 'tablist' }, tabName, tabId),
            h('div', { class: 'search-row' }, h('div', { class: 'input-wrap' }, h('span', { class: 'input-icon' }, APS.icon('search', 17)), searchInput), searchBtn)))),
      output);
  }

  APS.withGoldX = withGoldX;
  APS.Navbar = Navbar;
  APS.showYoutubeArrivalPromo = showYoutubeArrivalPromo;
  APS.HeroBanner = HeroBanner;
  APS.VideoCard = VideoCard;
  APS.Footer = Footer;
  APS.CredentialLookup = CredentialLookup;
})();
