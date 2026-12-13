// 由 web/tools/sync_data.py 自动生成（v2.0），请勿手工修改
(function () {
  window.DSP_DATA = window.DSP_DATA || {};
  window.DSP_DATA.big_problems = {
  "version": "v2.0",
  "topics": [
    {
      "id": "BP-01",
      "kpId": "KP-02",
      "title": "线性卷积图解/表格法 + L 点循环卷积矩阵法及画波形",
      "scoreHint": "约 10 分（全卷第 1 道大题，计算 + 画图）",
      "recognize": {
        "typicalPrompt": "已知序列 $x_1(n)=R_M(n-n_0)$（表达式形式）、$x_2(n)=\\{\\underline{a},b,\\dots\\}$（集合形式），求线性卷积 $y_l(n)$ 的波形和 $L$ 点循环卷积 $y_c(n)$ 的波形。",
        "triggers": [
          "全卷第 1 道大题，给出两个有限长序列（常一式一集合）",
          "出现线性卷积符号 $*$ 与循环卷积符号 $\\circledast_L$（如 6 点/8 点）",
          "明确要求“画出波形”或“图解法/表格法求卷积波形”"
        ],
        "distinguish": "只要两序列均非单点 $\\delta(n-n_0)$ 且要求画卷积波形就用本套路；若含 $\\delta(n-n_0)$ 则直接套移位性质秒填，无须图解。"
      },
      "answerTemplate": [
        {
          "stepNo": 1,
          "label": "序列展开与定位起点",
          "template": "将表达式形式（如 $R_4(n-2)$）与集合形式（下划线标 $n=0$）统一展开为显式数值序列，并明确注明各自的非零区间 $[N_1, N_2]$ 与 $[M_1, M_2]$。",
          "formulaLatex": "R_M(n-n_0)=\\begin{cases}1, & n_0\\le n\\le n_0+M-1\\\\0, & \\text{其他}\\end{cases}"
        },
        {
          "stepNo": 2,
          "label": "线性卷积 y_l(n)（表格法/图解法）",
          "template": "先确定非零区间 $[N_1+M_1,\\ N_2+M_2]$ 及总长 $L_1+L_2-1$；采用竖式表格对位相乘求和，或画出 $x_1(m)$ 与翻转右移的 $x_2(n-m)$ 逐点相乘累加得 $y_l(n)$。",
          "formulaLatex": "y_l(n)=x_1(n)*x_2(n)=\\sum_{m=-\\infty}^{\\infty}x_1(m)x_2(n-m)"
        },
        {
          "stepNo": 3,
          "label": "L 点循环卷积 y_c(n)（矩阵法 + 混叠秒验）",
          "template": "将两序列补零至题干指定点数 $L$（$0\\le n\\le L-1$）；把循环翻转 $x_1((-n))_L$（$n=0$ 不动、其余倒序）作第 1 行，逐行循环右移构造 $L\\times L$ 矩阵右乘列向量 $\\mathbf{x}_2$。务必用“线性卷积尾部超出 $L-1$ 的项左移 $L$ 位叠回前端”做 100% 双验算！",
          "formulaLatex": "y_c(n)=x_1(n)\\circledast_L x_2(n)=\\left[\\sum_{r=-\\infty}^{\\infty}y_l(n+rL)\\right]R_L(n)"
        },
        {
          "stepNo": 4,
          "label": "规范绘制两幅离散波形图",
          "template": "分别绘制 $y_l(n)$ 与 $y_c(n)$ 的火柴杆离散波形图，必须标明横轴 $n$ 刻度与每根脉冲顶部的具体纵值（不可只写集合）。",
          "formulaLatex": "y_l(n)\\ (0\\le n\\le N_2+M_2),\\quad y_c(n)\\ (0\\le n\\le L-1)"
        }
      ],
      "rubric": [
        {
          "item": "展开输入序列并标清移位起点",
          "points": "1 分",
          "mustShow": "写出显式数值及非零区间，如 R_4(n-2) 对应 n=2,3,4,5"
        },
        {
          "item": "线性卷积逐点计算",
          "points": "3 分",
          "mustShow": "列出表格/图解叠加过程，逐点数值全对"
        },
        {
          "item": "L 点循环卷积列式与计算",
          "points": "3 分",
          "mustShow": "补零至题干指定 L，矩阵法或周期混叠法过程清晰且数值全对"
        },
        {
          "item": "绘制 y_l(n) 与 y_c(n) 波形图",
          "points": "3 分",
          "mustShow": "两幅离散火柴杆图均标出横轴 n 刻度及每点纵值"
        }
      ],
      "redLines": [
        "必须画出 $y_l(n)$ 与 $y_c(n)$ 两幅火柴杆离散波形图并标清横轴 $n$ 与纵值，只写集合必扣分。",
        "严防移位起点错位：如 $R_4(n-2)$ 对应 $n=2,3,4,5$ 为 1，而非 $n=0\\sim 3$。",
        "循环卷积点数 $L$ 以试卷题干为准（6 点/8 点不固定），切勿死背固定点数。"
      ],
      "examples": [
        {
          "id": "BP01-EX1",
          "originType": "original",
          "source": "原题 · 考点(2) & week7-2",
          "question": "已知 $x_1(n)=R_4(n-2)$，$x_2(n)=\\{\\underline{2},3,4,5,6\\}$，求线性卷积 $y_l(n)=x_1(n)*x_2(n)$ 及 $L=8$ 点循环卷积 $y_c(n)=x_1(n)\\circledast_8 x_2(n)$ 的波形。",
          "diagramSpec": {
            "type": "stem_plot",
            "title": "母题波形对照：y_l(n) 线性卷积 vs y_c(n) 8 点循环卷积",
            "params": {
              "series": [
                {
                  "name": "y_l(n) 线性卷积",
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
                  "name": "y_c(n) 8点循环卷积",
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
            "**【一、线性卷积 $y_l(n)=x_1(n)*x_2(n)$（翻转平移表格法）】**\n套公式 $y_l(n)=\\sum_{m=-\\infty}^{\\infty}x_1(m)x_2(n-m)$：$x_1(m)=R_4(m-2)$ 固定在 $m=2,3,4,5$ 不动；$x_2(m)$ 翻转为 $x_2(-m)$（`6,5,4,3,2` 落 $-4\\sim 0$），再逐行右移 $n$ 格与 $x_1(m)$ 对齐相乘相加（见下表）：",
            "**【二、8 点循环卷积 $y_c(n)=x_1(n)\\circledast_8 x_2(n)$（`考点(2)` 循环矩阵法）】补零到长度 $L=8$：**\n$x_1(n)=\\{\\underline{0},\\ 0,\\ 1,\\ 1,\\ 1,\\ 1,\\ 0,\\ 0\\}$\n$x_2(n)=\\{\\underline{2},\\ 3,\\ 4,\\ 5,\\ 6,\\ 0,\\ 0,\\ 0\\}$",
            "**构造 $8\\times 8$ 循环方阵 × 列向量：**\n第 1 行 = $x_1(n)$ 循环翻转（首位 `0` 不动，后 7 位倒序 → `[0,0,0,1,1,1,1,0]`）；\n第 2~8 行 = 上一行整体循环右移 1 位（最右挤出放最左）：$$\\begin{bmatrix}0&0&0&1&1&1&1&0\\\\0&0&0&0&1&1&1&1\\\\1&0&0&0&0&1&1&1\\\\1&1&0&0&0&0&1&1\\\\1&1&1&0&0&0&0&1\\\\1&1&1&1&0&0&0&0\\\\0&1&1&1&1&0&0&0\\\\0&0&1&1&1&1&0&0\\end{bmatrix}\\begin{bmatrix}2\\\\3\\\\4\\\\5\\\\6\\\\0\\\\0\\\\0\\end{bmatrix}$$",
            "**逐行与列向量对应相乘再相加：**\n• $y_c(0)$（第1行）$= 1\\times 5 + 1\\times 6 = \\mathbf{11}$\n• $y_c(1)$（第2行）$= 1\\times 6 = \\mathbf{6}$\n• $y_c(2)$（第3行）$= 1\\times 2 = \\mathbf{2}$\n• $y_c(3)$（第4行）$= 1\\times 2 + 1\\times 3 = \\mathbf{5}$\n• $y_c(4)$（第5行）$= 2 + 3 + 4 = \\mathbf{9}$\n• $y_c(5)$（第6行）$= 2 + 3 + 4 + 5 = \\mathbf{14}$\n• $y_c(6)$（第7行）$= 3 + 4 + 5 + 6 = \\mathbf{18}$\n• $y_c(7)$（第8行）$= 4 + 5 + 6 = \\mathbf{15}$"
          ],
          "answer": "$y_l(n)=\\{\\underline{0},0,2,5,9,14,18,15,11,6\\}\\ (n=0\\sim 9)$；$y_c(n)=\\{\\underline{11},6,2,5,9,14,18,15\\}\\ (n=0\\sim 7)$（必附两幅波形图）。",
          "tables": [
            {
              "afterStep": 1,
              "highlightFirstRow": true,
              "title": "线性卷积翻转平移表（第 1 行不动，下面每行右移 1 格找重合相乘求和）",
              "headers": [
                "序列 \\ $m$",
                "-4",
                "-3",
                "-2",
                "-1",
                "0",
                "1",
                "2",
                "3",
                "4",
                "5",
                "结果 $y_l(n)$"
              ],
              "rows": [
                [
                  "**$x_1(m)$ 不动**",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "**1**",
                  "**1**",
                  "**1**",
                  "**1**",
                  "—"
                ],
                [
                  "$x_2(-m)$ ($n=0$)",
                  "6",
                  "5",
                  "4",
                  "3",
                  "2",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "无重合 → **0**"
                ],
                [
                  "$x_2(-m+1)$ ($n=1$)",
                  "",
                  "6",
                  "5",
                  "4",
                  "3",
                  "2",
                  "",
                  "",
                  "",
                  "",
                  "无重合 → **0**"
                ],
                [
                  "$x_2(-m+2)$ ($n=2$)",
                  "",
                  "",
                  "6",
                  "5",
                  "4",
                  "3",
                  "**2**",
                  "",
                  "",
                  "",
                  "$1\\times 2=$ **2**"
                ],
                [
                  "$x_2(-m+3)$ ($n=3$)",
                  "",
                  "",
                  "",
                  "6",
                  "5",
                  "4",
                  "**3**",
                  "**2**",
                  "",
                  "",
                  "$3+2=$ **5**"
                ],
                [
                  "$x_2(-m+4)$ ($n=4$)",
                  "",
                  "",
                  "",
                  "",
                  "6",
                  "5",
                  "**4**",
                  "**3**",
                  "**2**",
                  "",
                  "$4+3+2=$ **9**"
                ],
                [
                  "$x_2(-m+5)$ ($n=5$)",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "6",
                  "**5**",
                  "**4**",
                  "**3**",
                  "**2**",
                  "$5+4+3+2=$ **14**"
                ],
                [
                  "$x_2(-m+6)$ ($n=6$)",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "**6**",
                  "**5**",
                  "**4**",
                  "**3**",
                  "$6+5+4+3=$ **18**"
                ],
                [
                  "$x_2(-m+7)$ ($n=7$)",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "**6**",
                  "**5**",
                  "**4**",
                  "$6+5+4=$ **15**"
                ],
                [
                  "$x_2(-m+8)$ ($n=8$)",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "**6**",
                  "**5**",
                  "$6+5=$ **11**"
                ],
                [
                  "$x_2(-m+9)$ ($n=9$)",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "**6**",
                  "$1\\times 6=$ **6**"
                ]
              ]
            }
          ]
        },
        {
          "id": "BP01-EX2",
          "originType": "original",
          "source": "原题 · week2-2",
          "question": "已知序列 $x(n)=\\{-1,\\underline{3},0,2\\}$，$h(n)=\\{\\underline{5},3,1\\}$，画出两个序列的波形，并用图解法求线性卷积的波形 $y(n)$。",
          "diagramSpec": {
            "type": "stem_plot",
            "title": "week2-2 线性卷积波形 y(n)（n = -1 ~ 4）",
            "params": {
              "series": [
                {
                  "name": "y(n) = x(n)*h(n)",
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
            "**固定 $x(m)$，翻转平移 $h(n-m)$ 列表求和：**\n$x(m)=\\{-1,\\underline{3},0,2\\}$ 固定在 $m=-1,0,1,2$；$h(m)=\\{\\underline{5},3,1\\}$ 翻转为 $h(-m)=\\{1,3,\\underline{5}\\}$（落 $m=-2,-1,0$），左右平移 $n$ 格与 $x(m)$ 重合项相乘相加（见下表）：",
            "**画出离散波形图：**\n分别画出 $x(n)$、$h(n)$ 与 $y(n)=\\{-5,\\underline{12},8,13,6,2\\}$ 的竖杆圆点图，注意 $n=-1$ 处值 `-5` 画在横轴下方（见下方参考图）。"
          ],
          "answer": "$y(n)=\\{-5,\\underline{12},8,13,6,2\\}\\ (n=-1,0,1,2,3,4)$（须附波形图）。",
          "tables": [
            {
              "afterStep": 1,
              "highlightFirstRow": true,
              "title": "翻转平移计算表（$n\\le -2$ 与 $n\\ge 5$ 无重合均为 0）",
              "headers": [
                "序列 \\ $m$",
                "-3",
                "-2",
                "-1",
                "0",
                "1",
                "2",
                "结果 $y(n)$"
              ],
              "rows": [
                [
                  "**$x(m)$ 不动**",
                  "",
                  "",
                  "**-1**",
                  "**3**",
                  "**0**",
                  "**2**",
                  "—"
                ],
                [
                  "$h(-1-m)$ ($n=-1$)",
                  "1",
                  "3",
                  "**5**",
                  "",
                  "",
                  "",
                  "$(-1)\\times 5=$ **-5**"
                ],
                [
                  "$h(-m)$ ($n=0$)",
                  "",
                  "1",
                  "**3**",
                  "**5**",
                  "",
                  "",
                  "$(-1)\\times 3+3\\times 5=$ **12**"
                ],
                [
                  "$h(1-m)$ ($n=1$)",
                  "",
                  "",
                  "**1**",
                  "**3**",
                  "**5**",
                  "",
                  "$(-1)\\times 1+3\\times 3+0=$ **8**"
                ],
                [
                  "$h(2-m)$ ($n=2$)",
                  "",
                  "",
                  "",
                  "**1**",
                  "**3**",
                  "**5**",
                  "$3\\times 1+0+2\\times 5=$ **13**"
                ],
                [
                  "$h(3-m)$ ($n=3$)",
                  "",
                  "",
                  "",
                  "",
                  "**1**",
                  "**3**",
                  "$0+2\\times 3=$ **6**"
                ],
                [
                  "$h(4-m)$ ($n=4$)",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "**1**",
                  "$2\\times 1=$ **2**"
                ]
              ]
            }
          ]
        }
      ],
      "moreExamples": [
        {
          "id": "BP01-EX3",
          "originType": "original",
          "source": "原题 · 样卷3 五",
          "question": "求序列 $R_4(n)$ 和 $R_5(n)$ 的卷积波形 $y(n)$。",
          "diagramSpec": {
            "type": "stem_plot",
            "title": "样卷3 五：R_4(n)*R_5(n) 梯形卷积波形",
            "params": {
              "series": [
                {
                  "name": "y(n) = R_4(n)*R_5(n)",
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
            "**固定 $R_4(m)$，翻转平移 $R_5(n-m)$ 列表数重合个数：**\n$x_1(m)=R_4(m)$ 固定在 $m=0,1,2,3$ 为 4 个 `1`；$x_2(m)=R_5(m)$ 翻转为 $x_2(-m)$（$m=-4\\sim 0$ 为 5 个 `1`），逐行右移 $n$ 格数重合个数（见下表）：",
            "**画出对称梯形离散波形图：**\n在 $n=0\\sim 7$ 画出独立竖杆圆点图，并在每个圆点旁标清 `1, 2, 3, 4, 4, 3, 2, 1`（见下方参考图）。"
          ],
          "answer": "$y(n)=\\{\\underline{1},2,3,4,4,3,2,1\\}\\ (n=0\\sim 7)$（须附波形图）。",
          "tables": [
            {
              "afterStep": 1,
              "highlightFirstRow": true,
              "title": "翻转平移计算表（两矩形序列卷积呈对称梯形）",
              "headers": [
                "序列 \\ $m$",
                "-4",
                "-3",
                "-2",
                "-1",
                "0",
                "1",
                "2",
                "3",
                "结果 $y(n)$"
              ],
              "rows": [
                [
                  "**$R_4(m)$ 不动**",
                  "",
                  "",
                  "",
                  "",
                  "**1**",
                  "**1**",
                  "**1**",
                  "**1**",
                  "—"
                ],
                [
                  "$n=0$",
                  "1",
                  "1",
                  "1",
                  "1",
                  "**1**",
                  "",
                  "",
                  "",
                  "**1**"
                ],
                [
                  "$n=1$",
                  "",
                  "1",
                  "1",
                  "1",
                  "**1**",
                  "**1**",
                  "",
                  "",
                  "**2**"
                ],
                [
                  "$n=2$",
                  "",
                  "",
                  "1",
                  "1",
                  "**1**",
                  "**1**",
                  "**1**",
                  "",
                  "**3**"
                ],
                [
                  "$n=3$",
                  "",
                  "",
                  "",
                  "1",
                  "**1**",
                  "**1**",
                  "**1**",
                  "**1**",
                  "**4**"
                ],
                [
                  "$n=4$",
                  "",
                  "",
                  "",
                  "",
                  "**1**",
                  "**1**",
                  "**1**",
                  "**1**",
                  "**4**"
                ],
                [
                  "$n=5$",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "**1**",
                  "**1**",
                  "**1**",
                  "**3**"
                ],
                [
                  "$n=6$",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "**1**",
                  "**1**",
                  "**2**"
                ],
                [
                  "$n=7$",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "**1**",
                  "**1**"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "BP-02",
      "kpId": "KP-06",
      "title": "序列 DTFT + Z 变换 + N 点 DFT 同题三连求",
      "scoreHint": "约 8~10 分（Chap-2/3 合并核心大题）",
      "recognize": {
        "typicalPrompt": "已知序列 $x(n)=R_M(n)$（或 $\\delta(n-n_0)$），分别求序列的 DTFT $X(e^{j\\omega})$、Z 变换 $X(z)$ 以及 $N$ 点 DFT 变换 $X(k)$ 的表达式。",
        "triggers": [
          "仅给单个序列 $x(n)$（如 $R_4(n)$、$R_6(n)$、$\\delta(n-2)$），无差分方程",
          "同题连问 DTFT $X(e^{j\\omega})$、ZT $X(z)$、$N$ 点 DFT $X(k)$",
          "题干给定具体点数 $N$（如 8 点、10 点、16 点）"
        ],
        "distinguish": "只对单个序列求正变换（无系统差分方程）用本套路；若给定含 $y(n)$ 的差分方程求响应，转用 BP-03。"
      },
      "answerTemplate": [
        {
          "stepNo": 1,
          "label": "求 DTFT X(e^{jω})",
          "template": "写出 DTFT 定义式并代入非零区间；若为等比级数（如矩形序列 $R_M(n)$），利用求和公式提取半角相位因子化为正弦比形式，注明 $\\omega=2m\\pi$ 处的极限值 $M$。",
          "formulaLatex": "X(e^{j\\omega})=\\sum_{n=0}^{M-1}e^{-j\\omega n}=\\frac{1-e^{-jM\\omega}}{1-e^{-j\\omega}}=e^{-j\\frac{M-1}{2}\\omega}\\frac{\\sin(M\\omega/2)}{\\sin(\\omega/2)}"
        },
        {
          "stepNo": 2,
          "label": "求 Z 变换 X(z) 及收敛域 ROC",
          "template": "写出 Z 变换定义式并化简；**紧随其后务必写出收敛域 ROC**（有限长因果序列 $R_M(n)$ 写 $|z|>0$；无限长 $a^n u(n)$ 写 $|z|>|a|$）。",
          "formulaLatex": "X(z)=\\sum_{n=0}^{M-1}z^{-n}=\\frac{1-z^{-M}}{1-z^{-1}},\\quad \\text{ROC: }|z|>0"
        },
        {
          "stepNo": 3,
          "label": "求 N 点 DFT X(k)（必须代入具体 N）",
          "template": "利用定义式或频域采样关系 $X(k)=X(e^{j\\omega})\\big|_{\\omega=\\frac{2\\pi}{N}k}$，**立即将题干给定的具体数字 $N$（如 8 或 10）代入底数与范围**，结尾写明 $k=0,1,\\dots,N-1$ 的具体数值！",
          "formulaLatex": "X(k)=\\sum_{n=0}^{N-1}x(n)W_N^{kn}=X(e^{j\\omega})\\Big|_{\\omega=\\frac{2\\pi}{N}k},\\quad k=0,1,\\dots,N-1"
        }
      ],
      "rubric": [
        {
          "item": "DTFT 表达式",
          "points": "3 分",
          "mustShow": "定义式正确，等比求和或正弦比闭合式无误"
        },
        {
          "item": "Z 变换表达式 + ROC",
          "points": "3 分",
          "mustShow": "X(z) 正确（2分）+ 明确写出收敛域 ROC（1分，漏写必扣）"
        },
        {
          "item": "N 点 DFT 表达式 + k 范围",
          "points": "4 分",
          "mustShow": "代入具体数字 N（3分）+ 写出具体 k=0,1,...,N-1 范围（1分，留字母必扣）"
        }
      ],
      "redLines": [
        "Z 变换 $X(z)$ 后必须紧跟收敛域 ROC（有限长因果序列为 $|z|>0$），漏写必扣分。",
        "DFT 表达式必须代入具体数字 $N$ 并写明 $k=0,1,\\dots,N-1$ 具体范围，严禁保留字母 $N$。"
      ],
      "examples": [
        {
          "id": "BP02-EX1",
          "originType": "original",
          "source": "原题 · 样卷3 六",
          "question": "已知序列 $x(n)=R_4(n)$，求序列的 DTFT 变换 $X(e^{j\\omega})$、Z 变换 $X(z)$ 以及 8 点的 DFT 变换 $X(k)$。",
          "diagramSpec": null,
          "steps": [
            "**(1) DTFT**：$x(n)=R_4(n)$ 仅在 $n=0,1,2,3$ 为 $1$，套等比求和 $\\sum_{n=0}^{3}(e^{-j\\omega})^n=\\frac{1-e^{-j4\\omega}}{1-e^{-j\\omega}}$；分子提 $e^{-j2\\omega}$、分母提 $e^{-j\\omega/2}$ 再用 $e^{jx}-e^{-jx}=2j\\sin x$ 化简得 $e^{-j\\frac{3}{2}\\omega}\\frac{\\sin(2\\omega)}{\\sin(\\omega/2)}$（当 $\\omega=2m\\pi$ 时分母为 0，直接回原和得 $4$）。",
            "**(2) Z 变换**：把 DTFT 中的 $e^{-j\\omega}$ 直接换成 $z^{-1}$：$X(z)=\\sum_{n=0}^{3}z^{-n}=\\frac{1-z^{-4}}{1-z^{-1}}=1+z^{-1}+z^{-2}+z^{-3}$，有限长非正幂必须补写收敛域 **ROC：$|z|>0$**。",
            "**(3) 8 点 DFT**：把 DTFT 中的 $\\omega$ 直接换成 $\\frac{2\\pi}{8}k=\\frac{\\pi}{4}k$：$X(k)=\\sum_{n=0}^{3}W_8^{kn}=e^{-j\\frac{3\\pi}{8}k}\\frac{\\sin(\\frac{\\pi}{2}k)}{\\sin(\\frac{\\pi}{8}k)}$，**必须写明具体范围 $k=0,1,\\dots,7$**（$k=0$ 时 $X(0)=4$）。"
          ],
          "answer": "$X(e^{j\\omega})=e^{-j\\frac{3}{2}\\omega}\\frac{\\sin(2\\omega)}{\\sin(\\omega/2)}$；$X(z)=\\frac{1-z^{-4}}{1-z^{-1}}\\ (|z|>0)$；$X(k)=e^{-j\\frac{3\\pi}{8}k}\\frac{\\sin(\\frac{\\pi}{2}k)}{\\sin(\\frac{\\pi}{8}k)}\\ (k=0,1,\\dots,7)$。",
          "examWrite": [
            "**解：**",
            "**(1) DTFT：**\n$$X(e^{j\\omega})=\\sum_{n=0}^{3}e^{-j\\omega n}=\\frac{1-e^{-j4\\omega}}{1-e^{-j\\omega}}=e^{-j\\frac{3}{2}\\omega}\\frac{\\sin(2\\omega)}{\\sin(\\omega/2)}$$（当 $\\omega=2m\\pi$ 时，$X(e^{j\\omega})=4$）",
            "**(2) Z 变换：**\n$$X(z)=\\sum_{n=0}^{3}z^{-n}=\\frac{1-z^{-4}}{1-z^{-1}}=1+z^{-1}+z^{-2}+z^{-3},\\qquad \\text{ROC: }|z|>0$$",
            "**(3) 8 点 DFT：**\n$$X(k)=\\sum_{n=0}^{3}W_8^{kn}=\\frac{1-e^{-j\\pi k}}{1-e^{-j\\frac{\\pi}{4}k}}=e^{-j\\frac{3\\pi}{8}k}\\frac{\\sin\\left(\\frac{\\pi}{2}k\\right)}{\\sin\\left(\\frac{\\pi}{8}k\\right)},\\qquad k=0,1,\\dots,7$$（当 $k=0$ 时，$X(0)=4$）"
          ],
          "notes": [
            "**为什么求和只从 $n=0$ 加到 $n=3$？**\n$R_4(n)$ 是长度 4 的矩形序列，只在 $n=0,1,2,3$ 这 4 个点等于 `1`，其他位置全是 `0`。所以 DTFT 定义 $\\sum_{n=-\\infty}^{\\infty}x(n)e^{-j\\omega n}$ 里的其余项全乘 `0` 消失，只剩 $1 + e^{-j\\omega} + e^{-j2\\omega} + e^{-j3\\omega}$。",
            "**$\\frac{1-e^{-j4\\omega}}{1-e^{-j\\omega}}$ 是怎么算出来的？**\n这 4 项是首项 $a_1=1$、公比 $q=e^{-j\\omega}$、共 $4$ 项的高中等比数列，直接套公式 $S_4=\\frac{a_1(1-q^4)}{1-q}=\\frac{1-(e^{-j\\omega})^4}{1-e^{-j\\omega}}=\\frac{1-e^{-j4\\omega}}{1-e^{-j\\omega}}$。",
            "**怎么从指数分数化成 $e^{-j\\frac{3}{2}\\omega}\\frac{\\sin(2\\omega)}{\\sin(\\omega/2)}$？（核心变形！）**\n目标是凑出欧拉公式 $e^{jx}-e^{-jx}=2j\\sin x$，方法叫**提一半指数**：\n• 分子 $1-e^{-j4\\omega}$ 提一半 $e^{-j2\\omega}$ 出来：因为 $1=e^{-j2\\omega}\\cdot e^{+j2\\omega}$，所以分子 $=e^{-j2\\omega}(e^{j2\\omega}-e^{-j2\\omega})=e^{-j2\\omega}\\cdot 2j\\sin(2\\omega)$；\n• 分母 $1-e^{-j\\omega}$ 提一半 $e^{-j\\omega/2}$ 出来：分母 $=e^{-j\\omega/2}(e^{j\\omega/2}-e^{-j\\omega/2})=e^{-j\\omega/2}\\cdot 2j\\sin(\\omega/2)$；\n• 上下一除：$2j$ 消掉；前面的指数相除等于指数相减 $\\frac{e^{-j2\\omega}}{e^{-j\\omega/2}}=e^{-j(2-0.5)\\omega}=e^{-j\\frac{3}{2}\\omega}$；后面留下 $\\frac{\\sin(2\\omega)}{\\sin(\\omega/2)}$。",
            "**为什么要补写“$\\omega=2m\\pi$ 时等于 4”？**\n把 $\\omega=0$（或 $2\\pi$）代进 $\\frac{\\sin(2\\omega)}{\\sin(\\omega/2)}$ 会得到 $\\frac{0}{0}$ 没意义！遇到 $\\frac{0}{0}$ 直接回到最初的 4 项和 $1+e^0+e^0+e^0=1+1+1+1=4$。",
            "**第 (2) 问 Z 变换怎么来？ROC 为什么是 $|z|>0$？**\n把 DTFT 里的 $e^{-j\\omega}$ 换成 $z^{-1}$ 就直接得到 $X(z)=1+z^{-1}+z^{-2}+z^{-3}=1+\\frac{1}{z}+\\frac{1}{z^2}+\\frac{1}{z^3}$。因为只有 4 个有限项、分母只出现 $z$，只要 $z\\neq 0$ 就绝不会发散到无穷大，所以收敛域 ROC 是 $|z|>0$。",
            "**第 (3) 问 8 点 DFT 怎么来的？**\n$N$ 点 DFT 就是把 DTFT 的连续频率 $\\omega$ 在 $[0,2\\pi)$ 等分 $N$ 份取点，直接令 $\\omega=\\frac{2\\pi}{N}k$。本题 $N=8$，令 $\\omega=\\frac{2\\pi}{8}k=\\frac{\\pi}{4}k$ 代进第 (1) 问结果：$-j\\frac{3}{2}\\cdot\\frac{\\pi}{4}k=-j\\frac{3\\pi}{8}k$，$2\\omega=\\frac{\\pi}{2}k$，$\\omega/2=\\frac{\\pi}{8}k$；$k=0$ 时同样是 $\\frac{0}{0}$，回原和得 $4$；必须写明具体下标 $k=0,1,\\dots,7$。"
          ]
        },
        {
          "id": "BP02-EX2",
          "originType": "original",
          "source": "原题 · week7-1",
          "question": "(1) 求序列 $R_6(n)$ 的 10 点 DFT $X(k)$；(2) 求序列 $\\delta(n-2)$ 的 8 点 DFT $X(k)$。",
          "diagramSpec": null,
          "steps": [
            "(1) 代入 $N=10$：$X(k)=\\sum_{n=0}^{5}W_{10}^{kn}=\\frac{1-e^{-j\\frac{6\\pi}{5}k}}{1-e^{-j\\frac{\\pi}{5}k}}=e^{-j\\frac{\\pi}{2}k}\\frac{\\sin(\\frac{3\\pi}{5}k)}{\\sin(\\frac{\\pi}{10}k)}$，$k=0,1,\\dots,9$（$X(0)=6$）。",
            "(2) 代入 $N=8$ 并利用 $\\delta$ 筛选性：$X(k)=\\sum_{n=0}^{7}\\delta(n-2)W_8^{kn}=W_8^{2k}=e^{-j\\frac{\\pi}{2}k}=(-j)^k$，$k=0,1,\\dots,7$。"
          ],
          "answer": "(1) $X(k)=e^{-j\\frac{\\pi}{2}k}\\frac{\\sin(\\frac{3\\pi}{5}k)}{\\sin(\\frac{\\pi}{10}k)}\\ (k=0,\\dots,9)$；(2) $X(k)=W_8^{2k}=e^{-j\\frac{\\pi}{2}k}\\ (k=0,\\dots,7)$。",
          "examWrite": [
            "**解：**",
            "**(1)** $x_1(n)=R_6(n)$ 的 10 点 DFT（$N=10$）：\n$$X_1(k)=\\sum_{n=0}^{5}W_{10}^{kn}=\\frac{1-e^{-j\\frac{6\\pi}{5}k}}{1-e^{-j\\frac{\\pi}{5}k}}=e^{-j\\frac{\\pi}{2}k}\\frac{\\sin\\left(\\frac{3\\pi}{5}k\\right)}{\\sin\\left(\\frac{\\pi}{10}k\\right)},\\qquad k=0,1,\\dots,9$$（当 $k=0$ 时，$X_1(0)=6$）",
            "**(2)** $x_2(n)=\\delta(n-2)$ 的 8 点 DFT（$N=8$）：\n$$X_2(k)=\\sum_{n=0}^{7}\\delta(n-2)W_8^{kn}=W_8^{2k}=e^{-j\\frac{\\pi}{2}k}=(-j)^k,\\qquad k=0,1,\\dots,7$$"
          ],
          "notes": [
            "**第 (1) 问：为什么求和只从 $n=0$ 加到 $n=5$？**\n$R_6(n)$ 只在 $n=0,1,2,3,4,5$ 这 6 个点等于 `1`，虽然是 10 点 DFT（定义从 $n=0$ 加到 $9$），但 $n=6,7,8,9$ 处 $x_1(n)=0$，所以只加前 6 项：$\\sum_{n=0}^{5}W_{10}^{kn}$。",
            "**$W_{10}^{kn}$ 是什么？等比求和怎么变出 $\\frac{1-e^{-j\\frac{6\\pi}{5}k}}{1-e^{-j\\frac{\\pi}{5}k}}$？**\n旋转因子 $W_{10}=e^{-j\\frac{2\\pi}{10}}=e^{-j\\frac{\\pi}{5}}$，所以公比 $q=W_{10}^k=e^{-j\\frac{\\pi}{5}k}$。一共 6 项，套等比求和 $\\frac{1-q^6}{1-q}=\\frac{1-e^{-j\\frac{6\\pi}{5}k}}{1-e^{-j\\frac{\\pi}{5}k}}$。",
            "**提半角怎么变成 $e^{-j\\frac{\\pi}{2}k}\\frac{\\sin(\\frac{3\\pi}{5}k)}{\\sin(\\frac{\\pi}{10}k)}$？**\n• 分子指数是 $-j\\frac{6\\pi}{5}k$，提一半 $e^{-j\\frac{3\\pi}{5}k}$ 出来，括号化成 $2j\\sin(\\frac{3\\pi}{5}k)$；\n• 分母指数是 $-j\\frac{\\pi}{5}k$，提一半 $e^{-j\\frac{\\pi}{10}k}$ 出来，括号化成 $2j\\sin(\\frac{\\pi}{10}k)$；\n• 前面指数相减：$-j(\\frac{3\\pi}{5}-\\frac{\\pi}{10})k=-j\\frac{5\\pi}{10}k=-j\\frac{\\pi}{2}k$；约掉 $2j$ 即得最终闭式；$k=0$ 时分母为 0，回原和得 6 个 1 相加 $=6$，并写清 $k=0,1,\\dots,9$。",
            "**第 (2) 问：$\\delta(n-2)$ 的 8 点 DFT 怎么一步算出来？**\n单位脉冲 $\\delta(n-2)$ 只有在 $n-2=0$（即 $n=2$）这一点等于 `1`，其他 7 个点全是 `0`！所以求和 $\\sum_{n=0}^{7}\\delta(n-2)W_8^{kn}$ 里只有 $n=2$ 一项留下来：$1\\cdot W_8^{2k}$。",
            "**为什么 $W_8^{2k}=e^{-j\\frac{\\pi}{2}k}=(-j)^k$？**\n因为 $W_8=e^{-j\\frac{2\\pi}{8}}=e^{-j\\frac{\\pi}{4}}$，平方得 $W_8^2=e^{-j\\frac{\\pi}{2}}=\\cos(\\frac{\\pi}{2})-j\\sin(\\frac{\\pi}{2})=-j$，所以 $W_8^{2k}=(-j)^k$，最后写明 $k=0,1,\\dots,7$。"
          ]
        }
      ],
      "moreExamples": [
        {
          "id": "BP02-EX3",
          "originType": "original",
          "source": "原题 · 样卷1 五",
          "question": "已知 $x(n)=R_4(n)$，分别求 $N=8$ 和 $N=16$ 点的 DFT。",
          "diagramSpec": null,
          "steps": [
            "通用式：$X(k)=\\sum_{n=0}^{3}W_N^{kn}=e^{-j\\frac{3\\pi}{N}k}\\frac{\\sin(\\frac{4\\pi}{N}k)}{\\sin(\\frac{\\pi}{N}k)}$，$k=0,1,\\dots,N-1$（$X(0)=4$）。",
            "代入 $N=8$：$X_8(k)=e^{-j\\frac{3\\pi}{8}k}\\frac{\\sin(\\frac{\\pi}{2}k)}{\\sin(\\frac{\\pi}{8}k)}\\ (k=0,1,\\dots,7)$。",
            "代入 $N=16$：$X_{16}(k)=e^{-j\\frac{3\\pi}{16}k}\\frac{\\sin(\\frac{\\pi}{4}k)}{\\sin(\\frac{\\pi}{16}k)}\\ (k=0,1,\\dots,15)$。"
          ],
          "answer": "$X_8(k)=e^{-j\\frac{3\\pi}{8}k}\\frac{\\sin(\\frac{\\pi}{2}k)}{\\sin(\\frac{\\pi}{8}k)}\\ (0\\le k\\le 7)$；$X_{16}(k)=e^{-j\\frac{3\\pi}{16}k}\\frac{\\sin(\\frac{\\pi}{4}k)}{\\sin(\\frac{\\pi}{16}k)}\\ (0\\le k\\le 15)$。",
          "examWrite": [
            "**解：** 对 $x(n)=R_4(n)$，其 $N$ 点 DFT 为：\n$$X(k)=\\sum_{n=0}^{3}W_N^{kn}=\\frac{1-e^{-j\\frac{8\\pi}{N}k}}{1-e^{-j\\frac{2\\pi}{N}k}}=e^{-j\\frac{3\\pi}{N}k}\\frac{\\sin\\left(\\frac{4\\pi}{N}k\\right)}{\\sin\\left(\\frac{\\pi}{N}k\\right)}$$",
            "**(1) 当 $N=8$ 时：**\n$$X_8(k)=e^{-j\\frac{3\\pi}{8}k}\\frac{\\sin\\left(\\frac{\\pi}{2}k\\right)}{\\sin\\left(\\frac{\\pi}{8}k\\right)},\\qquad k=0,1,\\dots,7$$（$X_8(0)=4$）",
            "**(2) 当 $N=16$ 时：**\n$$X_{16}(k)=e^{-j\\frac{3\\pi}{16}k}\\frac{\\sin\\left(\\frac{\\pi}{4}k\\right)}{\\sin\\left(\\frac{\\pi}{16}k\\right)},\\qquad k=0,1,\\dots,15$$（$X_{16}(0)=4$）"
          ],
          "notes": [
            "**为什么要先推含 $N$ 的通式？**\n题目要算两次（$N=8$ 和 $N=16$），都是同一个序列 $R_4(n)$（只在 $n=0,1,2,3$ 为 `1`），先用字母 $N$ 推一遍，再分别把 $N=8$ 和 $N=16$ 塞进去最省力且不易错。",
            "**含 $N$ 的等比求和与提半角怎么算？**\n旋转因子 $W_N=e^{-j\\frac{2\\pi}{N}}$，公比 $q=W_N^k=e^{-j\\frac{2\\pi}{N}k}$，共 4 项：$\\sum_{n=0}^{3}q^n=\\frac{1-q^4}{1-q}=\\frac{1-e^{-j\\frac{8\\pi}{N}k}}{1-e^{-j\\frac{2\\pi}{N}k}}$。\n• 分子提一半 $e^{-j\\frac{4\\pi}{N}k}$，括号变成 $2j\\sin(\\frac{4\\pi}{N}k)$；\n• 分母提一半 $e^{-j\\frac{\\pi}{N}k}$，括号变成 $2j\\sin(\\frac{\\pi}{N}k)$；\n• 指数相减 $-j(\\frac{4\\pi}{N}-\\frac{\\pi}{N})k=-j\\frac{3\\pi}{N}k$，约掉 $2j$ 即得通式 $e^{-j\\frac{3\\pi}{N}k}\\frac{\\sin(\\frac{4\\pi}{N}k)}{\\sin(\\frac{\\pi}{N}k)}$。",
            "**代入 $N=8$ 约分检查：**\n$\\frac{3\\pi}{8}$ 不可约；$\\frac{4\\pi}{8}=\\frac{\\pi}{2}$；$\\frac{\\pi}{8}$ 不可约；下标写清 $k=0,1,\\dots,7$，$k=0$ 回原和等于 $4$。",
            "**代入 $N=16$ 约分检查：**\n$\\frac{3\\pi}{16}$ 不可约；$\\frac{4\\pi}{16}=\\frac{\\pi}{4}$；$\\frac{\\pi}{16}$ 不可约；下标写清 $k=0,1,\\dots,15$，$k=0$ 回原和等于 $4$。"
          ]
        },
        {
          "id": "BP02-EX4",
          "originType": "original",
          "source": "原题 · 样卷2 五",
          "question": "分别求序列 $x_1(n)=\\delta(n)$ 和 $x_2(n)=R_4(n)$ 的 8 点 DFT。",
          "diagramSpec": null,
          "steps": [
            "$x_1(n)=\\delta(n)$：$X_1(k)=\\sum_{n=0}^{7}\\delta(n)W_8^{kn}=1$，$k=0,1,\\dots,7$（即 $R_8(k)$）。",
            "$x_2(n)=R_4(n)$：$X_2(k)=\\sum_{n=0}^{3}W_8^{kn}=e^{-j\\frac{3\\pi}{8}k}\\frac{\\sin(\\frac{\\pi}{2}k)}{\\sin(\\frac{\\pi}{8}k)}$，$k=0,1,\\dots,7$（$X_2(0)=4$）。"
          ],
          "answer": "$X_1(k)=1\\ (0\\le k\\le 7)$；$X_2(k)=e^{-j\\frac{3\\pi}{8}k}\\frac{\\sin(\\frac{\\pi}{2}k)}{\\sin(\\frac{\\pi}{8}k)}\\ (0\\le k\\le 7)$。",
          "examWrite": [
            "**解：**",
            "**(1)** $x_1(n)=\\delta(n)$ 的 8 点 DFT：\n$$X_1(k)=\\sum_{n=0}^{7}\\delta(n)W_8^{kn}=W_8^{0}=1,\\qquad k=0,1,\\dots,7$$",
            "**(2)** $x_2(n)=R_4(n)$ 的 8 点 DFT：\n$$X_2(k)=\\sum_{n=0}^{3}W_8^{kn}=\\frac{1-e^{-j\\pi k}}{1-e^{-j\\frac{\\pi}{4}k}}=e^{-j\\frac{3\\pi}{8}k}\\frac{\\sin\\left(\\frac{\\pi}{2}k\\right)}{\\sin\\left(\\frac{\\pi}{8}k\\right)},\\qquad k=0,1,\\dots,7$$（当 $k=0$ 时，$X_2(0)=4$）"
          ],
          "notes": [
            "**第 (1) 问：为什么 $\\delta(n)$ 的 8 点 DFT 恒等于 `1`？**\n单位脉冲 $\\delta(n)$ 只在 $n=0$ 时等于 `1`，在 $n=1,2,\\dots,7$ 全是 `0`。代入定义 $\\sum_{n=0}^{7}\\delta(n)W_8^{kn}$，只剩 $n=0$ 这一项：$1\\cdot W_8^{k\\cdot 0}=W_8^0=e^0=1$。不管 $k$ 取 $0\\sim 7$ 哪个数，结果都是 `1`（记住写明 $k=0,1,\\dots,7$）。",
            "**第 (2) 问：$R_4(n)$ 的 8 点 DFT 怎么一步步算？**\n$R_4(n)$ 在 $n=0,1,2,3$ 为 `1`，其余为 `0`，故 $X_2(k)=\\sum_{n=0}^{3}W_8^{kn}$。因 $W_8=e^{-j\\frac{2\\pi}{8}}=e^{-j\\frac{\\pi}{4}}$，公比 $q=e^{-j\\frac{\\pi}{4}k}$，套 4 项等比求和得 $\\frac{1-e^{-j\\pi k}}{1-e^{-j\\frac{\\pi}{4}k}}$。",
            "**提半角约分细节：**\n分子提一半 $e^{-j\\frac{\\pi}{2}k}$ 得 $e^{-j\\frac{\\pi}{2}k}\\cdot 2j\\sin(\\frac{\\pi}{2}k)$；分母提一半 $e^{-j\\frac{\\pi}{8}k}$ 得 $e^{-j\\frac{\\pi}{8}k}\\cdot 2j\\sin(\\frac{\\pi}{8}k)$；前指数相减 $-j(\\frac{4\\pi}{8}-\\frac{\\pi}{8})k=-j\\frac{3\\pi}{8}k$，约掉 $2j$ 即得结果；$k=0$ 时为 $\\frac{0}{0}$，回原和 $1+1+1+1=4$。"
          ]
        },
        {
          "id": "BP02-EX5",
          "originType": "original",
          "source": "原题 · 样卷1 四 & 样卷2 四",
          "question": "设 $x_1(n)=R_N(n)$、$x_2(n)=R_6(n)$，分别求它们的 Z 变换及收敛域。",
          "diagramSpec": null,
          "steps": [
            "$X_1(z)=\\sum_{n=0}^{N-1}z^{-n}=\\frac{1-z^{-N}}{1-z^{-1}}$，仅含非正幂故 ROC 为 $|z|>0$。",
            "$X_2(z)=\\sum_{n=0}^{5}z^{-n}=\\frac{1-z^{-6}}{1-z^{-1}}=1+z^{-1}+\\cdots+z^{-5}$，ROC 为 $|z|>0$。"
          ],
          "answer": "$X_1(z)=\\frac{1-z^{-N}}{1-z^{-1}}\\ (|z|>0)$；$X_2(z)=\\frac{1-z^{-6}}{1-z^{-1}}\\ (|z|>0)$。",
          "examWrite": [
            "**解：**",
            "**(1)** $x_1(n)=R_N(n)$ 的 Z 变换：\n$$X_1(z)=\\sum_{n=0}^{N-1}z^{-n}=\\frac{1-z^{-N}}{1-z^{-1}},\\qquad \\text{ROC: }|z|>0$$",
            "**(2)** $x_2(n)=R_6(n)$ 的 Z 变换：\n$$X_2(z)=\\sum_{n=0}^{5}z^{-n}=\\frac{1-z^{-6}}{1-z^{-1}}=1+z^{-1}+z^{-2}+z^{-3}+z^{-4}+z^{-5},\\qquad \\text{ROC: }|z|>0$$"
          ],
          "notes": [
            "**第 (1) 问：$R_N(n)$ 的 Z 变换公式怎么套？**\n$R_N(n)$ 在 $n=0,1,\\dots,N-1$ 共 $N$ 个点等于 `1`，其余为 `0`。代入 Z 变换定义 $X_1(z)=\\sum_{n=-\\infty}^{\\infty}x_1(n)z^{-n}=\\sum_{n=0}^{N-1}1\\cdot z^{-n}=1+z^{-1}+z^{-2}+\\cdots+z^{-(N-1)}$。",
            "**为什么等于 $\\frac{1-z^{-N}}{1-z^{-1}}$？**\n这是首项 $1$、公比 $q=z^{-1}$、共 $N$ 项的等比数列，套高中求和公式 $S_N=\\frac{1-q^N}{1-q}=\\frac{1-(z^{-1})^N}{1-z^{-1}}=\\frac{1-z^{-N}}{1-z^{-1}}$。",
            "**为什么收敛域 ROC 一定是 $|z|>0$？（必考扣分点！）**\n把展开式写成分数形式是 $1+\\frac{1}{z}+\\frac{1}{z^2}+\\cdots+\\frac{1}{z^{N-1}}$。只要分母 $z\\neq 0$，有限个分数相加永远是有限值不会发散；而在 $z=0$ 处分母为 0 发散，在 $z=\\infty$ 处 $\\frac{1}{\\infty}=0$ 依然收敛（$=1$），所以收敛域包含 $\\infty$ 但不含 $0$，写成 $|z|>0$。",
            "**第 (2) 问：$R_6(n)$ 怎么算？**\n就是把第 (1) 问里的 $N$ 换成具体数字 `6`：从 $n=0$ 加到 $n=5$ 共 6 项，得 $\\frac{1-z^{-6}}{1-z^{-1}}=1+z^{-1}+z^{-2}+z^{-3}+z^{-4}+z^{-5}$，同样只在 $z=0$ 处发散，故 ROC 为 $|z|>0$。"
          ]
        },
        {
          "id": "BP02-EX6",
          "originType": "original",
          "source": "原题 · week4-1",
          "question": "求下列序列的 DTFT：(1) $x_1(n)=\\delta(n-3)$；(2) $x_2(n)=\\frac{1}{2}\\delta(n+1)+\\delta(n)+\\frac{1}{2}\\delta(n-1)$；(3) $x_3(n)=a^n u(n)\\ (0<a<1)$。",
          "diagramSpec": null,
          "steps": [
            "(1) $X_1(e^{j\\omega})=\\sum\\delta(n-3)e^{-j\\omega n}=e^{-j3\\omega}$。",
            "(2) $X_2(e^{j\\omega})=\\frac{1}{2}e^{j\\omega}+1+\\frac{1}{2}e^{-j\\omega}=1+\\cos\\omega$。",
            "(3) 因 $|a|<1$，等比求和得 $X_3(e^{j\\omega})=\\sum_{n=0}^{\\infty}(ae^{-j\\omega})^n=\\frac{1}{1-ae^{-j\\omega}}$。"
          ],
          "answer": "(1) $e^{-j3\\omega}$；(2) $1+\\cos\\omega$；(3) $\\frac{1}{1-ae^{-j\\omega}}$。",
          "examWrite": [
            "**解：**",
            "**(1)** $X_1(e^{j\\omega})=\\sum_{n=-\\infty}^{\\infty}\\delta(n-3)e^{-j\\omega n}=e^{-j3\\omega}$",
            "**(2)** $X_2(e^{j\\omega})=\\frac{1}{2}e^{j\\omega}+1+\\frac{1}{2}e^{-j\\omega}=1+\\cos\\omega$",
            "**(3)** 因 $0<a<1$，$|ae^{-j\\omega}|=a<1$，故：\n$$X_3(e^{j\\omega})=\\sum_{n=0}^{\\infty}a^n e^{-j\\omega n}=\\sum_{n=0}^{\\infty}(ae^{-j\\omega})^n=\\frac{1}{1-ae^{-j\\omega}}$$"
          ],
          "notes": [
            "**第 (1) 问：$\\delta(n-3)$ 的 DTFT 怎么直接得出 $e^{-j3\\omega}$？**\n$\\delta(n-3)$ 只有在 $n-3=0$ 即 $n=3$ 时等于 `1`，其他所有 $n$ 全是 `0`。把 $x_1(n)$ 代入 DTFT 定义 $\\sum_{n=-\\infty}^{\\infty}\\delta(n-3)e^{-j\\omega n}$，无穷多个求和项里只剩 $n=3$ 这一项：$1\\cdot e^{-j\\omega\\cdot 3}=e^{-j3\\omega}$。",
            "**第 (2) 问：$\\frac{1}{2}\\delta(n+1)+\\delta(n)+\\frac{1}{2}\\delta(n-1)$ 怎么变成 $1+\\cos\\omega$？**\n这个序列只有 3 个非零点：$n=-1$ 处为 $\\frac{1}{2}$，$n=0$ 处为 $1$，$n=1$ 处为 $\\frac{1}{2}$。分别乘以 $e^{-j\\omega n}$ 相加得：$\\frac{1}{2}e^{-j\\omega(-1)}+1\\cdot e^0+\\frac{1}{2}e^{-j\\omega(1)}=1+\\frac{e^{j\\omega}+e^{-j\\omega}}{2}$。套欧拉公式 $\\frac{e^{j\\omega}+e^{-j\\omega}}{2}=\\cos\\omega$，直接化简成 $1+\\cos\\omega$。",
            "**第 (3) 问：$a^n u(n)\\ (0<a<1)$ 的 DTFT 为什么等于 $\\frac{1}{1-ae^{-j\\omega}}$？**\n• $u(n)$ 在 $n<0$ 全为 `0`，在 $n\\ge 0$ 为 `1`，所以求和下限从 $-\\infty$ 变成 $n=0$：$\\sum_{n=0}^{\\infty}a^n e^{-j\\omega n}=\\sum_{n=0}^{\\infty}(ae^{-j\\omega})^n$；\n• 这是**无穷等比数列**，首项 $1$、公比 $q=ae^{-j\\omega}$。算公比的模：$|q|=|a|\\cdot|e^{-j\\omega}|=a\\cdot 1=a<1$（因为 $e^{-j\\omega}$ 在单位圆上模恒为 1）；\n• 只要 $|q|<1$，无穷等比数列必收敛于 $\\frac{a_1}{1-q}=\\frac{1}{1-ae^{-j\\omega}}$！"
          ]
        }
      ]
    },
    {
      "id": "BP-03",
      "kpId": "KP-07",
      "title": "Z 变换法求 LTI 系统零状态响应（留数法 + 部分分式法）",
      "scoreHint": "约 10 分（降难红线：只考零状态响应，不考零输入）",
      "recognize": {
        "typicalPrompt": "已知因果 LTI 系统差分方程（如 $y(n)-0.8y(n-1)+0.15y(n-2)=\\delta(n)$ 或 $y(n)=0.8y(n-1)+x(n)+0.8x(n-1)$），用 **Z 变换法**求系统**零状态响应 $y_{zs}(n)$**，或求 **$H(z)$、极零分布图、收敛域与单位脉冲响应 $h(n)$**。",
        "triggers": [
          "给差分方程 + 输入 $\\delta(n)$ 或 $u(n)$，求**零状态响应 $y_{zs}(n)$**（PPT/作业 `week6-2`）",
          "给差分方程，求 **$H(z)$、画极零图、写收敛域并求 $h(n)$**（`样卷1/2`、`week6-4`；注：$h(n)$ 就是输入 $\\delta(n)$ 的零状态响应）",
          "直接给 $X(z)$ 与收敛域求**逆 Z 变换 $x(n)$**（老师点名 `week6-1` 反变换核心基本功）",
          "⭐ **今年降难红利**：老师明确**只考零状态**（初始条件全为 $0$），绝不考带 $y(-1), y(-2)$ 的零输入附加项"
        ],
        "distinguish": "求解析通项 $y_{zs}(n)$ 或 $h(n)$ 必用本套路（Z 变换 + 部分分式法或留数法二选一）；若填空只问单点值（如 $y_{zs}(0)$），直接代入原方程递推更快。"
      },
      "answerTemplate": [
        {
          "stepNo": 1,
          "label": "零初始条件取 Z 变换",
          "template": "因仅求零状态响应（$y(-1)=y(-2)=\\dots=0$），直接用移位性质 $y(n-k)\\leftrightarrow z^{-k}Y_{zs}(z)$ 与 $x(n-m)\\leftrightarrow z^{-m}X(z)$ 对差分方程两边取 Z 变换。",
          "formulaLatex": "\\left(1+\\sum_{k=1}^{N}a_k z^{-k}\\right)Y_{zs}(z)=\\left(\\sum_{r=0}^{M}b_r z^{-r}\\right)X(z)"
        },
        {
          "stepNo": 2,
          "label": "代入 X(z) 并因式分解求极点",
          "template": "查常用变换对得 $X(z)$（$\\delta(n)\\leftrightarrow 1$，$u(n)\\leftrightarrow\\frac{1}{1-z^{-1}}$，$a^n u(n)\\leftrightarrow\\frac{1}{1-az^{-1}}$），解出 $Y_{zs}(z)$ 并分解分母求出全部极点 $p_i$。",
          "formulaLatex": "Y_{zs}(z)=H(z)X(z)=\\frac{N(z)}{\\prod_i (1-p_i z^{-1})}"
        },
        {
          "stepNo": 3,
          "label": "Z 反变换（留数法/部分分式法二选一）",
          "template": "留数法（老师推荐）：化为正幂构造 $Y_{zs}(z)z^{n-1}$，对所有单极点求留数之和；部分分式法：按 $z^{-1}$ 展开为 $\\sum\\frac{A_i}{1-p_i z^{-1}}$ 逐项查表反变换。",
          "formulaLatex": "y_{zs}(n)=\\left[\\sum_i \\operatorname{Res}\\big(Y_{zs}(z)z^{n-1},\\,z_i\\big)\\right]u(n)=\\left[\\sum_i A_i p_i^n\\right]u(n)"
        },
        {
          "stepNo": 4,
          "label": "递推校验 n=0, 1 并补齐 u(n)",
          "template": "用原差分方程手算 $y_{zs}(0), y_{zs}(1)$，与反变换闭式代入 $n=0,1$ 核对 100% 一致；最终答案务必保留因果标识 $u(n)$。",
          "formulaLatex": "y_{zs}(0),\\ y_{zs}(1)\\text{ 与原差分方程递推值一致}"
        }
      ],
      "rubric": [
        {
          "item": "差分方程取 Z 变换与求 X(z)",
          "points": "3 分",
          "mustShow": "零初始条件移位正确，X(z) 正确"
        },
        {
          "item": "解出 Y_zs(z) 并分解分母",
          "points": "2 分",
          "mustShow": "分母因式分解求出正确极点"
        },
        {
          "item": "Z 反变换（留数法或部分分式法）",
          "points": "4 分",
          "mustShow": "留数计算或待定系数过程规范、系数数值全对"
        },
        {
          "item": "写出最终表达式及 u(n)",
          "points": "1 分",
          "mustShow": "结果必须带因果标识 u(n)，漏写必扣分"
        }
      ],
      "redLines": [
        "本次期末只考零状态响应，直接用 $y(n-k)\\leftrightarrow z^{-k}Y_{zs}(z)$，切勿画蛇添足套用单边初值项。",
        "留数法务必乘 $z^{n-1}$（不是 $z^n$）；最终结果末尾必须保留因果标识 $u(n)$。"
      ],
      "examples": [
        {
          "id": "BP03-EX1",
          "originType": "original",
          "source": "原题 · week6-2 题21(3) 零状态（PPT 原题）",
          "question": "已知因果 LTI 系统差分方程 $y(n)-0.8y(n-1)+0.15y(n-2)=\\delta(n)$，用 Z 变换法求系统零状态响应 $y_{zs}(n)$。",
          "diagramSpec": null,
          "steps": [
            "零状态取 Z 变换：$(1-0.8z^{-1}+0.15z^{-2})Y_{zs}(z)=1\\implies Y_{zs}(z)=\\frac{1}{(1-0.5z^{-1})(1-0.3z^{-1})}$，因果收敛域 $|z|>0.5$。",
            "部分分式展开（或留数法）：$Y_{zs}(z)=\\frac{2.5}{1-0.5z^{-1}}-\\frac{1.5}{1-0.3z^{-1}}$。",
            "查表逆 Z 变换：$y_{zs}(n)=[2.5(0.5)^n-1.5(0.3)^n]u(n)$；递推验算 $y_{zs}(0)=1,\\ y_{zs}(1)=0.8$ 一致。"
          ],
          "answer": "$y_{zs}(n)=\\big[2.5(0.5)^n-1.5(0.3)^n\\big]u(n)$",
          "examWrite": [
            "**解：** 求系统零状态响应，初始条件 $y(-1)=y(-2)=0$，对差分方程两边取 Z 变换：\n$$(1-0.8z^{-1}+0.15z^{-2})Y_{zs}(z)=1$$",
            "$$Y_{zs}(z)=\\frac{1}{1-0.8z^{-1}+0.15z^{-2}}=\\frac{1}{(1-0.5z^{-1})(1-0.3z^{-1})},\\qquad |z|>0.5$$",
            "部分分式展开：\n$$Y_{zs}(z)=\\frac{2.5}{1-0.5z^{-1}}-\\frac{1.5}{1-0.3z^{-1}}$$",
            "查表取逆 Z 变换得：\n$$y_{zs}(n)=\\big[2.5(0.5)^n-1.5(0.3)^n\\big]u(n)$$"
          ],
          "notes": [
            "**第 1 步：为什么差分方程取 Z 变换直接变成 $(1-0.8z^{-1}+0.15z^{-2})Y_{zs}(z)=1$？**\n• 题目只求零状态响应，说明 $y(-1)=y(-2)=0$，套 Z 变换时移性质：**延迟 $k$ 拍就乘 $z^{-k}$，没有初值附加项**；\n• 逐项替换：$y(n)\\to Y_{zs}(z)$，$-0.8y(n-1)\\to -0.8z^{-1}Y_{zs}(z)$，$+0.15y(n-2)\\to +0.15z^{-2}Y_{zs}(z)$；\n• 右边 $\\delta(n)$ 只在 $n=0$ 为 $1$，其 Z 变换是 $1\\cdot z^0=1$；\n• 左边提取公因式 $Y_{zs}(z)$ 再把括号除到右边，立刻得到 $Y_{zs}(z)=\\frac{1}{1-0.8z^{-1}+0.15z^{-2}}$。",
            "**第 2 步：小数分母 $1-0.8z^{-1}+0.15z^{-2}$ 怎么秒拆成 $(1-0.5z^{-1})(1-0.3z^{-1})$？为什么写 $|z|>0.5$？**\n• 把 $z^{-1}$ 当成未知数 $t$，分母就是 $1-0.8t+0.15t^2$；只需找两个数：**相加 $=0.8$、相乘 $=0.15$**，一眼看出是 $0.5$ 和 $0.3$（验证：$0.5+0.3=0.8$，$0.5\\times 0.3=0.15$）；\n• 于是分母拆成 $(1-0.5z^{-1})(1-0.3z^{-1})$，令括号为 $0$ 得两个极点 $z_1=0.5$ 和 $z_2=0.3$；\n• 因果系统（右边序列）的收敛域铁律是**取最大极点圆外**，两极点中较大的是 $0.5$，所以写 $|z|>0.5$。",
            "**第 3 步（方法一·部分分式遮盖法）：$2.5$ 和 $-1.5$ 怎么一步步算出来的？**\n因为我们只背过一阶分式 $\\frac{1}{1-az^{-1}}\\leftrightarrow a^n u(n)$，所以设 $\\frac{1}{(1-0.5z^{-1})(1-0.3z^{-1})}=\\frac{A}{1-0.5z^{-1}}+\\frac{B}{1-0.3z^{-1}}$：\n• **算 $A$**：用手遮住分母 $(1-0.5z^{-1})$，令它为 $0$ 得 $z^{-1}=\\frac{1}{0.5}=2$，代入剩下部分：$A=\\frac{1}{1-0.3\\times 2}=\\frac{1}{1-0.6}=\\frac{1}{0.4}=\\frac{10}{4}=2.5$；\n• **算 $B$**：用手遮住分母 $(1-0.3z^{-1})$，令它为 $0$ 得 $z^{-1}=\\frac{1}{0.3}=\\frac{10}{3}$，代入剩下部分：$B=\\frac{1}{1-0.5\\times\\frac{10}{3}}=\\frac{1}{1-\\frac{5}{3}}=\\frac{1}{-\\frac{2}{3}}=-\\frac{3}{2}=-1.5$。",
            "**第 4 步：怎么查表变回时域？为什么末尾必须乘 $u(n)$？**\n直接对照 $\\frac{1}{1-az^{-1}}\\leftrightarrow a^n u(n)$：$\\frac{2.5}{1-0.5z^{-1}}\\to 2.5(0.5)^n u(n)$，$-\\frac{1.5}{1-0.3z^{-1}}\\to -1.5(0.3)^n u(n)$。因为收敛域是圆外 $|z|>0.5$（因果系统，$n<0$ 恒为 $0$），合并后末尾务必带 $u(n)$。",
            "**⭐ 老师课上主推【方法二·留数法】完整示范（考场任选一种都满分）：**\n① **化正幂 $z$**：分子分母同乘 $z^2$，得 $Y_{zs}(z)=\\frac{z^2}{(z-0.5)(z-0.3)}$；\n② **乘 $z^{n-1}$**：构造 $Y_{zs}(z)z^{n-1}=\\frac{z^{n+1}}{(z-0.5)(z-0.3)}$（检查：对任意 $n\\ge 0$，$n+1\\ge 1$，所以分母没有 $z=0$ 原点极点，只有单极点 $0.5$ 和 $0.3$）；\n③ **算两处留数**：\n  – $z=0.5$ 处：遮住 $(z-0.5)$ 代入 $z=0.5$，$\\operatorname{Res}(0.5)=\\frac{0.5^{n+1}}{0.5-0.3}=\\frac{0.5\\cdot(0.5)^n}{0.2}=2.5(0.5)^n$；\n  – $z=0.3$ 处：遮住 $(z-0.3)$ 代入 $z=0.3$，$\\operatorname{Res}(0.3)=\\frac{0.3^{n+1}}{0.3-0.5}=\\frac{0.3\\cdot(0.3)^n}{-0.2}=-1.5(0.3)^n$；\n④ **相加乘 $u(n)$**：$y_{zs}(n)=\\big[2.5(0.5)^n-1.5(0.3)^n\\big]u(n)$，与部分分式法 100% 一致！",
            "**第 5 步（考场 10 秒防错验算）：**\n把原方程改写成 $y(n)=0.8y(n-1)-0.15y(n-2)+\\delta(n)$（初值全 $0$）手算两步：$y(0)=0-0+1=1$；$y(1)=0.8\\times 1-0+0=0.8$。代进答案：$n=0\\Rightarrow 2.5-1.5=1$；$n=1\\Rightarrow 2.5\\times 0.5-1.5\\times 0.3=1.25-0.45=0.8$，100% 吻合！"
          ]
        },
        {
          "id": "BP03-EX2",
          "originType": "original",
          "source": "原题 · week6-2 题21(1)（PPT 原题）",
          "question": "用 Z 变换法解差分方程 $y(n)-0.9y(n-1)=0.05u(n)$，初始状态 $y(n)=0\\ (n\\le -1)$。",
          "diagramSpec": null,
          "steps": [
            "零初始条件取 Z 变换：$(1-0.9z^{-1})Y(z)=\\frac{0.05}{1-z^{-1}}\\implies Y(z)=\\frac{0.05}{(1-z^{-1})(1-0.9z^{-1})}$（$|z|>1$）。",
            "部分分式展开：$Y(z)=\\frac{0.5}{1-z^{-1}}-\\frac{0.45}{1-0.9z^{-1}}$。",
            "查表逆 Z 变换并校验：$y(n)=[0.5-0.45(0.9)^n]u(n)$；验算 $y(0)=0.05,\\ y(1)=0.095$ 一致。"
          ],
          "answer": "$y(n)=\\big[0.5-0.45(0.9)^n\\big]u(n)$",
          "examWrite": [
            "**解：** 初始状态 $y(n)=0\\ (n\\le -1)$，对差分方程两边取 Z 变换：\n$$(1-0.9z^{-1})Y(z)=\\frac{0.05}{1-z^{-1}}$$",
            "$$Y(z)=\\frac{0.05}{(1-z^{-1})(1-0.9z^{-1})},\\qquad |z|>1$$",
            "部分分式展开：\n$$Y(z)=\\frac{0.5}{1-z^{-1}}-\\frac{0.45}{1-0.9z^{-1}}$$",
            "查表取逆 Z 变换得：\n$$y(n)=\\big[0.5-0.45(0.9)^n\\big]u(n)$$"
          ],
          "notes": [
            "**第 1 步：右边输入是阶跃 $0.05u(n)$ 怎么变 Z 域？为什么 ROC 变成了 $|z|>1$？**\n• 左边：$y(n)=0\\ (n\\le -1)$ 就是零初始条件，直接 $y(n)\\to Y(z)$、$-0.9y(n-1)\\to -0.9z^{-1}Y(z)$，提取公因式得 $(1-0.9z^{-1})Y(z)$；\n• 右边：查表 $u(n)\\leftrightarrow\\frac{1}{1-z^{-1}}$（ROC $|z|>1$），乘系数 $0.05$ 得 $\\frac{0.05}{1-z^{-1}}$；\n• 把 $(1-0.9z^{-1})$ 除过去得 $Y(z)=\\frac{0.05}{(1-z^{-1})(1-0.9z^{-1})}$；两个极点是 $z_1=1$ 和 $z_2=0.9$，因果收敛域取**最大极点圆外**，即 $|z|>1$。",
            "**第 2 步（方法一·部分分式遮盖法）：$0.5$ 和 $-0.45$ 怎么逐步算出来？**\n设 $\\frac{0.05}{(1-z^{-1})(1-0.9z^{-1})}=\\frac{A}{1-z^{-1}}+\\frac{B}{1-0.9z^{-1}}$：\n• **算 $A$**：遮住 $(1-z^{-1})$，令它为 $0$ 得 $z^{-1}=1$，代入剩下部分：$A=\\frac{0.05}{1-0.9\\times 1}=\\frac{0.05}{0.1}=0.5$；\n• **算 $B$**：遮住 $(1-0.9z^{-1})$，令它为 $0$ 得 $z^{-1}=\\frac{1}{0.9}=\\frac{10}{9}$，代入剩下部分：$B=\\frac{0.05}{1-\\frac{10}{9}}=\\frac{0.05}{-\\frac{1}{9}}=-0.05\\times 9=-0.45$。",
            "**第 3 步：查表变回时域（顺便认清等价写法）：**\n• $\\frac{0.5}{1-z^{-1}}\\to 0.5u(n)$；$-\\frac{0.45}{1-0.9z^{-1}}\\to -0.45(0.9)^n u(n)$；\n• 合并得 $y(n)=[0.5-0.45(0.9)^n]u(n)$。（注：因为 $0.45=0.5\\times 0.9$，课本有时写成 $0.5[1-(0.9)^{n+1}]u(n)$，两者完全相等，考场写上面这行就够了！）",
            "**⭐ 老师主推【方法二·留数法】完整示范：**\n① 分子分母同乘 $z^2$ 化正幂：$Y(z)=\\frac{0.05z^2}{(z-1)(z-0.9)}$；\n② 乘 $z^{n-1}$ 得 $Y(z)z^{n-1}=\\frac{0.05z^{n+1}}{(z-1)(z-0.9)}$（$n\\ge 0$ 时原点无极点）；\n③ 算两个单极点留数：$\\operatorname{Res}(1)=\\frac{0.05\\cdot 1^{n+1}}{1-0.9}=\\frac{0.05}{0.1}=0.5$；$\\operatorname{Res}(0.9)=\\frac{0.05\\cdot(0.9)^{n+1}}{0.9-1}=\\frac{0.05\\times 0.9}{-0.1}(0.9)^n=-0.45(0.9)^n$；\n④ 相加乘 $u(n)$ 得 $[0.5-0.45(0.9)^n]u(n)$，完全一致！",
            "**第 4 步（考场 10 秒防错验算）：**\n由原方程 $y(n)=0.9y(n-1)+0.05u(n)$ 递推：$y(0)=0+0.05=0.05$；$y(1)=0.9\\times 0.05+0.05=0.095$。代进答案：$n=0\\Rightarrow 0.5-0.45=0.05$；$n=1\\Rightarrow 0.5-0.45\\times 0.9=0.5-0.405=0.095$，100% 吻合！"
          ]
        }
      ],
      "moreExamples": [
        {
          "id": "BP03-EX3",
          "originType": "original",
          "source": "原题 · 样卷1 六",
          "question": "已知系统差分方程 $y(n)=0.8y(n-1)+x(n)+0.8x(n-1)$，(1) 求系统函数 $H(z)$ 并画极零分布图；(2) 限定系统因果稳定，写收敛域并求 $h(n)$。",
          "diagramSpec": {
            "type": "pole_zero",
            "title": "样卷1 六：H(z) 极零分布图与因果稳定收敛域（|z| > 0.8）",
            "params": {
              "poles": [
                [
                  0.8,
                  0
                ]
              ],
              "zeros": [
                [
                  -0.8,
                  0
                ]
              ],
              "roc": {
                "type": "outside",
                "rMin": 0.8,
                "rMax": null,
                "label": "零点 ○: z=-0.8  |  极点 ×: p=0.8  |  因果稳定 ROC: |z| > 0.8"
              }
            }
          },
          "steps": [
            "(1) 移项取 Z 变换：$H(z)=\\frac{1+0.8z^{-1}}{1-0.8z^{-1}}=\\frac{z+0.8}{z-0.8}$，零点 $z=-0.8$（○），极点 $p=0.8$（×）。",
            "(2) 因果稳定 ROC 为 $|z|>0.8$；拆项得 $H(z)=-1+\\frac{2}{1-0.8z^{-1}}$（或 $\\frac{1}{1-0.8z^{-1}}+\\frac{0.8z^{-1}}{1-0.8z^{-1}}$）。",
            "逆 Z 变换得 $h(n)=2(0.8)^n u(n)-\\delta(n)$（等价于 $(0.8)^n u(n)+0.8(0.8)^{n-1}u(n-1)$）；验算 $h(0)=1,\\ h(1)=1.6$。"
          ],
          "answer": "$H(z)=\\frac{1+0.8z^{-1}}{1-0.8z^{-1}}$（零点 $-0.8$，极点 $0.8$）；ROC $|z|>0.8$；$h(n)=2(0.8)^n u(n)-\\delta(n)$。",
          "examWrite": [
            "**解：**",
            "**(1)** 移项得 $y(n)-0.8y(n-1)=x(n)+0.8x(n-1)$，两边取 Z 变换：\n$$(1-0.8z^{-1})Y(z)=(1+0.8z^{-1})X(z)$$\n$$H(z)=\\frac{Y(z)}{X(z)}=\\frac{1+0.8z^{-1}}{1-0.8z^{-1}}=\\frac{z+0.8}{z-0.8}$$\n零点：$z=-0.8$（○）；极点：$p=0.8$（×）；极零分布图见下方。",
            "**(2)** 因系统因果稳定，收敛域为 **$|z|>0.8$**。将 $H(z)$ 变形：\n$$\\frac{H(z)}{z}=\\frac{z+0.8}{z(z-0.8)}=\\frac{-1}{z}+\\frac{2}{z-0.8}\\implies H(z)=-1+\\frac{2}{1-0.8z^{-1}}$$",
            "查表取逆 Z 变换得：\n$$h(n)=2(0.8)^n u(n)-\\delta(n)$$"
          ],
          "notes": [
            "**第 (1) 问：怎么从差分方程写 $H(z)$、找极零点，并手动画极零分布图？**\n• **先移项变号**：把所有 $y$ 移到等号左边、$x$ 留在右边，得 $y(n)-0.8y(n-1)=x(n)+0.8x(n-1)$（**右边的 $+0.8y(n-1)$ 移到左边必变负号！**）；\n• **取 Z 变换**：$(1-0.8z^{-1})Y(z)=(1+0.8z^{-1})X(z)$，比值即 $H(z)=\\frac{1+0.8z^{-1}}{1-0.8z^{-1}}$；\n• **化正幂找极零点**：分子分母同乘 $z$ 得 $\\frac{z+0.8}{z-0.8}$。令分子 $=0$ 得零点 $z=-0.8$；令分母 $=0$ 得极点 $p=0.8$；\n• **手动画图 3 步**：① 画实轴 $\\text{Re}(z)$ 和虚轴 $\\text{Im}(z)$，画虚线**单位圆**（标出 $1, -1, j, -j$）；② 在实轴 $-0.8$ 处画空心圆 `○`、$+0.8$ 处画叉号 `×`；③ 过极点 $0.8$ 画半径 $0.8$ 的虚线圆，在圆外涂阴影标 `ROC: |z|>0.8`。",
            "**第 (2) 问：为什么因果稳定 ROC 一定是 $|z|>0.8$？**\n因果系统要求 ROC 在**最外层极点圆外**（即 $|z|>0.8$）；又因极点 $0.8$ 在单位圆内，$|z|>0.8$ 自动包含单位圆 $|z|=1$，同时满足稳定条件。",
            "**核心难点：遇到分子带 $z^{-1}$ 的 $\\frac{1+0.8z^{-1}}{1-0.8z^{-1}}$ 怎么反变换？（3 种机械做法，零靠猜！）**\n• **做法①（卷面最简洁·$\\frac{H(z)}{z}$ 遮盖法）**：因为正幂 $H(z)=\\frac{z+0.8}{z-0.8}$ 分子分母同是 1 次，先两边同除以 $z$ 变成真分式 $\\frac{H(z)}{z}=\\frac{z+0.8}{z(z-0.8)}=\\frac{A}{z}+\\frac{B}{z-0.8}$：\n  – 遮住 $z$ 代 $z=0$：$A=\\frac{0+0.8}{0-0.8}=-1$；\n  – 遮住 $(z-0.8)$ 代 $z=0.8$：$B=\\frac{0.8+0.8}{0.8}=\\frac{1.6}{0.8}=2$；\n  – 两边乘回 $z$ 得 $H(z)=-1+\\frac{2z}{z-0.8}=-1+\\frac{2}{1-0.8z^{-1}}$，查表立刻得 $h(n)=2(0.8)^n u(n)-\\delta(n)$！\n• **做法②（最傻瓜·按加号直拆分子，零技巧！）**：直接拆成 $H(z)=\\frac{1}{1-0.8z^{-1}}+0.8\\cdot\\frac{z^{-1}}{1-0.8z^{-1}}$，第一项查表得 $(0.8)^n u(n)$，第二项套移位性质 $\\frac{z^{-1}}{1-az^{-1}}\\leftrightarrow a^{n-1}u(n-1)$ 得 $0.8(0.8)^{n-1}u(n-1)$，合写为 $h(n)=(0.8)^n u(n)+0.8(0.8)^{n-1}u(n-1)$！\n• **做法③（留数法防坑提醒）**：$H(z)z^{n-1}=\\frac{(z+0.8)z^{n-1}}{z-0.8}$。当 $n\\ge 1$ 时分母没有 $z=0$ 极点，只有 $z=0.8$ 得 $(0.8+0.8)(0.8)^{n-1}=2(0.8)^n$；但当 $n=0$ 时式子变成 $\\frac{z+0.8}{z(z-0.8)}$，**多了一个原点极点 $z=0$**，须两留数相加 $h(0)=\\operatorname{Res}(0)+\\operatorname{Res}(0.8)=-1+2=1$，合并即 $2(0.8)^n u(n)-\\delta(n)$！",
            "**验证做法①与做法②完全等价（考场写哪一种都满分）：**\n• $n=0$ 时：做法① $=2(1)-1=1$；做法② $=1+0.8\\times 0=1$（因为 $u(-1)=0$）；\n• $n\\ge 1$ 时：做法① $=2(0.8)^n$；做法② $=(0.8)^n+0.8(0.8)^{n-1}=(0.8)^n+(0.8)^n=2(0.8)^n$，处处相等！",
            "**考场 10 秒防错验算：**\n令 $x(n)=\\delta(n)$ 代入原方程 $h(n)=0.8h(n-1)+\\delta(n)+0.8\\delta(n-1)$ 递推：$h(0)=0+1+0=1$；$h(1)=0.8\\times 1+0+0.8=1.6$；$h(2)=0.8\\times 1.6=1.28$。代进 $2(0.8)^n u(n)-\\delta(n)$：$n=0\\Rightarrow 1$，$n=1\\Rightarrow 1.6$，$n=2\\Rightarrow 1.28$，全对！"
          ]
        },
        {
          "id": "BP03-EX4",
          "originType": "original",
          "source": "原题 · 样卷2 六",
          "question": "已知系统差分方程 $y(n)=0.6y(n-1)+x(n)+0.6x(n-1)$，(1) 求系统函数 $H(z)$ 并画极零分布图；(2) 限定系统因果稳定，写收敛域并求 $h(n)$。",
          "diagramSpec": {
            "type": "pole_zero",
            "title": "样卷2 六：H(z) 极零分布图与因果稳定收敛域（|z| > 0.6）",
            "params": {
              "poles": [
                [
                  0.6,
                  0
                ]
              ],
              "zeros": [
                [
                  -0.6,
                  0
                ]
              ],
              "roc": {
                "type": "outside",
                "rMin": 0.6,
                "rMax": null,
                "label": "零点 ○: z=-0.6  |  极点 ×: p=0.6  |  因果稳定 ROC: |z| > 0.6"
              }
            }
          },
          "steps": [
            "(1) 移项取 Z 变换：$H(z)=\\frac{1+0.6z^{-1}}{1-0.6z^{-1}}=\\frac{z+0.6}{z-0.6}$，零点 $z=-0.6$（○），极点 $p=0.6$（×）。",
            "(2) 因果稳定 ROC 为 $|z|>0.6$；拆项得 $H(z)=-1+\\frac{2}{1-0.6z^{-1}}$。",
            "逆 Z 变换得 $h(n)=2(0.6)^n u(n)-\\delta(n)$；验算 $h(0)=1,\\ h(1)=1.2,\\ h(2)=0.72$。"
          ],
          "answer": "$H(z)=\\frac{1+0.6z^{-1}}{1-0.6z^{-1}}$（零点 $-0.6$，极点 $0.6$）；ROC $|z|>0.6$；$h(n)=2(0.6)^n u(n)-\\delta(n)$。",
          "examWrite": [
            "**解：**",
            "**(1)** 移项得 $y(n)-0.6y(n-1)=x(n)+0.6x(n-1)$，两边取 Z 变换：\n$$(1-0.6z^{-1})Y(z)=(1+0.6z^{-1})X(z)$$\n$$H(z)=\\frac{Y(z)}{X(z)}=\\frac{1+0.6z^{-1}}{1-0.6z^{-1}}=\\frac{z+0.6}{z-0.6}$$\n零点：$z=-0.6$（○）；极点：$p=0.6$（×）；极零分布图见下方。",
            "**(2)** 因系统因果稳定，收敛域为 **$|z|>0.6$**。变形得：\n$$\\frac{H(z)}{z}=\\frac{z+0.6}{z(z-0.6)}=\\frac{-1}{z}+\\frac{2}{z-0.6}\\implies H(z)=-1+\\frac{2}{1-0.6z^{-1}}$$",
            "查表取逆 Z 变换得：\n$$h(n)=2(0.6)^n u(n)-\\delta(n)$$"
          ],
          "notes": [
            "**第 (1) 问：怎么写 $H(z)$ 并找极零点、画极零图？**\n• 先移项变号：把等号右边的 $0.6y(n-1)$ 移到左边变负号，得 $y(n)-0.6y(n-1)=x(n)+0.6x(n-1)$；\n• 两边取 Z 变换：$(1-0.6z^{-1})Y(z)=(1+0.6z^{-1})X(z)\\implies H(z)=\\frac{1+0.6z^{-1}}{1-0.6z^{-1}}$；\n• 分子分母同乘 $z$ 化正幂得 $\\frac{z+0.6}{z-0.6}$：令分子 $z+0.6=0$ 得零点 $z=-0.6$（画 ○）；令分母 $z-0.6=0$ 得极点 $p=0.6$（画 ×）；两坐标均在单位圆内实轴上。",
            "**第 (2) 问：为什么因果稳定 ROC 是 $|z|>0.6$？**\n因果系统要求 ROC 在极点圆外（$|z|>0.6$），且因为极点 $|0.6|<1$ 位于单位圆内，$|z|>0.6$ 自然包含单位圆 $|z|=1$，满足稳定条件。",
            "**怎么把 $\\frac{1+0.6z^{-1}}{1-0.6z^{-1}}$ 反变换成 $h(n)$？（两种零靠猜做法）**\n• **$\\frac{H(z)}{z}$ 遮盖法**：$\\frac{H(z)}{z}=\\frac{z+0.6}{z(z-0.6)}=\\frac{A}{z}+\\frac{B}{z-0.6}$ → 代 $z=0$ 得 $A=\\frac{0.6}{-0.6}=-1$；代 $z=0.6$ 得 $B=\\frac{0.6+0.6}{0.6}=2$ → 乘回 $z$ 得 $H(z)=-1+\\frac{2z}{z-0.6}=-1+\\frac{2}{1-0.6z^{-1}}$ → 查表得 $h(n)=2(0.6)^n u(n)-\\delta(n)$；\n• **按加号直拆分子法**：$H(z)=\\frac{1}{1-0.6z^{-1}}+0.6\\frac{z^{-1}}{1-0.6z^{-1}}\\implies h(n)=(0.6)^n u(n)+0.6(0.6)^{n-1}u(n-1)$（与上式在所有 $n$ 上值完全相等，考场写哪一种都满分）。",
            "**考场 10 秒防错验算：**\n令 $x(n)=\\delta(n)$ 递推：$h(0)=1$，$h(1)=0.6\\times 1+0.6=1.2$，$h(2)=0.6\\times 1.2=0.72$。代进答案：$n=0\\Rightarrow 2-1=1$；$n=1\\Rightarrow 2\\times 0.6=1.2$；$n=2\\Rightarrow 2\\times 0.36=0.72$，全对！"
          ]
        },
        {
          "id": "BP03-EX5",
          "originType": "original",
          "source": "原题 · week6-4 题24",
          "question": "已知线性因果网络 $y(n)=0.9y(n-1)+x(n)+0.9x(n-1)$，(1) 求系统函数 $H(z)$ 及单位脉冲响应 $h(n)$；(2) 写出频率响应 $H(e^{j\\omega})$。",
          "diagramSpec": null,
          "steps": [
            "(1) 移项得 $H(z)=\\frac{1+0.9z^{-1}}{1-0.9z^{-1}}=-1+\\frac{2}{1-0.9z^{-1}}$（$|z|>0.9$），逆 Z 变换得 $h(n)=2(0.9)^n u(n)-\\delta(n)$。",
            "(2) ROC $|z|>0.9$ 包含单位圆，令 $z=e^{j\\omega}$ 得 $H(e^{j\\omega})=\\frac{1+0.9e^{-j\\omega}}{1-0.9e^{-j\\omega}}$。"
          ],
          "answer": "$H(z)=\\frac{1+0.9z^{-1}}{1-0.9z^{-1}}$；$h(n)=2(0.9)^n u(n)-\\delta(n)$；$H(e^{j\\omega})=\\frac{1+0.9e^{-j\\omega}}{1-0.9e^{-j\\omega}}$。",
          "examWrite": [
            "**解：**",
            "**(1)** 移项得 $y(n)-0.9y(n-1)=x(n)+0.9x(n-1)$，取 Z 变换：\n$$H(z)=\\frac{1+0.9z^{-1}}{1-0.9z^{-1}}=\\frac{z+0.9}{z-0.9},\\qquad |z|>0.9$$",
            "展开为部分分式：\n$$\\frac{H(z)}{z}=\\frac{z+0.9}{z(z-0.9)}=\\frac{-1}{z}+\\frac{2}{z-0.9}\\implies H(z)=-1+\\frac{2}{1-0.9z^{-1}}$$",
            "查表取逆 Z 变换得：\n$$h(n)=2(0.9)^n u(n)-\\delta(n)$$",
            "**(2)** 因收敛域 $|z|>0.9$ 包含单位圆 $|z|=1$，令 $z=e^{j\\omega}$ 得频率响应：\n$$H(e^{j\\omega})=\\frac{1+0.9e^{-j\\omega}}{1-0.9e^{-j\\omega}}$$"
          ],
          "notes": [
            "**第 (1) 问：怎么求 $H(z)$、收敛域和 $h(n)$？**\n• 移项变号：$y(n)-0.9y(n-1)=x(n)+0.9x(n-1)$，取 Z 变换得 $H(z)=\\frac{1+0.9z^{-1}}{1-0.9z^{-1}}$；题目明确是**因果网络**，唯一极点为 $p=0.9$，故 ROC 取圆外 $|z|>0.9$；\n• **$\\frac{H(z)}{z}$ 遮盖法拆项**：先化正幂 $H(z)=\\frac{z+0.9}{z-0.9}$，除 $z$ 得 $\\frac{H(z)}{z}=\\frac{z+0.9}{z(z-0.9)}=\\frac{A}{z}+\\frac{B}{z-0.9}$ → 代 $z=0$ 得 $A=\\frac{0.9}{-0.9}=-1$；代 $z=0.9$ 得 $B=\\frac{1.8}{0.9}=2$ → 乘回 $z$ 得 $H(z)=-1+\\frac{2}{1-0.9z^{-1}}$；\n• 查表得 $h(n)=2(0.9)^n u(n)-\\delta(n)$（等价直拆写法：$(0.9)^n u(n)+0.9(0.9)^{n-1}u(n-1)$）；递推验算 $h(0)=1,\\ h(1)=0.9+0.9=1.8$，与公式 $2-1=1,\\ 2\\times 0.9=1.8$ 吻合！",
            "**第 (2) 问：为什么能直接把 $z^{-1}$ 换成 $e^{-j\\omega}$ 写出 $H(e^{j\\omega})$？**\n频率响应本质就是系统函数 $H(z)$ 在单位圆 $|z|=1$ 上的取值。只有当 ROC 包含单位圆（本题 $|z|>0.9$ 确实包含 $|z|=1$）时，DTFT 才存在，卷面记得先写一句「因收敛域包含单位圆，令 $z=e^{j\\omega}$」，再把所有 $z^{-1}$ 换成 $e^{-j\\omega}$ 即拿满分！"
          ]
        },
        {
          "id": "BP03-EX6",
          "originType": "original",
          "source": "原题 · week6-1 题18（老师点名反变换专项）",
          "question": "已知 $X(z)=\\dfrac{-3z^{-1}}{2-5z^{-1}+2z^{-2}}$，分别求：(1) 收敛域 $0.5<|z|<2$ 对应的原序列 $x(n)$；(2) 收敛域 $|z|>2$ 对应的原序列 $x(n)$。",
          "diagramSpec": null,
          "steps": [
            "先将分母常数项化为 $1$ 并因式分解：$X(z)=\\frac{-1.5z^{-1}}{1-2.5z^{-1}+z^{-2}}=\\frac{-1.5z^{-1}}{(1-0.5z^{-1})(1-2z^{-1})}$。",
            "遮盖法部分分式展开：$X(z)=\\frac{1}{1-0.5z^{-1}}-\\frac{1}{1-2z^{-1}}$。",
            "(1) $0.5<|z|<2$（$0.5$ 右边、$2$ 左边）：$x(n)=(0.5)^n u(n)+2^n u(-n-1)$；(2) $|z|>2$（全右边因果）：$x(n)=[(0.5)^n-2^n]u(n)$。"
          ],
          "answer": "(1) $x(n)=(0.5)^n u(n)+2^n u(-n-1)$；(2) $x(n)=\\big[(0.5)^n-2^n\\big]u(n)$",
          "examWrite": [
            "**解：** 先将分子分母同除以 $2$，再对分母因式分解：\n$$X(z)=\\frac{-1.5z^{-1}}{1-2.5z^{-1}+z^{-2}}=\\frac{-1.5z^{-1}}{(1-0.5z^{-1})(1-2z^{-1})}$$",
            "部分分式展开：\n$$X(z)=\\frac{1}{1-0.5z^{-1}}-\\frac{1}{1-2z^{-1}}$$",
            "**(1)** 当收敛域为 $0.5<|z|<2$ 时，极点 $0.5$ 对应右边序列，极点 $2$ 对应左边序列：\n$$x(n)=(0.5)^n u(n)+2^n u(-n-1)$$",
            "**(2)** 当收敛域为 $|z|>2$ 时，两极点均对应右边（因果）序列：\n$$x(n)=\\big[(0.5)^n-2^n\\big]u(n)$$"
          ],
          "notes": [
            "**第 1 步（头号大坑！）：分母是 $2-5z^{-1}+2z^{-2}$，常数项不是 $1$ 怎么分解？**\n套标准式 $\\frac{1}{1-az^{-1}}$ 必须让常数项是 $1$！先分子分母同除以 $2$：\n• 分子：$-3z^{-1}\\div 2=-1.5z^{-1}$；分母：$(2-5z^{-1}+2z^{-2})\\div 2=1-2.5z^{-1}+z^{-2}$；\n• 十字相乘拆分母：找两数相加 $=2.5$、相乘 $=1$，即 $0.5$ 和 $2$（验算：$0.5+2=2.5,\\ 0.5\\times 2=1$），得 $(1-0.5z^{-1})(1-2z^{-1})$，两个极点是 $p_1=0.5$ 和 $p_2=2$。",
            "**第 2 步（遮盖法算 $A, B$）：注意分子上有 $-1.5z^{-1}$，代入时别漏掉分子里的 $z^{-1}$！**\n分子是 $z^{-1}$ 的 1 次、分母是 2 次（真分式），直接设 $X(z)=\\frac{A}{1-0.5z^{-1}}+\\frac{B}{1-2z^{-1}}$：\n• **算 $A$**：遮住 $(1-0.5z^{-1})$，令它为 $0$ 得 $z^{-1}=\\frac{1}{0.5}=2$，同时代进分子和剩余分母：$A=\\frac{-1.5\\times 2}{1-2\\times 2}=\\frac{-3}{1-4}=\\frac{-3}{-3}=+1$；\n• **算 $B$**：遮住 $(1-2z^{-1})$，令它为 $0$ 得 $z^{-1}=\\frac{1}{2}=0.5$，同时代进分子和剩余分母：$B=\\frac{-1.5\\times 0.5}{1-0.5\\times 0.5}=\\frac{-0.75}{1-0.25}=\\frac{-0.75}{0.75}=-1$；\n• 立刻得 $X(z)=\\frac{1}{1-0.5z^{-1}}-\\frac{1}{1-2z^{-1}}$（通分验算：$\\frac{(1-2z^{-1})-(1-0.5z^{-1})}{(1-0.5z^{-1})(1-2z^{-1})}=\\frac{-1.5z^{-1}}{(1-0.5z^{-1})(1-2z^{-1})}$，100% 吻合！）。",
            "**第 3 步：第 (1) 问环状收敛域 $0.5<|z|<2$ 怎么一眼定左右边？**\n把两极点半径画在数轴上：$0.5 < |z| < 2$：\n• 对极点 $0.5$：收敛域在它**圆外**（$|z|>0.5$）→ **右边序列**：$\\frac{1}{1-0.5z^{-1}}\\to (0.5)^n u(n)$；\n• 对极点 $2$：收敛域在它**圆内**（$|z|<2$）→ **左边序列**（牢记口诀：**圆内加负号、改写 $u(-n-1)$**）：$\\frac{1}{1-2z^{-1}}\\to -2^n u(-n-1)$；前面本身还有一个负号，负负得正：$-\\frac{1}{1-2z^{-1}}\\to -(-2^n u(-n-1))=+2^n u(-n-1)$！\n• 相加得 $x(n)=(0.5)^n u(n)+2^n u(-n-1)$。",
            "**第 4 步：第 (2) 问圆外收敛域 $|z|>2$（期末必考因果形态）+ 留数法对照：**\n• $|z|>2$ 同时在 $0.5$ 和 $2$ 的圆外，两项全按右边查表：$x(n)=\\big[(0.5)^n-2^n\\big]u(n)$；\n• **留数法验证第 (2) 问**：同乘 $z^2$ 得 $X(z)=\\frac{-1.5z}{(z-0.5)(z-2)}$ → 乘 $z^{n-1}$ 得 $\\frac{-1.5z^n}{(z-0.5)(z-2)}$（$n\\ge 0$ 无原点极点）→ $\\operatorname{Res}(0.5)=\\frac{-1.5(0.5)^n}{0.5-2}=(0.5)^n$，$\\operatorname{Res}(2)=\\frac{-1.5(2)^n}{2-0.5}=-2^n$ → 相加乘 $u(n)$ 得 $[(0.5)^n-2^n]u(n)$！"
          ]
        },
        {
          "id": "BP03-EX7",
          "originType": "original",
          "source": "原题 · 样卷3 七（零状态 vs 带初值对照）",
          "question": "已知系统差分方程 $y(n)-0.8y(n-1)+0.15y(n-2)=x(n)$，输入序列 $x(n)=\\delta(n)$，初始状态 $y(-1)=0,\\ y(-2)=4$，用 Z 变换法求系统响应 $y(n)$。",
          "diagramSpec": null,
          "steps": [
            "【今年期末降难口径·只考零状态】令 $y(-1)=y(-2)=0$，得 $Y_{zs}(z)=\\frac{1}{(1-0.5z^{-1})(1-0.3z^{-1})}=\\frac{2.5}{1-0.5z^{-1}}-\\frac{1.5}{1-0.3z^{-1}}$，$y_{zs}(n)=[2.5(0.5)^n-1.5(0.3)^n]u(n)$。",
            "【原样卷带初值对照】单边 Z 变换得 $(1-0.8z^{-1}+0.15z^{-2})Y^+(z)+0.6=1\\implies Y^+(z)=\\frac{0.4}{(1-0.5z^{-1})(1-0.3z^{-1})}=\\frac{1}{1-0.5z^{-1}}-\\frac{0.6}{1-0.3z^{-1}}$。",
            "原题全响应 $y(n)=[(0.5)^n-0.6(0.3)^n]u(n)$；带初值递推验算 $y(0)=0.4,\\ y(1)=0.32,\\ y(2)=0.196$ 一致。"
          ],
          "answer": "今年期末零状态解：$y_{zs}(n)=\\big[2.5(0.5)^n-1.5(0.3)^n\\big]u(n)$（原样卷带初值全响应为 $y(n)=\\big[(0.5)^n-0.6(0.3)^n\\big]u(n)$）。",
          "examWrite": [
            "**【今年期末必考写法 · 零状态响应】** 令 $y(-1)=y(-2)=0$，对差分方程取 Z 变换：\n$$(1-0.8z^{-1}+0.15z^{-2})Y_{zs}(z)=1$$",
            "$$Y_{zs}(z)=\\frac{1}{(1-0.5z^{-1})(1-0.3z^{-1})}=\\frac{2.5}{1-0.5z^{-1}}-\\frac{1.5}{1-0.3z^{-1}},\\qquad |z|>0.5$$",
            "$$y_{zs}(n)=\\big[2.5(0.5)^n-1.5(0.3)^n\\big]u(n)$$",
            "**【附 · 原样卷带初值 $y(-1)=0,\\ y(-2)=4$ 全响应对照解（今年不考）】**\n$$(1-0.8z^{-1}+0.15z^{-2})Y^+(z)-0.8y(-1)+0.15\\big[y(-1)z^{-1}+y(-2)\\big]=1$$\n代入 $y(-1)=0,\\ y(-2)=4$ 得 $(1-0.8z^{-1}+0.15z^{-2})Y^+(z)+0.6=1$：\n$$Y^+(z)=\\frac{0.4}{(1-0.5z^{-1})(1-0.3z^{-1})}=\\frac{1}{1-0.5z^{-1}}-\\frac{0.6}{1-0.3z^{-1}}$$\n$$y(n)=\\big[(0.5)^n-0.6(0.3)^n\\big]u(n)$$"
          ],
          "notes": [
            "**先划重点：今年期末只考上面的「零状态响应」（无初值）！**\n老师在复习录音明确说明今年降难不考零输入、不考初值附加项，考场遇到这题没有给非零初值（或只问零状态响应）时，直接按原题 1 的标准流程写上面 3 行即可拿满分（遮盖法算得 $A=\\frac{1}{1-0.3\\times 2}=2.5$、$B=\\frac{1}{1-0.5\\times\\frac{10}{3}}=-1.5$）。",
            "**拓展对照：原样卷带初值 $y(-1)=0,\\ y(-2)=4$ 怎么多出一个 $+0.6$？**\n• 单边 Z 变换右移性质：$y(n-1)\\leftrightarrow z^{-1}Y^+(z)+y(-1)$；$y(n-2)\\leftrightarrow z^{-2}Y^+(z)+y(-1)z^{-1}+y(-2)$；\n• 代入方程左边：$-0.8y(-1)=0$，$+0.15[y(-1)z^{-1}+y(-2)]=+0.15\\times 4=+0.6$；\n• 把 $+0.6$ 移到等号右边变成 $1-0.6=0.4$，所以分子由 $1$ 变成 $0.4$；\n• 用遮盖法算部分分式：$A=\\frac{0.4}{1-0.3\\times 2}=\\frac{0.4}{0.4}=1$，$B=\\frac{0.4}{1-0.5\\times\\frac{10}{3}}=\\frac{0.4}{-2/3}=-0.6$，查表得 $y(n)=[(0.5)^n-0.6(0.3)^n]u(n)$；\n• 递推验算：$y(0)=0.8(0)-0.15(4)+1=0.4$；$y(1)=0.8(0.4)-0.15(0)+0=0.32$；代进答案：$n=0\\Rightarrow 1-0.6=0.4$，$n=1\\Rightarrow 0.5-0.18=0.32$，分毫不差！"
          ]
        }
      ]
    },
    {
      "id": "BP-04",
      "kpId": "KP-14",
      "title": "直接 DFT 与基-2 FFT 运算量、级数与旋转因子数（10 分送分大题）",
      "scoreHint": "明确 10 分独立大题（6 个采分点：2+2+2+2+1+1）",
      "recognize": {
        "typicalPrompt": "对有限长序列 $x(n)$ 求 $N$ 点（如 $N=32,64,128$）DFT：(1) 直接计算 DFT 的复数乘法与加法次数；(2) 基-2 FFT 的复乘与复加次数；(3) 蝶形运算级数与旋转因子总数。",
        "triggers": [
          "给定 $N=2^M$ 点数（如 $16,32,64,128,1024$）",
          "连问直接 DFT 与基-2 FFT 的复数乘法次数、复数加法次数",
          "追问蝶形运算级数、旋转因子总数或乘加总耗时"
        ],
        "distinguish": "问运算量、级数、旋转因子数或耗时必套本专题 6 公式并代具体数字；若问“减少运算量的进一步措施”，属概念单选而非本大题。"
      },
      "handCalcTable": {
        "title": "禁计算器考场手算速诀表（N = 2^4 ~ 2^10，考前必背熟）",
        "headers": [
          "级数 M=log2(N)",
          "点数 N=2^M",
          "直接 DFT 复乘 N^2",
          "直接 DFT 复加 N(N-1)",
          "基-2 FFT 复乘 (N/2)log2(N)",
          "基-2 FFT 复加 Nlog2(N)",
          "旋转因子数 N/2"
        ],
        "rows": [
          [
            "4",
            "16",
            "256",
            "240",
            "32",
            "64",
            "8"
          ],
          [
            "5",
            "32",
            "1024",
            "992",
            "80",
            "160",
            "16"
          ],
          [
            "6",
            "64",
            "4096",
            "4032",
            "192",
            "384",
            "32"
          ],
          [
            "7",
            "128",
            "16384",
            "16256",
            "448",
            "896",
            "64"
          ],
          [
            "8",
            "256",
            "65536",
            "65280",
            "1024",
            "2048",
            "128"
          ],
          [
            "9",
            "512",
            "262144",
            "261632",
            "2304",
            "4608",
            "256"
          ],
          [
            "10",
            "1024",
            "1048576",
            "1047552",
            "5120",
            "10240",
            "512"
          ]
        ],
        "tips": [
          "巧算 1：牢记 N^2 = 2^(2M)（如 32^2=1024, 64^2=4096, 128^2=16384, 256^2=65536）。",
          "巧算 2：直接复加用 N^2 - N 比直接乘 N*(N-1) 更快且不易手算错。",
          "巧算 3：基-2 FFT 复数加法次数恒为复数乘法次数的 2 倍！"
        ]
      },
      "answerTemplate": [
        {
          "stepNo": 1,
          "label": "先定级数 M = log2(N)",
          "template": "将题干给定点数写成 $N=2^M$，先明确写出 $M=\\log_2 N$ 的具体整数值，后续每条严格按“先写公式 → 再代数字 → 算出终值”作答。",
          "formulaLatex": "N = 2^M \\implies M = \\log_2 N"
        },
        {
          "stepNo": 2,
          "label": "直接计算 N 点 DFT 运算量（4 分）",
          "template": "分别算出复数乘法 $N^2$（2 分）与复数加法 $N(N-1)=N^2-N$（2 分），**必须算出具体数值**。",
          "formulaLatex": "\\text{直接复乘}=N^2,\\qquad \\text{直接复加}=N(N-1)"
        },
        {
          "stepNo": 3,
          "label": "基-2 FFT 运算量（4 分）",
          "template": "分别算出复数乘法 $\\frac{N}{2}\\log_2 N$（2 分）与复数加法 $N\\log_2 N$（2 分），复加恒为复乘的 2 倍。",
          "formulaLatex": "\\text{FFT 复乘}=\\frac{N}{2}\\log_2 N,\\qquad \\text{FFT 复加}=N\\log_2 N"
        },
        {
          "stepNo": 4,
          "label": "蝶形级数与旋转因子总数（2 分）",
          "template": "写出蝶形运算级数 $M=\\log_2 N$（1 分）与不同旋转因子总数 $\\frac{N}{2}$ 个（1 分，即 $W_N^0,\\dots,W_N^{\\frac{N}{2}-1}$）。",
          "formulaLatex": "\\text{级数}=M=\\log_2 N,\\qquad \\text{旋转因子数}=\\frac{N}{2}"
        }
      ],
      "rubric": [
        {
          "item": "直接 DFT 复数乘法次数",
          "points": "2 分",
          "mustShow": "公式 N^2（1分）+ 代入具体数值算出终值（1分）"
        },
        {
          "item": "直接 DFT 复数加法次数",
          "points": "2 分",
          "mustShow": "公式 N(N-1)（1分）+ 算出终值（1分）"
        },
        {
          "item": "基-2 FFT 复数乘法次数",
          "points": "2 分",
          "mustShow": "公式 (N/2)log2(N)（1分）+ 算出终值（1分）"
        },
        {
          "item": "基-2 FFT 复数加法次数",
          "points": "2 分",
          "mustShow": "公式 Nlog2(N)（1分）+ 算出终值（1分）"
        },
        {
          "item": "蝶形运算级数",
          "points": "1 分",
          "mustShow": "M = log2(N) 具体整数值"
        },
        {
          "item": "旋转因子总数",
          "points": "1 分",
          "mustShow": "N/2 具体整数值"
        }
      ],
      "redLines": [
        "必须先写公式再代入具体点数 $N$ 算出最终数字，只写含字母 $N$ 的通式必丢一半以上分。",
        "考场严禁计算器，考前务必背熟 $N=16\\sim 1024$ 的 $N^2$ 与 $\\log_2 N$ 速诀表。",
        "直接 DFT 复加是 $N(N-1)$ 而非 $N^2$；不同旋转因子总数是 $N/2$ 而非 $N$。"
      ],
      "examples": [
        {
          "id": "BP04-EX1",
          "originType": "original",
          "source": "原题 · 样卷3 九",
          "question": "对有限长序列 $x(n)$ 求 $N=32$ 点的 DFT 变换 $X(k)$：(1) 直接计算 DFT 的复数乘法次数和复数加法次数；(2) 用基-2 FFT 算法计算 DFT 的复数乘法次数和复数加法次数；(3) 基-2 FFT 算法流图中包含多少级蝶形运算，使用到多少个旋转因子？",
          "diagramSpec": {
            "type": "fft_butterfly",
            "title": "辅助理解：8 点基-2 DIT-FFT 蝶形流图（3 级，4 个旋转因子）",
            "params": {
              "N": 8,
              "mode": "DIT"
            }
          },
          "steps": [
            "先定级数：$N=32=2^5\\implies M=\\log_2 32=5$。",
            "(1) 直接 DFT：复乘 $N^2=32^2=1024$ 次；复加 $N(N-1)=32\\times 31=992$ 次。",
            "(2) 基-2 FFT：复乘 $\\frac{N}{2}\\log_2 N=16\\times 5=80$ 次；复加 $N\\log_2 N=32\\times 5=160$ 次。",
            "(3) 级数与旋转因子：$M=5$ 级蝶形运算；$\\frac{N}{2}=16$ 个不同旋转因子（$W_{32}^0\\sim W_{32}^{15}$）。"
          ],
          "answer": "直接复乘 1024、直接复加 992；FFT 复乘 80、FFT 复加 160；5 级蝶形；16 个旋转因子。"
        },
        {
          "id": "BP04-EX2",
          "originType": "original",
          "source": "原题 · week8-2",
          "question": "如果某通用单片计算机平均每次复数乘需要 $4\\ \\mu\\text{s}$，每次复数加需要 $1\\ \\mu\\text{s}$，用来计算 $N=1024$ 点 DFT，问直接计算需要多少时间？用基-2 FFT 计算呢？",
          "diagramSpec": null,
          "steps": [
            "先定级数：$N=1024=2^{10}\\implies M=10$。",
            "直接 DFT：复乘 $1024^2=1{,}048{,}576$ 次，复加 $1024\\times 1023=1{,}047{,}552$ 次；耗时 $T_{\\text{DFT}}=1048576\\times 4+1047552\\times 1=5{,}241{,}856\\ \\mu\\text{s}\\approx 5.242\\text{ s}$。",
            "基-2 FFT：复乘 $512\\times 10=5120$ 次，复加 $1024\\times 10=10240$ 次；耗时 $T_{\\text{FFT}}=5120\\times 4+10240\\times 1=30{,}720\\ \\mu\\text{s}=30.72\\text{ ms}$。"
          ],
          "answer": "直接计算约 $5.242\\text{ s}$（$5{,}241{,}856\\ \\mu\\text{s}$）；基-2 FFT 需 $30.72\\text{ ms}$（$30{,}720\\ \\mu\\text{s}$）。"
        }
      ],
      "moreExamples": [
        {
          "id": "BP04-EX3",
          "originType": "original",
          "source": "原题 · 样卷2 一.5 & 样卷1 二.5",
          "question": "在 $N=128$ 的基-2 FFT 运算中，求从 $x(n)$ 到 $X(k)$ 需多少级蝶形运算、多少次复数乘法和复数加法？（并附直接 DFT 运算量与旋转因子数）",
          "diagramSpec": null,
          "steps": [
            "级数：$N=128=2^7\\implies M=\\log_2 128=7$ 级；旋转因子数 $\\frac{N}{2}=64$ 个。",
            "基-2 FFT：复乘 $\\frac{128}{2}\\times 7=448$ 次；复加 $128\\times 7=896$ 次。",
            "附直接 DFT：复乘 $128^2=16384$ 次；复加 $128\\times 127=16256$ 次。"
          ],
          "answer": "7 级蝶形；FFT 复乘 448 次、复加 896 次（旋转因子 64 个；直接 DFT 复乘 16384、复加 16256）。"
        }
      ]
    },
    {
      "id": "BP-05",
      "kpId": "KP-16",
      "title": "IIR 直接型读 H(z) + 画级联型网络结构（明确不考并联型）",
      "scoreHint": "约 8~10 分（画图 + 计算，与作业方向相反：先读图再画级联型）",
      "recognize": {
        "typicalPrompt": "已知 IIR 系统直接型网络结构如图所示（或给定差分方程 / $H(z)$），(1) 写出系统函数 $H(z)$ 表达式；(2) 画出该系统的级联型网络结构。",
        "triggers": [
          "给出带反馈环的 IIR 直接型框图（或含 $y(n-k)$ 的差分方程 / 有理分式 $H(z)$）",
          "要求“由直接型图反推 $H(z)$”并“画级联型结构”",
          "明确仅考直接型与级联型，不考并联型"
        ],
        "distinguish": "有反馈环（分母含 $z^{-k}$）且要求画级联型的大题用本套路；若无反馈环且仅由框图写 $h(n)$，则是 FIR 直接型填空题。"
      },
      "answerTemplate": [
        {
          "stepNo": 1,
          "label": "辨认直接型结构并反推 H(z)（首次变号！）",
          "template": "中间单列串联 $z^{-1}$ 为直接 II 型（左反馈 $c_k$、右前馈 $b_r$）；左右两列 $z^{-1}$ 为直接 I 型（左前馈、右反馈）。前馈增益 $b_r$ **原号进分子**，反馈增益 $c_k$ **变号进分母**。无标号支路默认 1，缺失支路系数为 0。",
          "formulaLatex": "H(z)=\\frac{b_0+b_1 z^{-1}+b_2 z^{-2}+\\cdots}{1-c_1 z^{-1}-c_2 z^{-2}-\\cdots}"
        },
        {
          "stepNo": 2,
          "label": "分子/分母实系数因式分解",
          "template": "将 $H(z)$ 分子与分母分别按实系数分解为一阶节与二阶节（共轭复根保留二阶实多项式）的乘积 $H(z)=H_1(z)\\cdot H_2(z)\\cdots$（任意等价配对均满分）。",
          "formulaLatex": "H(z)=H_1(z)\\cdot H_2(z)=\\frac{\\beta_{10}+\\beta_{11}z^{-1}}{1+\\alpha_{11}z^{-1}}\\cdot\\frac{\\beta_{20}+\\beta_{21}z^{-1}}{1+\\alpha_{21}z^{-1}}"
        },
        {
          "stepNo": 3,
          "label": "画各子节直接 II 型并串联（二次变号！）",
          "template": "对子节 $\\frac{\\beta_0+\\beta_1 z^{-1}(+\\beta_2 z^{-2})}{1+\\alpha_1 z^{-1}(+\\alpha_2 z^{-2})}$，中间画对应个数 $z^{-1}$ 向下箭头，**左侧反馈画 $-\\alpha_1\\,(,-\\alpha_2)$（再次变号！）**指向入口加法器，右侧前馈画 $\\beta_0,\\beta_1\\,(,\\beta_2)$ 指向出口加法器；各子节从左到右首尾相连，标齐 $x(n),y(n)$ 与全部箭头。",
          "formulaLatex": "\\text{分母 }1+\\alpha_1 z^{-1}+\\alpha_2 z^{-2}\\iff\\text{反馈支路增益 }-\\alpha_1,\\ -\\alpha_2"
        }
      ],
      "rubric": [
        {
          "item": "由直接型图正确读出 H(z)",
          "points": "4 分",
          "mustShow": "分子原号全对（2分）+ 分母反馈系数正确变号（2分）"
        },
        {
          "item": "分子分母实系数因式分解",
          "points": "2 分",
          "mustShow": "分解结果与原 H(z) 等价且为实系数一/二阶节"
        },
        {
          "item": "级联型网络结构图",
          "points": "4 分",
          "mustShow": "子节串联、z^-1 数量、箭头方向、前馈系数与反馈变号全对"
        }
      ],
      "redLines": [
        "两次变号铁律：读图写分母时反馈支路必须变号；画级联型写回反馈支路时必须再次变号。",
        "本次期末明确不考 IIR 并联型结构，考场勿画并联型。",
        "务必看清图上紧贴横线的负号，不可漏画信号流箭头与求和节点。"
      ],
      "examples": [
        {
          "id": "BP05-EX1",
          "originType": "original",
          "source": "原题 · 样卷3 四",
          "question": "设数字滤波器的差分方程为 $y(n)=3x(n)+4x(n-1)+x(n-2)+5y(n-1)-6y(n-2)$（对应 2 阶直接 II 型：左反馈 `+5, -6`，右前馈 `3, 4, 1`），(1) 求系统函数 $H(z)$；(2) 画出该滤波器的级联型结构。",
          "diagramSpec": {
            "type": "signal_flow_iir",
            "title": "母题 1 级联型结构：H1(z)·H2(z)",
            "params": {
              "form": "cascade",
              "sections": [
                {
                  "b": [
                    3,
                    1
                  ],
                  "a": [
                    1,
                    -2
                  ]
                },
                {
                  "b": [
                    1,
                    1
                  ],
                  "a": [
                    1,
                    -3
                  ]
                }
              ]
            }
          },
          "steps": [
            "(1) 读图/移项写 $H(z)$：前馈 `3, 4, 1` 原号进分子，反馈 `+5, -6` 变号为 `-5, +6` 进分母，得 $H(z)=\\frac{3+4z^{-1}+z^{-2}}{1-5z^{-1}+6z^{-2}}$。",
            "(2) 实系数因式分解：$H(z)=\\frac{(3+z^{-1})(1+z^{-1})}{(1-2z^{-1})(1-3z^{-1})}=\\frac{3+z^{-1}}{1-2z^{-1}}\\cdot\\frac{1+z^{-1}}{1-3z^{-1}}$。",
            "(3) 画级联型（二次变号）：第 1 节（1 个 $z^{-1}$，左反馈 `+2`，右前馈 `3, 1`）输出串联至第 2 节（1 个 $z^{-1}$，左反馈 `+3`，右前馈 `1, 1`）。"
          ],
          "answer": "$H(z)=\\frac{3+4z^{-1}+z^{-2}}{1-5z^{-1}+6z^{-2}}=\\frac{3+z^{-1}}{1-2z^{-1}}\\cdot\\frac{1+z^{-1}}{1-3z^{-1}}$（串联两一阶直接 II 型节，反馈分别为 `+2` 与 `+3`）。"
        },
        {
          "id": "BP05-EX2",
          "originType": "original",
          "source": "原题 · 样卷2 八",
          "question": "根据系统函数 $H(z)=\\frac{(2-0.379z^{-1})(4-1.24z^{-1}+5.264z^{-2})}{(1-0.25z^{-1})(1-z^{-1}+0.5z^{-2})}$ 画出 IIR 系统级联型结构。",
          "diagramSpec": {
            "type": "signal_flow_iir",
            "title": "母题 2 级联型结构：一阶节 + 二阶节",
            "params": {
              "form": "cascade",
              "sections": [
                {
                  "b": [
                    2,
                    -0.379
                  ],
                  "a": [
                    1,
                    -0.25
                  ]
                },
                {
                  "b": [
                    4,
                    -1.24,
                    5.264
                  ],
                  "a": [
                    1,
                    -1,
                    0.5
                  ]
                }
              ]
            }
          },
          "steps": [
            "检查二阶分母 $\\Delta=(-1)^2-4(0.5)=-1<0$ 不可实分解，拆为 1 个一阶节与 1 个二阶节串联：$H_1(z)=\\frac{2-0.379z^{-1}}{1-0.25z^{-1}}$，$H_2(z)=\\frac{4-1.24z^{-1}+5.264z^{-2}}{1-z^{-1}+0.5z^{-2}}$。",
            "画级联型（分母系数变号作反馈）：第 1 节（1 个 $z^{-1}$）左反馈 `+0.25`、右前馈 `2, -0.379`；串联第 2 节（2 个 $z^{-1}$）左反馈 `+1, -0.5`、右前馈 `4, -1.24, +5.264`。"
          ],
          "answer": "一阶直接 II 型节（反馈 `+0.25`，前馈 `2, -0.379`）与二阶直接 II 型节（反馈 `+1, -0.5`，前馈 `4, -1.24, +5.264`）串联。"
        }
      ],
      "moreExamples": [
        {
          "id": "BP05-EX3",
          "originType": "original",
          "source": "原题 · week10-1",
          "question": "已知系统差分方程 $y(n)=\\frac{3}{4}y(n-1)-\\frac{1}{8}y(n-2)+x(n)+\\frac{1}{3}x(n-1)$，求 $H(z)$ 并画出直接 II 型和级联型结构。",
          "diagramSpec": {
            "type": "signal_flow_iir",
            "title": "week10-1 级联型结构：两一阶节串联",
            "params": {
              "form": "cascade",
              "sections": [
                {
                  "b": [
                    1,
                    0.333
                  ],
                  "a": [
                    1,
                    -0.5
                  ]
                },
                {
                  "b": [
                    1
                  ],
                  "a": [
                    1,
                    -0.25
                  ]
                }
              ]
            }
          },
          "steps": [
            "写 $H(z)$ 并因式分解：$H(z)=\\frac{1+\\frac{1}{3}z^{-1}}{1-\\frac{3}{4}z^{-1}+\\frac{1}{8}z^{-2}}=\\frac{1+\\frac{1}{3}z^{-1}}{(1-\\frac{1}{2}z^{-1})(1-\\frac{1}{4}z^{-1})}$。",
            "直接 II 型：中间 2 个 $z^{-1}$，左反馈 `3/4, -1/8`，右前馈 `1, 1/3`。",
            "级联型：拆为 $\\frac{1+\\frac{1}{3}z^{-1}}{1-\\frac{1}{2}z^{-1}}\\cdot\\frac{1}{1-\\frac{1}{4}z^{-1}}$，第 1 节左反馈 `+1/2`、右前馈 `1, 1/3`，串联第 2 节左反馈 `+1/4`、右前馈 `1`。"
          ],
          "answer": "$H(z)=\\frac{1+\\frac{1}{3}z^{-1}}{(1-\\frac{1}{2}z^{-1})(1-\\frac{1}{4}z^{-1})}$，串联两一阶直接 II 型节（反馈分别为 `+1/2` 与 `+1/4`）。"
        },
        {
          "id": "BP05-EX4",
          "originType": "original",
          "source": "原题 · week10-2",
          "question": "设系统函数 $H(z)=4\\frac{(1+z^{-1})(1-1.414z^{-1}+z^{-2})}{(1-0.5z^{-1})(1+0.9z^{-1}+0.81z^{-2})}$，写出各种可能的级联型结构，并指出哪一种最好。",
          "diagramSpec": {
            "type": "signal_flow_iir",
            "title": "week10-2 最优级联型结构（第③种：总增益 4 置首节分子）",
            "params": {
              "form": "cascade",
              "sections": [
                {
                  "b": [
                    4,
                    -5.656,
                    4
                  ],
                  "a": [
                    1,
                    -0.5
                  ]
                },
                {
                  "b": [
                    1,
                    1
                  ],
                  "a": [
                    1,
                    0.9,
                    0.81
                  ]
                }
              ]
            }
          },
          "steps": [
            "共有 4 种实系数级联（2 种零极点配对 × 2 种前后顺序，总增益 `4` 放输入或输出端）：① $\\frac{1+z^{-1}}{1-0.5z^{-1}}\\cdot\\frac{1-1.414z^{-1}+z^{-2}}{1+0.9z^{-1}+0.81z^{-2}}$；② 将①两节颠倒；③ $\\frac{1-1.414z^{-1}+z^{-2}}{1-0.5z^{-1}}\\cdot\\frac{1+z^{-1}}{1+0.9z^{-1}+0.81z^{-2}}$；④ 将③两节颠倒。",
            "按零极点就近配对原则：共轭复极点 $p_{2,3}=-0.45\\pm j0.7794$ 距实零点 $z_1=-1$ 更近（$0.954<1.159$），且高 Q 值节置后可减小溢出与噪声，故第③种结构最优。"
          ],
          "answer": "共 4 种实系数级联；第③种 $4\\cdot\\frac{1-1.414z^{-1}+z^{-2}}{1-0.5z^{-1}}\\cdot\\frac{1+z^{-1}}{1+0.9z^{-1}+0.81z^{-2}}$ 最优。"
        },
        {
          "id": "BP05-EX5",
          "originType": "original",
          "source": "原题 · 样卷1 八",
          "question": "【进阶流图拓展原题，期末仅考标准直接型→级联型】根据复合信号流图写出系统函数 $H(z)$：左半为 2 阶转置直接 II 型（两向上 $z^{-1}$，前向增益 $1, 0.5, 2$，反馈增益 $1.5, 0.5$）输出 $y_1(n)$；右半 $y_1(n)$ 进节点 $y_2(n)$（带 $-0.2z^{-1}$ 反馈环），一路经增益 $2$ 至 $y(n)$，另一路经直接 II 型二阶节（左反馈 $0.2, -0.8$，右前向 $4, 1, 2$）输出 $y_3(n)$ 汇入 $y(n)$。",
          "diagramSpec": null,
          "steps": [
            "【考纲备注】本题为复合信号流图进阶拓展原题，期末仅考标准直接型读 $H(z)$ 再画级联型（不考并联型），用于强化节点方程与反馈变号直觉。",
            "左侧转置直接 II 型：$Y_1(z)=(1+0.5z^{-1}+2z^{-2})X(z)+(1.5z^{-1}+0.5z^{-2})Y_1(z)\\implies H_1(z)=\\frac{1+0.5z^{-1}+2z^{-2}}{1-1.5z^{-1}-0.5z^{-2}}$。",
            "右侧节点 $y_2(n)$：$Y_2(z)=Y_1(z)-0.2z^{-1}Y_2(z)\\implies\\frac{Y_2(z)}{Y_1(z)}=\\frac{1}{1+0.2z^{-1}}$。",
            "下方直接 II 型二阶节与输出求和：$Y_3(z)=\\frac{4+z^{-1}+2z^{-2}}{1-0.2z^{-1}+0.8z^{-2}}Y_2(z)$，$Y(z)=2Y_2(z)+Y_3(z)$，联立相乘得总系统函数 $H(z)$。"
          ],
          "answer": "$H(z)=\\frac{1+0.5z^{-1}+2z^{-2}}{1-1.5z^{-1}-0.5z^{-2}}\\cdot\\frac{1}{1+0.2z^{-1}}\\cdot\\left(2+\\frac{4+z^{-1}+2z^{-2}}{1-0.2z^{-1}+0.8z^{-2}}\\right)$"
        }
      ]
    },
    {
      "id": "BP-06",
      "kpId": "KP-19",
      "title": "IIR 滤波器设计（6 步简答 + H_a(s)→H(z) 两种转换计算）",
      "scoreHint": "8 分简答 / 转换计算（课堂标准 6 步 + 脉冲不变法/双线性法实操）",
      "recognize": {
        "typicalPrompt": "【考法A·简答】简述利用模拟原型法和【双线性/脉冲响应不变法】设计数字【高通/带通/带阻】滤波器的过程（8 分）；【考法B·计算】已知模拟系统函数 $H_a(s)$ 和采样周期 $T$，采用脉冲响应不变法/双线性变换法求数字滤波器 $H(z)$。",
        "triggers": [
          "问“简述设计过程/步骤” → 直接默写课堂标准 6 步（第 2、6 步写公式各 2 分）",
          "给出具体 $H_a(s)$（如 $\\frac{1}{s^2+s+1}$）和 $T=2\\text{ s}$ → 按下面两种转换实操步法算 $H(z)$",
          "题干点名“脉冲响应不变法”或“双线性变换法”"
        ],
        "distinguish": "只问过程就默写 6 步；给了具体 $H_a(s)$ 就算第 6 步：脉冲不变法拆部分分式直接换分母（不乘 $T$、不通分），双线性法代 $s=\\frac{2}{T}\\frac{1-z^{-1}}{1+z^{-1}}$ 整理成 $z^{-1}$ 有理分式。"
      },
      "answerTemplate": [
        {
          "stepNo": 1,
          "label": "第 1 步（1 分）：确定数字目标滤波器技术指标",
          "template": "写出数字【高通/带通/带阻】滤波器的通带截止频率、阻带截止频率及通阻带衰减指标（如 $\\omega_p,\\omega_s,\\alpha_p,\\alpha_s$ 或 $\\omega_{p1},\\omega_{p2},\\omega_{s1},\\omega_{s2},\\alpha_p,\\alpha_s$）。",
          "formulaLatex": "\\omega_p,\\ \\omega_s,\\ \\alpha_p,\\ \\alpha_s\\quad(\\text{带通/带阻为 }\\omega_{p1},\\omega_{p2},\\omega_{s1},\\omega_{s2},\\alpha_p,\\alpha_s)"
        },
        {
          "stepNo": 2,
          "label": "第 2 步（2 分，必写公式！）：数字指标 → 模拟指标",
          "template": "将数字【高通/带通/带阻】技术指标转换为模拟【高通/带通/带阻】技术指标；**双线性变换法必写预畸变公式，脉冲响应不变法必写线性映射公式**（缺公式扣 1 分！）。",
          "formulaLatex": "\\text{双线性法：}\\Omega=\\frac{2}{T}\\tan\\left(\\frac{\\omega}{2}\\right)\\quad\\Big|\\quad\\text{脉冲不变法：}\\Omega=\\frac{\\omega}{T}"
        },
        {
          "stepNo": 3,
          "label": "第 3 步（1 分）：模拟目标指标 → 模拟归一化低通指标",
          "template": "通过模拟频率变换将模拟【高通/带通/带阻】的设计指标转换为模拟归一化低通技术指标（通带边界归一化为 $\\lambda_p=1$）。",
          "formulaLatex": "\\text{高通 }\\lambda=\\frac{\\Omega_p}{\\Omega}\\ ;\\ \\text{带通 }\\lambda=\\frac{\\Omega^2-\\Omega_0^2}{B\\Omega}\\ ;\\ \\text{带阻 }\\lambda=\\frac{B\\Omega}{\\Omega_0^2-\\Omega^2}"
        },
        {
          "stepNo": 4,
          "label": "第 4 步（1 分）：设计模拟归一化低通滤波器 G(p)",
          "template": "根据归一化低通指标确定阶数与模拟原型类型，设计模拟归一化低通滤波器，求得传输函数 $G(p)$（或 $H_a(p)$）。",
          "formulaLatex": "G(p)\\ (\\text{或 }H_a(p))"
        },
        {
          "stepNo": 5,
          "label": "第 5 步（1 分）：模拟归一化低通 G(p) → 模拟目标滤波器 H_a(s)",
          "template": "将对应的模拟频率变换代入 $G(p)$，转换成模拟【高通/带通/带阻】滤波器系统函数 $H_a(s)$。",
          "formulaLatex": "H_a(s)=G(p)\\Big|_{p=f(s)}"
        },
        {
          "stepNo": 6,
          "label": "第 6 步（2 分，必写公式！）：模拟 H_a(s) → 数字 H(z)",
          "template": "利用题干指定方法将模拟【高通/带通/带阻】滤波器 $H_a(s)$ 转换成数字滤波器 $H(z)$；**双线性法写代换式，脉冲不变法写部分分式映射且前端严禁乘 $T$**（缺公式扣 1 分！）。",
          "formulaLatex": "\\text{双线性法：}H(z)=H_a(s)\\Big|_{s=\\frac{2}{T}\\frac{1-z^{-1}}{1+z^{-1}}}\\quad\\Big|\\quad\\text{脉冲不变法：}H_a(s)=\\sum\\frac{A_k}{s-s_k}\\Rightarrow H(z)=\\sum\\frac{A_k}{1-e^{s_k T}z^{-1}}"
        }
      ],
      "rubric": [
        {
          "item": "第 1、3、4、5 步文字主干",
          "points": "各 1 分（共 4 分）",
          "mustShow": "严格对应“数字指标→模拟目标→归一化低通→G(p)→H_a(s)”链路"
        },
        {
          "item": "第 2 步（数字→模拟指标转换 + 公式）",
          "points": "2 分",
          "mustShow": "文字表述（1分）+ 正确对应公式（1分，漏公式必扣）"
        },
        {
          "item": "第 6 步（H_a(s)→H(z) 转换 + 公式）",
          "points": "2 分",
          "mustShow": "文字表述（1分）+ 正确对应公式（1分；脉冲不变法前端不乘 T）"
        }
      ],
      "redLines": [
        "严禁照搬网上 5 步异构流程，必须严格按课堂标准 6 步（1+2+1+1+1+2=8 分）逐条作答。",
        "第 2 步与第 6 步各占 2 分，必须写出对应核心公式，漏公式必扣分。",
        "脉冲响应不变法公式前端严禁乘采样周期 $T$，写到部分分式求和即止。"
      ],
      "examples": [
        {
          "id": "BP06-EX1",
          "originType": "original",
          "source": "原题 · 考点(13) 题23 & 样卷2 九",
          "question": "简述利用模拟滤波器的设计方法和双线性变换法，设计数字带通滤波器的详细步骤。",
          "diagramSpec": {
            "type": "sz_mapping",
            "title": "s 平面到 z 平面单值映射示意（双线性变换法）",
            "params": {
              "method": "BLT"
            }
          },
          "steps": [
            "1. (1 分) 确定数字带通滤波器的技术指标（$\\omega_{p1},\\omega_{p2},\\omega_{s1},\\omega_{s2},\\alpha_p,\\alpha_s$）。",
            "2. (2 分) 将数字带通技术指标转换成模拟带通技术指标（频率预畸变）：$\\Omega=\\frac{2}{T}\\tan(\\frac{\\omega}{2})$。",
            "3. (1 分) 将模拟带通的设计指标转换为模拟归一化低通技术指标（$B=\\Omega_{p2}-\\Omega_{p1},\\ \\Omega_0=\\sqrt{\\Omega_{p1}\\Omega_{p2}}$）。",
            "4. (1 分) 设计模拟归一化低通滤波器，求得传输函数 $G(p)$（或 $H_a(p)$）。",
            "5. (1 分) 将模拟归一化低通 $G(p)$ 转换成模拟带通滤波器 $H_a(s)$（代入 $p=\\frac{s^2+\\Omega_0^2}{Bs}$）。",
            "6. (2 分) 利用双线性变换法将模拟带通滤波器 $H_a(s)$ 转换成数字带通滤波器 $H(z)$：$H(z)=H_a(s)\\big|_{s=\\frac{2}{T}\\frac{1-z^{-1}}{1+z^{-1}}}$。"
          ],
          "answer": "完整写出上述课堂标准 6 步，务必写全第 2 步预畸变公式与第 6 步双线性代换式（满分 8 分）。"
        },
        {
          "id": "BP06-EX2",
          "originType": "original",
          "source": "原题 · week11-2",
          "question": "简述利用模拟滤波器的设计方法和双线性变换法，设计数字高通滤波器的过程。",
          "diagramSpec": null,
          "steps": [
            "1. (1 分) 确定数字高通滤波器的技术指标（$\\omega_p,\\ \\omega_s,\\ \\alpha_p,\\ \\alpha_s$）。",
            "2. (2 分) 将数字高通技术指标转换成模拟高通技术指标（频率预畸变）：$\\Omega=\\frac{2}{T}\\tan(\\frac{\\omega}{2})$。",
            "3. (1 分) 将模拟高通的设计指标转换为模拟归一化低通技术指标（$\\lambda=\\frac{\\Omega_p}{\\Omega}$）。",
            "4. (1 分) 设计模拟归一化低通滤波器，求得传输函数 $G(p)$（或 $H_a(p)$）。",
            "5. (1 分) 将模拟归一化低通 $G(p)$ 转换成模拟高通滤波器 $H_a(s)$（代入 $p=\\frac{\\Omega_p}{s}$）。",
            "6. (2 分) 利用双线性变换法将模拟高通滤波器 $H_a(s)$ 转换成数字高通滤波器 $H(z)$：$H(z)=H_a(s)\\big|_{s=\\frac{2}{T}\\frac{1-z^{-1}}{1+z^{-1}}}$。"
          ],
          "answer": "完整写出上述高通 6 步，重点核对第 2 步与第 6 步公式（满分 8 分）。"
        }
      ],
      "moreExamples": [
        {
          "id": "BP06-EX3",
          "originType": "original",
          "source": "原题 · 样卷1 九",
          "question": "简答利用模拟滤波器的设计方法和双线性变换法，设计数字滤波器的步骤。（按本课程课堂标准 6 步规范作答）",
          "diagramSpec": null,
          "steps": [
            "1. (1 分) 确定数字目标滤波器的技术指标（通/阻带边界频率及 $\\alpha_p,\\alpha_s$）。",
            "2. (2 分) 将数字技术指标通过预畸变 $\\Omega=\\frac{2}{T}\\tan(\\frac{\\omega}{2})$ 转换为模拟技术指标。",
            "3. (1 分) 将模拟目标技术指标转换为模拟归一化低通技术指标。",
            "4. (1 分) 设计模拟归一化低通原型滤波器 $G(p)$。",
            "5. (1 分) 将 $G(p)$ 经去归一化与模拟频率变换得模拟目标滤波器 $H_a(s)$。",
            "6. (2 分) 代入双线性变换 $s=\\frac{2}{T}\\frac{1-z^{-1}}{1+z^{-1}}$ 将 $H_a(s)$ 转换为数字滤波器 $H(z)$。"
          ],
          "answer": "按上述 6 步作答，确保第 2、6 步公式完整无误（若题干改为脉冲响应不变法，则第 2 步换 $\\Omega=\\frac{\\omega}{T}$，第 6 步换部分分式映射且前端不乘 $T$）。"
        },
        {
          "id": "BP-06-EX4",
          "originType": "original",
          "source": "原题 · 考点(14) & week11-1 题5.(1)",
          "question": "已知模拟滤波器的系统函数为 $H_a(s)=\\frac{1}{s^2+s+1}$，设采样周期 $T=2\\text{ s}$，试分别采用**脉冲响应不变法**和**双线性变换法**将其转换为数字滤波器 $H(z)$。",
          "diagramSpec": null,
          "steps": [
            "**【方法一：脉冲响应不变法】第 1 步（求极点）**：令分母 $s^2+s+1=0$，用求根公式 $s=\\frac{-1\\pm\\sqrt{1-4}}{2}$ 得一对共轭复极点 $s_1=-\\frac{1}{2}+\\frac{\\sqrt{3}}{2}j$，$s_2=-\\frac{1}{2}-\\frac{\\sqrt{3}}{2}j$。",
            "**第 2 步（部分分式求留数 $A_1, A_2$）**：将 $H_a(s)$ 拆为 $\\frac{A_1}{s-s_1}+\\frac{A_2}{s-s_2}$。算 $A_1=(s-s_1)H_a(s)\\big|_{s=s_1}=\\frac{1}{s_1-s_2}=\\frac{1}{\\sqrt{3}j}=-\\frac{\\sqrt{3}}{3}j$；同理 $A_2=\\frac{1}{s_2-s_1}=\\frac{\\sqrt{3}}{3}j$（共轭极点留数也共轭）。",
            "**第 3 步（套本课程公式映射到 $z$ 域，前端不乘 $T$）**：按 $\\frac{A_k}{s-s_k}\\to\\frac{A_k}{1-e^{s_k T}z^{-1}}$，代入 $T=2$ 得 $s_1 T=-1+\\sqrt{3}j$、$s_2 T=-1-\\sqrt{3}j$，写出 $H(z)=\\frac{-\\frac{\\sqrt{3}}{3}j}{1-e^{-1+\\sqrt{3}j}z^{-1}}+\\frac{\\frac{\\sqrt{3}}{3}j}{1-e^{-1-\\sqrt{3}j}z^{-1}}$。**写到这里直接停手就是满分，不必强行通分！**（若通分合并共轭项则得 $\\frac{2\\sqrt{3}}{3}\\cdot\\frac{e^{-1}\\sin(\\sqrt{3})\\,z^{-1}}{1-2e^{-1}\\cos(\\sqrt{3})\\,z^{-1}+e^{-2}z^{-2}}$）。",
            "**【方法二：双线性变换法】第 1 步（先代 $T$ 简化 $s$）**：因为 $T=2$，所以 $s=\\frac{2}{T}\\frac{1-z^{-1}}{1+z^{-1}}=\\frac{1-z^{-1}}{1+z^{-1}}$。",
            "**第 2 步（代入 $H_a(s)$ 并消繁分母）**：$H(z)=\\frac{1}{\\left(\\frac{1-z^{-1}}{1+z^{-1}}\\right)^2+\\frac{1-z^{-1}}{1+z^{-1}}+1}$，分子分母同乘 $(1+z^{-1})^2$ 得 $\\frac{(1+z^{-1})^2}{(1-z^{-1})^2+(1-z^{-1})(1+z^{-1})+(1+z^{-1})^2}$。",
            "**第 3 步（展开合并同类项整理为 $z^{-1}$ 有理分式）**：分子为 $1+2z^{-1}+z^{-2}$；分母展开为 $(1-2z^{-1}+z^{-2})+(1-z^{-2})+(1+2z^{-1}+z^{-2})=3+z^{-2}$，故得 $H(z)=\\frac{1+2z^{-1}+z^{-2}}{3+z^{-2}}$。"
          ],
          "answer": "脉冲响应不变法：$H(z)=\\frac{-\\frac{\\sqrt{3}}{3}j}{1-e^{-1+\\sqrt{3}j}z^{-1}}+\\frac{\\frac{\\sqrt{3}}{3}j}{1-e^{-1-\\sqrt{3}j}z^{-1}}$（不乘 $T$，停在部分分式即可）；双线性变换法：$H(z)=\\frac{1+2z^{-1}+z^{-2}}{3+z^{-2}}$。"
        },
        {
          "id": "BP-06-EX5",
          "originType": "original",
          "source": "原题 · week11-1 题5.(2)",
          "question": "已知模拟滤波器的系统函数为 $H_a(s)=\\frac{b}{2s^2+3s+1}$，设采样周期 $T=2\\text{ s}$，试分别采用**脉冲响应不变法**和**双线性变换法**将其转换为数字滤波器 $H(z)$。",
          "diagramSpec": null,
          "steps": [
            "**【方法一：脉冲响应不变法】第 1 步（分母首项系数先化 1！）**：因式分解 $2s^2+3s+1=(2s+1)(s+1)=2(s+\\frac{1}{2})(s+1)$，得 $H_a(s)=\\frac{b/2}{(s+1/2)(s+1)}$，实极点 $s_1=-\\frac{1}{2},\\ s_2=-1$（切记保留字母 $b$）。",
            "**第 2 步（部分分式求留数）**：$A_1=(s+\\frac{1}{2})H_a(s)\\big|_{s=-1/2}=\\frac{b/2}{1/2}=b$；$A_2=(s+1)H_a(s)\\big|_{s=-1}=\\frac{b/2}{-1/2}=-b$，故 $H_a(s)=\\frac{b}{s+1/2}-\\frac{b}{s+1}$。",
            "**第 3 步（代 $T=2$ 直接映射，前端不乘 $T$）**：$s_1 T=-1,\\ s_2 T=-2$，直接得 $H(z)=\\frac{b}{1-e^{-1}z^{-1}}-\\frac{b}{1-e^{-2}z^{-1}}$（写到此停手即可）。",
            "**【方法二：双线性变换法】第 1 步（代 $T=2\\Rightarrow s=\\frac{1-z^{-1}}{1+z^{-1}}$）**：$H(z)=\\frac{b}{2\\left(\\frac{1-z^{-1}}{1+z^{-1}}\\right)^2+3\\left(\\frac{1-z^{-1}}{1+z^{-1}}\\right)+1}$。",
            "**第 2 步（分子分母同乘 $(1+z^{-1})^2$ 并合并同类项）**：分子 $=b(1+2z^{-1}+z^{-2})$；分母 $=2(1-2z^{-1}+z^{-2})+3(1-z^{-2})+(1+2z^{-1}+z^{-2})=(2+3+1)+(-4+2)z^{-1}+(2-3+1)z^{-2}=6-2z^{-1}$。"
          ],
          "answer": "脉冲响应不变法：$H(z)=\\frac{b}{1-e^{-1}z^{-1}}-\\frac{b}{1-e^{-2}z^{-1}}$；双线性变换法：$H(z)=\\frac{b(1+2z^{-1}+z^{-2})}{6-2z^{-1}}$。"
        },
        {
          "id": "BP-06-EX6",
          "originType": "original",
          "source": "原题 · 样卷3 八（8 分）",
          "question": "已知模拟滤波器的传输函数为 $H_a(s)=\\frac{s}{s^2+\\frac{3}{4}s+\\frac{1}{8}}$，采用**脉冲响应不变法**，将 $H_a(s)$ 转换成数字滤波器 $H(z)$，设 $T=2\\text{ s}$，并说明 $H(z)$ 适合哪种网络结构实现。",
          "diagramSpec": null,
          "steps": [
            "**第 1 步（因式分解找极点）**：分母 $s^2+\\frac{3}{4}s+\\frac{1}{8}=(s+\\frac{1}{2})(s+\\frac{1}{4})$，故两个单极点为 $s_1=-\\frac{1}{2}$、$s_2=-\\frac{1}{4}$。",
            "**第 2 步（部分分式展开求留数 $A_1, A_2$）**：$A_1=(s+\\frac{1}{2})H_a(s)\\big|_{s=-1/2}=\\frac{-1/2}{-1/2+1/4}=2$；$A_2=(s+\\frac{1}{4})H_a(s)\\big|_{s=-1/4}=\\frac{-1/4}{-1/4+1/2}=-1$，得 $H_a(s)=\\frac{2}{s+1/2}-\\frac{1}{s+1/4}$。",
            "**第 3 步（套本课程公式代 $T=2$，前端不乘 $T$）**：$s_1 T=-1,\\ s_2 T=-\\frac{1}{2}$，直接映射得 $H(z)=\\frac{2}{1-e^{-1}z^{-1}}-\\frac{1}{1-e^{-1/2}z^{-1}}$。",
            "**第 4 步（回答网络结构）**：结果自然呈一阶子系统相加（部分分式求和）形式，最适合采用**并联型**网络结构直接实现（若通分拆乘积则可用级联型）。"
          ],
          "answer": "$H(z)=\\frac{2}{1-e^{-1}z^{-1}}-\\frac{1}{1-e^{-1/2}z^{-1}}$（按本课程口径前端不乘 $T$）；呈求和形式，适合采用并联型网络结构实现。"
        }
      ]
    },
    {
      "id": "BP-07",
      "kpId": "KP-22",
      "title": "第一类线性相位 FIR 判断、幅频 H_g(ω) 与相频 θ(ω)（禁答第 4 问）",
      "scoreHint": "约 10~12 分（压轴必考大题；仅考偶对称第一类，N 奇/偶二选一）",
      "recognize": {
        "typicalPrompt": "设 FIR 滤波器的系统函数为 $H(z)=h(0)+h(1)z^{-1}+\\cdots+h(N-1)z^{-(N-1)}$，求：(1) 单位脉冲响应 $h(n)$；(2) 判断是否具有线性相位及类型；(3) 求幅度特性函数 $H_g(\\omega)$ 与相位特性函数 $\\theta(\\omega)$。",
        "triggers": [
          "给出无分母的 FIR 负幂多项式 $H(z)$，且系数首尾偶对称",
          "固定三连问：求 $h(n)$ → 判线性相位及类型 → 求 $H_g(\\omega)$ 与 $\\theta(\\omega)$",
          "压轴大题，偶对称（无论 $N$ 奇/偶）统称第一类线性相位"
        ],
        "distinguish": "无分母偶对称多项式求 $H_g(\\omega)$、$\\theta(\\omega)$ 必用本套路（实考禁答第 4 问）；若给定分式 $H(z)$ 问 $H(e^{j\\omega})$，直接令 $z=e^{j\\omega}$ 填空。"
      },
      "answerTemplate": [
        {
          "stepNo": 1,
          "label": "第(1)问：读取单位脉冲响应 h(n)（必标 n=0 下划线）",
          "template": "依据 $H(z)=\\sum_{n=0}^{N-1}h(n)z^{-n}$ 读取全部系数（缺项补 0），写成花括号集合形式，**必须在 $n=0$ 处标下划线**并写明长度 $N$。",
          "formulaLatex": "h(n)=\\{\\underline{h(0)},\\ h(1),\\ \\dots,\\ h(N-1)\\},\\quad N=\\text{具体数字}"
        },
        {
          "stepNo": 2,
          "label": "第(2)问：判断线性相位类型（严守第一类口径！）",
          "template": "逐对验证偶对称关系 $h(n)=h(N-1-n)$，明确写出结论：“因为 $h(n)$ 满足偶对称条件 $h(n)=h(N-1-n)$，所以该滤波器具有【第一类】线性相位。”（**无论 $N$ 奇/偶，只要偶对称一律写第一类！**）",
          "formulaLatex": "h(n)=h(N-1-n)\\ (0\\le n\\le N-1)\\implies\\text{第一类线性相位}"
        },
        {
          "stepNo": 3,
          "label": "第(3)问：欧拉推导 H_g(ω) 与代入具体数值求 θ(ω)",
          "template": "必须完整写出推导三步：① 令 $z=e^{j\\omega}$ 写 $H(e^{j\\omega})$；② 算群延时 $\\tau=\\frac{N-1}{2}$ 并提取公因式 $e^{-j\\tau\\omega}$；③ 首尾配对用欧拉公式 $e^{j\\alpha}+e^{-j\\alpha}=2\\cos\\alpha$ 合并余弦；最后分别写出 $H_g(\\omega)$ 与代入具体数字的 $\\theta(\\omega)=-\\tau\\omega$。",
          "formulaLatex": "H(e^{j\\omega})=e^{-j\\frac{N-1}{2}\\omega}H_g(\\omega),\\quad e^{j\\alpha}+e^{-j\\alpha}=2\\cos\\alpha,\\quad \\theta(\\omega)=-\\frac{N-1}{2}\\omega"
        }
      ],
      "rubric": [
        {
          "item": "第(1)问单位脉冲响应 h(n)",
          "points": "2 分",
          "mustShow": "系数全对 + 集合形式标明 n=0 下划线"
        },
        {
          "item": "第(2)问线性相位判断与类型",
          "points": "3 分",
          "mustShow": "写出偶对称判据 h(n)=h(N-1-n) 并明确写“第一类线性相位”"
        },
        {
          "item": "第(3)问欧拉合并推导过程",
          "points": "4 分",
          "mustShow": "展示 z=e^{jω} → 提 e^{-jτω} → 欧拉合并余弦完整过程（禁跳步套通式）"
        },
        {
          "item": "第(3)问幅相函数终值",
          "points": "3 分",
          "mustShow": "正确写出 H_g(ω)（2分）+ 代入具体 N 算出数值的 θ(ω)（1分）"
        }
      ],
      "redLines": [
        "绝对禁答第 4 问“说明幅度特性函数的特点”！写对不加分、写错反扣分。",
        "无论 $N$ 为奇数还是偶数，只要偶对称 $h(n)=h(N-1-n)$，本课程一律称为【第一类】线性相位，切勿误写第二类。",
        "$h(n)$ 花括号必标 $n=0$ 下划线；$\\theta(\\omega)$ 必须算出具体系数；求 $H_g(\\omega)$ 必须写出欧拉合并全过程。"
      ],
      "examples": [
        {
          "id": "BP07-EX1",
          "originType": "original",
          "source": "原题 · 考点(17) & week12-1",
          "question": "设 FIR 滤波器的系统函数 $H(z)=0.1+0.09z^{-1}+0.21z^{-2}+0.09z^{-3}+0.1z^{-4}$，求：(1) 单位脉冲响应 $h(n)$；(2) 判断是否具有线性相位及类型；(3) 求幅度特性函数 $H_g(\\omega)$ 与相位特性函数 $\\theta(\\omega)$。（仅答前 3 问）",
          "diagramSpec": {
            "type": "stem_plot",
            "title": "模板 A（N=5 奇）偶对称单位脉冲响应 h(n)",
            "params": {
              "series": [
                {
                  "name": "h(n) (N=5, τ=2)",
                  "points": [
                    [
                      0,
                      0.1
                    ],
                    [
                      1,
                      0.09
                    ],
                    [
                      2,
                      0.21
                    ],
                    [
                      3,
                      0.09
                    ],
                    [
                      4,
                      0.1
                    ]
                  ]
                }
              ]
            }
          },
          "steps": [
            "(1) $h(n)=\\{\\underline{0.1},\\ 0.09,\\ 0.21,\\ 0.09,\\ 0.1\\}$，长度 $N=5$。",
            "(2) 因 $h(0)=h(4)=0.1,\\ h(1)=h(3)=0.09$，满足偶对称 $h(n)=h(4-n)=h(N-1-n)$，故具有【第一类】线性相位。",
            "(3) 令 $z=e^{j\\omega}$，$\\tau=\\frac{5-1}{2}=2$，提 $e^{-j2\\omega}$：$H(e^{j\\omega})=e^{-j2\\omega}[0.1(e^{j2\\omega}+e^{-j2\\omega})+0.09(e^{j\\omega}+e^{-j\\omega})+0.21]=e^{-j2\\omega}[0.2\\cos(2\\omega)+0.18\\cos\\omega+0.21]$。"
          ],
          "answer": "$h(n)=\\{\\underline{0.1},0.09,0.21,0.09,0.1\\}$；第一类线性相位；$H_g(\\omega)=0.2\\cos(2\\omega)+0.18\\cos\\omega+0.21$；$\\theta(\\omega)=-2\\omega$。"
        },
        {
          "id": "BP07-EX2",
          "originType": "original",
          "source": "原题 · 考点(18) & week12-2 & 样卷3 十",
          "question": "设 FIR 滤波器的系统函数 $H(z)=1+0.5z^{-1}+2z^{-2}+2z^{-3}+0.5z^{-4}+z^{-5}$，求：(1) 单位脉冲响应 $h(n)$；(2) 判断是否具有线性相位及类型；(3) 求幅度特性函数 $H_g(\\omega)$ 与相位特性函数 $\\theta(\\omega)$。（仅答前 3 问）",
          "diagramSpec": {
            "type": "stem_plot",
            "title": "模板 B（N=6 偶）偶对称单位脉冲响应 h(n)",
            "params": {
              "series": [
                {
                  "name": "h(n) (N=6, τ=2.5)",
                  "points": [
                    [
                      0,
                      1
                    ],
                    [
                      1,
                      0.5
                    ],
                    [
                      2,
                      2
                    ],
                    [
                      3,
                      2
                    ],
                    [
                      4,
                      0.5
                    ],
                    [
                      5,
                      1
                    ]
                  ]
                }
              ]
            }
          },
          "steps": [
            "(1) $h(n)=\\{\\underline{1},\\ 0.5,\\ 2,\\ 2,\\ 0.5,\\ 1\\}$，长度 $N=6$。",
            "(2) 因 $h(0)=h(5)=1,\\ h(1)=h(4)=0.5,\\ h(2)=h(3)=2$，满足偶对称 $h(n)=h(5-n)=h(N-1-n)$，按本课程口径具有【第一类】线性相位（切勿误写第二类）。",
            "(3) 令 $z=e^{j\\omega}$，$\\tau=\\frac{6-1}{2}=2.5$，提 $e^{-j2.5\\omega}$：$H(e^{j\\omega})=e^{-j2.5\\omega}[(e^{j2.5\\omega}+e^{-j2.5\\omega})+0.5(e^{j1.5\\omega}+e^{-j1.5\\omega})+2(e^{j0.5\\omega}+e^{-j0.5\\omega})]=e^{-j2.5\\omega}[2\\cos(2.5\\omega)+\\cos(1.5\\omega)+4\\cos(0.5\\omega)]$。"
          ],
          "answer": "$h(n)=\\{\\underline{1},0.5,2,2,0.5,1\\}$；第一类线性相位；$H_g(\\omega)=2\\cos(2.5\\omega)+\\cos(1.5\\omega)+4\\cos(0.5\\omega)$；$\\theta(\\omega)=-2.5\\omega$。"
        }
      ],
      "moreExamples": [
        {
          "id": "BP07-EX3",
          "originType": "original",
          "source": "原题 · 样卷1 十",
          "question": "设 FIR 滤波器的系统函数为 $H(z)=1+2z^{-1}+3z^{-2}+4z^{-3}+3z^{-4}+2z^{-5}+z^{-6}$，求 $h(n)$、判断线性相位类型、求 $H_g(\\omega)$ 与 $\\theta(\\omega)$。（实考禁答第 4 问）",
          "diagramSpec": null,
          "steps": [
            "(1) $h(n)=\\{\\underline{1},2,3,4,3,2,1\\}$，长度 $N=7$。",
            "(2) 满足偶对称 $h(n)=h(6-n)$，具有【第一类】线性相位。",
            "(3) 令 $z=e^{j\\omega}$，提 $e^{-j3\\omega}$ 得 $H(e^{j\\omega})=e^{-j3\\omega}[(e^{j3\\omega}+e^{-j3\\omega})+2(e^{j2\\omega}+e^{-j2\\omega})+3(e^{j\\omega}+e^{-j\\omega})+4]=e^{-j3\\omega}[4+6\\cos\\omega+4\\cos(2\\omega)+2\\cos(3\\omega)]$。"
          ],
          "answer": "$h(n)=\\{\\underline{1},2,3,4,3,2,1\\}$；第一类线性相位；$H_g(\\omega)=4+6\\cos\\omega+4\\cos(2\\omega)+2\\cos(3\\omega)$；$\\theta(\\omega)=-3\\omega$。"
        },
        {
          "id": "BP07-EX4",
          "originType": "original",
          "source": "原题 · 样卷2 十",
          "question": "设 FIR 滤波器的系统函数为 $H(z)=3+z^{-1}+2z^{-2}+z^{-3}+3z^{-4}$，求 $h(n)$、判断线性相位类型、求 $H_g(\\omega)$ 与 $\\theta(\\omega)$。（实考禁答第 4 问）",
          "diagramSpec": null,
          "steps": [
            "(1) $h(n)=\\{\\underline{3},1,2,1,3\\}$，长度 $N=5$。",
            "(2) 满足偶对称 $h(n)=h(4-n)$，具有【第一类】线性相位。",
            "(3) 令 $z=e^{j\\omega}$，提 $e^{-j2\\omega}$ 得 $H(e^{j\\omega})=e^{-j2\\omega}[3(e^{j2\\omega}+e^{-j2\\omega})+(e^{j\\omega}+e^{-j\\omega})+2]=e^{-j2\\omega}[2+2\\cos\\omega+6\\cos(2\\omega)]$。"
          ],
          "answer": "$h(n)=\\{\\underline{3},1,2,1,3\\}$；第一类线性相位；$H_g(\\omega)=2+2\\cos\\omega+6\\cos(2\\omega)$；$\\theta(\\omega)=-2\\omega$。"
        }
      ]
    }
  ],
  "fftHandCalcTable": {
    "title": "禁计算器考场手算速诀表（N = 2^4 ~ 2^10，考前必背熟）",
    "headers": [
      "级数 M=log2(N)",
      "点数 N=2^M",
      "直接 DFT 复乘 N^2",
      "直接 DFT 复加 N(N-1)",
      "基-2 FFT 复乘 (N/2)log2(N)",
      "基-2 FFT 复加 Nlog2(N)",
      "旋转因子数 N/2"
    ],
    "rows": [
      [
        "4",
        "16",
        "256",
        "240",
        "32",
        "64",
        "8"
      ],
      [
        "5",
        "32",
        "1024",
        "992",
        "80",
        "160",
        "16"
      ],
      [
        "6",
        "64",
        "4096",
        "4032",
        "192",
        "384",
        "32"
      ],
      [
        "7",
        "128",
        "16384",
        "16256",
        "448",
        "896",
        "64"
      ],
      [
        "8",
        "256",
        "65536",
        "65280",
        "1024",
        "2048",
        "128"
      ],
      [
        "9",
        "512",
        "262144",
        "261632",
        "2304",
        "4608",
        "256"
      ],
      [
        "10",
        "1024",
        "1048576",
        "1047552",
        "5120",
        "10240",
        "512"
      ]
    ],
    "tips": [
      "巧算 1：牢记 N^2 = 2^(2M)（如 32^2=1024, 64^2=4096, 128^2=16384, 256^2=65536）。",
      "巧算 2：直接复加用 N^2 - N 比直接乘 N*(N-1) 更快且不易手算错。",
      "巧算 3：基-2 FFT 复数加法次数恒为复数乘法次数的 2 倍！"
    ]
  },
  "iirDesignMatrix": {
    "methods": [
      "双线性变换法",
      "脉冲响应不变法"
    ],
    "filterTypes": [
      "高通",
      "带通",
      "带阻"
    ],
    "combinations": [
      {
        "key": "BLT_HP",
        "method": "双线性变换法",
        "filterType": "高通",
        "steps": [
          {
            "no": 1,
            "points": 1,
            "text": "确定数字高通滤波器的技术指标（$\\omega_p,\\ \\omega_s,\\ \\alpha_p,\\ \\alpha_s$）。",
            "formulaLatex": "\\omega_p,\\ \\omega_s,\\ \\alpha_p,\\ \\alpha_s"
          },
          {
            "no": 2,
            "points": 2,
            "text": "将数字高通技术指标转换成模拟高通技术指标（频率预畸变，必写公式）",
            "formulaLatex": "\\Omega=\\frac{2}{T}\\tan\\left(\\frac{\\omega}{2}\\right)"
          },
          {
            "no": 3,
            "points": 1,
            "text": "将模拟高通的设计指标转换为模拟归一化低通技术指标。",
            "formulaLatex": "\\lambda=\\frac{\\Omega_p}{\\Omega}"
          },
          {
            "no": 4,
            "points": 1,
            "text": "设计模拟归一化低通滤波器，求得传输函数 G(p)（或 H_a(p)）。",
            "formulaLatex": "G(p)\\ (\\text{或 }H_a(p))"
          },
          {
            "no": 5,
            "points": 1,
            "text": "将模拟归一化低通 G(p) 转换成模拟高通滤波器 H_a(s)。",
            "formulaLatex": "H_a(s)=G(p)\\Big|_{p=\\frac{\\Omega_p}{s}}"
          },
          {
            "no": 6,
            "points": 2,
            "text": "利用双线性变换法将模拟高通滤波器 H_a(s) 转换成数字高通滤波器 H(z)（必写公式）",
            "formulaLatex": "H(z)=H_a(s)\\Big|_{s=\\frac{2}{T}\\frac{1-z^{-1}}{1+z^{-1}}}"
          }
        ],
        "warningNote": "高频考法（对应 week11-2）！第 2 步必写预畸变公式、第 6 步必写双线性代换式，严禁套用网上“先变数字低通再数字频带变换”的 5 步异构流程。"
      },
      {
        "key": "BLT_BP",
        "method": "双线性变换法",
        "filterType": "带通",
        "steps": [
          {
            "no": 1,
            "points": 1,
            "text": "确定数字带通滤波器的技术指标（$\\omega_{p1},\\ \\omega_{p2},\\ \\omega_{s1},\\ \\omega_{s2},\\ \\alpha_p,\\ \\alpha_s$）。",
            "formulaLatex": "\\omega_{p1},\\ \\omega_{p2},\\ \\omega_{s1},\\ \\omega_{s2},\\ \\alpha_p,\\ \\alpha_s"
          },
          {
            "no": 2,
            "points": 2,
            "text": "将数字带通技术指标转换成模拟带通技术指标（频率预畸变，必写公式）",
            "formulaLatex": "\\Omega=\\frac{2}{T}\\tan\\left(\\frac{\\omega}{2}\\right)"
          },
          {
            "no": 3,
            "points": 1,
            "text": "将模拟带通的设计指标转换为模拟归一化低通技术指标。",
            "formulaLatex": "B=\\Omega_{p2}-\\Omega_{p1},\\ \\Omega_0=\\sqrt{\\Omega_{p1}\\Omega_{p2}},\\ \\lambda=\\frac{\\Omega^2-\\Omega_0^2}{B\\Omega}"
          },
          {
            "no": 4,
            "points": 1,
            "text": "设计模拟归一化低通滤波器，求得传输函数 G(p)（或 H_a(p)）。",
            "formulaLatex": "G(p)\\ (\\text{或 }H_a(p))"
          },
          {
            "no": 5,
            "points": 1,
            "text": "将模拟归一化低通 G(p) 转换成模拟带通滤波器 H_a(s)。",
            "formulaLatex": "H_a(s)=G(p)\\Big|_{p=\\frac{s^2+\\Omega_0^2}{Bs}}"
          },
          {
            "no": 6,
            "points": 2,
            "text": "利用双线性变换法将模拟带通滤波器 H_a(s) 转换成数字带通滤波器 H(z)（必写公式）",
            "formulaLatex": "H(z)=H_a(s)\\Big|_{s=\\frac{2}{T}\\frac{1-z^{-1}}{1+z^{-1}}}"
          }
        ],
        "warningNote": "真题原题级高频考法（对应 考点(13) 题 23 & 样卷2 九）！6 步中第 2、6 步各 2 分，其余各 1 分，合计 8 分。"
      },
      {
        "key": "BLT_BS",
        "method": "双线性变换法",
        "filterType": "带阻",
        "steps": [
          {
            "no": 1,
            "points": 1,
            "text": "确定数字带阻滤波器的技术指标（$\\omega_{p1},\\ \\omega_{p2},\\ \\omega_{s1},\\ \\omega_{s2},\\ \\alpha_p,\\ \\alpha_s$）。",
            "formulaLatex": "\\omega_{p1},\\ \\omega_{p2},\\ \\omega_{s1},\\ \\omega_{s2},\\ \\alpha_p,\\ \\alpha_s"
          },
          {
            "no": 2,
            "points": 2,
            "text": "将数字带阻技术指标转换成模拟带阻技术指标（频率预畸变，必写公式）",
            "formulaLatex": "\\Omega=\\frac{2}{T}\\tan\\left(\\frac{\\omega}{2}\\right)"
          },
          {
            "no": 3,
            "points": 1,
            "text": "将模拟带阻的设计指标转换为模拟归一化低通技术指标。",
            "formulaLatex": "B=\\Omega_{p2}-\\Omega_{p1},\\ \\Omega_0=\\sqrt{\\Omega_{p1}\\Omega_{p2}},\\ \\lambda=\\frac{B\\Omega}{\\Omega_0^2-\\Omega^2}"
          },
          {
            "no": 4,
            "points": 1,
            "text": "设计模拟归一化低通滤波器，求得传输函数 G(p)（或 H_a(p)）。",
            "formulaLatex": "G(p)\\ (\\text{或 }H_a(p))"
          },
          {
            "no": 5,
            "points": 1,
            "text": "将模拟归一化低通 G(p) 转换成模拟带阻滤波器 H_a(s)。",
            "formulaLatex": "H_a(s)=G(p)\\Big|_{p=\\frac{Bs}{s^2+\\Omega_0^2}}"
          },
          {
            "no": 6,
            "points": 2,
            "text": "利用双线性变换法将模拟带阻滤波器 H_a(s) 转换成数字带阻滤波器 H(z)（必写公式）",
            "formulaLatex": "H(z)=H_a(s)\\Big|_{s=\\frac{2}{T}\\frac{1-z^{-1}}{1+z^{-1}}}"
          }
        ],
        "warningNote": "带阻与带通的 6 步主干完全一致，只需将通带/阻带名称替换为“带阻”，第 5 步频率变换为倒数关系 p=Bs/(s^2+Ω_0^2)。"
      },
      {
        "key": "IIM_HP",
        "method": "脉冲响应不变法",
        "filterType": "高通",
        "steps": [
          {
            "no": 1,
            "points": 1,
            "text": "确定数字高通滤波器的技术指标（$\\omega_p,\\ \\omega_s,\\ \\alpha_p,\\ \\alpha_s$）。",
            "formulaLatex": "\\omega_p,\\ \\omega_s,\\ \\alpha_p,\\ \\alpha_s"
          },
          {
            "no": 2,
            "points": 2,
            "text": "将数字高通技术指标转换成模拟高通技术指标（线性频率映射，必写公式）",
            "formulaLatex": "\\Omega=\\frac{\\omega}{T}"
          },
          {
            "no": 3,
            "points": 1,
            "text": "将模拟高通的设计指标转换为模拟归一化低通技术指标。",
            "formulaLatex": "\\lambda=\\frac{\\Omega_p}{\\Omega}"
          },
          {
            "no": 4,
            "points": 1,
            "text": "设计模拟归一化低通滤波器，求得传输函数 G(p)（或 H_a(p)）。",
            "formulaLatex": "G(p)\\ (\\text{或 }H_a(p))"
          },
          {
            "no": 5,
            "points": 1,
            "text": "将模拟归一化低通 G(p) 转换成模拟高通滤波器 H_a(s)。",
            "formulaLatex": "H_a(s)=G(p)\\Big|_{p=\\frac{\\Omega_p}{s}}"
          },
          {
            "no": 6,
            "points": 2,
            "text": "利用脉冲响应不变法将模拟高通滤波器 H_a(s) 转换成数字高通滤波器 H(z)（前端不乘 T，写到部分分式求和即止，必写公式）",
            "formulaLatex": "H_a(s)=\\sum_{k=1}^{N}\\frac{A_k}{s-s_k}\\implies H(z)=\\sum_{k=1}^{N}\\frac{A_k}{1-e^{s_k T}z^{-1}}"
          }
        ],
        "warningNote": "【权威口径提醒】理论上脉冲响应不变法因频谱混叠不宜设计高通，但老师明确说明若简答题干如此出题，仍按课堂标准 6 步作答，且第 6 步公式前端严禁乘 T！"
      },
      {
        "key": "IIM_BP",
        "method": "脉冲响应不变法",
        "filterType": "带通",
        "steps": [
          {
            "no": 1,
            "points": 1,
            "text": "确定数字带通滤波器的技术指标（$\\omega_{p1},\\ \\omega_{p2},\\ \\omega_{s1},\\ \\omega_{s2},\\ \\alpha_p,\\ \\alpha_s$）。",
            "formulaLatex": "\\omega_{p1},\\ \\omega_{p2},\\ \\omega_{s1},\\ \\omega_{s2},\\ \\alpha_p,\\ \\alpha_s"
          },
          {
            "no": 2,
            "points": 2,
            "text": "将数字带通技术指标转换成模拟带通技术指标（线性频率映射，必写公式）",
            "formulaLatex": "\\Omega=\\frac{\\omega}{T}"
          },
          {
            "no": 3,
            "points": 1,
            "text": "将模拟带通的设计指标转换为模拟归一化低通技术指标。",
            "formulaLatex": "B=\\Omega_{p2}-\\Omega_{p1},\\ \\Omega_0=\\sqrt{\\Omega_{p1}\\Omega_{p2}},\\ \\lambda=\\frac{\\Omega^2-\\Omega_0^2}{B\\Omega}"
          },
          {
            "no": 4,
            "points": 1,
            "text": "设计模拟归一化低通滤波器，求得传输函数 G(p)（或 H_a(p)）。",
            "formulaLatex": "G(p)\\ (\\text{或 }H_a(p))"
          },
          {
            "no": 5,
            "points": 1,
            "text": "将模拟归一化低通 G(p) 转换成模拟带通滤波器 H_a(s)。",
            "formulaLatex": "H_a(s)=G(p)\\Big|_{p=\\frac{s^2+\\Omega_0^2}{Bs}}"
          },
          {
            "no": 6,
            "points": 2,
            "text": "利用脉冲响应不变法将模拟带通滤波器 H_a(s) 转换成数字带通滤波器 H(z)（前端不乘 T，写到部分分式求和即止，必写公式）",
            "formulaLatex": "H_a(s)=\\sum_{k=1}^{N}\\frac{A_k}{s-s_k}\\implies H(z)=\\sum_{k=1}^{N}\\frac{A_k}{1-e^{s_k T}z^{-1}}"
          }
        ],
        "warningNote": "【权威口径提醒】第 2 步写线性频率映射 Ω=ω/T（2 分），第 6 步写部分分式映射 H(z)=∑A_k/(1-e^{s_k T}z^{-1})（2 分，前端严禁乘 T！）。"
      },
      {
        "key": "IIM_BS",
        "method": "脉冲响应不变法",
        "filterType": "带阻",
        "steps": [
          {
            "no": 1,
            "points": 1,
            "text": "确定数字带阻滤波器的技术指标（$\\omega_{p1},\\ \\omega_{p2},\\ \\omega_{s1},\\ \\omega_{s2},\\ \\alpha_p,\\ \\alpha_s$）。",
            "formulaLatex": "\\omega_{p1},\\ \\omega_{p2},\\ \\omega_{s1},\\ \\omega_{s2},\\ \\alpha_p,\\ \\alpha_s"
          },
          {
            "no": 2,
            "points": 2,
            "text": "将数字带阻技术指标转换成模拟带阻技术指标（线性频率映射，必写公式）",
            "formulaLatex": "\\Omega=\\frac{\\omega}{T}"
          },
          {
            "no": 3,
            "points": 1,
            "text": "将模拟带阻的设计指标转换为模拟归一化低通技术指标。",
            "formulaLatex": "B=\\Omega_{p2}-\\Omega_{p1},\\ \\Omega_0=\\sqrt{\\Omega_{p1}\\Omega_{p2}},\\ \\lambda=\\frac{B\\Omega}{\\Omega_0^2-\\Omega^2}"
          },
          {
            "no": 4,
            "points": 1,
            "text": "设计模拟归一化低通滤波器，求得传输函数 G(p)（或 H_a(p)）。",
            "formulaLatex": "G(p)\\ (\\text{或 }H_a(p))"
          },
          {
            "no": 5,
            "points": 1,
            "text": "将模拟归一化低通 G(p) 转换成模拟带阻滤波器 H_a(s)。",
            "formulaLatex": "H_a(s)=G(p)\\Big|_{p=\\frac{Bs}{s^2+\\Omega_0^2}}"
          },
          {
            "no": 6,
            "points": 2,
            "text": "利用脉冲响应不变法将模拟带阻滤波器 H_a(s) 转换成数字带阻滤波器 H(z)（前端不乘 T，写到部分分式求和即止，必写公式）",
            "formulaLatex": "H_a(s)=\\sum_{k=1}^{N}\\frac{A_k}{s-s_k}\\implies H(z)=\\sum_{k=1}^{N}\\frac{A_k}{1-e^{s_k T}z^{-1}}"
          }
        ],
        "warningNote": "【权威口径提醒】理论上脉冲响应不变法因混叠不宜设计带阻，但考场若要求简述步骤仍须严守课堂 6 步（第 6 步前端不乘 T），末尾可括注混叠说明。"
      }
    ]
  }
};
})();
