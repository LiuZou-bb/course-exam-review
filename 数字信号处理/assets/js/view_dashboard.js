/**
 * view_dashboard.js — 视图 1：考点速览 Dashboard（v2.0 极简去噪版）
 * 挂载于 window.DSP.views.dashboard
 */
(function () {
  var DSP = (window.DSP = window.DSP || {});
  DSP.views = DSP.views || {};

  function render(container) {
    var meta = (window.DSP_DATA && window.DSP_DATA.meta) || {};
    var info = meta.courseInfo || {};
    var alerts = meta.authorityAlerts || [];
    var reductions = meta.reductionList || [];
    var chapters = DSP.helpers.getAllChapters();
    var stats = DSP.store.getStats();
    var last = DSP.store.getState().lastVisited || { route: "#/chapter/Chap-1", label: "Chap-1" };
    var esc = DSP.helpers.escapeHtml;
    var rt = DSP.helpers.renderRichText;

    var html = [];
    // 1. 顶部欢迎与“继续复习”
    html.push(
      '<div class="section-header">' +
      '<div><h1 class="page-title">' + rt(info.title || "数字信号处理（DSP）期末做题速通") + "</h1>" +
      '<p class="page-subtitle">' + rt(info.subtitle || "24 个必考考核点 · 100% 紧扣原题与考场得分动作 · 无编程题") + "</p></div>" +
      '<a class="btn btn-primary" href="' + esc(last.route) + '">▶ 继续复习：' + esc(last.label) + "</a>" +
      "</div>"
    );

    // 2. 顶部 3 张统计卡
    html.push(
      '<div class="stats-grid stats-grid-3">' +
      '<div class="stat-card"><div class="stat-label">已掌握考点</div>' +
      '<div class="stat-value">' + stats.masteredKps + " / " + stats.totalKps + "</div>" +
      '<div class="stat-sub">复习中 ' + stats.reviewingKps + " · 未开始 " + (stats.totalKps - stats.masteredKps - stats.reviewingKps) + "</div></div>" +
      '<div class="stat-card"><div class="stat-label">待消灭错题</div>' +
      '<div class="stat-value">' + stats.wrongCount + "</div>" +
      '<div class="stat-sub"><a href="#/quiz?filter=wrong">前往错题本攻克 →</a></div></div>' +
      '<div class="stat-card"><div class="stat-label">最近模拟考得分</div>' +
      '<div class="stat-value">' + (stats.latestExamScore != null ? stats.latestExamScore + " 分" : "--") + "</div>" +
      '<div class="stat-sub"><a href="#/exam">进入 100 分模拟卷 →</a></div></div>' +
      "</div>"
    );

    // 3. 3 条考场防扣分红线
    html.push('<h2 class="card-title">🚨 3 条考场防扣分红线</h2>');
    html.push('<div class="alerts-grid">');
    alerts.forEach(function (a) {
      var cls = a.level === "warning" ? "alert-card alert-warning" : "alert-card";
      var kpLinks = (a.kpIds || []).map(function (kid) {
        var cid = DSP.helpers.getKpChapterId(kid);
        return '<a class="chip-link" href="#/chapter/' + esc(cid) + "?kp=" + esc(kid) + '">' + esc(kid) + "</a>";
      }).join("");
      html.push(
        '<article class="' + cls + '">' +
        '<div class="alert-head"><span class="alert-tag">防扣分红线</span><span class="badge badge-normal mono">' + esc(a.id) + "</span></div>" +
        '<h3 class="alert-title">' + rt(a.title) + "</h3>" +
        '<p class="alert-rule">' + rt(a.rule) + "</p>" +
        '<div class="alert-compare">' +
        '<div class="cmp-wrong"><strong>✗ 扣分错写：</strong>' + rt(a.wrongExample) + "</div>" +
        '<div class="cmp-right"><strong>✓ 标准写法：</strong>' + rt(a.rightExample) + "</div>" +
        "</div>" +
        '<div class="alert-kps">' + kpLinks + "</div>" +
        "</article>"
      );
    });
    html.push("</div>");

    // 4. 24 考点一键直达矩阵
    html.push(
      '<section class="card">' +
      '<div class="section-header" style="margin-bottom:10px">' +
      '<h2 class="card-title" style="margin:0">🗺️ 24 考点一键直达矩阵</h2>' +
      '<span class="muted" style="font-size:0.8rem">灰=未开始 · 蓝=复习中 · 绿=已掌握 · 🟠=大题/简答</span>' +
      "</div>" +
      '<div class="heatmap-grid">'
    );
    chapters.forEach(function (ch) {
      var cells = (ch.kps || []).map(function (kp) {
        var st = DSP.store.getKpStatus(kp.id);
        var isBig = DSP.helpers.isBigExamType(kp.examType);
        var tip = kp.id + " " + kp.name + "（" + kp.examType + " · " + kp.scoreHint + "）";
        return (
          '<a class="hm-cell status-' + st + '" href="#/chapter/' + esc(ch.id) + "?kp=" + esc(kp.id) + '" title="' + esc(tip) + '">' +
          '<span>' + esc(kp.id) + "</span>" +
          '<span class="hm-type">' + esc(kp.examType) + "</span>" +
          (isBig ? '<span class="hm-big-dot" title="大题/简答重点"></span>' : "") +
          "</a>"
        );
      }).join("");
      html.push(
        '<div class="heatmap-chap-group">' +
        '<div class="heatmap-chap-title"><a href="#/chapter/' + esc(ch.id) + '">' + esc(ch.title) + "</a></div>" +
        '<div class="heatmap-cells">' + cells + "</div>" +
        "</div>"
      );
    });
    html.push("</div></section>");

    // 5. 底部默认折叠的“考场总则与不考清单”
    html.push(
      '<details class="accordion dashboard-rules-drawer">' +
      '<summary>📋 展开考场总则与明确不考清单（禁计算器 / 减负避坑）</summary>' +
      '<div class="accordion-body"><div class="two-col-grid" style="margin-top:8px">' +
      '<div><h3 class="kp-block-title">考场作答铁律</h3><ul class="rule-list">' +
      (info.examRules || []).map(function (r) { return "<li>" + rt(r) + "</li>"; }).join("") +
      "</ul></div>" +
      '<div><h3 class="kp-block-title">明确不考 / 减负清单</h3><ul class="rule-list">' +
      reductions.map(function (item) {
        return '<li><span class="badge badge-skip mono">' + esc(item.kpId) + "</span> <strong>" + rt(item.label) + "</strong>：" + rt(item.detail) + "</li>";
      }).join("") +
      "</ul></div></div></div></details>"
    );

    container.innerHTML = html.join("");
    DSP.math.resetRenderedFlag(container);
    DSP.math.renderInlineIn(container);
  }

  DSP.views.dashboard = { render: render };
})();
