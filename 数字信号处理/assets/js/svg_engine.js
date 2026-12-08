/**
 * svg_engine.js — 6 类纯内联 SVG 参数化图形引擎（支持双主题与灯箱放大）
 * 挂载于 window.DSP.svg
 */
(function () {
  var DSP = (window.DSP = window.DSP || {});
  var uidSeed = 0;

  function esc(s) {
    return DSP.helpers ? DSP.helpers.escapeHtml(s) : String(s || "");
  }

  function fmtNum(v) {
    var n = Number(v);
    if (!isFinite(n)) return String(v);
    if (Math.abs(n) < 1e-9) return "0";
    return Number(n.toFixed(3)).toString();
  }

  function svgDefs(prefix) {
    return (
      "<defs>" +
      '<marker id="' + prefix + '-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--svg-axis)"/></marker>' +
      '<marker id="' + prefix + '-arr-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--svg-primary)"/></marker>' +
      '<marker id="' + prefix + '-arr-d" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--svg-danger)"/></marker>' +
      '<pattern id="' + prefix + '-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
      '<line x1="0" y1="0" x2="0" y2="8" stroke="var(--svg-primary)" stroke-opacity="0.28" stroke-width="2"/></pattern>' +
      "</defs>"
    );
  }

  function isEvenSymmetric(points) {
    if (!points || points.length < 3) return false;
    var sorted = points.slice().sort(function (a, b) { return a[0] - b[0]; });
    var n0 = sorted[0][0];
    var len = sorted.length;
    for (var i = 0; i < len; i++) {
      if (sorted[i][0] !== n0 + i) return false;
    }
    var hasNonZero = false;
    for (var j = 0; j < Math.floor(len / 2); j++) {
      if (Math.abs(sorted[j][1]) > 1e-6) hasNonZero = true;
      if (Math.abs(sorted[j][1] - sorted[len - 1 - j][1]) > 1e-5) return false;
    }
    return hasNonZero;
  }

  // 1. 离散火柴杆波形图 (stem_plot)
  function drawStemPlot(params, prefix) {
    var series = (params && Array.isArray(params.series) && params.series.length)
      ? params.series
      : [{ name: "x(n)", points: [[0, 1], [1, 2], [2, 1]] }];
    var nMin = Infinity, nMax = -Infinity;
    series.forEach(function (s) {
      (s.points || []).forEach(function (pt) {
        if (pt[0] < nMin) nMin = pt[0];
        if (pt[0] > nMax) nMax = pt[0];
      });
    });
    if (!isFinite(nMin)) { nMin = 0; nMax = 5; }
    var spanN = Math.max(1, nMax - nMin);
    var W = 680, padL = 56, padR = 40, rowH = 152, topPad = 24;
    var H = series.length * rowH + topPad + 16;
    var plotW = W - padL - padR;
    var mapX = function (n) { return padL + ((n - nMin) / spanN) * plotW; };
    var parts = [svgDefs(prefix)];

    series.forEach(function (s, idx) {
      var pts = s.points || [];
      var yMax = 0, yMin = 0;
      pts.forEach(function (p) {
        if (p[1] > yMax) yMax = p[1];
        if (p[1] < yMin) yMin = p[1];
      });
      if (yMax === 0 && yMin === 0) yMax = 1;
      var topY = topPad + idx * rowH + 26;
      var botY = topPad + (idx + 1) * rowH - 28;
      var availH = botY - topY;
      var maxAbs = Math.max(Math.abs(yMax), Math.abs(yMin), 1e-6);
      var zeroY = yMin < 0 ? topY + (yMax / (yMax - yMin)) * availH : botY;
      var scaleY = yMin < 0 ? (availH * 0.82) / (yMax - yMin) : (availH * 0.82) / maxAbs;
      var color = idx % 2 === 0 ? "var(--svg-primary)" : "var(--svg-secondary)";

      parts.push('<text x="16" y="' + (topY - 8) + '" class="svg-label" font-weight="700">' + esc(s.name || "序列") + "</text>");
      // 水平 n 轴与箭头
      parts.push('<line x1="' + (padL - 18) + '" y1="' + zeroY.toFixed(1) + '" x2="' + (W - 14) + '" y2="' + zeroY.toFixed(1) + '" class="svg-axis" marker-end="url(#' + prefix + '-arr)"/>');
      parts.push('<text x="' + (W - 10) + '" y="' + (zeroY + 4).toFixed(1) + '" class="svg-label-mono">n</text>');

      // 检测偶对称并绘对称轴
      if (isEvenSymmetric(pts)) {
        var tau = (pts[0][0] + pts[pts.length - 1][0]) / 2;
        var sx = mapX(tau);
        parts.push('<line x1="' + sx.toFixed(1) + '" y1="' + (topY - 4) + '" x2="' + sx.toFixed(1) + '" y2="' + (botY + 8) + '" stroke="var(--svg-warning)" stroke-width="1.4" stroke-dasharray="5 4"/>');
        parts.push('<text x="' + (sx + 6).toFixed(1) + '" y="' + (topY + 6) + '" class="svg-label-mono" fill="var(--svg-warning)">对称轴 τ=' + fmtNum(tau) + "</text>");
      }

      // 整数刻度与火柴杆
      for (var n = nMin; n <= nMax; n++) {
        var gx = mapX(n);
        parts.push('<line x1="' + gx.toFixed(1) + '" y1="' + (zeroY - 3).toFixed(1) + '" x2="' + gx.toFixed(1) + '" y2="' + (zeroY + 3).toFixed(1) + '" class="svg-axis"/>');
        parts.push('<text x="' + gx.toFixed(1) + '" y="' + (botY + 18).toFixed(1) + '" text-anchor="middle" class="svg-label-mono">' + n + "</text>");
      }
      pts.forEach(function (p) {
        var x = mapX(p[0]);
        var y = zeroY - p[1] * scaleY;
        var labelY = p[1] >= 0 ? y - 9 : y + 16;
        parts.push('<line x1="' + x.toFixed(1) + '" y1="' + zeroY.toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="' + color + '" stroke-width="2.2"/>');
        parts.push('<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4.2" fill="' + color + '"/>');
        parts.push('<text x="' + x.toFixed(1) + '" y="' + labelY.toFixed(1) + '" text-anchor="middle" class="svg-label-mono">' + fmtNum(p[1]) + "</text>");
      });
    });

    return '<svg viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="离散序列波形图">' + parts.join("") + "</svg>";
  }

  DSP._svgRenderers = DSP._svgRenderers || {};
  DSP._svgRenderers.stem_plot = drawStemPlot;
  DSP._svgUtils = { esc: esc, fmtNum: fmtNum, svgDefs: svgDefs, nextPrefix: function () { return "dsp-svg-" + (++uidSeed); } };
})();

// 2. Z 平面极零点与 ROC 分布图 (pole_zero) & 6. s→z 平面映射图 (sz_mapping)
(function () {
  var DSP = (window.DSP = window.DSP || {});
  var U = DSP._svgUtils;

  function groupPoints(pts) {
    var map = {};
    (pts || []).forEach(function (p) {
      var re = Number(p[0]) || 0;
      var im = Number(p[1]) || 0;
      var key = re.toFixed(3) + "," + im.toFixed(3);
      if (!map[key]) map[key] = { re: re, im: im, count: 0 };
      map[key].count++;
    });
    return Object.keys(map).map(function (k) { return map[k]; });
  }

  function drawPoleZero(params, prefix, opts) {
    var p = params || {};
    var poles = p.poles || [];
    var zeros = p.zeros || [];
    var useAlt = opts && opts.useAltRoc && p.altRoc;
    var roc = useAlt ? p.altRoc : (p.roc || null);

    var maxR = 1.25;
    poles.concat(zeros).forEach(function (pt) {
      var r = Math.hypot(Number(pt[0]) || 0, Number(pt[1]) || 0);
      if (r > maxR) maxR = r;
    });
    if (roc && roc.rMin) maxR = Math.max(maxR, Number(roc.rMin));
    if (roc && roc.rMax) maxR = Math.max(maxR, Number(roc.rMax));
    var range = Math.max(1.5, maxR * 1.28);

    var W = 440, H = 380, cx = 220, cy = 182, radPx = 138;
    var scale = radPx / range;
    var mx = function (re) { return cx + re * scale; };
    var my = function (im) { return cy - im * scale; };
    var parts = [U.svgDefs(prefix)];

    // ROC 阴影填充
    if (roc) {
      var rType = String(roc.type || "outside").toLowerCase();
      var rMinPx = Math.max(0, Number(roc.rMin || 0) * scale);
      var rMaxPx = roc.rMax != null ? Number(roc.rMax) * scale : radPx + 24;
      var rocFill = useAlt ? "var(--svg-roc-alt)" : "var(--svg-roc)";
      if (rType === "outside" || rType === "exterior") {
        parts.push('<path d="M ' + (cx - radPx - 24) + " " + (cy - radPx - 14) + " h " + (2 * radPx + 48) + " v " + (2 * radPx + 28) + " h -" + (2 * radPx + 48) + " Z M " + (cx + rMinPx) + " " + cy + " A " + rMinPx + " " + rMinPx + " 0 1 0 " + (cx - rMinPx) + " " + cy + " A " + rMinPx + " " + rMinPx + " 0 1 0 " + (cx + rMinPx) + " " + cy + ' Z" fill="' + rocFill + '" fill-rule="evenodd"/>');
        if (rMinPx > 1) parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + rMinPx.toFixed(1) + '" fill="none" stroke="var(--svg-primary)" stroke-dasharray="4 3" stroke-width="1.3"/>');
      } else if (rType === "inside" || rType === "interior") {
        parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + rMaxPx.toFixed(1) + '" fill="' + rocFill + '" stroke="var(--svg-primary)" stroke-dasharray="4 3" stroke-width="1.3"/>');
      } else if (rType === "ring" || rType === "annulus") {
        parts.push('<path d="M ' + (cx + rMaxPx) + " " + cy + " A " + rMaxPx + " " + rMaxPx + " 0 1 0 " + (cx - rMaxPx) + " " + cy + " A " + rMaxPx + " " + rMaxPx + " 0 1 0 " + (cx + rMaxPx) + " " + cy + " Z M " + (cx + rMinPx) + " " + cy + " A " + rMinPx + " " + rMinPx + " 0 1 0 " + (cx - rMinPx) + " " + cy + " A " + rMinPx + " " + rMinPx + " 0 1 0 " + (cx + rMinPx) + " " + cy + ' Z" fill="' + rocFill + '" fill-rule="evenodd"/>');
        parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + rMinPx.toFixed(1) + '" fill="none" stroke="var(--svg-primary)" stroke-dasharray="4 3" stroke-width="1.2"/>');
        parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + rMaxPx.toFixed(1) + '" fill="none" stroke="var(--svg-primary)" stroke-dasharray="4 3" stroke-width="1.2"/>');
      } else if (rType === "all") {
        parts.push('<rect x="' + (cx - radPx - 20) + '" y="' + (cy - radPx - 12) + '" width="' + (2 * radPx + 40) + '" height="' + (2 * radPx + 24) + '" fill="' + rocFill + '"/>');
      }
    }

    // 坐标轴与单位圆
    parts.push('<line x1="26" y1="' + cy + '" x2="' + (W - 22) + '" y2="' + cy + '" class="svg-axis" marker-end="url(#' + prefix + '-arr)"/>');
    parts.push('<line x1="' + cx + '" y1="' + (H - 36) + '" x2="' + cx + '" y2="20" class="svg-axis" marker-end="url(#' + prefix + '-arr)"/>');
    parts.push('<text x="' + (W - 18) + '" y="' + (cy - 8) + '" text-anchor="end" class="svg-label-mono">Re(z)</text>');
    parts.push('<text x="' + (cx + 8) + '" y="26" class="svg-label-mono">Im(z)</text>');

    var unitR = scale;
    parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + unitR.toFixed(1) + '" fill="none" stroke="var(--svg-axis)" stroke-width="1.5" stroke-dasharray="5 4"/>');
    parts.push('<text x="' + (cx + unitR + 6).toFixed(1) + '" y="' + (cy + 15) + '" class="svg-label-mono">1</text>');
    parts.push('<text x="' + (cx - unitR - 14).toFixed(1) + '" y="' + (cy + 15) + '" class="svg-label-mono">-1</text>');
    parts.push('<text x="' + (cx + 6) + '" y="' + (cy - unitR - 5).toFixed(1) + '" class="svg-label-mono">j</text>');
    parts.push('<text x="' + (cx + 6) + '" y="' + (cy + unitR + 14).toFixed(1) + '" class="svg-label-mono">-j</text>');

    // 零点（空心圆）
    groupPoints(zeros).forEach(function (g, i) {
      var x = mx(g.re), y = my(g.im);
      parts.push('<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="5.5" fill="var(--bg-surface)" stroke="var(--svg-primary)" stroke-width="2.2"/>');
      if (g.count > 1) {
        parts.push('<text x="' + (x + 8).toFixed(1) + '" y="' + (y - 7).toFixed(1) + '" class="svg-label-mono">(' + g.count + ")</text>");
      } else if (p.samplePoints) {
        parts.push('<text x="' + (x + (g.re >= 0 ? 9 : -24)).toFixed(1) + '" y="' + (y + (g.im >= 0 ? -8 : 16)).toFixed(1) + '" class="svg-label-mono">k=' + i + "</text>");
      }
    });

    // 极点（红色叉）
    groupPoints(poles).forEach(function (g) {
      var x = mx(g.re), y = my(g.im);
      parts.push('<path d="M ' + (x - 5.5).toFixed(1) + " " + (y - 5.5).toFixed(1) + " L " + (x + 5.5).toFixed(1) + " " + (y + 5.5).toFixed(1) + " M " + (x + 5.5).toFixed(1) + " " + (y - 5.5).toFixed(1) + " L " + (x - 5.5).toFixed(1) + " " + (y + 5.5).toFixed(1) + '" stroke="var(--svg-danger)" stroke-width="2.4" stroke-linecap="round"/>');
      var txt = "(" + U.fmtNum(g.re) + (Math.abs(g.im) > 1e-4 ? (g.im > 0 ? "+" : "") + U.fmtNum(g.im) + "j" : "") + ")" + (g.count > 1 ? "×" + g.count : "");
      parts.push('<text x="' + (x + 7).toFixed(1) + '" y="' + (y - 8).toFixed(1) + '" class="svg-label-mono" fill="var(--svg-danger)">' + U.esc(txt) + "</text>");
    });

    // 底部 ROC 说明
    var rocLabel = roc && roc.label ? roc.label : (roc ? "ROC: " + roc.type + (roc.rMin != null ? " |z|>" + U.fmtNum(roc.rMin) : "") : "单位圆 |z|=1");
    parts.push('<text x="' + cx + '" y="' + (H - 10) + '" text-anchor="middle" class="svg-label">' + U.esc(rocLabel) + "</text>");
    return '<svg viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="Z 平面极零分布图">' + parts.join("") + "</svg>";
  }

  function drawSzMapping(params, prefix) {
    var method = String((params && params.method) || "BLT").toUpperCase();
    var isIIM = method === "IIM";
    var W = 680, H = 290;
    var sCx = 165, sCy = 148, zCx = 525, zCy = 148, zR = 76;
    var parts = [U.svgDefs(prefix)];

    // 左 s 平面
    if (isIIM) {
      var strips = [
        { y: 40, h: 42, fill: "rgba(217,119,6,0.18)", label: "[π/T, 3π/T]" },
        { y: 82, h: 132, fill: "var(--svg-roc)", label: "主带 [-π/T, π/T]" },
        { y: 214, h: 42, fill: "rgba(217,119,6,0.18)", label: "[-3π/T, -π/T]" }
      ];
      strips.forEach(function (st) {
        parts.push('<rect x="34" y="' + st.y + '" width="' + (sCx - 34) + '" height="' + st.h + '" fill="' + st.fill + '"/>');
        parts.push('<text x="42" y="' + (st.y + st.h / 2 + 4) + '" class="svg-label-mono">' + st.label + "</text>");
      });
      parts.push('<line x1="34" y1="82" x2="' + sCx + '" y2="82" stroke="var(--svg-warning)" stroke-dasharray="4 3"/>');
      parts.push('<line x1="34" y1="214" x2="' + sCx + '" y2="214" stroke="var(--svg-warning)" stroke-dasharray="4 3"/>');
    } else {
      parts.push('<rect x="34" y="40" width="' + (sCx - 34) + '" height="216" fill="var(--svg-roc)"/>');
      parts.push('<text x="46" y="96" class="svg-label">整个左半 s 平面</text>');
      parts.push('<text x="46" y="116" class="svg-label-mono">Re(s) &lt; 0</text>');
      parts.push('<text x="46" y="196" class="svg-label">一一单值映射</text>');
    }
    parts.push('<line x1="28" y1="' + sCy + '" x2="245" y2="' + sCy + '" class="svg-axis" marker-end="url(#' + prefix + '-arr)"/>');
    parts.push('<line x1="' + sCx + '" y1="264" x2="' + sCx + '" y2="28" class="svg-axis" marker-end="url(#' + prefix + '-arr)"/>');
    parts.push('<text x="242" y="' + (sCy - 8) + '" text-anchor="end" class="svg-label-mono">σ</text>');
    parts.push('<text x="' + (sCx + 8) + '" y="36" class="svg-label-mono">jΩ</text>');
    parts.push('<text x="138" y="24" text-anchor="middle" class="svg-label" font-weight="700">s 平面（模拟）</text>');

    // 中央映射箭头
    parts.push('<line x1="262" y1="' + sCy + '" x2="404" y2="' + sCy + '" stroke="var(--svg-primary)" stroke-width="2.6" marker-end="url(#' + prefix + '-arr-p)"/>');
    parts.push('<text x="334" y="128" text-anchor="middle" class="svg-label-mono" font-weight="700">' + (isIIM ? "z = e^(sT)" : "s = (2/T)(1-z⁻¹)/(1+z⁻¹)") + "</text>");
    parts.push('<text x="334" y="172" text-anchor="middle" class="svg-label" fill="' + (isIIM ? "var(--svg-danger)" : "var(--svg-secondary)") + '">' + (isIIM ? "多值折叠 → 频谱混叠" : "单值映射 → 无混叠(有畸变)") + "</text>");

    // 右 z 平面
    parts.push('<circle cx="' + zCx + '" cy="' + zCy + '" r="' + zR + '" fill="var(--svg-roc)" stroke="var(--svg-primary)" stroke-width="2"/>');
    parts.push('<line x1="422" y1="' + zCy + '" x2="646" y2="' + zCy + '" class="svg-axis" marker-end="url(#' + prefix + '-arr)"/>');
    parts.push('<line x1="' + zCx + '" y1="264" x2="' + zCx + '" y2="28" class="svg-axis" marker-end="url(#' + prefix + '-arr)"/>');
    parts.push('<text x="642" y="' + (zCy - 8) + '" text-anchor="end" class="svg-label-mono">Re(z)</text>');
    parts.push('<text x="' + (zCx + 8) + '" y="36" class="svg-label-mono">Im(z)</text>');
    parts.push('<text x="' + (zCx + zR + 6) + '" y="' + (zCy + 14) + '" class="svg-label-mono">ω=0</text>');
    parts.push('<text x="' + (zCx - zR - 42) + '" y="' + (zCy + 14) + '" class="svg-label-mono">ω=±π</text>');
    parts.push('<text x="' + zCx + '" y="24" text-anchor="middle" class="svg-label" font-weight="700">z 平面（数字）</text>');

    return '<svg viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="s平面到z平面映射图">' + parts.join("") + "</svg>";
  }

  DSP._svgRenderers.pole_zero = drawPoleZero;
  DSP._svgRenderers.sz_mapping = drawSzMapping;
})();

// 3. IIR 信号流图 (signal_flow_iir: direct1 / direct2 / cascade，绝无并联型)
// 4. FIR 信号流图 (signal_flow_fir: 横向直接型 & 偶对称折叠型)
(function () {
  var DSP = (window.DSP = window.DSP || {});
  var U = DSP._svgUtils;

  function adderSvg(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="10" fill="var(--bg-surface)" stroke="var(--svg-axis)" stroke-width="1.5"/>' +
      '<text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" class="svg-label-mono">+</text>';
  }

  function delayBoxSvg(x, y) {
    return '<rect x="' + (x - 18) + '" y="' + (y - 12) + '" width="36" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--svg-primary)" stroke-width="1.4"/>' +
      '<text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" class="svg-label-mono">z⁻¹</text>';
  }

  function signedStr(v) {
    var n = Number(v);
    if (!isFinite(n)) return String(v);
    if (Math.abs(n) < 1e-9) return "0";
    return (n > 0 ? "+" : "") + U.fmtNum(n);
  }

  function drawDirect2Block(sec, ox, oy, prefix, labelText) {
    var b = sec.b || [1];
    var a = sec.a || [1];
    var order = Math.max(b.length - 1, a.length - 1, 1);
    var rowGap = 62;
    var leftX = ox + 46, midX = ox + 136, rightX = ox + 226;
    var parts = [];
    if (labelText) {
      parts.push('<text x="' + midX + '" y="' + (oy - 22) + '" text-anchor="middle" class="svg-label" font-weight="700">' + U.esc(labelText) + "</text>");
    }
    // 顶部主干: 输入 -> 加法器 -> 中央节点 -> b0 -> 输出加法器
    parts.push('<line x1="' + ox + '" y1="' + oy + '" x2="' + (leftX - 11) + '" y2="' + oy + '" class="svg-axis" marker-end="url(#' + prefix + '-arr)"/>');
    parts.push(adderSvg(leftX, oy));
    parts.push('<line x1="' + (leftX + 10) + '" y1="' + oy + '" x2="' + midX + '" y2="' + oy + '" class="svg-axis" marker-end="url(#' + prefix + '-arr)"/>');
    parts.push('<circle cx="' + midX + '" cy="' + oy + '" r="3.2" fill="var(--svg-primary)"/>');
    parts.push('<line x1="' + midX + '" y1="' + oy + '" x2="' + (rightX - 11) + '" y2="' + oy + '" class="svg-primary" stroke-width="1.6" marker-end="url(#' + prefix + '-arr-p)"/>');
    parts.push('<text x="' + ((midX + rightX) / 2) + '" y="' + (oy - 8) + '" text-anchor="middle" class="svg-label-mono">' + U.fmtNum(b[0] != null ? b[0] : 1) + "</text>");
    parts.push(adderSvg(rightX, oy));

    // 中央共用 z^-1 延时链 + 左反馈 (-a_k) + 右前馈 (b_k)
    for (var k = 1; k <= order; k++) {
      var yPrev = oy + (k - 1) * rowGap;
      var yCur = oy + k * rowGap;
      var yMid = (yPrev + yCur) / 2;
      parts.push('<line x1="' + midX + '" y1="' + yPrev + '" x2="' + midX + '" y2="' + (yMid - 12) + '" class="svg-axis"/>');
      parts.push(delayBoxSvg(midX, yMid));
      parts.push('<line x1="' + midX + '" y1="' + (yMid + 12) + '" x2="' + midX + '" y2="' + yCur + '" class="svg-axis" marker-end="url(#' + prefix + '-arr)"/>');
      parts.push('<circle cx="' + midX + '" cy="' + yCur + '" r="3" fill="var(--svg-primary)"/>');

      // 左侧反馈 -a[k]
      var ak = a[k] != null ? -Number(a[k]) : 0;
      if (Math.abs(ak) > 1e-9) {
        parts.push('<line x1="' + midX + '" y1="' + yCur + '" x2="' + leftX + '" y2="' + yCur + '" class="svg-danger" stroke-width="1.6" marker-end="url(#' + prefix + '-arr-d)"/>');
        parts.push('<line x1="' + leftX + '" y1="' + yCur + '" x2="' + leftX + '" y2="' + (oy + 11) + '" class="svg-danger" stroke-width="1.4" marker-end="url(#' + prefix + '-arr-d)"/>');
        parts.push('<text x="' + ((leftX + midX) / 2) + '" y="' + (yCur - 8) + '" text-anchor="middle" class="svg-label-mono" fill="var(--svg-danger)">' + signedStr(ak) + "</text>");
      }

      // 右侧前馈 b[k]
      var bk = b[k] != null ? Number(b[k]) : 0;
      if (Math.abs(bk) > 1e-9) {
        parts.push('<line x1="' + midX + '" y1="' + yCur + '" x2="' + rightX + '" y2="' + yCur + '" class="svg-primary" stroke-width="1.6" marker-end="url(#' + prefix + '-arr-p)"/>');
        parts.push('<line x1="' + rightX + '" y1="' + yCur + '" x2="' + rightX + '" y2="' + (oy + 11) + '" class="svg-primary" stroke-width="1.4" marker-end="url(#' + prefix + '-arr-p)"/>');
        parts.push('<text x="' + ((midX + rightX) / 2) + '" y="' + (yCur - 8) + '" text-anchor="middle" class="svg-label-mono">' + signedStr(bk) + "</text>");
      }
    }
    return { svg: parts.join(""), outX: rightX + 10, height: order * rowGap + 68 };
  }

  function drawSignalFlowIir(params, prefix, opts) {
    var p = params || {};
    var useD2 = opts && opts.useDirect2 && p.direct2Section;
    var active = useD2 ? p.direct2Section : p;
    var form = String(active.form || "direct2").toLowerCase();
    var sections = (Array.isArray(active.sections) && active.sections.length) ? active.sections : [{ b: [1, 0.5], a: [1, -0.5] }];
    var parts = [U.svgDefs(prefix)];

    if (form === "direct1") {
      // 直接 I 型：左全零前馈延时链 + 中央汇合加法器 + 右全极反馈延时链
      var sec = sections[0];
      var b = sec.b || [1], a = sec.a || [1];
      var ord = Math.max(b.length - 1, a.length - 1, 1);
      var W = 520, H = ord * 62 + 94, oy = 48, xIn = 84, xMid = 260, xOut = 436;
      parts.push('<text x="26" y="' + (oy + 4) + '" class="svg-label-mono">x(n)</text>');
      parts.push('<line x1="52" y1="' + oy + '" x2="' + xIn + '" y2="' + oy + '" class="svg-axis"/>');
      parts.push('<line x1="' + xIn + '" y1="' + oy + '" x2="' + (xMid - 11) + '" y2="' + oy + '" class="svg-primary" stroke-width="1.6" marker-end="url(#' + prefix + '-arr-p)"/>');
      parts.push('<text x="' + ((xIn + xMid) / 2) + '" y="' + (oy - 8) + '" text-anchor="middle" class="svg-label-mono">' + U.fmtNum(b[0] != null ? b[0] : 1) + "</text>");
      parts.push(adderSvg(xMid, oy));
      parts.push('<line x1="' + (xMid + 10) + '" y1="' + oy + '" x2="' + (W - 44) + '" y2="' + oy + '" class="svg-axis" marker-end="url(#' + prefix + '-arr)"/>');
      parts.push('<text x="' + (W - 38) + '" y="' + (oy + 4) + '" class="svg-label-mono">y(n)</text>');
      for (var k = 1; k <= ord; k++) {
        var yp = oy + (k - 1) * 62, yc = oy + k * 62, ym = (yp + yc) / 2;
        if (k < b.length) {
          parts.push('<line x1="' + xIn + '" y1="' + yp + '" x2="' + xIn + '" y2="' + (ym - 12) + '" class="svg-axis"/>' + delayBoxSvg(xIn, ym) + '<line x1="' + xIn + '" y1="' + (ym + 12) + '" x2="' + xIn + '" y2="' + yc + '" class="svg-axis"/>');
          if (Math.abs(b[k]) > 1e-9) {
            parts.push('<line x1="' + xIn + '" y1="' + yc + '" x2="' + xMid + '" y2="' + yc + '" class="svg-primary" stroke-width="1.5" marker-end="url(#' + prefix + '-arr-p)"/>');
            parts.push('<line x1="' + xMid + '" y1="' + yc + '" x2="' + xMid + '" y2="' + (oy + 11) + '" class="svg-primary" stroke-width="1.3"/>');
            parts.push('<text x="' + ((xIn + xMid) / 2) + '" y="' + (yc - 8) + '" text-anchor="middle" class="svg-label-mono">' + signedStr(b[k]) + "</text>");
          }
        }
        if (k < a.length) {
          parts.push('<line x1="' + xOut + '" y1="' + yp + '" x2="' + xOut + '" y2="' + (ym - 12) + '" class="svg-axis"/>' + delayBoxSvg(xOut, ym) + '<line x1="' + xOut + '" y1="' + (ym + 12) + '" x2="' + xOut + '" y2="' + yc + '" class="svg-axis"/>');
          var ak = -Number(a[k]);
          if (Math.abs(ak) > 1e-9) {
            parts.push('<line x1="' + xOut + '" y1="' + yc + '" x2="' + (xMid + 4) + '" y2="' + yc + '" class="svg-danger" stroke-width="1.5" marker-end="url(#' + prefix + '-arr-d)"/>');
            parts.push('<line x1="' + (xMid + 4) + '" y1="' + yc + '" x2="' + (xMid + 4) + '" y2="' + (oy + 11) + '" class="svg-danger" stroke-width="1.3"/>');
            parts.push('<text x="' + ((xOut + xMid) / 2) + '" y="' + (yc - 8) + '" text-anchor="middle" class="svg-label-mono" fill="var(--svg-danger)">' + signedStr(ak) + "</text>");
          }
        }
      }
      return '<svg viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="IIR 直接 I 型结构图">' + parts.join("") + "</svg>";
    }

    // direct2 或 cascade（严格不含并联型）
    var blockW = 266, oy2 = 54, curX = 62, maxH = 160;
    parts.push('<text x="16" y="' + (oy2 + 4) + '" class="svg-label-mono">x(n)</text>');
    sections.forEach(function (sec, idx) {
      var lbl = sections.length > 1 ? "H" + (idx + 1) + "(z) 典范节" : "直接 II 型（典范型）";
      var res = drawDirect2Block(sec, curX, oy2, prefix, lbl);
      parts.push(res.svg);
      if (res.height > maxH) maxH = res.height;
      curX = res.outX + 18;
      if (idx < sections.length - 1) {
        parts.push('<line x1="' + res.outX + '" y1="' + oy2 + '" x2="' + curX + '" y2="' + oy2 + '" class="svg-axis"/>');
      }
    });
    var endX = curX + 26;
    parts.push('<line x1="' + (curX - 18) + '" y1="' + oy2 + '" x2="' + (endX - 4) + '" y2="' + oy2 + '" class="svg-axis" marker-end="url(#' + prefix + '-arr)"/>');
    parts.push('<text x="' + (endX + 2) + '" y="' + (oy2 + 4) + '" class="svg-label-mono">y(n)</text>');
    var totalW = Math.max(380, endX + 52);
    var totalH = maxH + 30;
    return '<svg viewBox="0 0 ' + totalW + " " + totalH + '" width="' + totalW + '" height="' + totalH + '" role="img" aria-label="IIR 信号流图">' + parts.join("") + "</svg>";
  }

  DSP._svgRenderers.signal_flow_iir = drawSignalFlowIir;
})();

// 4. FIR 信号流图 (signal_flow_fir) & 5. 基-2 8 点 FFT 蝶形流图 (fft_butterfly)
(function () {
  var DSP = (window.DSP = window.DSP || {});
  var U = DSP._svgUtils;

  function isArrEvenSym(h) {
    if (!Array.isArray(h) || h.length < 3) return false;
    for (var i = 0; i < Math.floor(h.length / 2); i++) {
      if (Math.abs(Number(h[i]) - Number(h[h.length - 1 - i])) > 1e-5) return false;
    }
    return true;
  }

  function drawSignalFlowFir(params, prefix, opts) {
    var p = params || {};
    var useAlt = opts && opts.useAlt && p.altExample && Array.isArray(p.altExample.h);
    var h = useAlt ? p.altExample.h : (Array.isArray(p.h) && p.h.length ? p.h : [1, 2, 1]);
    var folded = opts && opts.folded && isArrEvenSym(h);
    var zeroHi = !useAlt && p.highlightZeroIndex != null ? p.highlightZeroIndex : -1;
    var parts = [U.svgDefs(prefix)];

    if (folded) {
      // 线性相位 FIR 偶对称折叠型（乘法次数减半）
      var N = h.length, half = Math.ceil(N / 2), stepX = 110;
      var W = Math.max(460, half * stepX + 150), H = 220, topY = 48, botY = 116, sumY = 178;
      parts.push('<text x="16" y="' + (topY + 4) + '" class="svg-label-mono">x(n)</text>');
      parts.push('<line x1="48" y1="' + topY + '" x2="78" y2="' + topY + '" class="svg-axis" marker-end="url(#' + prefix + '-arr)"/>');
      for (var k = 0; k < half; k++) {
        var x = 82 + k * stepX;
        var isCenter = (N % 2 === 1 && k === half - 1);
        parts.push('<circle cx="' + x + '" cy="' + topY + '" r="3.2" fill="var(--svg-primary)"/>');
        if (k < half - 1) {
          parts.push('<line x1="' + x + '" y1="' + topY + '" x2="' + (x + stepX) + '" y2="' + topY + '" class="svg-axis"/>');
          parts.push('<rect x="' + (x + stepX / 2 - 16) + '" y="' + (topY - 11) + '" width="32" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--svg-primary)"/>');
          parts.push('<text x="' + (x + stepX / 2) + '" y="' + (topY + 4) + '" text-anchor="middle" class="svg-label-mono">z⁻¹</text>');
          // 回折下支路延时
          parts.push('<line x1="' + (x + stepX) + '" y1="' + botY + '" x2="' + x + '" y2="' + botY + '" class="svg-axis"/>');
          parts.push('<rect x="' + (x + stepX / 2 - 16) + '" y="' + (botY - 11) + '" width="32" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--svg-secondary)"/>');
          parts.push('<text x="' + (x + stepX / 2) + '" y="' + (botY + 4) + '" text-anchor="middle" class="svg-label-mono">z⁻¹</text>');
        } else {
          // 最右侧转折到下支路
          parts.push('<path d="M ' + x + " " + topY + " L " + (x + 28) + " " + topY + " L " + (x + 28) + " " + botY + " L " + x + " " + botY + '" class="svg-axis"/>');
        }
        // 纵向合并抽头 -> 共乘 h(k) -> 底部汇总
        parts.push('<line x1="' + x + '" y1="' + topY + '" x2="' + x + '" y2="' + (sumY - 12) + '" class="svg-primary" stroke-width="1.5" marker-end="url(#' + prefix + '-arr-p)"/>');
        if (!isCenter) {
          parts.push('<circle cx="' + x + '" cy="' + botY + '" r="8" fill="var(--bg-surface)" stroke="var(--svg-axis)"/>');
          parts.push('<text x="' + x + '" y="' + (botY + 4) + '" text-anchor="middle" class="svg-label-mono">+</text>');
        }
        parts.push('<text x="' + (x + 12) + '" y="' + (sumY - 26) + '" class="svg-label-mono">h(' + k + ')=' + U.fmtNum(h[k]) + "</text>");
        parts.push('<circle cx="' + x + '" cy="' + sumY + '" r="9" fill="var(--bg-surface)" stroke="var(--svg-axis)"/>');
        parts.push('<text x="' + x + '" y="' + (sumY + 4) + '" text-anchor="middle" class="svg-label-mono">+</text>');
        if (k < half - 1) parts.push('<line x1="' + (x + 9) + '" y1="' + sumY + '" x2="' + (x + stepX - 9) + '" y2="' + sumY + '" class="svg-axis" marker-end="url(#' + prefix + '-arr)"/>');
      }
      var lastX = 82 + (half - 1) * stepX;
      parts.push('<line x1="' + (lastX + 9) + '" y1="' + sumY + '" x2="' + (lastX + 58) + '" y2="' + sumY + '" class="svg-axis" marker-end="url(#' + prefix + '-arr)"/>');
      parts.push('<text x="' + (lastX + 64) + '" y="' + (sumY + 4) + '" class="svg-label-mono">y(n)</text>');
      return '<svg viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="FIR 线性相位对称折叠结构图">' + parts.join("") + "</svg>";
    }

    // 标准横向直接型 FIR 结构
    var step = 96;
    var W2 = Math.max(460, h.length * step + 110), H2 = 185, yTop = 44, ySum = 140;
    parts.push('<text x="14" y="' + (yTop + 4) + '" class="svg-label-mono">x(n)</text>');
    parts.push('<line x1="46" y1="' + yTop + '" x2="74" y2="' + yTop + '" class="svg-axis" marker-end="url(#' + prefix + '-arr)"/>');
    for (var i = 0; i < h.length; i++) {
      var xi = 78 + i * step;
      var val = Number(h[i]);
      var isZero = Math.abs(val) < 1e-9;
      parts.push('<circle cx="' + xi + '" cy="' + yTop + '" r="3.2" fill="var(--svg-primary)"/>');
      if (i < h.length - 1) {
        parts.push('<line x1="' + xi + '" y1="' + yTop + '" x2="' + (xi + step) + '" y2="' + yTop + '" class="svg-axis"/>');
        parts.push('<rect x="' + (xi + step / 2 - 16) + '" y="' + (yTop - 11) + '" width="32" height="22" rx="4" fill="var(--bg-subtle)" stroke="var(--svg-primary)"/>');
        parts.push('<text x="' + (xi + step / 2) + '" y="' + (yTop + 4) + '" text-anchor="middle" class="svg-label-mono">z⁻¹</text>');
      }
      if (isZero) {
        parts.push('<line x1="' + xi + '" y1="' + (yTop + 4) + '" x2="' + xi + '" y2="' + (ySum - 12) + '" stroke="var(--svg-warning)" stroke-width="1.6" stroke-dasharray="4 4"/>');
        parts.push('<text x="' + xi + '" y="' + ((yTop + ySum) / 2) + '" text-anchor="middle" class="svg-label-mono" fill="var(--svg-warning)">' + (i === zeroHi ? "缺项补0" : "0") + "</text>");
      } else {
        var col = val < 0 ? "var(--svg-danger)" : "var(--svg-primary)";
        var mk = val < 0 ? prefix + "-arr-d" : prefix + "-arr-p";
        parts.push('<line x1="' + xi + '" y1="' + (yTop + 4) + '" x2="' + xi + '" y2="' + (ySum - 11) + '" stroke="' + col + '" stroke-width="1.7" marker-end="url(#' + mk + ')"/>');
        parts.push('<text x="' + (xi + 8) + '" y="' + ((yTop + ySum) / 2 + 4) + '" class="svg-label-mono" fill="' + col + '">' + U.fmtNum(val) + "</text>");
      }
      parts.push('<circle cx="' + xi + '" cy="' + ySum + '" r="9" fill="var(--bg-surface)" stroke="var(--svg-axis)"/>');
      parts.push('<text x="' + xi + '" y="' + (ySum + 4) + '" text-anchor="middle" class="svg-label-mono">+</text>');
      if (i < h.length - 1) parts.push('<line x1="' + (xi + 9) + '" y1="' + ySum + '" x2="' + (xi + step - 9) + '" y2="' + ySum + '" class="svg-axis" marker-end="url(#' + prefix + '-arr)"/>');
    }
    var ex = 78 + (h.length - 1) * step;
    parts.push('<line x1="' + (ex + 9) + '" y1="' + ySum + '" x2="' + (ex + 54) + '" y2="' + ySum + '" class="svg-axis" marker-end="url(#' + prefix + '-arr)"/>');
    parts.push('<text x="' + (ex + 58) + '" y="' + (ySum + 4) + '" class="svg-label-mono">y(n)</text>');
    return '<svg viewBox="0 0 ' + W2 + " " + H2 + '" width="' + W2 + '" height="' + H2 + '" role="img" aria-label="FIR 横向直接型结构图">' + parts.join("") + "</svg>";
  }

  function bitReverse(n, bits) {
    var r = 0;
    for (var i = 0; i < bits; i++) { r = (r << 1) | (n & 1); n >>= 1; }
    return r;
  }

  function drawFftButterfly(params, prefix, opts) {
    var p = params || {};
    var N = p.N === 4 ? 4 : 8;
    var stagesCount = Math.round(Math.log2(N));
    var mode = (opts && opts.mode) || String(p.mode || "DIT").toUpperCase();
    var isDIT = mode !== "DIF";
    var W = 720, rowGap = 44, topY = 56, H = topY + (N - 1) * rowGap + 44;
    var colXs = [];
    for (var c = 0; c <= stagesCount; c++) colXs.push(96 + c * ((W - 192) / stagesCount));
    var parts = [U.svgDefs(prefix)];

    for (var s = 0; s < stagesCount; s++) {
      var span = isDIT ? (1 << s) : (1 << (stagesCount - 1 - s));
      var midX = (colXs[s] + colXs[s + 1]) / 2;
      parts.push('<text x="' + midX + '" y="24" text-anchor="middle" class="svg-label" font-weight="700">第 ' + (s + 1) + " 级（跨距 " + span + "）</text>");
      var groupSize = span * 2;
      for (var g = 0; g < N; g += groupSize) {
        for (var j = 0; j < span; j++) {
          var iTop = g + j, iBot = g + j + span;
          var y1 = topY + iTop * rowGap, y2 = topY + iBot * rowGap;
          var x1 = colXs[s], x2 = colXs[s + 1];
          var rExp = j * (N / groupSize);
          // 水平直通线与交叉蝶形线
          parts.push('<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y1 + '" class="svg-axis"/>');
          parts.push('<line x1="' + x1 + '" y1="' + y2 + '" x2="' + x2 + '" y2="' + y2 + '" class="svg-axis"/>');
          parts.push('<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="svg-primary" stroke-width="1.3" stroke-opacity="0.78"/>');
          parts.push('<line x1="' + x1 + '" y1="' + y2 + '" x2="' + x2 + '" y2="' + y1 + '" class="svg-secondary" stroke-width="1.3" stroke-opacity="0.78"/>');
          // 18%/82% 防遮挡标注 W_N^r 与 -1
          var wX = isDIT ? x1 + (x2 - x1) * 0.22 : x1 + (x2 - x1) * 0.78;
          parts.push('<text x="' + wX.toFixed(1) + '" y="' + (y2 + 13) + '" text-anchor="middle" class="svg-label-mono" fill="var(--svg-primary)">W' + N + "^" + rExp + "</text>");
          parts.push('<text x="' + (x2 - 14) + '" y="' + (y2 - 5) + '" text-anchor="end" class="svg-label-mono" fill="var(--svg-danger)">-1</text>');
        }
      }
    }

    // 绘制全部节点与输入/输出标签
    for (var row = 0; row < N; row++) {
      var yr = topY + row * rowGap;
      var inIdx = isDIT ? bitReverse(row, stagesCount) : row;
      var outIdx = isDIT ? row : bitReverse(row, stagesCount);
      parts.push('<text x="' + (colXs[0] - 14) + '" y="' + (yr + 4) + '" text-anchor="end" class="svg-label-mono">x(' + inIdx + ")</text>");
      parts.push('<text x="' + (colXs[stagesCount] + 14) + '" y="' + (yr + 4) + '" text-anchor="start" class="svg-label-mono">X(' + outIdx + ")</text>");
      for (var cc = 0; cc <= stagesCount; cc++) {
        parts.push('<circle cx="' + colXs[cc] + '" cy="' + yr + '" r="3.6" fill="var(--bg-surface)" stroke="var(--svg-primary)" stroke-width="1.8"/>');
      }
    }
    return '<svg viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="基-2 FFT 蝶形流图">' + parts.join("") + "</svg>";
  }

  DSP._svgRenderers.signal_flow_fir = drawSignalFlowFir;
  DSP._svgRenderers.fft_butterfly = drawFftButterfly;
})();

// 统一对外渲染入口、卡片交互切换（DIT/DIF、级联/直接II、对称折叠、双ROC）与灯箱放大
(function () {
  var DSP = (window.DSP = window.DSP || {});
  var U = DSP._svgUtils;
  var specRegistry = {};
  var regId = 0;

  function renderSvg(diagramSpec, opts) {
    if (!diagramSpec || !diagramSpec.type) return "";
    var fn = DSP._svgRenderers[diagramSpec.type];
    if (typeof fn !== "function") {
      return '<div class="muted">暂不支持的图形类型：' + U.esc(diagramSpec.type) + "</div>";
    }
    try {
      return fn(diagramSpec.params || {}, U.nextPrefix(), opts || {});
    } catch (e) {
      return '<div class="muted">图形渲染已降级：' + U.esc(diagramSpec.title || "") + "</div>";
    }
  }

  function buildToolbarButtons(spec, id) {
    var p = (spec && spec.params) || {};
    var btns = [];
    if (spec.type === "fft_butterfly") {
      btns.push('<button type="button" class="btn btn-sm" data-svg-toggle="fftMode" data-svg-id="' + id + '">切换 DIT / DIF</button>');
    }
    if (spec.type === "pole_zero" && p.altRoc) {
      btns.push('<button type="button" class="btn btn-sm" data-svg-toggle="altRoc" data-svg-id="' + id + '">切换 ROC 区域</button>');
    }
    if (spec.type === "signal_flow_iir" && p.direct2Section) {
      btns.push('<button type="button" class="btn btn-sm" data-svg-toggle="direct2" data-svg-id="' + id + '">切换级联 / 直接II型</button>');
    }
    if (spec.type === "signal_flow_fir") {
      if (p.altExample && Array.isArray(p.altExample.h)) {
        btns.push('<button type="button" class="btn btn-sm" data-svg-toggle="firAlt" data-svg-id="' + id + '">切换对照例题</button>');
      }
      if (Array.isArray(p.h) && p.h.length >= 3) {
        var sym = true;
        for (var i = 0; i < Math.floor(p.h.length / 2); i++) {
          if (Math.abs(Number(p.h[i]) - Number(p.h[p.h.length - 1 - i])) > 1e-5) sym = false;
        }
        if (sym) btns.push('<button type="button" class="btn btn-sm" data-svg-toggle="firFold" data-svg-id="' + id + '">切换对称折叠型</button>');
      }
    }
    btns.push('<button type="button" class="btn btn-sm" data-svg-zoom="' + id + '">🔍 放大</button>');
    return btns.join("");
  }

  function renderCard(diagramSpec) {
    if (!diagramSpec) return "";
    var id = "svgcard-" + (++regId);
    specRegistry[id] = { spec: diagramSpec, opts: { mode: (diagramSpec.params && diagramSpec.params.mode) || "DIT" } };
    var svgHtml = renderSvg(diagramSpec, specRegistry[id].opts);
    return (
      '<div class="svg-card" data-svg-card="' + id + '">' +
      '<div class="svg-card-head">' +
      '<span>📐 ' + U.esc(diagramSpec.title || "工程示意图") + "</span>" +
      '<div class="svg-toolbar">' + buildToolbarButtons(diagramSpec, id) + "</div>" +
      "</div>" +
      '<div class="svg-scroll-wrap" data-svg-body="' + id + '">' + svgHtml + "</div>" +
      "</div>"
    );
  }

  function openLightbox(id) {
    var entry = specRegistry[id];
    if (!entry) return;
    var modal = document.getElementById("svg-lightbox");
    var titleEl = document.getElementById("lightbox-title");
    var bodyEl = document.getElementById("lightbox-body");
    if (!modal || !bodyEl) return;
    if (titleEl) titleEl.textContent = entry.spec.title || "图形放大查看";
    bodyEl.innerHTML = renderSvg(entry.spec, entry.opts);
    modal.classList.remove("hidden");
  }

  function handleCardClick(ev) {
    var zoomBtn = ev.target.closest("[data-svg-zoom]");
    if (zoomBtn) {
      openLightbox(zoomBtn.getAttribute("data-svg-zoom"));
      return;
    }
    var toggleBtn = ev.target.closest("[data-svg-toggle]");
    if (!toggleBtn) return;
    var id = toggleBtn.getAttribute("data-svg-id");
    var kind = toggleBtn.getAttribute("data-svg-toggle");
    var entry = specRegistry[id];
    if (!entry) return;
    if (kind === "fftMode") entry.opts.mode = entry.opts.mode === "DIF" ? "DIT" : "DIF";
    if (kind === "altRoc") entry.opts.useAltRoc = !entry.opts.useAltRoc;
    if (kind === "direct2") entry.opts.useDirect2 = !entry.opts.useDirect2;
    if (kind === "firAlt") entry.opts.useAlt = !entry.opts.useAlt;
    if (kind === "firFold") entry.opts.folded = !entry.opts.folded;
    var body = document.querySelector('[data-svg-body="' + id + '"]');
    if (body) body.innerHTML = renderSvg(entry.spec, entry.opts);
  }

  function resetRegistry() {
    specRegistry = {};
  }

  DSP.svg = {
    supportedTypes: ["stem_plot", "pole_zero", "signal_flow_iir", "signal_flow_fir", "fft_butterfly", "sz_mapping"],
    renderSvg: renderSvg,
    renderCard: renderCard,
    openLightbox: openLightbox,
    handleCardClick: handleCardClick,
    resetRegistry: resetRegistry
  };
})();
