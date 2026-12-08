/**
 * view_videos.js — 视图 3：28 集网课学习地图（19 必看 / 7 铺垫 / 2 跳过 + 双向联动）
 * 挂载于 window.DSP.views.videos
 */
(function () {
  var DSP = (window.DSP = window.DSP || {});
  DSP.views = DSP.views || {};

  var stateFilter = { priority: "all", chapter: "all" };

  var PRIORITY_META = {
    must: { label: "★ 高频必看", cls: "badge-must" },
    support: { label: "◎ 基础铺垫", cls: "badge-support" },
    skip: { label: "⊘ 可跳过", cls: "badge-skip" }
  };

  function render(container, query) {
    var q = query || {};
    if (q.filter && ["all", "must", "support", "skip", "unwatched"].indexOf(q.filter) !== -1) {
      stateFilter.priority = q.filter;
    }
    var videos = (window.DSP_DATA && window.DSP_DATA.meta && window.DSP_DATA.meta.videoCatalog) || [];
    var hideSkipped = !!DSP.store.getPref("hideSkippedVideos");
    var stats = DSP.store.getStats();
    var esc = DSP.helpers.escapeHtml;
    var rt = DSP.helpers.renderRichText;

    var mustPct = Math.round((stats.mustWatched / Math.max(1, stats.totalMustVideos)) * 100);
    var allPct = Math.round((stats.allWatched / Math.max(1, stats.totalVideos)) * 100);

    var filtered = videos.filter(function (v) {
      if (hideSkipped && v.priority === "skip" && stateFilter.priority !== "skip") return false;
      if (stateFilter.chapter !== "all" && v.chapter !== stateFilter.chapter) return false;
      if (stateFilter.priority === "unwatched") return !DSP.store.isVideoWatched(v.id);
      if (stateFilter.priority !== "all" && v.priority !== stateFilter.priority) return false;
      return true;
    });

    var html = [];
    html.push(
      '<div class="section-header">' +
      '<div><h1 class="page-title">🎬 28 集网课学习地图（V01–V28）</h1>' +
      '<p class="page-subtitle">19 集高频必看 · 7 集基础铺垫 · 2 集可跳过；打卡进度与各考点卡片实时双向同步</p></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      '<button type="button" class="btn btn-sm" id="btn-toggle-hide-skip">' + (hideSkipped ? "显示可跳过 2 集" : "隐藏可跳过 2 集") + "</button>" +
      '<button type="button" class="btn btn-sm" id="btn-mark-visible-watched">本页一键标为已看</button>' +
      "</div></div>"
    );

    // 双进度条
    html.push(
      '<div class="progress-bar-group">' +
      '<div class="progress-card"><div class="progress-label-row"><span>★ 高频必看 19 集（核心冲刺指标）</span><span class="mono">' + stats.mustWatched + "/" + stats.totalMustVideos + " (" + mustPct + '%)</span></div>' +
      '<div class="progress-track"><div class="progress-fill fill-success" style="width:' + mustPct + '%"></div></div></div>' +
      '<div class="progress-card"><div class="progress-label-row"><span>全部 28 集总进度</span><span class="mono">' + stats.allWatched + "/" + stats.totalVideos + " (" + allPct + '%)</span></div>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' + allPct + '%"></div></div></div>' +
      "</div>"
    );

    // 筛选工具栏
    var tabs = [
      { id: "all", text: "全部 (28)" },
      { id: "must", text: "★ 高频必看 (19)" },
      { id: "support", text: "◎ 基础铺垫 (7)" },
      { id: "skip", text: "⊘ 可跳过 (2)" },
      { id: "unwatched", text: "未观看" }
    ];
    var tabHtml = tabs.map(function (t) {
      return '<button type="button" class="filter-tab' + (stateFilter.priority === t.id ? " active" : "") + '" data-vfilter="' + t.id + '">' + t.text + "</button>";
    }).join("");
    var chapOpts = ['<option value="all">全部章节</option>'];
    for (var c = 1; c <= 7; c++) {
      var cid = "Chap-" + c;
      chapOpts.push('<option value="' + cid + '"' + (stateFilter.chapter === cid ? " selected" : "") + ">" + cid + "</option>");
    }

    html.push(
      '<div class="filter-toolbar">' +
      '<div class="filter-tabs">' + tabHtml + "</div>" +
      '<select id="video-chap-select" class="btn btn-sm" aria-label="按章节筛选">' + chapOpts.join("") + "</select>" +
      "</div>"
    );

    // 网课卡片列表
    html.push('<div class="video-map-list">');
    if (!filtered.length) {
      html.push('<div class="card muted" style="text-align:center">当前筛选条件下暂无网课，请切换筛选条件。</div>');
    }
    filtered.forEach(function (v) {
      var watched = DSP.store.isVideoWatched(v.id);
      var pm = PRIORITY_META[v.priority] || PRIORITY_META.support;
      var kpChips = (v.kpIds || []).map(function (kid) {
        var kp = DSP.helpers.getKpById(kid);
        var cid = DSP.helpers.getKpChapterId(kid);
        var label = kp ? kid + " " + kp.name : kid;
        return '<a class="chip-link" href="#/chapter/' + esc(cid) + "?kp=" + esc(kid) + '">📌 ' + rt(label) + "</a>";
      }).join("");
      var cardCls = "video-map-card" + (v.priority === "skip" ? " is-skip" : "") + (watched ? " is-watched" : "");
      html.push(
        '<article class="' + cardCls + '" id="video-' + esc(v.id) + '">' +
        '<div class="video-map-main">' +
        '<div class="video-bind-head">' +
        '<span class="badge badge-kp mono">' + esc(v.id) + "</span>" +
        '<span>' + rt(v.title) + "</span>" +
        '<span class="badge ' + pm.cls + '">' + pm.label + "</span>" +
        '<span class="badge badge-normal">' + esc(v.chapter) + "</span>" +
        "</div>" +
        '<div class="video-bind-focus"><strong>观看重点：</strong>' + rt(v.focus) + "</div>" +
        (v.skipNote ? '<div class="video-skip-note">✂️ 可跳过提示：' + rt(v.skipNote) + "</div>" : "") +
        (kpChips ? '<div class="video-map-kps">' + kpChips + "</div>" : '<div class="muted" style="font-size:0.78rem;margin-top:6px">无直接对应期末考点</div>') +
        "</div>" +
        '<div class="video-bind-actions">' +
        '<button type="button" class="watch-toggle' + (watched ? " watched" : "") + '" data-watch-vid="' + esc(v.id) + '">' +
        (watched ? "✓ 已看" : "○ 打卡已看") + "</button>" +
        "</div></article>"
      );
    });
    html.push("</div>");

    container.innerHTML = html.join("");
    DSP.math.resetRenderedFlag(container);
    DSP.math.renderInlineIn(container);

    // 绑定本视图事件
    container.querySelectorAll("[data-vfilter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        stateFilter.priority = btn.getAttribute("data-vfilter");
        render(container, {});
      });
    });
    var chapSel = container.querySelector("#video-chap-select");
    if (chapSel) {
      chapSel.addEventListener("change", function () {
        stateFilter.chapter = chapSel.value;
        render(container, {});
      });
    }
    var btnHide = container.querySelector("#btn-toggle-hide-skip");
    if (btnHide) {
      btnHide.addEventListener("click", function () {
        DSP.store.setPref("hideSkippedVideos", !hideSkipped);
        render(container, {});
      });
    }
    var btnMarkAll = container.querySelector("#btn-mark-visible-watched");
    if (btnMarkAll) {
      btnMarkAll.addEventListener("click", function () {
        filtered.forEach(function (v) { DSP.store.toggleVideoWatched(v.id, true); });
        DSP.helpers.showToast("已将当前列表 " + filtered.length + " 集网课标记为已看");
        render(container, {});
      });
    }
    container.querySelectorAll("[data-watch-vid]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var vid = btn.getAttribute("data-watch-vid");
        var next = DSP.store.toggleVideoWatched(vid);
        DSP.helpers.showToast(vid + (next ? " 已标记观看" : " 已取消观看标记"));
        render(container, {});
      });
    });

    // 若 URL 指定 ?v=VXX 则滚动定位并脉冲高亮
    if (q.v) {
      var target = document.getElementById("video-" + q.v);
      if (target) {
        setTimeout(function () {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
          target.classList.add("pulse-highlight");
        }, 60);
      }
    }
  }

  DSP.views.videos = { render: render };
})();
