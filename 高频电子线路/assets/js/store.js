// 独立持久化状态与题库合并管理（localStorage 键: hf_review_state_v1）
(function () {
  const STORAGE_KEY = "hf_review_state_v1";
  const ID_RE = /^Q-CH[0-9A-Z]+-\d{2,3}$/;
  const listeners = new Set();
  let memoryOnly = false;

  function defaultState() {
    return {
      schemaVersion: "1.0",
      theme: "light",
      sidebarCollapsed: false,
      masteredCards: {},
      roadmapChecks: {},
      pass50Checks: {},
      quizProgress: {},
      wrongIds: [],
      favoriteIds: [],
      judgeProgress: {},
      fillProgress: {},
      bigChecklist: {},
      examDraft: { answers: {}, bigDrafts: {}, bigScores: {}, remainingSec: 5400, submitted: false },
      examHistory: [],
      importedQuizModules: {},
    };
  }

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed || {});
    } catch (e) {
      memoryOnly = true;
      return defaultState();
    }
  }

  let state = loadState();

  function persist() {
    if (!memoryOnly) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        memoryOnly = true;
      }
    }
    listeners.forEach((fn) => {
      try { fn(state); } catch (err) { /* ignore */ }
    });
  }

  function validateImportedQuizJson(obj) {
    const errors = [];
    const warnings = [];
    if (!obj || typeof obj !== "object") {
      return { ok: false, errors: ["文件内容不是合法的 JSON 对象"], warnings, stats: null };
    }
    if (obj.schemaVersion !== "1.0") errors.push("schemaVersion 必须为 \"1.0\"");
    if (!obj.moduleId || typeof obj.moduleId !== "string") errors.push("缺少有效的 moduleId（如 quiz_ch6）");
    if (!obj.chapterCode || typeof obj.chapterCode !== "string") errors.push("缺少有效的 chapterCode（如 CH6）");
    if (!Array.isArray(obj.questions) || obj.questions.length === 0) {
      errors.push("questions 必须为非空题目数组");
      return { ok: false, errors, warnings, stats: null };
    }

    const seen = new Set();
    let imgCount = 0;
    let missingImgUri = 0;
    let k3HintFlag = false;

    obj.questions.forEach((q, i) => {
      const label = q && q.id ? q.id : `第 ${i + 1} 题`;
      if (!q || typeof q !== "object") { errors.push(`${label}: 题目不是对象`); return; }
      if (!ID_RE.test(q.id || "")) errors.push(`${label}: id 须匹配 Q-CH{章}-{两位序号}（如 Q-CH6-01）`);
      if (seen.has(q.id)) errors.push(`${label}: 模块内题号重复`);
      seen.add(q.id);

      if (!["single", "judge", "multi"].includes(q.type)) errors.push(`${label}: 非法题型 ${q.type}`);
      const opts = Array.isArray(q.options) ? q.options : [];
      if (opts.length < 2) errors.push(`${label}: options 至少包含 2 项`);
      const keys = new Set(opts.map((o) => o && o.key));
      if (q.type === "judge" && (!keys.has("对") || !keys.has("错"))) {
        errors.push(`${label}: 判断题 options 必须固定为 对 / 错`);
      }
      const ans = String(q.answer || "");
      if (!ans) {
        errors.push(`${label}: answer 不能为空`);
      } else if (q.type === "multi") {
        if (!ans.split("").every((c) => keys.has(c))) errors.push(`${label}: 多选答案 ${ans} 含无效选项`);
      } else if (!keys.has(ans)) {
        errors.push(`${label}: 答案 ${ans} 未在 options[].key 中出现`);
      }

      const stem = String(q.stemText || "");
      if (stem.includes("<mjx-container")) errors.push(`${label}: 题干残留未解析 <mjx-container>`);
      opts.forEach((o) => {
        const txt = String((o && o.text) || "").trim();
        const oImgs = Array.isArray(o && o.images) ? o.images : [];
        if (txt.includes("<mjx-container")) errors.push(`${label}: 选项 ${o.key} 残留 <mjx-container>`);
        if (!txt && oImgs.length === 0) errors.push(`${label}: 选项 ${o && o.key} 文字与图片全空`);
      });

      const allImgs = [].concat(q.stemImages || [], ...opts.map((o) => (o && o.images) || []));
      allImgs.forEach((im) => {
        imgCount += 1;
        const hasUri = im && typeof im.dataUri === "string" && im.dataUri.startsWith("data:image/");
        const hasPath = im && typeof im.assetPath === "string" && im.assetPath.length > 0;
        if (!hasUri && !hasPath) missingImgUri += 1;
      });

      if (String(obj.chapterCode).toUpperCase() === "CH6") {
        const joined = stem + " " + String(q.verifiedAnalysis || "") + " " + String(q.rawAnalysis || "");
        if (/U_\\gamma|U_γ|死区/.test(joined) && !/U_\{?BZ\}?/.test(joined)) k3HintFlag = true;
      }
    });

    if (missingImgUri > 0) warnings.push(`有 ${missingImgUri} 张图片既无 dataUri 也无静态 assetPath，可能无法显示。`);
    if (String(obj.chapterCode).toUpperCase() === "CH6") {
      warnings.push(
        k3HintFlag
          ? "口径 K3 提醒：检测到部分题目提及死区电压但未统一使用 U_BZ 记号，请刷题时以教材口径 U_BZ=0、θ≈³√(3πr_d/R) (rad)、K_d=cosθ 为准。"
          : "口径 K3 核对提示：第 6 章包络检波须统一 U_BZ=0、θ≈³√(3πr_d/R) (rad)、K_d=cosθ。"
      );
    }

    return {
      ok: errors.length === 0,
      errors,
      warnings,
      stats: { moduleId: obj.moduleId, chapterCode: obj.chapterCode, chapter: obj.chapter || obj.chapterCode, count: obj.questions.length, imgCount },
    };
  }

  function getAllQuizModules() {
    const base = (window.HF_DATA && window.HF_DATA.quizModules) || {};
    const merged = {};
    Object.keys(base).forEach((k) => { merged[k] = Object.assign({ _source: "builtin" }, base[k]); });
    Object.keys(state.importedQuizModules || {}).forEach((k) => {
      const imp = state.importedQuizModules[k];
      if (imp && Array.isArray(imp.questions) && imp.questions.length > 0) {
        merged[k] = Object.assign({ _source: "imported", status: "ready" }, imp, {
          questionCount: imp.questions.length,
        });
      }
    });
    return merged;
  }

  function getAllQuestions() {
    const mods = getAllQuizModules();
    const order = ["quiz_ch1_2", "quiz_ch3", "quiz_ch4", "quiz_ch6", "quiz_ch7", "quiz_ch8_extra"];
    const extraKeys = Object.keys(mods).filter((k) => !order.includes(k));
    const list = [];
    const byId = new Map();
    order.concat(extraKeys).forEach((modKey) => {
      const mod = mods[modKey];
      if (!mod || !Array.isArray(mod.questions)) return;
      mod.questions.forEach((q) => {
        const enriched = Object.assign({}, q, { _moduleId: modKey, _source: mod._source });
        if (byId.has(q.id)) {
          list[byId.get(q.id)] = enriched;
        } else {
          byId.set(q.id, list.length);
          list.push(enriched);
        }
      });
    });
    return list;
  }

  const store = {
    getState: () => state,
    isMemoryOnly: () => memoryOnly,
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    setTheme(theme) { state.theme = theme === "dark" ? "dark" : "light"; persist(); },
    setSidebarCollapsed(collapsed) { state.sidebarCollapsed = Boolean(collapsed); persist(); },
    toggleMastered(cardId) {
      if (state.masteredCards[cardId]) delete state.masteredCards[cardId];
      else state.masteredCards[cardId] = true;
      persist();
    },
    toggleRoadmap(key) {
      if (state.roadmapChecks[key]) delete state.roadmapChecks[key];
      else state.roadmapChecks[key] = true;
      persist();
    },
    togglePass50Check(key) {
      state.pass50Checks = state.pass50Checks || {};
      if (state.pass50Checks[key]) delete state.pass50Checks[key];
      else state.pass50Checks[key] = true;
      persist();
    },
    recordQuizAnswer(qid, selected, isCorrect) {
      const prev = state.quizProgress[qid] || { attempts: 0 };
      state.quizProgress[qid] = { selected, isCorrect: Boolean(isCorrect), attempts: prev.attempts + 1, updatedAt: Date.now() };
      if (!isCorrect && !state.wrongIds.includes(qid)) state.wrongIds.push(qid);
      persist();
    },
    clearQuizProgress(qids, opts) {
      const idSet = new Set(Array.isArray(qids) ? qids : []);
      if (!idSet.size) return 0;
      const keepWrong = Boolean(opts && opts.keepWrong);
      let cleared = 0;
      idSet.forEach((qid) => {
        if (Object.prototype.hasOwnProperty.call(state.quizProgress, qid)) {
          delete state.quizProgress[qid];
          cleared += 1;
        }
      });
      if (!keepWrong) {
        state.wrongIds = (state.wrongIds || []).filter((id) => !idSet.has(id));
      }
      persist();
      return cleared;
    },
    removeWrong(qid) {
      state.wrongIds = state.wrongIds.filter((id) => id !== qid);
      persist();
    },
    toggleFavorite(qid) {
      if (state.favoriteIds.includes(qid)) state.favoriteIds = state.favoriteIds.filter((id) => id !== qid);
      else state.favoriteIds.push(qid);
      persist();
    },
    recordJudge(jid, selected, isCorrect) {
      state.judgeProgress[jid] = { selected, isCorrect: Boolean(isCorrect), updatedAt: Date.now() };
      persist();
    },
    recordFill(fid, values, passed) {
      state.fillProgress[fid] = { values, passed: Boolean(passed), updatedAt: Date.now() };
      persist();
    },
    toggleBigCheck(key) {
      if (state.bigChecklist[key]) delete state.bigChecklist[key];
      else state.bigChecklist[key] = true;
      persist();
    },
    updateExamDraft(patch) {
      state.examDraft = Object.assign({}, state.examDraft, patch);
      persist();
    },
    resetExamDraft() {
      state.examDraft = { answers: {}, bigDrafts: {}, bigScores: {}, remainingSec: 5400, submitted: false };
      persist();
    },
    addExamHistory(record) {
      state.examHistory.unshift(record);
      if (state.examHistory.length > 20) state.examHistory = state.examHistory.slice(0, 20);
      persist();
    },
    validateImportedQuizJson,
    importQuizModule(obj) {
      const check = validateImportedQuizJson(obj);
      if (!check.ok) return check;
      state.importedQuizModules = Object.assign({}, state.importedQuizModules);
      state.importedQuizModules[obj.moduleId] = Object.assign({}, obj, { status: "ready", importedAt: Date.now() });
      persist();
      return check;
    },
    clearImportedModules() {
      state.importedQuizModules = {};
      persist();
    },
    hasImportedModules() {
      return Object.keys(state.importedQuizModules || {}).length > 0;
    },
    getAllQuizModules,
    getAllQuestions,
    getQuestionById(qid) { return getAllQuestions().find((q) => q.id === qid) || null; },
    exportBackup() { return JSON.stringify(state, null, 2); },
    importBackup(jsonText) {
      const parsed = JSON.parse(jsonText);
      if (!parsed || typeof parsed !== "object") throw new Error("备份文件格式无效");
      state = Object.assign(defaultState(), parsed);
      persist();
    },
    resetAllProgress() {
      const keepTheme = state.theme;
      const keepSidebar = Boolean(state.sidebarCollapsed);
      const keepImports = state.importedQuizModules;
      state = defaultState();
      state.theme = keepTheme;
      state.sidebarCollapsed = keepSidebar;
      state.importedQuizModules = keepImports;
      persist();
    },
  };

  window.HF_APP = window.HF_APP || {};
  window.HF_APP.store = store;
})();
