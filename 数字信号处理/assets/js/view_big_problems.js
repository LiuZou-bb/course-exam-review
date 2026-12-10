/**
 * view_big_problems.js — 视图 3：7 大题专项
 * 包含：7 大必考专题模板/红线/采分点/原题例题可折叠实战、KP-19 6步6组合背诵器、禁计算器手算速诀表
 * 约定接口：window.DSP.views.bigProblems.render(container, query)
 */
(function () {
  var DSP = (window.DSP = window.DSP || {});
  DSP.views = DSP.views || {};

  var state = {
    topicId: "BP-01",
    clozeMode: false,
    iirMethod: "双线性变换法",
    iirType: "高通",
    iirFlipMode: false,
    handCalcOpen: false
  };

  function esc(s) {
    return DSP.helpers.escapeHtml(s);
  }

  function rt(s) {
    return DSP.helpers.renderRichText(s);
  }

  // 安全包裹中文括号内未加 $ 的裸 TeX 片段（如 KP-19 第 1 步指标），并渲染安全富文本
  function safeMathText(text) {
    var s = String(text || "");
    if (s.indexOf("$") === -1 && /\\[a-zA-Z]+/.test(s)) {
      s = s.replace(/（([^（）]*\\[a-zA-Z]+[^（）]*)）/g, "（$$$1$$）");
    }
    return rt(s);
  }

  function renderRecognizeBox(rec) {
    if (!rec) return "";
    var chips = (rec.triggers || []).map(function (tr) {
      return '<span class="recognize-trigger-chip">' + rt(tr) + "</span>";
    }).join("");
    return (
      '<section class="recognize-box">' +
      '<div class="recognize-title">① 考场怎么认出这道题？（3 秒认题卡）</div>' +
      (rec.typicalPrompt
        ? '<div class="recognize-prompt"><span class="recognize-label">🎯 典型题干：</span><div class="recognize-text">' + rt(rec.typicalPrompt) + "</div></div>"
        : "") +
      (chips
        ? '<div class="recognize-triggers"><span class="recognize-label">🔎 3 秒认题信号词：</span><div class="recognize-chips">' + chips + "</div></div>"
        : "") +
      (rec.distinguish
        ? '<div class="recognize-distinguish"><span class="recognize-label">⚖️ 易混题型区分：</span><div class="recognize-text">' + rt(rec.distinguish) + "</div></div>"
        : "") +
      "</section>"
    );
  }

  function renderTopicBody(topic, bp) {
    var kp = DSP.helpers.getKpById(topic.kpId);
    var chapId = DSP.helpers.getKpChapterId(topic.kpId);
    var kpName = kp ? kp.name : topic.kpId;
    var parts = [];
    var bpData = bp || {};

    // 专题抬头
    parts.push(
      '<article class="card">' +
      '<div class="kp-header">' +
      '<div class="kp-title-wrap">' +
      '<h2 class="kp-title"><span class="badge badge-big mono">' + esc(topic.id) + "</span>" + rt(topic.title) + "</h2>" +
      '<div class="kp-badges">' +
      '<a class="chip-link" href="#/chapter/' + esc(chapId) + "?kp=" + esc(topic.kpId) + '">📌 考点解法 ' + esc(topic.kpId + " " + kpName) + "</a>" +
      '<span class="badge badge-score">' + rt(topic.scoreHint || "") + "</span>" +
      '<a class="chip-link" href="#/quiz?kp=' + esc(topic.kpId) + '">✏️ 刷对应原题</a>' +
      "</div></div></div>"
    );

    // ① 考场怎么认出这道题？（认题卡置顶第 1 位）
    if (topic.recognize) {
      parts.push(renderRecognizeBox(topic.recognize));
    }

    // ② 认出来就按这套路做
    parts.push('<div class="bp-flow-divider">② 认出来就按这套路做</div>');

    // 高危扣分红线
    if (topic.redLines && topic.redLines.length) {
      parts.push(
        '<div class="redline-box">' +
        '<div class="redline-title">🚨 考场高危扣分红线（作答前必查）</div>' +
        '<ul class="redline-list">' +
        topic.redLines.map(function (r) { return "<li>" + rt(r) + "</li>"; }).join("") +
        "</ul></div>"
      );
    }

    // 标准考场作答模板 + 背诵遮罩模式
    var tpls = topic.answerTemplate || [];
    if (tpls.length) {
      parts.push(
        '<div class="kp-block' + (state.clozeMode ? " cloze-active" : "") + '" id="bp-template-box">' +
        '<div class="kp-block-title" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">' +
        '<span>🪜 标准考场作答模板（按步拿满步骤分）</span>' +
        '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
        '<button type="button" class="btn btn-sm' + (state.clozeMode ? " btn-primary" : "") + '" id="btn-bp-cloze">' +
        (state.clozeMode ? "👁 退出背诵遮罩" : "🙈 开启背诵遮罩模式") + "</button>" +
        '<button type="button" class="btn btn-sm" id="btn-bp-reveal-all">全部展开 / 揭晓</button>' +
        "</div></div>"
      );
      tpls.forEach(function (st) {
        parts.push(
          '<details class="accordion" data-bp-acc open>' +
          "<summary>第 " + esc(st.stepNo) + " 步：" + rt(st.label) + "</summary>" +
          '<div class="accordion-body">' +
          '<div class="cloze-target" data-cloze-item>' +
          "<div>" + rt(st.template) + "</div>" +
          (st.formulaLatex ? '<div class="formula-math" style="margin-top:8px" data-katex-block="' + esc(st.formulaLatex) + '"></div>' : "") +
          "</div></div></details>"
        );
      });
      parts.push("</div>");
    }

    // 专属工具嵌入：BP-06 紧跟模板放 KP-19 6 组合速背切换器；BP-04 紧跟模板放手算速诀表
    if (topic.id === "BP-06" && DSP._bpParts && DSP._bpParts.renderIirTrainer) {
      parts.push('<div class="kp-block">' + DSP._bpParts.renderIirTrainer(bpData.iirDesignMatrix, true) + "</div>");
    }
    if (topic.id === "BP-04" && DSP._bpParts && DSP._bpParts.renderHandCalcPanel) {
      parts.push('<div class="kp-block">' + DSP._bpParts.renderHandCalcPanel(bpData.fftHandCalcTable, true) + "</div>");
    }

    // 阅卷采分点三列表格
    if (topic.rubric && topic.rubric.length) {
      var rows = topic.rubric.map(function (r) {
        return (
          "<tr><td><strong>" + rt(r.item) + "</strong></td>" +
          '<td><span class="badge badge-score mono">' + esc(r.points) + "</span></td>" +
          "<td>" + rt(r.mustShow) + "</td></tr>"
        );
      }).join("");
      parts.push(
        '<div class="kp-block"><h4 class="kp-block-title">📋 阅卷采分点对照表</h4>' +
        '<div class="table-scroll-wrap"><table class="cmp-table"><thead><tr><th>采分项</th><th>分值</th><th>卷面必写要点</th></tr></thead><tbody>' +
        rows + "</tbody></table></div></div>"
      );
    }

    // ③ 本大题全部原题实战（全部平铺，有几道放几道，0 二级抽屉）
    var exHtml = DSP.helpers.renderExampleList(topic.examples, topic.moreExamples, "bp-" + topic.id, {
      flatAll: true,
      title: "📝 本大题全部原题实战"
    });
    if (exHtml) {
      parts.push('<div class="bp-flow-divider">③ 本大题全部原题实战</div>');
      parts.push('<div class="kp-block">' + exHtml + "</div>");
    }

    parts.push("</article>");
    return parts.join("");
  }

  DSP._bpParts = { state: state, esc: esc, rt: rt, safeMathText: safeMathText, renderTopicBody: renderTopicBody };
})();

// view_big_problems.js 第 2 段 — 专属组件 1（KP-19 IIR 6步6组合背诵器）与专属组件 2（禁计算器手算速诀表）
(function () {
  var DSP = (window.DSP = window.DSP || {});
  var P = DSP._bpParts;
  var esc = P.esc;
  var rt = P.rt;

  function renderIirTrainer(matrix, embedded) {
    if (!matrix || !Array.isArray(matrix.combinations) || !matrix.combinations.length) return "";
    var methods = matrix.methods || ["双线性变换法", "脉冲响应不变法"];
    var types = matrix.filterTypes || ["高通", "带通", "带阻"];
    var st = P.state;
    var activeCombo = matrix.combinations.filter(function (c) {
      return c.method === st.iirMethod && c.filterType === st.iirType;
    })[0] || matrix.combinations[0];

    var methodBtns = methods.map(function (m) {
      return '<button type="button" class="filter-tab' + (m === activeCombo.method ? " active" : "") + '" data-iir-method="' + esc(m) + '">' + esc(m) + "</button>";
    }).join("");
    var typeBtns = types.map(function (t) {
      return '<button type="button" class="filter-tab' + (t === activeCombo.filterType ? " active" : "") + '" data-iir-type="' + esc(t) + '">' + esc(t) + "</button>";
    }).join("");

    var stepCards = (activeCombo.steps || []).map(function (step) {
      var isKey = Number(step.points) >= 2;
      return (
        '<div class="iir-step-card' + (isKey ? " is-key-step" : "") + '">' +
        '<div class="iir-step-head">' +
        '<span>第 ' + esc(step.no) + " 步</span>" +
        '<span class="badge ' + (isKey ? "badge-big" : "badge-normal") + '">' +
        (isKey ? "⭐ 2 分关键公式" : esc(step.points) + " 分") + "</span></div>" +
        '<div style="font-size:0.88rem">' + P.safeMathText(step.text) + "</div>" +
        (step.formulaLatex
          ? '<div class="iir-formula-box" data-iir-flip><div data-katex-block="' + esc(step.formulaLatex) + '"></div></div>'
          : "") +
        "</div>"
      );
    }).join("");

    var boxCls = (embedded ? "bp-embedded-panel" : "card") + (st.iirFlipMode ? " iir-flip-mode" : "");
    return (
      '<section class="' + boxCls + '" id="bp-iir-trainer">' +
      '<div class="section-header" style="margin-bottom:10px">' +
      '<div><h2 class="card-title" style="margin:0">🎯 KP-19 专属：IIR 6 步 6 组合一键切换背诵器（8 分简答题必拿）</h2>' +
      '<p class="page-subtitle">严守课堂 6 步主干（2 种映射方法 × 3 种滤波器类型），第 2、6 步各 2 分必写公式</p></div>' +
      '<button type="button" class="btn btn-sm' + (st.iirFlipMode ? " btn-primary" : "") + '" id="btn-iir-flip">' +
      (st.iirFlipMode ? "👁 显示全部公式" : "🧠 开启默写自测翻转模式") + "</button></div>" +
      '<div class="iir-controls">' +
      '<div class="iir-switch-group"><span class="iir-switch-label">映射方法：</span>' + methodBtns + "</div>" +
      '<div class="iir-switch-group"><span class="iir-switch-label">滤波器类型：</span>' + typeBtns + "</div>" +
      "</div>" +
      (activeCombo.warningNote
        ? '<div class="redline-box" style="margin-top:0"><div class="redline-title">⚠️ 当前组合（' + esc(activeCombo.method + " · " + activeCombo.filterType) + '）考场专属警示</div><div style="font-size:0.88rem">' + rt(activeCombo.warningNote) + "</div></div>"
        : "") +
      '<div class="iir-steps-grid">' + stepCards + "</div>" +
      "</section>"
    );
  }

  function renderHandCalcPanel(fftTbl, embedded) {
    var st = P.state;
    var fftHtml = "";
    if (fftTbl && Array.isArray(fftTbl.headers)) {
      var ths = fftTbl.headers.map(function (h) { return "<th>" + rt(h) + "</th>"; }).join("");
      var trs = (fftTbl.rows || []).map(function (row) {
        return "<tr>" + row.map(function (c) { return '<td class="mono">' + rt(c) + "</td>"; }).join("") + "</tr>";
      }).join("");
      var tips = (fftTbl.tips || []).map(function (t) { return "<li>" + rt(t) + "</li>"; }).join("");
      fftHtml =
        '<div style="margin-bottom:14px">' +
        '<h4 class="kp-block-title">⚡ ' + rt(fftTbl.title || "FFT / DFT 运算量手算速诀表") + "</h4>" +
        '<div class="table-scroll-wrap"><table class="cmp-table"><thead><tr>' + ths + "</tr></thead><tbody>" + trs + "</tbody></table></div>" +
        (tips ? '<ul class="rule-list" style="margin-top:8px">' + tips + "</ul>" : "") +
        "</div>";
    }

    var w8Rows = [
      ["$W_8^0$", "$1$", "$(1, 0)$", "$W_8^4 = -W_8^0$", "$-1$"],
      ["$W_8^1$", "$\\frac{\\sqrt{2}}{2}-j\\frac{\\sqrt{2}}{2}$", "$(0.707, -0.707)$", "$W_8^5 = -W_8^1$", "$-\\frac{\\sqrt{2}}{2}+j\\frac{\\sqrt{2}}{2}$"],
      ["$W_8^2$", "$-j$", "$(0, -1)$", "$W_8^6 = -W_8^2$", "$+j$"],
      ["$W_8^3$", "$-\\frac{\\sqrt{2}}{2}-j\\frac{\\sqrt{2}}{2}$", "$(-0.707, -0.707)$", "$W_8^7 = -W_8^3$", "$\\frac{\\sqrt{2}}{2}+j\\frac{\\sqrt{2}}{2}$"]
    ].map(function (r) {
      return "<tr><td>" + r[0] + "</td><td>" + r[1] + "</td><td class='mono'>" + r[2] + "</td><td>" + r[3] + "</td><td>" + r[4] + "</td></tr>";
    }).join("");

    var trigRows = [
      ["$0$", "$0$", "$1$", "$0$"],
      ["$\\pi/6\\ (30^\\circ)$", "$1/2$", "$\\sqrt{3}/2 \\approx 0.866$", "$\\sqrt{3}/3 \\approx 0.577$"],
      ["$\\pi/4\\ (45^\\circ)$", "$\\sqrt{2}/2 \\approx 0.707$", "$\\sqrt{2}/2 \\approx 0.707$", "$1$"],
      ["$\\pi/3\\ (60^\\circ)$", "$\\sqrt{3}/2 \\approx 0.866$", "$1/2$", "$\\sqrt{3} \\approx 1.732$"],
      ["$\\pi/2\\ (90^\\circ)$", "$1$", "$0$", "$\\infty$"]
    ].map(function (r) {
      return "<tr><td>" + r[0] + "</td><td>" + r[1] + "</td><td>" + r[2] + "</td><td>" + r[3] + "</td></tr>";
    }).join("");

    var dbRows = [
      ["$0\\text{ dB}$", "$1$", "通带基准"],
      ["$-3\\text{ dB}$", "$1/\\sqrt{2}\\approx 0.707$", "半功率截止点（功率降为 $1/2$）"],
      ["$-6\\text{ dB}$", "$0.5$", "幅度减半"],
      ["$-20\\text{ dB}$", "$0.1$", "幅度降至 $1/10$"],
      ["$-40\\text{ dB}$", "$0.01$", "幅度降至 $1/100$"]
    ].map(function (r) {
      return "<tr><td>" + r[0] + "</td><td>" + r[1] + "</td><td>" + r[2] + "</td></tr>";
    }).join("");

    return (
      '<section class="' + (embedded ? "bp-embedded-panel" : "card") + '" id="bp-handcalc">' +
      '<div class="section-header" style="margin-bottom:' + (st.handCalcOpen ? "12px" : "0") + '">' +
      '<div><h2 class="card-title" style="margin:0">🧮 禁计算器考场手算速诀表（DFT/FFT · $W_8^r$ · 三角 · 分贝）</h2>' +
      '<p class="page-subtitle">本次期末禁带计算器，提前熟记常用数值与根式心算技巧</p></div>' +
      '<button type="button" class="btn btn-sm" id="btn-toggle-handcalc">' + (st.handCalcOpen ? "▲ 收起速诀表" : "▼ 展开速诀表") + "</button></div>" +
      '<div class="' + (st.handCalcOpen ? "" : "hidden") + '">' +
      fftHtml +
      '<div style="margin-bottom:12px"><h4 class="kp-block-title">🔄 常用 8 点旋转因子 $W_8^r = e^{-j\\frac{2\\pi}{8}r}$ 复平面速查（对称性 $W_8^{r+4}=-W_8^r$）</h4>' +
      '<div class="table-scroll-wrap"><table class="cmp-table"><thead><tr><th>因子</th><th>精确根式</th><th>复平面坐标</th><th>对称项</th><th>精确值</th></tr></thead><tbody>' + w8Rows + "</tbody></table></div></div>" +
      '<div class="handcalc-grid">' +
      '<div><h4 class="kp-block-title">📐 常用三角函数与双线性 $\\tan(\\omega/2)$ 速查</h4>' +
      '<div class="table-scroll-wrap"><table class="cmp-table"><thead><tr><th>角 $\\theta$</th><th>$\\sin\\theta$</th><th>$\\cos\\theta$</th><th>$\\tan\\theta$</th></tr></thead><tbody>' + trigRows + "</tbody></table></div></div>" +
      '<div><h4 class="kp-block-title">🔊 $20\\lg|H|$ 分贝与幅度速算表</h4>' +
      '<div class="table-scroll-wrap"><table class="cmp-table"><thead><tr><th>衰减 dB</th><th>线性幅度</th><th>工程含义</th></tr></thead><tbody>' + dbRows + "</tbody></table></div></div>" +
      "</div></div></section>"
    );
  }

  P.renderIirTrainer = renderIirTrainer;
  P.renderHandCalcPanel = renderHandCalcPanel;
})();

// view_big_problems.js 第 3 段 — 视图组装、事件绑定与导出
(function () {
  var DSP = (window.DSP = window.DSP || {});
  DSP.views = DSP.views || {};
  var P = DSP._bpParts;
  var esc = P.esc;
  var rt = P.rt;

  function resolveTopic(topics, query) {
    var q = query || {};
    if (q.topic) {
      var byId = topics.filter(function (t) { return t.id === q.topic; })[0];
      if (byId) P.state.topicId = byId.id;
    } else if (q.kp) {
      var byKp = topics.filter(function (t) { return t.kpId === q.kp; })[0];
      if (byKp) P.state.topicId = byKp.id;
    }
    var active = topics.filter(function (t) { return t.id === P.state.topicId; })[0];
    if (!active && topics.length) {
      P.state.topicId = topics[0].id;
      active = topics[0];
    }
    return active;
  }

  function renderView(container) {
    var bp = DSP.helpers.getBigProblemsData();
    var topics = bp.topics || [];
    if (!topics.length) {
      container.innerHTML = '<div class="card muted">未加载到大题专题数据。</div>';
      return;
    }

    DSP.svg.resetRegistry();
    var active = topics.filter(function (t) { return t.id === P.state.topicId; })[0] || topics[0];
    var tabsHtml = topics.map(function (t) {
      var isAct = t.id === active.id;
      var shortTitle = t.title.length > 16 ? t.title.slice(0, 16) + "…" : t.title;
      return (
        '<button type="button" class="bp-tab' + (isAct ? " active" : "") + '" data-bp-topic="' + esc(t.id) + '" title="' + esc(t.title) + '">' +
        '<span class="badge badge-kp mono">' + esc(t.id) + "</span>" +
        '<span>' + esc(shortTitle) + "</span></button>"
      );
    }).join("");

    // BP-06 / BP-04 的专属面板已嵌入到“② 认出来就按这套路做”内部，避免底部重复渲染
    var iirHtml = active.id === "BP-06" ? "" : P.renderIirTrainer(bp.iirDesignMatrix, false);
    var handCalcHtml = active.id === "BP-04" ? "" : P.renderHandCalcPanel(bp.fftHandCalcTable, false);

    container.innerHTML =
      '<div class="section-header">' +
      '<div><h1 class="page-title">🧮 7 大题专项（约 64 分）</h1>' +
      '<p class="page-subtitle">① 3 秒认题 → ② 红线与标准作答套路 → ③ 全部原题平铺实战 + KP-19 背诵器 + 禁计算器速诀表</p></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      '<button type="button" class="btn btn-sm" id="btn-jump-iir">🎯 KP-19 背诵器</button>' +
      '<button type="button" class="btn btn-sm" id="btn-jump-handcalc">⚡ 手算速诀表</button>' +
      "</div></div>" +
      '<div class="bp-tabs" role="tablist" aria-label="7大必考专题">' + tabsHtml + "</div>" +
      P.renderTopicBody(active, bp) +
      iirHtml +
      handCalcHtml;

    DSP.math.resetRenderedFlag(container);
    DSP.math.renderInlineIn(container);
    DSP.helpers.bindExampleEvents(container);
    bindEvents(container);
  }

  function bindEvents(container) {
    // 切换 7 大专题
    container.querySelectorAll("[data-bp-topic]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tid = btn.getAttribute("data-bp-topic");
        P.state.topicId = tid;
        if (tid === "BP-04") P.state.handCalcOpen = true;
        renderView(container);
      });
    });

    // 背诵遮罩模式
    var btnCloze = container.querySelector("#btn-bp-cloze");
    if (btnCloze) {
      btnCloze.addEventListener("click", function () {
        P.state.clozeMode = !P.state.clozeMode;
        renderView(container);
      });
    }
    var btnRevealAll = container.querySelector("#btn-bp-reveal-all");
    if (btnRevealAll) {
      btnRevealAll.addEventListener("click", function () {
        container.querySelectorAll("[data-bp-acc]").forEach(function (d) { d.open = true; });
        container.querySelectorAll("[data-cloze-item]").forEach(function (el) { el.classList.add("revealed"); });
      });
    }
    container.querySelectorAll("[data-cloze-item]").forEach(function (el) {
      el.addEventListener("click", function () {
        if (P.state.clozeMode) el.classList.toggle("revealed");
      });
    });

    // KP-19 背诵器切换与翻转
    container.querySelectorAll("[data-iir-method]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        P.state.iirMethod = btn.getAttribute("data-iir-method");
        renderView(container);
      });
    });
    container.querySelectorAll("[data-iir-type]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        P.state.iirType = btn.getAttribute("data-iir-type");
        renderView(container);
      });
    });
    var btnFlip = container.querySelector("#btn-iir-flip");
    if (btnFlip) {
      btnFlip.addEventListener("click", function () {
        P.state.iirFlipMode = !P.state.iirFlipMode;
        renderView(container);
      });
    }
    container.querySelectorAll("[data-iir-flip]").forEach(function (box) {
      box.addEventListener("click", function () {
        if (P.state.iirFlipMode) box.classList.toggle("flipped");
      });
    });

    // 手算速诀表折叠与锚点跳转
    var btnHand = container.querySelector("#btn-toggle-handcalc");
    if (btnHand) {
      btnHand.addEventListener("click", function () {
        P.state.handCalcOpen = !P.state.handCalcOpen;
        renderView(container);
      });
    }
    var btnJumpIir = container.querySelector("#btn-jump-iir");
    if (btnJumpIir) {
      btnJumpIir.addEventListener("click", function () {
        var el = container.querySelector("#bp-iir-trainer");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    var btnJumpHand = container.querySelector("#btn-jump-handcalc");
    if (btnJumpHand) {
      btnJumpHand.addEventListener("click", function () {
        if (!P.state.handCalcOpen) {
          P.state.handCalcOpen = true;
          renderView(container);
        }
        var el = container.querySelector("#bp-handcalc");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  function render(container, query) {
    var bp = DSP.helpers.getBigProblemsData();
    var topics = bp.topics || [];
    resolveTopic(topics, query);
    if (P.state.topicId === "BP-04") P.state.handCalcOpen = true;
    renderView(container);
  }

  DSP.views.bigProblems = { render: render };
})();
