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
      "mappedKP": "CH3-Y参数模型",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "高频 Y 参数是与频率和静态工作点相关的复数短路导纳：$Y_{fe}$（正向跨导）越大放大能力越强，$Y_{re}$（反向反馈导纳）越小越稳定；说 $Y_{fe}$ 越小越好必错。",
        "memoryHook": "记反就挂：$Y_{fe}$ 管放大越大越好，$Y_{re}$ 管反馈越小越好！"
      }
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
      "mappedKP": "CH3-高频小信号分析法",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "高频小信号放大器处于甲类线性微变区，直接用【等效电路法】（Y 参数或混合 $\\pi$ 等效电路）；幂级数/开关函数用于大信号非线性电路。",
        "memoryHook": "小信号线性用等效电路法，非线性才用幂级数/开关函数。"
      }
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
      "mappedKP": "CH3-单调谐放大器公式",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "formula",
        "subLabel": "公式判别",
        "relatedKnowledge": "核对单调谐放大器核心关系（不考推导仅辨正误）：谐振增益 $|A_{u0}|=p_1 p_2 |Y_{fe}|/G_\\Sigma$、$B_{0.7}=f_0/Q_L$、$Q_L=\\omega_0 C_\\Sigma/G_\\Sigma$；对照图示四项即可排除符号或分母错误的 B 项。",
        "memoryHook": "紧盯 $B_{0.7}=f_0/Q_L$ 与 $|A_{u0}|\\propto |Y_{fe}|$，错式 B 秒排。"
      }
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
      "mappedKP": "CH3-调谐放大器相移",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "低频共射放大谐振相移为 $180^\\circ$，但高频下晶体管正向跨导 $Y_{fe}=|Y_{fe}|\\angle\\varphi_{fe}$ 带附加相移 $\\varphi_{fe}$，故谐振时总相移为 $180^\\circ+\\varphi_{fe} \\neq 180^\\circ$。",
        "memoryHook": "高频 $Y_{fe}$ 是复数带相角，谐振相移不等于 $180^\\circ$！"
      }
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
      "mappedKP": "CH3-矩形系数K_0.1",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "【判断 J3 必考】矩形系数 $K_{0.1}=B_{0.1}/B_{0.7}$；因为增益跌到 $0.1$ 倍的宽度必大于跌到 $0.707$ 倍的宽度，所以 $K_{0.1}$ 【恒大于 1】（单调谐约 $9.95$）。",
        "memoryHook": "$B_{0.1}>B_{0.7} \\Rightarrow$ 矩形系数 $K_{0.1}$ 永远大于 1！"
      }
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
      "mappedKP": "CH3-多级级联特性",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "多级相同单调谐放大器级联：总电压增益为各级乘积（显著增大），总通频带按 $B_{0.7(n)}=B_{0.7(1)}\\sqrt{2^{1/n}-1}$ 变窄，矩形系数变小（选择性更好）。",
        "memoryHook": "单调谐多级级联：增益猛增、带宽变窄、选频变尖。"
      }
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
      "mappedKP": "CH3-双调谐与单调谐对比",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "相同参数下，临界耦合双调谐放大器顶部更平坦、边带更陡峭（单级 $K_{0.1}\\approx 3.16$ 远优于单调谐 $9.95$），兼顾较宽通频带与更好选择性。",
        "memoryHook": "双调谐胜单调谐：通带更宽、边带更陡（选频更好）。"
      }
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
      "mappedKP": "CH3-稳定性与内部反馈",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "高频小信号调谐放大器自激不稳定的根本原因是晶体管集电结电容 $C_{b'c}$（对应 $Y_{re}$）把输出高频电压反馈回输入端形成内部正反馈。",
        "memoryHook": "自激祸首就是 $C_{b'c}$（内部反向反馈 $Y_{re}$）！"
      }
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
      "mappedKP": "CH3-高频小信号功用",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "高频小信号调谐放大器位于接收机前端，任务是对天线接收的微弱高频已调波进行线性放大并滤除邻道干扰，核心特点是“选频放大微弱高频信号”。",
        "memoryHook": "高放两件事：放大微弱高频信号 + LC 选频滤波。"
      }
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
      "mappedKP": "CH3-集电极选频负载",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "【判断 J4 必考】高频小信号谐振放大器集电极必须接【LC 并联谐振回路】作为选频负载，绝非低频放大器的纯电阻负载。",
        "memoryHook": "高频集电极负载必是 LC 并联回路，纯电阻秒判错！"
      }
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
      "mappedKP": "CH3-Q值与选频/带宽",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "由 $B_{0.7}=f_0/Q_L$ 知：品质因数 $Q$ 值越大，谐振曲线越“瘦高”，选频特性越好，但通频带越窄（选择性与带宽互为矛盾）。",
        "memoryHook": "$Q$ 大曲线瘦：选频更好，带宽更窄。"
      }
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
      "mappedKP": "CH3-通频带公式",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "formula",
        "subLabel": "公式判别",
        "relatedKnowledge": "单调谐谐振放大器 $3\\text{ dB}$ 通频带标准公式为 $BW = B_{0.7} = f_0 / Q$（频率除以品质因数，单位 Hz）。",
        "memoryHook": "通频带公式：$BW = f_0 / Q$（中心频率除以 $Q$）。"
      }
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
      "mappedKP": "CH3-Y参数模型",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "低频用 $h$ 参数模型，高频下分布电容不可忽略且易短路测量，故高频小信号放大器常用【Y 参数模型】（或混合 $\\pi$ 模型）。",
        "memoryHook": "低频用 $h$ 参，高频小信号认准 Y 参数模型！"
      }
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
      "mappedKP": "CH3-部分接入法",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "晶体管输出电导与下级输入电导直接并上 LC 回路会严重拉低 $Q_L$，采用变压器抽头或电容分压等【部分抽头接入法】可按接入系数平方 $p^2$ 折合减小阻尼。",
        "memoryHook": "减负载阻尼保 $Q$ 值，靠【部分抽头接入法】。"
      }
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
      "mappedKP": "CH3-多级级联带宽",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "级联级数 $n$ 越多，缩窄因子 $\\sqrt{2^{1/n}-1}$ 越小（$n=2$ 为 $0.64$、$n=3$ 为 $0.51$），故多级级联后总通频带必然【变窄】。",
        "memoryHook": "级联越多，总带宽越窄（两级剩 64%）。"
      }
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
      "mappedKP": "CH3-多级级联增益",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "多级高频谐振放大器级联后，总电压增益等于各级电压增益之乘积 $A_{u\\Sigma}=A_{u1}A_{u2}\\cdots A_{un}$，因此总电压增益【增大】。",
        "memoryHook": "级联增益连乘必增大，带宽必然变窄。"
      }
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
      "mappedKP": "CH3-谐振最大增益",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "集电极 LC 并联回路在【回路谐振】（$f=f_0$）时呈现最大纯阻 $R_p$，此时 $|A_u|=|Y_{fe}|R_p$ 达到最大值；一旦失谐阻抗跌落，增益下降。",
        "memoryHook": "并联谐振阻最大 $\\Rightarrow$ 回路谐振时增益最大。"
      }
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
      "mappedKP": "CH3-通频带定义",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "通频带 $B_{0.7}$ 定义为幅频响应下降到最大增益的 $1/\\sqrt{2}\\approx 0.707$ 倍（功率降一半，即 $-3\\text{ dB}$）时对应的频率宽度。",
        "memoryHook": "通频带认准 0.707 倍（即 $-3\\text{ dB}$ 半功率点）。"
      }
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
      "mappedKP": "CH3-矩形系数K_0.1",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "【判断 J3 必考】理想矩形滤波器 $K_{0.1}=1$；因此矩形系数 $K_{0.1}$ 越小（越接近 1），表示通带外衰减越陡峭、选频特性越理想。",
        "memoryHook": "矩形系数越小越近 1，选频越像理想矩形！"
      }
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
      "mappedKP": "CH3-小信号线性放大",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "高频小信号放大器工作在小信号甲类线性区，核心目的是保证晶体管线性工作、避免产生非线性失真与交叉调制干扰。",
        "memoryHook": "小信号 = 保线性、防非线性失真。"
      }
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
      "mappedKP": "CH3-小信号性能指标",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "高频小信号放大器指标看：电压增益、通频带、选择性（矩形系数）、稳定性、噪声系数；【最大输出功率】与效率是第 4 章高频功放的核心指标。",
        "memoryHook": "小信号不比最大输出功率，那是第 4 章功放的活！"
      }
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
      "mappedKP": "CH3-回路Q值下降原因",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "回路总电导 $G_\\Sigma = G_0 + G_s + G_L$，接入负载电阻、信号源内阻和晶体管损耗都会增大总损耗电导，使有载 $Q_L$ 下降。",
        "memoryHook": "外接负载 + 器件损耗增大阻尼，拉低回路 $Q$ 值。"
      }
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
      "mappedKP": "CH3-高频寄生参数",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "高频段晶体管【极间电容】（$C_{b'c}$、$C_{b'e}$）容抗随频率升高急剧变小，造成高频增益滚降并引发 $C_{b'c}$ 内部反馈自激。",
        "memoryHook": "高频晶体管最大短板：极间电容（尤其 $C_{b'c}$）。"
      }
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
      "mappedKP": "CH3-应用场景",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "无线电接收机前端天线感应信号仅微伏级，必须由高频小信号谐振放大器在【高频接收前端】（高放）及中放级完成微弱信号选频放大。",
        "memoryHook": "小信号谐振放大专驻接收前端（高放/中放）。"
      }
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
      "mappedKP": "CH3-Y_re与稳定性",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "$Y_{re}$ 是反向传输导纳（由 $C_{b'c}$ 决定），代表输出对输入的有害内部反馈；$Y_{re}$ 越小反馈越弱、电路越稳定，故“越小越好”判【对】。",
        "memoryHook": "$Y_{re}$ 是反向捣乱项，越小越稳，判【对】！"
      }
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
      "mappedKP": "CH3-双调谐回路频率",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "双调谐放大器的初、次级两个回路均调谐在【同一】中心频率 $f_0$ 上（靠互感耦合展宽通带）；调谐在不同频率上的是参差调谐，故原题判【错】。",
        "memoryHook": "双调谐两回路同谐振于 $f_0$，说不同频率判【错】！"
      }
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
      "mappedKP": "CH3-中和法局限性",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "中和法外接中和电容产生与 $C_{b'c}$ 相反的反馈电流来抵消 $Y_{re}$，因 $Y_{re}$ 随频率变化，固定中和元件只能严格中和【一个频率点】，判【对】。",
        "memoryHook": "中和法只能点频精确抵消，宽频段中和不了，判【对】。"
      }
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
      "mappedKP": "CH3-共射共基级联(Cascode)",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "共射-共基级联（Cascode）利用共基级低输入阻抗削弱共射级电压增益从而消除米勒反馈，但整级电流几乎无损并由共基高阻输出，故仍保持高功率增益，说增益小判【错】。",
        "memoryHook": "共射-共基级联（Cascode）：又稳又高增益，说增益小判【错】！"
      }
    }
  ]
};
})();
