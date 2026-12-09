// 由 web/tools/sync_data.py 自动生成（v2.0），请勿手工修改
(function () {
  window.DSP_DATA = window.DSP_DATA || {};
  window.DSP_DATA.chapters_1_3 = {
  "version": "v2.0",
  "range": "Chap-1~Chap-3",
  "chapters": [
    {
      "id": "Chap-1",
      "title": "Chap-1 时域离散信号与系统",
      "subtitle": "5 个考点 · 含 1 道 10 分卷积大题",
      "kps": [
        {
          "id": "KP-01",
          "name": "系统线性与时不变性分析",
          "examType": "选择题",
          "scoreHint": "约 2 分",
          "howToSolve": [
            "先秒判线性：令 $x(n)=0$，若 $y(n)\\neq 0$（如含常数 $+5$）直接判非线性；出现 $x^2(n)$、$\\sin[x(n)]$、$x(n)x(n-1)$ 也直接判非线性。",
            "再判时不变：对比 $y_1(n)=T[x(n-n_0)]$（只改 $x$ 括号内）与 $y(n-n_0)$（把式子中所有 $n$ 换成 $n-n_0$），不完全相等就是时变。",
            "秒杀口诀：系数显含 $n$（如 $nx(n)$、$x(n)\\cos(\\omega n)$）或自变量缩放/反转（如 $x(2n)$、$x(-n)$）必为【时变】；常系数纯线性组合才是 LTI。"
          ],
          "formulas": [
            {
              "label": "线性判据",
              "latex": "T[a x_1(n)+b x_2(n)] = a T[x_1(n)] + b T[x_2(n)]",
              "note": "零输入排雷：$x(n)=0 \\Rightarrow y(n)$ 必须为 $0$"
            },
            {
              "label": "时不变判据",
              "latex": "y_1(n)=T[x(n-n_0)] \\stackrel{?}{=} y(n-n_0)",
              "note": "先移位过系统 = 先过系统再移位"
            }
          ],
          "quickTable": {
            "title": "6 类常见表达式秒杀速判表",
            "headers": [
              "典型表达式",
              "线性",
              "时不变",
              "一句话理由"
            ],
            "rows": [
              [
                "$y(n)=x(n)+5$",
                "非线性",
                "时不变",
                "加常数：$x=0$ 时 $y=5\\neq 0$"
              ],
              [
                "$y(n)=x^2(n),\\ \\sin[x(n)]$",
                "非线性",
                "时不变",
                "输入乘方/非线性函数"
              ],
              [
                "$y(n)=x(n)x(n-1)$",
                "非线性",
                "时不变",
                "输入相乘，放大 $a$ 倍变 $a^2$ 倍"
              ],
              [
                "$y(n)=nx(n),\\ x(n)\\cos(\\omega n)$",
                "线性",
                "时变",
                "系数显含 $n$，移位后系数不变"
              ],
              [
                "$y(n)=x(2n),\\ x(-n)$",
                "线性",
                "时变",
                "自变量缩放/反转，移位不等"
              ],
              [
                "$y(n)=nx(n)+5$",
                "非线性",
                "时变",
                "既加常数又含系数 $n$"
              ]
            ]
          },
          "diagramSpec": null,
          "pitfalls": [
            "加常数（如 $+5$）导致的是【非线性】，不是时变！",
            "系数含 $n$（如 $nx(n)$、$x(n)\\cos(\\omega n)$）导致的是【时变】，仍满足线性！"
          ],
          "examples": [
            {
              "id": "KP-01-EX1",
              "originType": "original",
              "source": "原题 · week2-1",
              "question": "已知系统 $y(n)=n x(n)+5$，判断系统的线性和时不变性。",
              "diagramSpec": null,
              "steps": [
                "第 1 步（判线性）：令 $x(n)=0$，得 $y(n)=5\\neq 0$，不满足齐次性，故为非线性系统。",
                "第 2 步（判时不变）：先移位过系统得 $y_1(n)=n x(n-n_0)+5$；先过系统再移位得 $y(n-n_0)=(n-n_0)x(n-n_0)+5$。",
                "第 3 步（比对结论）：因 $y_1(n)\\neq y(n-n_0)$，故为时变系统。"
              ],
              "answer": "非线性、时变系统。"
            },
            {
              "id": "KP-01-EX2",
              "originType": "original",
              "source": "原题 · 样卷1 三",
              "question": "设系统用差分方程 $y(n)=x(n)\\cos(\\omega n)$ 描述，判断系统是否是线性时不变的？",
              "diagramSpec": null,
              "steps": [
                "第 1 步（判线性）：输入 $a x_1(n)+b x_2(n)$，输出为 $[a x_1(n)+b x_2(n)]\\cos(\\omega n)=a y_1(n)+b y_2(n)$，满足线性。",
                "第 2 步（判时不变）：先移位过系统得 $y_1(n)=x(n-n_0)\\cos(\\omega n)$；先过系统再移位得 $y(n-n_0)=x(n-n_0)\\cos[\\omega(n-n_0)]$。",
                "第 3 步（比对结论）：一般 $y_1(n)\\neq y(n-n_0)$，为时变系统，故不是 LTI 系统。"
              ],
              "answer": "线性、时变系统（不是线性时不变系统）。"
            }
          ],
          "moreExamples": [
            {
              "id": "KP-01-M1",
              "originType": "original",
              "source": "原题 · 样卷2 一.3",
              "question": "一个 LTI 系统，输入为 $x(n)$ 时，输出为 $y(n)$；则输入为 $2x(n)$ 时，输出为______；输入为 $x(n-3)$ 时，输出为______。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：由 LTI 系统的线性齐次性，输入乘以常数 $2$，输出同步乘以 $2$，得 $2y(n)$。",
                "第 2 步：由 LTI 系统的时不变性，输入右移 $3$ 位，输出同步右移 $3$ 位，得 $y(n-3)$。"
              ],
              "answer": "$2y(n)$；$y(n-3)$。"
            }
          ]
        },
        {
          "id": "KP-02",
          "name": "图解法求线性卷积与循环卷积波形",
          "examType": "大题（计算+画图）",
          "scoreHint": "10 分大题",
          "howToSolve": [
            "第 1 步（写明起点）：把表达式展开成数值并标清 $n=0$ 下划线，注意 $R_4(n-2)$ 在 $n=2,3,4,5$ 为 $1$。",
            "第 2 步（算线性卷积 $y_l(n)$）：非零区间起止点直接相加 $[n_{1s}+n_{2s},\\ n_{1e}+n_{2e}]$，长度 $M_1+M_2-1$；用表格斜线求和或翻转滑窗逐点算出 $y_l(n)$。",
            "第 3 步（算 $L$ 点循环卷积 $y_c(n)$）：最稳捷径——直接把 $y_l(n)$ 超出 $[0, L-1]$ 的尾项向左平移 $L$ 位叠加回前部（或用循环移位矩阵法），两者均得满分。",
            "第 4 步（必须画图）：分别画出 $y_l(n)$ 和 $y_c(n)$ 的离散火柴杆波形图，标全横轴 $n$ 与各点幅值！",
            "客观题秒杀：两序列长 $N,M$，能做循环卷积最小点数 $\\max(N,M)$；实现无混叠线性卷积最小点数 $N+M-1$。"
          ],
          "formulas": [
            {
              "label": "线性卷积和与长度",
              "latex": "y_l(n)=\\sum_{m=-\\infty}^{\\infty}x_1(m)x_2(n-m),\\quad L_{\\text{线}}=N+M-1",
              "note": "起点相加、终点相加"
            },
            {
              "label": "L 点循环卷积（混叠法）",
              "latex": "y_c(n)=\\left[\\sum_{r=-\\infty}^{\\infty}y_l(n+rL)\\right]R_L(n)",
              "note": "超界尾项 $n\\ge L$ 减去 $L$ 折回叠加至 $[0, L-1]$"
            }
          ],
          "quickTable": null,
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
            "题目要求“求波形”必须画离散火柴杆图并标横轴 n 与纵值，只写集合或公式必扣分！",
            "严防移位画错：$R_4(n-2)$ 是在 $n=2,3,4,5$ 取 1（不是 $0\\sim 3$）；循环卷积点数 $L$ 以试卷给定为准。",
            "选择题陷阱：仅问“能做循环卷积最小点数”选 $\\max(N,M)$，问“实现线性卷积最小点数”才选 $N+M-1$！"
          ],
          "examples": [
            {
              "id": "KP-02-EX1",
              "originType": "original",
              "source": "原题 · week7-2 / 考点(2)",
              "question": "已知序列 $x_1(n)=R_4(n-2)$，$x_2(n)=\\{\\underline{2},3,4,5,6\\}$（下划线为 $n=0$），求线性卷积 $y_l(n)$ 与 $L=8$ 点循环卷积 $y_c(n)$，并画出波形。",
              "diagramSpec": {
                "type": "stem_plot",
                "title": "y_l(n) 与 8 点循环卷积 y_c(n) 波形",
                "params": {
                  "series": [
                    {
                      "name": "线性卷积 y_l(n)",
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
                      "name": "8点循环卷积 y_c(n)",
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
              "steps": [
                "第 1 步（写出显式序列）：$x_1(n)$ 在 $n=2,3,4,5$ 为 $1$（即 $\\{\\underline{0},0,1,1,1,1\\}$）；$x_2(n)=\\{\\underline{2},3,4,5,6\\}$（$n=0\\sim 4$）。",
                "第 2 步（求线性卷积 $y_l(n)$）：非零区 $[2+0,\\ 5+4]=[2,9]$，4 点矩形相当于对 $x_2$ 滑窗求和，得 $y_l(2)=2,\\ y_l(3)=5,\\ y_l(4)=9,\\ y_l(5)=14,\\ y_l(6)=18,\\ y_l(7)=15,\\ y_l(8)=11,\\ y_l(9)=6$，且 $y_l(0)=y_l(1)=0$。",
                "第 3 步（求 8 点循环卷积 $y_c(n)$）：主值区间 $0\\le n\\le 7$，把超界项 $y_l(8)=11$ 折回加到 $n=0$、$y_l(9)=6$ 折回加到 $n=1$，得 $y_c(0)=11,\\ y_c(1)=6$，其余 $n=2\\sim 7$ 不变。",
                "第 4 步（画图）：分别绘制 $y_l(n)$（$n=0\\sim 9$）与 $y_c(n)$（$n=0\\sim 7$）火柴杆波形图并标注各点纵值。"
              ],
              "answer": "$y_l(n)=\\{\\underline{0},0,2,5,9,14,18,15,11,6\\}$；$y_c(n)=\\{\\underline{11},6,2,5,9,14,18,15\\}$（考场必画波形图）。"
            },
            {
              "id": "KP-02-EX2",
              "originType": "original",
              "source": "原题 · week2-2",
              "question": "已知序列 $x(n)=\\{-1,\\underline{3},0,2\\}$，$h(n)=\\{\\underline{5},3,1\\}$（下划线标示 $n=0$），画出两序列波形，并用图解法求线性卷积波形 $y(n)$。",
              "diagramSpec": {
                "type": "stem_plot",
                "title": "week2-2 线性卷积 y(n) 波形 (n=-1~4)",
                "params": {
                  "series": [
                    {
                      "name": "线性卷积 y(n)",
                      "points": [
                        [
                          -1,
                          -5
                        ],
                        [
                          0,
                          12
                        ],
                        [
                          1,
                          8
                        ],
                        [
                          2,
                          13
                        ],
                        [
                          3,
                          6
                        ],
                        [
                          4,
                          2
                        ]
                      ]
                    }
                  ]
                }
              },
              "steps": [
                "第 1 步（确定范围）：$x(n)$ 非零区 $[-1,2]$，$h(n)$ 非零区 $[0,2]$，卷积非零区为 $[-1+0,\\ 2+2]=[-1,4]$，总长 $4+3-1=6$。",
                "第 2 步（反折移位逐点乘加）：$y(-1)=(-1)\\times 5=-5$；$y(0)=(-1)\\times 3+3\\times 5=12$；$y(1)=(-1)\\times 1+3\\times 3+0\\times 5=8$。",
                "第 3 步（续算余点）：$y(2)=3\\times 1+0\\times 3+2\\times 5=13$；$y(3)=0\\times 1+2\\times 3=6$；$y(4)=2\\times 1=2$。",
                "第 4 步（画图）：在 $n=-1,0,1,2,3,4$ 处画出火柴杆波形并标清幅值。"
              ],
              "answer": "$y(n)=\\{-5,\\underline{12},8,13,6,2\\}\\ (n=-1\\sim 4)$（考场必画波形图）。"
            }
          ],
          "moreExamples": [
            {
              "id": "KP-02-M1",
              "originType": "original",
              "source": "原题 · 样卷3 五",
              "question": "求序列 $R_4(n)$ 和 $R_5(n)$ 的卷积波形 $y(n)$。",
              "diagramSpec": {
                "type": "stem_plot",
                "title": "R_4(n) * R_5(n) 梯形卷积波形",
                "params": {
                  "series": [
                    {
                      "name": "y(n)=R_4(n)*R_5(n)",
                      "points": [
                        [
                          0,
                          1
                        ],
                        [
                          1,
                          2
                        ],
                        [
                          2,
                          3
                        ],
                        [
                          3,
                          4
                        ],
                        [
                          4,
                          4
                        ],
                        [
                          5,
                          3
                        ],
                        [
                          6,
                          2
                        ],
                        [
                          7,
                          1
                        ]
                      ]
                    }
                  ]
                }
              },
              "steps": [
                "第 1 步：$R_4(n)$ 在 $n=0\\sim 3$ 为 $1$，$R_5(n)$ 在 $n=0\\sim 4$ 为 $1$，卷积非零区间 $[0, 7]$，长度 $4+5-1=8$。",
                "第 2 步：逐点滑窗计算重叠点数，得梯形对称序列 $y(n)=\\{\\underline{1},2,3,4,4,3,2,1\\}$（$n=0\\sim 7$）。",
                "第 3 步：在 $n=0\\sim 7$ 处画出火柴杆波形图并标注各点纵值。"
              ],
              "answer": "$y(n)=\\{\\underline{1},2,3,4,4,3,2,1\\}\\ (0\\le n\\le 7)$。"
            },
            {
              "id": "KP-02-M2",
              "originType": "original",
              "source": "原题 · chap3-3 T2",
              "question": "[单选题] 已知序列 $x(n)$、$h(n)$ 长度分别为 15、20，其循环卷积的长度 $N$ 至少应为（ ）。A. 15　B. 20　C. 35　D. 34",
              "diagramSpec": null,
              "steps": [
                "第 1 步：仔细审题——题干未要求“实现线性卷积”，仅问做循环卷积的最小合法点数。",
                "第 2 步：点数至少装下较长序列，即 $N\\ge\\max(15,20)=20$。"
              ],
              "answer": "B（20）。"
            },
            {
              "id": "KP-02-M3",
              "originType": "original",
              "source": "原题 · chap3-3 T3",
              "question": "[单选题] 两个序列长度分别为 $N$ 和 $M$，它们的线性卷积和循环卷积（长度 $L$）相等的条件是（ ）。A. $L\\ge N$　B. $L\\ge M$　C. $L\\ge\\max(N,M)$　D. $L\\ge M+N-1$",
              "diagramSpec": null,
              "steps": [
                "第 1 步：线性卷积有效长度为 $N+M-1$。",
                "第 2 步：不发生周期混叠需满足循环卷积长度 $L\\ge M+N-1$。"
              ],
              "answer": "D。"
            },
            {
              "id": "KP-02-M4",
              "originType": "original",
              "source": "原题 · chap3-3 T4",
              "question": "[单选题] 已知序列 $x(n)$ 长度为 10，系统单位脉冲响应 $h(n)$ 长度为 12，若要用循环卷积实现线性卷积 $x(n)*h(n)$，则循环卷积的长度至少应等于（ ）。A. 20　B. 21　C. 22　D. 23",
              "diagramSpec": null,
              "steps": [
                "第 1 步：套用无混叠条件 $L\\ge N+M-1$。",
                "第 2 步：代入 $10+12-1=21$。"
              ],
              "answer": "B（21）。"
            },
            {
              "id": "KP-02-M5",
              "originType": "original",
              "source": "原题 · 样卷1 一.5",
              "question": "[单选题] 已知序列 $x(n)$ 为 20 点，系统单位脉冲响应 $h(n)$ 为 15 点，若要用循环卷积实现线性卷积 $x(n)*h(n)$，则循环卷积的长度应等于（ ）。A. 20 点　B. 34 点　C. 35 点　D. 36 点",
              "diagramSpec": null,
              "steps": [
                "第 1 步：求无混叠最小长度 $L=N+M-1=20+15-1=34$ 点。"
              ],
              "answer": "B（34 点）。"
            },
            {
              "id": "KP-02-M6",
              "originType": "original",
              "source": "原题 · 样卷2 一.1",
              "question": "[填空题] 若序列的长度分别为 3 和 7，则其卷积波形的长度为______。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：套用线性卷积长度公式 $L=3+7-1=9$。"
              ],
              "answer": "9。"
            },
            {
              "id": "KP-02-M7",
              "originType": "original",
              "source": "原题 · 样卷2 二.5",
              "question": "[单选题] 已知序列 $x(n)$ 为 12 点，系统单位脉冲响应 $h(n)$ 为 8 点，若要用循环卷积实现线性卷积 $x(n)*h(n)$，则循环卷积的长度至少应等于（ ）。A. 8 点　B. 12 点　C. 19 点　D. 20 点",
              "diagramSpec": null,
              "steps": [
                "第 1 步：代入无混叠公式 $L\\ge 12+8-1=19$ 点。"
              ],
              "answer": "C（19 点）。"
            },
            {
              "id": "KP-02-M8",
              "originType": "original",
              "source": "原题 · 样卷3 一.8",
              "question": "[单选题] 已知序列 $x(n)=\\{\\underline{3},2,1,-4\\}$，其循环翻转 $x((-n))_4 R_4(n)$ 为（ ）。A. $\\{\\underline{-3},-2,-1,4\\}$　B. $\\{\\underline{3},-4,1,2\\}$　C. $\\{\\underline{-4},1,2,3\\}$　D. 以上答案都不对",
              "diagramSpec": null,
              "steps": [
                "第 1 步：循环翻转口诀——$n=0$ 不动，其余 $n=1\\sim N-1$ 整体倒序。",
                "第 2 步：$x(0)=3$ 不动，后三项 $2,1,-4$ 倒序为 $-4,1,2$，得 $\\{\\underline{3},-4,1,2\\}$。"
              ],
              "answer": "B。"
            },
            {
              "id": "KP-02-M9",
              "originType": "original",
              "source": "原题 · 样卷3 二.2",
              "question": "[填空题] 两序列 $x(n)$ 和 $h(n)$ 长度分别为 5 和 9，若要用循环卷积实现线性卷积 $x(n)*h(n)$，则循环卷积的长度至少应等于______。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：套用公式 $L\\ge 5+9-1=13$。"
              ],
              "answer": "13。"
            }
          ]
        },
        {
          "id": "KP-03",
          "name": "递推法求零输入/零状态响应",
          "examType": "填空题",
          "scoreHint": "约 2 分（实考 1 空）",
          "howToSolve": [
            "第 1 步（移项变号）：把差分方程整理为左侧只留 $y(n)$（系数为 1），把 $y(n-1), y(n-2)$ 等移到右侧并变号。",
            "第 2 步（设定边界）：求零状态 $y_{zs}$ 时令全部初始值 $y(-1)=y(-2)=0$；求零输入 $y_{zi}$ 时令输入 $x(n)\\equiv 0$ 并代入给定初值。",
            "第 3 步（逐点代入）：从 $n=0$ 开始依次算 $n=0, 1, 2\\dots$，看清题目只问哪一个空（如 $y_{zs}(0)$ 或 $y_{zs}(1)$）直接填数。"
          ],
          "formulas": [
            {
              "label": "显式递推式",
              "latex": "y(n)=-\\sum_{k=1}^{N}a_k y(n-k)+\\sum_{r=0}^{M}b_r x(n-r)",
              "note": "零状态令 $y(-k)=0$；零输入令 $x(n)=0$"
            }
          ],
          "quickTable": null,
          "diagramSpec": null,
          "pitfalls": [
            "实考只填 1 空，务必看清题干问的是 $y_{zs}(0)$ 还是 $y_{zs}(1)$，不要算完 $n=0$ 就停笔！",
            "把左侧 $y(n-k)$ 移到右侧时严防漏变号；输入为 $u(n)$ 时 $n\\ge 0$ 取 1，输入为 $\\delta(n)$ 时仅 $n=0$ 取 1。"
          ],
          "examples": [
            {
              "id": "KP-03-EX1",
              "originType": "original",
              "source": "原题 · week2-3",
              "question": "已知 LTI 系统的差分方程 $y(n)=0.7y(n-1)-0.1y(n-2)+x(n)$，输入 $x(n)=u(n)$，初始条件 $y(-1)=2,\\ y(-2)=1$；用递推法分别求零输入响应和零状态响应（前 3 项）。",
              "diagramSpec": null,
              "steps": [
                "第 1 步（零输入 $y_{zi}$，令 $x(n)=0$）：$y_{zi}(0)=0.7(2)-0.1(1)=1.3$；$y_{zi}(1)=0.7(1.3)-0.1(2)=0.71$；$y_{zi}(2)=0.7(0.71)-0.1(1.3)=0.367$。",
                "第 2 步（零状态 $y_{zs}$，令 $y_{zs}(-1)=y_{zs}(-2)=0$，$u(n)=1$）：$y_{zs}(0)=0-0+1=1$；$y_{zs}(1)=0.7(1)-0+1=1.7$；$y_{zs}(2)=0.7(1.7)-0.1(1)+1=2.09$。"
              ],
              "answer": "$y_{zi}(0)=1.3,\\ y_{zi}(1)=0.71,\\ y_{zi}(2)=0.367$；$y_{zs}(0)=1,\\ y_{zs}(1)=1.7,\\ y_{zs}(2)=2.09$。"
            },
            {
              "id": "KP-03-EX2",
              "originType": "original",
              "source": "原题 · 样卷2 三",
              "question": "已知因果系统差分方程为 $y(n)-0.8y(n-1)=x(n)$，利用递推法求系统的单位脉冲响应 $h(n)$。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：令输入 $x(n)=\\delta(n)$，由因果零状态得 $h(-1)=0$，移项写递推式 $h(n)=0.8h(n-1)+\\delta(n)$。",
                "第 2 步：逐项递推——$h(0)=0.8(0)+1=1$；$h(1)=0.8(1)+0=0.8$；$h(2)=0.8(0.8)+0=0.8^2$。",
                "第 3 步：归纳通项并乘以因果阶跃 $u(n)$，得 $h(n)=(0.8)^n u(n)$。"
              ],
              "answer": "$h(n)=(0.8)^n u(n)$。"
            }
          ],
          "moreExamples": []
        },
        {
          "id": "KP-04",
          "name": "序列周期性的判断",
          "examType": "判断题",
          "scoreHint": "约 1~2 分",
          "howToSolve": [
            "第 1 步（读 $\\omega_0$）：从 $\\sin(\\omega_0 n+\\phi)$、$\\cos(\\omega_0 n+\\phi)$ 或 $e^{j\\omega_0 n}$ 中抽出 $n$ 前系数 $\\omega_0$（忽略初相 $\\phi$）。",
            "第 2 步（看 $\\pi$ 秒杀）：算 $\\frac{2\\pi}{\\omega_0}$——若 $\\omega_0$ 不含 $\\pi$（如 $\\sin(2n)$、$e^{j\\frac{1}{8}n}$），比值为无理数，直接判【非周期】！",
            "第 3 步（求最小周期）：若 $\\frac{2\\pi}{\\omega_0}=\\frac{N}{k}$ 为最简有理分数，则分子 $N$ 就是最小正周期；多序列相加取各周期最小公倍数。"
          ],
          "formulas": [
            {
              "label": "周期序列充要判据",
              "latex": "\\frac{\\omega_0}{2\\pi}=\\frac{k}{N}\\in\\mathbb{Q}^+ \\implies N=\\frac{2\\pi}{\\omega_0}k\\quad(k,N\\text{ 互质正整数})",
              "note": "$\\frac{2\\pi}{\\omega_0}$ 化为最简分数后的分子即为最小正周期 $N$"
            }
          ],
          "quickTable": null,
          "diagramSpec": null,
          "pitfalls": [
            "切勿套用连续信号直觉：离散序列 $\\cos(\\omega n)$ 不一定是周期序列，必须满足 $\\frac{\\omega}{2\\pi}$ 为有理数！",
            "求周期时务必把 $\\frac{2\\pi}{\\omega_0}$ 约分到最简再取分子（如 $\\frac{2\\pi}{13\\pi/4}=\\frac{8}{13} \\Rightarrow N=8$）。"
          ],
          "examples": [
            {
              "id": "KP-04-EX1",
              "originType": "original",
              "source": "原题 · chap1-1 T3",
              "question": "[判断题] 余弦序列 $\\cos(\\omega n)$ 是周期序列。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：离散余弦序列 $\\cos(\\omega n)$ 为周期序列的充要条件是 $\\frac{\\omega}{2\\pi}$ 为有理数。",
                "第 2 步：题干未限定 $\\omega$ 为 $\\pi$ 的有理倍数（例如 $\\omega=1$ 时非周期），故原命题错误。"
              ],
              "answer": "错（×）。"
            },
            {
              "id": "KP-04-EX2",
              "originType": "original",
              "source": "原题 · 样卷1 二.1",
              "question": "[填空题] 求序列 $x(n)=A\\sin\\left(\\frac{13\\pi}{4}n\\right)$ 的周期______。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：读出 $\\omega_0=\\frac{13\\pi}{4}$，计算 $\\frac{2\\pi}{\\omega_0}=\\frac{2\\pi}{13\\pi/4}=\\frac{8}{13}$。",
                "第 2 步：$\\frac{8}{13}$ 为最简有理分数，取 $k=13$ 得最小正周期 $N=8$。"
              ],
              "answer": "8。"
            }
          ],
          "moreExamples": [
            {
              "id": "KP-04-M1",
              "originType": "original",
              "source": "原题 · chap1-1 T5",
              "question": "[填空题] 求序列 $x(n)=A\\sin\\left(\\frac{2}{5}\\pi n-\\frac{\\pi}{8}\\right)$ 的周期。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：忽略初相 $-\\frac{\\pi}{8}$，读出 $\\omega_0=\\frac{2\\pi}{5}$。",
                "第 2 步：$\\frac{2\\pi}{\\omega_0}=\\frac{2\\pi}{2\\pi/5}=5$，故最小正周期 $N=5$。"
              ],
              "answer": "5。"
            },
            {
              "id": "KP-04-M2",
              "originType": "original",
              "source": "原题 · chap1-1 T6",
              "question": "[填空题] 序列 $x(n)=e^{j(\\frac{1}{8}n-\\pi)}$ 是否周期序列。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：读出 $\\omega_0=\\frac{1}{8}$（不含 $\\pi$）。",
                "第 2 步：$\\frac{2\\pi}{\\omega_0}=16\\pi$ 为无理数，故不是周期序列。"
              ],
              "answer": "否（非周期序列）。"
            }
          ]
        },
        {
          "id": "KP-05",
          "name": "利用卷积性质求零状态响应",
          "examType": "填空题",
          "scoreHint": "约 2 分",
          "howToSolve": [
            "第 1 步（直接套 $\\delta$ 移位）：见到 $x(n)*\\delta(n-n_0)$ 直接写成 $x(n-n_0)$，不要画图浪费时间！",
            "第 2 步（全量替换 $n$）：把表达式里每一处 $n$（底数指数和阶跃 $u(n)$ 内）同步换成 $n-n_0$。",
            "第 3 步（多子系统合并）：串联/级联用卷积 $h_1*h_2$，并联用相加 $h_1+h_2$；分配律拆开逐项移位即可。"
          ],
          "formulas": [
            {
              "label": "单位脉冲移位性质",
              "latex": "x(n)*\\delta(n-n_0)=x(n-n_0)",
              "note": "阶跃函数 $u(n)$ 必须同步改为 $u(n-n_0)$"
            },
            {
              "label": "级联与并联等效",
              "latex": "h_{\\text{级联}}(n)=h_1(n)*h_2(n),\\quad h_{\\text{并联}}(n)=h_1(n)+h_2(n)",
              "note": "零状态响应 $y(n)=x(n)*h(n)$"
            }
          ],
          "quickTable": null,
          "diagramSpec": null,
          "pitfalls": [
            "移位时最易漏改阶跃函数：$0.5^n u(n)*\\delta(n-2)=0.5^{n-2}u(n-2)$，绝不能写成 $0.5^{n-2}u(n)$！",
            "看清子系统连接方式：级联对应卷积（$*$），并联对应相加（$+$）。"
          ],
          "examples": [
            {
              "id": "KP-05-EX1",
              "originType": "original",
              "source": "原题 · 样卷3 一.1",
              "question": "[单选题] 卷积 $0.5^n u(n) * \\delta(n-2)$ 的结果是（ ）。A. $0.5^{n-2}u(n)$　B. $0.5^{n-2}u(n-2)$　C. $0.5^{n+2}u(n)$　D. $0.5^{n+2}u(n+2)$",
              "diagramSpec": null,
              "steps": [
                "第 1 步：套用移位性质 $x(n)*\\delta(n-2)=x(n-2)$，其中 $x(n)=0.5^n u(n)$。",
                "第 2 步：把指数 $n$ 和 $u(n)$ 中的 $n$ 同步替换为 $n-2$，得 $0.5^{n-2}u(n-2)$。"
              ],
              "answer": "B（$0.5^{n-2}u(n-2)$）。"
            },
            {
              "id": "KP-05-EX2",
              "originType": "original",
              "source": "原题 · 样卷1 一.8",
              "question": "[单选题] 设一个 LTI 系统是由两个子系统级联形成的，两个子系统的单位抽样响应分别为 $h_1(n)$、$h_2(n)$，则系统的输出可以表示为（ ）。A. $y(n)=x(n)*h_1(n)*h_2(n)$　B. $y(n)=x(n)*h_1(n)+x(n)*h_2(n)$　C. $y(n)=x(n)\\cdot h_1(n)\\cdot h_2(n)$　D. $y(n)=x(n)*h_1(n)\\cdot h_2(n)$",
              "diagramSpec": null,
              "steps": [
                "第 1 步：级联系统的总单位脉冲响应等于各子系统卷积：$h(n)=h_1(n)*h_2(n)$。",
                "第 2 步：系统输出 $y(n)=x(n)*h(n)=x(n)*h_1(n)*h_2(n)$。"
              ],
              "answer": "A。"
            }
          ],
          "moreExamples": [
            {
              "id": "KP-05-M1",
              "originType": "original",
              "source": "原题 · 样卷2 二.8",
              "question": "[单选题] 设一个 LTI 系统是由两个子系统并联形成的，两个子系统的单位抽样响应分别为 $h_1(n)$、$h_2(n)$，则系统的输出可以表示为（ ）。A. $y(n)=x(n)*h_1(n)*h_2(n)$　B. $y(n)=x(n)*h_1(n)+x(n)*h_2(n)$　C. $y(n)=x(n)\\cdot h_1(n)\\cdot h_2(n)$　D. $y(n)=x(n)*h_1(n)\\cdot h_2(n)$",
              "diagramSpec": null,
              "steps": [
                "第 1 步：并联系统等效 $h(n)=h_1(n)+h_2(n)$。",
                "第 2 步：由卷积分配律得 $y(n)=x(n)*[h_1(n)+h_2(n)]=x(n)*h_1(n)+x(n)*h_2(n)$。"
              ],
              "answer": "B。"
            },
            {
              "id": "KP-05-M2",
              "originType": "original",
              "source": "原题 · 样卷3 二.3",
              "question": "[填空题] 离散 LTI 系统 $h(n)$ 对输入序列 $x(n)$ 所产生的零状态响应 $y(n)=$______。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：直接写出 LTI 系统零状态响应的时域卷积公式。"
              ],
              "answer": "$x(n)*h(n)=\\sum_{m=-\\infty}^{\\infty}x(m)h(n-m)$。"
            }
          ]
        }
      ]
    },
    {
      "id": "Chap-2",
      "title": "Chap-2 傅里叶变换与 Z 变换",
      "subtitle": "6 个考点 · 含 2 道核心计算大题（DTFT/ZT/DFT 与零状态响应）",
      "kps": [
        {
          "id": "KP-06",
          "name": "求序列 DTFT、ZT 与 N 点 DFT 表达式",
          "examType": "大题（计算）",
          "scoreHint": "8~10 分大题",
          "howToSolve": [
            "第 1 步（先算 $X(z)$ 并标 ROC）：用定义展开或等比求和 $\\sum_{n=0}^{M-1}r^n=\\frac{1-r^M}{1-r}$ 算出 $X(z)$，**紧跟写明收敛域 ROC**（有限长因果序列如 $R_M(n)$ 为 $|z|>0$）。",
            "第 2 步（秒出 DTFT）：在 ROC 包含单位圆前提下，把 $X(z)$ 中的 $z$ 直接换成 $e^{j\\omega}$ 即得 $X(e^{j\\omega})$。",
            "第 3 步（秒出 $N$ 点 DFT）：把 $X(e^{j\\omega})$ 中的 $\\omega$ 换成 $\\frac{2\\pi}{N}k$，**代入试卷具体数字 $N$** 化简，并在式子后**写明具体 $k$ 范围**（如 $k=0,1,\\dots,7$）及 $k=0$ 处的极限值。"
          ],
          "formulas": [
            {
              "label": "DTFT 定义",
              "latex": "X(e^{j\\omega})=\\sum_{n=-\\infty}^{\\infty}x(n)e^{-j\\omega n}",
              "note": "矩形序列 $R_M(n)$：$\\frac{1-e^{-jM\\omega}}{1-e^{-j\\omega}}$"
            },
            {
              "label": "Z 变换定义（必写 ROC）",
              "latex": "X(z)=\\sum_{n=-\\infty}^{\\infty}x(n)z^{-n},\\quad \\text{ROC: }|z|>0\\ (R_M(n))",
              "note": "$a^n u(n)\\leftrightarrow\\frac{1}{1-az^{-1}}\\ (|z|>|a|)$"
            },
            {
              "label": "N 点 DFT 定义",
              "latex": "X(k)=\\sum_{n=0}^{N-1}x(n)W_N^{kn},\\quad W_N=e^{-j\\frac{2\\pi}{N}},\\quad k=0,1,\\dots,N-1",
              "note": "必须代入具体数字 N，严禁照抄字母 N"
            }
          ],
          "quickTable": {
            "title": "常见序列 Z 变换与 ROC 速查表",
            "headers": [
              "序列",
              "Z 变换",
              "收敛域 ROC"
            ],
            "rows": [
              [
                "$R_M(n)\\ (0\\le n\\le M-1)$",
                "$\\dfrac{1-z^{-M}}{1-z^{-1}}$",
                "$|z|>0$（不含 0，含 $\\infty$）"
              ],
              [
                "$\\delta(n)$",
                "$1$",
                "全 $z$ 平面"
              ],
              [
                "$\\delta(n-n_0)\\ (n_0>0)$",
                "$z^{-n_0}$",
                "$|z|>0$"
              ],
              [
                "$a^n u(n)$",
                "$\\dfrac{1}{1-az^{-1}}$",
                "$|z|>|a|$（圆外）"
              ],
              [
                "$-a^n u(-n-1)$",
                "$\\dfrac{1}{1-az^{-1}}$",
                "$|z|<|a|$（圆内）"
              ]
            ]
          },
          "diagramSpec": {
            "type": "pole_zero",
            "title": "z 平面单位圆上 8 点等间隔采样（ZT → DTFT → 8 点 DFT）",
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
            "必扣分点 1：Z 变换后漏写收敛域 ROC（有限长因果序列写 |z|>0）直接扣分！",
            "必扣分点 2：DFT 表达式后必须写出具体数字范围（如 k=0,1,...,7），照抄字母 k=0,...,N-1 必扣分！",
            "分式 $\\frac{1-e^{-j\\pi k}}{1-e^{-j\\frac{\\pi}{4}k}}$ 在 $k=0$ 处为 $0/0$ 型，务必补注 $X(0)=4$。"
          ],
          "examples": [
            {
              "id": "KP-06-EX1",
              "originType": "original",
              "source": "原题 · 样卷3 六",
              "question": "已知序列 $x(n)=R_4(n)$，求序列的 DTFT 变换 $X(e^{j\\omega})$，ZT 变换 $X(z)$ 以及 8 点的 DFT 变换 $X(k)$。",
              "diagramSpec": null,
              "steps": [
                "第 1 步（求 DTFT）：$X(e^{j\\omega})=\\sum_{n=0}^{3}e^{-j\\omega n}=\\frac{1-e^{-j4\\omega}}{1-e^{-j\\omega}}=e^{-j\\frac{3}{2}\\omega}\\frac{\\sin(2\\omega)}{\\sin(\\omega/2)}$（$\\omega=2m\\pi$ 时为 $4$）。",
                "第 2 步（求 ZT 并标 ROC）：$X(z)=\\sum_{n=0}^{3}z^{-n}=\\frac{1-z^{-4}}{1-z^{-1}}=1+z^{-1}+z^{-2}+z^{-3}$，收敛域 $|z|>0$。",
                "第 3 步（求 8 点 DFT 并标具体 $k$ 范围）：令 $\\omega=\\frac{2\\pi}{8}k=\\frac{\\pi}{4}k$，得 $X(k)=\\frac{1-e^{-j\\pi k}}{1-e^{-j\\frac{\\pi}{4}k}}=e^{-j\\frac{3\\pi}{8}k}\\frac{\\sin(\\frac{\\pi}{2}k)}{\\sin(\\frac{\\pi}{8}k)},\\ k=0,1,\\dots,7$（其中 $X(0)=4$）。"
              ],
              "answer": "$X(e^{j\\omega})=\\frac{1-e^{-j4\\omega}}{1-e^{-j\\omega}}$；$X(z)=\\frac{1-z^{-4}}{1-z^{-1}}\\ (|z|>0)$；$X(k)=e^{-j\\frac{3\\pi}{8}k}\\frac{\\sin(\\frac{\\pi}{2}k)}{\\sin(\\frac{\\pi}{8}k)}\\ (k=0,1,\\dots,7,\\ X(0)=4)$。"
            },
            {
              "id": "KP-06-EX2",
              "originType": "original",
              "source": "原题 · week7-1",
              "question": "(1) 求序列 $R_6(n)$ 的 10 点 DFT $X(k)$；(2) 求序列 $\\delta(n-2)$ 的 8 点 DFT $X(k)$。",
              "diagramSpec": null,
              "steps": [
                "第 1 步（小题 1）：$X(k)=\\sum_{n=0}^{5}W_{10}^{kn}=\\frac{1-e^{-j\\frac{12\\pi}{10}k}}{1-e^{-j\\frac{2\\pi}{10}k}}=e^{-j\\frac{\\pi}{2}k}\\frac{\\sin(\\frac{3\\pi}{5}k)}{\\sin(\\frac{\\pi}{10}k)},\\ k=0,1,\\dots,9$（$k=0$ 时 $X(0)=6$，$k=5$ 时 $X(5)=0$）。",
                "第 2 步（小题 2）：仅 $n=2$ 处非零，$X(k)=\\sum_{n=0}^{7}\\delta(n-2)W_8^{kn}=W_8^{2k}=e^{-j\\frac{\\pi}{2}k}=(-j)^k,\\ k=0,1,\\dots,7$。"
              ],
              "answer": "(1) $X(k)=e^{-j\\frac{\\pi}{2}k}\\frac{\\sin(\\frac{3\\pi}{5}k)}{\\sin(\\frac{\\pi}{10}k)}\\ (k=0,\\dots,9,\\ X(0)=6)$；(2) $X(k)=e^{-j\\frac{\\pi}{2}k}=(-j)^k\\ (k=0,\\dots,7)$。"
            }
          ],
          "moreExamples": [
            {
              "id": "KP-06-M1",
              "originType": "original",
              "source": "原题 · week4-1",
              "question": "求下面序列的傅里叶变换（DTFT）：(1) $x_1(n)=\\delta(n-3)$；(2) $x_2(n)=\\frac{1}{2}\\delta(n+1)+\\delta(n)+\\frac{1}{2}\\delta(n-1)$；(3) $x_3(n)=a^n u(n),\\ 0<a<1$。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：(1) 由移位定义得 $X_1(e^{j\\omega})=e^{-j3\\omega}$。",
                "第 2 步：(2) $X_2(e^{j\\omega})=\\frac{1}{2}e^{j\\omega}+1+\\frac{1}{2}e^{-j\\omega}=1+\\cos\\omega$。",
                "第 3 步：(3) 无穷等比求和（因 $|a|<1$ 收敛）：$X_3(e^{j\\omega})=\\sum_{n=0}^{\\infty}(ae^{-j\\omega})^n=\\frac{1}{1-ae^{-j\\omega}}$。"
              ],
              "answer": "(1) $e^{-j3\\omega}$；(2) $1+\\cos\\omega$；(3) $\\frac{1}{1-ae^{-j\\omega}}$。"
            },
            {
              "id": "KP-06-M2",
              "originType": "original",
              "source": "原题 · chap3-1 T2",
              "question": "[单选题] 已知 $x(n)$ 为 16 点序列，其 DFT 应为（ ）。A. $X(k)=\\frac{1}{16}\\sum_{n=0}^{15}x(n)W_{16}^{nk},\\ 0\\le k\\le 15$　B. $X(k)=\\sum_{n=0}^{16}x(n)W_{16}^{nk},\\ 0\\le k\\le 15$　C. $X(k)=\\sum_{n=0}^{15}x(n)W_{16}^{nk},\\ 0\\le k\\le 15$　D. $X(k)=\\sum_{n=0}^{15}x(n)W_{15}^{nk},\\ 0\\le k\\le 15$",
              "diagramSpec": null,
              "steps": [
                "第 1 步：核对三要素——正变换无 $\\frac{1}{N}$（排 A）、求和上限 $N-1=15$（排 B）、旋转因子下标 $N=16$（排 D）。"
              ],
              "answer": "C。"
            },
            {
              "id": "KP-06-M3",
              "originType": "original",
              "source": "原题 · 样卷1 一.3",
              "question": "[单选题] 关于序列的 DTFT 变换，说法不正确的一项是（ ）。A. 连续函数　B. 周期函数　C. 复变函数　D. 离散函数",
              "diagramSpec": null,
              "steps": [
                "第 1 步：DTFT $X(e^{j\\omega})$ 是频率 $\\omega$ 的连续、以 $2\\pi$ 为周期的复函数，不是离散函数。"
              ],
              "answer": "D。"
            },
            {
              "id": "KP-06-M4",
              "originType": "original",
              "source": "原题 · 样卷1 一.4",
              "question": "[单选题] 设有限长序列为 $x(n)$，$N_1\\le n\\le N_2$，当 $N_1>0,\\ N_2>0$ 时，Z 变换的收敛域为（ ）。A. $0<|z|<\\infty$　B. $|z|>0$　C. $|z|<\\infty$　D. $|z|\\le\\infty$",
              "diagramSpec": null,
              "steps": [
                "第 1 步：$X(z)=\\sum_{n=N_1}^{N_2}x(n)z^{-n}$ 仅含 $z$ 的负幂次，在 $z=0$ 发散、在 $z=\\infty$ 收敛为 0，故 ROC 为 $|z|>0$（即 $0<|z|\\le\\infty$）。"
              ],
              "answer": "B。"
            },
            {
              "id": "KP-06-M5",
              "originType": "original",
              "source": "原题 · 样卷1 四",
              "question": "设 $x(n)=R_N(n)$，求 $x(n)$ 的 Z 变换。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：等比级数求和 $X(z)=\\sum_{n=0}^{N-1}z^{-n}=\\frac{1-z^{-N}}{1-z^{-1}}$。",
                "第 2 步：标注收敛域——有限长因果序列，ROC 为 $|z|>0$（$z=1$ 时值为 $N$）。"
              ],
              "answer": "$X(z)=\\frac{1-z^{-N}}{1-z^{-1}}$，ROC：$|z|>0$。"
            },
            {
              "id": "KP-06-M6",
              "originType": "original",
              "source": "原题 · 样卷1 五",
              "question": "已知 $x(n)=R_4(n)$，分别求 $N=8$ 和 $N=16$ 点的 DFT。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：通式 $X_N(k)=\\sum_{n=0}^{3}W_N^{kn}=e^{-j\\frac{3\\pi}{N}k}\\frac{\\sin(\\frac{4\\pi}{N}k)}{\\sin(\\frac{\\pi}{N}k)}$（$k=0$ 时为 $4$）。",
                "第 2 步：代 $N=8$ 得 $X_8(k)=e^{-j\\frac{3\\pi}{8}k}\\frac{\\sin(\\frac{\\pi}{2}k)}{\\sin(\\frac{\\pi}{8}k)},\\ k=0,1,\\dots,7$。",
                "第 3 步：代 $N=16$ 得 $X_{16}(k)=e^{-j\\frac{3\\pi}{16}k}\\frac{\\sin(\\frac{\\pi}{4}k)}{\\sin(\\frac{\\pi}{16}k)},\\ k=0,1,\\dots,15$。"
              ],
              "answer": "$N=8$: $e^{-j\\frac{3\\pi}{8}k}\\frac{\\sin(\\frac{\\pi}{2}k)}{\\sin(\\frac{\\pi}{8}k)}\\ (0\\le k\\le 7)$；$N=16$: $e^{-j\\frac{3\\pi}{16}k}\\frac{\\sin(\\frac{\\pi}{4}k)}{\\sin(\\frac{\\pi}{16}k)}\\ (0\\le k\\le 15)$（$k=0$ 均为 4）。"
            },
            {
              "id": "KP-06-M7",
              "originType": "original",
              "source": "原题 · 样卷2 二.2",
              "question": "[单选题] 对于长度为 $N$ 的序列 $x(n)$ 的傅立叶变换 $X(e^{j\\omega})$，说法正确的一项是（ ）。A. 周期为 $N$　B. 周期为 $2\\pi$　C. 隐含 $2\\pi$ 周期性　D. 隐含 $N$ 周期性",
              "diagramSpec": null,
              "steps": [
                "第 1 步：DTFT $X(e^{j\\omega})$ 是真正以 $2\\pi$ 为周期的连续函数（注意与 DFT 的“隐含周期 $N$”区分）。"
              ],
              "answer": "B。"
            },
            {
              "id": "KP-06-M8",
              "originType": "original",
              "source": "原题 · 样卷2 二.3",
              "question": "[单选题] 实序列的傅里叶变换必是（ ）。A. 共轭对称函数　B. 共轭反对称函数　C. 奇函数　D. 偶函数",
              "diagramSpec": null,
              "steps": [
                "第 1 步：实序列满足 $X(e^{-j\\omega})=X^*(e^{j\\omega})$，即共轭对称函数（幅频偶对称、相频奇对称）。"
              ],
              "answer": "A。"
            },
            {
              "id": "KP-06-M9",
              "originType": "original",
              "source": "原题 · 样卷2 四",
              "question": "设 $x(n)=R_6(n)$，求 $x(n)$ 的 Z 变换。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：等比求和 $X(z)=\\sum_{n=0}^{5}z^{-n}=\\frac{1-z^{-6}}{1-z^{-1}}=1+z^{-1}+z^{-2}+z^{-3}+z^{-4}+z^{-5}$。",
                "第 2 步：写出收敛域 ROC：$|z|>0$。"
              ],
              "answer": "$X(z)=\\frac{1-z^{-6}}{1-z^{-1}}$，ROC：$|z|>0$。"
            },
            {
              "id": "KP-06-M10",
              "originType": "original",
              "source": "原题 · 样卷2 五",
              "question": "分别求序列 $x_1(n)=\\delta(n)$ 和 $x_2(n)=R_4(n)$ 的 8 点 DFT。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：$X_1(k)=\\sum_{n=0}^{7}\\delta(n)W_8^{kn}=1,\\ k=0,1,\\dots,7$（即 $R_8(k)$）。",
                "第 2 步：$X_2(k)=\\sum_{n=0}^{3}W_8^{kn}=e^{-j\\frac{3\\pi}{8}k}\\frac{\\sin(\\frac{\\pi}{2}k)}{\\sin(\\frac{\\pi}{8}k)},\\ k=0,1,\\dots,7$（$k=0$ 时为 $4$）。"
              ],
              "answer": "$X_1(k)=1\\ (0\\le k\\le 7)$；$X_2(k)=e^{-j\\frac{3\\pi}{8}k}\\frac{\\sin(\\frac{\\pi}{2}k)}{\\sin(\\frac{\\pi}{8}k)}\\ (0\\le k\\le 7,\\ X_2(0)=4)$。"
            },
            {
              "id": "KP-06-M11",
              "originType": "original",
              "source": "原题 · 样卷3 二.1",
              "question": "[填空题] 如果用 DTFT 对非周期序列进行频谱分析，其频率分析范围是______。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：DTFT 以 $2\\pi$ 为周期，分析一个主值周期范围 $[-\\pi,\\pi]$ 或 $[0,2\\pi)$ 即可。"
              ],
              "answer": "$[-\\pi,\\pi]$ 或 $[0,2\\pi)$。"
            }
          ]
        },
        {
          "id": "KP-07",
          "name": "Z 变换法求 LTI 系统零状态响应",
          "examType": "大题（计算）",
          "scoreHint": "10 分大题（仅考零状态）",
          "howToSolve": [
            "第 1 步（零状态直接取 Z 变换）：因只考零状态（初始条件全为 0），直接令 $y(n-k)\\to z^{-k}Y_{zs}(z)$、$x(n-m)\\to z^{-m}X(z)$，代入 $X(z)$ 解出 $Y_{zs}(z)$。",
            "第 2 步（分解分母找极点）：把 $Y_{zs}(z)$ 分母因式分解（如 $1-0.8z^{-1}+0.15z^{-2}=(1-0.5z^{-1})(1-0.3z^{-1})$）。",
            "第 3 步（二选一求逆 Z 变换）：部分分式拆成 $\\sum\\frac{A_i}{1-p_i z^{-1}}\\to \\sum A_i p_i^n u(n)$，或留数法 $y_{zs}(n)=\\sum\\operatorname{Res}[Y_{zs}(z)z^{n-1}, z_i]u(n)$，两种均得满分。",
            "第 4 步（10 秒口算验算）：用原差分方程零状态递推 $n=0,1$ 的值，代入所求闭式核对，错不了 1 分！"
          ],
          "formulas": [
            {
              "label": "常用因果 Z 变换对",
              "latex": "\\frac{1}{1-az^{-1}}\\leftrightarrow a^n u(n),\\quad \\frac{1}{1-z^{-1}}\\leftrightarrow u(n),\\quad 1\\leftrightarrow\\delta(n)",
              "note": "反变换结果末尾必写 $u(n)$"
            },
            {
              "label": "留数法求逆 Z 变换",
              "latex": "y_{zs}(n)=\\sum_{i}\\operatorname{Res}\\!\\left[Y_{zs}(z)z^{n-1},\\ z_i\\right]u(n)",
              "note": "先化为正幂 $z$，勿漏乘 $z^{n-1}$"
            }
          ],
          "quickTable": null,
          "diagramSpec": null,
          "pitfalls": [
            "只考零状态响应！切勿画蛇添足套用含 y(-1), y(-2) 的单边 Z 变换初始条件附加项！",
            "最终表达式务必保留单位阶跃序列 $u(n)$；留数法切勿漏乘 $z^{n-1}$。"
          ],
          "examples": [
            {
              "id": "KP-07-EX1",
              "originType": "original",
              "source": "原题 · week6-2 题 21.(3)",
              "question": "已知因果 LTI 系统差分方程 $y(n)-0.8y(n-1)+0.15y(n-2)=\\delta(n)$，用 Z 变换法求系统的零状态响应 $y_{zs}(n)$。（注：原作业另含初始条件求零输入，期末仅考零状态部分）",
              "diagramSpec": null,
              "steps": [
                "第 1 步（两边取零状态 Z 变换）：输入 $X(z)=\\mathcal{Z}[\\delta(n)]=1$，得 $(1-0.8z^{-1}+0.15z^{-2})Y_{zs}(z)=1$。",
                "第 2 步（分解分母）：$Y_{zs}(z)=\\frac{1}{1-0.8z^{-1}+0.15z^{-2}}=\\frac{1}{(1-0.5z^{-1})(1-0.3z^{-1})}$。",
                "第 3 步（部分分式展开）：令 $Y_{zs}(z)=\\frac{A}{1-0.5z^{-1}}+\\frac{B}{1-0.3z^{-1}}$，代 $z^{-1}=2$ 得 $A=\\frac{1}{1-0.6}=2.5$；代 $z^{-1}=\\frac{10}{3}$ 得 $B=\\frac{1}{1-5/3}=-1.5$。",
                "第 4 步（反变换与验算）：$y_{zs}(n)=[2.5(0.5)^n-1.5(0.3)^n]u(n)$；验算 $n=0$ 为 $1$、$n=1$ 为 $0.8$，与差分方程完全吻合。"
              ],
              "answer": "$y_{zs}(n)=\\big[2.5(0.5)^n-1.5(0.3)^n\\big]u(n)$。"
            },
            {
              "id": "KP-07-EX2",
              "originType": "original",
              "source": "原题 · week6-2 题 21.(1)",
              "question": "用 Z 变换法解差分方程 $y(n)-0.9y(n-1)=0.05u(n)$，已知 $y(n)=0\\ (n\\le -1)$。",
              "diagramSpec": null,
              "steps": [
                "第 1 步（取零状态 Z 变换）：输入 $X(z)=\\frac{0.05}{1-z^{-1}}$，得 $(1-0.9z^{-1})Y(z)=\\frac{0.05}{1-z^{-1}}$。",
                "第 2 步（整理并部分分式展开）：$Y(z)=\\frac{0.05}{(1-z^{-1})(1-0.9z^{-1})}=\\frac{A}{1-z^{-1}}+\\frac{B}{1-0.9z^{-1}}$，算得 $A=\\frac{0.05}{1-0.9}=0.5$，$B=\\frac{0.05}{1-1/0.9}=-0.45$。",
                "第 3 步（反变换与验算）：$y(n)=[0.5-0.45(0.9)^n]u(n)$；验算 $n=0$ 为 $0.05$、$n=1$ 为 $0.095$，完全正确。"
              ],
              "answer": "$y(n)=\\big[0.5-0.45(0.9)^n\\big]u(n)=0.5\\big[1-(0.9)^{n+1}\\big]u(n)$。"
            }
          ],
          "moreExamples": [
            {
              "id": "KP-07-M1",
              "originType": "original",
              "source": "原题 · week6-1 题 18",
              "question": "已知 $X(z)=\\dfrac{-3z^{-1}}{2-5z^{-1}+2z^{-2}}$，分别求：(1) 收敛域 $0.5<|z|<2$ 对应的原序列 $x(n)$；(2) 收敛域 $|z|>2$ 对应的原序列 $x(n)$。",
              "diagramSpec": null,
              "steps": [
                "第 1 步（部分分式分解）：$X(z)=\\frac{-1.5z^{-1}}{(1-2z^{-1})(1-0.5z^{-1})}=\\frac{1}{1-0.5z^{-1}}-\\frac{1}{1-2z^{-1}}$（极点 $0.5$ 与 $2$）。",
                "第 2 步（按 ROC 反变换）：(1) $0.5<|z|<2$ 时 $0.5$ 取右边、$2$ 取左边，得 $x(n)=(0.5)^n u(n)+2^n u(-n-1)$；(2) $|z|>2$ 时两项均取右边，得 $x(n)=[(0.5)^n-2^n]u(n)$。"
              ],
              "answer": "(1) $(0.5)^n u(n)+2^n u(-n-1)$；(2) $[(0.5)^n-2^n]u(n)$。"
            },
            {
              "id": "KP-07-M2",
              "originType": "original",
              "source": "原题 · 样卷1 六",
              "question": "已知系统差分方程 $y(n)=0.8y(n-1)+x(n)+0.8x(n-1)$：(1) 求系统函数 $H(z)$，并画极零分布图；(2) 限定系统因果稳定，写出 ROC 并求单位脉冲响应 $h(n)$。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：$H(z)=\\frac{1+0.8z^{-1}}{1-0.8z^{-1}}=\\frac{z+0.8}{z-0.8}$，零点 $z_1=-0.8$（○），极点 $p_1=0.8$（×）。",
                "第 2 步：因果稳定 $\\Rightarrow$ ROC 为 $|z|>0.8$；拆分 $H(z)=\\frac{1}{1-0.8z^{-1}}+\\frac{0.8z^{-1}}{1-0.8z^{-1}}=-1+\\frac{2}{1-0.8z^{-1}}$。",
                "第 3 步：逆 Z 变换得 $h(n)=2(0.8)^n u(n)-\\delta(n)$（等价于 $(0.8)^n u(n)+0.8(0.8)^{n-1}u(n-1)$）。"
              ],
              "answer": "(1) $H(z)=\\frac{1+0.8z^{-1}}{1-0.8z^{-1}}$，零点 $-0.8$、极点 $0.8$；(2) ROC $|z|>0.8$，$h(n)=2(0.8)^n u(n)-\\delta(n)$。"
            },
            {
              "id": "KP-07-M3",
              "originType": "original",
              "source": "原题 · 样卷2 六",
              "question": "已知系统差分方程 $y(n)=0.6y(n-1)+x(n)+0.6x(n-1)$：(1) 求系统函数 $H(z)$，并画极零分布图；(2) 限定系统因果稳定，写出 ROC 并求单位脉冲响应 $h(n)$。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：$H(z)=\\frac{1+0.6z^{-1}}{1-0.6z^{-1}}$，零点 $z_1=-0.6$（○），极点 $p_1=0.6$（×）。",
                "第 2 步：因果稳定 $\\Rightarrow$ ROC 为 $|z|>0.6$；拆分 $H(z)=-1+\\frac{2}{1-0.6z^{-1}}$，逆 Z 变换得 $h(n)=2(0.6)^n u(n)-\\delta(n)$。"
              ],
              "answer": "(1) $H(z)=\\frac{1+0.6z^{-1}}{1-0.6z^{-1}}$，零点 $-0.6$、极点 $0.6$；(2) ROC $|z|>0.6$，$h(n)=2(0.6)^n u(n)-\\delta(n)$。"
            },
            {
              "id": "KP-07-M4",
              "originType": "original",
              "source": "原题 · 样卷3 七",
              "question": "已知系统差分方程 $y(n)-0.8y(n-1)+0.15y(n-2)=x(n)$，输入 $x(n)=\\delta(n)$，初始状态 $y(-1)=0,\\ y(-2)=4$，用 Z 变换法求响应 $y(n)$。（注：期末已降难只考零状态，此题供完整巩固）",
              "diagramSpec": null,
              "steps": [
                "第 1 步（单边 Z 变换）：$(1-0.8z^{-1}+0.15z^{-2})Y^+(z)-0.8y(-1)+0.15[y(-1)z^{-1}+y(-2)]=1$，代入初值得 $(1-0.8z^{-1}+0.15z^{-2})Y^+(z)+0.6=1$。",
                "第 2 步（部分分式展开）：$Y^+(z)=\\frac{0.4}{(1-0.5z^{-1})(1-0.3z^{-1})}=\\frac{1}{1-0.5z^{-1}}-\\frac{0.6}{1-0.3z^{-1}}$。",
                "第 3 步（反变换）：$y(n)=[(0.5)^n-0.6(0.3)^n]u(n)$。"
              ],
              "answer": "$y(n)=\\big[(0.5)^n-0.6(0.3)^n\\big]u(n)$。"
            }
          ]
        },
        {
          "id": "KP-08",
          "name": "DFS（离散傅里叶级数）特点",
          "examType": "选择题",
          "scoreHint": "约 2 分",
          "howToSolve": [
            "看到“时间上离散的周期信号”分析频谱，直接秒选 **DFS（离散傅里叶级数）**。",
            "记住核心特征：DFS 是**时域离散周期（周期 $N$）↔ 频域离散周期（周期 $N$）**。",
            "抓住主值区间关系：把 DFS 的 $\\tilde{x}(n)$ 和 $\\tilde{X}(k)$ 各乘 $R_N(\\cdot)$ 截取一个主值周期，就是一对 **DFT**。"
          ],
          "formulas": [
            {
              "label": "DFS 正反变换对",
              "latex": "\\tilde{X}(k)=\\sum_{n=0}^{N-1}\\tilde{x}(n)W_N^{kn},\\quad \\tilde{x}(n)=\\frac{1}{N}\\sum_{k=0}^{N-1}\\tilde{X}(k)W_N^{-kn}",
              "note": "时域与频域均以 $N$ 为真正周期"
            }
          ],
          "quickTable": null,
          "diagramSpec": null,
          "pitfalls": [
            "区分三兄弟：DFS 时频均真正周期 N；DTFT 频域连续周期 2π；DFT 时频均有限长（仅隐含周期 N）。",
            "离散周期信号若引入冲激函数，也可以写出广义 DTFT（加权周期冲激串）。"
          ],
          "examples": [
            {
              "id": "KP-08-EX1",
              "originType": "original",
              "source": "原题 · 样卷2 二.9",
              "question": "[单选题] 对于时间上离散的周期信号，可以通过（ ）分析频谱。A. 傅里叶变换（FT）　B. 离散傅里叶变换（DFT）　C. 傅里叶级数（FS）　D. 离散傅里叶级数（DFS）",
              "diagramSpec": null,
              "steps": [
                "第 1 步：抓关键词“时间上离散”+“周期信号”。",
                "第 2 步：FT/FS 用于连续信号，DFT 用于有限长序列，DFS 专用于离散周期信号，选 D。"
              ],
              "answer": "D（离散傅里叶级数 DFS）。"
            },
            {
              "id": "KP-08-EX2",
              "originType": "original",
              "source": "原题 · chap3-1 T4",
              "question": "[单选题] 已知周期为 $N$ 的序列 $\\tilde{x}(n)$ 的 DFS 变换为 $\\tilde{X}(k)$，则 $\\tilde{x}(n)R_N(n)$ 与 $\\tilde{X}(k)R_N(k)$ 是一对（ ）变换。A. DTFT　B. ZT　C. DFT　D. FFT",
              "diagramSpec": null,
              "steps": [
                "第 1 步：乘以 $R_N(\\cdot)$ 即截取周期序列的 $0\\sim N-1$ 主值区间，变为有限长序列。",
                "第 2 步：DFS 的主值区间截取即为一对 DFT 变换，选 C。"
              ],
              "answer": "C（DFT）。"
            }
          ],
          "moreExamples": [
            {
              "id": "KP-08-M1",
              "originType": "original",
              "source": "原题 · week4-2",
              "question": "求周期矩形脉冲序列 $R_4((n))_8$ 的 DFS 及 DTFT。",
              "diagramSpec": null,
              "steps": [
                "第 1 步（求 DFS，周期 $N=8$）：$\\tilde{X}(k)=\\sum_{n=0}^{3}W_8^{kn}=\\frac{1-e^{-j\\pi k}}{1-e^{-j\\frac{\\pi}{4}k}}=e^{-j\\frac{3\\pi}{8}k}\\frac{\\sin(\\frac{\\pi}{2}k)}{\\sin(\\frac{\\pi}{8}k)}$（$k=8m$ 时 $\\tilde{X}(8m)=4$）。",
                "第 2 步（求广义 DTFT）：$\\tilde{X}(e^{j\\omega})=\\frac{2\\pi}{8}\\sum_{k=-\\infty}^{\\infty}\\tilde{X}(k)\\delta(\\omega-\\frac{2\\pi}{8}k)=\\frac{\\pi}{4}\\sum_{k=-\\infty}^{\\infty}\\tilde{X}(k)\\delta(\\omega-\\frac{\\pi}{4}k)$。"
              ],
              "answer": "$\\tilde{X}(k)=e^{-j\\frac{3\\pi}{8}k}\\frac{\\sin(\\frac{\\pi}{2}k)}{\\sin(\\frac{\\pi}{8}k)}$（$k=8m$ 时为 4）；$\\tilde{X}(e^{j\\omega})=\\frac{\\pi}{4}\\sum_{k=-\\infty}^{\\infty}\\tilde{X}(k)\\delta(\\omega-\\frac{\\pi}{4}k)$。"
            },
            {
              "id": "KP-08-M2",
              "originType": "original",
              "source": "原题 · 样卷3 三.2",
              "question": "[判断题] 如果在变换域引入冲激函数，则周期序列也可以通过 DTFT 变换分析频谱（ ）。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：引入冲激函数 $\\delta(\\omega-k\\omega_0)$ 后，周期序列的 DTFT 表现为加权周期冲激串，表述正确。"
              ],
              "answer": "√（对）。"
            }
          ]
        },
        {
          "id": "KP-09",
          "name": "由差分方程直接写出系统函数 H(z)",
          "examType": "填空题",
          "scoreHint": "约 2 分",
          "howToSolve": [
            "第 1 步（左 $y$ 右 $x$ 移项变号）：先把所有 $y(n-k)$ 移到等号左边并**变号**，所有 $x(n-r)$ 留在等号右边。",
            "第 2 步（上 $x$ 下 $y$ 抄系数）：$H(z)=Y(z)/X(z)$——**分子抄右边 $x$ 系数，分母抄左边 $y$ 系数**，延时 $k$ 步对应 $z^{-k}$。",
            "第 3 步（复查符号与缺项）：逐项核对正负号，缺某阶延时项则对应 $z^{-k}$ 系数为 $0$。"
          ],
          "formulas": [
            {
              "label": "差分方程直读 H(z)",
              "latex": "\\sum_{k=0}^{N}a_k y(n-k)=\\sum_{r=0}^{M}b_r x(n-r)\\implies H(z)=\\frac{\\sum_{r=0}^{M}b_r z^{-r}}{\\sum_{k=0}^{N}a_k z^{-k}}",
              "note": "右侧 $y(n-k)$ 移到左侧进分母必变号！"
            }
          ],
          "quickTable": null,
          "diagramSpec": null,
          "pitfalls": [
            "头号扣分坑：原题把 $+0.8y(n-1)$ 写在等号右边时，移到左边进分母必须变号为 $-0.8z^{-1}$！",
            "别把分子分母写倒：$H(z)=Y(z)/X(z)$，分子对应输入 $x$，分母对应输出 $y$。"
          ],
          "examples": [
            {
              "id": "KP-09-EX1",
              "originType": "original",
              "source": "原题 · 考点(6) 黑板板书",
              "question": "已知 LTI 系统差分方程 $y(n)=0.8y(n-1)+0.2y(n-2)+x(n)-2x(n-1)$，直接写出系统函数 $H(z)$。",
              "diagramSpec": null,
              "steps": [
                "第 1 步（移项变号）：$y(n)-0.8y(n-1)-0.2y(n-2)=x(n)-2x(n-1)$。",
                "第 2 步（上 $x$ 下 $y$ 写分式）：分子 $1-2z^{-1}$，分母 $1-0.8z^{-1}-0.2z^{-2}$。"
              ],
              "answer": "$H(z)=\\dfrac{1-2z^{-1}}{1-0.8z^{-1}-0.2z^{-2}}$。"
            },
            {
              "id": "KP-09-EX2",
              "originType": "original",
              "source": "原题 · week6-3 题 23.(1)",
              "question": "设系统由差分方程 $y(n)=y(n-1)+y(n-2)+x(n-1)$ 描述，求系统函数 $H(z)$。",
              "diagramSpec": null,
              "steps": [
                "第 1 步（移项变号）：$y(n)-y(n-1)-y(n-2)=x(n-1)$。",
                "第 2 步（上 $x$ 下 $y$ 写分式）：输入仅含 $x(n-1)$ 故分子为 $z^{-1}$，分母为 $1-z^{-1}-z^{-2}$。"
              ],
              "answer": "$H(z)=\\dfrac{z^{-1}}{1-z^{-1}-z^{-2}}$。"
            }
          ],
          "moreExamples": [
            {
              "id": "KP-09-M1",
              "originType": "original",
              "source": "原题 · week6-4 题 24.(1)",
              "question": "已知线性因果网络 $y(n)=0.9y(n-1)+x(n)+0.9x(n-1)$，求系统函数 $H(z)$。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：移项得 $y(n)-0.9y(n-1)=x(n)+0.9x(n-1)$，直读 $H(z)=\\frac{1+0.9z^{-1}}{1-0.9z^{-1}}$。"
              ],
              "answer": "$H(z)=\\dfrac{1+0.9z^{-1}}{1-0.9z^{-1}}$。"
            },
            {
              "id": "KP-09-M2",
              "originType": "original",
              "source": "原题 · 样卷3 四(1)",
              "question": "设数字滤波器的差分方程为 $y(n)=3x(n)+4x(n-1)+x(n-2)+5y(n-1)-6y(n-2)$，求系统函数 $H(z)$。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：移项变号得 $y(n)-5y(n-1)+6y(n-2)=3x(n)+4x(n-1)+x(n-2)$。",
                "第 2 步：上 $x$ 下 $y$ 得 $H(z)=\\frac{3+4z^{-1}+z^{-2}}{1-5z^{-1}+6z^{-2}}$。"
              ],
              "answer": "$H(z)=\\dfrac{3+4z^{-1}+z^{-2}}{1-5z^{-1}+6z^{-2}}$。"
            },
            {
              "id": "KP-09-M3",
              "originType": "original",
              "source": "原题 · 样卷1 六(1)",
              "question": "已知系统差分方程 $y(n)=0.8y(n-1)+x(n)+0.8x(n-1)$，求系统函数 $H(z)$。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：移项得 $y(n)-0.8y(n-1)=x(n)+0.8x(n-1)$，写出 $H(z)=\\frac{1+0.8z^{-1}}{1-0.8z^{-1}}$。"
              ],
              "answer": "$H(z)=\\dfrac{1+0.8z^{-1}}{1-0.8z^{-1}}$。"
            },
            {
              "id": "KP-09-M4",
              "originType": "original",
              "source": "原题 · 样卷2 六(1)",
              "question": "已知系统差分方程 $y(n)=0.6y(n-1)+x(n)+0.6x(n-1)$，求系统函数 $H(z)$。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：移项得 $y(n)-0.6y(n-1)=x(n)+0.6x(n-1)$，写出 $H(z)=\\frac{1+0.6z^{-1}}{1-0.6z^{-1}}$。"
              ],
              "answer": "$H(z)=\\dfrac{1+0.6z^{-1}}{1-0.6z^{-1}}$。"
            }
          ]
        },
        {
          "id": "KP-10",
          "name": "由 H(z) 写出系统频率特性 H(e^{jω})",
          "examType": "填空题",
          "scoreHint": "约 2 分",
          "howToSolve": [
            "第 1 步（确认存在）：题目已给“因果稳定”或收敛域包含单位圆 $|z|=1$，频率响应直接存在。",
            "第 2 步（逐项代换）：把 $H(z)$ 里的每一个 $z^{-k}$ 全部替换成 $e^{-jk\\omega}$（如 $z^{-1}\\to e^{-j\\omega}$，$z^{-2}\\to e^{-j2\\omega}$）。",
            "第 3 步（复查细节）：检查每一项指数的负号 `-` 和虚数单位 `j` 是否写全，保持分式原样即可，勿画蛇添足拆分实虚部。"
          ],
          "formulas": [
            {
              "label": "单位圆置换公式",
              "latex": "H(e^{j\\omega})=H(z)\\Big|_{z=e^{j\\omega}},\\quad z^{-k}\\longrightarrow e^{-jk\\omega}",
              "note": "前提：$H(z)$ 收敛域包含单位圆 $|z|=1$"
            }
          ],
          "quickTable": null,
          "diagramSpec": null,
          "pitfalls": [
            "严防漏写负号或虚数单位 $j$：$z^{-2}$ 必须写成 $e^{-j2\\omega}$，不能漏写 `-` 或 `j`！",
            "填空题直接写出替换后的分式即得满分，不要强行化简以免出错。"
          ],
          "examples": [
            {
              "id": "KP-10-EX1",
              "originType": "original",
              "source": "原题 · 样卷3 二.4",
              "question": "[填空题] 如果系统函数 $H(z)=\\dfrac{1+0.8z^{-1}}{1-0.8z^{-1}}\\ (|z|>0.8)$，则该系统的频率特性 $H(e^{j\\omega})=$______。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：收敛域 $|z|>0.8$ 包含单位圆 $|z|=1$，直接令 $z=e^{j\\omega}$。",
                "第 2 步：将 $z^{-1}$ 换为 $e^{-j\\omega}$，得 $H(e^{j\\omega})=\\frac{1+0.8e^{-j\\omega}}{1-0.8e^{-j\\omega}}$。"
              ],
              "answer": "$\\dfrac{1+0.8e^{-j\\omega}}{1-0.8e^{-j\\omega}}$。"
            },
            {
              "id": "KP-10-EX2",
              "originType": "original",
              "source": "原题 · 考点(7) 黑板板书",
              "question": "已知某因果稳定系统的系统函数 $H(z)=\\dfrac{1-2z^{-1}}{1-0.8z^{-1}-0.2z^{-2}}$，写出系统频率特性 $H(e^{j\\omega})$。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：题干已限定因果稳定，令 $z^{-1}\\to e^{-j\\omega},\\ z^{-2}\\to e^{-j2\\omega}$。",
                "第 2 步：直接写出 $H(e^{j\\omega})=\\frac{1-2e^{-j\\omega}}{1-0.8e^{-j\\omega}-0.2e^{-j2\\omega}}$。"
              ],
              "answer": "$H(e^{j\\omega})=\\dfrac{1-2e^{-j\\omega}}{1-0.8e^{-j\\omega}-0.2e^{-j2\\omega}}$。"
            }
          ],
          "moreExamples": [
            {
              "id": "KP-10-M1",
              "originType": "original",
              "source": "原题 · week6-4 题 24.(2)",
              "question": "已知线性因果网络的系统函数 $H(z)=\\dfrac{1+0.9z^{-1}}{1-0.9z^{-1}}\\ (|z|>0.9)$，写出网络频率响应函数 $H(e^{j\\omega})$ 的表达式。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：ROC $|z|>0.9$ 包含单位圆，令 $z^{-1}\\to e^{-j\\omega}$ 即得。"
              ],
              "answer": "$H(e^{j\\omega})=\\dfrac{1+0.9e^{-j\\omega}}{1-0.9e^{-j\\omega}}$。"
            }
          ]
        },
        {
          "id": "KP-11",
          "name": "系统 H(z) 因果性与稳定性条件",
          "examType": "判断题",
          "scoreHint": "约 1~2 分",
          "howToSolve": [
            "因果秒判：时域看 $n<0$ 时是否 $h(n)=0$；Z 域看收敛域 ROC 是否为**圆外域 $|z|>R_{\\max}$（含 $\\infty$）**。",
            "稳定秒判：时域看是否绝对可和 $\\sum|h(n)|<\\infty$；Z 域看收敛域 ROC 是否**包含单位圆 $|z|=1$**。",
            "因果且稳定秒判：**全部极点严格在单位圆内（$|p_i|<1$）**，零点在哪完全不影响！",
            "分开判再组合：环形 ROC 如 $\\frac{1}{2}<|z|<2$ 不含 $\\infty$ 但含单位圆 $\\Rightarrow$ 非因果稳定；圆外 ROC $|z|>2$ 含 $\\infty$ 但不含单位圆 $\\Rightarrow$ 因果不稳定。"
          ],
          "formulas": [
            {
              "label": "因果且稳定极点条件",
              "latex": "|p_i|<1\\ (\\forall i) \\iff \\text{ROC: }|z|>R_{\\max}\\ \\text{且}\\ R_{\\max}<1",
              "note": "只看极点与 ROC，与零点位置完全无关"
            }
          ],
          "quickTable": {
            "title": "因果性与稳定性充要条件速判表",
            "headers": [
              "性质",
              "时域 h(n)",
              "Z 域 ROC",
              "极点特征"
            ],
            "rows": [
              [
                "因果",
                "$h(n)=0\\ (n<0)$",
                "圆外 $|z|>R_{\\max}$（含 $\\infty$）",
                "极点可在圆外"
              ],
              [
                "稳定",
                "$\\sum|h(n)|<\\infty$",
                "包含单位圆 $|z|=1$",
                "极点不在圆上"
              ],
              [
                "因果且稳定",
                "因果且绝对可和",
                "$|z|>R_{\\max}$ 且 $R_{\\max}<1$",
                "全部极点 $|p_i|<1$（零点无关）"
              ]
            ]
          },
          "diagramSpec": {
            "type": "pole_zero",
            "title": "week6-3 双极点案例：不同 ROC 决定因果性与稳定性",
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
            "零点位置不影响因果稳定性！切勿因零点在单位圆外误判不稳定。",
            "环形 ROC（如 $\\frac{1}{2}<|z|<2$）是【非因果稳定】；$h(n)=2^n u(n-3)$ 是【因果但不稳定】。"
          ],
          "examples": [
            {
              "id": "KP-11-EX1",
              "originType": "original",
              "source": "原题 · 样卷3 三.3",
              "question": "[判断题] 系统 $h(n)=2^n u(n-3)$ 是因果稳定的系统（ ）。",
              "diagramSpec": null,
              "steps": [
                "第 1 步（判因果）：$n<0$ 时 $u(n-3)=0\\Rightarrow h(n)=0$，系统是因果的。",
                "第 2 步（判稳定）：$\\sum_{n=3}^{\\infty}|2^n|=\\infty$ 发散，不满足绝对可和，系统不稳定。",
                "第 3 步（结论）：因果但不稳定，原命题错。"
              ],
              "answer": "×（错）。"
            },
            {
              "id": "KP-11-EX2",
              "originType": "original",
              "source": "原题 · chap2-5 T5",
              "question": "[单选题] 已知系统 $H(z)=\\dfrac{1}{(1-2z^{-1})(1-2z)},\\ \\frac{1}{2}<|z|<2$，则该系统是（ ）。A. 因果稳定　B. 因果不稳定　C. 非因果稳定　D. 非因果不稳定",
              "diagramSpec": null,
              "steps": [
                "第 1 步（判因果）：ROC 为圆环 $\\frac{1}{2}<|z|<2$，不含 $\\infty$ 点，故非因果。",
                "第 2 步（判稳定）：圆环 $\\frac{1}{2}<|z|<2$ 包含单位圆 $|z|=1$，故稳定。"
              ],
              "answer": "C（非因果稳定）。"
            }
          ],
          "moreExamples": [
            {
              "id": "KP-11-M1",
              "originType": "original",
              "source": "原题 · chap2-5 T1 / 样卷1 一.2",
              "question": "[单选题] 线性时不变的离散系统，其稳定的充分必要条件是其系统函数 $H(z)$ 的收敛域包括（ ）。A. 原点　B. 实轴　C. 虚轴　D. 单位圆",
              "diagramSpec": null,
              "steps": [
                "第 1 步：稳定充要条件为 ROC 包含单位圆 $|z|=1$。"
              ],
              "answer": "D（单位圆）。"
            },
            {
              "id": "KP-11-M2",
              "originType": "original",
              "source": "原题 · chap2-5 T2",
              "question": "[单选题] 线性时不变的离散系统，其因果性的充分必要条件是其系统函数 $H(z)$ 的收敛域为（ ）。A. 圆外　B. 圆内　C. 环状域　D. 以上都有可能",
              "diagramSpec": null,
              "steps": [
                "第 1 步：因果系统对应右边序列，ROC 必须为包含 $\\infty$ 点的圆外域 $|z|>R_{\\max}$。"
              ],
              "answer": "A（圆外）。"
            },
            {
              "id": "KP-11-M3",
              "originType": "original",
              "source": "原题 · chap2-5 T3",
              "question": "[单选题] 如果一个离散系统 $H(z)$ 是因果稳定的，则其零点和极点必须满足（ ）。A. 所有的极点必须在单位圆内　B. 所有的零点和极点必须在单位圆内　C. 所有的零点必须在单位圆内　D. 所有的零点在单位圆外，而所有的极点必须在单位圆内",
              "diagramSpec": null,
              "steps": [
                "第 1 步：因果且稳定只要求全部极点严格在单位圆内，与零点位置无关。"
              ],
              "answer": "A。"
            },
            {
              "id": "KP-11-M4",
              "originType": "original",
              "source": "原题 · chap2-5 T4",
              "question": "[单选题] 已知系统 $H(z)=\\dfrac{1}{(1-2z)(1-2z^{-1})},\\ 2<|z|\\le\\infty$，则该系统是（ ）。A. 因果稳定　B. 因果不稳定　C. 非因果稳定　D. 非因果不稳定",
              "diagramSpec": null,
              "steps": [
                "第 1 步：ROC $2<|z|\\le\\infty$ 为包含 $\\infty$ 的圆外域 $\\Rightarrow$ 因果。",
                "第 2 步：ROC 不包含单位圆 $|z|=1$ $\\Rightarrow$ 不稳定。"
              ],
              "answer": "B（因果不稳定）。"
            },
            {
              "id": "KP-11-M5",
              "originType": "original",
              "source": "原题 · week6-3 题 23.(2)(3)",
              "question": "已知系统 $H(z)=\\dfrac{z^{-1}}{1-z^{-1}-z^{-2}}$（极点 $p_1=\\frac{1+\\sqrt{5}}{2}\\approx 1.618,\\ p_2=\\frac{1-\\sqrt{5}}{2}\\approx -0.618$）：(1) 限定系统因果，写收敛域；(2) 限定系统稳定，写收敛域。",
              "diagramSpec": null,
              "steps": [
                "第 1 步（因果）：ROC 取最外极点圆外，即 $|z|>\\frac{1+\\sqrt{5}}{2}\\ (\\approx 1.618)$。",
                "第 2 步（稳定）：ROC 必须包含单位圆 $|z|=1$，故取两极点之间的圆环 $\\frac{\\sqrt{5}-1}{2}<|z|<\\frac{\\sqrt{5}+1}{2}$。"
              ],
              "answer": "(1) $|z|>\\frac{1+\\sqrt{5}}{2}$；(2) $\\frac{\\sqrt{5}-1}{2}<|z|<\\frac{\\sqrt{5}+1}{2}$。"
            },
            {
              "id": "KP-11-M6",
              "originType": "original",
              "source": "原题 · 样卷1 一.1",
              "question": "[单选题] 设系统的单位抽样响应为 $h(n)$，则系统因果的充要条件为（ ）。A. 当 $n>0$ 时，$h(n)=0$　B. 当 $n>0$ 时，$h(n)\\neq 0$　C. 当 $n<0$ 时，$h(n)=0$　D. 当 $n<0$ 时，$h(n)\\neq 0$",
              "diagramSpec": null,
              "steps": [
                "第 1 步：系统输出不超前于输入，等价于 $n<0$ 时 $h(n)=0$。"
              ],
              "answer": "C。"
            },
            {
              "id": "KP-11-M7",
              "originType": "original",
              "source": "原题 · 样卷2 二.1",
              "question": "[单选题] 设系统的单位抽样响应为 $h(n)$，则系统稳定的充要条件为（ ）。A. $\\sum_{n=-\\infty}^{\\infty}|h(n)|<\\infty$　B. $\\sum_{n=-\\infty}^{\\infty}|h(n)|=\\infty$　C. $\\sum_{n=-\\infty}^{\\infty}h(n)<\\infty$　D. $\\sum_{n=-\\infty}^{\\infty}h(n)=\\infty$",
              "diagramSpec": null,
              "steps": [
                "第 1 步：BIBO 稳定充要条件为 $h(n)$ 绝对可和（必须带绝对值符号）。"
              ],
              "answer": "A。"
            },
            {
              "id": "KP-11-M8",
              "originType": "original",
              "source": "原题 · 样卷2 二.4 / 样卷3 一.5",
              "question": "[单选题] 已知序列 Z 变换的收敛域为 $|z|>2$，则该序列为（ ）。A. 有限长序列　B. 右边序列　C. 左边序列　D. 双边序列",
              "diagramSpec": null,
              "steps": [
                "第 1 步：圆外域 $|z|>R_x$（$R_x>0$）对应无限长右边序列。"
              ],
              "answer": "B（右边序列）。"
            }
          ]
        }
      ]
    },
    {
      "id": "Chap-3",
      "title": "Chap-3 离散傅里叶变换（DFT）",
      "subtitle": "2 个客观题考点 · DFT 特点与频谱分析概念（大题合并在 KP-02/KP-06）",
      "kps": [
        {
          "id": "KP-12",
          "name": "DFT 变换的特点",
          "examType": "选择题",
          "scoreHint": "约 2 分",
          "howToSolve": [
            "死守核心定义：DFT 是**时域离散有限长 ↔ 频域离散有限长**，仅具有**隐含周期性 $N$**（不是周期为 $N$ 的周期序列！）。",
            "排查“周期为 $N$”字眼陷阱：选择题只要说“$N$ 点 DFT 的周期是 $N$”直接判错，正确说法是“隐含周期 $N$”。",
            "核查采样前提：正确说法必须是 DTFT 在 **$[0,2\\pi)$ 一个周期内的 $N$ 点等间隔采样**（或 ZT 在**单位圆上的 $N$ 点等间隔采样**），缺前提判错！"
          ],
          "formulas": [
            {
              "label": "DFT 与 DTFT / ZT 采样关系",
              "latex": "X(k)=X(e^{j\\omega})\\Big|_{\\omega=\\frac{2\\pi}{N}k}=X(z)\\Big|_{z=e^{j\\frac{2\\pi}{N}k}},\\quad k=0,1,\\dots,N-1",
              "note": "单位圆（$[0,2\\pi)$）上的 $N$ 点等间隔采样"
            }
          ],
          "quickTable": {
            "title": "五类傅里叶变换秒区分速查表",
            "headers": [
              "变换",
              "时域",
              "频域",
              "考场秒杀标签"
            ],
            "rows": [
              [
                "FT",
                "连续、非周期",
                "连续、非周期",
                "模拟非周期"
              ],
              [
                "FS",
                "连续、周期",
                "离散、非周期",
                "模拟周期"
              ],
              [
                "DTFT",
                "离散、非周期",
                "连续、周期 $2\\pi$",
                "真正周期 $2\\pi$"
              ],
              [
                "DFS",
                "离散、周期 $N$",
                "离散、周期 $N$",
                "真正周期 $N$（KP-08）"
              ],
              [
                "DFT",
                "离散、有限长",
                "离散、有限长",
                "仅具隐含周期 $N$"
              ]
            ]
          },
          "diagramSpec": null,
          "pitfalls": [
            "高频字眼杀手：$N$ 点 DFT **不是**周期序列，只具有**隐含周期 $N$**！",
            "判断题陷阱：说“DFT 是 DTFT 的等间隔采样”漏了“$[0,2\\pi)$ 内 $N$ 点”前提，判错！"
          ],
          "examples": [
            {
              "id": "KP-12-EX1",
              "originType": "original",
              "source": "原题 · 样卷3 一.6",
              "question": "[单选题] 下面关于 DFT 变换说法不正确的一项是（ ）。A. DFT 变换的时间序列是有限长序列　B. DFT 是序列的 DTFT 变换在 $[0,2\\pi]$ 上的等间隔采样　C. DFT 变换是一种线性变换　D. $N$ 点 DFT 的周期是 $N$",
              "diagramSpec": null,
              "steps": [
                "第 1 步：A、B、C 均符合 DFT 有限长、$[0,2\\pi)$ 等间隔采样、线性变换的性质。",
                "第 2 步：D 将“隐含周期性 $N$”偷换为“周期是 $N$”，实际 $N$ 点 DFT 是有限长序列而非周期序列，故 D 错。"
              ],
              "answer": "D。"
            },
            {
              "id": "KP-12-EX2",
              "originType": "original",
              "source": "原题 · chap3-1 T6",
              "question": "[判断题] 序列 $x(n)$ 的 DFT 变换 $X(k)$ 是序列的傅里叶变换 $X(e^{j\\omega})$ 的等间隔采样。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：检查采样前提——题干缺少“在 $[0,2\\pi)$ 一个周期内的 $N$ 点等间隔采样”。",
                "第 2 步：若在全频轴等间隔采样得到的是周期序列 DFS 而非有限长 DFT，故原命题错。"
              ],
              "answer": "错（×）。"
            }
          ],
          "moreExamples": [
            {
              "id": "KP-12-M1",
              "originType": "original",
              "source": "原题 · chap3-1 T1 / 样卷1 一.7 / 样卷2 二.7",
              "question": "[单选题] 下面描述中最适合离散傅立叶变换 DFT 的是（ ）。A. 时域为离散序列，频域也为离散序列　B. 时域为离散有限长序列，频域也为离散有限长序列　C. 时域为离散无限长序列，频域为连续周期信号　D. 时域为离散周期序列，频域也为离散周期序列",
              "diagramSpec": null,
              "steps": [
                "第 1 步：DFT 时频域均为离散有限长（C 是 DTFT，D 是 DFS），选 B。"
              ],
              "answer": "B。"
            },
            {
              "id": "KP-12-M2",
              "originType": "original",
              "source": "原题 · chap3-1 T3 / 样卷2 二.6",
              "question": "[单选题] 有限长序列 $x(n)$ 的 $N$ 点离散傅立叶变换为 $X(k)$，下面说法正确的一项是（ ）。A. 周期为 $N$　B. 周期为 $2\\pi$　C. 隐含周期 $N$　D. 隐含周期 $2\\pi$",
              "diagramSpec": null,
              "steps": [
                "第 1 步：$N$ 点 DFT 仅在 $0\\le k\\le N-1$ 有定义，只具有隐含周期 $N$，选 C。"
              ],
              "answer": "C（隐含周期 N）。"
            },
            {
              "id": "KP-12-M3",
              "originType": "original",
              "source": "原题 · chap3-1 T5 / 样卷1 一.9",
              "question": "[单选题] 序列的 Z 变换和 DFT 的关系是（ ）。A. 序列的 N 点 DFT 是 $x(n)$ 在单位圆上的 Z 变换　B. 序列的 N 点 DFT 是 $x(n)$ 的 Z 变换在单位圆上 N 点采样　C. 序列的 N 点 DFT 是 $x(n)$ 的 Z 变换在单位圆上 N 点的等间隔采样　D. 以上都不对",
              "diagramSpec": null,
              "steps": [
                "第 1 步：抓全关键词“单位圆上”+“N 点”+“等间隔采样”，选 C。"
              ],
              "answer": "C。"
            },
            {
              "id": "KP-12-M4",
              "originType": "original",
              "source": "原题 · chap3-1 T7",
              "question": "[判断题] 序列的 DFT 变换是一种线性变换（ ）。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：DFT 为线性加权求和运算，满足可加性与齐次性，是线性变换。"
              ],
              "answer": "对（√）。"
            }
          ]
        },
        {
          "id": "KP-13",
          "name": "利用 DFT 进行频谱分析相关概念",
          "examType": "选择题",
          "scoreHint": "约 2 分",
          "howToSolve": [
            "死背核心等式链：$\\Delta F=\\frac{f_s}{N}=\\frac{1}{T_p}$、$T_p=NT_s=\\frac{N}{f_s}$、$\\Delta\\omega=\\frac{2\\pi}{N}$，做参数推算直接代公式。",
            "反向直觉牢记：**频率分辨率数值 $\\Delta F$ 越小，能区分越靠近的两个频率，频谱精度越高**。",
            "补零铁律：末尾单纯补零只能加密频域采样点（改善**栅栏效应**），**不能提高真实物理频率分辨率**（必须拉长真实观察时间 $T_p$）。",
            "防混叠双条件：时域采样防频谱混叠 $f_s\\ge 2f_{\\max}$；频域抽样防时域混叠 $N\\ge M$。"
          ],
          "formulas": [
            {
              "label": "频率分辨率与观察时长",
              "latex": "\\Delta F=\\frac{f_s}{N}=\\frac{1}{T_p},\\quad T_p=N T_s=\\frac{N}{f_s},\\quad \\Delta\\omega=\\frac{2\\pi}{N}",
              "note": "$\\Delta F$ 数值越小精度越高，只取决于真实时长 $T_p$"
            },
            {
              "label": "时频双域防混叠条件",
              "latex": "f_s\\ge 2f_{\\max}\\ (\\text{防频谱混叠}),\\qquad N\\ge M\\ (\\text{防时域混叠})",
              "note": "$f_{\\max}$ 为最高频率，$M$ 为序列长度"
            }
          ],
          "quickTable": null,
          "diagramSpec": null,
          "pitfalls": [
            "反向直觉坑：频率分辨率数值 $\\Delta F$ **越小**频谱精度越高，千万别选成“越大越高”！",
            "概念坑：单纯补零只改善【栅栏效应】，绝对【不能提高】物理频率分辨率！"
          ],
          "examples": [
            {
              "id": "KP-13-EX1",
              "originType": "original",
              "source": "原题 · chap3-3 T5",
              "question": "[单选题] 利用 DFT 进行频谱分析时，关于频率分辨率说法不正确的是（ ）。A. 数字频率分辨率可表示为 $\\Delta\\omega=\\frac{2\\pi}{N}$　B. 模拟频率分辨率可表示为 $\\Delta F=\\frac{\\Delta\\omega}{2\\pi}f_s=\\frac{f_s}{N}$　C. 分辨率数值越小，频谱的精度越高　D. 分辨率数值越大，频谱的精度越高",
              "diagramSpec": null,
              "steps": [
                "第 1 步：A、B 公式正确；$\\Delta F$ 代表相邻谱线间隔，数值越小代表能分辨的频差越精细，故 C 正确。",
                "第 2 步：D 说法与物理意义完全相反，选 D。"
              ],
              "answer": "D。"
            },
            {
              "id": "KP-13-EX2",
              "originType": "original",
              "source": "原题 · week8-1（DTMF 双音拨号）",
              "question": "电话双音拨号低频带为 697, 770, 852, 942 Hz，高频带为 1029, 1336, 1477, 1633 Hz（注：原图印 942/1029，不影响最值）。用数字方法频谱分析，试确定：(1) 最低抽样频率；(2) 最大频率分辨率；(3) 信号最短记录时间。",
              "diagramSpec": null,
              "steps": [
                "第 1 步（最低抽样频率）：最高频率 $f_{\\max}=1633\\text{ Hz}$，由奈奎斯特采样定理得 $f_{s,\\min}=2f_{\\max}=2\\times 1633=3266\\text{ Hz}$。",
                "第 2 步（最大允许频率分辨率）：找出所有相邻频点的最小差值，$770-697=73\\text{ Hz}$ 最小，故 $\\Delta F_{\\max}=73\\text{ Hz}$。",
                "第 3 步（最短记录时间）：由 $\\Delta F=\\frac{1}{T_p}$ 得 $T_{p,\\min}=\\frac{1}{73}\\approx 0.0137\\text{ s}\\ (13.70\\text{ ms})$。"
              ],
              "answer": "(1) $3266\\text{ Hz}$；(2) $73\\text{ Hz}$；(3) $\\frac{1}{73}\\text{ s}\\approx 13.70\\text{ ms}$。"
            }
          ],
          "moreExamples": [
            {
              "id": "KP-13-M1",
              "originType": "original",
              "source": "原题 · chap3-3 T1",
              "question": "[单选题] 若序列的长度为 20，要能够由频域抽样信号 $X(k)$ 恢复原序列，而不发生时域混叠现象，则频域抽样点数 $N$ 需满足的条件是（ ）。A. $N\\ge 20$　B. $N\\le 20$　C. $N\\le 40$　D. $N\\ge 40$",
              "diagramSpec": null,
              "steps": [
                "第 1 步：由频域采样定理，不发生时域混叠需满足 $N\\ge M=20$，选 A。"
              ],
              "answer": "A（$N\\ge 20$）。"
            },
            {
              "id": "KP-13-M2",
              "originType": "original",
              "source": "原题 · 样卷1 一.6 / 样卷3 一.7",
              "question": "[单选题] 若序列的长度为 $M$，要能够由频域抽样信号 $X(k)$ 恢复原序列，而不发生时域混叠现象，则频域抽样点数 $N$ 需满足的条件是（ ）。A. $N\\ge M$　B. $N\\le M$　C. $N\\le 2M$　D. $N\\ge 2M$",
              "diagramSpec": null,
              "steps": [
                "第 1 步：频域等间隔采样相当于时域以 $N$ 为周期延拓，不混叠条件为 $N\\ge M$，选 A。"
              ],
              "answer": "A（$N\\ge M$）。"
            },
            {
              "id": "KP-13-M3",
              "originType": "original",
              "source": "原题 · 样卷2 一.2",
              "question": "[填空题] 要使实信号采样后能够不失真还原，采样频率 $f_s$ 与信号最高频率 $f_m$ 关系为______。",
              "diagramSpec": null,
              "steps": [
                "第 1 步：直接填写奈奎斯特采样定理 $f_s\\ge 2f_m$（或 $f_s>2f_m$）。"
              ],
              "answer": "$f_s\\ge 2f_m$。"
            }
          ]
        }
      ]
    }
  ]
};
})();
