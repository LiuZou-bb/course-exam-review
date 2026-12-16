// 由 hf_web/tools/sync_data.py 自动生成（Schema v1.0），请勿手工修改
(function () {
  window.HF_DATA = window.HF_DATA || {};
  window.HF_DATA.quizModules = window.HF_DATA.quizModules || {};
  window.HF_DATA.quizModules["quiz_ch6"] = {
  "schemaVersion": "1.0",
  "moduleId": "quiz_ch6",
  "chapterCode": "CH6",
  "chapter": "第6章",
  "status": "ready",
  "sourceFile": "第六章.html",
  "datasetVersion": "v1.0",
  "questionCount": 25,
  "imageCount": 3,
  "questions": [
    {
      "id": "Q-CH6-01",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 1,
      "type": "single",
      "stemText": "若AM调幅波允许占用的带宽为8kHz，则调制信号的最高频率不能超过（ ）。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "2kHz",
          "images": []
        },
        {
          "key": "B",
          "text": "4kHz",
          "images": []
        },
        {
          "key": "C",
          "text": "8kHz",
          "images": []
        },
        {
          "key": "D",
          "text": "16kHz",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "普通 AM 波频带宽度 $BW_{AM} = 2F_{\\max} \\le 8\\text{ kHz}$，故调制信号最高频率 $F_{\\max} \\le 4\\text{ kHz}$。",
      "mappedKP": "CH6-AM频带宽度",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "calc",
        "subLabel": "定量速算",
        "relatedKnowledge": "AM 带宽 $BW_{AM}=2F_{\\max}$，由 $2F_{\\max}=8\\text{ kHz}$ 除以 2 即得 $4\\text{ kHz}$。",
        "memoryHook": "AM带宽等于2倍最高调制频率，直接折半！"
      }
    },
    {
      "id": "Q-CH6-02",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 2,
      "type": "single",
      "stemText": "当调制信号为单频信号时，DSB信号的频谱为（ ）。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "上、下两个边频",
          "images": []
        },
        {
          "key": "B",
          "text": "载频和无数对边频",
          "images": []
        },
        {
          "key": "C",
          "text": "无数对边频",
          "images": []
        },
        {
          "key": "D",
          "text": "载频和上、下两个边频",
          "images": []
        }
      ],
      "answer": "A",
      "rawAnalysis": "",
      "verifiedAnalysis": "教材 P188：抑制载波双边带（DSB）信号去掉了载波分量，单音调制时频谱仅含上边频 $f_c+F$ 和下边频 $f_c-F$ 两个边频。",
      "mappedKP": "CH6-DSB频谱",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "AM=载频+上下边频；DSB=抑制载波，只剩上下两个边频；SSB=只留一个边频。",
        "memoryHook": "DSB抑制载波，单音只剩上下两个边频！"
      }
    },
    {
      "id": "Q-CH6-03",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 3,
      "type": "single",
      "stemText": "高电平调幅电路能产生（ ）信号。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "AM",
          "images": []
        },
        {
          "key": "B",
          "text": "DSB",
          "images": []
        },
        {
          "key": "C",
          "text": "SSB",
          "images": []
        },
        {
          "key": "D",
          "text": "A、B、C",
          "images": []
        }
      ],
      "answer": "A",
      "rawAnalysis": "",
      "verifiedAnalysis": "高电平调幅（集电极调幅、基极调幅）直接在丙类高频功率放大器中完成，只能产生普通 AM 信号。",
      "mappedKP": "CH6-高电平调幅",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "高电平调幅利用丙类功放包络随供电/偏置变化，仅能产生普通 AM；低电平调幅可产生 AM/DSB/SSB。",
        "memoryHook": "高电平只能产AM，低电平三种全能产！"
      }
    },
    {
      "id": "Q-CH6-04",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 4,
      "type": "single",
      "stemText": "低电平调幅电路能产生（ ）信号。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "AM",
          "images": []
        },
        {
          "key": "B",
          "text": "DSB",
          "images": []
        },
        {
          "key": "C",
          "text": "SSB",
          "images": []
        },
        {
          "key": "D",
          "text": "A、B、C",
          "images": []
        }
      ],
      "answer": "D",
      "rawAnalysis": "",
      "verifiedAnalysis": "低电平调幅（如模拟乘法器、平衡调幅器配合滤波器）既可产生 AM，也可产生 DSB 和 SSB 信号。",
      "mappedKP": "CH6-低电平调幅",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "低电平调幅采用模拟乘法器/平衡调幅等线性乘积电路，灵活输出 AM、DSB、SSB 三种调幅波。",
        "memoryHook": "低电平最全能，AM/DSB/SSB 全拿下！"
      }
    },
    {
      "id": "Q-CH6-05",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 5,
      "type": "single",
      "stemText": "二极管平衡调幅器平衡的结果是（ ）。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "获得很窄的频谱",
          "images": []
        },
        {
          "key": "B",
          "text": "抑制一个边带",
          "images": []
        },
        {
          "key": "C",
          "text": "使载波振幅按调制信号规律变化",
          "images": []
        },
        {
          "key": "D",
          "text": "抵消载波",
          "images": []
        }
      ],
      "answer": "D",
      "rawAnalysis": "",
      "verifiedAnalysis": "平衡调幅器利用两路对称结构使输出端载波电流大小相等、方向相反，从而抵消载波，输出 DSB 信号。",
      "mappedKP": "CH6-平衡调幅器",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "平衡调幅器由两只对称调幅支路反相叠加，核心作用是抵消载波，得到抑制载波双边带 DSB。",
        "memoryHook": "看到“平衡调幅”，核心就是抵消载波！"
      }
    },
    {
      "id": "Q-CH6-06",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 6,
      "type": "single",
      "stemText": "大信号峰值包络检波器能解调（ ）信号。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "AM",
          "images": []
        },
        {
          "key": "B",
          "text": "DSB",
          "images": []
        },
        {
          "key": "C",
          "text": "SSB",
          "images": []
        },
        {
          "key": "D",
          "text": "B、C",
          "images": []
        }
      ],
      "answer": "A",
      "rawAnalysis": "",
      "verifiedAnalysis": "大信号峰值包络检波器跟踪高频波外包络变化，仅适用于包络不过零反相的普通 AM 信号（DSB/SSB 须用同步检波）。",
      "mappedKP": "CH6-包络检波适用对象",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "普通 AM 包络与调制信号同形，可用二极管包络检波；DSB/SSB 无载波或过零反相，必须同步检波。",
        "memoryHook": "包络检波只解AM，DSB/SSB必须同步检波！"
      }
    },
    {
      "id": "Q-CH6-07",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 7,
      "type": "single",
      "stemText": "检波的过程是（ ）。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "将载波从高频段搬移到低频段的频谱搬移过程",
          "images": []
        },
        {
          "key": "B",
          "text": "把边带信号从低频段搬移到高频段的频谱搬移过程",
          "images": []
        },
        {
          "key": "C",
          "text": "把边带信号不失真地从载波附近搬移到低频段的频谱搬移过程",
          "images": []
        },
        {
          "key": "D",
          "text": "属于非线性搬移过程",
          "images": []
        }
      ],
      "answer": "C",
      "rawAnalysis": "",
      "verifiedAnalysis": "检波（振幅解调）是调幅的逆过程，属于线性频谱搬移：把载波附近的边带信号不失真地搬回低频基带。",
      "mappedKP": "CH6-检波频谱搬移本质",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "调幅、检波、变频均属于线性频谱搬移（虽用非线性器件实现，但搬移后频谱结构不变）。检波将高频边带搬回低频。",
        "memoryHook": "检波是把高频边带线性搬回低频！"
      }
    },
    {
      "id": "Q-CH6-08",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 8,
      "type": "single",
      "stemText": "在二极管峰值包络检波器中，若它的交、直流负载电阻相差越大，则（ ）。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "越不容易出现惰性失真",
          "images": []
        },
        {
          "key": "B",
          "text": "越容易出现惰性失真",
          "images": []
        },
        {
          "key": "C",
          "text": "越不容易出现底部切割失真",
          "images": []
        },
        {
          "key": "D",
          "text": "越容易出现底部切割失真",
          "images": []
        }
      ],
      "answer": "D",
      "rawAnalysis": "",
      "verifiedAnalysis": "不产生底部切割失真的条件为 $m_a \\le R_\\Omega / R_L$。交、直流负载 $R_\\Omega$ 与 $R_L$ 相差越大（$R_\\Omega/R_L$ 越小），越容易产生底部切割失真。",
      "mappedKP": "CH6-底部切割失真",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "底部切割失真源于交流负载 $R_\\Omega < R_L$，临界条件 $m_a \\le R_\\Omega / R_L$；二者差越大越易割底。",
        "memoryHook": "交直流负载差越大，越容易底部切割（割底）！"
      }
    },
    {
      "id": "Q-CH6-09",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 9,
      "type": "single",
      "stemText": "正常工作的二极管峰值包络检波器，若调制信号频率 $F$ 增大，则易产生（ ）。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "底部切割失真",
          "images": []
        },
        {
          "key": "B",
          "text": "惰性失真",
          "images": []
        },
        {
          "key": "C",
          "text": "A+B",
          "images": []
        },
        {
          "key": "D",
          "text": "不能确定其失真",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "不产生惰性失真的条件为 $R_L C_L \\le \\frac{\\sqrt{1-m_a^2}}{m_a \\Omega}$。调制频率 $F$（$\\Omega=2\\pi F$）增大时包络下降变陡，RC 放电跟不上，易产生惰性失真。",
      "mappedKP": "CH6-惰性失真",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "惰性失真（对角线切割失真）因 RC 放电太慢跟不上包络下降；$R_L C_L$ 越大、$m_a$ 越大或调制频率 $F$ 越高越易惰性失真。",
        "memoryHook": "频率F增大放电跟不上，选惰性失真！"
      }
    },
    {
      "id": "Q-CH6-10",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 10,
      "type": "single",
      "stemText": "同步检波器能解调（ ）信号。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "AM",
          "images": []
        },
        {
          "key": "B",
          "text": "DSB",
          "images": []
        },
        {
          "key": "C",
          "text": "SSB",
          "images": []
        },
        {
          "key": "D",
          "text": "A、B、C",
          "images": []
        }
      ],
      "answer": "D",
      "rawAnalysis": "",
      "verifiedAnalysis": "同步检波器借助与原载波同频同相的本地载波，能够无失真解调 AM、DSB、SSB 全部三种调幅信号。",
      "mappedKP": "CH6-同步检波适用对象",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "包络检波只能解 AM；同步检波万能，AM、DSB、SSB 都能解调。",
        "memoryHook": "同步检波全能选手，AM/DSB/SSB通吃！"
      }
    },
    {
      "id": "Q-CH6-11",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 11,
      "type": "single",
      "stemText": "同步检波器的同步是指（ ）。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "本地载波与调制信号同频、同相",
          "images": []
        },
        {
          "key": "B",
          "text": "本地载波与输入信号的载波同频",
          "images": []
        },
        {
          "key": "C",
          "text": "本地载波与输入信号的载波同频、同相",
          "images": []
        },
        {
          "key": "D",
          "text": "本地载波与输入信号的载波同相",
          "images": []
        }
      ],
      "answer": "C",
      "rawAnalysis": "",
      "verifiedAnalysis": "同步检波要求恢复出的本地参考载波必须与输入已调波的载波既同频又同相，否则解调幅度衰减甚至产生相位失真。",
      "mappedKP": "CH6-同步检波同步条件",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "同步检波的核心条件：本地参考载波与输入信号载波严格同频、同相（少一个都不行）。",
        "memoryHook": "同步=本地载波与输入载波同频且同相！"
      }
    },
    {
      "id": "Q-CH6-12",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 12,
      "type": "single",
      "stemText": "假设单频调制信号 $u_\\Omega(t)=U_{\\Omega m}\\cos\\Omega t$，载波信号 $u_c(t)=U_{cm}\\cos\\omega_c t$，且满足 $\\omega_c \\gg \\Omega$。下列关于调幅的表达式，正确的是（ ）。式中，$k_a$ 是由调制电路决定的比例系数。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "$U_{AM}(t) = U_{cm} + k_a u_\\Omega(t)$",
          "images": []
        },
        {
          "key": "B",
          "text": "$U_{AM}(t) = U_{cm} + k_a U_{\\Omega m}$",
          "images": []
        },
        {
          "key": "C",
          "text": "$U_{AM}(t) = U_{\\Omega m} + k_a u_c(t)$",
          "images": []
        },
        {
          "key": "D",
          "text": "$U_{AM}(t) = U_{\\Omega m} + k_a U_{cm}$",
          "images": []
        }
      ],
      "answer": "A",
      "rawAnalysis": "",
      "verifiedAnalysis": "教材 P185：普通调幅波的瞬时包络振幅 $U_{AM}(t)$ 是在载波振幅 $U_{cm}$ 基础上叠加随调制信号 $u_\\Omega(t)$ 线性变化的项，即 $U_{AM}(t)=U_{cm}+k_a u_\\Omega(t)$。",
      "mappedKP": "CH6-AM包络表达式",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "formula",
        "subLabel": "公式判别",
        "relatedKnowledge": "AM 瞬时包络 $U_{AM}(t)=U_{cm}+k_a u_\\Omega(t)$，含时间函数 $u_\\Omega(t)$ 而非恒定幅值 $U_{\\Omega m}$。",
        "memoryHook": "包络随调制信号变：Ucm + ka*uΩ(t)！"
      }
    },
    {
      "id": "Q-CH6-13",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 13,
      "type": "single",
      "stemText": "下列关于普通调幅波信号的描述，不正确的是（ ）。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "调幅波信号 $u_{AM}(t) = U_{cm}(1 + m_a\\cos\\omega_c t)\\cos\\Omega t$",
          "images": []
        },
        {
          "key": "B",
          "text": "调幅指数 $m_a < 1$",
          "images": []
        },
        {
          "key": "C",
          "text": "频带宽度 $BW_{AM} = 2F$",
          "images": []
        },
        {
          "key": "D",
          "text": "AM 调幅波的功率利用率很低。",
          "images": []
        }
      ],
      "answer": "A",
      "rawAnalysis": "",
      "verifiedAnalysis": "教材 P185 式(6.1.4)：正确普通 AM 表达式为 $u_{AM}(t) = U_{cm}(1 + m_a\\cos\\Omega t)\\cos\\omega_c t$；A 项把载波角频率 $\\omega_c$ 与调制角频率 $\\Omega$ 完全写反了！",
      "mappedKP": "CH6-AM标准表达式",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "formula",
        "subLabel": "公式判别",
        "relatedKnowledge": "括号里是低频调制 $\\cos\\Omega t$，括号外是高频载波 $\\cos\\omega_c t$，写反必错！",
        "memoryHook": "括号内低频Ω，括号外高频ωc，颠倒即错！"
      }
    },
    {
      "id": "Q-CH6-14",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 14,
      "type": "single",
      "stemText": "在普通调幅信号中，上、下边频分量的最大幅度不超过（ ）。式中，$U_{\\Omega m}$ 为调制信号振幅，$U_{cm}$ 为载波电压振幅，$m_a$ 为调幅指数。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "$U_{\\Omega m}$",
          "images": []
        },
        {
          "key": "B",
          "text": "$U_{cm}$",
          "images": []
        },
        {
          "key": "C",
          "text": "$\\frac{m_a U_{\\Omega m}}{2}$",
          "images": []
        },
        {
          "key": "D",
          "text": "$\\frac{m_a U_{cm}}{2}$",
          "images": []
        }
      ],
      "answer": "D",
      "rawAnalysis": "",
      "verifiedAnalysis": "展开 $u_{AM}(t)=U_{cm}\\cos\\omega_c t + \\frac{m_a U_{cm}}{2}\\cos(\\omega_c+\\Omega)t + \\frac{m_a U_{cm}}{2}\\cos(\\omega_c-\\Omega)t$，上、下边频幅值均为 $\\frac{m_a U_{cm}}{2}$（不发生过调幅时最大为 $U_{cm}/2$）。",
      "mappedKP": "CH6-AM边频幅值",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "formula",
        "subLabel": "公式判别",
        "relatedKnowledge": "单音 AM 展开后，上、下边频振幅均为 $\\frac{m_a U_{cm}}{2}$（积化和差出现 $1/2$ 且乘载波振幅 $U_{cm}$）。",
        "memoryHook": "上下边频幅值记住 ma*Ucm/2！"
      }
    },
    {
      "id": "Q-CH6-15",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 15,
      "type": "single",
      "stemText": "假设单频调制信号 $u_\\Omega(t)=U_{\\Omega m}\\cos\\Omega t$，载波信号 $u_c(t)=U_{cm}\\cos\\omega_c t$，且满足 $\\omega_c \\gg \\Omega$ 的条件下，下列关于调幅信号的表达式中，不正确的是（ ）。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "$u_{DSB}(t) = m_a U_{\\Omega m}\\cos\\Omega t\\cos\\omega_c t$",
          "images": []
        },
        {
          "key": "B",
          "text": "$u_{DSB}(t) = k_a U_{\\Omega m} U_{cm}\\cos\\Omega t\\cos\\omega_c t$",
          "images": []
        },
        {
          "key": "C",
          "text": "$u_{SSB}(t) = k_a U_{\\Omega m} U_{cm}\\cos(\\omega_c + \\Omega)t$",
          "images": []
        },
        {
          "key": "D",
          "text": "$u_{SSB}(t) = \\frac{k_a}{2} U_{\\Omega m} U_{cm}\\cos(\\omega_c - \\Omega)t$",
          "images": []
        }
      ],
      "answer": "A",
      "rawAnalysis": "",
      "verifiedAnalysis": "教材 P186–188：AM 去载波后的 DSB 项为 $m_a U_{cm}\\cos\\Omega t\\cos\\omega_c t$（或 $k_a U_{\\Omega m}U_{cm}\\cos\\Omega t\\cos\\omega_c t$），A 项误把 $U_{cm}$ 写成 $U_{\\Omega m}$ 导致物理量纲错误（注：精确由 B 积化和差拆出单边带时系数含 $\\frac{1}{2}$ 如 D，部分简化记法将 $\\frac{k_a}{2}$ 吸收为比例常数）。",
      "mappedKP": "CH6-DSB与SSB表达式",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "formula",
        "subLabel": "公式判别",
        "relatedKnowledge": "DSB 为 $k_a U_{\\Omega m} U_{cm}\\cos\\Omega t\\cos\\omega_c t$ 或 $m_a U_{cm}\\cos\\Omega t\\cos\\omega_c t$，绝不能写 $m_a U_{\\Omega m}$！",
        "memoryHook": "ma后必跟载波振幅Ucm，写成ma*UΩm必错！"
      }
    },
    {
      "id": "Q-CH6-16",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 16,
      "type": "single",
      "stemText": "关于大信号峰值包络检波器，下述不正确的是（ ）。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "$k_d = \\cos\\theta$，理想时 $k_d = 0$",
          "images": []
        },
        {
          "key": "B",
          "text": "$\\theta = \\sqrt[3]{\\frac{3\\pi r_d}{R_L}}$，希望 $R_L \\gg r_d$",
          "images": []
        },
        {
          "key": "C",
          "text": "$R_i \\approx \\frac{R_L}{2}$，希望 $R_i$ 越大越好",
          "images": []
        },
        {
          "key": "D",
          "text": "电容充、放电应在调制信号的峰值处",
          "images": []
        }
      ],
      "answer": "A",
      "rawAnalysis": "",
      "verifiedAnalysis": "教材 P211–212（口径 K3）：忽略死区电压 $U_{BZ}=0$ 时 $\\theta \\approx \\sqrt[3]{3\\pi r_d/R_L}$、$K_d=\\cos\\theta$。理想情况下 $r_d \\to 0 \\Rightarrow \\theta \\to 0 \\Rightarrow K_d = \\cos 0 = 1$（而非 $0$！），故 A 项明显错误。",
      "mappedKP": "CH6-包络检波传输系数K_d",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "formula",
        "subLabel": "公式判别",
        "relatedKnowledge": "包络检波 $K_d=\\cos\\theta$，理想无损时导通角 $\\theta=0$，$K_d=1$ 才最大（写 $K_d=0$ 直接排错）。",
        "memoryHook": "理想检波Kd=cos0°=1，写Kd=0必错！"
      }
    },
    {
      "id": "Q-CH6-17",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 17,
      "type": "single",
      "stemText": "在如图所示的二极管峰值包络检波器中，$b$ 点处的波形是（ ）。",
      "stemImages": [
        {
          "origSrc": "./第六章_files/62f8deb7628c12dca18f72017d726c51.png",
          "relPath": "第六章_files/62f8deb7628c12dca18f72017d726c51.png",
          "suggestedFileName": "ch6_17_stem_1.png",
          "sizeBytes": 161008,
          "assetPath": "assets/quiz_images/ch6/ch6_17_stem_1.png",
          "dataUri": ""
        }
      ],
      "options": [
        {
          "key": "A",
          "text": "高频普通调幅波（AM）：双向对称高频载波，包络按低频正弦变化",
          "images": []
        },
        {
          "key": "B",
          "text": "无直流偏置的低频正弦波（正负对称的平滑低频调制信号）",
          "images": []
        },
        {
          "key": "C",
          "text": "单向半波脉动高频波（仅保留正半周高频调幅脉冲，未滤除高频载波）",
          "images": []
        },
        {
          "key": "D",
          "text": "带正直流偏置的平滑低频正弦波（已滤除高频载波，但仍含直流分量）",
          "images": []
        }
      ],
      "answer": "D",
      "rawAnalysis": "",
      "verifiedAnalysis": "图中 $b$ 点位于二级高频滤波 $R_{L1}$–$C_{L2}$ 之后、隔直电容 $C_c$ 之前，高频载波已被滤除，但直流分量尚未隔除，故为带正直流偏置的平滑低频正弦波。",
      "mappedKP": "CH6-检波器各点波形",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "diagram",
        "subLabel": "识图看波",
        "relatedKnowledge": "看隔直电容 $C_c$ 位置：$b$ 点在 $C_c$ 之前=已滤高频但带直流偏置；$c$ 点在 $C_c$ 之后=去掉直流的纯正弦！",
        "memoryHook": "b点在隔直电容Cc前：平滑低频+直流偏置！"
      }
    },
    {
      "id": "Q-CH6-18",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 18,
      "type": "single",
      "stemText": "在如图所示的二极管峰值包络检波器中，$c$ 点处的波形是（ ）。",
      "stemImages": [
        {
          "origSrc": "./第六章_files/4e73dfc46b0621bd11b296579bebc70c.png",
          "relPath": "第六章_files/4e73dfc46b0621bd11b296579bebc70c.png",
          "suggestedFileName": "ch6_18_stem_1.png",
          "sizeBytes": 172771,
          "assetPath": "assets/quiz_images/ch6/ch6_18_stem_1.png",
          "dataUri": ""
        }
      ],
      "options": [
        {
          "key": "A",
          "text": "高频普通调幅波（AM）：双向对称高频载波，包络按低频正弦变化",
          "images": []
        },
        {
          "key": "B",
          "text": "无直流偏置的低频正弦波（正负对称的平滑低频调制信号）",
          "images": []
        },
        {
          "key": "C",
          "text": "单向半波脉动高频波（仅保留正半周高频调幅脉冲，未滤除高频载波）",
          "images": []
        },
        {
          "key": "D",
          "text": "带正直流偏置的平滑低频正弦波（已滤除高频载波，但仍含直流分量）",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "图中 $c$ 点位于隔直电容 $C_c$ 之后，直流分量被 $C_c$ 隔断，仅输出无直流偏置、正负对称的纯低频调制正弦波。",
      "mappedKP": "CH6-检波器各点波形",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "diagram",
        "subLabel": "识图看波",
        "relatedKnowledge": "$c$ 点经过隔直电容 $C_c$ 滤掉了直流分量，恢复为正负对称的纯低频正弦调制信号。",
        "memoryHook": "c点过了隔直电容Cc：纯正负对称低频正弦！"
      }
    },
    {
      "id": "Q-CH6-19",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 19,
      "type": "multi",
      "stemText": "在普通调幅信号中，调制的信息包含在（ ）。式中，$F$ 为调制信号频率，$f_c$ 为载波信号频率。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "$F$",
          "images": []
        },
        {
          "key": "B",
          "text": "$f_c$",
          "images": []
        },
        {
          "key": "C",
          "text": "$f_c + F$",
          "images": []
        },
        {
          "key": "D",
          "text": "$f_c - F$",
          "images": []
        }
      ],
      "answer": "CD",
      "rawAnalysis": "",
      "verifiedAnalysis": "普通 AM 波频谱由 $f_c$、$f_c+F$、$f_c-F$ 构成；载频 $f_c$ 不携带任何调制信息，调制信息完全包含在上边频 $f_c+F$ 与下边频 $f_c-F$ 中。",
      "mappedKP": "CH6-AM频谱与信息载体",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "AM 波载频 $f_c$ 不含信息（浪费功率），信息全在上、下边频 $f_c \\pm F$ 中，已调波不含原低频 $F$。",
        "memoryHook": "AM信息全在上下边频 fc+F 与 fc-F！"
      }
    },
    {
      "id": "Q-CH6-20",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 20,
      "type": "multi",
      "stemText": "有关高电平调幅电路的说法，正确的是（ ）。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "在丙类高频功放中实现",
          "images": []
        },
        {
          "key": "B",
          "text": "先调制再经丙类高频功放放大",
          "images": []
        },
        {
          "key": "C",
          "text": "调制与功放合二为一",
          "images": []
        },
        {
          "key": "D",
          "text": "先丙类高频功放放大后再调制",
          "images": []
        }
      ],
      "answer": "AC",
      "rawAnalysis": "",
      "verifiedAnalysis": "高电平调幅直接在发射机末级丙类高频功率放大器中完成，将调幅与高效率功率放大合二为一（注：普通 AM 波不能再经丙类功放放大，否则包络严重失真）。",
      "mappedKP": "CH6-高电平调幅特点",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "高电平调幅=在丙类功放里完成、调制与功放合二为一，因此效率高。",
        "memoryHook": "高电平调幅记住两句话：丙类实现+合二为一！"
      }
    },
    {
      "id": "Q-CH6-21",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 21,
      "type": "multi",
      "stemText": "产生SSB信号的方法通常有（ ）。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "采用中和法",
          "images": []
        },
        {
          "key": "B",
          "text": "采用滤波法",
          "images": []
        },
        {
          "key": "C",
          "text": "采用失配法",
          "images": []
        },
        {
          "key": "D",
          "text": "采用移相法",
          "images": []
        }
      ],
      "answer": "BD",
      "rawAnalysis": "",
      "verifiedAnalysis": "产生单边带（SSB）信号的经典方法是滤波法（先产 DSB 再用边带滤波器滤除一个边带）和移相法（利用正交移相抵消一个边带）；中和法与失配法是第 3 章放大器稳态措施。",
      "mappedKP": "CH6-SSB产生方法",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "SSB 产生两大经典法：滤波法、移相法（中和法/失配法属于第 3 章防自激）。",
        "memoryHook": "产SSB认准两个词：滤波法 + 移相法！"
      }
    },
    {
      "id": "Q-CH6-22",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 22,
      "type": "multi",
      "stemText": "有关高电平调幅电路的说法，正确的是（ ）。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "基极调幅电路中的 $u_c$ 和 $u_\\Omega$ 都加在基极上",
          "images": []
        },
        {
          "key": "B",
          "text": "集电极调幅电路中的 $u_c$ 和 $u_\\Omega$ 都加在集电极上",
          "images": []
        },
        {
          "key": "C",
          "text": "基极调幅是在过压区用 $u_\\Omega$ 控制 $V_{BB}$ 实现的",
          "images": []
        },
        {
          "key": "D",
          "text": "集电极调幅是在过压区用 $u_\\Omega$ 控制 $V_{CC}$ 实现的",
          "images": []
        }
      ],
      "answer": "AD",
      "rawAnalysis": "",
      "verifiedAnalysis": "高电平调幅关键对比：基极调幅在**欠压区**把 $u_c$ 和 $u_\\Omega$ 均加在基极控制 $V_{BB}$；集电极调幅在**过压区**把 $u_c$ 加在基极、$u_\\Omega$ 串入集电极控制 $V_{CC}$。",
      "mappedKP": "CH6-集电极与基极调幅对比",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "集电极调幅=过压区控 $V_{CC}$（$u_c$ 在基极、$u_\\Omega$ 在集电极）；基极调幅=欠压区控 $V_{BB}$（$u_c,u_\\Omega$ 都在基极）。",
        "memoryHook": "集电极过压控VCC，基极欠压双信号进基极！"
      }
    },
    {
      "id": "Q-CH6-23",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 23,
      "type": "multi",
      "stemText": "在二极管峰值包络检波器中，下列表达式中不正确的是（ ）。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "$R_L C_L \\le \\frac{\\sqrt{1-m_a^2}}{\\Omega}$",
          "images": []
        },
        {
          "key": "B",
          "text": "$R_L C_L \\le \\frac{\\sqrt{1-m_a^2}}{m_a \\Omega}$",
          "images": []
        },
        {
          "key": "C",
          "text": "$m_a \\le \\frac{R_\\Omega}{R_L}$",
          "images": []
        },
        {
          "key": "D",
          "text": "$m_a \\le \\frac{R_L}{R_\\Omega}$",
          "images": []
        }
      ],
      "answer": "AD",
      "rawAnalysis": "",
      "verifiedAnalysis": "两类不失真核心条件：① 不产生惰性失真：$R_L C_L \\le \\frac{\\sqrt{1-m_a^2}}{m_a \\Omega}$（A 漏了分母 $m_a$，错）；② 不产生底部切割失真：$m_a \\le \\frac{R_\\Omega}{R_L}$（D 分子分母颠倒，错）。",
      "mappedKP": "CH6-包络检波不失真条件",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "formula",
        "subLabel": "公式判别",
        "relatedKnowledge": "惰性失真分母必有 $m_a\\Omega$；割底失真必是交流/直流 $m_a \\le R_\\Omega / R_L$（$R_\\Omega \\le R_L$）。",
        "memoryHook": "惰性分母带maΩ，割底交除直(RΩ/RL)！"
      }
    },
    {
      "id": "Q-CH6-24",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 24,
      "type": "multi",
      "stemText": "在如图所示的二极管峰值包络检波电路中，假设 $R_2$ 的滑动端置中央，则下列表达式正确的是（ ）。",
      "stemImages": [
        {
          "origSrc": "./第六章_files/5727eca75e2bfe982071703a08e45fb1.png",
          "relPath": "第六章_files/5727eca75e2bfe982071703a08e45fb1.png",
          "suggestedFileName": "ch6_24_stem_1.png",
          "sizeBytes": 184826,
          "assetPath": "assets/quiz_images/ch6/ch6_24_stem_1.png",
          "dataUri": ""
        }
      ],
      "options": [
        {
          "key": "A",
          "text": "直流电阻 $R_L = R_1 + R_2$",
          "images": []
        },
        {
          "key": "B",
          "text": "交流电阻 $R_\\Omega = R_1 + R_2/2 + (R_2/2)\\parallel R_{i2}$",
          "images": []
        },
        {
          "key": "C",
          "text": "直流电阻 $R_L = R_1 + R_2/2$",
          "images": []
        },
        {
          "key": "D",
          "text": "交流电阻 $R_\\Omega = R_1 + R_2\\parallel R_{i2}$",
          "images": []
        }
      ],
      "answer": "AB",
      "rawAnalysis": "",
      "verifiedAnalysis": "直流通路 $C_c$ 开路，直流电流经 $R_1$ 和全部 $R_2$ 到地，故 $R_L = R_1 + R_2$（A 对）；低频交流通路 $C_c$ 短路，电位器下半段 $R_2/2$ 与 $R_{i2}$ 并联后再与上半段 $R_2/2$ 和 $R_1$ 串联，故 $R_\\Omega = R_1 + R_2/2 + (R_2/2)\\parallel R_{i2}$（B 对）。",
      "mappedKP": "CH6-检波器交直流负载电阻",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "diagram",
        "subLabel": "识图看波",
        "relatedKnowledge": "直流看隔直电容 $C_c$ 开路（$R_1+R_2$）；交流看 $C_c$ 短路，中点把 $R_2$ 分两半，下半段并 $R_{i2}$！",
        "memoryHook": "直流全串R1+R2，交流中点分两半下半并Ri2！"
      }
    },
    {
      "id": "Q-CH6-25",
      "chapter": "第6章",
      "chapterCode": "CH6",
      "sourceFile": "第六章.html",
      "sourceIndex": 25,
      "type": "multi",
      "stemText": "从同步检波器的组成看，除了载波恢复电路外，（ ）。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "相乘型同步检波器是由乘法器、低通滤波器组成",
          "images": []
        },
        {
          "key": "B",
          "text": "相乘型同步检波器是由乘法器、包络检波器组成",
          "images": []
        },
        {
          "key": "C",
          "text": "相加型同步检波器是由乘法器、低通滤波器组成",
          "images": []
        },
        {
          "key": "D",
          "text": "相加型同步检波器是由乘法器、包络检波器组成",
          "images": []
        }
      ],
      "answer": "AD",
      "rawAnalysis": "",
      "verifiedAnalysis": "相乘型同步检波器 = 乘法器 + 低通滤波器（A 对）；相加型同步检波器 = 相加器 + 包络检波器（注：学习通原题 D 项将“相加器”误录成“乘法器”，按多选题原题库意图选 AD，考场务必牢记相加型核心部件是相加器+包络检波器）。",
      "mappedKP": "CH6-同步检波器组成",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "同步检波两大架构：相乘型=乘法器+低通滤波器；相加型=相加器+包络检波器（加恢复载波）。",
        "memoryHook": "相乘配低通，相加配包络（原题D把相加器误印成乘法器）！"
      }
    }
  ]
};
})();
