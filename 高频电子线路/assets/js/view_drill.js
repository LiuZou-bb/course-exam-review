// 视图 4：判断与填空规范特训（J1-J10 + 20题自测；F1-F4 逐字默写与错别字红警）
(function () {
  let activeTab = "judge";
  let topicFilter = "all";
  const fillDrafts = {};
  const fillResults = {};

  function renderDrill(container, params) {
    if (params && (params.tab === "choice" || params.tab === "judge" || params.tab === "fill")) {
      activeTab = params.tab;
    }
    const djf = window.HF_DATA.drillJudgeFill;
    const store = window.HF_APP.store;
    const st = store.getState();
    const { renderMath } = window.HF_APP.utils;

    const qc = window.HF_DATA.quizClusters || {};
    const allCls = qc.clusters || [];
    const regularCount = qc.regularClusters || allCls.filter((c) => c.groupType !== "solo").length || 18;
    const soloQCount = allCls.filter((c) => c.groupType === "solo").reduce((acc, c) => acc + (c.questionIds || []).length, 0);
    const choiceTabLabel = soloQCount > 0 ? `📘 选择知识组 (${regularCount}组+${soloQCount}散题)` : `📘 选择知识组 (${regularCount}组)`;
    const judgeDone = Object.keys(st.judgeProgress || {}).length;
    const judgeRight = Object.values(st.judgeProgress || {}).filter((x) => x.isCorrect).length;

    container.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">⚡ 选择 · 判断 · 填空规范特训</h1>
          <p class="page-subtitle">${regularCount} 组高内聚知识速查卡（+${soloQCount} 独立散题）原地记忆 + 10 大判断红线 + 4 大填空逐字默写</p>
        </div>
        <div class="tab-bar" style="margin-bottom:0;">
          <button type="button" class="btn ${activeTab === "choice" ? "active" : ""}" data-dtab="choice">${choiceTabLabel}</button>
          <button type="button" class="btn ${activeTab === "judge" ? "active" : ""}" data-dtab="judge">⚖️ 判断特训 (20题 · ${judgeRight}/${judgeDone})</button>
          <button type="button" class="btn ${activeTab === "fill" ? "active" : ""}" data-dtab="fill">✍️ 填空逐字默写 (F1–F4)</button>
        </div>
      </div>
      <div id="drill-body"></div>
    `;

    container.querySelectorAll("[data-dtab]").forEach((b) => {
      b.addEventListener("click", () => { activeTab = b.dataset.dtab; renderDrill(container); });
    });

    const bodyEl = container.querySelector("#drill-body");
    if (activeTab === "choice" && window.HF_APP.drillChoice) {
      window.HF_APP.drillChoice.render(bodyEl, container, params);
    } else if (activeTab === "judge") {
      renderJudgeTab(bodyEl, djf, st, store, container);
      renderMath(container);
    } else {
      renderFillTab(bodyEl, djf, st, store, container);
      renderMath(container);
    }
  }

  function renderJudgeTab(bodyEl, djf, st, store, root) {
    const { escHtml, fmtRich } = window.HF_APP.utils;
    const list = (djf.judgeQuestions || []).filter((q) => topicFilter === "all" || q.topicId === topicFilter);

    bodyEl.innerHTML = `
      <details class="fold-box card" open style="padding:14px 16px;">
        <summary style="font-size:15px;">🚩 10 大必考判断红线速查卡（J1–J10，点击可按方向筛选下方自测）</summary>
        <div class="grid-2" style="margin-top:12px;">
          ${djf.judgeTopics.map((t) => `
            <div id="jtopic-${escHtml(t.id)}" class="card" style="margin:0;border-left:3px solid var(--accent-rf);padding:12px;">
              <div class="card-head" style="margin-bottom:4px;">
                <span class="badge badge-rf mono">${escHtml(t.id)} · ${escHtml(t.chapter)}</span>
                <button type="button" class="btn btn-sm ${topicFilter === t.id ? "active" : ""}" data-jfilter="${escHtml(t.id)}">只练此方向</button>
              </div>
              <div style="font-weight:700;margin-bottom:4px;">${escHtml(t.title)}</div>
              <div style="font-size:13px;margin-bottom:6px;">${fmtRich(t.redline)}</div>
              <div class="chip-list">
                ${(t.relatedQuizIds || []).map((qid) => `<a href="#/quiz?q=${encodeURIComponent(qid)}" class="chip mono">${escHtml(qid)}</a>`).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      </details>

      <div class="toolbar">
        <strong style="font-size:13px;">筛选判断自测：</strong>
        <button type="button" class="btn btn-sm ${topicFilter === "all" ? "active" : ""}" data-jfilter="all">全部 20 题</button>
        ${djf.judgeTopics.map((t) => `<button type="button" class="btn btn-sm ${topicFilter === t.id ? "active" : ""}" data-jfilter="${escHtml(t.id)}">${escHtml(t.id)}</button>`).join("")}
      </div>

      ${list.map((q) => {
        const prog = st.judgeProgress[q.id];
        return `
          <article class="card">
            <div class="card-head">
              <div class="chip-list">
                <span class="badge badge-rf mono">${escHtml(q.id)}</span>
                <span class="badge badge-cyan">${escHtml(q.topicId)}</span>
                <span class="badge">${escHtml(q.basis)}</span>
              </div>
              ${prog ? `<span class="badge ${prog.isCorrect ? "badge-ok" : "badge-danger"}">${prog.isCorrect ? "✓ 正确" : "✕ 错误"}</span>` : ""}
            </div>
            <p style="font-size:15px;font-weight:500;">${fmtRich(q.statement)}</p>
            <div class="chip-list">
              ${["对", "错"].map((ans) => {
                let cls = "";
                if (prog) {
                  if (q.answer === ans) cls = "btn-ok";
                  else if (prog.selected === ans) cls = "btn-danger";
                }
                return `<button type="button" class="btn ${cls}" data-j-qid="${escHtml(q.id)}" data-j-ans="${ans}">${ans === "对" ? "✓ 对" : "✕ 错"}</button>`;
              }).join("")}
            </div>
            ${prog ? `<div class="analysis-box"><strong>标准答案：${escHtml(q.answer)}</strong> · ${fmtRich(q.explanation)}</div>` : ""}
          </article>
        `;
      }).join("")}
    `;

    bodyEl.querySelectorAll("[data-jfilter]").forEach((b) => {
      b.addEventListener("click", () => { topicFilter = b.dataset.jfilter; renderDrill(root); });
    });
    bodyEl.querySelectorAll("[data-j-qid]").forEach((b) => {
      b.addEventListener("click", () => {
        const q = djf.judgeQuestions.find((x) => x.id === b.dataset.jQid);
        if (!q) return;
        store.recordJudge(q.id, b.dataset.jAns, b.dataset.jAns === q.answer);
        renderDrill(root);
      });
    });
  }

  function renderFillTab(bodyEl, djf, st, store, root) {
    const { escHtml, fmtRich, gradeBlank, showToast } = window.HF_APP.utils;

    bodyEl.innerHTML = `
      <div class="banner-danger">
        <strong>🚨 填空严苛判词规则：</strong>系统已内置每个空的 <code>acceptedAnswers</code>（规范等效写法）与 <code>forbiddenMistakes</code>（高频错别字黑名单，如“震幅”“震荡”“带通虑波器”）。命中错别字立即触发红色拦截提示！
      </div>
      <div class="toolbar">
        <button type="button" class="btn btn-primary btn-sm" id="btn-check-all-fills">✓ 一键核对全部填空</button>
        <button type="button" class="btn btn-sm" id="btn-clear-all-fills">↺ 清空重默</button>
      </div>
      ${(djf.fillDrills || []).map((grp) => `
        <section id="fdrill-${escHtml(grp.id)}" class="card">
          <div class="card-head">
            <div>
              <span class="badge badge-rf mono">${escHtml(grp.id)} · ${escHtml(grp.chapter)}</span>
              <h3 class="card-title" style="display:inline;margin-left:6px;">${escHtml(grp.title)}</h3>
            </div>
            <span class="badge">${escHtml(grp.source)}</span>
          </div>
          <div class="banner-amber" style="margin-bottom:10px;font-size:13px;">
            <strong>⚠️ 易错警报：</strong>${fmtRich(grp.warning)}
          </div>
          ${(grp.items || []).map((it) => {
            const draft = fillDrafts[it.id] || (st.fillProgress[it.id] && st.fillProgress[it.id].values) || {};
            const resMap = fillResults[it.id] || null;
            return `
              <div class="step-card" data-fill-item="${escHtml(it.id)}">
                <div style="font-weight:600;margin-bottom:8px;">
                  <span class="badge badge-cyan mono">${escHtml(it.id)}</span> ${fmtRich(it.prompt)}
                </div>
                <div class="fill-row">
                  ${(it.blanks || []).map((b) => {
                    const val = draft[b.key] || "";
                    const g = resMap ? resMap[b.key] : null;
                    const cls = g ? (g.status === "ok" ? "is-ok" : g.status === "typo" ? "is-typo" : "is-miss") : "";
                    return `
                      <label class="fill-item">
                        <span class="badge">${escHtml(b.label)}</span>
                        <input type="text" class="fill-input ${cls}" data-fitem="${escHtml(it.id)}" data-bkey="${escHtml(b.key)}" value="${escHtml(val)}" placeholder="填写规范术语…" autocomplete="off" />
                      </label>
                    `;
                  }).join("")}
                  <button type="button" class="btn btn-sm btn-primary" data-check-fitem="${escHtml(it.id)}">核对本题</button>
                </div>
                ${resMap ? `
                  <div style="margin-top:8px;">
                    ${(it.blanks || []).map((b) => {
                      const g = resMap[b.key];
                      if (!g) return "";
                      if (g.status === "typo") {
                        return `<div class="typo-alert">🚨 ${escHtml(b.label)}：${escHtml(g.message)}</div>`;
                      }
                      if (g.status === "ok") {
                        return `<div class="text-ok" style="font-size:13px;margin:2px 0;">✓ ${escHtml(b.label)}：${escHtml(g.message)}</div>`;
                      }
                      return `<div class="text-amber" style="font-size:13px;margin:2px 0;">△ ${escHtml(b.label)}：${escHtml(g.message)}</div>`;
                    }).join("")}
                    <div class="analysis-box" style="margin-top:8px;">${fmtRich(it.explanation)}</div>
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </section>
      `).join("")}
    `;

    function collectValues(itemId) {
      const vals = {};
      bodyEl.querySelectorAll(`[data-fitem="${itemId}"]`).forEach((inp) => { vals[inp.dataset.bkey] = inp.value; });
      fillDrafts[itemId] = vals;
      return vals;
    }

    function gradeItem(it) {
      const vals = collectValues(it.id);
      const resMap = {};
      let allOk = true;
      (it.blanks || []).forEach((b) => {
        const g = gradeBlank(b, vals[b.key]);
        resMap[b.key] = g;
        if (g.status !== "ok") allOk = false;
      });
      fillResults[it.id] = resMap;
      store.recordFill(it.id, vals, allOk);
      return allOk;
    }

    bodyEl.querySelectorAll(".fill-input").forEach((inp) => {
      inp.addEventListener("input", () => {
        const id = inp.dataset.fitem;
        fillDrafts[id] = fillDrafts[id] || {};
        fillDrafts[id][inp.dataset.bkey] = inp.value;
      });
    });

    bodyEl.querySelectorAll("[data-check-fitem]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.checkFitem;
        let found = null;
        djf.fillDrills.forEach((g) => (g.items || []).forEach((it) => { if (it.id === targetId) found = it; }));
        if (!found) return;
        const ok = gradeItem(found);
        showToast(ok ? `${targetId} 全部规范命中！` : `${targetId} 存在待修正项，请看提示`, ok ? "ok" : "danger");
        renderDrill(root);
      });
    });

    bodyEl.querySelector("#btn-check-all-fills").addEventListener("click", () => {
      let okCnt = 0, total = 0;
      djf.fillDrills.forEach((g) => (g.items || []).forEach((it) => { total += 1; if (gradeItem(it)) okCnt += 1; }));
      showToast(`全部填空核对完成：${okCnt}/${total} 小题全对`, okCnt === total ? "ok" : "");
      renderDrill(root);
    });

    bodyEl.querySelector("#btn-clear-all-fills").addEventListener("click", () => {
      Object.keys(fillDrafts).forEach((k) => delete fillDrafts[k]);
      Object.keys(fillResults).forEach((k) => delete fillResults[k]);
      djf.fillDrills.forEach((g) => (g.items || []).forEach((it) => store.recordFill(it.id, {}, false)));
      renderDrill(root);
    });
  }

  window.HF_APP = window.HF_APP || {};
  window.HF_APP.views = window.HF_APP.views || {};
  window.HF_APP.views.drill = renderDrill;
})();
