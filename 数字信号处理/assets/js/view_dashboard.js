/**
 * view_dashboard.js — 视图 1：复习总览 Dashboard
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

    // 1. 顶部欢迎与继续学习
    var html = [];
    html.push(
      '<div class="section-header">' +
      '<div><h1 class="page-title">' + rt(info.title || "数字信号处理（DSP）期末高分冲刺") + "</h1>" +
      '<p class="page-subtitle">' + rt(info.subtitle || "紧扣老师划定 Chap-1~7 共 24 考核点 · 无编程题") + "</p></div>" +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      '<a class="btn btn-primary" href="' + esc(last.route) + '">▶ 继续上次学习：' + esc(last.label) + "</a>" +
      '<a class="btn" href="#/videos">🎬 28 集网课地图</a>' +
      "</div></div>"
    );

    // 2. 冲刺状态 4 卡概览条
    html.push(
      '<div class="stats-grid">' +
      '<div class="stat-card"><div class="stat-label">考点已掌握</div>' +
      '<div class="stat-value">' + stats.masteredKps + " / " + stats.totalKps + "</div>" +
      '<div class="stat-sub">复习中 ' + stats.reviewingKps + " 个 · 未开始 " + (stats.totalKps - stats.masteredKps - stats.reviewingKps) + " 个</div></div>" +
      '<div class="stat-card"><div class="stat-label">高频必看网课</div>' +
      '<div class="stat-value">' + stats.mustWatched + " / " + stats.totalMustVideos + "</div>" +
      '<div class="stat-sub">全部 28 集已看 ' + stats.allWatched + " 集</div></div>" +
      '<div class="stat-card"><div class="stat-label">错题本待消灭</div>' +
      '<div class="stat-value">' + stats.wrongCount + "</div>" +
      '<div class="stat-sub"><a href="#/quiz?filter=wrong">前往错题本攻克 →</a></div></div>' +
      '<div class="stat-card"><div class="stat-label">最近模拟考得分</div>' +
      '<div class="stat-value">' + (stats.latestExamScore != null ? stats.latestExamScore + " 分" : "--") + "</div>" +
      '<div class="stat-sub"><a href="#/exam">进入 100 分模拟考场 →</a></div></div>' +
      "</div>"
    );

    // 3. 课程三大权威口径红线警报区（置顶醒目）
    html.push('<h2 class="card-title">🚨 课程三大权威口径红线（考场必守）</h2>');
    html.push('<div class="alerts-grid">');
    alerts.forEach(function (a) {
      var cls = a.level === "warning" ? "alert-card alert-warning" : "alert-card";
      var kpLinks = (a.kpIds || []).map(function (kid) {
        var cid = DSP.helpers.getKpChapterId(kid);
        return '<a class="chip-link" href="#/chapter/' + esc(cid) + "?kp=" + esc(kid) + '">' + esc(kid) + "</a>";
      }).join("");
      html.push(
        '<article class="' + cls + '">' +
        '<div class="alert-head"><span class="alert-tag">考场红线</span><span class="badge badge-normal mono">' + esc(a.id) + "</span></div>" +
        '<h3 class="alert-title">' + rt(a.title) + "</h3>" +
        '<p class="alert-rule">' + rt(a.rule) + "</p>" +
        '<div class="alert-compare">' +
        '<div class="cmp-wrong"><strong>✗ 常见扣分错写：</strong>' + rt(a.wrongExample) + "</div>" +
        '<div class="cmp-right"><strong>✓ 本课唯一标准写法：</strong>' + rt(a.rightExample) + "</div>" +
        "</div>" +
        '<div class="alert-kps">' + kpLinks + "</div>" +
        "</article>"
      );
    });
    html.push("</div>");

    // 4. 24 考点掌控热力矩阵
    html.push(
      '<section class="card">' +
      '<div class="section-header" style="margin-bottom:10px">' +
      '<h2 class="card-title" style="margin:0">🗺️ 24 考点掌控热力矩阵（点击直达精讲）</h2>' +
      '<span class="muted" style="font-size:0.8rem">灰=未开始 · 蓝=复习中 · 绿=已掌握 · 🟠=大题/简答重点</span>' +
      "</div>" +
      '<div class="heatmap-grid">'
    );
    chapters.forEach(function (ch) {
      var cells = (ch.kps || []).map(function (kp) {
        var st = DSP.store.getKpStatus(kp.id);
        var isBig = DSP.helpers.isBigExamType(kp.examType);
        var vids = (kp.videos || []).map(function (v) { return v.id; }).join("/");
        var tip = kp.id + " " + kp.name + "（" + kp.examType + " · 网课 " + vids + "）";
        return (
          '<a class="hm-cell status-' + st + '" href="#/chapter/' + esc(ch.id) + "?kp=" + esc(kp.id) + '" title="' + esc(tip) + '">' +
          esc(kp.id) + (isBig ? '<span class="hm-big-dot" title="大题/简答重点"></span>' : "") +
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

    // 5. 考场总则与减负不考清单
    html.push('<div class="two-col-grid">');
    html.push('<section class="card"><h2 class="card-title">📋 考场总则与作答铁律</h2><ul class="rule-list">');
    (info.examRules || []).forEach(function (r) {
      html.push("<li>" + rt(r) + "</li>");
    });
    html.push("</ul></section>");

    html.push('<section class="card"><h2 class="card-title">✂️ 明确不考 / 减负清单（省时防多答）</h2><ul class="rule-list">');
    reductions.forEach(function (item) {
      html.push(
        '<li><span class="badge badge-skip mono">' + esc(item.kpId) + "</span> <strong>" +
        rt(item.label) + "</strong>：" + rt(item.detail) + "</li>"
      );
    });
    html.push("</ul></section></div>");

    container.innerHTML = html.join("");
    DSP.math.resetRenderedFlag(container);
    DSP.math.renderInlineIn(container);
  }

  DSP.views.dashboard = { render: render };
})();
