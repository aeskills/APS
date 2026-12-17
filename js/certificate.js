/* ==========================================================================
   certificate.js : Canvas Participation Certificate Generator (PNG + native PDF)
   Zero external dependencies. Draws in the APS palette (navy, olive, gold).
   ========================================================================== */
(function () {
  'use strict';

  var APS = (window.APS = window.APS || {});
  var C = APS.config || window.APP_CONFIG || {};

  function drawStar(ctx, cx, cy, spikes, outerR, innerR) {
    var rot = -Math.PI / 2;
    var step = Math.PI / spikes;
    ctx.beginPath();
    for (var i = 0; i < spikes * 2; i++) {
      var r = i % 2 === 0 ? outerR : innerR;
      var x = cx + Math.cos(rot) * r;
      var y = cy + Math.sin(rot) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      rot += step;
    }
    ctx.closePath();
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxW) {
    var words = String(text || '').split(/\s+/);
    var lines = [], cur = '';
    words.forEach(function (w) {
      var test = cur ? cur + ' ' + w : w;
      if (ctx.measureText(test).width > maxW && cur) {
        lines.push(cur);
        cur = w;
      } else cur = test;
    });
    if (cur) lines.push(cur);
    return lines;
  }

  function drawShieldEmblem(ctx, cx, cy, scale, colors, monogram) {
    ctx.save();
    ctx.translate(cx - 50 * scale, cy - 62 * scale);
    ctx.scale(scale, scale);

    function shieldPath() {
      ctx.beginPath();
      ctx.moveTo(50, 4);
      ctx.lineTo(92, 18);
      ctx.lineTo(92, 58);
      ctx.bezierCurveTo(92, 86, 72, 104, 50, 116);
      ctx.bezierCurveTo(28, 104, 8, 86, 8, 58);
      ctx.lineTo(8, 18);
      ctx.closePath();
    }

    ctx.save();
    shieldPath();
    ctx.clip();
    ctx.fillStyle = colors.navy;
    ctx.fillRect(0, 0, 100, 124);
    ctx.fillStyle = colors.olive;
    ctx.fillRect(0, 56, 100, 70);
    ctx.fillStyle = colors.gold;
    ctx.fillRect(0, 54.5, 100, 3);
    ctx.restore();

    shieldPath();
    ctx.lineWidth = 4;
    ctx.strokeStyle = colors.gold;
    ctx.stroke();

    /* Gold star */
    drawStar(ctx, 50, 35, 5, 13, 5.5);
    ctx.fillStyle = colors.gold;
    ctx.fill();

    /* Open book */
    ctx.fillStyle = '#F7F5EE';
    ctx.strokeStyle = colors.gold;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(50, 66);
    ctx.bezierCurveTo(42, 61, 32, 60, 24, 62);
    ctx.lineTo(24, 88);
    ctx.bezierCurveTo(32, 86, 42, 87, 50, 92);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.moveTo(50, 66);
    ctx.bezierCurveTo(58, 61, 68, 60, 76, 62);
    ctx.lineTo(76, 88);
    ctx.bezierCurveTo(68, 86, 58, 87, 50, 92);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    /* Ribbon */
    ctx.fillStyle = colors.gold;
    ctx.strokeStyle = colors.navy;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(6, 98); ctx.lineTo(94, 98); ctx.lineTo(89, 105); ctx.lineTo(94, 112);
    ctx.lineTo(6, 112); ctx.lineTo(11, 105);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.fillStyle = colors.navy;
    ctx.font = '700 10px Poppins, "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(monogram || 'APS', 50, 105.5);
    ctx.restore();
  }

  function loadCustomLogo(src) {
    return new Promise(function (resolve) {
      if (!src) return resolve(null);
      var img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = function () { resolve(img); };
      img.onerror = function () { resolve(null); };
      img.src = src;
    });
  }

  function makeCertId(code) {
    var yr = new Date().getFullYear();
    var rand = Math.random().toString(36).slice(2, 7).toUpperCase();
    return ((C.school && C.school.shortName) || 'APS') + '-' + (code || 'PART') + '-' + yr + '-' + rand;
  }

  /**
   * generateCertificate({ studentName, schoolName, cls, section, date, certId })
   * -> Promise<{ canvas, dataUrl, jpegDataUrl, filename, certId }>
   */
  function generateCertificate(info) {
    var theme = C.theme || {};
    var school = C.school || {};
    var certCfg = C.certificate || {};
    var colors = {
      navy: theme.navy || '#14284B',
      olive: theme.olive || '#3B4A2A',
      gold: theme.gold || '#C9A227',
      bg: '#FAF8F2',
      ink: '#1C2433'
    };

    var W = 1600, H = 1131;
    var certId = info.certId || makeCertId(certCfg.code || 'PART');
    var issueDate = info.date || APS.formatDate(new Date());
    var logoSrc = C.logo && C.logo.src;

    var fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready.catch(function () {}) : Promise.resolve();

    return Promise.all([fontsReady, loadCustomLogo(logoSrc)]).then(function (res) {
      var customLogo = res[1];
      var canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      var ctx = canvas.getContext('2d');

      /* 1. Warm parchment background */
      var bgGrad = ctx.createLinearGradient(0, 0, W, H);
      bgGrad.addColorStop(0, '#FDFBF6');
      bgGrad.addColorStop(0.5, '#FAF8F0');
      bgGrad.addColorStop(1, '#F3EEDB');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      /* Subtle watermark rosette in center */
      ctx.save();
      ctx.translate(W / 2, H / 2 + 20);
      ctx.strokeStyle = 'rgba(20, 40, 75, 0.035)';
      ctx.lineWidth = 2;
      for (var r = 120; r <= 340; r += 44) {
        ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();

      /* 2. Outer Navy border + Tricolour top bar */
      ctx.strokeStyle = colors.navy;
      ctx.lineWidth = 26;
      ctx.strokeRect(28, 28, W - 56, H - 56);

      /* Subtle tricolour bar tucked along top inner edge */
      var barY = 41, barW = (W - 82) / 3;
      ctx.fillStyle = '#FF9933'; ctx.fillRect(41, barY, barW, 7);
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(41 + barW, barY, barW, 7);
      ctx.fillStyle = '#138808'; ctx.fillRect(41 + barW * 2, barY, barW, 7);

      /* Double Gold & Olive frame */
      ctx.strokeStyle = colors.gold;
      ctx.lineWidth = 4;
      ctx.strokeRect(58, 58, W - 116, H - 116);
      ctx.strokeStyle = colors.olive;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(70, 70, W - 140, H - 140);

      /* Ornamental corners */
      var corners = [[70, 70, 1, 1], [W - 70, 70, -1, 1], [70, H - 70, 1, -1], [W - 70, H - 70, -1, -1]];
      corners.forEach(function (c) {
        ctx.save();
        ctx.translate(c[0], c[1]);
        ctx.scale(c[2], c[3]);
        ctx.fillStyle = colors.gold;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(38, 0); ctx.lineTo(0, 38); ctx.closePath(); ctx.fill();
        ctx.fillStyle = colors.navy;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(22, 0); ctx.lineTo(0, 22); ctx.closePath(); ctx.fill();
        ctx.restore();
      });

      /* 3. Emblem / Logo */
      if (customLogo) {
        var lh = 108, lw = lh * (customLogo.width / customLogo.height);
        ctx.drawImage(customLogo, (W - lw) / 2, 88, lw, lh);
      } else {
        drawShieldEmblem(ctx, W / 2, 146, 0.96, colors, (C.logo && C.logo.monogram) || school.shortName || 'APS');
      }

      /* 4. Header text */
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = colors.navy;
      ctx.font = '700 24px Poppins, "Segoe UI", Arial, sans-serif';
      ctx.fillText((school.appName || 'ARMY PUBLIC SCHOOL X ADOBE EXPRESS FOR EDUCATION').toUpperCase(), W / 2, 248);

      /* Programme Pill */
      var pillText = (certCfg.fullName || 'Student Digital Creativity Activities').toUpperCase();
      ctx.font = '700 18px Poppins, "Segoe UI", Arial, sans-serif';
      var pillW = Math.min(760, ctx.measureText(pillText).width + 64);
      roundRect(ctx, (W - pillW) / 2, 268, pillW, 40, 20);
      ctx.fillStyle = colors.olive;
      ctx.fill();
      ctx.fillStyle = '#F8E7A6';
      ctx.fillText(pillText, W / 2, 294);

      /* Main title */
      ctx.fillStyle = colors.navy;
      ctx.font = '700 66px Georgia, "Times New Roman", serif';
      ctx.fillText(certCfg.title || 'Certificate of Participation', W / 2, 392);

      /* Decorative divider under title */
      ctx.strokeStyle = colors.gold;
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(W / 2 - 220, 412); ctx.lineTo(W / 2 - 24, 412); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(W / 2 + 24, 412); ctx.lineTo(W / 2 + 220, 412); ctx.stroke();
      drawStar(ctx, W / 2, 412, 5, 11, 4.5);
      ctx.fillStyle = colors.gold; ctx.fill();

      /* 5. Recipient block */
      ctx.fillStyle = '#4B5565';
      ctx.font = '500 22px Inter, "Segoe UI", Arial, sans-serif';
      ctx.fillText('This is to proudly certify that', W / 2, 468);

      var studentName = String(info.studentName || 'Student Name').trim();
      var nameSize = 58;
      ctx.font = '700 ' + nameSize + 'px Poppins, "Segoe UI", Arial, sans-serif';
      while (ctx.measureText(studentName).width > W - 260 && nameSize > 30) {
        nameSize -= 2;
        ctx.font = '700 ' + nameSize + 'px Poppins, "Segoe UI", Arial, sans-serif';
      }
      ctx.fillStyle = colors.navy;
      ctx.fillText(studentName, W / 2, 540);

      /* Gold underline beneath name */
      var ulW = Math.min(820, Math.max(360, ctx.measureText(studentName).width + 80));
      var ulGrad = ctx.createLinearGradient(W / 2 - ulW / 2, 0, W / 2 + ulW / 2, 0);
      ulGrad.addColorStop(0, 'rgba(201,162,39,0)');
      ulGrad.addColorStop(0.2, colors.gold);
      ulGrad.addColorStop(0.8, colors.gold);
      ulGrad.addColorStop(1, 'rgba(201,162,39,0)');
      ctx.fillStyle = ulGrad;
      ctx.fillRect(W / 2 - ulW / 2, 556, ulW, 3);

      /* School & Class line */
      var classStr = [info.cls, info.section ? 'Section ' + info.section : ''].filter(Boolean).join(' · ');
      var affiliation = [classStr, info.schoolName].filter(Boolean).join('   |   ');
      ctx.fillStyle = colors.olive;
      ctx.font = '600 24px Poppins, "Segoe UI", Arial, sans-serif';
      ctx.fillText(affiliation, W / 2, 602);

      /* 6. Participation statement */
      ctx.fillStyle = '#2B3445';
      ctx.font = '400 21px Inter, "Segoe UI", Arial, sans-serif';
      var stmtLines = wrapLines(ctx, certCfg.statement || 'has enthusiastically participated in the Army Public School X Adobe Express for Education creative activities.', 1140);
      var stmtY = 656;
      stmtLines.slice(0, 4).forEach(function (line, idx) {
        ctx.fillText(line, W / 2, stmtY + idx * 32);
      });

      /* 3 Activity badges */
      var acts = ['✓ Comic Strip', '✓ AI Generated Image', '✓ Animated Character'];
      ctx.font = '600 17px Poppins, "Segoe UI", Arial, sans-serif';
      var chipGap = 22;
      var chipWidths = acts.map(function (a) { return ctx.measureText(a).width + 40; });
      var totalChipW = chipWidths.reduce(function (a, b) { return a + b; }, 0) + chipGap * (acts.length - 1);
      var chipX = (W - totalChipW) / 2;
      var chipY = stmtY + Math.min(stmtLines.length, 4) * 32 + 14;
      acts.forEach(function (label, idx) {
        var cw = chipWidths[idx];
        roundRect(ctx, chipX, chipY, cw, 38, 19);
        ctx.fillStyle = 'rgba(59, 74, 42, 0.1)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(201, 162, 39, 0.7)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = colors.olive;
        ctx.fillText(label, chipX + cw / 2, chipY + 25);
        chipX += cw + chipGap;
      });

      /* 7. Bottom Row: Signatories + Gold Seal + Date/ID */
      var sigY = 932;
      var sigs = Array.isArray(certCfg.signatories) && certCfg.signatories.length >= 2
        ? certCfg.signatories
        : [{ name: '', title: 'Principal' }, { name: '', title: 'Programme Coordinator' }];

      /* Left signatory */
      ctx.strokeStyle = colors.navy;
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(190, sigY); ctx.lineTo(510, sigY); ctx.stroke();
      if (sigs[0].name) {
        ctx.fillStyle = colors.navy; ctx.font = '600 20px Poppins, Arial, sans-serif';
        ctx.fillText(sigs[0].name, 350, sigY - 12);
      }
      ctx.fillStyle = '#4B5565'; ctx.font = '600 18px Inter, Arial, sans-serif';
      ctx.fillText(sigs[0].title || 'Principal', 350, sigY + 28);

      /* Right signatory */
      ctx.beginPath(); ctx.moveTo(W - 510, sigY); ctx.lineTo(W - 190, sigY); ctx.stroke();
      if (sigs[1].name) {
        ctx.fillStyle = colors.navy; ctx.font = '600 20px Poppins, Arial, sans-serif';
        ctx.fillText(sigs[1].name, W - 350, sigY - 12);
      }
      ctx.fillStyle = '#4B5565'; ctx.font = '600 18px Inter, Arial, sans-serif';
      ctx.fillText(sigs[1].title || 'Programme Coordinator', W - 350, sigY + 28);

      /* Center Seal */
      var sealY = 900;
      ctx.save();
      ctx.beginPath(); ctx.arc(W / 2, sealY, 58, 0, Math.PI * 2);
      ctx.fillStyle = colors.gold; ctx.fill();
      ctx.beginPath(); ctx.arc(W / 2, sealY, 49, 0, Math.PI * 2);
      ctx.fillStyle = colors.navy; ctx.fill();
      ctx.strokeStyle = '#F6DC82'; ctx.lineWidth = 2; ctx.stroke();
      drawStar(ctx, W / 2, sealY - 10, 5, 19, 8);
      ctx.fillStyle = '#F6DC82'; ctx.fill();
      ctx.fillStyle = '#F6DC82';
      ctx.font = '700 13px Poppins, Arial, sans-serif';
      ctx.fillText(certCfg.sealText || school.shortName || 'APS', W / 2, sealY + 26);
      ctx.restore();

      /* Date & Cert ID below seal */
      ctx.fillStyle = colors.navy;
      ctx.font = '600 16px Inter, Arial, sans-serif';
      ctx.fillText('Issued on: ' + issueDate + '   ·   Certificate ID: ' + certId, W / 2, 996);

      /* Footer motto */
      ctx.fillStyle = colors.olive;
      ctx.font = '700 15px Poppins, Arial, sans-serif';
      var motto = (Array.isArray(school.values) ? school.values.join('  ·  ') : 'Service  ·  Discipline  ·  Excellence').toUpperCase();
      ctx.fillText(motto + '     |     POWERED BY ADOBE EXPRESS FOR EDUCATION', W / 2, 1034);

      var safeSlug = studentName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'student';
      var baseName = ((school.shortName || 'APS') + '-Participation-Certificate-' + safeSlug).replace(/\s+/g, '-');

      return {
        canvas: canvas,
        dataUrl: canvas.toDataURL('image/png'),
        jpegDataUrl: canvas.toDataURL('image/jpeg', 0.94),
        filename: baseName + '.png',
        pdfFilename: baseName + '.pdf',
        certId: certId
      };
    });
  }

  function triggerDownload(url, filename, revokeAfter) {
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    if (revokeAfter) setTimeout(function () { URL.revokeObjectURL(url); }, 2500);
  }

  function downloadCertificatePNG(cert) {
    if (!cert || !cert.dataUrl) return;
    triggerDownload(cert.dataUrl, cert.filename || 'APS-Participation-Certificate.png', false);
  }

  /**
   * Builds a genuine single-page A4 Landscape PDF 1.4 binary wrapping the
   * rendered JPEG bytes directly (no external PDF library required).
   */
  function jpegToPdfBlob(jpegDataUrl, imgW, imgH) {
    var b64 = jpegDataUrl.split(',')[1];
    var binStr = atob(b64);
    var imgBytes = new Uint8Array(binStr.length);
    for (var i = 0; i < binStr.length; i++) imgBytes[i] = binStr.charCodeAt(i);

    var pageW = 841.89, pageH = 595.28; // A4 landscape in points
    var enc = function (s) {
      var arr = new Uint8Array(s.length);
      for (var k = 0; k < s.length; k++) arr[k] = s.charCodeAt(k) & 0xff;
      return arr;
    };

    var chunks = [];
    var offset = 0;
    var offsets = [0]; // object 0
    function pushBytes(u8) { chunks.push(u8); offset += u8.length; }
    function pushStr(s) { pushBytes(enc(s)); }
    function startObj() { offsets.push(offset); }

    pushStr('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

    startObj();
    pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    startObj();
    pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

    startObj();
    pushStr('3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + pageW + ' ' + pageH + '] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n');

    startObj();
    pushStr('4 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + imgW + ' /Height ' + imgH + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + imgBytes.length + ' >>\nstream\n');
    pushBytes(imgBytes);
    pushStr('\nendstream\nendobj\n');

    var contentStream = 'q\n' + pageW + ' 0 0 ' + pageH + ' 0 0 cm\n/Im0 Do\nQ\n';
    startObj();
    pushStr('5 0 obj\n<< /Length ' + contentStream.length + ' >>\nstream\n' + contentStream + 'endstream\nendobj\n');

    var xrefOffset = offset;
    pushStr('xref\n0 ' + offsets.length + '\n0000000000 65535 f \n');
    for (var j = 1; j < offsets.length; j++) {
      pushStr(String(offsets[j]).padStart(10, '0') + ' 00000 n \n');
    }
    pushStr('trailer\n<< /Size ' + offsets.length + ' /Root 1 0 R >>\nstartxref\n' + xrefOffset + '\n%%EOF\n');

    return new Blob(chunks, { type: 'application/pdf' });
  }

  function downloadCertificatePDF(cert) {
    if (!cert || !cert.jpegDataUrl) return;
    var w = (cert.canvas && cert.canvas.width) || 1600;
    var h = (cert.canvas && cert.canvas.height) || 1131;
    var blob = jpegToPdfBlob(cert.jpegDataUrl, w, h);
    var url = URL.createObjectURL(blob);
    triggerDownload(url, cert.pdfFilename || 'APS-Participation-Certificate.pdf', true);
  }

  APS.generateCertificate = generateCertificate;
  APS.downloadCertificatePNG = downloadCertificatePNG;
  APS.downloadCertificatePDF = downloadCertificatePDF;
})();
