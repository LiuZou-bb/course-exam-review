// 由 hf_web/tools/sync_data.py 自动生成（Schema v1.0），请勿手工修改
(function () {
  window.HF_DATA = window.HF_DATA || {};
  window.HF_DATA.quizModules = window.HF_DATA.quizModules || {};
  window.HF_DATA.quizClusters = {
  "schemaVersion": "1.0",
  "version": "v1.0",
  "totalClusters": 12,
  "totalQuestions": 102,
  "clusters": [
    {
      "id": "CL-01",
      "order": 1,
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "考概念",
      "chapterTag": "第1章",
      "title": "通信系统组成、电磁波波长与调制目的",
      "redline": "天线尺寸必须与波长 $\\lambda$ 相比拟；低频必经发端调制才能辐射并多路复用。",
      "keyPoints": [
        "输入本身是电信号可省略输入变换器；调制必在发送设备，解调必在接收设备。",
        "调制两大目的：① 缩短天线尺寸（天线需约 $\\lambda/4$）；② 实现频分多路复用。",
        "低频走地表（地波）；超外差接收机把不同载频统一变为固定中频 $f_I$；Q-CH12-18 末级功放题判【错】。"
      ],
      "memoryHook": "天线只认波长 $\\lambda$，发端调制收端解调，低频贴地超外差定中频。",
      "questionIds": [
        "Q-CH12-01",
        "Q-CH12-02",
        "Q-CH12-03",
        "Q-CH12-04",
        "Q-CH12-05",
        "Q-CH12-15",
        "Q-CH12-16",
        "Q-CH12-17",
        "Q-CH12-18"
      ]
    },
    {
      "id": "CL-02",
      "order": 2,
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "考概念",
      "chapterTag": "第2章",
      "title": "LC 串/并联谐振、失谐电抗与有载 $Q_L$",
      "redline": "串联谐振阻小流大（低容高感）；并联谐振阻大压大（低感高容），外接电阻拉低 $Q_L$。",
      "keyPoints": [
        "串联：$f=f_0$ 阻抗最小电流最大（越失谐电流越小），$f<f_0$ 呈容性、$f>f_0$ 呈感性。",
        "并联：$f=f_0$ 阻抗最大端压最大（串在通路里阻断 $f_0$ 陷波），$f<f_0$ 呈感性、$f>f_0$ 呈容性。",
        "接信号源内阻和负载后：$R_p<R_0$，有载 $Q_L$ 减小、通频带 $B_{0.7}=f_0/Q_L$ 变宽、选择性下降。"
      ],
      "memoryHook": "串联低容高感阻最小，并联低感高容阻最大；外阻拖低 $Q_L$ 选频变差。",
      "questionIds": [
        "Q-CH12-06",
        "Q-CH12-07",
        "Q-CH12-09",
        "Q-CH12-10",
        "Q-CH12-12",
        "Q-CH12-13",
        "Q-CH12-19",
        "Q-CH12-20"
      ]
    },
    {
      "id": "CL-03",
      "order": 3,
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "考概念",
      "chapterTag": "第3章",
      "title": "小信号 Y 参数、LC 选频负载与矩形系数 $K_{0.1}$",
      "redline": "小信号甲类用 Y 参数等效电路，集电极接 LC 并联负载，矩形系数 $K_{0.1}$ 恒大于 1。",
      "keyPoints": [
        "Y 参数为复函数：$Y_{fe}$（放大）越大越好、因带相移致谐振相移 $\\neq 180^\\circ$；主寄生参数为极间电容。",
        "集电极负载必为 LC 并联谐振回路（谐振增益最大），绝非纯电阻；用于接收前端选频放大微弱信号。",
        "通频带认准最大增益 $0.707$ 倍（$-3\\text{ dB}$）；$K_{0.1}=B_{0.1}/B_{0.7}>1$，越小越近 1 选择性越好；不考核最大输出功率。"
      ],
      "memoryHook": "小信号用 Y 参接 LC，$0.707$ 定带宽，$K_{0.1}>1$ 越小选频越尖。",
      "questionIds": [
        "Q-CH3-01",
        "Q-CH3-02",
        "Q-CH3-04",
        "Q-CH3-05",
        "Q-CH3-09",
        "Q-CH3-10",
        "Q-CH3-11",
        "Q-CH3-13",
        "Q-CH3-17",
        "Q-CH3-18",
        "Q-CH3-19",
        "Q-CH3-20",
        "Q-CH3-21",
        "Q-CH3-22",
        "Q-CH3-23",
        "Q-CH3-24"
      ]
    },
    {
      "id": "CL-04",
      "order": 4,
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "考概念",
      "chapterTag": "第3章",
      "title": "多级级联、双调谐对比与放大器稳定性",
      "redline": "级联增增益缩带宽；不稳定根源是 $C_{b'c}$（$Y_{re}$），中和管点频、Cascode 稳且高增益。",
      "keyPoints": [
        "单调谐多级级联：总电压增益相乘增大，总通频带变窄；采用部分抽头接入可减小负载对 $Q$ 值阻尼。",
        "双调谐两回路调谐在【同一】中心频率 $f_0$，相比单调谐兼具较宽通带与更好选择性。",
        "不稳定根源为集电结电容 $C_{b'c}$ 内部反馈（$Y_{re}$ 越小越稳）；中和法仅中和单频点；共射-共基（Cascode）既稳又高增益。"
      ],
      "memoryHook": "级联增增益缩带宽，双调谐同频又宽又陡，中和点频 Cascode 又稳又高。",
      "questionIds": [
        "Q-CH3-06",
        "Q-CH3-07",
        "Q-CH3-08",
        "Q-CH3-14",
        "Q-CH3-15",
        "Q-CH3-16",
        "Q-CH3-25",
        "Q-CH3-26",
        "Q-CH3-27",
        "Q-CH3-28"
      ]
    },
    {
      "id": "CL-05",
      "order": 5,
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "考概念",
      "chapterTag": "第4章",
      "title": "丙类功放原理、动态折线、最佳导通角与馈电方式",
      "redline": "丙类加负偏 $V_{BB}<U_{BZ}$ 提效率，动态线是【折线】，最佳导通角 $70^\\circ\\sim 80^\\circ$。",
      "keyPoints": [
        "丙类目的为提高效率 $\\eta_c$；集电极电流 $i_c$ 是由 $I_{cM}$ 与 $\\theta_c$ 确定的尖顶余弦脉冲，LC 回路只输出基波功率。",
        "动态特性曲线是【折线】绝非低频直线；兼顾 $P_o$ 与 $\\eta_c$ 的最佳导通角约为 $70^\\circ\\sim 80^\\circ$（非 $90^\\circ$）。",
        "馈电电路隔直通交，核心作用之一是防止高频泄漏到电源、减少高频功率损耗。"
      ],
      "memoryHook": "丙类负偏提效率，动态折线非直线，最佳导通七八十，基波输出靠 LC。",
      "questionIds": [
        "Q-CH4-01",
        "Q-CH4-02",
        "Q-CH4-03",
        "Q-CH4-06",
        "Q-CH4-17",
        "Q-CH4-18",
        "Q-CH4-20",
        "Q-CH4-23"
      ]
    },
    {
      "id": "CL-06",
      "order": 6,
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "考概念",
      "chapterTag": "第4章",
      "title": "丙类功放欠压/临界/过压与四大参数状态演变",
      "redline": "口径 K2：$R_p, U_{bm}, V_{BB}$（代数值）增大均欠→临→过，唯独 $V_{CC}$ 增大反向过→临→欠。",
      "keyPoints": [
        "四大参数演变：增大 $R_p$、$U_{bm}$、$V_{BB}$（负偏压绝对值减小）$\\Rightarrow$ 欠压→临界→过压；增大 $V_{CC}$ 相反。",
        "状态分工：发射机末级选【临界】（最大 $P_o$ + 高效）；中间级选【弱过压】（稳幅）；调谐保护功率管与集电极调幅选【过压】。",
        "欠压像恒流源（输出电流稳）但效低耗大少采用；临界态负载开路相当于 $R_p$ 剧增进深度过压，$I_{C0}, I_{c1m}, P_o$ 全减小。"
      ],
      "memoryHook": "增 $R_p/U_{bm}/V_{BB}$ 奔过压、增 $V_{CC}$ 奔欠压；末级临界中间弱过调谐过压。",
      "questionIds": [
        "Q-CH4-11",
        "Q-CH4-12",
        "Q-CH4-13",
        "Q-CH4-14",
        "Q-CH4-15",
        "Q-CH4-21",
        "Q-CH4-22",
        "Q-CH4-24"
      ]
    },
    {
      "id": "CL-07",
      "order": 7,
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "考概念",
      "chapterTag": "第7章",
      "title": "调角波定义、指数 $m_f/m_p$、无限带宽与直接/间接调频",
      "redline": "调角波等幅且理论带宽无限大；$m_f, m_p$ 可大于 1；直接调频变容管反偏、间接先积分再调相。",
      "keyPoints": [
        "FM 振幅不变，瞬时频率与瞬时相位同时随时间变；理论含无穷多对边频，带宽无限大。",
        "AM 须 $0<m_a\\le 1$，但 $m_f, m_p$ 可大于 1；$m_f$ 与调制信号幅度成正比、与调制频率 $F$ 成反比。",
        "直接调频（VCO，变容管必【反向】偏置、$\\gamma=2$ 线性最好）频偏大稳频差；间接调频（先【积分】再调相）稳频高但频偏小。"
      ],
      "memoryHook": "调角等幅带宽无限、$m_f$ 可超 1；变容反偏直调频，间接先积再调相。",
      "questionIds": [
        "Q-CH7-02",
        "Q-CH7-03",
        "Q-CH7-06",
        "Q-CH7-13",
        "Q-CH7-15",
        "Q-CH7-16",
        "Q-CH7-17",
        "Q-CH7-18",
        "Q-CH7-19",
        "Q-CH7-20"
      ]
    },
    {
      "id": "CL-08",
      "order": 8,
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "考概念",
      "chapterTag": "第7章",
      "title": "斜率/相位/比例鉴频器原理与对比（含 P277 勘误口径 K4）",
      "redline": "双耦合回路做波形变换；比例鉴频自带自动限幅，且与相位鉴频 S 曲线【反相】半幅。",
      "keyPoints": [
        "斜率鉴频靠 LC 失谐段斜坡完成频-幅变换，回路谐振频率绝不可等于 $f_c$。",
        "相位鉴频器 = 频-相变换网络（双耦合回路）+ 相位检波器，不具备限幅功能。",
        "口径 K4（纠偏 P277）：比例鉴频 $u_o=\\frac{1}{2}K_d(|\\dot{U}_{D2}|-|\\dot{U}_{D1}|)$，$f>f_c\\Rightarrow u_o>0$，与相位鉴频器 S 曲线【反相】。"
      ],
      "memoryHook": "斜率必失谐，双回路变波；比例带限幅，与相位 S 曲线反相！",
      "questionIds": [
        "Q-CH7-04",
        "Q-CH7-07",
        "Q-CH7-08",
        "Q-CH7-10"
      ]
    },
    {
      "id": "CL-09",
      "order": 9,
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "考概念",
      "chapterTag": "第8章",
      "title": "变频核心功能、组成、带通滤波器与干扰抑制",
      "redline": "变频属线性频谱搬移：只变载频为固定中频，由混频器+本振组成，输出必用【带通滤波器】。",
      "keyPoints": [
        "核心功能：将已调波【载频】搬移为固定【中频】$f_I$，调制规律保持不变（本质是线性频谱搬移）。",
        "基本组成：变频器 = 混频器 + 本地振荡器；混频器输出端必须用【带通滤波器】（严防误选低通）。",
        "干扰抑制：中频干扰（$f_n=f_I$ 一次项）靠陷波器/高选择性；镜像干扰（$f_n=f_s+2f_I$）靠提高中频 $f_I$ 与前端选择性。"
      ],
      "memoryHook": "变频搬载频不改调制，混频加本振输出必带通；抑镜像提中频提选频。",
      "questionIds": [
        "Q-CH8-01",
        "Q-CH8-02",
        "Q-CH8-08",
        "Q-CH8-09",
        "Q-CH8-10"
      ]
    },
    {
      "id": "CL-10",
      "order": 10,
      "category": "non_concept",
      "subCategory": "formula",
      "subLabel": "公式判别",
      "chapterTag": "第1-4/7章",
      "title": "高频核心公式辨误与表达式识别（13 题一眼排错）",
      "redline": "紧盯系数 $1/2$、分子分母、$\\cos/\\sin$ 积分关系与 $f_c=f_1=f_2$，4 组基准式秒杀 13 题。",
      "keyPoints": [
        "CH1-3 基准式：$\\lambda=c/f$；LC 串联 $f_0=\\frac{1}{2\\pi\\sqrt{LC}}, Q_0=\\frac{\\omega_0 L}{r}$；单调谐带宽 $BW=f_0/Q$。",
        "CH4 功放（严守口径 K1）：$\\cos\\theta_c=(U_{BZ}-V_{BB})/U_{bm}$、$I_{cnm}=\\alpha_n I_{cM}$、$P_o=\\frac{1}{2}I_{c1m}^2 R_p$（超临界进过压后 $P_o$ 反降）。",
        "CH7 调角与鉴频：余弦调制 PM 括里仍 $\\cos$、无原波形统称调角波；相位鉴频 $f_c=f_1=f_2$；变容管 $C_j=C_{jQ}/(1+u_\\Omega/U_0)^\\gamma$。"
      ],
      "memoryHook": "背牢 $P_o$ 带 $1/2$、$BW=f_0/Q$、PM 括里仍 $\\cos$、双回路 $f_c=f_1=f_2$。",
      "questionIds": [
        "Q-CH12-08",
        "Q-CH12-14",
        "Q-CH3-03",
        "Q-CH3-12",
        "Q-CH4-04",
        "Q-CH4-05",
        "Q-CH4-08",
        "Q-CH4-09",
        "Q-CH4-19",
        "Q-CH7-01",
        "Q-CH7-05",
        "Q-CH7-12",
        "Q-CH7-14"
      ]
    },
    {
      "id": "CL-11",
      "order": 11,
      "category": "non_concept",
      "subCategory": "calc",
      "subLabel": "定量速算",
      "chapterTag": "第4/8章",
      "title": "免计算器定量速算 3 大模板（6 题 5 秒心算）",
      "redline": "套 3 个极简算式：管耗 $P_o/\\eta_c - P_o$、高低中频 $|f_L\\pm f_s|$、镜像 $f_s+2f_I$ 与三次项 $2f_s-f_L$。",
      "keyPoints": [
        "模板 1（CH4 管耗）：$P_= = P_o/\\eta_c$，$P_c = P_= - P_o$（如 $6/0.6 - 6 = 4\\text{ W}$）。",
        "模板 2（CH8 差频/和频/镜像）：低中频 $|f_L-f_s|$、高中频 $f_L+f_s$；高本振镜像 AM 加 $930\\text{ kHz}$、FM 加 $21.4\\text{ MHz}$。",
        "模板 3（CH8 组合频率）：P323 哨声记三次项 $2f_s-f_L$（$p=1,q=2$）；三次方项只产 $p+q\\le 3$，超阶秒排除。"
      ],
      "memoryHook": "管耗除效率减输出，AM 镜像加 930、FM 加 21.4，哨声记 $2f_s-f_L$。",
      "questionIds": [
        "Q-CH4-07",
        "Q-CH8-03",
        "Q-CH8-04",
        "Q-CH8-05",
        "Q-CH8-06",
        "Q-CH8-07"
      ]
    },
    {
      "id": "CL-12",
      "order": 12,
      "category": "non_concept",
      "subCategory": "diagram",
      "subLabel": "识图看波",
      "chapterTag": "第2/4/7章",
      "title": "电路图/波形图/S 曲线抓眼速记（5 题看图秒选）",
      "redline": "看图不靠猜，盯死 5 个核心视觉锚点（串并支路、Q 负纵坐标、馈电隔直、S 曲线、a 点 AM-FM）。",
      "keyPoints": [
        "CH2 复合电抗图（Q-CH12-11）：先判串/并支路拓扑，串联零点 $\\omega_1$ 与并联极点 $\\omega_2$ 交替排序。",
        "CH4 动态线与馈电图（Q-CH4-10/16）：虚拟点 $Q$ 纵坐标带负号且 $R_p\\uparrow\\Rightarrow g_d\\downarrow$；馈电看直流通集电极不短路、高频旁路隔电源。",
        "CH7 鉴频曲线与波形（Q-CH7-09/11）：鉴频特性认准过零对称【S 曲线】；斜率鉴频检波前 a 点为“包络起伏+疏密变化”的 AM-FM 波。"
      ],
      "memoryHook": "电抗零极交替看、$Q$ 负 $R_p$ 压平线、馈电通直隔高频、鉴频 S 线 a 点 AM-FM。",
      "questionIds": [
        "Q-CH12-11",
        "Q-CH4-10",
        "Q-CH4-16",
        "Q-CH7-09",
        "Q-CH7-11"
      ]
    }
  ]
};
})();
