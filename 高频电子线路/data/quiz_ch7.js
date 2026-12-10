// 由 hf_web/tools/sync_data.py 自动生成（Schema v1.0），请勿手工修改
(function () {
  window.HF_DATA = window.HF_DATA || {};
  window.HF_DATA.quizModules = window.HF_DATA.quizModules || {};
  window.HF_DATA.quizModules["quiz_ch7"] = {
  "schemaVersion": "1.0",
  "moduleId": "quiz_ch7",
  "chapterCode": "CH7",
  "chapter": "第7章",
  "status": "ready",
  "sourceFile": "第七章.html",
  "datasetVersion": "v1.0",
  "questionCount": 20,
  "imageCount": 28,
  "questions": [
    {
      "id": "Q-CH7-01",
      "chapter": "第7章",
      "chapterCode": "CH7",
      "sourceFile": "第七章.html",
      "sourceIndex": 1,
      "type": "single",
      "stemText": "低频调制信号为 $u_\\Omega(t)=U_{\\Omega m}\\cos(\\Omega t)$，载波输出信号 $u_c(t)=U_m\\cos(\\omega_c t)$，下列表达式中为调相信号的是",
      "stemImages": [
        {
          "origSrc": "./第七章_files/4b1497695660e4a091dd85447f2a0354.png",
          "relPath": "第七章_files/4b1497695660e4a091dd85447f2a0354.png",
          "suggestedFileName": "ch7_01_stem_1.png",
          "sizeBytes": 38504,
          "assetPath": "assets/quiz_images/ch7/ch7_01_stem_1.png",
          "dataUri": ""
        }
      ],
      "options": [
        {
          "key": "A",
          "text": "",
          "images": [
            {
              "origSrc": "./第七章_files/50ca5eb8fecbd34d30274ad960036ff1.png",
              "relPath": "第七章_files/50ca5eb8fecbd34d30274ad960036ff1.png",
              "suggestedFileName": "ch7_01_optA_1.png",
              "sizeBytes": 10886,
              "assetPath": "assets/quiz_images/ch7/ch7_01_optA_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "B",
          "text": "",
          "images": [
            {
              "origSrc": "./第七章_files/636159dfc1b170e9b693d7739d422452.png",
              "relPath": "第七章_files/636159dfc1b170e9b693d7739d422452.png",
              "suggestedFileName": "ch7_01_optB_1.png",
              "sizeBytes": 8527,
              "assetPath": "assets/quiz_images/ch7/ch7_01_optB_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "C",
          "text": "",
          "images": [
            {
              "origSrc": "./第七章_files/71e4a5c8c75b94f250e4539dfac1715c.png",
              "relPath": "第七章_files/71e4a5c8c75b94f250e4539dfac1715c.png",
              "suggestedFileName": "ch7_01_optC_1.png",
              "sizeBytes": 10106,
              "assetPath": "assets/quiz_images/ch7/ch7_01_optC_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "D",
          "text": "",
          "images": [
            {
              "origSrc": "./第七章_files/c407de4fc1ef327d4cced3108ec99f8e.png",
              "relPath": "第七章_files/c407de4fc1ef327d4cced3108ec99f8e.png",
              "suggestedFileName": "ch7_01_optD_1.png",
              "sizeBytes": 8868,
              "assetPath": "assets/quiz_images/ch7/ch7_01_optD_1.png",
              "dataUri": ""
            }
          ]
        }
      ],
      "answer": "C",
      "rawAnalysis": "",
      "verifiedAnalysis": "调相(PM)要求瞬时相位随调制信号线性变化；当 u_Ω(t)=U_Ωm cos(Ωt) 时，PM 波为 u(t)=U_m cos[ω_c t + m_p cos(Ωt)]，对应 C。",
      "mappedKP": "CH7-调相波表达式",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "formula",
        "subLabel": "公式判别",
        "relatedKnowledge": "调制信号为余弦 $u_\\Omega(t)=U_{\\Omega m}\\cos\\Omega t$ 时：调相（PM）要求附加相移直接正比于 $u_\\Omega(t)$，故为 $u_{PM}(t)=U_m\\cos[\\omega_c t + m_p\\cos(\\Omega t)]$（括号内仍是 $\\cos$）；若括号内变 $\\sin$ 则是积分后的调频波 FM，故秒选 C。",
        "memoryHook": "余弦调制：PM 括里仍写 $\\cos$，FM 积分才变 $\\sin$！"
      }
    },
    {
      "id": "Q-CH7-02",
      "chapter": "第7章",
      "chapterCode": "CH7",
      "sourceFile": "第七章.html",
      "sourceIndex": 2,
      "type": "single",
      "stemText": "变容二极管直接调频电路中，变容二极管应工作在（ ）偏置状态。",
      "stemImages": [
        {
          "origSrc": "./第七章_files/b228ca8a84f9227d326b08ccf9fbc944.png",
          "relPath": "第七章_files/b228ca8a84f9227d326b08ccf9fbc944.png",
          "suggestedFileName": "ch7_02_stem_1.png",
          "sizeBytes": 25570,
          "assetPath": "assets/quiz_images/ch7/ch7_02_stem_1.png",
          "dataUri": ""
        }
      ],
      "options": [
        {
          "key": "A",
          "text": "正向",
          "images": []
        },
        {
          "key": "B",
          "text": "零",
          "images": []
        },
        {
          "key": "C",
          "text": "反向",
          "images": []
        },
        {
          "key": "D",
          "text": "上述情况都可以",
          "images": []
        }
      ],
      "answer": "C",
      "rawAnalysis": "",
      "verifiedAnalysis": "变容二极管利用 PN 结势垒电容随反偏压变化实现调频，必须工作在【反向】偏置状态，避免正向导通。",
      "mappedKP": "CH7-变容二极管偏置",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "变容二极管直接调频利用 PN 结势垒电容随反偏压变化的特性改变振荡器谐振频率，必须始终处于【反向】偏置状态，防止正向导通破坏回路 $Q$ 值。",
        "memoryHook": "变容二极管必加【反向】偏置，正向导通直接废掉！"
      }
    },
    {
      "id": "Q-CH7-03",
      "chapter": "第7章",
      "chapterCode": "CH7",
      "sourceFile": "第七章.html",
      "sourceIndex": 3,
      "type": "single",
      "stemText": "间接调频是利用调相来实现调频的，但它应先对调制信号进行（ ）。",
      "stemImages": [
        {
          "origSrc": "./第七章_files/c47677c7e8bd8fddeb853ea62a3dbedf.png",
          "relPath": "第七章_files/c47677c7e8bd8fddeb853ea62a3dbedf.png",
          "suggestedFileName": "ch7_03_stem_1.png",
          "sizeBytes": 27677,
          "assetPath": "assets/quiz_images/ch7/ch7_03_stem_1.png",
          "dataUri": ""
        }
      ],
      "options": [
        {
          "key": "A",
          "text": "放大",
          "images": []
        },
        {
          "key": "B",
          "text": "微分",
          "images": []
        },
        {
          "key": "C",
          "text": "积分",
          "images": []
        },
        {
          "key": "D",
          "text": "移相90度",
          "images": []
        }
      ],
      "answer": "C",
      "rawAnalysis": "",
      "verifiedAnalysis": "FM 波附加相移是调制信号的积分，因此间接调频先对调制信号 u_Ω(t) 进行【积分】，再送入调相电路。",
      "mappedKP": "CH7-间接调频原理",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "FM 波的附加相移 $\\Delta\\varphi(t) = k_f\\int u_\\Omega(t)\\,dt$ 是调制信号的积分；因此用调相电路间接实现调频时，必须先对调制信号进行【积分】再送入调相器。",
        "memoryHook": "间接调频口诀：先【积分】、后调相（微分就反了）！"
      }
    },
    {
      "id": "Q-CH7-04",
      "chapter": "第7章",
      "chapterCode": "CH7",
      "sourceFile": "第七章.html",
      "sourceIndex": 4,
      "type": "single",
      "stemText": "采用频率-相位变换网络和相位检波器的鉴频器称为（ ）鉴频器。",
      "stemImages": [
        {
          "origSrc": "./第七章_files/a2cd966e7f1fb0008611b9ea9ca9c4bc.png",
          "relPath": "第七章_files/a2cd966e7f1fb0008611b9ea9ca9c4bc.png",
          "suggestedFileName": "ch7_04_stem_1.png",
          "sizeBytes": 27982,
          "assetPath": "assets/quiz_images/ch7/ch7_04_stem_1.png",
          "dataUri": ""
        }
      ],
      "options": [
        {
          "key": "A",
          "text": "斜率",
          "images": []
        },
        {
          "key": "B",
          "text": "脉冲计数式",
          "images": []
        },
        {
          "key": "C",
          "text": "锁相",
          "images": []
        },
        {
          "key": "D",
          "text": "相位",
          "images": []
        }
      ],
      "answer": "D",
      "rawAnalysis": "",
      "verifiedAnalysis": "相位鉴频器由频-相变换网络（耦合双回路）和相位检波器（叠加型包络检波）组成，故选 D。",
      "mappedKP": "CH7-相位鉴频器组成",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "由“频率-相位变换网络（互感耦合双调谐回路）+ 相位检波器（双二极管叠加包络检波）”构成的鉴频器称为【相位】鉴频器。",
        "memoryHook": "频-相变换 + 相位检波 = 【相位】鉴频器，见名知意！"
      }
    },
    {
      "id": "Q-CH7-05",
      "chapter": "第7章",
      "chapterCode": "CH7",
      "sourceFile": "第七章.html",
      "sourceIndex": 5,
      "type": "single",
      "stemText": "如载波信号为 $u_c(t)=\\sin(2\\pi\\times 10^6 t)$，已调制波数学表达式为 $u(t)=\\sin(2\\pi\\times 10^6 t + 3\\sin 2\\pi\\times 10^3 t)$，则该已调波为",
      "stemImages": [
        {
          "origSrc": "./第七章_files/ea2bea9400f4bfa1dda555e66ee93136.png",
          "relPath": "第七章_files/ea2bea9400f4bfa1dda555e66ee93136.png",
          "suggestedFileName": "ch7_05_stem_1.png",
          "sizeBytes": 15262,
          "assetPath": "assets/quiz_images/ch7/ch7_05_stem_1.png",
          "dataUri": ""
        }
      ],
      "options": [
        {
          "key": "A",
          "text": "DSB波",
          "images": []
        },
        {
          "key": "B",
          "text": "AM波",
          "images": []
        },
        {
          "key": "C",
          "text": "SSB波",
          "images": []
        },
        {
          "key": "D",
          "text": "调角波",
          "images": []
        }
      ],
      "answer": "D",
      "rawAnalysis": "",
      "verifiedAnalysis": "振幅恒定且相位随调制信号变化，未指明原调制信号波形（余弦对应 FM、正弦对应 PM），统称为【调角波】，选 D。",
      "mappedKP": "CH7-调角波识别",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "formula",
        "subLabel": "公式判别",
        "relatedKnowledge": "观察表达式 $u(t)=\\sin(2\\pi\\times 10^6 t + 3\\sin 2\\pi\\times 10^3 t)$：外部振幅恒为 1（等幅，排除 AM/DSB/SSB），仅相位项受调制；未给定原调制波是正弦还是余弦时无法单判 FM 或 PM，统称【调角波】。",
        "memoryHook": "振幅不动、相位在动、又没给原调制波形 $\\Rightarrow$ 统称【调角波】！"
      }
    },
    {
      "id": "Q-CH7-06",
      "chapter": "第7章",
      "chapterCode": "CH7",
      "sourceFile": "第七章.html",
      "sourceIndex": 6,
      "type": "single",
      "stemText": "关于直接调频和间接调频的说法正确的是 。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "直接调频是用调制信号去控制振荡器的工作状态",
          "images": []
        },
        {
          "key": "B",
          "text": "间接调频的频偏小，但中心频率比较稳定",
          "images": []
        },
        {
          "key": "C",
          "text": "直接调频的频偏小，但中心频率稳定度好",
          "images": []
        },
        {
          "key": "D",
          "text": "间接调频的频偏大，但中心频率稳定度好",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "直接调频频偏大但中心频率稳定度差；间接调频可采用晶振作载波，中心频率稳定度高但直接得到的频偏较小，选 B。",
      "mappedKP": "CH7-直接与间接调频对比",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "两种调频核心优缺点对比：直接调频（如变容管）频偏大但中心频率稳定度差；间接调频（晶振载波+积分调相）中心频率稳定度高但直接得到的频偏小，故选 B。",
        "memoryHook": "直接调频频偏大、稳频差；间接调频稳频高、频偏小！"
      }
    },
    {
      "id": "Q-CH7-07",
      "chapter": "第7章",
      "chapterCode": "CH7",
      "sourceFile": "第七章.html",
      "sourceIndex": 7,
      "type": "single",
      "stemText": "下列有关斜率鉴频器的描述，不正确的是 。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "利用LC回路处于失谐时的倾斜部分实现波形变换",
          "images": []
        },
        {
          "key": "B",
          "text": "单失谐回路斜率鉴频器线性度差，失真较大",
          "images": []
        },
        {
          "key": "C",
          "text": "输入调频波中心频率fc等于LC并联回路的谐振频率",
          "images": []
        },
        {
          "key": "D",
          "text": "双失谐回路斜率鉴频器的上、下两回路谐振于fc两侧",
          "images": []
        }
      ],
      "answer": "C",
      "rawAnalysis": "",
      "verifiedAnalysis": "斜率鉴频器利用 LC 回路失谐段斜率实现频-幅变换，回路谐振频率必须偏离载频 f_c（不能等于 f_c），故 C 不正确。",
      "mappedKP": "CH7-斜率鉴频器原理",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "斜率鉴频器必须利用 LC 回路失谐段幅频曲线的倾斜斜率完成频-幅变换，故回路谐振频率必须偏离调频波中心频率 $f_c$；称“$f_c$ 等于回路谐振频率”的 C 项必错。",
        "memoryHook": "斜率鉴频靠“失谐斜坡”，回路绝不能谐振在 $f_c$ 上！"
      }
    },
    {
      "id": "Q-CH7-08",
      "chapter": "第7章",
      "chapterCode": "CH7",
      "sourceFile": "第七章.html",
      "sourceIndex": 8,
      "type": "single",
      "stemText": "在互感耦合相位鉴频器中， 起波形变换的作用。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "初级回路",
          "images": [
            {
              "origSrc": "./第七章_files/73770bf2d0df6e4c0a3d51195a6f45e3.png",
              "relPath": "第七章_files/73770bf2d0df6e4c0a3d51195a6f45e3.png",
              "suggestedFileName": "ch7_08_optA_1.png",
              "sizeBytes": 3332,
              "assetPath": "assets/quiz_images/ch7/ch7_08_optA_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "B",
          "text": "次级回路",
          "images": [
            {
              "origSrc": "./第七章_files/952097e98893f45fff50cb2db67c88a6.png",
              "relPath": "第七章_files/952097e98893f45fff50cb2db67c88a6.png",
              "suggestedFileName": "ch7_08_optB_1.png",
              "sizeBytes": 3516,
              "assetPath": "assets/quiz_images/ch7/ch7_08_optB_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "C",
          "text": "双耦合回路",
          "images": []
        },
        {
          "key": "D",
          "text": "二极管D",
          "images": []
        }
      ],
      "answer": "C",
      "rawAnalysis": "",
      "verifiedAnalysis": "互感耦合相位鉴频器中由初、次级【双耦合回路】共同完成 FM→PM-FM→AM-FM 的波形变换，选 C。",
      "mappedKP": "CH7-相位鉴频器波形变换",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "互感耦合相位鉴频器与比例鉴频器中，初级与次级共同组成的【双耦合回路】完成频-相变换并经矢量叠加产生 AM-FM 波，起核心波形变换作用。",
        "memoryHook": "相位/比例鉴频波形变换靠【双耦合回路】，单靠初级/次级都不行。"
      }
    },
    {
      "id": "Q-CH7-09",
      "chapter": "第7章",
      "chapterCode": "CH7",
      "sourceFile": "第七章.html",
      "sourceIndex": 9,
      "type": "single",
      "stemText": "互感耦合相位鉴频器鉴频特性曲线是 。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "S曲线",
          "images": []
        },
        {
          "key": "B",
          "text": "回路幅频曲线",
          "images": [
            {
              "origSrc": "./第七章_files/73770bf2d0df6e4c0a3d51195a6f45e3.png",
              "relPath": "第七章_files/73770bf2d0df6e4c0a3d51195a6f45e3.png",
              "suggestedFileName": "ch7_09_optB_1.png",
              "sizeBytes": 3332,
              "assetPath": "assets/quiz_images/ch7/ch7_09_optB_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "C",
          "text": "回路幅频曲线",
          "images": [
            {
              "origSrc": "./第七章_files/952097e98893f45fff50cb2db67c88a6.png",
              "relPath": "第七章_files/952097e98893f45fff50cb2db67c88a6.png",
              "suggestedFileName": "ch7_09_optC_1.png",
              "sizeBytes": 3516,
              "assetPath": "assets/quiz_images/ch7/ch7_09_optC_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "D",
          "text": "正弦曲线",
          "images": []
        }
      ],
      "answer": "A",
      "rawAnalysis": "",
      "verifiedAnalysis": "互感耦合相位鉴频器的输出电压 u_o 随瞬时频率 f 变化的鉴频特性曲线呈【S 曲线】，选 A。",
      "mappedKP": "CH7-鉴频特性S曲线",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "diagram",
        "subLabel": "识图看波",
        "relatedKnowledge": "看鉴频特性曲线特征：输出电压 $u_o$ 随瞬时频率 $f$ 变化，在中心频率 $f_c$ 处过零点、两侧正负对称先升后降，形状酷似字母 S，称为【S 曲线】（相位鉴频在二四象限，比例鉴频在一三象限）。",
        "memoryHook": "鉴频输出随频率变化认准过零对称的【S 曲线】！"
      }
    },
    {
      "id": "Q-CH7-10",
      "chapter": "第7章",
      "chapterCode": "CH7",
      "sourceFile": "第七章.html",
      "sourceIndex": 10,
      "type": "single",
      "stemText": "比较互感耦合相位鉴频器与比例鉴频器，不正确的描述是 。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "相位鉴频器不具有限幅功能",
          "images": []
        },
        {
          "key": "B",
          "text": "比例鉴频器具有鉴频和限幅功能",
          "images": []
        },
        {
          "key": "C",
          "text": "两鉴频器的鉴频曲线同相",
          "images": []
        },
        {
          "key": "D",
          "text": "两鉴频器的鉴频曲线反相",
          "images": []
        }
      ],
      "answer": "C",
      "rawAnalysis": "",
      "verifiedAnalysis": "【高危口径实锤】比例鉴频器将 D_2 反接并取 u_o=(1/2)K_d(|U̇_D2|-|U̇_D1|)：f>f_c 时 u_o>0、f<f_c 时 u_o<0；而相位鉴频器 u_o=K_d(|U̇_D1|-|U̇_D2|)，两者鉴频 S 曲线【反相】！故 C（称同相）不正确。",
      "mappedKP": "CH7-相位与比例鉴频器对比",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "【高危口径 K4 必考】相位鉴频器无限幅功能、$u_o=K_d(|\\dot{U}_{D1}|-|\\dot{U}_{D2}|)$；比例鉴频器因并大电容 $C_0$ 且 $D_2$ 反接，兼具鉴频与自动限幅、$u_o=\\frac{1}{2}K_d(|\\dot{U}_{D2}|-|\\dot{U}_{D1}|)$，两者 S 曲线【反相】！称“同相”的 C 必错。",
        "memoryHook": "比例鉴频自带限幅，且与相位鉴频 S 曲线【反相】半幅！"
      }
    },
    {
      "id": "Q-CH7-11",
      "chapter": "第7章",
      "chapterCode": "CH7",
      "sourceFile": "第七章.html",
      "sourceIndex": 11,
      "type": "single",
      "stemText": "在如图所示的斜率鉴频器中，a点波形是 。",
      "stemImages": [
        {
          "origSrc": "./第七章_files/65fafd88417b8fcd854966f12f292d7a.png",
          "relPath": "第七章_files/65fafd88417b8fcd854966f12f292d7a.png",
          "suggestedFileName": "ch7_11_stem_1.png",
          "sizeBytes": 11780,
          "assetPath": "assets/quiz_images/ch7/ch7_11_stem_1.png",
          "dataUri": ""
        }
      ],
      "options": [
        {
          "key": "A",
          "text": "",
          "images": [
            {
              "origSrc": "./第七章_files/1c3569ac9fcb40914b9079604ae844c9.png",
              "relPath": "第七章_files/1c3569ac9fcb40914b9079604ae844c9.png",
              "suggestedFileName": "ch7_11_optA_1.png",
              "sizeBytes": 14648,
              "assetPath": "assets/quiz_images/ch7/ch7_11_optA_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "B",
          "text": "",
          "images": [
            {
              "origSrc": "./第七章_files/879a53e1acb4ebdf83f6ccd9ccff4a78.png",
              "relPath": "第七章_files/879a53e1acb4ebdf83f6ccd9ccff4a78.png",
              "suggestedFileName": "ch7_11_optB_1.png",
              "sizeBytes": 2019,
              "assetPath": "assets/quiz_images/ch7/ch7_11_optB_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "C",
          "text": "",
          "images": [
            {
              "origSrc": "./第七章_files/63931899a0c5da18ec8f360b8655f5b6.png",
              "relPath": "第七章_files/63931899a0c5da18ec8f360b8655f5b6.png",
              "suggestedFileName": "ch7_11_optC_1.png",
              "sizeBytes": 8248,
              "assetPath": "assets/quiz_images/ch7/ch7_11_optC_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "D",
          "text": "",
          "images": [
            {
              "origSrc": "./第七章_files/b07e1b4b88352db401b720b03eda9177.png",
              "relPath": "第七章_files/b07e1b4b88352db401b720b03eda9177.png",
              "suggestedFileName": "ch7_11_optD_1.png",
              "sizeBytes": 2191,
              "assetPath": "assets/quiz_images/ch7/ch7_11_optD_1.png",
              "dataUri": ""
            }
          ]
        }
      ],
      "answer": "A",
      "rawAnalysis": "",
      "verifiedAnalysis": "斜率鉴频器经频-幅线性变换后（a 点）将等幅 FM 波变换为包络随频率变化的调幅调频波（AM-FM），选 A。",
      "mappedKP": "CH7-斜率鉴频波形",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "diagram",
        "subLabel": "识图看波",
        "relatedKnowledge": "看斜率鉴频电路图定位 a 点：a 点位于失谐 LC 回路之后、二极管包络检波之前，此时等幅 FM 波已被频-幅变换为“高频疏密变化 + 上下包络起伏”的【调幅调频波（AM-FM）】，对照波形图选 A。",
        "memoryHook": "看图找 a 点在检波前：高频包络起伏 + 疏密变化 = AM-FM 波！"
      }
    },
    {
      "id": "Q-CH7-12",
      "chapter": "第7章",
      "chapterCode": "CH7",
      "sourceFile": "第七章.html",
      "sourceIndex": 12,
      "type": "single",
      "stemText": "对于互感耦合相位鉴频器 $L_1C_1$ 和 $L_2C_2$ 两个谐振回路，下述关系正确的是 。式中f1为调频波的中心频率，f1 和f2分别为 $L_1C_1$ 和 $L_2C_2$ 的谐振频率。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "$f_1<f_1<f_2$",
          "images": []
        },
        {
          "key": "B",
          "text": "$f_2<f_1<f_1$",
          "images": []
        },
        {
          "key": "C",
          "text": "$f_1=f_1=f_2$",
          "images": []
        },
        {
          "key": "D",
          "text": "$f_1\\ne f_1\\ne f_2$",
          "images": []
        }
      ],
      "answer": "C",
      "rawAnalysis": "",
      "verifiedAnalysis": "互感耦合相位鉴频器要求初级回路 L_1C_1 与次级回路 L_2C_2 均调谐在输入调频波中心频率 f_c 上（原题学习通将 f_c 误印为首个 f_1），即 f_c = f_1 = f_2，选 C。",
      "mappedKP": "CH7-相位鉴频器谐振条件",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "formula",
        "subLabel": "公式判别",
        "relatedKnowledge": "互感耦合相位鉴频器（与比例鉴频器）的两个回路必须共同调谐在输入调频波中心频率 $f_c$ 上，即 $f_c = f_1 = f_2$（原题印刷把首个 $f_c$ 印成 $f_1$，牢记三者全相等选 C）。",
        "memoryHook": "相位鉴频双回路全谐振于中心频率：$f_c = f_1 = f_2$ 选 C！"
      }
    },
    {
      "id": "Q-CH7-13",
      "chapter": "第7章",
      "chapterCode": "CH7",
      "sourceFile": "第七章.html",
      "sourceIndex": 13,
      "type": "single",
      "stemText": "对于变容二极管直接调频电路，下列描述不正确的是 。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "",
          "images": [
            {
              "origSrc": "./第七章_files/ae9c9033ce0b5c3ffbf155f775ebbfbc.png",
              "relPath": "第七章_files/ae9c9033ce0b5c3ffbf155f775ebbfbc.png",
              "suggestedFileName": "ch7_13_optA_1.png",
              "sizeBytes": 4766,
              "assetPath": "assets/quiz_images/ch7/ch7_13_optA_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "B",
          "text": "",
          "images": [
            {
              "origSrc": "./第七章_files/2686491ff7a2bc921426a6fcb64684d1.png",
              "relPath": "第七章_files/2686491ff7a2bc921426a6fcb64684d1.png",
              "suggestedFileName": "ch7_13_optB_1.png",
              "sizeBytes": 6089,
              "assetPath": "assets/quiz_images/ch7/ch7_13_optB_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "C",
          "text": "",
          "images": [
            {
              "origSrc": "./第七章_files/f6eab342914153fd227e7e26a09f71e5.png",
              "relPath": "第七章_files/f6eab342914153fd227e7e26a09f71e5.png",
              "suggestedFileName": "ch7_13_optC_1.png",
              "sizeBytes": 6352,
              "assetPath": "assets/quiz_images/ch7/ch7_13_optC_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "D",
          "text": "",
          "images": [
            {
              "origSrc": "./第七章_files/f63b5c138e7809db4f0877ecb99e0e8d.png",
              "relPath": "第七章_files/f63b5c138e7809db4f0877ecb99e0e8d.png",
              "suggestedFileName": "ch7_13_optD_1.png",
              "sizeBytes": 6354,
              "assetPath": "assets/quiz_images/ch7/ch7_13_optD_1.png",
              "dataUri": ""
            }
          ]
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "对照变容二极管直接调频电路线性调制条件（γ=2 理想线性）、接入方式与频偏/失真关系，B 项描述不正确。",
      "mappedKP": "CH7-变容管直接调频特性",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "变容二极管直接调频核心规律：超突变结（结电容指数 $\\gamma=2$）才满足严格线性调制；部分接入可提高频率稳定度但会减小最大频偏，对照选项 B 违背上述规律而不正确。",
        "memoryHook": "变容管直接调频记两条：$\\gamma=2$ 线性最好，部分接入稳频但降频偏。"
      }
    },
    {
      "id": "Q-CH7-14",
      "chapter": "第7章",
      "chapterCode": "CH7",
      "sourceFile": "第七章.html",
      "sourceIndex": 14,
      "type": "single",
      "stemText": "对于变容二极管直接调频电路，下列表达式中不正确的是 。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "",
          "images": [
            {
              "origSrc": "./第七章_files/f7341021e9d3c96064cec22260272756.png",
              "relPath": "第七章_files/f7341021e9d3c96064cec22260272756.png",
              "suggestedFileName": "ch7_14_optA_1.png",
              "sizeBytes": 1969,
              "assetPath": "assets/quiz_images/ch7/ch7_14_optA_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "B",
          "text": "",
          "images": [
            {
              "origSrc": "./第七章_files/d9dc5de65956119202f3d821bfc33b44.png",
              "relPath": "第七章_files/d9dc5de65956119202f3d821bfc33b44.png",
              "suggestedFileName": "ch7_14_optB_1.png",
              "sizeBytes": 1554,
              "assetPath": "assets/quiz_images/ch7/ch7_14_optB_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "C",
          "text": "",
          "images": [
            {
              "origSrc": "./第七章_files/b7eaebcc0d7611814f4ec505639da4c7.png",
              "relPath": "第七章_files/b7eaebcc0d7611814f4ec505639da4c7.png",
              "suggestedFileName": "ch7_14_optC_1.png",
              "sizeBytes": 1407,
              "assetPath": "assets/quiz_images/ch7/ch7_14_optC_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "D",
          "text": "",
          "images": [
            {
              "origSrc": "./第七章_files/8cc75f21a6a8b368adbe9b1b40b34c9d.png",
              "relPath": "第七章_files/8cc75f21a6a8b368adbe9b1b40b34c9d.png",
              "suggestedFileName": "ch7_14_optD_1.png",
              "sizeBytes": 1447,
              "assetPath": "assets/quiz_images/ch7/ch7_14_optD_1.png",
              "dataUri": ""
            }
          ]
        }
      ],
      "answer": "D",
      "rawAnalysis": "",
      "verifiedAnalysis": "对照变容二极管结电容公式 C_j = C_jQ / (1 + u_Ω/U_0)^γ 与瞬时频偏表达式，D 项表达式不正确。",
      "mappedKP": "CH7-变容管直接调频公式",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "formula",
        "subLabel": "公式判别",
        "relatedKnowledge": "核对变容二极管结电容与瞬时频率式：$C_j = C_{jQ}/(1 + u_\\Omega/U_0)^\\gamma$、$f(t)=\\frac{1}{2\\pi\\sqrt{LC_\\Sigma}}$；当 $\\gamma=2$ 时 $f(t)$ 与 $u_\\Omega(t)$ 成严格线性关系。对照四式即可排除指数或系数错误的 D 项。",
        "memoryHook": "紧盯结电容幂次 $\\gamma$ 与 $f=1/(2\\pi\\sqrt{LC})$，错式 D 直接排。"
      }
    },
    {
      "id": "Q-CH7-15",
      "chapter": "第7章",
      "chapterCode": "CH7",
      "sourceFile": "第七章.html",
      "sourceIndex": 15,
      "type": "judge",
      "stemText": "调角信号的频谱包含无限对边频分量，它的频谱带宽趋于无穷大。",
      "stemImages": [
        {
          "origSrc": "./第七章_files/45e13935b2c08247978a83a28b483a20.png",
          "relPath": "第七章_files/45e13935b2c08247978a83a28b483a20.png",
          "suggestedFileName": "ch7_15_stem_1.png",
          "sizeBytes": 27313,
          "assetPath": "assets/quiz_images/ch7/ch7_15_stem_1.png",
          "dataUri": ""
        }
      ],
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
      "verifiedAnalysis": "【高频判断必考】由贝塞尔函数展开知，理论上调角波包含无限多对边频分量，理论频谱宽度为无穷大，判对。",
      "mappedKP": "CH7-调角波理论带宽",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "【判断 J10 必考】由贝塞尔函数展开知，单音调角波理论上包含无穷多对边频分量（$f_c \\pm nF$），理论频谱宽度为【无限大】（工程才按卡森公式截断），判【对】。",
        "memoryHook": "调角波理论带宽 = 无穷大（工程才用卡森公式截断），判【对】！"
      }
    },
    {
      "id": "Q-CH7-16",
      "chapter": "第7章",
      "chapterCode": "CH7",
      "sourceFile": "第七章.html",
      "sourceIndex": 16,
      "type": "judge",
      "stemText": "调频波的特点是振幅不变，频率相位都同时随时间发生变化。",
      "stemImages": [
        {
          "origSrc": "./第七章_files/b7febd65408094dfe65519f3823d9c89.png",
          "relPath": "第七章_files/b7febd65408094dfe65519f3823d9c89.png",
          "suggestedFileName": "ch7_16_stem_1.png",
          "sizeBytes": 25458,
          "assetPath": "assets/quiz_images/ch7/ch7_16_stem_1.png",
          "dataUri": ""
        }
      ],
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
      "verifiedAnalysis": "【高频判断/填空必考】调频波是等幅波（振幅不变），因相位是频率的积分，频率变化必同时引起瞬时相位变化，判对。",
      "mappedKP": "CH7-调频波定义与特点",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "【判断 J8 + 填空 F1 必考】调频波是等幅波（振幅不变），瞬时频率随调制信号线性变化；因瞬时相位是瞬时角频率的积分，频率变必然带动相位同时随时间变化，判【对】。",
        "memoryHook": "FM 波振幅不变，频率和相位是一体两面同时变，判【对】！"
      }
    },
    {
      "id": "Q-CH7-17",
      "chapter": "第7章",
      "chapterCode": "CH7",
      "sourceFile": "第七章.html",
      "sourceIndex": 17,
      "type": "judge",
      "stemText": "直接调频电路实际上就是一个瞬时频率受调制信号控制的振荡器。",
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
      "verifiedAnalysis": "直接调频用调制信号直接控制振荡器回路电抗参数，使其瞬时振荡频率随调制信号线性变化，判对。",
      "mappedKP": "CH7-直接调频定义",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "直接调频就是把调制信号直接加到振荡器谐振回路的电抗元件（如变容二极管）上，直接控制振荡器的瞬时振荡频率，本质即压控振荡器（VCO），判【对】。",
        "memoryHook": "直接调频 = 调制信号直接控频的振荡器（VCO），判【对】。"
      }
    },
    {
      "id": "Q-CH7-18",
      "chapter": "第7章",
      "chapterCode": "CH7",
      "sourceFile": "第七章.html",
      "sourceIndex": 18,
      "type": "judge",
      "stemText": "调频有两种方法，分别称为直接调频和间接调频。",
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
      "verifiedAnalysis": "调频方法分为直接调频和间接调频两大类，判对。",
      "mappedKP": "CH7-调频方法分类",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "实现频率调制的两大基本方法：直接调频（调制信号直控振荡频率）和间接调频（调制信号先积分再调相），判【对】。",
        "memoryHook": "调频就两条路：直接调频与间接调频，判【对】。"
      }
    },
    {
      "id": "Q-CH7-19",
      "chapter": "第7章",
      "chapterCode": "CH7",
      "sourceFile": "第七章.html",
      "sourceIndex": 19,
      "type": "judge",
      "stemText": "调频波的调频指数与调制信号幅度成正比，与调制信号频率成反比。",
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
      "verifiedAnalysis": "m_f = Δω_m / Ω = (k_f U_Ωm) / Ω，与调制信号幅度 U_Ωm 成正比，与调制信号频率 Ω 成反比，判对。",
      "mappedKP": "CH7-调频指数m_f规律",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "调频指数 $m_f = \\frac{\\Delta f_m}{F} = \\frac{k_f U_{\\Omega m}}{2\\pi F}$：与调制信号幅度 $U_{\\Omega m}$ 成正比、与调制信号频率 $F$ 成反比（注意对比 PM 的 $m_p=k_p U_{\\Omega m}$ 与 $F$ 无关），判【对】。",
        "memoryHook": "$m_f$ 与幅成正比、与频成反比；$m_p$ 与频无关！"
      }
    },
    {
      "id": "Q-CH7-20",
      "chapter": "第7章",
      "chapterCode": "CH7",
      "sourceFile": "第七章.html",
      "sourceIndex": 20,
      "type": "judge",
      "stemText": "调频波的调频指数和调幅波的调幅度一样，不能超过1，否则会出现调制失真。",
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
      "verifiedAnalysis": "【高频判断必考】正常 AM 要求 0 < m_a ≤ 1（超过 1 过调幅失真），但调频指数 m_f 与调相指数 m_p 可以大于 1，无 ≤ 1 限制，故判错。",
      "mappedKP": "CH7-调制指数取值范围",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "【判断 J9 必考】仅普通调幅波 AM 要求 $0<m_a\\le 1$（超 1 过调幅失真）；角度调制 FM 的 $m_f$ 与 PM 的 $m_p$ 均【可以大于 1】（如宽带 FM 的 $m_f=5$ 或 $10$ 完全正常），原题判【错】。",
        "memoryHook": "只有 AM 限 $m_a\\le 1$，FM/PM 的 $m_f, m_p$ 可大于 1，说不能超 1 判错！"
      }
    }
  ]
};
})();
