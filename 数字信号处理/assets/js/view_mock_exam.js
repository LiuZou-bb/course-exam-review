/**
 * view_mock_exam.js — 视图 6：100 分全真模拟考场
 * 包含：倒计时/自由练习、完整试卷与草稿自动保存、双轨混合评分、大题采分点自评、薄弱诊断报告与历史记录
 * 约定接口：window.DSP.views.exam.render(container, query)
 */
(function () {
  var DSP = (window.DSP = window.DSP || {});
  DSP.views = DSP.views || {};

  var runtime = {
    timerId: null,
    timerRunning: false,
    freeMode: false,
    hideTimer: false,
    rulesOpen: false,
    tickCounter: 0
  };

  function esc(s) {
    return DSP.helpers.escapeHtml(s);
  }

  function rt(s) {
    return DSP.helpers.renderRichText(s);
  }

  function isObjective(q) {
    return q.type === "single" || q.type === "judge" || q.type === "blank";
  }

  function isStemDiagram(q) {
    if (!q || !q.diagramSpec) return false;
    var stem = String(q.stem || "");
    var title = String(q.diagramSpec.title || "");
    return /如下图|信号流图如下|结构如下/.test(stem) || /题干|直接型结构/.test(title);
  }

  function flattenQuestions(exam) {
    var list = [];
    var gNo = 0;
    (exam.sections || []).forEach(function (sec, sIdx) {
      (sec.questions || []).forEach(function (q) {
        gNo++;
        list.push({
          key: sIdx + "-" + q.qNo,
          globalNo: gNo,
          secIdx: sIdx,
          sectionNo: sec.sectionNo,
          sectionTitle: sec.title,
          q: q
        });
      });
    });
    return list;
  }

  // 解析单道大题各条 rubric 的精确分值（100% 吻合 7 道大题满分）
  function parseRubricPoints(rubrics, maxScore) {
    var arr = Array.isArray(rubrics) ? rubrics : [];
    if (!arr.length) return [];
    var raw = arr.map(function (line) {
      var s = String(line || "");
      var totalM = s.match(/共\s*(\d+(?:\.\d+)?)\s*分/);
      if (totalM) return parseFloat(totalM[1]);
      var sum = 0;
      var parens = s.match(/（[^（）]*）|\([^()]*\)/g) || [];
      parens.forEach(function (p) {
        var m = p.match(/(\d+(?:\.\d+)?)\s*分/);
        if (m) sum += parseFloat(m[1]);
      });
      return sum;
    });
    var sumAll = raw.reduce(function (a, b) { return a + b; }, 0);
    if (Math.abs(sumAll - maxScore) < 0.01) return raw;
    if (sumAll > 0) {
      return raw.map(function (v) { return Math.round((v / sumAll) * maxScore * 2) / 2; });
    }
    var avg = Math.round((maxScore / arr.length) * 2) / 2;
    return arr.map(function () { return avg; });
  }

  function formatSec(sec) {
    var s = Math.max(0, Math.floor(sec));
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    var r = s % 60;
    return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
  }

  function stopTimer() {
    if (runtime.timerId) {
      clearInterval(runtime.timerId);
      runtime.timerId = null;
    }
    runtime.timerRunning = false;
  }

  function getProgress() {
    var prog = DSP.store.getState().mockExam.inProgress;
    if (!prog.answers) prog.answers = {};
    if (!prog.selfScores) prog.selfScores = {};
    if (!prog.rubricChecks) prog.rubricChecks = {};
    if (!prog.blankOverrides) prog.blankOverrides = {};
    return prog;
  }

  function isObjQuestionCorrect(item, prog) {
    var ans = prog.answers[item.key];
    if (item.q.type === "blank" && prog.blankOverrides[item.key]) return true;
    return DSP.quizEngine.judgeQuestion(item.q, ans);
  }

  function computeSummary(flat, prog) {
    var objScore = 0, objMax = 0, subjScore = 0, subjMax = 0;
    var catStats = {
      single: { label: "单项选择题", got: 0, max: 0 },
      blank: { label: "填空题", got: 0, max: 0 },
      judge: { label: "判断题", got: 0, max: 0 },
      subjective: { label: "主观与计算大题", got: 0, max: 0 }
    };
    var kpLoss = {};
    var wrongObjItems = [];

    flat.forEach(function (item) {
      var q = item.q;
      var sc = Number(q.score) || 0;
      var got = 0;
      if (isObjective(q)) {
        objMax += sc;
        var ok = isObjQuestionCorrect(item, prog);
        got = ok ? sc : 0;
        objScore += got;
        if (!ok) wrongObjItems.push(item);
        if (catStats[q.type]) {
          catStats[q.type].got += got;
          catStats[q.type].max += sc;
        }
      } else {
        subjMax += sc;
        var selfVal = prog.selfScores[item.key];
        got = typeof selfVal === "number" && isFinite(selfVal) ? selfVal : 0;
        subjScore += got;
        catStats.subjective.got += got;
        catStats.subjective.max += sc;
      }
      var loss = Math.max(0, sc - got);
      if (loss > 0 && q.kpId) {
        if (!kpLoss[q.kpId]) kpLoss[q.kpId] = { kpId: q.kpId, loss: 0 };
        kpLoss[q.kpId].loss += loss;
      }
    });

    var weakList = Object.keys(kpLoss).map(function (k) {
      var entry = kpLoss[k];
      return { kpId: entry.kpId, loss: Math.round(entry.loss * 10) / 10 };
    }).sort(function (a, b) { return b.loss - a.loss; });

    return {
      objScore: Math.round(objScore * 10) / 10,
      objMax: objMax,
      subjScore: Math.round(subjScore * 10) / 10,
      subjMax: subjMax,
      totalScore: Math.round((objScore + subjScore) * 10) / 10,
      catStats: catStats,
      weakList: weakList,
      wrongObjItems: wrongObjItems
    };
  }

  DSP._examParts = {
    runtime: runtime,
    esc: esc,
    rt: rt,
    isObjective: isObjective,
    isStemDiagram: isStemDiagram,
    flattenQuestions: flattenQuestions,
    parseRubricPoints: parseRubricPoints,
    formatSec: formatSec,
    stopTimer: stopTimer,
    getProgress: getProgress,
    isObjQuestionCorrect: isObjQuestionCorrect,
    computeSummary: computeSummary
  };
})();

// view_mock_exam.js 第 2 段 — 顶栏计时控制、考后薄弱诊断报告与历史成绩列表
(function () {
  var DSP = (window.DSP = window.DSP || {});
  var E = DSP._examParts;
  var esc = E.esc;

  function renderTopBar(exam, flat, prog) {
    var rt = E.runtime;
    var answeredObj = 0, totalObj = 0;
    flat.forEach(function (it) {
      if (E.isObjective(it.q)) {
        totalObj++;
        var v = prog.answers[it.key];
        if (v != null && String(v).trim() !== "") answeredObj++;
      }
    });

    var rem = typeof prog.remainingSec === "number" ? prog.remainingSec : (exam.durationMinutes || 120) * 60;
    var timerText = rt.freeMode ? "自由练习模式" : (rt.hideTimer ? "计时已隐藏" : E.formatSec(rem));
    var urgentCls = !rt.freeMode && !rt.hideTimer && rem <= 600 ? " urgent" : "";

    return (
      '<div class="exam-topbar">' +
      '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
      '<span id="exam-timer-display" class="exam-timer' + urgentCls + '">⏱ ' + esc(timerText) + "</span>" +
      (!prog.submitted && !rt.freeMode
        ? '<button type="button" class="btn btn-sm" id="btn-exam-timer-toggle">' + (rt.timerRunning ? "⏸ 暂停计时" : "▶ 开始计时") + "</button>" +
          '<button type="button" class="btn btn-sm" id="btn-exam-timer-hide">' + (rt.hideTimer ? "👁 显示时间" : "🙈 隐藏时间") + "</button>"
        : "") +
      (!prog.submitted
        ? '<button type="button" class="btn btn-sm" id="btn-exam-mode">' + (rt.freeMode ? "切换 120 分钟计时" : "切换自由练习模式") + "</button>"
        : '<span class="badge badge-big">已交卷 · 对照批改中</span>') +
      '<span class="muted" style="font-size:0.84rem">客观题已答 <strong class="mono">' + answeredObj + "/" + totalObj + "</strong></span>" +
      "</div>" +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      (!prog.submitted
        ? '<button type="button" class="btn btn-primary btn-sm" id="btn-exam-submit">📨 交卷并批改</button>'
        : '<button type="button" class="btn btn-primary btn-sm" id="btn-exam-save-hist">' + (prog.savedCurrentToHistory ? "✓ 已存入历史成绩" : "💾 保存本次成绩") + "</button>") +
      '<button type="button" class="btn btn-sm" id="btn-exam-reset">↺ 重置试卷</button>' +
      "</div></div>"
    );
  }

  function renderDiagnosisReport(flat, prog) {
    if (!prog.submitted) return "";
    var sum = E.computeSummary(flat, prog);
    var catRows = Object.keys(sum.catStats).map(function (k) {
      var c = sum.catStats[k];
      var pct = c.max ? Math.round((c.got / c.max) * 100) : 0;
      return (
        '<div class="progress-card">' +
        '<div class="progress-label-row"><span>' + esc(c.label) + '</span><span class="mono">' + c.got + " / " + c.max + " (" + pct + '%)</span></div>' +
        '<div class="progress-track"><div class="progress-fill' + (pct >= 80 ? " fill-success" : "") + '" style="width:' + pct + '%"></div></div></div>'
      );
    }).join("");

    var rescueHtml = sum.weakList.length
      ? sum.weakList.map(function (w) {
          var kp = DSP.helpers.getKpById(w.kpId);
          var cid = DSP.helpers.getKpChapterId(w.kpId);
          var bpObj = DSP.helpers.getBigProblemByKpId ? DSP.helpers.getBigProblemByKpId(w.kpId) : null;
          var practiceLink = bpObj
            ? '<a class="chip-link" href="#/big-problems?topic=' + esc(bpObj.id) + '">🎯 去练大题专项</a>'
            : '<a class="chip-link" href="#/quiz?kp=' + esc(w.kpId) + '">✏️ 刷本点小题</a>';
          return (
            '<div class="rescue-item">' +
            '<div><strong>' + esc(w.kpId + (kp ? " " + kp.name : "")) + '</strong> <span class="badge btn-danger mono">失分 -' + w.loss + " 分</span></div>" +
            '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
            '<a class="chip-link" href="#/chapter/' + esc(cid) + "?kp=" + esc(w.kpId) + '">📘 直达考点解法</a>' +
            practiceLink +
            "</div></div>"
          );
        }).join("")
      : '<div class="example-answer">🎉 满分通关！当前零失分，继续保持考场细心度！</div>';

    return (
      '<section class="diag-card" id="exam-diagnosis">' +
      '<div class="diag-score-hero">' +
      '<div><div class="muted" style="font-size:0.84rem">模拟总分（客观自动判分 + 7 道大题自评）</div>' +
      '<div class="diag-total">' + sum.totalScore + ' <span style="font-size:1rem;font-weight:500;color:var(--text-secondary)">/ 100 分</span></div></div>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
      '<span class="badge badge-score">客观题：' + sum.objScore + " / " + sum.objMax + " 分</span>" +
      '<span class="badge badge-big">主观大题自评：' + sum.subjScore + " / " + sum.subjMax + " 分</span>" +
      "</div></div>" +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">' +
      (sum.wrongObjItems.length
        ? '<button type="button" class="btn btn-danger btn-sm" id="btn-exam-push-wrong">📌 将本次 ' + sum.wrongObjItems.length + " 道客观错题关联题加入错题本</button>"
        : '<span class="badge badge-must">客观题全对！</span>') +
      '<button type="button" class="btn btn-primary btn-sm" id="btn-exam-save-hist-2">' + (prog.savedCurrentToHistory ? "✓ 已保存至历史模考记录" : "💾 保存本次成绩到历史记录") + "</button>" +
      '<span class="muted" style="font-size:0.82rem">提示：在下方勾选 7 道大题采分点后，此处总分与急救清单将实时更新。</span>' +
      "</div>" +
      '<div class="progress-bar-group">' + catRows + "</div>" +
      '<h3 class="card-title" style="margin:14px 0 6px">🚑 考点急救清单（按失分从高到低排序）</h3>' +
      '<div class="rescue-list">' + rescueHtml + "</div>" +
      "</section>"
    );
  }

  function renderHistoryCard() {
    var history = DSP.store.getState().mockExam.history || [];
    if (!history.length) return "";
    var rows = history.map(function (h, idx) {
      var dateStr = h.submittedAt ? String(h.submittedAt).replace("T", " ").slice(0, 16) : "-";
      var weakTxt = (h.weakKps || []).slice(0, 5).join(", ") || "无明显薄弱项";
      return (
        "<tr><td class='mono'>#" + (history.length - idx) + "</td>" +
        "<td class='mono'>" + esc(dateStr) + "</td>" +
        "<td class='mono'><strong>" + esc(h.totalScore) + " / 100</strong></td>" +
        "<td class='mono'>" + esc(h.objectiveScore) + " + " + esc(h.subjectiveScore) + "</td>" +
        "<td>" + esc(weakTxt) + "</td></tr>"
      );
    }).join("");
    return (
      '<section class="card" id="exam-history">' +
      '<h3 class="card-title">📈 历史模考成绩记录（最近 ' + history.length + " 次）</h3>" +
      '<div class="table-scroll-wrap"><table class="cmp-table"><thead><tr><th>次序</th><th>提交时间</th><th>总分</th><th>客观 + 主观</th><th>主要失分考点</th></tr></thead><tbody>' +
      rows + "</tbody></table></div></section>"
    );
  }

  E.renderTopBar = renderTopBar;
  E.renderDiagnosisReport = renderDiagnosisReport;
  E.renderHistoryCard = renderHistoryCard;
})();

// view_mock_exam.js 第 3 段 — 试卷题目与对照批改区 + 紧凑答题卡渲染
(function () {
  var DSP = (window.DSP = window.DSP || {});
  var E = DSP._examParts;
  var esc = E.esc;
  var rt = E.rt;

  function renderObjectiveQuestion(item, prog) {
    var q = item.q;
    var val = prog.answers[item.key] != null ? String(prog.answers[item.key]) : "";
    var sub = !!prog.submitted;
    var ok = sub ? E.isObjQuestionCorrect(item, prog) : false;
    var cardCls = "quiz-card" + (sub ? (ok ? " state-correct" : " state-wrong") : "");

    var inputHtml = "";
    if (q.type === "single" || q.type === "judge") {
      inputHtml = '<div class="quiz-options">' + (q.options || []).map(function (opt) {
        var optVal = q.type === "single" ? String(opt).trim().charAt(0).toUpperCase() : String(opt).trim();
        var isSel = val === optVal;
        var cls = "quiz-opt-btn";
        if (sub) {
          if (optVal === String(q.answer || "").trim()) cls += " is-correct";
          else if (isSel && !ok) cls += " is-wrong";
        } else if (isSel) {
          cls += " selected";
        }
        return '<button type="button" class="' + cls + '"' + (sub ? " disabled" : "") + ' data-ex-pick="' + esc(item.key) + '" data-ex-val="' + esc(optVal) + '">' + rt(opt) + "</button>";
      }).join("") + "</div>";
    } else {
      inputHtml =
        '<div class="quiz-blank-row">' +
        '<input type="text" class="quiz-blank-input"' + (sub ? " disabled" : "") + ' data-ex-blank="' + esc(item.key) + '" value="' + esc(val) + '" placeholder="请输入填空答案（自动实时保存）" />' +
        "</div>";
    }

    var gradHtml = "";
    if (sub) {
      var chapId = DSP.helpers.getKpChapterId(q.kpId);
      gradHtml =
        '<div class="quiz-analysis">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:6px">' +
        '<strong style="color:' + (ok ? "var(--color-success)" : "var(--color-danger)") + '">' +
        (ok ? "✅ 判对（+" + q.score + " 分）" : "❌ 判错（0 分） · 标准答案：" + DSP.quizEngine.formatAnswerHtml(q.answer)) +
        "</strong>" +
        (q.type === "blank"
          ? '<button type="button" class="btn btn-sm" data-ex-blank-override="' + esc(item.key) + '">' +
            (prog.blankOverrides[item.key] ? "撤销手动判对" : "✓ 我写等价，手动改判正确") + "</button>"
          : "") +
        "</div>" +
        '<div><strong>解析：</strong>' + rt(q.analysis || "") + "</div>" +
        '<div class="quiz-analysis-actions">' +
        '<a class="chip-link" href="#/chapter/' + esc(chapId) + "?kp=" + esc(q.kpId) + '">📘 考点解法 ' + esc(q.kpId) + "</a>" +
        (DSP.helpers.getBigProblemByKpId && DSP.helpers.getBigProblemByKpId(q.kpId)
          ? '<a class="chip-link" href="#/big-problems?topic=' + esc(DSP.helpers.getBigProblemByKpId(q.kpId).id) + '">🎯 去练大题专项</a>'
          : '<a class="chip-link" href="#/quiz?kp=' + esc(q.kpId) + '">✏️ 刷本点小题</a>') +
        "</div></div>";
    }

    return (
      '<article class="' + cardCls + '" id="exam-q-' + esc(item.key) + '">' +
      '<div class="quiz-head">' +
      '<div><span class="badge badge-kp mono">第 ' + item.globalNo + " 题 · " + esc(item.sectionNo + "." + q.qNo) + "</span> " +
      '<span class="badge badge-score">' + esc(q.score) + " 分</span> " +
      (sub ? '<span class="badge badge-normal mono">' + esc(q.kpId) + "</span>" : "") + "</div></div>" +
      '<div class="quiz-stem">' + rt(q.stem) + "</div>" +
      (q.diagramSpec && (E.isStemDiagram(q) || sub) ? DSP.svg.renderCard(q.diagramSpec) : "") +
      inputHtml +
      gradHtml +
      "</article>"
    );
  }

  function renderSubjectiveQuestion(item, prog) {
    var q = item.q;
    var draft = prog.answers[item.key] != null ? String(prog.answers[item.key]) : "";
    var sub = !!prog.submitted;
    var maxSc = Number(q.score) || 0;
    var selfSc = typeof prog.selfScores[item.key] === "number" ? prog.selfScores[item.key] : 0;

    var rubricHtml = "";
    if (sub) {
      var pts = E.parseRubricPoints(q.rubric, maxSc);
      var checks = prog.rubricChecks[item.key] || {};
      var checkItems = (q.rubric || []).map(function (line, rIdx) {
        var checked = !!checks[rIdx];
        return (
          '<label class="rubric-check-item">' +
          '<input type="checkbox" data-ex-rubric="' + esc(item.key) + '" data-r-idx="' + rIdx + '" data-r-pts="' + pts[rIdx] + '"' + (checked ? " checked" : "") + " />" +
          '<span><strong>[+' + pts[rIdx] + " 分]</strong> " + rt(line) + "</span></label>"
        );
      }).join("");
      var chapId = DSP.helpers.getKpChapterId(q.kpId);
      rubricHtml =
        '<div class="quiz-analysis" style="margin-top:12px">' +
        '<div style="margin-bottom:8px"><strong>✅ 参考答案：</strong>' + rt(q.answer || "") + "</div>" +
        (q.diagramSpec && !E.isStemDiagram(q) ? DSP.svg.renderCard(q.diagramSpec) : "") +
        '<div style="margin-top:8px"><strong>🔍 详尽解析与避坑：</strong>' + rt(q.analysis || "") + "</div>" +
        '<div class="rubric-box">' +
        '<div style="font-weight:700;font-size:0.9rem">📝 逐条采分点自评（勾选自动累计本题得分，也可下方手动微调）</div>' +
        checkItems +
        '<div class="score-stepper">' +
        '<span>本题自评得分：</span>' +
        '<button type="button" class="btn btn-sm" data-ex-step="' + esc(item.key) + '" data-delta="-0.5" data-max="' + maxSc + '">-0.5</button>' +
        '<strong class="mono" style="font-size:1.05rem;min-width:68px;text-align:center">' + selfSc + " / " + maxSc + "</strong>" +
        '<button type="button" class="btn btn-sm" data-ex-step="' + esc(item.key) + '" data-delta="0.5" data-max="' + maxSc + '">+0.5</button>' +
        '<button type="button" class="btn btn-sm" data-ex-full="' + esc(item.key) + '" data-max="' + maxSc + '">满分</button>' +
        '<button type="button" class="btn btn-sm" data-ex-zero="' + esc(item.key) + '">0分</button>' +
        "</div></div>" +
        '<div class="quiz-analysis-actions">' +
        '<a class="chip-link" href="#/chapter/' + esc(chapId) + "?kp=" + esc(q.kpId) + '">📘 直达考点解法 ' + esc(q.kpId) + "</a>" +
        (DSP.helpers.getBigProblemByKpId && DSP.helpers.getBigProblemByKpId(q.kpId)
          ? '<a class="chip-link" href="#/big-problems?topic=' + esc(DSP.helpers.getBigProblemByKpId(q.kpId).id) + '">🎯 去练大题专项</a>'
          : '<a class="chip-link" href="#/quiz?kp=' + esc(q.kpId) + '">✏️ 刷本点小题</a>') +
        "</div></div>";
    }

    return (
      '<article class="quiz-card" id="exam-q-' + esc(item.key) + '">' +
      '<div class="quiz-head">' +
      '<div><span class="badge badge-big mono">大题 #' + item.globalNo + " · 第" + esc(item.sectionNo) + "题</span> " +
      '<span class="badge badge-score">' + maxSc + " 分</span> " +
      (sub ? '<span class="badge badge-kp mono">自评 ' + selfSc + "/" + maxSc + "</span>" : "") + "</div></div>" +
      '<div class="quiz-stem">' + rt(q.stem) + "</div>" +
      (q.diagramSpec && E.isStemDiagram(q) ? DSP.svg.renderCard(q.diagramSpec) : "") +
      '<textarea class="exam-draft-area" data-ex-draft="' + esc(item.key) + '" placeholder="（选填）在此记录关键步骤/最终结果草稿，建议配合纸笔手算画图，交卷后按采分点对照批改…">' + esc(draft) + "</textarea>" +
      rubricHtml +
      "</article>"
    );
  }

  function renderAnswerSheet(flat, prog) {
    var objBtns = [], subjBtns = [];
    flat.forEach(function (it) {
      var cls = "sheet-btn";
      var ans = prog.answers[it.key];
      var hasAns = ans != null && String(ans).trim() !== "";
      if (prog.submitted) {
        if (E.isObjective(it.q)) {
          cls += E.isObjQuestionCorrect(it, prog) ? " graded-ok" : " graded-err";
        } else {
          cls += (typeof prog.selfScores[it.key] === "number" && prog.selfScores[it.key] > 0) ? " graded-ok" : " graded-subj";
        }
      } else if (hasAns) {
        cls += " answered";
      }
      var btn = '<button type="button" class="' + cls + '" data-sheet-jump="exam-q-' + esc(it.key) + '" title="' + esc(it.sectionNo + "." + it.q.qNo) + '">' + it.globalNo + "</button>";
      if (E.isObjective(it.q)) objBtns.push(btn);
      else subjBtns.push(btn);
    });

    return (
      '<aside class="exam-sheet" aria-label="答题卡">' +
      '<div style="font-weight:700;font-size:0.9rem;margin-bottom:4px">🗂️ 答题卡快速定位</div>' +
      '<div class="muted" style="font-size:0.76rem">客观题（1–' + objBtns.length + " · 36分）</div>" +
      '<div class="sheet-grid">' + objBtns.join("") + "</div>" +
      '<div class="muted" style="font-size:0.76rem">计算与简答大题（7 题 · 64分）</div>' +
      '<div class="sheet-grid">' + subjBtns.join("") + "</div>" +
      (prog.submitted
        ? '<button type="button" class="btn btn-primary btn-sm" style="width:100%" data-sheet-jump="exam-diagnosis">📊 回到诊断报告</button>'
        : '<div class="muted" style="font-size:0.75rem">所有作答自动保存，刷新不丢失。</div>') +
      "</aside>"
    );
  }

  E.renderObjectiveQuestion = renderObjectiveQuestion;
  E.renderSubjectiveQuestion = renderSubjectiveQuestion;
  E.renderAnswerSheet = renderAnswerSheet;
})();

// view_mock_exam.js 第 4 段 — 主视图渲染、计时器与全量交互绑定
(function () {
  var DSP = (window.DSP = window.DSP || {});
  DSP.views = DSP.views || {};
  var E = DSP._examParts;
  var esc = E.esc;
  var rt = E.rt;

  function startTimer(container, exam) {
    E.stopTimer();
    var prog = E.getProgress();
    if (prog.submitted || E.runtime.freeMode) return;
    if (!prog.startedAt) DSP.store.saveMockInProgress({ startedAt: new Date().toISOString() });
    E.runtime.timerRunning = true;
    E.runtime.tickCounter = 0;

    E.runtime.timerId = setInterval(function () {
      if (!document.getElementById("exam-timer-display")) {
        E.stopTimer();
        return;
      }
      var cur = E.getProgress();
      var nextSec = Math.max(0, (typeof cur.remainingSec === "number" ? cur.remainingSec : (exam.durationMinutes || 120) * 60) - 1);
      cur.remainingSec = nextSec;
      E.runtime.tickCounter++;
      var disp = document.getElementById("exam-timer-display");
      if (disp && !E.runtime.hideTimer && !E.runtime.freeMode) {
        disp.textContent = "⏱ " + E.formatSec(nextSec);
        disp.classList.toggle("urgent", nextSec <= 600);
      }
      if (E.runtime.tickCounter % 5 === 0 || nextSec === 0) {
        DSP.store.saveMockInProgress({ remainingSec: nextSec });
      }
      if (nextSec === 0) {
        E.stopTimer();
        DSP.store.saveMockInProgress({ remainingSec: 0, submitted: true });
        DSP.helpers.showToast("120 分钟倒计时结束，已自动交卷进入批改阶段！");
        renderView(container);
      }
    }, 1000);
  }

  function pushWrongToBook(wrongObjItems) {
    var bank = (window.DSP_DATA && window.DSP_DATA.quiz_and_exam && window.DSP_DATA.quiz_and_exam.quizBank) || [];
    var kpSet = {};
    wrongObjItems.forEach(function (it) { if (it.q.kpId) kpSet[it.q.kpId] = true; });
    var added = 0;
    Object.keys(kpSet).forEach(function (kpId) {
      var matched = bank.filter(function (q) { return q.kpId === kpId; });
      // 每个失分考点最多收入 2 道代表性题进错题本，避免淹没
      matched.slice(0, 2).forEach(function (q) {
        if (DSP.store.getState().wrongIds.indexOf(q.id) === -1) {
          DSP.store.addWrongId(q.id);
          added++;
        }
      });
    });
    if (added > 0) {
      DSP.helpers.showToast("已将本次失分考点对应的 " + added + " 道自测题加入错题本！");
    } else {
      DSP.helpers.showToast("相关失分考点的自测题均已在错题本中");
    }
  }

  function saveToHistory(flat, prog) {
    var sum = E.computeSummary(flat, prog);
    DSP.store.addMockHistory({
      submittedAt: new Date().toISOString(),
      objectiveScore: sum.objScore,
      subjectiveScore: sum.subjScore,
      totalScore: sum.totalScore,
      weakKps: sum.weakList.slice(0, 6).map(function (w) { return w.kpId; })
    });
    DSP.store.saveMockInProgress({ savedCurrentToHistory: true });
    DSP.helpers.showToast("模拟成绩（" + sum.totalScore + " / 100 分）已保存至历史记录");
  }

  function renderView(container) {
    var exam = (window.DSP_DATA && window.DSP_DATA.quiz_and_exam && window.DSP_DATA.quiz_and_exam.mockExam) || {};
    var sections = exam.sections || [];
    if (!sections.length) {
      container.innerHTML = '<div class="card muted">未加载到模拟试卷数据。</div>';
      return;
    }

    DSP.svg.resetRegistry();
    var flat = E.flattenQuestions(exam);
    var prog = E.getProgress();
    var rules = exam.rules || [];
    var rulesHtml = rules.length
      ? '<details class="accordion" style="margin-bottom:14px"' + (E.runtime.rulesOpen ? " open" : "") + ">" +
        "<summary>📌 考试规则与作答须知（共 " + rules.length + " 条 · 建议时长 " + (exam.durationMinutes || 120) + " 分钟 · 满分 " + (exam.totalScore || 100) + " 分）</summary>" +
        '<div class="accordion-body"><ul class="rule-list">' +
        rules.map(function (r) { return "<li>" + rt(r) + "</li>"; }).join("") +
        "</ul></div></details>"
      : "";

    var sectionsHtml = sections.map(function (sec, sIdx) {
      var qItems = flat.filter(function (it) { return it.secIdx === sIdx; });
      var qHtml = qItems.map(function (it) {
        return E.isObjective(it.q) ? E.renderObjectiveQuestion(it, prog) : E.renderSubjectiveQuestion(it, prog);
      }).join("");
      return (
        '<section class="exam-section-card">' +
        '<h2 class="exam-section-title"><span>' + rt(sec.sectionNo + "、" + sec.title) + "</span>" +
        '<span class="badge badge-score mono">' + esc(sec.subtotalScore) + " 分</span></h2>" +
        qHtml + "</section>"
      );
    }).join("");

    container.innerHTML =
      '<div class="section-header">' +
      '<div><h1 class="page-title">📝 ' + rt(exam.title || "100 分全真模拟考场") + "</h1>" +
      '<p class="page-subtitle">客观题自动判分 + 7 道大题逐条采分点自评 + 考后薄弱诊断急救清单，全程草稿防丢</p></div></div>' +
      rulesHtml +
      E.renderTopBar(exam, flat, prog) +
      E.renderDiagnosisReport(flat, prog) +
      '<div class="exam-layout"><div>' + sectionsHtml + "</div>" + E.renderAnswerSheet(flat, prog) + "</div>" +
      E.renderHistoryCard();

    DSP.math.resetRenderedFlag(container);
    DSP.math.renderInlineIn(container);
    bindEvents(container, exam, flat);
  }

  function bindEvents(container, exam, flat) {
    var prog = E.getProgress();

    // 计时与模式控制
    var btnTimer = container.querySelector("#btn-exam-timer-toggle");
    if (btnTimer) {
      btnTimer.addEventListener("click", function () {
        if (E.runtime.timerRunning) E.stopTimer();
        else startTimer(container, exam);
        renderView(container);
      });
    }
    var btnHide = container.querySelector("#btn-exam-timer-hide");
    if (btnHide) {
      btnHide.addEventListener("click", function () {
        E.runtime.hideTimer = !E.runtime.hideTimer;
        renderView(container);
      });
    }
    var btnMode = container.querySelector("#btn-exam-mode");
    if (btnMode) {
      btnMode.addEventListener("click", function () {
        E.runtime.freeMode = !E.runtime.freeMode;
        if (E.runtime.freeMode) E.stopTimer();
        renderView(container);
      });
    }

    // 交卷与重置
    var btnSubmit = container.querySelector("#btn-exam-submit");
    if (btnSubmit) {
      btnSubmit.addEventListener("click", function () {
        if (!window.confirm("确认交卷并进入自动判分与大题对照批改阶段吗？")) return;
        E.stopTimer();
        DSP.store.saveMockInProgress({ submitted: true });
        DSP.helpers.showToast("已交卷！客观题已自动判分，请对下方 7 道大题勾选采分点完成自评");
        renderView(container);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    var btnReset = container.querySelector("#btn-exam-reset");
    if (btnReset) {
      btnReset.addEventListener("click", function () {
        if (!window.confirm("确认清空本次模拟试卷的全部作答与自评分，重新开始吗？（历史成绩会保留）")) return;
        E.stopTimer();
        DSP.store.clearMockInProgress();
        renderView(container);
        DSP.helpers.showToast("已重置模拟试卷");
      });
    }

    // 保存历史成绩 & 错题推送
    ["#btn-exam-save-hist", "#btn-exam-save-hist-2"].forEach(function (sel) {
      var b = container.querySelector(sel);
      if (b) {
        b.addEventListener("click", function () {
          saveToHistory(flat, E.getProgress());
          renderView(container);
        });
      }
    });
    var btnPushWrong = container.querySelector("#btn-exam-push-wrong");
    if (btnPushWrong) {
      btnPushWrong.addEventListener("click", function () {
        var sum = E.computeSummary(flat, E.getProgress());
        pushWrongToBook(sum.wrongObjItems);
      });
    }

    // 客观单选 / 判断点选（不失焦）
    container.querySelectorAll("[data-ex-pick]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-ex-pick");
        var val = btn.getAttribute("data-ex-val");
        var cur = E.getProgress();
        cur.answers[key] = val;
        DSP.store.saveMockInProgress({ answers: cur.answers });
        renderView(container);
      });
    });

    // 客观填空 & 主观草稿即时保存（不重绘保持输入焦点）
    var syncInput = function (el, attrName) {
      var key = el.getAttribute(attrName);
      el.addEventListener("input", function () {
        var cur = E.getProgress();
        cur.answers[key] = el.value;
        DSP.store.saveMockInProgress({ answers: cur.answers });
        var sheetBtn = container.querySelector('[data-sheet-jump="exam-q-' + key + '"]');
        if (sheetBtn && !cur.submitted) {
          sheetBtn.classList.toggle("answered", el.value.trim() !== "");
        }
      });
    };
    container.querySelectorAll("[data-ex-blank]").forEach(function (el) { syncInput(el, "data-ex-blank"); });
    container.querySelectorAll("[data-ex-draft]").forEach(function (el) { syncInput(el, "data-ex-draft"); });

    // 填空手动等价复核开关
    container.querySelectorAll("[data-ex-blank-override]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-ex-blank-override");
        var cur = E.getProgress();
        cur.blankOverrides[key] = !cur.blankOverrides[key];
        DSP.store.saveMockInProgress({ blankOverrides: cur.blankOverrides, savedCurrentToHistory: false });
        renderView(container);
      });
    });

    // 大题采分点勾选 & 手动微调
    container.querySelectorAll("[data-ex-rubric]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        var key = cb.getAttribute("data-ex-rubric");
        var rIdx = cb.getAttribute("data-r-idx");
        var cur = E.getProgress();
        if (!cur.rubricChecks[key]) cur.rubricChecks[key] = {};
        cur.rubricChecks[key][rIdx] = cb.checked;
        // 汇总该题勾选的采分点之和
        var sumPts = 0;
        container.querySelectorAll('[data-ex-rubric="' + key + '"]').forEach(function (itemCb) {
          if (itemCb.checked) sumPts += parseFloat(itemCb.getAttribute("data-r-pts")) || 0;
        });
        cur.selfScores[key] = Math.round(sumPts * 10) / 10;
        DSP.store.saveMockInProgress({ rubricChecks: cur.rubricChecks, selfScores: cur.selfScores, savedCurrentToHistory: false });
        renderView(container);
      });
    });
    container.querySelectorAll("[data-ex-step]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-ex-step");
        var delta = parseFloat(btn.getAttribute("data-delta")) || 0;
        var max = parseFloat(btn.getAttribute("data-max")) || 10;
        var cur = E.getProgress();
        var prev = typeof cur.selfScores[key] === "number" ? cur.selfScores[key] : 0;
        cur.selfScores[key] = Math.max(0, Math.min(max, Math.round((prev + delta) * 10) / 10));
        DSP.store.saveMockInProgress({ selfScores: cur.selfScores, savedCurrentToHistory: false });
        renderView(container);
      });
    });
    container.querySelectorAll("[data-ex-full]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-ex-full");
        var max = parseFloat(btn.getAttribute("data-max")) || 10;
        var cur = E.getProgress();
        cur.selfScores[key] = max;
        DSP.store.saveMockInProgress({ selfScores: cur.selfScores, savedCurrentToHistory: false });
        renderView(container);
      });
    });
    container.querySelectorAll("[data-ex-zero]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-ex-zero");
        var cur = E.getProgress();
        cur.selfScores[key] = 0;
        cur.rubricChecks[key] = {};
        DSP.store.saveMockInProgress({ selfScores: cur.selfScores, rubricChecks: cur.rubricChecks, savedCurrentToHistory: false });
        renderView(container);
      });
    });

    // 答题卡平滑滚动定位
    container.querySelectorAll("[data-sheet-jump]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = document.getElementById(btn.getAttribute("data-sheet-jump"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function render(container) {
    E.stopTimer();
    renderView(container);
  }

  window.addEventListener("hashchange", function () {
    if ((window.location.hash || "").indexOf("#/exam") !== 0) E.stopTimer();
  });

  DSP.views.exam = { render: render };
})();
