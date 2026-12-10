// 视图 7：100 分禁计算器仿真模拟考场（90 分钟倒计时、自动判分、内嵌表/立方根与大题自评）
(function () {
  let timerHandle = null;
  let timerRunning = false;

  function fmtSec(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function stopTimer() {
    if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
    timerRunning = false;
  }

  function computeExamScores(exam, draft) {
    const { gradeBlank } = window.HF_APP.utils;
    let choiceScore = 0, judgeScore = 0, fillScore = 0, bigScore = 0;
    const fillDetail = {};

    exam.sections.choice.items.forEach((q) => {
      if (draft.answers[q.id] === q.answer) choiceScore += q.score;
    });
    exam.sections.judge.items.forEach((q) => {
      if (draft.answers[q.id] === q.answer) judgeScore += q.score;
    });
    exam.sections.fill.items.forEach((q) => {
      fillDetail[q.id] = {};
      (q.blanks || []).forEach((b) => {
        const key = `${q.id}__${b.key}`;
        const g = gradeBlank(b, draft.answers[key] || "");
        fillDetail[q.id][b.key] = g;
        if (g.status === "ok") fillScore += 1;
      });
    });
    exam.sections.big.items.forEach((b) => {
      const val = Number((draft.bigScores && draft.bigScores[b.id]) || 0);
      bigScore += Math.min(b.score, Math.max(0, Number.isNaN(val) ? 0 : val));
    });

    return {
      choiceScore, judgeScore, fillScore, bigScore,
      total: choiceScore + judgeScore + fillScore + bigScore,
      fillDetail,
    };
  }

  function renderMockExam(container) {
    const exam = window.HF_DATA.mockExam;
    const store = window.HF_APP.store;
    const st = store.getState();
    const draft = Object.assign({ answers: {}, bigDrafts: {}, bigScores: {}, remainingSec: exam.durationMinutes * 60, submitted: false }, st.examDraft || {});
    const { escHtml, fmtRich, renderImagesHtml, renderMath } = window.HF_APP.utils;
    const scores = draft.submitted ? computeExamScores(exam, draft) : null;

    container.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">📝 ${escHtml(exam.title)}</h1>
          <p class="page-subtitle">满分 ${exam.totalScore} 分 · 闭卷 ${exam.durationMinutes} 分钟 · 客观题与填空自动判分（含错别字诊断），四大题提供原位附表与评分细则自评</p>
        </div>
      </div>

      <div class="banner-danger" style="font-size:13px;">
        <strong>🚫 考场禁带计算器纪律：</strong>${exam.instructions.map((s) => fmtRich(s)).join(" ｜ ")}
      </div>

      <div class="exam-sticky-bar">
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="badge badge-danger">禁计算器</span>
          <span id="exam-timer-txt" class="exam-timer ${draft.remainingSec <= 600 ? "urgent" : ""}">${fmtSec(draft.remainingSec)}</span>
          <button type="button" class="btn btn-sm" id="btn-exam-timer">${timerRunning ? "⏸ 暂停计时" : "▶ 开始计时"}</button>
        </div>
        <div class="chip-list">
          ${!draft.submitted
            ? `<button type="button" class="btn btn-primary btn-sm" id="btn-exam-submit">🏁 交卷并自动判分</button>`
            : `<button type="button" class="btn btn-ok btn-sm" id="btn-exam-save-score">💾 保存大题自评总分 (${scores.total}/100)</button>`}
          <button type="button" class="btn btn-sm" id="btn-exam-reset">↺ 重置重考</button>
        </div>
      </div>

      ${draft.submitted ? `
        <div class="card banner-info" id="exam-score-panel">
          <div class="card-head">
            <h3 class="card-title">🎯 仿真模考成绩单：<span class="mono" style="font-size:22px;color:var(--accent-rf);">${scores.total} / 100 分</span></h3>
            <span class="badge badge-rf">选择 ${scores.choiceScore}/30 · 判断 ${scores.judgeScore}/10 · 填空 ${scores.fillScore}/16 · 四大题 ${scores.bigScore}/44</span>
          </div>
          <div class="muted" style="font-size:13px;">请在下方第四大题对照展开的“分步解答与评分细则”勾选或调整每题自评分，随后点击上方“保存大题自评总分”记入历史成绩。</div>
        </div>
      ` : ""}

      <div class="exam-layout">
        <div id="exam-paper-col">
          <section class="card">
            <h2 class="card-title" style="margin-bottom:10px;">${escHtml(exam.sections.choice.title)}（${exam.sections.choice.totalPoints} 分）</h2>
            ${exam.sections.choice.items.map((q) => {
              const picked = draft.answers[q.id] || "";
              return `
                <article id="ex-${escHtml(q.id)}" class="step-card">
                  <div style="margin-bottom:6px;">
                    <span class="badge badge-rf mono">${q.order}. ${escHtml(q.id)} (${q.score}分)</span>
                    <span class="badge">${escHtml(q.chapterCode)}</span>
                  </div>
                  <div style="font-weight:500;margin-bottom:6px;">${fmtRich(q.stemText)}</div>
                  ${renderImagesHtml(q.stemImages, `${q.id} 题干图`)}
                  <div class="opt-list">
                    ${(q.options || []).map((o) => {
                      let cls = picked === o.key ? "selected" : "";
                      if (draft.submitted) {
                        if (o.key === q.answer) cls = "correct";
                        else if (picked === o.key) cls = "wrong";
                      }
                      return `<button type="button" class="opt-btn ${cls}" ${draft.submitted ? "disabled" : ""} data-ex-ans="${escHtml(q.id)}" data-ex-val="${escHtml(o.key)}">
                        <span class="opt-key">${escHtml(o.key)}</span>
                        <div style="flex:1;">${o.text ? fmtRich(o.text) : ""}${renderImagesHtml(o.images, `${q.id} ${o.key}`)}</div>
                      </button>`;
                    }).join("")}
                  </div>
                  ${draft.submitted ? `<div class="analysis-box"><strong>标准答案：${escHtml(q.answer)}</strong> · ${fmtRich(q.analysis)}</div>` : ""}
                </article>
              `;
            }).join("")}
          </section>

          <section class="card">
            <h2 class="card-title" style="margin-bottom:10px;">${escHtml(exam.sections.judge.title)}（${exam.sections.judge.totalPoints} 分）</h2>
            ${exam.sections.judge.items.map((q) => {
              const picked = draft.answers[q.id] || "";
              return `
                <article id="ex-${escHtml(q.id)}" class="step-card">
                  <div style="margin-bottom:6px;">
                    <span class="badge badge-cyan mono">${q.order}. ${escHtml(q.id)} (${q.score}分)</span>
                    <span class="badge">${escHtml(q.mappedTopic)}</span>
                  </div>
                  <p style="font-weight:500;">${fmtRich(q.statement)}</p>
                  <div class="chip-list">
                    ${["对", "错"].map((v) => {
                      let cls = picked === v ? "active" : "";
                      if (draft.submitted) {
                        if (v === q.answer) cls = "btn-ok";
                        else if (picked === v) cls = "btn-danger";
                      }
                      return `<button type="button" class="btn btn-sm ${cls}" ${draft.submitted ? "disabled" : ""} data-ex-ans="${escHtml(q.id)}" data-ex-val="${v}">${v}</button>`;
                    }).join("")}
                  </div>
                  ${draft.submitted ? `<div class="analysis-box"><strong>标准答案：${escHtml(q.answer)}</strong> · ${fmtRich(q.analysis)}</div>` : ""}
                </article>
              `;
            }).join("")}
          </section>

          <section class="card">
            <h2 class="card-title" style="margin-bottom:10px;">${escHtml(exam.sections.fill.title)}（${exam.sections.fill.totalPoints} 分）</h2>
            ${exam.sections.fill.items.map((q) => `
              <article id="ex-${escHtml(q.id)}" class="step-card">
                <div style="margin-bottom:6px;">
                  <span class="badge badge-amber mono">${q.order}. ${escHtml(q.id)} (${q.blanks.length}分)</span>
                  <span class="badge">${escHtml(q.mappedDirection)}</span>
                </div>
                <p style="font-weight:500;">${fmtRich(q.prompt)}</p>
                <div class="fill-row">
                  ${(q.blanks || []).map((b) => {
                    const k = `${q.id}__${b.key}`;
                    const val = draft.answers[k] || "";
                    const g = scores ? scores.fillDetail[q.id][b.key] : null;
                    const cls = g ? (g.status === "ok" ? "is-ok" : g.status === "typo" ? "is-typo" : "is-miss") : "";
                    return `<label class="fill-item"><span class="badge">${escHtml(b.label)}</span>
                      <input type="text" class="fill-input ${cls}" ${draft.submitted ? "disabled" : ""} data-ex-fill="${escHtml(k)}" value="${escHtml(val)}" placeholder="填规范术语" />
                    </label>`;
                  }).join("")}
                </div>
                ${scores ? `
                  <div style="margin-top:6px;">
                    ${(q.blanks || []).map((b) => {
                      const g = scores.fillDetail[q.id][b.key];
                      if (g.status === "typo") return `<div class="typo-alert">🚨 ${escHtml(b.label)}：${escHtml(g.message)}</div>`;
                      return `<div class="${g.status === "ok" ? "text-ok" : "text-amber"}" style="font-size:13px;">${g.status === "ok" ? "✓" : "△"} ${escHtml(b.label)}：${escHtml(g.message)}</div>`;
                    }).join("")}
                    <div class="analysis-box" style="margin-top:6px;">${fmtRich(q.analysis)}</div>
                  </div>
                ` : ""}
              </article>
            `).join("")}
          </section>

          <div id="exam-big-section"></div>
        </div>

        <aside id="exam-sheet-col" class="exam-sheet"></aside>
      </div>
    `;

    renderExamBigSection(container.querySelector("#exam-big-section"), exam, draft);
    renderExamSheet(container.querySelector("#exam-sheet-col"), exam, draft, scores, st.examHistory || []);
    bindMockExamEvents(container, exam, draft);
    renderMath(container);
  }

  function renderExamBigSection(slotEl, exam, draft) {
    const { escHtml, fmtRich } = window.HF_APP.utils;
    slotEl.innerHTML = `
      <section class="card">
        <h2 class="card-title" style="margin-bottom:10px;">${escHtml(exam.sections.big.title)}（${exam.sections.big.totalPoints} 分）</h2>
        ${exam.sections.big.items.map((b) => `
          <article id="ex-${escHtml(b.id)}" class="step-card">
            <div class="card-head">
              <div>
                <span class="badge badge-danger mono">大题 ${b.order} · ${escHtml(b.id)} (${b.score}分)</span>
                <span class="badge badge-rf">${escHtml(b.chapterCode)}</span>
                <strong style="margin-left:6px;">${escHtml(b.title)}</strong>
              </div>
            </div>
            <div style="margin-bottom:8px;">${fmtRich(b.stem)}</div>

            ${Array.isArray(b.embeddedCosineTable) && b.embeddedCosineTable.length ? `
              <div class="banner-info" style="margin:8px 0;">
                <strong>📊 试卷附表：余弦脉冲分解系数摘录表（$68^\\circ \\sim 82^\\circ$，考场原位直查）</strong>
                <div class="table-wrap" style="margin-top:6px;">
                  <table class="data-table">
                    <thead><tr><th>$\\theta (°)$</th><th>$\\cos\\theta$</th><th>$\\alpha_0$</th><th>$\\alpha_1$</th><th>$g_1$</th></tr></thead>
                    <tbody>
                      ${b.embeddedCosineTable.map((r) => `
                        <tr class="${r.thetaDeg === 70 || r.thetaDeg === 75 || r.thetaDeg === 80 ? "row-highlight" : ""}">
                          <td class="mono"><strong>${r.thetaDeg}°</strong></td>
                          <td class="mono">${r.cosTheta}</td>
                          <td class="mono"><strong>${r.alpha0}</strong></td>
                          <td class="mono"><strong>${r.alpha1}</strong></td>
                          <td class="mono">${r.g1}</td>
                        </tr>
                      `).join("")}
                    </tbody>
                  </table>
                </div>
              </div>
            ` : ""}

            ${Array.isArray(b.embeddedCbrtOptions) && b.embeddedCbrtOptions.length ? `
              <div class="banner-info" style="margin:8px 0;">
                <strong>🧮 试卷附带立方根参考选项表（严禁使用计算器，请手算被开方数后对照选用）：</strong>
                <ul style="margin:6px 0 0;">
                  ${b.embeddedCbrtOptions.map((o) => `<li><strong>${escHtml(o.key)}.</strong> ${fmtRich(o.expr)}</li>`).join("")}
                </ul>
              </div>
            ` : ""}

            <textarea class="draft-area" data-big-draft="${escHtml(b.id)}" placeholder="在此记录手算关键步骤与结果（草稿自动保存，方便交卷后对照评分细则自评）…">${escHtml((draft.bigDrafts && draft.bigDrafts[b.id]) || "")}</textarea>

            ${draft.submitted ? `
              <div class="analysis-box" style="margin-top:10px;">
                <div style="font-weight:700;margin-bottom:4px;">📐 参考手算步骤（${fmtRich(b.handCalcFriendlyNote)}）：</div>
                <ol style="margin-bottom:8px;">
                  ${(b.steps || []).map((s) => `<li>${fmtRich(s)}</li>`).join("")}
                </ol>
                <div style="font-weight:700;margin-bottom:4px;">✅ 评分细则（满分 ${b.score} 分）：</div>
                <ul style="margin-bottom:8px;">
                  ${(b.rubric || []).map((r) => `<li>${fmtRich(r)}</li>`).join("")}
                </ul>
                <label style="display:inline-flex;align-items:center;gap:8px;font-weight:700;">
                  <span>本题自评得分 (0–${b.score})：</span>
                  <input type="number" class="fill-input" style="width:90px;min-width:80px;" min="0" max="${b.score}" step="0.5" data-big-score="${escHtml(b.id)}" value="${Number((draft.bigScores && draft.bigScores[b.id]) || 0)}" />
                  <span>/ ${b.score} 分</span>
                </label>
              </div>
            ` : ""}
          </article>
        `).join("")}
      </section>
    `;
  }

  function renderExamSheet(sheetEl, exam, draft, scores, history) {
    const { escHtml } = window.HF_APP.utils;
    function dotCls(id, type, q) {
      if (draft.submitted && scores) {
        if (type === "choice" || type === "judge") return draft.answers[id] === q.answer ? "ok" : "err";
        if (type === "fill") {
          const allOk = (q.blanks || []).every((b) => scores.fillDetail[id][b.key].status === "ok");
          return allOk ? "ok" : "err";
        }
        return Number((draft.bigScores && draft.bigScores[id]) || 0) > 0 ? "ok" : "answered";
      }
      if (type === "fill") return (q.blanks || []).some((b) => (draft.answers[`${id}__${b.key}`] || "").trim()) ? "answered" : "";
      if (type === "big") return ((draft.bigDrafts && draft.bigDrafts[id]) || "").trim() ? "answered" : "";
      return draft.answers[id] ? "answered" : "";
    }

    sheetEl.innerHTML = `
      <h4 style="margin-bottom:8px;">📋 模考答题卡</h4>
      <div style="font-size:12px;" class="muted">一、选择题 (30分)</div>
      <div class="sheet-grid">${exam.sections.choice.items.map((q) => `<button type="button" class="sheet-dot ${dotCls(q.id, "choice", q)}" data-jump-ex="ex-${escHtml(q.id)}">${q.order}</button>`).join("")}</div>
      <div style="font-size:12px;" class="muted">二、判断题 (10分)</div>
      <div class="sheet-grid">${exam.sections.judge.items.map((q) => `<button type="button" class="sheet-dot ${dotCls(q.id, "judge", q)}" data-jump-ex="ex-${escHtml(q.id)}">${q.order}</button>`).join("")}</div>
      <div style="font-size:12px;" class="muted">三、填空题 (16分)</div>
      <div class="sheet-grid">${exam.sections.fill.items.map((q) => `<button type="button" class="sheet-dot ${dotCls(q.id, "fill", q)}" data-jump-ex="ex-${escHtml(q.id)}">F${q.order}</button>`).join("")}</div>
      <div style="font-size:12px;" class="muted">四、计算大题 (44分)</div>
      <div class="sheet-grid">${exam.sections.big.items.map((b) => `<button type="button" class="sheet-dot ${dotCls(b.id, "big", b)}" data-jump-ex="ex-${escHtml(b.id)}">B${b.order}</button>`).join("")}</div>
      ${history.length ? `
        <div style="margin-top:10px;padding-top:8px;border-top:1px solid var(--border-hairline);">
          <div style="font-size:12px;font-weight:700;margin-bottom:4px;">🏆 最近模考记录</div>
          ${history.slice(0, 4).map((h) => `<div class="muted mono" style="font-size:11.5px;">${new Date(h.timestamp).toLocaleDateString()} · <strong>${h.total}分</strong> (${Math.round(h.usedSec / 60)}min)</div>`).join("")}
        </div>
      ` : ""}
    `;
  }

  function bindMockExamEvents(container, exam, draft) {
    const store = window.HF_APP.store;
    const { showToast, pulseAnchor } = window.HF_APP.utils;

    container.querySelectorAll("[data-jump-ex]").forEach((b) => b.addEventListener("click", () => pulseAnchor(b.dataset.jumpEx)));

    container.querySelectorAll("[data-ex-ans]").forEach((b) => {
      b.addEventListener("click", (e) => {
        if (e.target.closest("[data-lightbox-img]")) return;
        const answers = Object.assign({}, draft.answers, { [b.dataset.exAns]: b.dataset.exVal });
        store.updateExamDraft({ answers });
        renderMockExam(container);
      });
    });

    container.querySelectorAll("[data-ex-fill]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const answers = Object.assign({}, store.getState().examDraft.answers, { [inp.dataset.exFill]: inp.value });
        store.updateExamDraft({ answers });
      });
    });

    container.querySelectorAll("[data-big-draft]").forEach((ta) => {
      ta.addEventListener("input", () => {
        const bigDrafts = Object.assign({}, store.getState().examDraft.bigDrafts, { [ta.dataset.bigDraft]: ta.value });
        store.updateExamDraft({ bigDrafts });
      });
    });

    container.querySelectorAll("[data-big-score]").forEach((inp) => {
      inp.addEventListener("change", () => {
        const bigScores = Object.assign({}, store.getState().examDraft.bigScores, { [inp.dataset.bigScore]: Number(inp.value) || 0 });
        store.updateExamDraft({ bigScores });
        renderMockExam(container);
      });
    });

    const timerBtn = container.querySelector("#btn-exam-timer");
    if (timerBtn) {
      timerBtn.addEventListener("click", () => {
        if (timerRunning) {
          stopTimer();
          timerBtn.textContent = "▶ 继续计时";
        } else {
          timerRunning = true;
          timerBtn.textContent = "⏸ 暂停计时";
          timerHandle = setInterval(() => {
            const cur = store.getState().examDraft;
            const nextSec = Math.max(0, (cur.remainingSec || 0) - 1);
            store.updateExamDraft({ remainingSec: nextSec });
            const el = document.getElementById("exam-timer-txt");
            if (el) { el.textContent = fmtSec(nextSec); el.classList.toggle("urgent", nextSec <= 600); }
            if (nextSec === 0) { stopTimer(); showToast("90 分钟考试时间到！请交卷核对。", "danger"); }
          }, 1000);
        }
      });
    }

    const subBtn = container.querySelector("#btn-exam-submit");
    if (subBtn) {
      subBtn.addEventListener("click", () => {
        if (!window.confirm("确认交卷并自动判分吗？交卷后将锁定客观与填空作答，并展开四大题评分细则供自评。")) return;
        stopTimer();
        store.updateExamDraft({ submitted: true });
        showToast("已交卷！客观与填空已完成自动判分", "ok");
        renderMockExam(container);
      });
    }

    const saveBtn = container.querySelector("#btn-exam-save-score");
    if (saveBtn) {
      saveBtn.addEventListener("click", () => {
        const curDraft = store.getState().examDraft;
        const sc = computeExamScores(exam, curDraft);
        store.addExamHistory({
          timestamp: Date.now(),
          usedSec: exam.durationMinutes * 60 - (curDraft.remainingSec || 0),
          choice: sc.choiceScore, judge: sc.judgeScore, fill: sc.fillScore, big: sc.bigScore, total: sc.total,
        });
        showToast(`本次模考成绩（${sc.total}/100 分）已保存！`, "ok");
        renderMockExam(container);
      });
    }

    const resetBtn = container.querySelector("#btn-exam-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (!window.confirm("确定清空当前试卷作答并重新开始 90 分钟计时吗？")) return;
        stopTimer();
        store.resetExamDraft();
        renderMockExam(container);
      });
    }
  }

  window.HF_APP = window.HF_APP || {};
  window.HF_APP.views = window.HF_APP.views || {};
  window.HF_APP.views.mockExam = renderMockExam;
  window.HF_APP.stopExamTimer = stopTimer;
})();
