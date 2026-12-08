/**
 * view_chapter.js — 视图 2：Chap-1~7 按章精讲与网课双向打卡
 * 挂载于 window.DSP.views.chapter
 */
(function () {
  var DSP = (window.DSP = window.DSP || {});
  DSP.views = DSP.views || {};

  function renderVideosBindBox(kp, esc, rt) {
    var vids = kp.videos || [];
    if (!vids.length) return "";
    var items = vids.map(function (v) {
      var watched = DSP.store.isVideoWatched(v.id);
      var roleCls = v.role === "主看" ? "badge-must" : "badge-support";
      var catalogItem = DSP.helpers.getVideoById(v.id);
      var skipText = v.skipSegment || (catalogItem && catalogItem.skipNote) || "";
      return (
        '<div class="video-bind-item">' +
        '<div class="video-bind-info">' +
        '<div class="video-bind-head">' +
        '<span class="badge badge-kp mono">' + esc(v.id) + "</span>" +
        '<span>' + rt(v.title) + "</span>" +
        '<span class="badge ' + roleCls + '">' + esc(v.role || "主看") + "</span>" +
        "</div>" +
        '<div class="video-bind-focus"><strong>重点看：</strong>' + rt(v.focus) + "</div>" +
        (skipText ? '<div class="video-skip-note">✂️ 集内可跳过：' + rt(skipText) + "</div>" : "") +
        "</div>" +
        '<div class="video-bind-actions">' +
        '<button type="button" class="watch-toggle' + (watched ? " watched" : "") + '" data-watch-vid="' + esc(v.id) + '">' +
        (watched ? "✓ 已看" : "○ 打卡已看") + "</button>" +
        '<a class="btn btn-sm" href="#/videos?v=' + esc(v.id) + '">网课地图</a>' +
        "</div></div>"
      );
    }).join("");

    return (
      '<div class="video-bind-box">' +
      '<div class="video-bind-title"><span>🎬 本考点应该看哪集网课（点击右侧直接打卡同步）</span>' +
      '<span class="muted" style="font-size:0.76rem">共 ' + vids.length + " 集关联</span></div>" +
      items + "</div>"
    );
  }

  function renderComparisonTable(tbl, esc, rt) {
    if (!tbl || !Array.isArray(tbl.headers)) return "";
    var ths = tbl.headers.map(function (h) { return "<th>" + rt(h) + "</th>"; }).join("");
    var trs = (tbl.rows || []).map(function (row) {
      return "<tr>" + row.map(function (cell) { return "<td>" + rt(cell) + "</td>"; }).join("") + "</tr>";
    }).join("");
    return (
      '<div class="kp-block"><h4 class="kp-block-title">📊 ' + rt(tbl.title || "速记对比表") + "</h4>" +
      '<div class="table-scroll-wrap"><table class="cmp-table"><thead><tr>' + ths + "</tr></thead><tbody>" + trs + "</tbody></table></div></div>"
    );
  }

  function renderKpCard(kp, esc) {
    var rt = DSP.helpers.renderRichText;
    var st = DSP.store.getKpStatus(kp.id);
    var isBig = DSP.helpers.isBigExamType(kp.examType);
    var parts = [];

    // 卡头 + 三态掌握按钮
    parts.push(
      '<article class="kp-card" id="kp-' + esc(kp.id) + '">' +
      '<div class="kp-header"><div class="kp-title-wrap">' +
      '<h3 class="kp-title"><span class="badge badge-kp mono">' + esc(kp.id) + "</span>" + rt(kp.name) + "</h3>" +
      '<div class="kp-badges">' +
      '<span class="badge ' + (isBig ? "badge-big" : "badge-normal") + '">' + rt(kp.examType) + "</span>" +
      '<span class="badge badge-score">' + rt(kp.scoreHint) + "</span>" +
      "</div></div>" +
      '<div class="kp-status-group" role="group" aria-label="考点掌握状态">' +
      '<button type="button" class="status-btn' + (st === "todo" ? " active-todo" : "") + '" data-kp-status="todo" data-kp-id="' + esc(kp.id) + '">未开始</button>' +
      '<button type="button" class="status-btn' + (st === "reviewing" ? " active-reviewing" : "") + '" data-kp-status="reviewing" data-kp-id="' + esc(kp.id) + '">复习中</button>' +
      '<button type="button" class="status-btn' + (st === "mastered" ? " active-mastered" : "") + '" data-kp-status="mastered" data-kp-id="' + esc(kp.id) + '">已掌握</button>' +
      "</div></div>"
    );

    // 1. 网课精准绑定区
    parts.push(renderVideosBindBox(kp, esc, rt));

    // 2. 核心概念
    if (kp.concepts && kp.concepts.length) {
      parts.push('<div class="kp-block"><h4 class="kp-block-title">💡 核心概念与高频考点</h4><div class="concept-list">');
      kp.concepts.forEach(function (c) {
        parts.push(
          '<div class="concept-item"><div class="concept-head"><span>' + rt(c.title) + "</span>" +
          (c.sourceTag ? '<span class="badge-source">' + esc(c.sourceTag) + "</span>" : "") +
          "</div><div>" + rt(c.content) + "</div></div>"
        );
      });
      parts.push("</div></div>");
    }

    // 3. 核心公式卡（块级 KaTeX）
    if (kp.formulas && kp.formulas.length) {
      parts.push('<div class="kp-block"><h4 class="kp-block-title">📐 核心公式</h4><div class="formula-list">');
      kp.formulas.forEach(function (f) {
        parts.push(
          '<div class="formula-card"><div class="formula-head"><span>' + rt(f.label) + "</span>" +
          (f.sourceTag ? '<span class="badge-source">' + esc(f.sourceTag) + "</span>" : "") + "</div>" +
          '<div class="formula-math" data-katex-block="' + esc(f.latex) + '"></div>' +
          (f.note ? '<div class="formula-note">注：' + rt(f.note) + "</div>" : "") + "</div>"
        );
      });
      parts.push("</div></div>");
    }

    // 4. 对比表与内联 SVG
    if (kp.comparisonTable) parts.push(renderComparisonTable(kp.comparisonTable, esc, rt));
    if (kp.diagramSpec) parts.push('<div class="kp-block">' + DSP.svg.renderCard(kp.diagramSpec) + "</div>");

    // 5. 可折叠解题/推导步骤
    if (kp.steps && kp.steps.length) {
      parts.push(
        '<div class="kp-block"><div class="kp-block-title"><span>🪜 解题 / 推导步骤（点击展开）</span>' +
        '<button type="button" class="btn btn-sm" data-toggle-steps="' + esc(kp.id) + '">全部展开 / 收起</button></div>'
      );
      kp.steps.forEach(function (s, idx) {
        parts.push(
          '<details class="accordion" data-step-group="' + esc(kp.id) + '"' + (idx === 0 ? " open" : "") + ">" +
          "<summary>第 " + esc(s.stepNo) + " 步：" + rt(s.title) + "</summary>" +
          '<div class="accordion-body">' + rt(s.detail) + "</div></details>"
        );
      });
      parts.push("</div>");
    }

    // 6. 考场避坑红框
    if (kp.pitfalls && kp.pitfalls.length) {
      parts.push('<div class="kp-block"><div class="pitfall-box"><strong>⚠️ 考场避坑与扣分红线</strong><ul>');
      kp.pitfalls.forEach(function (p) { parts.push("<li>" + rt(p) + "</li>"); });
      parts.push("</ul></div></div>");
    }

    // 7. 精选原题演练（答案折叠）
    if (kp.workedExample) {
      var ex = kp.workedExample;
      var exSteps = (ex.solutionSteps || []).map(function (stLine, i) {
        return "<li><strong>步骤 " + (i + 1) + "：</strong>" + rt(stLine) + "</li>";
      }).join("");
      parts.push(
        '<div class="kp-block"><h4 class="kp-block-title">📝 精选原题演练 <span class="badge badge-normal">' + rt(ex.source) + "</span></h4>" +
        '<div class="example-box"><div><strong>题目：</strong>' + rt(ex.question) + "</div>" +
        '<details class="accordion" style="margin-top:10px"><summary>查看分步解析与最终答案</summary>' +
        '<div class="accordion-body"><ol style="margin:6px 0;padding-left:18px">' + exSteps + "</ol>" +
        '<div class="example-answer">✓ 最终答案：' + rt(ex.finalAnswer) + "</div></div></details></div></div>"
      );
    }

    // 8. 底部练习索引与自测直跳
    var refs = (kp.practiceRefs || []).map(function (r) {
      return '<span class="badge badge-normal">' + rt(r) + "</span>";
    }).join(" ");
    parts.push(
      '<div class="kp-footer"><div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"><span class="muted" style="font-size:0.8rem">关联资料：</span>' + refs + "</div>" +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      (isBig ? '<a class="btn btn-sm" href="#/big-problems?kp=' + esc(kp.id) + '">🧮 大题专区精练</a>' : "") +
      '<a class="btn btn-primary btn-sm" href="#/quiz?kp=' + esc(kp.id) + '">✏️ 刷本考点自测题 →</a>' +
      "</div></div></article>"
    );

    return parts.join("");
  }

  DSP._renderKpCard = renderKpCard;
})();

// 视图 2 主入口：按章精讲渲染与交互绑定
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
    // 章节头 + 逻辑链 + 跨章复用提示
    html.push('<section class="card">');
    html.push(
      '<div class="section-header" style="margin-bottom:8px">' +
      '<div><span class="badge badge-kp mono">' + esc(chap.id) + "</span>" +
      '<h1 class="page-title" style="margin-top:4px">' + rt(chap.title) + "</h1>" +
      '<p class="page-subtitle">' + rt(chap.summary) + "</p></div>" +
      '<div style="display:flex;gap:6px;flex-wrap:wrap">' +
      (prevChap ? '<a class="btn btn-sm" href="#/chapter/' + esc(prevChap.id) + '">← ' + esc(prevChap.id) + "</a>" : "") +
      (nextChap ? '<a class="btn btn-sm" href="#/chapter/' + esc(nextChap.id) + '">' + esc(nextChap.id) + " →</a>" : "") +
      "</div></div>"
    );

    if (chap.logicFlow && chap.logicFlow.length) {
      html.push('<div class="logic-flow" aria-label="本章知识逻辑链">');
      chap.logicFlow.forEach(function (node, i) {
        if (i > 0) html.push('<span class="flow-arrow">→</span>');
        html.push('<span class="flow-node">' + rt(node) + "</span>");
      });
      html.push("</div>");
    }

    if (chap.crossChapterRefs && chap.crossChapterRefs.length) {
      html.push('<div class="cross-ref-bar"><strong>🔗 跨章复用提示：</strong>');
      chap.crossChapterRefs.forEach(function (ref) {
        var targetCid = DSP.helpers.getKpChapterId(ref.kpId);
        html.push(
          '<div><a class="chip-link" href="#/chapter/' + esc(targetCid) + "?kp=" + esc(ref.kpId) + '">' +
          esc(ref.kpId) + "</a> " + rt(ref.note) + "</div>"
        );
      });
      html.push("</div>");
    }
    html.push("</section>");

    // 置顶章内考点速跳锚点条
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

    // 渲染本章全部考点卡片
    (chap.kps || []).forEach(function (kp) {
      html.push(DSP._renderKpCard(kp, esc));
    });

    container.innerHTML = html.join("");
    DSP.math.resetRenderedFlag(container);
    DSP.math.renderInlineIn(container);

    // 1. 三态掌握状态切换
    container.querySelectorAll("[data-kp-status]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var kid = btn.getAttribute("data-kp-id");
        var st = btn.getAttribute("data-kp-status");
        DSP.store.setKpStatus(kid, st);
        // 就地更新当前卡片按钮与顶部锚点圆点，避免整页重绘跳动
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

    // 2. 网课已看双向同步打卡
    container.querySelectorAll("[data-watch-vid]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var vid = btn.getAttribute("data-watch-vid");
        var next = DSP.store.toggleVideoWatched(vid);
        // 同步更新本章内所有引用该集的按钮
        container.querySelectorAll('[data-watch-vid="' + vid + '"]').forEach(function (b) {
          b.classList.toggle("watched", next);
          b.textContent = next ? "✓ 已看" : "○ 打卡已看";
        });
        DSP.helpers.showToast(vid + (next ? " 已打卡观看（已同步网课地图）" : " 已取消观看标记"));
      });
    });

    // 3. 单卡步骤全部展开/收起
    container.querySelectorAll("[data-toggle-steps]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var kid = btn.getAttribute("data-toggle-steps");
        var list = container.querySelectorAll('details[data-step-group="' + kid + '"]');
        var anyClosed = false;
        list.forEach(function (d) { if (!d.open) anyClosed = true; });
        list.forEach(function (d) { d.open = anyClosed; });
      });
    });

    // 4. 章内速跳平滑滚动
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

    // 5. 若 URL 带有 ?kp=KP-XX，定位并脉冲高亮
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
