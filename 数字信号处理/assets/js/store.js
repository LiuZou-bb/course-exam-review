/**
 * store.js — 学习状态持久化（localStorage）、数据索引工具与全站共享例题渲染器
 * 挂载于 window.DSP.store 与 window.DSP.helpers
 */
(function () {
  var DSP = (window.DSP = window.DSP || {});
  var STORAGE_KEY = "dsp_review_state_v1";
  var listeners = [];
  var memoryOnly = false;

  function createDefaultState() {
    return {
      schemaVersion: 2,
      updatedAt: new Date().toISOString(),
      prefs: {
        theme: "light",
        quizInstantJudge: true
      },
      lastVisited: {
        route: "#/chapter/Chap-1",
        label: "Chap-1 时域离散信号与系统"
      },
      kpStatus: {},
      sprint50Done: {},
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

  function sanitizeRoute(route) {
    var r = typeof route === "string" ? route : "#/chapter/Chap-1";
    if (!r || r.indexOf("#/video") === 0) return "#/chapter/Chap-1";
    return r;
  }

  function mergeState(raw) {
    var def = createDefaultState();
    if (!raw || typeof raw !== "object") return def;
    def.updatedAt = typeof raw.updatedAt === "string" ? raw.updatedAt : def.updatedAt;
    if (raw.prefs && typeof raw.prefs === "object") {
      if (raw.prefs.theme === "dark" || raw.prefs.theme === "light") def.prefs.theme = raw.prefs.theme;
      if (typeof raw.prefs.quizInstantJudge === "boolean") def.prefs.quizInstantJudge = raw.prefs.quizInstantJudge;
    }
    if (raw.lastVisited && typeof raw.lastVisited === "object") {
      var cleanRoute = sanitizeRoute(raw.lastVisited.route);
      def.lastVisited = {
        route: cleanRoute,
        label: cleanRoute === raw.lastVisited.route && raw.lastVisited.label
          ? String(raw.lastVisited.label)
          : "Chap-1 时域离散信号与系统"
      };
    }
    if (raw.kpStatus && typeof raw.kpStatus === "object") {
      def.kpStatus = Object.assign({}, raw.kpStatus);
    }
    if (raw.sprint50Done && typeof raw.sprint50Done === "object") {
      def.sprint50Done = Object.assign({}, raw.sprint50Done);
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
      state.lastVisited = { route: sanitizeRoute(route), label: label || route };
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
    isSprintDone: function (taskId) {
      return !!(state.sprint50Done && state.sprint50Done[taskId]);
    },
    toggleSprintTask: function (taskId, kpId) {
      if (!taskId) return false;
      if (!state.sprint50Done || typeof state.sprint50Done !== "object") state.sprint50Done = {};
      var next = !state.sprint50Done[taskId];
      if (next) {
        state.sprint50Done[taskId] = true;
        if (kpId) state.kpStatus[kpId] = "mastered";
      } else {
        delete state.sprint50Done[taskId];
      }
      save();
      return next;
    },
    resetSprint50: function () {
      state.sprint50Done = {};
      save();
    },
    getSprint50Score: function () {
      var pts = {
        "S1-KP14": 10, "S1-KP19": 8, "S1-KP22": 10, "S1-KP16": 8,
        "S2-KP02": 10, "S2-KP06": 8, "S2-KP07": 6,
        "S3-KP10": 2, "S3-KP09": 2, "S3-KP17": 2, "S3-KP05": 2, "S3-KP04": 2,
        "S3-KP11": 2, "S3-KP12": 2, "S3-KP23": 2, "S3-KP24": 2,
        "S3-QUIZ": 6, "S3-EXAM": 6
      };
      var map = state.sprint50Done || {};
      var total = 0;
      var doneCount = 0;
      var keys = Object.keys(pts);
      keys.forEach(function (k) {
        if (map[k]) {
          total += pts[k];
          doneCount++;
        }
      });
      return { score: total, maxScore: 90, doneCount: doneCount, totalTasks: keys.length };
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
 * store.js 第 2 段 — 模考持久化、JSON 导入导出备份与数据索引工具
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
    if (!parsed || typeof parsed !== "object" || (parsed.schemaVersion !== 1 && parsed.schemaVersion !== 2)) {
      return { ok: false, error: "备份版本不匹配（支持 schemaVersion 1 或 2）。" };
    }
    if (!parsed.kpStatus || typeof parsed.kpStatus !== "object") {
      return { ok: false, error: "备份数据结构缺失（需要 kpStatus 字段）。" };
    }
    var st = store.getState();
    st.schemaVersion = 2;
    st.prefs = {
      theme: parsed.prefs && parsed.prefs.theme === "dark" ? "dark" : "light",
      quizInstantJudge: !(parsed.prefs && parsed.prefs.quizInstantJudge === false)
    };
    var lv = parsed.lastVisited || {};
    var route = typeof lv.route === "string" && lv.route.indexOf("#/video") !== 0 ? lv.route : "#/chapter/Chap-1";
    st.lastVisited = { route: route, label: lv.label || "Chap-1 时域离散信号与系统" };
    st.kpStatus = Object.assign({}, parsed.kpStatus);
    st.sprint50Done = parsed.sprint50Done && typeof parsed.sprint50Done === "object"
      ? Object.assign({}, parsed.sprint50Done)
      : {};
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
    st.sprint50Done = {};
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
      wrongCount: st.wrongIds.length,
      latestExamScore: latestExam ? latestExam.totalScore : null
    };
  };

  var cache = { chapters: null, kpMap: null, kpChapMap: null };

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
  }

  DSP._storeCache = { buildCache: buildCache, cache: cache };
})();

/**
 * store.js 第 3 段 — 全站通用 helpers 与统一可折叠例题渲染器
 */
(function () {
  var DSP = (window.DSP = window.DSP || {});
  var sc = DSP._storeCache;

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
    safe = safe.replace(/\n/g, "<br>");
    safe = safe.replace(/\uE000CODE(\d+)\uE001/g, function (_, idx) {
      return codeBlocks[Number(idx)];
    });
    safe = safe.replace(/\uE000MATH(\d+)\uE001/g, function (_, idx) {
      return escapeHtml(mathBlocks[Number(idx)]);
    });
    return safe;
  }

  function renderOriginBadge(originType, source) {
    var isGen = originType === "generated";
    var text = source ? String(source) : (isGen ? "补编 · 仿原题" : "原题");
    return '<span class="origin-badge ' + (isGen ? "is-generated" : "is-original") + '">' + escapeHtml(text) + "</span>";
  }

  function renderExampleTable(tbl) {
    if (!tbl || !Array.isArray(tbl.headers) || !Array.isArray(tbl.rows)) return "";
    var ths = tbl.headers.map(function (h) { return "<th>" + renderRichText(h) + "</th>"; }).join("");
    var trs = tbl.rows.map(function (row, rIdx) {
      var cls = rIdx === 0 && tbl.highlightFirstRow ? ' class="conv-sum-row"' : "";
      var tds = row.map(function (c) { return "<td>" + renderRichText(c) + "</td>"; }).join("");
      return "<tr" + cls + ">" + tds + "</tr>";
    }).join("");
    return (
      '<div class="ex-step-table">' +
      (tbl.title ? '<div class="conv-demo-title" style="margin-bottom:6px">' + renderRichText(tbl.title) + "</div>" : "") +
      '<div class="table-scroll-wrap"><table class="compare-table conv-grid-table">' +
      "<thead><tr>" + ths + "</tr></thead><tbody>" + trs + "</tbody></table></div></div>"
    );
  }

  function renderSingleExample(ex, labelText, groupId) {
    var preview = String(ex.question || "").replace(/\s+/g, " ").trim();
    var tables = Array.isArray(ex.tables) ? ex.tables : [];
    var stepsHtml = (ex.steps || []).map(function (st, i) {
      var tblHtml = tables.filter(function (t) { return t.afterStep === i + 1; }).map(renderExampleTable).join("");
      return '<li><span class="ex-step-idx">步骤 ' + (i + 1) + "：</span>" + renderRichText(st) + tblHtml + "</li>";
    }).join("");
    var svgHtml = ex.diagramSpec && DSP.svg ? '<div class="ex-diagram">' + DSP.svg.renderCard(ex.diagramSpec) + "</div>" : "";
    var diagTitle = ex.diagramSpec ? String(ex.diagramSpec.title || "") : "";
    var isQuestionDiagram = /如图所示|读图|已知.*结构图|原题框图/.test(diagTitle) || (/读图|如图所示|画出.*直接型/.test(String(ex.question || "")) && ex.diagramSpec && ex.diagramSpec.type === "signal_flow_fir");
    var isAnswerDiagram = !!(ex.diagramSpec && !isQuestionDiagram);
    var qSvgHtml = isAnswerDiagram ? "" : svgHtml;
    var aSvgHtml = isAnswerDiagram ? svgHtml : "";
    var examWriteHtml = "";
    if (Array.isArray(ex.examWrite) && ex.examWrite.length) {
      examWriteHtml =
        '<div class="ex-exam-write">' +
        '<div class="ex-sub-head">✍️ 卷面解答过程</div>' +
        '<div class="ex-exam-lines">' +
        ex.examWrite.map(function (line) { return '<div class="ex-exam-line">' + renderRichText(line) + "</div>"; }).join("") +
        "</div></div>";
    }
    var notesHtml = "";
    if (Array.isArray(ex.notes) && ex.notes.length) {
      notesHtml =
        '<div class="ex-explain-box">' +
        '<div class="ex-sub-head">💡 详细步骤讲解（为什么这么算、每步怎么来的）</div>' +
        '<ol class="ex-explain-list">' +
        ex.notes.map(function (n) { return "<li>" + renderRichText(n) + "</li>"; }).join("") +
        "</ol></div>";
    }
    var solMainHtml = examWriteHtml
      ? (examWriteHtml + notesHtml)
      : (stepsHtml ? '<ol class="example-steps">' + stepsHtml + "</ol>" : "");
    var showFinalAns = !examWriteHtml && !!ex.answer;
    var solHtml = "";
    if (solMainHtml || showFinalAns || aSvgHtml) {
      solHtml =
        '<div class="example-solution-wrap is-masked" data-ex-solution>' +
        '<div class="ex-sol-bar">' +
        '<span class="ex-sol-title">解答与讲解</span>' +
        '<button type="button" class="btn btn-sm ex-mask-btn" data-ex-mask-toggle>👁 显示解答与讲解</button>' +
        "</div>" +
        '<div class="ex-mask-cover" data-ex-mask-toggle role="button" tabindex="0">🙈 卷面解答过程与详细讲解已遮蔽 — 先试着自己做，点击查看</div>' +
        '<div class="ex-sol-content">' +
        solMainHtml +
        (showFinalAns ? '<div class="example-answer">✓ 最终答案：' + renderRichText(ex.answer) + "</div>" : "") +
        aSvgHtml +
        "</div></div>";
    }
    return (
      '<details class="example-item" data-ex-group="' + escapeHtml(groupId) + '">' +
      '<summary class="example-summary">' +
      '<span class="example-label">' + escapeHtml(labelText) + "</span>" +
      renderOriginBadge(ex.originType, ex.source) +
      '<span class="example-preview">' + renderRichText(preview) + "</span>" +
      "</summary>" +
      '<div class="example-body">' +
      '<div class="example-question"><strong>题目：</strong>' + renderRichText(ex.question || "") + "</div>" +
      qSvgHtml +
      solHtml +
      "</div></details>"
    );
  }

  function renderExampleList(examples, moreExamples, groupId, options) {
    var opts = options && typeof options === "object" ? options : {};
    var mainList = Array.isArray(examples) ? examples : [];
    var moreList = Array.isArray(moreExamples) ? moreExamples : [];
    if (!mainList.length && !moreList.length) return "";
    var gid = String(groupId || "ex");
    var html = [];

    if (opts.flatAll === true) {
      var allList = mainList.concat(moreList);
      var titleText = opts.title || "📝 全部原题演练";
      html.push(
        '<div class="example-section example-section-flat" data-ex-section="' + escapeHtml(gid) + '">' +
        '<div class="example-toolbar">' +
        '<span class="kp-block-title" style="margin:0">' + escapeHtml(titleText) +
        ' <span class="badge badge-score mono">共 ' + allList.length + ' 道</span></span>' +
        '<div class="example-toolbar-actions">' +
        '<button type="button" class="btn btn-sm" data-ex-toggle-all="' + escapeHtml(gid) + '" data-ex-expand-text="全部展开" data-ex-collapse-text="全部折叠">全部展开</button>' +
        '<button type="button" class="btn btn-sm" data-ex-mask-all="' + escapeHtml(gid) + '">👁 全部显示答案</button>' +
        "</div></div>"
      );
      allList.forEach(function (ex, idx) {
        html.push(renderSingleExample(ex, "原题 " + (idx + 1), gid));
      });
      html.push("</div>");
      return html.join("");
    }

    html.push(
      '<div class="example-section" data-ex-section="' + escapeHtml(gid) + '">' +
      '<div class="example-toolbar">' +
      '<span class="kp-block-title" style="margin:0">' + escapeHtml(opts.title || "📝 原题例题实战（点击题干展开解析）") + "</span>" +
      '<div class="example-toolbar-actions">' +
      '<button type="button" class="btn btn-sm" data-ex-toggle-all="' + escapeHtml(gid) + '" data-ex-expand-text="展开全部例题" data-ex-collapse-text="折叠全部例题">展开全部例题</button>' +
      '<button type="button" class="btn btn-sm" data-ex-mask-all="' + escapeHtml(gid) + '">👁 全部显示答案</button>' +
      "</div></div>"
    );
    mainList.forEach(function (ex, idx) {
      html.push(renderSingleExample(ex, "例题 " + (idx + 1), gid));
    });
    if (moreList.length) {
      html.push(
        '<details class="more-examples-drawer" data-ex-drawer="' + escapeHtml(gid) + '">' +
        "<summary>📂 展开其余 " + moreList.length + " 道原题</summary>" +
        '<div class="more-examples-body">' +
        moreList.map(function (ex, idx) {
          return renderSingleExample(ex, "原题 " + (idx + mainList.length + 1), gid + "-more");
        }).join("") +
        "</div></details>"
      );
    }
    html.push("</div>");
    return html.join("");
  }

  function renderDetailsMathOnce(det) {
    if (!det || !DSP.math || det.getAttribute("data-ex-math-done") === "1") return;
    DSP.math.resetRenderedFlag(det);
    DSP.math.renderInlineIn(det);
    det.setAttribute("data-ex-math-done", "1");
  }

  function setSolutionMasked(solEl, masked) {
    if (!solEl) return;
    solEl.classList.toggle("is-masked", !!masked);
    var btn = solEl.querySelector(".ex-mask-btn");
    if (btn) btn.textContent = masked ? "👁 显示答案与步骤" : "🙈 遮蔽答案与步骤";
    if (!masked && DSP.math && solEl.getAttribute("data-sol-math-done") !== "1") {
      DSP.math.resetRenderedFlag(solEl);
      DSP.math.renderInlineIn(solEl);
      solEl.setAttribute("data-sol-math-done", "1");
    }
  }

  function syncSectionMaskAllBtn(sectionEl) {
    if (!sectionEl) return;
    var btn = sectionEl.querySelector("[data-ex-mask-all]");
    if (!btn) return;
    var sols = sectionEl.querySelectorAll(".example-solution-wrap");
    var anyMasked = false;
    sols.forEach(function (s) { if (s.classList.contains("is-masked")) anyMasked = true; });
    btn.textContent = anyMasked ? "👁 全部显示答案" : "🙈 全部遮蔽答案";
  }

  function bindExampleEvents(container) {
    if (!container) return;
    container.querySelectorAll("details.example-item, details.more-examples-drawer").forEach(function (det) {
      if (det.getAttribute("data-ex-bound") === "1") return;
      det.setAttribute("data-ex-bound", "1");
      det.addEventListener("toggle", function () {
        if (det.open) renderDetailsMathOnce(det);
      });
    });
    container.querySelectorAll("[data-ex-mask-toggle]").forEach(function (el) {
      if (el.getAttribute("data-ex-bound") === "1") return;
      el.setAttribute("data-ex-bound", "1");
      var handler = function () {
        var solEl = el.closest(".example-solution-wrap");
        if (!solEl) return;
        setSolutionMasked(solEl, !solEl.classList.contains("is-masked"));
        syncSectionMaskAllBtn(solEl.closest("[data-ex-section]"));
      };
      el.addEventListener("click", handler);
      if (el.tagName !== "BUTTON") {
        el.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handler();
          }
        });
      }
    });
    container.querySelectorAll("[data-ex-mask-all]").forEach(function (btn) {
      if (btn.getAttribute("data-ex-bound") === "1") return;
      btn.setAttribute("data-ex-bound", "1");
      btn.addEventListener("click", function () {
        var sec = btn.closest("[data-ex-section]");
        if (!sec) return;
        var sols = sec.querySelectorAll(".example-solution-wrap");
        var anyMasked = false;
        sols.forEach(function (s) { if (s.classList.contains("is-masked")) anyMasked = true; });
        sols.forEach(function (s) { setSolutionMasked(s, !anyMasked); });
        syncSectionMaskAllBtn(sec);
      });
    });
    container.querySelectorAll("[data-ex-toggle-all]").forEach(function (btn) {
      if (btn.getAttribute("data-ex-bound") === "1") return;
      btn.setAttribute("data-ex-bound", "1");
      btn.addEventListener("click", function () {
        var gid = btn.getAttribute("data-ex-toggle-all");
        var expandText = btn.getAttribute("data-ex-expand-text") || "展开全部例题";
        var collapseText = btn.getAttribute("data-ex-collapse-text") || "折叠全部例题";
        var items = container.querySelectorAll('details.example-item[data-ex-group="' + gid + '"]');
        var anyClosed = false;
        items.forEach(function (d) { if (!d.open) anyClosed = true; });
        items.forEach(function (d) {
          d.open = anyClosed;
          if (anyClosed) renderDetailsMathOnce(d);
        });
        btn.textContent = anyClosed ? collapseText : expandText;
      });
    });
  }

  function getBigProblemsData() {
    var d = window.DSP_DATA || {};
    return d.big_problems || d.bigProblems || {};
  }

  function getBigProblemByKpId(kpId) {
    var topics = getBigProblemsData().topics || [];
    for (var i = 0; i < topics.length; i++) {
      if (topics[i].kpId === kpId) return topics[i];
    }
    return null;
  }

  DSP.helpers = {
    escapeHtml: escapeHtml,
    renderRichText: renderRichText,
    renderOriginBadge: renderOriginBadge,
    renderExampleList: renderExampleList,
    bindExampleEvents: bindExampleEvents,
    getBigProblemsData: getBigProblemsData,
    getBigProblemByKpId: getBigProblemByKpId,
    getAllChapters: function () { sc.buildCache(); return sc.cache.chapters; },
    getChapterById: function (cid) {
      sc.buildCache();
      for (var i = 0; i < sc.cache.chapters.length; i++) {
        if (sc.cache.chapters[i].id === cid) return sc.cache.chapters[i];
      }
      return sc.cache.chapters[0] || null;
    },
    getKpById: function (kpId) { sc.buildCache(); return sc.cache.kpMap[kpId] || null; },
    getKpChapterId: function (kpId) { sc.buildCache(); return sc.cache.kpChapMap[kpId] || "Chap-1"; },
    isBigExamType: function (examType) { return /大题|简答/.test(String(examType || "")); },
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
