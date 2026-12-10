// 由 hf_web/tools/sync_data.py 自动生成（Schema v1.0），请勿手工修改
(function () {
  window.HF_DATA = window.HF_DATA || {};
  window.HF_DATA.quizModules = window.HF_DATA.quizModules || {};
  window.HF_DATA.quizModules["quiz_ch1_2"] = {
  "schemaVersion": "1.0",
  "moduleId": "quiz_ch1_2",
  "chapterCode": "CH12",
  "chapter": "第1-2章",
  "status": "ready",
  "sourceFile": "第一二章.html",
  "datasetVersion": "v1.0",
  "questionCount": 20,
  "imageCount": 9,
  "questions": [
    {
      "id": "Q-CH12-01",
      "chapter": "第1-2章",
      "chapterCode": "CH12",
      "sourceFile": "第一二章.html",
      "sourceIndex": 1,
      "type": "single",
      "stemText": "当输入信号本身为电信号时,在通信系统中可省略 。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "输入变换器",
          "images": []
        },
        {
          "key": "B",
          "text": "发送设备",
          "images": []
        },
        {
          "key": "C",
          "text": "接收设备",
          "images": []
        },
        {
          "key": "D",
          "text": "输出变换器",
          "images": []
        }
      ],
      "answer": "A",
      "rawAnalysis": "",
      "verifiedAnalysis": "输入变换器用于将非电信号转换为电信号；当输入本身为电信号时可省略输入变换器。",
      "mappedKP": "CH1-通信系统组成",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "通信系统五模块：输入变换器（非电→电）→发送设备→信道→接收设备→输出变换器（电→非电）。输入已是电信号时无需再转电，直接省略输入变换器。",
        "memoryHook": "非电变电才要输入变换器，本身是电就省掉它。"
      }
    },
    {
      "id": "Q-CH12-02",
      "chapter": "第1-2章",
      "chapterCode": "CH12",
      "sourceFile": "第一二章.html",
      "sourceIndex": 2,
      "type": "single",
      "stemText": "调制应用在通信系统的（）。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "输入变换器",
          "images": []
        },
        {
          "key": "B",
          "text": "发送设备",
          "images": []
        },
        {
          "key": "C",
          "text": "接收设备",
          "images": []
        },
        {
          "key": "D",
          "text": "输出变换器",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "调制是将低频基带信号装载到高频载波上，位于通信系统的发送设备中。",
      "mappedKP": "CH1-通信系统组成",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "发送设备负责把低频基带信号调制到高频载波上并功放辐射；接收设备负责选频、变频与解调还原基带。",
        "memoryHook": "发端干调制，收端干解调，位置绝不串门。"
      }
    },
    {
      "id": "Q-CH12-03",
      "chapter": "第1-2章",
      "chapterCode": "CH12",
      "sourceFile": "第一二章.html",
      "sourceIndex": 3,
      "type": "single",
      "stemText": "为了有效地发射电磁波,天线尺寸必须与辐射信号的（） 。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "频率相比拟",
          "images": []
        },
        {
          "key": "B",
          "text": "振幅相比拟",
          "images": []
        },
        {
          "key": "C",
          "text": "相位相比拟",
          "images": []
        },
        {
          "key": "D",
          "text": "波长相比拟",
          "images": []
        }
      ],
      "answer": "D",
      "rawAnalysis": "",
      "verifiedAnalysis": "【高频判断/选择必考】有效发射电磁波要求天线尺寸与辐射信号的波长 λ 相比拟（如 λ/4、λ/2），而非频率或振幅。",
      "mappedKP": "CH1-天线尺寸与波长",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "【判断 J1 必考】电磁波有效辐射要求天线尺寸与波长 $\\lambda$ 相比拟（如 $\\lambda/4$、$\\lambda/2$），而非与频率或振幅相比拟；由 $\\lambda=c/f$ 知频率越高所需天线越短。",
        "memoryHook": "天线只认波长 $\\lambda$，看到频率/振幅直接排除！"
      }
    },
    {
      "id": "Q-CH12-04",
      "chapter": "第1-2章",
      "chapterCode": "CH12",
      "sourceFile": "第一二章.html",
      "sourceIndex": 4,
      "type": "single",
      "stemText": "下列表述正确的是（） 。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "低频信号可直接从天线上有效地辐射",
          "images": []
        },
        {
          "key": "B",
          "text": "低频信号必须装载到高频信号上才能有效地辐射",
          "images": []
        },
        {
          "key": "C",
          "text": "低频信号和高频信号都不能从天线上有效地辐射",
          "images": []
        },
        {
          "key": "D",
          "text": "低频信号和高频信号都能从天线上有效地辐射",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "低频信号波长极长，无法直接有效辐射，必须经调制装载到高频载波上才能经天线有效发射。",
      "mappedKP": "CH1-调制必要性",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "音频等低频信号波长可达几十至数百千米，天线根本造不出，必须经调制装载到高频载波上才能有效辐射，且能实现多路复用。",
        "memoryHook": "低频波长太长飞不出去，必须搭高频载波顺风车。"
      }
    },
    {
      "id": "Q-CH12-05",
      "chapter": "第1-2章",
      "chapterCode": "CH12",
      "sourceFile": "第一二章.html",
      "sourceIndex": 5,
      "type": "single",
      "stemText": "下列表述正确的是（） 。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "高频功率放大器只能位于接收系统中",
          "images": []
        },
        {
          "key": "B",
          "text": "高频振荡器只能位于接收系统中",
          "images": []
        },
        {
          "key": "C",
          "text": "调制器只能位于发送系统中",
          "images": []
        },
        {
          "key": "D",
          "text": "解调器只能位于发送系统中",
          "images": []
        }
      ],
      "answer": "C",
      "rawAnalysis": "",
      "verifiedAnalysis": "调制器位于发送设备中，解调器位于接收设备中；高频功放与本振可依系统结构分布于发送/接收端，故仅 C 正确。",
      "mappedKP": "CH1-收发系统功能模块",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "调制器专属发送系统，解调器专属接收系统；高频振荡器在发端作载波源、在收端作本振，两侧都可能出现，故只有“调制器只在发端”严格成立。",
        "memoryHook": "调制死绑发端、解调死绑收端，振荡器两边都能用。"
      }
    },
    {
      "id": "Q-CH12-06",
      "chapter": "第1-2章",
      "chapterCode": "CH12",
      "sourceFile": "第一二章.html",
      "sourceIndex": 6,
      "type": "single",
      "stemText": "LC串联回路谐振时,回路（） 。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "呈容性",
          "images": []
        },
        {
          "key": "B",
          "text": "呈感性",
          "images": []
        },
        {
          "key": "C",
          "text": "阻抗最大",
          "images": []
        },
        {
          "key": "D",
          "text": "阻抗最小",
          "images": []
        }
      ],
      "answer": "D",
      "rawAnalysis": "",
      "verifiedAnalysis": "【高频判断必考】LC 串联回路谐振（f=f_0）时容抗与感抗抵消，总阻抗最小（纯阻 r），电流最大。",
      "mappedKP": "CH2-串联谐振特性",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "【判断 J2 必考】LC 串联谐振（$f=f_0$）时 $\\omega_0 L = 1/(\\omega_0 C)$ 电抗抵消，总阻抗最小且呈纯阻 $r$，回路电流达最大。",
        "memoryHook": "串联谐振：阻最小、流最大、呈纯阻。"
      }
    },
    {
      "id": "Q-CH12-07",
      "chapter": "第1-2章",
      "chapterCode": "CH12",
      "sourceFile": "第一二章.html",
      "sourceIndex": 7,
      "type": "single",
      "stemText": "对于LC串联回路,当ƒ<ƒ0回路呈 （）",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "容性",
          "images": []
        },
        {
          "key": "B",
          "text": "感性",
          "images": []
        },
        {
          "key": "C",
          "text": "大",
          "images": []
        },
        {
          "key": "D",
          "text": "小",
          "images": []
        }
      ],
      "answer": "A",
      "rawAnalysis": "",
      "verifiedAnalysis": "LC 串联回路当 f < f_0 时 1/(ωC) > ωL，回路呈容性；当 f > f_0 时呈感性。",
      "mappedKP": "CH2-串联失谐电抗性质",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "【判断 J2 必考】LC 串联回路 $X = \\omega L - 1/(\\omega C)$：$f<f_0$ 时容抗占优呈容性，$f>f_0$ 时感抗占优呈感性（与并联回路完全相反）。",
        "memoryHook": "串联“低容高感”，$f<f_0$ 秒选容性！"
      }
    },
    {
      "id": "Q-CH12-08",
      "chapter": "第1-2章",
      "chapterCode": "CH12",
      "sourceFile": "第一二章.html",
      "sourceIndex": 8,
      "type": "single",
      "stemText": "下列描述LC串联回路的表达式中,不正确的（）。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "",
          "images": [
            {
              "origSrc": "./第一二章_files/f998c86bb2081810a0f36e1005e9b144.png",
              "relPath": "第一二章_files/f998c86bb2081810a0f36e1005e9b144.png",
              "suggestedFileName": "ch12_08_optA_1.png",
              "sizeBytes": 1494,
              "assetPath": "assets/quiz_images/ch12/ch12_08_optA_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "B",
          "text": "",
          "images": [
            {
              "origSrc": "./第一二章_files/e7305760c9731d8f01d50f4f39b34307.png",
              "relPath": "第一二章_files/e7305760c9731d8f01d50f4f39b34307.png",
              "suggestedFileName": "ch12_08_optB_1.png",
              "sizeBytes": 1268,
              "assetPath": "assets/quiz_images/ch12/ch12_08_optB_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "C",
          "text": "",
          "images": [
            {
              "origSrc": "./第一二章_files/985f5ba3fea5f00c79d7c636ce55aecd.png",
              "relPath": "第一二章_files/985f5ba3fea5f00c79d7c636ce55aecd.png",
              "suggestedFileName": "ch12_08_optC_1.png",
              "sizeBytes": 1642,
              "assetPath": "assets/quiz_images/ch12/ch12_08_optC_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "D",
          "text": "",
          "images": [
            {
              "origSrc": "./第一二章_files/4906f20d577af314f3c30ad475b0ce31.png",
              "relPath": "第一二章_files/4906f20d577af314f3c30ad475b0ce31.png",
              "suggestedFileName": "ch12_08_optD_1.png",
              "sizeBytes": 1320,
              "assetPath": "assets/quiz_images/ch12/ch12_08_optD_1.png",
              "dataUri": ""
            }
          ]
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "对照 LC 串联谐振基本公式 f_0=1/(2π√(LC))、Q_0=ω_0L/r=1/(ω_0Cr) 与通用谐振曲线，B 项表达式不正确。",
      "mappedKP": "CH2-串联谐振公式",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "formula",
        "subLabel": "公式判别",
        "relatedKnowledge": "核对 LC 串联四条基准式：$f_0=\\frac{1}{2\\pi\\sqrt{LC}}$、$Q_0=\\frac{\\omega_0 L}{r}=\\frac{1}{\\omega_0 C r}$、$B_{0.7}=\\frac{f_0}{Q_0}$、$I_0=U_s/r$。对照图示四项即可一眼挑出分子分母或系数写反的错式 B。",
        "memoryHook": "先背 $f_0$ 与 $Q_0=\\omega_0 L/r$，公式写反一眼排错 B。"
      }
    },
    {
      "id": "Q-CH12-09",
      "chapter": "第1-2章",
      "chapterCode": "CH12",
      "sourceFile": "第一二章.html",
      "sourceIndex": 9,
      "type": "single",
      "stemText": "LC组成的并联谐振回路,谐振时的电压（） 。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "最大",
          "images": []
        },
        {
          "key": "B",
          "text": "最小",
          "images": []
        },
        {
          "key": "C",
          "text": "等于零",
          "images": []
        },
        {
          "key": "D",
          "text": "不能确定",
          "images": []
        }
      ],
      "answer": "A",
      "rawAnalysis": "",
      "verifiedAnalysis": "【高频判断必考】LC 并联回路谐振时阻抗最大（纯阻 R_0/R_p），恒流源激励下端电压最大、总电流最小。",
      "mappedKP": "CH2-并联谐振特性",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "【判断 J2 必考】LC 并联谐振（$f=f_0$）时电纳抵消，总阻抗最大且呈纯阻 $R_0$，恒流源激励下端电压最大、干路电流最小。",
        "memoryHook": "并联谐振：阻最大、压最大、干流最小。"
      }
    },
    {
      "id": "Q-CH12-10",
      "chapter": "第1-2章",
      "chapterCode": "CH12",
      "sourceFile": "第一二章.html",
      "sourceIndex": 10,
      "type": "single",
      "stemText": "把谐振频率为ƒ0的LC并联谐振回路串联在电路中,它（）的信号通过。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "允许频率为ƒ0",
          "images": []
        },
        {
          "key": "B",
          "text": "阻止频率为ƒ0",
          "images": []
        },
        {
          "key": "C",
          "text": "使频率低于ƒ0",
          "images": []
        },
        {
          "key": "D",
          "text": "使频率高于ƒ0",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "LC 并联回路在 f=f_0 时阻抗最大，串联在信号通路中会阻止频率为 f_0 的信号通过（陷波/阻带作用）。",
      "mappedKP": "CH2-并联谐振选频作用",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "LC 并联回路在 $f=f_0$ 时阻抗极大，串联在主通路中相当于对 $f_0$ 信号“设路障”（陷波/阻带），阻止 $f_0$ 通过而放行其他频率。",
        "memoryHook": "并联回路串进通路 = 频率路障，专拦 $f_0$！"
      }
    },
    {
      "id": "Q-CH12-11",
      "chapter": "第1-2章",
      "chapterCode": "CH12",
      "sourceFile": "第一二章.html",
      "sourceIndex": 11,
      "type": "single",
      "stemText": "在如图所示电路中,ω1和ω2分别为其串联谐振频率和并联谐振频率。它们之间的大小关系为 。",
      "stemImages": [
        {
          "origSrc": "./第一二章_files/b7aace851afed7a588ab3ede34f3a892.png",
          "relPath": "第一二章_files/b7aace851afed7a588ab3ede34f3a892.png",
          "suggestedFileName": "ch12_11_stem_1.png",
          "sizeBytes": 5466,
          "assetPath": "assets/quiz_images/ch12/ch12_11_stem_1.png",
          "dataUri": ""
        }
      ],
      "options": [
        {
          "key": "A",
          "text": "",
          "images": [
            {
              "origSrc": "./第一二章_files/8db938819a2f194043a0cab919bf56f1.png",
              "relPath": "第一二章_files/8db938819a2f194043a0cab919bf56f1.png",
              "suggestedFileName": "ch12_11_optA_1.png",
              "sizeBytes": 1151,
              "assetPath": "assets/quiz_images/ch12/ch12_11_optA_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "B",
          "text": "",
          "images": [
            {
              "origSrc": "./第一二章_files/a1f6f04675bb7868310206801c410edd.png",
              "relPath": "第一二章_files/a1f6f04675bb7868310206801c410edd.png",
              "suggestedFileName": "ch12_11_optB_1.png",
              "sizeBytes": 998,
              "assetPath": "assets/quiz_images/ch12/ch12_11_optB_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "C",
          "text": "",
          "images": [
            {
              "origSrc": "./第一二章_files/c2773c4cb18153029c4cdb20bef74b37.png",
              "relPath": "第一二章_files/c2773c4cb18153029c4cdb20bef74b37.png",
              "suggestedFileName": "ch12_11_optC_1.png",
              "sizeBytes": 1020,
              "assetPath": "assets/quiz_images/ch12/ch12_11_optC_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "D",
          "text": "",
          "images": [
            {
              "origSrc": "./第一二章_files/db6ebc092538858b18b16f97934024f2.png",
              "relPath": "第一二章_files/db6ebc092538858b18b16f97934024f2.png",
              "suggestedFileName": "ch12_11_optD_1.png",
              "sizeBytes": 1595,
              "assetPath": "assets/quiz_images/ch12/ch12_11_optD_1.png",
              "dataUri": ""
            }
          ]
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "结合图示串并联复合电抗网络电抗特性曲线，按图中串并联支路拓扑关系可得 ω_1 与 ω_2 满足 B 项关系。",
      "mappedKP": "CH2-串并联谐振频率关系",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "diagram",
        "subLabel": "识图看波",
        "relatedKnowledge": "看图抓串联支路与并联支路的电抗零极点顺序：复合串并联网络的串联谐振点 $\\omega_1$（阻抗为零）与并联谐振点 $\\omega_2$（导纳为零）交替出现，由支路电容/电感接法可直接比出两者大小（本题对应 B）。",
        "memoryHook": "识图先分清串支路还是并支路，串并谐振点交替排大小。"
      }
    },
    {
      "id": "Q-CH12-12",
      "chapter": "第1-2章",
      "chapterCode": "CH12",
      "sourceFile": "第一二章.html",
      "sourceIndex": 12,
      "type": "single",
      "stemText": "对于LC并联回路而言,当f > f0时回路，（） 。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "呈感性",
          "images": []
        },
        {
          "key": "B",
          "text": "呈容性",
          "images": []
        },
        {
          "key": "C",
          "text": "呈纯阻性",
          "images": []
        },
        {
          "key": "D",
          "text": "不确定",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "【高频判断必考】LC 并联回路当 f > f_0 时容性电纳大于感性电纳，回路呈容性；f < f_0 时呈感性。",
      "mappedKP": "CH2-并联失谐电抗性质",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "【判断 J2 必考】LC 并联回路电纳 $B = \\omega C - 1/(\\omega L)$：$f>f_0$ 时电容电流占优呈容性，$f<f_0$ 时电感电流占优呈感性。",
        "memoryHook": "并联“低感高容”，$f>f_0$ 秒选容性！"
      }
    },
    {
      "id": "Q-CH12-13",
      "chapter": "第1-2章",
      "chapterCode": "CH12",
      "sourceFile": "第一二章.html",
      "sourceIndex": 13,
      "type": "single",
      "stemText": "LC并联回路考虑上信号源的内阻和负载电阻后,下列说法正确的是（） 。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "谐振频率增大",
          "images": []
        },
        {
          "key": "B",
          "text": "品质因数减小",
          "images": []
        },
        {
          "key": "C",
          "text": "通频带变小",
          "images": []
        },
        {
          "key": "D",
          "text": "矩形系数变大",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "接入信号源内阻和负载电阻后，回路总损耗增大，有载品质因数 Q_L 减小，通频带 B_0.7=f_0/Q_L 变宽，选择性下降。",
      "mappedKP": "CH2-有载品质因数Q_L",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "【大题 1 + 判断必考】并入信号源内阻和负载电阻后，总谐振电阻 $R_p = R_0\\parallel R_s\\parallel R_L < R_0$，有载 $Q_L = R_p/(\\omega_0 L)$ 减小，通频带 $B_{0.7}=f_0/Q_L$ 变宽，选择性下降。",
        "memoryHook": "外接电阻拉低 $Q_L$、加宽带宽、变差选择性。"
      }
    },
    {
      "id": "Q-CH12-14",
      "chapter": "第1-2章",
      "chapterCode": "CH12",
      "sourceFile": "第一二章.html",
      "sourceIndex": 14,
      "type": "single",
      "stemText": "无线电波的速率为c,波长为λ,频率为ƒ,三者之间的正确关系是（）",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "c=ƒ/λ",
          "images": []
        },
        {
          "key": "B",
          "text": "λ=c/ƒ",
          "images": []
        },
        {
          "key": "C",
          "text": "λ=ƒ/c",
          "images": []
        },
        {
          "key": "D",
          "text": "λ=ƒc",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "电磁波传播速度 c、频率 f 与波长 λ 满足 c = λ·f，故 λ = c / f。",
      "mappedKP": "CH1-电磁波波长频率关系",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "formula",
        "subLabel": "公式判别",
        "relatedKnowledge": "电磁波传播速度恒为光速 $c = \\lambda f \\approx 3\\times 10^8\\text{ m/s}$，变形直接得 $\\lambda = c/f$（波长与频率成反比）。",
        "memoryHook": "光速 $c=\\lambda f$，求波长就是 $c$ 除以 $f$。"
      }
    },
    {
      "id": "Q-CH12-15",
      "chapter": "第1-2章",
      "chapterCode": "CH12",
      "sourceFile": "第一二章.html",
      "sourceIndex": 15,
      "type": "judge",
      "stemText": "频率低的电磁波适合于沿地表传播。( )",
      "stemImages": [],
      "options": [
        {
          "key": "对",
          "text": "对",
          "images": []
        },
        {
          "key": "错",
          "text": "错",
          "images": []
        }
      ],
      "answer": "对",
      "rawAnalysis": "",
      "verifiedAnalysis": "低频/中长波绕射能力强，适合沿地球表面（地波）传播；高频短波适于天波传播，超短波适于空间波视距传播。",
      "mappedKP": "CH1-电磁波传播方式",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "无线电波传播分工：低频/中长波波长长、绕射强，适合沿地表（地波）传播；短波靠电离层反射（天波）；超短波/微波走直线视距（空间波）。",
        "memoryHook": "低频贴地走地波，短波上天，超短波走直线。"
      }
    },
    {
      "id": "Q-CH12-16",
      "chapter": "第1-2章",
      "chapterCode": "CH12",
      "sourceFile": "第一二章.html",
      "sourceIndex": 16,
      "type": "judge",
      "stemText": "调制的目的之一是为了实现信道多路复用（）。",
      "stemImages": [],
      "options": [
        {
          "key": "对",
          "text": "对",
          "images": []
        },
        {
          "key": "错",
          "text": "错",
          "images": []
        }
      ],
      "answer": "对",
      "rawAnalysis": "",
      "verifiedAnalysis": "调制两大核心目的：一是便于天线有效辐射，二是将不同信号搬移到不同载频实现频分多路复用。",
      "mappedKP": "CH1-调制目的",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "调制的双核心目的：① 搬到高频以缩短天线尺寸实现有效辐射；② 不同电台分配不同载频实现频分多路复用，互不干扰。",
        "memoryHook": "调制两件事：缩天线 + 分频道多路复用。"
      }
    },
    {
      "id": "Q-CH12-17",
      "chapter": "第1-2章",
      "chapterCode": "CH12",
      "sourceFile": "第一二章.html",
      "sourceIndex": 17,
      "type": "judge",
      "stemText": "超外差式接收机的特点是变频后的频率为一固定中频（）。",
      "stemImages": [],
      "options": [
        {
          "key": "对",
          "text": "对",
          "images": []
        },
        {
          "key": "错",
          "text": "错",
          "images": []
        }
      ],
      "answer": "对",
      "rawAnalysis": "",
      "verifiedAnalysis": "超外差接收机通过变频电路将不同载频的接收信号统一变换为固定的中频 f_I，提高选择性与灵敏度。",
      "mappedKP": "CH1/CH8-超外差接收机",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "超外差接收机通过混频器把任意电台载频统一变换为固定中频 $f_I$（如 AM $465\\text{ kHz}$、FM $10.7\\text{ MHz}$），使后续中放易于获得高增益与高选择性。",
        "memoryHook": "超外差灵魂：万台归一，全变固定中频 $f_I$。"
      }
    },
    {
      "id": "Q-CH12-18",
      "chapter": "第1-2章",
      "chapterCode": "CH12",
      "sourceFile": "第一二章.html",
      "sourceIndex": 18,
      "type": "judge",
      "stemText": "发送设备和接收设备的末级一般都采用功率放大器（）。",
      "stemImages": [],
      "options": [
        {
          "key": "对",
          "text": "对",
          "images": []
        },
        {
          "key": "错",
          "text": "错",
          "images": []
        }
      ],
      "answer": "错",
      "rawAnalysis": "",
      "verifiedAnalysis": "发送设备末级是高频功率放大器，接收设备输出级通常为低频音频功放；按本题标准答案判错（原题强调高频/类型差异）。",
      "mappedKP": "CH1-收发系统末级",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "发端末级是高频功率放大器（驱动天线辐射），而收端输出级面向音频/负载，并非一般都采用高频功放；严格按题库原口径判【错】。",
        "memoryHook": "题库特判题：发端末级高频功放，收端不同，判【错】！"
      }
    },
    {
      "id": "Q-CH12-19",
      "chapter": "第1-2章",
      "chapterCode": "CH12",
      "sourceFile": "第一二章.html",
      "sourceIndex": 19,
      "type": "judge",
      "stemText": "LC串联谐振回路谐振时,谐振电流最大。失谐越严重,谐振电流越小（）。",
      "stemImages": [],
      "options": [
        {
          "key": "对",
          "text": "对",
          "images": []
        },
        {
          "key": "错",
          "text": "错",
          "images": []
        }
      ],
      "answer": "对",
      "rawAnalysis": "",
      "verifiedAnalysis": "【高频判断必考】LC 串联回路谐振时阻抗最小、电流最大，失谐越严重阻抗越大、电流越小。",
      "mappedKP": "CH2-串联谐振电流曲线",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "【判断 J2 必考】LC 串联回路谐振时阻抗最小、电流达峰值；偏离 $f_0$ 越远（失谐越严重），电抗越大、总阻抗越大，电流越小。",
        "memoryHook": "串联谐振电流尖峰在 $f_0$，越失谐电流越小。"
      }
    },
    {
      "id": "Q-CH12-20",
      "chapter": "第1-2章",
      "chapterCode": "CH12",
      "sourceFile": "第一二章.html",
      "sourceIndex": 20,
      "type": "judge",
      "stemText": "当并联谐振回路考虑信号源和负载后,使有载 QL减小,选择性提高。( )",
      "stemImages": [],
      "options": [
        {
          "key": "对",
          "text": "对",
          "images": []
        },
        {
          "key": "错",
          "text": "错",
          "images": []
        }
      ],
      "answer": "错",
      "rawAnalysis": "",
      "verifiedAnalysis": "接入信号源和负载后有载 Q_L 减小，通频带变宽，选择性是下降而不是提高，故判错。",
      "mappedKP": "CH2-有载Q_L与选择性",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "接入信号源与负载后 $Q_L$ 减小，导致幅频曲线变“胖”、通频带变宽，选择性是【下降】而非提高，故原题说“选择性提高”必判【错】。",
        "memoryHook": "$Q_L$ 降 → 带宽胖 → 选择性差，说“提高”秒判错！"
      }
    }
  ]
};
})();
