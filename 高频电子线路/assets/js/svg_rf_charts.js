// 第 4 章丙类功放导通角脉冲 SVG-3 + 第 2 章 LC 并联谐振阻抗/相频 SVG-4
(function () {
  function mountClassCWaveLab(containerEl) {
    if (!containerEl) return;
    let thetaDeg = 70;
    let stateMode = "critical"; // under | critical | over

    containerEl.innerHTML = `
      <div class="lab-panel">
        <div class="card-head">
          <h4 class="card-title">📈 第 4 章丙类功放导通角 $\\theta_c$ 与余弦电流脉冲动态实验室</h4>
          <a href="#/cosine-table" class="btn btn-sm">📊 前往完整查表器</a>
        </div>
        <div class="lab-controls">
          <div class="lab-slider-group">
            <label for="cc-theta"><strong>导通角 $\\theta_c$：</strong></label>
            <input type="range" id="cc-theta" min="30" max="120" step="1" value="${thetaDeg}" />
            <span id="cc-theta-val" class="mono"></span>
          </div>
          <div class="chip-list">
            <button type="button" class="btn btn-sm" data-cc-deg="70">70° 最佳下限</button>
            <button type="button" class="btn btn-sm" data-cc-deg="75">75°</button>
            <button type="button" class="btn btn-sm" data-cc-deg="80">80° 最佳上限</button>
            <button type="button" class="btn btn-sm" data-cc-deg="90">90° 乙类</button>
          </div>
          <div class="chip-list">
            <button type="button" class="btn btn-sm" data-cc-mode="under">欠压态</button>
            <button type="button" class="btn btn-sm active" data-cc-mode="critical">临界态（最佳）</button>
            <button type="button" class="btn btn-sm" data-cc-mode="over">过压态（顶部凹陷）</button>
          </div>
        </div>
        <div class="svg-dual">
          <div class="svg-box">
            <svg id="cc-svg-pulse" viewBox="0 0 380 220" aria-label="丙类功放集电极电流脉冲波形"></svg>
            <div class="svg-caption">左：集电极余弦电流脉冲 $i_c(\\omega t)$ 与直流/基波分解线</div>
          </div>
          <div class="svg-box">
            <svg id="cc-svg-dyn" viewBox="0 0 340 220" aria-label="高频功放理想折线化动态特性"></svg>
            <div class="svg-caption">右：理想折线化输出特性（口径 K2：$R_p\\uparrow, U_{bm}\\uparrow, V_{BB}\\uparrow$ 走向过压；$V_{CC}\\uparrow$ 反向）</div>
          </div>
        </div>
        <div id="cc-readout" class="readout-bar"></div>
      </div>
    `;

    const slider = containerEl.querySelector("#cc-theta");
    const valEl = containerEl.querySelector("#cc-theta-val");
    const pulseSvg = containerEl.querySelector("#cc-svg-pulse");
    const dynSvg = containerEl.querySelector("#cc-svg-dyn");
    const readoutEl = containerEl.querySelector("#cc-readout");

    function lookupRow(deg) {
      const rows = (window.HF_DATA && window.HF_DATA.cosineTable && window.HF_DATA.cosineTable.rows) || [];
      const hit = rows.find((r) => r.thetaDeg === deg);
      if (hit) return hit;
      const rad = (deg * Math.PI) / 180;
      const c = Math.cos(rad), s = Math.sin(rad);
      const a0 = (s - rad * c) / (Math.PI * (1 - c));
      const a1 = (rad - s * c) / (Math.PI * (1 - c));
      return { thetaDeg: deg, cosTheta: Number(c.toFixed(3)), alpha0: Number(a0.toFixed(3)), alpha1: Number(a1.toFixed(3)), g1: Number((a1 / a0).toFixed(2)) };
    }

    function update() {
      const row = lookupRow(thetaDeg);
      valEl.textContent = `${thetaDeg}° ${thetaDeg >= 70 && thetaDeg <= 80 ? "(最佳导通角)" : ""}`;
      containerEl.querySelectorAll("[data-cc-mode]").forEach((b) => b.classList.toggle("active", b.dataset.ccMode === stateMode));

      const radLim = (thetaDeg * Math.PI) / 180;
      const cosLim = Math.cos(radLim);
      const cx = 190, baseY = 180, wHalf = 155, ampH = 135;
      const pts = [];
      for (let d = -180; d <= 180; d += 3) {
        const x = cx + (d / 180) * wHalf;
        const rad = (d * Math.PI) / 180;
        let norm = 0;
        if (Math.abs(d) < thetaDeg) {
          norm = (Math.cos(rad) - cosLim) / (1 - cosLim);
          if (stateMode === "over" && norm > 0.72) {
            norm = 0.72 - 0.38 * (norm - 0.72) / 0.28;
          } else if (stateMode === "under") {
            norm *= 0.82;
          }
        }
        pts.push(`${x.toFixed(1)},${(baseY - norm * ampH).toFixed(1)}`);
      }
      const fillPts = `${(cx - wHalf).toFixed(1)},${baseY} ` + pts.join(" ") + ` ${(cx + wHalf).toFixed(1)},${baseY}`;
      const yA0 = baseY - row.alpha0 * ampH;
      const yA1 = baseY - row.alpha1 * ampH;
      const xLeft = cx - (thetaDeg / 180) * wHalf;
      const xRight = cx + (thetaDeg / 180) * wHalf;

      pulseSvg.innerHTML = `
        <line x1="20" y1="${baseY}" x2="360" y2="${baseY}" stroke="var(--svg-axis)" stroke-width="1.3" />
        <line x1="${cx}" y1="22" x2="${cx}" y2="202" stroke="var(--svg-axis)" stroke-width="1.1" stroke-dasharray="3 3" />
        <polygon points="${fillPts}" fill="${stateMode === "over" ? "var(--signal-danger-soft)" : "var(--accent-rf-soft)"}" />
        <polyline points="${pts.join(" ")}" fill="none" stroke="${stateMode === "over" ? "var(--signal-danger)" : "var(--accent-rf)"}" stroke-width="2.6" />
        <line x1="${xLeft.toFixed(1)}" y1="${baseY}" x2="${xLeft.toFixed(1)}" y2="${baseY + 12}" stroke="var(--accent-cyan)" stroke-width="2" />
        <line x1="${xRight.toFixed(1)}" y1="${baseY}" x2="${xRight.toFixed(1)}" y2="${baseY + 12}" stroke="var(--accent-cyan)" stroke-width="2" />
        <line x1="30" y1="${yA0.toFixed(1)}" x2="350" y2="${yA0.toFixed(1)}" stroke="var(--signal-amber)" stroke-width="1.5" stroke-dasharray="5 3" />
        <line x1="30" y1="${yA1.toFixed(1)}" x2="350" y2="${yA1.toFixed(1)}" stroke="var(--signal-ok)" stroke-width="1.5" stroke-dasharray="5 3" />
        <text x="32" y="${yA0 - 4}" fill="var(--signal-amber)" font-size="11" font-weight="700">直流 α0=${row.alpha0}</text>
        <text x="255" y="${yA1 - 4}" fill="var(--signal-ok)" font-size="11" font-weight="700">基波 α1=${row.alpha1}</text>
        <text x="${xLeft - 14}" y="206" fill="var(--accent-cyan)" font-size="11">-θc</text>
        <text x="${xRight - 6}" y="206" fill="var(--accent-cyan)" font-size="11">+θc</text>
        <text x="${cx + 6}" y="34" fill="var(--text-secondary)" font-size="11">IcM</text>
      `;

      // 右侧折线动态特性（欠压/临界/过压拐点）
      const qx = 275, qy = 185;
      const topX = stateMode === "under" ? 165 : stateMode === "critical" ? 115 : 75;
      const topY = stateMode === "under" ? 95 : stateMode === "critical" ? 56 : 92;
      const lineCol = stateMode === "over" ? "var(--signal-danger)" : stateMode === "under" ? "var(--signal-amber)" : "var(--signal-ok)";
      const dynPath = stateMode === "over" ? `M ${qx} ${qy} L 115 56 L ${topX} ${topY}` : `M ${qx} ${qy} L ${topX} ${topY}`;

      dynSvg.innerHTML = `
        <line x1="42" y1="185" x2="320" y2="185" stroke="var(--svg-axis)" stroke-width="1.4" />
        <line x1="42" y1="22" x2="42" y2="185" stroke="var(--svg-axis)" stroke-width="1.4" />
        <line x1="42" y1="185" x2="132" y2="30" stroke="var(--accent-cyan)" stroke-width="2" stroke-dasharray="5 3" />
        <text x="135" y="38" fill="var(--accent-cyan)" font-size="11" font-weight="700">临界线 (斜率 g_cr)</text>
        <line x1="115" y1="56" x2="310" y2="56" stroke="var(--border-strong)" stroke-width="1.2" />
        <line x1="90" y1="100" x2="310" y2="100" stroke="var(--border-strong)" stroke-width="1.2" />
        <line x1="65" y1="145" x2="310" y2="145" stroke="var(--border-strong)" stroke-width="1.2" />
        <path d="${dynPath}" fill="none" stroke="${lineCol}" stroke-width="3" />
        <circle cx="${qx}" cy="${qy}" r="4.5" fill="var(--accent-rf)" />
        <circle cx="${topX}" cy="${topY}" r="5" fill="${lineCol}" />
        <text x="${qx - 12}" y="203" fill="var(--accent-rf)" font-size="11.5" font-weight="700">Vcc</text>
        <text x="50" y="34" fill="var(--text-secondary)" font-size="11">i_c</text>
        <text x="296" y="178" fill="var(--text-secondary)" font-size="11">u_CE</text>
        <text x="48" y="208" fill="${lineCol}" font-size="11.5" font-weight="700">当前：${stateMode === "under" ? "欠压（效率低，不入饱和）" : stateMode === "critical" ? "临界（高功率高效率最佳态）" : "过压（进入饱和，电流顶凹陷）"}</text>
      `;

      readoutEl.innerHTML = `
        <span class="readout-chip">θ_c = <strong>${thetaDeg}°</strong></span>
        <span class="readout-chip">α0 = <strong>${row.alpha0}</strong></span>
        <span class="readout-chip">α1 = <strong>${row.alpha1}</strong></span>
        <span class="readout-chip">g1 = α1/α0 = <strong>${row.g1}</strong></span>
        <span class="readout-chip text-danger">口径 K1 牢记：P_o = <strong>(1/2)</strong> · I_c1m² · R_p</span>
      `;
    }

    slider.addEventListener("input", () => { thetaDeg = Number(slider.value); update(); });
    containerEl.querySelectorAll("[data-cc-deg]").forEach((b) => b.addEventListener("click", () => { thetaDeg = Number(b.dataset.ccDeg); slider.value = String(thetaDeg); update(); }));
    containerEl.querySelectorAll("[data-cc-mode]").forEach((b) => b.addEventListener("click", () => { stateMode = b.dataset.ccMode; update(); }));
    update();
    window.HF_APP.utils.renderMath(containerEl);
  }

  function mountLcResonanceLab(containerEl) {
    if (!containerEl) return;
    let ratio = 1.0; // f / f0 in [0.85, 1.15]
    let qL = 30;     // 有载 Q_L in [10, 80]

    containerEl.innerHTML = `
      <div class="lab-panel">
        <div class="card-head">
          <h4 class="card-title">📡 第 2 章 LC 并联谐振阻抗与相频特性交互实验室（直击判断 J2 & 大题 1）</h4>
          <button type="button" class="btn btn-sm" data-zoom-lc>🔍 放大查看</button>
        </div>
        <div class="lab-controls">
          <div class="lab-slider-group">
            <label for="lc-f-slider"><strong>归一化频率 $f/f_0$：</strong></label>
            <input type="range" id="lc-f-slider" min="0.85" max="1.15" step="0.005" value="${ratio}" />
            <span id="lc-f-val" class="mono"></span>
          </div>
          <div class="lab-slider-group">
            <label for="lc-q-slider"><strong>有载品质因数 $Q_L$：</strong></label>
            <input type="range" id="lc-q-slider" min="10" max="80" step="2" value="${qL}" />
            <span id="lc-q-val" class="mono"></span>
          </div>
          <div class="chip-list">
            <button type="button" class="btn btn-sm" data-lc-r="0.95">f &lt; f_0 (感性)</button>
            <button type="button" class="btn btn-sm" data-lc-r="1">f = f_0 (纯阻最大)</button>
            <button type="button" class="btn btn-sm" data-lc-r="1.05">f &gt; f_0 (容性)</button>
          </div>
        </div>
        <div class="svg-dual">
          <div class="svg-box">
            <svg id="lc-svg-mag" viewBox="0 0 360 220" aria-label="LC 并联谐振归一化阻抗幅频曲线"></svg>
            <div class="svg-caption">左：归一化阻抗 $|Z(f)|/R_p$ 与 $0.707$ 半功率通频带 $B_{0.7}=f_0/Q_L$</div>
          </div>
          <div class="svg-box">
            <svg id="lc-svg-phase" viewBox="0 0 360 220" aria-label="LC 并联谐振相频特性曲线"></svg>
            <div class="svg-caption">右：阻抗相位角 $\\varphi(f)$（$f&lt;f_0$ 感性 $\\varphi&gt;0$；$f&gt;f_0$ 容性 $\\varphi&lt;0$）</div>
          </div>
        </div>
        <div id="lc-readout" class="readout-bar"></div>
      </div>
    `;

    const fSlider = containerEl.querySelector("#lc-f-slider");
    const qSlider = containerEl.querySelector("#lc-q-slider");
    const fVal = containerEl.querySelector("#lc-f-val");
    const qVal = containerEl.querySelector("#lc-q-val");
    const magSvg = containerEl.querySelector("#lc-svg-mag");
    const phSvg = containerEl.querySelector("#lc-svg-phase");
    const readout = containerEl.querySelector("#lc-readout");

    function update() {
      fVal.textContent = ratio.toFixed(3);
      qVal.textContent = `Q_L = ${qL}`;
      const detune = qL * (ratio - 1 / ratio);
      const zNorm = 1 / Math.sqrt(1 + detune * detune);
      const phaseDeg = (-Math.atan(detune) * 180) / Math.PI;
      const bwPct = (100 / qL).toFixed(2);

      const x0 = 32, x1 = 338, yBot = 186, yTop = 26, midX = (x0 + x1) / 2;
      const toX = (r) => x0 + ((r - 0.85) / 0.3) * (x1 - x0);
      const magPts = [], phPts = [];
      for (let i = 0; i <= 120; i++) {
        const r = 0.85 + (i / 120) * 0.3;
        const d = qL * (r - 1 / r);
        const zm = 1 / Math.sqrt(1 + d * d);
        const ph = (-Math.atan(d) * 180) / Math.PI;
        const px = toX(r).toFixed(1);
        magPts.push(`${px},${(yBot - zm * (yBot - yTop)).toFixed(1)}`);
        phPts.push(`${px},${(106 - (ph / 90) * 76).toFixed(1)}`);
      }
      const curX = toX(ratio);
      const curMagY = yBot - zNorm * (yBot - yTop);
      const curPhY = 106 - (phaseDeg / 90) * 76;
      const y0707 = yBot - 0.7071 * (yBot - yTop);
      const bwHalf = 0.5 / qL;
      const xBwL = Math.max(x0, toX(1 - bwHalf));
      const xBwR = Math.min(x1, toX(1 + bwHalf));

      magSvg.innerHTML = `
        <rect x="${x0}" y="${yTop}" width="${midX - x0}" height="${yBot - yTop}" fill="var(--accent-rf-soft)" opacity="0.45" />
        <rect x="${midX}" y="${yTop}" width="${x1 - midX}" height="${yBot - yTop}" fill="var(--signal-amber-soft)" opacity="0.45" />
        <line x1="${x0}" y1="${yBot}" x2="${x1}" y2="${yBot}" stroke="var(--svg-axis)" stroke-width="1.3" />
        <line x1="${midX}" y1="${yTop}" x2="${midX}" y2="${yBot}" stroke="var(--signal-ok)" stroke-width="1.3" stroke-dasharray="4 3" />
        <line x1="${x0}" y1="${y0707.toFixed(1)}" x2="${x1}" y2="${y0707.toFixed(1)}" stroke="var(--accent-cyan)" stroke-width="1.2" stroke-dasharray="4 3" />
        <line x1="${xBwL.toFixed(1)}" y1="${y0707.toFixed(1)}" x2="${xBwR.toFixed(1)}" y2="${y0707.toFixed(1)}" stroke="var(--accent-cyan)" stroke-width="3.2" />
        <polyline points="${magPts.join(" ")}" fill="none" stroke="var(--accent-rf)" stroke-width="2.6" />
        <circle cx="${curX.toFixed(1)}" cy="${curMagY.toFixed(1)}" r="5" fill="var(--signal-danger)" stroke="#fff" stroke-width="1.5" />
        <text x="42" y="42" fill="var(--accent-rf)" font-size="11.5" font-weight="700">f &lt; f_0 呈感性</text>
        <text x="242" y="42" fill="var(--signal-amber)" font-size="11.5" font-weight="700">f &gt; f_0 呈容性</text>
        <text x="${midX + 4}" y="204" fill="var(--signal-ok)" font-size="11" font-weight="700">f_0 (|Z|=R_p最大)</text>
        <text x="36" y="${y0707 - 4}" fill="var(--accent-cyan)" font-size="10.5">0.707 R_p (B_0.7)</text>
      `;

      phSvg.innerHTML = `
        <rect x="${x0}" y="22" width="${midX - x0}" height="168" fill="var(--accent-rf-soft)" opacity="0.35" />
        <rect x="${midX}" y="22" width="${x1 - midX}" height="168" fill="var(--signal-amber-soft)" opacity="0.35" />
        <line x1="${x0}" y1="106" x2="${x1}" y2="106" stroke="var(--svg-axis)" stroke-width="1.3" />
        <line x1="${midX}" y1="22" x2="${midX}" y2="190" stroke="var(--signal-ok)" stroke-width="1.2" stroke-dasharray="4 3" />
        <polyline points="${phPts.join(" ")}" fill="none" stroke="var(--accent-cyan)" stroke-width="2.6" />
        <circle cx="${curX.toFixed(1)}" cy="${curPhY.toFixed(1)}" r="5" fill="var(--signal-danger)" stroke="#fff" stroke-width="1.5" />
        <text x="36" y="38" fill="var(--accent-rf)" font-size="11">+90° (感性 φ &gt; 0)</text>
        <text x="225" y="182" fill="var(--signal-amber)" font-size="11">-90° (容性 φ &lt; 0)</text>
        <text x="${midX + 5}" y="101" fill="var(--signal-ok)" font-size="11">φ = 0° (纯阻)</text>
      `;

      const nature = ratio < 0.998 ? "感性（φ > 0，XL < XC，电感支路电流大）" : ratio > 1.002 ? "容性（φ < 0，XC < XL，电容支路电流大）" : "纯阻性（|Z| = R_p 最大，φ = 0°）";
      readout.innerHTML = `
        <span class="readout-chip">f / f_0 = <strong>${ratio.toFixed(3)}</strong></span>
        <span class="readout-chip">|Z| / R_p = <strong>${zNorm.toFixed(3)}</strong></span>
        <span class="readout-chip">阻抗角 φ = <strong>${phaseDeg >= 0 ? "+" : ""}${phaseDeg.toFixed(1)}°</strong></span>
        <span class="readout-chip">相对通频带 B_0.7/f_0 = <strong>${bwPct}%</strong></span>
        <span class="readout-chip">回路性质：<strong>${nature}</strong></span>
      `;
    }

    fSlider.addEventListener("input", () => { ratio = Number(fSlider.value); update(); });
    qSlider.addEventListener("input", () => { qL = Number(qSlider.value); update(); });
    containerEl.querySelectorAll("[data-lc-r]").forEach((b) => b.addEventListener("click", () => { ratio = Number(b.dataset.lcR); fSlider.value = String(ratio); update(); }));
    containerEl.querySelector("[data-zoom-lc]").addEventListener("click", () => {
      window.HF_APP.utils.openLightbox("第 2 章 LC 并联谐振特性曲线", `<div class="svg-dual" style="width:100%;">${magSvg.outerHTML}${phSvg.outerHTML}</div>`, false);
    });
    update();
    window.HF_APP.utils.renderMath(containerEl);
  }

  window.HF_APP = window.HF_APP || {};
  window.HF_APP.svgLabs = window.HF_APP.svgLabs || {};
  window.HF_APP.svgLabs.mountClassCWaveLab = mountClassCWaveLab;
  window.HF_APP.svgLabs.mountLcResonanceLab = mountLcResonanceLab;
})();
