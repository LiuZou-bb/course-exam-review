// 由 web/tools/sync_data.py 自动生成，请勿手工修改
(function () {
  window.DSP_DATA = window.DSP_DATA || {};
  window.DSP_DATA.chapters_1_3 = {
  "version": "v1.0",
  "range": "Chap-1~Chap-3",
  "chapters": [
    {
      "id": "Chap-1",
      "title": "Chap-1 时域离散信号与系统",
      "summary": "本章含全卷第 1 道 10 分大题（KP-02 线性卷积+循环卷积波形）及 4 道客观/填空小题（约 18 分），重在打牢离散信号基本表达、LTI 判定与卷积/差分递推基础。",
      "logicFlow": [
        "基本序列与周期性 (KP-04)",
        "LTI 系统判定 (KP-01)",
        "图解法线性/循环卷积 (KP-02)",
        "δ 卷积移位速算 (KP-05)",
        "差分方程递推求解 (KP-03)"
      ],
      "crossChapterRefs": [
        {
          "kpId": "KP-02",
          "note": "循环卷积与无混叠实现线性卷积条件跨 Chap-3 合并在本章 KP-02 一并考查。"
        }
      ],
      "kps": [
        {
          "id": "KP-01",
          "name": "系统线性与时不变性分析",
          "examType": "选择题",
          "scoreHint": "约 2 分（四选一：线性/非线性 × 时变/时不变）",
          "videos": [
            {
              "id": "V04",
              "title": "4-线性移不变系统",
              "role": "主看",
              "focus": "掌握线性（叠加/齐次）验证写法与时不变（移位先后顺序比对）判定技巧"
            }
          ],
          "concepts": [
            {
              "title": "线性系统定义",
              "content": "对任意常数 $a,b$ 及输入 $x_1(n),x_2(n)$，满足 $T[a x_1(n)+b x_2(n)]=a T[x_1(n)]+b T[x_2(n)]$（同时满足可加性与齐次性）。必要推论：零输入必得零输出，即 $T[0]=0$。",
              "sourceTag": "[标准理论补全]"
            },
            {
              "title": "时不变系统（移不变）定义",
              "content": "设 $y(n)=T[x(n)]$，若将输入移位为 $x_1(n)=x(n-n_0)$ 产生的输出 $y_1(n)=T[x(n-n_0)]$ 恒等于原输出直接移位 $y(n-n_0)$（先移位再过系统 = 先过系统再移位），则系统为时不变。",
              "sourceTag": "[标准理论补全]"
            },
            {
              "title": "考场秒杀判别法则",
              "content": "凡出现非零常数偏置（如 $+5$）、输入乘方/函数/自乘（如 $x^2(n), x(n)x(n-1)$）必为非线性；凡系数显含时间变量 $n$（如 $nx(n), x(n)\\cos(\\omega n)$）或自变量反转/缩放（如 $x(-n), x(2n)$）必为时变。",
              "sourceTag": "[课堂口述核实]"
            }
          ],
          "formulas": [
            {
              "label": "线性判据（叠加与齐次）",
              "latex": "T[a x_1(n)+b x_2(n)] = a T[x_1(n)] + b T[x_2(n)]",
              "note": "令 x(n)=0 快速排雷：若 y(n)≠0 则直接判非线性",
              "sourceTag": "[标准理论补全]"
            },
            {
              "label": "时不变判据（移位交换）",
              "latex": "y_1(n) = T[x(n-n_0)] \\stackrel{?}{=} y(n-n_0)",
              "note": "求 y_1(n) 仅替换 x 自变量；求 y(n-n_0) 替换式子中全部 n",
              "sourceTag": "[标准理论补全]"
            }
          ],
          "comparisonTable": {
            "title": "6 类常见非线性 / 时变速判特征表",
            "headers": [
              "表达式特征",
              "典型例子",
              "线性判断",
              "时不变判断",
              "秒杀理由"
            ],
            "rows": [
              [
                "加非零常数偏置",
                "$y(n)=x(n)+5$",
                "非线性",
                "时不变",
                "$x(n)=0$ 时 $y(n)=5\\neq 0$，破坏齐次性"
              ],
              [
                "输入乘方/函数",
                "$y(n)=x^2(n),\\ \\sin[x(n)]$",
                "非线性",
                "时不变",
                "$(ax)^2\\neq ax^2$，不满足齐次性"
              ],
              [
                "输入信号相乘",
                "$y(n)=x(n)x(n-1)$",
                "非线性",
                "时不变",
                "输入放大 $a$ 倍输出放大 $a^2$ 倍"
              ],
              [
                "系数显含时间 $n$",
                "$y(n)=nx(n),\\ x(n)\\cos(\\omega n)$",
                "线性",
                "时变",
                "移位后系数中 $n$ 不随 $x$ 变为 $n-n_0$"
              ],
              [
                "自变量反转/缩放",
                "$y(n)=x(2n),\\ x(-n)$",
                "线性",
                "时变",
                "$x(2n-n_0)\\neq x(2(n-n_0))$"
              ],
              [
                "复合型（含 $n$ 且加常数）",
                "$y(n)=nx(n)+5$",
                "非线性",
                "时变",
                "同时破坏齐次性与移位不变性"
              ]
            ]
          },
          "steps": [
            {
              "stepNo": 1,
              "title": "先判线性（零输入速查 + 叠加检验）",
              "detail": "先代入 $x(n)=0$ 看 $y(n)$ 是否为 $0$；再看输入是否只做线性组合（无乘方、互乘、绝对值、常数项）。"
            },
            {
              "stepNo": 2,
              "title": "再判时不变（对比 $y_1(n)$ 与 $y(n-n_0)$）",
              "detail": "写出 $y_1(n)=T[x(n-n_0)]$（仅将输入改为 $x(\\cdot-n_0)$）与 $y(n-n_0)$（将输出表达式全部 $n$ 换为 $n-n_0$），完全相等才时不变。"
            },
            {
              "stepNo": 3,
              "title": "核对选项避免张冠李戴",
              "detail": "确认四选一组合，严防把 $+5$ 判成时变或把系数 $n$ 判成非线性。"
            }
          ],
          "diagramSpec": null,
          "pitfalls": [
            "严防张冠李戴：加非零常数（如 +5）导致的是【非线性】，不是时变！",
            "系数显含时间变量 n（如 n·x(n) 或 cos(ωn)x(n)）导致的是【时变】，不是非线性！",
            "自变量反转 x(-n) 或尺度变换 x(2n) 均满足线性，但均属于时变系统。"
          ],
          "workedExample": {
            "source": "week2-1 & 样卷1 三",
            "question": "判断下列两个系统的线性与时不变性：(1) $y(n)=nx(n)+5$（week2-1）；(2) $y(n)=x(n)\\cos(\\omega n)$（样卷1 三）。",
            "solutionSteps": [
              "对 (1) 判线性：令 $x(n)=0$，得 $y(n)=5\\neq 0$，不满足零输入零输出，故为非线性系统。",
              "对 (1) 判时不变：$y_1(n)=T[x(n-n_0)]=nx(n-n_0)+5$，而 $y(n-n_0)=(n-n_0)x(n-n_0)+5$，两者不等，故为时变系统。",
              "对 (2) 判线性：$T[ax_1(n)+bx_2(n)]=[ax_1(n)+bx_2(n)]\\cos(\\omega n)=ay_1(n)+by_2(n)$，满足线性。",
              "对 (2) 判时不变：$y_1(n)=x(n-n_0)\\cos(\\omega n)\\neq y(n-n_0)=x(n-n_0)\\cos[\\omega(n-n_0)]$，故为时变系统。"
            ],
            "finalAnswer": "(1) 非线性时变系统；(2) 线性时变系统。"
          },
          "practiceRefs": [
            "week2-1",
            "样卷1 三",
            "样卷2 一.3"
          ]
        },
        {
          "id": "KP-02",
          "name": "图解法求线性卷积与循环卷积波形",
          "examType": "大题（计算+画图）",
          "scoreHint": "约 10 分（全卷首道大题，跨 Chap-1/3 合并考查）",
          "videos": [
            {
              "id": "V02",
              "title": "2-卷积和",
              "role": "主看",
              "focus": "吃透线性卷积图解法/表格法计算与离散波形画法"
            },
            {
              "id": "V19",
              "title": "3-利用DFT计算线性卷积",
              "role": "主看",
              "focus": "吃透 L 点循环卷积矩阵法/周期混叠法与无混叠条件 L>=N+M-1"
            }
          ],
          "concepts": [
            {
              "title": "线性卷积定义与区间规律",
              "content": "$y_l(n)=x_1(n)*x_2(n)=\\sum_{m=-\\infty}^{\\infty}x_1(m)x_2(n-m)$。若 $x_1(n)$ 非零区间 $[N_1,N_2]$（长 $M_1$）、$x_2(n)$ 非零区间 $[M_1',M_2']$（长 $M_2$），则 $y_l(n)$ 非零区间为 $[N_1+M_1',N_2+M_2']$，有效长度 $M_1+M_2-1$。",
              "sourceTag": "[数学推导复核]"
            },
            {
              "title": "L 点循环卷积与无混叠条件",
              "content": "$y_c(n)=x_1(n)\\circledast_L x_2(n)$ 等价于先求线性卷积 $y_l(n)$，再以 $L$ 为周期做周期延拓并取主值区间 $0\\le n\\le L-1$。两序列长 $N,M$：能做循环卷积的最小点数为 $\\max(N,M)$；用循环卷积无混叠实现线性卷积的最小点数为 $L\\ge N+M-1$。",
              "sourceTag": "[课堂口述核实]"
            }
          ],
          "formulas": [
            {
              "label": "线性卷积和",
              "latex": "y_l(n) = x_1(n)*x_2(n) = \\sum_{m=-\\infty}^{\\infty} x_1(m)x_2(n-m)",
              "note": "非零区间起点相加、终点相加，有效长度 M1+M2-1",
              "sourceTag": "[原件直摘]"
            },
            {
              "label": "L 点循环卷积与混叠展开",
              "latex": "y_c(n) = \\left[\\sum_{r=-\\infty}^{\\infty} y_l(n+rL)\\right] R_L(n)",
              "note": "当 L < 线性卷积终点+1 时，超出部分以周期 L 折回叠加至主值区间 [0, L-1]",
              "sourceTag": "[数学推导复核]"
            }
          ],
          "steps": [
            {
              "stepNo": 1,
              "title": "还原表达式序列，标清起点",
              "detail": "将矩形/阶跃等表达式写成显式序列值与对应 $n$ 坐标（特别留意 $R_4(n-2)$ 在 $n=2,3,4,5$ 为 $1$）。"
            },
            {
              "stepNo": 2,
              "title": "表格法/图解法求线性卷积 $y_l(n)$",
              "detail": "用反折移位相乘相加或乘积斜对角求和表算出各点 $y_l(n)$，并校核非零起止点。"
            },
            {
              "stepNo": 3,
              "title": "求 $L$ 点循环卷积 $y_c(n)$",
              "detail": "可用循环移位矩阵法，或直接把 $y_l(n)$ 中超出 $[0,L-1]$ 的尾项按周期 $L$ 折回加到前部对应下标。"
            },
            {
              "stepNo": 4,
              "title": "规范绘制两幅离散波形图",
              "detail": "分别画出 $y_l(n)$ 与 $y_c(n)$ 的离散火柴杆图，标清横轴 $n$ 刻度与每个样点的数值。"
            }
          ],
          "diagramSpec": {
            "type": "stem_plot",
            "title": "母题 week7-2：线性卷积 y_l(n) 与 8 点循环卷积 y_c(n) 波形对比",
            "params": {
              "series": [
                {
                  "name": "线性卷积 y_l(n) (n=2~9 非零)",
                  "points": [
                    [
                      0,
                      0
                    ],
                    [
                      1,
                      0
                    ],
                    [
                      2,
                      2
                    ],
                    [
                      3,
                      5
                    ],
                    [
                      4,
                      9
                    ],
                    [
                      5,
                      14
                    ],
                    [
                      6,
                      18
                    ],
                    [
                      7,
                      15
                    ],
                    [
                      8,
                      11
                    ],
                    [
                      9,
                      6
                    ]
                  ]
                },
                {
                  "name": "8点循环卷积 y_c(n) (n=0,1 尾项折回混叠)",
                  "points": [
                    [
                      0,
                      11
                    ],
                    [
                      1,
                      6
                    ],
                    [
                      2,
                      2
                    ],
                    [
                      3,
                      5
                    ],
                    [
                      4,
                      9
                    ],
                    [
                      5,
                      14
                    ],
                    [
                      6,
                      18
                    ],
                    [
                      7,
                      15
                    ]
                  ]
                }
              ]
            }
          },
          "pitfalls": [
            "题目要求“求波形”必须画离散火柴杆图并标横轴 n 与各点幅值，只写集合或算式必扣分！",
            "严防矩形序列移位起点出错：R_4(n-2) 在 n=2,3,4,5 为 1（并非 n=0~3）。",
            "循环卷积点数不固定为 6 点或 8 点，务必以试卷题干给定的点数 L 为准。",
            "客观题辨析：能做循环卷积的最小长度是 max(N,M)；用循环卷积实现线性卷积的最小长度是 N+M-1。"
          ],
          "workedExample": {
            "source": "week7-2 / 考点(2)（漏拍1已100%还原）",
            "question": "已知 $x_1(n)=R_4(n-2)$，$x_2(n)=\\{\\underline{2},3,4,5,6\\}$，求线性卷积 $y_l(n)$ 与 8 点循环卷积 $y_c(n)$ 并画出波形。",
            "solutionSteps": [
              "写出两序列显式值：$x_1(n)=\\{0,0,1,1,1,1\\}$（非零区间 $n=2\\sim 5$）；$x_2(n)=\\{\\underline{2},3,4,5,6\\}$（非零区间 $n=0\\sim 4$）。",
              "求线性卷积 $y_l(n)$：非零区间 $[2+0, 5+4]=[2,9]$，利用 $x_1$ 为 4 点单位矩形，相当于对 $x_2$ 滑窗求和：$y_l(2)=2, y_l(3)=5, y_l(4)=9, y_l(5)=14, y_l(6)=18, y_l(7)=15, y_l(8)=11, y_l(9)=6$，且 $y_l(0)=y_l(1)=0$。",
              "求 8 点循环卷积 $y_c(n)$：主值区间为 $0\\le n\\le 7$，将超界尾项 $y_l(8)=11$ 折回加至 $n=0$、$y_l(9)=6$ 折回加至 $n=1$，其余 $n=2\\sim 7$ 不变。",
              "按上述样点分别绘制 $y_l(n)$（$n=0\\sim 9$）与 $y_c(n)$（$n=0\\sim 7$）离散火柴杆波形图并标值。"
            ],
            "finalAnswer": "$y_l(n)=\\{\\underline{0},0,2,5,9,14,18,15,11,6\\}$；$y_c(n)=\\{\\underline{11},6,2,5,9,14,18,15\\}$（考场需附图）。"
          },
          "practiceRefs": [
            "week2-2",
            "week7-2",
            "chap3-3 T2/3/4/6",
            "样卷1 一.5",
            "样卷2 一.1/二.5",
            "样卷3 一.8/二.2/五"
          ]
        },
        {
          "id": "KP-03",
          "name": "递推法求零输入/零状态响应",
          "examType": "填空题",
          "scoreHint": "约 2 分（降负核实：实考仅 1 空）",
          "videos": [
            {
              "id": "V03",
              "title": "3-常系数线性差分方程及时域分析",
              "role": "主看",
              "focus": "掌握差分方程显式递推写法及零状态/零输入边界条件设定"
            }
          ],
          "concepts": [
            {
              "title": "显式递推差分方程",
              "content": "将常系数线性差分方程按 $y(n)$ 显式解出：$y(n)=-\\sum_{k=1}^{N}a_k y(n-k)+\\sum_{r=0}^{M}b_r x(n-r)$（令 $a_0=1$），从 $n=0$ 起逐项往后递推计算。",
              "sourceTag": "[标准理论补全]"
            },
            {
              "title": "零状态响应与零输入响应边界条件",
              "content": "零状态响应 $y_{zs}(n)$：令全部初始状态置零 $y_{zs}(-1)=y_{zs}(-2)=\\dots=y_{zs}(-N)=0$，仅由输入 $x(n)$ 驱动；零输入响应 $y_{zi}(n)$：令输入 $x(n)\\equiv 0$，仅由给定非零初始状态 $y(-1),y(-2),\\dots$ 驱动。",
              "sourceTag": "[课堂口述核实]"
            }
          ],
          "formulas": [
            {
              "label": "常系数差分方程显式递推式",
              "latex": "y(n) = -\\sum_{k=1}^{N} a_k y(n-k) + \\sum_{r=0}^{M} b_r x(n-r)",
              "note": "将等号左侧的 y(n-k) 移到右侧时必须变号",
              "sourceTag": "[标准理论补全]"
            }
          ],
          "steps": [
            {
              "stepNo": 1,
              "title": "移项整理为显式递推式",
              "detail": "确保等号左侧仅有 $y(n)$（系数为 1），仔细核对移到右侧后的每一项正负号。"
            },
            {
              "stepNo": 2,
              "title": "看清题干设定边界条件",
              "detail": "求零状态时令所有 $y(-1)=y(-2)=0$；求零输入时令所有 $x(n)=0$。"
            },
            {
              "stepNo": 3,
              "title": "从 $n=0$ 逐项代入计算目标空",
              "detail": "依次代入 $n=0,1,\\dots$ 计算至题目要求的指定样点（实考仅 1 空，注意看清是 $n=0$ 还是 $n=1$）。"
            }
          ],
          "diagramSpec": null,
          "pitfalls": [
            "降负核实：PPT 虽写 y_zs(0), y_zs(1) 两空，老师口头核实实际试卷仅考 1 空，务必看清题干问的是 n=0 还是 n=1！",
            "移项时严防漏变号：如原方程 y(n)-0.7y(n-1)+0.1y(n-2)=x(n)，移项后为 y(n)=0.7y(n-1)-0.1y(n-2)+x(n)。",
            "输入为 u(n) 时，n>=0 处 u(n)=1，n<0 处 u(n)=0；输入为 δ(n) 时仅 n=0 处为 1。"
          ],
          "workedExample": {
            "source": "week2-3",
            "question": "已知因果系统 $y(n)=0.7y(n-1)-0.1y(n-2)+x(n)$，输入 $x(n)=u(n)$，初始状态 $y(-1)=2,y(-2)=1$，递推求 $y_{zs}(0),y_{zs}(1),y_{zs}(2)$ 及 $y_{zi}(0),y_{zi}(1)$。",
            "solutionSteps": [
              "求零状态响应（令 $y_{zs}(-1)=y_{zs}(-2)=0$，$u(0)=u(1)=u(2)=1$）：",
              "$y_{zs}(0)=0.7\\times 0 - 0.1\\times 0 + 1 = 1$；",
              "$y_{zs}(1)=0.7\\times 1 - 0.1\\times 0 + 1 = 1.7$；",
              "$y_{zs}(2)=0.7\\times 1.7 - 0.1\\times 1 + 1 = 2.09$。",
              "求零输入响应（令 $x(n)\\equiv 0$，代入 $y(-1)=2, y(-2)=1$）：$y_{zi}(0)=0.7\\times 2 - 0.1\\times 1 = 1.3$，$y_{zi}(1)=0.7\\times 1.3 - 0.1\\times 2 = 0.71$。"
            ],
            "finalAnswer": "$y_{zs}(0)=1,\\ y_{zs}(1)=1.7,\\ y_{zs}(2)=2.09$；$y_{zi}(0)=1.3,\\ y_{zi}(1)=0.71$。"
          },
          "practiceRefs": [
            "week2-3",
            "样卷2 三"
          ]
        },
        {
          "id": "KP-04",
          "name": "序列周期性的判断",
          "examType": "判断题",
          "scoreHint": "约 1~2 分",
          "videos": [
            {
              "id": "V01",
              "title": "1-离散时间信号——序列",
              "role": "主看",
              "focus": "重点看基本序列 R_N(n)、δ(n)、u(n) 表达与正弦/复指数序列周期充要判据"
            }
          ],
          "concepts": [
            {
              "title": "离散周期序列定义与充要条件",
              "content": "若存在最小正整数 $N$ 使得 $x(n+N)=x(n)$ 对所有整数 $n$ 成立，则称 $x(n)$ 为周期序列。对 $x(n)=\\sin(\\omega_0 n+\\phi)$、$\\cos(\\omega_0 n+\\phi)$ 或 $e^{j\\omega_0 n}$，周期存在的充要条件是 $\\frac{\\omega_0}{2\\pi}=\\frac{k}{N}\\in\\mathbb{Q}^+$（有理数），最小正周期 $N=\\frac{2\\pi}{\\omega_0}k$。",
              "sourceTag": "[标准理论补全]"
            },
            {
              "title": "合序列周期法则与口诀",
              "content": "若 $x_1(n),x_2(n)$ 周期分别为 $N_1,N_2$，则和序列 $x_1(n)+x_2(n)$ 的周期为 $\\text{lcm}(N_1,N_2)$（最小公倍数）。速判口诀：看 $\\omega_0$ 中是否含 $\\pi$——有理倍数 $\\pi$ 才周期，不含 $\\pi$（如 $\\sin(2n), e^{j\\frac{1}{8}n}$）必非周期！",
              "sourceTag": "[课堂口述核实]"
            }
          ],
          "formulas": [
            {
              "label": "正弦/复指数序列周期判据",
              "latex": "\\frac{\\omega_0}{2\\pi} = \\frac{k}{N} \\in \\mathbb{Q}^+ \\implies N = \\frac{2\\pi}{\\omega_0} k\\quad(k,N\\text{ 互质正整数})",
              "note": "2π/ω0 必须为有理数才存在周期，否则为非周期序列",
              "sourceTag": "[标准理论补全]"
            }
          ],
          "steps": [
            {
              "stepNo": 1,
              "title": "提取角频率 $\\omega_0$",
              "detail": "从 $\\sin(\\omega_0 n+\\phi)$ 或 $e^{j\\omega_0 n}$ 中读出 $n$ 的系数 $\\omega_0$（忽略初相 $\\phi$）。"
            },
            {
              "stepNo": 2,
              "title": "计算比值 $2\\pi/\\omega_0$",
              "detail": "若比值含 $\\pi$（无理数），直接判非周期；若为最简分数 $p/q$，则最小正周期 $N=p$。"
            },
            {
              "stepNo": 3,
              "title": "多分量取最小公倍数",
              "detail": "若是多个周期序列相加，分别求出周期后取 $\\text{lcm}(N_1,N_2)$。"
            }
          ],
          "diagramSpec": null,
          "pitfalls": [
            "切忌套用连续时间直觉：离散信号 cos(ωn) 不一定是周期序列（chap1-1 T3 判错）！",
            "速查 ω0 是否含 π：sin(2n) 或 e^{j(1/8 n - π)} 的 ω0 不含 π，2π/ω0 为无理数，必非周期。",
            "化简 2π/ω0 为最简分数后取分子作为最小正周期（例如 2π/(13π/4)=8/13，最小正周期 N=8）。"
          ],
          "workedExample": {
            "source": "样卷1 二.1 & chap1-1 T6",
            "question": "判断下列两序列是否周期，若周期求最小正周期：(1) $x(n)=A\\sin\\left(\\frac{13\\pi}{4}n\\right)$；(2) $x(n)=e^{j(\\frac{1}{8}n-\\pi)}$。",
            "solutionSteps": [
              "对 (1)：$\\omega_0=\\frac{13\\pi}{4}$，计算 $\\frac{2\\pi}{\\omega_0}=\\frac{2\\pi}{13\\pi/4}=\\frac{8}{13}$ 为有理数，取 $k=13$ 得最小正整数周期 $N=8$。",
              "对 (2)：$\\omega_0=\\frac{1}{8}$，计算 $\\frac{2\\pi}{\\omega_0}=16\\pi$ 为无理数，不存在正整数 $k,N$ 使 $N=16\\pi k$，故为非周期序列。"
            ],
            "finalAnswer": "(1) 周期序列，最小正周期 N=8；(2) 非周期序列。"
          },
          "practiceRefs": [
            "chap1-1 T3/5/6",
            "样卷1 二.1"
          ]
        },
        {
          "id": "KP-05",
          "name": "利用卷积性质求零状态响应",
          "examType": "填空题",
          "scoreHint": "约 2 分（已知 x(n), h(n) 直接写表达式）",
          "videos": [
            {
              "id": "V02",
              "title": "2-卷积和",
              "role": "主看",
              "focus": "重点看 δ(n-n0) 的移位筛选性质、分配律及系统级联/并联等效 h(n)"
            }
          ],
          "concepts": [
            {
              "title": "LTI 系统零状态响应与 δ 移位性质",
              "content": "LTI 系统零状态响应为 $y(n)=x(n)*h(n)$（时域卷积对应频域和复频域相乘）。核心速算性质：$x(n)*\\delta(n)=x(n)$，$x(n)*\\delta(n-n_0)=x(n-n_0)$。",
              "sourceTag": "[原件直摘]"
            },
            {
              "title": "卷积分配律与系统连接",
              "content": "满足交换律、结合律与分配律：$x(n)*[a\\delta(n-n_1)+b\\delta(n-n_2)]=a x(n-n_1)+b x(n-n_2)$；两子系统级联总响应 $h(n)=h_1(n)*h_2(n)$，并联总响应 $h(n)=h_1(n)+h_2(n)$。",
              "sourceTag": "[课堂口述核实]"
            }
          ],
          "formulas": [
            {
              "label": "单位脉冲移位筛选公式",
              "latex": "x(n) * \\delta(n-n_0) = x(n-n_0)",
              "note": "将 x(n) 中所有出现 n 的地方（包括 u(n) 内）同步替换为 n-n0",
              "sourceTag": "[原件直摘]"
            },
            {
              "label": "系统级联与并联等效",
              "latex": "h_{\\text{级联}}(n) = h_1(n)*h_2(n),\\quad h_{\\text{并联}}(n) = h_1(n)+h_2(n)",
              "note": "用于快速合并多子系统总单位脉冲响应",
              "sourceTag": "[数学推导复核]"
            }
          ],
          "steps": [
            {
              "stepNo": 1,
              "title": "识别 δ 脉冲项并拆分配律",
              "detail": "将 $h(n)$ 或 $x(n)$ 中含 $\\delta(n-n_k)$ 的各项拆开分别与另一序列卷积。"
            },
            {
              "stepNo": 2,
              "title": "全量替换自变量 $n\\to n-n_k$",
              "detail": "把表达式中每一处 $n$（底数指数及阶跃函数 $u(n)$ 内）全部同步替换为 $n-n_k$。"
            },
            {
              "stepNo": 3,
              "title": "整理写出最简表达式",
              "detail": "若遇多系统级联先卷积后移位，并联则直接叠加各项。"
            }
          ],
          "diagramSpec": null,
          "pitfalls": [
            "填空题切忌用画图法浪费时间，直接套用 δ 移位性质秒写表达式！",
            "替换 n→n-n0 时严防漏改阶跃函数 u(n) 为 u(n-n0)（如 0.5^n u(n)*δ(n-2) 必须写成 0.5^{n-2}u(n-2)）。",
            "注意区分级联（卷积 *）与并联（相加 +）。"
          ],
          "workedExample": {
            "source": "样卷3 一.1",
            "question": "计算卷积 $y(n) = 0.5^n u(n) * \\delta(n-2)$。",
            "solutionSteps": [
              "直接应用单位脉冲移位性质 $x(n)*\\delta(n-n_0)=x(n-n_0)$，此处 $x(n)=0.5^n u(n)$，$n_0=2$。",
              "将 $x(n)$ 中指数 $n$ 与单位阶跃 $u(n)$ 中的 $n$ 同步替换为 $n-2$，得 $0.5^{n-2}u(n-2)$。"
            ],
            "finalAnswer": "$y(n) = 0.5^{n-2}u(n-2)$。"
          },
          "practiceRefs": [
            "week5-1(缺图)",
            "样卷1 一.8",
            "样卷2 二.8",
            "样卷3 一.1/二.3"
          ]
        }
      ]
    },
    {
      "id": "Chap-2",
      "title": "Chap-2 傅里叶变换与 Z 变换",
      "summary": "全卷分值最重章节之一，含 2 道核心大题（KP-06 约 8~10 分、KP-07 约 10 分）及 4 道必拿分客观/填空/判断题（总计约 26 分），贯通 DTFT、ZT、DFS 与系统函数分析。",
      "logicFlow": [
        "DTFT/ZT/DFT 三变换与 ROC (KP-06)",
        "Z 变换求零状态响应 (KP-07)",
        "差分方程直读 H(z) (KP-09)",
        "H(z) 置换得 H(e^{jω}) (KP-10)",
        "ROC 极点判因果稳定性 (KP-11)",
        "周期序列 DFS 特点 (KP-08)"
      ],
      "crossChapterRefs": [
        {
          "kpId": "KP-06",
          "note": "Chap-3 的 N 点 DFT 表达式计算合并在本章 KP-06 三合一大题中同题考查。"
        }
      ],
      "kps": [
        {
          "id": "KP-06",
          "name": "求序列 DTFT、Z 变换与 N 点 DFT 表达式",
          "examType": "大题（计算）",
          "scoreHint": "约 8~10 分（三合一大题，跨 Chap-2/3）",
          "videos": [
            {
              "id": "V06",
              "title": "1-变换的定义与收敛域",
              "role": "主看",
              "focus": "必看 Z 变换定义式与常见序列收敛域 ROC 写法"
            },
            {
              "id": "V12",
              "title": "1-离散时间傅里叶变换（DTFT）",
              "role": "主看",
              "focus": "掌握 DTFT 定义式、等比求和与周期 2π 性质"
            },
            {
              "id": "V14",
              "title": "3-离散傅里叶变换(DFT)",
              "role": "主看",
              "focus": "吃透 N 点 DFT 定义及 k=0..N-1 具体取值范围写法"
            },
            {
              "id": "V07",
              "title": "2-Z变换的性质",
              "role": "辅看",
              "focus": "巩固线性、移位等常用变换性质"
            }
          ],
          "concepts": [
            {
              "title": "DTFT、Z 变换与 N 点 DFT 定义",
              "content": "DTFT：$X(e^{j\\omega})=\\sum_{n=-\\infty}^{\\infty}x(n)e^{-j\\omega n}$（$\\omega$ 连续、周期 $2\\pi$）；Z 变换：$X(z)=\\sum_{n=-\\infty}^{\\infty}x(n)z^{-n}$（必须附带收敛域 ROC）；$N$ 点 DFT：$X(k)=\\sum_{n=0}^{N-1}x(n)W_N^{kn},\\ k=0,1,\\dots,N-1$，其中旋转因子 $W_N=e^{-j\\frac{2\\pi}{N}}$。",
              "sourceTag": "[标准理论补全]"
            },
            {
              "title": "三变换之间的采样关系",
              "content": "对长 $L\\le N$ 的有限长因果序列，在 $z$ 平面单位圆上令 $z=e^{j\\omega}$ 即由 $X(z)$ 得 DTFT $X(e^{j\\omega})$；再对 $\\omega$ 在 $[0,2\\pi)$ 上做 $N$ 点等间隔采样 $\\omega_k=\\frac{2\\pi}{N}k$（即 $z=e^{j\\frac{2\\pi}{N}k}$）即直接得 $N$ 点 DFT $X(k)$。",
              "sourceTag": "[课堂口述核实]"
            }
          ],
          "formulas": [
            {
              "label": "DTFT 定义式",
              "latex": "X(e^{j\\omega}) = \\sum_{n=-\\infty}^{\\infty} x(n)e^{-j\\omega n}",
              "note": "有限长矩形序列可用等比求和并提半角相移化为 sin/sin 形式",
              "sourceTag": "[标准理论补全]"
            },
            {
              "label": "Z 变换定义式（必写 ROC）",
              "latex": "X(z) = \\sum_{n=-\\infty}^{\\infty} x(n)z^{-n},\\quad \\text{ROC: } R_- < |z| < R_+",
              "note": "有限长因果序列 R_M(n) 的收敛域为 |z|>0（不含 0，含 ∞）",
              "sourceTag": "[课堂口述核实]"
            },
            {
              "label": "N 点 DFT 定义式与旋转因子",
              "latex": "X(k) = \\sum_{n=0}^{N-1} x(n)W_N^{kn},\\quad W_N = e^{-j\\frac{2\\pi}{N}},\\quad k=0,1,\\dots,N-1",
              "note": "考场必须代入具体数字 N（如 k=0,1,...,7），严禁只抄字母 N",
              "sourceTag": "[课堂口述核实]"
            }
          ],
          "comparisonTable": {
            "title": "常见序列 Z 变换与收敛域（ROC）速查表",
            "headers": [
              "序列类型",
              "典型序列",
              "Z 变换表达式",
              "收敛域（ROC）",
              "记忆口诀"
            ],
            "rows": [
              [
                "有限长因果序列",
                "$R_M(n)\\ (0\\le n\\le M-1)$",
                "$\\dfrac{1-z^{-M}}{1-z^{-1}}$",
                "$|z|>0$（不含 0、含 $\\infty$）",
                "仅含负幂，$z=0$ 发散"
              ],
              [
                "仅 $n=0$ 非零",
                "$\\delta(n)$",
                "$1$",
                "全 $z$ 平面",
                "常数处处收敛"
              ],
              [
                "因果右边指数",
                "$a^n u(n)$",
                "$\\dfrac{1}{1-az^{-1}}$",
                "$|z|>|a|$（圆外）",
                "右边朝圆外扩"
              ],
              [
                "反因果左边指数",
                "$-a^n u(-n-1)$",
                "$\\dfrac{1}{1-az^{-1}}$",
                "$|z|<|a|$（圆内）",
                "左边朝圆内缩"
              ],
              [
                "双边序列",
                "$a^n u(n)-b^n u(-n-1)$",
                "两项之和",
                "$|a|<|z|<|b|$（圆环）",
                "左右夹击成圆环"
              ]
            ]
          },
          "steps": [
            {
              "stepNo": 1,
              "title": "先求 Z 变换 $X(z)$ 并标注 ROC",
              "detail": "用定义展开等比级数求和得 $X(z)$，紧随其后醒目写出收敛域（如 $R_M(n)$ 写 $|z|>0$）。"
            },
            {
              "stepNo": 2,
              "title": "单位圆代换 $z=e^{j\\omega}$ 得 DTFT",
              "detail": "确认 ROC 包含单位圆后，直接令 $z=e^{j\\omega}$ 得 $X(e^{j\\omega})$，可按需提取半角相位化为实数比值。"
            },
            {
              "stepNo": 3,
              "title": "等间隔采样 $\\omega=\\frac{2\\pi}{N}k$ 得 $N$ 点 DFT",
              "detail": "代入题干具体点数 $N$ 化简 $X(k)$，末尾务必写明 $k=0,1,\\dots,N-1$（具体数字）及 $k=0$ 处洛必达极限值。"
            }
          ],
          "diagramSpec": {
            "type": "pole_zero",
            "title": "z 平面单位圆上 8 点等间隔采样（Z 变换 → DTFT → 8 点 DFT）",
            "params": {
              "poles": [],
              "zeros": [
                [
                  1,
                  0
                ],
                [
                  0.7071,
                  0.7071
                ],
                [
                  0,
                  1
                ],
                [
                  -0.7071,
                  0.7071
                ],
                [
                  -1,
                  0
                ],
                [
                  -0.7071,
                  -0.7071
                ],
                [
                  0,
                  -1
                ],
                [
                  0.7071,
                  -0.7071
                ]
              ],
              "roc": {
                "type": "exterior",
                "rMin": 0,
                "rMax": null,
                "label": "ROC: |z| > 0（单位圆上 8 点等间隔采样）"
              },
              "samplePoints": 8
            }
          },
          "pitfalls": [
            "必扣分点 1：求 Z 变换 X(z) 必须写出收敛域 ROC（有限长因果序列写 |z|>0），漏写必扣分！",
            "必扣分点 2：求 N 点 DFT 必须写明 k=0,1,...,N-1，且必须代入试卷给定的具体数字 N（如 0<=k<=7），严禁照抄字母 N！",
            "当表达式写成 (1-e^{-jπk})/(1-e^{-j(π/4)k}) 时，注意 k=0 处为 0/0 型，应单独补充 X(0)=4。"
          ],
          "workedExample": {
            "source": "样卷3 六（三合一标准母题）",
            "question": "已知有限长序列 $x(n)=R_4(n)$，求其：(1) 离散时间傅里叶变换 $X(e^{j\\omega})$；(2) Z 变换 $X(z)$ 及收敛域；(3) 8 点 DFT $X(k)$。",
            "solutionSteps": [
              "(1) DTFT：$X(e^{j\\omega})=\\sum_{n=0}^{3}e^{-j\\omega n}=\\frac{1-e^{-j4\\omega}}{1-e^{-j\\omega}}=e^{-j\\frac{3}{2}\\omega}\\frac{\\sin(2\\omega)}{\\sin(\\omega/2)}$。",
              "(2) Z 变换：$X(z)=\\sum_{n=0}^{3}z^{-n}=\\frac{1-z^{-4}}{1-z^{-1}}$，收敛域 ROC：$|z|>0$（不含 $0$、含 $\\infty$）。",
              "(3) 8 点 DFT：在单位圆上令 $\\omega=\\frac{2\\pi}{8}k=\\frac{\\pi}{4}k$，得 $X(k)=\\frac{1-e^{-j\\pi k}}{1-e^{-j\\frac{\\pi}{4}k}}=e^{-j\\frac{3\\pi}{8}k}\\frac{\\sin(\\frac{\\pi}{2}k)}{\\sin(\\frac{\\pi}{8}k)},\\ k=0,1,\\dots,7$（其中 $k=0$ 时 $X(0)=4$）。"
            ],
            "finalAnswer": "$X(e^{j\\omega})=\\frac{1-e^{-j4\\omega}}{1-e^{-j\\omega}}$；$X(z)=\\frac{1-z^{-4}}{1-z^{-1}}\\ (|z|>0)$；$X(k)=\\frac{1-e^{-j\\pi k}}{1-e^{-j\\frac{\\pi}{4}k}}\\ (k=0,1,\\dots,7,\\ X(0)=4)$。"
          },
          "practiceRefs": [
            "week4-1",
            "week5-2(缺图)",
            "week7-1",
            "chap3-1 T2",
            "样卷1 一.4/四/五",
            "样卷2 四/五",
            "样卷3 六"
          ]
        },
        {
          "id": "KP-07",
          "name": "Z 变换法求 LTI 系统零状态响应",
          "examType": "大题（计算）",
          "scoreHint": "约 10 分（降难红线：仅考零状态响应）",
          "videos": [
            {
              "id": "V08",
              "title": "3-Z反变换",
              "role": "主看",
              "focus": "重点掌握留数法（老师优先推荐）与部分分式展开法"
            },
            {
              "id": "V09",
              "title": "4-利用Z变换解差分方程",
              "role": "主看",
              "focus": "掌握零状态取 Z 变换并反变换求 y_zs(n)",
              "skipSegment": "可跳过零输入响应与单边初始条件附加项"
            },
            {
              "id": "V07",
              "title": "2-Z变换的性质",
              "role": "辅看",
              "focus": "复习零初始条件下的移位性质 y(n-k)↔z^{-k}Y(z)"
            }
          ],
          "concepts": [
            {
              "title": "零状态移位性质（重大降难）",
              "content": "本次期末仅考零状态响应，不考零输入响应。因全部初始状态为 0，直接对差分方程两边取 Z 变换：$y(n-k)\\leftrightarrow z^{-k}Y_{zs}(z)$，$x(n-m)\\leftrightarrow z^{-m}X(z)$，解出 $Y_{zs}(z)=H(z)X(z)$。",
              "sourceTag": "[课堂口述核实]"
            },
            {
              "title": "Z 反变换双解法（留数法 / 部分分式法）",
              "content": "两种方法均给满分：留数法（老师优先推荐）用 $y_{zs}(n)=\\sum_i \\text{Res}[Y_{zs}(z)z^{n-1}, z_i]\\cdot u(n)$；部分分式展开法将 $Y_{zs}(z)$ 拆为 $\\sum \\frac{A_i}{1-p_i z^{-1}}$ 后直接查常用 Z 变换对。",
              "sourceTag": "[标准理论补全]"
            }
          ],
          "formulas": [
            {
              "label": "留数法求因果序列 Z 反变换",
              "latex": "y_{zs}(n) = \\sum_{i} \\operatorname{Res}\\!\\left[Y_{zs}(z)z^{n-1},\\ z_i\\right] u(n)",
              "note": "单极点直接乘 (z-z_i) 取极限；m 阶重极点需取 (m-1) 阶导数并除以 (m-1)!",
              "sourceTag": "[标准理论补全]"
            },
            {
              "label": "常用因果 Z 变换对（部分分式速查）",
              "latex": "\\frac{1}{1-az^{-1}} \\leftrightarrow a^n u(n),\\quad \\frac{1}{1-z^{-1}} \\leftrightarrow u(n),\\quad 1 \\leftrightarrow \\delta(n),\\quad z^{-k} \\leftrightarrow \\delta(n-k)",
              "note": "反变换结果务必保留因果标识 u(n)",
              "sourceTag": "[标准理论补全]"
            }
          ],
          "steps": [
            {
              "stepNo": 1,
              "title": "差分方程两边取零状态 Z 变换",
              "detail": "直接用 $y(n-k)\\to z^{-k}Y_{zs}(z)$ 写出代数方程，并代入输入 $X(z)$ 解出 $Y_{zs}(z)$。"
            },
            {
              "stepNo": 2,
              "title": "因式分解分母定位全部极点",
              "detail": "将 $Y_{zs}(z)$ 化为真分式并分解分母（如 $1-0.8z^{-1}+0.15z^{-2}=(1-0.5z^{-1})(1-0.3z^{-1})$）。"
            },
            {
              "stepNo": 3,
              "title": "留数法或部分分式法求逆 Z 变换",
              "detail": "算准各极点系数 $A_i$（用留数法注意化为正幂 $z$ 后乘 $z^{n-1}$），合并写出 $y_{zs}(n)$ 并附 $u(n)$。"
            },
            {
              "stepNo": 4,
              "title": "递推验算 $n=0,1$ 零失误",
              "detail": "用原差分方程零状态口算 $y_{zs}(0),y_{zs}(1)$，与反变换结果代入 $n=0,1$ 比对，100% 锁定满分。"
            }
          ],
          "diagramSpec": null,
          "pitfalls": [
            "重大降难红线：本次期末只考零状态响应，不考零输入响应，切勿套用单边 Z 变换的 y(-1), y(-2) 附加项！",
            "留数法计算时务必先将 Y(z) 分子分母同乘 z^N 化为正幂形式，再乘 z^{n-1}，切勿漏乘 z^{n-1}。",
            "最终答案必须保留单位阶跃序列 u(n) 以标明因果区间 n>=0。"
          ],
          "workedExample": {
            "source": "week6-2 题 21.(3)（漏拍2已100%还原）",
            "question": "已知因果 LTI 系统差分方程 $y(n)-0.8y(n-1)+0.15y(n-2)=\\delta(n)$，用 Z 变换法求零状态响应 $y_{zs}(n)$。",
            "solutionSteps": [
              "对差分方程两边取零状态 Z 变换（$X(z)=\\mathcal{Z}[\\delta(n)]=1$）：$(1-0.8z^{-1}+0.15z^{-2})Y_{zs}(z)=1$。",
              "解得 $Y_{zs}(z)=\\frac{1}{1-0.8z^{-1}+0.15z^{-2}}=\\frac{1}{(1-0.5z^{-1})(1-0.3z^{-1})}$。",
              "部分分式展开：$Y_{zs}(z)=\\frac{A}{1-0.5z^{-1}}+\\frac{B}{1-0.3z^{-1}}$，代入 $z^{-1}=2$ 得 $A=\\frac{1}{1-0.6}=2.5$；代入 $z^{-1}=\\frac{10}{3}$ 得 $B=\\frac{1}{1-5/3}=-1.5$。",
              "取因果逆 Z 变换得 $y_{zs}(n)=[2.5(0.5)^n-1.5(0.3)^n]u(n)$；验算 $n=0: 2.5-1.5=1$，$n=1: 1.25-0.45=0.8$，与差分方程完全一致。"
            ],
            "finalAnswer": "$y_{zs}(n)=[2.5(0.5)^n - 1.5(0.3)^n]u(n)$。"
          },
          "practiceRefs": [
            "week6-2(原题21)",
            "week6-1(原题18)",
            "week5-3(缺图)",
            "样卷1 六",
            "样卷2 六",
            "样卷3 七"
          ]
        },
        {
          "id": "KP-08",
          "name": "DFS（离散傅里叶级数）的特点",
          "examType": "选择题",
          "scoreHint": "约 2 分",
          "videos": [
            {
              "id": "V13",
              "title": "2-离散傅里叶级数（DFS）",
              "role": "主看",
              "focus": "聚焦周期序列频谱的离散周期性及主值区间与 DFT 的对应关系"
            }
          ],
          "concepts": [
            {
              "title": "DFS 正反变换定义",
              "content": "DFS 专门用于分析周期为 $N$ 的离散周期序列 $\\tilde{x}(n)$：$\\tilde{X}(k)=\\sum_{n=0}^{N-1}\\tilde{x}(n)W_N^{kn}$，$\\tilde{x}(n)=\\frac{1}{N}\\sum_{k=0}^{N-1}\\tilde{X}(k)W_N^{-kn}$。",
              "sourceTag": "[标准理论补全]"
            },
            {
              "title": "DFS 核心时频域特点",
              "content": "DFS 的最显著特征是：时域离散且周期（周期 $N$）$\\Longleftrightarrow$ 频域离散且周期（周期 $N$）。截取其一个主值区间 $0\\le n,k\\le N-1$ 即退化为有限长序列的 $N$ 点 DFT。",
              "sourceTag": "[课堂口述核实]"
            }
          ],
          "formulas": [
            {
              "label": "DFS 正反变换对",
              "latex": "\\tilde{X}(k) = \\sum_{n=0}^{N-1} \\tilde{x}(n) W_N^{kn},\\quad \\tilde{x}(n) = \\frac{1}{N}\\sum_{k=0}^{N-1} \\tilde{X}(k) W_N^{-kn}",
              "note": "正反变换均对主值区间 0~N-1 求和，且结果均以 N 为周期",
              "sourceTag": "[标准理论补全]"
            }
          ],
          "steps": [
            {
              "stepNo": 1,
              "title": "抓关键词“时间离散 + 周期信号”",
              "detail": "题干问对时间上离散的周期信号采用何种工具分析频谱，直接锁定 DFS。"
            },
            {
              "stepNo": 2,
              "title": "区分 DFS 与 DTFT / DFT",
              "detail": "DFS 时频均真正周期（周期 $N$）；DTFT 频域连续周期 $2\\pi$；DFT 时频均有限长（仅隐含周期 $N$）。"
            }
          ],
          "diagramSpec": null,
          "pitfalls": [
            "看到“时间离散的周期信号分析频谱”秒选 DFS，切勿错选 DTFT（非周期离散）或 FS（周期连续）！",
            "DFS 系数序列本身是周期为 N 的离散周期序列，而 DFT 仅在 [0, N-1] 有定义。"
          ],
          "workedExample": {
            "source": "样卷2 二.9",
            "question": "对时间上离散的周期信号，可以通过（ ）分析其频谱。A. 连续傅里叶级数(FS)  B. 连续傅里叶变换(FT)  C. 离散时间傅里叶变换(DTFT)  D. 离散傅里叶级数(DFS)",
            "solutionSteps": [
              "识别信号属性：时域“离散”且“周期”。",
              "对照五类傅里叶变换适用对象：FS 用于连续周期，FT 用于连续非周期，DTFT 用于离散非周期，DFS 专用于离散周期信号。"
            ],
            "finalAnswer": "选 D（离散傅里叶级数 DFS）。"
          },
          "practiceRefs": [
            "week4-2",
            "chap2-2(缺图)",
            "chap3-1 T4",
            "样卷2 二.9",
            "样卷3 三.2"
          ]
        },
        {
          "id": "KP-09",
          "name": "由差分方程直接写出系统函数 H(z)",
          "examType": "填空题",
          "scoreHint": "约 2 分",
          "videos": [
            {
              "id": "V10",
              "title": "5系统函数",
              "role": "主看",
              "focus": "一集通吃 KP-09/10/11，重点看差分方程与 H(z) 系数映射与移项规则"
            },
            {
              "id": "V07",
              "title": "2-Z变换的性质",
              "role": "辅看",
              "focus": "巩固移位性质 y(n-k)↔z^{-k}Y(z)"
            }
          ],
          "concepts": [
            {
              "title": "差分方程与系统函数 H(z) 映射铁律",
              "content": "先把所有输出项 $y(n-k)$ 移到等号左侧、所有输入项 $x(n-r)$ 留在等号右侧：$\\sum_{k=0}^{N}a_k y(n-k)=\\sum_{r=0}^{M}b_r x(n-r)$。随后直接写出 $H(z)=Y(z)/X(z)$：分子放右侧输入 $x$ 的系数，分母放左侧输出 $y$ 的系数。",
              "sourceTag": "[课堂口述核实]"
            }
          ],
          "formulas": [
            {
              "label": "由标准差分方程直读 H(z)",
              "latex": "H(z) = \\frac{Y(z)}{X(z)} = \\frac{\\sum_{r=0}^{M} b_r z^{-r}}{\\sum_{k=0}^{N} a_k z^{-k}}",
              "note": "切记：等号右侧的 y(n-k) 移到左侧进分母时必须变号！",
              "sourceTag": "[原件直摘]"
            }
          ],
          "steps": [
            {
              "stepNo": 1,
              "title": "移项归位（左 y 右 x）",
              "detail": "把原差分方程中所有含 $y(n-k)$ 的项移到等号左边并**变号**，含 $x(n-r)$ 的项保留在等号右边。"
            },
            {
              "stepNo": 2,
              "title": "替换延时为 $z^{-k}$ 写出分式",
              "detail": "分子按右侧 $x$ 各项系数乘 $z^{-r}$ 求和，分母按左侧 $y$ 各项系数乘 $z^{-k}$ 求和。"
            },
            {
              "stepNo": 3,
              "title": "复查符号与阶次",
              "detail": "逐项核对 $z^{-1}, z^{-2}$ 系数正负号及是否漏项（如缺 $y(n-1)$ 则 $z^{-1}$ 系数为 0）。"
            }
          ],
          "diagramSpec": null,
          "pitfalls": [
            "头号失分陷阱：题目常把 y(n-1), y(n-2) 写在等号右侧，移到左侧写入分母时必须变号！",
            "别把分子分母写反：H(z)=Y(z)/X(z)，分子对应输入 x，分母对应输出 y。"
          ],
          "workedExample": {
            "source": "考点(6) 课堂黑板板书",
            "question": "已知 LTI 系统差分方程 $y(n)=0.8y(n-1)+0.2y(n-2)+x(n)-2x(n-1)$，直接写出系统函数 $H(z)$。",
            "solutionSteps": [
              "将右侧的输出项移到等号左侧并变号：$y(n)-0.8y(n-1)-0.2y(n-2)=x(n)-2x(n-1)$。",
              "两边取 Z 变换：$(1-0.8z^{-1}-0.2z^{-2})Y(z)=(1-2z^{-1})X(z)$。",
              "求比值得 $H(z)=\\frac{Y(z)}{X(z)}=\\frac{1-2z^{-1}}{1-0.8z^{-1}-0.2z^{-2}}$。"
            ],
            "finalAnswer": "$H(z)=\\dfrac{1-2z^{-1}}{1-0.8z^{-1}-0.2z^{-2}}$。"
          },
          "practiceRefs": [
            "week6-3(原题23)",
            "week6-4(原题24)",
            "样卷1 六(1)",
            "样卷2 六(1)",
            "样卷3 四(1)"
          ]
        },
        {
          "id": "KP-10",
          "name": "由 H(z) 写出系统频率特性 H(e^{jω})",
          "examType": "填空题",
          "scoreHint": "约 2 分",
          "videos": [
            {
              "id": "V10",
              "title": "5系统函数",
              "role": "主看",
              "focus": "掌握由系统函数 H(z) 在单位圆上代换求频率响应的方法"
            },
            {
              "id": "V12",
              "title": "1-离散时间傅里叶变换（DTFT）",
              "role": "主看",
              "focus": "理解单位圆上 Z 变换退化为 DTFT 的物理意义"
            }
          ],
          "concepts": [
            {
              "title": "系统频率特性存在条件与代换规则",
              "content": "当系统为因果稳定系统（$H(z)$ 的收敛域 ROC 包含单位圆 $|z|=1$）时，系统频率响应 $H(e^{j\\omega})$ 存在，且直接令 $z=e^{j\\omega}$（即 $z^{-k}\\to e^{-jk\\omega}$）即可得到。",
              "sourceTag": "[原件直摘]"
            }
          ],
          "formulas": [
            {
              "label": "由 H(z) 置换求频率特性",
              "latex": "H(e^{j\\omega}) = H(z)\\Big|_{z=e^{j\\omega}},\\quad z^{-k} \\longrightarrow e^{-jk\\omega}",
              "note": "前提是 ROC 包含单位圆 |z|=1；题干给定因果稳定时直接代换即可",
              "sourceTag": "[课堂口述核实]"
            }
          ],
          "steps": [
            {
              "stepNo": 1,
              "title": "确认单位圆在收敛域内",
              "detail": "检查题干“因果稳定”或收敛域（如 $|z|>0.8$ 包含 $|z|=1$），确认频率响应存在。"
            },
            {
              "stepNo": 2,
              "title": "逐项替换 $z^{-k}\\to e^{-jk\\omega}$",
              "detail": "将分子分母中每一个 $z^{-1}, z^{-2}, \\dots$ 准确替换为 $e^{-j\\omega}, e^{-j2\\omega}, \\dots$。"
            },
            {
              "stepNo": 3,
              "title": "复查指数负号与虚数单位 $j$",
              "detail": "检查每一项指数中是否完整写有负号 `-` 和虚数单位 `j`，不漏系数。"
            }
          ],
          "diagramSpec": null,
          "pitfalls": [
            "严防漏写指数上的负号或虚数单位 j：例如 z^{-2} 必须写成 e^{-j2ω}，不可写成 e^{j2ω} 或 e^{-2ω}！",
            "填空题直接写出代换后的分式即可，不必强行拆分实部虚部，以免化简出错。"
          ],
          "workedExample": {
            "source": "样卷3 二.4 & 考点(7)板书",
            "question": "已知某因果稳定系统的系统函数 $H(z)=\\dfrac{1+0.8z^{-1}}{1-0.8z^{-1}}\\ (|z|>0.8)$，写出系统的频率特性 $H(e^{j\\omega})$。",
            "solutionSteps": [
              "因收敛域 $|z|>0.8$ 包含单位圆 $|z|=1$，系统频率响应存在。",
              "直接将 $z^{-1}$ 替换为 $e^{-j\\omega}$，得 $H(e^{j\\omega})=\\dfrac{1+0.8e^{-j\\omega}}{1-0.8e^{-j\\omega}}$。"
            ],
            "finalAnswer": "$H(e^{j\\omega})=\\dfrac{1+0.8e^{-j\\omega}}{1-0.8e^{-j\\omega}}$。"
          },
          "practiceRefs": [
            "week6-4(原题24)",
            "chap2-3(缺图)",
            "样卷3 二.4"
          ]
        },
        {
          "id": "KP-11",
          "name": "系统 H(z) 因果性与稳定性条件",
          "examType": "判断题",
          "scoreHint": "约 1~2 分（PPT 误标选择题，老师口头已纠偏为判断题）",
          "videos": [
            {
              "id": "V10",
              "title": "5系统函数",
              "role": "主看",
              "focus": "吃透 ROC、极点位置与因果性/稳定性/因果稳定性的充要判定条件"
            },
            {
              "id": "V06",
              "title": "1-变换的定义与收敛域",
              "role": "辅看",
              "focus": "复习右边序列、左边序列与双边序列的收敛域形态"
            }
          ],
          "concepts": [
            {
              "title": "因果性、稳定性与因果稳定性三判据",
              "content": "① 因果系统 $\\Leftrightarrow$ $h(n)=0\\ (n<0)$ $\\Leftrightarrow$ ROC 为最外极点圆外 $|z|>R_{\\max}$（含 $\\infty$）；② 稳定系统 $\\Leftrightarrow$ $\\sum|h(n)|<\\infty$ $\\Leftrightarrow$ ROC 包含单位圆 $|z|=1$；③ 因果且稳定系统 $\\Leftrightarrow$ 全部极点严格位于单位圆内（$|p_i|<1$），零点位置无关。",
              "sourceTag": "[课堂口述核实]"
            },
            {
              "title": "题型纠偏与经典辨析",
              "content": "PPT 原写“选择题”，老师录音明确纠偏为判断题（直接印证样卷 3 三.3）。注意极点在单位圆外的系统仍可为因果（但不稳定），环状 ROC 若包含单位圆则为非因果稳定。",
              "sourceTag": "[课堂口述核实]"
            }
          ],
          "formulas": [
            {
              "label": "因果且稳定系统的极点充要条件",
              "latex": "|p_i| < 1\\ (\\forall i) \\iff \\text{ROC: } |z| > R_{\\max}\\ \\text{且}\\ R_{\\max} < 1",
              "note": "仅与极点位置和 ROC 有关，与零点位置无关",
              "sourceTag": "[标准理论补全]"
            }
          ],
          "comparisonTable": {
            "title": "系统因果性与稳定性充要条件速查表",
            "headers": [
              "系统性质",
              "时域 h(n) 充要条件",
              "Z 域 ROC 充要条件",
              "极点位置要求（有理分式）"
            ],
            "rows": [
              [
                "因果系统",
                "$h(n)=0\\ (n<0)$",
                "ROC 为圆外 $|z|>R_{\\max}$（含 $\\infty$）",
                "极点可在单位圆外（如 $2^n u(n)$）"
              ],
              [
                "稳定系统",
                "$\\sum_{n=-\\infty}^{\\infty}|h(n)|<\\infty$",
                "ROC 包含单位圆 $|z|=1$",
                "极点不能在单位圆上；非因果可有圆外极点"
              ],
              [
                "因果且稳定",
                "$h(n)=0(n<0)$ 且绝对可和",
                "$|z|>R_{\\max}$ 且 $R_{\\max}<1$",
                "全部极点严格在单位圆内（$|p_i|<1$），零点无关"
              ]
            ]
          },
          "steps": [
            {
              "stepNo": 1,
              "title": "先求全部极点或看时域 $h(n)$",
              "detail": "令 $H(z)$ 分母为 0 求出所有极点 $p_i$；若直接给时域 $h(n)$，看 $n<0$ 是否全为 0 以及是否衰减收敛。"
            },
            {
              "stepNo": 2,
              "title": "核查收敛域 ROC 形态",
              "detail": "判断 ROC 是否包含 $\\infty$（判因果）与是否包含单位圆 $|z|=1$（判稳定）。"
            },
            {
              "stepNo": 3,
              "title": "独立判断后组合结论",
              "detail": "切忌把“因果”与“稳定”混为一谈，分别判定后再下最终结论（× 或 √）。"
            }
          ],
          "diagramSpec": {
            "type": "pole_zero",
            "title": "week6-3 经典双极点案例：不同 ROC 决定因果性与稳定性",
            "params": {
              "poles": [
                [
                  1.618,
                  0
                ],
                [
                  -0.618,
                  0
                ]
              ],
              "zeros": [
                [
                  0,
                  0
                ]
              ],
              "roc": {
                "type": "annulus",
                "rMin": 0.618,
                "rMax": 1.618,
                "label": "稳定但非因果 ROC (0.618 < |z| < 1.618)"
              },
              "altRoc": {
                "type": "exterior",
                "rMin": 1.618,
                "rMax": null,
                "label": "因果但不稳定 ROC (|z| > 1.618)"
              }
            }
          },
          "pitfalls": [
            "题型纠偏：PPT 误印为选择题，老师录音亲口纠偏为【判断题】！",
            "零点位置完全不影响因果稳定性！切勿因零点在单位圆外而误判不稳定。",
            "环形收敛域（如 1/2 < |z| < 2）包含单位圆但不含 ∞，属于【非因果稳定】系统。",
            "如 h(n)=2^n u(n-3) 在 n<0 为 0 满足因果，但 2^n 发散不绝对可和，故不是因果稳定系统（判 ×）。"
          ],
          "workedExample": {
            "source": "样卷3 三.3 & chap2-5 T5",
            "question": "(1) 判断题：系统 $h(n)=2^n u(n-3)$ 是因果稳定的系统（ ）。(2) 选择题：$H(z)=\\frac{1}{(1-2z^{-1})(1-2z)}$，收敛域 $\\frac{1}{2}<|z|<2$，该系统是因果稳定、因果不稳定还是非因果稳定？",
            "solutionSteps": [
              "对 (1)：当 $n<0$ 时 $u(n-3)=0$，故 $h(n)=0$ 满足因果性；但 $\\sum_{n=3}^{\\infty}2^n=\\infty$ 不满足绝对可和，系统不稳定，故判断题选 ×。",
              "对 (2)：ROC 为圆环 $\\frac{1}{2}<|z|<2$，不包含 $\\infty$（非因果），但严格包含单位圆 $|z|=1$（稳定），故系统为非因果稳定。"
            ],
            "finalAnswer": "(1) 错误（×，因果但不稳定）；(2) 非因果稳定系统。"
          },
          "practiceRefs": [
            "chap2-5 T1~T5",
            "week6-3(原题23)",
            "样卷1 一.1/2",
            "样卷2 二.1/4",
            "样卷3 一.5/三.3"
          ]
        }
      ]
    },
    {
      "id": "Chap-3",
      "title": "Chap-3 离散傅里叶变换（DFT）",
      "summary": "本章核心大题（N 点 DFT 表达式与循环卷积）已分别合并在 KP-06 与 KP-02 考查；本章独立考查 2 道高辨析度选择题（KP-12 DFT 特点、KP-13 频谱分析概念，共约 4 分）。网课 V15 频域抽样理论可整集跳过。",
      "logicFlow": [
        "N 点 DFT 定义 (复用 KP-06)",
        "DFT 特点与五类变换辨析 (KP-12)",
        "循环卷积与线性卷积关系 (复用 KP-02)",
        "利用 DFT 进行频谱分析 (KP-13)"
      ],
      "crossChapterRefs": [
        {
          "kpId": "KP-06",
          "note": "Chap-3 要求的 N 点 DFT 表达式计算合并至 Chap-2 KP-06（DTFT/ZT/DFT 三合一大题）。"
        },
        {
          "kpId": "KP-02",
          "note": "Chap-3 要求的循环卷积及其与线性卷积关系合并至 Chap-1 KP-02（首道 10 分画图大题）。"
        }
      ],
      "kps": [
        {
          "id": "KP-12",
          "name": "DFT 变换的特点",
          "examType": "选择题",
          "scoreHint": "约 2 分（高频概念字眼辨析）",
          "videos": [
            {
              "id": "V14",
              "title": "3-离散傅里叶变换(DFT)",
              "role": "主看",
              "focus": "吃透 DFT 时频域离散有限长、隐含周期 N 及与 DTFT/ZT 采样关系"
            },
            {
              "id": "V12",
              "title": "1-离散时间傅里叶变换（DTFT）",
              "role": "辅看",
              "focus": "对比 DTFT 频域连续周期 2π 特征"
            },
            {
              "id": "V13",
              "title": "2-离散傅里叶级数（DFS）",
              "role": "辅看",
              "focus": "对比 DFS 时频域真正周期 N 特征"
            }
          ],
          "concepts": [
            {
              "title": "DFT 时频域核心属性与隐含周期性",
              "content": "DFT 适用于有限长离散序列，其时域与频域均为**离散、有限长**（仅在 $0\\le n,k\\le N-1$ 有定义），便于计算机直接数值计算。$N$ 点 DFT **不是**周期序列，只具有**隐含周期性 $N$**（本质是取 DFS 的主值区间）。",
              "sourceTag": "[数学推导复核]"
            },
            {
              "title": "DFT 与 DTFT、Z 变换的严谨采样关系",
              "content": "对长度 $M\\le N$ 的有限长序列，$N$ 点 DFT 是其 DTFT $X(e^{j\\omega})$ 在 **$[0,2\\pi)$ 一个周期内的 $N$ 点等间隔采样**，也等价于 Z 变换 $X(z)$ 在**单位圆上的 $N$ 点等间隔采样**。",
              "sourceTag": "[标准理论补全]"
            }
          ],
          "formulas": [
            {
              "label": "DFT 与 DTFT/ZT 等间隔采样关系",
              "latex": "X(k) = X(e^{j\\omega})\\Big|_{\\omega=\\frac{2\\pi}{N}k} = X(z)\\Big|_{z=e^{j\\frac{2\\pi}{N}k}},\\quad k=0,1,\\dots,N-1",
              "note": "必须限定区间 [0, 2π) 或单位圆上，且序列长度 M <= N",
              "sourceTag": "[标准理论补全]"
            }
          ],
          "comparisonTable": {
            "title": "五类傅里叶变换（FT / FS / DTFT / DFS / DFT）总对比表",
            "headers": [
              "变换类型",
              "适用时域信号",
              "时域特征",
              "频域特征",
              "核心考试辨析点"
            ],
            "rows": [
              [
                "FT（连续傅里叶变换）",
                "连续非周期 $x(t)$",
                "连续、非周期",
                "连续、非周期",
                "模拟非周期信号"
              ],
              [
                "FS（连续傅里叶级数）",
                "连续周期 $\\tilde{x}(t)$",
                "连续、周期",
                "离散、非周期",
                "模拟周期信号"
              ],
              [
                "DTFT（离散时间傅里叶变换）",
                "离散非周期 $x(n)$",
                "离散、非周期",
                "连续、周期（$2\\pi$）",
                "真正以 $2\\pi$ 为周期"
              ],
              [
                "DFS（离散傅里叶级数）",
                "离散周期 $\\tilde{x}(n)$",
                "离散、周期（$N$）",
                "离散、周期（$N$）",
                "真正以 $N$ 为周期（KP-08）"
              ],
              [
                "DFT（离散傅里叶变换）",
                "离散有限长 $x(n)$",
                "离散、有限长",
                "离散、有限长",
                "仅具隐含周期 $N$，计算机可算"
              ]
            ]
          },
          "steps": [
            {
              "stepNo": 1,
              "title": "排查“周期为 N”字眼陷阱",
              "detail": "凡直接声称“$N$ 点 DFT 是周期为 $N$ 的周期序列”一律判错，正确表述为“有限长、仅具隐含周期性 $N$”。"
            },
            {
              "stepNo": 2,
              "title": "核查采样前提是否完整",
              "detail": "检查是否写明“在 $[0,2\\pi)$ 一个周期内”或“在单位圆上”等间隔采样，缺失前提判错。"
            }
          ],
          "diagramSpec": null,
          "pitfalls": [
            "字眼杀手 1（样卷3 一.6 / chap3-1 T3）：N 点 DFT 是有限长序列，不是周期序列，只具有隐含周期性 N！",
            "字眼杀手 2（chap3-1 T6）：必须严谨表述为 DTFT 在 [0, 2π) 一个周期内（或 ZT 在单位圆上）的 N 点等间隔采样，漏前提判错。"
          ],
          "workedExample": {
            "source": "样卷3 一.6",
            "question": "关于 DFT 的说法不正确的是（ ）。A. DFT 是时域离散有限长到频域离散有限长的变换  B. DFT 是 DTFT 在 [0,2π) 内的 N 点等间隔采样  C. DFT 便于用计算机实现  D. N 点 DFT 的周期是 N",
            "solutionSteps": [
              "逐项核对：A、B、C 均准确描述了 DFT 的离散有限长、等间隔采样及可计算特征。",
              "D 选项将“隐含周期性 N”偷换为“周期是 N”，实际上 DFT 仅在 0<=k<=N-1 有限区间定义，非真正周期序列。"
            ],
            "finalAnswer": "选 D。"
          },
          "practiceRefs": [
            "chap3-1 T1/3/4/5/6/7",
            "样卷1 一.7/9",
            "样卷2 二.6/7",
            "样卷3 一.6"
          ]
        },
        {
          "id": "KP-13",
          "name": "利用 DFT 进行频谱分析的相关概念",
          "examType": "选择题",
          "scoreHint": "约 2 分（参数关系与 4 大物理现象辨析）",
          "videos": [
            {
              "id": "V16",
              "title": "5-DFT的应用",
              "role": "主看",
              "focus": "重点看频率分辨率 ΔF=f_s/N=1/T_p、混叠、泄漏、栅栏效应与补零作用"
            },
            {
              "id": "V05",
              "title": "5-连续时间信号的抽样",
              "role": "辅看",
              "focus": "仅复习奈奎斯特采样定理 f_s >= 2f_max"
            }
          ],
          "concepts": [
            {
              "title": "频谱分析核心参数制约网",
              "content": "采样周期 $T_s=\\frac{1}{f_s}$，有效观察总时长 $T_p=NT_s=\\frac{N}{f_s}$，数字频率分辨率 $\\Delta\\omega=\\frac{2\\pi}{N}$，模拟频率分辨率（谱线间隔）$\\Delta F=\\frac{f_s}{N}=\\frac{1}{T_p}$。防混叠双条件：时域防频谱混叠 $f_s\\ge 2f_{\\max}$；频域采样防时域混叠 $N\\ge M$。",
              "sourceTag": "[标准理论补全]"
            },
            {
              "title": "四大核心物理概念通俗解析",
              "content": "① 混叠现象：$f_s<2f_{\\max}$ 时高频折叠入低频失真（抗混叠低通滤波 + 提高 $f_s$ 解决）；② 频谱泄漏：有限长窗截断致主瓣能量向旁瓣扩散（换缓变窗或增大 $T_p$ 减轻）；③ 栅栏效应：只能看到离散频点 $k\\Delta F$ 处的谱值（补零可加密采样点改善）；④ 补零与物理分辨率：单纯补零**不能提高真实物理频率分辨率**，必须增加有效观察时长 $T_p$。",
              "sourceTag": "[标准理论补全]"
            }
          ],
          "formulas": [
            {
              "label": "模拟频率分辨率与观察时长关系",
              "latex": "\\Delta F = \\frac{f_s}{N} = \\frac{1}{T_p},\\quad T_p = N T_s = \\frac{N}{f_s},\\quad \\Delta\\omega = \\frac{2\\pi}{N}",
              "note": "ΔF 数值越小代表分辨率越高，本质上完全受限于有效观察总时长 T_p",
              "sourceTag": "[课堂口述核实]"
            },
            {
              "label": "时频双域防混叠条件",
              "latex": "f_s \\ge 2 f_{\\max}\\ (\\text{防频谱混叠}),\\qquad N \\ge M\\ (\\text{防时域混叠})",
              "note": "f_max 为信号最高频率，M 为原有限长序列长度",
              "sourceTag": "[标准理论补全]"
            }
          ],
          "steps": [
            {
              "stepNo": 1,
              "title": "求最低采样率 $f_{s,\\min}$",
              "detail": "找出信号所有频率分量中的最大值 $f_{\\max}$，取 $f_{s,\\min}=2f_{\\max}$。"
            },
            {
              "stepNo": 2,
              "title": "求最大允许频率分辨率 $\\Delta F_{\\max}$",
              "detail": "找出需要分辨的两个最接近频率之差 $\\Delta F_{\\max}=\\min|f_i-f_j|$。"
            },
            {
              "stepNo": 3,
              "title": "反推最短记录时长 $T_{p,\\min}$ 与最小点数 $N$",
              "detail": "由 $T_{p,\\min}=1/\\Delta F_{\\max}$ 与 $N\\ge f_s/\\Delta F$ 求出所需时长与 DFT 点数。"
            }
          ],
          "diagramSpec": null,
          "pitfalls": [
            "记住反向直觉（chap3-3 T5）：频率分辨率数值 ΔF 越小，能区分越靠近的两个频率，频谱精度越高！",
            "高频概念坑：单纯在序列末尾补零只能改善【栅栏效应】（增加频域插值点），绝对【不能提高】真实物理频率分辨率！",
            "提高物理频率分辨率（减小 ΔF）的唯一根本途径是增大有效观察记录时长 T_p。"
          ],
          "workedExample": {
            "source": "week8-1（电话双音拨号 DTMF，老师重点点名）",
            "question": "电话双音拨号低频带为 697, 770, 852, 942 Hz，高频带为 1029, 1336, 1477, 1633 Hz（注：原图印 942/1029，不影响最值）。求：(1) 最低抽样频率；(2) 最大允许频率分辨率；(3) 最短信号记录时间。",
            "solutionSteps": [
              "(1) 信号最高频率 $f_{\\max}=1633\\text{ Hz}$，由奈奎斯特采样定理，最低抽样频率 $f_{s,\\min}=2f_{\\max}=2\\times 1633=3266\\text{ Hz}$。",
              "(2) 计算相邻频率间隔：$770-697=73\\text{ Hz}$，$852-770=82\\text{ Hz}$，$942-852=90\\text{ Hz}$，$1029-942=87\\text{ Hz}$ 等，最小频差为 $73\\text{ Hz}$，故最大允许频率分辨率 $\\Delta F_{\\max}=73\\text{ Hz}$。",
              "(3) 由 $\\Delta F=1/T_p$，最短记录时间 $T_{p,\\min}=1/73\\approx 0.01370\\text{ s}=13.70\\text{ ms}$。"
            ],
            "finalAnswer": "$f_{s,\\min}=3266\\text{ Hz}$，$\\Delta F_{\\max}=73\\text{ Hz}$，$T_{p,\\min}\\approx 13.70\\text{ ms}$。"
          },
          "practiceRefs": [
            "chap3-3 T1/5",
            "week8-1(DTMF)",
            "样卷1 一.6",
            "样卷2 一.2",
            "样卷3 一.7"
          ]
        }
      ]
    }
  ]
};
})();
