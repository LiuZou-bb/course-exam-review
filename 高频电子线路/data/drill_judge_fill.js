// 由 hf_web/tools/sync_data.py 自动生成（Schema v1.0），请勿手工修改
(function () {
  window.HF_DATA = window.HF_DATA || {};
  window.HF_DATA.quizModules = window.HF_DATA.quizModules || {};
  window.HF_DATA.drillJudgeFill = {
  "schemaVersion": "1.0",
  "version": "v1.0",
  "judgeTopics": [
    {
      "id": "J1",
      "chapter": "第 1 章",
      "title": "天线尺寸与电磁波波长关系",
      "redline": "有效辐射电磁波要求天线尺寸必须与电磁波的【波长 $\\lambda$】相比拟（约 $\\lambda/4$），而非频率或振幅；低频信号波长过长，必须经调制搬移到高频才能有效辐射。",
      "relatedQuizIds": [
        "Q-CH12-03",
        "Q-CH12-04",
        "Q-CH12-14"
      ]
    },
    {
      "id": "J2",
      "chapter": "第 2 章",
      "title": "LC 串、并联谐振与失谐电抗性质",
      "redline": "串联谐振阻抗最小电流最大，$f<f_0$ 呈容性、$f>f_0$ 呈感性；并联谐振阻抗最大电压最大，$f<f_0$ 呈感性、$f>f_0$ 呈容性。外接负载使 $Q_L$ 减小、选择性下降。",
      "relatedQuizIds": [
        "Q-CH12-06",
        "Q-CH12-07",
        "Q-CH12-09",
        "Q-CH12-12",
        "Q-CH12-19",
        "Q-CH12-20"
      ]
    },
    {
      "id": "J3",
      "chapter": "第 3 章",
      "title": "高频小信号调谐放大器矩形系数 $K_{0.1}$",
      "redline": "$K_{0.1} = B_{0.1}/B_{0.7}$ 【恒大于 1】（理想矩形为 1）；$K_{0.1}$ 越接近 1（越小），通频带越陡峭，选择性越好。",
      "relatedQuizIds": [
        "Q-CH3-05",
        "Q-CH3-19"
      ]
    },
    {
      "id": "J4",
      "chapter": "第 3 章",
      "title": "高频小信号调谐放大器集电极负载",
      "redline": "集电极负载是【LC 并联谐振回路】（选频网络），凡声称“采用纯电阻负载”或“LC 串联负载”均判【错】。",
      "relatedQuizIds": [
        "Q-CH3-10"
      ]
    },
    {
      "id": "J5",
      "chapter": "第 4 章",
      "title": "丙类高频功放动态特性曲线形状",
      "redline": "丙类功放工作在大信号非线性区，其动态特性曲线是【折线】（含静态/饱和区折点），绝不是低频甲类放大器那样的【直线】。",
      "relatedQuizIds": [
        "Q-CH4-10",
        "Q-CH4-20"
      ]
    },
    {
      "id": "J6",
      "chapter": "第 4 章",
      "title": "丙类高频功放最佳导通角 $\\theta_c$",
      "redline": "为兼顾较大输出功率与较高集电极效率，丙类功放最佳导通角选在 **$70^\\circ \\sim 80^\\circ$**（约 $75^\\circ \\sim 80^\\circ$），称“最佳导通角为 $90^\\circ$”判【错】。",
      "relatedQuizIds": [
        "Q-CH4-06"
      ]
    },
    {
      "id": "J7",
      "chapter": "第 4 章",
      "title": "丙类功放工作状态随四大参数变化（口径 K2）",
      "redline": "$R_p$、$U_{bm}$、$V_{BB}$（**代数值**，即负偏压绝对值减小）增大均使状态由【欠压 → 临界 → 过压】；唯独 $V_{CC}$ 增大方向相反【过压 → 临界 → 欠压】；且 $P_o$ 在临界点最大，过压后反降。",
      "relatedQuizIds": [
        "Q-CH4-11",
        "Q-CH4-19",
        "Q-CH4-22",
        "Q-CH4-24"
      ]
    },
    {
      "id": "J8",
      "chapter": "第 7 章",
      "title": "角度调制（FM/PM）定义与等幅特性",
      "redline": "调频波（FM）与调相波（PM）均为【等幅波】（振幅不变），其瞬时频率和瞬时相位会同时随时间变化。",
      "relatedQuizIds": [
        "Q-CH7-01",
        "Q-CH7-05",
        "Q-CH7-16"
      ]
    },
    {
      "id": "J9",
      "chapter": "第 6、7 章",
      "title": "调制指数 $m_a, m_f, m_p$ 取值范围对比",
      "redline": "普通调幅波 AM 必须满足 $0 < m_a \\le 1$（超 1 产生过调幅失真）；而角度调制 FM/PM 的调制指数 $m_f, m_p$ 【可以大于 1】，不会引起失真。",
      "relatedQuizIds": [
        "Q-CH7-19",
        "Q-CH7-20"
      ]
    },
    {
      "id": "J10",
      "chapter": "第 7 章",
      "title": "调角波理论频谱宽度",
      "redline": "由贝塞尔函数展开可知，单音调角波理论上包含【无穷多对】边频分量，理论频谱宽度为【无限大】（工程中才按卡森公式取有限带宽）。",
      "relatedQuizIds": [
        "Q-CH7-15"
      ]
    }
  ],
  "judgeQuestions": [
    {
      "id": "JD-01",
      "topicId": "J1",
      "statement": "为了有效地发射电磁波，发射天线的几何尺寸必须与辐射电磁波的频率成正比且与振幅相比拟。",
      "answer": "错",
      "basis": "教材第 1 章 / Q-CH12-03",
      "explanation": "天线尺寸必须与电磁波的【波长 $\\lambda$】相比拟（约 $\\lambda/4$），与振幅无关，且 $\\lambda = c/f$ 与频率成反比。"
    },
    {
      "id": "JD-02",
      "topicId": "J1",
      "statement": "语音等低频电信号之所以必须经过高频调制才能无线发射，原因之一是低频电磁波波长太长导致天线无法制造，且无法实现频分多路复用。",
      "answer": "对",
      "basis": "教材第 1 章 / Q-CH12-04, Q-CH12-16",
      "explanation": "调制的两个核心目的正是减小天线尺寸与实现信道频分多路复用。"
    },
    {
      "id": "JD-03",
      "topicId": "J2",
      "statement": "对于 LC 并联谐振回路，当外加信号频率 $f > f_0$ 时，回路呈现电感性。",
      "answer": "错",
      "basis": "教材第 2 章 / Q-CH12-12",
      "explanation": "并联谐振回路“低感高容”：$f > f_0$ 时容抗小于感抗，电容支路电流占优，回路呈【容性】；串联回路才是 $f > f_0$ 呈感性。"
    },
    {
      "id": "JD-04",
      "topicId": "J2",
      "statement": "LC 并联谐振回路考虑信号源内阻和外接负载电阻后，有载品质因数 $Q_L$ 减小，通频带加宽，选择性下降。",
      "answer": "对",
      "basis": "教材第 2 章 / Q-CH12-13, Q-CH12-20",
      "explanation": "并联电阻越多，总谐振电阻 $R_p < R_0$，$Q_L = R_p/(\\omega_0 L)$ 减小，$B_{0.7} = f_0/Q_L$ 变宽，选择性变差。"
    },
    {
      "id": "JD-05",
      "topicId": "J3",
      "statement": "高频小信号调谐放大器的矩形系数 $K_{0.1}$ 总是小于 1，且越接近 0 表示选择性越好。",
      "answer": "错",
      "basis": "教材第 3 章 / Q-CH3-05, Q-CH3-19",
      "explanation": "矩形系数 $K_{0.1} = B_{0.1}/B_{0.7}$ 【恒大于 1】（$B_{0.1} > B_{0.7}$），越接近 1（越小）表示幅频特性越接近理想矩形、选择性越好。"
    },
    {
      "id": "JD-06",
      "topicId": "J3",
      "statement": "将多个相同的单调谐高频小信号放大器级联后，总电压增益增大，总通频带变窄，矩形系数变小（选择性变好）。",
      "answer": "对",
      "basis": "教材第 3 章 / Q-CH3-06, Q-CH3-15, Q-CH3-16",
      "explanation": "多级单调谐级联使增益相乘增大，但通频带按 $\\sqrt{2^{1/n}-1}$ 缩窄，矩形系数减小、选择性提高。"
    },
    {
      "id": "JD-07",
      "topicId": "J4",
      "statement": "高频小信号调谐放大器的集电极负载一般采用纯电阻，以获得最平坦的宽频带响应。",
      "answer": "错",
      "basis": "教材第 3 章 / Q-CH3-10",
      "explanation": "高频小信号调谐放大器必须完成选频放大，集电极负载是【LC 并联谐振回路】，绝不是纯电阻。"
    },
    {
      "id": "JD-08",
      "topicId": "J4",
      "statement": "晶体管高频 Y 参数等效模型中的反向传输导纳 $Y_{re}$ 越小，越有利于提高高频小信号调谐放大器的工作稳定性。",
      "answer": "对",
      "basis": "教材第 3 章 / Q-CH3-08, Q-CH3-25",
      "explanation": "$Y_{re}$ 反映集电结电容 $C_{b'c}$ 引起的内部正反馈，是引发自激的根源，$Y_{re}$ 越小放大器越稳定。"
    },
    {
      "id": "JD-09",
      "topicId": "J5",
      "statement": "丙类谐振高频功率放大器的动态特性曲线与低频甲类放大器的交流负载线一样，都是一条斜率为 $-1/R_p$ 的直线。",
      "answer": "错",
      "basis": "教材 P109 / Q-CH4-20",
      "explanation": "丙类功放处于大信号非线性区（横跨截止区、放大区乃至饱和区），动态特性曲线是【折线】而非直线。"
    },
    {
      "id": "JD-10",
      "topicId": "J5",
      "statement": "在丙类谐振高频功率放大器中，基极直流偏置电压 $V_{BB}$ 小于晶体管导通电压 $U_{BZ}$，目的是使晶体管工作在丙类以提高集电极效率。",
      "answer": "对",
      "basis": "教材第 4 章 / Q-CH4-01, Q-CH4-17",
      "explanation": "加负偏压使导通角 $\\theta_c < 90^\\circ$，大幅缩短集电极同时存在大电压与大电流的时间，从而显著提高效率 $\\eta_c$。"
    },
    {
      "id": "JD-11",
      "topicId": "J6",
      "statement": "为了同时获得最大的输出功率和最高的集电极效率，丙类高频功率放大器的最佳导通角应选为 $\\theta_c = 90^\\circ$。",
      "answer": "错",
      "basis": "教材第 4 章 / Q-CH4-06",
      "explanation": "$90^\\circ$ 为乙类状态，效率偏低；兼顾输出功率与集电极效率的最佳导通角应为 **$70^\\circ \\sim 80^\\circ$**（约 $75^\\circ \\sim 80^\\circ$）。"
    },
    {
      "id": "JD-12",
      "topicId": "J6",
      "statement": "丙类谐振高频功放的集电极电流 $i_c$ 为周期性尖顶余弦脉冲，依靠集电极 LC 并联谐振回路选频取出其中的基波分量向负载输出功率。",
      "answer": "对",
      "basis": "教材第 4 章 / Q-CH4-02, Q-CH4-03",
      "explanation": "LC 并联回路对基波谐振呈大纯阻 $R_p$、对高次谐波近似短路，因此负载得到的是基波输出功率 $P_o = \\frac{1}{2}I_{c1m}^2 R_p$。"
    },
    {
      "id": "JD-13",
      "topicId": "J7",
      "statement": "原工作在临界状态的丙类高频功放，若仅将基极偏置电压 $V_{BB}$ 的代数值增大（如从 $-4\\text{ V}$ 变为 $-2\\text{ V}$），功放将进入过压状态。",
      "answer": "对",
      "basis": "教材 P109–110 / 口径 K2 / Q-CH4-24",
      "explanation": "$V_{BB}$ 代数值增大（负偏压绝对值减小）使脉冲幅值增大、压降加深，工作状态按【欠压 → 临界 → 过压】演变。"
    },
    {
      "id": "JD-14",
      "topicId": "J7",
      "statement": "因丙类功放基波输出功率 $P_o = \\frac{1}{2}I_{c1m}^2 R_p$，故在 $V_{CC}, V_{BB}, U_{bm}$ 固定时，负载电阻 $R_p$ 越大，输出功率 $P_o$ 始终单调增大。",
      "answer": "错",
      "basis": "教材第 4 章 / Q-CH4-19",
      "explanation": "当 $R_p$ 增大超过临界值进入过压区后，集电极电流顶部凹陷导致 $I_{c1m}$ 急剧下降，$P_o$ 反而减小！临界点才是 $P_o$ 极大值。"
    },
    {
      "id": "JD-15",
      "topicId": "J8",
      "statement": "频率调制（FM）波的振幅保持不变，但其瞬时频率和瞬时相位都同时随时间发生变化。",
      "answer": "对",
      "basis": "第 7 章 PPT Slide 2 / Q-CH7-16",
      "explanation": "FM 波为等幅波，瞬时频率随调制信号线性变化；因瞬时相位是瞬时角频率的积分，故瞬时相位也同步随时间变化。"
    },
    {
      "id": "JD-16",
      "topicId": "J8",
      "statement": "角度调制（FM 与 PM）都是线性频谱搬移过程，其已调波振幅随调制信号呈线性变化。",
      "answer": "错",
      "basis": "第 7 章 PPT Slide 2, 21",
      "explanation": "角度调制是【非线性】频谱变换（产生无穷多对新边频），且已调波【振幅不变】（等幅波），不随调制信号变化。"
    },
    {
      "id": "JD-17",
      "topicId": "J9",
      "statement": "调频波的调频指数 $m_f$ 与调幅波的调幅指数 $m_a$ 一样，都必须满足小于等于 1，否则会出现过调制失真。",
      "answer": "错",
      "basis": "教材 P185 & 第 7 章 PPT / Q-CH7-20",
      "explanation": "仅普通 AM 要求 $0 < m_a \\le 1$；FM 的 $m_f$ 和 PM 的 $m_p$ 均可以大于 1（例如宽带调频 $m_f = 5$ 或 $10$ 完全正常）。"
    },
    {
      "id": "JD-18",
      "topicId": "J9",
      "statement": "调频波的调频指数 $m_f$ 与调制信号幅度 $U_{\\Omega m}$ 成正比，与调制信号频率 $F$ 成反比；而调相指数 $m_p$ 与调制信号频率 $F$ 无关。",
      "answer": "对",
      "basis": "第 7 章 PPT Slide 12, 16 / Q-CH7-19",
      "explanation": "$m_f = k_f U_{\\Omega m}/(2\\pi F)$ 与 $F$ 成反比；$m_p = k_p U_{\\Omega m}$ 仅与幅度成正比、与 $F$ 无关。"
    },
    {
      "id": "JD-19",
      "topicId": "J10",
      "statement": "单音调制下的调频波理论上只包含载频和上下一对边频，其理论频谱宽度等于 $2F$。",
      "answer": "错",
      "basis": "第 7 章 PPT Slide 21 / Q-CH7-15",
      "explanation": "单音普通 AM 波才只有上下一对边频（$B_{AM}=2F$）；调角波理论上包含无穷多对边频，理论频谱宽度为【无限大】。"
    },
    {
      "id": "JD-20",
      "topicId": "J10",
      "statement": "在中等质量调频通信系统中，忽略幅度小于 $0.1 U_{cm}$ 的高次边频分量，工程近似带宽可由卡森公式 $B_{CR} = 2(\\Delta f_m + F) = 2(m_f + 1)F$ 估算。",
      "answer": "对",
      "basis": "第 7 章 PPT Slide 22–23",
      "explanation": "理论带宽无限大，工程中按能量集中度截断：高质量忽略 $<0.01 U_{cm}$ 查贝塞尔表，中等质量忽略 $<0.1 U_{cm}$ 用卡森公式。"
    }
  ],
  "fillDrills": [
    {
      "id": "F1",
      "chapter": "第 7 章",
      "title": "方向一：角度调制（FM / PM）标准规范定义（严禁错别字）",
      "source": "第 7 章 PPT Slide 2 原话",
      "warning": "阅卷对核心术语逐字扣分！切勿把“振幅”错写成“震幅”、“瞬时”错写成“顺时”、“线性”错写成“线形”。",
      "items": [
        {
          "id": "FD-01",
          "prompt": "频率调制（FM）是指高频振荡信号的【①】不变，其【②】随调制信号 $u_\\Omega(t)$ 呈【③】变化的过程。",
          "blanks": [
            {
              "key": "b1",
              "label": "空①",
              "standardAnswer": "振幅",
              "acceptedAnswers": [
                "振幅",
                "幅度"
              ],
              "forbiddenMistakes": [
                "震幅",
                "振副"
              ],
              "strictTip": "必须写“振幅”（或“幅度”），严禁错写为“震幅”！"
            },
            {
              "key": "b2",
              "label": "空②",
              "standardAnswer": "瞬时频率",
              "acceptedAnswers": [
                "瞬时频率"
              ],
              "forbiddenMistakes": [
                "顺时频率",
                "频率",
                "瞬时相位"
              ],
              "strictTip": "FM 必须精确写出“瞬时频率”，不可漏写“瞬时”，更不可与 PM 的“瞬时相位”混淆！"
            },
            {
              "key": "b3",
              "label": "空③",
              "standardAnswer": "线性",
              "acceptedAnswers": [
                "线性",
                "线性规律"
              ],
              "forbiddenMistakes": [
                "线形",
                "非线性",
                "正比"
              ],
              "strictTip": "必须写“线性”，严禁写成“线形”！"
            }
          ],
          "explanation": "第 7 章 PPT Slide 2 标准定义：FM 保持振幅不变，瞬时频率随调制信号呈线性变化。"
        },
        {
          "id": "FD-02",
          "prompt": "相位调制（PM）是指高频振荡信号的【①】不变，其【②】随调制信号 $u_\\Omega(t)$ 呈【③】变化的过程。",
          "blanks": [
            {
              "key": "b1",
              "label": "空①",
              "standardAnswer": "振幅",
              "acceptedAnswers": [
                "振幅",
                "幅度"
              ],
              "forbiddenMistakes": [
                "震幅"
              ],
              "strictTip": "必须写“振幅”，严禁写“震幅”！"
            },
            {
              "key": "b2",
              "label": "空②",
              "standardAnswer": "瞬时相位",
              "acceptedAnswers": [
                "瞬时相位"
              ],
              "forbiddenMistakes": [
                "顺时相位",
                "相位",
                "瞬时频率"
              ],
              "strictTip": "PM 必须精确写出“瞬时相位”，不可写漏“瞬时”或写成“瞬时频率”！"
            },
            {
              "key": "b3",
              "label": "空③",
              "standardAnswer": "线性",
              "acceptedAnswers": [
                "线性",
                "线性规律"
              ],
              "forbiddenMistakes": [
                "线形",
                "非线性"
              ],
              "strictTip": "必须写“线性”，严禁错写“线形”！"
            }
          ],
          "explanation": "第 7 章 PPT Slide 2 标准定义：PM 保持振幅不变，瞬时相位随调制信号呈线性变化。"
        }
      ]
    },
    {
      "id": "F2",
      "chapter": "第 4 章",
      "title": "方向二：丙类高频功放四大参数状态转换规律（口径 K2）",
      "source": "教材 P109–110（负载/振幅/基极/集电极调制特性）",
      "warning": "牢记：$R_p, U_{bm}, V_{BB}(\\text{代数值})$ 三者同向（欠→临→过），唯独 $V_{CC}$ 反向（过→临→欠）！",
      "items": [
        {
          "id": "FD-03",
          "prompt": "原工作在临界状态的丙类高频功放，若单独增大集电极谐振负载电阻 $R_p$，则进入【①】状态；若单独增大输入激励电压振幅 $U_{bm}$，则进入【②】状态；若单独增大基极偏置电压 $V_{BB}$ 的代数值（负偏压绝对值减小），则进入【③】状态；若单独增大集电极直流电源电压 $V_{CC}$，则进入【④】状态。",
          "blanks": [
            {
              "key": "b1",
              "label": "空①",
              "standardAnswer": "过压",
              "acceptedAnswers": [
                "过压",
                "过压状态"
              ],
              "forbiddenMistakes": [
                "欠压",
                "临界"
              ],
              "strictTip": "$R_p\\uparrow \\Rightarrow$ 欠压→临界→过压。"
            },
            {
              "key": "b2",
              "label": "空②",
              "standardAnswer": "过压",
              "acceptedAnswers": [
                "过压",
                "过压状态"
              ],
              "forbiddenMistakes": [
                "欠压",
                "临界"
              ],
              "strictTip": "$U_{bm}\\uparrow \\Rightarrow$ 欠压→临界→过压。"
            },
            {
              "key": "b3",
              "label": "空③",
              "standardAnswer": "过压",
              "acceptedAnswers": [
                "过压",
                "过压状态"
              ],
              "forbiddenMistakes": [
                "欠压",
                "临界"
              ],
              "strictTip": "口径 K2：$V_{BB}$ 代数值增大（如 $-5\\text{ V}\\to -2\\text{ V}$）$\\Rightarrow$ 欠压→临界→过压。"
            },
            {
              "key": "b4",
              "label": "空④",
              "standardAnswer": "欠压",
              "acceptedAnswers": [
                "欠压",
                "欠压状态"
              ],
              "forbiddenMistakes": [
                "过压",
                "临界"
              ],
              "strictTip": "$V_{CC}$ 方向与前三者相反：$V_{CC}\\uparrow \\Rightarrow$ 过压→临界→欠压。"
            }
          ],
          "explanation": "四大调制特性核心口诀：增 $R_p, U_{bm}, V_{BB}$ 均向过压走，唯独增 $V_{CC}$ 向欠压走。"
        },
        {
          "id": "FD-04",
          "prompt": "丙类高频功放若从过压状态连续增大 $V_{CC}$，工作状态依次经历【①】→【②】→【③】；发射机末级为同时获得最大输出功率与较高效率，应工作在【④】状态。",
          "blanks": [
            {
              "key": "b1",
              "label": "空①",
              "standardAnswer": "过压",
              "acceptedAnswers": [
                "过压"
              ],
              "forbiddenMistakes": [
                "欠压"
              ],
              "strictTip": "起始状态为过压。"
            },
            {
              "key": "b2",
              "label": "空②",
              "standardAnswer": "临界",
              "acceptedAnswers": [
                "临界"
              ],
              "forbiddenMistakes": [
                "过压",
                "欠压"
              ],
              "strictTip": "中间过渡为临界状态。"
            },
            {
              "key": "b3",
              "label": "空③",
              "standardAnswer": "欠压",
              "acceptedAnswers": [
                "欠压"
              ],
              "forbiddenMistakes": [
                "过压"
              ],
              "strictTip": "$V_{CC}$ 增大最终进入欠压状态。"
            },
            {
              "key": "b4",
              "label": "空④",
              "standardAnswer": "临界",
              "acceptedAnswers": [
                "临界",
                "临界状态"
              ],
              "forbiddenMistakes": [
                "过压",
                "欠压"
              ],
              "strictTip": "发射机末级选临界状态（输出功率最大且效率较高）。"
            }
          ],
          "explanation": "教材 P110 & Q-CH4-13：末级选临界，中间级选弱过压，集电极调幅选过压。"
        }
      ]
    },
    {
      "id": "F3",
      "chapter": "第 8 章",
      "title": "方向三：变频电路功能、基本组成与输出滤波器",
      "source": "教材 P300–301 & 第 8 章 PPT Slide 5–8",
      "warning": "最高频误填陷阱：混频器输出端是【带通滤波器】，绝不能错填成“低通滤波器”！",
      "items": [
        {
          "id": "FD-05",
          "prompt": "变频电路的核心功能是将已调波的【①】变换为固定的【②】（$f_I$），而保持其【③】不变；变频器由【④】和【⑤】两部分组成，混频器输出端采用【⑥】滤波器取出中频信号。",
          "blanks": [
            {
              "key": "b1",
              "label": "空①",
              "standardAnswer": "载频",
              "acceptedAnswers": [
                "载频",
                "载波频率",
                "中心频率"
              ],
              "forbiddenMistakes": [
                "调制频率",
                "带宽"
              ],
              "strictTip": "变频只搬移载频（载波频率）。"
            },
            {
              "key": "b2",
              "label": "空②",
              "standardAnswer": "中频",
              "acceptedAnswers": [
                "中频",
                "中频频率"
              ],
              "forbiddenMistakes": [
                "低频",
                "基带"
              ],
              "strictTip": "超外差核心特征：变换为固定中频。"
            },
            {
              "key": "b3",
              "label": "空③",
              "standardAnswer": "调制规律",
              "acceptedAnswers": [
                "调制规律",
                "调制方式"
              ],
              "forbiddenMistakes": [
                "载频",
                "频率"
              ],
              "strictTip": "线性频谱搬移保持调制规律不变。"
            },
            {
              "key": "b4",
              "label": "空④",
              "standardAnswer": "混频器",
              "acceptedAnswers": [
                "混频器"
              ],
              "forbiddenMistakes": [
                "检波器",
                "鉴频器"
              ],
              "strictTip": "变频器 = 混频器 + 本地振荡器。"
            },
            {
              "key": "b5",
              "label": "空⑤",
              "standardAnswer": "本地振荡器",
              "acceptedAnswers": [
                "本地振荡器",
                "本机振荡器",
                "本振"
              ],
              "forbiddenMistakes": [
                "放大器",
                "滤波器"
              ],
              "strictTip": "规范写“本地振荡器”或“本机振荡器”。"
            },
            {
              "key": "b6",
              "label": "空⑥",
              "standardAnswer": "带通",
              "acceptedAnswers": [
                "带通",
                "带通滤波器"
              ],
              "forbiddenMistakes": [
                "低通",
                "高通",
                "带阻"
              ],
              "strictTip": "严防错写“低通”！中频为固定高频段，必须用带通滤波器。"
            }
          ],
          "explanation": "教材 P300–301 原文：变频器为两端口电路，由混频器和本地振荡器组成；混频器由输入回路、非线性器件和带通滤波器组成。"
        }
      ]
    },
    {
      "id": "F4",
      "chapter": "第 7 章",
      "title": "方向四：由调频波表达式快速提取 4 项基本参数",
      "source": "第 7 章 PPT Slide 25–30 原例题及换数变式",
      "warning": "核心易错点：角频率除以 $2\\pi$ 才是频率；最大频偏 $\\Delta f_m = m_f F$（切勿漏乘 $F$ 或错写单位）！",
      "items": [
        {
          "id": "FD-06",
          "prompt": "【PPT 原例题】已知调频波 $u_{FM}(t) = 8\\cos(4\\pi\\times 10^8 t + 10\\sin 2\\pi\\times 10^3 t)\\;\\text{(V)}$，则载频 $f_c =$ 【①】$\\text{MHz}$，调制信号频率 $F =$ 【②】$\\text{kHz}$，最大相移（调频指数）$\\Delta\\varphi_m = m_f =$ 【③】，最大频偏 $\\Delta f_m =$ 【④】$\\text{kHz}$。",
          "blanks": [
            {
              "key": "b1",
              "label": "载频 fc(MHz)",
              "standardAnswer": "200",
              "acceptedAnswers": [
                "200",
                "200MHz"
              ],
              "forbiddenMistakes": [
                "400",
                "200kHz"
              ],
              "strictTip": "$f_c = 4\\pi\\times 10^8 / (2\\pi) = 2\\times 10^8\\text{ Hz} = 200\\text{ MHz}$。"
            },
            {
              "key": "b2",
              "label": "调制频率 F(kHz)",
              "standardAnswer": "1",
              "acceptedAnswers": [
                "1",
                "1kHz"
              ],
              "forbiddenMistakes": [
                "2",
                "1000"
              ],
              "strictTip": "$F = 2\\pi\\times 10^3 / (2\\pi) = 1\\text{ kHz}$。"
            },
            {
              "key": "b3",
              "label": "最大相移 mf",
              "standardAnswer": "10",
              "acceptedAnswers": [
                "10",
                "10rad"
              ],
              "forbiddenMistakes": [
                "8",
                "20"
              ],
              "strictTip": "相角调制项系数即为最大相移 $m_f = 10$（不是振幅 8！）。"
            },
            {
              "key": "b4",
              "label": "最大频偏 Δfm(kHz)",
              "standardAnswer": "10",
              "acceptedAnswers": [
                "10",
                "10kHz"
              ],
              "forbiddenMistakes": [
                "20",
                "100"
              ],
              "strictTip": "$\\Delta f_m = m_f \\cdot F = 10 \\times 1\\text{ kHz} = 10\\text{ kHz}$。"
            }
          ],
          "explanation": "PPT Slide 25–26 原例题：亦可先求导 $\\omega(t)=4\\pi\\times 10^8 + 20\\pi\\times 10^3\\cos(2\\pi\\times 10^3 t)$，得 $\\Delta f_m = 20\\pi\\times 10^3 / (2\\pi) = 10\\text{ kHz}$。"
        },
        {
          "id": "FD-07",
          "prompt": "【换数巩固】已知调频波 $u_{FM}(t) = 12\\cos(2\\pi\\times 10^8 t + 6\\sin 4\\pi\\times 10^3 t)\\;\\text{(V)}$，则载频 $f_c =$ 【①】$\\text{MHz}$，调制信号频率 $F =$ 【②】$\\text{kHz}$，最大相移 $m_f =$ 【③】，最大频偏 $\\Delta f_m =$ 【④】$\\text{kHz}$。",
          "blanks": [
            {
              "key": "b1",
              "label": "载频 fc(MHz)",
              "standardAnswer": "100",
              "acceptedAnswers": [
                "100",
                "100MHz"
              ],
              "forbiddenMistakes": [
                "200"
              ],
              "strictTip": "$f_c = 2\\pi\\times 10^8/(2\\pi) = 100\\text{ MHz}$。"
            },
            {
              "key": "b2",
              "label": "调制频率 F(kHz)",
              "standardAnswer": "2",
              "acceptedAnswers": [
                "2",
                "2kHz"
              ],
              "forbiddenMistakes": [
                "4",
                "1"
              ],
              "strictTip": "$F = 4\\pi\\times 10^3/(2\\pi) = 2\\text{ kHz}$。"
            },
            {
              "key": "b3",
              "label": "最大相移 mf",
              "standardAnswer": "6",
              "acceptedAnswers": [
                "6",
                "6rad"
              ],
              "forbiddenMistakes": [
                "12"
              ],
              "strictTip": "正弦项系数为 $m_f = 6$。"
            },
            {
              "key": "b4",
              "label": "最大频偏 Δfm(kHz)",
              "standardAnswer": "12",
              "acceptedAnswers": [
                "12",
                "12kHz"
              ],
              "forbiddenMistakes": [
                "6",
                "24"
              ],
              "strictTip": "$\\Delta f_m = m_f \\cdot F = 6 \\times 2\\text{ kHz} = 12\\text{ kHz}$。"
            }
          ],
          "explanation": "速算验证：$\\Delta f_m = m_f F = 6\\times 2\\text{ kHz} = 12\\text{ kHz}$；卡森带宽 $B_{CR}=2(6+1)\\times 2 = 28\\text{ kHz}$。"
        }
      ]
    }
  ]
};
})();
