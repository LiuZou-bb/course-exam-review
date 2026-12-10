// 特训页 Tab：选择知识组（12 组知识/套路速查卡 + 题目原地折叠，无乱序、不跳转）
(function () {
  let catFilter = "all"; // all | concept | non_concept
  const openClusterIds = new Set();
  const multiDraft = {};

  function normMulti(str) {
    return String(str || "").toUpperCase().replace(/[^A-F]/g, "").split("").sort().join("");
  }

  function typeLabel(t) {
    return t === "judge" ? "判断" : t === "multi" ? "多选" : "单选";
  }

  function renderClusterQuestion(q, idx, st) {
    const { escHtml, fmtRich, renderImagesHtml } = window.HF_APP.utils;
    const prog = st.quizProgress[q.id];
    const isMultiEditing = q.type === "multi" && (!prog || Object.prototype.hasOwnProperty.call(multiDraft, q.id));
    const draftSel = multiDraft[q.id] || [];
    const normAns = q.type === "multi" ? normMulti(q.answer) : q.answer;
    const ma = q.memoryAid || null;
    const verified = q.verifiedAnalysis || q.rawAnalysis || "无解析";

    return `
      <article id="dc-q-${escHtml(q.id)}" class="card">
        <div class="card-head" style="margin-bottom:6px;">
          <div class="chip-list">
            <span class="badge badge-rf mono">#${idx + 1} · ${escHtml(q.id)}</span>
            <span class="badge">${escHtml(q.chapter)}</span>
            <span class="badge badge-cyan">${typeLabel(q.type)}</span>
          </div>
          ${q.type === "multi" && prog && !isMultiEditing ? `<button type="button" class="btn btn-sm" data-dc-redo="${escHtml(q.id)}">↺ 重做</button>` : ""}
        </div>
        <div style="font-size:14.5px;font-weight:500;margin-bottom:6px;">${fmtRich(q.stemText)}</div>
        ${renderImagesHtml(q.stemImages, `${q.id} 题干配图`)}
        <div class="opt-list">
          ${(q.options || []).map((o) => {
            let cls = "";
            if (isMultiEditing) {
              if (draftSel.includes(o.key)) cls = "selected";
            } else if (prog) {
              const isAns = q.type === "multi" ? normAns.includes(o.key) : normAns === o.key;
              const isPicked = q.type === "multi" ? String(prog.selected).includes(o.key) : prog.selected === o.key;
              if (isAns) cls = "correct";
              else if (isPicked) cls = "wrong";
            }
            return `
              <button type="button" class="opt-btn ${cls}" data-dc-qid="${escHtml(q.id)}" data-dc-key="${escHtml(o.key)}" data-dc-type="${q.type}">
                <span class="opt-key">${escHtml(o.key)}</span>
                <div style="flex:1;min-width:0;">
                  ${o.text ? `<div>${fmtRich(o.text)}</div>` : ""}
                  ${renderImagesHtml(o.images, `${q.id} 选项 ${o.key}`)}
                </div>
              </button>
            `;
          }).join("")}
        </div>
        ${isMultiEditing ? `
          <div class="chip-list">
            <button type="button" class="btn btn-primary btn-sm" data-dc-submit="${escHtml(q.id)}">${prog ? "重新提交多选" : "提交多选核对"}（已选：${draftSel.join("") || "无"}）</button>
            ${prog ? `<button type="button" class="btn btn-sm" data-dc-cancel="${escHtml(q.id)}">取消重做</button>` : ""}
          </div>
        ` : ""}
        ${prog && !isMultiEditing ? `
          <div class="memory-aid-card" style="margin-top:8px;">
            <div style="margin-bottom:6px;font-size:13px;">
              <strong class="${prog.isCorrect ? "text-ok" : "text-danger"}">${prog.isCorrect ? "✓ 回答正确" : "✕ 回答错误"}</strong>
              · 你的选择：<strong class="mono">${escHtml(prog.selected)}</strong> · 标准答案：<strong class="mono text-ok">${escHtml(normAns)}</strong>
            </div>
            ${ma && ma.memoryHook ? `<div class="memory-hook-line">⚡ 秒记口诀：${fmtRich(ma.memoryHook)}</div>` : ""}
            <div class="memory-verified-sub" style="margin-top:4px;padding-top:6px;"><strong>核实解析：</strong>${fmtRich(verified)}</div>
          </div>
        ` : ""}
      </article>
    `;
  }

  function renderClusterCard(cl, qs, st) {
    const { escHtml, fmtRich } = window.HF_APP.utils;
    const isOpen = openClusterIds.has(cl.id);
    const total = qs.length;
    const passed = qs.filter((q) => st.quizProgress[q.id] && st.quizProgress[q.id].isCorrect).length;
    const cleared = total > 0 && passed === total;
    const badgeMap = {
      concept: { text: "🧠 考概念", bCls: "badge-cyan", cCls: "" },
      formula: { text: "📐 公式判别", bCls: "badge-formula", cCls: "cl-formula" },
      calc: { text: "🧮 定量速算", bCls: "badge-amber", cCls: "cl-calc" },
      diagram: { text: "🖼️ 识图看波", bCls: "badge-ok", cCls: "cl-diagram" },
    };
    const bm = badgeMap[cl.subCategory] || badgeMap.concept;

    return `
      <section id="cluster-card-${escHtml(cl.id)}" class="cluster-card ${bm.cCls} ${cleared ? "cl-cleared" : ""}">
        <div class="card-head" style="margin-bottom:6px;">
          <div class="chip-list">
            <span class="badge badge-rf mono">${escHtml(cl.id)}</span>
            <span class="badge">${escHtml(cl.chapterTag || "")}</span>
            <span class="badge ${bm.bCls}">${escHtml(bm.text)}</span>
          </div>
          <span class="badge ${cleared ? "badge-ok" : "badge-rf"} mono">
            ${cleared ? `✓ 已通关 ${passed}/${total}` : `已过 ${passed}/${total}`}
          </span>
        </div>
        <h3 style="font-size:16px;margin-bottom:6px;">${fmtRich(cl.title)}</h3>
        <div class="cluster-redline"><strong>🚩 核心红线：</strong>${fmtRich(cl.redline)}</div>
        ${(cl.keyPoints || []).length ? `
          <ul class="cluster-kp-list">
            ${cl.keyPoints.map((kp) => `<li>${fmtRich(kp)}</li>`).join("")}
          </ul>
        ` : ""}
        <div class="memory-hook-line" style="margin-bottom:0;">⚡ 秒记口诀：${fmtRich(cl.memoryHook)}</div>

        <details class="fold-box cluster-fold" data-cid="${escHtml(cl.id)}" ${isOpen ? "open" : ""}>
          <summary>
            <span>📂 展开本组对应题目（共 ${total} 题 · 已过 ${passed}/${total}）</span>
            <span class="badge">${isOpen ? "点击收起 ▲" : "原地展开 ▼"}</span>
          </summary>
          <div class="cluster-fold-body">
            ${qs.map((q, i) => renderClusterQuestion(q, i, st)).join("")}
          </div>
        </details>
      </section>
    `;
  }

  function render(bodyEl, root, params) {
    const store = window.HF_APP.store;
    const st = store.getState();
    const { showToast, renderMath, pulseAnchor } = window.HF_APP.utils;
    const allClusters = (window.HF_DATA && window.HF_DATA.quizClusters && window.HF_DATA.quizClusters.clusters) || [];
    const allQs = store.getAllQuestions();
    const qById = new Map(allQs.map((q) => [q.id, q]));

    if (params && params.cluster) {
      openClusterIds.add(params.cluster);
      catFilter = "all";
    }

    const cntConcept = allClusters.filter((c) => c.category === "concept").length;
    const cntNonConcept = allClusters.filter((c) => c.category === "non_concept").length;
    const visibleClusters = allClusters.filter((c) => catFilter === "all" || c.category === catFilter);

    bodyEl.innerHTML = `
      <div class="view-mode-bar card" style="padding:10px 14px;margin-bottom:14px;">
        <div class="chip-list">
          <button type="button" class="btn btn-sm ${catFilter === "all" ? "active" : ""}" data-dccat="all">全部 (${allClusters.length}组)</button>
          <button type="button" class="btn btn-sm ${catFilter === "concept" ? "active" : ""}" data-dccat="concept">🧠 考概念 (${cntConcept}组)</button>
          <button type="button" class="btn btn-sm ${catFilter === "non_concept" ? "active" : ""}" data-dccat="non_concept">⚡ 非概念·公式/速算/识图 (${cntNonConcept}组)</button>
        </div>
        <div class="chip-list">
          <button type="button" class="btn btn-sm" id="dc-expand-all">📂 全部展开</button>
          <button type="button" class="btn btn-sm" id="dc-collapse-all">📁 全部收起</button>
        </div>
      </div>

      <div id="dc-clusters-wrap">
        ${visibleClusters.map((cl) => {
          const qs = (cl.questionIds || []).map((id) => qById.get(id)).filter(Boolean);
          return renderClusterCard(cl, qs, st);
        }).join("")}
      </div>
    `;

    const rerender = () => render(bodyEl, root);

    bodyEl.querySelectorAll("[data-dccat]").forEach((b) => {
      b.addEventListener("click", () => { catFilter = b.dataset.dccat; rerender(); });
    });
    bodyEl.querySelector("#dc-expand-all").addEventListener("click", () => {
      visibleClusters.forEach((c) => openClusterIds.add(c.id));
      rerender();
    });
    bodyEl.querySelector("#dc-collapse-all").addEventListener("click", () => {
      openClusterIds.clear();
      rerender();
    });

    bodyEl.querySelectorAll("details.cluster-fold[data-cid]").forEach((det) => {
      det.addEventListener("toggle", () => {
        const cid = det.dataset.cid;
        if (det.open) openClusterIds.add(cid);
        else openClusterIds.delete(cid);
        const badge = det.querySelector("summary .badge");
        if (badge) badge.textContent = det.open ? "点击收起 ▲" : "原地展开 ▼";
      });
    });

    bodyEl.querySelectorAll("[data-dc-qid]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (e.target.closest("[data-lightbox-img]")) return;
        const qid = btn.dataset.dcQid;
        const key = btn.dataset.dcKey;
        const type = btn.dataset.dcType;
        const q = qById.get(qid);
        if (!q) return;
        if (type === "multi") {
          const hasDraft = Object.prototype.hasOwnProperty.call(multiDraft, qid);
          const cur = hasDraft ? multiDraft[qid] : [];
          multiDraft[qid] = cur.includes(key) ? cur.filter((k) => k !== key) : cur.concat(key).sort();
          rerender();
        } else {
          store.recordQuizAnswer(qid, key, key === q.answer);
          rerender();
        }
      });
    });

    bodyEl.querySelectorAll("[data-dc-redo]").forEach((b) => b.addEventListener("click", () => { multiDraft[b.dataset.dcRedo] = []; rerender(); }));
    bodyEl.querySelectorAll("[data-dc-cancel]").forEach((b) => b.addEventListener("click", () => { delete multiDraft[b.dataset.dcCancel]; rerender(); }));
    bodyEl.querySelectorAll("[data-dc-submit]").forEach((b) => {
      b.addEventListener("click", () => {
        const qid = b.dataset.dcSubmit;
        const q = qById.get(qid);
        const picked = (multiDraft[qid] || []).slice().sort().join("");
        if (!picked) { showToast("请先勾选至少一个选项", "danger"); return; }
        store.recordQuizAnswer(qid, picked, picked === normMulti(q.answer));
        delete multiDraft[qid];
        rerender();
      });
    });

    renderMath(bodyEl);
    if (params && params.cluster) {
      pulseAnchor(`cluster-card-${params.cluster}`);
    }
  }

  window.HF_APP = window.HF_APP || {};
  window.HF_APP.drillChoice = { render };
})();
