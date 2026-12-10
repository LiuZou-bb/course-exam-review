// 由 hf_web/tools/sync_data.py 自动生成（Schema v1.0），请勿手工修改
(function () {
  window.HF_DATA = window.HF_DATA || {};
  window.HF_DATA.quizModules = window.HF_DATA.quizModules || {};
  window.HF_DATA.quizClusters = {
  "schemaVersion": "1.0",
  "version": "v2.0",
  "totalClusters": 19,
  "regularClusters": 18,
  "soloClusters": 1,
  "totalQuestions": 102,
  "clusters": [
    {
      "id": "CL-01",
      "order": 1,
      "groupType": "concept",
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "概念知识组",
      "chapterTag": "第1章",
      "title": "通信系统组成与收发功能模块",
      "redline": "输入本身是电信号省输入变换器；调制只在发端、解调只在收端；Q-CH12-18 末级功放题判错。",
      "keyPoints": [
        "通信系统：输入变换器（非电→电）→发送设备→信道→接收设备→输出变换器；本身为电信号可省输入变换器。",
        "调制器只位于发送设备中，解调器只位于接收设备中；高频振荡器在发端和收端都可能用到。",
        "原题特判（Q-CH12-18）：发端末级是高频功放，收端输出级不同，称“收发末级一般都用功放”判【错】。"
      ],
      "memoryHook": "非电转电才要输入变换器，发端调制收端解调，Q-CH12-18 记判错。",
      "questionIds": [
        "Q-CH12-01",
        "Q-CH12-02",
        "Q-CH12-05",
        "Q-CH12-18"
      ]
    },
    {
      "id": "CL-02",
      "order": 2,
      "groupType": "concept",
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "概念知识组",
      "chapterTag": "第1章",
      "title": "电磁波波长频率（$c=\\lambda f$）与调制目的",
      "redline": "天线尺寸必须与波长 $\\lambda=c/f$ 相比拟；低频波长长走地波，必须调制搬移到高频才能发射并多路复用。",
      "keyPoints": [
        "传播关系 $c=\\lambda f \\Rightarrow \\lambda = c/f$；有效辐射要求天线尺寸与电磁波【波长 $\\lambda$】相比拟（绝非频率或振幅）。",
        "调制双目的：① 低频信号必须装载到高频载波上以缩短天线尺寸；② 实现信道频分多路复用。",
        "频率低的电磁波绕射能力强，适合沿地表（地波）传播。"
      ],
      "memoryHook": "天线只认波长 $\\lambda=c/f$，低频贴地走地波，调制为缩天线 + 多路复用。",
      "questionIds": [
        "Q-CH12-03",
        "Q-CH12-04",
        "Q-CH12-14",
        "Q-CH12-15",
        "Q-CH12-16"
      ]
    },
    {
      "id": "CL-03",
      "order": 3,
      "groupType": "concept",
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "概念知识组",
      "chapterTag": "第2章",
      "title": "LC 串/并联谐振、公式与失谐电抗性质",
      "redline": "串联谐振阻小流大（低容高感）；并联谐振阻大压大（低感高容），串在主通路里阻断 $f_0$。",
      "keyPoints": [
        "串联回路：$f=f_0$ 阻抗最小电流最大（越失谐电流越小）；$f<f_0$ 呈容性、$f>f_0$ 呈感性；核对 $f_0=\\frac{1}{2\\pi\\sqrt{LC}}, Q_0=\\frac{\\omega_0 L}{r}$ 排错 B。",
        "并联回路：$f=f_0$ 阻抗最大、端电压最大；$f>f_0$ 呈容性、$f<f_0$ 呈感性。",
        "将谐振于 $f_0$ 的 LC 并联回路串联在电路中，因 $f_0$ 处阻抗极大，起到【阻止 $f_0$ 信号通过】的陷波作用。"
      ],
      "memoryHook": "串联低容高感阻最小，并联低感高容阻最大，并回路串通路专拦 $f_0$。",
      "questionIds": [
        "Q-CH12-06",
        "Q-CH12-07",
        "Q-CH12-08",
        "Q-CH12-09",
        "Q-CH12-10",
        "Q-CH12-12",
        "Q-CH12-19"
      ]
    },
    {
      "id": "CL-04",
      "order": 4,
      "groupType": "concept",
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "概念知识组",
      "chapterTag": "第2-3章",
      "title": "品质因数 $Q$/有载 $Q_L$、部分接入与通频带 $B_{0.7}$",
      "redline": "接负载和源阻拉低有载 $Q_L$、展宽 $B_{0.7}=f_0/Q_L$、降低选择性；用部分抽头接入可减阻尼保 $Q$ 值。",
      "keyPoints": [
        "通频带定义为增益降到最大增益【$0.707$ 倍】（$-3\\text{ dB}$）的频宽，公式 $BW = B_{0.7} = f_0 / Q_L$。",
        "$Q$ 值越大曲线越瘦：选频特性越好、通频带越窄；接入信号源内阻、负载电阻及器件损耗均使 $Q_L$ 下降、选择性变差。",
        "为减小晶体管与后级负载对谐振回路 $Q$ 值和 $f_0$ 的不利影响，常采用【部分抽头接入法】。"
      ],
      "memoryHook": "外阻拖低 $Q_L$ 展宽 $f_0/Q$（0.707 倍）、选频变差，部分抽头接入来救 $Q$。",
      "questionIds": [
        "Q-CH12-13",
        "Q-CH12-20",
        "Q-CH3-11",
        "Q-CH3-12",
        "Q-CH3-14",
        "Q-CH3-18",
        "Q-CH3-22"
      ]
    },
    {
      "id": "CL-05",
      "order": 5,
      "groupType": "concept",
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "概念知识组",
      "chapterTag": "第3章",
      "title": "高频小信号放大器定位、LC 选频负载与性能指标",
      "redline": "驻守接收机高频前端，甲类线性放大防失真，集电极必接 LC 并联回路（谐振增益最大），不考最大输出功率。",
      "keyPoints": [
        "核心定位与特点：用于无线电【高频接收前端】（高放/中放），任务是【选频放大微弱高频信号】。",
        "工作在小信号甲类线性区以保证线性工作、避免非线性失真；集电极负载必为【LC 并联谐振回路】，【回路谐振】时增益最大。",
        "主要性能指标含电压增益、通频带、选频特性等，【最大输出功率】不属于小信号指标（属第 4 章功放）。"
      ],
      "memoryHook": "前端微弱线性放，集电极接 LC 谐振最猛；最大输出功率归第 4 章。",
      "questionIds": [
        "Q-CH3-09",
        "Q-CH3-10",
        "Q-CH3-17",
        "Q-CH3-20",
        "Q-CH3-21",
        "Q-CH3-24"
      ]
    },
    {
      "id": "CL-06",
      "order": 6,
      "groupType": "concept",
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "概念知识组",
      "chapterTag": "第3章",
      "title": "晶体管高频 Y 参数等效模型与寄生参数",
      "redline": "高频小信号用【Y 参数等效电路法】分析，$Y_{fe}$ 越大越好；影响高频性能的主要寄生参数是【极间电容】。",
      "keyPoints": [
        "高频小信号处于线性区，常用【等效电路法】及【Y 参数模型】（区别于低频 $h$ 参数模型）。",
        "Y 参数是频率的复函数、与静态工作点有关、在短路条件下测得；其中正向跨导 $Y_{fe}$ 决定放大能力应【越大越好】（说越小越好错）。",
        "高频下晶体管影响放大性能与稳定性的主要寄生参数是【极间电容】（$C_{b'c}, C_{b'e}$）。"
      ],
      "memoryHook": "高频小信号认 Y 参等效电路，$Y_{fe}$ 越大越好，高频最大寄生是极间电容。",
      "questionIds": [
        "Q-CH3-01",
        "Q-CH3-02",
        "Q-CH3-13",
        "Q-CH3-23"
      ]
    },
    {
      "id": "CL-07",
      "order": 7,
      "groupType": "concept",
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "概念知识组",
      "chapterTag": "第3章",
      "title": "矩形系数 $K_{0.1}$、多级级联与双调谐对比",
      "redline": "$K_{0.1}$ 恒大于 1（越小选频越佳）；单调谐级联增增益缩带宽；双调谐同谐振于 $f_0$ 且宽带陡边。",
      "keyPoints": [
        "矩形系数 $K_{0.1}=B_{0.1}/B_{0.7}$ 【恒大于 1】，$K_{0.1}$ 越小（越接近 1）表示选频特性越理想。",
        "多级单调谐放大器级联后：总电压增益【增大】，总通频带【变窄】（矩形系数改善）。",
        "双调谐放大器两个回路调谐在【同一】中心频率 $f_0$（说不同频率判错），参数相同时兼具较宽通频带与更好选择性。"
      ],
      "memoryHook": "$K_{0.1}>1$ 越小越好；级联增增益缩带宽；双调谐同频又宽又陡。",
      "questionIds": [
        "Q-CH3-05",
        "Q-CH3-06",
        "Q-CH3-07",
        "Q-CH3-15",
        "Q-CH3-16",
        "Q-CH3-19",
        "Q-CH3-26"
      ]
    },
    {
      "id": "CL-08",
      "order": 8,
      "groupType": "concept",
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "概念知识组",
      "chapterTag": "第3章",
      "title": "放大器稳定性、内部反馈 $y_{re}$ 与中和/失配法",
      "redline": "不稳定根源是 $C_{b'c}$ 内部反馈（$Y_{re}$ 越小越稳）；中和法只管单频点；共射-共基级联稳且高增益。",
      "keyPoints": [
        "自激不稳定的根本原因是晶体管集电结电容 $C_{b'c}$ 的内部反向反馈作用，对应反向传输导纳 $Y_{re}$ 【越小越好】。",
        "中和法只能严格中和【一个频率点】而不能中和整个频段（判对）。",
        "共射-共基级联（Cascode）通过失配大幅提高稳定性且仍保持较高功率增益，称其“缺点是功率增益较小”判【错】。"
      ],
      "memoryHook": "$C_{b'c}$ 与 $Y_{re}$ 惹自激（越小越稳），中和管点频，Cascode 又稳增益又高。",
      "questionIds": [
        "Q-CH3-08",
        "Q-CH3-25",
        "Q-CH3-27",
        "Q-CH3-28"
      ]
    },
    {
      "id": "CL-09",
      "order": 9,
      "groupType": "concept",
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "概念知识组",
      "chapterTag": "第4章",
      "title": "丙类功放原理、余弦脉冲与最佳导通角 $\\theta_c$",
      "redline": "丙类加负偏 $V_{BB}<U_{BZ}$ 提效率，集电极电流为尖顶余弦脉冲（由 $I_{cM},\\theta_c$ 确定），最佳 $\\theta_c\\approx 70^\\circ\\sim 80^\\circ$。",
      "keyPoints": [
        "基极偏置 $V_{BB}<U_{BZ}$ 保证工作在丙类（$\\theta_c<90^\\circ$），核心目的是大幅提高集电极【效率】。",
        "集电极电流 $i_c$ 为周期性尖顶【余弦脉冲电流】，其大小由脉冲峰值 $i_{C\\max}(I_{cM})$ 与导通角 $\\theta_c$ 两参数确定。",
        "LC 回路选频取出【基波输出功率】；兼顾输出功率与效率的最佳导通角约为 $70^\\circ\\sim 80^\\circ$（约 $75^\\circ$，绝非 $90^\\circ$）。"
      ],
      "memoryHook": "丙类负偏提效率，余弦脉冲看 $I_{cM}$ 与 $\\theta_c$，基波输出最佳角七八十。",
      "questionIds": [
        "Q-CH4-01",
        "Q-CH4-02",
        "Q-CH4-03",
        "Q-CH4-06",
        "Q-CH4-17",
        "Q-CH4-18"
      ]
    },
    {
      "id": "CL-10",
      "order": 10,
      "groupType": "concept",
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "概念知识组",
      "chapterTag": "第4章",
      "title": "丙类功放欠压/临界/过压应用与四大参数状态演变",
      "redline": "口径 K2：$R_p, U_{bm}, V_{BB}$（代数值）增大均欠→临→过，唯 $V_{CC}$ 增大反向；末级临界、中间弱过、调谐与集电极调幅过压。",
      "keyPoints": [
        "四大参数规律：增大 $R_p$、$U_{bm}$、$V_{BB}$（代数值增大即 $|V_{BB}|$ 减小）$\\Rightarrow$ 欠压→临界→过压；增大 $V_{CC}$ 反向（过→临→欠）。",
        "应用分工：末级要最大 $P_o$ 与高效选【临界】；中间级稳幅选【弱过压】；调谐防烧管与集电极调幅选【过压】（欠压为基极调幅）。",
        "欠压电流稳（像恒流源）但效低功小耗大少采用；临界态负载断开相当于 $R_p$ 剧增进深度过压，$I_{C0}, I_{c1m}, P_o$ 全减小。"
      ],
      "memoryHook": "增 $R_p/U_{bm}/V_{BB}$ 奔过压、增 $V_{CC}$ 奔欠压；末级临界中间弱过、调谐调幅选过压。",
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
      "id": "CL-11",
      "order": 11,
      "groupType": "practice",
      "category": "non_concept",
      "subCategory": "formula",
      "subLabel": "公式与速算",
      "chapterTag": "第4章",
      "title": "丙类功放核心公式与功率效率计算（严守 $1/2$ 口径）",
      "redline": "口径 K1 铁律：$P_o=\\frac{1}{2}I_{c1m}^2 R_p$ 必带 $1/2$；$R_p$ 超临界进过压后 $P_o$ 反降；管耗心算 $P_c=P_o/\\eta_c - P_o$。",
      "keyPoints": [
        "基本方程与折线内部特性：$\\cos\\theta_c=(U_{BZ}-V_{BB})/U_{bm}$、$u_{CE}=V_{CC}-U_{cm}\\cos\\omega t$；余弦分解 $I_{C0}=\\alpha_0 I_{cM}, I_{c1m}=\\alpha_1 I_{cM}$；晶体管内部折线含 $g_c, U_{BZ}$。",
        "功率效率与口径 K1：$P_o=\\frac{1}{2}I_{c1m}^2 R_p=\\frac{1}{2}U_{cm}I_{c1m}$、$P_= = V_{CC}I_{C0}$、$\\eta_c=P_o/P_==\\frac{1}{2}\\xi g_1(\\theta_c)$；$R_p$ 越大 $P_o$ 在临界点最大、过压后反降（Q-CH4-19 判错）。",
        "管耗心算（Q-CH4-07）：$P_o=6\\text{ W}, \\eta_c=60\\% \\Rightarrow P_==6/0.6=10\\text{ W},\\; P_c=10-6=4\\text{ W}$。"
      ],
      "memoryHook": "功放公式紧盯 $1/2$ 与 $\\alpha_n I_{cM}$，$R_p$ 过临界 $P_o$ 反跌，管耗 $P_o/\\eta_c-P_o$ 秒算。",
      "questionIds": [
        "Q-CH4-04",
        "Q-CH4-05",
        "Q-CH4-07",
        "Q-CH4-08",
        "Q-CH4-09",
        "Q-CH4-19"
      ]
    },
    {
      "id": "CL-12",
      "order": 12,
      "groupType": "practice",
      "category": "non_concept",
      "subCategory": "diagram",
      "subLabel": "折线与Q点",
      "chapterTag": "第4章",
      "title": "丙类功放动态折线与虚拟静态点 Q",
      "redline": "丙类大信号动态线是【折线】绝非直线；虚拟静态点 $Q=(V_{CC}, -g_c(U_{BZ}-V_{BB}))$，斜率 $g_d$ 随 $R_p$ 增大而减小。",
      "keyPoints": [
        "丙类功放跨截止/放大/饱和区，其动态特性曲线是【折线】而非低频放大器的直线（Q-CH4-20 判错）。",
        "虚拟静态点 $Q$ 纵坐标带负号 $-g_c(U_{BZ}-V_{BB})$；动态线斜率绝对值 $|g_d|$ 随负载 $R_p$ 增大而【减小】（线变平缓更易进过压）。"
      ],
      "memoryHook": "丙类动态是折线，虚拟点 $Q$ 纵标负，$R_p$ 越大线越平、$g_d$ 越小。",
      "questionIds": [
        "Q-CH4-10",
        "Q-CH4-20"
      ]
    },
    {
      "id": "CL-13",
      "order": 13,
      "groupType": "practice",
      "category": "non_concept",
      "subCategory": "diagram",
      "subLabel": "馈电识图",
      "chapterTag": "第4章",
      "title": "集电极馈电电路作用与画法识图",
      "redline": "馈电电路隔直通交以减少高频功率损耗；看图两步：直流通集电极不短路，高频靠旁路电容与扼流圈隔离电源。",
      "keyPoints": [
        "馈电电路通过高频扼流圈阻高频进电源、旁路电容给高频提供低阻通路，核心作用之一是【减少高频功率损耗】（Q-CH4-23 判对）。",
        "识图排错（Q-CH4-16）：直流通路不能被电容阻断或直接对地短路，且电源两端须经高频旁路电容接地（对照拓扑选 B）。"
      ],
      "memoryHook": "馈电防高频进电源白损耗；看图查直流通集电极、高频旁路隔电源。",
      "questionIds": [
        "Q-CH4-16",
        "Q-CH4-23"
      ]
    },
    {
      "id": "CL-14",
      "order": 14,
      "groupType": "concept",
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "概念知识组",
      "chapterTag": "第7章",
      "title": "调角波定义、表达式识别、调制指数与无限带宽",
      "redline": "调角波等幅且频相同时变，理论带宽无限大；$m_f, m_p$ 可超 1（$m_f\\propto U_{\\Omega m}/F$）；余弦调制下 PM 括里仍 $\\cos$。",
      "keyPoints": [
        "FM/PM 均为等幅波（振幅不变），瞬时频率与相位同时随时间变化；理论含无穷多对边频，频谱带宽趋于【无穷大】。",
        "表达式识别：调制波为 $\\cos\\Omega t$ 时，PM 括里仍为 $m_p\\cos\\Omega t$（选 C）；等幅变相且未给原调制波时统称【调角波】。",
        "调制指数：$m_f$ 与调制信号幅度成正比、与调制频率成反比；与 AM（$m_a\\le 1$）不同，FM/PM 的 $m_f, m_p$ 【可以大于 1】。"
      ],
      "memoryHook": "调角等幅带宽无限、$m_f$ 可超 1 且正比幅反比频；余弦调制 PM 括里仍 $\\cos$。",
      "questionIds": [
        "Q-CH7-01",
        "Q-CH7-05",
        "Q-CH7-15",
        "Q-CH7-16",
        "Q-CH7-19",
        "Q-CH7-20"
      ]
    },
    {
      "id": "CL-15",
      "order": 15,
      "groupType": "concept",
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "概念知识组",
      "chapterTag": "第7章",
      "title": "直接/间接调频与变容二极管直接调频电路",
      "redline": "调频分直接与间接两种：直接调频（变容管必反偏、$\\gamma=2$ 线性最好）频偏大稳频差；间接先积分再调相，稳频高频偏小。",
      "keyPoints": [
        "调频分为直接调频（本质为瞬时频率受调制信号控制的振荡器）与间接调频（先对调制信号【积分】，再送入调相电路）。",
        "性能对比：直接调频频偏大但中心频率稳定度差；间接调频频偏小但中心频率稳定度高。",
        "变容二极管直接调频：必须工作在【反向】偏置；结电容 $C_j=C_{jQ}/(1+u_\\Omega/U_0)^\\gamma$，超突变结 $\\gamma=2$ 线性最佳（部分接入稳频但降频偏）。"
      ],
      "memoryHook": "变容反偏直调频（频偏大稳频差），间接先积分再调相（稳频高频偏小）。",
      "questionIds": [
        "Q-CH7-02",
        "Q-CH7-03",
        "Q-CH7-06",
        "Q-CH7-13",
        "Q-CH7-14",
        "Q-CH7-17",
        "Q-CH7-18"
      ]
    },
    {
      "id": "CL-16",
      "order": 16,
      "groupType": "practice",
      "category": "non_concept",
      "subCategory": "diagram",
      "subLabel": "鉴频与波形",
      "chapterTag": "第7章",
      "title": "斜率/相位/比例鉴频器原理、波形与 S 曲线（含 P277 勘误）",
      "redline": "斜率必失谐（a 点为 AM-FM）；相位/比例均由双耦合回路同谐振 $f_c=f_1=f_2$ 变波出 S 曲线；比例带限幅且与相位 S 曲线【反相】。",
      "keyPoints": [
        "斜率鉴频：利用 LC 失谐段斜坡（谐振频率绝不等于 $f_c$），检波前 a 点波形为“包络起伏+疏密变化”的【AM-FM 波】。",
        "相位鉴频器 = 频-相变换网络（双耦合回路，两回路均调谐在中心频率 $f_c=f_1=f_2$）+ 相位检波器，鉴频特性呈【S 曲线】，无限幅功能。",
        "口径 K4（纠偏 P277）：比例鉴频器自带限幅，$u_o=\\frac{1}{2}K_d(|\\dot{U}_{D2}|-|\\dot{U}_{D1}|)$（$f>f_c\\Rightarrow u_o>0$），与相位鉴频器 S 曲线【反相】。"
      ],
      "memoryHook": "斜率必失谐 a 点 AM-FM；相位比例双回路 $f_c=f_1=f_2$ 出 S 线，比例限幅且反相！",
      "questionIds": [
        "Q-CH7-04",
        "Q-CH7-07",
        "Q-CH7-08",
        "Q-CH7-09",
        "Q-CH7-10",
        "Q-CH7-11",
        "Q-CH7-12"
      ]
    },
    {
      "id": "CL-17",
      "order": 17,
      "groupType": "concept",
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "概念知识组",
      "chapterTag": "第8章",
      "title": "超外差变频核心功能、组成、带通滤波器与干扰抑制",
      "redline": "超外差变频属线性频谱搬移：把载频变固定中频 $f_I$ 不改调制，由混频器+本振组成、输出必带通，提 $f_I$/选频抑镜像。",
      "keyPoints": [
        "超外差与变频核心功能：将已调波【载频】变换为固定【中频】$f_I$ 而保持调制规律不变，本质为【线性频谱搬移】电路。",
        "电路组成：变频器 = 混频器 + 【本地振荡器】；混频器输出端必须用【带通滤波器】（绝非低通）。",
        "干扰抑制：中频干扰（$f_n=f_I$ 一次方项 $p=0,q=1$）靠陷波器/高选择性；镜像干扰（$f_s+2f_I$）靠提高中频 $f_I$ 或提高输入回路选择性。"
      ],
      "memoryHook": "变频搬载频定中频（线性搬移），混频配本振必接带通，提 $f_I$ 提选频抑镜像。",
      "questionIds": [
        "Q-CH12-17",
        "Q-CH8-01",
        "Q-CH8-02",
        "Q-CH8-08",
        "Q-CH8-09",
        "Q-CH8-10"
      ]
    },
    {
      "id": "CL-18",
      "order": 18,
      "groupType": "practice",
      "category": "non_concept",
      "subCategory": "calc",
      "subLabel": "定量速算",
      "chapterTag": "第8章",
      "title": "混频高低中频、镜像干扰与 P323 哨声免计算器速算",
      "redline": "全组只背 3 个加减算式：高低中频 $f_L\\pm f_s$、高本振镜像 $f_s+2f_I$、P323 哨声 $2f_s-f_L$（三次项只出 $p+q\\le 3$）。",
      "keyPoints": [
        "低中频（差频）$|f_L-f_s|$，高中频（和频）$f_L+f_s$（如 $8.8\\mp 6.3 = 2.5 / 15.1\\text{ MHz}$）。",
        "高本振 $f_L=f_s+f_I$，镜像频率 $f_n=f_s+2f_I$：AM 中波加 $930\\text{ kHz}$（$640\\to 1570$），FM 广播加 $21.4\\text{ MHz}$（$98.0\\to 119.4$）。",
        "组合频率 $|p f_L\\pm q f_s|$：P323 干扰哨声源自三次项 $2f_s-f_L$（$p=1,q=2$）；三次方项只能产生 $p+q\\le 3$ 的分量。"
      ],
      "memoryHook": "差和频 $|f_L\\pm f_s|$，AM 镜像加 930、FM 加 21.4，哨声记 $2f_s-f_L$、三次项不超 3 阶。",
      "questionIds": [
        "Q-CH8-03",
        "Q-CH8-04",
        "Q-CH8-05",
        "Q-CH8-06",
        "Q-CH8-07"
      ]
    },
    {
      "id": "CL-SOLO",
      "order": 19,
      "groupType": "solo",
      "category": "solo",
      "subCategory": "solo",
      "subLabel": "独立单点",
      "chapterTag": "散点",
      "title": "独立单点题（不强行凑组：3 道孤立高频考点）",
      "redline": "这 3 题各自独立、不便硬塞其他组，单点一眼秒记即可（CH2 复合电抗图 / CH3 单调谐公式 / 高频谐振相移）。",
      "keyPoints": [
        "Q-CH12-11（CH2 复合串并联图）：看串/并支路拓扑，串联谐振 $\\omega_1$ 与并联谐振 $\\omega_2$ 按零极交替排大小（选 B）。",
        "Q-CH3-03（CH3 单调谐公式辨误）：不考推导仅辨错式，盯死 $B_{0.7}=f_0/Q_L$ 与 $|A_{u0}|\\propto |Y_{fe}|/G_\\Sigma$ 排除错项 B。",
        "Q-CH3-04（CH3 高频谐振相移）：因高频 $Y_{fe}$ 为复数含附加相移 $\\varphi_{fe}$，谐振时输入输出相位差为 $180^\\circ+\\varphi_{fe} \\neq 180^\\circ$（选 B）。"
      ],
      "memoryHook": "三道散题单点背：复合图零极交替、单调谐错式排 B、高频 $Y_{fe}$ 复数相移 $\\neq 180^\\circ$。",
      "questionIds": [
        "Q-CH12-11",
        "Q-CH3-03",
        "Q-CH3-04"
      ]
    }
  ]
};
})();
