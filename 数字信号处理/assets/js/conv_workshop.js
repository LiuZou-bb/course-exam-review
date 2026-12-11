/**
 * conv_workshop.js — 零基础手把手教线性卷积（小学竖式法）、循环卷积（一刀切折回法）与离散波形画图
 * 挂载于 window.DSP.convWorkshop
 */
(function () {
  var DSP = (window.DSP = window.DSP || {});

  var MODES = [
    {
      id: "step-read",
      tab: "① 翻译序列（找起点）",
      heading: "第 1 步：把题目里的表达式和集合，全都翻译成「位置 n + 数字」",
      summary: "记死两条铁律：① **下划线下面那个数就是 $n=0$**（往右 $+1$，往左 $-1$）；② **$R_M(n-n_0)$ 就是从 $n=n_0$ 开始连续写 $M$ 个 `1`**！",
      demoHtml:
        '<div class="conv-demo-card">' +
        '<div class="conv-demo-title">真题演示：$x_1(n) = R_4(n-2)$ 与 $x_2(n) = \\{\\underline{2}, 3, 4, 5, 6\\}$</div>' +
        '<div class="table-scroll-wrap"><table class="compare-table conv-grid-table">' +
        '<thead><tr><th>位置 $n$</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>起点 ~ 终点</th></tr></thead>' +
        '<tbody>' +
        '<tr><td><strong>$x_1(n)=R_4(n-2)$</strong></td><td class="muted">0</td><td class="muted">0</td><td class="conv-hi">1</td><td class="conv-hi">1</td><td class="conv-hi">1</td><td class="conv-hi">1</td><td><strong>$n=2 \\sim 5$</strong>（长 4）</td></tr>' +
        '<tr><td><strong>$x_2(n)=\\{\\underline{2},3,4,5,6\\}$</strong></td><td class="conv-hi">2</td><td class="conv-hi">3</td><td class="conv-hi">4</td><td class="conv-hi">5</td><td class="conv-hi">6</td><td class="muted">0</td><td><strong>$n=0 \\sim 4$</strong>（长 5）</td></tr>' +
        '</tbody></table></div>' +
        '<div class="conv-note">💡 如果下划线不在第 1 个数，比如 $\\{-1, \\underline{3}, 0, 2\\}$，下划线在 <code>3</code> 上说明 <code>3</code> 是 $n=0$，它左边的 <code>-1</code> 就是 $n=-1$！</div>' +
        "</div>"
    },
    {
      id: "step-linear",
      tab: "② 算线性卷积（小学竖式）",
      heading: "第 2 步：用「不进位小学乘法竖式」算线性卷积 $y_l(n)$（绝对不算错！）",
      summary: "先把**两序列起点相加**定出结果第 1 个数的位置（本题 `2 + 0 = 2`），再把两串非零数字竖着相乘、**每行右错 1 格、最后每列竖着相加（绝不进位！）**。",
      demoHtml:
        '<div class="conv-demo-card">' +
        '<div class="conv-demo-title">草稿纸实战：长串 <code>2 3 4 5 6</code> × 短串 <code>1 1 1 1</code>（结果起点 $n=2+0=2$，共 $4+5-1=8$ 个非零点）</div>' +
        '<div class="table-scroll-wrap"><table class="compare-table conv-grid-table conv-mul-table">' +
        '<thead><tr><th>说明</th><th>$n=2$</th><th>$n=3$</th><th>$n=4$</th><th>$n=5$</th><th>$n=6$</th><th>$n=7$</th><th>$n=8$</th><th>$n=9$</th></tr></thead>' +
        '<tbody>' +
        '<tr><td>用第 1 个 <code>1</code> 乘整行</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td></td><td></td><td></td></tr>' +
        '<tr><td>用第 2 个 <code>1</code> 乘（右错1格）</td><td></td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td></td><td></td></tr>' +
        '<tr><td>用第 3 个 <code>1</code> 乘（右错2格）</td><td></td><td></td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td></td></tr>' +
        '<tr><td>用第 4 个 <code>1</code> 乘（右错3格）</td><td></td><td></td><td></td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr>' +
        '<tr class="conv-sum-row"><td><strong>每竖列直接相加</strong></td><td><strong>2</strong></td><td><strong>5</strong></td><td><strong>9</strong></td><td><strong>14</strong></td><td><strong>18</strong></td><td><strong>15</strong></td><td><strong>11</strong></td><td><strong>6</strong></td></tr>' +
        '</tbody></table></div>' +
        '<div class="conv-note">✓ 因为起点是 $n=2$，前面 $n=0,1$ 补 <code>0</code>，立刻写出完整结果：$y_l(n)=\\{\\underline{0},\\ 0,\\ 2,\\ 5,\\ 9,\\ 14,\\ 18,\\ 15,\\ 11,\\ 6\\}$（$n=0\\sim 9$）。</div>' +
        "</div>"
    },
    {
      id: "step-circular",
      tab: "③ 算循环卷积（一刀切折回）",
      heading: "第 3 步：3 秒秒杀 $L$ 点循环卷积 $y_c(n)$（比画 $8\\times 8$ 矩阵快 10 倍！）",
      summary: "老师亲口说过，只要结果对任何方法都给满分！**直接拿刚才算好的线性卷积 $y_l(n)$：在第 $L$ 个位置切一刀，把超出的尾巴挪回最前面（$n=0$ 起）竖着相加就行！**",
      demoHtml:
        '<div class="conv-demo-card">' +
        '<div class="conv-demo-title">真题演示：求 $L=8$ 点循环卷积（只留 $n=0\\sim 7$，把 $n=8,9$ 的尾巴 <code>11, 6</code> 切下来折回 $n=0,1$！）</div>' +
        '<div class="table-scroll-wrap"><table class="compare-table conv-grid-table">' +
        '<thead><tr><th>位置 $n$</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr></thead>' +
        '<tbody>' +
        '<tr><td>保留前 8 位（$n=0\\sim 7$）</td><td>0</td><td>0</td><td>2</td><td>5</td><td>9</td><td>14</td><td>18</td><td>15</td></tr>' +
        '<tr><td><strong>尾巴折回</strong>（$n=8\\to 0,\\ n=9\\to 1$）</td><td class="conv-fold">+11</td><td class="conv-fold">+6</td><td class="muted">0</td><td class="muted">0</td><td class="muted">0</td><td class="muted">0</td><td class="muted">0</td><td class="muted">0</td></tr>' +
        '<tr class="conv-sum-row"><td><strong>竖着相加得 $y_c(n)$</strong></td><td><strong>11</strong></td><td><strong>6</strong></td><td><strong>2</strong></td><td><strong>5</strong></td><td><strong>9</strong></td><td><strong>14</strong></td><td><strong>18</strong></td><td><strong>15</strong></td></tr>' +
        '</tbody></table></div>' +
        '<div class="conv-note">💡 <strong>举一反三</strong>：如果题目改成 <strong>6 点循环卷积</strong>（只留 $n=0\\sim 5$），就把 $n=6,7,8,9$ 的 4 个数 <code>18, 15, 11, 6</code> 一起挪到 $n=0,1,2,3$ 下面相加！如果尾巴比 $L$ 还长，就每 $L$ 个再切一刀继续叠回前面。</div>' +
        "</div>"
    },
    {
      id: "step-plot",
      tab: "④ 画离散波形（不丢画图分）",
      heading: "第 4 步：怎么把算出来的数字画成满分「离散波形图」（火柴杆图）",
      summary: "切记 **3 件事** 绝不扣分：① 横轴标 `n` 并写齐整数刻度；② 每个点画**独立竖直小细杆 + 实心圆点**（正往上、负往下、**千万别连成折线！**）；③ 每个圆点旁边**标上具体数字**！",
      svgSpec: {
        type: "stem_plot",
        title: "对照成品：y_l(n) 线性卷积（上）vs y_c(n) 8 点循环卷积（下）满分波形画法",
        params: {
          series: [
            { name: "线性卷积 y_l(n)（n=0~9）", x: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], y: [0, 0, 2, 5, 9, 14, 18, 15, 11, 6] },
            { name: "8 点循环卷积 y_c(n)（n=0~7）", x: [0, 1, 2, 3, 4, 5, 6, 7], y: [11, 6, 2, 5, 9, 14, 18, 15] }
          ]
        }
      }
    }
  ];

  DSP._convWorkshopModes = MODES;
})();

// conv_workshop.js 第 2 段 — 4 档手把手卷积工坊渲染与切换事件
(function () {
  var DSP = (window.DSP = window.DSP || {});
  var MODES = DSP._convWorkshopModes || [];

  function esc(s) { return DSP.helpers.escapeHtml(s); }
  function rt(s) { return DSP.helpers.renderRichText(s); }

  function renderInner(activeId) {
    var active = MODES.filter(function (m) { return m.id === activeId; })[0] || MODES[0];
    if (!active) return "";
    var tabsHtml = MODES.map(function (m) {
      return (
        '<button type="button" class="filter-tab' + (m.id === active.id ? " active" : "") + '" data-conv-tab="' + esc(m.id) + '">' +
        esc(m.tab) + "</button>"
      );
    }).join("");
    var bodyHtml = active.demoHtml || "";
    var svgHtml = active.svgSpec && DSP.svg ? '<div class="draw-stage-svg">' + DSP.svg.renderCard(active.svgSpec) + "</div>" : "";

    return (
      '<div class="draw-workshop-head">' +
      '<span class="kp-block-title" style="margin:0">🧮 零基础手把手学卷积（按 ①→②→③→④ 走一遍就会算！）</span>' +
      "</div>" +
      '<div class="draw-workshop-tabs">' + tabsHtml + "</div>" +
      '<div class="draw-workshop-stage">' +
      '<div class="draw-stage-heading">' + rt(active.heading) + "</div>" +
      '<div class="draw-stage-summary">' + rt(active.summary) + "</div>" +
      bodyHtml +
      svgHtml +
      "</div>"
    );
  }

  function render() {
    return (
      '<div class="sprint-sub-block">' +
      '<div class="bp-embedded-panel draw-workshop-panel" data-conv-workshop="step-read">' +
      renderInner("step-read") +
      "</div></div>"
    );
  }

  function bind(root) {
    if (!root) return;
    root.querySelectorAll("[data-conv-workshop]").forEach(function (box) {
      if (box.getAttribute("data-conv-bound") === "1") return;
      box.setAttribute("data-conv-bound", "1");

      function switchTo(id) {
        box.setAttribute("data-conv-workshop", id);
        box.innerHTML = renderInner(id);
        if (DSP.math) {
          DSP.math.resetRenderedFlag(box);
          DSP.math.renderInlineIn(box);
        }
        wire();
      }

      function wire() {
        box.querySelectorAll("[data-conv-tab]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            switchTo(btn.getAttribute("data-conv-tab"));
          });
        });
      }

      wire();
    });
  }

  DSP.convWorkshop = { render: render, bind: bind };
})();
