// 视图 3：课后测验刷题库（双乱序引擎 + 67图灯箱 + 通道 B 本地导入 + 精简去噪）
(function () {
  const filterState = {
    mod: "all",
    type: "all",
    mode: "all",
    cat: "all",       // all | concept | non_concept
    subCat: "all",    // all | formula | calc | diagram
    excludeJudge: true,
    reciteMode: false,
    focusQid: "",
    shuffleQuestions: false,
    shuffleOptions: false,
  };
  const multiDraft = {};
  let qRankMap = new Map();
  let optOrderMap = new Map();

  function fisherYates(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function reshuffleQuestions(allQs) {
    const shuffled = fisherYates(allQs.map((q) => q.id));
    qRankMap = new Map();
    shuffled.forEach((id, idx) => qRankMap.set(id, idx));
  }

  function ensureOptionOrder(q, force) {
    if (q.type === "judge") return (q.options || []).map((o) => o.key);
    if (!force && optOrderMap.has(q.id)) return optOrderMap.get(q.id);
    const keys = (q.options || []).map((o) => o.key);
    let perm = fisherYates(keys);
    // 尽量避免洗牌后与原顺序完全一致（>=2选项时）
    if (keys.length >= 2 && perm.every((k, i) => k === keys[i])) {
      perm = perm.slice(1).concat(perm[0]);
    }
    optOrderMap.set(q.id, perm);
    return perm;
  }

  function reshuffleAllOptions(allQs) {
    optOrderMap = new Map();
    allQs.forEach((q) => {
      if (q.type !== "judge") ensureOptionOrder(q, true);
    });
  }

  function getDisplayOptions(q) {
    const rawOpts = q.options || [];
    if (!filterState.shuffleOptions || q.type === "judge") {
      return rawOpts.map((o) => Object.assign({}, o, { displayKey: o.key, origKey: o.key }));
    }
    const order = ensureOptionOrder(q, false);
    const byKey = new Map(rawOpts.map((o) => [o.key, o]));
    const ordered = order.map((k) => byKey.get(k)).filter(Boolean);
    rawOpts.forEach((o) => { if (!order.includes(o.key)) ordered.push(o); });
    return ordered.map((o, idx) => Object.assign({}, o, {
      displayKey: String.fromCharCode(65 + idx),
      origKey: o.key,
    }));
  }

  function normMultiKey(str) {
    return String(str || "").toUpperCase().replace(/[^A-F]/g, "").split("").sort().join("");
  }

  function typeLabel(t) {
    return t === "judge" ? "判断" : t === "multi" ? "多选" : "单选";
  }

  function getMemoryMeta(q) {
    const ma = q && q.memoryAid;
    if (!ma || !ma.subCategory) return null;
    const map = {
      concept: { badge: "🧠 考概念", badgeCls: "badge-cyan", cardCls: "", kpTitle: "🧠 相关知识点：" },
      formula: { badge: "📐 公式判别", badgeCls: "badge-formula", cardCls: "aid-formula", kpTitle: "📐 公式与排错要点：" },
      calc: { badge: "🧮 定量速算", badgeCls: "badge-amber", cardCls: "aid-calc", kpTitle: "🧮 免计算器速算步骤：" },
      diagram: { badge: "🖼️ 识图看波", badgeCls: "badge-ok", cardCls: "aid-diagram", kpTitle: "🖼️ 看图抓眼特征：" },
    };
    return map[ma.subCategory] || map.concept;
  }

  function renderMemoryAidHtml(q, headerLineHtml) {
    const { fmtRich } = window.HF_APP.utils;
    const ma = q && q.memoryAid;
    const meta = getMemoryMeta(q);
    const verified = q.verifiedAnalysis || q.rawAnalysis || "";
    const rawDiff = q.rawAnalysis && q.rawAnalysis !== q.verifiedAnalysis
      ? `<details class="fold-box" style="margin-top:6px;"><summary>查看原始测验解析对照</summary><div style="margin-top:6px;">${fmtRich(q.rawAnalysis)}</div></details>`
      : "";

    if (!ma || (!ma.memoryHook && !ma.relatedKnowledge)) {
      return `
        <div class="analysis-box">
          ${headerLineHtml}
          <div><strong>【核实解析】</strong>${fmtRich(verified || "无解析")}</div>
          ${rawDiff}
        </div>
      `;
    }

    return `
      <div class="memory-aid-card ${meta ? meta.cardCls : ""}">
        ${headerLineHtml}
        ${ma.memoryHook ? `<div class="memory-hook-line">⚡ 秒记口诀：${fmtRich(ma.memoryHook)}</div>` : ""}
        ${ma.relatedKnowledge ? `<div class="memory-kp-line"><strong>${meta ? meta.kpTitle : "🧠 相关知识点："}</strong>${fmtRich(ma.relatedKnowledge)}</div>` : ""}
        ${verified ? `<div class="memory-verified-sub"><strong>核实解析：</strong>${fmtRich(verified)}</div>` : ""}
        ${rawDiff}
      </div>
    `;
  }

  function renderQuiz(container, params) {
    const store = window.HF_APP.store;
    const { escHtml, fmtRich, renderMath } = window.HF_APP.utils;

    if (params && params.mod) { filterState.mod = params.mod; filterState.focusQid = ""; }
    if (params && params.q) {
      filterState.focusQid = params.q;
      filterState.mod = "all";
      filterState.type = "all";
      filterState.mode = "all";
      filterState.cat = "all";
      filterState.subCat = "all";
    }

    const mods = store.getAllQuizModules();
    const st = store.getState();
    const rawRealQs = store.getAllQuestions().filter((q) => q._moduleId !== "quiz_ch8_extra");
    if (params && params.q) {
      const targetQ = rawRealQs.find((x) => x.id === params.q);
      if (targetQ && targetQ.type === "judge") filterState.excludeJudge = false;
    }
    const allQs = filterState.excludeJudge
      ? rawRealQs.filter((q) => q.type !== "judge")
      : rawRealQs;
    const validIds = new Set(allQs.map((q) => q.id));
    if (filterState.excludeJudge && filterState.type === "judge") filterState.type = "all";
    if (filterState.shuffleQuestions && qRankMap.size < allQs.length) reshuffleQuestions(allQs);

    const modOrder = ["quiz_ch1_2", "quiz_ch3", "quiz_ch4", "quiz_ch6", "quiz_ch7"];
    const modList = modOrder
      .concat(Object.keys(mods).filter((k) => !modOrder.includes(k) && k !== "quiz_ch8_extra"))
      .map((k) => mods[k])
      .filter(Boolean);

    const selectedModObj = filterState.mod !== "all" ? mods[filterState.mod] : null;
    const isCh6Placeholder = selectedModObj && selectedModObj.status === "pending_release" && (!selectedModObj.questions || selectedModObj.questions.length === 0);

    const baseList = allQs.filter((q) => {
      if (filterState.mod !== "all" && q._moduleId !== filterState.mod) return false;
      if (filterState.type !== "all" && q.type !== filterState.type) return false;
      if (filterState.mode === "unanswered" && st.quizProgress[q.id]) return false;
      if (filterState.mode === "wrong" && !st.wrongIds.includes(q.id)) return false;
      if (filterState.mode === "fav" && !st.favoriteIds.includes(q.id)) return false;
      return true;
    });

    const cntConcept = baseList.filter((q) => q.memoryAid && q.memoryAid.category === "concept").length;
    const cntNonConcept = baseList.filter((q) => q.memoryAid && q.memoryAid.category === "non_concept").length;
    const cntFormula = baseList.filter((q) => q.memoryAid && q.memoryAid.subCategory === "formula").length;
    const cntCalc = baseList.filter((q) => q.memoryAid && q.memoryAid.subCategory === "calc").length;
    const cntDiagram = baseList.filter((q) => q.memoryAid && q.memoryAid.subCategory === "diagram").length;

    let list = baseList.filter((q) => {
      if (filterState.cat === "all") return true;
      const ma = q.memoryAid;
      if (!ma) return false;
      if (ma.category !== filterState.cat) return false;
      if (filterState.cat === "non_concept" && filterState.subCat !== "all" && ma.subCategory !== filterState.subCat) return false;
      return true;
    });

    if (filterState.shuffleQuestions) {
      list = list.slice().sort((a, b) => (qRankMap.get(a.id) ?? 9999) - (qRankMap.get(b.id) ?? 9999));
    }

    const hasImported = store.hasImportedModules();

    const wrongChoiceCount = st.wrongIds.filter((id) => validIds.has(id)).length;
    const favChoiceCount = st.favoriteIds.filter((id) => validIds.has(id)).length;
    const totalJudgeInReal = rawRealQs.filter((q) => q.type === "judge").length;
    const answeredInList = list.filter((q) => st.quizProgress[q.id]).length;
    const answeredInAll = allQs.filter((q) => st.quizProgress[q.id]).length;
    const isFiltered = list.length !== allQs.length || filterState.mod !== "all" || filterState.type !== "all" || filterState.mode !== "all" || filterState.cat !== "all";

    container.innerHTML = `
      <div class="page-head" style="margin-bottom:12px;">
        <h1 class="page-title">✏️ 课后测验刷题库（${allQs.length} 题${filterState.excludeJudge ? " · 已排除判断" : " · 含原版判断"}）</h1>
        <div class="chip-list">
          <a href="#/chapter/ch8" class="btn btn-sm">⚡ 第8章混频2分题 →</a>
          <button type="button" class="btn btn-primary btn-sm" id="btn-open-import">📥 导入章节 JSON</button>
          ${hasImported ? `<button type="button" class="btn btn-danger btn-sm" id="btn-restore-baseline">↺ 还原基线</button>` : ""}
        </div>
      </div>

      <div class="card" style="padding:12px 14px;">
        <div class="toolbar" style="margin-bottom:8px;">
          <strong style="font-size:13px;">章节：</strong>
          <button type="button" class="btn btn-sm ${filterState.mod === "all" ? "active" : ""}" data-qmod="all">全部 (${allQs.length})</button>
          ${modList.map((m) => {
            const cnt = (m.questions || []).filter((q) => !filterState.excludeJudge || q.type !== "judge").length;
            const label = m.status === "pending_release" && cnt === 0
              ? `${m.chapterCode} 待开放`
              : `${m.chapterCode} (${cnt})${m._source === "imported" ? "★" : ""}`;
            return `<button type="button" class="btn btn-sm ${filterState.mod === m.moduleId ? "active" : ""}" data-qmod="${escHtml(m.moduleId)}">${escHtml(label)}</button>`;
          }).join("")}
        </div>
        <div class="toolbar" style="margin-bottom:8px;">
          <strong style="font-size:13px;">题型：</strong>
          ${(filterState.excludeJudge
            ? [["all", "全部"], ["single", "单选"], ["multi", "多选"]]
            : [["all", "全部"], ["single", "单选"], ["multi", "多选"], ["judge", `判断 (${totalJudgeInReal})`]]
          ).map(([k, l]) =>
            `<button type="button" class="btn btn-sm ${filterState.type === k ? "active" : ""}" data-qtype="${k}">${l}</button>`
          ).join("")}
          <button type="button" class="btn btn-sm ${filterState.excludeJudge ? "btn-ok active" : ""}" id="btn-toggle-exclude-judge" title="学习通课后测验含 ${totalJudgeInReal} 道判断题，开启此项仅刷纯选择题">🚫 排除判断：${filterState.excludeJudge ? "开" : "关"}</button>
          <strong style="font-size:13px;margin-left:6px;">模式：</strong>
          ${[
            ["all", "全部"],
            ["unanswered", "未做"],
            ["wrong", `错题本 (${wrongChoiceCount})`],
            ["fav", `收藏 (${favChoiceCount})`],
          ].map(([k, l]) =>
            `<button type="button" class="btn btn-sm ${filterState.mode === k ? "active" : ""}" data-qmode="${k}">${l}</button>`
          ).join("")}
        </div>
        <div class="toolbar" style="margin-bottom:8px;padding-top:8px;border-top:1px dashed var(--border-hairline);">
          <strong style="font-size:13px;">考法分流：</strong>
          <button type="button" class="btn btn-sm ${filterState.cat === "all" ? "active" : ""}" data-qcat="all">全部 (${baseList.length})</button>
          <button type="button" class="btn btn-sm ${filterState.cat === "concept" ? "active" : ""}" data-qcat="concept">🧠 考概念 (${cntConcept})</button>
          <button type="button" class="btn btn-sm ${filterState.cat === "non_concept" ? "active" : ""}" data-qcat="non_concept">⚡ 非概念 (${cntNonConcept})</button>
          ${filterState.cat === "non_concept" ? `
            <span class="muted" style="font-size:12px;">｜细分：</span>
            <button type="button" class="btn btn-sm ${filterState.subCat === "all" ? "active" : ""}" data-qsub="all">全部非概念 (${cntNonConcept})</button>
            <button type="button" class="btn btn-sm ${filterState.subCat === "formula" ? "active" : ""}" data-qsub="formula">📐 公式判别 (${cntFormula})</button>
            <button type="button" class="btn btn-sm ${filterState.subCat === "calc" ? "active" : ""}" data-qsub="calc">🧮 定量速算 (${cntCalc})</button>
            <button type="button" class="btn btn-sm ${filterState.subCat === "diagram" ? "active" : ""}" data-qsub="diagram">🖼️ 识图看波 (${cntDiagram})</button>
          ` : ""}
        </div>
        <div class="toolbar" style="margin-bottom:0;padding-top:8px;border-top:1px dashed var(--border-hairline);">
          <strong style="font-size:13px;">记忆与乱序：</strong>
          <button type="button" class="btn btn-sm ${filterState.reciteMode ? "btn-ok active" : ""}" id="btn-toggle-recite">📖 背题记忆模式：${filterState.reciteMode ? "开" : "关"}</button>
          <button type="button" class="btn btn-sm ${filterState.shuffleQuestions ? "active" : ""}" id="btn-toggle-shuf-q">🔀 题目乱序：${filterState.shuffleQuestions ? "开" : "关"}</button>
          <button type="button" class="btn btn-sm ${filterState.shuffleOptions ? "active" : ""}" id="btn-toggle-shuf-opt">🎲 选项乱序：${filterState.shuffleOptions ? "开" : "关"}</button>
          <button type="button" class="btn btn-sm" id="btn-reshuffle" title="对题目与选项生成全新随机顺序">🔄 重新洗牌</button>
          <button type="button" class="btn btn-sm" id="btn-redo-list" title="${filterState.mode === "wrong" ? "清空当前错题作答记录（保留在错题本中原地重刷）" : "清空当前列表全部已做题记录，立即重新作答"}"${answeredInList === 0 ? ' style="opacity:.7;"' : ""}>↺ ${isFiltered ? "重做当前列表" : "重做全部"} (${answeredInList}/${list.length})</button>
          ${isFiltered ? `<button type="button" class="btn btn-sm" id="btn-redo-all" title="清空课后测验刷题库全部已做题记录"${answeredInAll === 0 ? ' style="opacity:.7;"' : ""}>↺ 重做全库 (${answeredInAll}/${allQs.length})</button>` : ""}
          ${filterState.shuffleOptions ? `<span class="badge badge-cyan">单/多选自动映射原答案</span>` : ""}
        </div>
      </div>

      ${filterState.reciteMode ? `
        <div class="recite-banner">
          <span><strong>📖 背题记忆模式已开：</strong>直接高亮正确答案并常显秒记口诀与知识点，推荐先按【考概念 / 非概念】速过一遍，再关掉背题开【双乱序】闭眼自测！</span>
          <button type="button" class="btn btn-sm btn-primary" id="btn-switch-blind-test">🔀 关背题 + 开双乱序自测</button>
        </div>
      ` : ""}

      ${isCh6Placeholder ? `
        <div class="card banner-amber" style="padding:16px;">
          <h3 style="margin-bottom:6px;">⏳ 第 6 章课后测验占位就绪</h3>
          <p style="font-size:13.5px;">${fmtRich(selectedModObj.placeholderNote || "待第 6 章开放后可免重构本地 JSON 热接入。")}</p>
          <div class="chip-list" style="margin-top:8px;">
            <button type="button" class="btn btn-primary btn-sm" id="btn-ch6-import">📥 立即导入第 6 章 JSON</button>
            <a href="#/big-problems?topic=bp-ch6" class="btn btn-sm">🧪 先练第 6 章包络检波套路</a>
          </div>
        </div>
      ` : list.length === 0 ? `
        <div class="card" style="text-align:center;padding:28px 16px;">
          <p class="muted">当前筛选条件下暂无题目。</p>
          <button type="button" class="btn btn-sm" id="btn-reset-qfilter">显示全部题目</button>
        </div>
      ` : `
        <details class="fold-box" style="margin-bottom:12px;">
          <summary>🧭 快速定位题号（当前共 ${list.length} 题，点击展开直达任意题）</summary>
          <div class="chip-list" style="margin-top:8px;">
            ${list.map((q, i) => {
              const prog = st.quizProgress[q.id];
              const cls = prog ? (prog.isCorrect ? "badge-ok" : "badge-danger") : "";
              const lbl = filterState.shuffleQuestions ? `#${i + 1} ${q.id.replace("Q-", "")}` : q.id.replace("Q-", "");
              return `<button type="button" class="chip mono ${cls}" data-jump-q="quiz-card-${escHtml(q.id)}">${escHtml(lbl)}</button>`;
            }).join("")}
          </div>
        </details>
        <div id="quiz-list-wrap">
          ${list.map((q, idx) => renderQuestionCard(q, idx, st)).join("")}
        </div>
      `}
    `;

    bindQuizEvents(container, list, allQs);
    renderMath(container);
    if (filterState.focusQid) {
      window.HF_APP.utils.pulseAnchor(`quiz-card-${filterState.focusQid}`);
      filterState.focusQid = "";
    }
  }

  function renderQuestionCard(q, idx, st) {
    const { escHtml, fmtRich, renderImagesHtml } = window.HF_APP.utils;
    const prog = st.quizProgress[q.id];
    const isFav = st.favoriteIds.includes(q.id);
    const isWrong = st.wrongIds.includes(q.id);
    const isRecite = Boolean(filterState.reciteMode);
    const isMultiEditing = !isRecite && q.type === "multi" && (!prog || Object.prototype.hasOwnProperty.call(multiDraft, q.id));
    const draftSel = multiDraft[q.id] || [];
    const normAnsOrig = q.type === "multi" ? normMultiKey(q.answer) : q.answer;
    const dispOpts = getDisplayOptions(q);
    const isShufOptActive = filterState.shuffleOptions && q.type !== "judge";
    const memMeta = getMemoryMeta(q);

    const origToDisp = new Map(dispOpts.map((o) => [o.origKey, o.displayKey]));
    const mapStrToDisp = (origStr) => {
      if (q.type === "multi") {
        return normMultiKey(origStr).split("").map((k) => origToDisp.get(k) || k).sort().join("");
      }
      return origToDisp.get(origStr) || origStr;
    };

    const dispAns = mapStrToDisp(normAnsOrig);
    const dispDraft = draftSel.map((k) => origToDisp.get(k) || k).sort().join("");
    const dispPicked = prog ? mapStrToDisp(prog.selected) : "";

    let footerAidHtml = "";
    if (isRecite) {
      const reciteHead = `<div style="margin-bottom:6px;font-size:13px;">
        <strong class="text-ok">📖 正确答案：<span class="mono">${escHtml(dispAns)}</span></strong>
        ${isShufOptActive ? `<span class="muted">（当前选项乱序，原题选项 <strong class="mono">${escHtml(normAnsOrig)}</strong>）</span>` : ""}
      </div>`;
      footerAidHtml = renderMemoryAidHtml(q, reciteHead);
    } else if (prog && !isMultiEditing) {
      const gradeHead = `<div style="margin-bottom:6px;font-size:13px;">
        <strong class="${prog.isCorrect ? "text-ok" : "text-danger"}">${prog.isCorrect ? "✓ 回答正确" : "✕ 回答错误"}</strong>
        ${isShufOptActive
          ? ` · 你的选择：<strong class="mono">${escHtml(dispPicked)}</strong>（原 ${escHtml(prog.selected)}） · 当前乱序正确答案：<strong class="mono text-ok">${escHtml(dispAns)}</strong>（原题选项 <strong class="mono">${escHtml(normAnsOrig)}</strong>）`
          : ` · 你的选择：<strong class="mono">${escHtml(prog.selected)}</strong> · 标准答案：<strong class="mono text-ok">${escHtml(normAnsOrig)}</strong>`}
      </div>`;
      footerAidHtml = renderMemoryAidHtml(q, gradeHead);
    }

    return `
      <article id="quiz-card-${escHtml(q.id)}" class="card">
        <div class="card-head">
          <div class="chip-list">
            <span class="badge badge-rf mono">#${idx + 1} · ${escHtml(q.id)}</span>
            <span class="badge">${escHtml(q.chapter)}</span>
            <span class="badge">${typeLabel(q.type)}</span>
            ${memMeta ? `<span class="badge ${memMeta.badgeCls}">${escHtml(memMeta.badge)}</span>` : ""}
            ${q.mappedKP ? `<span class="badge">${escHtml(q.mappedKP)}</span>` : ""}
            ${q._source === "imported" ? `<span class="badge badge-ok">本地导入</span>` : ""}
          </div>
          <div class="chip-list">
            ${!isRecite && prog && !isMultiEditing ? `<button type="button" class="btn btn-sm" data-redo-q="${escHtml(q.id)}" data-redo-type="${q.type}">↺ 重做</button>` : ""}
            ${isWrong ? `<button type="button" class="btn btn-sm btn-ok" data-rm-wrong="${escHtml(q.id)}">移出错题</button>` : ""}
            <button type="button" class="btn btn-sm ${isFav ? "active" : ""}" data-fav-q="${escHtml(q.id)}">${isFav ? "★ 已藏" : "☆ 收藏"}</button>
          </div>
        </div>
        <div style="font-size:15px;font-weight:500;margin-bottom:6px;">${fmtRich(q.stemText)}</div>
        ${renderImagesHtml(q.stemImages, `${q.id} 题干配图`)}
        <div class="opt-list">
          ${dispOpts.map((o) => {
            let cls = "";
            const isAns = q.type === "multi" ? normAnsOrig.includes(o.origKey) : normAnsOrig === o.origKey;
            if (isRecite) {
              if (isAns) cls = "correct";
            } else if (isMultiEditing) {
              if (draftSel.includes(o.origKey)) cls = "selected";
            } else if (prog) {
              const isPicked = q.type === "multi" ? String(prog.selected).includes(o.origKey) : prog.selected === o.origKey;
              if (isAns) cls = "correct";
              else if (isPicked) cls = "wrong";
            }
            return `
              <button type="button" class="opt-btn ${cls}" ${isRecite ? 'aria-disabled="true" style="cursor:default;"' : ""} data-ans-qid="${escHtml(q.id)}" data-ans-origkey="${escHtml(o.origKey)}" data-ans-type="${q.type}">
                <span class="opt-key">${escHtml(o.displayKey)}</span>
                <div style="flex:1;min-width:0;">
                  ${o.text ? `<div>${fmtRich(o.text)}</div>` : ""}
                </div>
              </button>
            `;
          }).join("")}
        </div>
        ${isMultiEditing ? `
          <div class="chip-list">
            <button type="button" class="btn btn-primary btn-sm" data-submit-multi="${escHtml(q.id)}">${prog ? "重新提交多选" : "提交多选核对"}（已选：${dispDraft || "无"}）</button>
            ${prog ? `<button type="button" class="btn btn-sm" data-cancel-multi="${escHtml(q.id)}">取消重做</button>` : ""}
          </div>
        ` : ""}
        ${footerAidHtml}
      </article>
    `;
  }

  function bindQuizEvents(container, list, allQs) {
    const store = window.HF_APP.store;
    const { showToast, pulseAnchor } = window.HF_APP.utils;

    container.querySelectorAll("[data-qmod]").forEach((b) => b.addEventListener("click", () => { filterState.mod = b.dataset.qmod; renderQuiz(container); }));
    container.querySelectorAll("[data-qtype]").forEach((b) => b.addEventListener("click", () => { filterState.type = b.dataset.qtype; renderQuiz(container); }));
    container.querySelectorAll("[data-qmode]").forEach((b) => b.addEventListener("click", () => { filterState.mode = b.dataset.qmode; renderQuiz(container); }));
    container.querySelectorAll("[data-qcat]").forEach((b) => b.addEventListener("click", () => {
      filterState.cat = b.dataset.qcat;
      if (filterState.cat !== "non_concept") filterState.subCat = "all";
      renderQuiz(container);
    }));
    container.querySelectorAll("[data-qsub]").forEach((b) => b.addEventListener("click", () => {
      filterState.subCat = b.dataset.qsub;
      renderQuiz(container);
    }));
    container.querySelectorAll("[data-jump-q]").forEach((b) => b.addEventListener("click", () => pulseAnchor(b.dataset.jumpQ)));

    container.querySelector("#btn-toggle-exclude-judge").addEventListener("click", () => {
      filterState.excludeJudge = !filterState.excludeJudge;
      if (filterState.excludeJudge && filterState.type === "judge") filterState.type = "all";
      showToast(filterState.excludeJudge ? "已排除课后测验判断题，仅刷 94 道纯选择题" : "已显示课后测验原版判断题（含 23 道判断）", "ok");
      renderQuiz(container);
    });
    container.querySelector("#btn-toggle-recite").addEventListener("click", () => {
      filterState.reciteMode = !filterState.reciteMode;
      showToast(filterState.reciteMode ? "已开启背题记忆模式（直接高亮答案与秒记口诀）" : "已切回刷题自测模式（隐藏答案）", "ok");
      renderQuiz(container);
    });
    const blindBtn = container.querySelector("#btn-switch-blind-test");
    if (blindBtn) {
      blindBtn.addEventListener("click", () => {
        filterState.reciteMode = false;
        filterState.shuffleQuestions = true;
        filterState.shuffleOptions = true;
        reshuffleQuestions(allQs);
        reshuffleAllOptions(allQs);
        showToast("已关闭背题并开启双乱序洗牌，开始闭眼自测！", "ok");
        renderQuiz(container);
      });
    }

    container.querySelector("#btn-toggle-shuf-q").addEventListener("click", () => {
      filterState.shuffleQuestions = !filterState.shuffleQuestions;
      if (filterState.shuffleQuestions) reshuffleQuestions(allQs);
      showToast(filterState.shuffleQuestions ? "已开启题目乱序（Fisher-Yates 真洗牌）" : "已恢复章节默认题序", "ok");
      renderQuiz(container);
    });
    container.querySelector("#btn-toggle-shuf-opt").addEventListener("click", () => {
      filterState.shuffleOptions = !filterState.shuffleOptions;
      if (filterState.shuffleOptions) reshuffleAllOptions(allQs);
      showToast(filterState.shuffleOptions ? "已开启单/多选选项乱序（判题自动映射原答案）" : "已恢复原始选项顺序", "ok");
      renderQuiz(container);
    });
    container.querySelector("#btn-reshuffle").addEventListener("click", () => {
      if (!filterState.shuffleQuestions && !filterState.shuffleOptions) {
        filterState.shuffleQuestions = true;
        filterState.shuffleOptions = true;
      }
      if (filterState.shuffleQuestions) reshuffleQuestions(allQs);
      if (filterState.shuffleOptions) reshuffleAllOptions(allQs);
      showToast("已重新洗牌生成全新随机顺序！", "ok");
      renderQuiz(container);
    });

    const redoListBtn = container.querySelector("#btn-redo-list");
    if (redoListBtn) {
      redoListBtn.addEventListener("click", () => {
        const curSt = store.getState();
        const doneIds = list.filter((q) => curSt.quizProgress[q.id]).map((q) => q.id);
        if (doneIds.length === 0) {
          showToast("当前列表暂无已做记录，可直接作答", "ok");
          return;
        }
        const isAllList = list.length === allQs.length && filterState.mod === "all" && filterState.mode === "all";
        if (isAllList && doneIds.length > 10 && !window.confirm(`确定清空全部 ${doneIds.length} 道已做题的作答记录并重做吗？`)) {
          return;
        }
        doneIds.forEach((id) => { delete multiDraft[id]; });
        const keepWrong = filterState.mode === "wrong";
        const cleared = store.clearQuizProgress(doneIds, { keepWrong });
        if (filterState.reciteMode) filterState.reciteMode = false;
        showToast(keepWrong
          ? `已清空本页 ${cleared} 道错题的作答状态，保留在错题本中供原地重刷`
          : `已清空当前列表 ${cleared} 道题的作答记录，可重新刷题！`, "ok");
        renderQuiz(container);
      });
    }

    const redoAllBtn = container.querySelector("#btn-redo-all");
    if (redoAllBtn) {
      redoAllBtn.addEventListener("click", () => {
        const curSt = store.getState();
        const doneIds = allQs.filter((q) => curSt.quizProgress[q.id]).map((q) => q.id);
        if (doneIds.length === 0) {
          showToast("课后测验题库暂无已做记录，可直接作答", "ok");
          return;
        }
        if (doneIds.length > 5 && !window.confirm(`确定清空课后测验全库 ${doneIds.length} 道已做题记录（并清空对应错题标记）重新刷题吗？`)) {
          return;
        }
        doneIds.forEach((id) => { delete multiDraft[id]; });
        const cleared = store.clearQuizProgress(doneIds);
        if (filterState.reciteMode) filterState.reciteMode = false;
        showToast(`已清空全库 ${cleared} 道题记录，开始新一轮刷题！`, "ok");
        renderQuiz(container);
      });
    }

    const resetBtn = container.querySelector("#btn-reset-qfilter");
    if (resetBtn) resetBtn.addEventListener("click", () => {
      filterState.mod = "all"; filterState.type = "all"; filterState.mode = "all"; filterState.cat = "all"; filterState.subCat = "all";
      renderQuiz(container);
    });

    container.querySelectorAll("[data-ans-qid]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (e.target.closest("[data-lightbox-img]")) return;
        if (filterState.reciteMode) return;
        const qid = btn.dataset.ansQid;
        const origKey = btn.dataset.ansOrigkey;
        const type = btn.dataset.ansType;
        const q = list.find((x) => x.id === qid);
        if (!q) return;
        if (type === "multi") {
          const hasDraft = Object.prototype.hasOwnProperty.call(multiDraft, qid);
          const cur = hasDraft ? multiDraft[qid] : [];
          multiDraft[qid] = cur.includes(origKey) ? cur.filter((k) => k !== origKey) : cur.concat(origKey).sort();
          renderQuiz(container);
        } else {
          store.recordQuizAnswer(qid, origKey, origKey === q.answer);
          renderQuiz(container);
        }
      });
    });

    container.querySelectorAll("[data-redo-q]").forEach((b) => {
      b.addEventListener("click", () => {
        const qid = b.dataset.redoQ;
        const type = b.dataset.redoType;
        if (type === "multi") {
          multiDraft[qid] = [];
        } else {
          store.clearQuizProgress([qid], { keepWrong: filterState.mode === "wrong" });
        }
        renderQuiz(container);
      });
    });
    container.querySelectorAll("[data-cancel-multi]").forEach((b) => b.addEventListener("click", () => { delete multiDraft[b.dataset.cancelMulti]; renderQuiz(container); }));
    container.querySelectorAll("[data-submit-multi]").forEach((b) => {
      b.addEventListener("click", () => {
        const qid = b.dataset.submitMulti;
        const q = list.find((x) => x.id === qid);
        const pickedOrig = (multiDraft[qid] || []).slice().sort().join("");
        if (!pickedOrig) { showToast("请先勾选至少一个选项", "danger"); return; }
        store.recordQuizAnswer(qid, pickedOrig, pickedOrig === normMultiKey(q.answer));
        delete multiDraft[qid];
        renderQuiz(container);
      });
    });

    container.querySelectorAll("[data-fav-q]").forEach((b) => b.addEventListener("click", () => { store.toggleFavorite(b.dataset.favQ); renderQuiz(container); }));
    container.querySelectorAll("[data-rm-wrong]").forEach((b) => b.addEventListener("click", () => { store.removeWrong(b.dataset.rmWrong); showToast("已移出错题本", "ok"); renderQuiz(container); }));
    bindImportControls(container);
  }

  function bindImportControls(container) {
    const store = window.HF_APP.store;
    const { showToast } = window.HF_APP.utils;
    const openImp = () => openImportQuizModal(() => {
      if (window.HF_APP.search) window.HF_APP.search.buildIndex();
      renderQuiz(container);
    });
    const btnImp = container.querySelector("#btn-open-import");
    if (btnImp) btnImp.addEventListener("click", openImp);
    const btnCh6Imp = container.querySelector("#btn-ch6-import");
    if (btnCh6Imp) btnCh6Imp.addEventListener("click", openImp);

    const btnRestore = container.querySelector("#btn-restore-baseline");
    if (btnRestore) {
      btnRestore.addEventListener("click", () => {
        if (!window.confirm("确定清空所有本地导入的增量测验模块，还原默认 92+10 题基线吗？（已做题记录与错题本将保留）")) return;
        store.clearImportedModules();
        if (window.HF_APP.search) window.HF_APP.search.buildIndex();
        showToast("已还原为默认题库基线", "ok");
        renderQuiz(container);
      });
    }
  }

  function openImportQuizModal(onImported) {
    const modal = document.getElementById("import-quiz-modal");
    const body = document.getElementById("import-quiz-body");
    if (!modal || !body) return;
    const store = window.HF_APP.store;
    const { escHtml, showToast } = window.HF_APP.utils;
    let parsedPayload = null;

    body.innerHTML = `
      <div class="banner-info" style="margin-bottom:12px;">
        <strong>通道 B 免重构热接入说明：</strong>用 <code>tools/parse_chaoxing_quiz.py --embed-images</code> 生成符合 <code>Schema v1.0</code> 的 JSON 文件，在此选择即可通过 6 项强制校验并持久化至 <code>localStorage</code>（随时可一键还原默认基线）。
      </div>
      <div style="margin-bottom:12px;">
        <input type="file" id="imp-quiz-file" accept=".json,application/json" class="lookup-input" />
      </div>
      <div id="imp-quiz-preview"></div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px;">
        <button type="button" class="btn btn-sm" data-close-modal="import-quiz-modal">取消</button>
        <button type="button" class="btn btn-primary btn-sm" id="imp-quiz-confirm" disabled>确认合入题库</button>
      </div>
    `;

    const fileInput = body.querySelector("#imp-quiz-file");
    const previewEl = body.querySelector("#imp-quiz-preview");
    const confirmBtn = body.querySelector("#imp-quiz-confirm");

    fileInput.addEventListener("change", () => {
      const file = fileInput.files && fileInput.files[0];
      parsedPayload = null;
      confirmBtn.disabled = true;
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const obj = JSON.parse(String(reader.result || ""));
          const res = store.validateImportedQuizJson(obj);
          if (!res.ok) {
            previewEl.innerHTML = `<div class="banner-danger"><strong>✕ 校验未通过（已拦截写入）：</strong><ul>${res.errors.map((e) => `<li>${escHtml(e)}</li>`).join("")}</ul></div>`;
            return;
          }
          parsedPayload = obj;
          confirmBtn.disabled = false;
          previewEl.innerHTML = `
            <div class="banner-info">
              <strong>✓ 6 项 Schema v1.0 校验全部通过！</strong>
              <div>模块：<code>${escHtml(res.stats.moduleId)}</code> · 章节：<strong>${escHtml(res.stats.chapter)} (${escHtml(res.stats.chapterCode)})</strong> · 共 <strong>${res.stats.count}</strong> 题 · 含配图 <strong>${res.stats.imgCount}</strong> 张</div>
            </div>
            ${res.warnings.length ? `<div class="banner-amber"><strong>提醒：</strong><ul>${res.warnings.map((w) => `<li>${escHtml(w)}</li>`).join("")}</ul></div>` : ""}
          `;
        } catch (err) {
          previewEl.innerHTML = `<div class="banner-danger">JSON 解析失败：${escHtml(err.message)}</div>`;
        }
      };
      reader.readAsText(file, "utf-8");
    });

    confirmBtn.addEventListener("click", () => {
      if (!parsedPayload) return;
      const res = store.importQuizModule(parsedPayload);
      if (res.ok) {
        modal.classList.add("hidden");
        showToast(`成功合入 ${res.stats.chapter}（${res.stats.count} 题）`, "ok");
        if (typeof onImported === "function") onImported(res);
      }
    });

    modal.classList.remove("hidden");
  }

  window.HF_APP = window.HF_APP || {};
  window.HF_APP.views = window.HF_APP.views || {};
  window.HF_APP.views.quiz = renderQuiz;
  window.HF_APP.openImportQuizModal = openImportQuizModal;
})();
