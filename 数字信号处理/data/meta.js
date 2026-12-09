// 由 web/tools/sync_data.py 自动生成（v2.0），请勿手工修改
(function () {
  window.DSP_DATA = window.DSP_DATA || {};
  window.DSP_DATA.meta = {
  "version": "v2.0",
  "courseInfo": {
    "title": "数字信号处理（DSP）期末做题速通",
    "subtitle": "24 个必考考核点 · 100% 紧扣原题与考场得分动作 · 无编程题",
    "totalKps": 24,
    "examRules": [
      "禁带计算器：提前背熟 2^4~2^10 及其平方，所有计算题必须代入具体数字算出终值，严禁只写含字母 N 的通式。",
      "画图题必画图：卷积波形图（KP-02）标清横轴 n 与各点幅值；IIR 级联型结构图（KP-16）标清箭头、延时器 z^{-1} 与支路系数。",
      "严守课堂口径：脉冲响应不变法不乘 T、偶对称 FIR 统称第一类且禁答第 4 问、IIR 设计简答题严守标准 6 步。",
      "无编程题：全卷覆盖 Chap-1~7 共 24 个考核点，不含 MATLAB/Python 编程题。"
    ]
  },
  "authorityAlerts": [
    {
      "id": "RULE-IIM",
      "title": "红线 1：脉冲响应不变法前端不乘 T，写到部分分式求和即止",
      "level": "danger",
      "kpIds": [
        "KP-19",
        "KP-20"
      ],
      "rule": "公式前端不乘 $T$：$H_a(s)=\\sum\\frac{A_k}{s-s_k}\\Rightarrow H(z)=\\sum\\frac{A_k}{1-e^{s_k T}z^{-1}}$，写到部分分式之和即止，不要强行通分。",
      "wrongExample": "写成 $H(z)=T\\sum\\frac{A_k}{1-e^{s_k T}z^{-1}}$ 或强行通分化简算错。",
      "rightExample": "$H_a(s)=\\frac{b}{s+1/2}-\\frac{b}{s+1}\\ (T=2)\\Rightarrow H(z)=\\frac{b}{1-e^{-1}z^{-1}}-\\frac{b}{1-e^{-2}z^{-1}}$。"
    },
    {
      "id": "RULE-FIR",
      "title": "红线 2：偶对称 FIR 统称第一类线性相位 · 禁答第 4 问",
      "level": "danger",
      "kpIds": [
        "KP-22"
      ],
      "rule": "只要 $h(n)=h(N-1-n)$（无论 $N$ 奇/偶），一律写“第一类线性相位”；只答(1)$h(n)$、(2)判断与类型、(3)$H_g(\\omega)$与$\\theta(\\omega)$，严禁多答第 4 问（答错倒扣分）。",
      "wrongExample": "把 $N=6$ 偶对称写成“第二类”，或画蛇添足补充“幅度特性特点”。",
      "rightExample": "$N=6$ 偶对称直接写“第一类线性相位”，算完 $H_g(\\omega)$ 与 $\\theta(\\omega)=-2.5\\omega$ 立即停笔。"
    },
    {
      "id": "RULE-IIR6",
      "title": "红线 3：IIR 设计简答题严守课堂 6 步（8 分）· 不考并联型",
      "level": "warning",
      "kpIds": [
        "KP-16",
        "KP-19"
      ],
      "rule": "KP-19 按课堂 6 步批卷（第 1/3/4/5 步各 1 分，第 2、6 步含公式各 2 分）；KP-16 只考直接型读 $H(z)$ 与画级联型，不考并联型。",
      "wrongExample": "照搬网搜“先变数字低通再数字频带变换”流程，或第 2/6 步漏写映射公式。",
      "rightExample": "数字指标→(写公式)模拟指标→模拟归一化低通指标→求 $G(p)$→转模拟目标 $H_a(s)$→(写公式)转数字 $H(z)$。"
    }
  ],
  "reductionList": [
    {
      "kpId": "KP-03",
      "label": "递推法实考 1 空",
      "detail": "试卷只填 1 个时刻值（看清求 y_zs(0) 还是 y_zs(1)）。"
    },
    {
      "kpId": "KP-07",
      "label": "Z 变换解差分方程仅考零状态",
      "detail": "不考零输入与单边初始条件附加项，直接用 y(n-k)↔z^{-k}Y(z)。"
    },
    {
      "kpId": "KP-11",
      "label": "实考判断题",
      "detail": "以判断题形式考查因果性与稳定性条件（如样卷 3 三.3）。"
    },
    {
      "kpId": "KP-14",
      "label": "不考画 8 点 FFT 流图大题",
      "detail": "10 分大题专注手算 6 项运算量指标（复乘、复加、级数、旋转因子数）。"
    },
    {
      "kpId": "KP-16",
      "label": "IIR 不考并联型",
      "detail": "只考看直接型框图写 H(z) 与因式分解画级联型。"
    },
    {
      "kpId": "KP-22",
      "label": "不考奇对称 · 禁答第 4 问",
      "detail": "只考偶对称（N 奇/偶二选一）；严禁多答“幅度特性特点”。"
    }
  ]
};
})();
