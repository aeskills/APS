/* ==========================================================================
   app.js : Theme/Meta sync, Continuous Stream Hash Router, Scroll Reveal,
   YouTube Arrival Promo & PWA Bootstrap
   ========================================================================== */
(function () {
  'use strict';

  var APS = (window.APS = window.APS || {});
  var C = APS.config || window.APP_CONFIG || {};

  function applyTheme() {
    var t = C.theme || {};
    var root = document.documentElement;
    var map = {
      olive: '--aps-olive',
      navy: '--aps-navy',
      gold: '--aps-gold',
      background: '--aps-bg',
      surface: '--aps-surface',
      text: '--aps-text',
      fontHeading: '--font-heading',
      fontBody: '--font-body'
    };
    Object.keys(map).forEach(function (k) {
      if (t[k]) root.style.setProperty(map[k], String(t[k]));
    });
  }

  function syncHeadMeta() {
    var school = C.school || {};
    var theme = C.theme || {};
    var assets = C.assets || {};
    var appName = school.appName || 'Army Public School X Adobe Express for Education';
    var shortName = school.appShortName || 'APS X Express';
    var tagline = school.tagline || 'Empowering the Army Public School community with next-gen digital creativity.';
    var themeColor = theme.navy || '#14284B';

    function setMeta(sel, attr, val) {
      if (!val) return;
      var el = document.querySelector(sel);
      if (el) el.setAttribute(attr, val);
    }
    function absUrl(rel) {
      if (!rel) return '';
      try { return new URL(rel, school.siteUrl || window.location.href).href; } catch (e) { return rel; }
    }

    document.title = appName;
    setMeta('meta[name="description"]', 'content', tagline);
    setMeta('meta[name="application-name"]', 'content', appName);
    setMeta('meta[name="apple-mobile-web-app-title"]', 'content', shortName);
    setMeta('meta[name="theme-color"]', 'content', themeColor);
    setMeta('meta[property="og:title"]', 'content', appName);
    setMeta('meta[property="og:site_name"]', 'content', appName);
    setMeta('meta[property="og:description"]', 'content', tagline);
    setMeta('meta[name="twitter:title"]', 'content', appName);
    setMeta('meta[name="twitter:description"]', 'content', tagline);

    if (assets.ogImage) {
      var ogAbs = absUrl(assets.ogImage);
      setMeta('meta[property="og:image"]', 'content', ogAbs);
      setMeta('meta[name="twitter:image"]', 'content', ogAbs);
    }
    if (assets.favicon) {
      var fav = document.getElementById('app-favicon');
      if (fav) {
        fav.href = assets.favicon;
        fav.type = /\.png$/i.test(assets.favicon) ? 'image/png' : 'image/svg+xml';
      }
    }
    if (assets.appleTouchIcon) {
      var apple = document.getElementById('app-apple-icon');
      if (apple) apple.href = assets.appleTouchIcon;
    }
  }

  function initReveals(container) {
    var nodes = container.querySelectorAll('.reveal');
    if (!nodes.length) return function () {};
    if (APS.reducedMotion() || !('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('is-visible'); });
      return function () {};
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -20px 0px' });
    nodes.forEach(function (n) { io.observe(n); });
    return function () { io.disconnect(); };
  }

  /* Deep section routes resolve onto their continuous Student / Educator stream */
  var SECTION_MAP = {
    '/': { page: '/student', section: 'student', anchor: null, title: 'Student' },
    '/student': { page: '/student', section: 'student', anchor: null, title: 'Student' },
    '/student/login': { page: '/student', section: 'student', anchor: 'how-to-login', title: 'How to Login' },
    '/student/activities': { page: '/student', section: 'student', anchor: 'student-activities', title: 'Student Activities' },
    '/student/app': { page: '/student', section: 'student', anchor: 'download-app', title: 'Download the App' },
    '/educator': { page: '/educator', section: 'educator', anchor: null, title: 'Educator' },
    '/educator/login': { page: '/educator', section: 'educator', anchor: 'teacher-login', title: 'How to Sign Up' },
    '/educator/cpd': { page: '/educator', section: 'educator', anchor: 'teacher-cpd', title: 'Teacher Training / CPD' },
    '/educator/app': { page: '/educator', section: 'educator', anchor: 'download-app', title: 'Download the App' }
  };

  function parseHash() {
    var raw = window.location.hash.replace(/^#/, '');
    if (!raw || raw === '/') return '/';
    var clean = raw.split('?')[0].replace(/\/+$/, '');
    if (!clean) return '/';
    return clean.charAt(0) === '/' ? clean : '/' + clean;
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') return;
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }

  function boot() {
    if ('scrollRestoration' in history) {
      try { history.scrollRestoration = 'manual'; } catch (e) {}
    }

    applyTheme();
    syncHeadMeta();
    registerServiceWorker();

    var headerRoot = document.getElementById('header-root');
    var footerRoot = document.getElementById('footer-root');
    var viewRoot = document.getElementById('view-root');
    var announcer = document.getElementById('route-announcer');

    var navbar = APS.Navbar();
    headerRoot.replaceChildren(navbar.header);
    footerRoot.replaceChildren(APS.Footer());

    var appName = (C.school && C.school.appName) || 'Army Public School X Adobe Express for Education';
    var currentPage = null;
    var currentCleanup = null;
    var revealCleanup = null;

    function scrollToAnchor(anchorId) {
      if (!anchorId) {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        return;
      }
      requestAnimationFrame(function () {
        var el = document.getElementById(anchorId);
        if (el) el.scrollIntoView({ behavior: APS.reducedMotion() ? 'auto' : 'smooth', block: 'start' });
        else window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      });
    }

    function renderRoute() {
      var rawPath = parseHash();
      var info = SECTION_MAP[rawPath];
      var page = info ? info.page : '*';
      var section = info ? info.section : 'student';
      var anchor = info ? info.anchor : null;
      var pageTitle = info
        ? (rawPath === '/' || rawPath === '/student' ? appName : (info.title + ' | ' + appName))
        : ('Page Not Found | ' + appName);

      document.title = pageTitle;
      if (announcer) announcer.textContent = pageTitle;
      navbar.update(section);
      APS.pageView(rawPath, pageTitle);
      if (rawPath === '/student/login' || rawPath === '/educator/login') {
        APS.track('login_page_view', { audience: section });
      }

      /* Already on the same continuous stream and jumping to an in-page section */
      if (page === currentPage && page !== '*') {
        scrollToAnchor(anchor);
        return;
      }

      APS.closeAllModals();
      if (typeof currentCleanup === 'function') {
        try { currentCleanup(); } catch (e) { console.error(e); }
        currentCleanup = null;
      }
      if (typeof revealCleanup === 'function') {
        revealCleanup();
        revealCleanup = null;
      }

      currentPage = page;
      var result = page === '/student'
        ? APS.views.student()
        : page === '/educator'
          ? APS.views.educator()
          : APS.views.notFound(rawPath);

      var node = result instanceof Node ? result : (result && result.el);
      if (result && typeof result.destroy === 'function') currentCleanup = result.destroy;

      if (node) {
        viewRoot.classList.remove('view-root');
        void viewRoot.offsetWidth;
        viewRoot.classList.add('view-root');
        viewRoot.replaceChildren(node);
        revealCleanup = initReveals(viewRoot);
      }

      scrollToAnchor(anchor);
    }

    window.addEventListener('hashchange', renderRoute);

    if (!window.location.hash || window.location.hash === '#' || window.location.hash === '#/') {
      try { history.replaceState(null, '', '#/student'); } catch (e) {}
    }
    renderRoute();

    /* Dismiss loader smoothly, then trigger Create Joy Happiness YouTube arrival pop-up */
    var loader = document.getElementById('app-loader');
    if (loader) {
      requestAnimationFrame(function () {
        setTimeout(function () {
          loader.classList.add('is-done');
          setTimeout(function () { loader.remove(); }, 450);
        }, 180);
      });
    }

    APS.showYoutubeArrivalPromo();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
