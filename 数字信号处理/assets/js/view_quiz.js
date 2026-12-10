/**
 * view_quiz.js — 视图 4：原题自测与错题本（v2.0）
 * 消费 window.DSP_DATA.quiz_and_exam.quizBank
 * 约定接口：window.DSP.views.quiz.render(container, query)
 */
(function () {
  var DSP = (window.DSP = window.DSP || {});
  DSP.views = DSP.views || {};

  var state = {
    chapter: "all",
    kp: "all",
    type: "all",
    status: "all", // all | todo | wrong
    onlyOriginal: false, // 仅看原题快速开关
    randomIds: null, // 若非 null，表示处于“随机 10 题速测”模式
    pendingAnswers: {}, // 非即时批改模式下的临时选择
    batchSubmitted: false
  };

  function esc(s) {
    return DSP.helpers.escapeHtml(s);
  }

  function rt(s) {
    return DSP.helpers.renderRichText(s);
  }

  // 全角转半角 + 常见数学符号与 LaTeX 归一化（同时供模考填空题复用）
  function normalizeBlankAnswer(raw) {
    var s = String(raw == null ? "" : raw).trim();
    if (!s) return "";
    // 全角 ASCII 转半角
    s = s.replace(/[\uFF01-\uFF5E]/g, function (ch) {
      return String.fromCharCode(ch.charCodeAt(0) - 0xFEE0);
    }).replace(/\u3000/g, " ");
    // 常见中文标点与数学符号归一化
    s = s.replace(/[，、]/g, ",")
      .replace(/（/g, "(").replace(/）/g, ")")
      .replace(/｛/g, "{").replace(/｝/g, "}")
      .replace(/－|—|–/g, "-")
      .replace(/×|·|\\times\b|\\cdot\b/g, "*")
      .replace(/≥|\\ge\b|\\geq\b/g, ">=")
      .replace(/≤|\\le\b|\\leq\b/g, "<=")
      .replace(/±|\\pm\b/g, "+-")
      .replace(/∞|\\infty\b/g, "inf")
      .replace(/\\omega\b|ω/g, "w")
      .replace(/\\pi\b|π/g, "pi")
      .replace(/\\left\b|\\right\b/g, "")
      .replace(/\\(?:text|mathrm|mathbf|underline)\{([^{}]+)\}/g, "$1")
      .replace(/\^\{([^{}]+)\}/g, "^$1")
      .replace(/\^\(([^()]+)\)/g, "^$1")
      .replace(/_\{([^{}]+)\}/g, "_$1")
      .replace(/_\(([^()]+)\)/g, "_$1")
      .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, "($1)/($2)")
      .replace(/\\\{/g, "{").replace(/\\\}/g, "}")
      .replace(/\\(?:quad|qquad|;|!|:|,| )/g, "")
      .replace(/\$/g, "")
      .toLowerCase()
      .replace(/\s+/g, "")
      .replace(/\^\(([^()]+)\)/g, "^$1")
      .replace(/_\(([^()]+)\)/g, "_$1");
    return s;
  }

  function stripBraces(norm) {
    return norm.replace(/[{}]/g, "");
  }

  function judgeQuestion(q, userVal) {
    var val = String(userVal == null ? "" : userVal).trim();
    if (!val) return false;
    if (q.type === "single") {
      var letter = val.charAt(0).toUpperCase();
      return letter === String(q.answer || "").trim().toUpperCase();
    }
    if (q.type === "judge") {
      return val === String(q.answer || "").trim();
    }
    // blank 智能等价匹配
    var candidates = [q.answer].concat(Array.isArray(q.acceptVariants) ? q.acceptVariants : []);
    var uNorm = normalizeBlankAnswer(val);
    var uPlain = stripBraces(uNorm);
    for (var i = 0; i < candidates.length; i++) {
      var cNorm = normalizeBlankAnswer(candidates[i]);
      if (!cNorm) continue;
      if (uNorm === cNorm || uPlain === stripBraces(cNorm)) return true;
    }
    return false;
  }

  // 安全渲染可能为纯 LaTeX 的标准答案（如 mockExam 填空答案）
  function formatAnswerHtml(ans) {
    var s = String(ans == null ? "" : ans).trim();
    if (!s) return "";
    if (s.indexOf("$") === -1 && (/\\[a-zA-Z{]/.test(s) || /\^\{|\_\{/.test(s))) {
      return "$" + esc(s) + "$";
    }
    return rt(s);
  }

  function getFilteredBank(bank) {
    var st = DSP.store.getState();
    if (Array.isArray(state.randomIds)) {
      var map = {};
      bank.forEach(function (q) { map[q.id] = q; });
      return state.randomIds.map(function (id) { return map[id]; }).filter(Boolean);
    }
    return bank.filter(function (q) {
      if (state.chapter !== "all" && DSP.helpers.getKpChapterId(q.kpId) !== state.chapter) return false;
      if (state.kp !== "all" && q.kpId !== state.kp) return false;
      if (state.type !== "all" && q.type !== state.type) return false;
      if (state.onlyOriginal && q.originType === "generated") return false;
      if (state.status === "todo" && st.quizRecords[q.id]) return false;
      if (state.status === "wrong" && st.wrongIds.indexOf(q.id) === -1) return false;
      return true;
    });
  }

  function pickRandomTen(bank) {
    var pool = bank.slice();
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = pool[i];
      pool[i] = pool[j];
      pool[j] = tmp;
    }
    return pool.slice(0, Math.min(10, pool.length)).map(function (q) { return q.id; });
  }

  DSP.quizEngine = {
    normalizeBlankAnswer: normalizeBlankAnswer,
    judgeQuestion: judgeQuestion,
    formatAnswerHtml: formatAnswerHtml
  };
  DSP._quizParts = {
    state: state,
    esc: esc,
    rt: rt,
    getFilteredBank: getFilteredBank,
    pickRandomTen: pickRandomTen
  };
})();

// view_quiz.js 第 2 段 — 筛选工具条与单题卡片渲染
(function () {
  var DSP = (window.DSP = window.DSP || {});
  var Q = DSP._quizParts;
  var esc = Q.esc;
  var rt = Q.rt;

  var TYPE_LABEL = { single: "单选题", judge: "判断题", blank: "填空题" };

  function renderFilterBar(bank) {
    var st = Q.state;
    var chapters = DSP.helpers.getAllChapters();
    var chapOpts = ['<option value="all">全部章节 (Chap-1~7)</option>'].concat(
      chapters.map(function (c) {
        return '<option value="' + esc(c.id) + '"' + (st.chapter === c.id ? " selected" : "") + ">" + esc(c.id + " " + c.title) + "</option>";
      })
    ).join("");

    // 考点下拉：只列当前题库实际有题的客观小题考点（17 个，排除 7 个大题考点避免选出空页）
    var bankKpSet = {};
    (bank || []).forEach(function (q) { if (q.kpId) bankKpSet[q.kpId] = true; });
    var kps = [];
    chapters.forEach(function (c) {
      if (st.chapter === "all" || st.chapter === c.id) {
        (c.kps || []).forEach(function (k) {
          if (bankKpSet[k.id]) kps.push(k);
        });
      }
    });
    var kpOpts = ['<option value="all">全部小题考点 (' + kps.length + ")</option>"].concat(
      kps.map(function (k) {
        return '<option value="' + esc(k.id) + '"' + (st.kp === k.id ? " selected" : "") + ">" + esc(k.id + " " + k.name) + "</option>";
      })
    ).join("");

    var wrongCnt = DSP.store.getState().wrongIds.length;
    var instant = DSP.store.getPref("quizInstantJudge") !== false;

    return (
      '<div class="quiz-filter-bar">' +
      '<select id="qf-chap" class="quiz-select" aria-label="按章节筛选">' + chapOpts + "</select>" +
      '<select id="qf-kp" class="quiz-select" aria-label="按考点筛选">' + kpOpts + "</select>" +
      '<select id="qf-type" class="quiz-select" aria-label="按题型筛选">' +
      '<option value="all"' + (st.type === "all" ? " selected" : "") + ">全部题型</option>" +
      '<option value="single"' + (st.type === "single" ? " selected" : "") + ">单选题</option>" +
      '<option value="judge"' + (st.type === "judge" ? " selected" : "") + ">判断题</option>" +
      '<option value="blank"' + (st.type === "blank" ? " selected" : "") + ">填空题</option>" +
      "</select>" +
      '<select id="qf-status" class="quiz-select" aria-label="按状态筛选">' +
      '<option value="all"' + (st.status === "all" ? " selected" : "") + ">全部状态</option>" +
      '<option value="todo"' + (st.status === "todo" ? " selected" : "") + ">仅看未做</option>" +
      '<option value="wrong"' + (st.status === "wrong" ? " selected" : "") + ">仅看错题本 (" + wrongCnt + ")</option>" +
      "</select>" +
      '<button type="button" class="btn btn-sm' + (st.onlyOriginal ? " btn-primary" : "") + '" id="btn-quiz-only-orig">' +
      (st.onlyOriginal ? "✓ 仅看原题" : "🏷️ 仅看原题") + "</button>" +
      '<button type="button" class="btn btn-primary btn-sm" id="btn-quiz-random10">🎲 随机抽取 10 题速测</button>' +
      '<button type="button" class="btn btn-sm" id="btn-quiz-instant">' + (instant ? "⚡ 即时批改：开" : "📝 整组交卷模式") + "</button>" +
      '<button type="button" class="btn btn-sm" id="btn-quiz-reset">↺ 重置筛选</button>' +
      "</div>"
    );
  }

  function renderQuestionCard(q, index) {
    var storeState = DSP.store.getState();
    var rec = storeState.quizRecords[q.id];
    var isWrongBook = storeState.wrongIds.indexOf(q.id) !== -1;
    var instant = DSP.store.getPref("quizInstantJudge") !== false;
    var showResult = instant ? !!rec : (Q.state.batchSubmitted && !!rec);
    var curVal = instant ? (rec ? rec.userAnswer : "") : (Q.state.pendingAnswers[q.id] != null ? Q.state.pendingAnswers[q.id] : (rec ? rec.userAnswer : ""));
    var cardStateCls = showResult ? (rec.isCorrect ? " state-correct" : " state-wrong") : "";

    var kp = DSP.helpers.getKpById(q.kpId);
    var chapId = DSP.helpers.getKpChapterId(q.kpId);
    var originBadge = DSP.helpers.renderOriginBadge(q.originType, q.source);

    var inputHtml = "";
    if (q.type === "single" || q.type === "judge") {
      var opts = q.options || [];
      inputHtml = '<div class="quiz-options">' + opts.map(function (opt) {
        var optVal = q.type === "single" ? String(opt).trim().charAt(0).toUpperCase() : String(opt).trim();
        var isSel = curVal === optVal;
        var cls = "quiz-opt-btn";
        if (showResult) {
          var isRightOpt = optVal === String(q.answer || "").trim();
          if (isRightOpt) cls += " is-correct";
          else if (isSel && !rec.isCorrect) cls += " is-wrong";
        } else if (isSel) {
          cls += " selected";
        }
        return '<button type="button" class="' + cls + '" data-q-pick="' + esc(q.id) + '" data-q-val="' + esc(optVal) + '">' + rt(opt) + "</button>";
      }).join("") + "</div>";
    } else {
      inputHtml =
        '<div class="quiz-blank-row">' +
        '<input type="text" class="quiz-blank-input" data-q-blank-input="' + esc(q.id) + '" value="' + esc(curVal) + '" placeholder="输入答案（支持小数/分数/等价写法，如 2y(n-3)）" />' +
        (instant
          ? '<button type="button" class="btn btn-primary btn-sm" data-q-blank-submit="' + esc(q.id) + '">核对答案</button>'
          : "") +
        "</div>";
    }

    var analysisHtml = "";
    if (showResult) {
      analysisHtml =
        '<div class="quiz-analysis">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:6px">' +
        '<strong style="color:' + (rec.isCorrect ? "var(--color-success)" : "var(--color-danger)") + '">' +
        (rec.isCorrect ? "✅ 回答正确！" : "❌ 回答有误（标准答案：" + DSP.quizEngine.formatAnswerHtml(q.answer) + "）") +
        "</strong>" +
        originBadge +
        "</div>" +
        '<div><strong>解析：</strong>' + rt(q.analysis || "") + "</div>" +
        '<div class="quiz-analysis-actions">' +
        '<a class="chip-link" href="#/chapter/' + esc(chapId) + "?kp=" + esc(q.kpId) + '">📘 回看考点解法（' + esc(q.kpId + (kp ? " " + kp.name : "")) + "）</a>" +
        (isWrongBook
          ? '<button type="button" class="btn btn-sm" data-q-rm-wrong="' + esc(q.id) + '">✓ 我已搞懂，移出错题本</button>'
          : '<button type="button" class="btn btn-sm" data-q-add-wrong="' + esc(q.id) + '">📌 加入错题本</button>') +
        "</div></div>";
    }

    return (
      '<article class="quiz-card' + cardStateCls + '" id="quiz-' + esc(q.id) + '">' +
      '<div class="quiz-head">' +
      '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">' +
      '<span class="badge badge-kp mono">#' + (index + 1) + " · " + esc(q.id) + "</span>" +
      '<span class="badge badge-normal">' + esc(TYPE_LABEL[q.type] || q.type) + "</span>" +
      '<span class="badge badge-score mono">' + esc(q.kpId) + "</span>" +
      originBadge +
      (isWrongBook ? '<span class="badge btn-danger">错题本</span>' : "") +
      "</div>" +
      '<span class="muted" style="font-size:0.78rem">' + (rec ? "已练 " + rec.attempts + " 次" : "未作答") + "</span>" +
      "</div>" +
      '<div class="quiz-stem">' + rt(q.stem) + "</div>" +
      (q.diagramSpec ? DSP.svg.renderCard(q.diagramSpec) : "") +
      inputHtml +
      analysisHtml +
      "</article>"
    );
  }

  Q.renderFilterBar = renderFilterBar;
  Q.renderQuestionCard = renderQuestionCard;
})();

// view_quiz.js 第 3 段 — 视图组装、事件绑定与导出
(function () {
  var DSP = (window.DSP = window.DSP || {});
  DSP.views = DSP.views || {};
  var Q = DSP._quizParts;
  var esc = Q.esc;

  function renderStats(bank, filtered) {
    var st = DSP.store.getState();
    var recs = st.quizRecords || {};
    var done = 0, correct = 0;
    bank.forEach(function (q) {
      if (recs[q.id]) {
        done++;
        if (recs[q.id].isCorrect) correct++;
      }
    });
    var rate = done ? Math.round((correct / done) * 100) : 0;
    return (
      '<div class="stats-grid">' +
      '<div class="stat-card"><div class="stat-label">题库总量</div><div class="stat-value">' + bank.length + '</div><div class="stat-sub">覆盖全部 24 个期末考点</div></div>' +
      '<div class="stat-card"><div class="stat-label">已刷题数</div><div class="stat-value">' + done + " / " + bank.length + '</div><div class="stat-sub">当前筛选命中 ' + filtered.length + " 题</div></div>" +
      '<div class="stat-card"><div class="stat-label">最新正确率</div><div class="stat-value">' + rate + '%</div><div class="stat-sub">已答对 ' + correct + " 题</div></div>" +
      '<div class="stat-card"><div class="stat-label">错题本待消灭</div><div class="stat-value" style="color:' + (st.wrongIds.length ? "var(--color-danger)" : "var(--color-success)") + '">' + st.wrongIds.length + '</div><div class="stat-sub">' + (st.wrongIds.length ? "点上方“仅看错题本”集中攻克" : "太棒了，当前 0 错题！") + "</div></div>" +
      "</div>"
    );
  }

  function renderView(container) {
    var bank = (window.DSP_DATA && window.DSP_DATA.quiz_and_exam && window.DSP_DATA.quiz_and_exam.quizBank) || [];
    var filtered = Q.getFilteredBank(bank);
    var instant = DSP.store.getPref("quizInstantJudge") !== false;
    DSP.svg.resetRegistry();

    var banner = "";
    if (Array.isArray(Q.state.randomIds)) {
      banner =
        '<div class="card" style="padding:10px 14px;background:var(--accent-soft);border-color:var(--accent-primary);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px">' +
        '<span>🎲 <strong>随机 10 题速测模式</strong>：已为您随机抽取 ' + filtered.length + " 题</span>" +
        '<div style="display:flex;gap:8px">' +
        '<button type="button" class="btn btn-primary btn-sm" id="btn-reroll-10">再抽 10 题</button>' +
        '<button type="button" class="btn btn-sm" id="btn-exit-random">退出随机模式</button></div></div>';
    }

    var listHtml = filtered.length
      ? filtered.map(function (q, idx) { return Q.renderQuestionCard(q, idx); }).join("")
      : '<div class="card muted" style="text-align:center;padding:28px">当前筛选条件下暂无题目（若为错题本，说明已清空！）。<div style="margin-top:10px"><button type="button" class="btn btn-primary btn-sm" id="btn-empty-reset">恢复查看全部题目</button></div></div>';

    var batchBar = "";
    if (!instant && filtered.length) {
      batchBar =
        '<div class="card" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">' +
        '<span class="muted">当前为【整组交卷模式】：完成本组所有题目后点击右侧按钮统一判分。</span>' +
        '<div style="display:flex;gap:8px">' +
        '<button type="button" class="btn btn-primary" id="btn-batch-submit">✅ 整组交卷判分</button>' +
        '<button type="button" class="btn" id="btn-batch-clear">清空本组重做</button></div></div>';
    }

    container.innerHTML =
      '<div class="section-header">' +
      '<div><h1 class="page-title">✏️ 原题自测与错题本</h1>' +
      '<p class="page-subtitle">单选 / 判断 / 等价填空智能判分，醒目标注原题出处，答错自动入错题本并一键回看考点解法</p></div></div>' +
      renderStats(bank, filtered) +
      Q.renderFilterBar(bank) +
      banner +
      listHtml +
      batchBar;

    DSP.math.resetRenderedFlag(container);
    DSP.math.renderInlineIn(container);
    bindEvents(container, bank, filtered);
  }

  function findQuestion(bank, qid) {
    for (var i = 0; i < bank.length; i++) {
      if (bank[i].id === qid) return bank[i];
    }
    return null;
  }

  function bindEvents(container, bank, filtered) {
    var instant = DSP.store.getPref("quizInstantJudge") !== false;

    // 多维筛选
    var selChap = container.querySelector("#qf-chap");
    if (selChap) {
      selChap.addEventListener("change", function () {
        Q.state.randomIds = null;
        Q.state.chapter = selChap.value;
        Q.state.kp = "all";
        renderView(container);
      });
    }
    var selKp = container.querySelector("#qf-kp");
    if (selKp) {
      selKp.addEventListener("change", function () {
        Q.state.randomIds = null;
        Q.state.kp = selKp.value;
        renderView(container);
      });
    }
    var selType = container.querySelector("#qf-type");
    if (selType) {
      selType.addEventListener("change", function () {
        Q.state.randomIds = null;
        Q.state.type = selType.value;
        renderView(container);
      });
    }
    var selStatus = container.querySelector("#qf-status");
    if (selStatus) {
      selStatus.addEventListener("change", function () {
        Q.state.randomIds = null;
        Q.state.status = selStatus.value;
        renderView(container);
      });
    }

    // 仅看原题 / 随机 10 题 / 切换批改模式 / 重置筛选
    var btnOnlyOrig = container.querySelector("#btn-quiz-only-orig");
    if (btnOnlyOrig) {
      btnOnlyOrig.addEventListener("click", function () {
        Q.state.randomIds = null;
        Q.state.onlyOriginal = !Q.state.onlyOriginal;
        renderView(container);
      });
    }
    var btnRand = container.querySelector("#btn-quiz-random10");
    if (btnRand) {
      btnRand.addEventListener("click", function () {
        var pool = Q.state.onlyOriginal ? bank.filter(function (q) { return q.originType !== "generated"; }) : bank;
        Q.state.randomIds = Q.pickRandomTen(pool);
        Q.state.pendingAnswers = {};
        Q.state.batchSubmitted = false;
        renderView(container);
      });
    }
    var btnReroll = container.querySelector("#btn-reroll-10");
    if (btnReroll) {
      btnReroll.addEventListener("click", function () {
        var pool = Q.state.onlyOriginal ? bank.filter(function (q) { return q.originType !== "generated"; }) : bank;
        Q.state.randomIds = Q.pickRandomTen(pool);
        Q.state.pendingAnswers = {};
        Q.state.batchSubmitted = false;
        renderView(container);
      });
    }
    var btnExitRand = container.querySelector("#btn-exit-random");
    if (btnExitRand) {
      btnExitRand.addEventListener("click", function () {
        Q.state.randomIds = null;
        renderView(container);
      });
    }
    var btnInstant = container.querySelector("#btn-quiz-instant");
    if (btnInstant) {
      btnInstant.addEventListener("click", function () {
        DSP.store.setPref("quizInstantJudge", !instant);
        Q.state.batchSubmitted = false;
        renderView(container);
      });
    }
    var resetAllFilters = function () {
      Q.state.chapter = "all";
      Q.state.kp = "all";
      Q.state.type = "all";
      Q.state.status = "all";
      Q.state.onlyOriginal = false;
      Q.state.randomIds = null;
      Q.state.batchSubmitted = false;
      renderView(container);
    };
    var btnReset = container.querySelector("#btn-quiz-reset");
    if (btnReset) btnReset.addEventListener("click", resetAllFilters);
    var btnEmptyReset = container.querySelector("#btn-empty-reset");
    if (btnEmptyReset) btnEmptyReset.addEventListener("click", resetAllFilters);

    // 单选 / 判断作答
    container.querySelectorAll("[data-q-pick]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qid = btn.getAttribute("data-q-pick");
        var val = btn.getAttribute("data-q-val");
        var q = findQuestion(bank, qid);
        if (!q) return;
        if (instant) {
          var ok = DSP.quizEngine.judgeQuestion(q, val);
          DSP.store.recordQuizAnswer(qid, val, ok);
          renderView(container);
        } else {
          Q.state.pendingAnswers[qid] = val;
          Q.state.batchSubmitted = false;
          renderView(container);
        }
      });
    });

    // 填空作答
    container.querySelectorAll("[data-q-blank-input]").forEach(function (inp) {
      var qid = inp.getAttribute("data-q-blank-input");
      inp.addEventListener("input", function () {
        Q.state.pendingAnswers[qid] = inp.value;
      });
      inp.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" && instant) {
          var q = findQuestion(bank, qid);
          if (!q || !inp.value.trim()) return;
          var ok = DSP.quizEngine.judgeQuestion(q, inp.value);
          DSP.store.recordQuizAnswer(qid, inp.value.trim(), ok);
          renderView(container);
        }
      });
    });
    container.querySelectorAll("[data-q-blank-submit]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qid = btn.getAttribute("data-q-blank-submit");
        var inp = container.querySelector('[data-q-blank-input="' + qid + '"]');
        var q = findQuestion(bank, qid);
        if (!q || !inp) return;
        var val = inp.value.trim();
        if (!val) {
          DSP.helpers.showToast("请先输入你的答案再核对");
          return;
        }
        var ok = DSP.quizEngine.judgeQuestion(q, val);
        DSP.store.recordQuizAnswer(qid, val, ok);
        renderView(container);
      });
    });

    // 整组交卷
    var btnBatch = container.querySelector("#btn-batch-submit");
    if (btnBatch) {
      btnBatch.addEventListener("click", function () {
        var right = 0, answered = 0;
        filtered.forEach(function (q) {
          var val = Q.state.pendingAnswers[q.id];
          if (val != null && String(val).trim() !== "") {
            answered++;
            var ok = DSP.quizEngine.judgeQuestion(q, val);
            if (ok) right++;
            DSP.store.recordQuizAnswer(q.id, String(val).trim(), ok);
          }
        });
        Q.state.batchSubmitted = true;
        DSP.helpers.showToast("已批改本组 " + answered + " 题，答对 " + right + " 题");
        renderView(container);
      });
    }
    var btnBatchClear = container.querySelector("#btn-batch-clear");
    if (btnBatchClear) {
      btnBatchClear.addEventListener("click", function () {
        Q.state.pendingAnswers = {};
        Q.state.batchSubmitted = false;
        renderView(container);
      });
    }

    // 移出 / 加入错题本
    container.querySelectorAll("[data-q-rm-wrong]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qid = btn.getAttribute("data-q-rm-wrong");
        DSP.store.removeWrongId(qid);
        DSP.helpers.showToast("已将 " + qid + " 移出错题本");
        renderView(container);
      });
    });
    container.querySelectorAll("[data-q-add-wrong]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qid = btn.getAttribute("data-q-add-wrong");
        DSP.store.addWrongId(qid);
        DSP.helpers.showToast("已将 " + qid + " 加入错题本");
        renderView(container);
      });
    });
  }

  function render(container, query) {
    var q = query || {};
    Q.state.randomIds = null;
    Q.state.batchSubmitted = false;
    if (q.kp) {
      Q.state.chapter = DSP.helpers.getKpChapterId(q.kp);
      Q.state.kp = q.kp;
      Q.state.type = "all";
      Q.state.status = "all";
    } else if (q.filter === "wrong") {
      Q.state.chapter = "all";
      Q.state.kp = "all";
      Q.state.type = "all";
      Q.state.status = "wrong";
    } else if (q.chapter) {
      Q.state.chapter = q.chapter;
      Q.state.kp = "all";
      Q.state.status = "all";
    }
    renderView(container);
  }

  DSP.views.quiz = { render: render };
})();
