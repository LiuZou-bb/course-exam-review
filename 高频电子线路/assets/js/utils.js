// 通用工具：安全 KaTeX 渲染、填空规范判词引擎、配图优先级与通用灯箱
(function () {
  function escHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // 支持简单 **加粗** 与换行，并保留 $...$ / $$...$$ 交由 KaTeX 渲染
  function fmtRich(text) {
    return escHtml(text)
      .replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br />");
  }

  function renderMath(el) {
    if (!el || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
        ],
        throwOnError: false,
        strict: false,
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code", "input"],
      });
    } catch (err) {
      /* 降级保留原始公式文本不阻塞页面 */
    }
  }

  function resolveQuizImageSrc(imgObj) {
    if (!imgObj) return "";
    if (imgObj.dataUri && imgObj.dataUri.startsWith("data:image/")) return imgObj.dataUri;
    if (imgObj.assetPath) return "./" + imgObj.assetPath.replace(/^\.\//, "");
    return "";
  }

  function renderImagesHtml(images, altPrefix) {
    if (!Array.isArray(images) || images.length === 0) return "";
    const items = images
      .map((im, idx) => {
        const src = resolveQuizImageSrc(im);
        if (!src) return "";
        const label = escHtml(`${altPrefix || "题目配图"} #${idx + 1}`);
        return `<img class="quiz-img" src="${escHtml(src)}" alt="${label}" data-lightbox-img="${escHtml(src)}" data-lightbox-title="${label}" loading="lazy" />`;
      })
      .filter(Boolean);
    return items.length ? `<div class="quiz-img-wrap">${items.join("")}</div>` : "";
  }

  // 填空输入归一化：全角转半角、去除多余空格、英文小写
  function normalizeFillText(raw) {
    return String(raw == null ? "" : raw)
      .replace(/[\uFF01-\uFF5E]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xFEE0))
      .replace(/\u3000/g, " ")
      .replace(/\s+/g, "")
      .trim()
      .toLowerCase();
  }

  // 严格判词：先判 acceptedAnswers，再拦 forbiddenMistakes 错别字，最后归类 miss
  function gradeBlank(blankDef, userInput) {
    const raw = String(userInput == null ? "" : userInput).trim();
    if (!raw) return { status: "empty", message: "尚未填写" };
    const norm = normalizeFillText(raw);
    const accepted = (blankDef.acceptedAnswers || [blankDef.standardAnswer]).map(normalizeFillText);
    if (accepted.includes(norm)) {
      return { status: "ok", message: `规范命中：${blankDef.standardAnswer}` };
    }
    const forbidden = blankDef.forbiddenMistakes || [];
    const hitTypo = forbidden.find((m) => {
      const nm = normalizeFillText(m);
      return nm && (norm === nm || norm.includes(nm));
    });
    if (hitTypo) {
      return {
        status: "typo",
        typo: hitTypo,
        message: `错别字警报（命中“${hitTypo}”）！${blankDef.strictTip || `应规范写为：${blankDef.standardAnswer}`}`,
      };
    }
    return {
      status: "miss",
      message: `标准写法：${blankDef.standardAnswer}。${blankDef.strictTip || ""}`,
    };
  }

  function showToast(msg, type) {
    const box = document.getElementById("toast-container");
    if (!box) return;
    const div = document.createElement("div");
    div.className = "toast" + (type === "ok" ? " toast-ok" : type === "danger" ? " toast-danger" : "");
    div.textContent = msg;
    box.appendChild(div);
    setTimeout(() => { div.remove(); }, 2800);
  }

  function openLightbox(title, htmlOrImgSrc, isImage) {
    const modal = document.getElementById("media-lightbox");
    const titleEl = document.getElementById("lightbox-title");
    const bodyEl = document.getElementById("lightbox-body");
    if (!modal || !bodyEl) return;
    titleEl.textContent = title || "高清查看";
    bodyEl.innerHTML = isImage
      ? `<img src="${escHtml(htmlOrImgSrc)}" alt="${escHtml(title || "配图")}" />`
      : htmlOrImgSrc;
    modal.classList.remove("hidden");
  }

  function pulseAnchor(elId) {
    if (!elId) return;
    setTimeout(() => {
      const target = document.getElementById(elId);
      if (!target) return;
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      target.classList.remove("pulse-highlight");
      void target.offsetWidth;
      target.classList.add("pulse-highlight");
    }, 80);
  }

  window.HF_APP = window.HF_APP || {};
  window.HF_APP.utils = {
    escHtml,
    fmtRich,
    renderMath,
    resolveQuizImageSrc,
    renderImagesHtml,
    normalizeFillText,
    gradeBlank,
    showToast,
    openLightbox,
    pulseAnchor,
  };
})();
