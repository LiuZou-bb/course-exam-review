// 主入口与 Hash 路由调度（支持 file:// 双击离线与 HTTP 双模式）
(function () {
  function parseHash() {
    const raw = (window.location.hash || "#/overview").replace(/^#\/?/, "");
    const [pathPart, queryPart] = raw.split("?");
    const segs = (pathPart || "overview").split("/").filter(Boolean);
    const params = {};
    if (queryPart) {
      queryPart.split("&").forEach((kv) => {
        const [k, v] = kv.split("=");
        if (k) params[decodeURIComponent(k)] = decodeURIComponent(v || "");
      });
    }
    return { view: segs[0] || "overview", sub: segs[1] || "", params };
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
    const icon = document.getElementById("theme-icon");
    if (icon) icon.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function isMobileViewport() {
    return window.matchMedia && window.matchMedia("(max-width: 960px)").matches;
  }

  function applySidebarCollapsed(collapsed) {
    const isCollapsed = Boolean(collapsed);
    document.body.classList.toggle("sidebar-collapsed", isCollapsed);
    const btn = document.getElementById("btn-menu");
    if (btn && !isMobileViewport()) {
      btn.setAttribute("aria-expanded", String(!isCollapsed));
      btn.setAttribute("title", isCollapsed ? "展开左侧导航栏" : "收起左侧导航栏");
    }
  }

  function closeSidebar() {
    const sb = document.getElementById("sidebar");
    const bd = document.getElementById("sidebar-backdrop");
    const btn = document.getElementById("btn-menu");
    if (sb) sb.classList.remove("open");
    if (bd) bd.classList.add("hidden");
    if (btn && isMobileViewport()) btn.setAttribute("aria-expanded", "false");
  }

  function syncChrome(route) {
    const store = window.HF_APP.store;
    const st = store.getState();
    const allQs = store.getAllQuestions().filter((q) => q._moduleId !== "quiz_ch8_extra" && (q.type === "single" || q.type === "multi"));
    const doneQs = allQs.filter((q) => st.quizProgress[q.id]).length;
    const validIds = new Set(allQs.map((q) => q.id));
    const wrongCnt = st.wrongIds.filter((id) => validIds.has(id)).length;
    const mods = store.getAllQuizModules();
    const ch6Ready = mods.quiz_ch6 && (mods.quiz_ch6.questions || []).length > 0;

    const pill = document.getElementById("topbar-progress");
    if (pill) pill.textContent = `刷题 ${doneQs}/${allQs.length}`;

    const wrongBadge = document.getElementById("nav-wrong-badge");
    if (wrongBadge) {
      wrongBadge.textContent = `${wrongCnt} 错`;
      wrongBadge.classList.toggle("hidden", wrongCnt === 0);
    }

    const statusBtn = document.getElementById("sidebar-quiz-status");
    if (statusBtn) {
      statusBtn.textContent = ch6Ready
        ? `已载入 ${allQs.length} 道选择题 · CH6 已入库 ✓`
        : `已载入 ${allQs.length} 道选择题 · CH6 待接入`;
    }

    const storageNotice = document.getElementById("storage-notice");
    if (storageNotice) storageNotice.classList.toggle("hidden", !store.isMemoryOnly());

    document.querySelectorAll("[data-nav]").forEach((el) => {
      el.classList.toggle("active", el.dataset.nav === route.view);
    });
    document.querySelectorAll("[data-sub-ch]").forEach((el) => {
      el.classList.toggle("active", route.view === "chapter" && el.dataset.subCh === (route.sub || "ch1"));
    });
  }

  function renderSidebarChapters() {
    const box = document.getElementById("sidebar-chapters");
    const chaps = ((window.HF_DATA && window.HF_DATA.chapters && window.HF_DATA.chapters.chapters) || []).filter((c) => c.id !== "ch5");
    if (!box) return;
    box.innerHTML = chaps.map((c) => {
      const dot = c.weightTag.includes("大题") || c.weightTag.includes("核心") ? "dot-core" : c.weightTag.includes("轻量") ? "dot-light" : "dot-mid";
      const shortName = c.title.replace(/^第\s*\d+\s*章[：:\s]*/, "").replace(/\s+/g, "").slice(0, 11);
      return `<a href="#/chapter/${c.id}" class="nav-subitem" data-sub-ch="${c.id}">
        <span>${c.chapterCode} · ${shortName}</span><span class="weight-dot ${dot}" title="${c.weightTag}"></span>
      </a>`;
    }).join("");
  }

  function renderRoute() {
    const viewEl = document.getElementById("app-view");
    if (!viewEl) return;
    const route = parseHash();
    const views = window.HF_APP.views || {};

    if (route.view !== "mock-exam" && window.HF_APP.stopExamTimer) window.HF_APP.stopExamTimer();
    closeSidebar();

    if (route.view === "chapter") views.chapter(viewEl, route.sub || "ch1");
    else if (route.view === "pass50") views.pass50(viewEl, route.params);
    else if (route.view === "quiz") views.quiz(viewEl, route.params);
    else if (route.view === "drill") views.drill(viewEl, route.params);
    else if (route.view === "big-problems") views.bigProblems(viewEl, route.params);
    else if (route.view === "cosine-table") views.cosineTable(viewEl, route.params);
    else if (route.view === "mock-exam") views.mockExam(viewEl, route.params);
    else views.overview(viewEl);

    syncChrome(route);
    if (window.HF_APP.pendingAnchor) {
      window.HF_APP.utils.pulseAnchor(window.HF_APP.pendingAnchor);
      window.HF_APP.pendingAnchor = "";
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function openBackupModal() {
    const modal = document.getElementById("backup-modal");
    const body = document.getElementById("backup-body");
    const store = window.HF_APP.store;
    const { showToast } = window.HF_APP.utils;
    if (!modal || !body) return;

    body.innerHTML = `
      <p class="muted" style="font-size:13px;">全部学习进度、错题本、收藏夹、模考历史与本地导入的第 6 章题库均隔离存储在 <code>localStorage["hf_review_state_v1"]</code> 中。</p>
      <div class="chip-list" style="margin:12px 0;">
        <button type="button" class="btn btn-primary btn-sm" id="bk-export">⬇ 导出进度备份 JSON</button>
        <label class="btn btn-sm" style="cursor:pointer;">⬆ 导入恢复 JSON<input type="file" id="bk-import" accept=".json,application/json" style="display:none;" /></label>
        <button type="button" class="btn btn-sm" id="bk-open-ch-imp">📥 导入章节测验 JSON</button>
      </div>
      <div class="chip-list" style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border-hairline);">
        <button type="button" class="btn btn-danger btn-sm" id="bk-clear-imp">↺ 仅还原默认题库基线</button>
        <button type="button" class="btn btn-danger btn-sm" id="bk-reset-all">🗑 清空全部做题与模考记录</button>
      </div>
    `;

    body.querySelector("#bk-export").addEventListener("click", () => {
      const blob = new Blob([store.exportBackup()], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `hf_review_backup_${new Date().toISOString().slice(0, 10).replace(/-/g, "")}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("备份 JSON 已下载", "ok");
    });

    body.querySelector("#bk-import").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          store.importBackup(String(reader.result || ""));
          applyTheme(store.getState().theme);
          if (window.HF_APP.search) window.HF_APP.search.buildIndex();
          modal.classList.add("hidden");
          showToast("学习进度已恢复！", "ok");
          renderRoute();
        } catch (err) {
          showToast(`导入失败：${err.message}`, "danger");
        }
      };
      reader.readAsText(file, "utf-8");
    });

    body.querySelector("#bk-open-ch-imp").addEventListener("click", () => {
      modal.classList.add("hidden");
      if (window.HF_APP.openImportQuizModal) {
        window.HF_APP.openImportQuizModal(() => {
          if (window.HF_APP.search) window.HF_APP.search.buildIndex();
          renderRoute();
        });
      }
    });

    body.querySelector("#bk-clear-imp").addEventListener("click", () => {
      if (!window.confirm("确定清空所有本地导入的增量测验模块，还原默认 92+10 题基线吗？")) return;
      store.clearImportedModules();
      if (window.HF_APP.search) window.HF_APP.search.buildIndex();
      modal.classList.add("hidden");
      showToast("已还原默认题库基线", "ok");
      renderRoute();
    });

    body.querySelector("#bk-reset-all").addEventListener("click", () => {
      if (!window.confirm("确定清空全部刷题进度、错题本、收藏与模考成绩吗？建议先导出备份。")) return;
      store.resetAllProgress();
      modal.classList.add("hidden");
      showToast("已重置全部学习进度", "ok");
      renderRoute();
    });

    modal.classList.remove("hidden");
  }

  function bootstrap() {
    const store = window.HF_APP.store;
    applyTheme(store.getState().theme);
    applySidebarCollapsed(store.getState().sidebarCollapsed);
    renderSidebarChapters();
    if (window.HF_APP.search) window.HF_APP.search.init();

    store.subscribe(() => syncChrome(parseHash()));

    document.getElementById("btn-theme").addEventListener("click", () => {
      const next = store.getState().theme === "dark" ? "light" : "dark";
      store.setTheme(next);
      applyTheme(next);
    });
    document.getElementById("btn-search-open").addEventListener("click", () => window.HF_APP.search.openSearch());
    document.getElementById("btn-backup").addEventListener("click", openBackupModal);
    document.getElementById("sidebar-quiz-status").addEventListener("click", () => {
      if (window.HF_APP.openImportQuizModal) {
        window.HF_APP.openImportQuizModal(() => {
          if (window.HF_APP.search) window.HF_APP.search.buildIndex();
          renderRoute();
        });
      }
    });

    document.getElementById("btn-menu").addEventListener("click", () => {
      if (isMobileViewport()) {
        const sb = document.getElementById("sidebar");
        const bd = document.getElementById("sidebar-backdrop");
        const open = sb.classList.toggle("open");
        bd.classList.toggle("hidden", !open);
        document.getElementById("btn-menu").setAttribute("aria-expanded", String(open));
      } else {
        const next = !store.getState().sidebarCollapsed;
        store.setSidebarCollapsed(next);
        applySidebarCollapsed(next);
      }
    });
    const collapseBtn = document.getElementById("btn-sidebar-collapse");
    if (collapseBtn) {
      collapseBtn.addEventListener("click", () => {
        store.setSidebarCollapsed(true);
        applySidebarCollapsed(true);
      });
    }
    document.getElementById("sidebar-backdrop").addEventListener("click", closeSidebar);

    document.addEventListener("click", (e) => {
      const closeTarget = e.target.closest("[data-close-modal]");
      if (closeTarget) {
        const m = document.getElementById(closeTarget.dataset.closeModal);
        if (m) m.classList.add("hidden");
        return;
      }
      const imgEl = e.target.closest("[data-lightbox-img]");
      if (imgEl) {
        window.HF_APP.utils.openLightbox(imgEl.dataset.lightboxTitle || "题目配图", imgEl.dataset.lightboxImg, true);
      }
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        window.HF_APP.search.openSearch();
      } else if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || "")) {
        e.preventDefault();
        window.HF_APP.search.openSearch();
      } else if (e.key === "Escape") {
        document.querySelectorAll(".modal").forEach((m) => m.classList.add("hidden"));
        closeSidebar();
      }
    });

    window.addEventListener("hashchange", renderRoute);
    window.HF_APP.renderRoute = renderRoute;
    renderRoute();
  }

  window.addEventListener("DOMContentLoaded", bootstrap);
})();
