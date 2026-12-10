// 视图 6：交互余弦脉冲分解系数查表器（0°–180°，默认 P141–142 考区 0°–99°）
(function () {
  const uiState = {
    scope: "core", // core (0-99) | all (0-180) | highlight
    thetaInput: "",
    alpha0Input: "",
    ic0Input: "",
    icmInput: "",
    selectedDeg: 70,
  };

  function renderCosineTable(container, params) {
    const ct = window.HF_DATA.cosineTable;
    const rows = (ct && ct.rows) || [];
    const { escHtml, fmtRich, renderMath } = window.HF_APP.utils;

    if (params && params.theta != null && params.theta !== "") {
      const deg = Number(params.theta);
      if (!Number.isNaN(deg) && deg >= 0 && deg <= 180) {
        uiState.selectedDeg = deg;
        uiState.thetaInput = String(deg);
        if (deg > 99) uiState.scope = "all";
      }
    }
    if (params && params.alpha0 != null && params.alpha0 !== "") {
      uiState.alpha0Input = String(params.alpha0);
    }

    container.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">📊 交互余弦脉冲分解系数查表器（$0^\\circ \\sim 180^\\circ$）</h1>
          <p class="page-subtitle">数据源：${escHtml(ct.source || "教材附录余弦脉冲表")} · 默认锁定 P141–142 核心考区 $0^\\circ \\sim 99^\\circ$，支持按 $\\alpha_0 = I_{C0}/I_{cM}$ 实时反查</p>
        </div>
        <div class="chip-list">
          <button type="button" class="btn btn-sm ${uiState.scope === "core" ? "active" : ""}" data-cscope="core">核心考区 0°–99° (P141–142)</button>
          <button type="button" class="btn btn-sm ${uiState.scope === "all" ? "active" : ""}" data-cscope="all">完整表 0°–180° (181行)</button>
          <button type="button" class="btn btn-sm ${uiState.scope === "highlight" ? "active" : ""}" data-cscope="highlight">仅看 6 大关键角</button>
        </div>
      </div>

      <section class="card">
        <div class="cosine-lookup-grid">
          <div class="lookup-box">
            <label for="cos-theta-in"><strong>① 按导通角 $\\theta$ 正向定位 (0°–180°)：</strong></label>
            <input type="number" id="cos-theta-in" class="lookup-input" min="0" max="180" step="1" value="${escHtml(uiState.thetaInput)}" placeholder="如 70 / 75 / 94" />
            <div class="chip-list" style="margin-top:8px;">
              ${[14, 22, 70, 75, 80, 90].map((d) => `<button type="button" class="chip mono" data-quick-deg="${d}">${d}°</button>`).join("")}
            </div>
          </div>

          <div class="lookup-box">
            <label for="cos-a0-in"><strong>② 按 $\\alpha_0$ 实时反查最近匹配角：</strong></label>
            <input type="number" id="cos-a0-in" class="lookup-input" min="0" max="0.6" step="0.001" value="${escHtml(uiState.alpha0Input)}" placeholder="输入 α0 如 0.253" />
            <div class="muted" style="font-size:12px;margin-top:6px;">提示：第 4 章大题先算 $\\alpha_0=I_{C0}/I_{cM}$，再在此反查 $\\theta_c$ 与 $\\alpha_1$。</div>
          </div>

          <div class="lookup-box">
            <label><strong>③ 或输入 $I_{C0} / I_{cM}$ 自动算比值反查：</strong></label>
            <div style="display:flex;gap:6px;margin-top:5px;">
              <input type="number" id="cos-ic0-in" class="lookup-input" style="margin-top:0;" step="any" value="${escHtml(uiState.ic0Input)}" placeholder="I_C0 (如 0.253)" />
              <input type="number" id="cos-icm-in" class="lookup-input" style="margin-top:0;" step="any" value="${escHtml(uiState.icmInput)}" placeholder="I_cM (如 1.0)" />
            </div>
            <div id="cos-ratio-hint" class="muted mono" style="font-size:12px;margin-top:6px;">单位需一致（同用 A 或同用 mA）</div>
          </div>
        </div>

        <div id="cos-top3-box"></div>
        <div id="cos-selected-bar" class="readout-bar"></div>
      </section>

      <div class="banner-amber" style="font-size:13px;">
        <strong>🔍 教材原表 3 处印刷笔误核实提示（点击可跳转核对）：</strong>
        ${[94, 116, 154].map((d) => `<button type="button" class="chip mono" data-quick-deg="${d}">表勘 ${d}°</button>`).join(" ")}
        <span style="margin-left:6px;">（$94^\\circ/116^\\circ/154^\\circ$ 在完整表模式中带有红色 <strong>表勘</strong> 徽标，点击该行可查看教材印刷值 vs 数学精确值对照）</span>
      </div>

      <div class="table-wrap cosine-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>$\\theta\\;(°)$</th>
              <th>页码</th>
              <th>$\\cos\\theta$</th>
              <th>$\\alpha_0$ (直流)</th>
              <th>$\\alpha_1$ (基波)</th>
              <th>$\\alpha_2$ (二次)</th>
              <th>$g_1=\\alpha_1/\\alpha_0$</th>
              <th>高频/勘误标注</th>
            </tr>
          </thead>
          <tbody id="cos-tbody"></tbody>
        </table>
      </div>
    `;

    bindCosineEvents(container, rows);
    refreshCosineUI(container, rows, true);
    renderMath(container);
  }

  function refreshCosineUI(container, rows, shouldScroll) {
    const { escHtml } = window.HF_APP.utils;
    const top3El = container.querySelector("#cos-top3-box");
    const selBar = container.querySelector("#cos-selected-bar");
    const tbody = container.querySelector("#cos-tbody");
    const ratioHint = container.querySelector("#cos-ratio-hint");

    let targetAlpha0 = null;
    if (uiState.ic0Input !== "" && uiState.icmInput !== "") {
      const c0 = Number(uiState.ic0Input), cm = Number(uiState.icmInput);
      if (!Number.isNaN(c0) && !Number.isNaN(cm) && cm > 0) {
        targetAlpha0 = c0 / cm;
        if (ratioHint) ratioHint.textContent = `计算得 α0 = ${c0} / ${cm} = ${targetAlpha0.toFixed(4)}`;
      }
    } else if (uiState.alpha0Input !== "") {
      const v = Number(uiState.alpha0Input);
      if (!Number.isNaN(v) && v >= 0 && v <= 1) targetAlpha0 = v;
    }

    let matchedDegSet = new Set();
    if (targetAlpha0 != null) {
      const ranked = rows
        .map((r) => ({ row: r, diff: Math.abs(r.alpha0 - targetAlpha0) }))
        .sort((a, b) => a.diff - b.diff)
        .slice(0, 3);
      if (ranked.length) {
        uiState.selectedDeg = ranked[0].row.thetaDeg;
        if (uiState.selectedDeg > 99 && uiState.scope === "core") uiState.scope = "all";
        ranked.forEach((x) => matchedDegSet.add(x.row.thetaDeg));
        top3El.innerHTML = `
          <div class="banner-info" style="margin:0 0 8px;">
            <strong>🎯 反查 $\\alpha_0 = ${targetAlpha0.toFixed(4)}$ 最接近 Top 3 匹配角：</strong>
            <div class="chip-list" style="margin-top:6px;">
              ${ranked.map((x, idx) => `
                <button type="button" class="btn btn-sm ${idx === 0 ? "btn-primary" : ""}" data-pick-deg="${x.row.thetaDeg}">
                  #${idx + 1} θ=${x.row.thetaDeg}° (α0=${x.row.alpha0}, α1=${x.row.alpha1}, g1=${x.row.g1}, |Δ|=${x.diff.toFixed(4)})
                </button>
              `).join("")}
            </div>
          </div>
        `;
      }
    } else {
      top3El.innerHTML = "";
    }

    const visibleRows = rows.filter((r) => {
      if (uiState.scope === "core") return r.isExamCore;
      if (uiState.scope === "highlight") return r.isHighlight;
      return true;
    });

    tbody.innerHTML = visibleRows.map((r) => {
      const isSel = r.thetaDeg === uiState.selectedDeg;
      const cls = [
        r.isHighlight ? "row-highlight" : "",
        isSel || matchedDegSet.has(r.thetaDeg) ? "row-matched" : "",
        r.bookTypo ? "row-typo" : "",
      ].filter(Boolean).join(" ");
      const notes = [];
      if (r.isHighlight) notes.push(`<span class="badge badge-amber">高频角</span>`);
      if (r.bookTypo) {
        const typoTitle = typeof r.bookTypo === "string"
          ? r.bookTypo
          : `${r.bookTypo.field || "原表值"}: 印刷=${r.bookTypo.bookPrinted ?? ""} → 修正=${r.bookTypo.corrected ?? ""}${r.bookTypo.note ? "（" + r.bookTypo.note + "）" : ""}`;
        notes.push(`<span class="badge badge-danger" title="${escHtml(typoTitle)}">表勘</span>`);
      }
      if (r.highlightNote) notes.push(`<span class="muted" style="font-size:12px;">${escHtml(r.highlightNote)}</span>`);
      return `
        <tr id="cos-row-${r.thetaDeg}" class="${cls}" data-row-deg="${r.thetaDeg}">
          <td class="mono"><strong>${r.thetaDeg}°</strong></td>
          <td class="mono muted">P${r.bookPage}</td>
          <td class="mono">${r.cosTheta.toFixed(3)}</td>
          <td class="mono"><strong>${r.alpha0.toFixed(3)}</strong></td>
          <td class="mono"><strong>${r.alpha1.toFixed(3)}</strong></td>
          <td class="mono">${r.alpha2.toFixed(3)}</td>
          <td class="mono">${r.g1 == null ? "—" : r.g1.toFixed(2)}</td>
          <td style="text-align:left;white-space:normal;min-width:170px;">${notes.join(" ")}</td>
        </tr>
      `;
    }).join("");

    const selRow = rows.find((r) => r.thetaDeg === uiState.selectedDeg) || rows[70];
    if (selRow) {
      const ex = selRow.exact || {};
      const typoTxt = selRow.bookTypo
        ? `<span class="readout-chip text-danger">⚠️ 教材原表勘误：${escHtml(
            typeof selRow.bookTypo === "string"
              ? selRow.bookTypo
              : `${selRow.bookTypo.field || "原表值"} 印刷=${selRow.bookTypo.bookPrinted ?? ""} / 精确修正=${selRow.bookTypo.corrected ?? ""}${selRow.bookTypo.note ? " · " + selRow.bookTypo.note : ""}`
          )}</span>`
        : "";
      selBar.innerHTML = `
        <span class="readout-chip">当前选中 <strong>θ = ${selRow.thetaDeg}° (P${selRow.bookPage})</strong></span>
        <span class="readout-chip">教材值：α0=<strong>${selRow.alpha0}</strong> · α1=<strong>${selRow.alpha1}</strong> · g1=<strong>${selRow.g1 == null ? "—" : selRow.g1}</strong></span>
        <span class="readout-chip muted">精确数学复核：α0=${ex.alpha0 ?? "—"} · α1=${ex.alpha1 ?? "—"} · g1=${ex.g1 ?? "—"}</span>
        ${typoTxt}
      `;
    }

    top3El.querySelectorAll("[data-pick-deg]").forEach((b) => {
      b.addEventListener("click", () => {
        uiState.selectedDeg = Number(b.dataset.pickDeg);
        if (uiState.selectedDeg > 99) uiState.scope = "all";
        refreshCosineUI(container, rows, true);
      });
    });
    window.HF_APP.utils.renderMath(top3El);

    tbody.querySelectorAll("[data-row-deg]").forEach((tr) => {
      tr.addEventListener("click", () => {
        uiState.selectedDeg = Number(tr.dataset.rowDeg);
        refreshCosineUI(container, rows, false);
      });
    });

    if (shouldScroll) {
      const targetRow = container.querySelector(`#cos-row-${uiState.selectedDeg}`);
      if (targetRow) targetRow.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function bindCosineEvents(container, rows) {
    container.querySelectorAll("[data-cscope]").forEach((b) => {
      b.addEventListener("click", () => { uiState.scope = b.dataset.cscope; renderCosineTable(container); });
    });

    const thIn = container.querySelector("#cos-theta-in");
    const a0In = container.querySelector("#cos-a0-in");
    const ic0In = container.querySelector("#cos-ic0-in");
    const icmIn = container.querySelector("#cos-icm-in");

    thIn.addEventListener("input", () => {
      uiState.thetaInput = thIn.value;
      uiState.alpha0Input = ""; uiState.ic0Input = ""; uiState.icmInput = "";
      a0In.value = ""; ic0In.value = ""; icmIn.value = "";
      const deg = Number(thIn.value);
      if (!Number.isNaN(deg) && deg >= 0 && deg <= 180) {
        uiState.selectedDeg = Math.round(deg);
        if (uiState.selectedDeg > 99 && uiState.scope === "core") uiState.scope = "all";
        refreshCosineUI(container, rows, true);
      }
    });

    a0In.addEventListener("input", () => {
      uiState.alpha0Input = a0In.value;
      uiState.ic0Input = ""; uiState.icmInput = ""; ic0In.value = ""; icmIn.value = "";
      refreshCosineUI(container, rows, true);
    });

    const onRatioInput = () => {
      uiState.ic0Input = ic0In.value;
      uiState.icmInput = icmIn.value;
      uiState.alpha0Input = ""; a0In.value = "";
      refreshCosineUI(container, rows, true);
    };
    ic0In.addEventListener("input", onRatioInput);
    icmIn.addEventListener("input", onRatioInput);

    container.querySelectorAll("[data-quick-deg]").forEach((b) => {
      b.addEventListener("click", () => {
        const d = Number(b.dataset.quickDeg);
        uiState.selectedDeg = d;
        uiState.thetaInput = String(d);
        uiState.alpha0Input = ""; uiState.ic0Input = ""; uiState.icmInput = "";
        if (d > 99) uiState.scope = "all";
        renderCosineTable(container);
      });
    });
  }

  window.HF_APP = window.HF_APP || {};
  window.HF_APP.views = window.HF_APP.views || {};
  window.HF_APP.views.cosineTable = renderCosineTable;
})();
