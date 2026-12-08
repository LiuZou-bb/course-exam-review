// 由 web/tools/sync_data.py 自动生成，请勿手工修改
(function () {
  window.DSP_DATA = window.DSP_DATA || {};
  window.DSP_DATA.meta = {
  "version": "v1.0",
  "courseInfo": {
    "title": "数字信号处理（DSP）期末高分冲刺",
    "subtitle": "紧扣老师划定 Chap-1~7 共 24 考核点 · 无编程题",
    "totalKps": 24,
    "totalVideos": 28,
    "examRules": [
      "本次期末考试严格覆盖 Chap-1 ~ Chap-7 共 24 个考核点（KP-01 ~ KP-24），无编程题。",
      "考场严禁携带计算器，务必熟记 2^4~2^10 及其平方，手算务必仔细验算。",
      "凡涉及点数 N 的题（如 N 点 DFT 表达式的 k 范围、FFT 运算量、FIR 相位函数），必须代入试卷给定的具体数值算出终值，严禁只写字母通式。",
      "画图题（如 KP-02 线性/循环卷积波形、KP-16 IIR 级联型流图）必须规范作图并标注坐标轴、幅值、支路系数与箭头方向，只写公式必扣分。",
      "一切公式与分类命名以本课程课堂权威口径为准，严禁照搬他版教材或网搜异构模板。"
    ]
  },
  "authorityAlerts": [
    {
      "id": "RULE-IIM",
      "title": "权威口径 1：脉冲响应不变法前端不乘采样周期 T",
      "level": "danger",
      "kpIds": [
        "KP-19",
        "KP-20"
      ],
      "rule": "本课程脉冲响应不变法采用直接采样口径 $h(n)=h_a(nT)$，公式前端不乘 $T$：$H_a(s)=\\sum\\frac{A_k}{s-s_k} \\Rightarrow H(z)=\\sum\\frac{A_k}{1-e^{s_k T}z^{-1}}$，写到部分分式求和即止，切勿强行通分化简。",
      "wrongExample": "照搬高西全修正版写成 $H(z)=T\\sum\\frac{A_k}{1-e^{s_k T}z^{-1}}$，或强行通分导致代数出错。",
      "rightExample": "如 $H_a(s)=\\frac{b}{s+1/2}-\\frac{b}{s+1}\\ (T=2)$ 直接写 $H(z)=\\frac{b}{1-e^{-1}z^{-1}}-\\frac{b}{1-e^{-2}z^{-1}}$ 即止。"
    },
    {
      "id": "RULE-FIR",
      "title": "权威口径 2：偶对称 FIR 统称第一类线性相位 · 禁答第 4 问",
      "level": "danger",
      "kpIds": [
        "KP-22"
      ],
      "rule": "只要满足偶对称 $h(n)=h(N-1-n)$（无论 $N$ 为奇数还是偶数），一律写“第一类线性相位”；不考第二类（奇对称），且严禁画蛇添足多答第 4 问“说明幅度特性函数的特点”（答错反扣分）。",
      "wrongExample": "按通用四型体系把 $N=6$ 偶对称误写为“第二类线性相位”，或多写“在 $\\omega=\\pi$ 处幅度为零”等第 4 问内容。",
      "rightExample": "即使 $N=6$（偶），因满足 $h(n)=h(5-n)$，明确写“具有第一类线性相位”，只答(1)$h(n)$、(2)判断与类型、(3)$H_g(\\omega)$ 与 $\\theta(\\omega)$ 三问。"
    },
    {
      "id": "RULE-IIR6",
      "title": "权威口径 3：KP-19 严守课堂 6 步（8 分）· IIR 不考并联型",
      "level": "warning",
      "kpIds": [
        "KP-16",
        "KP-19"
      ],
      "rule": "KP-19 简答题严守课堂标准 6 步（满分 8 分：第 1/3/4/5 步各 1 分，第 2 步与第 6 步必须写出对应变换公式各 2 分）；KP-16 IIR 结构仅考直接型读 $H(z)$ 与画级联型，明确不考并联型。",
      "wrongExample": "照搬网搜“先设计数字低通再做数字频带变换”的异构流程，或第 2/6 步只写文字不写公式；复习时花大量时间背诵 IIR 并联型部分分式展开。",
      "rightExample": "按“数字指标→(写公式)模拟指标→模拟归一化低通指标→求 $G(p)$→转模拟目标 $H_a(s)$→(写公式)转数字 $H(z)$”6 步作答；IIR 结构专注直接型与级联型。"
    }
  ],
  "reductionList": [
    {
      "kpId": "全局",
      "label": "无编程题、禁带计算器",
      "detail": "本次期末不考 MATLAB/Python 编程题；严禁携带计算器，FFT 与基础指数计算需纯手算。"
    },
    {
      "kpId": "KP-03",
      "label": "递推法实考 1 空",
      "detail": "PPT 虽写求 y_zs(0), y_zs(1) 两空，老师课堂口头核实实际试卷仅考 1 个填空。"
    },
    {
      "kpId": "KP-07",
      "label": "Z 变换解差分方程仅考零状态",
      "detail": "明确不考零输入响应与单边 Z 变换初始条件附加项，直接用 y(n-k)↔z^{-k}Y(z) 求解；网课 V09 可跳过零输入片段。"
    },
    {
      "kpId": "KP-11",
      "label": "题型已口头纠偏为判断题",
      "detail": "PPT 误印为选择题，老师在录音中明确纠偏为判断题，直接对应样卷 3 判断第 3 题形态。"
    },
    {
      "kpId": "KP-14",
      "label": "不考画 8 点 DIT/DIF 流图大题",
      "detail": "Chap-4 独立 10 分大题聚焦直接 DFT 与基-2 FFT 运算量、级数及旋转因子数 6 项手算，流图仅作辅助理解。"
    },
    {
      "kpId": "KP-16",
      "label": "IIR 网络结构明确不考并联型",
      "detail": "仅考由直接型读 H(z) 及画级联型结构，网课 V20 可直接跳过并联型片段。"
    },
    {
      "kpId": "KP-19",
      "label": "不考模拟原型阶数查表计算",
      "detail": "仅需按 6 步写出概念与第 2/6 步映射公式，网课 V24 只需理解第 4 步设计 G(p) 概念。"
    },
    {
      "kpId": "KP-22",
      "label": "不考第二类（奇对称）且禁答第 4 问",
      "detail": "仅考偶对称（N 奇/偶二选一），网课 V26 可跳过第二类奇对称；严禁多答“幅度特性特点”第 4 问。"
    },
    {
      "kpId": "V15 / V28",
      "label": "2 集网课可整集跳过",
      "detail": "V15（4-频域抽样理论，仅记防时域混叠 N>=M 即可）与 V28（3-频率抽样设计法）不在期末单独考核范围内。"
    }
  ],
  "videoCatalog": [
    {
      "id": "V01",
      "title": "1-离散时间信号——序列",
      "chapter": "Chap-1",
      "priority": "support",
      "skipNote": "",
      "kpIds": [
        "KP-04"
      ],
      "focus": "重点看序列周期性判断与 R_N(n)、δ(n)、u(n) 基本序列表示"
    },
    {
      "id": "V02",
      "title": "2-卷积和",
      "chapter": "Chap-1",
      "priority": "must",
      "skipNote": "",
      "kpIds": [
        "KP-02",
        "KP-05"
      ],
      "focus": "吃透图解法/表格法画线性卷积波形与 δ(n-n0) 移位筛选性质"
    },
    {
      "id": "V03",
      "title": "3-常系数线性差分方程及时域分析",
      "chapter": "Chap-1",
      "priority": "must",
      "skipNote": "",
      "kpIds": [
        "KP-03"
      ],
      "focus": "掌握零状态与零输入递推法边界设定（期末实考 1 空）"
    },
    {
      "id": "V04",
      "title": "4-线性移不变系统",
      "chapter": "Chap-1",
      "priority": "must",
      "skipNote": "",
      "kpIds": [
        "KP-01"
      ],
      "focus": "掌握线性（叠加/齐次）与时不变性（移位先后比对）判别技巧"
    },
    {
      "id": "V05",
      "title": "5-连续时间信号的抽样",
      "chapter": "Chap-1",
      "priority": "support",
      "skipNote": "",
      "kpIds": [
        "KP-13"
      ],
      "focus": "仅需掌握奈奎斯特采样定理 f_s >= 2f_max，衔接第 3 章频谱分析"
    },
    {
      "id": "V06",
      "title": "1-变换的定义与收敛域",
      "chapter": "Chap-2",
      "priority": "must",
      "skipNote": "",
      "kpIds": [
        "KP-06",
        "KP-11"
      ],
      "focus": "必看 Z 变换定义及各类序列收敛域（ROC）写法，漏写 ROC 必扣分"
    },
    {
      "id": "V07",
      "title": "2-Z变换的性质",
      "chapter": "Chap-2",
      "priority": "must",
      "skipNote": "",
      "kpIds": [
        "KP-06",
        "KP-07",
        "KP-09"
      ],
      "focus": "重点看移位性质（零初始条件下 y(n-k) ↔ z^{-k}Y(z)）"
    },
    {
      "id": "V08",
      "title": "3-Z反变换",
      "chapter": "Chap-2",
      "priority": "must",
      "skipNote": "",
      "kpIds": [
        "KP-07"
      ],
      "focus": "重点看留数法（老师优先推荐）与部分分式展开法求逆 Z 变换"
    },
    {
      "id": "V09",
      "title": "4-利用Z变换解差分方程",
      "chapter": "Chap-2",
      "priority": "must",
      "skipNote": "集内减负：只看零状态响应，可跳过零输入与单边初始条件部分",
      "kpIds": [
        "KP-07"
      ],
      "focus": "掌握由差分方程零状态取 Z 变换并反变换求 y_zs(n) 的完整流程"
    },
    {
      "id": "V10",
      "title": "5系统函数",
      "chapter": "Chap-2",
      "priority": "must",
      "skipNote": "",
      "kpIds": [
        "KP-09",
        "KP-10",
        "KP-11"
      ],
      "focus": "一集贯通差分方程写 H(z)、H(z) 写 H(e^{jω}) 及因果稳定性 3 个必考点，性价比极高"
    },
    {
      "id": "V11",
      "title": "6-系统框图",
      "chapter": "Chap-2",
      "priority": "support",
      "skipNote": "",
      "kpIds": [
        "KP-16",
        "KP-17"
      ],
      "focus": "信号流图基本规则（乘法器、加法器、z^{-1} 延时器）前置铺垫，衔接第 5 章"
    },
    {
      "id": "V12",
      "title": "1-离散时间傅里叶变换（DTFT）",
      "chapter": "Chap-2",
      "priority": "must",
      "skipNote": "",
      "kpIds": [
        "KP-06",
        "KP-10",
        "KP-12"
      ],
      "focus": "掌握 DTFT 定义式、周期 2π 特性及 H(z)→H(e^{jω}) 单位圆代换"
    },
    {
      "id": "V13",
      "title": "2-离散傅里叶级数（DFS）",
      "chapter": "Chap-2",
      "priority": "support",
      "skipNote": "",
      "kpIds": [
        "KP-08",
        "KP-12"
      ],
      "focus": "聚焦 DFS 时域离散周期（周期 N）↔ 频域离散周期（周期 N）核心特点"
    },
    {
      "id": "V14",
      "title": "3-离散傅里叶变换(DFT)",
      "chapter": "Chap-3",
      "priority": "must",
      "skipNote": "",
      "kpIds": [
        "KP-06",
        "KP-12"
      ],
      "focus": "吃透 N 点 DFT 定义、k=0..N-1 具体范围写法及隐含周期 N 特点"
    },
    {
      "id": "V15",
      "title": "4-频域抽样理论",
      "chapter": "Chap-3",
      "priority": "skip",
      "skipNote": "本次考纲无单独考点，仅顺手记防时域混叠 N>=M 即可整集跳过",
      "kpIds": [],
      "focus": "冲刺期可直接跳过，仅记客观题结论：频域采样点数 N >= M 防时域混叠"
    },
    {
      "id": "V16",
      "title": "5-DFT的应用",
      "chapter": "Chap-3",
      "priority": "must",
      "skipNote": "",
      "kpIds": [
        "KP-13"
      ],
      "focus": "重点看频率分辨率 ΔF=f_s/N=1/T_p、混叠、频谱泄漏、栅栏效应与补零辨析"
    },
    {
      "id": "V17",
      "title": "1-按时间抽选的基2fft算法",
      "chapter": "Chap-4",
      "priority": "must",
      "skipNote": "",
      "kpIds": [
        "KP-14",
        "KP-15"
      ],
      "focus": "吃透 6 个运算量公式（10 分大题）、蝶形级数、旋转因子数与降运算量原理"
    },
    {
      "id": "V18",
      "title": "2-按频率抽选的基2fft算法",
      "chapter": "Chap-4",
      "priority": "support",
      "skipNote": "考纲不考画 8 点流图大题，与 V17 运算量公式一致，速览对比即可",
      "kpIds": [
        "KP-14",
        "KP-15"
      ],
      "focus": "对比 DIF 与 DIT 异同，强化旋转因子性质与原位计算概念"
    },
    {
      "id": "V19",
      "title": "3-利用DFT计算线性卷积",
      "chapter": "Chap-3",
      "priority": "must",
      "skipNote": "",
      "kpIds": [
        "KP-02"
      ],
      "focus": "吃透循环卷积计算与无混叠实现线性卷积条件 L >= N+M-1"
    },
    {
      "id": "V20",
      "title": "1-IIR滤波器的基本结构",
      "chapter": "Chap-5",
      "priority": "must",
      "skipNote": "集内减负：明确不考并联型，可直接跳过并联型片段",
      "kpIds": [
        "KP-16"
      ],
      "focus": "重点看由直接型流图反读 H(z)（反馈变号）与因式分解画级联型"
    },
    {
      "id": "V21",
      "title": "2-FIR滤波器的基本结构",
      "chapter": "Chap-5",
      "priority": "must",
      "skipNote": "",
      "kpIds": [
        "KP-17",
        "KP-18"
      ],
      "focus": "重点看由直接型框图读 h(n)（防漏 0）及线性相位省一半乘法器等结构特点"
    },
    {
      "id": "V22",
      "title": "1-数字滤波器的基本概念",
      "chapter": "Chap-6",
      "priority": "support",
      "skipNote": "",
      "kpIds": [
        "KP-19",
        "KP-24"
      ],
      "focus": "熟悉通阻带指标符号（ω_p, ω_s, α_p, α_s）与 IIR/FIR 分类基础"
    },
    {
      "id": "V23",
      "title": "2-模拟滤波器到数字滤波器的映射方法",
      "chapter": "Chap-6",
      "priority": "must",
      "skipNote": "注意口径差异：本课程脉冲响应不变法公式前端不乘 T",
      "kpIds": [
        "KP-19",
        "KP-20",
        "KP-21"
      ],
      "focus": "重点看脉冲响应不变法与双线性变换法的映射公式、s→z 几何特点与优缺点对比"
    },
    {
      "id": "V24",
      "title": "3-模拟原型低通滤波器的设计",
      "chapter": "Chap-6",
      "priority": "support",
      "skipNote": "不考具体阶数查表计算，仅理解 6 步流程中第 4 步概念",
      "kpIds": [
        "KP-19"
      ],
      "focus": "理解由归一化低通指标求模拟原型低通 G(p) 的概念，无需深究查表计算"
    },
    {
      "id": "V25",
      "title": "4-间接法的IIR数字滤波器设计方案",
      "chapter": "Chap-6",
      "priority": "must",
      "skipNote": "",
      "kpIds": [
        "KP-19"
      ],
      "focus": "紧扣高/带通/带阻 8 分简答题流程，终稿步骤严格按课堂标准 6 步背诵"
    },
    {
      "id": "V26",
      "title": "1-线性相位FIR数字滤波器特点",
      "chapter": "Chap-7",
      "priority": "must",
      "skipNote": "集内减负：仅看第一类偶对称（N 奇/偶），跳过第二类奇对称与幅度特性特点",
      "kpIds": [
        "KP-22"
      ],
      "focus": "吃透第一类线性相位判断、θ(ω)=-((N-1)/2)ω 与欧拉配对推导 H_g(ω) 全流程"
    },
    {
      "id": "V27",
      "title": "2-窗函数设计法",
      "chapter": "Chap-7",
      "priority": "must",
      "skipNote": "",
      "kpIds": [
        "KP-23",
        "KP-24"
      ],
      "focus": "重点看吉布斯效应本质、窗长 N 与窗型分别控制什么，以及 FIR vs IIR 五维对比"
    },
    {
      "id": "V28",
      "title": "3-频率抽样设计法",
      "chapter": "Chap-7",
      "priority": "skip",
      "skipNote": "本次期末考纲未列入任何考核点，整集直接跳过",
      "kpIds": [],
      "focus": "考纲明确不考，冲刺期可直接跳过节省时间"
    }
  ]
};
})();
