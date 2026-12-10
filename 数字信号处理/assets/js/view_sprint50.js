/**
 * view_sprint50.js — 视图：必得 50+ 极速通关模式（路由 #/sprint50）
 * 按高 ROI 排序：阶段一 36 分 + 阶段二 24 分 + 阶段三 22 分 = 82 分保底口径
 * 挂载于 window.DSP.views.sprint50
 */
(function () {
  var DSP = (window.DSP = window.DSP || {});
  DSP.views = DSP.views || {};

  var MAX_SCORE = 82;
  var SAFE_LINE = 50;

  var STAGES = [
    {
      id: "stage-1",
      badge: "阶段一 · 优先拿下",
      title: "4 道零门槛纯模板大题",
      meta: "约 2.5 小时 · 稳拿 36 分",
      tasks: [
        {
          id: "S1-KP14",
          kind: "kp",
          kpId: "KP-14",
          bpId: "BP-04",
          bpBtnText: "🧮 直达手算速诀表",
          title: "FFT 运算量计算（直接 DFT vs 基-2 FFT）",
          points: 10,
          timeHint: "20 分钟",
          tip: "死背复乘/复加两行公式，用 $2^M=N$ 拆出 $M=\\log_2 N$ 代入即满分。",
          redLine: "禁计算器！必须把结果算出具体数字（如 $4096$、$10240$），只留 $2^{10}$ 扣步骤分。"
        },
        {
          id: "S1-KP19",
          kind: "kp",
          kpId: "KP-19",
          bpId: "BP-06",
          bpBtnText: "🔁 直达 6 组合背诵器",
          title: "IIR 6 步设计简答（IIM / 双线性 × 低/高/带通）",
          points: 8,
          timeHint: "30 分钟",
          tip: "默写固定 6 步框架：指标转换 → 预畸变/归一化 → 查原型 → 频带变换 → 离散化 → 验证。",
          redLine: "第 2 步与第 6 步公式各占 2 分；脉冲响应不变法（IIM）前端绝不乘 $T$，且不能设计高通/带阻！"
        },
        {
          id: "S1-KP22",
          kind: "kp",
          kpId: "KP-22",
          bpId: "BP-07",
          bpBtnText: "📐 打开 FIR 大题模板",
          title: "第一类线性相位 FIR（偶对称证明与频率响应）",
          points: 10,
          timeHint: "45 分钟",
          tip: "套三步曲：对称中心 $\\tau=(N-1)/2$ → 提公因式 $e^{-j\\omega\\tau}$ 配对凑 $\\cos$ → 写 $H_g(\\omega)$ 与 $\\theta(\\omega)$。",
          redLine: "偶对称统称第一类（含奇偶长度）；若原题含第 4 问，考场已明确减负，严禁多答浪费时间！"
        },
        {
          id: "S1-KP16",
          kind: "kp",
          kpId: "KP-16",
          bpId: "BP-05",
          bpBtnText: "🔌 打开网络结构模板",
          title: "IIR 直接型读图与级联型画图",
          points: 8,
          timeHint: "45 分钟",
          tip: "先写差分方程/系统函数，再将 $H(z)$ 分母因式分解为二阶/一阶子系统串接画出级联型。",
          redLine: "差分方程转 $H(z)$ 时反馈支路移项必须变号！本课程明确不考并联型，只练直接型与级联型。"
        }
      ]
    },
    {
      id: "stage-2",
      badge: "阶段二 · 稳冲 60+",
      title: "3 道机械步骤计算大题",
      meta: "约 2.5 小时 · 再拿 24 分",
      tasks: [
        {
          id: "S2-KP02",
          kind: "kp",
          kpId: "KP-02",
          bpId: "BP-01",
          bpBtnText: "📊 打开卷积大题模板",
          title: "线性卷积 + 循环卷积与离散波形作图",
          points: 10,
          timeHint: "60 分钟",
          tip: "线性卷积用竖式表格法（长度 $L=N+M-1$）；循环卷积先算线性卷积再按周期 $N$ 截断混叠叠加。",
          redLine: "题干要求画图时必须画出离散波形火柴杆图并标清横轴 $n$ 与每个样点幅值，漏画直接丢分！"
        },
        {
          id: "S2-KP06",
          kind: "kp",
          kpId: "KP-06",
          bpId: "BP-02",
          bpBtnText: "🔄 打开三连求模板",
          title: "同题三连求：DTFT / Z 变换 / DFT",
          points: 8,
          timeHint: "40 分钟",
          tip: "本质都是有限长等比数列求和 $\\sum_{n=0}^{N-1} q^n = \\frac{1-q^N}{1-q}$，一通百通，三问共享同一套代数变形。",
          redLine: "注意三者自变量区别：$z^{-1}$、$e^{-j\\omega}$、$W_N^{kn}$，求 ZT 时别忘写明收敛域（有限长通常为 $|z|>0$）。"
        },
        {
          id: "S2-KP07",
          kind: "kp",
          kpId: "KP-07",
          bpId: "BP-03",
          bpBtnText: "⚖️ 打开零状态模板",
          title: "Z 变换求因果系统零状态响应 $y_{zs}(n)$",
          points: 6,
          timeHint: "50 分钟",
          tip: "四步机械套路：取 ZT 得 $H(z)$ → 乘输入 $X(z)$ 得 $Y_{zs}(z)$ → 部分分式展开 → 查表逆变换。",
          redLine: "已降难只考零状态（初始条件全为 0）！即使最后部分分式算错，写对 $H(z)$ 与 $Y_{zs}(z)$ 也能先拿一半步骤分。"
        }
      ]
    },
    {
      id: "stage-3",
      badge: "阶段三 · 原题兜底",
      title: "原题客观题扫盲 + 1 套模考兜底",
      meta: "约 2 小时 · 再捡 22 分",
      tasks: [
        {
          id: "S3-QUIZ",
          kind: "quiz",
          title: "刷完 17 个考纲小题考点的精选原题并清空错题本",
          points: 16,
          timeHint: "60 分钟",
          tip: "严格按老师标注的 10 选择 / 5 填空 / 2 判断题型提纯，刷完本轮小题并清零错题本，客观题至少稳捡 16+ 分。"
        },
        {
          id: "S3-EXAM",
          kind: "exam",
          title: "限时或自测完成 1 套 100 分仿真模拟卷",
          points: 6,
          timeHint: "60 分钟",
          tip: "考前手写演算 1 套完整模拟卷，核对三大权威口径与禁计算器手算节奏，提前排雷稳捡 6+ 分。"
        }
      ]
    }
  ];

  var SKIP_ITEMS = [
    { label: "IIR 并联型网络结构", detail: "本课程明确不考并联型，只考直接型（I/II 型）与级联型。" },
    { label: "Z 变换非零初始条件（全响应/零输入）", detail: "已明确降难，Z 变换大题只考零状态响应 $y_{zs}(n)$。" },
    { label: "KP-22 原题第 4 问", detail: "第一类线性相位 FIR 已删减第 4 问，考场只需答前 3 问核心推导。" },
    { label: "所有编程代码 / MATLAB 实现", detail: "本次期末考试无任何编程题，无需背诵函数语法。" },
    { label: "厚教材冗长定理证明推导", detail: "直接背考场标准作答模板与采分点公式，性价比最高。" }
  ];

  DSP._sprint50 = {
    MAX_SCORE: MAX_SCORE,
    SAFE_LINE: SAFE_LINE,
    STAGES: STAGES,
    SKIP_ITEMS: SKIP_ITEMS
  };
})();

// view_sprint50.js 第 2 段 — 仪表盘与 3 阶段 9 张任务卡渲染函数
(function () {
  var DSP = (window.DSP = window.DSP || {});
  var cfg = DSP._sprint50;

  function esc(s) { return DSP.helpers.escapeHtml(s); }
  function rt(s) { return DSP.helpers.renderRichText(s); }

  function getQuizProgress() {
    var d = window.DSP_DATA || {};
    var qb = (d.quiz_and_exam && d.quiz_and_exam.quizBank) || [];
    var st = DSP.store.getState();
    var recs = st.quizRecords || {};
    var origTotal = 0;
    var origCorrect = 0;
    qb.forEach(function (q) {
      if (q.originType !== "generated") {
        origTotal++;
        if (recs[q.id] && recs[q.id].isCorrect) origCorrect++;
      }
    });
    return {
      origTotal: origTotal || qb.length,
      total: qb.length,
      origCorrect: origCorrect,
      wrongCount: (st.wrongIds || []).length
    };
  }

  function renderGaugeHtml(summary) {
    var score = summary.score;
    var pct = Math.min(100, Math.round((score / cfg.MAX_SCORE) * 1000) / 10);
    var safePct = Math.round((cfg.SAFE_LINE / cfg.MAX_SCORE) * 1000) / 10;
    var passed = score >= cfg.SAFE_LINE;
    var statusText = passed
      ? "🎉 已突破 50+ 安全线！继续收尾可稳冲 70+"
      : "距 50+ 安全线还差 " + (cfg.SAFE_LINE - score) + " 分 · 按顺序勾掉下面卡片即可";

    return (
      '<section class="sprint-gauge-card' + (passed ? " is-safe" : "") + '" id="sprint-gauge">' +
      '<div class="sprint-gauge-top">' +
      '<div class="sprint-gauge-main">' +
      '<div class="sprint-gauge-kicker">🎯 必得 50+ 极速通关模式 · 高 ROI 冲刺清单</div>' +
      '<div class="sprint-score-row">' +
      '<span class="sprint-score-label">当前已锁稳保底分：</span>' +
      '<strong class="sprint-score-num mono">' + score + " 分</strong>" +
      '<span class="sprint-score-max muted">/ ' + cfg.MAX_SCORE + " 分保底口径（已完成 " + summary.doneCount + "/" + summary.totalTasks + " 项）</span>" +
      "</div>" +
      '<div class="sprint-status-msg' + (passed ? " is-safe" : "") + '">' + esc(statusText) + "</div>" +
      "</div>" +
      '<div class="sprint-gauge-aside">' +
      '<div class="sprint-time-pill">⏱ 预计总耗时：约 7 小时</div>' +
      '<button type="button" class="btn btn-sm" id="btn-sprint-reset">↺ 重置冲刺进度</button>' +
      "</div>" +
      "</div>" +
      '<div class="sprint-progress-wrap" aria-label="保底分进度条">' +
      '<div class="sprint-progress-track">' +
      '<div class="sprint-progress-fill' + (passed ? " is-safe" : "") + '" style="width:' + pct + '%"></div>' +
      '<div class="sprint-safe-line" style="left:' + safePct + '%" title="50+ 安全线">' +
      '<span class="sprint-safe-tag">50+ 安全线</span>' +
      "</div>" +
      "</div>" +
      '<div class="sprint-progress-scale">' +
      "<span>0 分</span>" +
      '<span class="sprint-scale-safe" style="left:' + safePct + '%">50 分</span>' +
      "<span>" + cfg.MAX_SCORE + " 分</span>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderKpInlineBody(task, kp, bp) {
    if (!kp && !bp) return '<p class="muted">考点数据加载中…</p>';
    var parts = [];
    if (kp && kp.howToSolve && kp.howToSolve.length) {
      parts.push(
        '<div class="sprint-sub-block">' +
        '<div class="kp-block-title">🪜 考场必套步骤</div>' +
        '<ol class="sprint-steps-list">' +
        kp.howToSolve.map(function (st) { return "<li>" + rt(st) + "</li>"; }).join("") +
        "</ol></div>"
      );
    }
    if (kp && kp.formulas && kp.formulas.length) {
      parts.push(
        '<div class="sprint-sub-block">' +
        '<div class="kp-block-title">📐 必背核心公式</div>' +
        '<div class="sprint-formula-list">' +
        kp.formulas.map(function (f) {
          return (
            '<div class="formula-card">' +
            '<div class="formula-label">' + rt(f.label || "") + "</div>" +
            '<div class="formula-math" data-katex-block="' + esc(f.latex || "") + '"></div>' +
            (f.meaning ? '<div class="formula-meaning">' + rt(f.meaning) + "</div>" : "") +
            "</div>"
          );
        }).join("") +
        "</div></div>"
      );
    }
    var mainEx = bp ? (bp.examples || []) : ((kp && kp.examples) || []);
    var moreEx = bp ? (bp.moreExamples || []) : [];
    var exHtml = DSP.helpers.renderExampleList(mainEx, moreEx, "sprint-" + task.id, {
      flatAll: true,
      title: "📝 本大题全部真实原题"
    });
    if (exHtml) parts.push('<div class="sprint-sub-block">' + exHtml + "</div>");
    return parts.join("");
  }

  function renderSprintRecognize(bp) {
    var rec = bp && bp.recognize;
    if (!rec) return "";
    var chips = (rec.triggers || []).map(function (tr) {
      return '<span class="recognize-trigger-chip">' + rt(tr) + "</span>";
    }).join("");
    return (
      '<div class="recognize-box is-compact">' +
      '<div class="recognize-title">🎯 考场题干长什么样</div>' +
      (rec.typicalPrompt
        ? '<div class="recognize-prompt"><div class="recognize-text">' + rt(rec.typicalPrompt) + "</div></div>"
        : "") +
      (chips
        ? '<div class="recognize-triggers"><span class="recognize-label">🔎 3 秒认题信号词：</span><div class="recognize-chips">' + chips + "</div></div>"
        : "") +
      "</div>"
    );
  }

  function renderKpTaskCard(task, idx) {
    var done = DSP.store.isSprintDone(task.id);
    var kp = DSP.helpers.getKpById(task.kpId);
    var bp = DSP.helpers.getBigProblemByKpId(task.kpId);
    var chapId = DSP.helpers.getKpChapterId(task.kpId);
    var totalExCount = bp
      ? (bp.examples || []).length + (bp.moreExamples || []).length
      : (kp && Array.isArray(kp.examples) ? kp.examples.length : 0);
    return (
      '<article class="sprint-card' + (done ? " is-done" : "") + '" data-sprint-card="' + esc(task.id) + '">' +
      '<div class="sprint-card-head">' +
      '<div class="sprint-card-title-wrap">' +
      '<div class="sprint-card-meta">' +
      '<span class="sprint-idx mono">#' + idx + "</span>" +
      '<span class="badge badge-big mono">' + esc(task.kpId) + "</span>" +
      '<span class="badge badge-score mono">+' + task.points + " 分</span>" +
      '<span class="badge badge-normal">⏱ ' + esc(task.timeHint) + "</span>" +
      "</div>" +
      '<h3 class="sprint-card-title">' + rt(task.title) + "</h3>" +
      "</div>" +
      '<label class="sprint-check-btn' + (done ? " is-checked" : "") + '">' +
      '<input type="checkbox" class="sprint-check-input" data-sprint-toggle="' + esc(task.id) + '" data-sprint-kp="' + esc(task.kpId) + '"' + (done ? " checked" : "") + " />" +
      "<span>" + (done ? "✓ 已吃透 (+" + task.points + "分)" : "我已吃透 (+" + task.points + "分)") + "</span>" +
      "</label>" +
      "</div>" +
      renderSprintRecognize(bp) +
      '<div class="sprint-tip-row"><strong>⚡ 核心套路：</strong>' + rt(task.tip) + "</div>" +
      '<div class="sprint-redline-row"><strong>🚨 致命红线：</strong>' + rt(task.redLine) + "</div>" +
      '<div class="sprint-card-actions">' +
      '<a class="btn btn-sm btn-primary" href="#/big-problems?topic=' + esc(task.bpId) + '">' + esc(task.bpBtnText) + "</a>" +
      '<a class="btn btn-sm" href="#/chapter/' + esc(chapId) + "?kp=" + esc(task.kpId) + '">📘 查看完整考点</a>' +
      "</div>" +
      '<details class="sprint-inline-study" data-sprint-inline="' + esc(task.id) + '">' +
      "<summary>📖 展开必套公式 + 全部 " + totalExCount + " 道真实原题</summary>" +
      '<div class="sprint-inline-body">' + renderKpInlineBody(task, kp, bp) + "</div>" +
      "</details>" +
      "</article>"
    );
  }

  cfg.getQuizProgress = getQuizProgress;
  cfg.renderGaugeHtml = renderGaugeHtml;
  cfg.renderKpTaskCard = renderKpTaskCard;
})();

// view_sprint50.js 第 3 段 — 阶段三卡片、减负跳过清单、主渲染与事件绑定
(function () {
  var DSP = (window.DSP = window.DSP || {});
  var cfg = DSP._sprint50;

  function esc(s) { return DSP.helpers.escapeHtml(s); }
  function rt(s) { return DSP.helpers.renderRichText(s); }

  function renderActionTaskCard(task, idx) {
    var done = DSP.store.isSprintDone(task.id);
    var stats = DSP.store.getStats();
    var qProg = cfg.getQuizProgress();
    var liveHtml = "";
    var actionHtml = "";

    if (task.kind === "quiz") {
      liveHtml =
        '<div class="sprint-live-bar">' +
        '<span class="sprint-live-pill">原题已答对：<strong>' + qProg.origCorrect + " / " + qProg.origTotal + "</strong></span>" +
        '<span class="sprint-live-pill' + (qProg.wrongCount > 0 ? " is-warn" : " is-ok") + '">错题本剩余：<strong>' + qProg.wrongCount + " 题</strong></span>" +
        "</div>";
      actionHtml =
        '<a class="btn btn-sm btn-primary" href="#/quiz">✏️ 一键去刷 ' + qProg.total + ' 道考纲小题 →</a>' +
        (qProg.wrongCount > 0 ? '<a class="btn btn-sm" href="#/quiz?filter=wrong">🔥 去清错题本 (' + qProg.wrongCount + ")</a>" : "");
    } else {
      var examText = stats.latestExamScore != null ? stats.latestExamScore + " 分" : "尚未交卷";
      liveHtml =
        '<div class="sprint-live-bar">' +
        '<span class="sprint-live-pill' + (stats.latestExamScore != null && stats.latestExamScore >= 50 ? " is-ok" : "") + '">最近模考成绩：<strong>' + esc(examText) + "</strong></span>" +
        '<span class="sprint-live-pill">支持客观题自动判分 + 主观大题自评</span>' +
        "</div>";
      actionHtml = '<a class="btn btn-sm btn-primary" href="#/exam">📝 一键进入 100 分模拟卷 →</a>';
    }

    return (
      '<article class="sprint-card' + (done ? " is-done" : "") + '" data-sprint-card="' + esc(task.id) + '">' +
      '<div class="sprint-card-head">' +
      '<div class="sprint-card-title-wrap">' +
      '<div class="sprint-card-meta">' +
      '<span class="sprint-idx mono">#' + idx + "</span>" +
      '<span class="badge badge-normal">' + (task.kind === "quiz" ? "客观原题" : "整卷演练") + "</span>" +
      '<span class="badge badge-score mono">+' + task.points + " 分</span>" +
      '<span class="badge badge-normal">⏱ ' + esc(task.timeHint) + "</span>" +
      "</div>" +
      '<h3 class="sprint-card-title">' + rt(task.title) + "</h3>" +
      "</div>" +
      '<label class="sprint-check-btn' + (done ? " is-checked" : "") + '">' +
      '<input type="checkbox" class="sprint-check-input" data-sprint-toggle="' + esc(task.id) + '"' + (done ? " checked" : "") + " />" +
      "<span>" + (done ? "✓ 已完成 (+" + task.points + "分)" : "我已完成 (+" + task.points + "分)") + "</span>" +
      "</label>" +
      "</div>" +
      '<div class="sprint-tip-row"><strong>💡 提分策略：</strong>' + rt(task.tip) + "</div>" +
      liveHtml +
      '<div class="sprint-card-actions">' + actionHtml + "</div>" +
      "</article>"
    );
  }

  function renderSkipDrawerHtml() {
    return (
      '<details class="accordion sprint-skip-drawer">' +
      "<summary>✂️ 省时减负：明确可跳过清单（考前别在这些内容上耗时间）</summary>" +
      '<div class="accordion-body">' +
      '<ul class="rule-list sprint-skip-list">' +
      cfg.SKIP_ITEMS.map(function (it) {
        return '<li><span class="badge badge-skip">可跳过</span> <strong>' + rt(it.label) + "</strong>：" + rt(it.detail) + "</li>";
      }).join("") +
      "</ul></div></details>"
    );
  }

  function render(container) {
    var summary = DSP.store.getSprint50Score();
    var html = [];
    html.push(cfg.renderGaugeHtml(summary));

    var globalIdx = 0;
    cfg.STAGES.forEach(function (stage) {
      html.push(
        '<section class="sprint-stage" id="' + esc(stage.id) + '">' +
        '<div class="sprint-stage-head">' +
        '<div class="sprint-stage-title-wrap">' +
        '<span class="sprint-stage-badge">' + esc(stage.badge) + "</span>" +
        '<h2 class="sprint-stage-title">' + esc(stage.title) + "</h2>" +
        "</div>" +
        '<span class="sprint-stage-meta">' + esc(stage.meta) + "</span>" +
        "</div>" +
        '<div class="sprint-card-list">'
      );
      stage.tasks.forEach(function (task) {
        globalIdx++;
        if (task.kind === "kp") html.push(cfg.renderKpTaskCard(task, globalIdx));
        else html.push(renderActionTaskCard(task, globalIdx));
      });
      html.push("</div></section>");
    });

    html.push(renderSkipDrawerHtml());
    container.innerHTML = html.join("");

    // 首屏仅渲染卡片标题/认题卡/核心套路/致命红线（不渲染折叠区内的大量公式，零卡顿）
    if (DSP.math) {
      container.querySelectorAll(".sprint-card-title, .recognize-box, .sprint-tip-row, .sprint-redline-row, .sprint-skip-list").forEach(function (el) {
        DSP.math.resetRenderedFlag(el);
        DSP.math.renderInlineIn(el);
      });
    }

    // 绑定内联展开区：仅首次展开时按需渲染公式与例题事件
    container.querySelectorAll("details.sprint-inline-study").forEach(function (det) {
      var initialized = false;
      det.addEventListener("toggle", function () {
        if (!det.open || initialized) return;
        initialized = true;
        if (DSP.helpers && DSP.helpers.bindExampleEvents) {
          DSP.helpers.bindExampleEvents(det);
        }
        if (DSP.math) {
          DSP.math.resetRenderedFlag(det);
          DSP.math.renderInlineIn(det);
        }
      });
    });

    // 绑定任务勾选复选框（实时刷新顶部仪表盘与卡片状态，保留当前展开状态）
    container.querySelectorAll("[data-sprint-toggle]").forEach(function (chk) {
      chk.addEventListener("change", function () {
        var taskId = chk.getAttribute("data-sprint-toggle");
        var kpId = chk.getAttribute("data-sprint-kp") || "";
        var checked = DSP.store.toggleSprintTask(taskId, kpId);
        var card = chk.closest("[data-sprint-card]");
        var lbl = chk.closest(".sprint-check-btn");
        if (card) card.classList.toggle("is-done", checked);
        if (lbl) {
          lbl.classList.toggle("is-checked", checked);
          var span = lbl.querySelector("span");
          if (span) {
            var m = span.textContent.match(/\(\+\d+分\)/);
            var ptsStr = m ? m[0] : "";
            var prefix = kpId ? (checked ? "✓ 已吃透 " : "我已吃透 ") : (checked ? "✓ 已完成 " : "我已完成 ");
            span.textContent = prefix + ptsStr;
          }
        }
        var oldGauge = container.querySelector("#sprint-gauge");
        if (oldGauge) {
          var nextSummary = DSP.store.getSprint50Score();
          var tmp = document.createElement("div");
          tmp.innerHTML = cfg.renderGaugeHtml(nextSummary);
          oldGauge.parentNode.replaceChild(tmp.firstChild, oldGauge);
          bindResetBtn(container);
          if (checked && nextSummary.score >= cfg.SAFE_LINE) {
            DSP.helpers.showToast("🎉 已锁稳 " + nextSummary.score + " 分，突破 50+ 安全线！");
          }
        }
      });
    });

    bindResetBtn(container);
  }

  function bindResetBtn(container) {
    var btn = container.querySelector("#btn-sprint-reset");
    if (!btn) return;
    btn.addEventListener("click", function () {
      if (typeof window.confirm === "function" && !window.confirm("确认重置「必得 50+」的 9 项冲刺勾选进度吗？（不影响已掌握考点与刷题记录）")) {
        return;
      }
      DSP.store.resetSprint50();
      render(container);
      DSP.helpers.showToast("已重置必得 50+ 冲刺进度");
    });
  }

  DSP.views.sprint50 = { render: render };
})();
