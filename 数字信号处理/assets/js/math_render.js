/**
 * math_render.js — 离线 KaTeX 公式渲染封装与无网 Unicode 兜底
 * 挂载于 window.DSP.math
 */
(function () {
  var DSP = (window.DSP = window.DSP || {});

  var FALLBACK_MAP = [
    [/\\infty/g, "∞"], [/\\omega/g, "ω"], [/\\Omega/g, "Ω"],
    [/\\pi/g, "π"], [/\\alpha/g, "α"], [/\\beta/g, "β"],
    [/\\tau/g, "τ"], [/\\theta/g, "θ"], [/\\phi/g, "φ"],
    [/\\delta/g, "δ"], [/\\Delta/g, "Δ"], [/\\sigma/g, "σ"],
    [/\\sum/g, "∑"], [/\\int/g, "∫"], [/\\prod/g, "∏"],
    [/\\le/g, "≤"], [/\\ge/g, "≥"], [/\\neq/g, "≠"],
    [/\\approx/g, "≈"], [/\\times/g, "×"], [/\\cdot/g, "·"],
    [/\\pm/g, "±"], [/\\mp/g, "∓"], [/\\to/g, "→"],
    [/\\Rightarrow/g, "⇒"], [/\\Leftrightarrow/g, "⇔"],
    [/\\quad|\\qquad|\\,|\\;|\\!/g, " "]
  ];

  function toReadableFallback(latex) {
    var out = String(latex || "");
    out = out.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, "($1)/($2)");
    out = out.replace(/\\sqrt\{([^{}]+)\}/g, "√($1)");
    out = out.replace(/\\text\{([^{}]+)\}/g, "$1");
    FALLBACK_MAP.forEach(function (pair) {
      out = out.replace(pair[0], pair[1]);
    });
    return out.replace(/[{}]/g, "");
  }

  function renderBlock(latex, el) {
    if (!el) return;
    var src = String(latex || "").trim();
    if (!src) {
      el.textContent = "";
      return;
    }
    if (window.katex && typeof window.katex.render === "function") {
      try {
        window.katex.render(src, el, {
          displayMode: true,
          throwOnError: false,
          strict: "ignore"
        });
        el.dataset.mathRendered = "1";
        return;
      } catch (e) {
        // 降级到兜底文本
      }
    }
    el.innerHTML = '<span class="math-fallback">' +
      DSP.helpers.escapeHtml(toReadableFallback(src)) + "</span>";
    el.dataset.mathRendered = "1";
  }

  function renderInlineIn(containerEl) {
    if (!containerEl) return;
    // 1. 优先渲染显式声明的块级公式占位 [data-katex-block]
    var blocks = containerEl.querySelectorAll("[data-katex-block]");
    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      if (b.dataset.mathRendered === "1") continue;
      renderBlock(b.getAttribute("data-katex-block"), b);
    }

    // 2. 自动渲染容器内行内 $...$ / \(...\) 与块级 $$...$$ / \[...\]
    if (containerEl.dataset.inlineRendered === "1") return;
    if (typeof window.renderMathInElement === "function" && window.katex) {
      try {
        window.renderMathInElement(containerEl, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "\\[", right: "\\]", display: true },
            { left: "$", right: "$", display: false },
            { left: "\\(", right: "\\)", display: false }
          ],
          throwOnError: false,
          strict: "ignore",
          ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code", "svg"]
        });
        containerEl.dataset.inlineRendered = "1";
        return;
      } catch (e) {
        // 降级到兜底处理
      }
    }

    // 3. 无 KaTeX 时对 $...$ 做轻量 Unicode 兜底美化
    var walker = document.createTreeWalker(containerEl, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    var cur;
    while ((cur = walker.nextNode())) {
      if (cur.nodeValue && cur.nodeValue.indexOf("$") !== -1) {
        nodes.push(cur);
      }
    }
    nodes.forEach(function (n) {
      n.nodeValue = n.nodeValue.replace(/\$\$([^$]+)\$\$|\$([^$]+)\$/g, function (_, b1, b2) {
        return toReadableFallback(b1 || b2);
      });
    });
    containerEl.dataset.inlineRendered = "1";
  }

  function resetRenderedFlag(el) {
    if (el) delete el.dataset.inlineRendered;
  }

  DSP.math = {
    renderBlock: renderBlock,
    renderInlineIn: renderInlineIn,
    resetRenderedFlag: resetRenderedFlag,
    toReadableFallback: toReadableFallback
  };
})();
