// 由 hf_web/tools/sync_data.py 自动生成（Schema v1.0），请勿手工修改
(function () {
  window.HF_DATA = window.HF_DATA || {};
  window.HF_DATA.quizModules = window.HF_DATA.quizModules || {};
  window.HF_DATA.quizModules["quiz_ch3"] = {
  "schemaVersion": "1.0",
  "moduleId": "quiz_ch3",
  "chapterCode": "CH3",
  "chapter": "第3章",
  "status": "ready",
  "sourceFile": "第三章.html",
  "datasetVersion": "v1.0",
  "questionCount": 28,
  "imageCount": 4,
  "questions": [
    {
      "id": "Q-CH3-01",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 1,
      "type": "single",
      "stemText": "关于Y参数,下列描述不正确的是",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "Y参数是频率的复函数",
          "images": []
        },
        {
          "key": "B",
          "text": "Y参数与静态工作点有关",
          "images": []
        },
        {
          "key": "C",
          "text": "Y参数中的Yfe越小越好",
          "images": []
        },
        {
          "key": "D",
          "text": "Y参数是在短路条件下计算或测量得出的",
          "images": []
        }
      ],
      "answer": "C",
      "rawAnalysis": "",
      "verifiedAnalysis": "Y_fe 为正向传输导纳（跨导），决定放大能力，应越大越好；反向传输导纳 Y_re 才越小越好，故 C 不正确。",
      "mappedKP": "CH3-Y参数模型"
    },
    {
      "id": "Q-CH3-02",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 2,
      "type": "single",
      "stemText": "对于高频小信号放大器,常采用 进行分析",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "幂级数分析法",
          "images": []
        },
        {
          "key": "B",
          "text": "开关函数分析法",
          "images": []
        },
        {
          "key": "C",
          "text": "等效电路法",
          "images": []
        },
        {
          "key": "D",
          "text": "线性时变电路分析法",
          "images": []
        }
      ],
      "answer": "C",
      "rawAnalysis": "",
      "verifiedAnalysis": "高频小信号放大器工作在线性甲类小信号区，常用等效电路法（如 Y 参数、混合 π 参数等效电路）分析。",
      "mappedKP": "CH3-高频小信号分析法"
    },
    {
      "id": "Q-CH3-03",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 3,
      "type": "single",
      "stemText": "对于高频小信号放大器,下列表达式不正确的是",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "",
          "images": [
            {
              "origSrc": "./第三章_files/849217bec6517a6a7e4088abe65fc427.png",
              "relPath": "第三章_files/849217bec6517a6a7e4088abe65fc427.png",
              "suggestedFileName": "ch3_03_optA_1.png",
              "sizeBytes": 2350,
              "assetPath": "assets/quiz_images/ch3/ch3_03_optA_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "B",
          "text": "",
          "images": [
            {
              "origSrc": "./第三章_files/221a6bd6eaec42307a676b034e7569b2.png",
              "relPath": "第三章_files/221a6bd6eaec42307a676b034e7569b2.png",
              "suggestedFileName": "ch3_03_optB_1.png",
              "sizeBytes": 1575,
              "assetPath": "assets/quiz_images/ch3/ch3_03_optB_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "C",
          "text": "",
          "images": [
            {
              "origSrc": "./第三章_files/7b2efbe73fdd8a3690ea4e2a2d6253e0.png",
              "relPath": "第三章_files/7b2efbe73fdd8a3690ea4e2a2d6253e0.png",
              "suggestedFileName": "ch3_03_optC_1.png",
              "sizeBytes": 1348,
              "assetPath": "assets/quiz_images/ch3/ch3_03_optC_1.png",
              "dataUri": ""
            }
          ]
        },
        {
          "key": "D",
          "text": "",
          "images": [
            {
              "origSrc": "./第三章_files/fbb683169db6d6ec67dc959da8b4975e.png",
              "relPath": "第三章_files/fbb683169db6d6ec67dc959da8b4975e.png",
              "suggestedFileName": "ch3_03_optD_1.png",
              "sizeBytes": 3870,
              "assetPath": "assets/quiz_images/ch3/ch3_03_optD_1.png",
              "dataUri": ""
            }
          ]
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "对照单调谐放大器谐振电压增益、通频带与品质因数标准公式（注：期末不考画等效电路推导计算），B 项表达式错误。",
      "mappedKP": "CH3-单调谐放大器公式"
    },
    {
      "id": "Q-CH3-04",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 4,
      "type": "single",
      "stemText": "对于小信号调谐放大器,当回路谐振时,输入与输出电压的相位差",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "等于180o",
          "images": []
        },
        {
          "key": "B",
          "text": "不等于180o",
          "images": []
        },
        {
          "key": "C",
          "text": "超前",
          "images": []
        },
        {
          "key": "D",
          "text": "滞后",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "高频下晶体管正向传输导纳 Y_fe 为复数（含附加相移 φ_fe），谐振时输入输出相位差为 180°+φ_fe ≠ 180°。",
      "mappedKP": "CH3-调谐放大器相移"
    },
    {
      "id": "Q-CH3-05",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 5,
      "type": "single",
      "stemText": "小信号调谐放大器的矩形系数",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "大于1",
          "images": []
        },
        {
          "key": "B",
          "text": "小于1",
          "images": []
        },
        {
          "key": "C",
          "text": "等于1",
          "images": []
        },
        {
          "key": "D",
          "text": "等于零",
          "images": []
        }
      ],
      "answer": "A",
      "rawAnalysis": "",
      "verifiedAnalysis": "【高频判断必考】K_0.1 = B_0.1 / B_0.7 恒大于 1（单级单调谐约 9.95），越接近 1 选择性越好。",
      "mappedKP": "CH3-矩形系数K_0.1"
    },
    {
      "id": "Q-CH3-06",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 6,
      "type": "single",
      "stemText": "将单调谐小信号放大器级联后，将使 。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "总增益减小，总通频带增大",
          "images": []
        },
        {
          "key": "B",
          "text": "总增益增大，总通频带增大",
          "images": []
        },
        {
          "key": "C",
          "text": "总增益减小，总通频带减小",
          "images": []
        },
        {
          "key": "D",
          "text": "总增益增大，总通频带减小",
          "images": []
        }
      ],
      "answer": "D",
      "rawAnalysis": "",
      "verifiedAnalysis": "多级单调谐放大器级联后，总电压增益按乘积增大，总通频带 B_0.7(n) = B_0.7(1)·√(2^(1/n)-1) 变窄。",
      "mappedKP": "CH3-多级级联特性"
    },
    {
      "id": "Q-CH3-07",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 7,
      "type": "single",
      "stemText": "在电路参数相同的条件下，双调谐回路小信号放大器的性能比单调谐回路小信号放大器优越，主要是在于 。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "前者的电压增益高",
          "images": []
        },
        {
          "key": "B",
          "text": "前者的选择性好",
          "images": []
        },
        {
          "key": "C",
          "text": "前者的电路稳定性好",
          "images": []
        },
        {
          "key": "D",
          "text": "前者具有较宽的通频带，且选择性好",
          "images": []
        }
      ],
      "answer": "D",
      "rawAnalysis": "",
      "verifiedAnalysis": "参数相同时，双调谐放大器（临界耦合附近）兼具较宽的通频带与更陡峭的边带（更小的矩形系数、更好的选择性）。",
      "mappedKP": "CH3-双调谐与单调谐对比"
    },
    {
      "id": "Q-CH3-08",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 8,
      "type": "single",
      "stemText": "小信号调谐放大器不稳定的根本原因是 。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "增益太大",
          "images": []
        },
        {
          "key": "B",
          "text": "通频带太窄",
          "images": []
        },
        {
          "key": "C",
          "text": "晶体管Cb’c的反馈作用",
          "images": []
        },
        {
          "key": "D",
          "text": "谐振曲线太尖锐",
          "images": []
        }
      ],
      "answer": "C",
      "rawAnalysis": "",
      "verifiedAnalysis": "高频小信号调谐放大器产生自激不稳定的根本原因是晶体管集电结电容 C_b'c（对应 Y_re）引起的内部反向反馈。",
      "mappedKP": "CH3-稳定性与内部反馈"
    },
    {
      "id": "Q-CH3-09",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 9,
      "type": "single",
      "stemText": "高频小信号谐振放大器的核心工作特点是( )",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "大功率放大",
          "images": []
        },
        {
          "key": "B",
          "text": "选频放大微弱高频信号",
          "images": []
        },
        {
          "key": "C",
          "text": "无失真低频放大",
          "images": []
        },
        {
          "key": "D",
          "text": "产生高频振荡",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "高频小信号谐振放大器用于接收机前端，对微弱高频信号进行线性放大与选频滤波。",
      "mappedKP": "CH3-高频小信号功用"
    },
    {
      "id": "Q-CH3-10",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 10,
      "type": "single",
      "stemText": "高频小信号谐振放大器的负载采用的是( )",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "纯电阻负载",
          "images": []
        },
        {
          "key": "B",
          "text": "LC并联谐振回路",
          "images": []
        },
        {
          "key": "C",
          "text": "纯电容负载",
          "images": []
        },
        {
          "key": "D",
          "text": "纯电感负载",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "【高频判断必考】高频小信号谐振放大器集电极负载是 LC 并联谐振回路，而非低频放大器的纯电阻负载。",
      "mappedKP": "CH3-集电极选频负载"
    },
    {
      "id": "Q-CH3-11",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 11,
      "type": "single",
      "stemText": "品质因数Q值越大，谐振回路的( )",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "选频特性越好，通频带越窄",
          "images": []
        },
        {
          "key": "B",
          "text": "选频特性越好，通频带越宽",
          "images": []
        },
        {
          "key": "C",
          "text": "选频特性越差，通频带越窄",
          "images": []
        },
        {
          "key": "D",
          "text": "选频特性越差，通频带越宽",
          "images": []
        }
      ],
      "answer": "A",
      "rawAnalysis": "",
      "verifiedAnalysis": "由 B_0.7 = f_0 / Q_L 可知，Q 值越大谐振曲线越尖锐，选频特性越好，通频带越窄。",
      "mappedKP": "CH3-Q值与选频/带宽"
    },
    {
      "id": "Q-CH3-12",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 12,
      "type": "single",
      "stemText": "谐振放大器通频带的计算公式是( )",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "BW=f₀·Q",
          "images": []
        },
        {
          "key": "B",
          "text": "BW=f₀/Q",
          "images": []
        },
        {
          "key": "C",
          "text": "BW=Q/f₀",
          "images": []
        },
        {
          "key": "D",
          "text": "BW=2πf₀Q",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "单调谐回路 3 dB（0.707 倍）通频带标准公式为 BW = B_0.7 = f_0 / Q_L。",
      "mappedKP": "CH3-通频带公式"
    },
    {
      "id": "Q-CH3-13",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 13,
      "type": "single",
      "stemText": "高频分析晶体管电路时，小信号谐振放大器常用的等效模型是( )",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "h参数模型",
          "images": []
        },
        {
          "key": "B",
          "text": "Y参数模型",
          "images": []
        },
        {
          "key": "C",
          "text": "直流模型",
          "images": []
        },
        {
          "key": "D",
          "text": "低频微变模型",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "高频小信号放大器分析常用 Y 参数等效模型（亦用混合 π 模型），低频 h 参数模型不适用于高频段。",
      "mappedKP": "CH3-Y参数模型"
    },
    {
      "id": "Q-CH3-14",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 14,
      "type": "single",
      "stemText": "为减小晶体管、负载对谐振回路参数的影响，电路常采用( )",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "直接接入法",
          "images": []
        },
        {
          "key": "B",
          "text": "部分抽头接入法",
          "images": []
        },
        {
          "key": "C",
          "text": "串联接入法",
          "images": []
        },
        {
          "key": "D",
          "text": "短路接入法",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "采用变压器抽头或电容分压等部分接入法，可降低晶体管输出导纳和下级负载对谐振回路的阻尼，减小对 Q 值与 f_0 的影响。",
      "mappedKP": "CH3-部分接入法"
    },
    {
      "id": "Q-CH3-15",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 15,
      "type": "single",
      "stemText": "多级高频谐振放大器级联后，电路总通频带会( )",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "变宽",
          "images": []
        },
        {
          "key": "B",
          "text": "变窄",
          "images": []
        },
        {
          "key": "C",
          "text": "不变",
          "images": []
        },
        {
          "key": "D",
          "text": "随机变化",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "多级单调谐放大器级联后总通频带变窄（级数越多缩窄系数越小）。",
      "mappedKP": "CH3-多级级联带宽"
    },
    {
      "id": "Q-CH3-16",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 16,
      "type": "single",
      "stemText": "多级高频谐振放大器级联后，电路总电压增益会( )",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "增大",
          "images": []
        },
        {
          "key": "B",
          "text": "减小",
          "images": []
        },
        {
          "key": "C",
          "text": "不变",
          "images": []
        },
        {
          "key": "D",
          "text": "归零",
          "images": []
        }
      ],
      "answer": "A",
      "rawAnalysis": "",
      "verifiedAnalysis": "多级放大器级联后总电压增益为各级增益之积，因此总增益增大。",
      "mappedKP": "CH3-多级级联增益"
    },
    {
      "id": "Q-CH3-17",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 17,
      "type": "single",
      "stemText": "谐振放大器电压增益最大的工作状态是( )",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "回路失谐",
          "images": []
        },
        {
          "key": "B",
          "text": "回路谐振",
          "images": []
        },
        {
          "key": "C",
          "text": "低频状态",
          "images": []
        },
        {
          "key": "D",
          "text": "直流状态",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "LC 并联回路在谐振点 f=f_0 时呈现最大纯阻 R_p，因此此时放大器电压增益达到最大。",
      "mappedKP": "CH3-谐振最大增益"
    },
    {
      "id": "Q-CH3-18",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 18,
      "type": "single",
      "stemText": "通频带的定义是放大器增益下降到最大增益( )时的频率宽度",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "1倍",
          "images": []
        },
        {
          "key": "B",
          "text": "0.5倍",
          "images": []
        },
        {
          "key": "C",
          "text": "0.707倍",
          "images": []
        },
        {
          "key": "D",
          "text": "0.3倍",
          "images": []
        }
      ],
      "answer": "C",
      "rawAnalysis": "",
      "verifiedAnalysis": "通频带 B_0.7 定义为幅频特性下降到最大增益 1/√2 ≈ 0.707 倍（即下降 3 dB）时对应的频率宽度。",
      "mappedKP": "CH3-通频带定义"
    },
    {
      "id": "Q-CH3-19",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 19,
      "type": "single",
      "stemText": "谐振放大器矩形系数越小，说明( )",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "选频特性越理想",
          "images": []
        },
        {
          "key": "B",
          "text": "通频带越宽",
          "images": []
        },
        {
          "key": "C",
          "text": "增益越高",
          "images": []
        },
        {
          "key": "D",
          "text": "稳定性越好",
          "images": []
        }
      ],
      "answer": "A",
      "rawAnalysis": "",
      "verifiedAnalysis": "【高频判断必考】矩形系数 K_0.1 = B_0.1 / B_0.7 越小（越接近 1），幅频特性越接近理想矩形，选频特性越理想。",
      "mappedKP": "CH3-矩形系数K_0.1"
    },
    {
      "id": "Q-CH3-20",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 20,
      "type": "single",
      "stemText": "高频小信号谐振放大器工作在小信号状态的目的是( )",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "降低功耗",
          "images": []
        },
        {
          "key": "B",
          "text": "保证晶体管线性工作，避免非线性失真",
          "images": []
        },
        {
          "key": "C",
          "text": "拓宽频带",
          "images": []
        },
        {
          "key": "D",
          "text": "提高Q值",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "工作在小信号甲类线性区可保证放大过程不产生非线性失真，便于用线性等效电路分析。",
      "mappedKP": "CH3-小信号线性放大"
    },
    {
      "id": "Q-CH3-21",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 21,
      "type": "single",
      "stemText": "下列不属于高频小信号谐振放大器性能指标的是( )",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "电压增益",
          "images": []
        },
        {
          "key": "B",
          "text": "通频带",
          "images": []
        },
        {
          "key": "C",
          "text": "选频特性",
          "images": []
        },
        {
          "key": "D",
          "text": "最大输出功率",
          "images": []
        }
      ],
      "answer": "D",
      "rawAnalysis": "",
      "verifiedAnalysis": "高频小信号谐振放大器主要指标为电压增益、通频带、选择性（矩形系数）、稳定性与噪声系数；最大输出功率是第4章高频功放的核心指标。",
      "mappedKP": "CH3-小信号性能指标"
    },
    {
      "id": "Q-CH3-22",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 22,
      "type": "single",
      "stemText": "造成谐振回路Q值下降的主要原因是( )",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "减小负载",
          "images": []
        },
        {
          "key": "B",
          "text": "接入负载和器件损耗",
          "images": []
        },
        {
          "key": "C",
          "text": "增大LC参数",
          "images": []
        },
        {
          "key": "D",
          "text": "信号频率升高",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "接入信号源内阻、晶体管输出电阻、下级负载电阻及器件自身损耗均会增加回路总电导，导致有载 Q_L 下降。",
      "mappedKP": "CH3-回路Q值下降原因"
    },
    {
      "id": "Q-CH3-23",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 23,
      "type": "single",
      "stemText": "高频晶体管影响放大性能的主要寄生参数是( )",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "极间电容",
          "images": []
        },
        {
          "key": "B",
          "text": "导通电阻",
          "images": []
        },
        {
          "key": "C",
          "text": "直流电阻",
          "images": []
        },
        {
          "key": "D",
          "text": "引线电感",
          "images": []
        }
      ],
      "answer": "A",
      "rawAnalysis": "",
      "verifiedAnalysis": "高频下晶体管极间电容（尤其是集电结电容 C_b'c 与发射结电容 C_b'e）引起增益下降与内部反馈不稳定。",
      "mappedKP": "CH3-高频寄生参数"
    },
    {
      "id": "Q-CH3-24",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 24,
      "type": "single",
      "stemText": "高频小信号谐振放大器主要应用于无线电设备的( )",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "功放输出级",
          "images": []
        },
        {
          "key": "B",
          "text": "高频接收前端",
          "images": []
        },
        {
          "key": "C",
          "text": "电源电路",
          "images": []
        },
        {
          "key": "D",
          "text": "低频放大级",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "高频小信号谐振放大器主要用于无线电接收机的高频接收前端（高放）及中放级。",
      "mappedKP": "CH3-应用场景"
    },
    {
      "id": "Q-CH3-25",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 25,
      "type": "judge",
      "stemText": "晶体管Y 参数等效模型中的Yre越小越好",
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
      "verifiedAnalysis": "Y_re 表征集电极到基极的内部反向传输导纳，Y_re 越小内部反馈越弱、放大器越稳定，故判对。",
      "mappedKP": "CH3-Y_re与稳定性"
    },
    {
      "id": "Q-CH3-26",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 26,
      "type": "judge",
      "stemText": "双调谐回路放大器有两个单调谐回路，它们各自调谐在不同的频率上。",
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
      "verifiedAnalysis": "双调谐回路放大器的初级和次级两个回路通常调谐在同一中心频率 f_0 上（区别于参差调谐），故判错。",
      "mappedKP": "CH3-双调谐回路频率"
    },
    {
      "id": "Q-CH3-27",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 27,
      "type": "judge",
      "stemText": "中和法只能中和一个频率点而不能中和一个频段。",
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
      "verifiedAnalysis": "中和电容按特定工作频率下的 Y_re 抵消设计，故只能严格中和单一频率点而不能在整个宽频段完全中和，判对。",
      "mappedKP": "CH3-中和法局限性"
    },
    {
      "id": "Q-CH3-28",
      "chapter": "第3章",
      "chapterCode": "CH3",
      "sourceFile": "第三章.html",
      "sourceIndex": 28,
      "type": "judge",
      "stemText": "通过共射——共基级联组合电路的失配来提高选频放大器的稳定性的缺点是功率增益较小。",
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
      "verifiedAnalysis": "共射-共基级联组合电路既极大削弱了内部反馈、显著提高稳定性，又保持了较高的电压/功率增益（并不以牺牲增益为代价），故判错。",
      "mappedKP": "CH3-共射共基级联(Cascode)"
    }
  ]
};
})();
