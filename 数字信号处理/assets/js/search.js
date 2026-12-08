/**
 * search.js — 全局实时搜索索引构建与 Ctrl+K / "/" 弹层交互
 * 挂载于 window.DSP.search
 */
(function () {
  var DSP = (window.DSP = window.DSP || {});
  var indexItems = [];
  var activeIdx = 0;
  var currentMatches = [];

  function buildIndex() {
    indexItems = [];
    var d = window.DSP_DATA || {};
    var chapters = DSP.helpers.getAllChapters();
    // 1. 24 考点
    chapters.forEach(function (ch) {
      (ch.kps || []).forEach(function (kp) {
        var fText = (kp.formulas || []).map(function (f) { return f.label + " " + f.latex; }).join(" ");
        var cText = (kp.concepts || []).map(function (c) { return c.title + " " + c.content; }).join(" ");
        indexItems.push({
          group: "考点精讲",
          id: kp.id,
          title: kp.id + " · " + kp.name,
          sub: ch.id + " · " + kp.examType + " · " + kp.scoreHint,
          route: "#/chapter/" + ch.id + "?kp=" + kp.id,
          haystack: (kp.id + " " + kp.name + " " + ch.id + " " + ch.title + " " + kp.examType + " " + fText + " " + cText).toLowerCase()
        });
      });
    });

    // 2. 28 集网课
    var videos = (d.meta && d.meta.videoCatalog) || [];
    var pLabel = { must: "高频必看", support: "基础铺垫", skip: "可跳过" };
    videos.forEach(function (v) {
      indexItems.push({
        group: "28 集网课",
        id: v.id,
        title: v.id + " · " + v.title,
        sub: v.chapter + " · " + (pLabel[v.priority] || v.priority) + " · " + v.focus,
        route: "#/videos?v=" + v.id,
        haystack: (v.id + " " + v.title + " " + v.chapter + " " + (pLabel[v.priority] || "") + " " + v.focus + " " + (v.kpIds || []).join(" ")).toLowerCase()
      });
    });

    // 3. 7 大必考专题
    var topics = (d.big_problems && d.big_problems.topics) || [];
    topics.forEach(function (t) {
      indexItems.push({
        group: "大题专区",
        id: t.id,
        title: t.id + " · " + t.title,
        sub: t.kpId + " · " + t.scoreHint,
        route: "#/big-problems?topic=" + t.id,
        haystack: (t.id + " " + t.kpId + " " + t.title + " " + (t.redLines || []).join(" ")).toLowerCase()
      });
    });

    // 4. 三大权威口径
    var alerts = (d.meta && d.meta.authorityAlerts) || [];
    alerts.forEach(function (a) {
      indexItems.push({
        group: "三大考场红线",
        id: a.id,
        title: a.title,
        sub: (a.kpIds || []).join(" / ") + " · " + a.rule.slice(0, 56),
        route: "#/dashboard",
        haystack: (a.id + " " + a.title + " " + a.rule + " " + (a.kpIds || []).join(" ")).toLowerCase()
      });
    });
  }

  function highlight(text, kw) {
    var safe = DSP.helpers.escapeHtml(text);
    if (!kw) return safe;
    var escapedKw = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return safe.replace(new RegExp("(" + escapedKw + ")", "ig"), '<mark class="hl">$1</mark>');
  }

  function renderResults(query) {
    var box = document.getElementById("search-results");
    if (!box) return;
    var q = String(query || "").trim().toLowerCase();
    var tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    currentMatches = indexItems.filter(function (item) {
      return tokens.every(function (tk) { return item.haystack.indexOf(tk) !== -1; });
    }).slice(0, 12);
    activeIdx = 0;

    if (!currentMatches.length) {
      box.innerHTML = '<div class="loading-state">未找到匹配内容，请尝试关键词如 KP-19、FFT、双线性、V12、FIR</div>';
      return;
    }

    var groups = {};
    currentMatches.forEach(function (item, i) {
      if (!groups[item.group]) groups[item.group] = [];
      groups[item.group].push({ item: item, idx: i });
    });

    var html = [];
    Object.keys(groups).forEach(function (gName) {
      html.push('<div class="search-group-title">' + DSP.helpers.escapeHtml(gName) + "</div>");
      groups[gName].forEach(function (entry) {
        var it = entry.item;
        html.push(
          '<button type="button" class="search-item' + (entry.idx === activeIdx ? " active" : "") + '" data-search-idx="' + entry.idx + '">' +
          '<div class="search-item-main">' +
          '<div class="search-item-title">' + highlight(it.title, tokens[0] || "") + "</div>" +
          '<div class="search-item-sub">' + highlight(it.sub, tokens[0] || "") + "</div>" +
          '</div><span class="badge badge-normal">' + DSP.helpers.escapeHtml(it.id) + "</span></button>"
        );
      });
    });
    box.innerHTML = html.join("");
  }

  function updateActiveClass() {
    var items = document.querySelectorAll("#search-results .search-item");
    for (var i = 0; i < items.length; i++) {
      items[i].classList.toggle("active", i === activeIdx);
      if (i === activeIdx) items[i].scrollIntoView({ block: "nearest" });
    }
  }

  function goMatch(idx) {
    var item = currentMatches[idx];
    if (!item) return;
    closeModal();
    window.location.hash = item.route;
  }

  function openModal() {
    if (!indexItems.length) buildIndex();
    var modal = document.getElementById("search-modal");
    var input = document.getElementById("search-input");
    if (!modal || !input) return;
    modal.classList.remove("hidden");
    input.value = "";
    renderResults("");
    setTimeout(function () { input.focus(); }, 20);
  }

  function closeModal() {
    var modal = document.getElementById("search-modal");
    if (modal) modal.classList.add("hidden");
  }

  function init() {
    buildIndex();
    var trigger = document.getElementById("btn-search-open");
    var input = document.getElementById("search-input");
    var results = document.getElementById("search-results");
    if (trigger) trigger.addEventListener("click", openModal);
    if (input) {
      input.addEventListener("input", function () { renderResults(input.value); });
      input.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown") { e.preventDefault(); activeIdx = (activeIdx + 1) % Math.max(1, currentMatches.length); updateActiveClass(); }
        else if (e.key === "ArrowUp") { e.preventDefault(); activeIdx = (activeIdx - 1 + Math.max(1, currentMatches.length)) % Math.max(1, currentMatches.length); updateActiveClass(); }
        else if (e.key === "Enter") { e.preventDefault(); goMatch(activeIdx); }
        else if (e.key === "Escape") { closeModal(); }
      });
    }
    if (results) {
      results.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-search-idx]");
        if (btn) goMatch(Number(btn.getAttribute("data-search-idx")));
      });
    }
    document.addEventListener("keydown", function (e) {
      var tag = (e.target && e.target.tagName) || "";
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openModal();
      } else if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
        e.preventDefault();
        openModal();
      } else if (e.key === "Escape") {
        closeModal();
      }
    });
  }

  DSP.search = { init: init, open: openModal, close: closeModal };
})();
