// 全站实时搜索：跨高危口径、8章考点、公式、题库、判填、大题与余弦表
(function () {
  let indexDocs = [];
  let activeCat = "all";
  let activeIdx = 0;
  let lastMatches = [];

  function normText(s) {
    return String(s || "")
      .replace(/\\frac|\\text|\\quad|\\left|\\right|\\dot|\\cos|\\sin|\\sqrt|[{}$\\]/g, " ")
      .replace(/\s+/g, " ")
      .toLowerCase();
  }

  function buildIndex() {
    const D = window.HF_DATA || {};
    const store = window.HF_APP.store;
    const docs = [];

    // 1. 高危口径 K1–K4
    ((D.meta && D.meta.criticalCalibrations) || []).forEach((c) => {
      docs.push({
        cat: "kp",
        badge: `红警 ${c.id}`,
        title: `${c.chapter} · ${c.title}`,
        snippet: c.pitfall,
        haystack: normText(`${c.id} ${c.chapter} ${c.title} ${c.standardFormula} ${c.pitfall} ${c.source}`),
        route: "#/overview",
        anchor: `cal-${c.id}`,
      });
    });

    // 2. 必考章节知识卡片（跳过不考的第 5 章）
    ((D.chapters && D.chapters.chapters) || []).filter((ch) => ch.id !== "ch5").forEach((ch) => {
      (ch.knowledgeCards || []).forEach((kc) => {
        const fText = (kc.formulas || []).join(" ");
        docs.push({
          cat: "kp",
          badge: ch.chapterCode,
          title: `${ch.title} · ${kc.title}`,
          snippet: `${kc.definition} ${kc.pitfall || ""}`,
          haystack: normText(`${ch.chapterCode} ${ch.title} ${kc.title} ${kc.definition} ${fText} ${kc.mnemonic} ${kc.pitfall}`),
          route: `#/chapter/${ch.id}`,
          anchor: `kc-${kc.id}`,
        });
      });
    });

    // 2.5 纯选择题知识组（原地折叠记忆）
    ((D.quizClusters && D.quizClusters.clusters) || []).forEach((cl) => {
      docs.push({
        cat: "drill",
        badge: `${cl.id} · ${cl.subLabel || "知识组"}`,
        title: `${cl.chapterTag || ""} · ${cl.title}`,
        snippet: `⚡ ${cl.memoryHook || cl.redline}`,
        haystack: normText(`${cl.id} ${cl.chapterTag} ${cl.subLabel} ${cl.title} ${cl.redline} ${(cl.keyPoints || []).join(" ")} ${cl.memoryHook}`),
        route: `#/drill?cluster=${encodeURIComponent(cl.id)}`,
        anchor: `cluster-card-${cl.id}`,
      });
    });

    // 3. 课后测验（内置 + 通道 B 本地导入）
    store.getAllQuestions().forEach((q) => {
      const optTxt = (q.options || []).map((o) => `${o.key}.${o.text || ""}`).join(" ");
      const maTxt = q.memoryAid ? `${q.memoryAid.subLabel || ""} ${q.memoryAid.memoryHook || ""} ${q.memoryAid.relatedKnowledge || ""}` : "";
      docs.push({
        cat: "quiz",
        badge: q.id,
        title: `${q.chapter} · ${q.mappedKP || q.id}`,
        snippet: (q.memoryAid && q.memoryAid.memoryHook) ? `⚡ ${q.memoryAid.memoryHook}` : (q.stemText || "(图题)"),
        haystack: normText(`${q.id} ${q.chapterCode} ${q.chapter} ${q.mappedKP} ${q.stemText} ${optTxt} ${q.verifiedAnalysis} ${maTxt}`),
        route: `#/quiz?q=${encodeURIComponent(q.id)}`,
        anchor: `quiz-card-${q.id}`,
      });
    });

    // 4. 判断与填空特训（统一由 #/pass50 50+ 模式完整承接）
    const djf = D.drillJudgeFill || {};
    (djf.judgeTopics || []).forEach((t) => {
      docs.push({
        cat: "drill",
        badge: `判断 ${t.id}`,
        title: `${t.chapter} · ${t.title}`,
        snippet: t.redline,
        haystack: normText(`${t.id} ${t.chapter} ${t.title} ${t.redline}`),
        route: "#/pass50",
        anchor: "p50-mod-judge",
      });
    });
    (djf.fillDrills || []).forEach((f) => {
      const blanksTxt = (f.items || []).map((it) =>
        it.prompt + " " + (it.blanks || []).map((b) => `${b.standardAnswer} ${(b.forbiddenMistakes || []).join(" ")}`).join(" ")
      ).join(" ");
      docs.push({
        cat: "drill",
        badge: `填空 ${f.id}`,
        title: `${f.chapter} · ${f.title}`,
        snippet: f.warning,
        haystack: normText(`${f.id} ${f.chapter} ${f.title} ${f.warning} ${blanksTxt}`),
        route: "#/pass50",
        anchor: "p50-mod-fill",
      });
    });

    // 5. 四大计算大题
    ((D.bigProblems && D.bigProblems.topics) || []).forEach((t) => {
      const fcTxt = (t.formulaCards || []).map((f) => typeof f === "string" ? f : `${f.name || ""} ${f.latex || ""} ${f.note || ""}`).join(" ");
      const exTxt = (t.examples || []).map((e) => `${e.title} ${e.problem} ${e.finalAnswer}`).join(" ");
      docs.push({
        cat: "big",
        badge: `大题 ${t.chapterCode}`,
        title: `${t.chapter} · ${t.title}`,
        snippet: `${t.scoreWeight} · ${t.anchorSource}`,
        haystack: normText(`${t.id} ${t.chapterCode} ${t.title} ${t.anchorSource} ${fcTxt} ${exTxt}`),
        route: `#/big-problems?topic=${encodeURIComponent(t.id)}`,
        anchor: `bp-${t.id}`,
      });
    });

    indexDocs = docs;
  }

  function queryCosineShortcut(rawQ) {
    const ct = window.HF_DATA && window.HF_DATA.cosineTable;
    if (!ct || !Array.isArray(ct.rows)) return [];
    const s = rawQ.trim().replace(/°|度/g, "");
    const num = Number(s);
    if (!s || Number.isNaN(num)) return [];
    const items = [];
    if (Number.isInteger(num) && num >= 0 && num <= 180) {
      const row = ct.rows.find((r) => r.thetaDeg === num);
      if (row) {
        items.push({
          cat: "big",
          badge: `查表 θ=${row.thetaDeg}°`,
          title: `余弦脉冲表：θ=${row.thetaDeg}°（α0=${row.alpha0}, α1=${row.alpha1}, g1=${row.g1}）`,
          snippet: row.highlightNote || (row.bookTypo ? `教材原表勘误行：P${row.bookPage}` : `教材 P${row.bookPage}`),
          route: `#/cosine-table?theta=${row.thetaDeg}`,
          anchor: `cos-row-${row.thetaDeg}`,
        });
      }
    } else if (num > 0 && num < 1) {
      let best = ct.rows[0];
      let minDiff = Math.abs(best.alpha0 - num);
      ct.rows.forEach((r) => {
        const d = Math.abs(r.alpha0 - num);
        if (d < minDiff) { minDiff = d; best = r; }
      });
      items.push({
        cat: "big",
        badge: `反查 α0≈${num}`,
        title: `余弦脉冲表反查最接近：θ=${best.thetaDeg}°（α0=${best.alpha0}, α1=${best.alpha1}, Δ=${minDiff.toFixed(4)}）`,
        snippet: `点击直达查表器自动填入 α0=${num} 并高亮匹配行`,
        route: `#/cosine-table?alpha0=${encodeURIComponent(num)}`,
        anchor: `cos-row-${best.thetaDeg}`,
      });
    }
    return items;
  }

  function runSearch(rawQ) {
    const q = normText(rawQ).trim();
    const shortcuts = queryCosineShortcut(rawQ);
    let list = [];
    if (!q) {
      list = indexDocs.slice(0, 12);
    } else {
      const tokens = q.split(" ").filter(Boolean);
      list = indexDocs.filter((d) => {
        if (activeCat !== "all" && d.cat !== activeCat) return false;
        return tokens.every((t) => d.haystack.includes(t));
      });
    }
    lastMatches = shortcuts.concat(list).slice(0, 30);
    activeIdx = 0;
    renderResults();
  }

  function renderTabs() {
    const tabsEl = document.getElementById("search-tabs");
    if (!tabsEl) return;
    const cats = [
      { id: "all", label: "全部" },
      { id: "kp", label: "考点/红警" },
      { id: "quiz", label: "课后测验" },
      { id: "drill", label: "判填特训" },
      { id: "big", label: "大题/查表" },
    ];
    tabsEl.innerHTML = cats
      .map((c) => `<button type="button" class="btn btn-sm ${activeCat === c.id ? "active" : ""}" data-scat="${c.id}">${c.label}</button>`)
      .join("");
  }

  function renderResults() {
    const box = document.getElementById("search-results");
    if (!box) return;
    const { escHtml, fmtRich, renderMath } = window.HF_APP.utils;
    if (!lastMatches.length) {
      box.innerHTML = `<div class="loading-state">未找到匹配内容，试试搜索 <strong>P277</strong>、<strong>1/2</strong>、<strong>U_BZ</strong>、<strong>0.253</strong>、<strong>镜像干扰</strong> 或题号如 <strong>Q-CH4-19</strong>。</div>`;
      return;
    }
    box.innerHTML = lastMatches
      .map((m, idx) => `
        <button type="button" class="search-item ${idx === activeIdx ? "active" : ""}" data-sidx="${idx}">
          <div class="search-item-head">
            <span class="badge badge-rf">${escHtml(m.badge)}</span>
            <span>${fmtRich(m.title)}</span>
          </div>
          <div class="search-item-snippet">${fmtRich(m.snippet)}</div>
        </button>
      `)
      .join("");
    renderMath(box);
  }

  function selectMatch(idx) {
    const m = lastMatches[idx];
    if (!m) return;
    closeSearch();
    window.HF_APP.pendingAnchor = m.anchor || "";
    if (window.location.hash === m.route) {
      window.HF_APP.renderRoute();
    } else {
      window.location.hash = m.route;
    }
  }

  function openSearch() {
    const modal = document.getElementById("search-modal");
    const input = document.getElementById("search-input");
    if (!modal || !input) return;
    modal.classList.remove("hidden");
    renderTabs();
    runSearch(input.value);
    setTimeout(() => { input.focus(); input.select(); }, 20);
  }

  function closeSearch() {
    const modal = document.getElementById("search-modal");
    if (modal) modal.classList.add("hidden");
  }

  function init() {
    buildIndex();
    const input = document.getElementById("search-input");
    const tabs = document.getElementById("search-tabs");
    const res = document.getElementById("search-results");
    if (input) {
      input.addEventListener("input", () => runSearch(input.value));
      input.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") { e.preventDefault(); activeIdx = Math.min(activeIdx + 1, lastMatches.length - 1); renderResults(); }
        else if (e.key === "ArrowUp") { e.preventDefault(); activeIdx = Math.max(activeIdx - 1, 0); renderResults(); }
        else if (e.key === "Enter") { e.preventDefault(); selectMatch(activeIdx); }
      });
    }
    if (tabs) {
      tabs.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-scat]");
        if (!btn) return;
        activeCat = btn.dataset.scat;
        renderTabs();
        runSearch(input ? input.value : "");
      });
    }
    if (res) {
      res.addEventListener("click", (e) => {
        const item = e.target.closest("[data-sidx]");
        if (item) selectMatch(Number(item.dataset.sidx));
      });
    }
  }

  window.HF_APP = window.HF_APP || {};
  window.HF_APP.search = { init, buildIndex, openSearch, closeSearch };
})();
