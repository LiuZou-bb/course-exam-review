// 由 web/tools/sync_data.py 自动生成（v2.0），请勿手工修改
(function () {
  window.DSP_DATA = window.DSP_DATA || {};
  window.DSP_DATA.quiz_and_exam = {
  "version": "v2.0",
  "quizBank": [
    {
      "id": "Q-001",
      "kpId": "KP-01",
      "type": "single",
      "originType": "original",
      "source": "原题 · week2-1",
      "stem": "已知离散时间系统的输入输出关系为 $y(n)=nx(n)+5$，则该系统是（ ）。",
      "options": [
        "A. 线性时变系统",
        "B. 非线性时变系统",
        "C. 线性时不变系统",
        "D. 非线性时不变系统"
      ],
      "answer": "B",
      "analysis": "输入 $x(n)\\equiv 0$ 时输出 $y(n)=5\\neq 0$，不满足齐次性故非线性；系数显含自变量 $n$，先移位后经系统得 $nx(n-n_0)+5\\neq (n-n_0)x(n-n_0)+5$，故为时变系统。"
    },
    {
      "id": "Q-002",
      "kpId": "KP-01",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷1 第三大题",
      "stem": "已知离散时间系统 $y(n)=x(n)\\cos(\\omega n)$，则该系统是（ ）。",
      "options": [
        "A. 线性时变系统",
        "B. 非线性时变系统",
        "C. 线性时不变系统",
        "D. 非线性时不变系统"
      ],
      "answer": "A",
      "analysis": "满足叠加原理 $T[ax_1+bx_2]=ay_1+by_2$ 故线性；因子 $\\cos(\\omega n)$ 显含时间变量 $n$，延时输入后输出为 $x(n-n_0)\\cos(\\omega n)\\neq y(n-n_0)$，故为时变系统。"
    },
    {
      "id": "Q-003",
      "kpId": "KP-01",
      "type": "blank",
      "originType": "original",
      "source": "原题 · 样卷2 一.3",
      "stem": "一个 LTI 系统，输入为 $x(n)$ 时输出为 $y(n)$；则输入为 $2x(n-3)$ 时，系统输出为______。",
      "answer": "2y(n-3)",
      "acceptVariants": [
        "2y(n-3)",
        "2*y(n-3)",
        "2 y(n-3)"
      ],
      "analysis": "同时利用 LTI 系统的齐次性（乘 2 输出乘 2）与时不变性（输入右移 3 位，输出同步右移 3 位），得 $2y(n-3)$。"
    },
    {
      "id": "Q-004",
      "kpId": "KP-02",
      "type": "blank",
      "originType": "original",
      "source": "原题 · 样卷2 一.1",
      "stem": "若两有限长序列的长度分别为 3 和 7，则它们线性卷积结果的长度为______。",
      "answer": "9",
      "acceptVariants": [
        "9",
        "9点"
      ],
      "analysis": "有限长序列线性卷积长度为 $L=N+M-1=3+7-1=9$。"
    },
    {
      "id": "Q-005",
      "kpId": "KP-02",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap3-3 T2",
      "stem": "已知序列 $x(n)$、$h(n)$ 的长度分别为 15、20，其循环卷积的长度 $N$ 至少应为（ ）。",
      "options": [
        "A. 15",
        "B. 20",
        "C. 35",
        "D. 34"
      ],
      "answer": "B",
      "analysis": "【超级易错题】题干仅问两序列做循环卷积的最小合法点数，未要求等于线性卷积，故须满足 $N\\ge\\max(15,20)=20$（要求等于线性卷积时才是 34）。"
    },
    {
      "id": "Q-006",
      "kpId": "KP-02",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷1 一.5",
      "stem": "已知序列 $x(n)$ 为 20 点，系统单位脉冲响应 $h(n)$ 为 15 点，若要用循环卷积实现线性卷积 $x(n)*h(n)$，则循环卷积的长度至少应等于（ ）。",
      "options": [
        "A. 20 点",
        "B. 34 点",
        "C. 35 点",
        "D. 36 点"
      ],
      "answer": "B",
      "analysis": "用循环卷积实现线性卷积而不发生时域混叠的条件为 $L\\ge N+M-1=20+15-1=34$ 点。"
    },
    {
      "id": "Q-007",
      "kpId": "KP-02",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷3 一.8",
      "stem": "已知序列 $x(n)=\\{\\underline{3},2,1,-4\\}$（下划线标 $n=0$），其 4 点循环翻转 $x((-n))_4 R_4(n)$ 为（ ）。",
      "options": [
        "A. $\\{\\underline{-3},-2,-1,4\\}$",
        "B. $\\{\\underline{3},-4,1,2\\}$",
        "C. $\\{\\underline{-4},1,2,3\\}$",
        "D. 以上答案都不对"
      ],
      "answer": "B",
      "analysis": "循环翻转口诀：$n=0$ 点不动保持 $x(0)=3$，其余 $n=1,2,3$ 倒序排列为 $x(3),x(2),x(1)$ 即 $-4,1,2$，得 $\\{\\underline{3},-4,1,2\\}$。"
    },
    {
      "id": "Q-008",
      "kpId": "KP-02",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap3-3 T3",
      "stem": "两个序列长度分别为 $N$ 和 $M$，它们的线性卷积和循环卷积（长度 $L$）相等的条件是（ ）。",
      "options": [
        "A. $L\\ge N$",
        "B. $L\\ge M$",
        "C. $L\\ge\\max(N,M)$",
        "D. $L\\ge M+N-1$"
      ],
      "answer": "D",
      "analysis": "无时域混叠实现线性卷积需满足 $L\\ge N+M-1$；仅做合法循环卷积只需 $L\\ge\\max(N,M)$。"
    },
    {
      "id": "Q-009",
      "kpId": "KP-02",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap3-3 T4",
      "stem": "已知序列 $x(n)$ 长度为 10，系统单位脉冲响应 $h(n)$ 长度为 12，若要用循环卷积实现线性卷积 $x(n)*h(n)$，则循环卷积的长度至少应等于（ ）。",
      "options": [
        "A. 20",
        "B. 21",
        "C. 22",
        "D. 23"
      ],
      "answer": "B",
      "analysis": "代入无混叠公式 $L\\ge N+M-1=10+12-1=21$。"
    },
    {
      "id": "Q-010",
      "kpId": "KP-02",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷2 二.5",
      "stem": "已知序列 $x(n)$ 为 12 点，系统单位脉冲响应 $h(n)$ 为 8 点，若要用循环卷积实现线性卷积 $x(n)*h(n)$，则循环卷积的长度至少应等于（ ）。",
      "options": [
        "A. 8 点",
        "B. 12 点",
        "C. 19 点",
        "D. 20 点"
      ],
      "answer": "C",
      "analysis": "代入 $L\\ge 12+8-1=19$ 点。"
    },
    {
      "id": "Q-011",
      "kpId": "KP-02",
      "type": "blank",
      "originType": "original",
      "source": "原题 · 样卷3 二.2",
      "stem": "两序列 $x(n)$ 和 $h(n)$ 长度分别为 5 和 9，若要用循环卷积实现线性卷积 $x(n)*h(n)$，则循环卷积的长度至少应等于______。",
      "answer": "13",
      "acceptVariants": [
        "13",
        "13点",
        "L>=13",
        "L≥13"
      ],
      "analysis": "无混叠最小长度 $L=5+9-1=13$。"
    },
    {
      "id": "Q-012",
      "kpId": "KP-03",
      "type": "blank",
      "originType": "original",
      "source": "原题 · week2-3（实考单空版）",
      "stem": "已知 LTI 系统差分方程 $y(n)=0.7y(n-1)-0.1y(n-2)+x(n)$，输入 $x(n)=u(n)$，利用递推法求零状态响应在 $n=1$ 处的值 $y_{zs}(1)=$______。",
      "answer": "1.7",
      "acceptVariants": [
        "1.7",
        "17/10"
      ],
      "analysis": "零状态置 $y_{zs}(-1)=y_{zs}(-2)=0$：$n=0$ 时 $y_{zs}(0)=0-0+1=1$；$n=1$ 时 $y_{zs}(1)=0.7(1)-0.1(0)+1=1.7$。"
    },
    {
      "id": "Q-013",
      "kpId": "KP-03",
      "type": "blank",
      "originType": "original",
      "source": "原题 · 样卷2 第三大题",
      "stem": "已知因果 LTI 系统差分方程为 $y(n)-0.8y(n-1)=x(n)$，利用递推法求系统单位脉冲响应 $h(n)$ 在 $n=2$ 处的值 $h(2)=$______。",
      "answer": "0.64",
      "acceptVariants": [
        "0.64",
        "16/25",
        "0.8^2"
      ],
      "analysis": "令 $x(n)=\\delta(n)$ 且 $h(-1)=0$：$h(0)=1$，$h(1)=0.8\\times 1=0.8$，$h(2)=0.8\\times 0.8=0.64$。"
    },
    {
      "id": "Q-014",
      "kpId": "KP-04",
      "type": "judge",
      "originType": "original",
      "source": "原题 · chap1-1 T3",
      "stem": "余弦序列 $\\cos(\\omega n)$ 一定是周期序列。",
      "options": [
        "正确",
        "错误"
      ],
      "answer": "错误",
      "analysis": "离散正/余弦序列为周期序列的充要条件是 $\\frac{\\omega}{2\\pi}=\\frac{k}{N}$ 为有理数，对任意未限定的 $\\omega$ 不一定周期。"
    },
    {
      "id": "Q-015",
      "kpId": "KP-04",
      "type": "blank",
      "originType": "original",
      "source": "原题 · 样卷1 二.1",
      "stem": "序列 $x(n)=A\\sin\\left(\\frac{13\\pi}{4}n\\right)$ 的最小正周期 $N=$______。",
      "answer": "8",
      "acceptVariants": [
        "8"
      ],
      "analysis": "$\\frac{\\omega_0}{2\\pi}=\\frac{13\\pi/4}{2\\pi}=\\frac{13}{8}$ 已为最简分数（$\\gcd(13,8)=1$），故最小正周期 $N=8$。"
    },
    {
      "id": "Q-016",
      "kpId": "KP-04",
      "type": "blank",
      "originType": "original",
      "source": "原题 · chap1-1 T5",
      "stem": "序列 $x(n)=A\\sin\\left(\\frac{2}{5}\\pi n-\\frac{\\pi}{8}\\right)$ 的最小正周期 $N=$______。",
      "answer": "5",
      "acceptVariants": [
        "5"
      ],
      "analysis": "初相 $-\\frac{\\pi}{8}$ 不影响周期性，$\\frac{\\omega_0}{2\\pi}=\\frac{2\\pi/5}{2\\pi}=\\frac{1}{5}$，故最小正周期 $N=5$。"
    },
    {
      "id": "Q-017",
      "kpId": "KP-04",
      "type": "judge",
      "originType": "original",
      "source": "原题 · chap1-1 T6",
      "stem": "复指数序列 $x(n)=e^{j(\\frac{1}{8}n-\\pi)}$ 是周期序列。",
      "options": [
        "正确",
        "错误"
      ],
      "answer": "错误",
      "analysis": "角频率 $\\omega_0=\\frac{1}{8}$ 不含 $\\pi$，$\\frac{2\\pi}{\\omega_0}=16\\pi$ 为无理数，不存在正整数周期，故为非周期序列。"
    },
    {
      "id": "Q-018",
      "kpId": "KP-05",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷3 一.1",
      "stem": "卷积 $0.5^n u(n)*\\delta(n-2)$ 的结果是（ ）。",
      "options": [
        "A. $0.5^{n-2}u(n)$",
        "B. $0.5^{n-2}u(n-2)$",
        "C. $0.5^{n+2}u(n)$",
        "D. $0.5^{n+2}u(n+2)$"
      ],
      "answer": "B",
      "analysis": "利用 $\\delta(n-n_0)$ 的卷积移位性质 $x(n)*\\delta(n-2)=x(n-2)$，注意 $u(n)$ 必须同步移位为 $u(n-2)$。"
    },
    {
      "id": "Q-019",
      "kpId": "KP-05",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷1 一.8",
      "stem": "设一个 LTI 系统由单位抽样响应分别为 $h_1(n)$、$h_2(n)$ 的两个子系统级联而成，则系统输出 $y(n)$ 为（ ）。",
      "options": [
        "A. $x(n)*h_1(n)*h_2(n)$",
        "B. $x(n)*h_1(n)+x(n)*h_2(n)$",
        "C. $x(n)\\cdot h_1(n)\\cdot h_2(n)$",
        "D. $x(n)*h_1(n)\\cdot h_2(n)$"
      ],
      "answer": "A",
      "analysis": "级联 LTI 系统的等效单位抽样响应为 $h(n)=h_1(n)*h_2(n)$，故 $y(n)=x(n)*h_1(n)*h_2(n)$。"
    },
    {
      "id": "Q-020",
      "kpId": "KP-05",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷2 二.8",
      "stem": "设一个 LTI 系统由单位抽样响应分别为 $h_1(n)$、$h_2(n)$ 的两个子系统并联而成，则系统输出 $y(n)$ 为（ ）。",
      "options": [
        "A. $x(n)*h_1(n)*h_2(n)$",
        "B. $x(n)*h_1(n)+x(n)*h_2(n)$",
        "C. $x(n)\\cdot h_1(n)\\cdot h_2(n)$",
        "D. $x(n)*h_1(n)\\cdot h_2(n)$"
      ],
      "answer": "B",
      "analysis": "并联 LTI 系统等效单位抽样响应为 $h(n)=h_1(n)+h_2(n)$，由卷积分配律得 $y(n)=x(n)*h_1(n)+x(n)*h_2(n)$。"
    },
    {
      "id": "Q-021",
      "kpId": "KP-05",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap1-1 T2",
      "stem": "矩形序列 $R_N(n)$ 可以用单位阶跃序列表示为（ ）。",
      "options": [
        "A. $u(n)-u(n+N)$",
        "B. $u(n)-u(n-N)$",
        "C. $u(n+N)-u(n)$",
        "D. $u(n-N)-u(n)$"
      ],
      "answer": "B",
      "analysis": "$R_N(n)$ 在 $0\\le n\\le N-1$ 处为 1，其余为 0，即 $u(n)-u(n-N)$。"
    },
    {
      "id": "Q-022",
      "kpId": "KP-05",
      "type": "blank",
      "originType": "original",
      "source": "原题 · 样卷3 二.3",
      "stem": "离散 LTI 系统 $h(n)$ 对输入序列 $x(n)$ 所产生的零状态响应 $y(n)=$______。",
      "answer": "$x(n)*h(n)$",
      "acceptVariants": [
        "x(n)*h(n)",
        "h(n)*x(n)",
        "x(n) * h(n)",
        "$x(n)*h(n)$"
      ],
      "analysis": "LTI 系统零状态响应等于输入与单位脉冲响应的线性卷积 $y(n)=x(n)*h(n)$。"
    },
    {
      "id": "Q-023",
      "kpId": "KP-05",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap1-1 T1",
      "stem": "下列关于单位阶跃序列 $u(n)$ 与单位脉冲序列 $\\delta(n)$ 的关系正确的是（ ）。",
      "options": [
        "A. $u(n)=\\sum_{k=0}^{n}\\delta(n-k)$",
        "B. $u(n)=\\sum_{k=0}^{\\infty}\\delta(n-k)$",
        "C. $u(n)=\\sum_{k=-\\infty}^{n}\\delta(n-k)$",
        "D. $u(n)=\\sum_{k=-\\infty}^{\\infty}\\delta(n-k)$"
      ],
      "answer": "B",
      "analysis": "令 $m=n-k$，当 $n\\ge 0$ 时需取到 $k=n\\ge 0$ 才得 1，故对 $k$ 求和范围为 $k=0\\to\\infty$。"
    },
    {
      "id": "Q-024",
      "kpId": "KP-05",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap1-1 T4",
      "stem": "复指数序列 $x(n)=e^{j\\omega n}$，可以用欧拉公式表示为（ ）。",
      "options": [
        "A. $\\cos(\\omega n)+j\\sin(\\omega n)$",
        "B. $\\cos(\\omega n)-j\\sin(\\omega n)$",
        "C. $\\sin(\\omega n)+j\\cos(\\omega n)$",
        "D. $\\sin(\\omega n)-j\\cos(\\omega n)$"
      ],
      "answer": "A",
      "analysis": "直接套用欧拉公式 $e^{j\\theta}=\\cos\\theta+j\\sin\\theta$。"
    },
    {
      "id": "Q-025",
      "kpId": "KP-05",
      "type": "blank",
      "originType": "original",
      "source": "原题 · 样卷1 二.3",
      "stem": "系统的单位脉冲响应 $h(n)$ 是指系统输入单位脉冲序列 $\\delta(n)$ 时产生的______响应。",
      "answer": "零状态",
      "acceptVariants": [
        "零状态",
        "零状态响应"
      ],
      "analysis": "定义：初始状态为零（零状态）且输入为 $\\delta(n)$ 时的输出即 $h(n)$。"
    },
    {
      "id": "Q-026",
      "kpId": "KP-06",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷1 一.3",
      "stem": "关于非周期序列的 DTFT 变换 $X(e^{j\\omega})$，下列说法不正确的一项是（ ）。",
      "options": [
        "A. 连续函数",
        "B. 周期函数",
        "C. 复变函数",
        "D. 离散函数"
      ],
      "answer": "D",
      "analysis": "DTFT 是角频率 $\\omega$ 的连续、以 $2\\pi$ 为周期的复函数，不是离散函数。"
    },
    {
      "id": "Q-027",
      "kpId": "KP-06",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷1 一.4",
      "stem": "设有限长序列 $x(n)$ 仅在 $N_1\\le n\\le N_2$ 内非零，当 $N_1>0,\\ N_2>0$ 时，其 Z 变换的收敛域为（ ）。",
      "options": [
        "A. $0<|z|<\\infty$",
        "B. $|z|>0$",
        "C. $|z|<\\infty$",
        "D. $|z|\\le\\infty$"
      ],
      "answer": "B",
      "analysis": "此时 $X(z)=\\sum_{n=N_1}^{N_2}x(n)z^{-n}$ 仅含 $z$ 的负幂次，在 $z=0$ 处发散，在 $z=\\infty$ 处收敛为 0，故 ROC 为 $|z|>0$（即 $0<|z|\\le\\infty$）。"
    },
    {
      "id": "Q-028",
      "kpId": "KP-06",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷2 二.2",
      "stem": "对于长度为 $N$ 的序列 $x(n)$ 的傅里叶变换 $X(e^{j\\omega})$，说法正确的一项是（ ）。",
      "options": [
        "A. 周期为 $N$",
        "B. 周期为 $2\\pi$",
        "C. 隐含 $2\\pi$ 周期性",
        "D. 隐含 $N$ 周期性"
      ],
      "answer": "B",
      "analysis": "DTFT 是关于 $\\omega$ 真正以 $2\\pi$ 为周期的连续函数；DFT 才是隐含周期 $N$。"
    },
    {
      "id": "Q-029",
      "kpId": "KP-06",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷2 二.3",
      "stem": "实序列的傅里叶变换（DTFT）必是（ ）。",
      "options": [
        "A. 共轭对称函数",
        "B. 共轭反对称函数",
        "C. 奇函数",
        "D. 偶函数"
      ],
      "answer": "A",
      "analysis": "实序列满足 $X(e^{-j\\omega})=X^*(e^{j\\omega})$，即共轭对称（幅频偶对称、相频奇对称）。"
    },
    {
      "id": "Q-030",
      "kpId": "KP-06",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap3-1 T2",
      "stem": "已知 $x(n)$ 为 16 点序列，其 DFT 应为（ ）。",
      "options": [
        "A. $X(k)=\\frac{1}{16}\\sum_{n=0}^{15}x(n)W_{16}^{nk},\\ 0\\le k\\le 15$",
        "B. $X(k)=\\sum_{n=0}^{16}x(n)W_{16}^{nk},\\ 0\\le k\\le 15$",
        "C. $X(k)=\\sum_{n=0}^{15}x(n)W_{16}^{nk},\\ 0\\le k\\le 15$",
        "D. $X(k)=\\sum_{n=0}^{15}x(n)W_{15}^{nk},\\ 0\\le k\\le 15$"
      ],
      "answer": "C",
      "analysis": "正 DFT 无 $\\frac{1}{N}$，求和上限为 $N-1=15$，旋转因子底数为 $N=16$。"
    },
    {
      "id": "Q-031",
      "kpId": "KP-06",
      "type": "blank",
      "originType": "original",
      "source": "原题 · 样卷3 二.1",
      "stem": "如果用 DTFT 对非周期序列进行频谱分析，其一个周期的频率分析范围是______。",
      "answer": "$[-\\pi,\\pi]$ 或 $[0,2\\pi)$",
      "acceptVariants": [
        "[-π,π]",
        "[0,2π)",
        "[0,2π]",
        "[-pi,pi]",
        "[0,2pi)",
        "[0,2pi]",
        "2π"
      ],
      "analysis": "DTFT 以 $2\\pi$ 为周期，主值分析区间取 $[-\\pi,\\pi]$ 或 $[0,2\\pi)$。"
    },
    {
      "id": "Q-032",
      "kpId": "KP-06",
      "type": "judge",
      "originType": "original",
      "source": "原题 · chap2-5 T6",
      "stem": "序列 $x(n)$ 可能不存在傅里叶变换，但一定存在 Z 变换。",
      "answer": "F",
      "analysis": "错误。如 $x(n)=2^{|n|}$ 或 $n!u(n)$ 的收敛域为空集，根本不存在 Z 变换。"
    },
    {
      "id": "Q-033",
      "kpId": "KP-07",
      "type": "judge",
      "originType": "generated",
      "source": "补编 · 仿原题",
      "stem": "用 Z 变换法求因果 LTI 系统的零状态响应时，可直接令所有初始状态 $y(-1)=y(-2)=\\dots=0$，利用 $y(n-k)\\leftrightarrow z^{-k}Y_{zs}(z)$ 变换差分方程。",
      "options": [
        "正确",
        "错误"
      ],
      "answer": "正确",
      "analysis": "零状态响应定义即为初始储能全为零，此时单边 Z 变换右移附加项全为 0，直接应用 $y(n-k)\\leftrightarrow z^{-k}Y_{zs}(z)$ 即可（本考纲只考零状态响应）。"
    },
    {
      "id": "Q-034",
      "kpId": "KP-08",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷2 二.9",
      "stem": "对于时间上离散的周期信号，可以通过（ ）分析其频谱。",
      "options": [
        "A. 傅里叶变换（FT）",
        "B. 离散傅里叶变换（DFT）",
        "C. 傅里叶级数（FS）",
        "D. 离散傅里叶级数（DFS）"
      ],
      "answer": "D",
      "analysis": "时域离散、周期为 $N$ 的序列对应频域同样离散且以 $N$ 为周期的离散傅里叶级数（DFS）。"
    },
    {
      "id": "Q-035",
      "kpId": "KP-08",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap3-1 T4",
      "stem": "已知周期为 $N$ 的序列 $\\tilde{x}(n)$ 的 DFS 为 $\\tilde{X}(k)$，则主值区间序列 $\\tilde{x}(n)R_N(n)$ 与 $\\tilde{X}(k)R_N(k)$ 是一对（ ）变换。",
      "options": [
        "A. DTFT",
        "B. ZT",
        "C. DFT",
        "D. FFT"
      ],
      "answer": "C",
      "analysis": "有限长序列 $x(n)=\\tilde{x}(n)R_N(n)$ 与 $X(k)=\\tilde{X}(k)R_N(k)$ 互为 $N$ 点 DFT 变换对，即 DFT 是 DFS 的主值周期截取。"
    },
    {
      "id": "Q-036",
      "kpId": "KP-08",
      "type": "judge",
      "originType": "original",
      "source": "原题 · 样卷3 三.2",
      "stem": "如果在变换域引入冲激函数，则周期序列也可以通过 DTFT 变换分析频谱。",
      "answer": "T",
      "analysis": "正确。周期序列的广义 DTFT 表现为加权周期冲激串 $\\frac{2\\pi}{N}\\sum\\tilde{X}(k)\\delta(\\omega-\\frac{2\\pi}{N}k)$。"
    },
    {
      "id": "Q-037",
      "kpId": "KP-09",
      "type": "blank",
      "originType": "original",
      "source": "原题 · 考点(6) 黑板板书1",
      "stem": "已知因果 LTI 系统差分方程为 $y(n)=0.8y(n-1)+0.2y(n-2)+x(n)+2x(n-1)$，写出其系统函数 $H(z)=$______。",
      "answer": "(1+2z^{-1})/(1-0.8z^{-1}-0.2z^{-2})",
      "acceptVariants": [
        "(1+2z^{-1})/(1-0.8z^{-1}-0.2z^{-2})",
        "\\frac{1+2z^{-1}}{1-0.8z^{-1}-0.2z^{-2}}",
        "(1+2z^-1)/(1-0.8z^-1-0.2z^-2)"
      ],
      "analysis": "【最高频变号坑】先把右侧输出项移至左侧变号：$y(n)-0.8y(n-1)-0.2y(n-2)=x(n)+2x(n-1)$，取 Z 变换得 $H(z)=\\frac{1+2z^{-1}}{1-0.8z^{-1}-0.2z^{-2}}$。"
    },
    {
      "id": "Q-038",
      "kpId": "KP-09",
      "type": "blank",
      "originType": "original",
      "source": "原题 · 样卷1 六(1)",
      "stem": "已知因果系统差分方程为 $y(n)=0.8y(n-1)+x(n)+0.8x(n-1)$，则该系统的系统函数 $H(z)=$______。",
      "answer": "(1+0.8z^{-1})/(1-0.8z^{-1})",
      "acceptVariants": [
        "(1+0.8z^{-1})/(1-0.8z^{-1})",
        "\\frac{1+0.8z^{-1}}{1-0.8z^{-1}}",
        "(1+0.8z^-1)/(1-0.8z^-1)"
      ],
      "analysis": "移项得 $y(n)-0.8y(n-1)=x(n)+0.8x(n-1)$，取 Z 变换得 $H(z)=\\frac{1+0.8z^{-1}}{1-0.8z^{-1}}$。"
    },
    {
      "id": "Q-039",
      "kpId": "KP-09",
      "type": "blank",
      "originType": "original",
      "source": "原题 · 样卷2 六(1)",
      "stem": "已知因果系统差分方程 $y(n)=0.6y(n-1)+x(n)+0.6x(n-1)$，则系统函数 $H(z)=$______。",
      "answer": "$\\frac{1+0.6z^{-1}}{1-0.6z^{-1}}$",
      "acceptVariants": [
        "(1+0.6z^-1)/(1-0.6z^-1)",
        "(1+0.6z^{-1})/(1-0.6z^{-1})",
        "(z+0.6)/(z-0.6)"
      ],
      "analysis": "将 $+0.6y(n-1)$ 移到左边变号为 $-0.6y(n-1)$，得 $H(z)=\\frac{1+0.6z^{-1}}{1-0.6z^{-1}}$。"
    },
    {
      "id": "Q-040",
      "kpId": "KP-10",
      "type": "blank",
      "originType": "original",
      "source": "原题 · 样卷3 二.4",
      "stem": "已知因果稳定系统的系统函数 $H(z)=\\frac{1+0.8z^{-1}}{1-0.8z^{-1}}\\ (|z|>0.8)$，则该系统的频率特性 $H(e^{j\\omega})=$______。",
      "answer": "(1+0.8e^{-j\\omega})/(1-0.8e^{-j\\omega})",
      "acceptVariants": [
        "(1+0.8e^{-j\\omega})/(1-0.8e^{-j\\omega})",
        "\\frac{1+0.8e^{-j\\omega}}{1-0.8e^{-j\\omega}}",
        "(1+0.8e^-jw)/(1-0.8e^-jw)"
      ],
      "analysis": "系统收敛域 $|z|>0.8$ 包含单位圆 $|z|=1$，直接令 $z=e^{j\\omega}$（即 $z^{-1}\\to e^{-j\\omega}$）得 $H(e^{j\\omega})=\\frac{1+0.8e^{-j\\omega}}{1-0.8e^{-j\\omega}}$。"
    },
    {
      "id": "Q-041",
      "kpId": "KP-10",
      "type": "blank",
      "originType": "original",
      "source": "原题 · week6-4 题24(2)",
      "stem": "已知因果稳定系统的系统函数 $H(z)=\\frac{1+0.9z^{-1}}{1-0.9z^{-1}}\\ (|z|>0.9)$，写出频率响应 $H(e^{j\\omega})=$______。",
      "answer": "$\\frac{1+0.9e^{-j\\omega}}{1-0.9e^{-j\\omega}}$",
      "acceptVariants": [
        "(1+0.9e^-jw)/(1-0.9e^-jw)",
        "(1+0.9e^{-jw})/(1-0.9e^{-jw})",
        "(1+0.9e^{-j\\omega})/(1-0.9e^{-j\\omega})"
      ],
      "analysis": "收敛域 $|z|>0.9$ 包含单位圆，直接令 $z^{-1}\\to e^{-j\\omega}$ 即可。"
    },
    {
      "id": "Q-042",
      "kpId": "KP-11",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap2-5 T1",
      "stem": "线性时不变离散系统稳定的充分必要条件是其系统函数 $H(z)$ 的收敛域包括（ ）。",
      "options": [
        "A. 原点",
        "B. 实轴",
        "C. 虚轴",
        "D. 单位圆"
      ],
      "answer": "D",
      "analysis": "BIBO 稳定等价于 $\\sum|h(n)|<\\infty$，即 $H(z)$ 的收敛域必须包含单位圆 $|z|=1$。"
    },
    {
      "id": "Q-043",
      "kpId": "KP-11",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap2-5 T2",
      "stem": "线性时不变离散系统因果性的充分必要条件是其系统函数 $H(z)$ 的收敛域为（ ）。",
      "options": [
        "A. 圆外",
        "B. 圆内",
        "C. 环状域",
        "D. 以上都有可能"
      ],
      "answer": "A",
      "analysis": "因果系统单位脉冲响应 $h(n)=0\\ (n<0)$，为右边序列，故 ROC 为包含 $\\infty$ 点的最外极点圆外域 $R_{\\max}<|z|\\le\\infty$。"
    },
    {
      "id": "Q-044",
      "kpId": "KP-11",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap2-5 T3",
      "stem": "如果一个离散系统 $H(z)$ 是因果稳定的，则其零点和极点必须满足（ ）。",
      "options": [
        "A. 所有的极点必须在单位圆内",
        "B. 所有的零点和极点必须在单位圆内",
        "C. 所有的零点必须在单位圆内",
        "D. 所有的零点在单位圆外，所有的极点必须在单位圆内"
      ],
      "answer": "A",
      "analysis": "因果（圆外域）且稳定（含单位圆）充要条件是全部极点严格位于单位圆内（$|p_i|<1$），零点位置不影响因果稳定性。"
    },
    {
      "id": "Q-045",
      "kpId": "KP-11",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap2-5 T4",
      "stem": "已知系统 $H(z)=\\frac{1}{(1-2z)(1-2z^{-1})},\\ 2<|z|\\le\\infty$，则该系统是（ ）。",
      "options": [
        "A. 因果稳定",
        "B. 因果不稳定",
        "C. 非因果稳定",
        "D. 非因果不稳定"
      ],
      "answer": "B",
      "analysis": "ROC 为最外极点圆外域且含 $\\infty$ 故因果；但不包含单位圆 $|z|=1$ 故不稳定。"
    },
    {
      "id": "Q-046",
      "kpId": "KP-11",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap2-5 T5",
      "stem": "已知系统 $H(z)=\\frac{1}{(1-2z^{-1})(1-2z)},\\ 1/2<|z|<2$，则该系统是（ ）。",
      "options": [
        "A. 因果稳定",
        "B. 因果不稳定",
        "C. 非因果稳定",
        "D. 非因果不稳定"
      ],
      "answer": "C",
      "analysis": "ROC 为环状域（对应双边序列）故非因果；但环状域包含单位圆 $|z|=1$ 故系统稳定。"
    },
    {
      "id": "Q-047",
      "kpId": "KP-11",
      "type": "judge",
      "originType": "original",
      "source": "原题 · 样卷3 三.3",
      "stem": "单位脉冲响应为 $h(n)=2^n u(n-3)$ 的 LTI 系统是因果稳定的系统。",
      "options": [
        "正确",
        "错误"
      ],
      "answer": "错误",
      "analysis": "$n<0$ 时 $h(n)=0$ 故因果，但 $\\sum_{n=3}^{\\infty}|2^n|=\\infty$ 不绝对可和（极点 $z=2$ 在单位圆外），故不稳定。"
    },
    {
      "id": "Q-048",
      "kpId": "KP-11",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷1 一.1",
      "stem": "设系统的单位抽样响应为 $h(n)$，则系统因果的充要条件为（ ）。",
      "options": [
        "A. 当 $n>0$ 时，$h(n)=0$",
        "B. 当 $n>0$ 时，$h(n)\\neq 0$",
        "C. 当 $n<0$ 时，$h(n)=0$",
        "D. 当 $n<0$ 时，$h(n)\\neq 0$"
      ],
      "answer": "C",
      "analysis": "LTI 系统因果等价于响应不超前于激励，即 $h(n)=0\\ (n<0)$。"
    },
    {
      "id": "Q-049",
      "kpId": "KP-11",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷2 二.1",
      "stem": "设系统的单位抽样响应为 $h(n)$，则系统稳定的充要条件为（ ）。",
      "options": [
        "A. $\\sum_{n=-\\infty}^{\\infty}|h(n)|<\\infty$",
        "B. $\\sum_{n=-\\infty}^{\\infty}|h(n)|=\\infty$",
        "C. $\\sum_{n=-\\infty}^{\\infty}h(n)<\\infty$",
        "D. $\\sum_{n=-\\infty}^{\\infty}h(n)=\\infty$"
      ],
      "answer": "A",
      "analysis": "BIBO 稳定充要条件是 $h(n)$ 绝对可和（务必带绝对值符号）。"
    },
    {
      "id": "Q-050",
      "kpId": "KP-11",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷2 二.4 & 样卷3 一.5",
      "stem": "已知序列 Z 变换的收敛域为 $|z|>2$，则该序列是（ ）。",
      "options": [
        "A. 有限长序列",
        "B. 双边序列",
        "C. 左边序列",
        "D. 右边序列"
      ],
      "answer": "D",
      "analysis": "圆外域 $|z|>R_x$ 对应右边序列；圆内域对应左边序列；环状域对应双边序列。"
    },
    {
      "id": "Q-051",
      "kpId": "KP-12",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷1 一.7 / chap3-1 T1",
      "stem": "下面描述中最适合离散傅里叶变换（DFT）的是（ ）。",
      "options": [
        "A. 时域为离散序列，频域也为离散序列",
        "B. 时域为离散有限长序列，频域也为离散有限长序列",
        "C. 时域为离散无限长序列，频域为连续周期信号",
        "D. 时域为离散周期序列，频域也为离散周期序列"
      ],
      "answer": "B",
      "analysis": "DFT 时域和频域均为离散有限长序列（C 为 DTFT，D 为 DFS）。"
    },
    {
      "id": "Q-052",
      "kpId": "KP-12",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap3-1 T3 / 样卷2 二.6",
      "stem": "有限长序列 $x(n)$ 的 $N$ 点离散傅里叶变换为 $X(k)$，下面说法正确的一项是（ ）。",
      "options": [
        "A. 周期为 $N$",
        "B. 周期为 $2\\pi$",
        "C. 隐含周期性 $N$",
        "D. 隐含周期性 $2\\pi$"
      ],
      "answer": "C",
      "analysis": "$N$ 点 DFT 是长度为 $N$ 的有限长序列，仅具有隐含周期 $N$，不可说“周期是 $N$”。"
    },
    {
      "id": "Q-053",
      "kpId": "KP-12",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷1 一.9 / chap3-1 T5",
      "stem": "序列的 Z 变换和 DFT 的关系是（ ）。",
      "options": [
        "A. 序列的 N 点 DFT 是 $x(n)$ 在单位圆上的 Z 变换",
        "B. 序列的 N 点 DFT 是 $x(n)$ 的 Z 变换在单位圆上 N 点采样",
        "C. 序列的 N 点 DFT 是 $x(n)$ 的 Z 变换在单位圆上 N 点的等间隔采样",
        "D. 以上都不对"
      ],
      "answer": "C",
      "analysis": "$X(k)=X(z)\\big|_{z=e^{j\\frac{2\\pi}{N}k}}\\ (0\\le k\\le N-1)$，即单位圆上的 $N$ 点等间隔采样。"
    },
    {
      "id": "Q-054",
      "kpId": "KP-12",
      "type": "judge",
      "originType": "original",
      "source": "原题 · chap3-1 T6",
      "stem": "序列 $x(n)$ 的 DFT 变换 $X(k)$ 是序列的傅里叶变换 $X(e^{j\\omega})$ 的等间隔采样。",
      "options": [
        "正确",
        "错误"
      ],
      "answer": "错误",
      "analysis": "【经典文字陷阱】缺少“在 $[0,2\\pi)$ 一个周期内做 $N$ 点等间隔采样”的限定；全频轴等间隔采样得到的是无限长周期序列 DFS $\\tilde{X}(k)$ 而非有限长 DFT。"
    },
    {
      "id": "Q-055",
      "kpId": "KP-12",
      "type": "judge",
      "originType": "original",
      "source": "原题 · chap3-1 T7",
      "stem": "序列的 DFT 变换是一种线性变换。",
      "answer": "T",
      "analysis": "正确。DFT 满足线性叠加性：$\\text{DFT}[ax_1(n)+bx_2(n)]=aX_1(k)+bX_2(k)$。"
    },
    {
      "id": "Q-056",
      "kpId": "KP-12",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷3 一.6",
      "stem": "下面关于 DFT 变换说法不正确的一项是（ ）。",
      "options": [
        "A. DFT 变换的时间序列是有限长序列",
        "B. DFT 是序列的 DTFT 变换在 $[0,2\\pi]$ 上的等间隔采样",
        "C. DFT 变换是一种线性变换",
        "D. $N$ 点 DFT 的周期是 $N$"
      ],
      "answer": "D",
      "analysis": "$N$ 点 DFT 是长度为 $N$ 的有限长序列，只具有隐含周期性 $N$，并非真正的周期序列。"
    },
    {
      "id": "Q-057",
      "kpId": "KP-13",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap3-3 T1",
      "stem": "若序列的长度为 20，要能够由频域抽样信号 $X(k)$ 恢复原序列而不发生时域混叠，则频域抽样点数 $N$ 需满足（ ）。",
      "options": [
        "A. $N\\ge 20$",
        "B. $N\\le 20$",
        "C. $N\\le 40$",
        "D. $N\\ge 40$"
      ],
      "answer": "A",
      "analysis": "频域抽样定理：防时域混叠要求频域抽样点数 $N\\ge M=20$。"
    },
    {
      "id": "Q-058",
      "kpId": "KP-13",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap3-3 T5",
      "stem": "利用 DFT 进行频谱分析时，关于频率分辨率说法不正确的一项是（ ）。",
      "options": [
        "A. 数字频率分辨率可表示为 $\\Delta\\omega=\\frac{2\\pi}{N}$",
        "B. 模拟频率分辨率可表示为 $\\Delta F=\\frac{\\Delta\\omega}{2\\pi}f_s=\\frac{f_s}{N}$",
        "C. 分辨率数值越小，频谱的精度越高",
        "D. 分辨率数值越大，频谱的精度越高"
      ],
      "answer": "D",
      "analysis": "频率分辨率 $\\Delta F=\\frac{f_s}{N}=\\frac{1}{T_p}$ 表示可分辨的最小相邻频率间隔，数值越小精度越高，故 D 错误。"
    },
    {
      "id": "Q-059",
      "kpId": "KP-13",
      "type": "blank",
      "originType": "original",
      "source": "原题 · 样卷2 一.2",
      "stem": "要使最高频率为 $f_m$ 的带限实信号抽样后不发生频谱混叠并能无失真还原，采样频率 $f_s$ 需满足奈奎斯特条件：______。",
      "answer": "f_s>=2f_m",
      "acceptVariants": [
        "f_s>=2f_m",
        "fs>=2fm",
        "f_s >= 2f_m",
        "fs >= 2fm",
        "f_s \\ge 2f_m",
        "f_s>2f_m"
      ],
      "analysis": "奈奎斯特采样定理：采样频率 $f_s$ 必须不小于信号最高频率的 2 倍，即 $f_s\\ge 2f_m$。"
    },
    {
      "id": "Q-060",
      "kpId": "KP-14",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap4-1 T1",
      "stem": "在 DIT-FFT 算法的分解过程中，当 $N=2^M$ 时，其运算流图有（ ）级蝶形，每一级由（ ）个蝶形运算构成。",
      "options": [
        "A. $N,\\ M$",
        "B. $M,\\ N$",
        "C. $N/2,\\ M$",
        "D. $M,\\ N/2$"
      ],
      "answer": "D",
      "analysis": "基-2 FFT 共有 $M=\\log_2 N$ 级蝶形，每级包含 $N/2$ 个蝶形单元，合计 $\\frac{N}{2}\\log_2 N$ 个蝶形。"
    },
    {
      "id": "Q-061",
      "kpId": "KP-14",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap4-1 T6",
      "stem": "完成一个基-2 FFT 基本蝶形运算，需要（ ）次复数乘法和（ ）次复数加法。",
      "options": [
        "A. 1, 2",
        "B. 1, 1",
        "C. 2, 2",
        "D. 2, 1"
      ],
      "answer": "A",
      "analysis": "单个基-2 蝶形需 1 次复乘（乘 $W_N^r$）与 2 次复加（一加一减），故总复乘 $\\frac{N}{2}\\log_2 N$、总复加 $N\\log_2 N$。"
    },
    {
      "id": "Q-062",
      "kpId": "KP-14",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap4-1 T7",
      "stem": "利用基-2 FFT 算法计算 $N=16$ 点 DFT 时，需要的复数乘法次数为（ ）。",
      "options": [
        "A. 256",
        "B. 240",
        "C. 64",
        "D. 32"
      ],
      "answer": "D",
      "analysis": "$N=16=2^4$，基-2 FFT 复数乘法次数为 $\\frac{N}{2}\\log_2 N=8\\times 4=32$（复加为 64；直接 DFT 复乘 256、复加 240）。"
    },
    {
      "id": "Q-063",
      "kpId": "KP-14",
      "type": "blank",
      "originType": "original",
      "source": "原题 · 样卷1 二.5",
      "stem": "在 $N=128$ 的时间抽取基-2 FFT 运算流图中，从 $x(n)$ 到 $X(k)$ 共需______级蝶形运算。",
      "answer": "7",
      "acceptVariants": [
        "7",
        "7级"
      ],
      "analysis": "$128=2^7$，故蝶形运算级数 $M=\\log_2 128=7$。"
    },
    {
      "id": "Q-064",
      "kpId": "KP-14",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap4-1 T2",
      "stem": "直接进行 $N$ 点 DFT 运算时，其中复数加法有（ ）次。",
      "options": [
        "A. $N(N-1)$",
        "B. $N^2$",
        "C. $N\\log_2 N$",
        "D. $(N/2)\\log_2 N$"
      ],
      "answer": "A",
      "analysis": "直接 DFT 复数乘法 $N^2$ 次、复数加法 $N(N-1)$ 次。"
    },
    {
      "id": "Q-065",
      "kpId": "KP-14",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap4-1 T3",
      "stem": "直接进行 $N$ 点 DFT 运算时，其中复数乘法有（ ）次。",
      "options": [
        "A. $N(N-1)$",
        "B. $N^2$",
        "C. $N\\log_2 N$",
        "D. $(N/2)\\log_2 N$"
      ],
      "answer": "B",
      "analysis": "每个 $X(k)$ 需 $N$ 次复乘，共 $N$ 个点，总计 $N^2$ 次复数乘法。"
    },
    {
      "id": "Q-066",
      "kpId": "KP-14",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap4-1 T4",
      "stem": "时域抽取基-2 FFT 算法计算 $N$ 点 DFT 所需的复数乘法次数是（ ）。",
      "options": [
        "A. $N(N-1)$",
        "B. $N^2$",
        "C. $(N/2)\\log_2 N$",
        "D. $N\\log_2 N$"
      ],
      "answer": "C",
      "analysis": "共 $\\log_2 N$ 级，每级 $N/2$ 个蝶形，每个蝶形 1 次复乘，共 $(N/2)\\log_2 N$ 次。"
    },
    {
      "id": "Q-067",
      "kpId": "KP-14",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap4-1 T5",
      "stem": "在 $N=32$ 的时间抽取法 FFT 运算流图中，从 $x(n)$ 到 $X(k)$ 需（ ）级蝶形运算。",
      "options": [
        "A. 4",
        "B. 5",
        "C. 16",
        "D. 32"
      ],
      "answer": "B",
      "analysis": "级数 $M=\\log_2 32=5$。"
    },
    {
      "id": "Q-068",
      "kpId": "KP-14",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap4-1 T8",
      "stem": "利用基-2 FFT 算法计算 16 点 DFT 时，需要的复数加法次数为（ ）。",
      "options": [
        "A. 32",
        "B. 64",
        "C. 240",
        "D. 256"
      ],
      "answer": "B",
      "analysis": "代入 $N\\log_2 N=16\\times 4=64$（复乘 32 次，复加恒为复乘的 2 倍）。"
    },
    {
      "id": "Q-069",
      "kpId": "KP-14",
      "type": "blank",
      "originType": "original",
      "source": "原题 · 样卷2 一.5",
      "stem": "用基-2 FFT 算法求解 128 点 DFT 所需的复数乘法次数是______，复数加法次数是______（用逗号分隔）。",
      "answer": "448, 896",
      "acceptVariants": [
        "448,896",
        "448, 896",
        "448，896",
        "448；896",
        "448 896"
      ],
      "analysis": "$N=128=2^7$，复乘 $(128/2)\\times 7=448$，复加 $128\\times 7=896$。"
    },
    {
      "id": "Q-070",
      "kpId": "KP-14",
      "type": "judge",
      "originType": "original",
      "source": "原题 · 样卷3 三.4",
      "stem": "基-2 DIT-FFT 算法采用原位计算的结构。",
      "answer": "T",
      "analysis": "正确。每个蝶形的 2 个输出可直接存回原 2 个输入单元，即原位（同址）计算。"
    },
    {
      "id": "Q-071",
      "kpId": "KP-15",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷3 一.4",
      "stem": "下面不属于减少 DFT 运算量的方法的是（ ）。",
      "options": [
        "A. 将长度 $N$ 变短",
        "B. 利用 $W_N^{nk}$ 的周期性",
        "C. 利用 $x(n)$ 的对称性",
        "D. 利用 $W_N^{nk}$ 的可约性"
      ],
      "answer": "C",
      "analysis": "【高频易错】FFT 利用的是旋转因子 $W_N^{nk}$ 的周期性、对称性、可约性及分治缩短长度；一般待测输入信号 $x(n)$ 本身不具对称性。"
    },
    {
      "id": "Q-072",
      "kpId": "KP-15",
      "type": "single",
      "originType": "generated",
      "source": "补编 · 仿原题",
      "stem": "在基-2 FFT 算法实现中，以下哪项属于进一步减少实数/复数运算量的有效措施（ ）。",
      "options": [
        "A. 避免与平凡旋转因子 $W_N^0=1$、$W_N^{N/4}=-j$ 做冗余复数乘法",
        "B. 利用任意实输入序列 $x(n)$ 自身的偶对称性减半计算",
        "C. 用直接矩阵乘法替代全部蝶形级联",
        "D. 在每级蝶形前增加额外补零以提高阶数"
      ],
      "answer": "A",
      "analysis": "跳过平凡旋转因子 $1, -j$ 的乘法、采用高基/分裂基或利用实序列共轭对称（1 次复 FFT 算 2 路实序列）均可进一步降量。"
    },
    {
      "id": "Q-073",
      "kpId": "KP-16",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷1 一.10",
      "stem": "下面不属于基本信号流图条件的是（ ）。",
      "options": [
        "A. 流图中所有支路都是基本的（常数或 $z^{-1}$）",
        "B. 流图环路中必须存在延迟支路",
        "C. 流图中必须有加法器",
        "D. 节点和支路的数目是有限的"
      ],
      "answer": "C",
      "analysis": "基本信号流图三条件为有限节点支路、基本支路（常数或 $z^{-1}$）、无延迟环路不可存在，并不强制要求必须有加法器。"
    },
    {
      "id": "Q-074",
      "kpId": "KP-16",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷2 二.10",
      "stem": "下面不属于数字滤波器信号流图基本运算单元的是（ ）。",
      "options": [
        "A. 乘法器",
        "B. 加法器",
        "C. 除法器",
        "D. 单位延时器"
      ],
      "answer": "C",
      "analysis": "数字滤波器网络结构仅由三种基本单元构成：加法器、常数乘法器与单位延时器 $z^{-1}$，不含除法器。"
    },
    {
      "id": "Q-075",
      "kpId": "KP-17",
      "type": "blank",
      "originType": "original",
      "source": "原题 · 样卷1 二.4（真题问 h(n) 版）",
      "stem": "根据下方 3 阶 FIR 直接型网络结构图，直接写出该系统的单位脉冲响应集合 $h(n)=$______（需标明 $n=0$ 下划线或按序写出数值）。",
      "diagramSpec": {
        "type": "signal_flow_fir",
        "title": "3 阶 FIR 直接型结构（样卷1 二.4）",
        "params": {
          "h": [
            3,
            6,
            -2,
            -5
          ]
        }
      },
      "answer": "{3, 6, -2, -5}",
      "acceptVariants": [
        "{3, 6, -2, -5}",
        "{3,6,-2,-5}",
        "\\{\\underline{3}, 6, -2, -5\\}",
        "3,6,-2,-5"
      ],
      "analysis": "自左向右按经过 $z^{-1}$ 个数 $0,1,2,3$ 读出向下支路增益得 $h(n)=\\{\\underline{3},\\ 6,\\ -2,\\ -5\\}$（对应 $H(z)=3+6z^{-1}-2z^{-2}-5z^{-3}$），注意负号切勿看漏。"
    },
    {
      "id": "Q-076",
      "kpId": "KP-17",
      "type": "blank",
      "originType": "original",
      "source": "原题 · 样卷3 二.5（真题问 h(n) 版）",
      "stem": "根据下方 3 阶 FIR 直接型网络结构图（末级支路未标数字即默认增益 1），写出其单位脉冲响应集合 $h(n)=$______。",
      "diagramSpec": {
        "type": "signal_flow_fir",
        "title": "3 阶 FIR 直接型结构（样卷3 二.5）",
        "params": {
          "h": [
            3,
            -1.5,
            4,
            1
          ]
        }
      },
      "answer": "{3, -1.5, 4, 1}",
      "acceptVariants": [
        "{3, -1.5, 4, 1}",
        "{3,-1.5,4,1}",
        "\\{\\underline{3}, -1.5, 4, 1\\}",
        "3,-1.5,4,1"
      ],
      "analysis": "依次读取 4 条支路增益得 $h(n)=\\{\\underline{3},\\ -1.5,\\ 4,\\ 1\\}$（无标数字支路默认为 1，切勿误读为 0）。"
    },
    {
      "id": "Q-077",
      "kpId": "KP-17",
      "type": "blank",
      "originType": "original",
      "source": "原题 · 样卷2 一.4（真题问 h(n) 版）",
      "stem": "根据下方 3 阶 FIR 直接型网络结构图（第 1 条向下支路未标数字即默认增益 1），写出其单位脉冲响应集合 $h(n)=$______。",
      "diagramSpec": {
        "type": "signal_flow_fir",
        "title": "样卷2 一.4：3 阶 FIR 直接型框图",
        "params": {
          "h": [
            1,
            0.5,
            -2,
            -0.8
          ]
        }
      },
      "answer": "$\\{\\underline{1}, 0.5, -2, -0.8\\}$",
      "acceptVariants": [
        "{1,0.5,-2,-0.8}",
        "{1, 0.5, -2, -0.8}",
        "1,0.5,-2,-0.8",
        "{1,0.5,-2,-0.8}"
      ],
      "analysis": "沿延时链依次读出抽头增益 `1, 0.5, -2, -0.8`（留意后两项负号），花括号标清 $n=0$ 下划线。"
    },
    {
      "id": "Q-078",
      "kpId": "KP-18",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷3 一.3",
      "stem": "FIR 数字滤波器的基本网络结构不包括（ ）。",
      "options": [
        "A. 直接型",
        "B. 级联型",
        "C. 并联型",
        "D. 频率采样结构"
      ],
      "answer": "C",
      "analysis": "并联型基于有理分式部分分式展开，属 IIR 专有结构；FIR 基本结构包括直接型、级联型、线性相位型和频率采样型。"
    },
    {
      "id": "Q-079",
      "kpId": "KP-18",
      "type": "single",
      "originType": "generated",
      "source": "补编 · 仿原题",
      "stem": "关于 FIR 数字滤波器网络结构的特点，下列说法正确的是（ ）。",
      "options": [
        "A. 存在输出到输入的反馈支路，可能不稳定",
        "B. 线性相位型利用对称系数先加后乘，可节省约一半乘法器",
        "C. FIR 滤波器最常用的基本结构是并联型",
        "D. 频率采样型结构不包含谐振器支路"
      ],
      "answer": "B",
      "analysis": "FIR 无反馈恒稳定、不含并联型；线性相位型折叠对称抽头可省约一半乘法器。"
    },
    {
      "id": "Q-080",
      "kpId": "KP-19",
      "type": "single",
      "originType": "generated",
      "source": "补编 · 仿原题",
      "stem": "按本课程课堂标准 6 步法利用双线性变换法设计数字带通滤波器时，第 2 步与第 6 步必须写出的核心公式分别是（ ）。",
      "options": [
        "A. $\\Omega=\\frac{\\omega}{T}$ 与 $s=\\frac{2}{T}\\frac{1-z^{-1}}{1+z^{-1}}$",
        "B. $\\Omega=\\frac{2}{T}\\tan(\\frac{\\omega}{2})$ 与 $H(z)=H_a(s)\\big|_{s=\\frac{2}{T}\\frac{1-z^{-1}}{1+z^{-1}}}$",
        "C. $\\Omega=\\frac{2}{T}\\tan(\\frac{\\omega}{2})$ 与 $H(z)=\\sum\\frac{A_k}{1-e^{s_k T}z^{-1}}$",
        "D. $p=\\frac{s^2+\\Omega_0^2}{Bs}$ 与 $z=e^{sT}$"
      ],
      "answer": "B",
      "analysis": "KP-19 课堂 6 步（8 分）中第 2 步与第 6 步各 2 分，双线性变换法必写频率预畸变 $\\Omega=\\frac{2}{T}\\tan(\\frac{\\omega}{2})$ 与双线性代换式 $s=\\frac{2}{T}\\frac{1-z^{-1}}{1+z^{-1}}$。"
    },
    {
      "id": "Q-081",
      "kpId": "KP-20",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷3 一.2",
      "stem": "用脉冲响应不变法进行 IIR 数字滤波器设计，它的主要缺点是存在（ ）现象。",
      "options": [
        "A. 频谱混叠",
        "B. 吉布斯效应",
        "C. 频谱泄漏",
        "D. 栅栏效应"
      ],
      "answer": "A",
      "analysis": "脉冲响应不变法 $z=e^{sT}$ 为多值映射，模拟高频会周期延拓混叠进基带，故存在频谱混叠且不宜设计高通、带阻滤波器。"
    },
    {
      "id": "Q-082",
      "kpId": "KP-20",
      "type": "judge",
      "originType": "generated",
      "source": "补编 · 仿原题",
      "stem": "【本课程权威口径】采用脉冲响应不变法将 $H_a(s)=\\sum_{k=1}^{N}\\frac{A_k}{s-s_k}$ 映射为数字滤波器 $H(z)$ 时，公式前端不乘采样周期 $T$，直接写为 $H(z)=\\sum_{k=1}^{N}\\frac{A_k}{1-e^{s_k T}z^{-1}}$。",
      "options": [
        "正确",
        "错误"
      ],
      "answer": "正确",
      "analysis": "严格遵循本课程老师锁定口径：脉冲响应不变法公式前端不乘 T，且写到部分分式求和即止。"
    },
    {
      "id": "Q-083",
      "kpId": "KP-21",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷3 一.10",
      "stem": "在 IIR 数字滤波器的设计中，需将模拟参考滤波器从 $s$ 平面到 $z$ 平面做单值一一映射以消除频谱混叠，应采用（ ）。",
      "options": [
        "A. 脉冲响应不变法",
        "B. 双线性变换法",
        "C. 窗函数法",
        "D. 频率采样法"
      ],
      "answer": "B",
      "analysis": "双线性变换 $s=\\frac{2}{T}\\frac{1-z^{-1}}{1+z^{-1}}$ 将 $s$ 左半平面单值一一映射到 $z$ 平面单位圆内，彻底消除混叠。"
    },
    {
      "id": "Q-084",
      "kpId": "KP-21",
      "type": "single",
      "originType": "generated",
      "source": "补编 · 仿原题",
      "stem": "采用双线性变换法设计 IIR 数字滤波器时，下列关于其特点的说法错误的是（ ）。",
      "options": [
        "A. 是 $s$ 平面到 $z$ 平面的单值一一映射，彻底消除频谱混叠",
        "B. 可用于设计低通、高通、带通和带阻全部类型滤波器",
        "C. 模拟频率与数字频率呈线性关系 $\\omega=\\Omega T$，不会产生频率畸变",
        "D. 稳定的模拟滤波器经映射后仍对应稳定的数字滤波器"
      ],
      "answer": "C",
      "analysis": "双线性变换存在非线性频率畸变 $\\omega=2\\arctan(\\Omega T/2)$，设计前必须进行预畸变校正；$\\omega=\\Omega T$ 是脉冲响应不变法的特点。"
    },
    {
      "id": "Q-085",
      "kpId": "KP-22",
      "type": "blank",
      "originType": "original",
      "source": "原题 · 样卷1 二.7 / 样卷2 一.6",
      "stem": "线性相位 FIR 数字滤波器的时域对称约束条件是______（本课程第一类偶对称取正号）。",
      "answer": "h(n)=±h(N-1-n)",
      "acceptVariants": [
        "h(n)=±h(N-1-n)",
        "h(n)=h(N-1-n)",
        "h(n)=+-h(N-1-n)",
        "h(n)=\\pm h(N-1-n)"
      ],
      "analysis": "广义线性相位 FIR 时域约束条件为 $h(n)=\\pm h(N-1-n)\\ (0\\le n\\le N-1)$；本课程期末大题仅考偶对称 $h(n)=h(N-1-n)$（第一类线性相位）。"
    },
    {
      "id": "Q-086",
      "kpId": "KP-22",
      "type": "judge",
      "originType": "generated",
      "source": "补编 · 仿原题",
      "stem": "【本课程权威口径】若长度为 $N=6$（偶数）的 FIR 滤波器满足偶对称 $h(n)=h(5-n)$，则按本课程分类它属于【第一类】线性相位，且大题只答前 3 问、禁答第 4 问。",
      "options": [
        "正确",
        "错误"
      ],
      "answer": "正确",
      "analysis": "严守本课程权威口径：偶对称 $h(n)=h(N-1-n)$ 无论 $N$ 奇偶一律称为第一类线性相位；本次期末明确不考第 4 问，严禁多答。"
    },
    {
      "id": "Q-087",
      "kpId": "KP-23",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap7-2 T2",
      "stem": "利用窗函数法设计线性相位 FIR 滤波器，若窗型不变仅增大窗长 $N$，下列描述正确的是（ ）。",
      "options": [
        "A. 过渡带变宽",
        "B. 过渡带变窄",
        "C. 阻带波纹显著变大",
        "D. 通带波纹显著减小"
      ],
      "answer": "B",
      "analysis": "增大窗长 $N$ 使窗谱主瓣变窄从而使过渡带变窄；但最大通阻带波纹（吉布斯效应）由窗型旁瓣决定，基本不变。"
    },
    {
      "id": "Q-088",
      "kpId": "KP-23",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap7-2 T3",
      "stem": "通过窗函数对理想单位脉冲响应加窗截断会产生吉布斯效应，其本质原因是（ ）。",
      "options": [
        "A. 窗函数频谱存在旁瓣",
        "B. 采样频率太高",
        "C. 有限字长量化误差",
        "D. 双线性变换的频率畸变"
      ],
      "answer": "A",
      "analysis": "时域加窗对应频域卷积，窗函数频谱旁瓣与理想跳变边沿卷积产生过冲与波纹即吉布斯效应。"
    },
    {
      "id": "Q-089",
      "kpId": "KP-23",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap7-2 T1",
      "stem": "下面关于窗函数法设计 FIR 数字滤波器，说法正确的是（ ）。",
      "options": [
        "A. 窗函数法可以直接设计 IIR 数字滤波器",
        "B. 窗函数法是对理想滤波器的单位脉冲响应加窗截断",
        "C. 利用矩形窗设计 FIR 滤波器，其阻带衰减最大",
        "D. 窗函数法设计 FIR 滤波器，窗函数的旁瓣越高，阻带衰减越好"
      ],
      "answer": "B",
      "analysis": "窗函数法通过 $h(n)=h_d(n)w(n)$ 在时域截断；矩形窗旁瓣最高、阻带衰减最小（约 21 dB）。"
    },
    {
      "id": "Q-090",
      "kpId": "KP-23",
      "type": "blank",
      "originType": "original",
      "source": "原题 · 样卷1 二.6",
      "stem": "FIR 滤波器的设计方法有______、______和切比雪夫逼近法（用逗号分隔）。",
      "answer": "窗函数法, 频率采样法",
      "acceptVariants": [
        "窗函数法,频率采样法",
        "窗函数法, 频率采样法",
        "窗函数法，频率采样法",
        "窗函数法,频域抽样法",
        "窗函数法，频域抽样法"
      ],
      "analysis": "三大经典 FIR 设计法：窗函数法（时域）、频率采样法（频域）和等波纹切比雪夫逼近法。"
    },
    {
      "id": "Q-091",
      "kpId": "KP-23",
      "type": "judge",
      "originType": "original",
      "source": "原题 · 样卷3 三.5",
      "stem": "窗函数法设计 FIR 数字滤波器是一种频域设计方法。",
      "answer": "F",
      "analysis": "错误。窗函数法在时域截断 $h_d(n)$，是时域设计法；频率采样法才是频域设计法。"
    },
    {
      "id": "Q-092",
      "kpId": "KP-24",
      "type": "single",
      "originType": "original",
      "source": "原题 · chap7-2 T5",
      "stem": "对于 IIR 数字滤波器和 FIR 数字滤波器，下面说法错误的是（ ）。",
      "options": [
        "A. IIR 滤波器主要用于设计具有片段常数特性的选频滤波器",
        "B. FIR 滤波器可用于设计复杂形状幅频特性的滤波器",
        "C. IIR 滤波器的设计对于计算工具的要求更高",
        "D. FIR 滤波器的稳定性优于 IIR 滤波器"
      ],
      "answer": "C",
      "analysis": "IIR 可借模拟原型解析闭式查表设计，对计算工具要求低；FIR 复杂优化设计（如等波纹切比雪夫逼近）才更依赖计算工具，故 C 错误。"
    },
    {
      "id": "Q-093",
      "kpId": "KP-24",
      "type": "judge",
      "originType": "original",
      "source": "原题 · chap7-2 T4",
      "stem": "在相同的幅频特性指标下，FIR 滤波器的阶数远远低于 IIR 滤波器。",
      "answer": "F",
      "analysis": "错误。FIR 只有零点无反馈极点，相同指标下阶数远高于 IIR 滤波器。"
    },
    {
      "id": "Q-094",
      "kpId": "KP-24",
      "type": "single",
      "originType": "original",
      "source": "原题 · 样卷3 一.9",
      "stem": "关于数字滤波器设计，下面说法错误的是（ ）。",
      "options": [
        "A. IIR 数字滤波器可借助模拟滤波器的设计完成",
        "B. FIR 数字滤波器可实现严格的线性相位",
        "C. 在相同的设计指标下，IIR 滤波器的阶数要高于 FIR 滤波器",
        "D. IIR 数字滤波器主要用于设计具有片段常数特性的选频滤波器"
      ],
      "answer": "C",
      "analysis": "相同幅频指标下，IIR 因存在极点，所需阶数远低于 FIR 滤波器。"
    },
    {
      "id": "Q-095",
      "kpId": "KP-24",
      "type": "judge",
      "originType": "original",
      "source": "原题 · 样卷3 三.1",
      "stem": "滤波器的过渡带越宽，滤波特性越好。",
      "answer": "F",
      "analysis": "错误。过渡带越窄，通阻带切换越陡峭，选频特性越好。"
    },
    {
      "id": "Q-096",
      "kpId": "KP-24",
      "type": "judge",
      "originType": "original",
      "source": "原题 · 样卷3 三.6",
      "stem": "在相同的设计指标下，巴特沃斯滤波器的过渡带宽度小于切比雪夫滤波器。",
      "answer": "F",
      "analysis": "错误。同阶下巴特沃斯幅频最平坦但过渡带最宽，切比雪夫过渡带更窄。"
    }
  ],
  "mockExam": {
    "title": "《数字信号处理》期末全真仿真模拟卷（100分 · 全量 24 考点闭环版）",
    "durationMinutes": 120,
    "totalScore": 100,
    "rules": [
      "闭卷笔试，严禁携带计算器，无编程题，建议用时 120 分钟。",
      "脉冲响应不变法前端不乘采样周期 T，写到部分分式求和即止。",
      "偶对称 FIR（无论 N 奇/偶）统称第一类线性相位；大题仅答前 3 问，严禁多答第 4 问！",
      "IIR 设计简答严守课堂标准 6 步（8 分，第 2、6 步含公式各 2 分）；IIR 结构不考并联型。",
      "所有计算题均须写出必要推导过程与代入具体数值的终值，作图题须清晰标注刻度、流向与支路系数。"
    ],
    "sections": [
      {
        "sectionNo": "一",
        "title": "单项选择题（本大题共 10 小题，每小题 2 分，共 20 分）",
        "subtotalScore": 20,
        "questions": [
          {
            "qNo": 1,
            "kpId": "KP-01",
            "score": 2,
            "type": "single",
            "stem": "已知某离散时间系统的输入输出关系为 $y(n) = 2x(n-1) + 3$，则该系统是（ ）。",
            "options": [
              "A. 线性时变系统",
              "B. 非线性时变系统",
              "C. 线性时不变系统",
              "D. 非线性时不变系统"
            ],
            "answer": "D",
            "rubric": [
              "选对 D 得 2 分，错选不给分。"
            ],
            "analysis": "含常数偏置 +3，输入 $x(n)\\equiv 0$ 时输出 $y(n)=3\\neq 0$，不满足齐次性故非线性；输入右移 $n_0$ 得 $2x(n-n_0-1)+3=y(n-n_0)$ 故时不变。【避坑】加常数偏置破坏线性而非时不变性。",
            "diagramSpec": null
          },
          {
            "qNo": 2,
            "kpId": "KP-08",
            "score": 2,
            "type": "single",
            "stem": "对于周期为 $N$ 的离散时间周期序列 $\\tilde{x}(n)$，其离散傅里叶级数（DFS）系数 $\\tilde{X}(k)$ 的频域特征是（ ）。",
            "options": [
              "A. 连续且非周期",
              "B. 连续且以 $2\\pi$ 为周期",
              "C. 离散且有限长（非周期）",
              "D. 离散且以 $N$ 为周期"
            ],
            "answer": "D",
            "rubric": [
              "选对 D 得 2 分。"
            ],
            "analysis": "DFS 面向时域离散周期序列，其频域系数 $\\tilde{X}(k)$ 同样是离散且以 $N$ 为周期的序列（A 为 FT，B 为 DTFT，C 为 DFT）。【避坑】勿混淆 DFS（真周期 N）与 DFT（有限长隐含周期 N）。",
            "diagramSpec": null
          },
          {
            "qNo": 3,
            "kpId": "KP-12",
            "score": 2,
            "type": "single",
            "stem": "下列关于有限长序列 $x(n)$（长度 $N$）的 $N$ 点离散傅里叶变换（DFT）$X(k)$ 的叙述中，正确的是（ ）。",
            "options": [
              "A. $X(k)$ 是周期为 $N$ 的无限长离散周期序列",
              "B. $X(k)$ 是 $x(n)$ 的 DTFT $X(e^{j\\omega})$ 在区间 $[0, 2\\pi)$ 上的 $N$ 点等间隔采样，时域与频域均为离散有限长序列",
              "C. $X(k)$ 在频域是连续函数，在时域是离散序列",
              "D. $X(k)$ 是 $x(n)$ 的 Z 变换在实轴上的 $N$ 点等间隔采样"
            ],
            "answer": "B",
            "rubric": [
              "选对 B 得 2 分。"
            ],
            "analysis": "$X(k)=X(e^{j\\omega})\\big|_{\\omega=\\frac{2\\pi}{N}k}=X(z)\\big|_{z=e^{j\\frac{2\\pi}{N}k}}$（$0\\le k\\le N-1$），时频域均为离散有限长序列。【避坑】DFT 仅具隐含周期性 N，且在单位圆而非实轴上采样。",
            "diagramSpec": null
          },
          {
            "qNo": 4,
            "kpId": "KP-13",
            "score": 2,
            "type": "single",
            "stem": "用 DFT 对一段模拟信号进行频谱分析，采样频率 $f_s = 1000\\text{ Hz}$，有效采样点数 $N = 500$（对应记录时长 $T_p = 0.5\\text{ s}$）。若保持 $f_s$ 不变，在末尾补 500 个零使总长度变为 1000 点再做 DFT，则下列说法正确的是（ ）。",
            "options": [
              "A. 真实物理频率分辨率提高了一倍（从 $2\\text{ Hz}$ 细化为 $1\\text{ Hz}$）",
              "B. 频域谱线间隔减小为 $1\\text{ Hz}$，改善了栅栏效应，但真实物理频率分辨率仍由 $T_p$ 决定并未提高",
              "C. 采样频率所对应的奈奎斯特最高分析频率提高了一倍",
              "D. 末尾补零会引入严重的时域混叠失真"
            ],
            "answer": "B",
            "rubric": [
              "选对 B 得 2 分。"
            ],
            "analysis": "原真实记录时长 $T_p=0.5\\text{ s}$，物理频率分辨率 $\\Delta F=1/T_p=2\\text{ Hz}$；补零加密谱线间隔至 $1\\text{ Hz}$ 可改善栅栏效应，但未增加有效记录时长，不提高真实物理分辨率。",
            "diagramSpec": null
          },
          {
            "qNo": 5,
            "kpId": "KP-15",
            "score": 2,
            "type": "single",
            "stem": "在设计快速算法以进一步减少 DFT/FFT 运算量的措施中，下列哪一项不属于有效的降运算量方法？（ ）",
            "options": [
              "A. 利用旋转因子 $W_N^{nk}$ 的周期性、对称性与可约性，并将长序列分解为短序列",
              "B. 在前两级蝶形运算中避免与平凡旋转因子（如 $W_N^0=1,\\ W_N^{N/4}=-j$）的无效复数乘法",
              "C. 利用一般待分析输入序列 $x(n)$ 本身的对称性直接削减一半运算量",
              "D. 对实序列利用共轭对称性，用一次 $N$ 点复数 FFT 同时计算两个 $N$ 点实序列的 DFT"
            ],
            "answer": "C",
            "rubric": [
              "选对 C 得 2 分。"
            ],
            "analysis": "一般待测信号 $x(n)$ 本身不具对称性，不能作为通用降运算量方法；FFT 依靠的是旋转因子 $W_N^{nk}$ 的对称/周期/可约性及分治、实序列技巧等。【避坑】高危易错考点！",
            "diagramSpec": null
          },
          {
            "qNo": 6,
            "kpId": "KP-18",
            "score": 2,
            "type": "single",
            "stem": "下列关于 FIR 数字滤波器网络结构的说法中，错误的是（ ）。",
            "options": [
              "A. FIR 直接型（横截型）没有反馈支路，其系统极点全部位于原点 $z=0$，因此系统恒稳定",
              "B. 利用线性相位 FIR 单位脉冲响应 $h(n)$ 的对称性，可采用折叠型结构使乘法器数量减少约一半",
              "C. FIR 滤波器最常用的标准网络结构包括直接型、级联型、线性相位型和并联型",
              "D. 频率抽样型 FIR 结构由一个梳状滤波器与一组并联的一阶谐振器级联构成"
            ],
            "answer": "C",
            "rubric": [
              "选对 C 得 2 分。"
            ],
            "analysis": "并联型基于部分分式展开，属于 IIR 专有结构，FIR 不包括并联型，故 C 错误。",
            "diagramSpec": null
          },
          {
            "qNo": 7,
            "kpId": "KP-20",
            "score": 2,
            "type": "single",
            "stem": "关于采用脉冲响应不变法设计 IIR 数字滤波器，下列叙述中错误的是（ ）。",
            "options": [
              "A. 从 $s$ 平面到 $z$ 平面的映射关系 $z = e^{sT}$ 是多值映射，主要缺点是容易产生频谱混叠现象",
              "B. 数字频率与模拟频率之间保持线性关系 $\\omega = \\Omega T$，能较好地保持原模拟滤波器的线性相位特性",
              "C. 若模拟系统函数分解为 $H_a(s)=\\sum\\frac{A_k}{s-s_k}$，按本课程定义可直接映射为 $H(z)=\\sum\\frac{A_k}{1-e^{s_k T}z^{-1}}$",
              "D. 该方法无频谱混叠限制，同样非常适合直接设计数字高通和数字带阻滤波器"
            ],
            "answer": "D",
            "rubric": [
              "选对 D 得 2 分。"
            ],
            "analysis": "脉冲响应不变法存在频谱混叠，仅适用于带限低通、带通，不宜设计高通和带阻滤波器，故 D 错误。C 项严守本课程前端不乘 T 的权威口径。",
            "diagramSpec": null
          },
          {
            "qNo": 8,
            "kpId": "KP-21",
            "score": 2,
            "type": "single",
            "stem": "在 IIR 数字滤波器设计中，采用双线性变换法（$s = \\frac{2}{T}\\frac{1-z^{-1}}{1+z^{-1}}$）的最突出优点及其伴随的缺点分别是（ ）。",
            "options": [
              "A. 频率呈线性关系无畸变；但存在严重的频谱混叠",
              "B. 实现 $s$ 平面到 $z$ 平面的单值一一映射，彻底消除频谱混叠；但存在频率非线性畸变（需预畸变校正）",
              "C. 既能彻底消除频谱混叠，又能严格保持原模拟滤波器的线性相位",
              "D. 不需要预畸变校正，且仅适用于设计数字低通滤波器"
            ],
            "answer": "B",
            "rubric": [
              "选对 B 得 2 分。"
            ],
            "analysis": "双线性变换实现单值一一映射彻底消除频谱混叠，但引起频率非线性畸变 $\\omega=2\\arctan(\\Omega T/2)$，需预畸变校正且不保线性相位。",
            "diagramSpec": null
          },
          {
            "qNo": 9,
            "kpId": "KP-23",
            "score": 2,
            "type": "single",
            "stem": "采用窗函数法设计 FIR 数字滤波器时，若保持窗函数类型（如汉明窗）不变，仅增大窗长 $N$，则滤波器的幅频特性会发生怎样的变化？（ ）",
            "options": [
              "A. 过渡带变窄，且阻带最小衰减显著增大",
              "B. 过渡带变宽，阻带最小衰减减小",
              "C. 过渡带变窄，但通带与阻带内的最大波纹（阻带最小衰减）基本不变",
              "D. 过渡带宽度不变，吉布斯效应完全消除"
            ],
            "answer": "C",
            "rubric": [
              "选对 C 得 2 分。"
            ],
            "analysis": "增大窗长 N 仅使主瓣变窄从而使过渡带变窄；通阻带峰值波纹（阻带最小衰减）由窗型决定，基本不变。【避坑】改窗长控过渡带，换窗型控阻带衰减。",
            "diagramSpec": null
          },
          {
            "qNo": 10,
            "kpId": "KP-24",
            "score": 2,
            "type": "single",
            "stem": "关于 FIR 数字滤波器与 IIR 数字滤波器的性能比较，下列说法正确的是（ ）。",
            "options": [
              "A. 在相同的幅频技术指标要求下，IIR 滤波器的阶数通常远高于 FIR 滤波器",
              "B. FIR 滤波器易于实现严格的线性相位且恒稳定，而 IIR 滤波器通常为非线性相位且需保证全部极点在单位圆内才稳定",
              "C. FIR 滤波器可以充分利用成熟的模拟滤波器原型（如巴特沃斯、切比雪夫）直接通过双线性变换闭式设计",
              "D. IIR 滤波器因无反馈支路，对有限字长量化效应不敏感且不会产生极限环振荡"
            ],
            "answer": "B",
            "rubric": [
              "选对 B 得 2 分。"
            ],
            "analysis": "相同指标下 IIR 阶数远低于 FIR（A 错）；借模拟原型闭式设计的是 IIR（C 错）；无反馈无极限环振荡的是 FIR（D 错）；B 正确。",
            "diagramSpec": null
          }
        ]
      },
      {
        "sectionNo": "二",
        "title": "填空题（本大题共 5 小题，每小题 2 分，共 10 分）",
        "subtotalScore": 10,
        "questions": [
          {
            "qNo": 1,
            "kpId": "KP-03",
            "score": 2,
            "type": "blank",
            "options": null,
            "stem": "已知某因果 LTI 系统的差分方程为 $y(n) + 0.5y(n-1) - 0.25y(n-2) = 4x(n) - x(n-1)$，若输入序列为 $x(n) = u(n)$，利用递推法求得该系统的零状态响应在 $n = 1$ 时刻的值为 $y_{zs}(1) =$ ______。",
            "answer": "1",
            "acceptVariants": [
              "1",
              "1.0",
              "1.00",
              "+1"
            ],
            "rubric": [
              "填 1 或 1.0 得 2 分（实考仅 1 空）。"
            ],
            "analysis": "置初始状态 $y_{zs}(-1)=y_{zs}(-2)=0$，移项 $y_{zs}(n)=-0.5y_{zs}(n-1)+0.25y_{zs}(n-2)+4x(n)-x(n-1)$：$n=0$ 得 $y_{zs}(0)=4$；$n=1$ 得 $y_{zs}(1)=-0.5(4)+0+4-1=1$。【避坑】移项务必变号。",
            "diagramSpec": null
          },
          {
            "qNo": 2,
            "kpId": "KP-05",
            "score": 2,
            "type": "blank",
            "options": null,
            "stem": "已知某离散 LTI 系统的单位脉冲响应为 $h(n) = 2\\delta(n-1) - \\delta(n-3)$，当输入序列为 $x(n) = (0.4)^n u(n)$ 时，该系统的零状态响应 $y(n) =$ ______。",
            "answer": "2(0.4)^{n-1}u(n-1) - (0.4)^{n-3}u(n-3)",
            "acceptVariants": [
              "2(0.4)^{n-1}u(n-1)-(0.4)^{n-3}u(n-3)",
              "2(0.4)^(n-1)u(n-1)-(0.4)^(n-3)u(n-3)",
              "2(0.4)^(n-1)u(n-1) - (0.4)^(n-3)u(n-3)",
              "2*(0.4)^(n-1)u(n-1)-(0.4)^(n-3)u(n-3)",
              "2*(0.4)^(n-1)*u(n-1)-(0.4)^(n-3)*u(n-3)",
              "2*0.4^(n-1)u(n-1)-0.4^(n-3)u(n-3)",
              "2*0.4^(n-1)*u(n-1)-0.4^(n-3)*u(n-3)",
              "2(0.4)^(n-1)u(n-1)-1*(0.4)^(n-3)u(n-3)",
              "2(2/5)^(n-1)u(n-1)-(2/5)^(n-3)u(n-3)",
              "2(2/5)^{n-1}u(n-1)-(2/5)^{n-3}u(n-3)",
              "2\\cdot(0.4)^{n-1}u(n-1)-(0.4)^{n-3}u(n-3)"
            ],
            "rubric": [
              "完整写出两移位项且 u(n) 同步移位得 2 分，漏移 u(n) 扣 1 分。"
            ],
            "analysis": "利用 $x(n)*\\delta(n-n_0)=x(n-n_0)$ 与线性分配律：$y(n)=2x(n-1)-x(n-3)=2(0.4)^{n-1}u(n-1)-(0.4)^{n-3}u(n-3)$。【避坑】阶跃函数 $u(n)$ 必须同步移位！",
            "diagramSpec": null
          },
          {
            "qNo": 3,
            "kpId": "KP-09",
            "score": 2,
            "type": "blank",
            "options": null,
            "stem": "已知某因果离散系统的差分方程为 $y(n) = 0.6y(n-1) - 0.1y(n-2) + 2x(n) - 3x(n-1) + x(n-2)$，则该系统的系统函数 $H(z) =$ ______。",
            "answer": "\\frac{2 - 3z^{-1} + z^{-2}}{1 - 0.6z^{-1} + 0.1z^{-2}}",
            "acceptVariants": [
              "\\frac{2-3z^{-1}+z^{-2}}{1-0.6z^{-1}+0.1z^{-2}}",
              "(2-3z^{-1}+z^{-2})/(1-0.6z^{-1}+0.1z^{-2})",
              "(2 - 3z^{-1} + z^{-2})/(1 - 0.6z^{-1} + 0.1z^{-2})",
              "(2-3z^-1+z^-2)/(1-0.6z^-1+0.1z^-2)",
              "(2 - 3z^-1 + z^-2)/(1 - 0.6z^-1 + 0.1z^-2)",
              "(2-3z^(-1)+z^(-2))/(1-0.6z^(-1)+0.1z^(-2))",
              "(2 - 3z^(-1) + z^(-2))/(1 - 0.6z^(-1) + 0.1z^(-2))",
              "(2-3*z^-1+z^-2)/(1-0.6*z^-1+0.1*z^-2)",
              "(2-3*z^(-1)+z^(-2))/(1-0.6*z^(-1)+0.1*z^(-2))",
              "(2z^2-3z+1)/(z^2-0.6z+0.1)",
              "\\frac{2z^2-3z+1}{z^2-0.6z+0.1}",
              "\\frac{2z^2 - 3z + 1}{z^2 - 0.6z + 0.1}"
            ],
            "rubric": [
              "分子分母全对（右侧 y 项移至左侧变号）得 2 分。"
            ],
            "analysis": "全部输出项移至等号左侧并变号：$y(n)-0.6y(n-1)+0.1y(n-2)=2x(n)-3x(n-1)+x(n-2)$，取 Z 变换得 $H(z)=\\frac{2-3z^{-1}+z^{-2}}{1-0.6z^{-1}+0.1z^{-2}}$。",
            "diagramSpec": null
          },
          {
            "qNo": 4,
            "kpId": "KP-10",
            "score": 2,
            "type": "blank",
            "options": null,
            "stem": "已知某因果稳定系统的系统函数为 $H(z) = \\frac{3 - 1.5z^{-1}}{1 - 0.7z^{-1} + 0.12z^{-2}}$，则该系统的频率特性 $H(e^{j\\omega}) =$ ______。",
            "answer": "\\frac{3 - 1.5e^{-j\\omega}}{1 - 0.7e^{-j\\omega} + 0.12e^{-j2\\omega}}",
            "acceptVariants": [
              "\\frac{3-1.5e^{-j\\omega}}{1-0.7e^{-j\\omega}+0.12e^{-j2\\omega}}",
              "\\frac{3-1.5e^{-j\\omega}}{1-0.7e^{-j\\omega}+0.12e^{-2j\\omega}}",
              "\\frac{3 - 1.5e^{-j\\omega}}{1 - 0.7e^{-j\\omega} + 0.12e^{-2j\\omega}}",
              "(3-1.5e^{-j\\omega})/(1-0.7e^{-j\\omega}+0.12e^{-j2\\omega})",
              "(3-1.5e^{-j\\omega})/(1-0.7e^{-j\\omega}+0.12e^{-2j\\omega})",
              "(3-1.5e^-jw)/(1-0.7e^-jw+0.12e^-j2w)",
              "(3-1.5e^-jw)/(1-0.7e^-jw+0.12e^-2jw)",
              "(3 - 1.5e^-jw)/(1 - 0.7e^-jw + 0.12e^-j2w)",
              "(3 - 1.5e^-jw)/(1 - 0.7e^-jw + 0.12e^-2jw)",
              "(3-1.5e^(-jw))/(1-0.7e^(-jw)+0.12e^(-j2w))",
              "(3-1.5e^(-jw))/(1-0.7e^(-jw)+0.12e^(-2jw))",
              "(3-1.5e^{-jw})/(1-0.7e^{-jw}+0.12e^{-j2w})",
              "(3-1.5e^{-jw})/(1-0.7e^{-jw}+0.12e^{-2jw})",
              "(3-1.5e^-jω)/(1-0.7e^-jω+0.12e^-j2ω)",
              "(3-1.5e^-jω)/(1-0.7e^-jω+0.12e^-2jω)",
              "(3-1.5e^(-jω))/(1-0.7e^(-jω)+0.12e^(-j2ω))",
              "(3-1.5e^(-jω))/(1-0.7e^(-jω)+0.12e^(-2jω))",
              "(3-1.5*e^(-jw))/(1-0.7*e^(-jw)+0.12*e^(-2jw))",
              "(3-1.5*e^(-jw))/(1-0.7*e^(-jw)+0.12*e^(-j2w))"
            ],
            "rubric": [
              "正确按 z^{-k} -> e^{-jkω} 替换得 2 分，漏负号或漏 j 扣分。"
            ],
            "analysis": "系统因果稳定（极点 0.3, 0.4 在单位圆内，ROC 含单位圆），直接令 $z=e^{j\\omega}$ 得 $H(e^{j\\omega})=\\frac{3-1.5e^{-j\\omega}}{1-0.7e^{-j\\omega}+0.12e^{-j2\\omega}}$。",
            "diagramSpec": null
          },
          {
            "qNo": 5,
            "kpId": "KP-17",
            "score": 2,
            "type": "blank",
            "options": null,
            "stem": "已知某 4 阶 FIR 数字滤波器的直接型（横截型）网络结构如下图所示（上行依次串联 4 个 $z^{-1}$，对应节点 $0,1,2,4$ 引出增益支路，注意经过第 3 个 $z^{-1}$ 后无向下支路），则单位脉冲响应集合 $h(n) =$ ______。",
            "answer": "\\{\\underline{2},\\ -1.5,\\ 4,\\ 0,\\ -0.5\\}",
            "acceptVariants": [
              "\\{\\underline{2}, -1.5, 4, 0, -0.5\\}",
              "\\{\\underline{2},-1.5,4,0,-0.5\\}",
              "{2, -1.5, 4, 0, -0.5}",
              "{2,-1.5,4,0,-0.5}",
              "2, -1.5, 4, 0, -0.5",
              "2,-1.5,4,0,-0.5",
              "{2, -3/2, 4, 0, -1/2}",
              "{2,-3/2,4,0,-1/2}",
              "[2, -1.5, 4, 0, -0.5]",
              "[2,-1.5,4,0,-0.5]"
            ],
            "rubric": [
              "5 个系数全对含补 0 且标明 n=0 下划线得 2 分；漏填 0 扣 1 分。"
            ],
            "analysis": "按经过 $z^{-1}$ 个数 $0,1,2,3,4$ 读取增益得 $h(0)=2, h(1)=-1.5, h(2)=4, h(3)=0, h(4)=-0.5$，即 $\\{\\underline{2},-1.5,4,0,-0.5\\}$。【避坑】无支路节点必补 0！",
            "diagramSpec": {
              "type": "signal_flow_fir",
              "title": "仿真卷二.5：4 阶 FIR 直接型结构（第 3 级无支路）",
              "params": {
                "h": [
                  2,
                  -1.5,
                  4,
                  0,
                  -0.5
                ]
              }
            }
          }
        ]
      },
      {
        "sectionNo": "三",
        "title": "判断题（本大题共 6 小题，每小题 1 分，共 6 分）",
        "subtotalScore": 6,
        "questions": [
          {
            "qNo": 1,
            "kpId": "KP-04",
            "score": 1,
            "type": "judge",
            "options": [
              "正确",
              "错误"
            ],
            "stem": "序列 $x(n) = 3\\cos(2n + \\frac{\\pi}{4})$ 是以 $\\pi$ 为周期的周期序列。",
            "answer": "错误",
            "rubric": [
              "判错得 1 分。"
            ],
            "analysis": "$\\omega_0=2$，$\\frac{\\omega_0}{2\\pi}=\\frac{1}{\\pi}$ 为无理数，不存在正整数周期，故为非周期序列。",
            "diagramSpec": null
          },
          {
            "qNo": 2,
            "kpId": "KP-04",
            "score": 1,
            "type": "judge",
            "options": [
              "正确",
              "错误"
            ],
            "stem": "序列 $x(n) = 2\\sin(\\frac{5\\pi}{6}n)$ 是周期序列，且其最小正周期为 $N = 12$。",
            "answer": "正确",
            "rubric": [
              "判对得 1 分。"
            ],
            "analysis": "$\\frac{\\omega_0}{2\\pi}=\\frac{5\\pi/6}{2\\pi}=\\frac{5}{12}$ 为既约分数，故周期且最小正周期 $N=12$。",
            "diagramSpec": null
          },
          {
            "qNo": 3,
            "kpId": "KP-11",
            "score": 1,
            "type": "judge",
            "options": [
              "正确",
              "错误"
            ],
            "stem": "因果离散 LTI 系统稳定的充分必要条件是其系统函数 $H(z)$ 的全部极点都严格位于单位圆以内，而与零点位置无关。",
            "answer": "正确",
            "rubric": [
              "判对得 1 分。"
            ],
            "analysis": "因果（ROC 圆外）且稳定（ROC 含单位圆）充要条件是全部极点严格满足 $|p_i|<1$，零点不影响稳定性。",
            "diagramSpec": null
          },
          {
            "qNo": 4,
            "kpId": "KP-11",
            "score": 1,
            "type": "judge",
            "options": [
              "正确",
              "错误"
            ],
            "stem": "只要系统函数 $H(z)$ 存在位于单位圆外（$|p_i| > 1$）的极点，该系统就一定是不稳定的。",
            "answer": "错误",
            "rubric": [
              "判错得 1 分。"
            ],
            "analysis": "非因果系统（左边或双边序列）即使存在 $|p_i|>1$ 极点，只要其 ROC 包含单位圆 $|z|=1$，系统依然稳定。",
            "diagramSpec": null
          },
          {
            "qNo": 5,
            "kpId": "KP-14",
            "score": 1,
            "type": "judge",
            "options": [
              "正确",
              "错误"
            ],
            "stem": "基-2 按时间抽取（DIT）FFT 算法采用原位计算结构，输入端按码位倒置顺序排列，输出端按自然顺序排列。",
            "answer": "正确",
            "rubric": [
              "判对得 1 分。"
            ],
            "analysis": "基-2 DIT-FFT 支持原位（同址）计算，输入码位倒置、输出自然顺序（DIF 相反）。",
            "diagramSpec": null
          },
          {
            "qNo": 6,
            "kpId": "KP-23",
            "score": 1,
            "type": "judge",
            "options": [
              "正确",
              "错误"
            ],
            "stem": "窗函数设计法是在频域直接对理想频率响应进行等间隔采样来设计 FIR 数字滤波器的方法。",
            "answer": "错误",
            "rubric": [
              "判错得 1 分。"
            ],
            "analysis": "窗函数法是在时域截断 $h_d(n)$，属时域设计法；在频域等间隔采样的是频率抽样法。",
            "diagramSpec": null
          }
        ]
      },
      {
        "sectionNo": "四",
        "title": "计算与作图题（10 分）",
        "subtotalScore": 10,
        "questions": [
          {
            "qNo": 1,
            "kpId": "KP-02",
            "score": 10,
            "type": "problem",
            "options": null,
            "stem": "已知两个离散时间序列 $x_1(n) = R_3(n - 1)$，$x_2(n) = \\{\\underline{1},\\ 3,\\ 2,\\ 1,\\ 2\\}$（下划线标 $n=0$）。(1) 用图解法或表格法计算线性卷积 $y_l(n)=x_1(n)*x_2(n)$ 并画出离散波形图（5 分）；(2) 计算 6 点循环卷积 $y_c(n)=x_1(n)\\circledast_6 x_2(n)$ 并画出离散波形图（5 分）。",
            "answer": "(1) $y_l(n)=\\{\\underline{0},\\ 1,\\ 4,\\ 6,\\ 6,\\ 5,\\ 3,\\ 2\\}\\ (n=0\\sim 7)$；(2) $y_c(n)=\\{\\underline{3},\\ 3,\\ 4,\\ 6,\\ 6,\\ 5\\}\\ (n=0\\sim 5)$（两问均须附火柴杆波形图）。",
            "rubric": [
              "第(1)问：展开序列并标明移位起点（1 分）+ 线性卷积逐点计算全对（2 分）+ 规范画 y_l(n) 波形图（2 分）",
              "第(2)问：补零至 L=6 并用矩阵法或混叠法算对 y_c(n)（3 分）+ 规范画 y_c(n) 波形图（2 分）"
            ],
            "analysis": "Step 1：$x_1(n)=\\{\\underline{0},1,1,1\\}$（$n=1,2,3$ 非零），$x_2(n)=\\{\\underline{1},3,2,1,2\\}$（$n=0\\sim 4$ 非零）。Step 2：$y_l(n)=x_2(n-1)+x_2(n-2)+x_2(n-3)$，逐点算得 $y_l(0..7)=[0,1,4,6,6,5,3,2]$。Step 3：6 点循环卷积可用循环矩阵（第 1 行 $[0,0,0,1,1,1]$ 右乘 $[1,3,2,1,2,0]^T$），或将 $y_l(6)=3,\\ y_l(7)=2$ 折回叠到 $n=0,1$ 得 $y_c(0..5)=[3,3,4,6,6,5]$。【避坑】漏画波形图必扣 4 分！",
            "diagramSpec": {
              "type": "stem_plot",
              "title": "仿真卷第四题参考波形：y_l(n) 与 6 点 y_c(n)",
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
                        1
                      ],
                      [
                        2,
                        4
                      ],
                      [
                        3,
                        6
                      ],
                      [
                        4,
                        6
                      ],
                      [
                        5,
                        5
                      ],
                      [
                        6,
                        3
                      ],
                      [
                        7,
                        2
                      ]
                    ]
                  },
                  {
                    "name": "y_c(n) 6点循环卷积",
                    "points": [
                      [
                        0,
                        3
                      ],
                      [
                        1,
                        3
                      ],
                      [
                        2,
                        4
                      ],
                      [
                        3,
                        6
                      ],
                      [
                        4,
                        6
                      ],
                      [
                        5,
                        5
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
        "sectionNo": "五",
        "title": "计算题（8 分）",
        "subtotalScore": 8,
        "questions": [
          {
            "qNo": 1,
            "kpId": "KP-06",
            "score": 8,
            "type": "problem",
            "options": null,
            "stem": "已知有限长离散序列 $x(n) = R_5(n)$，请分别求该序列的：(1) DTFT $X(e^{j\\omega})$（2 分）；(2) Z 变换 $X(z)$ 及收敛域 ROC（3 分）；(3) $N = 10$ 点 DFT 表达式 $X(k)$（3 分）。",
            "answer": "(1) $X(e^{j\\omega})=\\frac{1-e^{-j5\\omega}}{1-e^{-j\\omega}}=e^{-j2\\omega}\\frac{\\sin(2.5\\omega)}{\\sin(0.5\\omega)}$；(2) $X(z)=\\frac{1-z^{-5}}{1-z^{-1}}\\ (|z|>0)$；(3) $X(k)=e^{-j\\frac{2\\pi}{5}k}\\frac{\\sin(\\frac{\\pi}{2}k)}{\\sin(\\frac{\\pi}{10}k)},\\ k=0,1,2,\\dots,9$（$X(0)=5$）。",
            "rubric": [
              "第(1)问：DTFT 定义及等比/正弦比闭式正确（2 分）",
              "第(2)问：Z 变换表达式正确（2 分）+ 明确写出收敛域 |z|>0（1 分，漏写必扣）",
              "第(3)问：代入具体 N=10 写出 DFT 表达式（2 分）+ 写出具体 k=0,1,...,9 范围（1 分，留字母 N 必扣）"
            ],
            "analysis": "(1) $\\sum_{n=0}^{4}e^{-j\\omega n}=\\frac{1-e^{-j5\\omega}}{1-e^{-j\\omega}}=e^{-j2\\omega}\\frac{\\sin(2.5\\omega)}{\\sin(0.5\\omega)}$（$\\omega=2m\\pi$ 时为 5）；(2) 有限长右边因果序列 ROC 为 $|z|>0$；(3) 令 $\\omega=\\frac{2\\pi}{10}k=\\frac{\\pi}{5}k$，必须显式写出 $k=0,1,\\dots,9$。【避坑】必查 ROC 与具体 $k$ 范围。",
            "diagramSpec": null
          }
        ]
      },
      {
        "sectionNo": "六",
        "title": "计算题（10 分）",
        "subtotalScore": 10,
        "questions": [
          {
            "qNo": 1,
            "kpId": "KP-07",
            "score": 10,
            "type": "problem",
            "options": null,
            "stem": "已知某因果 LTI 系统的差分方程为 $y(n) - \\frac{3}{4}y(n-1) + \\frac{1}{8}y(n-2) = 3x(n)$。当输入为单位阶跃序列 $x(n) = u(n)$ 时，请用 Z 变换法求该系统的零状态响应 $y_{zs}(n)$。",
            "answer": "$y_{zs}(n)=\\left[8 - 6\\left(\\frac{1}{2}\\right)^n + \\left(\\frac{1}{4}\\right)^n\\right]u(n)$",
            "rubric": [
              "零初始条件取 Z 变换、代入 X(z)=1/(1-z^-1) 并分解分母求极点 1, 1/2, 1/4（4 分）",
              "部分分式展开（A=8, B=-6, C=1）或留数法正确求逆 Z 变换（5 分）",
              "正确写出最终式且保留因果标识 u(n)（1 分，漏写 u(n) 扣 1 分）"
            ],
            "analysis": "零状态直接取 Z 变换：$Y_{zs}(z)=\\frac{3}{(1-z^{-1})(1-\\frac{1}{2}z^{-1})(1-\\frac{1}{4}z^{-1})}$（$|z|>1$）。部分分式展开令 $z^{-1}=1,2,4$ 依次得 $A=8, B=-6, C=1$（留数法构造 $\\frac{3z^{n+2}}{(z-1)(z-0.5)(z-0.25)}$ 同样得 $8-6(0.5)^n+(0.25)^n$）。校验：$n=0$ 得 $3$，$n=1$ 得 $5.25=\\frac{3}{4}(3)+3$。【避坑】不考零输入，勿写初始项，必写 $u(n)$。",
            "diagramSpec": {
              "type": "pole_zero",
              "title": "仿真卷第六题 Y_zs(z) 极零分布与 ROC（|z| > 1）",
              "params": {
                "poles": [
                  [
                    1,
                    0
                  ],
                  [
                    0.5,
                    0
                  ],
                  [
                    0.25,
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
                  ],
                  [
                    0,
                    0
                  ]
                ],
                "roc": {
                  "type": "outside",
                  "rMin": 1,
                  "rMax": null
                }
              }
            }
          }
        ]
      },
      {
        "sectionNo": "七",
        "title": "计算题（10 分）",
        "subtotalScore": 10,
        "questions": [
          {
            "qNo": 1,
            "kpId": "KP-14",
            "score": 10,
            "type": "problem",
            "options": null,
            "stem": "对有限长序列 $x(n)$ 计算 $N = 64$ 点的 DFT 变换 $X(k)$（要求代入具体数值算出最终结果）：(1) 直接计算 DFT 的复数乘法次数和复数加法次数（4 分）；(2) 基-2 FFT 的复数乘法次数和复数加法次数（4 分）；(3) 基-2 FFT 蝶形运算级数及不同旋转因子总数（2 分）。",
            "answer": "(1) 直接复乘 4096 次、直接复加 4032 次；(2) 基-2 FFT 复乘 192 次、复加 384 次；(3) 6 级蝶形运算，32 个不同旋转因子。",
            "rubric": [
              "直接 DFT 复乘 N^2=4096（2 分：公式 1 分+数值 1 分）",
              "直接 DFT 复加 N(N-1)=4032（2 分：公式 1 分+数值 1 分）",
              "基-2 FFT 复乘 (N/2)log2(N)=192（2 分：公式 1 分+数值 1 分）",
              "基-2 FFT 复加 Nlog2(N)=384（2 分：公式 1 分+数值 1 分）",
              "蝶形级数 M=6 级（1 分）+ 旋转因子数 N/2=32 个（1 分）"
            ],
            "analysis": "$N=64=2^6\\implies M=6$。直接复乘 $64^2=4096$，直接复加 $64\\times 63=4096-64=4032$；FFT 复乘 $32\\times 6=192$，FFT 复加 $64\\times 6=384$；6 级蝶形，32 个不同旋转因子（$W_{64}^0\\sim W_{64}^{31}$）。【避坑】禁计算器，严禁只写含 N 通式！",
            "diagramSpec": null
          }
        ]
      },
      {
        "sectionNo": "八",
        "title": "读图与作图题（8 分）",
        "subtotalScore": 8,
        "questions": [
          {
            "qNo": 1,
            "kpId": "KP-16",
            "score": 8,
            "type": "problem",
            "options": null,
            "stem": "已知某 2 阶 IIR 数字滤波器的直接 II 型（典范型）信号流图如下（中间串联 2 个 $z^{-1}$，左侧反馈增益自上而下为 `+0.7`、`-0.1`，右侧前馈增益自上而下为 `2`、`-3`、`-2`）：(1) 根据直接型网络结构写出系统函数 $H(z)$（3 分）；(2) 将 $H(z)$ 分解为两个一阶子系统的级联形式，并画出级联型网络结构图（5 分）。",
            "answer": "(1) $H(z)=\\frac{2 - 3z^{-1} - 2z^{-2}}{1 - 0.7z^{-1} + 0.1z^{-2}}$；(2) $H(z)=\\frac{2+z^{-1}}{1-0.5z^{-1}}\\cdot\\frac{1-2z^{-1}}{1-0.2z^{-1}}$（串联两一阶直接 II 型节：第 1 节左反馈 `+0.5`、右前馈 `2, +1`；第 2 节左反馈 `+0.2`、右前馈 `1, -2`）。",
            "rubric": [
              "第(1)问：分子前馈原号 2-3z^-1-2z^-2（1.5 分）+ 分母反馈变号 1-0.7z^-1+0.1z^-2（1.5 分）",
              "第(2)问：正确实系数因式分解（2 分）+ 两一阶直接 II 型节串联图及反馈二次变号全部正确（3 分）"
            ],
            "analysis": "直接型读入分母时反馈 `+0.7, -0.1` 首次变号得 $1-0.7z^{-1}+0.1z^{-2}$；分解为 $(2+z^{-1})(1-2z^{-1})/[(1-0.5z^{-1})(1-0.2z^{-1})]$；画级联型时分母 `-0.5, -0.2` 二次变号画回反馈支路 `+0.5, +0.2`。【避坑】牢记两次变号；不考并联型！",
            "diagramSpec": {
              "type": "signal_flow_iir",
              "title": "仿真卷第八题题干：2 阶 IIR 直接 II 型信号流图",
              "params": {
                "form": "direct2",
                "sections": [
                  {
                    "b": [
                      2,
                      -3,
                      -2
                    ],
                    "a": [
                      1,
                      -0.7,
                      0.1
                    ]
                  }
                ]
              }
            }
          }
        ]
      },
      {
        "sectionNo": "九",
        "title": "简答题（8 分）",
        "subtotalScore": 8,
        "questions": [
          {
            "qNo": 1,
            "kpId": "KP-19",
            "score": 8,
            "type": "short_answer",
            "options": null,
            "stem": "请简述利用模拟滤波器的设计方法和双线性变换法，设计数字高通滤波器的详细步骤（要求写出关键转换公式）。",
            "answer": "1. 确定数字高通滤波器技术指标（$\\omega_p,\\omega_s,\\alpha_p,\\alpha_s$）；2. 转换为模拟高通技术指标，预畸变公式 $\\Omega=\\frac{2}{T}\\tan(\\frac{\\omega}{2})$；3. 模拟高通指标转换为模拟归一化低通技术指标；4. 设计模拟归一化低通滤波器 $G(p)$；5. 将 $G(p)$ 频率变换为模拟高通滤波器 $H_a(s)$；6. 用双线性变换法转换成数字高通滤波器 $H(z)=H_a(s)\\big|_{s=\\frac{2}{T}\\frac{1-z^{-1}}{1+z^{-1}}}$。",
            "rubric": [
              "第 1、3、4、5 步文字主干各 1 分（共 4 分）",
              "第 2 步数字→模拟高通指标转换 + 必写公式 Ω=(2/T)tan(ω/2)（2 分，缺公式扣 1 分）",
              "第 6 步模拟→数字高通变换 + 必写双线性代换式 s=(2/T)(1-z^-1)/(1+z^-1)（2 分，缺公式扣 1 分）"
            ],
            "analysis": "严守课堂标准 6 步（8 分）作答，严禁照搬网上“先变数字低通再数字频带变换”等异构步骤！若考题改为脉冲响应不变法，第 2 步改写 $\\Omega=\\frac{\\omega}{T}$，第 6 步改写部分分式求和且前端严禁乘 T。",
            "diagramSpec": {
              "type": "sz_mapping",
              "title": "双线性变换 s 平面 → z 平面映射示意",
              "params": {
                "method": "BLT"
              }
            }
          }
        ]
      },
      {
        "sectionNo": "十",
        "title": "计算分析题（10 分）",
        "subtotalScore": 10,
        "questions": [
          {
            "qNo": 1,
            "kpId": "KP-22",
            "score": 10,
            "type": "problem",
            "options": null,
            "stem": "设某 FIR 数字滤波器的系统函数为 $H(z) = 0.5 + 1.5z^{-1} + 3z^{-2} + 3z^{-3} + 1.5z^{-4} + 0.5z^{-5}$。(1) 写出单位脉冲响应 $h(n)$（2 分）；(2) 判断是否具有线性相位并写明类型（2 分）；(3) 推导并求出幅度特性函数 $H_g(\\omega)$ 和相位特性函数 $\\theta(\\omega)$（6 分）。",
            "answer": "(1) $h(n)=\\{\\underline{0.5},\\ 1.5,\\ 3,\\ 3,\\ 1.5,\\ 0.5\\}$（$N=6$）；(2) 满足偶对称 $h(n)=h(5-n)$，具有【第一类】线性相位；(3) $H_g(\\omega)=\\cos(2.5\\omega)+3\\cos(1.5\\omega)+6\\cos(0.5\\omega)$，$\\theta(\\omega)=-2.5\\omega$。",
            "rubric": [
              "第(1)问：系数全对且标明 n=0 下划线（2 分，漏下划线扣 0.5 分）",
              "第(2)问：写出偶对称判据 h(n)=h(5-n)（1 分）+ 明确写“第一类线性相位”（1 分，勿误写第二类）",
              "第(3)问：z=e^{jω} 代换并提 e^{-j2.5ω}（2 分）+ 欧拉合并得 H_g(ω)（2 分）+ 代入具体 N=6 算得 θ(ω)=-2.5ω（2 分）"
            ],
            "analysis": "群延时 $\\tau=\\frac{6-1}{2}=2.5$，提 $e^{-j2.5\\omega}$ 得 $e^{-j2.5\\omega}[0.5(e^{j2.5\\omega}+e^{-j2.5\\omega})+1.5(e^{j1.5\\omega}+e^{-j1.5\\omega})+3(e^{j0.5\\omega}+e^{-j0.5\\omega})]=e^{-j2.5\\omega}[\\cos(2.5\\omega)+3\\cos(1.5\\omega)+6\\cos(0.5\\omega)]$。【四大红线】① 偶对称无论 N 奇偶一律称第一类；② 绝对禁答第 4 问幅度特点；③ 禁跳欧拉推导；④ θ(ω) 必写具体值 -2.5ω。",
            "diagramSpec": {
              "type": "stem_plot",
              "title": "仿真卷第十题：偶对称第一类线性相位 FIR h(n)（N=6）",
              "params": {
                "series": [
                  {
                    "name": "h(n) (N=6, τ=2.5)",
                    "points": [
                      [
                        0,
                        0.5
                      ],
                      [
                        1,
                        1.5
                      ],
                      [
                        2,
                        3
                      ],
                      [
                        3,
                        3
                      ],
                      [
                        4,
                        1.5
                      ],
                      [
                        5,
                        0.5
                      ]
                    ]
                  }
                ]
              }
            }
          }
        ]
      }
    ]
  }
};
})();
