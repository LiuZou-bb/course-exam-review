// 视图 2：第 1–8 章考点精讲（权重徽章、四合一卡片、不考提醒、实验折叠与按章 SVG 挂载）
(function () {
  function weightBadgeClass(tag) {
    if (!tag) return "badge-rf";
    if (tag.includes("大题") || tag.includes("核心")) return "badge-danger";
    if (tag.includes("轻量")) return "badge-amber";
    return "badge-rf";
  }

  function renderChapter(container, chId) {
    const chaps = ((window.HF_DATA.chapters && window.HF_DATA.chapters.chapters) || []).filter((c) => c.id !== "ch5");
    const safeId = chId === "ch5" ? "ch1" : chId;
    const curIdx = Math.max(0, chaps.findIndex((c) => c.id === safeId));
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

      ${ch.id === "ch8" ? renderCh8DrillHtml(st) : `
        <section class="card">
          <div class="card-head">
            <h3 class="card-title">🔗 本章关联课后测验原题（一键直达定位）</h3>
            <a href="${ch.id === "ch6" ? "#/quiz?mod=quiz_ch6" : "#/quiz"}" class="btn btn-sm">进入课后测验库 →</a>
          </div>
          ${ch.id === "ch6" ? `
            <div class="chip-list">
              <a href="#/quiz?mod=quiz_ch6" class="btn btn-primary btn-sm">✏️ 直接刷第 6 章全部 25 道课后选择题</a>
              <a href="#/drill" class="btn btn-sm">📘 去选择知识组背第 6 章（概念 CL-16~19 / 公式识图 CL-20~22）</a>
            </div>
          ` : (ch.relatedQuizIds || []).length ? `
            <div class="chip-list">
              ${ch.relatedQuizIds.map((qid) => `<a href="#/quiz?q=${encodeURIComponent(qid)}" class="chip mono">${escHtml(qid)}</a>`).join("")}
            </div>
          ` : `<div class="muted" style="font-size:13px;">本章暂无课后测验。</div>`}
        </section>
      `}
    `;

    function renderCh8DrillHtml(curSt) {
      const ch8Mod = window.HF_DATA && window.HF_DATA.quizModules && window.HF_DATA.quizModules.quiz_ch8_extra;
      const qs = ((ch8Mod && ch8Mod.questions) || []).filter((q) => q.type === "single" || q.type === "multi");
      const passed = qs.filter((q) => curSt.quizProgress[q.id] && curSt.quizProgress[q.id].isCorrect).length;
      return `
        <section class="card" id="ch8-choice-drill">
          <div class="card-head">
            <div>
              <h3 class="card-title">⚡ 第 8 章混频选择题（2 分必考）专项精练</h3>
              <p class="muted" style="font-size:12.5px;margin:2px 0 0;">第 8 章无平时课后测验，已将 7 道高频混频/镜像/哨声精选选择题集中放于本章直接演练</p>
            </div>
            <div class="chip-list">
              <span class="badge ${passed === qs.length && qs.length ? "badge-ok" : "badge-rf"} mono">已过 ${passed}/${qs.length}</span>
              <button type="button" class="btn btn-sm" id="ch8-reset-drill">↺ 重做全部</button>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${qs.map((q, idx) => {
              const prog = curSt.quizProgress[q.id];
              const ma = q.memoryAid || null;
              return `
                <article class="card" style="margin:0;padding:12px 14px;background:var(--bg-elevated);">
                  <div class="chip-list" style="margin-bottom:6px;">
                    <span class="badge badge-rf mono">#${idx + 1} · ${escHtml(q.id)}</span>
                    ${ma ? `<span class="badge badge-amber">${escHtml(ma.subLabel || "考法")}</span>` : ""}
                  </div>
                  <div style="font-size:14.5px;font-weight:500;margin-bottom:6px;">${fmtRich(q.stemText)}</div>
                  <div class="opt-list">
                    ${(q.options || []).map((o) => {
                      let cls = "";
                      if (prog) {
                        if (q.answer === o.key) cls = "correct";
                        else if (prog.selected === o.key) cls = "wrong";
                      }
                      return `<button type="button" class="opt-btn ${cls}" data-ch8-qid="${escHtml(q.id)}" data-ch8-key="${escHtml(o.key)}"><span class="opt-key">${escHtml(o.key)}</span><div style="flex:1;min-width:0;">${fmtRich(o.text)}</div></button>`;
                    }).join("")}
                  </div>
                  ${prog ? `
                    <div class="memory-aid-card" style="margin-top:8px;">
                      <div style="font-size:13px;margin-bottom:4px;">
                        <strong class="${prog.isCorrect ? "text-ok" : "text-danger"}">${prog.isCorrect ? "✓ 回答正确" : "✕ 回答错误"}</strong>
                        · 标准答案：<strong class="mono text-ok">${escHtml(q.answer)}</strong>
                      </div>
                      ${ma && ma.memoryHook ? `<div class="memory-hook-line">⚡ 秒记口诀：${fmtRich(ma.memoryHook)}</div>` : ""}
                      <div class="memory-verified-sub" style="margin-top:4px;padding-top:6px;"><strong>核实解析：</strong>${fmtRich(q.verifiedAnalysis || "")}</div>
                    </div>
                  ` : ""}
                </article>
              `;
            }).join("")}
          </div>
        </section>
      `;
    }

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

    if (ch.id === "ch8") {
      const ch8Mod = window.HF_DATA && window.HF_DATA.quizModules && window.HF_DATA.quizModules.quiz_ch8_extra;
      const ch8Qs = ((ch8Mod && ch8Mod.questions) || []).filter((q) => q.type === "single" || q.type === "multi");
      container.querySelectorAll("[data-ch8-qid]").forEach((b) => {
        b.addEventListener("click", () => {
          const q = ch8Qs.find((x) => x.id === b.dataset.ch8Qid);
          if (!q) return;
          store.recordQuizAnswer(q.id, b.dataset.ch8Key, b.dataset.ch8Key === q.answer);
          renderChapter(container, "ch8");
        });
      });
      const resetBtn = container.querySelector("#ch8-reset-drill");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          store.clearQuizProgress(ch8Qs.map((q) => q.id));
          window.HF_APP.utils.showToast("已重置第 8 章 7 道混频选择题", "ok");
          renderChapter(container, "ch8");
        });
      }
    }

    renderMath(container);
  }

  window.HF_APP = window.HF_APP || {};
  window.HF_APP.views = window.HF_APP.views || {};
  window.HF_APP.views.chapter = renderChapter;
})();
