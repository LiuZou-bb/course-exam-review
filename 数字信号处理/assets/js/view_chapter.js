/**
 * view_chapter.js — 视图 2：Chap-1~7 按章做题（v2.0 极简去噪版）
 * 挂载于 window.DSP.views.chapter
 */
(function () {
  var DSP = (window.DSP = window.DSP || {});
  DSP.views = DSP.views || {};

  function renderQuickTable(tbl, rt) {
    if (!tbl || !Array.isArray(tbl.headers)) return "";
    var ths = tbl.headers.map(function (h) { return "<th>" + rt(h) + "</th>"; }).join("");
    var trs = (tbl.rows || []).map(function (row) {
      return "<tr>" + row.map(function (cell) { return "<td>" + rt(cell) + "</td>"; }).join("") + "</tr>";
    }).join("");
    return (
      '<div class="kp-subblock">' +
      (tbl.title ? '<div class="kp-sub-label">📊 ' + rt(tbl.title) + "</div>" : "") +
      '<div class="table-scroll-wrap"><table class="cmp-table"><thead><tr>' + ths + "</tr></thead><tbody>" + trs + "</tbody></table></div></div>"
    );
  }

  function renderKpCard(kp, esc) {
    var rt = DSP.helpers.renderRichText;
    var st = DSP.store.getKpStatus(kp.id);
    var isBig = DSP.helpers.isBigExamType(kp.examType);
    var metaBadge = (kp.examType || "") + (kp.scoreHint ? " · " + kp.scoreHint : "");
    var parts = [];

    // 1. 卡头：KP-XX + 考点名 + 精炼单徽章 + 三态掌握切换
    parts.push(
      '<article class="kp-card" id="kp-' + esc(kp.id) + '">' +
      '<div class="kp-header"><div class="kp-title-wrap">' +
      '<h3 class="kp-title"><span class="badge badge-kp mono">' + esc(kp.id) + "</span>" + rt(kp.name) + "</h3>" +
      '<div class="kp-badges"><span class="badge ' + (isBig ? "badge-big" : "badge-score") + '">' + rt(metaBadge) + "</span></div>" +
      "</div>" +
      '<div class="kp-status-group" role="group" aria-label="考点掌握状态">' +
      '<button type="button" class="status-btn' + (st === "todo" ? " active-todo" : "") + '" data-kp-status="todo" data-kp-id="' + esc(kp.id) + '">未开始</button>' +
      '<button type="button" class="status-btn' + (st === "reviewing" ? " active-reviewing" : "") + '" data-kp-status="reviewing" data-kp-id="' + esc(kp.id) + '">复习中</button>' +
      '<button type="button" class="status-btn' + (st === "mastered" ? " active-mastered" : "") + '" data-kp-status="mastered" data-kp-id="' + esc(kp.id) + '">已掌握</button>' +
      "</div></div>"
    );

    // 2. 怎么做题：howToSolve + formulas + quickTable + diagramSpec
    parts.push('<div class="kp-block"><h4 class="kp-block-title">🧭 怎么做题</h4>');
    if (kp.howToSolve && kp.howToSolve.length) {
      parts.push('<ol class="how-list">');
      kp.howToSolve.forEach(function (step) { parts.push("<li>" + rt(step) + "</li>"); });
      parts.push("</ol>");
    }
    if (kp.formulas && kp.formulas.length) {
      parts.push('<div class="formula-list">');
      kp.formulas.forEach(function (f) {
        parts.push(
          '<div class="formula-card">' +
          '<div class="formula-head"><span>' + rt(f.label) + "</span></div>" +
          '<div class="formula-math" data-katex-block="' + esc(f.latex) + '"></div>' +
          (f.note ? '<div class="formula-note">注：' + rt(f.note) + "</div>" : "") +
          "</div>"
        );
      });
      parts.push("</div>");
    }
    if (kp.quickTable) parts.push(renderQuickTable(kp.quickTable, rt));
    if (kp.diagramSpec) parts.push('<div class="kp-subblock">' + DSP.svg.renderCard(kp.diagramSpec) + "</div>");
    parts.push("</div>");

    // 3. 扣分红线：pitfalls 精简警示框
    if (kp.pitfalls && kp.pitfalls.length) {
      parts.push('<div class="kp-block"><div class="pitfall-box"><strong>🚨 扣分红线</strong><ul>');
      kp.pitfalls.forEach(function (p) { parts.push("<li>" + rt(p) + "</li>"); });
      parts.push("</ul></div></div>");
    }

    // 4. 原题例题实战区（全部可折叠 + 多余原题折叠收起）
    var exHtml = DSP.helpers.renderExampleList(kp.examples, kp.moreExamples, kp.id);
    if (exHtml) parts.push('<div class="kp-block">' + exHtml + "</div>");

    // 卡底唯一跳转按钮：大题考点直达大题专项，小题考点直达原题自测
    var bpMatch = DSP.helpers.getBigProblemByKpId ? DSP.helpers.getBigProblemByKpId(kp.id) : null;
    var footerBtn = bpMatch
      ? '<a class="btn btn-primary btn-sm" href="#/big-problems?topic=' + esc(bpMatch.id) + '">进入大题专项精练 →</a>'
      : '<a class="btn btn-primary btn-sm" href="#/quiz?kp=' + esc(kp.id) + '">去做本考点原题自测 →</a>';
    parts.push('<div class="kp-footer kp-footer-end">' + footerBtn + "</div></article>");

    return parts.join("");
  }

  DSP._renderKpCard = renderKpCard;
})();

// 视图 2 主入口：按章做题渲染与交互绑定
(function () {
  var DSP = (window.DSP = window.DSP || {});

  function render(container, chapterId, query) {
    var chap = DSP.helpers.getChapterById(chapterId || "Chap-1");
    if (!chap) {
      container.innerHTML = '<div class="card">未找到指定章节。</div>';
      return;
    }
    var esc = DSP.helpers.escapeHtml;
    var rt = DSP.helpers.renderRichText;
    var q = query || {};
    var allChaps = DSP.helpers.getAllChapters();
    var chapIdx = allChaps.findIndex(function (c) { return c.id === chap.id; });
    var prevChap = chapIdx > 0 ? allChaps[chapIdx - 1] : null;
    var nextChap = chapIdx >= 0 && chapIdx < allChaps.length - 1 ? allChaps[chapIdx + 1] : null;

    var html = [];
    // 极简章节顶栏：标题 + 一句话 subtitle + 上下章切换
    html.push(
      '<section class="card chap-head-card">' +
      '<div class="section-header" style="margin-bottom:0">' +
      '<div><span class="badge badge-kp mono">' + esc(chap.id) + "</span>" +
      '<h1 class="page-title" style="margin-top:4px">' + rt(chap.title) + "</h1>" +
      (chap.subtitle ? '<p class="page-subtitle">' + rt(chap.subtitle) + "</p>" : "") + "</div>" +
      '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
      (prevChap ? '<a class="btn btn-sm" href="#/chapter/' + esc(prevChap.id) + '">← ' + esc(prevChap.id) + "</a>" : "") +
      (nextChap ? '<a class="btn btn-sm" href="#/chapter/' + esc(nextChap.id) + '">' + esc(nextChap.id) + " →</a>" : "") +
      "</div></div></section>"
    );

    // 置顶章内考点速跳胶囊
    html.push('<div class="kp-anchor-bar" aria-label="本章考点速跳">');
    (chap.kps || []).forEach(function (kp) {
      var st = DSP.store.getKpStatus(kp.id);
      html.push(
        '<a class="kp-pill" href="#/chapter/' + esc(chap.id) + "?kp=" + esc(kp.id) + '" data-jump-kp="' + esc(kp.id) + '">' +
        '<span class="status-dot ' + st + '" data-dot-kp="' + esc(kp.id) + '"></span>' +
        '<span class="mono">' + esc(kp.id) + "</span> " + esc(kp.name) + "</a>"
      );
    });
    html.push("</div>");

    // 本章全部考点卡
    (chap.kps || []).forEach(function (kp) {
      html.push(DSP._renderKpCard(kp, esc));
    });

    container.innerHTML = html.join("");
    DSP.math.resetRenderedFlag(container);
    DSP.math.renderInlineIn(container);
    DSP.helpers.bindExampleEvents(container);

    // 1. 三态掌握状态切换
    container.querySelectorAll("[data-kp-status]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var kid = btn.getAttribute("data-kp-id");
        var st = btn.getAttribute("data-kp-status");
        DSP.store.setKpStatus(kid, st);
        var card = document.getElementById("kp-" + kid);
        if (card) {
          card.querySelectorAll("[data-kp-status]").forEach(function (b) {
            var bst = b.getAttribute("data-kp-status");
            b.className = "status-btn" + (bst === st ? " active-" + st : "");
          });
        }
        var dot = container.querySelector('[data-dot-kp="' + kid + '"]');
        if (dot) dot.className = "status-dot " + st;
        var mapTxt = { todo: "未开始", reviewing: "复习中", mastered: "已掌握" };
        DSP.helpers.showToast(kid + " 已标记为「" + mapTxt[st] + "」");
      });
    });

    // 2. 章内速跳平滑滚动
    container.querySelectorAll("[data-jump-kp]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        var kid = a.getAttribute("data-jump-kp");
        var el = document.getElementById("kp-" + kid);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          el.classList.remove("pulse-highlight");
          void el.offsetWidth;
          el.classList.add("pulse-highlight");
        }
      });
    });

    // 3. URL ?kp=KP-XX 定位并高亮
    if (q.kp) {
      var target = document.getElementById("kp-" + q.kp);
      if (target) {
        setTimeout(function () {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          target.classList.add("pulse-highlight");
        }, 60);
      }
    }
  }

  DSP.views.chapter = { render: render };
})();
