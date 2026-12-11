/**
 * view_sprint50.js — 视图：必得 50+ 极速通关模式（路由 #/sprint50）
 * 极简零跳转版：顶部保底分仪表盘 + 7 大题卡（认题 + 原地步骤/公式符号详解/内嵌工具/可遮蔽原题）+ 阶段三实战卡
 * 挂载于 window.DSP.views.sprint50
 */
(function () {
  var DSP = (window.DSP = window.DSP || {});
  DSP.views = DSP.views || {};

  var MAX_SCORE = 82;
  var SAFE_LINE = 50;

  var STAGES = [
    {
      id: "stage-1",
      badge: "阶段一 · 优先拿下",
      title: "4 道零门槛纯模板大题",
      meta: "共 36 分",
      tasks: [
        { id: "S1-KP14", kind: "kp", kpId: "KP-14", title: "FFT 运算量计算（直接 DFT vs 基-2 FFT）", points: 10 },
        { id: "S1-KP19", kind: "kp", kpId: "KP-19", title: "IIR 滤波器设计（6 步简答 + $H_a(s)\\to H(z)$ 两种转换计算）", points: 8 },
        { id: "S1-KP22", kind: "kp", kpId: "KP-22", title: "第一类线性相位 FIR（偶对称证明与频率响应）", points: 10 },
        { id: "S1-KP16", kind: "kp", kpId: "KP-16", title: "IIR 直接型读图与级联型画图", points: 8 }
      ]
    },
    {
      id: "stage-2",
      badge: "阶段二 · 稳冲 60+",
      title: "3 道机械步骤计算大题",
      meta: "共 24 分",
      tasks: [
        { id: "S2-KP02", kind: "kp", kpId: "KP-02", title: "线性卷积 + 循环卷积与离散波形作图", points: 10 },
        { id: "S2-KP06", kind: "kp", kpId: "KP-06", title: "同题三连求：DTFT / Z 变换 / DFT", points: 8 },
        { id: "S2-KP07", kind: "kp", kpId: "KP-07", title: "Z 变换求因果系统零状态响应 $y_{zs}(n)$", points: 6 }
      ]
    },
    {
      id: "stage-3",
      badge: "阶段三 · 原题兜底",
      title: "考纲小题 + 100 分模拟卷",
      meta: "共 22 分",
      tasks: [
        { id: "S3-QUIZ", kind: "quiz", title: "去刷考纲精选小题并清空错题本", points: 16 },
        { id: "S3-EXAM", kind: "exam", title: "去做 1 套 100 分仿真模拟卷", points: 6 }
      ]
    }
  ];

  // 7 大题核心公式大白话拆解（用途 + 逐个符号含义，严守三大课程口径）
  var FORMULA_GUIDES = {
    "KP-14": [
      {
        label: "直接 DFT 复乘与复加次数（各 2 分）",
        latex: "M_{\\text{DFT}} = N^2,\\qquad A_{\\text{DFT}} = N(N-1)",
        useFor: "题目问“直接计算 $N$ 点 DFT 需要多少次复数乘法和复数加法”时直接套用，最后务必算出具体整数。",
        symbols: [
          { sym: "$N$", desc: "DFT 的点数（序列长度，考场常给 $2$ 的幂，如 $64, 512, 1024$）" },
          { sym: "$M_{\\text{DFT}}$", desc: "直接按定义算 $N$ 点 DFT 所需的复数乘法总次数（等于 $N^2$）" },
          { sym: "$A_{\\text{DFT}}$", desc: "直接按定义算 $N$ 点 DFT 所需的复数加法总次数（等于 $N(N-1)$）" }
        ]
      },
      {
        label: "基-2 FFT 复乘、复加、级数与旋转因子数（2+2+1+1 分）",
        latex: "M_{\\text{FFT}} = \\frac{N}{2}\\log_2 N,\\quad A_{\\text{FFT}} = N\\log_2 N,\\quad \\text{级数}=\\log_2 N,\\quad \\text{旋转因子数}=\\frac{N}{2}",
        useFor: "题目问“采用基-2 FFT 算法的运算量、蝶形级数和旋转因子个数”时直接套用：先把 $N$ 拆成 $2^M$ 得 $M=\\log_2 N$，再代入心算具体数值。",
        symbols: [
          { sym: "$N$", desc: "FFT 变换点数，必须先改写成 $N = 2^M$ 的形式（例如 $1024 = 2^{10}$）" },
          { sym: "$M = \\log_2 N$", desc: "蝶形运算的总级数（一共需要几级蝶形，如 $N=1024$ 时 $M=10$ 级）" },
          { sym: "$M_{\\text{FFT}}$", desc: "基-2 FFT 的复数乘法次数（每级 $\\frac{N}{2}$ 次，共 $M$ 级）" },
          { sym: "$A_{\\text{FFT}}$", desc: "基-2 FFT 的复数加法次数（每级 $N$ 次，共 $M$ 级）" },
          { sym: "$W_N^r$ 与 $\\frac{N}{2}$", desc: "旋转因子 $W_N^r=e^{-j\\frac{2\\pi}{N}r}$ 在 $r=0\\sim \\frac{N}{2}-1$ 共 $\\frac{N}{2}$ 个不同取值" }
        ]
      }
    ],
    "KP-19": [
      {
        label: "双线性变换法：第 2 步与第 6 步必写公式（各 2 分）",
        latex: "\\Omega = \\frac{2}{T}\\tan\\!\\left(\\frac{\\omega}{2}\\right),\\qquad H(z) = H_a(s)\\Big|_{s=\\frac{2}{T}\\frac{1-z^{-1}}{1+z^{-1}}}",
        useFor: "题目指定用“双线性变换法”设计数字高通/带通/带阻时，第 2 步用左式做频率预畸变，第 6 步用右式将模拟 $H_a(s)$ 代换为数字 $H(z)$。",
        symbols: [
          { sym: "$\\omega$", desc: "题目给定的数字滤波器角频率指标（单位 rad，如 $\\omega_p, \\omega_s$）" },
          { sym: "$\\Omega$", desc: "经预畸变修正后的模拟角频率（单位 rad/s），用于抵消非线性频率压缩" },
          { sym: "$T$", desc: "抽样周期（抽样间隔），若题目未给常保留符号 $T$ 或取 $T=1$（最终可约掉）" },
          { sym: "$H_a(s)$", desc: "经模拟频带变换后得到的模拟目标滤波器系统函数（$s$ 域）" },
          { sym: "$H(z)$", desc: "最终求得的数字滤波器系统函数（$z$ 域）" },
          { sym: "$s = \\frac{2}{T}\\frac{1-z^{-1}}{1+z^{-1}}$", desc: "双线性代换式，把模拟 $s$ 平面单值映射到数字 $z$ 平面，无频率混叠" }
        ]
      },
      {
        label: "脉冲响应不变法：第 2 步与第 6 步必写公式（前端绝不乘 $T$）",
        latex: "\\Omega = \\frac{\\omega}{T},\\qquad H_a(s)=\\sum_{k}\\frac{A_k}{s-s_k}\\implies H(z)=\\sum_{k}\\frac{A_k}{1-e^{s_k T}z^{-1}}",
        useFor: "题目指定用“脉冲响应不变法”时，第 2 步用左式线性换算频率，第 6 步先将 $H_a(s)$ 部分分式展开再按右式逐项映射为 $H(z)$（本课程口径：前端不乘 $T$）。",
        symbols: [
          { sym: "$\\omega$", desc: "数字滤波器角频率指标（单位 rad）" },
          { sym: "$\\Omega$", desc: "对应的模拟角频率，与数字频率成正比 $\\Omega = \\omega / T$" },
          { sym: "$T$", desc: "抽样周期，只出现在分母指数 $e^{s_k T}$ 中，分子留数 $A_k$ 前绝不乘 $T$" },
          { sym: "$s_k$", desc: "模拟系统函数 $H_a(s)$ 的第 $k$ 个单极点" },
          { sym: "$A_k$", desc: "部分分式展开中对应极点 $s_k$ 的留数系数" },
          { sym: "$z^{-1}$", desc: "数字系统单位延迟算子，模拟极点 $s_k$ 映射为数字极点 $e^{s_k T}$" }
        ]
      },
      {
        label: "实操算题必套：求极点 $s_k$、留数 $A_k$ 与 $T=2$ 双线性速代",
        latex: "s_{1,2}=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a},\\quad A_k=(s-s_k)H_a(s)\\Big|_{s=s_k},\\quad T=2\\Rightarrow s=\\frac{1-z^{-1}}{1+z^{-1}}",
        useFor: "题目给出具体 $H_a(s)$ 和 $T$（如 $H_a(s)=\\frac{1}{s^2+s+1},\\ T=2$）算 $H(z)$ 时直接套用：脉冲不变法先用左两式求极点与留数（分母首项系数须先化 1，写到部分分式求和即可不通分）；双线性法用右式代换后分子分母同乘 $(1+z^{-1})^2$ 整理成 $z^{-1}$ 有理分式。",
        symbols: [
          { sym: "$a, b, c$", desc: "二次分母 $as^2+bs+c=0$ 的系数；分解部分分式前若 $a\\ne 1$（如 $2s^2+3s+1$），务必先把 $a$ 提出" },
          { sym: "$s_{1,2}$", desc: "模拟滤波器的两个极点；当 $b^2-4ac<0$ 时为共轭复根（如 $-\\frac{1}{2}\\pm\\frac{\\sqrt{3}}{2}j$），对应留数也共轭" },
          { sym: "$A_k$", desc: "单极点 $s_k$ 处的部分分式分子留数，遮盖法（乘以 $s-s_k$ 再代 $s=s_k$）一秒算出" },
          { sym: "$\\frac{1-z^{-1}}{1+z^{-1}}$", desc: "当 $T=2\\text{ s}$ 时 $\\frac{2}{T}=1$，双线性代换极度简化，同乘 $(1+z^{-1})^2$ 即可消去繁分母" }
        ]
      }
    ],
    "KP-22": [
      {
        label: "第一类线性相位偶对称条件与相位函数（第 1、3 问）",
        latex: "h(n) = h(N-1-n)\\;(0\\le n\\le N-1),\\qquad \\tau = \\frac{N-1}{2},\\qquad \\theta(\\omega) = -\\frac{N-1}{2}\\omega",
        useFor: "第 1 问验偶对称条件（本课程口径：偶对称无论 $N$ 奇偶统称第一类线性相位）；第 3 问直接代 $N$ 写出群延迟 $\\tau$ 与相位特性函数 $\\theta(\\omega)$。",
        symbols: [
          { sym: "$h(n)$", desc: "FIR 滤波器的因果有限长单位冲激响应（定义在 $0\\le n\\le N-1$）" },
          { sym: "$N$", desc: "冲激响应序列总长度（样点个数，如 $n=0,1,2,3,4$ 时 $N=5$）" },
          { sym: "$\\tau = \\frac{N-1}{2}$", desc: "偶对称中心位置，同时也是该滤波器的恒定群延迟（常数延时）" },
          { sym: "$\\theta(\\omega)$", desc: "相位特性函数，为过原点的严格直线 $-\\tau\\omega$（故称线性相位）" },
          { sym: "$\\omega$", desc: "数字角频率变量（$-\\pi \\le \\omega \\le \\pi$）" }
        ]
      },
      {
        label: "频响分解与欧拉配对公式（第 2 问求 $H_g(\\omega)$）",
        latex: "H(e^{j\\omega}) = e^{-j\\tau\\omega} H_g(\\omega),\\qquad e^{j\\alpha}+e^{-j\\alpha}=2\\cos\\alpha",
        useFor: "第 2 问求幅度特性 $H_g(\\omega)$ 时，先展开 $H(e^{j\\omega})=\\sum h(n)e^{-j\\omega n}$，提出公因式 $e^{-j\\tau\\omega}$，再把首尾对称项用欧拉公式两两凑成 $2\\cos$。",
        symbols: [
          { sym: "$H(e^{j\\omega})$", desc: "FIR 滤波器的频率响应（即 $h(n)$ 的 DTFT）" },
          { sym: "$e^{-j\\tau\\omega}$", desc: "提出来的线性相位因子，其指数部分 $-\\tau\\omega$ 即为相位函数 $\\theta(\\omega)$" },
          { sym: "$H_g(\\omega)$", desc: "实值幅度特性函数（允许取正或负，由若干 $\\cos$ 项及中心项相加组成）" },
          { sym: "$\\alpha$", desc: "提公因式后对称配对项的指数角度，通常等于 $(\\tau - n)\\omega$" }
        ]
      }
    ]
  };

  DSP._sprint50 = {
    MAX_SCORE: MAX_SCORE,
    SAFE_LINE: SAFE_LINE,
    STAGES: STAGES,
    FORMULA_GUIDES: FORMULA_GUIDES
  };
})();

// view_sprint50.js 第 2 段 — 补齐 KP-16 / KP-02 / KP-06 / KP-07 公式与符号详解
(function () {
  var DSP = (window.DSP = window.DSP || {});
  var fg = DSP._sprint50.FORMULA_GUIDES;

  fg["KP-16"] = [
    {
      label: "直接型流图读 $H(z)$（前向原号、反馈变号）",
      latex: "H(z) = \\frac{\\sum_{r=0}^{M} b_r z^{-r}}{1 - \\sum_{k=1}^{N} c_k z^{-k}}",
      useFor: "第 1 问“看直接型网络结构图写出系统函数 $H(z)$”时套用：通往右侧输出的前向系数原号放分子，回到左侧输入的反馈系数取反号放分母（本课程 IIR 只考直接型与级联型，不考并联型）。",
      symbols: [
        { sym: "$H(z) = Y(z)/X(z)$", desc: "IIR 数字滤波器的系统函数（输出 Z 变换与输入 Z 变换之比）" },
        { sym: "$b_r$", desc: "前向支路（通往右侧输出加法器）在第 $r$ 级延迟后的增益系数，直接原号写进分子" },
        { sym: "$c_k$", desc: "反馈支路（回到左侧输入加法器）在第 $k$ 级延迟后的流图增益系数，写进分母时必须变号成 $-c_k$" },
        { sym: "$z^{-1}$", desc: "单位延迟单元（流图上标有 $z^{-1}$ 的箭头，每经过 1 个延迟 1 拍）" },
        { sym: "$M, N$", desc: "分别为分子、分母中 $z^{-1}$ 的最高阶次" }
      ]
    },
    {
      label: "IIR 级联型实系数分解式",
      latex: "H(z) = A \\prod_{k=1}^{K} \\frac{b_{0k} + b_{1k}z^{-1} + b_{2k}z^{-2}}{1 + a_{1k}z^{-1} + a_{2k}z^{-2}}",
      useFor: "第 2 问“画级联型网络结构图”前，先把 $H(z)$ 分子分母因式分解为若干个实系数一阶/二阶子系统相乘，再把每一节画成直接 II 型首尾串联。",
      symbols: [
        { sym: "$A$", desc: "提出的总增益常数（若为 $1$ 则流图上不必单独画增益支路）" },
        { sym: "$K$", desc: "串联的子系统总节数（每一节是实系数一阶节或二阶节）" },
        { sym: "$b_{0k}, b_{1k}, b_{2k}$", desc: "第 $k$ 节分子系数，对应画在该节右半侧的前向支路（保持原号）" },
        { sym: "$a_{1k}, a_{2k}$", desc: "第 $k$ 节分母系数，画回左半侧反馈支路时必须取反号标为 $-a_{1k}, -a_{2k}$" }
      ]
    }
  ];

  fg["KP-02"] = [
    {
      label: "线性卷积：起点相加 + 长度公式（小学竖式算完用它验对错）",
      latex: "n_{\\text{起}}=n_{1\\text{起}}+n_{2\\text{起}},\\qquad n_{\\text{终}}=n_{1\\text{终}}+n_{2\\text{终}},\\qquad L_{\\text{线}}=N+M-1",
      useFor: "算线性卷积 $y_l(n)$ 前先用左式定出第 1 个非零数落在哪个 $n$，再用不进位小学乘法竖式算出全部数字，最后用 $N+M-1$ 检查有没有少算一位。",
      symbols: [
        { sym: "$n_{1\\text{起}}, n_{2\\text{起}}$", desc: "两个序列各自第一个非零数的位置（如 $R_4(n-2)$ 起点为 $2$，$\\{\\underline{2},3,4,5,6\\}$ 起点为 $0$）" },
        { sym: "$n_{\\text{起}}$", desc: "线性卷积结果的第一个非零数位置，直接等于两个起点相加（如 $2+0=2$）" },
        { sym: "$N, M$", desc: "两个序列各自的**非零样点个数**（如 $R_4(n-2)$ 长 $4$，$\\{2,3,4,5,6\\}$ 长 $5$）" },
        { sym: "$L_{\\text{线}}=N+M-1$", desc: "线性卷积结果一共有几个非零数（如 $4+5-1=8$ 个，从 $n=2$ 数到 $n=9$）" }
      ]
    },
    {
      label: "$L$ 点循环卷积：一刀切折回法（下标减 $L$ 叠回前面相加）",
      latex: "y_c(n) = y_l(n) + y_l(n+L) + y_l(n+2L) + \\cdots \\quad (0\\le n\\le L-1)",
      useFor: "不用死背复杂定义式！直接把刚才算好的线性卷积 $y_l(n)$ 在第 $L$ 位切一刀，把所有 $n\\ge L$ 的尾巴依次挪回 $n=0,1,\\dots$ 竖着相加即得 $L$ 点循环卷积 $y_c(n)$。",
      symbols: [
        { sym: "$y_l(n)$", desc: "已经用小学竖式算好的线性卷积结果" },
        { sym: "$L$", desc: "题目指定的循环卷积点数（如 6 点、8 点），结果只保留 $n=0\\sim L-1$ 这 $L$ 个位置" },
        { sym: "$y_l(n+L)$", desc: "超出位置 $L-1$ 的尾巴（例如 $L=8$ 时，$n=8$ 的数折回加到 $n=0$，$n=9$ 折回加到 $n=1$）" },
        { sym: "$y_c(n)$", desc: "最终求得的 $L$ 点循环卷积序列（下标 $c$ 表示 circular 循环卷积）" }
      ]
    }
  ];

  fg["KP-06"] = [
    {
      label: "DTFT 定义（三连求第 1 问）",
      latex: "X(e^{j\\omega})=\\sum_{n=-\\infty}^{\\infty}x(n)e^{-j\\omega n}",
      useFor: "求序列的离散时间傅里叶变换（DTFT）时直接套用；将 $x(n)$ 代入后凑成等比数列求和得闭式。",
      symbols: [
        { sym: "$x(n)$", desc: "题目给定的时域离散序列" },
        { sym: "$\\omega$", desc: "连续数字角频率变量（频谱以 $2\\pi$ 为周期）" },
        { sym: "$e^{-j\\omega n}$", desc: "DTFT 的复指数变换核（相当于把 Z 变换中的 $z$ 换成 $e^{j\\omega}$）" },
        { sym: "$X(e^{j\\omega})$", desc: "求得的连续频域表达式" }
      ]
    },
    {
      label: "Z 变换定义（三连求第 2 问，必写收敛域 ROC）",
      latex: "X(z)=\\sum_{n=-\\infty}^{\\infty}x(n)z^{-n},\\quad \\text{ROC: }|z|>0\\ (R_M(n))",
      useFor: "求序列 Z 变换时套用，化简为闭式后必须在末尾写明收敛域 ROC（因果有限长序列通常为 $|z|>0$）。",
      symbols: [
        { sym: "$z$", desc: "复平面变量，$z^{-n}$ 为 Z 变换核" },
        { sym: "$X(z)$", desc: "序列 $x(n)$ 的双边 Z 变换表达式" },
        { sym: "$\\text{ROC}$", desc: "收敛域（Region of Convergence），使求和级数收敛的 $|z|$ 取值范围" },
        { sym: "$R_M(n)$", desc: "长度为 $M$ 的有限长矩形序列（$0\\le n\\le M-1$），非零项有限，通常 $|z|>0$ 收敛" }
      ]
    },
    {
      label: "$N$ 点 DFT 定义（三连求第 3 问）",
      latex: "X(k)=\\sum_{n=0}^{N-1}x(n)W_N^{kn},\\quad W_N=e^{-j\\frac{2\\pi}{N}},\\quad k=0,1,\\dots,N-1",
      useFor: "求 $N$ 点 DFT 时套用；本质上就是把 DTFT 中的 $\\omega$ 替换为离散抽样点 $\\frac{2\\pi}{N}k$（或把 $z^{-1}$ 换为 $W_N^k$）。",
      symbols: [
        { sym: "$N$", desc: "DFT 的变换点数（把 $[0, 2\\pi)$ 等分为 $N$ 份）" },
        { sym: "$k$", desc: "离散频率下标，答题时必须标清范围 $k=0,1,\\dots,N-1$" },
        { sym: "$W_N = e^{-j\\frac{2\\pi}{N}}$", desc: "旋转因子，$W_N^{kn} = e^{-j\\frac{2\\pi}{N}kn}$ 为 DFT 变换核" },
        { sym: "$X(k)$", desc: "长度为 $N$ 的离散频谱序列" }
      ]
    },
    {
      label: "有限长等比数列求和（三连求通用化简工具）",
      latex: "\\sum_{n=0}^{L-1} q^n = \\frac{1 - q^L}{1 - q}\\quad (q \\neq 1)",
      useFor: "三连求化简的核心一步：把 $x(n)$ 与变换核合并成 $q^n$ 后直接套此公式（DTFT 令 $q=ae^{-j\\omega}$，ZT 令 $q=az^{-1}$，DFT 令 $q=aW_N^k$）。",
      symbols: [
        { sym: "$q$", desc: "等比数列公比（相邻两项之比；当 $q=1$ 时总和直接等于项数 $L$）" },
        { sym: "$L$", desc: "参与求和的总项数（$n$ 从 $0$ 到 $L-1$ 共 $L$ 项）" }
      ]
    }
  ];

  fg["KP-07"] = [
    {
      label: "零状态系统函数与输出 Z 变换（第 1、2 步）",
      latex: "H(z) = \\frac{Y_{zs}(z)}{X(z)} = \\frac{\\sum_{r} b_r z^{-r}}{1 + \\sum_{k} a_k z^{-k}},\\qquad Y_{zs}(z) = H(z)X(z)",
      useFor: "第 1 步对差分方程两边取 Z 变换（零状态初始条件全为 $0$）写出 $H(z)$；第 2 步乘上输入 $X(z)$ 得到输出 $Y_{zs}(z)$。",
      symbols: [
        { sym: "$H(z)$", desc: "因果 LTI 系统的系统函数" },
        { sym: "$X(z)$", desc: "题目给定输入序列 $x(n)$ 的 Z 变换" },
        { sym: "$Y_{zs}(z)$", desc: "系统零状态响应 $y_{zs}(n)$ 的 Z 变换（下标 $zs$ 表示 zero-state 零状态）" },
        { sym: "$a_k, b_r$", desc: "差分方程中输出延迟项 $y(n-k)$ 与输入延迟项 $x(n-r)$ 的常系数" }
      ]
    },
    {
      label: "常用因果 Z 变换对（第 3、4 步部分分式查表）",
      latex: "\\frac{1}{1-az^{-1}}\\leftrightarrow a^n u(n),\\quad \\frac{1}{1-z^{-1}}\\leftrightarrow u(n),\\quad 1\\leftrightarrow\\delta(n)",
      useFor: "把 $Y_{zs}(z)$ 拆成若干个一阶部分分式后，逐项对照这 3 个最常用变换对直接写出时域零状态响应 $y_{zs}(n)$。",
      symbols: [
        { sym: "$a$", desc: "一阶极点常数（例如 $\\frac{1}{1-0.5z^{-1}}$ 对应 $a=0.5$，逆变换为 $0.5^n u(n)$）" },
        { sym: "$u(n)$", desc: "单位阶跃序列（$n\\ge 0$ 为 $1$，$n<0$ 为 $0$），因果系统答案末尾必乘 $u(n)$" },
        { sym: "$\\delta(n)$", desc: "单位脉冲序列（仅 $n=0$ 时为 $1$，其余全为 $0$）" }
      ]
    },
    {
      label: "留数法求逆 Z 变换（备选求逆工具）",
      latex: "y_{zs}(n)=\\sum_{i}\\operatorname{Res}\\!\\left[Y_{zs}(z)z^{n-1},\\ z_i\\right]u(n)",
      useFor: "若 $Y_{zs}(z)$ 含重极点或部分分式不好拆，可用留数法计算各极点 $z_i$ 处的留数之和得到 $y_{zs}(n)$。",
      symbols: [
        { sym: "$y_{zs}(n)$", desc: "最终求得的时域因果零状态响应序列" },
        { sym: "$z_i$", desc: "$Y_{zs}(z)z^{n-1}$ 在收敛域内的第 $i$ 个极点" },
        { sym: "$\\operatorname{Res}[\\cdot,\\ z_i]$", desc: "在极点 $z_i$ 处的留数（单极点即 $\\lim_{z\\to z_i}(z-z_i)Y_{zs}(z)z^{n-1}$）" }
      ]
    }
  ];
})();

// view_sprint50.js 第 3 段 — 原地内嵌工具：KP-14 禁计算器手算速诀表 & KP-19 6 组合切换器
(function () {
  var DSP = (window.DSP = window.DSP || {});
  var cfg = DSP._sprint50;

  var iirState = {
    method: "双线性变换法",
    filterType: "高通",
    flipMode: false
  };

  function esc(s) { return DSP.helpers.escapeHtml(s); }
  function rt(s) { return DSP.helpers.renderRichText(s); }

  function safeMathText(text) {
    var s = String(text || "");
    if (s.indexOf("$") === -1 && /\\[a-zA-Z]+/.test(s)) {
      s = s.replace(/（([^（）]*\\[a-zA-Z]+[^（）]*)）/g, "（$$$1$$）");
    }
    return rt(s);
  }

  function renderEmbeddedHandCalc() {
    var bpData = DSP.helpers.getBigProblemsData();
    var fftTbl = bpData && bpData.fftHandCalcTable;
    var fftHtml = "";
    if (fftTbl && Array.isArray(fftTbl.headers)) {
      var ths = fftTbl.headers.map(function (h) { return "<th>" + rt(h) + "</th>"; }).join("");
      var trs = (fftTbl.rows || []).map(function (row) {
        return "<tr>" + row.map(function (c) { return '<td class="mono">' + rt(c) + "</td>"; }).join("") + "</tr>";
      }).join("");
      var tips = (fftTbl.tips || []).map(function (t) { return "<li>" + rt(t) + "</li>"; }).join("");
      fftHtml =
        '<div style="margin-bottom:12px">' +
        '<div class="table-scroll-wrap"><table class="cmp-table"><thead><tr>' + ths + "</tr></thead><tbody>" + trs + "</tbody></table></div>" +
        (tips ? '<ul class="rule-list" style="margin-top:8px">' + tips + "</ul>" : "") +
        "</div>";
    }
    var w8Rows = [
      ["$W_8^0$", "$1$", "$W_8^4 = -W_8^0$", "$-1$"],
      ["$W_8^1$", "$\\frac{\\sqrt{2}}{2}-j\\frac{\\sqrt{2}}{2}$", "$W_8^5 = -W_8^1$", "$-\\frac{\\sqrt{2}}{2}+j\\frac{\\sqrt{2}}{2}$"],
      ["$W_8^2$", "$-j$", "$W_8^6 = -W_8^2$", "$+j$"],
      ["$W_8^3$", "$-\\frac{\\sqrt{2}}{2}-j\\frac{\\sqrt{2}}{2}$", "$W_8^7 = -W_8^3$", "$\\frac{\\sqrt{2}}{2}+j\\frac{\\sqrt{2}}{2}$"]
    ].map(function (r) {
      return "<tr><td>" + r[0] + "</td><td>" + r[1] + "</td><td>" + r[2] + "</td><td>" + r[3] + "</td></tr>";
    }).join("");

    return (
      '<div class="sprint-sub-block">' +
      '<div class="kp-block-title">🧮 禁计算器手算速诀表（考场常用点数与 $W_8^r$ 速查）</div>' +
      '<div class="bp-embedded-panel sprint-embedded-handcalc" data-sprint-handcalc>' +
      fftHtml +
      '<div class="table-scroll-wrap"><table class="cmp-table"><thead><tr><th>8 点旋转因子</th><th>精确根式</th><th>对称项</th><th>精确值</th></tr></thead><tbody>' +
      w8Rows + "</tbody></table></div>" +
      "</div></div>"
    );
  }

  function renderEmbeddedIirInner() {
    var bpData = DSP.helpers.getBigProblemsData();
    var matrix = bpData && bpData.iirDesignMatrix;
    if (!matrix || !Array.isArray(matrix.combinations) || !matrix.combinations.length) return "";
    var methods = matrix.methods || ["双线性变换法", "脉冲响应不变法"];
    var types = matrix.filterTypes || ["高通", "带通", "带阻"];
    var active = matrix.combinations.filter(function (c) {
      return c.method === iirState.method && c.filterType === iirState.filterType;
    })[0] || matrix.combinations[0];
    iirState.method = active.method;
    iirState.filterType = active.filterType;

    var methodBtns = methods.map(function (m) {
      return '<button type="button" class="filter-tab' + (m === active.method ? " active" : "") + '" data-sp-iir-method="' + esc(m) + '">' + esc(m) + "</button>";
    }).join("");
    var typeBtns = types.map(function (t) {
      return '<button type="button" class="filter-tab' + (t === active.filterType ? " active" : "") + '" data-sp-iir-type="' + esc(t) + '">' + esc(t) + "</button>";
    }).join("");

    var stepCards = (active.steps || []).map(function (step) {
      var isKey = Number(step.points) >= 2;
      return (
        '<div class="iir-step-card' + (isKey ? " is-key-step" : "") + '">' +
        '<div class="iir-step-head"><span>第 ' + esc(step.no) + " 步</span>" +
        '<span class="badge ' + (isKey ? "badge-big" : "badge-normal") + '">' +
        (isKey ? "⭐ 2 分关键公式" : esc(step.points) + " 分") + "</span></div>" +
        '<div style="font-size:0.88rem">' + safeMathText(step.text) + "</div>" +
        (step.formulaLatex
          ? '<div class="iir-formula-box" data-sp-iir-flip><div data-katex-block="' + esc(step.formulaLatex) + '"></div></div>'
          : "") +
        "</div>"
      );
    }).join("");

    return (
      '<div class="sprint-iir-head">' +
      '<span class="kp-block-title" style="margin:0">🔁 IIR 6 步 6 组合交互切换器（原地背诵）</span>' +
      '<button type="button" class="btn btn-sm' + (iirState.flipMode ? " btn-primary" : "") + '" data-sp-iir-flip-mode>' +
      (iirState.flipMode ? "👁 显示全部公式" : "🧠 默写遮罩模式") + "</button>" +
      "</div>" +
      '<div class="iir-controls">' +
      '<div class="iir-switch-group"><span class="iir-switch-label">映射方法：</span>' + methodBtns + "</div>" +
      '<div class="iir-switch-group"><span class="iir-switch-label">滤波器类型：</span>' + typeBtns + "</div>" +
      "</div>" +
      (active.warningNote
        ? '<div class="sprint-iir-note"><strong>⚠️ 本组合提示：</strong>' + rt(active.warningNote) + "</div>"
        : "") +
      '<div class="iir-steps-grid">' + stepCards + "</div>"
    );
  }

  function renderEmbeddedIirTrainer() {
    var inner = renderEmbeddedIirInner();
    if (!inner) return "";
    return (
      '<div class="sprint-sub-block">' +
      '<div class="bp-embedded-panel' + (iirState.flipMode ? " iir-flip-mode" : "") + '" data-sprint-iir-trainer>' +
      inner +
      "</div></div>"
    );
  }

  function bindEmbeddedIirEvents(root) {
    if (!root) return;
    var box = root.querySelector("[data-sprint-iir-trainer]");
    if (!box) return;

    function rerenderBox() {
      box.classList.toggle("iir-flip-mode", !!iirState.flipMode);
      box.innerHTML = renderEmbeddedIirInner();
      if (DSP.math) {
        DSP.math.resetRenderedFlag(box);
        DSP.math.renderInlineIn(box);
      }
      wireHandlers();
    }

    function wireHandlers() {
      box.querySelectorAll("[data-sp-iir-method]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          iirState.method = btn.getAttribute("data-sp-iir-method");
          rerenderBox();
        });
      });
      box.querySelectorAll("[data-sp-iir-type]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          iirState.filterType = btn.getAttribute("data-sp-iir-type");
          rerenderBox();
        });
      });
      var btnMode = box.querySelector("[data-sp-iir-flip-mode]");
      if (btnMode) {
        btnMode.addEventListener("click", function () {
          iirState.flipMode = !iirState.flipMode;
          rerenderBox();
        });
      }
      box.querySelectorAll("[data-sp-iir-flip]").forEach(function (card) {
        card.addEventListener("click", function () {
          if (iirState.flipMode) card.classList.toggle("flipped");
        });
      });
    }

    wireHandlers();
  }

  cfg.renderEmbeddedHandCalc = renderEmbeddedHandCalc;
  cfg.renderEmbeddedIirTrainer = renderEmbeddedIirTrainer;
  cfg.bindEmbeddedIirEvents = bindEmbeddedIirEvents;
})();

// view_sprint50.js 第 4 段 — 极简仪表盘、公式符号详解渲染与纯净化大题卡
(function () {
  var DSP = (window.DSP = window.DSP || {});
  var cfg = DSP._sprint50;

  function esc(s) { return DSP.helpers.escapeHtml(s); }
  function rt(s) { return DSP.helpers.renderRichText(s); }

  function getQuizProgress() {
    var d = window.DSP_DATA || {};
    var qb = (d.quiz_and_exam && d.quiz_and_exam.quizBank) || [];
    var st = DSP.store.getState();
    var recs = st.quizRecords || {};
    var origTotal = 0;
    var origCorrect = 0;
    qb.forEach(function (q) {
      if (q.originType !== "generated") {
        origTotal++;
        if (recs[q.id] && recs[q.id].isCorrect) origCorrect++;
      }
    });
    return {
      origTotal: origTotal || qb.length,
      total: qb.length,
      origCorrect: origCorrect,
      wrongCount: (st.wrongIds || []).length
    };
  }

  function renderGaugeHtml(summary) {
    var score = summary.score;
    var pct = Math.min(100, Math.round((score / cfg.MAX_SCORE) * 1000) / 10);
    var safePct = Math.round((cfg.SAFE_LINE / cfg.MAX_SCORE) * 1000) / 10;
    var passed = score >= cfg.SAFE_LINE;
    var statusText = passed
      ? "🎉 已突破 50+ 安全线！"
      : "距 50+ 安全线还差 " + (cfg.SAFE_LINE - score) + " 分";

    return (
      '<section class="sprint-gauge-card' + (passed ? " is-safe" : "") + '" id="sprint-gauge">' +
      '<div class="sprint-gauge-top">' +
      '<div class="sprint-gauge-main">' +
      '<div class="sprint-score-row">' +
      '<span class="sprint-score-label">当前已锁稳保底分：</span>' +
      '<strong class="sprint-score-num mono">' + score + " 分</strong>" +
      '<span class="sprint-score-max muted">/ ' + cfg.MAX_SCORE + " 分（已完成 " + summary.doneCount + "/" + summary.totalTasks + " 项）</span>" +
      "</div>" +
      '<div class="sprint-status-msg' + (passed ? " is-safe" : "") + '">' + esc(statusText) + "</div>" +
      "</div>" +
      '<div class="sprint-gauge-aside">' +
      '<button type="button" class="btn btn-sm" id="btn-sprint-reset">↺ 重置进度</button>' +
      "</div></div>" +
      '<div class="sprint-progress-wrap" aria-label="保底分进度条">' +
      '<div class="sprint-progress-track">' +
      '<div class="sprint-progress-fill' + (passed ? " is-safe" : "") + '" style="width:' + pct + '%"></div>' +
      '<div class="sprint-safe-line" style="left:' + safePct + '%" title="50+ 安全线">' +
      '<span class="sprint-safe-tag">50+ 安全线</span>' +
      "</div></div>" +
      '<div class="sprint-progress-scale">' +
      "<span>0 分</span>" +
      '<span class="sprint-scale-safe" style="left:' + safePct + '%">50 分</span>' +
      "<span>" + cfg.MAX_SCORE + " 分</span>" +
      "</div></div></section>"
    );
  }

  function renderFormulaGuides(kpId, kp) {
    var guides = (cfg.FORMULA_GUIDES && cfg.FORMULA_GUIDES[kpId]) || [];
    if (!guides.length && kp && kp.formulas && kp.formulas.length) {
      guides = kp.formulas.map(function (f) {
        return { label: f.label || "", latex: f.latex || "", useFor: f.meaning || "", symbols: [] };
      });
    }
    if (!guides.length) return "";
    var cards = guides.map(function (g) {
      var symHtml = "";
      if (g.symbols && g.symbols.length) {
        symHtml =
          '<ul class="formula-symbols">' +
          g.symbols.map(function (item) {
            return '<li><span class="sym-token">' + rt(item.sym) + "</span>：" + rt(item.desc) + "</li>";
          }).join("") +
          "</ul>";
      }
      return (
        '<div class="formula-card">' +
        '<div class="formula-label">' + rt(g.label || "") + "</div>" +
        '<div class="formula-math" data-katex-block="' + esc(g.latex || "") + '"></div>' +
        (g.useFor ? '<div class="formula-use"><strong>干什么用：</strong>' + rt(g.useFor) + "</div>" : "") +
        symHtml +
        "</div>"
      );
    }).join("");

    return (
      '<div class="sprint-sub-block">' +
      '<div class="kp-block-title">📐 必背公式与符号详解</div>' +
      '<div class="sprint-formula-list">' + cards + "</div></div>"
    );
  }

  function renderKpInlineBody(task, kp, bp) {
    if (!kp && !bp) return '<p class="muted">考点数据加载中…</p>';
    var parts = [];
    if (kp && kp.howToSolve && kp.howToSolve.length) {
      parts.push(
        '<div class="sprint-sub-block">' +
        '<div class="kp-block-title">🪜 考场做题步骤</div>' +
        '<ol class="sprint-steps-list">' +
        kp.howToSolve.map(function (st) { return "<li>" + rt(st) + "</li>"; }).join("") +
        "</ol></div>"
      );
    }
    var formulaHtml = renderFormulaGuides(task.kpId, kp);
    if (formulaHtml) parts.push(formulaHtml);

    if (task.kpId === "KP-14") parts.push(cfg.renderEmbeddedHandCalc());
    if (task.kpId === "KP-19") parts.push(cfg.renderEmbeddedIirTrainer());
    if (task.kpId === "KP-16" && DSP.iirDrawWorkshop) parts.push(DSP.iirDrawWorkshop.render());
    if (task.kpId === "KP-02" && DSP.convWorkshop) parts.push(DSP.convWorkshop.render());

    var mainEx = bp ? (bp.examples || []) : ((kp && kp.examples) || []);
    var moreEx = bp ? (bp.moreExamples || []) : [];
    var exHtml = DSP.helpers.renderExampleList(mainEx, moreEx, "sprint-" + task.id, {
      flatAll: true,
      title: "📝 本大题全部原题"
    });
    if (exHtml) parts.push('<div class="sprint-sub-block">' + exHtml + "</div>");
    return parts.join("");
  }

  function renderSprintRecognize(bp) {
    var rec = bp && bp.recognize;
    if (!rec) return "";
    var chips = (rec.triggers || []).map(function (tr) {
      return '<span class="recognize-trigger-chip">' + rt(tr) + "</span>";
    }).join("");
    return (
      '<div class="recognize-box is-compact">' +
      '<div class="recognize-title">🎯 考场题干长什么样</div>' +
      (rec.typicalPrompt ? '<div class="recognize-prompt"><div class="recognize-text">' + rt(rec.typicalPrompt) + "</div></div>" : "") +
      (chips ? '<div class="recognize-triggers"><span class="recognize-label">🔎 3 秒认题信号词：</span><div class="recognize-chips">' + chips + "</div></div>" : "") +
      "</div>"
    );
  }

  function renderKpTaskCard(task, idx) {
    var done = DSP.store.isSprintDone(task.id);
    var kp = DSP.helpers.getKpById(task.kpId);
    var bp = DSP.helpers.getBigProblemByKpId(task.kpId);
    var totalExCount = bp
      ? (bp.examples || []).length + (bp.moreExamples || []).length
      : (kp && Array.isArray(kp.examples) ? kp.examples.length : 0);
    return (
      '<article class="sprint-card' + (done ? " is-done" : "") + '" data-sprint-card="' + esc(task.id) + '">' +
      '<div class="sprint-card-head">' +
      '<div class="sprint-card-title-wrap">' +
      '<div class="sprint-card-meta">' +
      '<span class="sprint-idx mono">#' + idx + "</span>" +
      '<span class="badge badge-big mono">' + esc(task.kpId) + "</span>" +
      '<span class="badge badge-score mono">+' + task.points + " 分</span>" +
      "</div>" +
      '<h3 class="sprint-card-title">' + rt(task.title) + "</h3>" +
      "</div>" +
      '<label class="sprint-check-btn' + (done ? " is-checked" : "") + '">' +
      '<input type="checkbox" class="sprint-check-input" data-sprint-toggle="' + esc(task.id) + '" data-sprint-kp="' + esc(task.kpId) + '"' + (done ? " checked" : "") + " />" +
      "<span>" + (done ? "✓ 已吃透 (+" + task.points + "分)" : "我已吃透 (+" + task.points + "分)") + "</span>" +
      "</label></div>" +
      renderSprintRecognize(bp) +
      '<details class="sprint-inline-study" data-sprint-inline="' + esc(task.id) + '">' +
      "<summary>📖 展开：做题步骤 + 公式符号详解 + 全部 " + totalExCount + " 道原题（答案默认遮蔽）</summary>" +
      '<div class="sprint-inline-body">' + renderKpInlineBody(task, kp, bp) + "</div>" +
      "</details></article>"
    );
  }

  cfg.getQuizProgress = getQuizProgress;
  cfg.renderGaugeHtml = renderGaugeHtml;
  cfg.renderKpTaskCard = renderKpTaskCard;
})();

// view_sprint50.js 第 5 段 — 阶段三极简实战卡、主渲染与事件绑定
(function () {
  var DSP = (window.DSP = window.DSP || {});
  var cfg = DSP._sprint50;

  function esc(s) { return DSP.helpers.escapeHtml(s); }
  function rt(s) { return DSP.helpers.renderRichText(s); }

  function renderActionTaskCard(task, idx) {
    var done = DSP.store.isSprintDone(task.id);
    var stats = DSP.store.getStats();
    var qProg = cfg.getQuizProgress();
    var liveHtml = "";
    var actionHtml = "";

    if (task.kind === "quiz") {
      liveHtml =
        '<div class="sprint-live-bar">' +
        '<span class="sprint-live-pill">原题已答对：<strong>' + qProg.origCorrect + " / " + qProg.origTotal + "</strong></span>" +
        '<span class="sprint-live-pill' + (qProg.wrongCount > 0 ? " is-warn" : " is-ok") + '">错题本：<strong>' + qProg.wrongCount + " 题</strong></span>" +
        "</div>";
      actionHtml =
        '<a class="btn btn-sm btn-primary" href="#/quiz">✏️ 去刷 ' + qProg.total + " 道考纲小题</a>" +
        (qProg.wrongCount > 0 ? '<a class="btn btn-sm" href="#/quiz?filter=wrong">🔥 清错题本 (' + qProg.wrongCount + ")</a>" : "");
    } else {
      var examText = stats.latestExamScore != null ? stats.latestExamScore + " 分" : "尚未交卷";
      liveHtml =
        '<div class="sprint-live-bar">' +
        '<span class="sprint-live-pill' + (stats.latestExamScore != null && stats.latestExamScore >= 50 ? " is-ok" : "") + '">最近模考：<strong>' + esc(examText) + "</strong></span>" +
        "</div>";
      actionHtml = '<a class="btn btn-sm btn-primary" href="#/exam">📝 去做 100 分模拟卷</a>';
    }

    return (
      '<article class="sprint-card' + (done ? " is-done" : "") + '" data-sprint-card="' + esc(task.id) + '">' +
      '<div class="sprint-card-head">' +
      '<div class="sprint-card-title-wrap">' +
      '<div class="sprint-card-meta">' +
      '<span class="sprint-idx mono">#' + idx + "</span>" +
      '<span class="badge badge-score mono">+' + task.points + " 分</span>" +
      "</div>" +
      '<h3 class="sprint-card-title">' + rt(task.title) + "</h3>" +
      "</div>" +
      '<label class="sprint-check-btn' + (done ? " is-checked" : "") + '">' +
      '<input type="checkbox" class="sprint-check-input" data-sprint-toggle="' + esc(task.id) + '"' + (done ? " checked" : "") + " />" +
      "<span>" + (done ? "✓ 已完成 (+" + task.points + "分)" : "我已完成 (+" + task.points + "分)") + "</span>" +
      "</label></div>" +
      liveHtml +
      '<div class="sprint-card-actions">' + actionHtml + "</div>" +
      "</article>"
    );
  }

  function render(container) {
    var summary = DSP.store.getSprint50Score();
    var html = [cfg.renderGaugeHtml(summary)];

    var globalIdx = 0;
    cfg.STAGES.forEach(function (stage) {
      html.push(
        '<section class="sprint-stage" id="' + esc(stage.id) + '">' +
        '<div class="sprint-stage-head">' +
        '<div class="sprint-stage-title-wrap">' +
        '<span class="sprint-stage-badge">' + esc(stage.badge) + "</span>" +
        '<h2 class="sprint-stage-title">' + esc(stage.title) + "</h2>" +
        "</div>" +
        '<span class="sprint-stage-meta">' + esc(stage.meta) + "</span>" +
        "</div>" +
        '<div class="sprint-card-list">'
      );
      stage.tasks.forEach(function (task) {
        globalIdx++;
        if (task.kind === "kp") html.push(cfg.renderKpTaskCard(task, globalIdx));
        else html.push(renderActionTaskCard(task, globalIdx));
      });
      html.push("</div></section>");
    });

    container.innerHTML = html.join("");

    // 首屏仅渲染卡片标题与认题卡中的公式，折叠区内按需渲染
    if (DSP.math) {
      container.querySelectorAll(".sprint-card-title, .recognize-box").forEach(function (el) {
        DSP.math.resetRenderedFlag(el);
        DSP.math.renderInlineIn(el);
      });
    }

    // 直接绑定全页例题遮蔽事件与内嵌 KP-19 切换器事件（纯监听，零卡顿）
    if (DSP.helpers && DSP.helpers.bindExampleEvents) {
      DSP.helpers.bindExampleEvents(container);
    }
    cfg.bindEmbeddedIirEvents(container);
    if (DSP.iirDrawWorkshop && DSP.iirDrawWorkshop.bind) {
      DSP.iirDrawWorkshop.bind(container);
    }
    if (DSP.convWorkshop && DSP.convWorkshop.bind) {
      DSP.convWorkshop.bind(container);
    }

    // 展开大题学习区时，首次按需渲染区内公式
    container.querySelectorAll("details.sprint-inline-study").forEach(function (det) {
      var mathDone = false;
      det.addEventListener("toggle", function () {
        if (!det.open || mathDone) return;
        mathDone = true;
        if (DSP.math) {
          DSP.math.resetRenderedFlag(det);
          DSP.math.renderInlineIn(det);
        }
      });
    });

    // 绑定勾选框，实时刷新顶部保底分仪表盘
    container.querySelectorAll("[data-sprint-toggle]").forEach(function (chk) {
      chk.addEventListener("change", function () {
        var taskId = chk.getAttribute("data-sprint-toggle");
        var kpId = chk.getAttribute("data-sprint-kp") || "";
        var checked = DSP.store.toggleSprintTask(taskId, kpId);
        var card = chk.closest("[data-sprint-card]");
        var lbl = chk.closest(".sprint-check-btn");
        if (card) card.classList.toggle("is-done", checked);
        if (lbl) {
          lbl.classList.toggle("is-checked", checked);
          var span = lbl.querySelector("span");
          if (span) {
            var m = span.textContent.match(/\(\+\d+分\)/);
            var ptsStr = m ? m[0] : "";
            var prefix = kpId ? (checked ? "✓ 已吃透 " : "我已吃透 ") : (checked ? "✓ 已完成 " : "我已完成 ");
            span.textContent = prefix + ptsStr;
          }
        }
        var oldGauge = container.querySelector("#sprint-gauge");
        if (oldGauge) {
          var nextSummary = DSP.store.getSprint50Score();
          var tmp = document.createElement("div");
          tmp.innerHTML = cfg.renderGaugeHtml(nextSummary);
          oldGauge.parentNode.replaceChild(tmp.firstChild, oldGauge);
          bindResetBtn(container);
          if (checked && nextSummary.score >= cfg.SAFE_LINE) {
            DSP.helpers.showToast("🎉 已锁稳 " + nextSummary.score + " 分，突破 50+ 安全线！");
          }
        }
      });
    });

    bindResetBtn(container);
  }

  function bindResetBtn(container) {
    var btn = container.querySelector("#btn-sprint-reset");
    if (!btn) return;
    btn.addEventListener("click", function () {
      if (typeof window.confirm === "function" && !window.confirm("确认重置「必得 50+」的冲刺勾选进度吗？")) {
        return;
      }
      DSP.store.resetSprint50();
      render(container);
      DSP.helpers.showToast("已重置必得 50+ 冲刺进度");
    });
  }

  DSP.views.sprint50 = { render: render };
})();
