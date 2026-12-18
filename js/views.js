/* ==========================================================================
   views.js : Continuous scrollable Student & Educator Portal Streams
   - Student stream: Hero -> How to Login -> Student Activities (General
     Details + Activity 1/2/3 + Get Certificate + AIM Capsule) -> Download QR
   - Educator stream: Hero -> How to Sign Up -> Teacher Training / CPD ->
     Download QR
   ========================================================================== */
(function () {
  'use strict';

  var APS = (window.APS = window.APS || {});
  var C = APS.config || window.APP_CONFIG || {};
  var h = APS.h;

  /* ------------------------------------------------- Shared Download QR UI */
  function renderDownloadAppSection(audience) {
    var isEducator = audience === 'educator';
    var links = C.links || {};
    var qr = C.qr || {};
    var playUrl = links.playStore || 'https://play.google.com/store/apps/details?id=com.adobe.spark.post';
    var iosUrl = links.appStore || 'https://apps.apple.com/app/adobe-express-ai-photo-video/id1051937863';
    var androidQr = qr.android || 'assets/qr/android-qr.svg';
    var iosQr = qr.ios || 'assets/qr/ios-qr.svg';

    function openQrZoom(src, label, storeUrl, storeName) {
      APS.openModal({
        eyebrow: 'Scan to Download',
        title: 'Adobe Express — ' + label,
        content: [
          h('div', { class: 'qr-modal-img' }, h('img', { src: src, alt: label + ' QR code' })),
          h('p', { style: { textAlign: 'center', color: 'var(--aps-text-muted)', marginTop: '.85rem' } },
            'Open your phone camera and point it at the QR code above.'),
          h('div', { class: 'form-actions', style: { justifyContent: 'center' } },
            h('a', Object.assign({ class: 'btn btn-primary' }, APS.linkAttrs(storeUrl)), 'Open ' + storeName, APS.icon('external', 16)))
        ]
      });
    }

    function qrTile(src, label, storeUrl, storeName) {
      return h('button', {
        type: 'button',
        class: 'qr-tile',
        'aria-label': 'Enlarge ' + label + ' QR code',
        onClick: function () { openQrZoom(src, label, storeUrl, storeName); }
      },
        h('div', { class: 'qr-tile-img-wrap' },
          h('img', { src: src, alt: 'QR code for ' + storeName, width: 156, height: 156 }),
          h('span', { class: 'qr-zoom', 'aria-hidden': 'true' }, APS.icon('zoom-in', 14))),
        h('span', { class: 'qr-tile-label' }, label));
    }

    var badgeText = isEducator ? 'Empowering Army Public School Classrooms' : 'Empowering Digital Creativity';
    var headingText = isEducator
      ? 'Create Engaging Lesson Visuals With Adobe Express'
      : 'Create Beautiful Classroom Work With Adobe Express';
    var bodyText = isEducator
      ? 'Adobe Express for Education gives Army Public School educators classroom-safe generative AI tools, ready-to-use lesson presentations, classroom posters, video explainers, and worksheets right on your phone or tablet.'
      : 'Adobe Express for Education gives Army Public School students access to classroom-safe generative AI tools, ready-to-use presentation templates, poster designs, video editing features and creative worksheets. Download the app today and unleash your imagination.';

    return h('section', { class: 'stream-section download-section', id: 'download-app', 'aria-labelledby': 'download-app-title' },
      h('div', { class: 'container' },
        h('div', { class: 'card download-banner-card reveal' },
          h('div', { class: 'download-banner-copy' },
            h('span', { class: 'eyebrow' }, APS.icon('smartphone', 13), badgeText),
            h('h2', { id: 'download-app-title', class: 'section-title' }, headingText),
            h('p', { class: 'download-banner-desc' }, bodyText),
            h('div', { class: 'store-badges-row' },
              h('a', Object.assign({
                class: 'store-badge',
                onClick: function () { APS.track('app_store_click', { platform: 'android', audience: audience }); }
              }, APS.linkAttrs(playUrl)),
                APS.icon('gplay', 26),
                h('span', null, h('small', null, 'Get it on'), h('strong', null, 'Google Play'))),
              h('a', Object.assign({
                class: 'store-badge',
                onClick: function () { APS.track('app_store_click', { platform: 'ios', audience: audience }); }
              }, APS.linkAttrs(iosUrl)),
                APS.icon('apple', 26),
                h('span', null, h('small', null, 'Download on the'), h('strong', null, 'App Store'))))),
          h('div', { class: 'download-qr-panel' },
            h('div', { class: 'qr-panel-head' },
              h('h3', null, 'Scan to Download App'),
              h('p', null, 'Point your phone camera at a code to open the store.')),
            h('div', { class: 'qr-tiles-row' },
              qrTile(androidQr, 'Android QR', playUrl, 'Google Play'),
              qrTile(iosQr, 'iOS QR', iosUrl, 'App Store')),
            h('p', { class: 'qr-hint' }, APS.icon('zoom-in', 13), ' Tap a code to enlarge it')))));
  }

  /* ------------------------------------------------- Student: How to Login */
  function renderStudentLoginSection() {
    var cfg = (C.student && C.student.login) || {};
    var expressUrl = (C.links && C.links.adobeExpress) || 'https://new.express.adobe.com/';
    var showCreds = C.credentials && C.credentials.enabled === true;

    return h('section', { class: 'stream-section', id: 'how-to-login', 'aria-labelledby': 'student-login-heading' },
      h('div', { class: 'container' },
        h('div', { class: 'stream-section-header reveal' },
          h('span', { class: 'eyebrow' }, APS.icon('log-in', 13), cfg.badge || 'Step-by-Step Guide'),
          h('h2', { id: 'student-login-heading', class: 'section-title' }, cfg.title || 'How to Login')),
        h('div', { class: 'card showcase-card reveal' },
          APS.VideoCard({
            url: C.videos && C.videos.studentLogin,
            posterArt: 'studentLoginPoster',
            title: cfg.videoTitle || 'Army Public School Student Login Walkthrough',
            badge: cfg.videoBadge || 'Must Watch',
            placeholderTitle: 'Tutorial video coming soon',
            placeholderSub: 'A step-by-step video guide for signing in on school computers and mobile devices will appear here shortly.'
          }),
          h('div', { class: 'showcase-copy' },
            h('h3', { class: 'showcase-lead' }, cfg.videoHeading || 'Sign in to Adobe Express in under two minutes using your school Student ID.'),
            h('p', { class: 'showcase-body' }, cfg.videoSub || 'Watch this quick walkthrough for beginners to see how to sign in to Adobe Express on your school computer, Chromebook, tablet, or phone. Get your Adobe Express official Student ID and password from your School Teacher.'),
            h('div', { class: 'showcase-actions' },
              h('a', Object.assign({
                class: 'btn btn-primary btn-lg',
                onClick: function () { APS.track('open_adobe_express', { location: 'student_login' }); }
              }, APS.linkAttrs(expressUrl)), cfg.ctaLabel || 'Go to Adobe Express Login', APS.icon('external', 16))))),
        showCreds
          ? APS.CredentialLookup({
              kind: 'students',
              heading: 'Get Your Student Credentials',
              subheading: 'Select your APS campus and search by your name or admission number.'
            })
          : null));
  }

  /* -------------------------------------------- Student: Activities & Cert */
  function renderStudentActivitiesSection() {
    var prog = (C.student && C.student.activityProgram) || {};
    var activities = Array.isArray(prog.activities) ? prog.activities : [];
    var schools = Array.isArray(C.schools) ? C.schools : [];
    var classes = Array.isArray(C.classes) ? C.classes : ['Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'];
    var expressUrl = (C.links && C.links.adobeExpress) || 'https://new.express.adobe.com/';
    var aimUrl = (C.links && C.links.aimPortal) || 'https://aeskills.github.io/AIM/';
    var certCfg = C.certificate || {};
    var certCode = certCfg.code || 'PART';
    var certBadgeLabel = certCfg.badgeLabel || 'Participation Certificate';

    var storageKey = 'aps_participation_program_v1';
    var saved = APS.store.get(storageKey, {}) || {};
    var state = {
      studentName: saved.studentName || '',
      schoolName: saved.schoolName || '',
      grade: saved.grade || '',
      section: saved.section || '',
      consent: saved.consent !== undefined ? !!saved.consent : true,
      links: Object.assign({}, saved.links || {}),
      submitted: Object.assign({}, saved.submitted || {})
    };
    function persist() { APS.store.set(storageKey, state); }

    /* 1. Section Header */
    var header = h('div', { class: 'stream-section-header reveal' },
      h('span', { class: 'eyebrow' }, prog.badge || '🎓 Student Activities'),
      h('h2', { id: 'student-activities-heading', class: 'section-title activities-program-title' },
        (prog.title || 'Earn Your') + ' ',
        h('span', { class: 'title-accent' }, prog.titleAccent || 'Participation Certificate')),
      h('p', { class: 'section-lead' }, prog.description || ''),
      prog.statusPill
        ? h('div', { class: 'activities-status-pill' },
            h('span', { class: 'status-pulse', 'aria-hidden': 'true' }),
            APS.icon('award', 15),
            h('span', null, prog.statusPill))
        : null);

    /* 2. General Details Card */
    var schoolListId = 'aps-schools-datalist';
    var schoolDatalist = h('datalist', { id: schoolListId },
      schools.map(function (s) { return h('option', { value: s.name }); }));

    var nameInput = h('input', {
      id: 'dcais-student-name', type: 'text', class: 'input',
      placeholder: 'Enter your full name (for certificate)', value: state.studentName,
      autocomplete: 'name', required: true
    });
    var schoolInput = h('input', {
      id: 'dcais-school-name', type: 'text', class: 'input', list: schoolListId,
      placeholder: 'e.g. Army Public School, Delhi Cantt', value: state.schoolName,
      autocomplete: 'organization', required: true
    });
    var gradeSelect = h('select', { id: 'dcais-grade', class: 'select', required: true },
      h('option', { value: '' }, 'Select Grade / Class...'),
      classes.map(function (g) { return h('option', { value: g, selected: state.grade === g }, g); }));
    var sectionInput = h('input', {
      id: 'dcais-section', type: 'text', class: 'input',
      placeholder: 'e.g. A, B, C (optional)', value: state.section, maxlength: 12
    });
    var consentCheck = h('input', {
      id: 'dcais-consent', type: 'checkbox', checked: state.consent, required: true
    });
    var detailsError = h('div', { class: 'form-status err', role: 'alert', style: { display: 'none' } });

    function clearDetailsErr() {
      detailsError.style.display = 'none';
      detailsError.replaceChildren();
      [nameInput, schoolInput, gradeSelect].forEach(function (el) { el.removeAttribute('aria-invalid'); });
    }
    nameInput.addEventListener('input', function () { state.studentName = nameInput.value; clearDetailsErr(); persist(); });
    schoolInput.addEventListener('input', function () { state.schoolName = schoolInput.value; clearDetailsErr(); persist(); });
    gradeSelect.addEventListener('change', function () { state.grade = gradeSelect.value; clearDetailsErr(); persist(); });
    sectionInput.addEventListener('input', function () { state.section = sectionInput.value; persist(); });
    consentCheck.addEventListener('change', function () { state.consent = consentCheck.checked; clearDetailsErr(); persist(); });

    var detailsCard = h('section', { class: 'card details-card reveal', id: 'dcais-student-details', 'aria-labelledby': 'dcais-details-heading' },
      schoolDatalist,
      h('div', { class: 'details-card-head' },
        h('span', { class: 'details-star-badge', 'aria-hidden': 'true' }, APS.icon('star', 20)),
        h('div', null,
          h('h3', { id: 'dcais-details-heading', class: 'details-card-title' },
            APS.withGoldX(prog.detailsHeading || 'Army Public School X Adobe Express for Education — Student Details')),
          h('p', { class: 'details-card-sub' }, prog.detailsSub || 'Please enter your details carefully — your name and school will appear on your participation certificate.'))),
      h('div', { class: 'details-grid' },
        h('div', { class: 'field' },
          h('label', { for: 'dcais-student-name' }, 'Name of the Student', h('span', { class: 'req' }, '*')),
          h('div', { class: 'input-wrap' }, h('span', { class: 'input-icon' }, APS.icon('user', 16)), nameInput)),
        h('div', { class: 'field' },
          h('label', { for: 'dcais-school-name' }, prog.schoolLabel || 'Name of the School (Army Public School, station/location)', h('span', { class: 'req' }, '*')),
          h('div', { class: 'input-wrap' }, h('span', { class: 'input-icon' }, APS.icon('school', 16)), schoolInput)),
        h('div', { class: 'field' },
          h('label', { for: 'dcais-grade' }, prog.gradeLabel || 'Class', h('span', { class: 'req' }, '*')),
          gradeSelect),
        h('div', { class: 'field' },
          h('label', { for: 'dcais-section' }, prog.sectionLabel || 'Section (Optional)'),
          sectionInput)),
      h('label', { class: 'consent', for: 'dcais-consent', style: { marginTop: '1rem' } },
        consentCheck,
        h('span', null, prog.consentLabel || 'I agree that my name will be used for my participation certificate.', h('span', { class: 'req' }, '*'))),
      detailsError);

    /* 3. Activity 1, 2, 3 Cards + Get Certificate footer bar */
    var counterEl = h('span', { class: 'cert-progress-counter', 'aria-live': 'polite' });
    var getCertBtn = h('button', { type: 'button', class: 'btn btn-gold btn-lg cert-cta-btn' },
      APS.icon('award', 19), h('span', null, prog.getCertificateLabel || 'Get Certificate'));

    var controllers = {};

    function updateProgress() {
      var done = activities.filter(function (a) { return !!state.submitted[a.id]; }).length;
      var parts = [h('strong', null, done + ' of ' + activities.length), ' activities submitted'];
      if (done === activities.length && activities.length > 0) {
        parts.push(h('span', { class: 'cert-ready-badge' }, APS.icon('check', 13), 'Ready!'));
      }
      counterEl.replaceChildren.apply(counterEl, parts);
      getCertBtn.classList.toggle('is-ready', done === activities.length && activities.length > 0);
    }

    function openImageLightbox(src, title, caption) {
      APS.openModal({
        eyebrow: 'Demo Preview',
        title: title || 'Demo Creation',
        size: 'lg',
        content: [
          h('div', { class: 'lightbox-frame' }, h('img', { src: src, alt: title || 'Demo preview', class: 'lightbox-img' })),
          caption ? h('p', { style: { marginTop: '.75rem', marginBottom: 0, fontSize: '.9rem', color: 'var(--aps-text-muted)' } }, caption) : null
        ]
      });
    }

    function openTutorialModal(act) {
      var videoUrl = (act.tutorialVideoKey && C.videos && C.videos[act.tutorialVideoKey]) || (C.videos && C.videos.activity1Tutorial) || '';
      var vid = APS.youtubeId(videoUrl);
      var body = vid
        ? h('div', { class: 'video-player-box' },
            h('div', { class: 'video-frame' },
              h('iframe', {
                src: 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(vid) + '?autoplay=1&rel=0&modestbranding=1',
                title: act.title + ' — Video Guide',
                allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share',
                allowfullscreen: true
              })))
        : APS.VideoCard({
            url: videoUrl,
            posterArt: 'video',
            title: act.title + ' Tutorial',
            placeholderTitle: 'Tutorial video coming soon',
            placeholderSub: 'A step-by-step video walkthrough for this activity will appear here shortly.'
          });

      APS.openModal({
        eyebrow: 'Video Guide',
        title: act.title + ' — Video Guide',
        size: 'lg',
        content: body
      });
    }

    function renderDemoPanel(act) {
      var demo = act.demo || {};
      var badge = h('span', { class: 'pill pill-navy', style: { alignSelf: 'flex-start' } },
        APS.icon('sparkles', 13), demo.badge || act.demoBadge || 'Demo Creation');
      var mediaEl;

      if (demo.type === 'image' && demo.image) {
        mediaEl = h('button', {
          type: 'button',
          class: 'demo-media-btn',
          'aria-label': 'Enlarge ' + (demo.alt || act.title),
          onClick: function () { openImageLightbox(demo.image, act.title + ' — Demo', demo.captionText || ''); }
        },
          h('img', { src: demo.image, alt: demo.alt || act.title }),
          h('span', { class: 'demo-zoom-pill', 'aria-hidden': 'true' }, APS.icon('zoom-in', 14), 'Enlarge'));
      } else if (demo.type === 'collage' && Array.isArray(demo.images) && demo.images.length) {
        mediaEl = h('div', { class: 'demo-collage-grid', role: 'group', 'aria-label': '4 generated image demos' },
          demo.images.map(function (im, i) {
            return h('button', {
              type: 'button',
              class: 'demo-collage-tile',
              'aria-label': 'Enlarge ' + (im.alt || ('Generated image ' + (i + 1))),
              onClick: function () { openImageLightbox(im.src, 'Generated Image Demo ' + (i + 1), im.alt || ''); }
            },
              h('img', { src: im.src, alt: im.alt || ('Generated demo ' + (i + 1)) }),
              h('span', { class: 'collage-zoom', 'aria-hidden': 'true' }, APS.icon('zoom-in', 13)));
          }));
      } else if (demo.type === 'video' && demo.poster) {
        var demoVidUrl = (demo.videoKey && C.videos && C.videos[demo.videoKey]) || demo.videoUrl || '';
        var demoVidId = APS.youtubeId(demoVidUrl);
        if (demoVidId) {
          mediaEl = APS.VideoCard({ url: demoVidUrl, title: demo.overlayTitle || act.title, badge: 'Demo Video' });
        } else {
          mediaEl = h('button', {
            type: 'button',
            class: 'demo-video-poster',
            'aria-label': 'View ' + (demo.overlayTitle || act.title) + ' studio preview',
            onClick: function () { openImageLightbox(demo.poster, demo.overlayTitle || 'Animate a Character on Adobe Express', demo.captionText || ''); }
          },
            h('img', { src: demo.poster, alt: demo.alt || act.title }),
            h('span', { class: 'demo-video-scrim', 'aria-hidden': 'true' }),
            h('span', { class: 'demo-video-play', 'aria-hidden': 'true' }, APS.icon('play', 22)),
            h('span', { class: 'demo-video-caption' },
              h('strong', null, demo.overlayTitle || 'Animate a Character'),
              h('span', null, demo.overlaySub || 'Your voice · Your character · Under 30 seconds')));
        }
      } else {
        mediaEl = h('div', { class: 'demo-art-frame' }, APS.art(act.demoArt || 'comic'));
      }

      var captionText = demo.captionText || act.demoPromptText || '';
      var captionLabel = demo.captionLabel || act.demoPromptLabel || '';

      return h('aside', { class: 'activity-demo-panel', 'aria-label': act.title + ' demo preview' },
        badge,
        mediaEl,
        captionText
          ? h('div', { class: 'demo-prompt-note' },
              captionLabel ? h('strong', null, captionLabel) : null,
              h('span', null, captionText))
          : null);
    }

    var activityCards = activities.map(function (act, idx) {
      var num = act.number || (idx + 1);
      var isLast = idx === activities.length - 1;
      var isSubmitted = !!state.submitted[act.id];

      var linkInput = h('input', {
        id: 'activity-link-' + act.id,
        type: 'url',
        class: 'input activity-link-input' + (isSubmitted ? ' is-valid' : ''),
        placeholder: act.linkPlaceholder || 'https://new.express.adobe.com/...',
        value: state.submitted[act.id] || state.links[act.id] || ''
      });

      var submitBtn = h('button', {
        type: 'button',
        class: 'btn ' + (isSubmitted ? 'btn-olive' : 'btn-primary') + ' activity-submit-btn'
      }, isSubmitted ? [APS.icon('check', 16), 'Submitted'] : ['Submit']);

      var feedbackEl = h('div', { class: 'activity-link-feedback', 'aria-live': 'polite' });

      function paintStatus(status, msg) {
        linkInput.removeAttribute('aria-invalid');
        linkInput.classList.remove('is-valid', 'is-invalid');
        feedbackEl.className = 'activity-link-feedback';
        if (status === 'valid') {
          linkInput.classList.add('is-valid');
          feedbackEl.classList.add('is-valid');
          feedbackEl.replaceChildren(APS.icon('check', 15), h('span', null, msg || 'Valid Adobe Express link submitted!'));
          submitBtn.className = 'btn btn-olive activity-submit-btn';
          submitBtn.replaceChildren(APS.icon('check', 16), 'Submitted');
        } else if (status === 'invalid') {
          linkInput.classList.add('is-invalid');
          linkInput.setAttribute('aria-invalid', 'true');
          feedbackEl.classList.add('is-invalid');
          feedbackEl.replaceChildren(APS.icon('alert', 15), h('span', null, msg));
          submitBtn.className = 'btn btn-primary activity-submit-btn';
          submitBtn.replaceChildren('Submit');
        } else {
          feedbackEl.replaceChildren(APS.icon('info', 14), h('span', null, 'Accepted links: https://go.adobe.com/..., https://new.express.adobe.com/..., or https://express.adobe.com/...'));
          submitBtn.className = 'btn btn-primary activity-submit-btn';
          submitBtn.replaceChildren('Submit');
        }
      }

      if (isSubmitted) paintStatus('valid', 'Valid Adobe Express link submitted!');
      else paintStatus('idle');

      function validateAndSubmit(silent) {
        var check = APS.validateExpressLink(linkInput.value);
        state.links[act.id] = linkInput.value.trim();
        if (!check.valid) {
          delete state.submitted[act.id];
          paintStatus('invalid', check.error);
          updateProgress();
          persist();
          if (!silent) APS.toast('Please paste a valid Adobe Express link.', { type: 'err' });
          return { valid: false, error: check.error };
        }
        state.submitted[act.id] = check.url;
        linkInput.value = check.url;
        paintStatus('valid', 'Valid Adobe Express link submitted!');
        updateProgress();
        persist();
        APS.track('activity_link_submitted', { activity_id: act.id });
        if (!silent) APS.toast('Activity ' + num + ' link saved!', { type: 'ok' });
        return { valid: true, url: check.url };
      }

      linkInput.addEventListener('input', function () {
        state.links[act.id] = linkInput.value;
        if (state.submitted[act.id] && linkInput.value.trim() !== state.submitted[act.id]) {
          delete state.submitted[act.id];
          paintStatus('idle');
          updateProgress();
        }
        persist();
      });
      linkInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); validateAndSubmit(false); }
      });
      submitBtn.addEventListener('click', function () { validateAndSubmit(false); });
      controllers[act.id] = { input: linkInput, validateAndSubmit: validateAndSubmit };

      /* Prompt Ideas Box */
      var promptsBox = Array.isArray(act.prompts) && act.prompts.length
        ? h('div', { class: 'prompts-wrap' },
            h('p', { class: 'prompts-heading' }, act.promptsHeading || 'Ideas (pick one or write your own):'),
            h('div', { class: 'prompts-scroll', tabindex: '0', 'aria-label': act.promptsHeading || 'Ideas list' },
              act.prompts.map(function (p, i) {
                var copyBtn = h('button', {
                  type: 'button',
                  class: 'btn btn-outline btn-xs prompt-copy-btn',
                  'aria-label': 'Copy idea: ' + p.title
                }, APS.icon('copy', 13), 'Copy');
                copyBtn.addEventListener('click', function () {
                  APS.copyText(p.title + ': ' + p.text).then(function () {
                    APS.toast('Idea copied!', { type: 'ok' });
                    copyBtn.replaceChildren(APS.icon('check', 13), 'Copied');
                    setTimeout(function () { copyBtn.replaceChildren(APS.icon('copy', 13), 'Copy'); }, 1500);
                  });
                });
                return h('div', { class: 'prompt-item' },
                  h('span', { class: 'prompt-num', 'aria-hidden': 'true' }, String(i + 1)),
                  h('div', { class: 'prompt-body' }, h('strong', null, p.title + ': '), h('span', null, p.text)),
                  copyBtn);
              })))
        : null;

      /* Demo Panel (right column) */
      var demoCol = renderDemoPanel(act);

      /* Activity CTA Row */
      var ctaRow = h('div', { class: 'activity-cta-row' },
        h('a', Object.assign({
          class: 'btn btn-olive',
          onClick: function () { APS.track('activity_click', { activity_id: act.id, activity_title: act.title }); }
        }, APS.linkAttrs(act.ctaUrl || expressUrl)), act.ctaLabel || 'Create on Adobe Express', APS.icon('external', 16)),
        act.tutorialLabel
          ? h('button', {
              type: 'button',
              class: 'btn btn-outline',
              onClick: function () { openTutorialModal(act); }
            }, APS.icon('play', 14), act.tutorialLabel)
          : null);

      /* Per-activity Submission Bar */
      var submitBar = h('div', { class: 'activity-submit-bar' },
        h('label', { class: 'activity-submit-label', for: 'activity-link-' + act.id },
          h('span', { class: 'submit-dot', 'aria-hidden': 'true' }),
          act.linkLabel || ('Paste Your Activity ' + num + ' Adobe Express Link'),
          h('span', { class: 'req' }, '*')),
        h('div', { class: 'activity-submit-row' }, linkInput, submitBtn),
        feedbackEl);

      /* Get Certificate row at bottom of Activity 3 */
      var certFooter = isLast
        ? h('div', { class: 'activity-cert-footer' }, counterEl, getCertBtn)
        : null;

      return h('article', { class: 'card program-activity-card reveal', id: 'activity-' + act.id, 'aria-labelledby': 'act-title-' + act.id },
        h('div', { class: 'activity-card-grid' },
          h('div', { class: 'activity-info-col' },
            h('div', { class: 'activity-head-row' },
              h('span', { class: 'activity-num-badge', 'aria-hidden': 'true' }, String(num)),
              h('h3', { id: 'act-title-' + act.id, class: 'program-activity-title' }, act.title)),
            act.skills && act.skills.length
              ? h('div', { class: 'skills-row' },
                  h('span', { class: 'skills-label' }, 'Skills in focus:'),
                  act.skills.map(function (sk) { return h('span', { class: 'pill' }, sk); }))
              : null,
            h('p', { class: 'program-activity-desc' }, act.description),
            promptsBox,
            ctaRow),
          demoCol),
        submitBar,
        certFooter);
    });

    updateProgress();

    /* 4. Get Certificate Click Handler — validates ALL required fields + 3 strict links */
    getCertBtn.addEventListener('click', function () {
      clearDetailsErr();
      var missing = [];
      var firstDetailEl = null;
      if (!state.studentName.trim()) {
        nameInput.setAttribute('aria-invalid', 'true');
        missing.push('Name of the Student');
        if (!firstDetailEl) firstDetailEl = nameInput;
      }
      if (!state.schoolName.trim()) {
        schoolInput.setAttribute('aria-invalid', 'true');
        missing.push('Name of the School');
        if (!firstDetailEl) firstDetailEl = schoolInput;
      }
      if (!state.grade) {
        gradeSelect.setAttribute('aria-invalid', 'true');
        missing.push('Class');
        if (!firstDetailEl) firstDetailEl = gradeSelect;
      }
      if (!state.consent) {
        missing.push('certificate consent checkbox');
        if (!firstDetailEl) firstDetailEl = consentCheck;
      }

      if (missing.length) {
        detailsError.style.display = 'flex';
        detailsError.replaceChildren(APS.icon('alert', 18), h('span', null, 'Please complete your Student Details first: ' + missing.join(', ') + '. (Section is optional.)'));
        detailsCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (firstDetailEl && firstDetailEl.focus) firstDetailEl.focus({ preventScroll: true });
        APS.toast('Please complete your Student Details first.', { type: 'err' });
        return;
      }

      /* Re-validate all 3 activity links strictly (go.adobe.com, new.express.adobe.com, express.adobe.com) */
      var firstBad = null;
      activities.forEach(function (act) {
        var ctrl = controllers[act.id];
        var res = ctrl.validateAndSubmit(true);
        if (!res.valid && !firstBad) firstBad = ctrl;
      });

      if (firstBad) {
        firstBad.input.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstBad.input.focus({ preventScroll: true });
        APS.toast('All 3 links must start with https://go.adobe.com/, https://new.express.adobe.com/, or https://express.adobe.com/', { type: 'err', duration: 3800 });
        return;
      }

      var info = {
        studentName: state.studentName.trim(),
        schoolName: state.schoolName.trim(),
        cls: state.grade,
        section: state.section.trim(),
        date: APS.formatDate(new Date())
      };

      getCertBtn.disabled = true;
      getCertBtn.replaceChildren(h('span', { class: 'spinner', 'aria-hidden': 'true' }), h('span', null, 'Saving & Generating…'));

      APS.generateCertificate(info).then(function (cert) {
        var webAppUrl = C.data && C.data.submissionWebAppUrl;
        var payload = {
          certificateId: cert.certId,
          studentName: info.studentName,
          school: info.schoolName,
          class: info.cls,
          section: info.section,
          comicStripLink: state.submitted['comic-strip'] || '',
          generatedImageLink: state.submitted['generate-image'] || '',
          animatedCharacterLink: state.submitted['animate-character'] || '',
          consent: true
        };

        var sheetPromise = webAppUrl
          ? fetch(webAppUrl, {
              method: 'POST',
              redirect: 'follow',
              headers: { 'Content-Type': 'text/plain;charset=utf-8' },
              body: JSON.stringify(payload)
            }).then(function (r) { return r.ok; }).catch(function () { return false; })
          : Promise.resolve(false);

        return sheetPromise.then(function (savedToSheet) {
          APS.track('activity_submission', {
            school: info.schoolName,
            student_class: info.cls,
            cert_type: 'participation',
            sheet_logged: savedToSheet
          });

          APS.openModal({
            eyebrow: '🏆 ' + certBadgeLabel,
            title: 'Your ' + certBadgeLabel,
            size: 'lg',
            content: [
              h('div', { class: 'cert-preview' },
                h('img', { src: cert.dataUrl, alt: 'Participation Certificate for ' + info.studentName })),
              h('p', { style: { marginTop: '.85rem', marginBottom: 0, fontSize: '.9rem', color: 'var(--aps-text-muted)' } },
                'Issued to ', h('strong', null, info.studentName),
                ' (' + info.schoolName + ' · ' + info.cls + (info.section ? ' - ' + info.section : '') + ') · ID: ',
                h('code', null, cert.certId)),
              h('div', { class: 'cert-actions' },
                h('button', {
                  type: 'button', class: 'btn btn-olive',
                  onClick: function () {
                    APS.downloadCertificatePNG(cert);
                    APS.track('certificate_download', { format: 'png' });
                    APS.toast('Participation Certificate PNG downloaded!', { type: 'ok' });
                  }
                }, APS.icon('download', 17), 'Download Certificate (PNG)'),
                h('button', {
                  type: 'button', class: 'btn btn-gold',
                  onClick: function () {
                    APS.downloadCertificatePDF(cert);
                    APS.track('certificate_download', { format: 'pdf' });
                    APS.toast('Participation Certificate PDF downloaded!', { type: 'ok' });
                  }
                }, APS.icon('file-text', 17), 'Download PDF'))
            ]
          });
        });
      }).finally(function () {
        getCertBtn.disabled = false;
        getCertBtn.replaceChildren(APS.icon('award', 19), h('span', null, prog.getCertificateLabel || 'Get Certificate'));
      });
    });

    /* 5. Highlighted AIM Capsule directly below Get Certificate */
    var aim = prog.aimCapsule || {};
    var aimCapsule = h('div', { class: 'aim-capsule is-highlighted reveal' },
      h('div', { class: 'aim-text' },
        h('span', { class: 'aim-icon', 'aria-hidden': 'true' }, APS.icon('star', 22)),
        h('div', null,
          h('div', { class: 'aim-title-row' },
            h('strong', null, aim.prefix || 'To Explore more activities, ', h('em', null, aim.highlight || 'Visit AIM')),
            aim.badge ? h('span', { class: 'pill pill-gold' }, aim.badge) : null),
          h('small', null, aim.subtitle || 'AIM — Activity Implementation Plan Portal'))),
      h('a', Object.assign({
        class: 'btn btn-primary',
        onClick: function () { APS.track('activity_click', { activity_id: 'aim-portal', activity_title: 'AIM Portal' }); }
      }, APS.linkAttrs(aimUrl)), aim.buttonLabel || 'Click Here', APS.icon('external', 15)));

    return h('section', { class: 'stream-section', id: 'student-activities', 'aria-labelledby': 'student-activities-heading' },
      h('div', { class: 'container stack-lg' },
        header,
        detailsCard,
        activityCards,
        aimCapsule));
  }

  /* ------------------------------------------------- Educator: How to Sign Up */
  function renderEducatorSignUpSection() {
    var cfg = (C.educator && C.educator.login) || {};
    var expressUrl = (C.links && C.links.adobeExpress) || 'https://new.express.adobe.com/';
    var signUpDocUrl = (C.links && C.links.educatorSignUpDoc) || 'docs/educator-signup-guide.html';
    var showCreds = C.credentials && C.credentials.enabled === true;

    return h('section', { class: 'stream-section', id: 'teacher-login', 'aria-labelledby': 'educator-signup-heading' },
      h('div', { class: 'container' },
        h('div', { class: 'stream-section-header reveal' },
          h('span', { class: 'eyebrow' }, APS.icon('user', 13), cfg.badge || 'Step-by-Step Guide'),
          h('h2', { id: 'educator-signup-heading', class: 'section-title' }, cfg.title || 'How to Sign Up')),
        h('div', { class: 'card showcase-card reveal' },
          APS.VideoCard({
            url: C.videos && C.videos.educatorLogin,
            posterArt: 'educatorSignupPoster',
            title: cfg.videoTitle || 'Army Public School Educator Sign Up Walkthrough',
            badge: cfg.videoBadge || 'Must Watch',
            placeholderTitle: 'Tutorial video coming soon',
            placeholderSub: 'The Army Public School educator sign-up walkthrough video will appear here shortly.'
          }),
          h('div', { class: 'showcase-copy' },
            h('h3', { class: 'showcase-lead' }, cfg.lead || 'Set up your Army Public School educator account on Adobe Express in minutes.'),
            h('p', { class: 'showcase-body' }, cfg.body || 'Watch this quick step-by-step walkthrough to see how Army Public School educators sign up and verify their official educator account.'),
            h('div', { class: 'showcase-actions' },
              h('a', {
                class: 'btn btn-primary btn-lg',
                href: signUpDocUrl,
                target: '_blank',
                rel: 'noopener noreferrer',
                onClick: function () { APS.track('educator_signup_doc_click', { destination: signUpDocUrl }); }
              }, cfg.ctaLabel || 'Open Sign Up Document', APS.icon('external', 16)),
              h('a', Object.assign({
                class: 'btn btn-outline btn-lg',
                onClick: function () { APS.track('open_adobe_express', { location: 'educator_signup' }); }
              }, APS.linkAttrs(expressUrl)), cfg.secondaryCtaLabel || 'Sign in to Adobe Express', APS.icon('external', 15))))),
        showCreds
          ? APS.CredentialLookup({
              kind: 'teachers',
              heading: 'Get Your Teacher Credentials',
              subheading: 'Select your APS campus and search by your name or Employee ID.'
            })
          : null));
  }

  /* ---------------------------------------------- Educator: Teacher CPD */
  function renderEducatorCpdSection() {
    var cfg = (C.educator && C.educator.cpd) || {};
    var cpdUrl = (C.links && C.links.cpdTemplate) || 'https://aeskills.github.io/CPD/?/aps';
    var tags = Array.isArray(cfg.cardTags) ? cfg.cardTags : [];

    var thumbMedia = cfg.thumbImage
      ? h('img', {
          src: cfg.thumbImage,
          alt: cfg.thumbAlt || 'Continuous Professional Development (CPD) training portal preview',
          loading: 'lazy',
          decoding: 'async'
        })
      : APS.art('cpd');

    return h('section', { class: 'stream-section', id: 'teacher-cpd', 'aria-labelledby': 'educator-cpd-heading' },
      h('div', { class: 'container stack-lg' },
        h('div', { class: 'stream-section-header reveal' },
          h('span', { class: 'eyebrow' }, APS.icon('presentation', 13), cfg.badge || 'Professional Development'),
          h('h2', { id: 'educator-cpd-heading', class: 'section-title' }, cfg.title || 'Teacher Training / CPD'),
          h('p', { class: 'section-lead' }, cfg.description || '')),
        h('article', { class: 'feature-card cpd-feature-card reveal' },
          h('a', Object.assign({
            class: 'thumb cpd-thumb',
            'aria-label': 'Open Army Public School CPD Portal',
            onClick: function () { APS.track('cpd_portal_click', { destination: cpdUrl, location: 'thumbnail' }); }
          }, APS.linkAttrs(cpdUrl)),
            h('span', { class: 'thumb-chip' }, cfg.cardBadge || 'For APS Teachers'),
            h('div', { class: 'cpd-thumb-frame' }, thumbMedia)),
          h('div', { class: 'feature-body' },
            h('h3', null, cfg.cardTitle || 'Elevate your teaching practice at Army Public School with structured, certified CPD learning.'),
            h('p', null, cfg.cardDescription || ''),
            tags.length
              ? h('div', { class: 'tag-row' }, tags.map(function (t) { return h('span', { class: 'pill' }, t); }))
              : null,
            h('div', { class: 'showcase-actions', style: { marginTop: '.5rem' } },
              h('a', Object.assign({
                class: 'btn btn-olive btn-lg',
                onClick: function () { APS.track('cpd_portal_click', { destination: cpdUrl, location: 'button' }); }
              }, APS.linkAttrs(cpdUrl)), cfg.cpdButtonLabel || 'Open APS CPD Portal', APS.icon('external', 16)))))));
  }

  /* ------------------------------------ Educator: CPD Quick Certificate Guide */
  function renderEducatorCpdQuickGuideSection() {
    var cfg = (C.educator && C.educator.cpdQuickGuide) || {};
    var cpdCertUrl = (C.links && C.links.cpdCertificatePortal) || 'https://aeskills.github.io/CPD-Certificate/';
    var chips = Array.isArray(cfg.chips) && cfg.chips.length
      ? cfg.chips
      : ['⚡ Automated Quick Guide', '⏱️ Certificate in 1 Minute', '🎨 Tutorials & Remixable Templates', '📜 Instant Download'];

    var previewMock = h('div', { class: 'cpd-mock', 'aria-hidden': 'true' },
      h('div', { class: 'cpd-mock-bar' },
        h('div', { class: 'cpd-mock-brand' },
          h('span', { class: 'cpd-mock-logo' }, 'CPD'),
          h('div', { class: 'cpd-mock-brand-txt' },
            h('strong', null, 'CPD Certificate Portal'),
            h('span', null, 'Adobe Express for Education'))),
        h('span', { class: 'cpd-mock-instant' },
          h('span', { class: 'cpd-mock-dot' }),
          'INSTANT · UNDER 1 MIN')),

      h('div', { class: 'cpd-mock-body' },
        h('div', { class: 'cpd-mock-hero' },
          h('div', { class: 'cpd-mock-hero-title' },
            'Earn ',
            h('span', { class: 'cpd-mock-hero-accent' }, 'CPD Certificate')),
          h('div', { class: 'cpd-mock-hero-sub' },
            'Automated quick guide for teachers — watch, remix, paste your link & download instantly')),

        h('div', { class: 'cpd-mock-inner' },
          h('div', { class: 'cpd-mock-steps-col' },
            h('div', { class: 'cpd-mock-inner-head' },
              h('span', { class: 'cpd-mock-book' }, APS.icon('book-open', 12)),
              h('strong', null, 'CPD Quick Access Guide for Teachers')),
            h('div', { class: 'cpd-mock-flow-box' },
              h('div', { class: 'cpd-mock-flow-label' }, 'Everything you need for CPD certification in one automated flow:'),
              h('div', { class: 'cpd-mock-flow-pills' },
                h('span', { class: 'mpill mpill-navy' }, 'Tutorial Videos'),
                h('span', { class: 'mpill mpill-olive' }, 'Remixable Templates'),
                h('span', { class: 'mpill mpill-navy' }, '1-Click Submission'),
                h('span', { class: 'mpill mpill-gold' }, 'Instant Certificate'))),
            h('div', { class: 'cpd-mock-steps-title' }, 'Step-by-Step Automated Certification'),
            h('ul', { class: 'cpd-mock-steps-list' },
              h('li', null, h('span', { class: 'mstep-num' }, '1'), h('span', null, h('strong', null, 'Watch the CPD Tutorial'), ' — Quick guided video walkthrough')),
              h('li', null, h('span', { class: 'mstep-num' }, '2'), h('span', null, h('strong', null, 'Remix the Template'), ' — Customise directly in Adobe Express')),
              h('li', null, h('span', { class: 'mstep-num' }, '3'), h('span', null, h('strong', null, 'Paste Shareable Link'), ' — Instant automated verification')),
              h('li', { class: 'is-done' }, h('span', { class: 'mstep-num is-check' }, APS.icon('check', 10)), h('span', null, h('strong', null, 'Download CPD Certificate'), ' — Ready in under 60 seconds')))),

          h('div', { class: 'cpd-mock-cert-col' },
            h('div', { class: 'cpd-mock-cert-frame' },
              h('span', { class: 'cpd-mock-cert-pill' }, 'OFFICIAL CPD'),
              h('div', { class: 'cpd-mock-cert-title' }, 'Certificate'),
              h('div', { class: 'cpd-mock-cert-sub' }, 'of Professional Development'),
              h('div', { class: 'cpd-mock-cert-line' }),
              h('div', { class: 'cpd-mock-cert-line is-short' }),
              h('span', { class: 'cpd-mock-cert-medal' }, APS.icon('star', 14))),
            h('span', { class: 'cpd-mock-cert-cta' }, 'Avail Certificate Now →')))));

    return h('section', { class: 'stream-section', id: 'cpd-quick-guide', 'aria-labelledby': 'educator-cpd-cert-heading' },
      h('div', { class: 'container stack-lg' },
        h('div', { class: 'stream-section-header reveal' },
          h('span', { class: 'cpd-guide-eyebrow' }, cfg.badge || '⚡ Automated Quick Guide'),
          h('h2', { id: 'educator-cpd-cert-heading', class: 'section-title' }, cfg.title || 'CPD Quick Certificate Guide'),
          h('p', { class: 'section-lead' }, cfg.subtitle || '')),

        h('a', Object.assign({
          class: 'cpd-guide-card reveal',
          'aria-label': (cfg.ctaLabel || 'Open CPD Quick Certificate Guide') + ' — opens CPD Certificate Portal in a new tab',
          onClick: function () {
            APS.track('cpd_certificate_click', { destination: cpdCertUrl, location: 'quick_guide_card' });
          }
        }, APS.linkAttrs(cpdCertUrl)),
          h('div', { class: 'cpd-guide-visual' }, previewMock),
          h('div', { class: 'cpd-guide-content' },
            h('span', { class: 'cpd-guide-card-pill' }, cfg.cardPill || '⚡ Avail in Under 1 Minute'),
            h('h3', { class: 'cpd-guide-card-title' }, cfg.cardTitle || 'Avail Your Official CPD Certificate Within a Minute'),
            h('p', { class: 'cpd-guide-card-desc' }, cfg.cardDescription || ''),
            h('div', { class: 'cpd-guide-chips' },
              chips.map(function (c) { return h('span', { class: 'cpd-guide-chip' }, c); })),
            h('span', { class: 'btn btn-gold btn-lg cpd-guide-cta' },
              h('span', null, cfg.ctaLabel || 'Open CPD Quick Certificate Guide'),
              APS.icon('external', 16))))));
  }

  /* --------------------------------------------------- Complete Page Streams */
  function studentStreamView() {
    var hero = APS.HeroBanner({ section: 'student' });
    var root = h('div', { class: 'page-stream student-stream' },
      hero.el,
      renderStudentLoginSection(),
      h('div', { class: 'container' }, h('div', { class: 'stream-divider', 'aria-hidden': 'true' })),
      renderStudentActivitiesSection(),
      h('div', { class: 'container' }, h('div', { class: 'stream-divider', 'aria-hidden': 'true' })),
      renderDownloadAppSection('student'));

    return {
      el: root,
      destroy: function () { hero.destroy(); }
    };
  }

  function educatorStreamView() {
    var hero = APS.HeroBanner({ section: 'educator' });
    var root = h('div', { class: 'page-stream educator-stream' },
      hero.el,
      renderEducatorSignUpSection(),
      h('div', { class: 'container' }, h('div', { class: 'stream-divider', 'aria-hidden': 'true' })),
      renderEducatorCpdSection(),
      h('div', { class: 'container' }, h('div', { class: 'stream-divider', 'aria-hidden': 'true' })),
      renderEducatorCpdQuickGuideSection(),
      h('div', { class: 'container' }, h('div', { class: 'stream-divider', 'aria-hidden': 'true' })),
      renderDownloadAppSection('educator'));

    return {
      el: root,
      destroy: function () { hero.destroy(); }
    };
  }

  function notFoundView(badPath) {
    return h('section', { class: 'container notfound' },
      h('div', { class: 'nf-code', 'aria-hidden': 'true' }, '404'),
      h('h1', null, 'Page Not Found'),
      h('p', null, 'We could not find a page at "' + badPath + '". Return to the Student or Educator portal.'),
      h('div', { class: 'hero-actions', style: { justifyContent: 'center' } },
        h('a', { class: 'btn btn-primary', href: '#/student' }, 'Student Portal'),
        h('a', { class: 'btn btn-olive', href: '#/educator' }, 'Educator Portal')));
  }

  APS.views = {
    student: studentStreamView,
    educator: educatorStreamView,
    notFound: notFoundView
  };
})();
