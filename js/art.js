/* ==========================================================================
   art.js : APS crest emblem + bespoke inline SVG illustrations
   All vector artwork uses the APS palette (olive, navy, gold, off-white)
   and scales crisply at any viewport or DPR.
   ========================================================================== */
(function () {
  'use strict';

  var APS = (window.APS = window.APS || {});
  var C = APS.config || window.APP_CONFIG || {};

  /**
   * APS Crest Emblem (shield, open book, star, ribbon).
   * If config.logo.src is set, renders that image instead so the official
   * logo can be swapped in via config.js in one line.
   */
  function emblem(opts) {
    opts = opts || {};
    var logoCfg = C.logo || {};
    if (logoCfg.src && !opts.forceSvg) {
      return APS.h('img', {
        src: logoCfg.src,
        alt: opts.decorative ? '' : (logoCfg.alt || ((C.school && C.school.name) || 'School') + ' logo'),
        class: opts.className || '',
        'aria-hidden': opts.decorative ? 'true' : null
      });
    }
    var uid = 'em' + Math.random().toString(36).slice(2, 7);
    var monogram = APS.esc((logoCfg.monogram || (C.school && C.school.shortName) || 'APS').slice(0, 6));
    var aria = opts.decorative
      ? ' aria-hidden="true" focusable="false"'
      : ' role="img" aria-label="' + APS.esc(logoCfg.alt || 'Army Public School crest emblem') + '"';
    var cls = opts.className ? ' class="' + APS.esc(opts.className) + '"' : '';

    return APS.svgEl(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 124"' + cls + aria + '>' +
        '<defs>' +
          '<linearGradient id="' + uid + 'n" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0" stop-color="#1F3A66"/><stop offset="1" stop-color="#14284B"/>' +
          '</linearGradient>' +
          '<linearGradient id="' + uid + 'o" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0" stop-color="#4A5C35"/><stop offset="1" stop-color="#3B4A2A"/>' +
          '</linearGradient>' +
          '<linearGradient id="' + uid + 'g" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0" stop-color="#E6C964"/><stop offset="1" stop-color="#C9A227"/>' +
          '</linearGradient>' +
          '<clipPath id="' + uid + 's">' +
            '<path d="M50 4 L92 18 V58 C92 86 72 104 50 116 C28 104 8 86 8 58 V18 Z"/>' +
          '</clipPath>' +
        '</defs>' +
        '<g clip-path="url(#' + uid + 's)">' +
          '<rect width="100" height="124" fill="url(#' + uid + 'n)"/>' +
          '<rect y="56" width="100" height="70" fill="url(#' + uid + 'o)"/>' +
          '<rect y="54.5" width="100" height="3" fill="url(#' + uid + 'g)"/>' +
        '</g>' +
        '<path d="M50 4 L92 18 V58 C92 86 72 104 50 116 C28 104 8 86 8 58 V18 Z" fill="none" stroke="url(#' + uid + 'g)" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M50 10 L86 22 V58 C86 82 69 98 50 109 C31 98 14 82 14 58 V22 Z" fill="none" stroke="#C9A227" stroke-opacity=".45" stroke-width="1"/>' +
        '<path d="M50 23 L53.06 31.79 L62.36 31.98 L54.95 37.61 L57.64 46.52 L50 41.2 L42.36 46.52 L45.05 37.61 L37.64 31.98 L46.94 31.79 Z" fill="url(#' + uid + 'g)"/>' +
        '<g stroke="#C9A227" stroke-width="1.4" stroke-linejoin="round">' +
          '<path d="M50 66 C42 61 32 60 24 62 V88 C32 86 42 87 50 92 Z" fill="#F7F5EE"/>' +
          '<path d="M50 66 C58 61 68 60 76 62 V88 C68 86 58 87 50 92 Z" fill="#FFFFFF"/>' +
        '</g>' +
        '<g stroke="#3B4A2A" stroke-opacity=".45" stroke-width="1.2" stroke-linecap="round">' +
          '<path d="M29 68 C35 67 41 68 46 70.5 M29 74 C35 73 41 74 46 76.5 M29 80 C35 79 41 80 46 82.5"/>' +
          '<path d="M71 68 C65 67 59 68 54 70.5 M71 74 C65 73 59 74 54 76.5 M71 80 C65 79 59 80 54 82.5"/>' +
        '</g>' +
        '<path d="M5 98 H95 L90.5 105 L95 112 H5 L9.5 105 Z" fill="url(#' + uid + 'g)" stroke="#14284B" stroke-width="1"/>' +
        '<text x="50" y="108.6" text-anchor="middle" font-family="Poppins, Segoe UI, Arial, sans-serif" font-size="9.5" font-weight="700" letter-spacing="2.4" fill="#14284B">' + monogram + '</text>' +
      '</svg>'
    );
  }

  /** Bespoke inline SVG illustrations for cards, video posters, and badges. */
  var ARTS = {
    comic: function () {
      return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" role="img" aria-label="Four-panel comic strip illustration">' +
          '<defs>' +
            '<linearGradient id="cBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14284B"/><stop offset="1" stop-color="#3B4A2A"/></linearGradient>' +
          '</defs>' +
          '<rect width="480" height="300" fill="url(#cBg)"/>' +
          '<circle cx="430" cy="40" r="85" fill="#C9A227" fill-opacity=".12"/>' +
          '<circle cx="50" cy="270" r="90" fill="#F7F5EE" fill-opacity=".07"/>' +
          /* Comic page sheet */
          '<g transform="translate(52 24)">' +
            '<rect width="376" height="252" rx="16" fill="#F7F5EE" stroke="#C9A227" stroke-width="3"/>' +
            /* Panel 1 */
            '<rect x="16" y="16" width="166" height="104" rx="8" fill="#E8EEDB" stroke="#14284B" stroke-width="2.5"/>' +
            '<circle cx="62" cy="78" r="19" fill="#14284B"/><circle cx="62" cy="74" r="12" fill="#E2A97E"/>' +
            '<path d="M40 120c2-16 14-24 22-24s20 8 22 24z" fill="#3B4A2A"/>' +
            '<rect x="92" y="28" width="78" height="34" rx="10" fill="#FFFFFF" stroke="#14284B" stroke-width="2"/>' +
            '<path d="M98 62l-8 10 16-8z" fill="#FFFFFF" stroke="#14284B" stroke-width="2" stroke-linejoin="round"/>' +
            '<line x1="104" y1="41" x2="156" y2="41" stroke="#3B4A2A" stroke-width="3" stroke-linecap="round"/>' +
            '<line x1="104" y1="51" x2="142" y2="51" stroke="#C9A227" stroke-width="3" stroke-linecap="round"/>' +
            /* Panel 2 */
            '<rect x="194" y="16" width="166" height="104" rx="8" fill="#FDF3D7" stroke="#14284B" stroke-width="2.5"/>' +
            '<polygon points="278,30 288,52 312,55 294,71 299,95 278,83 257,95 262,71 244,55 268,52" fill="#C9A227" stroke="#14284B" stroke-width="2"/>' +
            '<path d="M210 105 L234 80 L254 96 L284 62 L322 98 L348 82 L348 112 L210 112 Z" fill="#3B4A2A" fill-opacity=".22"/>' +
            /* Panel 3 */
            '<rect x="16" y="132" width="166" height="104" rx="8" fill="#DDE6F4" stroke="#14284B" stroke-width="2.5"/>' +
            '<rect x="34" y="160" width="54" height="58" rx="6" fill="#FFFFFF" stroke="#14284B" stroke-width="2"/>' +
            '<rect x="42" y="170" width="38" height="22" rx="3" fill="#C9A227" fill-opacity=".5"/>' +
            '<line x1="42" y1="201" x2="78" y2="201" stroke="#14284B" stroke-width="2.5" stroke-linecap="round"/>' +
            '<circle cx="132" cy="186" r="24" fill="#3B4A2A"/>' +
            '<path d="M122 186l7 7 14-14" fill="none" stroke="#F7F5EE" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
            /* Panel 4 */
            '<rect x="194" y="132" width="166" height="104" rx="8" fill="#FFFFFF" stroke="#14284B" stroke-width="2.5"/>' +
            '<path d="M212 222 C230 165, 290 150, 344 166" fill="none" stroke="#FF9933" stroke-width="6" stroke-linecap="round"/>' +
            '<path d="M212 229 C230 172, 290 157, 344 173" fill="none" stroke="#138808" stroke-width="6" stroke-linecap="round"/>' +
            '<rect x="234" y="182" width="90" height="32" rx="16" fill="#14284B"/>' +
            '<text x="279" y="203" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="13" font-weight="700" fill="#E6C964">POW! ✨</text>' +
          '</g>' +
        '</svg>'
      );
    },

    genimage: function () {
      return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" role="img" aria-label="AI generated image creative studio illustration">' +
          '<defs>' +
            '<linearGradient id="gSky" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14284B"/><stop offset=".6" stop-color="#284266"/><stop offset="1" stop-color="#3B4A2A"/></linearGradient>' +
            '<linearGradient id="gSun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6DC82"/><stop offset="1" stop-color="#C9A227"/></linearGradient>' +
          '</defs>' +
          '<rect width="480" height="300" fill="url(#gSky)"/>' +
          /* Floating canvas frame */
          '<rect x="74" y="30" width="332" height="202" rx="16" fill="#F7F5EE" stroke="#C9A227" stroke-width="3"/>' +
          '<clipPath id="gClip"><rect x="86" y="42" width="308" height="178" rx="10"/></clipPath>' +
          '<g clip-path="url(#gClip)">' +
            '<rect x="86" y="42" width="308" height="178" fill="#FBF4DE"/>' +
            '<circle cx="292" cy="96" r="34" fill="url(#gSun)"/>' +
            '<path d="M86 176 L168 106 L236 164 L298 118 L394 184 L394 220 L86 220 Z" fill="#3B4A2A"/>' +
            '<path d="M86 196 L146 144 L216 192 L282 150 L394 206 L394 220 L86 220 Z" fill="#14284B" fill-opacity=".82"/>' +
            /* Campus dome silhouette */
            '<rect x="218" y="138" width="52" height="36" fill="#14284B"/>' +
            '<path d="M214 138 L244 114 L274 138 Z" fill="#C9A227"/>' +
            '<circle cx="244" cy="130" r="4" fill="#F7F5EE"/>' +
          '</g>' +
          /* Prompt bar below */
          '<rect x="74" y="246" width="332" height="34" rx="17" fill="#FFFFFF" fill-opacity=".95"/>' +
          '<circle cx="96" cy="263" r="8" fill="#C9A227"/>' +
          '<rect x="114" y="259" width="166" height="8" rx="4" fill="#14284B" fill-opacity=".28"/>' +
          '<rect x="330" y="252" width="68" height="22" rx="11" fill="#3B4A2A"/>' +
          '<text x="364" y="267" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="10" font-weight="700" fill="#FFFFFF">Create</text>' +
          /* Sparkles */
          '<g fill="#F6DC82">' +
            '<path d="M44 62l5 12 12 5-12 5-5 12-5-12-12-5 12-5z"/>' +
            '<path d="M438 118l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/>' +
            '<path d="M424 44l3 6 6 3-6 3-3 6-3-6-6-3 6-3z"/>' +
          '</g>' +
        '</svg>'
      );
    },

    animate: function () {
      return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" role="img" aria-label="Animated character studio illustration">' +
          '<defs>' +
            '<linearGradient id="aBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3B4A2A"/><stop offset="1" stop-color="#14284B"/></linearGradient>' +
          '</defs>' +
          '<rect width="480" height="300" fill="url(#aBg)"/>' +
          '<circle cx="240" cy="134" r="98" fill="#F7F5EE" fill-opacity=".1"/>' +
          '<circle cx="240" cy="134" r="72" fill="#F7F5EE"/>' +
          /* Friendly mascot character */
          '<circle cx="240" cy="124" r="36" fill="#E6B287"/>' +
          '<path d="M204 122c0-24 18-38 36-38s36 14 36 38c-10-12-22-16-36-16s-26 4-36 16z" fill="#14284B"/>' +
          '<circle cx="227" cy="124" r="4" fill="#14284B"/><circle cx="253" cy="124" r="4" fill="#14284B"/>' +
          '<path d="M228 139c6 8 18 8 24 0" fill="none" stroke="#14284B" stroke-width="3.5" stroke-linecap="round"/>' +
          '<path d="M198 192c4-24 22-36 42-36s38 12 42 36z" fill="#3B4A2A"/>' +
          '<polygon points="240,156 232,174 240,190 248,174" fill="#C9A227"/>' +
          /* Soundwave bars */
          '<g fill="#E6C964" opacity=".9">' +
            '<rect x="64" y="122" width="10" height="32" rx="5"/><rect x="82" y="106" width="10" height="64" rx="5"/>' +
            '<rect x="100" y="116" width="10" height="44" rx="5"/><rect x="118" y="128" width="10" height="20" rx="5"/>' +
            '<rect x="352" y="128" width="10" height="20" rx="5"/><rect x="370" y="114" width="10" height="48" rx="5"/>' +
            '<rect x="388" y="104" width="10" height="68" rx="5"/><rect x="406" y="122" width="10" height="32" rx="5"/>' +
          '</g>' +
          /* Timeline scrubber */
          '<rect x="76" y="232" width="328" height="36" rx="18" fill="#14284B" stroke="#C9A227" stroke-width="2"/>' +
          '<circle cx="102" cy="250" r="11" fill="#C9A227"/>' +
          '<polygon points="99,245 108,250 99,255" fill="#14284B"/>' +
          '<rect x="126" y="247" width="252" height="6" rx="3" fill="#FFFFFF" fill-opacity=".22"/>' +
          '<rect x="126" y="247" width="136" height="6" rx="3" fill="#C9A227"/>' +
          '<circle cx="262" cy="250" r="7" fill="#FFFFFF"/>' +
        '</svg>'
      );
    },

    month: function () {
      return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 360" role="img" aria-label="Activity of the Month gratitude card design">' +
          '<defs>' +
            '<linearGradient id="mBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1E355C"/><stop offset="1" stop-color="#2D3D20"/></linearGradient>' +
            '<linearGradient id="mGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F5DA7B"/><stop offset="1" stop-color="#C9A227"/></linearGradient>' +
          '</defs>' +
          '<rect width="520" height="360" fill="url(#mBg)"/>' +
          /* Tricolour sweeping ribbons */
          '<path d="M-20 86 C120 20, 320 130, 540 50" fill="none" stroke="#FF9933" stroke-width="14" stroke-opacity=".85"/>' +
          '<path d="M-20 104 C120 38, 320 148, 540 68" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-opacity=".9"/>' +
          '<path d="M-20 122 C120 56, 320 166, 540 86" fill="none" stroke="#138808" stroke-width="14" stroke-opacity=".85"/>' +
          /* Card mockup */
          '<g transform="translate(105 56) rotate(-3 155 124)">' +
            '<rect width="310" height="236" rx="18" fill="#F7F5EE" stroke="url(#mGold)" stroke-width="4"/>' +
            '<rect x="14" y="14" width="282" height="208" rx="12" fill="none" stroke="#14284B" stroke-opacity=".18" stroke-width="1.5" stroke-dasharray="6 4"/>' +
            /* Gold star crest */
            '<circle cx="155" cy="88" r="40" fill="#14284B"/>' +
            '<circle cx="155" cy="88" r="34" fill="none" stroke="#C9A227" stroke-width="2"/>' +
            '<polygon points="155,62 162,79 180,80 166,91 171,109 155,98 139,109 144,91 130,80 148,79" fill="url(#mGold)"/>' +
            /* Card lines */
            '<rect x="75" y="148" width="160" height="12" rx="6" fill="#14284B"/>' +
            '<rect x="102" y="170" width="106" height="8" rx="4" fill="#3B4A2A" fill-opacity=".6"/>' +
            '<rect x="115" y="192" width="80" height="8" rx="4" fill="#C9A227"/>' +
          '</g>' +
          '<g fill="#F5DA7B">' +
            '<circle cx="64" cy="260" r="5"/><circle cx="456" cy="240" r="7"/><circle cx="440" cy="148" r="4"/>' +
          '</g>' +
        '</svg>'
      );
    },

    cpd: function () {
      return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 360" role="img" aria-label="Teacher Training and CPD portal illustration">' +
          '<defs>' +
            '<linearGradient id="pBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14284B"/><stop offset="1" stop-color="#3B4A2A"/></linearGradient>' +
          '</defs>' +
          '<rect width="520" height="360" fill="url(#pBg)"/>' +
          '<circle cx="450" cy="60" r="90" fill="#C9A227" fill-opacity=".12"/>' +
          /* Digital board / presentation */
          '<rect x="64" y="42" width="392" height="236" rx="18" fill="#F7F5EE" stroke="#C9A227" stroke-width="3"/>' +
          '<rect x="64" y="42" width="392" height="34" rx="16" fill="#14284B"/>' +
          '<circle cx="88" cy="59" r="5" fill="#FF9933"/><circle cx="105" cy="59" r="5" fill="#FFFFFF"/><circle cx="122" cy="59" r="5" fill="#138808"/>' +
          /* Left column lesson modules */
          '<rect x="88" y="96" width="166" height="44" rx="10" fill="#E8EEDB" stroke="#3B4A2A" stroke-opacity=".35"/>' +
          '<circle cx="110" cy="118" r="11" fill="#3B4A2A"/><path d="M106 118l3 3 6-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>' +
          '<rect x="130" y="110" width="104" height="7" rx="3.5" fill="#14284B"/><rect x="130" y="122" width="76" height="6" rx="3" fill="#3B4A2A" fill-opacity=".5"/>' +
          '<rect x="88" y="152" width="166" height="44" rx="10" fill="#FDF3D7" stroke="#C9A227" stroke-opacity=".5"/>' +
          '<circle cx="110" cy="174" r="11" fill="#C9A227"/><path d="M106 174l3 3 6-6" fill="none" stroke="#14284B" stroke-width="2.2" stroke-linecap="round"/>' +
          '<rect x="130" y="166" width="108" height="7" rx="3.5" fill="#14284B"/><rect x="130" y="178" width="84" height="6" rx="3" fill="#3B4A2A" fill-opacity=".5"/>' +
          '<rect x="88" y="208" width="166" height="44" rx="10" fill="#DDE6F4" stroke="#14284B" stroke-opacity=".25"/>' +
          '<circle cx="110" cy="230" r="11" fill="#14284B"/><polygon points="107,225 115,230 107,235" fill="#F7F5EE"/>' +
          '<rect x="130" y="222" width="96" height="7" rx="3.5" fill="#14284B"/><rect x="130" y="234" width="68" height="6" rx="3" fill="#3B4A2A" fill-opacity=".5"/>' +
          /* Right certificate preview */
          '<rect x="276" y="96" width="156" height="156" rx="14" fill="#FFFFFF" stroke="#C9A227" stroke-width="2.5"/>' +
          '<circle cx="354" cy="148" r="28" fill="#14284B"/>' +
          '<polygon points="354,130 359,142 372,143 362,151 365,164 354,157 343,164 346,151 336,143 349,142" fill="#E6C964"/>' +
          '<rect x="304" y="192" width="100" height="8" rx="4" fill="#14284B"/>' +
          '<rect x="318" y="208" width="72" height="6" rx="3" fill="#3B4A2A" fill-opacity=".55"/>' +
          '<rect x="328" y="224" width="52" height="14" rx="7" fill="#C9A227"/>' +
          /* Stand */
          '<path d="M236 278h48l10 30h-68z" fill="#C9A227"/>' +
          '<rect x="200" y="306" width="120" height="10" rx="5" fill="#F7F5EE" fill-opacity=".85"/>' +
        '</svg>'
      );
    },

    video: function () {
      return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
          '<defs>' +
            '<linearGradient id="vBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14284B"/><stop offset=".6" stop-color="#223A5C"/><stop offset="1" stop-color="#3B4A2A"/></linearGradient>' +
          '</defs>' +
          '<rect width="640" height="360" fill="url(#vBg)"/>' +
          '<circle cx="540" cy="70" r="140" fill="#C9A227" fill-opacity=".12"/>' +
          '<circle cx="90" cy="310" r="130" fill="#F7F5EE" fill-opacity=".06"/>' +
          '<rect x="44" y="36" width="180" height="14" rx="7" fill="#FFFFFF" fill-opacity=".12"/>' +
          '<rect x="44" y="60" width="110" height="10" rx="5" fill="#C9A227" fill-opacity=".35"/>' +
          '<rect x="0" y="0" width="640" height="5" fill="#FF9933"/>' +
          '<rect x="213" y="0" width="214" height="5" fill="#FFFFFF"/>' +
          '<rect x="427" y="0" width="213" height="5" fill="#138808"/>' +
        '</svg>'
      );
    },

    studentLoginPoster: function () {
      return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Army Public School Student Login Tutorial Thumbnail">' +
          '<defs>' +
            '<linearGradient id="slBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14284B"/><stop offset=".55" stop-color="#1E3856"/><stop offset="1" stop-color="#3B4A2A"/></linearGradient>' +
            '<linearGradient id="slGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6DC82"/><stop offset="1" stop-color="#C9A227"/></linearGradient>' +
          '</defs>' +
          '<rect width="640" height="360" fill="url(#slBg)"/>' +
          '<rect x="0" y="0" width="213" height="5" fill="#FF9933"/><rect x="213" y="0" width="214" height="5" fill="#FFFFFF"/><rect x="427" y="0" width="213" height="5" fill="#138808"/>' +
          '<circle cx="560" cy="54" r="110" fill="#C9A227" fill-opacity=".12"/>' +
          '<circle cx="70" cy="320" r="105" fill="#F7F5EE" fill-opacity=".06"/>' +
          /* Stylized laptop sign-in card */
          '<g transform="translate(150 48)">' +
            '<rect width="340" height="218" rx="16" fill="#F7F5EE" stroke="#C9A227" stroke-width="3"/>' +
            '<rect width="340" height="34" rx="14" fill="#14284B"/>' +
            '<circle cx="22" cy="17" r="4.5" fill="#FF9933"/><circle cx="37" cy="17" r="4.5" fill="#FFFFFF"/><circle cx="52" cy="17" r="4.5" fill="#138808"/>' +
            '<rect x="108" y="12" width="124" height="10" rx="5" fill="#FFFFFF" fill-opacity=".22"/>' +
            /* Sign-in UI lines */
            '<circle cx="72" cy="116" r="30" fill="#3B4A2A"/>' +
            '<circle cx="72" cy="108" r="11" fill="#F7F5EE"/><path d="M53 136c3-12 12-17 19-17s16 5 19 17z" fill="#F7F5EE"/>' +
            '<rect x="122" y="76" width="184" height="28" rx="8" fill="#FFFFFF" stroke="#14284B" stroke-opacity=".25" stroke-width="1.5"/>' +
            '<rect x="134" y="87" width="110" height="6" rx="3" fill="#14284B" fill-opacity=".4"/>' +
            '<rect x="122" y="114" width="184" height="28" rx="8" fill="#FFFFFF" stroke="#14284B" stroke-opacity=".25" stroke-width="1.5"/>' +
            '<circle cx="138" cy="128" r="3" fill="#3B4A2A"/><circle cx="148" cy="128" r="3" fill="#3B4A2A"/><circle cx="158" cy="128" r="3" fill="#3B4A2A"/><circle cx="168" cy="128" r="3" fill="#3B4A2A"/><circle cx="178" cy="128" r="3" fill="#3B4A2A"/>' +
            '<rect x="122" y="156" width="112" height="30" rx="15" fill="url(#slGold)"/>' +
            '<text x="178" y="175" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="11" font-weight="700" fill="#14284B">Sign In</text>' +
          '</g>' +
          /* Laptop base */
          '<path d="M110 272h420l-16 14H126z" fill="#C9A227" fill-opacity=".85"/>' +
        '</svg>'
      );
    },

    educatorSignupPoster: function () {
      return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Army Public School Educator Sign Up Tutorial Thumbnail">' +
          '<defs>' +
            '<linearGradient id="esBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3B4A2A"/><stop offset=".55" stop-color="#223B4B"/><stop offset="1" stop-color="#14284B"/></linearGradient>' +
            '<linearGradient id="esGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6DC82"/><stop offset="1" stop-color="#C9A227"/></linearGradient>' +
          '</defs>' +
          '<rect width="640" height="360" fill="url(#esBg)"/>' +
          '<rect x="0" y="0" width="213" height="5" fill="#FF9933"/><rect x="213" y="0" width="214" height="5" fill="#FFFFFF"/><rect x="427" y="0" width="213" height="5" fill="#138808"/>' +
          '<circle cx="96" cy="70" r="100" fill="#C9A227" fill-opacity=".13"/>' +
          '<g transform="translate(134 46)">' +
            '<rect width="372" height="228" rx="18" fill="#F7F5EE" stroke="#C9A227" stroke-width="3"/>' +
            '<rect x="24" y="24" width="190" height="14" rx="7" fill="#14284B"/>' +
            '<rect x="24" y="48" width="136" height="9" rx="4.5" fill="#3B4A2A" fill-opacity=".55"/>' +
            '<rect x="24" y="76" width="204" height="28" rx="8" fill="#FFFFFF" stroke="#14284B" stroke-opacity=".22" stroke-width="1.5"/>' +
            '<rect x="24" y="114" width="204" height="28" rx="8" fill="#FFFFFF" stroke="#14284B" stroke-opacity=".22" stroke-width="1.5"/>' +
            '<rect x="24" y="158" width="132" height="34" rx="17" fill="#3B4A2A"/>' +
            '<text x="90" y="179" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#FFFFFF">Educator Sign Up</text>' +
            /* Verified shield badge on right */
            '<path d="M302 58 L342 72 V110 C342 136 322 152 302 162 C282 152 262 136 262 110 V72 Z" fill="#14284B" stroke="url(#esGold)" stroke-width="3.5"/>' +
            '<path d="M287 108 l10 10 20-20" fill="none" stroke="#F6DC82" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
          '</g>' +
        '</svg>'
      );
    },

    medal: function () {
      return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" role="img" aria-label="Participation Certificate gold seal">' +
          '<defs>' +
            '<linearGradient id="mdG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6DC82"/><stop offset="1" stop-color="#B88E1A"/></linearGradient>' +
          '</defs>' +
          '<path d="M56 106 L44 152 L66 140 L76 154 L84 114 Z" fill="#14284B"/>' +
          '<path d="M104 106 L116 152 L94 140 L84 154 L76 114 Z" fill="#3B4A2A"/>' +
          '<circle cx="80" cy="68" r="54" fill="url(#mdG)"/>' +
          '<circle cx="80" cy="68" r="45" fill="#14284B" stroke="#F6DC82" stroke-width="2.5"/>' +
          '<polygon points="80,34 86.5,51 105,52 90.5,63 95.5,80.5 80,70.5 64.5,80.5 69.5,63 55,52 73.5,51" fill="url(#mdG)"/>' +
          '<text x="80" y="99" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="13" font-weight="800" letter-spacing="1.8" fill="#F6DC82">APS</text>' +
        '</svg>'
      );
    }
  };

  function art(key) {
    var fn = ARTS[key] || ARTS.comic;
    return APS.svgEl(fn());
  }

  APS.emblem = emblem;
  APS.art = art;
})();
