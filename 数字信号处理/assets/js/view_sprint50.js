/**
 * view_sprint50.js — 视图：必得 50+ 极速通关模式（路由 #/sprint50）
 * 极简零跳转版：顶部保底分仪表盘 + 7 大题卡（认题 + 原地步骤/公式符号详解/内嵌工具/可遮蔽原题）+ 阶段三实战卡
 * 挂载于 window.DSP.views.sprint50
 */
(function () {
  var DSP = (window.DSP = window.DSP || {});
  DSP.views = DSP.views || {};

  var MAX_SCORE = 90;
  var SAFE_LINE = 50;

  var STAGES = [
    {
      id: "stage-1",
      badge: "阶段一 · 优先拿下",
      title: "4 道零门槛纯模板大题",
      meta: "共 36 分",
      tasks: [
        {
          id: "S1-KP14", kind: "kp", kpId: "KP-14", title: "FFT 运算量计算（直接 DFT vs 基-2 FFT）", points: 10,
          pointsList: [
            "$N=2^M$ 点直接计算 DFT：复乘 $N^2$ 次、复加 $N(N-1)$ 次。",
            "基-2 FFT：复乘 $\\frac{N}{2}\\log_2 N$ 次、复加 $N\\log_2 N$ 次，蝶形共 $\\log_2 N$ 级，旋转因子总数 $\\frac{N}{2}$ 个。",
            "考场禁带计算器，必须代入试卷给定具体 $N$ 算出最终数值，不能只留字母通式。"
          ]
        },
        {
          id: "S1-KP19", kind: "kp", kpId: "KP-19", title: "IIR 滤波器设计（6 步简答 + $H_a(s)\\to H(z)$ 两种转换计算）", points: 8,
          pointsList: [
            "标准 6 步简答（8 分）：定指标 $\\to$ 频率映射（预畸变）$\\to$ 归一化低通原型 $\\to$ 选型求 $G(p)$ $\\to$ 去归一化得 $H_a(s)$ $\\to$ $s\\to z$ 变换得 $H(z)$（第 2、6 步公式各 2 分）。",
            "双线性变换法：$\\Omega=\\frac{2}{T}\\tan(\\frac{\\omega}{2})$，$s=\\frac{2}{T}\\frac{1-z^{-1}}{1+z^{-1}}$（无混叠，全类型适用）。",
            "脉冲响应不变法：$\\Omega=\\frac{\\omega}{T}$，$\\frac{A_k}{s-s_k}\\to\\frac{A_k}{1-e^{s_k T}z^{-1}}$（本课程口径前端不乘 $T$，写到部分分式求和即止）。"
          ]
        },
        {
          id: "S1-KP22", kind: "kp", kpId: "KP-22", title: "第一类线性相位 FIR（偶对称证明与频率响应）", points: 10,
          pointsList: [
            "偶对称条件 $h(n)=h(N-1-n)\\ (0\\le n\\le N-1)$，本课程口径下偶对称（无论 $N$ 奇偶）统称第一类线性相位 FIR，第二类（奇对称）不考。",
            "频响分解 $H(e^{j\\omega})=e^{-j\\tau\\omega}H_g(\\omega)$，群延迟 $\\tau=\\frac{N-1}{2}$，相位特性 $\\theta(\\omega)=-\\frac{N-1}{2}\\omega$，幅频 $H_g(\\omega)$ 用 $e^{j\\alpha}+e^{-j\\alpha}=2\\cos\\alpha$ 化简。",
            "卷面只答前 3 问（求 $h(n)$、判线性相位及类型、求 $H_g(\\omega)$ 与 $\\theta(\\omega)$），不答第 4 问特点说明。"
          ]
        },
        {
          id: "S1-KP16", kind: "kp", kpId: "KP-16", title: "IIR 直接型读图与级联型画图", points: 8,
          pointsList: [
            "直接型读 $H(z)$：通往右侧输出的前向支路系数原号放分子，回到左侧输入的反馈支路系数**取反号**放分母。",
            "级联型结构：将 $H(z)$ 分子分母分解为若干实系数一阶/二阶节相乘，每节画为直接 II 型首尾串联（本课程不考并联型）。"
          ]
        }
      ]
    },
    {
      id: "stage-2",
      badge: "阶段二 · 稳冲 60+",
      title: "3 道机械步骤计算大题",
      meta: "共 24 分",
      tasks: [
        {
          id: "S2-KP02", kind: "kp", kpId: "KP-02", title: "线性卷积 + 循环卷积与离散波形作图", points: 10,
          pointsList: [
            "线性卷积 $y_l(n)=\\sum_m x_1(m)x_2(n-m)$，总长度 $L_1+L_2-1$，可用翻转平移表格法计算。",
            "$L$ 点循环卷积 $y_c(n)=x_1(n)\\circledast_L x_2(n)$：两序列先补零至长度 $L$，可用循环矩阵法（第 1 行为 $x_1(n)$ 循环翻转，逐行循环右移）乘 $x_2$ 列向量求得。",
            "题目明确要求画波形，必须绘制离散火柴杆波形图并标清坐标。"
          ]
        },
        {
          id: "S2-KP06", kind: "kp", kpId: "KP-06", title: "同题三连求：DTFT / Z 变换 / DFT", points: 8,
          pointsList: [
            "三大变换关系：求出 DTFT $X(e^{j\\omega})$ 后，将 $e^{-j\\omega}\\to z^{-1}$ 得 Z 变换，将 $\\omega\\to\\frac{2\\pi}{N}k$ 得 $N$ 点 DFT。",
            "等比求和**停在指数分式即可，不强制化简到 $\\sin$**（括号补写分母为 $0$ 处的特值）。",
            "Z 变换必写收敛域 ROC（如 $R_M(n)$ 为 $|z|>0$）；$N$ 点 DFT 必代具体数字 $N$ 并写明 $k=0,1,\\dots,N-1$。"
          ]
        },
        {
          id: "S2-KP07", kind: "kp", kpId: "KP-07", title: "Z 变换求因果系统零状态响应 $y_{zs}(n)$", points: 6,
          pointsList: [
            "本次期末仅考零状态响应（初始条件全为 $0$），由时移性质 $y(n-k)\\leftrightarrow z^{-k}Y_{zs}(z)$ 做 Z 正变换解出 $Y_{zs}(z)$ 并化为正幂 $z$。",
            "用留数法求 Z 反变换：构造 $F(z)=Y_{zs}(z)z^{n-1}$，对围线内各单极点求留数相加，结果末尾必乘因果阶跃 $u(n)$。"
          ]
        }
      ]
    },
    {
      id: "stage-3",
      badge: "阶段三 · 简单送分小题",
      title: "从各章（chap）挑出的 9 个最简单小题",
      meta: "每题 2 分 · 共 18 分",
      tasks: [
        {
          id: "S3-KP10", kind: "easy_kp", kpId: "KP-10", chap: "Chap-2", examType: "填空题", points: 2,
          title: "由 $H(z)$ 写出系统频率特性 $H(e^{j\\omega})$",
          pointsList: [
            "频率特性 $H(e^{j\\omega})$ 是系统函数 $H(z)$ 在单位圆 $|z|=1$ 上的取值。",
            "当 $H(z)$ 的收敛域包含单位圆（如因果稳定系统）时，直接令 $z=e^{j\\omega}$（即 $z^{-k}\\to e^{-jk\\omega}$）即得 $H(e^{j\\omega})$。"
          ]
        },
        {
          id: "S3-KP09", kind: "easy_kp", kpId: "KP-09", chap: "Chap-2", examType: "填空题", points: 2,
          title: "由差分方程直接写出系统函数 $H(z)$",
          pointsList: [
            "系统函数定义为 $H(z)=\\dfrac{Y(z)}{X(z)}$。",
            "将所有 $y(n-k)$ 项移至等号左侧（移项变号）、$x(n-r)$ 项留在右侧后，分子为 $x$ 项系数多项式，分母为 $y$ 项系数多项式，延时 $k$ 拍对应 $z^{-k}$。"
          ]
        },
        {
          id: "S3-KP17", kind: "easy_kp", kpId: "KP-17", chap: "Chap-5", examType: "填空题", points: 2,
          title: "由 FIR 直接型框图写单位脉冲响应 $h(n)$",
          pointsList: [
            "FIR 直接型系统函数 $H(z)=\\sum_{k=0}^{N-1}h(k)z^{-k}$，从输入端起第 $k$ 级延时后向下引出的支路增益即为 $h(k)$。",
            "画有支路但未标数值时默认增益为 $1$，无向下支路的延时节点对应 $h(k)=0$；集合写法中在 $h(0)$ 下加下划线。"
          ]
        },
        {
          id: "S3-KP05", kind: "easy_kp", kpId: "KP-05", chap: "Chap-1", examType: "填空题", points: 2,
          title: "利用 $\\delta(n-n_0)$ 卷积性质求零状态响应",
          pointsList: [
            "离散 LTI 系统的零状态响应为 $y(n)=x(n)*h(n)=\\sum_{m=-\\infty}^{\\infty}x(m)h(n-m)$。",
            "单位脉冲卷积性质：$x(n)*\\delta(n)=x(n)$，$x(n)*\\delta(n-n_0)=x(n-n_0)$（表达式中所有 $n$ 含 $u(n)$ 同步替换为 $n-n_0$）；级联等效 $h_1*h_2$，并联等效 $h_1+h_2$。"
          ]
        },
        {
          id: "S3-KP04", kind: "easy_kp", kpId: "KP-04", chap: "Chap-1", examType: "判断题", points: 2,
          title: "序列周期性的判断（`chap1-1`）",
          pointsList: [
            "序列 $\\cos(\\omega_0 n)$、$\\sin(\\omega_0 n)$、$e^{j\\omega_0 n}$ 为周期序列的充要条件是 $\\dfrac{\\omega_0}{2\\pi}=\\dfrac{k}{N}$ 为有理数（即 $\\omega_0$ 须为 $\\pi$ 的有理数倍）。",
            "将 $\\dfrac{2\\pi}{\\omega_0}$ 化为最简分数 $\\dfrac{N}{k}$ 时，分子 $N$ 为最小正周期；若 $\\omega_0$ 不含 $\\pi$ 则为非周期序列。"
          ]
        },
        {
          id: "S3-KP11", kind: "easy_kp", kpId: "KP-11", chap: "Chap-2", examType: "判断题", points: 2,
          title: "系统 $H(z)$ 因果性与稳定性条件（`chap2-5`）",
          pointsList: [
            "**因果性充要条件**：时域 $h(n)=0\\ (n<0)$；Z 域 $H(z)$ 的收敛域为包含 $\\infty$ 的**圆外域** $|z|>R_{\\max}$。",
            "**稳定性充要条件**：时域绝对可和 $\\sum_{n=-\\infty}^{\\infty}|h(n)|<\\infty$；Z 域 $H(z)$ 的收敛域**包含单位圆** $|z|=1$。",
            "**因果且稳定充要条件**：$H(z)$ 的**全部极点严格位于单位圆内**（$|p_i|<1$），与零点位置无关。"
          ]
        },
        {
          id: "S3-KP12", kind: "easy_kp", kpId: "KP-12", chap: "Chap-3", examType: "选择题", points: 2,
          title: "DFT 变换的特点（`chap3-1`）",
          pointsList: [
            "DFT 是**时域离散有限长 $\\leftrightarrow$ 频域离散有限长**的线性变换，仅具有**隐含周期 $N$**（本身不是周期为 $N$ 的周期序列）。",
            "$N$ 点 DFT 是 DTFT 在 $[0,2\\pi)$ 一个周期内的 $N$ 点等间隔采样，也是 Z 变换在单位圆 $|z|=1$ 上的 $N$ 点等间隔采样。"
          ]
        },
        {
          id: "S3-KP23", kind: "easy_kp", kpId: "KP-23", chap: "Chap-7", examType: "选择题", points: 2,
          title: "窗函数设计法的特点（`chap7-2`）",
          pointsList: [
            "窗函数法属于**时域设计法**，本质是用窗函数 $w(n)$ 对理想冲激响应 $h_d(n)$ 加窗截断。",
            "增大窗长（阶数）$N$ 仅使主瓣变窄、**过渡带变窄**，不会减小由窗型决定的通/阻带波纹；产生吉布斯效应的本质原因是**窗函数频谱存在旁瓣**。"
          ]
        },
        {
          id: "S3-KP24", kind: "easy_kp", kpId: "KP-24", chap: "Chap-7", examType: "选择题", points: 2,
          title: "FIR 滤波器与 IIR 滤波器的比较（`chap7-2`）",
          pointsList: [
            "相同幅频指标下，**FIR 滤波器的阶数远高于 IIR 滤波器**。",
            "FIR 可实现严格线性相位、无反馈极点故**总是稳定**，适合复杂幅频特性；IIR 可借模拟原型设计，适合片段常数选频且对计算工具要求较低。"
          ]
        }
      ]
    },
    {
      id: "stage-4",
      badge: "阶段四 · 全量兜底",
      title: "刷完考纲小题 + 100 分模拟卷",
      meta: "共 12 分",
      tasks: [
        { id: "S3-QUIZ", kind: "quiz", title: "去刷 46 道考纲精选小题并清空错题本", points: 6 },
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
      label: "线性卷积（老师课上：翻转平移表格法）",
      latex: "y_l(n) = x_1(n)*x_2(n) = \\sum_{m=-\\infty}^{\\infty} x_1(m)\\,x_2(n-m)",
      useFor: "考场画表格：$x_1(m)$ 固定不动，$x_2(m)$ 先翻转成 $x_2(-m)$，再往右平移 $n$ 格成 $x_2(-m+n)$，每平移 1 格找与 $x_1(m)$ 的交集对应相乘再相加即得 $y_l(n)$。",
      symbols: [
        { sym: "$m$", desc: "表格第一行的横轴序号（求和变量）" },
        { sym: "$x_1(m)$", desc: "第 1 个序列，始终固定在原位置不动" },
        { sym: "$x_2(-m)$", desc: "把 $x_2(m)$ 关于 $m=0$ 左右翻转（相当于 $n=0$ 还没平移）" },
        { sym: "$x_2(n-m)$", desc: "把 $x_2(-m)$ 整体向右平移 $n$ 格（$n<0$ 向左移），与 $x_1(m)$ 重合项相乘相加即得 $y_l(n)$" }
      ]
    },
    {
      label: "$L$ 点循环卷积（老师 `考点(2)` 原图：循环矩阵法）",
      latex: "y_c(n) = x_1(n)\\circledast_L x_2(n) = \\mathbf{X}_1\\,\\mathbf{x}_2",
      useFor: "老师明确说明定义式 $\\left[\\sum_{m=0}^{L-1}x_1(m)x_2((n-m))_L\\right]R_L(n)$ 不强制背、认识符号 $\\circledast$ 即可！直接补零到长度 $L$ 后写成 $L\\times L$ 循环方阵乘列向量算出结果。",
      symbols: [
        { sym: "$L$", desc: "题目指定的循环卷积长度（如 $L=8$ 或 $6$），两序列后边均先补 $0$ 凑满 $L$ 位" },
        { sym: "$\\mathbf{X}_1$ 第 1 行", desc: "$x_1(n)$ 的**循环翻转**：第 1 个数不动，后面 $L-1$ 个数首尾倒序" },
        { sym: "$\\mathbf{X}_1$ 第 2~$L$ 行", desc: "每一行都是上一行**整体循环右移 1 位**（最右边挤出去的数放回最左边）" },
        { sym: "$\\mathbf{x}_2$", desc: "补零到 $L$ 位后的 $x_2(n)$ 竖着写成列向量，方阵逐行与它对应相乘相加即得 $y_c(n)$" }
      ]
    }
  ];

  fg["KP-06"] = [
    {
      label: "第 1 步 · 三大变换定义式（会算 1 个，另外 2 个 5 秒换元秒出）",
      latex: "X(e^{j\\omega})=\\sum_{n=-\\infty}^{\\infty}x(n)e^{-j\\omega n},\\quad X(z)=\\sum_{n=-\\infty}^{\\infty}x(n)z^{-n},\\quad X(k)=\\sum_{n=0}^{N-1}x(n)W_N^{kn}",
      useFor: "同题三连求的核心捷径：先算出 DTFT $X(e^{j\\omega})$，然后把 $e^{-j\\omega}$ 换成 $z^{-1}$ 直接得 **Z 变换**（必补 ROC），再把 $\\omega$ 换成 $\\frac{2\\pi}{N}k$ 直接得 **$N$ 点 DFT**（必代具体数字 $N$ 并写 $k=0,1,\\dots,N-1$）。",
      symbols: [
        { sym: "$\\omega$", desc: "DTFT 的连续数字角频率；换成 $\\frac{2\\pi}{N}k$ 即变成 $N$ 点 DFT（频域等间隔采样）" },
        { sym: "$z^{-1}$", desc: "Z 变换算子；把 DTFT 中的 $e^{-j\\omega}$ 换成 $z^{-1}$ 即得 $X(z)$" },
        { sym: "$W_N = e^{-j\\frac{2\\pi}{N}}$", desc: "$N$ 点 DFT 旋转因子（如 $N=8$ 时 $W_8=e^{-j\\frac{\\pi}{4}}$，$N=10$ 时 $W_{10}=e^{-j\\frac{\\pi}{5}}$），试卷给什么 $N$ 就代什么数" }
      ]
    },
    {
      label: "第 2 步 · 考场唯二求和武器（停在指数分式即满分，不强制化 $\\sin$！）",
      latex: "\\sum_{n=0}^{L-1} q^n = \\frac{1 - q^L}{1 - q}\\quad (\\text{有限长 }L\\text{ 项}),\\qquad \\sum_{n=0}^{\\infty} q^n = \\frac{1}{1 - q}\\quad (|q|<1\\text{ 无穷项})",
      useFor: "核实老师录音原话：**不要求硬凑 $\\sin/\\sin$**，用等比求和停在指数分式（如 $\\frac{1-e^{-j4\\omega}}{1-e^{-j\\omega}}$）并顺手补一句分母为 $0$ 时的值即可稳拿满分，避免硬凑半角算错指数反扣分！若遇单个冲激 $\\delta(n-n_0)$，不用求和，直接把 $n=n_0$ 代进核函数筛出这一项。",
      symbols: [
        { sym: "$q$", desc: "等比公比：对 $R_L(n)$，DTFT 取 $q=e^{-j\\omega}$、ZT 取 $q=z^{-1}$、DFT 取 $q=W_N^k=e^{-j\\frac{2\\pi}{N}k}$；对 $a^n u(n)$，取 $q=ae^{-j\\omega}$" },
        { sym: "$L$", desc: "非零项总个数（如 $R_4(n)$ 为 $n=0\\sim 3$ 共 $L=4$ 项；$R_6(n)$ 共 $L=6$ 项）" },
        { sym: "首项与特值", desc: "若序列从 $n_0$ 起（如 $R_4(n-2)$），分子多乘首项 $q^{n_0}$；当分母 $1-q=0$（即 $\\omega=2m\\pi$ 或 $k=0$）时回原和直接写 $L$" }
      ]
    },
    {
      label: "第 3 步 · 老师反复强调的 2 个必保分尾巴（ROC 速查 + DFT 具体 $k$ 范围）",
      latex: "\\text{ROC: }|z|>0\\ (R_M(n)\\text{ 或 }\\delta(n-n_0)),\\quad |z|>|a|\\ (a^n u(n)),\\qquad k=0,1,\\dots,N-1",
      useFor: "录音反复点名**最容易白丢分的两处**：写完 $X(z)$ 必须紧跟收敛域 ROC；写完 $X(k)$ 必须把具体数字 $N$ 代入并写出 $k=0,1,\\dots,N-1$（绝不能留字母 $N$）。",
      symbols: [
        { sym: "仅 $n=0$ 项", desc: "如 $\\delta(n)\\leftrightarrow 1$，无正幂也无负幂，ROC 为**全 $z$ 平面**" },
        { sym: "有限长 $n\\ge 0$ 项", desc: "如 $R_M(n),\\ R_M(n-n_0),\\ \\delta(n-3),\\ a^n R_M(n)$（只含负幂 $z^{-n}$），只在 $z=0$ 发散，ROC 写 **$|z|>0$**" },
        { sym: "有限长双边项", desc: "同时含 $n<0$（正幂 $z^k$）与 $n>0$（负幂 $z^{-k}$）时，在 $0$ 和 $\\infty$ 均发散，ROC 写 **$0<|z|<\\infty$**" },
        { sym: "无限长 $a^n u(n)$", desc: "需要 $|az^{-1}|<1$ 才收敛，故 ROC 写 **$|z|>|a|$**" },
        { sym: "具体 $k$ 范围", desc: "如 8 点 DFT 必须写 $k=0,1,\\dots,7$，10 点写 $k=0,1,\\dots,9$，16 点写 $k=0,1,\\dots,15$" }
      ]
    }
  ];

  fg["KP-07"] = [
    {
      label: "第 1 步 · 零状态差分方程取 Z 变换并化正幂 $z$",
      latex: "y(n-k)\\leftrightarrow z^{-k}Y_{zs}(z),\\quad \\delta(n)\\leftrightarrow 1,\\quad u(n)\\leftrightarrow\\frac{1}{1-z^{-1}},\\quad a^n u(n)\\leftrightarrow\\frac{1}{1-az^{-1}}",
      useFor: "今年期末老师明确降难**只考零状态**（初始条件全为 $0$，绝无初值附加项）：直接把所有 $y(n-k)$ 换成 $z^{-k}Y_{zs}(z)$，代入输入 $X(z)$ 解出 $Y_{zs}(z)$，再**分子分母同乘 $z$ 的最高次幂化成正幂 $z$** 并因式分解分母求出全部极点 $z_i$。",
      symbols: [
        { sym: "$y(n-k)\\to z^{-k}Y_{zs}(z)$", desc: "延迟 $k$ 拍就乘 $z^{-k}$（如 $y(n-1)\\to z^{-1}Y_{zs}(z)$，$y(n-2)\\to z^{-2}Y_{zs}(z)$），零状态无附加项" },
        { sym: "化正幂 $z$", desc: "用留数法前必做：分子分母同乘 $z^M$（如 $z^2$），消掉 $z^{-1}, z^{-2}$ 并将分母拆成 $(z-z_1)(z-z_2)$" },
        { sym: "因果 $\\text{ROC}$", desc: "因果（右边）系统的收敛域永远在**最大极点模值的圆外**，即 $|z|>\\max|z_i|$" }
      ]
    },
    {
      label: "第 2 步 · 留数法核心公式（老师课上主推）",
      latex: "y_{zs}(n)=\\left[\\sum_{i}\\operatorname{Res}\\big(Y_{zs}(z)z^{n-1},\\,z_i\\big)\\right]u(n),\\quad \\operatorname{Res}\\big(F(z),\\,z_i\\big)=(z-z_i)F(z)\\Big|_{z=z_i}",
      useFor: "把正幂 $Y_{zs}(z)$ 乘上 $z^{n-1}$ 构造 $F(z)=Y_{zs}(z)z^{n-1}$；对每个单极点 $z_i$ **遮住分母 $(z-z_i)$ 并代入 $z=z_i$** 算出留数，全部相加并在末尾乘 $u(n)$ 即直接出答案！（附：反变换练手题若遇环状域 $R_1<|z|<R_2$，$n\\ge 0$ 取**围线内**极点正留数，$n\\le -1$ 取**围线外**极点负留数。）",
      symbols: [
        { sym: "$z^{n-1}$", desc: "留数法必乘因子（**千万别误写成 $z^n$**！如 $\\frac{z^2}{(z-0.5)(z-0.3)}\\cdot z^{n-1}=\\frac{z^{n+1}}{(z-0.5)(z-0.3)}$）" },
        { sym: "$\\operatorname{Res}(F,\\,z_i)$", desc: "单极点 $z_i$ 处的留数：用手遮住分母里的 $(z-z_i)$，把剩下式子中的所有 $z$ 替换成 $z_i$ 算出即可" },
        { sym: "$u(n)$", desc: "因果响应在 $n<0$ 恒为 $0$，结果末尾**必须乘 $u(n)$**，漏写扣分" }
      ]
    },
    {
      label: "第 3 步 · 考场 10 秒递推防错验算（稳保 1 分不丢）",
      latex: "y_{zs}(0),\\ y_{zs}(1)\\text{（原差分方程零状态递推）}\\equiv y_{zs}(0),\\ y_{zs}(1)\\text{（留数法结果代入）}",
      useFor: "算完答案花 10 秒在草稿纸上从原差分方程（令 $y(-1)=y(-2)=0$）递推算出 $y_{zs}(0)$ 和 $y_{zs}(1)$，再把 $n=0, 1$ 代进自己算出的公式核对，前两拍完全一致就稳拿满分！",
      symbols: [
        { sym: "核对 $n=0$", desc: "把 $n=0$ 代入原方程（初值全 $0$）和最终公式，立刻检查是否漏系数或正负号写反" },
        { sym: "核对 $n=1$", desc: "把 $n=1$ 代入原方程和最终公式，立刻验证两个极点留数的系数与底数完全算对" },
        { sym: "避坑检查", desc: "三查：① 没多加初值附加项；② 乘的是 $z^{n-1}$；③ 末尾写了 $u(n)$" }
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
        return { label: f.label || "", latex: f.latex || "", useFor: f.meaning || f.note || "", symbols: [] };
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
    var formulaHtml = renderFormulaGuides(task.kpId, kp);
    if (formulaHtml) parts.push(formulaHtml);

    if (task.kpId === "KP-14") parts.push(cfg.renderEmbeddedHandCalc());
    if (task.kpId === "KP-19") parts.push(cfg.renderEmbeddedIirTrainer());
    if (task.kpId === "KP-16" && DSP.iirDrawWorkshop) parts.push(DSP.iirDrawWorkshop.render());

    var mainEx = bp ? (bp.examples || []) : ((kp && kp.examples) || []);
    var moreEx = bp ? (bp.moreExamples || []) : [];
    var exHtml = DSP.helpers.renderExampleList(mainEx, moreEx, "sprint-" + task.id, {
      flatAll: true,
      title: "📝 本大题全部原题"
    });
    if (exHtml) parts.push('<div class="sprint-sub-block">' + exHtml + "</div>");
    return parts.join("");
  }

  function renderSprintRecognize(bp, task) {
    var rec = bp && bp.recognize;
    var ptsList = task && Array.isArray(task.pointsList) ? task.pointsList : [];
    var ptsHtml = ptsList.length
      ? '<div class="recognize-title" style="margin-top:8px">📌 核心知识点</div>' +
        '<ul class="rule-list" style="margin:6px 0 0">' +
        ptsList.map(function (p) { return "<li>" + rt(p) + "</li>"; }).join("") +
        "</ul>"
      : "";
    if ((!rec || !rec.typicalPrompt) && !ptsHtml) return "";
    return (
      '<div class="recognize-box is-compact">' +
      (rec && rec.typicalPrompt
        ? '<div class="recognize-title">🎯 考场题干长什么样</div><div class="recognize-prompt"><div class="recognize-text">' + rt(rec.typicalPrompt) + "</div></div>"
        : "") +
      ptsHtml +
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
      renderSprintRecognize(bp, task) +
      '<details class="sprint-inline-study" data-sprint-inline="' + esc(task.id) + '">' +
      "<summary>📖 展开：核心公式 + 全部 " + totalExCount + " 道原题（答案默认遮蔽）</summary>" +
      '<div class="sprint-inline-body">' + renderKpInlineBody(task, kp, bp) + "</div>" +
      "</details></article>"
    );
  }

  function renderEasyKpInlineBody(task, kp) {
    if (!kp) return '<p class="muted">考点数据加载中…</p>';
    var parts = [];
    var formulaHtml = renderFormulaGuides(task.kpId, kp);
    if (formulaHtml) parts.push(formulaHtml);

    var mainEx = kp.examples || [];
    var moreEx = kp.moreExamples || [];
    var exHtml = DSP.helpers.renderExampleList(mainEx, moreEx, "sprint-" + task.id, {
      flatAll: true,
      title: "📝 本考点全部原题"
    });
    if (exHtml) parts.push('<div class="sprint-sub-block">' + exHtml + "</div>");
    return parts.join("");
  }

  function renderEasyKpTaskCard(task, idx) {
    var done = DSP.store.isSprintDone(task.id);
    var kp = DSP.helpers.getKpById(task.kpId);
    var totalExCount = kp
      ? (kp.examples || []).length + (kp.moreExamples || []).length
      : 0;
    var ptsList = Array.isArray(task.pointsList) ? task.pointsList : [];
    var ptsHtml = ptsList.length
      ? '<ul class="rule-list" style="margin:6px 0 0">' +
        ptsList.map(function (p) { return "<li>" + rt(p) + "</li>"; }).join("") +
        "</ul>"
      : "";
    return (
      '<article class="sprint-card' + (done ? " is-done" : "") + '" data-sprint-card="' + esc(task.id) + '">' +
      '<div class="sprint-card-head">' +
      '<div class="sprint-card-title-wrap">' +
      '<div class="sprint-card-meta">' +
      '<span class="sprint-idx mono">#' + idx + "</span>" +
      '<span class="badge badge-normal mono">' + esc(task.chap || "") + "</span>" +
      '<span class="badge badge-normal">' + esc(task.examType || "小题") + "</span>" +
      '<span class="badge badge-score mono">+' + task.points + " 分</span>" +
      "</div>" +
      '<h3 class="sprint-card-title">' + rt(task.title) + "</h3>" +
      "</div>" +
      '<label class="sprint-check-btn' + (done ? " is-checked" : "") + '">' +
      '<input type="checkbox" class="sprint-check-input" data-sprint-toggle="' + esc(task.id) + '" data-sprint-kp="' + esc(task.kpId) + '"' + (done ? " checked" : "") + " />" +
      "<span>" + (done ? "✓ 已吃透 (+" + task.points + "分)" : "我已吃透 (+" + task.points + "分)") + "</span>" +
      "</label></div>" +
      '<div class="recognize-box is-compact">' +
      '<div class="recognize-title">📌 核心知识点</div>' +
      ptsHtml +
      "</div>" +
      '<details class="sprint-inline-study" data-sprint-inline="' + esc(task.id) + '">' +
      "<summary>📖 展开：核心公式 + 全部 " + totalExCount + " 道原题（答案默认遮蔽）</summary>" +
      '<div class="sprint-inline-body">' + renderEasyKpInlineBody(task, kp) + "</div>" +
      "</details></article>"
    );
  }

  cfg.getQuizProgress = getQuizProgress;
  cfg.renderGaugeHtml = renderGaugeHtml;
  cfg.renderKpTaskCard = renderKpTaskCard;
  cfg.renderEasyKpTaskCard = renderEasyKpTaskCard;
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
        else if (task.kind === "easy_kp") html.push(cfg.renderEasyKpTaskCard(task, globalIdx));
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
