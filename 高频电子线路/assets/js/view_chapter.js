// 视图 2：第 1–8 章考点精讲（权重徽章、四合一卡片、不考提醒、实验折叠与按章 SVG 挂载）
(function () {
  function weightBadgeClass(tag) {
    if (!tag) return "badge-rf";
    if (tag.includes("大题") || tag.includes("核心")) return "badge-danger";
    if (tag.includes("轻量")) return "badge-amber";
    return "badge-rf";
  }

  function renderChapter(container, chId) {
    const chaps = (window.HF_DATA.chapters && window.HF_DATA.chapters.chapters) || [];
    const curIdx = Math.max(0, chaps.findIndex((c) => c.id === chId));
    const ch = chaps[curIdx];
    if (!ch) { container.innerHTML = `<div class="card">未找到对应章节。</div>`; return; }

    const store = window.HF_APP.store;
    const st = store.getState();
    const { escHtml, fmtRich, renderMath } = window.HF_APP.utils;
    const prevCh = curIdx > 0 ? chaps[curIdx - 1] : null;
    const nextCh = curIdx < chaps.length - 1 ? chaps[curIdx + 1] : null;

    container.innerHTML = `
      <div class="tab-bar" role="tablist" aria-label="章节切换">
        ${chaps.map((c) => `
          <a href="#/chapter/${escHtml(c.id)}" class="btn btn-sm ${c.id === ch.id ? "active" : ""}">
            ${escHtml(c.chapterCode)} · ${escHtml(c.title.replace(/^第\s*\d+\s*章[：:\s]*/, "").replace(/\s+/g, "").slice(0, 11))}
          </a>
        `).join("")}
      </div>

      <div class="page-head" style="margin-bottom:12px;">
        <div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:4px;">
            <span class="badge badge-rf mono">${escHtml(ch.chapterCode)}</span>
            <span class="badge ${weightBadgeClass(ch.weightTag)}">${escHtml(ch.weightTag)}</span>
          </div>
          <h1 class="page-title" style="margin-bottom:0;">${escHtml(ch.title)}</h1>
        </div>
        <div class="chip-list">
          ${prevCh ? `<a href="#/chapter/${escHtml(prevCh.id)}" class="btn btn-sm">← ${escHtml(prevCh.chapterCode)}</a>` : ""}
          ${nextCh ? `<a href="#/chapter/${escHtml(nextCh.id)}" class="btn btn-sm">${escHtml(nextCh.chapterCode)} →</a>` : ""}
        </div>
      </div>

      ${ch.excludedNotice ? `
        <div class="banner-amber" style="font-size:13.5px;">
          <strong>✂️ 减负边界：</strong>${fmtRich(ch.excludedNotice)}
        </div>
      ` : ""}

      <div class="card" style="padding:12px 14px;">
        <div class="chip-list">
          <strong style="font-size:13px;align-self:center;">🎯 高频考点：</strong>
          ${(ch.examFocus || []).map((f) => `<span class="badge badge-cyan">${fmtRich(f)}</span>`).join("")}
        </div>
      </div>

      <div id="chapter-svg-slot"></div>

      <section class="kc-grid">
        ${(ch.knowledgeCards || []).map((kc) => {
          const isMastered = Boolean(st.masteredCards[kc.id]);
          return `
            <article id="kc-${escHtml(kc.id)}" class="card kc-card ${isMastered ? "mastered" : ""}">
              <div class="card-head">
                <h3 class="card-title">${escHtml(kc.title)}</h3>
                <button type="button" class="btn btn-sm ${isMastered ? "btn-ok" : ""}" data-master-id="${escHtml(kc.id)}">
                  ${isMastered ? "✓ 已掌握" : "○ 标记掌握"}
                </button>
              </div>
              <div class="kc-block kc-def">
                <strong>【定义与原理】</strong>${fmtRich(kc.definition)}
              </div>
              ${(kc.formulas || []).length ? `
                <div class="formula-box">
                  ${kc.formulas.map((fm) => `<div style="margin:4px 0;">${escHtml(fm)}</div>`).join("")}
                </div>
              ` : ""}
              ${kc.mnemonic ? `
                <div class="kc-block kc-mnemonic">
                  <strong>💡 速记口诀：</strong>${fmtRich(kc.mnemonic)}
                </div>
              ` : ""}
              ${kc.pitfall ? `
                <div class="kc-block kc-pitfall">
                  <strong>🚨 高频避坑：</strong>${fmtRich(kc.pitfall)}
                </div>
              ` : ""}
            </article>
          `;
        }).join("")}
      </section>

      ${ch.experimentIntuition && (ch.experimentIntuition.points || []).length ? `
        <details class="fold-box" style="margin-bottom:14px;">
          <summary>🧪 辅助实验直觉折叠区（${escHtml(ch.experimentIntuition.source || "实验辅助")} · 仅建波形直觉，不扩编为必考大题）</summary>
          <ul style="margin-top:8px;margin-bottom:2px;">
            ${ch.experimentIntuition.points.map((pt) => `<li>${fmtRich(pt)}</li>`).join("")}
          </ul>
        </details>
      ` : ""}

      <section class="card">
        <div class="card-head">
          <h3 class="card-title">🔗 本章关联课后测验题（一键直达定位）</h3>
          <a href="#/quiz" class="btn btn-sm">进入完整题库 →</a>
        </div>
        ${(ch.relatedQuizIds || []).length ? `
          <div class="chip-list">
            ${ch.relatedQuizIds.map((qid) => `<a href="#/quiz?q=${encodeURIComponent(qid)}" class="chip mono">${escHtml(qid)}</a>`).join("")}
          </div>
        ` : `<div class="muted" style="font-size:13px;">本章暂无已入库课后测验题（第 6 章支持通过通道 B 本地 JSON 导入，第 5 章无课后测验）。</div>`}
      </section>
    `;

    // 挂载对应章节的教学交互 SVG
    const svgSlot = container.querySelector("#chapter-svg-slot");
    const labs = window.HF_APP.svgLabs || {};
    if (ch.id === "ch2" && labs.mountLcResonanceLab) {
      labs.mountLcResonanceLab(svgSlot);
    } else if (ch.id === "ch4" && labs.mountClassCWaveLab) {
      labs.mountClassCWaveLab(svgSlot);
    } else if (ch.id === "ch7") {
      svgSlot.innerHTML = `<div id="ch7-chain-box"></div><div id="ch7-rd-box"></div>`;
      const bpCh7 = ((window.HF_DATA.bigProblems && window.HF_DATA.bigProblems.topics) || []).find((t) => t.id === "bp-ch7");
      if (labs.mountSignalChainLab) labs.mountSignalChainLab(svgSlot.querySelector("#ch7-chain-box"), bpCh7 && bpCh7.signalChain);
      if (labs.mountRatioDiscriminatorLab) labs.mountRatioDiscriminatorLab(svgSlot.querySelector("#ch7-rd-box"));
    }

    container.querySelectorAll("[data-master-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        store.toggleMastered(btn.dataset.masterId);
        renderChapter(container, ch.id);
      });
    });

    renderMath(container);
  }

  window.HF_APP = window.HF_APP || {};
  window.HF_APP.views = window.HF_APP.views || {};
  window.HF_APP.views.chapter = renderChapter;
})();
