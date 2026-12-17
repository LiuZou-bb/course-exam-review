// 由 hf_web/tools/sync_data.py 自动生成（Schema v1.0），请勿手工修改
(function () {
  window.HF_DATA = window.HF_DATA || {};
  window.HF_DATA.quizModules = window.HF_DATA.quizModules || {};
  window.HF_DATA.bigProblems = {
  "schemaVersion": "1.0",
  "version": "v1.0",
  "totalTopics": 4,
  "topics": [
    {
      "id": "bp-ch2",
      "order": 1,
      "chapter": "第 2 章",
      "chapterCode": "CH2",
      "title": "大题 1：LC 并联谐振回路综合计算",
      "scoreWeight": "约 10 分",
      "anchorSource": "教材 P47–48 习题 2-3（考试为原题换数 + 给出并联谐振电路图）",
      "fixedRoutine": {
        "roiBadge": "最易满分 · 4步无脑套公式",
        "sourceTruth": "有明确教材原题母题（P47–48 习题 2-3），考场换数 + 给并联谐振电路图，问法完全固定",
        "steps": [
          "第1步：由谐振条件求电容 $C = \\frac{1}{(2\\pi f_0)^2 L} = \\frac{1}{\\omega_0^2 L}$（顺手算出感抗 $\\omega_0 L$）",
          "第2步：算空载谐振电阻 $R_0 = Q_0 \\omega_0 L$（若给线圈内阻 $r$ 则用 $R_0 = \\frac{(\\omega_0 L)^2}{r}$，非理想电感绝不漏算 $R_0$）",
          "第3步：并联外接负载求有载谐振电阻 $R_p = R_0 \\parallel R_L = \\frac{R_0 R_L}{R_0 + R_L}$",
          "第4步：算有载品质因数 $Q_L = \\frac{R_p}{\\omega_0 L}$（若问带宽再补 $B_{0.7} = \\frac{f_0}{Q_L}$）"
        ],
        "partialCreditTip": "考场保底捡分：就算手算除法卡壳，把 $C$、$R_0$、$R_p$、$Q_L$ 四条式子按顺序列全并代入已知数，直接稳拿 60%+ 步骤分！"
      },
      "formulaCards": [
        {
          "name": "谐振电容",
          "latex": "$$C = \\frac{1}{(2\\pi f_0)^2 L} = \\frac{1}{\\omega_0^2 L}$$",
          "note": "无计算器估算常用 $\\pi \\approx 3.14,\\; \\pi^2 \\approx 9.87$"
        },
        {
          "name": "空载谐振电阻",
          "latex": "$$R_0 = Q_0 \\omega_0 L = \\frac{(\\omega_0 L)^2}{r} = \\frac{L}{Cr},\\quad Q_0 = \\frac{\\omega_0 L}{r}$$",
          "note": "已知 $Q_0$ 用第一式，已知线圈损耗内阻 $r$ 用第二式"
        },
        {
          "name": "有载谐振电阻",
          "latex": "$$R_p = R_0 \\parallel R_L = \\frac{R_0 R_L}{R_0 + R_L}$$",
          "note": "若同时有信号源内阻 $R_s$，则 $R_p = R_0 \\parallel R_L \\parallel R_s$"
        },
        {
          "name": "有载品质因数与带宽",
          "latex": "$$Q_L = \\frac{R_p}{\\omega_0 L} = \\frac{R_p}{R_0} Q_0,\\quad B_{0.7} = \\frac{f_0}{Q_L}$$",
          "note": "并联外阻后必有 $R_p < R_0,\\; Q_L < Q_0$"
        }
      ],
      "pitfalls": [
        "【头号大坑】漏算空载谐振电阻 $R_0$！只要题干给了 $Q_0$ 或线圈串联损耗电阻 $r$，电感即非理想，$R_p$ 必须由 $R_0$ 与外接电阻并联求得。",
        "【单位换算坑】$\\text{MHz}=10^6\\text{ Hz}$、$\\mu\\text{H}=10^{-6}\\text{ H}$ 相乘正好消去 $10^6\\times 10^{-6}=1$，计算 $\\omega_0 L = 2\\pi f_0 L$ 极易手算；电容结果通常在几十至几百 $\\text{pF}$（$10^{-12}\\text{ F}$）。",
        "【手算自检】算完检查 $Q_L < Q_0$ 且 $R_p < \\min(R_0, R_L)$，若大于则并联算反了。"
      ],
      "examples": [
        {
          "id": "BP-CH2-EX1",
          "isTextbookOriginal": true,
          "originBadge": "📘 教材原题：P47 习题 2-3（考场同考法换数+画图）",
          "tag": "教材 P47 习题 2-3 原题",
          "title": "已知 $f_0, L, Q_0$ 与并联电阻 $R$ 求 $C, R_p, Q_L, B_{0.7}$",
          "problem": "已知 LCR 并联谐振回路，谐振频率 $f_0 = 10\\text{ MHz}$。电感 $L$ 在 $f = 10\\text{ MHz}$ 时测得 $L = 3\\;\\mu\\text{H}$，$Q_0 = 100$，外接并联电阻 $R = 10\\text{ k}\\Omega$。试求回路谐振时的电容 $C$、有载谐振电阻 $R_p$、有载品质因数 $Q_L$ 及通频带 $B_{0.7}$。",
          "steps": [
            {
              "step": 1,
              "hint": "先算角频率与感抗 $\\omega_0 L$（注意 $10^6\\times 10^{-6}=1$ 约掉）",
              "derivation": "$$\\omega_0 = 2\\pi f_0 = 2\\pi\\times 10^7\\text{ rad/s},\\quad \\omega_0 L = 2\\pi\\times 10^7 \\times 3\\times 10^{-6} = 60\\pi \\approx 188.5\\;\\Omega$$"
            },
            {
              "step": 2,
              "hint": "由谐振条件 $C = 1/(\\omega_0^2 L)$ 求谐振电容 $C$",
              "derivation": "$$C = \\frac{1}{(2\\pi\\times 10^7)^2 \\times 3\\times 10^{-6}} = \\frac{10^{-8}}{12\\pi^2}\\text{ F} \\approx 84.43\\text{ pF}$$"
            },
            {
              "step": 3,
              "hint": "先求空载谐振电阻 $R_0 = Q_0\\omega_0 L$，切勿漏算！再并联 $R$ 得 $R_p$",
              "derivation": "$$R_0 = Q_0 \\omega_0 L = 100 \\times 188.5 = 18.850\\text{ k}\\Omega$$ $$R_p = R_0 \\parallel R = \\frac{18.850 \\times 10}{18.850 + 10} \\approx 6.534\\text{ k}\\Omega$$"
            },
            {
              "step": 4,
              "hint": "求有载品质因数 $Q_L$ 与通频带 $B_{0.7}$",
              "derivation": "$$Q_L = \\frac{R_p}{\\omega_0 L} = \\frac{6534}{188.5} \\approx 34.66,\\quad B_{0.7} = \\frac{f_0}{Q_L} = \\frac{10\\text{ MHz}}{34.66} \\approx 288.5\\text{ kHz}$$"
            }
          ],
          "finalAnswer": "$C \\approx 84.43\\text{ pF},\\; R_0 \\approx 18.850\\text{ k}\\Omega,\\; R_p \\approx 6.534\\text{ k}\\Omega,\\; Q_L \\approx 34.66,\\; B_{0.7} \\approx 288.5\\text{ kHz}$",
          "scoringPoints": [
            "写出 $C = 1/(\\omega_0^2 L)$ 并算对 $84.43\\text{ pF}$（3分）",
            "正确先算 $R_0 = 18.85\\text{ k}\\Omega$（2分）",
            "并联算对 $R_p = 6.534\\text{ k}\\Omega$（3分）",
            "算对 $Q_L = 34.66$ 及通频带（2分）"
          ]
        },
        {
          "id": "BP-CH2-EX2",
          "isTextbookOriginal": false,
          "originBadge": "🔁 换数固定套路（给线圈内阻 r）",
          "tag": "高频换数变式（给线圈内阻 r）",
          "title": "已知线圈损耗电阻 $r$ 代替 $Q_0$ 的并联谐振计算",
          "problem": "某 LC 并联谐振回路工作在 $f_0 = 15\\text{ MHz}$，已知电感 $L = 2\\;\\mu\\text{H}$、线圈高频串联损耗电阻 $r = 2\\;\\Omega$，并联外接负载电阻 $R_L = 12\\text{ k}\\Omega$。求谐振电容 $C$、空载品质因数 $Q_0$、空载谐振电阻 $R_0$、有载谐振电阻 $R_p$、有载品质因数 $Q_L$ 及通频带 $B_{0.7}$。",
          "steps": [
            {
              "step": 1,
              "hint": "先算感抗 $\\omega_0 L = 2\\pi f_0 L$ 与谐振电容 $C = \\frac{1}{(2\\pi f_0)^2 L}$",
              "derivation": "$$\\omega_0 L = 2\\pi f_0 L = 2\\pi\\times 15\\times 10^6 \\times 2\\times 10^{-6} = 60\\pi \\approx 188.5\\;\\Omega$$ $$C = \\frac{1}{\\omega_0^2 L} = \\frac{1}{(2\\pi\\times 15\\times 10^6)^2 \\times 2\\times 10^{-6}} \\approx 56.29\\text{ pF}$$"
            },
            {
              "step": 2,
              "hint": "由线圈内阻 $r$ 求空载品质因数 $Q_0 = \\frac{\\omega_0 L}{r}$ 与空载谐振电阻 $R_0 = Q_0\\omega_0 L = \\frac{(\\omega_0 L)^2}{r}$",
              "derivation": "$$Q_0 = \\frac{\\omega_0 L}{r} = \\frac{188.5}{2} \\approx 94.25,\\quad R_0 = Q_0\\omega_0 L = \\frac{(\\omega_0 L)^2}{r} = \\frac{188.5^2}{2} \\approx 17.765\\text{ k}\\Omega$$"
            },
            {
              "step": 3,
              "hint": "并联外接负载 $R_L$ 求有载谐振电阻 $R_p = R_0 \\parallel R_L = \\frac{R_0 R_L}{R_0 + R_L}$、$Q_L = \\frac{R_p}{\\omega_0 L}$ 与通频带 $B_{0.7} = \\frac{f_0}{Q_L}$",
              "derivation": "$$R_p = R_0 \\parallel R_L = \\frac{R_0 R_L}{R_0 + R_L} = \\frac{17.765\\times 12}{17.765 + 12} \\approx 7.162\\text{ k}\\Omega$$ $$Q_L = \\frac{R_p}{\\omega_0 L} = \\frac{7162}{188.5} \\approx 38.00,\\quad B_{0.7} = \\frac{f_0}{Q_L} = \\frac{15\\text{ MHz}}{38.00} \\approx 394.8\\text{ kHz}$$"
            }
          ],
          "finalAnswer": "$C \\approx 56.29\\text{ pF},\\; Q_0 \\approx 94.25,\\; R_0 \\approx 17.765\\text{ k}\\Omega,\\; R_p \\approx 7.162\\text{ k}\\Omega,\\; Q_L \\approx 38.00,\\; B_{0.7} \\approx 394.8\\text{ kHz}$",
          "scoringPoints": [
            "识别出由内阻 $r$ 先算 $Q_0$ 或 $R_0 = (\\omega_0 L)^2/r$（3分）",
            "正确算出 $C \\approx 56.29\\text{ pF}$ 与 $R_0 \\approx 17.765\\text{ k}\\Omega$（3分）",
            "正确并联求得 $R_p \\approx 7.162\\text{ k}\\Omega$ 与 $Q_L \\approx 38.00$（4分）"
          ]
        },
        {
          "id": "BP-CH2-EX3",
          "isTextbookOriginal": false,
          "originBadge": "🎯 强化训练 1（已知 C 反求电感 L）",
          "tag": "换数训练（已知 C 与 Q0 反求 L）",
          "title": "已知 $f_0, C, Q_0$ 与并联电阻 $R_L$ 反求电感 $L$ 及回路参数",
          "problem": "某 LC 并联谐振回路（电路同图 2.2.6）工作在谐振频率 $f_0 = 20\\text{ MHz}$，已知谐振电容 $C = 50\\text{ pF}$，电感线圈空载品质因数 $Q_0 = 80$，外接并联负载电阻 $R_L = 15\\text{ k}\\Omega$。试求谐振电感 $L$、空载谐振电阻 $R_0$、有载谐振电阻 $R_p$、有载品质因数 $Q_L$ 及通频带 $B_{0.7}$。",
          "steps": [
            {
              "step": 1,
              "hint": "谐振时 $\\omega_0 L = \\frac{1}{\\omega_0 C}$，先求电抗 $\\omega_0 L$ 与电感 $L = \\frac{1}{(2\\pi f_0)^2 C}$",
              "derivation": "$$\\omega_0 L = \\frac{1}{\\omega_0 C} = \\frac{1}{2\\pi\\times 20\\times 10^6 \\times 50\\times 10^{-12}} = \\frac{500}{\\pi} \\approx 159.15\\;\\Omega$$ $$L = \\frac{1}{\\omega_0^2 C} = \\frac{1}{(2\\pi\\times 20\\times 10^6)^2 \\times 50\\times 10^{-12}} \\approx 1.267\\;\\mu\\text{H}$$"
            },
            {
              "step": 2,
              "hint": "由空载品质因数求空载谐振电阻 $R_0 = Q_0 \\omega_0 L = \\frac{Q_0}{\\omega_0 C}$",
              "derivation": "$$R_0 = Q_0 \\omega_0 L = 80 \\times 159.15 \\approx 12.732\\text{ k}\\Omega$$"
            },
            {
              "step": 3,
              "hint": "并联外接负载 $R_L$ 求 $R_p = R_0 \\parallel R_L = \\frac{R_0 R_L}{R_0 + R_L}$、$Q_L = \\frac{R_p}{\\omega_0 L}$ 与 $B_{0.7} = \\frac{f_0}{Q_L}$",
              "derivation": "$$R_p = R_0 \\parallel R_L = \\frac{R_0 R_L}{R_0 + R_L} = \\frac{12.732 \\times 15}{12.732 + 15} \\approx 6.887\\text{ k}\\Omega$$ $$Q_L = \\frac{R_p}{\\omega_0 L} = \\frac{6887}{159.15} \\approx 43.27,\\quad B_{0.7} = \\frac{f_0}{Q_L} = \\frac{20\\text{ MHz}}{43.27} \\approx 462.2\\text{ kHz}$$"
            }
          ],
          "finalAnswer": "$L \\approx 1.267\\;\\mu\\text{H},\\; R_0 \\approx 12.732\\text{ k}\\Omega,\\; R_p \\approx 6.887\\text{ k}\\Omega,\\; Q_L \\approx 43.27,\\; B_{0.7} \\approx 462.2\\text{ kHz}$",
          "scoringPoints": [
            "利用谐振条件写出 $L = 1/(\\omega_0^2 C)$ 并算对 $1.267\\;\\mu\\text{H}$（3分）",
            "算对空载谐振电阻 $R_0 = 12.732\\text{ k}\\Omega$（2分）",
            "并联求对 $R_p = 6.887\\text{ k}\\Omega$（3分）",
            "算对 $Q_L = 43.27$ 与 $B_{0.7} = 462.2\\text{ kHz}$（2分）"
          ]
        },
        {
          "id": "BP-CH2-EX4",
          "isTextbookOriginal": false,
          "originBadge": "🎯 强化训练 2（含信号源内阻 Rs + 负载 RL + 线圈内阻 r0）",
          "tag": "换图训练（三阻并联：R0 // Rs // RL）",
          "title": "同时接信号源内阻 $R_s$ 与负载 $R_L$ 的非理想电感并联谐振计算",
          "problem": "某 LC 并联谐振回路接入信号源（内阻 $R_s = 20\\text{ k}\\Omega$）和负载电阻 $R_L = 20\\text{ k}\\Omega$（三者并联）。已知谐振频率 $f_0 = 10\\text{ MHz}$，电感 $L = 2\\;\\mu\\text{H}$，线圈串联损耗内阻 $r_0 = 1\\;\\Omega$。试求谐振电容 $C$、空载品质因数 $Q_0$、空载谐振电阻 $R_0$、有载总谐振电阻 $R_p$、有载品质因数 $Q_L$ 及通频带 $B_{0.7}$。",
          "steps": [
            {
              "step": 1,
              "hint": "求感抗 $\\omega_0 L = 2\\pi f_0 L$ 与谐振电容 $C = \\frac{1}{(2\\pi f_0)^2 L}$",
              "derivation": "$$\\omega_0 L = 2\\pi f_0 L = 2\\pi\\times 10\\times 10^6 \\times 2\\times 10^{-6} = 40\\pi \\approx 125.66\\;\\Omega$$ $$C = \\frac{1}{\\omega_0^2 L} = \\frac{1}{(2\\pi\\times 10^7)^2 \\times 2\\times 10^{-6}} \\approx 126.65\\text{ pF}$$"
            },
            {
              "step": 2,
              "hint": "由线圈内阻 $r_0$ 算 $Q_0 = \\frac{\\omega_0 L}{r_0}$ 与空载谐振电阻 $R_0 = Q_0\\omega_0 L = \\frac{(\\omega_0 L)^2}{r_0}$",
              "derivation": "$$Q_0 = \\frac{\\omega_0 L}{r_0} = \\frac{125.66}{1} \\approx 125.66,\\quad R_0 = \\frac{(\\omega_0 L)^2}{r_0} = \\frac{125.66^2}{1} \\approx 15.791\\text{ k}\\Omega$$"
            },
            {
              "step": 3,
              "hint": "先合并外接两并联电阻 $R_{\\text{外}} = R_s \\parallel R_L = \\frac{R_s R_L}{R_s + R_L}$，再与 $R_0$ 并联求 $R_p = R_0 \\parallel R_s \\parallel R_L$",
              "derivation": "$$R_{\\text{外}} = R_s \\parallel R_L = \\frac{20 \\times 20}{20 + 20} = 10\\text{ k}\\Omega$$ $$R_p = R_0 \\parallel R_{\\text{外}} = \\frac{R_0 R_{\\text{外}}}{R_0 + R_{\\text{外}}} = \\frac{15.791 \\times 10}{15.791 + 10} \\approx 6.123\\text{ k}\\Omega$$"
            },
            {
              "step": 4,
              "hint": "由 $Q_L = \\frac{R_p}{\\omega_0 L}$ 与 $B_{0.7} = \\frac{f_0}{Q_L}$ 求有载品质因数与通频带",
              "derivation": "$$Q_L = \\frac{R_p}{\\omega_0 L} = \\frac{6123}{125.66} \\approx 48.72,\\quad B_{0.7} = \\frac{f_0}{Q_L} = \\frac{10\\text{ MHz}}{48.72} \\approx 205.2\\text{ kHz}$$"
            }
          ],
          "finalAnswer": "$C \\approx 126.65\\text{ pF},\\; Q_0 \\approx 125.66,\\; R_0 \\approx 15.791\\text{ k}\\Omega,\\; R_p \\approx 6.123\\text{ k}\\Omega,\\; Q_L \\approx 48.72,\\; B_{0.7} \\approx 205.2\\text{ kHz}$",
          "scoringPoints": [
            "正确求得 $C = 126.65\\text{ pF}$ 与 $R_0 = 15.791\\text{ k}\\Omega$（4分）",
            "不漏接信号源内阻 $R_s$，正确算出 $R_p = R_0 \\parallel R_s \\parallel R_L = 6.123\\text{ k}\\Omega$（3分）",
            "算对 $Q_L = 48.72$ 与 $B_{0.7} = 205.2\\text{ kHz}$（3分）"
          ]
        }
      ]
    },
    {
      "id": "bp-ch4",
      "order": 2,
      "chapter": "第 4 章",
      "chapterCode": "CH4",
      "title": "大题 2：丙类高频功放临界查表计算（严守 K1 系数 1/2）",
      "scoreWeight": "约 12 分",
      "anchorSource": "教材 P109、P141–142 余弦脉冲表 & P144 习题 4-5（考场附摘录表）",
      "fixedRoutine": {
        "roiBadge": "3步查表流水线 · 写公式稳捡分",
        "sourceTruth": "今年新考法（试卷摘录教材 P141–142 余弦脉冲表反推 $\\theta_c$）；同类教材原题见 P144 习题 4-5（正向查表）",
        "steps": [
          "第1步：算直流分解系数 $\\alpha_0(\\theta_c) = \\frac{I_{C0}}{I_{cM}}$，在试卷摘录表反查 $\\theta_c$ 并同行读取 $\\alpha_1(\\theta_c)$",
          "第2步：算基波电流振幅 $I_{c1m} = I_{cM}\\alpha_1(\\theta_c)$，再严格按口径 K1 算 $P_o = \\frac{1}{2} I_{c1m}^2 R_p$（绝不漏系数 $1/2$！）",
          "第3步：算直流供给功率 $P_= = V_{CC} I_{C0}$、集电极效率 $\\eta_c = \\frac{P_o}{P_=}\\times 100\\%$（自检必有 $\\eta_c < 100\\%$）及管耗 $P_c = P_= - P_o$"
        ],
        "partialCreditTip": "考场保底捡分：即使多位小数乘法来不及算完，把 $\\alpha_0 = I_{C0}/I_{cM}$ 查出的 $\\theta_c, \\alpha_1$ 和 $I_{c1m}$、$P_o=\\frac{1}{2}I_{c1m}^2 R_p$、$P_= = V_{CC}I_{C0}$、$\\eta_c$ 全列清，稳拿大半步骤分！"
      },
      "formulaCards": [
        {
          "name": "查表反推导通角",
          "latex": "$$\\alpha_0(\\theta_c) = \\frac{I_{C0}}{I_{cM}} \\xrightarrow{\\text{查 P141–142 表}} \\theta_c,\\; \\alpha_1(\\theta_c),\\; g_1(\\theta_c)$$",
          "note": "若已知 $\\theta_c$ 与 $I_{C0}$，则先查 $\\alpha_0$ 反求 $I_{cM} = I_{C0}/\\alpha_0$"
        },
        {
          "name": "基波电流与输出功率（口径 K1）",
          "latex": "$$I_{c1m} = I_{cM}\\alpha_1(\\theta_c),\\quad P_o = \\frac{1}{2} I_{c1m}^2 R_p = \\frac{1}{2} U_{cm} I_{c1m}$$",
          "note": "严禁漏掉系数 $1/2$！符号统一用 $I_{cM}, \\theta_c, I_{C0}, I_{c1m}$"
        },
        {
          "name": "直流电源功率与效率",
          "latex": "$$P_= = V_{CC} I_{C0},\\quad \\eta_c = \\frac{P_o}{P_=}\\times 100\\%,\\quad P_c = P_= - P_o$$",
          "note": "自检铁律：正常功放必满足 $0 < \\eta_c < 100\\%$ 且 $U_{cm} = I_{c1m}R_p < V_{CC}$"
        }
      ],
      "pitfalls": [
        "【口径 K1 铁律】基波输出功率公式必须是 $P_o = \\frac{1}{2} I_{c1m}^2 R_p$！课堂口述曾漏念 $1/2$，若漏乘会导致算出的效率翻倍甚至超过 $100\\%$。",
        "【查表行号防错】查 $\\alpha_0$ 找 $\\theta_c$ 时务必盯紧表头列名，不要把 $\\cos\\theta$ 或 $\\alpha_1$ 列误当成 $\\alpha_0$ 列。",
        "【单位一致性】$I_{C0}, I_{cM}, I_{c1m}$ 若以 $\\text{mA}$ 给出，代入功率计算前必须统一换算为 $\\text{A}$（$1\\text{ mA}=10^{-3}\\text{ A}$）。"
      ],
      "lookupDrills": [
        {
          "id": "LD-01",
          "given": "$I_{C0}=253\\text{ mA},\\; I_{cM}=1.0\\text{ A}$",
          "alpha0": 0.253,
          "targetThetaDeg": 70,
          "expectedAlpha1": 0.436,
          "expectedG1": 1.73,
          "tip": "先算 $\\alpha_0 = 0.253/1.0 = 0.253$，查表得 $\\theta_c = 70^\\circ$（最佳导通角下限）。"
        },
        {
          "id": "LD-02",
          "given": "$I_{C0}=269\\text{ mA},\\; I_{cM}=1.0\\text{ A}$",
          "alpha0": 0.269,
          "targetThetaDeg": 75,
          "expectedAlpha1": 0.455,
          "expectedG1": 1.69,
          "tip": "$\\alpha_0 = 0.269 \\Rightarrow \\theta_c = 75^\\circ$，同行读 $\\alpha_1=0.455,\\; g_1=1.69$。"
        },
        {
          "id": "LD-03",
          "given": "$I_{C0}=143\\text{ mA},\\; I_{cM}=500\\text{ mA}$",
          "alpha0": 0.286,
          "targetThetaDeg": 80,
          "expectedAlpha1": 0.472,
          "expectedG1": 1.65,
          "tip": "$\\alpha_0 = 143/500 = 0.286 \\Rightarrow \\theta_c = 80^\\circ$（最佳导通角上限），$\\alpha_1=0.472$。"
        },
        {
          "id": "LD-04",
          "given": "$\\theta_c = 90^\\circ$（乙类临界，习题 4-5）",
          "alpha0": 0.319,
          "targetThetaDeg": 90,
          "expectedAlpha1": 0.5,
          "expectedG1": 1.57,
          "tip": "$\\theta_c=90^\\circ$ 时 $\\alpha_0=0.319,\\; \\alpha_1=0.500,\\; g_1=1.57$。"
        }
      ],
      "examples": [
        {
          "id": "BP-CH4-EX1",
          "isTextbookOriginal": false,
          "originBadge": "🎯 今年新考法固定套路（查表反推 θc）",
          "tag": "期末核心母题（临界查表反推 θc）",
          "title": "已知 $V_{CC}, I_{C0}, I_{cM}, R_p$ 查表求 $\\theta_c, I_{c1m}, P_o, P_=, \\eta_c, P_c$",
          "problem": "某丙类谐振高频功率放大器工作在临界状态，已知集电极直流电源电压 $V_{CC} = 24\\text{ V}$，集电极直流分量 $I_{C0} = 269\\text{ mA}$，集电极余弦脉冲峰值 $I_{cM} = 1000\\text{ mA}$，谐振负载电阻 $R_p = 50\\;\\Omega$。借助《余弦脉冲分解系数表》，试求导通角 $\\theta_c$、基波电流振幅 $I_{c1m}$、基波输出功率 $P_o$、直流电源供给功率 $P_=$、集电极效率 $\\eta_c$ 及集电极损耗功率 $P_c$。",
          "steps": [
            {
              "step": 1,
              "hint": "先算直流分解系数 $\\alpha_0(\\theta_c) = I_{C0}/I_{cM}$，在 P142 查表反推 $\\theta_c$ 并读取 $\\alpha_1$",
              "derivation": "$$\\alpha_0(\\theta_c) = \\frac{I_{C0}}{I_{cM}} = \\frac{269\\text{ mA}}{1000\\text{ mA}} = 0.269 \\xrightarrow{\\text{查表}} \\theta_c = 75^\\circ,\\quad \\alpha_1(75^\\circ) = 0.455$$"
            },
            {
              "step": 2,
              "hint": "算基波电流振幅 $I_{c1m}$ 并核验集电极电压振幅 $U_{cm} < V_{CC}$",
              "derivation": "$$I_{c1m} = I_{cM}\\alpha_1(75^\\circ) = 1.0\\times 0.455 = 0.455\\text{ A} = 455\\text{ mA}$$ $$U_{cm} = I_{c1m}R_p = 0.455\\times 50 = 22.75\\text{ V} < V_{CC}=24\\text{ V}\\;(\\xi = 0.948\\text{ 合理})$$"
            },
            {
              "step": 3,
              "hint": "严守口径 K1（必乘 $1/2$）求基波输出功率 $P_o$ 与直流供给功率 $P_=$",
              "derivation": "$$P_o = \\frac{1}{2} I_{c1m}^2 R_p = \\frac{1}{2}\\times 0.455^2 \\times 50 = 25\\times 0.207025 \\approx 5.176\\text{ W}$$ $$P_= = V_{CC} I_{C0} = 24\\times 0.269 = 6.456\\text{ W}$$"
            },
            {
              "step": 4,
              "hint": "计算集电极效率 $\\eta_c$ 与集电极管耗 $P_c$",
              "derivation": "$$\\eta_c = \\frac{P_o}{P_=}\\times 100\\% = \\frac{5.176}{6.456}\\times 100\\% \\approx 80.17\\%,\\quad P_c = P_= - P_o = 6.456 - 5.176 = 1.280\\text{ W}$$"
            }
          ],
          "finalAnswer": "$\\theta_c = 75^\\circ,\\; I_{c1m} = 455\\text{ mA},\\; P_o \\approx 5.176\\text{ W},\\; P_= = 6.456\\text{ W},\\; \\eta_c \\approx 80.17\\%,\\; P_c \\approx 1.280\\text{ W}$",
          "scoringPoints": [
            "算对 $\\alpha_0=0.269$ 并查出 $\\theta_c=75^\\circ, \\alpha_1=0.455$（3分）",
            "算对 $I_{c1m}=0.455\\text{ A}$（2分）",
            "写出 $P_o=\\frac{1}{2}I_{c1m}^2 R_p$ 并算对 $5.176\\text{ W}$（3分）",
            "算对 $P_=, \\eta_c, P_c$（4分）"
          ]
        },
        {
          "id": "BP-CH4-EX2",
          "isTextbookOriginal": true,
          "originBadge": "📘 教材原题关联：P144 习题 4-5（旧正向查表法）",
          "tag": "教材 P144 习题 4-5（1/2 口径反证铁例）",
          "title": "已知 $\\theta_c = 90^\\circ, I_{C0}, R_p, V_{CC}$ 反向求 $I_{cM}$ 及功率效率",
          "problem": "（教材 P144 习题 4-5 关联）某高频功放工作在临界状态，已知 $V_{CC} = 30\\text{ V}$，$R_p = 200\\;\\Omega$，$I_{C0} = 90\\text{ mA}$，导通角 $\\theta_c = 90^\\circ$。求 $I_{cM}, I_{c1m}, P_o, P_=, \\eta_c$，并验证若漏乘 $1/2$ 会出现何种荒谬结果。",
          "steps": [
            {
              "step": 1,
              "hint": "查表 $\\theta_c = 90^\\circ$ 得 $\\alpha_0 = 0.319,\\; \\alpha_1 = 0.500$，反算 $I_{cM}$ 与 $I_{c1m}$",
              "derivation": "$$I_{cM} = \\frac{I_{C0}}{\\alpha_0(90^\\circ)} = \\frac{90}{0.319} \\approx 282.13\\text{ mA},\\quad I_{c1m} = I_{cM}\\alpha_1(90^\\circ) \\approx 141.07\\text{ mA}$$"
            },
            {
              "step": 2,
              "hint": "代入含 $1/2$ 的正确公式求 $P_o, P_=, \\eta_c$",
              "derivation": "$$P_o = \\frac{1}{2} I_{c1m}^2 R_p = \\frac{1}{2}\\times 0.14107^2 \\times 200 \\approx 1.990\\text{ W},\\quad P_= = 30\\times 0.090 = 2.70\\text{ W}$$ $$\\eta_c = \\frac{1.990}{2.70}\\times 100\\% \\approx 73.70\\%$$"
            },
            {
              "step": 3,
              "hint": "【K1 反证检验】若按口述误漏 $1/2$，效率会怎样？",
              "derivation": "$$P_{o,\\text{错}} = I_{c1m}^2 R_p \\approx 3.980\\text{ W} \\implies \\eta_{c,\\text{错}} = \\frac{3.980}{2.70} \\approx 147.40\\% > 100\\%\\;(\\text{违背能量守恒！})$$"
            }
          ],
          "finalAnswer": "$I_{cM} \\approx 282.13\\text{ mA},\\; I_{c1m} \\approx 141.07\\text{ mA},\\; P_o \\approx 1.990\\text{ W},\\; P_= = 2.70\\text{ W},\\; \\eta_c \\approx 73.70\\%$（漏 $1/2$ 将错得 $147.40\\%>100\\%$）",
          "scoringPoints": [
            "查表正确取 $\\alpha_0=0.319, \\alpha_1=0.500$（3分）",
            "正确算出 $I_{cM}$ 与 $I_{c1m}$（3分）",
            "正确带入 $1/2$ 算出 $P_o=1.990\\text{ W}$ 与 $\\eta_c=73.70\\%$（6分）"
          ]
        }
      ]
    },
    {
      "id": "bp-ch6",
      "order": 3,
      "chapter": "第 6 章",
      "chapterCode": "CH6",
      "title": "大题 3：二极管大信号包络检波器综合计算（严守口径 K3）",
      "scoreWeight": "约 12 分",
      "anchorSource": "教材 P185 式(6.1.4–5)、P209 图 6.5.1、P211 式(6.5.16)、P212 式(6.5.18–20)",
      "fixedRoutine": {
        "roiBadge": "前两问纯送分 · 4步套式+选项自检",
        "sourceTruth": "无现成单道课后原题，而是直接串联教材 P185 + P209–212 正文四条核心公式（$U_{BZ}=0$，试卷配立方根选项自检）",
        "steps": [
          "第1步：直接读出或除以 $2\\pi$ 写出载频 $f_c = \\frac{\\omega_c}{2\\pi}$、调制频率 $F = \\frac{\\Omega}{2\\pi}$ 与载波峰值 $U_{cm}$",
          "第2步：算调幅指数 $m_a = \\frac{U_{m\\max} - U_{m\\min}}{U_{m\\max} + U_{m\\min}}$（或由表达式直接读出并核验 $0 < m_a \\le 1$）",
          "第3步：在 $U_{BZ}=0$ 下手算 $\\frac{3\\pi r_d}{R}$，按 $\\theta \\approx \\sqrt[3]{\\frac{3\\pi r_d}{R}}\\;(\\text{rad})$ 对照试卷立方根选项自检，再用弧度/对应角度求 $K_d = \\cos\\theta$",
          "第4步：直接代回 $u_o(t) = K_d U_{cm}(1 + m_a\\cos\\Omega t)$ 写出输出表达式（含直流 $K_d U_{cm}$ 与音频振幅 $K_d m_a U_{cm}$）"
        ],
        "partialCreditTip": "考场保底捡分：第 1、2 问（求 $f_c, F, U_{m\\max}, U_{m\\min}, m_a$）完全不用开方、属于纯送分；第 3 问先写出 $\\theta \\approx \\sqrt[3]{3\\pi r_d/R}$ 和 $K_d=\\cos\\theta$ 即可稳拿步骤分！"
      },
      "formulaCards": [
        {
          "name": "AM 波载频、调制频与调幅指数",
          "latex": "$$u_i(t) = U_{cm}(1+m_a\\cos\\Omega t)\\cos\\omega_c t,\\quad f_c=\\frac{\\omega_c}{2\\pi},\\; F=\\frac{\\Omega}{2\\pi},\\; m_a=\\frac{U_{m\\max}-U_{m\\min}}{U_{m\\max}+U_{m\\min}}$$",
          "note": "若给包络最值，则载波峰值 $U_{cm} = (U_{m\\max}+U_{m\\min})/2$"
        },
        {
          "name": "导通角近似公式（口径 K3）",
          "latex": "$$\\theta \\approx \\sqrt[3]{\\frac{3\\pi r_d}{R}}\\;(\\text{rad}),\\quad \\text{条件：}U_{BZ}=0\\text{ 且 }\\theta < \\frac{\\pi}{6}\\approx 0.5236\\text{ rad}$$",
          "note": "死区电压记号锁定 $U_{BZ}=0$；结果单位为**弧度**"
        },
        {
          "name": "电压传输系数与检波输出",
          "latex": "$$K_d = \\cos\\theta,\\quad u_o(t) = K_d U_{cm}(1 + m_a\\cos\\Omega t)$$",
          "note": "直流分量 $U_{o0} = K_d U_{cm}$，低频音频振幅 $U_{\\Omega o m} = K_d m_a U_{cm}$"
        }
      ],
      "pitfalls": [
        "【口径 K3 弧度/角度坑】式(6.5.16) 算出的 $\\theta$ 是**弧度（rad）**！如 $\\theta = 0.455\\text{ rad} \\approx 26.1^\\circ$，其 $\\cos(0.455\\text{ rad}) \\approx 0.898$；若误当成 $0.455^\\circ$ 则算出 $\\cos(0.455^\\circ)=0.99997$ 彻底算错！",
        "【禁计算器自检技巧】考场不许带计算器，试卷会提供 3–4 个立方根参考值（并可能附对应 $\\cos\\theta$）。先手算被开方数 $3\\pi r_d / R$（取 $\\pi\\approx 3.1416$），再与选项精确匹配。",
        "【符号锁定】死区电压按教材统一写 $U_{BZ}=0$；调幅指数须检验 $0 < m_a \\le 1$ 确认无过调幅失真。"
      ],
      "examples": [
        {
          "id": "BP-CH6-EX1",
          "isTextbookOriginal": false,
          "originBadge": "🎯 同考法自编母题（串考教材 P185 + P209–212 四式）",
          "tag": "标准母题（表达式型 + 立方根自检）",
          "title": "给定 AM 表达式与 $R=10\\text{ k}\\Omega, r_d=100\\;\\Omega$ 求 $f_c, F, m_a, \\theta, K_d, u_o(t)$",
          "problem": "某二极管大信号包络检波器（忽略死区电压 $U_{BZ}=0$），二极管导通电阻 $r_d = 100\\;\\Omega$，负载电阻 $R = 10\\text{ k}\\Omega$。输入普通调幅波 $u_i(t) = 10(1 + 0.5\\cos 2\\pi\\times 10^3 t)\\cos(2\\pi\\times 10^6 t)\\;\\text{(V)}$。试求：(1) 载频 $f_c$、调制频率 $F$、包络最值与调幅指数 $m_a$；(2) 导通角 $\\theta$ 与电压传输系数 $K_d$；(3) 检波输出电压 $u_o(t)$（含直流分量与低频音频振幅）。",
          "cbrtOptions": [
            {
              "key": "A",
              "radicand": "0.0628",
              "thetaRad": 0.3975,
              "thetaDeg": 22.78,
              "cosTheta": 0.922,
              "isCorrect": false
            },
            {
              "key": "B",
              "radicand": "0.09425",
              "thetaRad": 0.4551,
              "thetaDeg": 26.07,
              "cosTheta": 0.8982,
              "isCorrect": true
            },
            {
              "key": "C",
              "radicand": "0.1257",
              "thetaRad": 0.5009,
              "thetaDeg": 28.7,
              "cosTheta": 0.8771,
              "isCorrect": false
            },
            {
              "key": "D",
              "radicand": "0.04712",
              "thetaRad": 0.3612,
              "thetaDeg": 20.7,
              "cosTheta": 0.9355,
              "isCorrect": false
            }
          ],
          "steps": [
            {
              "step": 1,
              "hint": "对照教材 P185 式(6.1.4) 标准式 $u_i(t) = U_{cm}(1+m_a\\cos\\Omega t)\\cos\\omega_c t$ 求 $f_c, F, U_{m\\max}, U_{m\\min}, m_a$",
              "derivation": "$$u_i(t) = U_{cm}(1+m_a\\cos\\Omega t)\\cos\\omega_c t \\implies U_{cm}=10\\text{ V},\\; \\omega_c=2\\pi\\times 10^6\\text{ rad/s},\\; \\Omega=2\\pi\\times 10^3\\text{ rad/s}$$ $$f_c = \\frac{\\omega_c}{2\\pi} = \\frac{2\\pi\\times 10^6}{2\\pi} = 1\\text{ MHz},\\quad F = \\frac{\\Omega}{2\\pi} = \\frac{2\\pi\\times 10^3}{2\\pi} = 1\\text{ kHz}$$ $$U_{m\\max} = U_{cm}(1+m_a) = 10\\times(1+0.5) = 15\\text{ V},\\quad U_{m\\min} = U_{cm}(1-m_a) = 10\\times(1-0.5) = 5\\text{ V}$$ $$m_a = \\frac{U_{m\\max}-U_{m\\min}}{U_{m\\max}+U_{m\\min}} = \\frac{15-5}{15+5} = 0.50 \\le 1\\;(\\text{无过调幅})$$"
            },
            {
              "step": 2,
              "hint": "按口径 K3（$U_{BZ}=0$，教材 P211 式 6.5.16）列导通角公式 $\\theta \\approx \\sqrt[3]{\\frac{3\\pi r_d}{R}}$ 并对照立方根选项自检",
              "derivation": "$$\\theta \\approx \\sqrt[3]{\\frac{3\\pi r_d}{R}} = \\sqrt[3]{\\frac{3\\times 3.1416\\times 100}{10000}} = \\sqrt[3]{0.09425} \\approx 0.4551\\text{ rad}\\;(26.07^\\circ < 30^\\circ)$$"
            },
            {
              "step": 3,
              "hint": "按教材 P212 式(6.5.19) 列公式 $K_d = \\cos\\theta$（注意弧度与角度制统一！）",
              "derivation": "$$K_d = \\cos\\theta = \\cos(0.4551\\text{ rad}) = \\cos(26.07^\\circ) \\approx 0.8982$$"
            },
            {
              "step": 4,
              "hint": "按教材 P212 式(6.5.18) 列输出电压公式 $u_o(t) = K_d U_{cm}(1+m_a\\cos\\Omega t)$ 及直流、音频分量公式",
              "derivation": "$$u_o(t) = K_d U_{cm}(1+m_a\\cos\\Omega t) = 0.8982\\times 10(1 + 0.5\\cos 2\\pi\\times 10^3 t) \\approx 8.98 + 4.49\\cos(2\\pi\\times 10^3 t)\\;\\text{(V)}$$ $$U_{o0} = K_d U_{cm} = 0.8982\\times 10 \\approx 8.98\\text{ V},\\quad U_{\\Omega o m} = K_d m_a U_{cm} = 0.8982\\times 0.5\\times 10 \\approx 4.49\\text{ V}$$"
            }
          ],
          "finalAnswer": "$f_c=1\\text{ MHz},\\; F=1\\text{ kHz},\\; m_a=0.5,\\; \\theta\\approx 0.4551\\text{ rad} (26.07^\\circ),\\; K_d\\approx 0.8982,\\; u_o(t)\\approx 8.98(1+0.5\\cos 2\\pi\\times 10^3 t)\\text{ V}$（直流 $8.98\\text{ V}$，低频振幅 $4.49\\text{ V}$）",
          "scoringPoints": [
            "求对 $f_c, F, m_a$（3分）",
            "正确算出 $3\\pi r_d/R=0.09425$ 并选对立方根 $\\theta\\approx 0.455\\text{ rad}$（4分）",
            "正确求得 $K_d=\\cos\\theta\\approx 0.898$（2分）",
            "写出完整 $u_o(t)$ 表达式及直流/交流幅值（3分）"
          ]
        },
        {
          "id": "BP-CH6-EX2",
          "isTextbookOriginal": false,
          "originBadge": "🔁 示波器最值换数变式",
          "tag": "变式题（波形最值反推型 + 立方根自检）",
          "title": "已知示波器测得包络最值 $U_{m\\max}=16\\text{ V}, U_{m\\min}=4\\text{ V}$ 与 $R=20\\text{ k}\\Omega$",
          "problem": "用示波器测得输入二极管大信号包络检波器（$U_{BZ}=0, r_d=100\\;\\Omega, R=20\\text{ k}\\Omega$）的 AM 波形最大包络幅值 $U_{m\\max} = 16\\text{ V}$、最小包络幅值 $U_{m\\min} = 4\\text{ V}$，调制音频频率 $F = 2\\text{ kHz}$。试求：(1) 载波峰值 $U_{cm}$ 与调幅指数 $m_a$；(2) 导通角 $\\theta$ 与检波传输系数 $K_d$；(3) 检波后输出的直流电压与音频交流电压振幅。",
          "cbrtOptions": [
            {
              "key": "A",
              "radicand": "0.04712",
              "thetaRad": 0.3612,
              "thetaDeg": 20.7,
              "cosTheta": 0.9355,
              "isCorrect": true
            },
            {
              "key": "B",
              "radicand": "0.09425",
              "thetaRad": 0.4551,
              "thetaDeg": 26.07,
              "cosTheta": 0.8982,
              "isCorrect": false
            },
            {
              "key": "C",
              "radicand": "0.03142",
              "thetaRad": 0.3155,
              "thetaDeg": 18.08,
              "cosTheta": 0.9506,
              "isCorrect": false
            },
            {
              "key": "D",
              "radicand": "0.01571",
              "thetaRad": 0.2505,
              "thetaDeg": 14.35,
              "cosTheta": 0.9688,
              "isCorrect": false
            }
          ],
          "steps": [
            {
              "step": 1,
              "hint": "列包络最值公式 $U_{cm} = \\frac{U_{m\\max}+U_{m\\min}}{2}$ 与 $m_a = \\frac{U_{m\\max}-U_{m\\min}}{U_{m\\max}+U_{m\\min}}$ 求载波峰值与调幅指数",
              "derivation": "$$U_{cm} = \\frac{U_{m\\max}+U_{m\\min}}{2} = \\frac{16+4}{2} = 10\\text{ V}$$ $$m_a = \\frac{U_{m\\max}-U_{m\\min}}{U_{m\\max}+U_{m\\min}} = \\frac{16-4}{16+4} = 0.60 \\le 1$$"
            },
            {
              "step": 2,
              "hint": "按口径 K3 列公式 $\\theta \\approx \\sqrt[3]{\\frac{3\\pi r_d}{R}}$ 与 $K_d = \\cos\\theta$，并匹配立方根选项自检",
              "derivation": "$$\\theta \\approx \\sqrt[3]{\\frac{3\\pi r_d}{R}} = \\sqrt[3]{\\frac{3\\times 3.1416\\times 100}{20000}} = \\sqrt[3]{0.04712} \\approx 0.3612\\text{ rad}\\;(20.70^\\circ < 30^\\circ)$$ $$K_d = \\cos\\theta = \\cos(0.3612\\text{ rad}) = \\cos(20.70^\\circ) \\approx 0.9355$$"
            },
            {
              "step": 3,
              "hint": "列公式 $U_{o0}=K_d U_{cm}$、$U_{\\Omega o m}=K_d m_a U_{cm}$、$\\Omega=2\\pi F$ 与 $u_o(t)=K_d U_{cm}(1+m_a\\cos\\Omega t)$ 得出结果",
              "derivation": "$$U_{o0} = K_d U_{cm} = 0.9355\\times 10 = 9.355 \\approx 9.36\\text{ V},\\quad U_{\\Omega o m} = K_d m_a U_{cm} = 0.9355\\times 0.60\\times 10 = 5.613 \\approx 5.61\\text{ V}$$ $$\\Omega = 2\\pi F = 2\\pi\\times 2\\times 10^3 = 4\\pi\\times 10^3\\text{ rad/s}$$ $$u_o(t) = K_d U_{cm}(1+m_a\\cos\\Omega t) = U_{o0} + U_{\\Omega o m}\\cos\\Omega t \\approx 9.36 + 5.61\\cos(4\\pi\\times 10^3 t)\\;\\text{(V)}$$"
            }
          ],
          "finalAnswer": "$U_{cm}=10\\text{ V},\\; m_a=0.60,\\; \\theta\\approx 0.3612\\text{ rad} (20.70^\\circ),\\; K_d\\approx 0.9355,\\; U_{o0}\\approx 9.36\\text{ V},\\; U_{\\Omega o m}\\approx 5.61\\text{ V}$",
          "scoringPoints": [
            "正确反推 $U_{cm}=10\\text{ V}$ 与 $m_a=0.6$（3分）",
            "算对 $3\\pi r_d/R=0.04712$ 并匹配 $\\theta\\approx 0.361\\text{ rad}$（4分）",
            "算对 $K_d\\approx 0.9355$ 与直流/音频输出（5分）"
          ]
        }
      ]
    },
    {
      "id": "bp-ch7",
      "order": 4,
      "chapter": "第 7 章",
      "chapterCode": "CH7",
      "title": "大题 4：比例鉴频器综合分析与计算（口径 K4 + 纠偏 P277）",
      "scoreWeight": "约 10 分",
      "anchorSource": "教材 P276–282（图 7.6.11，式 7.6.11–12）& 第 7 章 PPT Slide 109–115",
      "reducedScopeNotice": "【明确降难】本大题不考手绘完整矢量图，也不考繁琐的耦合回路复阻抗电路推导！紧扣以下四大模块化考点与定量算例即可满分。",
      "fixedRoutine": {
        "roiBadge": "高ROI背诵满分 · 4大必考得分点",
        "sourceTruth": "已明确降难（不考手画矢量图与繁琐推导）；老师录音点名拆考 4 块：两大特点、二极管输入/输出电压式、三态极性与 S 曲线、四级信号链路（P280 三处改动仅作看图助记）",
        "steps": [
          "得分点①（两大特点）：很强的抑制**寄生调幅**能力 + **自动限幅**功能",
          "得分点②（核心电压式 · 点名2遍）：$\\dot{U}_{D1}=\\dot{U}_1+\\frac{\\dot{U}_{ab}}{2},\\; \\dot{U}_{D2}=-\\dot{U}_1+\\frac{\\dot{U}_{ab}}{2}$；$U_{C3}=K_d|\\dot{U}_{D1}|,\\; U_{C4}=K_d|\\dot{U}_{D2}|,\\; U_{DC}=U_{C3}+U_{C4}$；$u_o=\\frac{1}{2}K_d(|\\dot{U}_{D2}|-|\\dot{U}_{D1}|)=\\frac{1}{2}U_{DC}\\left(\\frac{2}{1+|\\dot{U}_{D1}|/|\\dot{U}_{D2}|}-1\\right)$",
          "得分点③（频偏三态与 S 曲线 · 纠偏 P277）：$f=f_c \\Rightarrow u_o=0$；$f>f_c \\Rightarrow |\\dot{U}_{D1}|\\downarrow, |\\dot{U}_{D2}|\\uparrow, u_o>0$；$f<f_c \\Rightarrow |\\dot{U}_{D1}|\\uparrow, |\\dot{U}_{D2}|\\downarrow, u_o<0$（一、三象限正 S 形，与相位鉴频反相半幅）",
          "得分点④（四级信号变换链路 · 念2遍）：$\\text{调频波 (FM)} \\to \\text{调相调频波 (PM-FM, }u_{ab}\\text{ 处)} \\to \\text{调幅调频波 (AM-FM)} \\to \\text{原调制信号 } u_\\Omega(t)$"
        ],
        "partialCreditTip": "考场保底捡分：P280 三处改动（并 $C_0$、反 $D_2$、断 $d,e$）只需看图帮你记住上面的式子，不用死背大段文字；把这 4 个录音点名必考得分点背熟，10 分钟稳吃 8–10 分！"
      },
      "formulaCards": [
        {
          "name": "两检波二极管高频输入电压（录音点名 2 遍）",
          "latex": "$$\\dot{U}_{D1} = \\dot{U}_1 + \\frac{\\dot{U}_{ab}}{2},\\quad \\dot{U}_{D2} = -\\dot{U}_1 + \\frac{\\dot{U}_{ab}}{2} = -\\left(\\dot{U}_1 - \\frac{\\dot{U}_{ab}}{2}\\right)$$",
          "note": "初级 $\\dot{U}_1$ 与次级半电压 $\\pm\\dot{U}_{ab}/2$ 矢量叠加，把 PM-FM 变成 AM-FM"
        },
        {
          "name": "检波支路与直流和电压",
          "latex": "$$U_{C3} = K_d |\\dot{U}_{D1}|,\\quad U_{C4} = K_d |\\dot{U}_{D2}|,\\quad U_{DC} = U_{C3} + U_{C4}$$",
          "note": "二极管 $D_2$ 反接后两支路直流电压极性相同相加"
        },
        {
          "name": "比例鉴频输出（式 7.6.11）",
          "latex": "$$u_o = U_{C4} - \\frac{U_{DC}}{2} = \\frac{1}{2}(U_{C4} - U_{C3}) = \\frac{1}{2} K_d(|\\dot{U}_{D2}| - |\\dot{U}_{D1}|)$$",
          "note": "输出幅值为相位鉴频器 $u_{o,\\text{相位}} = K_d(|\\dot{U}_{D1}|-|\\dot{U}_{D2}|)$ 的一半且**极性相反**"
        },
        {
          "name": "自动限幅比例式（式 7.6.12）",
          "latex": "$$u_o = \\frac{1}{2} U_{DC}\\left(\\frac{2}{1 + |\\dot{U}_{D1}|/|\\dot{U}_{D2}|} - 1\\right)$$",
          "note": "大电容 $C_0$ 稳住 $U_{DC}$，$u_o$ 仅取决于比值 $|\\dot{U}_{D1}|/|\\dot{U}_{D2}|$，实现自动限幅"
        }
      ],
      "signalChain": [
        {
          "stage": 1,
          "waveform": "调频波 (FM)",
          "block": "输入级（初级回路 $L_1C_1$）",
          "note": "等幅、瞬时频率随 $u_\\Omega(t)$ 变化"
        },
        {
          "stage": 2,
          "waveform": "调相调频波 (PM-FM)",
          "block": "互感耦合双调谐回路（频-相变换）",
          "note": "频率偏移转化为次级电压 $\\dot{U}_{ab}$ 相对 $\\dot{U}_1$ 的附加相移 $\\theta$"
        },
        {
          "stage": 3,
          "waveform": "调幅调频波 (AM-FM)",
          "block": "矢量叠加节点（$\\dot{U}_{D1}, \\dot{U}_{D2}$）",
          "note": "$\\dot{U}_1$ 与 $\\pm\\dot{U}_{ab}/2$ 叠加，将相位变化变为振幅大小变化"
        },
        {
          "stage": 4,
          "waveform": "原调制信号 $u_\\Omega(t)$",
          "block": "双二极管包络检波 + $C_0$ 自动限幅",
          "note": "差分取出 $u_o = \\frac{1}{2}(U_{C4}-U_{C3})$ 还原低频调制信号"
        }
      ],
      "sCurveComparison": {
        "correctionAlert": "【严守口径 K4 · 纠偏教材 P277 印刷笔误】第 7 章 PPT Slide 109 明确标红：教材 P277 倒数第二段误印“$f<f_c$ 时 $u_{D1}$ 随频率增大而增大”；正确结论为在整个线性鉴频区内，$|\\dot{U}_{D1}|$ 随频率升高单调减小、$|\\dot{U}_{D2}|$ 随频率升高单调增大！",
        "rows": [
          {
            "condition": "$f < f_c$",
            "X2Sign": "$X_2 < 0$（容性）",
            "uD1Trend": "$|\\dot{U}_{D1}|$ 增大（$|\\dot{U}_{D1}| > |\\dot{U}_{D2}|$）",
            "uD2Trend": "$|\\dot{U}_{D2}|$ 减小",
            "ratioOutput": "$u_o < 0$（第三象限）",
            "phaseOutput": "$u_{o,\\text{相位}} > 0$（第二象限）"
          },
          {
            "condition": "$f = f_c$",
            "X2Sign": "$X_2 = 0$（谐振）",
            "uD1Trend": "$|\\dot{U}_{D1}| = |\\dot{U}_{D2}|$",
            "uD2Trend": "$|\\dot{U}_{D2}| = |\\dot{U}_{D1}|$",
            "ratioOutput": "$u_o = 0$（过原点）",
            "phaseOutput": "$u_{o,\\text{相位}} = 0$（过原点）"
          },
          {
            "condition": "$f > f_c$",
            "X2Sign": "$X_2 > 0$（感性）",
            "uD1Trend": "$|\\dot{U}_{D1}|$ 减小（$|\\dot{U}_{D1}| < |\\dot{U}_{D2}|$）",
            "uD2Trend": "$|\\dot{U}_{D2}|$ 增大",
            "ratioOutput": "$u_o > 0$（第一象限）",
            "phaseOutput": "$u_{o,\\text{相位}} < 0$（第四象限）"
          }
        ]
      },
      "pitfalls": [
        "【电压公式符号坑】记住口诀助记：$D_2$ 反接 $\\Rightarrow U_{DC}=U_{C3}+U_{C4}$（相加）；输出 $u_o=U_{C4}-\\frac{U_{DC}}{2}=\\frac{1}{2}K_d(|\\dot{U}_{D2}|-|\\dot{U}_{D1}|)$ 是 $D_2$ 减 $D_1$（且带系数 $\\frac{1}{2}$），不要写成相位鉴频器的 $K_d(|\\dot{U}_{D1}|-|\\dot{U}_{D2}|)$！",
        "【口径 K4 反相坑（防 P277 笔误）】比例鉴频器 S 曲线位于一、三象限（$f>f_c \\Rightarrow |\\dot{U}_{D1}|\\downarrow, |\\dot{U}_{D2}|\\uparrow \\Rightarrow u_o>0$），与相位鉴频器（二、四象限）**反相**且幅值为其一半。",
        "【信号链路漏步坑】必须完整写清 4 个波形状态：FM → PM-FM（$u_{ab}$ 处）→ AM-FM（叠加后）→ $u_\\Omega(t)$，不可跳步。"
      ],
      "examples": [
        {
          "id": "BP-CH7-EX1",
          "isTextbookOriginal": false,
          "originBadge": "📋 录音 4 必考得分点全套模板（P280–282 & PPT）",
          "tag": "全套 4 问标准模板（紧扣录音 41:50–47:26）",
          "title": "比例鉴频器四大必考小问：特点、二极管电压式、三态 S 曲线与信号链路",
          "problem": "对照比例鉴频器基本电路（图 7.6.11，不要求画矢量图），回答：(1) 比例鉴频器相比相位鉴频器有哪两大显著特点？(2) 写出两检波二极管输入电压 $\\dot{U}_{D1}, \\dot{U}_{D2}$、检波输出 $U_{C3}, U_{C4}$ 及鉴频总输出 $u_o$ 的表达式（含式 7.6.12）；(3) 说明 $f=f_c, f>f_c, f<f_c$ 时 $|\\dot{U}_{D1}|, |\\dot{U}_{D2}|$ 与 $u_o$ 的变化规律及 S 曲线象限；(4) 写出调频信号经过该电路的逐级信号形态变换链路。",
          "steps": [
            {
              "step": 1,
              "hint": "答两大显著特点（顺带用 $C_0$ 稳住 $U_{DC}$ 解释自动限幅）",
              "derivation": "两大显著特点：① 很强的抑制**寄生调幅**能力；② 具有**自动限幅**功能。（助记：因 $a'b'$ 并接大电容 $C_0$ 稳住 $U_{DC}$ 不变，使输出仅取决于比值 $|\\dot{U}_{D1}|/|\\dot{U}_{D2}|$。）"
            },
            {
              "step": 2,
              "hint": "默写两二极管输入/输出电压与式(7.6.11)、式(7.6.12)",
              "derivation": "$$\\dot{U}_{D1} = \\dot{U}_1 + \\frac{\\dot{U}_{ab}}{2},\\quad \\dot{U}_{D2} = -\\dot{U}_1 + \\frac{\\dot{U}_{ab}}{2}$$ $$U_{C3} = K_d|\\dot{U}_{D1}|,\\quad U_{C4} = K_d|\\dot{U}_{D2}|,\\quad U_{DC} = U_{C3} + U_{C4}$$ $$u_o = U_{C4} - \\frac{U_{DC}}{2} = \\frac{1}{2}K_d(|\\dot{U}_{D2}| - |\\dot{U}_{D1}|) = \\frac{1}{2}U_{DC}\\left(\\frac{2}{1 + |\\dot{U}_{D1}|/|\\dot{U}_{D2}|} - 1\\right)$$"
            },
            {
              "step": 3,
              "hint": "按口径 K4 写出三态增减规律与 S 曲线象限（严防教材 P277 笔误）",
              "derivation": "① $f=f_c$：$|\\dot{U}_{D1}|=|\\dot{U}_{D2}|,\\; u_o=0$；\n② $f>f_c$：$|\\dot{U}_{D1}|$ 减小、$|\\dot{U}_{D2}|$ 增大 $\\implies u_o>0$（第一象限）；\n③ $f<f_c$：$|\\dot{U}_{D1}|$ 增大、$|\\dot{U}_{D2}|$ 减小 $\\implies u_o<0$（第三象限）。\nS 曲线位于**一、三象限**，与相位鉴频器反相且幅值为其一半。"
            },
            {
              "step": 4,
              "hint": "默写四级信号形态变换链路（口诀：先变相，再变幅，包络检出来）",
              "derivation": "$$\\text{调频波 (FM)} \\xrightarrow{\\text{双回路频-相变换}} \\text{调相调频波 (PM-FM, }u_{ab}\\text{ 处)}$$ $$\\xrightarrow{\\text{与 }\\dot{U}_1\\text{ 矢量叠加}} \\text{调幅调频波 (AM-FM)} \\xrightarrow{\\text{包络检波}} \\text{原调制信号 } u_\\Omega(t)$$"
            }
          ],
          "finalAnswer": "见以上四步标准得分要点（特点 2 分 + 电压公式 3 分 + 三态与 S 曲线 3 分 + 四级链路 2 分）。",
          "scoringPoints": [
            "准确写出抑制寄生调幅与自动限幅（2分）",
            "写全 $\\dot{U}_{D1}, \\dot{U}_{D2}, U_{C3}, U_{C4}, U_{DC}$ 与 $u_o$ 表达式（3分）",
            "三态增减与一、三象限 S 曲线完全符合口径 K4（3分）",
            "完整写出 FM→PM-FM→AM-FM→$u_\\Omega(t)$ 链路（2分）"
          ]
        },
        {
          "id": "BP-CH7-EX2",
          "isTextbookOriginal": false,
          "originBadge": "🔁 定量口算 + 自动限幅证明",
          "tag": "定量计算 + 自动限幅证明题",
          "title": "已知 $|\\dot{U}_{D1}|, |\\dot{U}_{D2}|, K_d$ 计算输出电压并用式(7.6.12)验证自动限幅",
          "problem": "某比例鉴频器检波传输系数 $K_d = 0.9$。当输入调频波瞬时频率 $f > f_c$ 时，测得加在两二极管上的高频电压振幅为 $|\\dot{U}_{D1}| = 1.5\\text{ V}$、$|\\dot{U}_{D2}| = 2.5\\text{ V}$。(1) 计算 $U_{C3}, U_{C4}, U_{DC}$、比例鉴频输出 $u_o$ 以及同等条件下相位鉴频器输出 $u_{o,\\text{相位}}$；(2) 若某瞬间因外界干扰导致输入幅度突增为原来的 $1.4$ 倍，大电容 $C_0$ 稳住 $U_{DC}$ 不变，利用式(7.6.12)证明输出 $u_o$ 保持不变。",
          "steps": [
            {
              "step": 1,
              "hint": "先求 $U_{C3}, U_{C4}, U_{DC}$ 及两种鉴频器的输出对比",
              "derivation": "$$U_{C3} = K_d|\\dot{U}_{D1}| = 0.9\\times 1.5 = 1.35\\text{ V},\\quad U_{C4} = K_d|\\dot{U}_{D2}| = 0.9\\times 2.5 = 2.25\\text{ V}$$ $$U_{DC} = U_{C3} + U_{C4} = 3.60\\text{ V},\\quad u_o = \\frac{1}{2}(2.25 - 1.35) = +0.45\\text{ V}$$ $$u_{o,\\text{相位}} = K_d(|\\dot{U}_{D1}| - |\\dot{U}_{D2}|) = 0.9\\times(1.5 - 2.5) = -0.90\\text{ V}\\;(\\text{幅值两倍且反相！})$$"
            },
            {
              "step": 2,
              "hint": "输入幅值突增 $1.4$ 倍后代入式(7.6.12)验算自动限幅",
              "derivation": "幅值同增 $1.4$ 倍后 $|\\dot{U}'_{D1}|=2.1\\text{ V},\\; |\\dot{U}'_{D2}|=3.5\\text{ V}$，但比值恒定：$$\\frac{|\\dot{U}'_{D1}|}{|\\dot{U}'_{D2}|} = \\frac{2.1}{3.5} = \\frac{1.5}{2.5} = 0.6$$ 因 $C_0$ 时间常数很大稳住 $U_{DC}=3.60\\text{ V}$ 不变，代入式(7.6.12)：$$u'_o = \\frac{1}{2}\\times 3.60\\left(\\frac{2}{1 + 0.6} - 1\\right) = 1.80\\times(1.25 - 1) = +0.45\\text{ V} = u_o$$"
            }
          ],
          "finalAnswer": "$U_{C3}=1.35\\text{ V},\\; U_{C4}=2.25\\text{ V},\\; U_{DC}=3.60\\text{ V},\\; u_o=+0.45\\text{ V}$（相位鉴频器 $-0.90\\text{ V}$）；受 $1.4\\times$ 寄生调幅干扰时比值恒为 $0.6$，故 $u'_o = +0.45\\text{ V}$ 不变，证毕。",
          "scoringPoints": [
            "算对 $U_{C3}, U_{C4}, U_{DC}$（3分）",
            "算对 $u_o=+0.45\\text{ V}$ 并指出与相位鉴频器 $-0.90\\text{ V}$ 反相半幅（3分）",
            "写出式(7.6.12)并利用比值不变与 $C_0$ 稳压完成自动限幅证明（4分）"
          ]
        },
        {
          "id": "BP-CH7-EX3",
          "isTextbookOriginal": false,
          "originBadge": "🎯 看图节点波形识别 + 频偏反相快答",
          "tag": "节点辨识专项（u_ab / D1,D2 / d,e 与反相对比）",
          "title": "看图 7.6.11 辨认各级节点波形，并对比 $f<f_c$ 时比例 vs 相位输出",
          "problem": "给定比例鉴频器电路（图 7.6.11），回答：(1) 次级回路两端电压 $u_{ab}$、加在两检波二极管上的电压 $u_{D1}/u_{D2}$、以及从 $d,e$ 取出的输出电压 $u_o$ 分别是什么性质的波形？(2) 当输入瞬时频率从中心频率 $f_c$ 向**减小**方向偏离（$f < f_c$）时，比较 $U_{C3}$ 与 $U_{C4}$ 的大小关系，判断比例鉴频输出 $u_o$ 与相位鉴频输出 $u_{o,\\text{相位}}$ 的正负号。",
          "steps": [
            {
              "step": 1,
              "hint": "逐节点对应四级信号形态变换（录音 45:18 专门点名了 $u_{ab}$！）",
              "derivation": "① 次级电压 $u_{ab}$：**调相调频波（PM-FM）**（经耦合双调谐回路完成频-相变换）；\n② 二极管输入 $u_{D1}, u_{D2}$：**调幅调频波（AM-FM）**（初级 FM 与次级 PM-FM 矢量叠加）；\n③ $d, e$ 端输出 $u_o$：解调还原出的**原低频调制信号 $u_\\Omega(t)$**（经双二极管包络检波差分取出）。"
            },
            {
              "step": 2,
              "hint": "按口径 K4（口诀：$D_1$ 随频减、$D_2$ 随频增）判断 $f < f_c$ 的大小与正负",
              "derivation": "当 $f < f_c$（频率减小）时，$|\\dot{U}_{D1}|$ 增大、$|\\dot{U}_{D2}|$ 减小，即 $|\\dot{U}_{D1}| > |\\dot{U}_{D2}|$，因此 $U_{C3} > U_{C4}$。\n- **比例鉴频器**：$u_o = \\frac{1}{2}(U_{C4} - U_{C3}) < 0$（第三象限）；\n- **相位鉴频器**：$u_{o,\\text{相位}} = U_{C3} - U_{C4} > 0$（第二象限，与比例鉴频器反相且幅值为其 2 倍）。"
            }
          ],
          "finalAnswer": "(1) $u_{ab}$ 为 PM-FM、$u_{D1}/u_{D2}$ 为 AM-FM、$u_o$ 为原调制信号 $u_\\Omega(t)$；(2) $f<f_c$ 时 $U_{C3}>U_{C4}$，比例鉴频 $u_o<0$，相位鉴频 $u_{o,\\text{相位}}>0$。",
          "scoringPoints": [
            "准确识别 $u_{ab}$ 为 PM-FM、$u_{D1}/u_{D2}$ 为 AM-FM、$u_o$ 为 $u_\\Omega(t)$（4分）",
            "正确判断 $f<f_c$ 时 $U_{C3}>U_{C4}$（3分）",
            "正确给出比例 $u_o<0$ 与相位 $u_{o,\\text{相位}}>0$ 反相结论（3分）"
          ]
        }
      ]
    }
  ]
};
})();
