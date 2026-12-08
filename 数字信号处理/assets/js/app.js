/**
 * app.js — Hash 路由引擎、侧边栏联动、移动端抽屉、主题切换与进度备份弹窗
 * 挂载于 window.DSP.app
 */
(function () {
  var DSP = (window.DSP = window.DSP || {});

  function parseHash() {
    var raw = (window.location.hash || "#/dashboard").replace(/^#/, "");
    var parts = raw.split("?");
    var path = parts[0] || "/dashboard";
    var query = {};
    if (parts[1]) {
      parts[1].split("&").forEach(function (kv) {
        if (!kv) return;
        var eq = kv.indexOf("=");
        var k = decodeURIComponent(eq >= 0 ? kv.slice(0, eq) : kv);
        var v = decodeURIComponent(eq >= 0 ? kv.slice(eq + 1) : "");
        query[k] = v;
      });
    }
    return { path: path, query: query, raw: "#" + raw };
  }

  function applyTheme(theme) {
    var t = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", t);
    var icon = document.getElementById("theme-icon");
    if (icon) icon.textContent = t === "dark" ? "☀️" : "🌙";
  }

  function setDrawerOpen(open) {
    var sb = document.getElementById("sidebar");
    var bd = document.getElementById("sidebar-backdrop");
    var btn = document.getElementById("btn-menu");
    if (sb) sb.classList.toggle("open", open);
    if (bd) bd.classList.toggle("hidden", !open);
    if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function updateGlobalChrome() {
    var stats = DSP.store.getStats();
    var pill = document.getElementById("topbar-progress");
    if (pill) {
      pill.innerHTML =
        "<span>KP " + stats.masteredKps + "/" + stats.totalKps + "</span>" +
        '<span class="pill-sep">·</span>' +
        "<span>网课 " + stats.allWatched + "/" + stats.totalVideos + "</span>";
    }
    var vBadge = document.getElementById("nav-video-badge");
    if (vBadge) vBadge.textContent = stats.mustWatched + "/" + stats.totalMustVideos;

    var wBadge = document.getElementById("nav-wrong-badge");
    if (wBadge) {
      wBadge.textContent = stats.wrongCount + " 错";
      wBadge.classList.toggle("hidden", stats.wrongCount === 0);
      wBadge.classList.toggle("badge-danger", stats.wrongCount > 0);
    }

    // 渲染左侧 Chap-1~7 子导航及各章掌握数
    var subBox = document.getElementById("sidebar-chapters");
    if (subBox) {
      var curRoute = parseHash();
      var chapters = DSP.helpers.getAllChapters();
      var esc = DSP.helpers.escapeHtml;
      subBox.innerHTML = chapters.map(function (ch) {
        var total = (ch.kps || []).length;
        var done = (ch.kps || []).filter(function (k) { return DSP.store.getKpStatus(k.id) === "mastered"; }).length;
        var active = curRoute.path === "/chapter/" + ch.id;
        return (
          '<a class="nav-subitem' + (active ? " active" : "") + '" href="#/chapter/' + esc(ch.id) + '">' +
          '<span class="nav-sub-title">' + esc(ch.title) + "</span>" +
          '<span class="nav-sub-prog">' + done + "/" + total + "</span></a>"
        );
      }).join("");
    }

    var notice = document.getElementById("storage-notice");
    if (notice) notice.classList.toggle("hidden", !DSP.store.isMemoryOnly());
  }

  function updateActiveNav(path) {
    var key = "dashboard";
    if (path.indexOf("/chapter/") === 0) key = "chapter";
    else if (path === "/videos") key = "videos";
    else if (path === "/big-problems") key = "big-problems";
    else if (path === "/quiz") key = "quiz";
    else if (path === "/exam") key = "exam";
    document.querySelectorAll(".sidebar .nav-item[data-nav]").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-nav") === key);
    });
  }

  function routeView() {
    var container = document.getElementById("app-view");
    if (!container) return;
    if (!window.DSP_DATA || !window.DSP_DATA.meta) {
      container.innerHTML = '<div class="card">数据脚本尚未加载，请先运行 <code>py web/tools/sync_data.py</code> 生成 <code>web/data/*.js</code>。</div>';
      return;
    }

    DSP.svg.resetRegistry();
    var parsed = parseHash();
    var path = parsed.path;
    var q = parsed.query;
    setDrawerOpen(false);
    updateActiveNav(path);

    if (path.indexOf("/chapter/") === 0) {
      var cid = path.replace("/chapter/", "") || "Chap-1";
      var chap = DSP.helpers.getChapterById(cid);
      var lbl = chap ? chap.title : cid;
      if (q.kp) {
        var kp = DSP.helpers.getKpById(q.kp);
        if (kp) lbl = cid + " · " + kp.id + " " + kp.name;
      }
      DSP.store.setLastVisited(parsed.raw, lbl);
      DSP.views.chapter.render(container, cid, q);
    } else if (path === "/videos") {
      DSP.store.setLastVisited("#/videos", "28 集网课学习地图");
      DSP.views.videos.render(container, q);
    } else if (path === "/big-problems") {
      DSP.store.setLastVisited(parsed.raw, "大题与计算专区");
      DSP.views.bigProblems.render(container, q);
    } else if (path === "/quiz") {
      DSP.store.setLastVisited(parsed.raw, "考点自测与错题本");
      DSP.views.quiz.render(container, q);
    } else if (path === "/exam") {
      DSP.store.setLastVisited("#/exam", "100 分全真模拟考场");
      DSP.views.exam.render(container, q);
    } else {
      DSP.views.dashboard.render(container, q);
    }

    updateGlobalChrome();
    if (!q.kp && !q.v) window.scrollTo({ top: 0, behavior: "auto" });
  }

  DSP.app = { routeView: routeView, updateGlobalChrome: updateGlobalChrome, applyTheme: applyTheme, setDrawerOpen: setDrawerOpen };
})();

// app.js 后半部分 — 进度备份弹窗、事件绑定与全站初始化
(function () {
  var DSP = (window.DSP = window.DSP || {});

  function openBackupModal() {
    var modal = document.getElementById("backup-modal");
    var body = document.getElementById("backup-body");
    if (!modal || !body) return;
    var stats = DSP.store.getStats();
    body.innerHTML =
      '<p class="muted" style="margin-top:0">当前进度：已掌握 <strong>' + stats.masteredKps + "/24</strong> 考点，已看 <strong>" +
      stats.allWatched + "/28</strong> 集网课（高频必看 " + stats.mustWatched + "/19），错题本 <strong>" + stats.wrongCount + "</strong> 题。</p>" +
      '<div class="backup-actions">' +
      '<button type="button" class="btn btn-primary" id="btn-export-json">⬇️ 导出 JSON 进度备份</button>' +
      '<label class="btn" style="cursor:pointer">⬆️ 导入 JSON 备份恢复<input type="file" id="input-import-json" accept=".json" class="hidden" /></label>' +
      "</div>" +
      '<hr style="border:none;border-top:1px solid var(--border-default);margin:14px 0" />' +
      '<div style="font-size:0.86rem;font-weight:700;margin-bottom:8px">危险操作（需二次确认）</div>' +
      '<div class="backup-actions">' +
      '<button type="button" class="btn btn-danger btn-sm" id="btn-reset-practice">清空刷题与模考记录</button>' +
      '<button type="button" class="btn btn-danger btn-sm" id="btn-reset-all">重置全部学习进度</button>' +
      "</div>";
    modal.classList.remove("hidden");

    body.querySelector("#btn-export-json").addEventListener("click", function () {
      var json = DSP.store.exportJson();
      var blob = new Blob([json], { type: "application/json;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      var d = new Date();
      var stamp = d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
      a.href = url;
      a.download = "dsp-review-backup-" + stamp + ".json";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      DSP.helpers.showToast("已导出学习进度备份文件");
    });

    body.querySelector("#input-import-json").addEventListener("change", function (ev) {
      var file = ev.target.files && ev.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        var res = DSP.store.importJson(String(reader.result || ""));
        if (!res.ok) {
          DSP.helpers.showToast("导入失败：" + res.error);
          return;
        }
        modal.classList.add("hidden");
        DSP.app.applyTheme(DSP.store.getPref("theme"));
        DSP.app.routeView();
        DSP.helpers.showToast("已成功恢复学习进度备份");
      };
      reader.readAsText(file, "utf-8");
    });

    body.querySelector("#btn-reset-practice").addEventListener("click", function () {
      if (!window.confirm("确认清空全部刷题记录、错题本与模拟考成绩吗？（保留考点掌握与网课打卡）")) return;
      DSP.store.resetPractice();
      modal.classList.add("hidden");
      DSP.app.routeView();
      DSP.helpers.showToast("已清空刷题与模考记录");
    });

    body.querySelector("#btn-reset-all").addEventListener("click", function () {
      if (!window.confirm("确认重置所有学习进度（含考点、网课、错题本与模考）吗？此操作不可撤销。")) return;
      DSP.store.resetAll();
      modal.classList.add("hidden");
      DSP.app.routeView();
      DSP.helpers.showToast("已重置全部学习进度");
    });
  }

  function bindGlobalEvents() {
    var btnMenu = document.getElementById("btn-menu");
    var backdrop = document.getElementById("sidebar-backdrop");
    var btnTheme = document.getElementById("btn-theme");
    var btnBackup = document.getElementById("btn-backup");

    if (btnMenu) {
      btnMenu.addEventListener("click", function () {
        var sb = document.getElementById("sidebar");
        DSP.app.setDrawerOpen(!(sb && sb.classList.contains("open")));
      });
    }
    if (backdrop) {
      backdrop.addEventListener("click", function () { DSP.app.setDrawerOpen(false); });
    }
    if (btnTheme) {
      btnTheme.addEventListener("click", function () {
        var next = DSP.store.getPref("theme") === "dark" ? "light" : "dark";
        DSP.store.setPref("theme", next);
        DSP.app.applyTheme(next);
      });
    }
    if (btnBackup) {
      btnBackup.addEventListener("click", openBackupModal);
    }

    // 统一关闭任意模态弹层 & SVG 卡片交互委托
    document.addEventListener("click", function (ev) {
      var closeTarget = ev.target.closest("[data-close-modal]");
      if (closeTarget) {
        var mid = closeTarget.getAttribute("data-close-modal");
        var modal = document.getElementById(mid);
        if (modal) modal.classList.add("hidden");
        return;
      }
      DSP.svg.handleCardClick(ev);
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        ["svg-lightbox", "backup-modal", "search-modal"].forEach(function (id) {
          var el = document.getElementById(id);
          if (el) el.classList.add("hidden");
        });
        DSP.app.setDrawerOpen(false);
      }
    });

    window.addEventListener("hashchange", DSP.app.routeView);
    DSP.store.subscribe(function () { DSP.app.updateGlobalChrome(); });
  }

  function boot() {
    DSP.app.applyTheme(DSP.store.getPref("theme"));
    bindGlobalEvents();
    if (DSP.search && typeof DSP.search.init === "function") DSP.search.init();
    if (!window.location.hash) {
      window.location.hash = "#/dashboard";
    } else {
      DSP.app.routeView();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
