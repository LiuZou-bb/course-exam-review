// 由 hf_web/tools/sync_data.py 自动生成（Schema v1.0），请勿手工修改
(function () {
  window.HF_DATA = window.HF_DATA || {};
  window.HF_DATA.quizModules = window.HF_DATA.quizModules || {};
  window.HF_DATA.chapters = {
  "schemaVersion": "1.0",
  "version": "v1.0",
  "totalChapters": 8,
  "chapters": [
    {
      "id": "ch1",
      "chapterNumber": 1,
      "chapterCode": "CH1",
      "title": "第 1 章 绪论与无线通信系统",
      "weightTag": "客观基础",
      "examFocus": [
        "选择题（含于前14题）",
        "判断题（J1）"
      ],
      "overview": "聚焦无线电通信系统基本组成、调制必要性、天线尺寸与波长关系以及超外差接收机基本概念，全部为选择/判断基础得分点。",
      "excludedNotice": null,
      "knowledgeCards": [
        {
          "id": "KP-CH1-01",
          "title": "无线通信系统组成与调制必要性",
          "definition": "通信系统由输入变换器、发送设备、信道、接收设备、输出变换器组成；输入本身为电信号时可省略输入变换器。调制在发送设备完成，目的是：① 减小天线尺寸以便有效辐射；② 实现频分多路复用，防止信道相互干扰。",
          "formulas": [
            "$$c = \\lambda f,\\quad c = 3\\times 10^8\\text{ m/s}$$"
          ],
          "mnemonic": "天线比波长、低频必调制；发送管调制、接收管解调。",
          "pitfall": "判断 J1 高频坑：有效辐射电磁波要求天线尺寸与电磁波的【波长 $\\lambda$】相比拟（约 $\\lambda/4$），绝非与频率或振幅相比拟！"
        },
        {
          "id": "KP-CH1-02",
          "title": "电磁波传播方式与超外差接收机概念",
          "definition": "频率较低的无线电波绕射能力强，适合沿地表（地波）传播；超外差接收机通过混频将不同载频统一变为固定中频（$f_I$），兼顾高灵敏度与高选择性。",
          "formulas": [],
          "mnemonic": "低频走地表，超外差定中频；发射末级必功放，接收末级低频功放驱动扬声器（注意 Q-CH12-18 课后题原口径）。",
          "pitfall": "课后原题 Q-CH12-18 判【错】：接收设备末级视负载而定并非一般都采用高频功放（严格按已核实题库口径记忆）。"
        }
      ],
      "relatedQuizIds": [
        "Q-CH12-01",
        "Q-CH12-02",
        "Q-CH12-03",
        "Q-CH12-04",
        "Q-CH12-05",
        "Q-CH12-14",
        "Q-CH12-15",
        "Q-CH12-16",
        "Q-CH12-17",
        "Q-CH12-18"
      ],
      "experimentIntuition": {
        "source": "实验四：发射与接收完整系统联调（仅作系统直觉辅助，非必考大题）",
        "points": [
          "直观看到发端 $6.3\\text{ MHz}$ 载波经 $1\\text{ kHz}$ 音频调制后发射，收端经 $8.8\\text{ MHz}$ 本振混频落到 $2.5\\text{ MHz}$ 固定中频。"
        ]
      }
    },
    {
      "id": "ch2",
      "chapterNumber": 2,
      "chapterCode": "CH2",
      "title": "第 2 章 高频基础与 LC 谐振回路",
      "weightTag": "必考计算大题",
      "examFocus": [
        "计算大题 1（约 10 分）",
        "选择题（含于前14题）",
        "判断题（J2）"
      ],
      "overview": "期末第一道计算大题的唯一出处（母题为教材 P47–48 习题 2-3，换数+配图）。同时覆盖串/并联谐振与失谐电抗性质判断。",
      "excludedNotice": null,
      "knowledgeCards": [
        {
          "id": "KP-CH2-01",
          "title": "LC 串联与并联谐振特性及失谐电抗性质（J2 必考）",
          "definition": "串联谐振时阻抗最小（纯阻 $r$）、电流最大，$f<f_0$ 呈容性、$f>f_0$ 呈感性；并联谐振时阻抗最大（纯阻 $R_0$）、端电压最大，$f<f_0$ 呈感性、$f>f_0$ 呈容性。",
          "formulas": [
            "$$f_0 = \\frac{1}{2\\pi\\sqrt{LC}},\\quad \\omega_0 = \\frac{1}{\\sqrt{LC}}$$"
          ],
          "mnemonic": "串联低容高感（谐振阻小流大）；并联低感高容（谐振阻大压大）。",
          "pitfall": "切勿把串联和并联的失谐性质搞反！并联回路串在信号通路中会阻断 $f_0$ 信号、放行其他频率（陷波）。"
        },
        {
          "id": "KP-CH2-02",
          "title": "LC 并联谐振回路四步计算链（大题 1 核心）",
          "definition": "给定 $f_0, L$、空载品质因数 $Q_0$（或线圈内阻 $r$）与外接负载 $R_L$（及信号源内阻 $R_s$），依次求谐振电容 $C$、空载谐振电阻 $R_0$、有载谐振电阻 $R_p$、有载品质因数 $Q_L$ 与通频带 $B_{0.7}$。",
          "formulas": [
            "$$C = \\frac{1}{(2\\pi f_0)^2 L} = \\frac{1}{\\omega_0^2 L}$$",
            "$$R_0 = Q_0 \\omega_0 L = \\frac{(\\omega_0 L)^2}{r} = \\frac{L}{Cr},\\quad Q_0 = \\frac{\\omega_0 L}{r}$$",
            "$$R_p = R_0 \\parallel R_L = \\frac{R_0 R_L}{R_0 + R_L},\\quad Q_L = \\frac{R_p}{\\omega_0 L},\\quad B_{0.7} = \\frac{f_0}{Q_L}$$"
          ],
          "mnemonic": "先求 $C$，再算空载 $R_0$，并联外阻得 $R_p$，除以感抗就是 $Q_L$。",
          "pitfall": "大题 1 头号失分坑：只要题目给出 $Q_0$ 或线圈损耗电阻 $r$，电感就不是理想电感，绝不可漏算 $R_0$ 而直接令 $R_p = R_L$！外接负载和信号源内阻会使 $Q_L$ 减小、通频带加宽、选择性下降。"
        }
      ],
      "relatedQuizIds": [
        "Q-CH12-06",
        "Q-CH12-07",
        "Q-CH12-08",
        "Q-CH12-09",
        "Q-CH12-10",
        "Q-CH12-11",
        "Q-CH12-12",
        "Q-CH12-13",
        "Q-CH12-19",
        "Q-CH12-20"
      ],
      "experimentIntuition": {
        "source": "实验一：单调谐回路谐振放大器（仅作直觉辅助）",
        "points": [
          "断开并联电阻 `1R25`（$R_p$ 增大）→ $Q_L$ 升高、幅频曲线变“瘦”、带宽变窄、选择性变好；接入 `1R25` 则相反。"
        ]
      }
    },
    {
      "id": "ch3",
      "chapterNumber": 3,
      "chapterCode": "CH3",
      "title": "第 3 章 高频小信号调谐放大器",
      "weightTag": "高频客观章",
      "examFocus": [
        "选择题（含于前14题，28道测验原题）",
        "判断题（J3、J4）"
      ],
      "overview": "客观题大户（课后测验达 28 题），重点考查小信号线性模型（Y 参数）、集电极 LC 并联负载、矩形系数、多级级联规律与稳定性措施。",
      "excludedNotice": "【明确不考减负】不考绘制高频小信号调谐放大器等效电路图，不考据此推导电压放大倍数与通频带公式！",
      "knowledgeCards": [
        {
          "id": "KP-CH3-01",
          "title": "Y 参数模型、LC 并联负载与性能指标（J3/J4 必考）",
          "definition": "高频小信号放大器工作在线性甲类区，常用晶体管 Y 参数等效模型分析；集电极采用 LC 并联谐振回路作为选频负载（绝非纯电阻）。谐振时增益最大，单级共射电路输入输出反相（$180^\\circ$）。",
          "formulas": [
            "$$K_{0.1} = \\frac{B_{0.1}}{B_{0.7}} > 1,\\quad B_{0.7} = \\frac{f_0}{Q_L}$$"
          ],
          "mnemonic": "小信号用 Y 参、集电极接 LC；矩形系数恒大于 1，越接近 1 选择性越好。",
          "pitfall": "判断 J3/J4 陷阱：① 称“集电极负载是纯电阻”必判【错】；② 矩形系数 $K_{0.1}$ 恒大于 1（单调谐约 9.95），越小选择性越优；③ $Y_{re}$（反向传输导纳，源于 $C_{b'c}$）是自激不稳定根源，越小越好。"
        },
        {
          "id": "KP-CH3-02",
          "title": "部分接入、多级级联、双调谐与稳定性提升",
          "definition": "为减小晶体管输出电导和后级负载对谐振回路 $Q$ 值的影响常采用部分接入法。多级单调谐级联后总增益增大、总通频带变窄、矩形系数改善。中和法只能中和单个频点，失配法（如共射-共基 Cascode）通过牺牲一定增益换取宽频带稳定性。",
          "formulas": [
            "$$B_{0.7(n)} = B_{0.7(1)}\\sqrt{2^{1/n}-1}$$"
          ],
          "mnemonic": "多级级联增增益、缩带宽；双调谐通带平、矩形系数小；中和点频、失配宽带。",
          "pitfall": "课后原题 Q-CH3-26 坑：双调谐放大器两个回路调谐在【同一】中心频率上，非不同频率；Q-CH3-28 坑：共射-共基级联兼具高增益与高稳定性，说其缺点是功率增益小判【错】。"
        }
      ],
      "relatedQuizIds": [
        "Q-CH3-01",
        "Q-CH3-02",
        "Q-CH3-03",
        "Q-CH3-04",
        "Q-CH3-05",
        "Q-CH3-06",
        "Q-CH3-07",
        "Q-CH3-08",
        "Q-CH3-09",
        "Q-CH3-10",
        "Q-CH3-11",
        "Q-CH3-12",
        "Q-CH3-13",
        "Q-CH3-14",
        "Q-CH3-15",
        "Q-CH3-16",
        "Q-CH3-17",
        "Q-CH3-18",
        "Q-CH3-19",
        "Q-CH3-20",
        "Q-CH3-21",
        "Q-CH3-22",
        "Q-CH3-23",
        "Q-CH3-24",
        "Q-CH3-25",
        "Q-CH3-26",
        "Q-CH3-27",
        "Q-CH3-28"
      ],
      "experimentIntuition": {
        "source": "实验一：单调谐回路谐振放大器（仅作直觉辅助）",
        "points": [
          "中心频率 $6.3\\text{ MHz}$ 下点测/扫频幅频曲线直观印证：增益下降至最大值的 $0.707$ 倍对应通频带 $B_{0.7}$。"
        ]
      }
    },
    {
      "id": "ch4",
      "chapterNumber": 4,
      "chapterCode": "CH4",
      "title": "第 4 章 高频功率放大器",
      "weightTag": "核心大题+判填",
      "examFocus": [
        "计算大题 2（约 12 分）",
        "判断题（J5/J6/J7）",
        "填空题（F2）",
        "选择题（24道测验原题）"
      ],
      "overview": "全卷含金量最高章节之一：兼具选择、3 大判断方向、1 大填空方向与 12 分临界查表计算大题。必须死守高危口径 K1 与 K2！",
      "excludedNotice": null,
      "knowledgeCards": [
        {
          "id": "KP-CH4-01",
          "title": "丙类工作机理、动态折线与最佳导通角（J5/J6 必考）",
          "definition": "采用基极负偏压 $V_{BB} < U_{BZ}$ 使晶体管工作在丙类（$\\theta_c < 90^\\circ$），以大幅提高集电极效率 $\\eta_c$。集电极电流 $i_c$ 为尖顶余弦脉冲，经 LC 回路选频取出基波功率。因工作在大信号非线性区，动态特性曲线是【折线】而非低频放大器的直线。",
          "formulas": [
            "$$i_c = I_{C0} + I_{c1m}\\cos\\omega t + I_{c2m}\\cos 2\\omega t + \\cdots,\\quad \\theta_{c,\\text{opt}} \\approx 70^\\circ \\sim 80^\\circ$$"
          ],
          "mnemonic": "丙类负偏效率高，动态线是折线非直线；最佳导通七十到八十，切记绝非九十度。",
          "pitfall": "判断 J5/J6 陷阱：① 称“丙类动态线是直线”判【错】；② 兼顾输出功率与效率的最佳导通角约为 $70^\\circ \\sim 80^\\circ$（约 $75^\\circ \\sim 80^\\circ$），不是 $90^\\circ$。"
        },
        {
          "id": "KP-CH4-02",
          "title": "四大参数状态演变规律（口径 K2，J7+F2 双必考）",
          "definition": "功放有欠压、临界、过压三种状态（发射机末级选临界以兼顾最大 $P_o$ 与高 $\\eta_c$；中间级选弱过压稳幅；集电极调幅需工作在过压区）。",
          "formulas": [
            "$$R_p\\uparrow,\\; U_{bm}\\uparrow,\\; V_{BB}(\\text{代数值})\\uparrow \\Longrightarrow \\text{欠压} \\to \\text{临界} \\to \\text{过压}$$",
            "$$V_{CC}\\uparrow \\Longrightarrow \\text{过压} \\to \\text{临界} \\to \\text{欠压}$$"
          ],
          "mnemonic": "增 $R_p$、增 $U_{bm}$、增 $V_{BB}$ 都向过压走；唯独增 $V_{CC}$ 反着向欠压走！",
          "pitfall": "高危口径 K2：$V_{BB}$ 增大是【代数值增大】（从更负往正方向变，即负偏压绝对值 $|V_{BB}|$ 减小，如 $-5\\text{ V}\\to -2\\text{ V}$）。此外 $R_p$ 增大到过压区后 $P_o$ 反而减小（见 Q-CH4-19），临界点才是 $P_o$ 极大值！"
        },
        {
          "id": "KP-CH4-03",
          "title": "临界查表计算与基波输出功率 1/2 铁律（口径 K1，大题 2 核心）",
          "definition": "已知临界状态 $I_{C0}, I_{cM}, R_p, V_{CC}$，先算 $\\alpha_0(\\theta_c) = I_{C0}/I_{cM}$，在附表《余弦脉冲分解系数表》反查 $\\theta_c$ 并读取 $\\alpha_1(\\theta_c)$，再逐项算出基波电流、输出功率、直流电源功率、效率与管耗。",
          "formulas": [
            "$$\\alpha_0(\\theta_c) = \\frac{I_{C0}}{I_{cM}} \\xrightarrow{\\text{查表}} \\theta_c,\\; \\alpha_1(\\theta_c),\\; g_1(\\theta_c)$$",
            "$$I_{c1m} = I_{cM}\\alpha_1(\\theta_c),\\quad P_o = \\frac{1}{2} I_{c1m}^2 R_p,\\quad P_= = V_{CC} I_{C0}$$",
            "$$\\eta_c = \\frac{P_o}{P_=}\\times 100\\% = \\frac{1}{2}\\xi g_1(\\theta_c),\\quad P_c = P_= - P_o$$"
          ],
          "mnemonic": "先比直流求 $\\alpha_0$，查表定角取 $\\alpha_1$；算 $P_o$ 必乘二分之一，效率必小于百分百！",
          "pitfall": "高危口径 K1：绝不可漏掉 $P_o = \\frac{1}{2} I_{c1m}^2 R_p$ 中的 $1/2$！若算出 $\\eta_c > 100\\%$ 立刻检查是否漏乘 $1/2$。"
        }
      ],
      "relatedQuizIds": [
        "Q-CH4-01",
        "Q-CH4-02",
        "Q-CH4-03",
        "Q-CH4-04",
        "Q-CH4-05",
        "Q-CH4-06",
        "Q-CH4-07",
        "Q-CH4-08",
        "Q-CH4-09",
        "Q-CH4-10",
        "Q-CH4-11",
        "Q-CH4-12",
        "Q-CH4-13",
        "Q-CH4-14",
        "Q-CH4-15",
        "Q-CH4-16",
        "Q-CH4-17",
        "Q-CH4-18",
        "Q-CH4-19",
        "Q-CH4-20",
        "Q-CH4-21",
        "Q-CH4-22",
        "Q-CH4-23",
        "Q-CH4-24"
      ],
      "experimentIntuition": {
        "source": "实验四：发射机高频功放链路（仅作直觉辅助）",
        "points": [
          "发射机功放级谐振调谐至临界态时天线端高频电压幅度最饱满且功率管温升正常。"
        ]
      }
    },
    {
      "id": "ch5",
      "chapterNumber": 5,
      "chapterCode": "CH5",
      "title": "第 5 章 正弦波振荡器",
      "weightTag": "轻量了解",
      "examFocus": [
        "无课后测验",
        "非期末专项大题"
      ],
      "overview": "本学期未安排第 5 章课后测验，考纲也未设专项大题。仅作轻量常识梳理，帮助衔接第 7 章直接调频与第 8 章本地振荡器。",
      "excludedNotice": "【轻量减负】本章无课后测验且非期末大题，切勿在此处过度消耗复习时间，掌握巴克豪森起振条件与三点式常识即可。",
      "knowledgeCards": [
        {
          "id": "KP-CH5-01",
          "title": "自激振荡条件与三点式本振常识（轻量了解）",
          "definition": "反馈型正弦波振荡器起振需满足振幅条件 $T(j\\omega_0) > 1$、平衡条件 $T(j\\omega_0) = 1$ 及相位平衡条件 $\\varphi_A + \\varphi_F = 2n\\pi$。LC 三点式遵循“射同基反”法则（电感三点式、电容三点式及改进型克拉泼/西勒电路）。",
          "formulas": [
            "$$\\dot{A}\\dot{F} = 1 \\iff |\\dot{A}\\dot{F}|=1,\\; \\varphi_A + \\varphi_F = 2n\\pi$$"
          ],
          "mnemonic": "起振大于 1、稳幅等于 1、相位整数圈；三点式牢记“射同基反”。",
          "pitfall": "切勿深挖复杂稳频推导；只需知道振荡器为发端提供载波、为超外差收端提供本振信号 $f_L$。"
        }
      ],
      "relatedQuizIds": [],
      "experimentIntuition": {
        "source": "实验四：超外差接收机本振单元（仅作直觉辅助）",
        "points": [
          "收端使用 LC 改进型电容三点式（克拉泼/西勒）产生 $8.8\\text{ MHz}$ 本振或 $9.0\\text{ MHz}$ 晶振为混频提供稳频本振。"
        ]
      }
    },
    {
      "id": "ch6",
      "chapterNumber": 6,
      "chapterCode": "CH6",
      "title": "第 6 章 振幅调制与解调",
      "weightTag": "必考计算大题",
      "examFocus": [
        "计算大题 3（约 12 分）",
        "选择题（含于前14题，CH6 测验待开放占位）",
        "判断题（J9）"
      ],
      "overview": "期末第三道计算大题核心出处：围绕标准 AM 波参数提取、调幅指数 $m_a$ 与二极管大信号包络检波器（$U_{BZ}=0$ 导通角近似公式与 $K_d=\\cos\\theta$）。严守高危口径 K3！",
      "excludedNotice": "【题库状态提示】第 6 章学习通测验尚未开放（data/quiz_ch6.json 已预留标准占位），现阶段以精讲卡片 + 计算大题 3 专项 + 立方根自检训练为主。",
      "knowledgeCards": [
        {
          "id": "KP-CH6-01",
          "title": "标准 AM 波表达式与调幅指数 $m_a$（J9 + 大题 3 必考）",
          "definition": "普通调幅波（AM）包络随调制信号线性变化，包含载波与上下两个边频（带宽 $B_{AM} = 2F$）。不发生过量调幅失真的条件为 $0 < m_a \\le 1$；若 $m_a > 1$ 产生过调幅失真，无法用包络检波无失真恢复。",
          "formulas": [
            "$$u(t) = U_{cm}(1 + m_a\\cos\\Omega t)\\cos\\omega_c t,\\quad f_c = \\frac{\\omega_c}{2\\pi},\\quad F = \\frac{\\Omega}{2\\pi}$$",
            "$$m_a = \\frac{U_{m\\max} - U_{m\\min}}{U_{m\\max} + U_{m\\min}},\\quad 0 < m_a \\le 1$$"
          ],
          "mnemonic": "包络最大减最小，除以最大加最小；调幅指数不超 1，超 1 必定过调幅。",
          "pitfall": "区分对比（J9）：AM 必须 $0 < m_a \\le 1$，而 FM/PM 的调制指数 $m_f, m_p$ 可以大于 1！"
        },
        {
          "id": "KP-CH6-02",
          "title": "二极管大信号包络检波器计算链（口径 K3，大题 3 核心）",
          "definition": "电路由串联二极管（导通电阻 $r_d$，死区电压记号 $U_{BZ}=0$）与并联 $RC$ 低通滤波负载构成（充电快 $r_d C$ 小、放电慢 $RC \\gg T_c$）。小导通角（$\\theta < \\pi/6$）下按教材 P211 式(6.5.16) 近似求导通角 $\\theta$，进而求电压传输系数 $K_d$ 和检波输出 $u_o(t)$。",
          "formulas": [
            "$$\\theta \\approx \\sqrt[3]{\\frac{3\\pi r_d}{R}}\\;(\\text{rad}),\\quad K_d = \\cos\\theta$$",
            "$$u_o(t) = K_d U_{cm}(1 + m_a\\cos\\Omega t) = K_d U_{cm} + K_d m_a U_{cm}\\cos\\Omega t$$"
          ],
          "mnemonic": "死区 $U_{BZ}$ 记为零，三派 $r_d$ 除 $R$ 开立方；弧度求余弦得 $K_d$，乘上包络即输出。",
          "pitfall": "高危口径 K3：① 算出的 $\\theta$ 单位是**弧度（rad）**，绝不可当角度直接取余弦；② 禁计算器考场试卷会提供若干立方根选项，务必核对 $3\\pi r_d/R$ 数值后精确选对并换算 $K_d = \\cos\\theta$。"
        }
      ],
      "relatedQuizIds": [],
      "experimentIntuition": {
        "source": "实验二：幅度调制与解调（仅作波形直觉辅助）",
        "points": [
          "MC1496 无直流偏置出 DSB（过零反相、须同步检波），加直流偏置出 AM；包络检波峰峰值需 $>1.5\\text{ V}$，直观观察惰性失真（$RC$ 过大）与底部切割失真（交流负载过重）。"
        ]
      }
    },
    {
      "id": "ch7",
      "chapterNumber": 7,
      "chapterCode": "CH7",
      "title": "第 7 章 角度调制与解调",
      "weightTag": "核心大题+判填",
      "examFocus": [
        "综合大题 4（约 10 分）",
        "填空题（F1、F4）",
        "判断题（J8/J9/J10）",
        "选择题（20道测验原题）"
      ],
      "overview": "覆盖率极广：包含 2 大填空（定义术语 + 4 参数提取）、3 大判断（等幅、调制指数范围、无限带宽）及压轴第 4 大题（比例鉴频器综合分析与计算）。必须严守高危口径 K4！",
      "excludedNotice": "【明确降难】比例鉴频器不考手绘完整矢量图与繁琐电路推导！精准掌握四大板块（特点、三处改动与公式、三态规律与 S 曲线、四级信号变换链路）即可拿满。",
      "knowledgeCards": [
        {
          "id": "KP-CH7-01",
          "title": "FM/PM 标准定义、频谱带宽与四参数提取（F1/F4 + J8/J9/J10）",
          "definition": "PM：高频振荡信号【振幅不变】，【瞬时相位】随调制信号线性变化；FM：高频振荡信号【振幅不变】，【瞬时频率】随调制信号线性变化。调角波理论上含无穷多对边频、带宽【无限大】；中等质量工程带宽采用卡森公式。",
          "formulas": [
            "$$u_{FM}(t) = U_{cm}\\cos(\\omega_c t + m_f\\sin\\Omega t),\\quad f_c=\\frac{\\omega_c}{2\\pi},\\; F=\\frac{\\Omega}{2\\pi}$$",
            "$$\\Delta\\varphi_m = m_f,\\quad \\Delta f_m = m_f F,\\quad B_{CR} = 2(\\Delta f_m + F) = 2(m_f + 1)F$$",
            "$$m_f = \\frac{k_f U_{\\Omega m}}{\\Omega}\\;(\\propto U_{\\Omega m},\\;\\propto \\frac{1}{F}),\\quad m_p = k_p U_{\\Omega m}\\;(\\text{与 }F\\text{ 无关})$$"
          ],
          "mnemonic": "调角等幅不调幅，理论无限卡森估；$f_c, F$ 除二派，最大相移就是 $m$，最大频偏 $m$ 乘 $F$。",
          "pitfall": "填空 F1 严禁错别字（必须写“振幅不变”“瞬时频率/相位”“线性变化”）；对比记忆：当调制频率 $F$ 翻倍时，FM 的 $m_f$ 减半、$\\Delta f_m$ 不变，PM 的 $m_p$ 不变、$\\Delta f_m$ 翻倍。"
        },
        {
          "id": "KP-CH7-02",
          "title": "调频实现方法与鉴频器对比（选择题高频）",
          "definition": "直接调频用调制信号直接控振荡器瞬时频率（如变容二极管须工作在【反向】偏置），频偏大但中心频率稳定度较低；间接调频先对调制信号【积分】再调相，中心频率稳定度高但频偏小。相位鉴频器与比例鉴频器均要求 $f_{01}=f_{02}=f_c$，双耦合回路起频-相变换作用。",
          "formulas": [],
          "mnemonic": "变容管反偏直接调，间接调频先积分再调相；双回路谐振同中心，相位比例 S 曲线反相。",
          "pitfall": "Q-CH7-10 必看：相位鉴频器与比例鉴频器的鉴频特性 S 曲线【反相】，绝非同相！"
        },
        {
          "id": "KP-CH7-03",
          "title": "比例鉴频器四大得分模块与 P277 勘误（口径 K4，大题 4 核心）",
          "definition": "① 两大特点：很强的抑制【寄生调幅】能力、具有【自动限幅】功能。② 相对相位鉴频器三处改动：并接大电容 $C_0$ 稳住 $U_{DC}$；二极管 $D_2$ 反接；断开 $d,e$ 从 $d,e$ 取出 $u_o$。③ 四级变换链路：$\\text{FM} \\to \\text{PM-FM} \\to \\text{AM-FM} \\to u_\\Omega(t)$。",
          "formulas": [
            "$$u_o = U_{C4} - \\frac{U_{DC}}{2} = \\frac{1}{2}(U_{C4}-U_{C3}) = \\frac{1}{2}K_d(|\\dot{U}_{D2}|-|\\dot{U}_{D1}|)$$",
            "$$u_o = \\frac{1}{2}U_{DC}\\left(\\frac{2}{1+|\\dot{U}_{D1}|/|\\dot{U}_{D2}|}-1\\right)$$"
          ],
          "mnemonic": "并 $C_0$、反 $D_2$、断 $d e$；频率升高 $D_1$ 小 $D_2$ 大、比例输出大于零！",
          "pitfall": "高危口径 K4（纠偏教材 P277 印刷笔误）：$f>f_c$ 时 $|\\dot{U}_{D1}|$ 减小、$|\\dot{U}_{D2}|$ 增大、$u_o>0$；$f<f_c$ 时 $|\\dot{U}_{D1}|$ 增大、$|\\dot{U}_{D2}|$ 减小、$u_o<0$（一、三象限正向 S 曲线，幅值为相位鉴频器一半且反相）。"
        }
      ],
      "relatedQuizIds": [
        "Q-CH7-01",
        "Q-CH7-02",
        "Q-CH7-03",
        "Q-CH7-04",
        "Q-CH7-05",
        "Q-CH7-06",
        "Q-CH7-07",
        "Q-CH7-08",
        "Q-CH7-09",
        "Q-CH7-10",
        "Q-CH7-11",
        "Q-CH7-12",
        "Q-CH7-13",
        "Q-CH7-14",
        "Q-CH7-15",
        "Q-CH7-16",
        "Q-CH7-17",
        "Q-CH7-18",
        "Q-CH7-19",
        "Q-CH7-20"
      ],
      "experimentIntuition": {
        "source": "实验三：变容二极管调频与鉴频（仅作波形直觉辅助）",
        "points": [
          "变容管反偏 $0.5\\sim 4.5\\text{ V}$ 改变结电容，$6.3\\text{ MHz}$ 载波在示波器上呈现“等幅疏密变化”的 FM 波形，经鉴频还原出 $2\\text{ kHz}$ 音频。"
        ]
      }
    },
    {
      "id": "ch8",
      "chapterNumber": 8,
      "chapterCode": "CH8",
      "title": "第 8 章 变频电路与混频干扰",
      "weightTag": "补题+填空必考",
      "examFocus": [
        "选择题第 15 题（2 分）",
        "填空题（F3）",
        "10 道精选补题"
      ],
      "overview": "虽无原始课后测验，但期末必考 1 道填空大方向（功能/组成/带通滤波器）和选择题第 15 题（混频频率分量、高中频/低中频与镜像/哨声干扰计算）。",
      "excludedNotice": null,
      "knowledgeCards": [
        {
          "id": "KP-CH8-01",
          "title": "变频电路功能、基本组成与输出滤波器（F3 必考）",
          "definition": "变频是【线性频谱搬移】电路，核心功能是将已调波的【载频】变换成固定的【中频频率】（$f_I$），而保持其调制规律不变。变频器由【混频器】和【本地振荡器】组成；混频器由输入回路、非线性器件和【带通滤波器】组成。",
          "formulas": [
            "$$f_I = |f_L - f_s|\\;(\\text{低中频/差频}),\\quad f_I = f_L + f_s\\;(\\text{高中频/和频})$$"
          ],
          "mnemonic": "变频只搬载频不改调制；混频加本振，输出必带通。",
          "pitfall": "填空 F3 常见错答：把输出滤波器错填成“低通滤波器”！因为中频是高频载波（如 $465\\text{ kHz}$ 或 $10.7\\text{ MHz}$），必须用【带通滤波器】选频。"
        },
        {
          "id": "KP-CH8-02",
          "title": "组合频率分量、干扰哨声与镜像干扰（选择题第 15 题必考）",
          "definition": "非线性器件产生一般组合频率 $f_\\Sigma = |p f_L \\pm q f_s|$（$p,q=0,1,2,\\dots$）。高本振 $f_L = f_s + f_I$ 时，中频干扰对应 $p=0,q=1$（$f_n=f_I$）；镜像频率干扰对应 $p=1,q=1$（$f_n - f_L = f_I$）；教材 P323 干扰哨声源于三次方项 $2f_s - f_L \\approx f_I$。",
          "formulas": [
            "$$f_\\Sigma = |p f_L \\pm q f_s|,\\quad f_{\\text{镜像}} = f_s + 2f_I\\;(\\text{高本振})$$",
            "$$\\text{AM 中波: } f_I = 465\\text{ kHz};\\quad \\text{FM 广播: } f_I = 10.7\\text{ MHz}$$"
          ],
          "mnemonic": "镜像差两倍中频（$f_s + 2f_I$），哨声看三次项 $2f_s - f_L$；抑镜像靠高选择性与高中频。",
          "pitfall": "高本振时镜像频率是 $f_s + 2f_I$（不是 $f_s + f_I$，那是本振 $f_L$！）。例：AM $f_s=640\\text{ kHz}$ 时 $f_L=1105\\text{ kHz}$，镜像为 $1570\\text{ kHz}$。"
        }
      ],
      "relatedQuizIds": [
        "Q-CH8-01",
        "Q-CH8-02",
        "Q-CH8-03",
        "Q-CH8-04",
        "Q-CH8-05",
        "Q-CH8-06",
        "Q-CH8-07",
        "Q-CH8-08",
        "Q-CH8-09",
        "Q-CH8-10"
      ],
      "experimentIntuition": {
        "source": "实验四：超外差接收机混频联调（仅作直觉辅助）",
        "points": [
          "收端 $6.3\\text{ MHz}$ 高频信号与 $8.8\\text{ MHz}$ 本振混频，经 $2.5\\text{ MHz}$ 中频带通滤波器稳定取出下变频中频。"
        ]
      }
    }
  ]
};
})();
