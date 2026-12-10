/**
 * iir_draw_workshop.js — 零基础手把手教 IIR 直接型读图与级联型画图（4 档实时 SVG 对照工坊）
 * 挂载于 window.DSP.iirDrawWorkshop
 */
(function () {
  var DSP = (window.DSP = window.DSP || {});

  var MODES = [
    {
      id: "read-direct",
      tab: "① 先学读图（写 H(z)）",
      heading: "考题第 1 问：看懂直接 II 型图，3 秒写出 $H(z)$",
      formula: "H(z) = \\frac{3 + 4z^{-1} + 1z^{-2}}{1 - 5z^{-1} + 6z^{-2}}",
      summary: "记死颜色规律：**右边蓝线（往输出走）原号抄进分子；左边红线（往回指）全部变号写进分母 `1` 后面！**",
      steps: [
        "**数中间 `[z⁻¹]` 方块**：竖着挂了 **2 个** `[z⁻¹]` → 最高阶是 $z^{-2}$（第 0 层是 $z^0$，过 1 个方块是 $z^{-1}$，过 2 个是 $z^{-2}$）。",
        "**抄分子（看右边蓝线）**：从上到下分别是 `3`、`+4`、`+1` → **符号原样照抄**，直接写出分子 $3 + 4z^{-1} + z^{-2}$。",
        "**写分母（看左边红线，必变号！）**：从上到下红线箭头标的是 `+5` 和 `-6` → **每个数都取反号** 变成 `-5` 和 `+6`，接在 `1` 后面写出分母 $1 - 5z^{-1} + 6z^{-2}$。"
      ],
      svgSpec: {
        type: "signal_flow_iir",
        title: "对照示例：二阶直接 II 型（蓝线照抄写分子，红线变号写分母）",
        params: { form: "direct2", sections: [{ b: [3, 4, 1], a: [1, -5, 6] }] }
      }
    },
    {
      id: "draw-1st",
      tab: "② 画一阶节（4 笔学会）",
      heading: "最小积木：一阶节 $H_1(z)$ 怎么 4 笔画出来（考场 90% 用这个！）",
      formula: "H_1(z) = \\frac{\\color{#1d5fd6}{3 + 1z^{-1}}}{1 \\color{#c92a2a}{- 2}z^{-1}}",
      summary: "把画图当成**画“工”字填数字**：中间挂 1 个 `[z⁻¹]`，右边照抄分子，左边把分母变号！",
      steps: [
        "**第 1 笔（画骨架）**：顶上从左到右画一条横线 `x(n) → 左⊕ → 中间黑点 → 右⊕ → y(n)`；从中间黑点往下画竖线，中间放 **1 个 `[z⁻¹]` 方块**。",
        "**第 2 笔（填分子 → 右边蓝线照抄）**：分子是 $3 + 1z^{-1}$ → 顶上横线（0 延迟）标 **`3`**；从 `[z⁻¹]` 下方往右画折线指进 `右⊕`，标 **`+1`**。",
        "**第 3 笔（填分母 → 左边红线变号！）**：分母是 $1 - 2z^{-1}$，`-2` 取反号得 **`+2`** → 从 `[z⁻¹]` 下方往左画折线回指 `左⊕`，标 **`+2`**。",
        "**第 4 笔（检查箭头）**：中线朝下、左边红线回指 `左⊕`、右边蓝线指向 `右⊕`，完成！"
      ],
      svgSpec: {
        type: "signal_flow_iir",
        title: "对照成品：一阶直接 II 型（照着 4 笔描一遍就会）",
        params: { form: "direct2", sections: [{ b: [3, 1], a: [1, -2] }] }
      }
    },
    {
      id: "draw-2nd",
      tab: "③ 画二阶节（两层楼）",
      heading: "遇到拆不开的二次项：在一阶节下面再接 1 个 `[z⁻¹]`（变成两层楼）",
      formula: "H_2(z) = \\frac{\\color{#1d5fd6}{4 - 1.24z^{-1} + 5.264z^{-2}}}{1 \\color{#c92a2a}{- 1}z^{-1} \\color{#c92a2a}{+ 0.5}z^{-2}}",
      summary: "和一阶节完全一样，只是中间竖线多挂第 2 个 `[z⁻¹]`，分 0 楼 / 1 楼 / 2 楼填数字：",
      steps: [
        "**0 楼（顶横线，经过 0 个 `[z⁻¹]`）**：只往右指，照抄分子常数项 **`4`**。",
        "**1 楼（经过 1 个 `[z⁻¹]`）**：往右蓝线照抄分子 $z^{-1}$ 系数 **`-1.24`**；往左红线把分母 `-1` **变号**填 **`+1`**。",
        "**2 楼（经过 2 个 `[z⁻¹]`）**：往右蓝线照抄分子 $z^{-2}$ 系数 **`+5.264`**；往左红线把分母 `+0.5` **变号**填 **`-0.5`**。"
      ],
      svgSpec: {
        type: "signal_flow_iir",
        title: "对照成品：二阶直接 II 型（真题样卷2 八的二阶节）",
        params: { form: "direct2", sections: [{ b: [4, -1.24, 5.264], a: [1, -1, 0.5] }] }
      }
    },
    {
      id: "draw-cascade",
      tab: "④ 合体：画级联型",
      heading: "考题第 2 问：把 $H(z)$ 拆成两节，首尾用一根箭头连起来就是级联型！",
      formula: "H(z)=\\frac{3+4z^{-1}+z^{-2}}{1-5z^{-1}+6z^{-2}} = \\underbrace{\\frac{3+z^{-1}}{1-2z^{-1}}}_{H_1(z)\\text{（左节）}} \\cdot \\underbrace{\\frac{1+z^{-1}}{1-3z^{-1}}}_{H_2(z)\\text{（右节）}}",
      summary: "老师明确说过：**只要因式分解正确，任意一种合法配对画出来都给满分！**",
      steps: [
        "**第 1 步（十字相乘拆分子分母）**：分子 $3+4z^{-1}+z^{-2}=(3+z^{-1})(1+z^{-1})$；分母 $1-5z^{-1}+6z^{-2}=(1-2z^{-1})(1-3z^{-1})$。",
        "**第 2 步（配成两节乘积）**：随便两两配对，例如 $H_1(z)=\\frac{3+z^{-1}}{1-2z^{-1}}$ 和 $H_2(z)=\\frac{1+z^{-1}}{1-3z^{-1}}$（若有总常数增益，放进任意一节分子或画在最左输入支路上都行）。",
        "**第 3 步（首尾串联画图）**：先按第 ② 档画出左边 $H_1(z)$，再紧挨着右边画出 $H_2(z)$，用一根向右的水平箭头把左边 `右⊕` 连进右边 `左⊕`，大功告成！"
      ],
      svgSpec: {
        type: "signal_flow_iir",
        title: "对照成品：完整两节级联型结构（真题样卷3 四满分答案）",
        params: { form: "cascade", sections: [{ b: [3, 1], a: [1, -2] }, { b: [1, 1], a: [1, -3] }] }
      }
    }
  ];

  DSP._iirDrawModes = MODES;
})();

// iir_draw_workshop.js 第 2 段 — 3 零件图例、4 档交互渲染与事件绑定
(function () {
  var DSP = (window.DSP = window.DSP || {});
  var MODES = DSP._iirDrawModes || [];

  function esc(s) { return DSP.helpers.escapeHtml(s); }
  function rt(s) { return DSP.helpers.renderRichText(s); }

  function renderPartsLegend() {
    return (
      '<div class="draw-parts-bar">' +
      '<div class="draw-part-item"><span class="draw-part-icon">→ 3</span><span>箭头旁写数字 = 乘以该数（不写就是 ×1）</span></div>' +
      '<div class="draw-part-item"><span class="draw-part-icon">⊕</span><span>圆圈加号 = 把指进来的支路相加</span></div>' +
      '<div class="draw-part-item"><span class="draw-part-icon">z⁻¹</span><span>延迟方块 = 往下走 1 格即乘 $z^{-1}$</span></div>' +
      "</div>"
    );
  }

  function renderModeInner(activeId) {
    var active = MODES.filter(function (m) { return m.id === activeId; })[0] || MODES[0];
    if (!active) return "";
    var tabsHtml = MODES.map(function (m) {
      return (
        '<button type="button" class="filter-tab' + (m.id === active.id ? " active" : "") + '" data-iir-draw-tab="' + esc(m.id) + '">' +
        esc(m.tab) + "</button>"
      );
    }).join("");
    var stepsHtml = (active.steps || []).map(function (s) {
      return "<li>" + rt(s) + "</li>";
    }).join("");
    var svgHtml = active.svgSpec && DSP.svg ? DSP.svg.renderCard(active.svgSpec) : "";

    return (
      '<div class="draw-workshop-head">' +
      '<span class="kp-block-title" style="margin:0">✏️ 零基础画 IIR 图手把手教程（像填格子一样画）</span>' +
      "</div>" +
      renderPartsLegend() +
      '<div class="draw-workshop-tabs">' + tabsHtml + "</div>" +
      '<div class="draw-workshop-stage">' +
      '<div class="draw-stage-heading">' + rt(active.heading) + "</div>" +
      '<div class="formula-card"><div class="formula-math" data-katex-block="' + esc(active.formula) + '"></div></div>' +
      '<div class="draw-stage-summary">' + rt(active.summary) + "</div>" +
      '<ol class="sprint-steps-list draw-stage-steps">' + stepsHtml + "</ol>" +
      '<div class="draw-stage-svg">' + svgHtml + "</div>" +
      "</div>"
    );
  }

  function render() {
    return (
      '<div class="sprint-sub-block">' +
      '<div class="bp-embedded-panel draw-workshop-panel" data-iir-draw-workshop="read-direct">' +
      renderModeInner("read-direct") +
      "</div></div>"
    );
  }

  function bind(root) {
    if (!root) return;
    root.querySelectorAll("[data-iir-draw-workshop]").forEach(function (box) {
      if (box.getAttribute("data-iir-draw-bound") === "1") return;
      box.setAttribute("data-iir-draw-bound", "1");

      function switchTo(modeId) {
        box.setAttribute("data-iir-draw-workshop", modeId);
        box.innerHTML = renderModeInner(modeId);
        if (DSP.math) {
          DSP.math.resetRenderedFlag(box);
          DSP.math.renderInlineIn(box);
        }
        wireTabs();
      }

      function wireTabs() {
        box.querySelectorAll("[data-iir-draw-tab]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            switchTo(btn.getAttribute("data-iir-draw-tab"));
          });
        });
      }

      wireTabs();
    });
  }

  DSP.iirDrawWorkshop = { render: render, bind: bind };
})();
