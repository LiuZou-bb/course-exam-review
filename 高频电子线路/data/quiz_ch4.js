// 由 hf_web/tools/sync_data.py 自动生成（Schema v1.0），请勿手工修改
(function () {
  window.HF_DATA = window.HF_DATA || {};
  window.HF_DATA.quizModules = window.HF_DATA.quizModules || {};
  window.HF_DATA.quizModules["quiz_ch4"] = {
  "schemaVersion": "1.0",
  "moduleId": "quiz_ch4",
  "chapterCode": "CH4",
  "chapter": "第4章",
  "status": "ready",
  "sourceFile": "第4章.html",
  "datasetVersion": "v1.0",
  "questionCount": 24,
  "imageCount": 26,
  "questions": [
    {
      "id": "Q-CH4-01",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 1,
      "type": "single",
      "stemText": "高频功率放大器工作在丙类的目的是为了提高放大器的 。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "输出功率",
          "images": []
        },
        {
          "key": "B",
          "text": "效率",
          "images": []
        },
        {
          "key": "C",
          "text": "增益",
          "images": []
        },
        {
          "key": "D",
          "text": "工作频率",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "丙类高频功放导通角 θ_c < 90°，晶体管仅在集电极电压较低的短时间内导通，大幅降低管耗，核心目的是提高集电极效率 η_c。",
      "mappedKP": "CH4-丙类功放目的",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "丙类功放导通角 $\\theta_c<90^\\circ$，晶体管只在集电极瞬时电压 $u_{CE}$ 最低的短时段导通，极大降低集电极管耗 $P_c$，核心目的是提高集电极【效率】$\\eta_c$。",
        "memoryHook": "甲类保线性，丙类靠短导通角猛提【效率】！"
      }
    },
    {
      "id": "Q-CH4-02",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 2,
      "type": "single",
      "stemText": "谐振高频功率放大器的输出功率是指 。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "信号总功率",
          "images": []
        },
        {
          "key": "B",
          "text": "直流信号输出功率",
          "images": []
        },
        {
          "key": "C",
          "text": "二次谐波输出功率",
          "images": []
        },
        {
          "key": "D",
          "text": "基波输出功率",
          "images": []
        }
      ],
      "answer": "D",
      "rawAnalysis": "",
      "verifiedAnalysis": "LC 并联谐振回路对基波呈最大纯阻 R_p、对各次谐波近似短路，故谐振功放输出功率指基波输出功率 P_o = (1/2) I_c1m^2 R_p。",
      "mappedKP": "CH4-基波输出功率",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "丙类集电极电流虽含直流与各次谐波，但集电极 LC 并联谐振回路对基波呈高纯阻 $R_p$、对高次谐波近似短路，因此向负载输出的是【基波输出功率】$P_o = \\frac{1}{2}I_{c1m}^2 R_p$。",
        "memoryHook": "LC 回路只放行基波，谐振功放输出必指【基波输出功率】。"
      }
    },
    {
      "id": "Q-CH4-03",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 3,
      "type": "single",
      "stemText": "在丙类高频功率放大器中,集电极电流 $i_c$ 为",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "余弦脉冲电流",
          "images": []
        },
        {
          "key": "B",
          "text": "连续余弦波形电流",
          "images": []
        },
        {
          "key": "C",
          "text": "周期性矩形波电流",
          "images": []
        },
        {
          "key": "D",
          "text": "正弦脉冲电流",
          "images": []
        }
      ],
      "answer": "A",
      "rawAnalysis": "",
      "verifiedAnalysis": "丙类谐振高频功放在负偏压 V_BB 下仅在正半周顶部导通，其集电极电流 i_c 为周期性尖顶余弦脉冲电流（临界/欠压）。",
      "mappedKP": "CH4-余弦脉冲电流",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "在基极负偏压 $V_{BB}<U_{BZ}$ 下，晶体管仅在激励余弦波正峰值顶部导通，集电极电流 $i_c$ 呈周期性尖顶【余弦脉冲电流】（过压时顶部凹陷）。",
        "memoryHook": "丙类负偏削底，集电极电流 $i_c$ 是尖顶【余弦脉冲】。"
      }
    },
    {
      "id": "Q-CH4-04",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 4,
      "type": "single",
      "stemText": "对于丙类谐振高频功放,下列表达式不正确的是",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/dba5821176472621635592e33a6a110f.png",
              "relPath": "第4章_files/dba5821176472621635592e33a6a110f.png",
              "suggestedFileName": "ch4_04_optA_1.png",
              "sizeBytes": 2034,
              "assetPath": "assets/quiz_images/ch4/ch4_04_optA_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "B",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/6f199c7d3d74ee37259a6220f523226e.png",
              "relPath": "第4章_files/6f199c7d3d74ee37259a6220f523226e.png",
              "suggestedFileName": "ch4_04_optB_1.png",
              "sizeBytes": 5362,
              "assetPath": "assets/quiz_images/ch4/ch4_04_optB_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "C",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/2837bcd88e9dc584904e31cdb1aa2c45.png",
              "relPath": "第4章_files/2837bcd88e9dc584904e31cdb1aa2c45.png",
              "suggestedFileName": "ch4_04_optC_1.png",
              "sizeBytes": 1642,
              "assetPath": "assets/quiz_images/ch4/ch4_04_optC_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "D",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/674e81af0d2ed9eb2a1191a7ec1219b2.png",
              "relPath": "第4章_files/674e81af0d2ed9eb2a1191a7ec1219b2.png",
              "suggestedFileName": "ch4_04_optD_1.png",
              "sizeBytes": 1593,
              "assetPath": "assets/quiz_images/ch4/ch4_04_optD_1.png",
              "dataUri": ""
            }
          ]
        }
      ],
      "answer": "C",
      "rawAnalysis": "",
      "verifiedAnalysis": "对照丙类功放输入/输出电压及导通角余弦 cos(θ_c) = (U_BZ - V_BB) / U_bm 等基本关系式，C 项表达式错误。",
      "mappedKP": "CH4-丙类功放基本方程",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "formula",
        "subLabel": "公式判别",
        "relatedKnowledge": "核对丙类基本电压与导通角式：$u_{BE}=V_{BB}+U_{bm}\\cos\\omega t$、$u_{CE}=V_{CC}-U_{cm}\\cos\\omega t$、$\\cos\\theta_c=(U_{BZ}-V_{BB})/U_{bm}$；对照四张公式图即可一眼找出正负号或分子分母写反的错式 C。",
        "memoryHook": "记牢 $\\cos\\theta_c=(U_{BZ}-V_{BB})/U_{bm}$，错式 C 一眼排。"
      }
    },
    {
      "id": "Q-CH4-05",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 5,
      "type": "single",
      "stemText": "对于丙类谐振高频功放的集电极电流分解后的各个分量,下列表达式不正确的是",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/c223941b61a55a7b42a04fc9df1a7097.png",
              "relPath": "第4章_files/c223941b61a55a7b42a04fc9df1a7097.png",
              "suggestedFileName": "ch4_05_optA_1.png",
              "sizeBytes": 1135,
              "assetPath": "assets/quiz_images/ch4/ch4_05_optA_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "B",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/a30addac353fa7ec06ab9a53a25cccba.png",
              "relPath": "第4章_files/a30addac353fa7ec06ab9a53a25cccba.png",
              "suggestedFileName": "ch4_05_optB_1.png",
              "sizeBytes": 1272,
              "assetPath": "assets/quiz_images/ch4/ch4_05_optB_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "C",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/16bfad4fd50fec7d91015a86a7fa2a19.png",
              "relPath": "第4章_files/16bfad4fd50fec7d91015a86a7fa2a19.png",
              "suggestedFileName": "ch4_05_optC_1.png",
              "sizeBytes": 1221,
              "assetPath": "assets/quiz_images/ch4/ch4_05_optC_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "D",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/47c565070ad6e9ec8179295750b36448.png",
              "relPath": "第4章_files/47c565070ad6e9ec8179295750b36448.png",
              "suggestedFileName": "ch4_05_optD_1.png",
              "sizeBytes": 4959,
              "assetPath": "assets/quiz_images/ch4/ch4_05_optD_1.png",
              "dataUri": ""
            }
          ]
        }
      ],
      "answer": "A",
      "rawAnalysis": "",
      "verifiedAnalysis": "余弦脉冲电流各分量满足 I_C0 = α_0(θ_c)·I_cM、I_c1m = α_1(θ_c)·I_cM、I_cnm = α_n(θ_c)·I_cM，A 项表达式错误。",
      "mappedKP": "CH4-余弦脉冲分解",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "formula",
        "subLabel": "公式判别",
        "relatedKnowledge": "余弦脉冲傅里叶分解系数通式：直流 $I_{C0}=\\alpha_0(\\theta_c)I_{cM}$、基波 $I_{c1m}=\\alpha_1(\\theta_c)I_{cM}$、$n$ 次谐波 $I_{cnm}=\\alpha_n(\\theta_c)I_{cM}$，均乘脉冲峰值 $I_{cM}$；对照图示错式 A 直接排除。",
        "memoryHook": "分解各分量全乘峰值 $I_{cM}$：$I_{C0}=\\alpha_0 I_{cM}$，错式 A 必排。"
      }
    },
    {
      "id": "Q-CH4-06",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 6,
      "type": "single",
      "stemText": "为了兼顾输出功率和效率,丙类谐振高频功放的最佳导通角约为",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/54751",
              "relPath": "第4章_files/54751",
              "suggestedFileName": "ch4_06_optA_1.png",
              "sizeBytes": 351,
              "assetPath": "assets/quiz_images/ch4/ch4_06_optA_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "B",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/66251",
              "relPath": "第4章_files/66251",
              "suggestedFileName": "ch4_06_optB_1.png",
              "sizeBytes": 325,
              "assetPath": "assets/quiz_images/ch4/ch4_06_optB_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "C",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/237630",
              "relPath": "第4章_files/237630",
              "suggestedFileName": "ch4_06_optC_1.png",
              "sizeBytes": 281,
              "assetPath": "assets/quiz_images/ch4/ch4_06_optC_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "D",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/136958",
              "relPath": "第4章_files/136958",
              "suggestedFileName": "ch4_06_optD_1.png",
              "sizeBytes": 240,
              "assetPath": "assets/quiz_images/ch4/ch4_06_optD_1.png",
              "dataUri": ""
            }
          ]
        }
      ],
      "answer": "C",
      "rawAnalysis": "",
      "verifiedAnalysis": "【高频判断必考】兼顾输出功率与集电极效率，丙类高频功放最佳导通角 θ_c 选在 70°～80°（约 75°～80°，绝非 90°）。",
      "mappedKP": "CH4-最佳导通角θ_c",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "【判断 J6 必考】$\\theta_c$ 越小效率越高但输出功率越小，兼顾较大 $P_o$ 与较高 $\\eta_c$ 的最佳导通角为 **$70^\\circ\\sim 80^\\circ$**（约 $75^\\circ\\sim 80^\\circ$，绝非 $90^\\circ$），对应 C 项。",
        "memoryHook": "最佳导通角死背 $70^\\circ\\sim 80^\\circ$（约 $75^\\circ$），选 C 绝不选 $90^\\circ$！"
      }
    },
    {
      "id": "Q-CH4-07",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 7,
      "type": "single",
      "stemText": "丙类谐振高频功率放大器的输出功率为6W,当集电极效率为60%时,晶体管集电极损耗为 。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "2W",
          "images": []
        },
        {
          "key": "B",
          "text": "4W",
          "images": []
        },
        {
          "key": "C",
          "text": "6W",
          "images": []
        },
        {
          "key": "D",
          "text": "10W",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "由 η_c = P_o / P_= 得直流供给功率 P_= = 6 / 0.6 = 10 W，集电极管耗 P_c = P_= - P_o = 10 - 6 = 4 W。",
      "mappedKP": "CH4-功率与管耗计算",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "calc",
        "subLabel": "定量速算",
        "relatedKnowledge": "两步心算：由 $\\eta_c=P_o/P_=$ 得直流总功率 $P_= = 6 / 0.6 = 10\\text{ W}$，集电极管耗 $P_c = P_= - P_o = 10 - 6 = 4\\text{ W}$。",
        "memoryHook": "管耗心算：$P_= = 6/0.6 = 10\\text{ W}$，减 $6\\text{ W}$ 秒得 $4\\text{ W}$！"
      }
    },
    {
      "id": "Q-CH4-08",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 8,
      "type": "single",
      "stemText": "计算丙类谐振高频功放功率和效率的表达式中,错误的是",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/797721b2e4a152dc4c804fccb27bcd1d.png",
              "relPath": "第4章_files/797721b2e4a152dc4c804fccb27bcd1d.png",
              "suggestedFileName": "ch4_08_optA_1.png",
              "sizeBytes": 900,
              "assetPath": "assets/quiz_images/ch4/ch4_08_optA_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "B",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/566d740598ecd7f7e30d1b0f4c2d5e90.png",
              "relPath": "第4章_files/566d740598ecd7f7e30d1b0f4c2d5e90.png",
              "suggestedFileName": "ch4_08_optB_1.png",
              "sizeBytes": 1036,
              "assetPath": "assets/quiz_images/ch4/ch4_08_optB_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "C",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/816edbdc0f8b028b07694b4d48049dd5.png",
              "relPath": "第4章_files/816edbdc0f8b028b07694b4d48049dd5.png",
              "suggestedFileName": "ch4_08_optC_1.png",
              "sizeBytes": 1078,
              "assetPath": "assets/quiz_images/ch4/ch4_08_optC_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "D",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/70250d4531b023fc7c591f5293d25320.png",
              "relPath": "第4章_files/70250d4531b023fc7c591f5293d25320.png",
              "suggestedFileName": "ch4_08_optD_1.png",
              "sizeBytes": 802,
              "assetPath": "assets/quiz_images/ch4/ch4_08_optD_1.png",
              "dataUri": ""
            }
          ]
        }
      ],
      "answer": "D",
      "rawAnalysis": "",
      "verifiedAnalysis": "【高危口径】标准公式为 P_o = (1/2) I_c1m^2 R_p = (1/2) U_cm I_c1m，P_= = V_CC I_C0，η_c = P_o/P_= = (1/2) ξ g_1(θ_c)；D 项错误。",
      "mappedKP": "CH4-功率效率公式",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "formula",
        "subLabel": "公式判别",
        "relatedKnowledge": "【高危口径 K1】严守三条标准式：$P_o = \\frac{1}{2}I_{c1m}^2 R_p = \\frac{1}{2}U_{cm}I_{c1m}$、$P_= = V_{CC}I_{C0}$、$\\eta_c = P_o/P_= = \\frac{1}{2}\\xi g_1(\\theta_c)$。凡漏系数 $1/2$ 或分子分母颠倒的 D 项必错。",
        "memoryHook": "功率与效率公式头顶必带 $\\frac{1}{2}$，漏 $\\frac{1}{2}$ 或写反秒排 D！"
      }
    },
    {
      "id": "Q-CH4-09",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 9,
      "type": "single",
      "stemText": "下列表达式中,描述晶体管内部特性的方程是",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/6bd9f05bb5e58db0a1f0bb14125db4a4.png",
              "relPath": "第4章_files/6bd9f05bb5e58db0a1f0bb14125db4a4.png",
              "suggestedFileName": "ch4_09_optA_1.png",
              "sizeBytes": 1337,
              "assetPath": "assets/quiz_images/ch4/ch4_09_optA_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "B",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/2750f903b6215b42925c7a5373d21852.png",
              "relPath": "第4章_files/2750f903b6215b42925c7a5373d21852.png",
              "suggestedFileName": "ch4_09_optB_1.png",
              "sizeBytes": 1356,
              "assetPath": "assets/quiz_images/ch4/ch4_09_optB_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "C",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/d393d244fafe19019997ec35b7a0fcc8.png",
              "relPath": "第4章_files/d393d244fafe19019997ec35b7a0fcc8.png",
              "suggestedFileName": "ch4_09_optC_1.png",
              "sizeBytes": 1323,
              "assetPath": "assets/quiz_images/ch4/ch4_09_optC_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "D",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/8d54b368bcc5a6beb82ad2ba1657105c.png",
              "relPath": "第4章_files/8d54b368bcc5a6beb82ad2ba1657105c.png",
              "suggestedFileName": "ch4_09_optD_1.png",
              "sizeBytes": 1332,
              "assetPath": "assets/quiz_images/ch4/ch4_09_optD_1.png",
              "dataUri": ""
            }
          ]
        }
      ],
      "answer": "D",
      "rawAnalysis": "",
      "verifiedAnalysis": "晶体管内部转移/输出折线特性由折线模型给出，D 项正确描述晶体管内部特性方程。",
      "mappedKP": "CH4-晶体管折线特性",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "formula",
        "subLabel": "公式判别",
        "relatedKnowledge": "折线分析法中，描述晶体管内部转移/输出特性的方程将 $i_c$ 表示为跨导 $g_c$、饱和斜率 $g_{cr}$ 与 $(u_{BE}-U_{BZ})$ 或 $u_{CE}$ 的折线分段函数，对应图示 D 项。",
        "memoryHook": "晶体管内部方程必含跨导 $g_c$ 与死区 $U_{BZ}$，对照选 D。"
      }
    },
    {
      "id": "Q-CH4-10",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 10,
      "type": "single",
      "stemText": "虚拟静态点Q和斜率 是描述谐振高频功放动态线的重要参数,下列表述正确的是",
      "stemImages": [
        {
          "origSrc": "./第4章_files/332014",
          "relPath": "第4章_files/332014",
          "suggestedFileName": "ch4_10_stem_1.png",
          "sizeBytes": 223,
          "assetPath": "assets/quiz_images/ch4/ch4_10_stem_1.png",
          "dataUri": ""
        }
      ],
      "options": [
        {
          "key": "A",
          "text": "Q点横坐标是",
          "images": [
            {
              "origSrc": "./第4章_files/5755",
              "relPath": "第4章_files/5755",
              "suggestedFileName": "ch4_10_optA_1.png",
              "sizeBytes": 277,
              "assetPath": "assets/quiz_images/ch4/ch4_10_optA_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "B",
          "text": "Q点纵坐标是gc(UBZ-VBB)",
          "images": []
        },
        {
          "key": "C",
          "text": "gd随RP增大而减小",
          "images": []
        },
        {
          "key": "D",
          "text": "gd随RP增大而增大",
          "images": []
        }
      ],
      "answer": "C",
      "rawAnalysis": "",
      "verifiedAnalysis": "虚拟静态点 Q 坐标为 (V_CC, -g_c(U_BZ - V_BB))；动态线斜率绝对值 |g_d| 随集电极负载 R_p 增大而减小（线更平缓，易进过压）。",
      "mappedKP": "CH4-动态折线与虚拟Q点",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "diagram",
        "subLabel": "识图看波",
        "relatedKnowledge": "看动态折线图抓两点：① 虚拟静态点 $Q$ 坐标为 $(V_{CC},\\; -g_c(U_{BZ}-V_{BB}))$（注意纵坐标带负号！）；② 动态线斜率绝对值 $|g_d|$ 随 $R_p$ 增大而减小（线变平缓更易碰饱和线进过压），故选 C。",
        "memoryHook": "看动态线：$Q$ 纵坐标带负号；$R_p$ 越大线越平、$g_d$ 越小！"
      }
    },
    {
      "id": "Q-CH4-11",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 11,
      "type": "single",
      "stemText": "随着谐振高频功放集电极负载电阻RP的增大,功放的工作状态变化过程是 。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "欠压→临界→过压",
          "images": []
        },
        {
          "key": "B",
          "text": "过压→临界→欠压",
          "images": []
        },
        {
          "key": "C",
          "text": "临界→欠压→过压",
          "images": []
        },
        {
          "key": "D",
          "text": "过压→欠压→临界",
          "images": []
        }
      ],
      "answer": "A",
      "rawAnalysis": "",
      "verifiedAnalysis": "【判断/填空必考】集电极负载电阻 R_p 从小变大时，U_cm 增大使 u_CE(min) 减小，工作状态按【欠压 → 临界 → 过压】演变。",
      "mappedKP": "CH4-负载特性R_p",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "【判断 J7 + 填空 F2 必考】仅增大集电极负载电阻 $R_p$，集电极交流压降 $U_{cm}=I_{c1m}R_p$ 增大、最低电压 $u_{CE\\min}$ 下降进入饱和区，状态依次为【欠压 → 临界 → 过压】。",
        "memoryHook": "$R_p$ 从小变大：欠压 → 临界 → 过压！"
      }
    },
    {
      "id": "Q-CH4-12",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 12,
      "type": "single",
      "stemText": "为使发射机的中间级放大器具有较平稳的输出电压,谐振高频功放应工作在",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "欠压状态",
          "images": []
        },
        {
          "key": "B",
          "text": "临界状态",
          "images": []
        },
        {
          "key": "C",
          "text": "过压状态",
          "images": []
        },
        {
          "key": "D",
          "text": "弱过压状态",
          "images": []
        }
      ],
      "answer": "D",
      "rawAnalysis": "",
      "verifiedAnalysis": "发射机中间级希望输出电压幅度较平稳（受激励波动影响小），通常工作在弱过压状态（稳幅特性好且效率较高）。",
      "mappedKP": "CH4-工作状态应用",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "发射机各级工作状态分工：中间级追求输出电压幅度平稳（对前级激励波动不敏感），选【弱过压状态】；末级追求最大 $P_o$ 与高效率选临界；集电极调幅选过压。",
        "memoryHook": "中间级稳压选【弱过压】，末级冲功率选【临界】。"
      }
    },
    {
      "id": "Q-CH4-13",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 13,
      "type": "single",
      "stemText": "为使发射机末级具有最大的输出功率和较高的效率,谐振高频功放应工作在",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "欠压状态",
          "images": []
        },
        {
          "key": "B",
          "text": "临界状态",
          "images": []
        },
        {
          "key": "C",
          "text": "过压状态",
          "images": []
        },
        {
          "key": "D",
          "text": "弱过压状态",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "临界状态兼具最大输出功率与较高集电极效率，因此发射机末级功放通常工作在临界状态。",
      "mappedKP": "CH4-临界状态应用",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "发射机末级功放需同时提供最大基波输出功率 $P_o$ 和较高的集电极效率 $\\eta_c$，对应负载特性曲线上 $P_o$ 的峰值点——【临界状态】。",
        "memoryHook": "末级要最大输出功率 + 高效率 $\\Rightarrow$ 锁定【临界状态】！"
      }
    },
    {
      "id": "Q-CH4-14",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 14,
      "type": "single",
      "stemText": "对谐振功放进行调谐时,应在 工作状态下进行,以保护功率管。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "欠压状态",
          "images": []
        },
        {
          "key": "B",
          "text": "临界状态",
          "images": []
        },
        {
          "key": "C",
          "text": "过压状态",
          "images": []
        },
        {
          "key": "D",
          "text": "任意状态",
          "images": []
        }
      ],
      "answer": "C",
      "rawAnalysis": "",
      "verifiedAnalysis": "过压状态下电流脉冲凹顶使 I_C0 较小、管耗低；先在过压状态调谐（观电流表下凹点）可防止失谐时管耗激增烧坏功率管。",
      "mappedKP": "CH4-调谐保护",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "调谐失谐瞬间谐振阻抗大跌易致管耗激增烧管；在【过压状态】下电流脉冲凹顶使 $I_{C0}$ 较小、管耗低，且调至谐振时直流表有明显下凹指示，最安全保护功率管。",
        "memoryHook": "调谐保护功率管：必在【过压状态】调，防管耗过大烧管！"
      }
    },
    {
      "id": "Q-CH4-15",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 15,
      "type": "single",
      "stemText": "一般谐振功放很少选择欠压工作状态的原因中，下述说法不正确的是",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "损耗大,易烧坏功率管",
          "images": []
        },
        {
          "key": "B",
          "text": "输出功率小",
          "images": []
        },
        {
          "key": "C",
          "text": "输出电流不稳定",
          "images": []
        },
        {
          "key": "D",
          "text": "效率低",
          "images": []
        }
      ],
      "answer": "C",
      "rawAnalysis": "",
      "verifiedAnalysis": "欠压状态下集电极电流近似恒流源（输出电流较稳定），主要缺点是效率低、输出功率小、管耗大易烧管，故 C 说法不正确。",
      "mappedKP": "CH4-欠压状态特点",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "欠压区集电极电流几乎不受负载变化影响（近似恒流源，输出电流很稳定），极少选欠压的真正原因是效率低、输出功率小、管耗大易烧管，故说“输出电流不稳定”的 C 错误。",
        "memoryHook": "欠压像恒流源（电流稳），缺点是效低、功小、耗大易烧管。"
      }
    },
    {
      "id": "Q-CH4-16",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 16,
      "type": "single",
      "stemText": "下列所示的集电极馈电电路中,正确的是",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/54046de48cfe1cab482c619d13cff4ec.png",
              "relPath": "第4章_files/54046de48cfe1cab482c619d13cff4ec.png",
              "suggestedFileName": "ch4_16_optA_1.png",
              "sizeBytes": 7032,
              "assetPath": "assets/quiz_images/ch4/ch4_16_optA_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "B",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/b28c59ad3a32714da1bf61dccc0df46b.png",
              "relPath": "第4章_files/b28c59ad3a32714da1bf61dccc0df46b.png",
              "suggestedFileName": "ch4_16_optB_1.png",
              "sizeBytes": 191649,
              "assetPath": "assets/quiz_images/ch4/ch4_16_optB_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "C",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/f71c22059efddfcfe81405fed7bc1220.png",
              "relPath": "第4章_files/f71c22059efddfcfe81405fed7bc1220.png",
              "suggestedFileName": "ch4_16_optC_1.png",
              "sizeBytes": 236996,
              "assetPath": "assets/quiz_images/ch4/ch4_16_optC_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "D",
          "text": "",
          "images": [
            {
              "origSrc": "./第4章_files/24b4b7cb7442d2a8e82b2f90d3512168.png",
              "relPath": "第4章_files/24b4b7cb7442d2a8e82b2f90d3512168.png",
              "suggestedFileName": "ch4_16_optD_1.png",
              "sizeBytes": 239690,
              "assetPath": "assets/quiz_images/ch4/ch4_16_optD_1.png",
              "dataUri": ""
            }
          ]
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "集电极馈电须满足直流直流通路与高频交流隔离（串联馈电或并联馈电），对照电路图 B 项馈电拓扑正确。",
      "mappedKP": "CH4-集电极馈电电路",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "diagram",
        "subLabel": "识图看波",
        "relatedKnowledge": "看集电极馈电电路图两要素：① 直流电源 $V_{CC}$ 必须通过高频扼流圈（或 LC 回路电感）直通集电极；② 高频旁路电容将电源对高频短路且不能把直流直接对地短接；据此对比四图秒选 B。",
        "memoryHook": "看馈电图查两点：直流通集电极不短路，高频靠旁路电容隔离电源。"
      }
    },
    {
      "id": "Q-CH4-17",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 17,
      "type": "judge",
      "stemText": "谐振高频功率放大器中的VBB小于导通电压,目的是保证晶体管工作在丙类。",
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
      "verifiedAnalysis": "基极偏置电压 V_BB 小于晶体管死区/导通电压 U_BZ（通常为负偏压），保证导通角 θ_c < 90° 工作在丙类，判对。",
      "mappedKP": "CH4-基极负偏置V_BB",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "基极直流偏置 $V_{BB} < U_{BZ}$（一般加负偏压）使晶体管静止时截止，只有激励信号正半周超过 $U_{BZ}$ 才导通，保证 $\\theta_c<90^\\circ$ 工作在丙类，判【对】。",
        "memoryHook": "$V_{BB}<U_{BZ}$ 截止偏置 = 丙类功放标志，判【对】。"
      }
    },
    {
      "id": "Q-CH4-18",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 18,
      "type": "judge",
      "stemText": "$i_{Cmax}$ 和 $\\theta_C$ 是描述丙类谐振高频功放集电极尖顶余弦脉冲电流大小的两个参数。",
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
      "verifiedAnalysis": "尖顶余弦脉冲电流的波形与大小由最大脉冲电流 i_Cmax（教材记 I_cM）和导通角 θ_c 两个参数完全确定，判对。",
      "mappedKP": "CH4-余弦脉冲参数",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "欠压与临界状态下的尖顶余弦脉冲 $i_c(\\omega t)$ 完全由两个几何参数唯一确定：脉冲峰值 $i_{C\\max}$（教材记 $I_{cM}$）和半导通角 $\\theta_c$，判【对】。",
        "memoryHook": "尖顶余弦脉冲只需两参数：$I_{cM}$ 管高低、$\\theta_c$ 管宽窄。"
      }
    },
    {
      "id": "Q-CH4-19",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 19,
      "type": "judge",
      "stemText": "丙类谐振高频功率放大器的输出功率为P0=I²clmRp/2,当VCC、VBB、Uim一定时,RP越大,则P0也越大。",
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
      "verifiedAnalysis": "【高危口径实锤】标准公式 P_o = (1/2) I_c1m^2 R_p（含系数 1/2！）。随 R_p 增大功放由欠压经临界进入过压，过压后脉冲凹顶使 I_c1m 急剧下降，P_o 在临界点达最大后反而减小，故判错。",
      "mappedKP": "CH4-负载特性与P_o极值",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "formula",
        "subLabel": "公式判别",
        "relatedKnowledge": "【口径 K1 实锤】虽有 $P_o = \\frac{1}{2}I_{c1m}^2 R_p$，但 $I_{c1m}$ 不是常数：当 $R_p$ 增大越过临界点进入过压区后脉冲顶部凹陷导致 $I_{c1m}$ 陡降，$P_o$ 反而减小！临界点才是极大值，判【错】。",
        "memoryHook": "别被公式骗：$R_p$ 超临界进过压后 $I_{c1m}$ 暴跌，$P_o$ 反而变小！"
      }
    },
    {
      "id": "Q-CH4-20",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 20,
      "type": "judge",
      "stemText": "丙类谐振高频功放的动态线与低频电压放大器的交流负载线一样,也是一条直线。",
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
      "verifiedAnalysis": "【高频判断必考】丙类功放工作于大信号非线性折线区，动态特性曲线是【折线】而非直线（教材 P109），故判错。",
      "mappedKP": "CH4-动态特性曲线形状",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "【判断 J5 必考】丙类功放工作在大信号非线性折线区（跨截止区、放大区、饱和区），其动态特性曲线是【折线】（教材 P109），绝非低频甲类放大器的直线，判【错】。",
        "memoryHook": "低频甲类是直线，丙类大信号动态线必是【折线】，说直线判错！"
      }
    },
    {
      "id": "Q-CH4-21",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 21,
      "type": "judge",
      "stemText": "工作在欠压状态的丙类谐振高频功率放大器可以实现集电极调幅。",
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
      "verifiedAnalysis": "集电极调幅要求 U_cm 随 V_CC 线性变化，必须工作在【过压状态】；欠压状态实现的是基极调幅，故判错。",
      "mappedKP": "CH4-集电极调幅工作区",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "调幅工作区严格分工：集电极调幅要求 $U_{cm}$ 随 $V_{CC}$ 线性变化，必须工作在【过压状态】；基极调幅才工作在【欠压状态】，原题说欠压实现集电极调幅判【错】。",
        "memoryHook": "集电极调幅在【过压】，基极调幅在【欠压】，混搭秒判错！"
      }
    },
    {
      "id": "Q-CH4-22",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 22,
      "type": "judge",
      "stemText": "原工作于临界状态的丙类谐振高频功放,当其负载断开后,IC0、IC1和P0都减小。",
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
      "verifiedAnalysis": "原临界状态下负载断开相当于 R_p 剧增，功放进入深度过压状态，脉冲严重凹顶，导致 I_C0、I_c1m 和 P_o 均显著减小，判对。",
      "mappedKP": "CH4-负载开路现象",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "临界态突然断开负载（开路）等价于 $R_p\\to\\infty$，功放瞬间进入深度过压状态，集电极电流顶部严重下凹，因此 $I_{C0}$、$I_{c1m}$ 和 $P_o$ 全都减小，判【对】。",
        "memoryHook": "负载开路 = $R_p$ 暴增进深度过压 $\\Rightarrow I_{C0}, I_{c1m}, P_o$ 全减小！"
      }
    },
    {
      "id": "Q-CH4-23",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 23,
      "type": "judge",
      "stemText": "馈电电路的作用之一是为了减少电路的高频功率损耗。",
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
      "verifiedAnalysis": "馈电电路通过高频扼流圈与旁路电容实现直流通路与高频通路隔离，防止高频能量泄漏到电源造成损耗，判对。",
      "mappedKP": "CH4-馈电电路作用",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "馈电电路通过高频扼流圈阻挡高频电流进入电源、并用旁路电容构成高频低阻回路，核心作用之一就是防止高频功率消耗在电源内阻上、减少高频损耗，判【对】。",
        "memoryHook": "馈电隔直通交，防高频跑进电源白白损耗，判【对】。"
      }
    },
    {
      "id": "Q-CH4-24",
      "chapter": "第4章",
      "chapterCode": "CH4",
      "sourceFile": "第4章.html",
      "sourceIndex": 24,
      "type": "multi",
      "stemText": "欲使丙类谐振功放的工作状态由欠压→临界→过压,通过 可以实现。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "增大Ubm",
          "images": []
        },
        {
          "key": "B",
          "text": "增大VBB",
          "images": []
        },
        {
          "key": "C",
          "text": "增大VCC",
          "images": []
        },
        {
          "key": "D",
          "text": "增大RP",
          "images": []
        }
      ],
      "answer": "ABD",
      "rawAnalysis": "",
      "verifiedAnalysis": "【高危口径+判断/填空必考】增大 U_bm、增大 V_BB（代数值增大，即 |V_BB| 减小，教材 P109-110）、增大 R_p 均使状态由欠压→临界→过压；增大 V_CC 方向相反（过压→临界→欠压）。故选 ABD。",
      "mappedKP": "CH4-四大参数状态演变",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "【高危口径 K2 + 填空 F2 必考】由欠压→临界→过压：增大 $U_{bm}$、增大 $V_{BB}$（代数值增大，即 $|V_{BB}|$ 减小）、增大 $R_p$ 均可；唯独增大 $V_{CC}$ 方向相反（过→临→欠），故选 ABD。",
        "memoryHook": "增 $R_p$、$U_{bm}$、$V_{BB}$（代数值）全向过压走，唯独 $V_{CC}$ 反着走！"
      }
    }
  ]
};
})();
