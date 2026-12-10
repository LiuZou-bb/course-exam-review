// 第 7 章教学交互 SVG：SVG-1 比例鉴频器动态矢量+S曲线 + SVG-2 四级信号链路
(function () {
  function mountRatioDiscriminatorLab(containerEl) {
    if (!containerEl) return;
    let xi = 0.6;
    let amBoost = false;
    const Kd = 0.9;
    const A0 = 2.0;
    const B0 = 1.0;

    containerEl.innerHTML = `
      <div class="lab-panel" data-svg-lab="ratio-disc">
        <div class="card-head">
          <h4 class="card-title">🔬 第 7 章比例鉴频器交互动态实验室（矢量合成 · 正反相 S 曲线 · 自动限幅）</h4>
          <button type="button" class="btn btn-sm" data-zoom-lab>🔍 放大查看</button>
        </div>
        <div class="banner-danger" style="margin-bottom:10px;">
          <strong>⚠️ 教材 P277 勘误红警（口径 K4）：</strong>教材 P277 倒数第二段将 $f&lt;f_c$ 误印为“$u_{D1}$ 随频率增大而增大”。正确结论：线性区内 $f$ 增大 $\\Rightarrow |\\dot{U}_{D1}|$ <strong>减小</strong>、$|\\dot{U}_{D2}|$ <strong>增大</strong>、$u_o = \\frac{1}{2}K_d(|\\dot{U}_{D2}| - |\\dot{U}_{D1}|)$ 由负变正；比例鉴频器 S 曲线与相位鉴频器<strong>反相</strong>！
        </div>
        <div class="lab-controls">
          <div class="lab-slider-group">
            <label for="rd-xi-slider"><strong>瞬时频偏 $\\xi=(f-f_c)/\\Delta f$：</strong></label>
            <input type="range" id="rd-xi-slider" min="-2" max="2" step="0.05" value="${xi}" />
            <span id="rd-xi-val" class="mono"></span>
          </div>
          <div class="chip-list">
            <button type="button" class="btn btn-sm" data-rd-preset="-0.8">f &lt; f_c (次级串联呈容性)</button>
            <button type="button" class="btn btn-sm" data-rd-preset="0">f = f_c (谐振零点)</button>
            <button type="button" class="btn btn-sm" data-rd-preset="0.8">f &gt; f_c (次级串联呈感性)</button>
            <button type="button" class="btn btn-sm" id="rd-am-toggle">⚡ 模拟寄生调幅 ×1.5（自动限幅对比）</button>
          </div>
        </div>
        <div class="svg-dual">
          <div class="svg-box">
            <svg id="rd-svg-vec" viewBox="0 0 360 270" aria-label="双检波合成矢量动态图"></svg>
            <div class="svg-caption">左：双检波合成矢量 $|\\dot{U}_{D1}|$ 与 $|\\dot{U}_{D2}|$ 实时长度对比</div>
          </div>
          <div class="svg-box">
            <svg id="rd-svg-scurve" viewBox="0 0 360 270" aria-label="比例鉴频与相位鉴频 S 曲线对比"></svg>
            <div class="svg-caption">右：比例鉴频正向 S 曲线（实线）vs 相位鉴频反相 S 曲线（虚线）</div>
          </div>
        </div>
        <div id="rd-readout" class="readout-bar"></div>
      </div>
    `;

    const slider = containerEl.querySelector("#rd-xi-slider");
    const xiValEl = containerEl.querySelector("#rd-xi-val");
    const vecSvg = containerEl.querySelector("#rd-svg-vec");
    const curveSvg = containerEl.querySelector("#rd-svg-scurve");
    const readoutEl = containerEl.querySelector("#rd-readout");
    const amBtn = containerEl.querySelector("#rd-am-toggle");

    function calcState(x, boosted) {
      const phi = Math.atan(x);
      const rawScale = boosted ? 1.5 : 1.0;
      const A = A0 * rawScale;
      const B = B0 * rawScale;
      const u1Raw = Math.sqrt(A * A + B * B - 2 * A * B * Math.sin(phi));
      const u2Raw = Math.sqrt(A * A + B * B + 2 * A * B * Math.sin(phi));
      // 大电容 C0 稳压：钳位 U0 = Kd*(|UD1|+|UD2|) 为稳态常值，比值保持恒定
      const sum0 = Math.sqrt(A0 * A0 + B0 * B0 - 2 * A0 * B0 * Math.sin(phi)) + Math.sqrt(A0 * A0 + B0 * B0 + 2 * A0 * B0 * Math.sin(phi));
      const clampFactor = boosted ? (sum0 / (u1Raw + u2Raw)) : 1.0;
      const u1 = u1Raw * clampFactor;
      const u2 = u2Raw * clampFactor;
      const uo = 0.5 * Kd * (u2 - u1);
      const uoRaw = 0.5 * Kd * (u2Raw - u1Raw);
      const u0 = Kd * (u1 + u2);
      return { phi, u1, u2, u1Raw, u2Raw, uo, uoRaw, u0, ratio: u1 / u2 };
    }

    function update() {
      const st = calcState(xi, amBoost);
      const stateTag = xi > 0.03 ? "f > f_c (次级串联呈感性, u_o > 0)" : xi < -0.03 ? "f < f_c (次级串联呈容性, u_o < 0)" : "f = f_c (谐振零点, u_o = 0)";
      xiValEl.textContent = `${xi >= 0 ? "+" : ""}${xi.toFixed(2)}  [${stateTag}]`;
      amBtn.classList.toggle("active", amBoost);

      // 绘制左侧矢量图
      const ox = 180, oy = 228, pxScale = 52;
      const u1TipX = ox, u1TipY = oy - A0 * pxScale;
      const dx = B0 * pxScale * Math.cos(st.phi);
      const dy = B0 * pxScale * Math.sin(st.phi);
      const d1x = u1TipX + dx, d1y = u1TipY + dy;
      const d2x = u1TipX - dx, d2y = u1TipY - dy;

      let ghostHtml = "";
      if (amBoost) {
        const gU1Y = oy - A0 * 1.42 * pxScale;
        const gDx = B0 * 1.42 * pxScale * Math.cos(st.phi);
        const gDy = B0 * 1.42 * pxScale * Math.sin(st.phi);
        ghostHtml = `
          <line x1="${ox}" y1="${oy}" x2="${(ox + gDx).toFixed(1)}" y2="${(gU1Y + gDy).toFixed(1)}" stroke="var(--signal-amber)" stroke-width="2" stroke-dasharray="4 3" opacity="0.7" />
          <line x1="${ox}" y1="${oy}" x2="${(ox - gDx).toFixed(1)}" y2="${(gU1Y - gDy).toFixed(1)}" stroke="var(--signal-amber)" stroke-width="2" stroke-dasharray="4 3" opacity="0.7" />
          <text x="14" y="24" fill="var(--signal-amber)" font-size="11" font-weight="700">虚线=1.5×寄生调幅瞬态 | 实线=C0自动限幅稳态</text>
        `;
      }

      vecSvg.innerHTML = `
        <defs>
          <pattern id="rf-grid-1" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--svg-grid)" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="360" height="270" fill="url(#rf-grid-1)" />
        <line x1="20" y1="${oy}" x2="340" y2="${oy}" stroke="var(--svg-axis)" stroke-width="1" stroke-dasharray="3 3" />
        <line x1="${ox}" y1="16" x2="${ox}" y2="255" stroke="var(--svg-axis)" stroke-width="1" stroke-dasharray="3 3" />
        ${ghostHtml}
        <line x1="${ox}" y1="${oy}" x2="${u1TipX}" y2="${u1TipY}" stroke="var(--text-secondary)" stroke-width="2.5" />
        <line x1="${u1TipX}" y1="${u1TipY}" x2="${d1x.toFixed(1)}" y2="${d1y.toFixed(1)}" stroke="var(--accent-cyan)" stroke-width="2" stroke-dasharray="5 3" />
        <line x1="${u1TipX}" y1="${u1TipY}" x2="${d2x.toFixed(1)}" y2="${d2y.toFixed(1)}" stroke="var(--accent-cyan)" stroke-width="2" stroke-dasharray="5 3" />
        <line x1="${ox}" y1="${oy}" x2="${d1x.toFixed(1)}" y2="${d1y.toFixed(1)}" stroke="var(--signal-danger)" stroke-width="3.2" />
        <line x1="${ox}" y1="${oy}" x2="${d2x.toFixed(1)}" y2="${d2y.toFixed(1)}" stroke="var(--accent-rf)" stroke-width="3.2" />
        <circle cx="${d1x.toFixed(1)}" cy="${d1y.toFixed(1)}" r="4.5" fill="var(--signal-danger)" />
        <circle cx="${d2x.toFixed(1)}" cy="${d2y.toFixed(1)}" r="4.5" fill="var(--accent-rf)" />
        <text x="${ox + 6}" y="${(oy + u1TipY) / 2}" fill="var(--text-secondary)" font-size="12" font-weight="700">U1</text>
        <text x="${Math.min(300, d1x + 6).toFixed(1)}" y="${(d1y + 4).toFixed(1)}" fill="var(--signal-danger)" font-size="12" font-weight="700">|UD1|=${st.u1.toFixed(2)}V</text>
        <text x="${Math.max(10, d2x - 76).toFixed(1)}" y="${(d2y + 4).toFixed(1)}" fill="var(--accent-rf)" font-size="12" font-weight="700">|UD2|=${st.u2.toFixed(2)}V</text>
        <text x="14" y="256" fill="var(--text-muted)" font-size="11">失谐相移 Δφ = ${(st.phi * 180 / Math.PI).toFixed(1)}°</text>
      `;

      // 绘制右侧 S 曲线对比
      const cx = 180, cy = 138, sx = 72, sy = 95;
      const ratioPts = [], phasePts = [], boostPts = [];
      for (let t = -2.2; t <= 2.21; t += 0.08) {
        const yNorm = (2 * t) / (1 + t * t);
        const px = (cx + t * sx).toFixed(1);
        ratioPts.push(`${px},${(cy - yNorm * sy * 0.85).toFixed(1)}`);
        phasePts.push(`${px},${(cy + yNorm * sy * 0.85).toFixed(1)}`);
        boostPts.push(`${px},${(cy - yNorm * sy * 1.15).toFixed(1)}`);
      }
      const curNorm = (2 * xi) / (1 + xi * xi);
      const curX = cx + xi * sx;
      const curYRatio = cy - curNorm * sy * 0.85;
      const curYPhase = cy + curNorm * sy * 0.85;

      curveSvg.innerHTML = `
        <rect width="360" height="270" fill="url(#rf-grid-1)" />
        <rect x="${cx - sx}" y="20" width="${sx * 2}" height="230" fill="var(--accent-cyan-soft)" opacity="0.5" />
        <line x1="20" y1="${cy}" x2="340" y2="${cy}" stroke="var(--svg-axis)" stroke-width="1.3" />
        <line x1="${cx}" y1="18" x2="${cx}" y2="252" stroke="var(--svg-axis)" stroke-width="1.3" />
        ${amBoost ? `<polyline points="${boostPts.join(" ")}" fill="none" stroke="var(--signal-amber)" stroke-width="1.8" stroke-dasharray="4 3" opacity="0.75" />` : ""}
        <polyline points="${phasePts.join(" ")}" fill="none" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="6 4" />
        <polyline points="${ratioPts.join(" ")}" fill="none" stroke="var(--accent-rf)" stroke-width="3" />
        <line x1="${curX.toFixed(1)}" y1="22" x2="${curX.toFixed(1)}" y2="248" stroke="var(--signal-danger)" stroke-width="1.2" stroke-dasharray="3 3" />
        <circle cx="${curX.toFixed(1)}" cy="${curYRatio.toFixed(1)}" r="5.5" fill="var(--accent-rf)" stroke="#fff" stroke-width="1.5" />
        <circle cx="${curX.toFixed(1)}" cy="${curYPhase.toFixed(1)}" r="4.5" fill="var(--text-muted)" />
        <text x="14" y="24" fill="var(--accent-rf)" font-size="11.5" font-weight="700">━━ 比例鉴频器 (一三象限)</text>
        <text x="195" y="24" fill="var(--text-muted)" font-size="11.5">╌╌ 相位鉴频器 (反相)</text>
        <text x="292" y="${cy - 6}" fill="var(--text-secondary)" font-size="11">f &gt; f_c</text>
        <text x="24" y="${cy - 6}" fill="var(--text-secondary)" font-size="11">f &lt; f_c</text>
        <text x="${cx + 5}" y="38" fill="var(--text-secondary)" font-size="11">+u_o</text>
        <text x="${cx + 5}" y="248" fill="var(--text-secondary)" font-size="11">-u_o</text>
        <text x="${cx - 38}" y="262" fill="var(--accent-cyan)" font-size="11" font-weight="600">← 线性鉴频区 →</text>
      `;

      const uoClass = st.uo > 0.01 ? "text-ok" : st.uo < -0.01 ? "text-danger" : "";
      readoutEl.innerHTML = `
        <span class="readout-chip">|UD1| = <strong>${st.u1.toFixed(2)} V</strong></span>
        <span class="readout-chip">|UD2| = <strong>${st.u2.toFixed(2)} V</strong></span>
        <span class="readout-chip">比值 |UD1|/|UD2| = <strong>${st.ratio.toFixed(3)}</strong>（恒定）</span>
        <span class="readout-chip">稳压 U0 = <strong>${st.u0.toFixed(2)} V</strong></span>
        <span class="readout-chip ${uoClass}">比例输出 u_o = <strong>${st.uo >= 0 ? "+" : ""}${st.uo.toFixed(3)} V</strong></span>
        ${amBoost ? `<span class="readout-chip text-amber">若无限幅 u_o 会漂至 ${st.uoRaw >= 0 ? "+" : ""}${st.uoRaw.toFixed(3)} V → C0 已自动抑制!</span>` : ""}
      `;
    }

    slider.addEventListener("input", () => { xi = Number(slider.value); update(); });
    containerEl.querySelectorAll("[data-rd-preset]").forEach((btn) => {
      btn.addEventListener("click", () => { xi = Number(btn.dataset.rdPreset); slider.value = String(xi); update(); });
    });
    amBtn.addEventListener("click", () => { amBoost = !amBoost; update(); });
    containerEl.querySelector("[data-zoom-lab]").addEventListener("click", () => {
      window.HF_APP.utils.openLightbox("第 7 章比例鉴频器矢量与 S 曲线快照", `<div class="svg-dual" style="width:100%;">${vecSvg.outerHTML}${curveSvg.outerHTML}</div>`, false);
    });

    update();
    window.HF_APP.utils.renderMath(containerEl);
  }

  function mountSignalChainLab(containerEl, signalChain) {
    if (!containerEl) return;
    const stages = Array.isArray(signalChain) && signalChain.length === 4 ? signalChain : [
      { stage: 1, waveform: "调频波 (FM)", block: "初级谐振回路 L1C1", note: "等幅、瞬时频率随调制信号疏密变化" },
      { stage: 2, waveform: "调相-调频波 (PM-FM)", block: "耦合双回路移相网络", note: "频偏转为附加相移 Δφ(t)" },
      { stage: 3, waveform: "调幅-调频波 (AM-FM)", block: "矢量叠加网络", note: "相位差转为两路幅值差 |UD1|↓、|UD2|↑" },
      { stage: 4, waveform: "调制信号 u_Ω(t)", block: "反向双管检波 + C0 稳压", note: "包络检波相减输出低频调制信号，同时抑制寄生调幅" },
    ];
    let activeStage = 0;

    function buildWavePath(type, x0, y0, w, h) {
      const pts = [];
      for (let i = 0; i <= 60; i++) {
        const u = i / 60;
        const x = x0 + u * w;
        let y = y0;
        if (type === 0) {
          const phase = 2 * Math.PI * (4 * u + 1.1 * Math.sin(2 * Math.PI * u));
          y = y0 - (h * 0.42) * Math.sin(phase);
        } else if (type === 1) {
          const phase = 2 * Math.PI * (4 * u + 1.1 * Math.sin(2 * Math.PI * u) + 0.35 * Math.cos(2 * Math.PI * u));
          y = y0 - (h * 0.42) * Math.sin(phase);
        } else if (type === 2) {
          const env = 0.55 + 0.42 * Math.sin(2 * Math.PI * u);
          const phase = 2 * Math.PI * (4.5 * u + 0.8 * Math.sin(2 * Math.PI * u));
          y = y0 - (h * 0.45) * env * Math.sin(phase);
        } else {
          y = y0 - (h * 0.4) * Math.sin(2 * Math.PI * u);
        }
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      return pts.join(" ");
    }

    containerEl.innerHTML = `
      <div class="lab-panel">
        <div class="card-head">
          <h4 class="card-title">🔗 第 7 章信号形态四级变换链路（FM → PM-FM → AM-FM → $u_\\Omega(t)$）</h4>
          <button type="button" class="btn btn-sm" id="chain-step-btn">▶ 下一步演进</button>
        </div>
        <div class="svg-box">
          <svg id="chain-svg" viewBox="0 0 760 160" aria-label="比例鉴频器四级信号变换波形链路"></svg>
        </div>
        <div id="chain-nodes" class="chain-grid"></div>
        <div id="chain-detail" class="analysis-box"></div>
      </div>
    `;

    const svgEl = containerEl.querySelector("#chain-svg");
    const nodesEl = containerEl.querySelector("#chain-nodes");
    const detailEl = containerEl.querySelector("#chain-detail");
    const stepBtn = containerEl.querySelector("#chain-step-btn");
    const { escHtml, fmtRich, renderMath } = window.HF_APP.utils;

    function render() {
      const boxW = 162, gap = 28, startX = 14;
      let svgHtml = "";
      stages.forEach((st, idx) => {
        const x = startX + idx * (boxW + gap);
        const isAct = idx === activeStage;
        const stroke = isAct ? "var(--accent-cyan)" : "var(--border-strong)";
        const fill = isAct ? "var(--accent-cyan-soft)" : "var(--bg-surface)";
        const waveCol = isAct ? "var(--accent-rf)" : "var(--text-secondary)";
        svgHtml += `
          <g data-chain-idx="${idx}" style="cursor:pointer;">
            <rect x="${x}" y="14" width="${boxW}" height="132" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="${isAct ? 2.6 : 1.3}" />
            <text x="${x + boxW / 2}" y="35" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-primary)">第 ${st.stage} 级 · ${escHtml(st.waveform.split(" ")[0])}</text>
            <rect x="${x + 12}" y="46" width="${boxW - 24}" height="64" rx="6" fill="var(--bg-canvas)" stroke="var(--border-hairline)" />
            <line x1="${x + 14}" y1="78" x2="${x + boxW - 14}" y2="78" stroke="var(--svg-grid)" stroke-dasharray="3 2" />
            <polyline points="${buildWavePath(idx, x + 16, 78, boxW - 32, 54)}" fill="none" stroke="${waveCol}" stroke-width="${isAct ? 2.2 : 1.5}" />
            <text x="${x + boxW / 2}" y="132" text-anchor="middle" font-size="11" fill="var(--text-secondary)">${escHtml(["FM 调频波", "PM-FM 移相", "AM-FM 叠加", "uΩ(t) 低频还原"][idx])}</text>
          </g>
        `;
        if (idx < 3) {
          const ax1 = x + boxW + 3, ax2 = x + boxW + gap - 4;
          const aCol = idx < activeStage ? "var(--accent-cyan)" : "var(--svg-axis)";
          svgHtml += `<line x1="${ax1}" y1="80" x2="${ax2 - 6}" y2="80" stroke="${aCol}" stroke-width="2.2" />
            <polygon points="${ax2},80 ${ax2 - 8},75 ${ax2 - 8},85" fill="${aCol}" />`;
        }
      });
      svgEl.innerHTML = svgHtml;

      nodesEl.innerHTML = stages.map((st, idx) => `
        <button type="button" class="chain-node ${idx === activeStage ? "active" : ""}" data-chain-idx="${idx}">
          <div class="badge ${idx === activeStage ? "badge-cyan" : ""}">阶段 ${st.stage}</div>
          <div style="font-weight:700;margin-top:4px;font-size:13px;">${fmtRich(st.waveform)}</div>
          <div class="muted" style="font-size:12px;">${fmtRich(st.block)}</div>
        </button>
      `).join("");

      const cur = stages[activeStage];
      detailEl.innerHTML = `<strong>阶段 ${cur.stage} 得分要点（${fmtRich(cur.waveform)}）：</strong>经 <strong>${fmtRich(cur.block)}</strong> → ${fmtRich(cur.note)}`;
      renderMath(containerEl);
    }

    containerEl.addEventListener("click", (e) => {
      const target = e.target.closest("[data-chain-idx]");
      if (target) { activeStage = Number(target.dataset.chainIdx); render(); }
    });
    stepBtn.addEventListener("click", () => { activeStage = (activeStage + 1) % stages.length; render(); });
    render();
  }

  window.HF_APP = window.HF_APP || {};
  window.HF_APP.svgLabs = window.HF_APP.svgLabs || {};
  window.HF_APP.svgLabs.mountRatioDiscriminatorLab = mountRatioDiscriminatorLab;
  window.HF_APP.svgLabs.mountSignalChainLab = mountSignalChainLab;
})();
