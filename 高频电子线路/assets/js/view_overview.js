// 视图 1：考前总览（首屏置顶“最小成本 50+ 冲刺作战卡” + 去噪减负）
(function () {
  function renderOverview(container) {
    const meta = window.HF_DATA.meta;
    const chaps = (window.HF_DATA.chapters && window.HF_DATA.chapters.chapters) || [];
    const djf = window.HF_DATA.drillJudgeFill || {};
    const store = window.HF_APP.store;
    const st = store.getState();
    const { escHtml, fmtRich, renderMath, pulseAnchor } = window.HF_APP.utils;

    const totalCards = chaps.reduce((acc, c) => acc + (c.knowledgeCards || []).length, 0);
    const masteredCnt = Object.keys(st.masteredCards || {}).length;
    const allQs = store.getAllQuestions();
    const doneQs = allQs.filter((q) => st.quizProgress[q.id]).length;
    const rightQs = allQs.filter((q) => st.quizProgress[q.id] && st.quizProgress[q.id].isCorrect).length;
    const judgeTotal = (djf.judgeQuestions || []).length || 20;
    const fillTotal = (djf.fillDrills || []).reduce((acc, g) => acc + (g.items || []).length, 0) || 7;
    const judgeDone = Object.keys(st.judgeProgress || {}).length;
    const fillPassed = Object.values(st.fillProgress || {}).filter((x) => x && x.passed).length;
    const bestExam = (st.examHistory || []).reduce((mx, r) => Math.max(mx, r.total || 0), 0);

    const routeMap = { "part-choice": "#/quiz", "part-judge": "#/drill?tab=judge", "part-fill": "#/drill?tab=fill", "part-big": "#/big-problems" };
    const calRouteMap = { K1: "#/big-problems?topic=bp-ch4", K2: "#/chapter/ch4", K3: "#/big-problems?topic=bp-ch6", K4: "#/big-problems?topic=bp-ch7" };
    const mods = store.getAllQuizModules();
    const plan = meta.minCostPlan;

    container.innerHTML = `
      ${plan ? `
        <section class="roi-hero">
          <div class="card-head" style="margin-bottom:8px;">
            <div>
              <span class="badge badge-origin">⚡ ${escHtml(plan.badge)}</span>
              <span class="muted" style="font-size:13px;margin-left:8px;">${escHtml(plan.subtitle)}</span>
            </div>
            <div class="chip-list">
              <a href="#/pass50" class="btn btn-primary btn-sm">🎯 进入 50+ 稳过模式</a>
              <a href="#/quiz" class="btn btn-sm">✏️ 去刷题</a>
              <a href="#/big-problems" class="btn btn-sm">🧪 大题套路</a>
            </div>
          </div>
          <div class="grid-4">
            ${(plan.steps || []).map((s) => {
              const isAnchor = String(s.targetRoute || "").startsWith("#") && !String(s.targetRoute || "").startsWith("#/");
              const actionBtn = isAnchor
                ? `<button type="button" class="btn btn-sm btn-primary" data-scroll-id="${escHtml(s.targetRoute.slice(1))}">查看不考清单 ↓</button>`
                : `<a href="${escHtml(s.targetRoute || "#/overview")}" class="btn btn-sm btn-primary">立即执行 →</a>`;
              return `
                <div class="roi-step-card">
                  <div>
                    <div class="chip-list" style="margin-bottom:6px;">
                      <span class="badge badge-rf mono">Step ${s.step}</span>
                      <span class="badge badge-ok">${escHtml(s.expectedGain)}</span>
                    </div>
                    <div style="font-weight:700;font-size:14px;margin-bottom:4px;">${escHtml(s.title)}</div>
                    <div class="muted" style="font-size:12.5px;">${fmtRich(s.action)}</div>
                  </div>
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:4px;">
                    <span class="badge badge-amber">${escHtml(s.cumulative)}</span>
                    ${actionBtn}
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </section>
      ` : ""}

      <div class="compact-discipline">
        <div>
          <span class="badge badge-danger">${escHtml(meta.examDiscipline.badge)}</span>
          <strong style="margin-left:6px;">闭卷 ${meta.examDiscipline.durationMinutes} 分钟 · 满分 ${meta.examDiscipline.totalScore} 分</strong>
          <span class="muted" style="margin-left:6px;">（附摘录余弦表 + 立方根选项 · 严防填空错别字）</span>
        </div>
        <details style="display:inline-block;">
          <summary style="cursor:pointer;font-weight:600;color:var(--signal-danger);">展开 4 条考场纪律</summary>
          <ul style="margin:6px 0 0;">${meta.examDiscipline.rules.map((r) => `<li>${fmtRich(r)}</li>`).join("")}</ul>
        </details>
      </div>

      <section class="grid-4" style="margin-bottom:14px;">
        <div class="metric-card">
          <div class="metric-label">课后测验刷题（30分主阵地）</div>
          <div class="metric-value">${doneQs} / ${allQs.length}</div>
          <div class="metric-sub">正确率 ${doneQs ? Math.round((rightQs / doneQs) * 100) : 0}% · 错题 ${st.wrongIds.length} 道</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">判断与填空特训（26分）</div>
          <div class="metric-value">${judgeDone}/${judgeTotal} · ${fillPassed}/${fillTotal}</div>
          <div class="metric-sub">判断自测 / 填空小题达标</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">章节核心知识卡片</div>
          <div class="metric-value">${masteredCnt} / ${totalCards}</div>
          <div class="metric-sub">已标记掌握（共 8 章）</div>
        </div>
        <div class="metric-card">
          <div class="metric-label">100 分禁计算器模考</div>
          <div class="metric-value">${st.examHistory.length ? bestExam + " 分" : "--"}</div>
          <div class="metric-sub">已完成 ${st.examHistory.length} 次仿真模考</div>
        </div>
      </section>

      <section class="card">
        <div class="card-head">
          <h2 class="card-title">🚨 四大高危口径红警（K1–K4，严防口误与 P277 印刷笔误）</h2>
        </div>
        <div class="grid-2">
          ${meta.criticalCalibrations.map((c) => `
            <div id="cal-${escHtml(c.id)}" class="card cal-card ${c.severity === "warning" ? "cal-warning" : ""}" style="margin:0;padding:12px 14px;">
              <div class="card-head" style="margin-bottom:4px;">
                <span class="badge ${c.severity === "danger" ? "badge-danger" : "badge-amber"}">${escHtml(c.id)} · ${escHtml(c.chapter)}</span>
                <a href="${calRouteMap[c.id] || "#/overview"}" class="btn btn-sm">前往专项 →</a>
              </div>
              <div style="font-weight:700;font-size:14.5px;margin-bottom:4px;">${fmtRich(c.title)}</div>
              <div class="formula-box" style="margin:6px 0;">${escHtml(c.standardFormula)}</div>
              <div style="font-size:13px;">${fmtRich(c.pitfall)}</div>
            </div>
          `).join("")}
        </div>
      </section>

      <section id="excluded-section" class="card">
        <div class="card-head">
          <h2 class="card-title">✂️ 明确不考 / 降难减负清单（立省 60%+ 时间）</h2>
          <span class="badge badge-cyan">坚决不内耗</span>
        </div>
        <div class="grid-2">
          ${meta.excludedOrReducedList.map((ex) => `
            <div class="banner-info" style="margin:0;">
              <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:4px;">
                <span class="badge badge-cyan">${escHtml(ex.chapter)}</span>
                <span class="badge badge-amber">${escHtml(ex.tag)}</span>
                <strong>${escHtml(ex.title)}</strong>
              </div>
              <div style="font-size:13px;">${fmtRich(ex.detail)}</div>
            </div>
          `).join("")}
        </div>
      </section>

      <details class="fold-box card" style="padding:12px 14px;">
        <summary style="font-size:14.5px;">📋 展开完整试卷结构、题库覆盖明细与三阶段路线图（默认折叠省屏）</summary>
        <div style="margin-top:12px;">
          <h3 style="font-size:14.5px;margin-bottom:8px;">100 分试卷结构</h3>
          <div class="grid-4" style="margin-bottom:14px;">
            ${meta.examStructure.map((p) => `
              <a href="${routeMap[p.id] || "#/overview"}" class="card" style="margin:0;display:block;color:inherit;text-decoration:none;border-top:3px solid var(--accent-rf);padding:12px;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                  <strong>${escHtml(p.name)}</strong><span class="badge badge-rf mono">${p.totalPoints} 分</span>
                </div>
                <div class="muted" style="font-size:12px;margin-bottom:4px;">${p.count} 题${p.subBlanks ? ` (${p.subBlanks} 空)` : ""} · ${escHtml(p.chapters.join("/"))}</div>
                <div style="font-size:12.5px;">${fmtRich(p.detail)}</div>
              </a>
            `).join("")}
          </div>

          <h3 style="font-size:14.5px;margin-bottom:8px;">题库模块覆盖度（支持通道 B 随时热导入 CH6）</h3>
          <div class="chip-list" style="margin-bottom:14px;">
            ${Object.values(mods).map((m) => `
              <a href="#/quiz?mod=${encodeURIComponent(m.moduleId)}" class="chip">
                <span>${escHtml(m.chapterCode)}</span>
                <span class="badge ${m.status === "pending_release" ? "badge-amber" : m._source === "imported" ? "badge-ok" : "badge-rf"}">
                  ${m.status === "pending_release" ? "待开放" : `${(m.questions || []).length}题`}
                </span>
              </a>
            `).join("")}
          </div>

          <h3 style="font-size:14.5px;margin-bottom:8px;">三阶段冲刺打卡清单</h3>
          <div class="grid-3">
            ${meta.studyRoadmap.map((rm, rIdx) => `
              <div style="padding:10px 12px;border-radius:8px;background:var(--bg-subtle);">
                <div style="font-weight:700;margin-bottom:4px;"><span class="badge badge-rf">${escHtml(rm.stage)}</span> ${escHtml(rm.title)}</div>
                ${rm.tasks.map((tk, tIdx) => {
                  const key = `${rIdx}-${tIdx}`;
                  const checked = Boolean(st.roadmapChecks[key]);
                  return `<label class="check-item"><input type="checkbox" data-rm-key="${key}" ${checked ? "checked" : ""} /><span>${fmtRich(tk)}</span></label>`;
                }).join("")}
              </div>
            `).join("")}
          </div>
        </div>
      </details>
    `;

    container.querySelectorAll("[data-rm-key]").forEach((cb) => {
      cb.addEventListener("change", () => store.toggleRoadmap(cb.dataset.rmKey));
    });
    container.querySelectorAll("[data-scroll-id]").forEach((btn) => {
      btn.addEventListener("click", () => pulseAnchor(btn.dataset.scrollId));
    });
    renderMath(container);
  }

  window.HF_APP = window.HF_APP || {};
  window.HF_APP.views = window.HF_APP.views || {};
  window.HF_APP.views.overview = renderOverview;
})();
