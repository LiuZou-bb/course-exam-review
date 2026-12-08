// 由 web/tools/sync_data.py 自动生成，请勿手工修改
(function () {
  window.DSP_DATA = window.DSP_DATA || {};
  window.DSP_DATA.big_problems = {
  "version": "v1.0",
  "topics": [
    {
      "id": "BP-01",
      "kpId": "KP-02",
      "title": "线性卷积图解/表格法 + L 点循环卷积矩阵法及画波形",
      "scoreHint": "约 10 分（全卷第 1 道大题，计算 + 画图）",
      "videos": [
        "V02",
        "V19"
      ],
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
        "【绝对红线】只写集合或数字不画离散波形图，必扣大额步骤分（3~4 分）！",
        "注意表达式移位起点：R_4(n-2) 是 n=2~5 为 1，误画成 n=0~3 会导致整题平移失分。",
        "循环卷积点数 L 不固定（可能考 6 点或 8 点），严禁死背固定点数，务必以考卷为准。"
      ],
      "masterExamples": [
        {
          "title": "经典母题：R_4(n-2) 与集合序列的线性卷积及 8 点循环卷积",
          "source": "考点(2) & week7-2 原题 [原件直摘][数学推导复核]",
          "stem": "已知 $x_1(n)=R_4(n-2)$，$x_2(n)=\\{\\underline{2},3,4,5,6\\}$，求线性卷积 $y_l(n)=x_1(n)*x_2(n)$ 及 $L=8$ 点循环卷积 $y_c(n)=x_1(n)\\circledast_8 x_2(n)$ 的波形。",
          "steps": [
            "Step 1 展开序列：$x_1(n)=\\{\\underline{0},0,1,1,1,1\\}$（非零 $n\\in[2,5]$）；$x_2(n)=\\{\\underline{2},3,4,5,6\\}$（非零 $n\\in[0,4]$）。",
            "Step 2 表格法求线性卷积（非零区间 $[2+0,\\ 5+4]=[2,9]$）：$y_l(2)=2$，$y_l(3)=2+3=5$，$y_l(4)=2+3+4=9$，$y_l(5)=2+3+4+5=14$，$y_l(6)=3+4+5+6=18$，$y_l(7)=4+5+6=15$，$y_l(8)=5+6=11$，$y_l(9)=6$。得 $y_l(n)=\\{\\underline{0},0,2,5,9,14,18,15,11,6\\}$。",
            "Step 3 矩阵法求 8 点循环卷积：补零至 8 点得 $x_1=[0,0,1,1,1,1,0,0]$，$x_2=[2,3,4,5,6,0,0,0]$；循环翻转第 1 行 $x_1((-n))_8=[0,0,0,1,1,1,1,0]$，逐行右移构造 $8\\times 8$ 循环矩阵右乘 $\\mathbf{x}_2$ 得 $y_c(0)=11, y_c(1)=6, y_c(2)=2, y_c(3)=5, y_c(4)=9, y_c(5)=14, y_c(6)=18, y_c(7)=15$。",
            "Step 4 混叠秒验与画图：将 $y_l(8)=11$ 折回 $n=0$、$y_l(9)=6$ 折回 $n=1$，得 $y_c(n)=\\{\\underline{11},6,2,5,9,14,18,15\\}$，完全一致；最后分别绘制 $y_l(n)$ 与 $y_c(n)$ 火柴杆图。"
          ],
          "answer": "$y_l(n)=\\{\\underline{0},0,2,5,9,14,18,15,11,6\\}\\ (n=0\\sim 9)$；$y_c(n)=\\{\\underline{11},6,2,5,9,14,18,15\\}\\ (n=0\\sim 7)$（须附两幅波形图）。",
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
          }
        }
      ]
    },
    {
      "id": "BP-02",
      "kpId": "KP-06",
      "title": "序列 DTFT + Z 变换 + N 点 DFT 同题三连求",
      "scoreHint": "约 8~10 分（Chap-2/3 合并核心大题）",
      "videos": [
        "V06",
        "V12",
        "V14",
        "V07"
      ],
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
        "【必扣分点 1】Z 变换 $X(z)$ 后漏写收敛域 ROC 必扣分（有限长因果序列为 $|z|>0$）。",
        "【必扣分点 2】DFT 表达式中严禁照抄字母 $N$，必须代入题干具体数字（如 $W_8^{kn}$ 且 $k=0,1,\\dots,7$）。"
      ],
      "masterExamples": [
        {
          "title": "经典母题：x(n) = R_4(n) 的 DTFT、ZT 与 8 点 DFT 三连求",
          "source": "样卷3 第六题（三合一标准同型原题）[原件直摘][数学推导复核]",
          "stem": "已知序列 $x(n)=R_4(n)$，求该序列的 DTFT $X(e^{j\\omega})$、Z 变换 $X(z)$ 以及 8 点 DFT $X(k)$。",
          "steps": [
            "(1) DTFT：$X(e^{j\\omega})=\\sum_{n=0}^{3}e^{-j\\omega n}=\\frac{1-e^{-j4\\omega}}{1-e^{-j\\omega}}=e^{-j\\frac{3}{2}\\omega}\\frac{\\sin(2\\omega)}{\\sin(\\omega/2)}$（当 $\\omega=2m\\pi$ 时为 $4$）。",
            "(2) Z 变换：$X(z)=\\sum_{n=0}^{3}z^{-n}=\\frac{1-z^{-4}}{1-z^{-1}}=1+z^{-1}+z^{-2}+z^{-3}$，收敛域 ROC：$|z|>0$。",
            "(3) 8 点 DFT（代入 $N=8$）：$X(k)=\\sum_{n=0}^{3}W_8^{kn}=\\frac{1-e^{-j\\pi k}}{1-e^{-j\\frac{\\pi}{4}k}}=e^{-j\\frac{3\\pi}{8}k}\\frac{\\sin(\\frac{\\pi}{2}k)}{\\sin(\\frac{\\pi}{8}k)}$，$k=0,1,2,3,4,5,6,7$（且 $X(0)=4$）。"
          ],
          "answer": "$X(e^{j\\omega})=e^{-j\\frac{3}{2}\\omega}\\frac{\\sin(2\\omega)}{\\sin(\\omega/2)}$；$X(z)=\\frac{1-z^{-4}}{1-z^{-1}}\\ (|z|>0)$；$X(k)=e^{-j\\frac{3\\pi}{8}k}\\frac{\\sin(\\frac{\\pi}{2}k)}{\\sin(\\frac{\\pi}{8}k)}\\ (k=0,1,\\dots,7)$。",
          "diagramSpec": null
        }
      ]
    },
    {
      "id": "BP-03",
      "kpId": "KP-07",
      "title": "Z 变换法求 LTI 系统零状态响应（留数法 + 部分分式法）",
      "scoreHint": "约 10 分（降难红线：只考零状态响应，不考零输入）",
      "videos": [
        "V08",
        "V09",
        "V07"
      ],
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
        "【降难红线】本次期末只考零状态响应，严禁画蛇添足套用带 y(-1), y(-2) 的单边 Z 变换初始项！",
        "留数法务必乘 $z^{n-1}$（绝非 $z^n$）；最终表达式末尾严禁漏写 $u(n)$。"
      ],
      "masterExamples": [
        {
          "title": "经典母题：二阶因果系统零状态响应（留数法 + 部分分式双解法）",
          "source": "week6-2 题 21.(3) 零状态 / 漏拍 2 [原件直摘][数学推导复核]",
          "stem": "已知因果 LTI 系统差分方程 $y(n)-0.8y(n-1)+0.15y(n-2)=\\delta(n)$，用 Z 变换法求系统零状态响应 $y_{zs}(n)$。",
          "steps": [
            "Step 1 取零初始条件 Z 变换：$(1-0.8z^{-1}+0.15z^{-2})Y_{zs}(z)=1\\implies Y_{zs}(z)=\\frac{1}{(1-0.5z^{-1})(1-0.3z^{-1})}=\\frac{z^2}{(z-0.5)(z-0.3)}$（$|z|>0.5$）。",
            "Step 2A 留数法：构造 $Y_{zs}(z)z^{n-1}=\\frac{z^{n+1}}{(z-0.5)(z-0.3)}$，$\\operatorname{Res}(0.5)=\\frac{0.5^{n+1}}{0.2}=2.5(0.5)^n$，$\\operatorname{Res}(0.3)=\\frac{0.3^{n+1}}{-0.2}=-1.5(0.3)^n$。",
            "Step 2B 部分分式法：$Y_{zs}(z)=\\frac{A}{1-0.5z^{-1}}+\\frac{B}{1-0.3z^{-1}}$，令 $z^{-1}=2$ 得 $A=2.5$，令 $z^{-1}=\\frac{10}{3}$ 得 $B=-1.5$。",
            "Step 3 结论与递推校验：$y_{zs}(n)=[2.5(0.5)^n-1.5(0.3)^n]u(n)$。验算 $n=0$ 得 $1$，$n=1$ 得 $0.8$，与原方程递推 100% 吻合。"
          ],
          "answer": "$y_{zs}(n)=\\big[2.5(0.5)^n-1.5(0.3)^n\\big]u(n)$",
          "diagramSpec": {
            "type": "pole_zero",
            "title": "母题极零点与因果收敛域（|z| > 0.5）",
            "params": {
              "poles": [
                [
                  0.5,
                  0
                ],
                [
                  0.3,
                  0
                ]
              ],
              "zeros": [
                [
                  0,
                  0
                ],
                [
                  0,
                  0
                ]
              ],
              "roc": {
                "type": "outside",
                "rMin": 0.5,
                "rMax": null
              }
            }
          }
        }
      ]
    },
    {
      "id": "BP-04",
      "kpId": "KP-14",
      "title": "直接 DFT 与基-2 FFT 运算量、级数与旋转因子数（10 分送分大题）",
      "scoreHint": "明确 10 分独立大题（6 个采分点：2+2+2+2+1+1）",
      "videos": [
        "V17",
        "V18"
      ],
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
        "【绝对红线 1】严禁只写含字母 N 的公式而不代入具体数值计算终值，否则扣一半以上分数！",
        "【绝对红线 2】考场严禁携带计算器，必须考前背熟 N=16~1024 手算速诀表。",
        "直接 DFT 复加是 N(N-1) 而非 N^2；旋转因子总数是 N/2 而非 N。"
      ],
      "masterExamples": [
        {
          "title": "经典母题：N = 32 点直接 DFT 与基-2 FFT 运算量对比",
          "source": "样卷3 第九题（完全同型 6 问标准大题）[原件直摘][数学推导复核]",
          "stem": "对有限长序列 $x(n)$ 求 $N=32$ 点的 DFT 变换 $X(k)$：(1) 直接计算 DFT 的复数乘法次数和复数加法次数；(2) 用基-2 FFT 算法计算 DFT 的复数乘法次数和复数加法次数；(3) 基-2 FFT 算法流图中包含多少级蝶形运算，使用到多少个旋转因子？",
          "steps": [
            "先定级数：$N=32=2^5\\implies M=\\log_2 32=5$。",
            "(1) 直接计算 DFT：复数乘法 $N^2=32^2=1024$ 次；复数加法 $N(N-1)=32\\times 31=992$ 次。",
            "(2) 基-2 FFT：复数乘法 $\\frac{N}{2}\\log_2 N=16\\times 5=80$ 次；复数加法 $N\\log_2 N=32\\times 5=160$ 次。",
            "(3) 蝶形级数与旋转因子：共 $M=5$ 级蝶形运算；共使用 $\\frac{N}{2}=16$ 个不同旋转因子（$W_{32}^0\\sim W_{32}^{15}$）。"
          ],
          "answer": "直接复乘 1024 次、直接复加 992 次；FFT 复乘 80 次、FFT 复加 160 次；5 级蝶形；16 个旋转因子。",
          "diagramSpec": {
            "type": "fft_butterfly",
            "title": "辅助理解：8 点基-2 DIT-FFT 蝶形流图（3 级，4 个旋转因子）",
            "params": {
              "N": 8,
              "mode": "DIT"
            }
          }
        }
      ]
    },
    {
      "id": "BP-05",
      "kpId": "KP-16",
      "title": "IIR 直接型读 H(z) + 画级联型网络结构（明确不考并联型）",
      "scoreHint": "约 8~10 分（画图 + 计算，与作业方向相反：先读图再画级联型）",
      "videos": [
        "V20",
        "V11"
      ],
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
        "【两次变号铁律】读图进分母时反馈支路必须变号；画级联型时分母写回反馈支路必须再次变号！",
        "【减负红线】本次期末明确不考 IIR 并联型结构，严禁在考场浪费时间画并联型。",
        "务必看清图上紧贴横线的负号，且不可漏画信号流箭头与加法节点。"
      ],
      "masterExamples": [
        {
          "title": "经典母题 1：2 阶直接 II 型反推 H(z) 并画两一阶节级联型",
          "source": "样卷3 第四题（反向读图强化版）[原件直摘][数学推导复核]",
          "stem": "已知某 2 阶直接 II 型 IIR 框图中间有 2 个串联 $z^{-1}$，左侧反馈支路自上而下为 `+5`、`-6`，右侧前馈支路自上而下为 `3`、`4`、`1`。(1) 写出 $H(z)$；(2) 画出级联型结构。",
          "steps": [
            "(1) 读图写 $H(z)$：前馈 `3, 4, 1` 原号进分子，反馈 `+5, -6` 变号为 `-5, +6` 进分母，得 $H(z)=\\frac{3+4z^{-1}+z^{-2}}{1-5z^{-1}+6z^{-2}}$。",
            "(2) 因式分解：$H(z)=\\frac{(3+z^{-1})(1+z^{-1})}{(1-2z^{-1})(1-3z^{-1})}=\\frac{3+z^{-1}}{1-2z^{-1}}\\cdot\\frac{1+z^{-1}}{1-3z^{-1}}$。",
            "(3) 画级联型：第 1 个一阶直接 II 型节（1 个 $z^{-1}$，左反馈 `+2`，右前馈 `3, 1`）输出串联至第 2 个一阶直接 II 型节（1 个 $z^{-1}$，左反馈 `+3`，右前馈 `1, 1`）。"
          ],
          "answer": "$H(z)=\\frac{3+4z^{-1}+z^{-2}}{1-5z^{-1}+6z^{-2}}=\\frac{3+z^{-1}}{1-2z^{-1}}\\cdot\\frac{1+z^{-1}}{1-3z^{-1}}$（串联两一阶直接 II 型节，反馈分别为 `+2` 与 `+3`）。",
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
          }
        },
        {
          "title": "经典母题 2：含不可实分解二阶节的 IIR 级联型",
          "source": "样卷2 第八题 [原件直摘][数学推导复核]",
          "stem": "根据系统函数 $H(z)=\\frac{(2-0.379z^{-1})(4-1.24z^{-1}+5.264z^{-2})}{(1-0.25z^{-1})(1-z^{-1}+0.5z^{-2})}$ 画出 IIR 级联型结构。",
          "steps": [
            "Step 1 检查二阶分母判别式 $\\Delta=(-1)^2-4(0.5)=-1<0$，为共轭复极点不可实分解，故拆为 1 个一阶节与 1 个二阶节级联：$H_1(z)=\\frac{2-0.379z^{-1}}{1-0.25z^{-1}}$，$H_2(z)=\\frac{4-1.24z^{-1}+5.264z^{-2}}{1-z^{-1}+0.5z^{-2}}$。",
            "Step 2 画法：第 1 节（1 个 $z^{-1}$）左反馈 `+0.25`、右前馈 `2, -0.379`；串联第 2 节（2 个 $z^{-1}$）左反馈 `+1, -0.5`、右前馈 `4, -1.24, +5.264`。"
          ],
          "answer": "一阶节（反馈 `+0.25`，前馈 `2, -0.379`）与二阶节（反馈 `+1, -0.5`，前馈 `4, -1.24, +5.264`）串联。",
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
          }
        }
      ]
    },
    {
      "id": "BP-06",
      "kpId": "KP-19",
      "title": "模拟原型法设计数字高/带通/带阻 6 步简答题（明确 8 分）",
      "scoreHint": "明确 8 分简答题（课堂标准 6 步：1+2+1+1+1+2）",
      "videos": [
        "V25",
        "V23",
        "V22",
        "V24"
      ],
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
        "【绝对红线 1】严禁照搬网上/AI 搜来的“先变数字低通再数字频带变换”等 5 步异构流程，阅卷严格按课堂标准 6 步逐条给分！",
        "【绝对红线 2】第 2 步与第 6 步各占 2 分，漏写对应转换公式必丢 2~4 分！",
        "【绝对红线 3】脉冲响应不变法公式前端严禁乘采样周期 T，写到部分分式求和即止！"
      ],
      "masterExamples": [
        {
          "title": "经典母题：双线性变换法设计数字带通滤波器（标准 6 步）",
          "source": "考点(13) 题 23 & 样卷2 第九题 [原件直摘][课堂口述核实]",
          "stem": "简述利用模拟滤波器的设计方法和双线性变换法，设计数字带通滤波器的详细步骤。",
          "steps": [
            "1. (1 分) 确定数字带通滤波器的技术指标（$\\omega_{p1},\\omega_{p2},\\omega_{s1},\\omega_{s2},\\alpha_p,\\alpha_s$）。",
            "2. (2 分) 将数字带通技术指标转换成模拟带通技术指标（频率预畸变）：$\\Omega=\\frac{2}{T}\\tan(\\frac{\\omega}{2})$。",
            "3. (1 分) 将模拟带通的设计指标转换为模拟归一化低通技术指标（$B=\\Omega_{p2}-\\Omega_{p1},\\ \\Omega_0=\\sqrt{\\Omega_{p1}\\Omega_{p2}}$）。",
            "4. (1 分) 设计模拟归一化低通滤波器，求得传输函数 $G(p)$（或 $H_a(p)$）。",
            "5. (1 分) 将模拟归一化低通 $G(p)$ 转换成模拟带通滤波器 $H_a(s)$（代入 $p=\\frac{s^2+\\Omega_0^2}{Bs}$）。",
            "6. (2 分) 利用双线性变换法将模拟带通滤波器 $H_a(s)$ 转换成数字带通滤波器 $H(z)$：$H(z)=H_a(s)\\big|_{s=\\frac{2}{T}\\frac{1-z^{-1}}{1+z^{-1}}}$。"
          ],
          "answer": "完整写出上述课堂标准 6 步，重点确保第 2 步与第 6 步公式准确无误（共 8 分）。其余 5 种组合请直接切换下方【KP-19 六组合速记切换器】。",
          "diagramSpec": {
            "type": "sz_mapping",
            "title": "s 平面到 z 平面单值映射示意（双线性变换法）",
            "params": {
              "method": "BLT"
            }
          }
        }
      ]
    },
    {
      "id": "BP-07",
      "kpId": "KP-22",
      "title": "第一类线性相位 FIR 判断、幅频 H_g(ω) 与相频 θ(ω)（禁答第 4 问）",
      "scoreHint": "约 10~12 分（压轴必考大题；仅考偶对称第一类，N 奇/偶二选一）",
      "videos": [
        "V26"
      ],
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
        "【绝对禁区】本次期末明确不考第 4 问“说明幅度特性函数的特点”，老师两次严厉警告：严禁画蛇添足多答第 4 问，写对不加分、写错反扣分！",
        "【口径红线】无论 N 为奇数（如 5）还是偶数（如 6），只要偶对称 h(n)=h(N-1-n)，本课程一律称为【第一类】线性相位，切勿误写“第二类”！",
        "花括号 h(n) 漏标 n=0 下划线必扣分；θ(ω) 必须算出具体系数（如 -2ω 或 -2.5ω）；严禁跳过欧拉推导直接套 ∑a(n)cos 通式。"
      ],
      "masterExamples": [
        {
          "title": "模板 A（N 为奇数）：N = 5 第一类线性相位 FIR",
          "source": "考点(17) & week12-1 原题（原 PPT 误印 N=6，实为 N=5）[原件直摘][数学推导复核]",
          "stem": "设 $H(z)=0.1+0.09z^{-1}+0.21z^{-2}+0.09z^{-3}+0.1z^{-4}$，求：(1) $h(n)$；(2) 判断线性相位类型；(3) 求 $H_g(\\omega)$ 与 $\\theta(\\omega)$。",
          "steps": [
            "(1) $h(n)=\\{\\underline{0.1},\\ 0.09,\\ 0.21,\\ 0.09,\\ 0.1\\}$，长度 $N=5$。",
            "(2) 因 $h(0)=h(4)=0.1,\\ h(1)=h(3)=0.09$，满足偶对称 $h(n)=h(4-n)=h(N-1-n)$，故具有第一类线性相位。",
            "(3) 令 $z=e^{j\\omega}$，群延时 $\\tau=\\frac{5-1}{2}=2$，提取 $e^{-j2\\omega}$：$H(e^{j\\omega})=e^{-j2\\omega}[0.1(e^{j2\\omega}+e^{-j2\\omega})+0.09(e^{j\\omega}+e^{-j\\omega})+0.21]=e^{-j2\\omega}[0.2\\cos(2\\omega)+0.18\\cos(\\omega)+0.21]$。"
          ],
          "answer": "$h(n)=\\{\\underline{0.1},0.09,0.21,0.09,0.1\\}$；第一类线性相位；$H_g(\\omega)=0.2\\cos(2\\omega)+0.18\\cos(\\omega)+0.21$；$\\theta(\\omega)=-2\\omega$。",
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
          }
        },
        {
          "title": "模板 B（N 为偶数）：N = 6 第一类线性相位 FIR",
          "source": "考点(18) & week12-2 & 样卷3 第十题（完全同题）[原件直摘][数学推导复核]",
          "stem": "设 $H(z)=1+0.5z^{-1}+2z^{-2}+2z^{-3}+0.5z^{-4}+z^{-5}$，求：(1) $h(n)$；(2) 判断线性相位类型；(3) 求 $H_g(\\omega)$ 与 $\\theta(\\omega)$。",
          "steps": [
            "(1) $h(n)=\\{\\underline{1},\\ 0.5,\\ 2,\\ 2,\\ 0.5,\\ 1\\}$，长度 $N=6$。",
            "(2) 因 $h(0)=h(5)=1,\\ h(1)=h(4)=0.5,\\ h(2)=h(3)=2$，满足偶对称 $h(n)=h(5-n)=h(N-1-n)$，故具有第一类线性相位（切勿误写第二类！）。",
            "(3) 令 $z=e^{j\\omega}$，群延时 $\\tau=\\frac{6-1}{2}=2.5$，提取 $e^{-j2.5\\omega}$：$H(e^{j\\omega})=e^{-j2.5\\omega}[(e^{j2.5\\omega}+e^{-j2.5\\omega})+0.5(e^{j1.5\\omega}+e^{-j1.5\\omega})+2(e^{j0.5\\omega}+e^{-j0.5\\omega})]=e^{-j2.5\\omega}[2\\cos(2.5\\omega)+\\cos(1.5\\omega)+4\\cos(0.5\\omega)]$。"
          ],
          "answer": "$h(n)=\\{\\underline{1},0.5,2,2,0.5,1\\}$；第一类线性相位；$H_g(\\omega)=2\\cos(2.5\\omega)+\\cos(1.5\\omega)+4\\cos(0.5\\omega)$；$\\theta(\\omega)=-2.5\\omega$。",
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
          }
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
