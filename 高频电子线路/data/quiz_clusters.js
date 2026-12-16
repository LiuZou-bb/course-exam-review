// 由 hf_web/tools/sync_data.py 自动生成（Schema v1.0），请勿手工修改
(function () {
  window.HF_DATA = window.HF_DATA || {};
  window.HF_DATA.quizModules = window.HF_DATA.quizModules || {};
  window.HF_DATA.quizClusters = {
  "schemaVersion": "1.0",
  "version": "v3.1-choice-only-with-ch6",
  "choiceOnly": true,
  "totalClusters": 21,
  "regularClusters": 20,
  "soloClusters": 1,
  "totalQuestions": 101,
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
      "redline": "输入本身是电信号可省输入变换器；调制器只在发送系统中、解调器只在接收系统中。",
      "keyPoints": [
        "通信系统：输入变换器（非电→电）→发送设备→信道→接收设备→输出变换器；本身为电信号时省输入变换器。",
        "调制应用在【发送设备】中，且调制器【只能位于发送系统中】；高频振荡器在发/收端均可能出现。"
      ],
      "memoryHook": "非电转电才要输入变换器；调制死绑发送系统，绝不串门。",
      "questionIds": [
        "Q-CH12-01",
        "Q-CH12-02",
        "Q-CH12-05"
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
      "title": "电磁波波长频率（$c=\\lambda f$）与调制必要性",
      "redline": "有效发射要求天线尺寸与波长 $\\lambda = c/f$ 相比拟，因此低频信号必须装载到高频载波上才能有效辐射。",
      "keyPoints": [
        "传播关系式：$c = \\lambda f \\Rightarrow \\lambda = c/f$（波长与频率成反比）。",
        "有效发射电磁波要求天线几何尺寸必须与辐射信号的【波长 $\\lambda$】相比拟（绝非频率、振幅或相位）。",
        "低频信号波长过长无法直接辐射，必须经调制装载到高频信号上才能经天线有效辐射。"
      ],
      "memoryHook": "天线只认波长 $\\lambda=c/f$，低频必须搭高频载波才能飞出去。",
      "questionIds": [
        "Q-CH12-03",
        "Q-CH12-04",
        "Q-CH12-14"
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
      "redline": "串联谐振阻最小（低容高感）；并联谐振端压最大（低感高容），串在主通路里阻断 $f_0$ 信号。",
      "keyPoints": [
        "串联回路：谐振时总【阻抗最小】；$f<f_0$ 呈【容性】、$f>f_0$ 呈感性；对照 $f_0=\\frac{1}{2\\pi\\sqrt{LC}}, Q_0=\\frac{\\omega_0 L}{r}$ 排除错式 B。",
        "并联回路：谐振时阻抗最大、端【电压最大】；$f>f_0$ 呈【容性】、$f<f_0$ 呈感性。",
        "将谐振于 $f_0$ 的 LC 并联回路串联在电路中，因 $f_0$ 处阻抗极大，起到【阻止频率为 $f_0$】信号通过的作用。"
      ],
      "memoryHook": "串联低容高感阻最小，并联低感高容压最大，并回路串通路专拦 $f_0$。",
      "questionIds": [
        "Q-CH12-06",
        "Q-CH12-07",
        "Q-CH12-08",
        "Q-CH12-09",
        "Q-CH12-10",
        "Q-CH12-12"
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
      "title": "品质因数 $Q$、部分接入与通频带 $B_{0.7}$",
      "redline": "通频带认 $0.707$ 倍且 $BW=f_0/Q$；接负载/源阻拉低 $Q$ 值，采用部分抽头接入减小阻尼。",
      "keyPoints": [
        "通频带定义为增益降到最大增益【$0.707$ 倍】的频率宽度，公式为 $BW = f_0 / Q$；$Q$ 越大选频越好、通频带越窄。",
        "考虑信号源内阻、外接负载电阻及器件损耗后，回路总损耗增大，有载【品质因数减小】。",
        "为减小晶体管与后级负载对谐振回路参数的影响，常采用【部分抽头接入法】。"
      ],
      "memoryHook": "$BW=f_0/Q$ 认准 $0.707$ 倍；外阻器件拖低 $Q$，部分抽头来减阻尼。",
      "questionIds": [
        "Q-CH12-13",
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
      "redline": "驻守高频接收前端，小信号线性选频放大，集电极必接 LC 并联回路（谐振增益最大），不考最大输出功率。",
      "keyPoints": [
        "定位与特点：主要应用于无线电设备的【高频接收前端】，核心特点是【选频放大微弱高频信号】。",
        "工作在小信号状态的目的是【保证晶体管线性工作、避免非线性失真】；负载必为【LC 并联谐振回路】，【回路谐振】时增益最大。",
        "性能指标含电压增益、通频带、选频特性等，【最大输出功率】不属于小信号指标（归第 4 章高频功放）。"
      ],
      "memoryHook": "接收前端微弱线性放，集电极接 LC 谐振增益最大；最大输出功率归第 4 章。",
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
      "redline": "高频小信号常用【Y 参数等效电路法】分析，$Y_{fe}$ 越大越好；高频主要寄生参数为【极间电容】。",
      "keyPoints": [
        "高频小信号放大器常用【等效电路法】及【Y 参数模型】分析（区别于低频 $h$ 参数模型）。",
        "Y 参数是频率的复函数、与静态工作点有关、短路条件测得；正向跨导 $Y_{fe}$ 应越大越好，说“$Y_{fe}$ 越小越好”不正确。",
        "高频晶体管影响放大性能的主要寄生参数是【极间电容】（$C_{b'c}, C_{b'e}$）。"
      ],
      "memoryHook": "高频小信号用 Y 参等效电路，$Y_{fe}$ 越大越好，高频最大短板是极间电容。",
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
      "redline": "$K_{0.1}$ 恒大于 1（越小选频越理想）；单调谐多级级联增益增大、通频带变窄；双调谐兼顾宽通带与好选择性。",
      "keyPoints": [
        "小信号调谐放大器的矩形系数 $K_{0.1} = B_{0.1}/B_{0.7}$ 【恒大于 1】，且越小（越接近 1）说明【选频特性越理想】。",
        "多级单调谐放大器级联后：总电压增益【增大】，总通频带【变窄（减小）】。",
        "参数相同时，双调谐比单调谐优越主要在于【具有较宽的通频带，且选择性好】。"
      ],
      "memoryHook": "$K_{0.1}>1$ 越小选频越佳；级联增增益缩带宽；双调谐又宽又陡。",
      "questionIds": [
        "Q-CH3-05",
        "Q-CH3-06",
        "Q-CH3-07",
        "Q-CH3-15",
        "Q-CH3-16",
        "Q-CH3-19"
      ]
    },
    {
      "id": "CL-08",
      "order": 8,
      "groupType": "concept",
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "概念知识组",
      "chapterTag": "第4章",
      "title": "丙类功放原理、余弦脉冲与最佳导通角 $\\theta_c$",
      "redline": "丙类功放核心目的是提高【效率】，集电极电流为【余弦脉冲】，LC 选频输出【基波功率】，最佳导通角 $70^\\circ\\sim 80^\\circ$。",
      "keyPoints": [
        "工作在丙类的核心目的是提高放大器的【效率】$\\eta_c$；集电极电流 $i_c$ 为尖顶【余弦脉冲电流】。",
        "谐振高频功放经集电极 LC 回路选频滤波，其输出功率专指【基波输出功率】$P_o = \\frac{1}{2}I_{c1m}^2 R_p$。",
        "兼顾输出功率与集电极效率，最佳导通角约为 **$70^\\circ\\sim 80^\\circ$**（约 $75^\\circ$，对应选项 C，绝非 $90^\\circ$）。"
      ],
      "memoryHook": "丙类提效率、电流余弦脉冲、输出指基波、最佳导通角七八十选 C。",
      "questionIds": [
        "Q-CH4-01",
        "Q-CH4-02",
        "Q-CH4-03",
        "Q-CH4-06"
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
      "title": "丙类功放欠压/临界/过压应用与四大参数状态演变",
      "redline": "口径 K2：$R_p, U_{bm}, V_{BB}$（代数值）增大均欠→临→过，唯 $V_{CC}$ 反向；末级临界、中间弱过压、调谐保护选过压。",
      "keyPoints": [
        "四大参数演变：增大 $R_p$、增大 $U_{bm}$、增大 $V_{BB}$（代数值增大即 $|V_{BB}|$ 减小）均使状态由【欠压→临界→过压】（多选 ABD）；增大 $V_{CC}$ 相反。",
        "状态选择：发射机末级求最大 $P_o$ 与高效率选【临界】；中间级求输出电压平稳选【弱过压】；调谐防烧管应在【过压】状态进行。",
        "欠压近似恒流源（输出电流稳定），少选欠压的缺点是损耗大易烧管、输出功率小、效率低（说“输出电流不稳定”错）。"
      ],
      "memoryHook": "增 $R_p/U_{bm}/V_{BB}$ 奔过压（ABD）；末级临界、中间弱过、调谐过压、欠压电流其实稳。",
      "questionIds": [
        "Q-CH4-11",
        "Q-CH4-12",
        "Q-CH4-13",
        "Q-CH4-14",
        "Q-CH4-15",
        "Q-CH4-24"
      ]
    },
    {
      "id": "CL-10",
      "order": 10,
      "groupType": "practice",
      "category": "non_concept",
      "subCategory": "formula",
      "subLabel": "公式与速算",
      "chapterTag": "第4章",
      "title": "丙类功放核心公式与功率效率计算（严守 $1/2$ 口径）",
      "redline": "口径 K1 铁律：$P_o=\\frac{1}{2}I_{c1m}^2 R_p$ 必带 $1/2$；余弦分解全乘 $I_{cM}$；管耗心算 $P_c=P_o/\\eta_c - P_o$。",
      "keyPoints": [
        "基本方程与内部折线：$\\cos\\theta_c=(U_{BZ}-V_{BB})/U_{bm}$、$u_{CE}=V_{CC}-U_{cm}\\cos\\omega t$（排错 C）；内部特性折线方程含 $g_c, U_{BZ}$（选 D）。",
        "余弦分解与口径 K1：$I_{C0}=\\alpha_0 I_{cM}, I_{c1m}=\\alpha_1 I_{cM}$（排错 A）；$P_o=\\frac{1}{2}I_{c1m}^2 R_p=\\frac{1}{2}U_{cm}I_{c1m}$、$P_= = V_{CC}I_{C0}$、$\\eta_c=\\frac{1}{2}\\xi g_1(\\theta_c)$（排错 D）。",
        "管耗心算（Q-CH4-07）：$P_o=6\\text{ W}, \\eta_c=60\\% \\Rightarrow P_==6/0.6=10\\text{ W},\\; P_c=10-6=4\\text{ W}$。"
      ],
      "memoryHook": "功率必带 $1/2$、分解全乘 $I_{cM}$、管耗 $6/0.6-6=4\\text{ W}$ 一秒心算。",
      "questionIds": [
        "Q-CH4-04",
        "Q-CH4-05",
        "Q-CH4-07",
        "Q-CH4-08",
        "Q-CH4-09"
      ]
    },
    {
      "id": "CL-16",
      "order": 11,
      "groupType": "concept",
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "概念记忆组",
      "chapterTag": "第6章",
      "title": "AM / DSB / SSB 频谱、带宽与数学表达式",
      "redline": "AM 带宽 $BW_{AM}=2F_{\\max}$、信息全在上下边频 $f_c\\pm F$（幅值 $\\frac{m_a U_{cm}}{2}$）；DSB 抑载波只剩上下两边频。",
      "keyPoints": [
        "普通 AM 表达式：$u_{AM}(t)=U_{cm}(1+m_a\\cos\\Omega t)\\cos\\omega_c t$（括号内低频 $\\Omega$，括号外高频 $\\omega_c$）；包络 $U_{AM}(t)=U_{cm}+k_a u_\\Omega(t)$。",
        "边频最大幅值 $\\frac{m_a U_{cm}}{2}$，载频 $f_c$ 不带信息，信息全在 $f_c+F$ 与 $f_c-F$；带宽 $BW_{AM}=2F_{\\max}$。",
        "DSB 去掉载波为 $k_a U_{\\Omega m}U_{cm}\\cos\\Omega t\\cos\\omega_c t$ 或 $m_a U_{cm}\\cos\\Omega t\\cos\\omega_c t$（绝不是 $m_a U_{\\Omega m}$）。"
      ],
      "memoryHook": "带宽2F、边频maUcm/2、信息全在fc±F、括号内Ω外ωc！",
      "questionIds": [
        "Q-CH6-01",
        "Q-CH6-02",
        "Q-CH6-12",
        "Q-CH6-13",
        "Q-CH6-14",
        "Q-CH6-15",
        "Q-CH6-19"
      ]
    },
    {
      "id": "CL-17",
      "order": 12,
      "groupType": "concept",
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "概念记忆组",
      "chapterTag": "第6章",
      "title": "高/低电平调幅、平衡调幅器与 SSB 产生方法",
      "redline": "高电平（丙类功放、调制功放合二为一）只产 AM，低电平全能产 AM/DSB/SSB；平衡调幅抵消载波；SSB 用滤波法或移相法。",
      "keyPoints": [
        "高电平调幅：在丙类功放中合二为一，仅产 AM；集电极调幅=过压区控 $V_{CC}$；基极调幅=欠压区且 $u_c,u_\\Omega$ 同加基极。",
        "低电平调幅可产 AM/DSB/SSB；二极管平衡调幅器核心作用是抵消载波。",
        "产生 SSB 的两大经典法：滤波法、移相法（中和/失配属第 3 章稳态措施）。"
      ],
      "memoryHook": "高电平只产AM（集电极过压/基极欠压），平衡抵消载波，SSB滤波或移相！",
      "questionIds": [
        "Q-CH6-03",
        "Q-CH6-04",
        "Q-CH6-05",
        "Q-CH6-20",
        "Q-CH6-21",
        "Q-CH6-22"
      ]
    },
    {
      "id": "CL-18",
      "order": 13,
      "groupType": "practice",
      "category": "non_concept",
      "subCategory": "diagram",
      "subLabel": "公式与波形",
      "chapterTag": "第6章",
      "title": "包络检波器原理、$K_d/\\theta/R_i$ 公式与 b/c 点波形",
      "redline": "包络检波只解 AM；$U_{BZ}=0$ 时 $\\theta\\approx\\sqrt[3]{3\\pi r_d/R_L}$、$K_d=\\cos\\theta$（理想为 1）、$R_i\\approx R_L/2$；隔直电容 $C_c$ 前带直流、后纯正弦。",
      "keyPoints": [
        "大信号峰值包络检波只能解调普通 AM（不能解 DSB/SSB）。",
        "核心公式（口径 K3）：$K_d=\\cos\\theta$（理想 $r_d=0 \\Rightarrow K_d=1$，绝非 0）、$\\theta\\approx\\sqrt[3]{3\\pi r_d/R_L}$、输入电阻 $R_i\\approx R_L/2$。",
        "看隔直电容 $C_c$：$b$ 点在 $C_c$ 前=带正直流偏置的平滑低频正弦；$c$ 点在 $C_c$ 后=正负对称纯低频正弦。"
      ],
      "memoryHook": "包络只解AM、理想Kd=1、Cc前带直流、Cc后纯正弦！",
      "questionIds": [
        "Q-CH6-06",
        "Q-CH6-16",
        "Q-CH6-17",
        "Q-CH6-18"
      ]
    },
    {
      "id": "CL-19",
      "order": 14,
      "groupType": "practice",
      "category": "non_concept",
      "subCategory": "formula",
      "subLabel": "失真与交直流负载",
      "chapterTag": "第6章",
      "title": "包络检波惰性失真、底部切割失真与交直流负载",
      "redline": "不惰性：$R_L C_L \\le \\frac{\\sqrt{1-m_a^2}}{m_a\\Omega}$（$F$ 增易惰性）；不割底：$m_a \\le \\frac{R_\\Omega}{R_L}$（交直流电阻差越大越易割底）。",
      "keyPoints": [
        "惰性失真：调制频率 $F$ 增大、放电太慢跟不上包络下降；公式分母必含 $m_a\\Omega$。",
        "底部切割失真：交流负载 $R_\\Omega < R_L$ 引起，相差越大越易割底；条件 $m_a \\le R_\\Omega / R_L$（交除直）。",
        "电位器 $R_2$ 居中：直流 $C_c$ 开路 $R_L=R_1+R_2$；交流 $C_c$ 短路 $R_\\Omega=R_1+R_2/2+(R_2/2)\\parallel R_{i2}$。"
      ],
      "memoryHook": "F增易惰性(分母maΩ)，交直差大易割底(交除直)，直流全串交流中点并Ri2！",
      "questionIds": [
        "Q-CH6-08",
        "Q-CH6-09",
        "Q-CH6-23",
        "Q-CH6-24"
      ]
    },
    {
      "id": "CL-20",
      "order": 15,
      "groupType": "concept",
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "概念记忆组",
      "chapterTag": "第6章",
      "title": "检波线性频谱搬移本质与同步检波器组成",
      "redline": "检波是把边带线性搬回低频；同步检波万能通吃 AM/DSB/SSB，本地载波须与输入载波同频同相。",
      "keyPoints": [
        "检波本质：线性频谱搬移（把载波附近的边带不失真搬到低频段）。",
        "同步检波通吃 AM/DSB/SSB；“同步”指本地载波与输入信号载波严格同频、同相。",
        "组成：相乘型=乘法器+低通滤波器；相加型=相加器+包络检波器（加恢复载波）。"
      ],
      "memoryHook": "检波线性搬边带、同步通吃三调幅、同频同相、相乘配低通相加配包络！",
      "questionIds": [
        "Q-CH6-07",
        "Q-CH6-10",
        "Q-CH6-11",
        "Q-CH6-25"
      ]
    },
    {
      "id": "CL-11",
      "order": 16,
      "groupType": "concept",
      "category": "concept",
      "subCategory": "formula",
      "subLabel": "表达式识别",
      "chapterTag": "第7章",
      "title": "调角波数学表达式与识别",
      "redline": "振幅恒定且相位随时间变化统称【调角波】；余弦调制下调相波（PM）括里仍是 $\\cos(\\Omega t)$。",
      "keyPoints": [
        "调制信号为余弦 $u_\\Omega(t)=U_{\\Omega m}\\cos(\\Omega t)$ 时，调相波（PM）附加相移直接正比于 $u_\\Omega(t)$，故为 $U_m\\cos[\\omega_c t + m_p\\cos(\\Omega t)]$（选 C）。",
        "表达式外部振幅不变、仅相位含调制项，且未指明原调制波是正弦还是余弦时，无法单判 FM/PM，统称【调角波】（选 D）。"
      ],
      "memoryHook": "余弦调制 PM 括里仍 $\\cos$；等幅变相没给原波统称【调角波】。",
      "questionIds": [
        "Q-CH7-01",
        "Q-CH7-05"
      ]
    },
    {
      "id": "CL-12",
      "order": 17,
      "groupType": "concept",
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "概念知识组",
      "chapterTag": "第7章",
      "title": "直接/间接调频与变容二极管直接调频电路",
      "redline": "变容二极管直接调频必【反向】偏置（$\\gamma=2$ 线性最佳），频偏大稳频差；间接调频先【积分】再调相，稳频高频偏小。",
      "keyPoints": [
        "间接调频是先对调制信号进行【积分】再送入调相器；其特点为【频偏小，但中心频率比较稳定】（直接调频相反）。",
        "变容二极管直接调频中，变容管必须工作在【反向】偏置状态，利用结电容 $C_j=C_{jQ}/(1+u_\\Omega/U_0)^\\gamma$ 控频。",
        "变容管线性调制条件为 $\\gamma=2$（超突变结）；部分接入可提高稳频度但减小频偏（对照公式与特性排错 B/D）。"
      ],
      "memoryHook": "变容反偏直调频（频偏大稳频差），间接先积分再调相（稳频高频偏小）。",
      "questionIds": [
        "Q-CH7-02",
        "Q-CH7-03",
        "Q-CH7-06",
        "Q-CH7-13",
        "Q-CH7-14"
      ]
    },
    {
      "id": "CL-13",
      "order": 18,
      "groupType": "practice",
      "category": "non_concept",
      "subCategory": "diagram",
      "subLabel": "鉴频与波形",
      "chapterTag": "第7章",
      "title": "斜率/相位/比例鉴频器原理、波形与 S 曲线（含 P277 勘误）",
      "redline": "斜率必失谐（a 点为 AM-FM）；相位/比例双耦合回路同谐振 $f_c=f_1=f_2$ 出 S 曲线；比例带限幅且与相位 S 曲线【反相】。",
      "keyPoints": [
        "斜率鉴频：利用 LC 失谐段斜坡，中心频率 $f_c$ 绝不能等于回路谐振频率（排错 C）；检波前 a 点波形为【AM-FM 波】（选 A）。",
        "相位鉴频器 = 频-相变换网络（【双耦合回路】起波形变换，两回路全谐振于 $f_c=f_1=f_2$）+ 相位检波器，鉴频特性呈【S 曲线】，无限幅功能。",
        "口径 K4（纠偏 P277）：比例鉴频器兼具鉴频与自动限幅，$u_o=\\frac{1}{2}K_d(|\\dot{U}_{D2}|-|\\dot{U}_{D1}|)$（$f>f_c\\Rightarrow u_o>0$），与相位鉴频器 S 曲线【反相】（称同相错）。"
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
      "id": "CL-14",
      "order": 19,
      "groupType": "concept",
      "category": "concept",
      "subCategory": "concept",
      "subLabel": "概念知识组",
      "chapterTag": "第8章",
      "title": "变频核心功能、组成与带通滤波器",
      "redline": "变频只把已调波【载频】变固定中频（调制规律不变）；变频器 = 混频器 + 【本地振荡器】，输出必用【带通】滤波器。",
      "keyPoints": [
        "核心功能：将已调波的【载频（中心频率）】变换成固定的中频频率 $f_I$，调制规律保持不变。",
        "电路组成：变频器由混频器和【本地振荡器】组成；混频器输出端必须采用【带通】滤波器取出中频（严防误选低通）。"
      ],
      "memoryHook": "变频只搬载频定中频，混频配本振，输出必接【带通】滤波器！",
      "questionIds": [
        "Q-CH8-01",
        "Q-CH8-02"
      ]
    },
    {
      "id": "CL-15",
      "order": 20,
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
      "order": 21,
      "groupType": "solo",
      "category": "solo",
      "subCategory": "solo",
      "subLabel": "独立单点",
      "chapterTag": "独立单点",
      "title": "独立单点选择题（6 道孤立考点，不强行凑组）",
      "redline": "这 6 道选择题各自独立、单点直记最高效：复合图 / 单调谐式 / 180°相移 / 内部反馈 / 动态折线Q点 / 馈电电路图。",
      "keyPoints": [
        "Q-CH12-11（复合串并联图）：看串/并支路电抗零极交替排 $\\omega_1, \\omega_2$ 大小（选 B）；Q-CH3-03（单调谐公式）：盯 $B_{0.7}=f_0/Q_L$ 与 $|A_{u0}|\\propto |Y_{fe}|/G_\\Sigma$ 排错 B。",
        "Q-CH3-04（谐振相移）：高频 $Y_{fe}$ 为复数含附加相移，谐振相位差【不等于 $180^\\circ$】；Q-CH3-08（不稳定根源）：晶体管【$C_{b'c}$ 的反馈作用】。",
        "Q-CH4-10（动态折线Q点）：虚拟静态点 $Q$ 纵坐标负，$g_d$ 随 $R_p$ 增大而【减小】（选 C）；Q-CH4-16（馈电电路图）：直流通集电极不短路、高频旁路隔电源（选 B）。"
      ],
      "memoryHook": "六道单点一眼记：复合排 B、单调排 B、相移不等于180°、自激怪 $C_{b'c}$、$g_d$ 随 $R_p$ 减、馈电选 B。",
      "questionIds": [
        "Q-CH12-11",
        "Q-CH3-03",
        "Q-CH3-04",
        "Q-CH3-08",
        "Q-CH4-10",
        "Q-CH4-16"
      ]
    }
  ]
};
})();
