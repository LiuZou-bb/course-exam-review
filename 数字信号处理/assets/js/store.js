/**
 * store.js — 学习状态持久化（localStorage）、数据索引工具与 JSON 备份管理
 * 挂载于 window.DSP.store 与 window.DSP.helpers
 */
(function () {
  var DSP = (window.DSP = window.DSP || {});
  var STORAGE_KEY = "dsp_review_state_v1";
  var listeners = [];
  var memoryOnly = false;

  function createDefaultState() {
    return {
      schemaVersion: 1,
      updatedAt: new Date().toISOString(),
      prefs: {
        theme: "light",
        hideSkippedVideos: false,
        quizInstantJudge: true
      },
      lastVisited: {
        route: "#/chapter/Chap-1",
        label: "Chap-1 时域离散信号与系统"
      },
      kpStatus: {},
      watchedVideos: [],
      quizRecords: {},
      wrongIds: [],
      mockExam: {
        inProgress: {
          startedAt: null,
          remainingSec: 7200,
          answers: {},
          selfScores: {}
        },
        history: []
      }
    };
  }

  function mergeState(raw) {
    var def = createDefaultState();
    if (!raw || typeof raw !== "object") return def;
    def.updatedAt = typeof raw.updatedAt === "string" ? raw.updatedAt : def.updatedAt;
    if (raw.prefs && typeof raw.prefs === "object") {
      def.prefs = Object.assign(def.prefs, raw.prefs);
    }
    if (raw.lastVisited && typeof raw.lastVisited === "object") {
      def.lastVisited = Object.assign(def.lastVisited, raw.lastVisited);
    }
    if (raw.kpStatus && typeof raw.kpStatus === "object") {
      def.kpStatus = Object.assign({}, raw.kpStatus);
    }
    if (Array.isArray(raw.watchedVideos)) {
      def.watchedVideos = Array.from(new Set(raw.watchedVideos.filter(Boolean)));
    }
    if (raw.quizRecords && typeof raw.quizRecords === "object") {
      def.quizRecords = Object.assign({}, raw.quizRecords);
    }
    if (Array.isArray(raw.wrongIds)) {
      def.wrongIds = Array.from(new Set(raw.wrongIds.filter(Boolean)));
    }
    if (raw.mockExam && typeof raw.mockExam === "object") {
      if (raw.mockExam.inProgress && typeof raw.mockExam.inProgress === "object") {
        def.mockExam.inProgress = Object.assign(def.mockExam.inProgress, raw.mockExam.inProgress);
      }
      if (Array.isArray(raw.mockExam.history)) {
        def.mockExam.history = raw.mockExam.history.slice();
      }
    }
    return def;
  }

  function loadState() {
    try {
      var text = window.localStorage.getItem(STORAGE_KEY);
      if (!text) return createDefaultState();
      return mergeState(JSON.parse(text));
    } catch (e) {
      memoryOnly = true;
      return createDefaultState();
    }
  }

  var state = loadState();

  function notify() {
    listeners.forEach(function (fn) {
      try { fn(state); } catch (e) { /* 忽略单个订阅异常 */ }
    });
  }

  function save() {
    state.updatedAt = new Date().toISOString();
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      memoryOnly = false;
    } catch (e) {
      memoryOnly = true;
    }
    notify();
  }

  DSP.store = {
    STORAGE_KEY: STORAGE_KEY,
    isMemoryOnly: function () { return memoryOnly; },
    getState: function () { return state; },
    subscribe: function (fn) {
      if (typeof fn === "function") listeners.push(fn);
    },
    getPref: function (key) { return state.prefs[key]; },
    setPref: function (key, val) {
      state.prefs[key] = val;
      save();
    },
    setLastVisited: function (route, label) {
      if (!route || route === "#/dashboard") return;
      state.lastVisited = { route: route, label: label || route };
      save();
    },
    getKpStatus: function (kpId) {
      return state.kpStatus[kpId] || "todo";
    },
    setKpStatus: function (kpId, status) {
      if (status === "todo") delete state.kpStatus[kpId];
      else state.kpStatus[kpId] = status;
      save();
    },
    isVideoWatched: function (vid) {
      return state.watchedVideos.indexOf(vid) !== -1;
    },
    toggleVideoWatched: function (vid, forceVal) {
      var idx = state.watchedVideos.indexOf(vid);
      var next = typeof forceVal === "boolean" ? forceVal : idx === -1;
      if (next && idx === -1) state.watchedVideos.push(vid);
      if (!next && idx !== -1) state.watchedVideos.splice(idx, 1);
      save();
      return next;
    },
    recordQuizAnswer: function (qid, userAnswer, isCorrect) {
      var prev = state.quizRecords[qid];
      state.quizRecords[qid] = {
        userAnswer: userAnswer,
        isCorrect: !!isCorrect,
        attempts: prev ? prev.attempts + 1 : 1
      };
      if (!isCorrect && state.wrongIds.indexOf(qid) === -1) {
        state.wrongIds.push(qid);
      }
      save();
    },
    addWrongId: function (qid) {
      if (qid && state.wrongIds.indexOf(qid) === -1) {
        state.wrongIds.push(qid);
        save();
      }
    },
    removeWrongId: function (qid) {
      var idx = state.wrongIds.indexOf(qid);
      if (idx !== -1) {
        state.wrongIds.splice(idx, 1);
        save();
      }
    }
  };
})();

/**
 * store.js 后半部分 — 模考持久化、JSON 导入导出备份与全站通用 helpers
 */
(function () {
  var DSP = (window.DSP = window.DSP || {});
  var store = DSP.store;

  function triggerSave() {
    var st = store.getState();
    st.updatedAt = new Date().toISOString();
    try {
      window.localStorage.setItem(store.STORAGE_KEY, JSON.stringify(st));
    } catch (e) { /* 内存兜底 */ }
    // 借由 setPref 同值写入触发订阅刷新
    store.setPref("theme", st.prefs.theme);
  }

  store.saveMockInProgress = function (partial) {
    var st = store.getState();
    Object.assign(st.mockExam.inProgress, partial || {});
    triggerSave();
  };

  store.clearMockInProgress = function () {
    var st = store.getState();
    st.mockExam.inProgress = {
      startedAt: null,
      remainingSec: 7200,
      answers: {},
      selfScores: {}
    };
    triggerSave();
  };

  store.addMockHistory = function (entry) {
    var st = store.getState();
    st.mockExam.history.unshift(entry);
    if (st.mockExam.history.length > 20) st.mockExam.history.length = 20;
    triggerSave();
  };

  store.exportJson = function () {
    return JSON.stringify(store.getState(), null, 2);
  };

  store.importJson = function (jsonText) {
    var parsed;
    try {
      parsed = JSON.parse(jsonText);
    } catch (e) {
      return { ok: false, error: "JSON 文件格式损坏，无法解析。" };
    }
    if (!parsed || typeof parsed !== "object" || parsed.schemaVersion !== 1) {
      return { ok: false, error: "备份版本不匹配（缺少 schemaVersion: 1）。" };
    }
    if (!parsed.kpStatus || typeof parsed.kpStatus !== "object" || !Array.isArray(parsed.watchedVideos)) {
      return { ok: false, error: "备份数据结构缺失（需要 kpStatus 与 watchedVideos 字段）。" };
    }
    var st = store.getState();
    st.prefs = Object.assign({ theme: "light", hideSkippedVideos: false, quizInstantJudge: true }, parsed.prefs || {});
    st.lastVisited = Object.assign({ route: "#/chapter/Chap-1", label: "Chap-1" }, parsed.lastVisited || {});
    st.kpStatus = Object.assign({}, parsed.kpStatus);
    st.watchedVideos = Array.from(new Set(parsed.watchedVideos));
    st.quizRecords = Object.assign({}, parsed.quizRecords || {});
    st.wrongIds = Array.isArray(parsed.wrongIds) ? Array.from(new Set(parsed.wrongIds)) : [];
    st.mockExam = parsed.mockExam && typeof parsed.mockExam === "object"
      ? {
          inProgress: Object.assign({ startedAt: null, remainingSec: 7200, answers: {}, selfScores: {} }, parsed.mockExam.inProgress || {}),
          history: Array.isArray(parsed.mockExam.history) ? parsed.mockExam.history.slice() : []
        }
      : { inProgress: { startedAt: null, remainingSec: 7200, answers: {}, selfScores: {} }, history: [] };
    triggerSave();
    return { ok: true };
  };

  store.resetPractice = function () {
    var st = store.getState();
    st.quizRecords = {};
    st.wrongIds = [];
    st.mockExam = {
      inProgress: { startedAt: null, remainingSec: 7200, answers: {}, selfScores: {} },
      history: []
    };
    triggerSave();
  };

  store.resetAll = function () {
    var st = store.getState();
    st.kpStatus = {};
    st.watchedVideos = [];
    st.quizRecords = {};
    st.wrongIds = [];
    st.mockExam = {
      inProgress: { startedAt: null, remainingSec: 7200, answers: {}, selfScores: {} },
      history: []
    };
    triggerSave();
  };

  store.getStats = function () {
    var st = store.getState();
    var videos = (window.DSP_DATA && window.DSP_DATA.meta && window.DSP_DATA.meta.videoCatalog) || [];
    var mustVideos = videos.filter(function (v) { return v.priority === "must"; });
    var watchedSet = {};
    st.watchedVideos.forEach(function (id) { watchedSet[id] = true; });
    var mustWatched = mustVideos.filter(function (v) { return watchedSet[v.id]; }).length;
    var masteredKps = 0;
    var reviewingKps = 0;
    Object.keys(st.kpStatus).forEach(function (k) {
      if (st.kpStatus[k] === "mastered") masteredKps++;
      else if (st.kpStatus[k] === "reviewing") reviewingKps++;
    });
    var latestExam = st.mockExam.history.length ? st.mockExam.history[0] : null;
    return {
      masteredKps: masteredKps,
      reviewingKps: reviewingKps,
      totalKps: 24,
      mustWatched: mustWatched,
      totalMustVideos: mustVideos.length || 19,
      allWatched: st.watchedVideos.length,
      totalVideos: videos.length || 28,
      wrongCount: st.wrongIds.length,
      latestExamScore: latestExam ? latestExam.totalScore : null
    };
  };

  // 全站通用数据索引与 HTML 工具
  var cache = { chapters: null, kpMap: null, kpChapMap: null, videoMap: null };

  function buildCache() {
    if (cache.chapters) return;
    var d = window.DSP_DATA || {};
    var c13 = (d.chapters_1_3 && d.chapters_1_3.chapters) || [];
    var c47 = (d.chapters_4_7 && d.chapters_4_7.chapters) || [];
    cache.chapters = c13.concat(c47);
    cache.kpMap = {};
    cache.kpChapMap = {};
    cache.chapters.forEach(function (ch) {
      (ch.kps || []).forEach(function (kp) {
        cache.kpMap[kp.id] = kp;
        cache.kpChapMap[kp.id] = ch.id;
      });
    });
    cache.videoMap = {};
    var vids = (d.meta && d.meta.videoCatalog) || [];
    vids.forEach(function (v) { cache.videoMap[v.id] = v; });
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /**
   * 安全富文本渲染：先保护 $$...$$ / $...$ 公式块，防 XSS 转义后转换 **粗体** 与 `行内代码`，
   * 最后安全还原公式块供 KaTeX auto-render 解析。
   */
  function renderRichText(str) {
    var text = String(str == null ? "" : str);
    if (!text) return "";
    var mathBlocks = [];
    var masked = text.replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, function (match) {
      var idx = mathBlocks.length;
      mathBlocks.push(match);
      return "\uE000MATH" + idx + "\uE001";
    });
    var safe = escapeHtml(masked);
    var codeBlocks = [];
    safe = safe.replace(/`([^`\n]+)`/g, function (_, code) {
      var idx = codeBlocks.length;
      codeBlocks.push('<code class="inline-code">' + code + "</code>");
      return "\uE000CODE" + idx + "\uE001";
    });
    safe = safe.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>");
    safe = safe.replace(/\uE000CODE(\d+)\uE001/g, function (_, idx) {
      return codeBlocks[Number(idx)];
    });
    safe = safe.replace(/\uE000MATH(\d+)\uE001/g, function (_, idx) {
      return escapeHtml(mathBlocks[Number(idx)]);
    });
    return safe;
  }

  DSP.helpers = {
    escapeHtml: escapeHtml,
    renderRichText: renderRichText,
    getAllChapters: function () { buildCache(); return cache.chapters; },
    getChapterById: function (cid) {
      buildCache();
      for (var i = 0; i < cache.chapters.length; i++) {
        if (cache.chapters[i].id === cid) return cache.chapters[i];
      }
      return cache.chapters[0] || null;
    },
    getKpById: function (kpId) { buildCache(); return cache.kpMap[kpId] || null; },
    getKpChapterId: function (kpId) { buildCache(); return cache.kpChapMap[kpId] || "Chap-1"; },
    getVideoById: function (vid) { buildCache(); return cache.videoMap[vid] || null; },
    isBigExamType: function (examType) {
      return /大题|简答/.test(String(examType || ""));
    },
    showToast: function (msg) {
      var box = document.getElementById("toast-container");
      if (!box) return;
      var el = document.createElement("div");
      el.className = "toast";
      el.textContent = msg;
      box.appendChild(el);
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2600);
    }
  };
})();
