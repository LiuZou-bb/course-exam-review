// 由 hf_web/tools/sync_data.py 自动生成（Schema v1.0），请勿手工修改
(function () {
  window.HF_DATA = window.HF_DATA || {};
  window.HF_DATA.quizModules = window.HF_DATA.quizModules || {};
  window.HF_DATA.meta = {
  "schemaVersion": "1.0",
  "version": "v1.0",
  "courseTitle": "高频电子线路（期末总复习）",
  "textbook": "阳昌汉《高频电子线路（第2版）》",
  "minCostPlan": {
    "badge": "最小成本 · 50+ 稳过冲刺作战卡",
    "subtitle": "拒绝题海与无效推导，按 ROI 从高到低四步直取 60+ 分",
    "steps": [
      {
        "step": 1,
        "title": "刷透 92 道课后原题 + 1 个混频公式",
        "expectedGain": "稳拿 26–28 / 30 分",
        "cumulative": "累计 26–28 分",
        "action": "前 14 道选择直出课后原题/同类题，第 15 题记住差频 $|f_L-f_s|$ 与镜像 $f_n=f_s+2f_I$ 即可。",
        "targetRoute": "#/quiz"
      },
      {
        "step": 2,
        "title": "半小时背透 1 页纸判断/填空红线",
        "expectedGain": "再拿 16–20 / 26 分",
        "cumulative": "累计 42–48 分",
        "action": "10 大判断方向（J1–J10）+ 4 大填空默写（F1–F4，严防“振幅/瞬时/线性/带通”错别字）。",
        "targetRoute": "#/drill"
      },
      {
        "step": 3,
        "title": "吃透大题 1/4 固定套路 + 大题 2/3 写公式捡步骤分",
        "expectedGain": "再拿 18–25 / 44 分",
        "cumulative": "稳锁 60+ 分",
        "action": "大题 1（P47 习题 2-3）与大题 4（比例鉴频 4 块模板）套路最死最易满分；大题 2/3 列全公式稳拿步骤分。",
        "targetRoute": "#/big-problems"
      },
      {
        "step": 4,
        "title": "彻底砍掉明确不考清单，立省 60%+ 时间",
        "expectedGain": "节省 60%+ 无效耗时",
        "cumulative": "零内耗提效",
        "action": "坚决不看：第 3 章等效电路推导、第 5 章大题、第 7 章手画完整矢量图、4 份实验繁琐细节。",
        "targetRoute": "#excluded-section"
      }
    ]
  },
  "examDiscipline": {
    "calculatorAllowed": false,
    "durationMinutes": 90,
    "totalScore": 100,
    "badge": "严禁携带计算器",
    "rules": [
      "闭卷 90 分钟，满分 100 分，全场严禁使用计算器。",
      "第 4 章功放大题附摘录余弦脉冲表（P141–142）：$\\alpha_0=I_{C0}/I_{cM} \\to$ 查 $\\theta_c,\\alpha_1$。",
      "第 6 章检波大题提供立方根参考选项自检：$\\theta\\approx\\sqrt[3]{3\\pi r_d/R}\\;(\\text{rad})$，勿混弧度与角度。",
      "填空题严格逐字判词（振幅、瞬时频率/相位、线性、带通），严禁错别字。"
    ]
  },
  "examStructure": [
    {
      "id": "part-choice",
      "name": "一、选择题",
      "count": 15,
      "pointsPerItem": 2,
      "totalPoints": 30,
      "chapters": [
        "CH1",
        "CH2",
        "CH3",
        "CH4",
        "CH6",
        "CH7",
        "CH8"
      ],
      "detail": "14 题源自第 1–4、6、7 章课后测验高频原题/同类题 + 1 题第 8 章混频频率分量/镜像干扰计算题。"
    },
    {
      "id": "part-judge",
      "name": "二、判断题",
      "count": 10,
      "pointsPerItem": 1,
      "totalPoints": 10,
      "chapters": [
        "CH1",
        "CH2",
        "CH3",
        "CH4",
        "CH6",
        "CH7"
      ],
      "detail": "100% 锁定 10 大必考判断方向（J1–J10），高频陷阱集中在矩形系数、集电极负载、折线动态线、最佳导通角、四参数演变与调角波带宽。"
    },
    {
      "id": "part-fill",
      "name": "三、填空题",
      "count": 4,
      "subBlanks": 16,
      "totalPoints": 16,
      "chapters": [
        "CH4",
        "CH7",
        "CH8"
      ],
      "detail": "覆盖 4 大必考方向（F1–F4）：调角波标准定义术语、丙类功放四参数状态转换、变频电路功能/组成/带通滤波器、调频波表达式 4 参数提取。"
    },
    {
      "id": "part-big",
      "name": "四、计算与综合分析题",
      "count": 4,
      "totalPoints": 44,
      "scoreBreakdown": [
        10,
        12,
        12,
        10
      ],
      "chapters": [
        "CH2",
        "CH4",
        "CH6",
        "CH7"
      ],
      "detail": "第 2 章 LC 并联谐振计算（10 分）、第 4 章丙类功放临界查表计算（12 分）、第 6 章二极管大信号包络检波计算（12 分）、第 7 章比例鉴频器综合分析与计算（10 分）。"
    }
  ],
  "excludedOrReducedList": [
    {
      "chapter": "第 3 章",
      "tag": "明确不考",
      "title": "不考画等效电路图及推导增益/通频带",
      "detail": "只抓选择/判断概念：Y 参数、矩形系数 $K_{0.1}>1$、LC 并联负载、多级级联与中和法。"
    },
    {
      "chapter": "第 5 章",
      "tag": "轻量定位",
      "title": "无课后测验、非期末大题",
      "detail": "不作大题拓展，仅作三点式与本振常识了解。"
    },
    {
      "chapter": "第 7 章",
      "tag": "明确降难",
      "title": "比例鉴频器不考手画完整矢量图与繁琐推导",
      "detail": "直接背 4 块固定模板：两大特点、三处改动与公式、三态极性 S 曲线（纠偏 P277）、四级信号链路。"
    },
    {
      "chapter": "实验 1–4",
      "tag": "仅作辅助",
      "title": "仅建立波形直觉，不扩编为必考大题",
      "detail": "不背实验操作细节，仅借以直观理解幅频胖瘦、AM/FM 波形与超外差链路。"
    }
  ],
  "criticalCalibrations": [
    {
      "id": "K1",
      "chapter": "第 4 章",
      "severity": "danger",
      "title": "功放基波输出功率必须带系数 $1/2$",
      "standardFormula": "$$P_o = \\frac{1}{2} I_{c1m}^2 R_p,\\quad P_= = V_{CC} I_{C0},\\quad \\eta_c = \\frac{P_o}{P_=}\\times 100\\%$$",
      "pitfall": "课堂串讲口述漏念了 $1/2$！教材 P144 习题 4-5 实测反证：若漏乘 $1/2$ 将算出 $\\eta_c = 147.4\\% > 100\\%$ 违背能量守恒。符号严格采用教材记号 $I_{cM}, \\theta_c, I_{C0}, I_{c1m}, P_=, \\eta_c$。",
      "source": "教材 P144 习题 4-5 & 测验 Q-CH4-19"
    },
    {
      "id": "K2",
      "chapter": "第 4 章",
      "severity": "warning",
      "title": "基极偏置 $V_{BB}$ 增大指【代数值增大】",
      "standardFormula": "$$R_p\\uparrow,\\; U_{bm}\\uparrow,\\; V_{BB}(\\text{代数值})\\uparrow \\Rightarrow \\text{欠压} \\to \\text{临界} \\to \\text{过压};\\quad V_{CC}\\uparrow \\Rightarrow \\text{过压} \\to \\text{临界} \\to \\text{欠压}$$",
      "pitfall": "丙类功放基极加负偏压（$V_{BB} < U_{BZ}$）。教材 P109–110 明确规定：$V_{BB}$ 增大是指从更负的电压向小于 $U_{BZ}$ 的正方向变化（即 $|V_{BB}|$ 减小，如 $-5\\text{ V} \\to -2\\text{ V}$）。切勿把“增大”误理解成负得更多！",
      "source": "教材 P109–110 图 4.3.12"
    },
    {
      "id": "K3",
      "chapter": "第 6 章",
      "severity": "warning",
      "title": "包络检波死区电压记号 $U_{BZ}=0$ 与立方根弧度统一",
      "standardFormula": "$$\\theta \\approx \\sqrt[3]{\\frac{3\\pi r_d}{R}}\\;(\\text{rad}),\\quad K_d = \\cos\\theta,\\quad u_o(t) = K_d U_{cm}(1 + m_a\\cos\\Omega t)$$",
      "pitfall": "死区电压记号锁定 $U_{BZ}=0$；式(6.5.16) 算出的 $\\theta$ 是**弧度制（rad）**，须转化为角度或直接查弧度对应的 $\\cos\\theta$，利用试卷给出的立方根参考选项自检，严防把弧度数当度数代入 $\\cos$。",
      "source": "教材 P211 式(6.5.16) & P212 式(6.5.18–20)"
    },
    {
      "id": "K4",
      "chapter": "第 7 章",
      "severity": "danger",
      "title": "比例鉴频器极性规律与教材 P277 印刷笔误纠偏",
      "standardFormula": "$$u_o = \\frac{1}{2}K_d(|\\dot{U}_{D2}| - |\\dot{U}_{D1}|):\\; f>f_c \\Rightarrow |\\dot{U}_{D1}|\\downarrow,|\\dot{U}_{D2}|\\uparrow,u_o>0;\\; f<f_c \\Rightarrow |\\dot{U}_{D1}|\\uparrow,|\\dot{U}_{D2}|\\downarrow,u_o<0$$",
      "pitfall": "第 7 章 PPT Slide 109 明确标红“此处教材有误 P277”：教材 P277 倒数第二段把 $f<f_c$ 误印为“$u_{D1}$ 随频率增大而增大”。正确结论：线性区内 $|\\dot{U}_{D1}|$ 随 $f$ 增大单调减小、$|\\dot{U}_{D2}|$ 单调增大，比例鉴频器与相位鉴频器 S 曲线**反相**。",
      "source": "第 7 章 PPT Slide 109–115 & 教材 P276, P280–282"
    }
  ],
  "quizCoverage": {
    "verifiedTotal": 92,
    "extraTotal": 10,
    "validImagesTotal": 67,
    "modules": [
      {
        "moduleId": "quiz_ch1_2",
        "chapterCode": "CH12",
        "label": "第 1–2 章测验",
        "file": "data/quiz_ch1_2.json",
        "count": 20,
        "images": 9,
        "status": "ready"
      },
      {
        "moduleId": "quiz_ch3",
        "chapterCode": "CH3",
        "label": "第 3 章测验",
        "file": "data/quiz_ch3.json",
        "count": 28,
        "images": 4,
        "status": "ready"
      },
      {
        "moduleId": "quiz_ch4",
        "chapterCode": "CH4",
        "label": "第 4 章测验",
        "file": "data/quiz_ch4.json",
        "count": 24,
        "images": 26,
        "status": "ready"
      },
      {
        "moduleId": "quiz_ch6",
        "chapterCode": "CH6",
        "label": "第 6 章测验（待开放）",
        "file": "data/quiz_ch6.json",
        "count": 0,
        "images": 0,
        "status": "pending_release"
      },
      {
        "moduleId": "quiz_ch7",
        "chapterCode": "CH7",
        "label": "第 7 章测验",
        "file": "data/quiz_ch7.json",
        "count": 20,
        "images": 28,
        "status": "ready"
      },
      {
        "moduleId": "quiz_ch8_extra",
        "chapterCode": "CH8",
        "label": "第 8 章混频补题",
        "file": "data/quiz_ch8_extra.json",
        "count": 10,
        "images": 0,
        "status": "extra"
      }
    ]
  },
  "studyRoadmap": [
    {
      "stage": "第 1 步（保底 56 分）",
      "title": "扫清客观题与规范默写",
      "tasks": [
        "精读四大高危口径 K1–K4 与不考减负清单",
        "刷完 92 道已入库课后测验 + 10 道第 8 章混频补题",
        "完成 10 大判断方向自测与 4 大填空术语零错字默写"
      ]
    },
    {
      "stage": "第 2 步（抢攻 44 分）",
      "title": "攻克四大禁计算器计算大题",
      "tasks": [
        "手算第 2 章习题 2-3 原题与含内阻变式（牢记勿漏 $R_0$）",
        "熟练第 4 章余弦脉冲表查表反推 $\\theta_c$ 与 $P_o = \\frac{1}{2}I_{c1m}^2 R_p$",
        "演练第 6 章 $U_{BZ}=0$ 导通角立方根自检与 $K_d=\\cos\\theta$",
        "背诵第 7 章比例鉴频器三处改动、信号变换链路、S 曲线与自动限幅证明"
      ]
    },
    {
      "stage": "第 3 步（全真模拟）",
      "title": "90 分钟无计算器仿真演练",
      "tasks": [
        "脱离计算器完整作答 100 分模拟卷",
        "对照分步评分细则查漏补缺，回归错题本与查表器二次巩固"
      ]
    }
  ]
};
})();
