// 视图 5：四大计算与综合分析大题实验室（44 分核心阵地）
(function () {
  let activeTopicId = "bp-ch2";
  const cbrtPicked = {};
  const lookupChecked = {};

  function renderBigProblems(container, params) {
    const bp = window.HF_DATA.bigProblems;
    const topics = (bp && bp.topics) || [];
    if (params && params.topic && topics.some((t) => t.id === params.topic)) {
      activeTopicId = params.topic;
    }
    const topic = topics.find((t) => t.id === activeTopicId) || topics[0];
    if (!topic) return;

    const store = window.HF_APP.store;
    const st = store.getState();
    const { escHtml, fmtRich, renderMath } = window.HF_APP.utils;

    const fr = topic.fixedRoutine;
    const hasLab = topic.id === "bp-ch2" || topic.id === "bp-ch4" || topic.id === "bp-ch7";
    const hasLookupChecked = Object.keys(lookupChecked).length > 0;

    container.innerHTML = `
      <div class="page-head" style="margin-bottom:12px;">
        <h1 class="page-title">🧪 四大计算与综合分析大题（44 分 · 固定套路 + 原题母题）</h1>
        <a href="#/cosine-table" class="btn btn-sm">📊 余弦脉冲查表器</a>
      </div>

      <div class="tab-bar" role="tablist">
        ${topics.map((t) => `
          <button type="button" class="btn btn-sm ${t.id === topic.id ? "active" : ""}" data-bp-topic="${escHtml(t.id)}">
            ${escHtml(t.chapterCode)} · ${escHtml(t.chapter)} (${escHtml(t.scoreWeight)})
          </button>
        `).join("")}
      </div>

      ${fr ? `
        <section id="bp-routine-${escHtml(topic.id)}" class="routine-card">
          <div class="card-head" style="margin-bottom:6px;">
            <div class="chip-list">
              <span class="badge badge-cyan">⚡ 固定得分套路</span>
              <span class="badge badge-origin">${escHtml(fr.roiBadge)}</span>
              <span class="badge badge-danger">${escHtml(topic.scoreWeight)}</span>
            </div>
            <span class="badge">${escHtml(topic.anchorSource)}</span>
          </div>
          <div style="font-size:13.5px;margin-bottom:6px;"><strong>📌 考题真相（有无原题）：</strong>${fmtRich(fr.sourceTruth)}</div>
          <ol class="routine-steps">
            ${(fr.steps || []).map((s) => `<li>${fmtRich(s)}</li>`).join("")}
          </ol>
          ${fr.partialCreditTip ? `<div class="partial-credit-bar">🛡️ ${fmtRich(fr.partialCreditTip)}</div>` : ""}
        </section>
      ` : ""}

      <section id="bp-${escHtml(topic.id)}" class="card">
        <div class="card-head" style="margin-bottom:8px;">
          <h2 class="card-title" style="font-size:17px;">${escHtml(topic.chapter)} · ${escHtml(topic.title)}</h2>
          <span class="badge badge-rf">${escHtml(topic.scoreWeight)}</span>
        </div>

        ${topic.id === "bp-ch2" && window.HF_APP.svgCircuits ? window.HF_APP.svgCircuits.lcParallelDiagramHtml() : ""}
        ${topic.id === "bp-ch6" && window.HF_APP.svgCircuits ? window.HF_APP.svgCircuits.envelopeDetectorDiagramHtml() : ""}
        ${topic.id === "bp-ch7" && window.HF_APP.svgCircuits ? window.HF_APP.svgCircuits.ratioDiscriminatorDiagramHtml() : ""}

        <div class="grid-2" style="margin-top:8px;">
          <div class="card" style="margin:0;background:var(--bg-elevated);">
            <h4 style="margin-bottom:6px;">📐 核心公式速记</h4>
            ${(topic.formulaCards || []).map((f) => {
              if (typeof f === "string") return `<div class="formula-box">${fmtRich(f)}</div>`;
              return `<div class="formula-box">
                ${f.name ? `<div style="font-weight:700;font-size:13px;color:var(--accent-rf);margin-bottom:2px;">${escHtml(f.name)}</div>` : ""}
                <div>${fmtRich(f.latex || "")}</div>
                ${f.note ? `<div class="muted" style="font-size:12.5px;margin-top:4px;">注：${fmtRich(f.note)}</div>` : ""}
              </div>`;
            }).join("")}
          </div>
          <div class="card" style="margin:0;border-left:3px solid var(--signal-danger);">
            <h4 style="margin-bottom:6px;">🚨 高频失分避坑清单</h4>
            <ul style="margin-bottom:0;">
              ${(topic.pitfalls || []).map((p) => `<li>${fmtRich(p)}</li>`).join("")}
            </ul>
          </div>
        </div>
      </section>

      ${topic.id === "bp-ch7" && topic.sCurveComparison ? renderCh7SCurveTableHtml(topic.sCurveComparison) : ""}

      <section>
        <h3 style="margin:14px 0 10px;">✍️ 原题母题与换数套路例题（共 ${(topic.examples || []).length} 题）</h3>
        ${(topic.examples || []).map((ex) => renderExampleHtml(ex, st)).join("")}
      </section>

      ${hasLab ? `
        <details id="bp-lab-details" class="fold-box card" style="padding:12px 14px;">
          <summary style="font-size:14.5px;">🎛️ 展开交互演示仪（直观理解原理波形，默认折叠省屏）</summary>
          <div id="bp-lab-slot" style="margin-top:12px;"></div>
        </details>
      ` : ""}

      ${topic.id === "bp-ch4" ? `
        <details class="fold-box card" style="padding:12px 14px;" ${hasLookupChecked ? "open" : ""}>
          <summary style="font-size:14.5px;">🎯 展开第 4 章“算 α0 → 反查 θc → 读 α1”实操查表练习（4 题）</summary>
          <div style="margin-top:10px;">${renderCh4LookupDrillsHtml(topic.lookupDrills || [])}</div>
        </details>
      ` : ""}
    `;

    // 交互演示仪随折叠面板展开时按需挂载（确保 SVG 尺寸与 KaTeX 完美渲染）
    const labDetails = container.querySelector("#bp-lab-details");
    if (labDetails) {
      let mounted = false;
      const mountNow = () => {
        if (mounted) return;
        mounted = true;
        const labSlot = container.querySelector("#bp-lab-slot");
        const labs = window.HF_APP.svgLabs || {};
        if (topic.id === "bp-ch2" && labs.mountLcResonanceLab) labs.mountLcResonanceLab(labSlot);
        else if (topic.id === "bp-ch4" && labs.mountClassCWaveLab) labs.mountClassCWaveLab(labSlot);
        else if (topic.id === "bp-ch7") {
          labSlot.innerHTML = `<div id="bp7-chain"></div><div id="bp7-rd"></div>`;
          if (labs.mountSignalChainLab) labs.mountSignalChainLab(labSlot.querySelector("#bp7-chain"), topic.signalChain);
          if (labs.mountRatioDiscriminatorLab) labs.mountRatioDiscriminatorLab(labSlot.querySelector("#bp7-rd"));
        }
      };
      labDetails.addEventListener("toggle", () => { if (labDetails.open) mountNow(); });
    }

    bindBigProblemEvents(container, topic);
    renderMath(container);
  }

  function renderCh4LookupDrillsHtml(drills) {
    if (!drills.length) return "";
    const { escHtml, fmtRich } = window.HF_APP.utils;
    return `
      <section class="card">
        <div class="card-head">
          <h3 class="card-title">🎯 第 4 章无计算器“算 $\\alpha_0$ → 反查 $\\theta_c$ → 读 $\\alpha_1$”交互训练</h3>
          <a href="#/cosine-table" class="btn btn-sm">去查表器对照 →</a>
        </div>
        <div class="grid-2">
          ${drills.map((d) => {
            const chk = lookupChecked[d.id];
            return `
              <div class="step-card">
                <div style="margin-bottom:6px;">
                  <span class="badge badge-rf mono">${escHtml(d.id)}</span>
                  <strong>已知：${fmtRich(d.given)}</strong>
                </div>
                <div class="fill-row">
                  <label class="fill-item"><span>$\\theta_c(°)$</span><input type="number" class="fill-input" style="min-width:84px;width:90px;" id="ld-th-${escHtml(d.id)}" placeholder="角度" value="${chk ? escHtml(chk.th) : ""}" /></label>
                  <label class="fill-item"><span>$\\alpha_1$</span><input type="text" class="fill-input" style="min-width:84px;width:90px;" id="ld-a1-${escHtml(d.id)}" placeholder="0.xxx" value="${chk ? escHtml(chk.a1) : ""}" /></label>
                  <button type="button" class="btn btn-sm btn-primary" data-check-ld="${escHtml(d.id)}">核对</button>
                </div>
                ${chk ? `
                  <div class="analysis-box">
                    <strong class="${chk.ok ? "text-ok" : "text-danger"}">${chk.ok ? "✓ 查表精准命中！" : "△ 请复核查表值"}</strong>
                    <div>参考答案：$\\alpha_0=${d.alpha0} \\Rightarrow \\theta_c=${d.targetThetaDeg}^\\circ,\\; \\alpha_1=${d.expectedAlpha1},\\; g_1=${d.expectedG1}$。${fmtRich(d.tip)}</div>
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </div>
      </section>
    `;
  }

  function renderCh7SCurveTableHtml(sc) {
    const { fmtRich } = window.HF_APP.utils;
    return `
      <section class="card">
        <div class="card-head">
          <h3 class="card-title">📊 比例鉴频器 vs 相位鉴频器三态极性对比表</h3>
          <span class="badge badge-danger">口径 K4 必背</span>
        </div>
        <div class="banner-danger" style="font-size:13px;margin-bottom:10px;">${fmtRich(sc.correctionAlert)}</div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>频偏条件</th><th>次级阻抗 $X_2$</th><th>$|\\dot{U}_{D1}|$ 变化</th><th>$|\\dot{U}_{D2}|$ 变化</th><th>比例鉴频 $u_o$</th><th>相位鉴频对比</th></tr></thead>
            <tbody>
              ${(sc.rows || []).map((r) => `
                <tr>
                  <td><strong>${fmtRich(r.condition)}</strong></td>
                  <td>${fmtRich(r.X2Sign)}</td>
                  <td>${fmtRich(r.uD1Trend)}</td>
                  <td>${fmtRich(r.uD2Trend)}</td>
                  <td><strong class="text-ok">${fmtRich(r.ratioOutput)}</strong></td>
                  <td class="muted">${fmtRich(r.phaseOutput)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderExampleHtml(ex, st) {
    const { escHtml, fmtRich } = window.HF_APP.utils;
    const pickedKey = cbrtPicked[ex.id] || "";

    return `
      <article class="card">
        <div class="card-head">
          <div class="chip-list" style="align-items:center;">
            ${ex.originBadge ? `<span class="badge ${ex.isTextbookOriginal ? "badge-origin" : "badge-variant"}">${escHtml(ex.originBadge)}</span>` : `<span class="badge badge-amber">${escHtml(ex.tag)}</span>`}
            <span class="badge badge-rf mono">${escHtml(ex.id)}</span>
            <h4 class="card-title" style="margin:0;">${escHtml(ex.title)}</h4>
          </div>
          <button type="button" class="btn btn-sm" data-toggle-all-steps="${escHtml(ex.id)}">展开/收起步骤</button>
        </div>
        <div class="kc-block kc-def" style="margin-bottom:10px;">
          <strong>【题目】</strong>${fmtRich(ex.problem)}
        </div>

        ${Array.isArray(ex.cbrtOptions) && ex.cbrtOptions.length ? `
          <div class="banner-info" style="margin-bottom:10px;">
            <strong>🧮 第 6 章无计算器立方根参考选项自检器（口径 K3：先手算 $3\\pi r_d/R$，再点击对应参考选项）：</strong>
            <div class="cbrt-grid">
              ${ex.cbrtOptions.map((opt) => {
                let cls = "";
                if (pickedKey) {
                  if (opt.isCorrect) cls = "correct";
                  else if (pickedKey === opt.key) cls = "wrong";
                }
                return `
                  <button type="button" class="cbrt-btn ${cls}" data-cbrt-ex="${escHtml(ex.id)}" data-cbrt-key="${escHtml(opt.key)}">
                    <span class="badge badge-rf mono">${escHtml(opt.key)}</span>
                    <span class="mono">$\\sqrt[3]{${escHtml(opt.radicand)}} \\approx ${opt.thetaRad}\\text{ rad}\\;(${opt.thetaDeg}^\\circ),\\; \\cos\\theta \\approx ${opt.cosTheta}$</span>
                  </button>
                `;
              }).join("")}
            </div>
            ${pickedKey ? (() => {
              const hit = ex.cbrtOptions.find((o) => o.key === pickedKey);
              return hit && hit.isCorrect
                ? `<div class="text-ok" style="font-weight:700;font-size:13px;">✓ 自检命中！牢记 $\\theta=${hit.thetaRad}\\text{ rad} (${hit.thetaDeg}^\\circ)$，切忌把弧度数直接当度数算 $\\cos$！</div>`
                : `<div class="text-danger" style="font-weight:700;font-size:13px;">✕ 被开方数或换算未对齐，请重新核对手算 $3\\pi r_d/R$（绿色项为本题匹配参考值）。</div>`;
            })() : ""}
          </div>
        ` : ""}

        <div data-steps-wrap="${escHtml(ex.id)}">
          ${(ex.steps || []).map((s, idx) => {
            const stepNo = typeof s.step === "number" || /^\d+$/.test(String(s.step || "")) ? s.step : (idx + 1);
            const stepTitle = typeof s.step === "string" && !/^\d+$/.test(s.step.trim()) ? `：${fmtRich(s.step)}` : "";
            return `
            <div class="step-card">
              <div class="step-head">
                <strong>第 ${escHtml(stepNo)} 步${stepTitle}</strong>
                <span class="badge">先看提示尝试手算，再核对推导</span>
              </div>
              <details class="fold-box" style="margin-top:6px;">
                <summary>💡 查看思路提示（不剧透完整算式）</summary>
                <div style="margin-top:6px;font-size:13.5px;">${fmtRich(s.hint)}</div>
              </details>
              <details class="fold-box" style="margin-top:6px;">
                <summary>📐 展开完整手算推导</summary>
                <div class="formula-box" style="margin-top:6px;">${fmtRich(s.derivation)}</div>
              </details>
            </div>
          `;
          }).join("")}
        </div>

        <details class="fold-box" style="border-color:var(--signal-ok);">
          <summary>🏁 查看最终标准答案与踩分点清单</summary>
          <div class="analysis-box" style="margin-top:8px;">
            <strong>最终答案：</strong>${fmtRich(ex.finalAnswer)}
          </div>
          <div style="margin-top:8px;">
            <div style="font-size:13px;font-weight:700;margin-bottom:4px;">✅ 考场踩分点自检勾选（自动持久化）：</div>
            ${(ex.scoringPoints || []).map((sp, sIdx) => {
              const ckKey = `${ex.id}-sp${sIdx}`;
              const checked = Boolean(st.bigChecklist[ckKey]);
              return `<label class="check-item"><input type="checkbox" data-bp-ck="${escHtml(ckKey)}" ${checked ? "checked" : ""} /><span>${fmtRich(sp)}</span></label>`;
            }).join("")}
          </div>
        </details>
      </article>
    `;
  }

  function bindBigProblemEvents(container, topic) {
    const store = window.HF_APP.store;
    const { showToast } = window.HF_APP.utils;

    container.querySelectorAll("[data-bp-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTopicId = btn.dataset.bpTopic;
        renderBigProblems(container);
      });
    });

    container.querySelectorAll("[data-check-ld]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.checkLd;
        const drill = (topic.lookupDrills || []).find((d) => d.id === id);
        if (!drill) return;
        const thStr = (container.querySelector(`#ld-th-${id}`) || {}).value || "";
        const a1Str = (container.querySelector(`#ld-a1-${id}`) || {}).value || "";
        const thOk = Math.abs(Number(thStr) - drill.targetThetaDeg) <= 1;
        const a1Ok = Math.abs(Number(a1Str) - drill.expectedAlpha1) <= 0.005;
        lookupChecked[id] = { th: thStr, a1: a1Str, ok: thOk && a1Ok };
        showToast(thOk && a1Ok ? `${id} 查表完全正确！` : `${id} 请再核对角度或 α1`, thOk && a1Ok ? "ok" : "danger");
        renderBigProblems(container);
      });
    });

    container.querySelectorAll("[data-cbrt-ex]").forEach((btn) => {
      btn.addEventListener("click", () => {
        cbrtPicked[btn.dataset.cbrtEx] = btn.dataset.cbrtKey;
        renderBigProblems(container);
      });
    });

    container.querySelectorAll("[data-toggle-all-steps]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const wrap = container.querySelector(`[data-steps-wrap="${btn.dataset.toggleAllSteps}"]`);
        if (!wrap) return;
        const allD = Array.from(wrap.querySelectorAll("details"));
        const anyClosed = allD.some((d) => !d.open);
        allD.forEach((d) => { d.open = anyClosed; });
      });
    });

    container.querySelectorAll("[data-bp-ck]").forEach((cb) => {
      cb.addEventListener("change", () => store.toggleBigCheck(cb.dataset.bpCk));
    });
  }

  window.HF_APP = window.HF_APP || {};
  window.HF_APP.views = window.HF_APP.views || {};
  window.HF_APP.views.bigProblems = renderBigProblems;
})();
