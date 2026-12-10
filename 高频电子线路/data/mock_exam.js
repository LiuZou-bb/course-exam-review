// 由 hf_web/tools/sync_data.py 自动生成（Schema v1.0），请勿手工修改
(function () {
  window.HF_DATA = window.HF_DATA || {};
  window.HF_DATA.quizModules = window.HF_DATA.quizModules || {};
  window.HF_DATA.mockExam = {
  "schemaVersion": "1.0",
  "version": "v1.0",
  "examId": "HF-FINAL-MOCK-01",
  "title": "《高频电子线路》期末仿真模拟试卷（严禁使用计算器）",
  "durationMinutes": 90,
  "totalScore": 100,
  "calculatorAllowed": false,
  "instructions": [
    "闭卷仿真模拟，考试时间 90 分钟，满分 100 分，严禁使用计算器。",
    "全卷分四大题：一、选择题（15×2=30分）；二、判断题（10×1=10分）；三、填空题（4大题共16空=16分）；四、计算与综合分析题（10+12+12+10=44分）。",
    "计算题第 2 题内嵌《余弦脉冲分解系数表》摘录，第 3 题内嵌立方根与 $\\cos\\theta$ 参考选项表，完全还原真实考场条件。"
  ],
  "sections": {
    "choice": {
      "title": "一、选择题（每题 2 分，共 30 分）",
      "totalPoints": 30,
      "items": [
        {
          "id": "ME-C01",
          "order": 1,
          "score": 2,
          "sourceQuizId": "Q-CH12-03",
          "chapterCode": "CH12",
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
          "analysis": "【高频判断/选择必考】有效发射电磁波要求天线尺寸与辐射信号的波长 λ 相比拟（如 λ/4、λ/2），而非频率或振幅。",
          "mappedKP": "CH1-天线尺寸与波长"
        },
        {
          "id": "ME-C02",
          "order": 2,
          "score": 2,
          "sourceQuizId": "Q-CH12-07",
          "chapterCode": "CH12",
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
          "analysis": "LC 串联回路当 f < f_0 时 1/(ωC) > ωL，回路呈容性；当 f > f_0 时呈感性。",
          "mappedKP": "CH2-串联失谐电抗性质"
        },
        {
          "id": "ME-C03",
          "order": 3,
          "score": 2,
          "sourceQuizId": "Q-CH12-13",
          "chapterCode": "CH12",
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
          "analysis": "接入信号源内阻和负载电阻后，回路总损耗增大，有载品质因数 Q_L 减小，通频带 B_0.7=f_0/Q_L 变宽，选择性下降。",
          "mappedKP": "CH2-有载品质因数Q_L"
        },
        {
          "id": "ME-C04",
          "order": 4,
          "score": 2,
          "sourceQuizId": "Q-CH3-05",
          "chapterCode": "CH3",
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
          "analysis": "【高频判断必考】K_0.1 = B_0.1 / B_0.7 恒大于 1（单级单调谐约 9.95），越接近 1 选择性越好。",
          "mappedKP": "CH3-矩形系数K_0.1"
        },
        {
          "id": "ME-C05",
          "order": 5,
          "score": 2,
          "sourceQuizId": "Q-CH3-06",
          "chapterCode": "CH3",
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
          "analysis": "多级单调谐放大器级联后，总电压增益按乘积增大，总通频带 B_0.7(n) = B_0.7(1)·√(2^(1/n)-1) 变窄。",
          "mappedKP": "CH3-多级级联特性"
        },
        {
          "id": "ME-C06",
          "order": 6,
          "score": 2,
          "sourceQuizId": "Q-CH3-08",
          "chapterCode": "CH3",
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
          "analysis": "高频小信号调谐放大器产生自激不稳定的根本原因是晶体管集电结电容 C_b'c（对应 Y_re）引起的内部反向反馈。",
          "mappedKP": "CH3-稳定性与内部反馈"
        },
        {
          "id": "ME-C07",
          "order": 7,
          "score": 2,
          "sourceQuizId": "Q-CH3-10",
          "chapterCode": "CH3",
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
          "analysis": "【高频判断必考】高频小信号谐振放大器集电极负载是 LC 并联谐振回路，而非低频放大器的纯电阻负载。",
          "mappedKP": "CH3-集电极选频负载"
        },
        {
          "id": "ME-C08",
          "order": 8,
          "score": 2,
          "sourceQuizId": "Q-CH4-01",
          "chapterCode": "CH4",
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
          "analysis": "丙类高频功放导通角 θ_c < 90°，晶体管仅在集电极电压较低的短时间内导通，大幅降低管耗，核心目的是提高集电极效率 η_c。",
          "mappedKP": "CH4-丙类功放目的"
        },
        {
          "id": "ME-C09",
          "order": 9,
          "score": 2,
          "sourceQuizId": "Q-CH4-07",
          "chapterCode": "CH4",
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
          "analysis": "由 η_c = P_o / P_= 得直流供给功率 P_= = 6 / 0.6 = 10 W，集电极管耗 P_c = P_= - P_o = 10 - 6 = 4 W。",
          "mappedKP": "CH4-功率与管耗计算"
        },
        {
          "id": "ME-C10",
          "order": 10,
          "score": 2,
          "sourceQuizId": "Q-CH4-11",
          "chapterCode": "CH4",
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
          "analysis": "【判断/填空必考】集电极负载电阻 R_p 从小变大时，U_cm 增大使 u_CE(min) 减小，工作状态按【欠压 → 临界 → 过压】演变。",
          "mappedKP": "CH4-负载特性R_p"
        },
        {
          "id": "ME-C11",
          "order": 11,
          "score": 2,
          "sourceQuizId": "Q-CH4-13",
          "chapterCode": "CH4",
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
          "analysis": "临界状态兼具最大输出功率与较高集电极效率，因此发射机末级功放通常工作在临界状态。",
          "mappedKP": "CH4-临界状态应用"
        },
        {
          "id": "ME-C12",
          "order": 12,
          "score": 2,
          "sourceQuizId": "Q-CH7-02",
          "chapterCode": "CH7",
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
          "analysis": "变容二极管利用 PN 结势垒电容随反偏压变化实现调频，必须工作在【反向】偏置状态，避免正向导通。",
          "mappedKP": "CH7-变容二极管偏置"
        },
        {
          "id": "ME-C13",
          "order": 13,
          "score": 2,
          "sourceQuizId": "Q-CH7-03",
          "chapterCode": "CH7",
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
          "analysis": "FM 波附加相移是调制信号的积分，因此间接调频先对调制信号 u_Ω(t) 进行【积分】，再送入调相电路。",
          "mappedKP": "CH7-间接调频原理"
        },
        {
          "id": "ME-C14",
          "order": 14,
          "score": 2,
          "sourceQuizId": "Q-CH7-10",
          "chapterCode": "CH7",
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
          "analysis": "【高危口径实锤】比例鉴频器将 D_2 反接并取 u_o=(1/2)K_d(|U̇_D2|-|U̇_D1|)：f>f_c 时 u_o>0、f<f_c 时 u_o<0；而相位鉴频器 u_o=K_d(|U̇_D1|-|U̇_D2|)，两者鉴频 S 曲线【反相】！故 C（称同相）不正确。",
          "mappedKP": "CH7-相位与比例鉴频器对比"
        },
        {
          "id": "ME-C15",
          "order": 15,
          "score": 2,
          "sourceQuizId": null,
          "chapterCode": "CH8",
          "stemText": "某超外差调频（FM）接收机固定中频 $f_I = 10.7\\text{ MHz}$，采用高本振方案（$f_L > f_s$）。当调谐接收载频 $f_s = 100.0\\text{ MHz}$ 的电台信号时，本振频率 $f_L$ 与可能产生镜像频率干扰的干扰频率 $f_n$ 分别为（ ）。",
          "stemImages": [],
          "options": [
            {
              "key": "A",
              "text": "$110.7\\text{ MHz}$ 和 $121.4\\text{ MHz}$",
              "images": []
            },
            {
              "key": "B",
              "text": "$89.3\\text{ MHz}$ 和 $121.4\\text{ MHz}$",
              "images": []
            },
            {
              "key": "C",
              "text": "$110.7\\text{ MHz}$ 和 $110.7\\text{ MHz}$",
              "images": []
            },
            {
              "key": "D",
              "text": "$110.7\\text{ MHz}$ 和 $78.6\\text{ MHz}$",
              "images": []
            }
          ],
          "answer": "A",
          "analysis": "高本振 $f_L = f_s + f_I = 100.0 + 10.7 = 110.7\\text{ MHz}$；镜像干扰频率满足 $f_n - f_L = f_I$，即 $f_n = f_s + 2f_I = 100.0 + 21.4 = 121.4\\text{ MHz}$。",
          "mappedKP": "CH8-高本振与镜像频率干扰"
        }
      ]
    },
    "judge": {
      "title": "二、判断题（每题 1 分，共 10 分）",
      "totalPoints": 10,
      "items": [
        {
          "id": "ME-J01",
          "order": 1,
          "score": 1,
          "mappedTopic": "J1",
          "chapterCode": "CH1",
          "statement": "无线电发射天线要想有效辐射电磁波，其几何尺寸只需与信号频率成正比，与电磁波波长无关。",
          "answer": "错",
          "analysis": "天线有效辐射的必要条件是几何尺寸与电磁波【波长 $\\lambda$】相比拟（约 $\\lambda/4$），且 $\\lambda = c/f$。",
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
          ]
        },
        {
          "id": "ME-J02",
          "order": 2,
          "score": 1,
          "mappedTopic": "J2",
          "chapterCode": "CH2",
          "statement": "对于 LC 并联谐振回路，当输入信号频率 $f < f_0$ 时，电感支路电流大于电容支路电流，回路呈现感性。",
          "answer": "对",
          "analysis": "并联谐振回路“低感高容”：$f < f_0$ 时感抗小于容抗，总阻抗呈电感性。",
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
          ]
        },
        {
          "id": "ME-J03",
          "order": 3,
          "score": 1,
          "mappedTopic": "J3",
          "chapterCode": "CH3",
          "statement": "高频小信号调谐放大器的矩形系数 $K_{0.1} = B_{0.1}/B_{0.7}$ 恒大于 1，且 $K_{0.1}$ 越接近 1 选择性越好。",
          "answer": "对",
          "analysis": "因为 $B_{0.1} > B_{0.7}$，所以 $K_{0.1}$ 恒大于 1，越接近 1 越逼近理想矩形选频特性。",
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
          ]
        },
        {
          "id": "ME-J04",
          "order": 4,
          "score": 1,
          "mappedTopic": "J4",
          "chapterCode": "CH3",
          "statement": "高频小信号调谐放大器通常在集电极接入纯电阻作为负载，以保证放大器不发生自激振荡。",
          "answer": "错",
          "analysis": "高频小信号调谐放大器集电极必须采用【LC 并联谐振回路】作为选频负载。",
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
          ]
        },
        {
          "id": "ME-J05",
          "order": 5,
          "score": 1,
          "mappedTopic": "J5",
          "chapterCode": "CH4",
          "statement": "由于丙类高频功率放大器工作在大信号非线性区，其动态特性曲线是一条折线，而不是一条直线。",
          "answer": "对",
          "analysis": "教材 P109：大信号折线分析法下，丙类功放动态线为折线，区别于低频小信号直线交流负载线。",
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
          ]
        },
        {
          "id": "ME-J06",
          "order": 6,
          "score": 1,
          "mappedTopic": "J6",
          "chapterCode": "CH4",
          "statement": "为了兼顾较大的输出功率和较高的集电极效率，丙类高频功率放大器的最佳导通角通常取 $\\theta_c = 90^\\circ$。",
          "answer": "错",
          "analysis": "最佳导通角应取 $70^\\circ \\sim 80^\\circ$（约 $75^\\circ \\sim 80^\\circ$），而非 $90^\\circ$。",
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
          ]
        },
        {
          "id": "ME-J07",
          "order": 7,
          "score": 1,
          "mappedTopic": "J7",
          "chapterCode": "CH4",
          "statement": "原工作在临界状态的丙类高频功放，若仅将集电极电源电压 $V_{CC}$ 增大，则功放将由临界状态进入过压状态。",
          "answer": "错",
          "analysis": "四大参数规律：$V_{CC}$ 增大使状态按【过压 → 临界 → 欠压】演变，因此临界态增大 $V_{CC}$ 进入【欠压】状态！",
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
          ]
        },
        {
          "id": "ME-J08",
          "order": 8,
          "score": 1,
          "mappedTopic": "J8",
          "chapterCode": "CH7",
          "statement": "频率调制（FM）和相位调制（PM）均属于角度调制，它们的已调波振幅保持不变，均为等幅波。",
          "answer": "对",
          "analysis": "第 7 章 PPT Slide 2：FM 与 PM 均保持高频载波振幅不变，仅瞬时频率/瞬时相位随调制信号线性变化。",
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
          ]
        },
        {
          "id": "ME-J09",
          "order": 9,
          "score": 1,
          "mappedTopic": "J9",
          "chapterCode": "CH6/CH7",
          "statement": "普通调幅波的调幅指数 $m_a$ 必须满足 $0 < m_a \\le 1$，而调频波的调频指数 $m_f$ 可以大于 1。",
          "answer": "对",
          "analysis": "$m_a > 1$ 会产生过调幅失真，而角度调制指数 $m_f, m_p$ 允许大于 1。",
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
          ]
        },
        {
          "id": "ME-J10",
          "order": 10,
          "score": 1,
          "mappedTopic": "J10",
          "chapterCode": "CH7",
          "statement": "单音调制下的调频波理论上包含无穷多对边频分量，因此其理论频谱宽度为无限大。",
          "answer": "对",
          "analysis": "第 7 章 PPT Slide 21：调角波理论带宽为无限大，工程中才按卡森公式取有限近似带宽。",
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
          ]
        }
      ]
    },
    "fill": {
      "title": "三、填空题（每空 1 分，共 16 分）",
      "totalPoints": 16,
      "items": [
        {
          "id": "ME-F01",
          "order": 1,
          "score": 4,
          "mappedDirection": "F1",
          "chapterCode": "CH7",
          "prompt": "角度调制中，高频振荡信号的【①】保持不变：若其【②】随调制信号呈【③】变化则称为频率调制（FM）；若其【④】随调制信号呈线性变化则称为相位调制（PM）。",
          "blanks": [
            {
              "key": "b1",
              "score": 1,
              "standardAnswer": "振幅",
              "acceptedAnswers": [
                "振幅",
                "幅度"
              ],
              "forbiddenMistakes": [
                "震幅"
              ],
              "strictTip": "严禁错写“震幅”"
            },
            {
              "key": "b2",
              "score": 1,
              "standardAnswer": "瞬时频率",
              "acceptedAnswers": [
                "瞬时频率"
              ],
              "forbiddenMistakes": [
                "顺时频率",
                "频率",
                "瞬时相位"
              ],
              "strictTip": "不可漏写“瞬时”"
            },
            {
              "key": "b3",
              "score": 1,
              "standardAnswer": "线性",
              "acceptedAnswers": [
                "线性",
                "线性规律"
              ],
              "forbiddenMistakes": [
                "线形",
                "非线性"
              ],
              "strictTip": "严禁错写“线形”"
            },
            {
              "key": "b4",
              "score": 1,
              "standardAnswer": "瞬时相位",
              "acceptedAnswers": [
                "瞬时相位"
              ],
              "forbiddenMistakes": [
                "顺时相位",
                "相位",
                "瞬时频率"
              ],
              "strictTip": "PM 对应“瞬时相位”"
            }
          ],
          "analysis": "第 7 章 PPT Slide 2 原话规范定义：FM/PM 均要求振幅不变，分别使瞬时频率/瞬时相位随调制信号呈线性变化。"
        },
        {
          "id": "ME-F02",
          "order": 2,
          "score": 4,
          "mappedDirection": "F2",
          "chapterCode": "CH4",
          "prompt": "临界状态的丙类高频功放，若单独增大负载电阻 $R_p$ 将进入【①】状态；单独增大激励电压振幅 $U_{bm}$ 将进入【②】状态；单独增大基极偏置 $V_{BB}$ 的代数值将进入【③】状态；单独增大集电极电源电压 $V_{CC}$ 将进入【④】状态。",
          "blanks": [
            {
              "key": "b1",
              "score": 1,
              "standardAnswer": "过压",
              "acceptedAnswers": [
                "过压",
                "过压状态"
              ],
              "forbiddenMistakes": [
                "欠压"
              ],
              "strictTip": "$R_p\\uparrow \\Rightarrow$ 欠→临→过"
            },
            {
              "key": "b2",
              "score": 1,
              "standardAnswer": "过压",
              "acceptedAnswers": [
                "过压",
                "过压状态"
              ],
              "forbiddenMistakes": [
                "欠压"
              ],
              "strictTip": "$U_{bm}\\uparrow \\Rightarrow$ 欠→临→过"
            },
            {
              "key": "b3",
              "score": 1,
              "standardAnswer": "过压",
              "acceptedAnswers": [
                "过压",
                "过压状态"
              ],
              "forbiddenMistakes": [
                "欠压"
              ],
              "strictTip": "口径 K2：$V_{BB}$ 代数值增大 $\\Rightarrow$ 欠→临→过"
            },
            {
              "key": "b4",
              "score": 1,
              "standardAnswer": "欠压",
              "acceptedAnswers": [
                "欠压",
                "欠压状态"
              ],
              "forbiddenMistakes": [
                "过压"
              ],
              "strictTip": "$V_{CC}\\uparrow \\Rightarrow$ 过→临→欠（方向相反）"
            }
          ],
          "analysis": "教材 P109–110：$R_p, U_{bm}, V_{BB}(\\text{代数值})$ 增大均推向过压，唯独 $V_{CC}$ 增大推向欠压。"
        },
        {
          "id": "ME-F03",
          "order": 3,
          "score": 4,
          "mappedDirection": "F3",
          "chapterCode": "CH8",
          "prompt": "超外差接收机中的变频电路将已调波的【①】变换为固定的【②】频率而保持调制规律不变；变频器由混频器和【③】组成，混频器输出端必须使用【④】滤波器来取出中频信号。",
          "blanks": [
            {
              "key": "b1",
              "score": 1,
              "standardAnswer": "载频",
              "acceptedAnswers": [
                "载频",
                "载波频率",
                "中心频率"
              ],
              "forbiddenMistakes": [
                "调制频率"
              ],
              "strictTip": "变频搬移载频"
            },
            {
              "key": "b2",
              "score": 1,
              "standardAnswer": "中频",
              "acceptedAnswers": [
                "中频"
              ],
              "forbiddenMistakes": [
                "低频",
                "基带"
              ],
              "strictTip": "变为固定中频 $f_I$"
            },
            {
              "key": "b3",
              "score": 1,
              "standardAnswer": "本地振荡器",
              "acceptedAnswers": [
                "本地振荡器",
                "本机振荡器",
                "本振"
              ],
              "forbiddenMistakes": [
                "放大器",
                "检波器"
              ],
              "strictTip": "变频器 = 混频器 + 本地振荡器"
            },
            {
              "key": "b4",
              "score": 1,
              "standardAnswer": "带通",
              "acceptedAnswers": [
                "带通",
                "带通滤波器"
              ],
              "forbiddenMistakes": [
                "低通",
                "高通",
                "带阻"
              ],
              "strictTip": "绝不可误填“低通”！"
            }
          ],
          "analysis": "教材 P300–301 & 第 8 章 PPT Slide 5–8：混频器输出端为带通滤波器（LC 并联选频回路）。"
        },
        {
          "id": "ME-F04",
          "order": 4,
          "score": 4,
          "mappedDirection": "F4",
          "chapterCode": "CH7",
          "prompt": "已知某调频波表达式为 $u_{FM}(t) = 10\\cos(6\\pi\\times 10^8 t + 8\\sin 2\\pi\\times 10^3 t)\\;\\text{(V)}$，则其载频 $f_c =$ 【①】$\\text{MHz}$，调制信号频率 $F =$ 【②】$\\text{kHz}$，最大相移（调频指数）$m_f =$ 【③】，最大频偏 $\\Delta f_m =$ 【④】$\\text{kHz}$。",
          "blanks": [
            {
              "key": "b1",
              "score": 1,
              "standardAnswer": "300",
              "acceptedAnswers": [
                "300",
                "300MHz"
              ],
              "forbiddenMistakes": [
                "600"
              ],
              "strictTip": "$f_c = 6\\pi\\times 10^8/(2\\pi) = 300\\text{ MHz}$"
            },
            {
              "key": "b2",
              "score": 1,
              "standardAnswer": "1",
              "acceptedAnswers": [
                "1",
                "1kHz"
              ],
              "forbiddenMistakes": [
                "2"
              ],
              "strictTip": "$F = 2\\pi\\times 10^3/(2\\pi) = 1\\text{ kHz}$"
            },
            {
              "key": "b3",
              "score": 1,
              "standardAnswer": "8",
              "acceptedAnswers": [
                "8",
                "8rad"
              ],
              "forbiddenMistakes": [
                "10"
              ],
              "strictTip": "正弦相移项系数为 $m_f = 8$"
            },
            {
              "key": "b4",
              "score": 1,
              "standardAnswer": "8",
              "acceptedAnswers": [
                "8",
                "8kHz"
              ],
              "forbiddenMistakes": [
                "16",
                "80"
              ],
              "strictTip": "$\\Delta f_m = m_f F = 8\\times 1\\text{ kHz} = 8\\text{ kHz}$"
            }
          ],
          "analysis": "依次提取 $\\omega_c/(2\\pi)=300\\text{ MHz}$、$\\Omega/(2\\pi)=1\\text{ kHz}$、$m_f=8$、$\\Delta f_m = m_f F = 8\\text{ kHz}$。"
        }
      ]
    },
    "big": {
      "title": "四、计算与综合分析题（共 44 分）",
      "totalPoints": 44,
      "items": [
        {
          "id": "ME-B01",
          "order": 1,
          "score": 10,
          "chapterCode": "CH2",
          "title": "第 1 题（10 分）：LC 并联谐振回路参数计算",
          "stem": "已知某 LC 并联谐振回路工作在谐振频率 $f_0 = 10\\text{ MHz}$，测得电感 $L = 2.5\\;\\mu\\text{H}$、线圈空载品质因数 $Q_0 = 100$，回路两端并联外接负载电阻 $R_L = 15.7\\text{ k}\\Omega$（手算可取 $\\pi \\approx 3.14,\\; \\pi^2 \\approx 9.87$）。试求：(1) 谐振电容 $C$；(2) 空载谐振电阻 $R_0$ 与有载谐振电阻 $R_p$；(3) 有载品质因数 $Q_L$ 与通频带 $B_{0.7}$。",
          "handCalcFriendlyNote": "$\\omega_0 L = 50\\pi \\approx 157\\;\\Omega$，故 $R_0 = 15.7\\text{ k}\\Omega = R_L$，并联直接折半得 $R_p = 7.85\\text{ k}\\Omega$，$Q_L = 50$，$B_{0.7} = 200\\text{ kHz}$，纯心算可达。",
          "steps": [
            "(1) $\\omega_0 L = 2\\pi f_0 L = 2\\pi\\times 10^7\\times 2.5\\times 10^{-6} = 50\\pi \\approx 157\\;\\Omega$；$C = \\frac{1}{(2\\pi f_0)^2 L} = \\frac{1}{\\pi^2\\times 10^9} \\approx 101.3\\text{ pF}$。",
            "(2) 空载谐振电阻 $R_0 = Q_0 \\omega_0 L = 100\\times 157 = 15.7\\text{ k}\\Omega$（切勿漏算 $R_0$）；有载谐振电阻 $R_p = R_0 \\parallel R_L = 15.7 \\parallel 15.7 = 7.85\\text{ k}\\Omega$。",
            "(3) 有载品质因数 $Q_L = \\frac{R_p}{\\omega_0 L} = \\frac{7850}{157} = 50$；通频带 $B_{0.7} = \\frac{f_0}{Q_L} = \\frac{10\\text{ MHz}}{50} = 200\\text{ kHz}$。"
          ],
          "rubric": [
            "算出 $\\omega_0 L \\approx 157\\;\\Omega$ 与 $C \\approx 101.3\\text{ pF}$（3 分）",
            "算出 $R_0 \\approx 15.7\\text{ k}\\Omega$ 与 $R_p \\approx 7.85\\text{ k}\\Omega$（4 分）",
            "算出 $Q_L = 50$ 与 $B_{0.7} = 200\\text{ kHz}$（3 分）"
          ]
        },
        {
          "id": "ME-B02",
          "order": 2,
          "score": 12,
          "chapterCode": "CH4",
          "title": "第 2 题（12 分）：丙类高频功率放大器临界查表计算",
          "stem": "某丙类谐振高频功率放大器工作于临界状态，已知 $V_{CC} = 25\\text{ V}$，集电极余弦脉冲峰值电流 $I_{cM} = 1.0\\text{ A}$，直流分量 $I_{C0} = 253\\text{ mA}$，谐振负载电阻 $R_p = 50\\;\\Omega$。请查阅下方试卷摘录《余弦脉冲分解系数表》，求：(1) 导通角 $\\theta_c$ 与基波电流振幅 $I_{c1m}$；(2) 基波输出功率 $P_o$ 与直流电源供给功率 $P_=$；(3) 集电极效率 $\\eta_c$ 与集电极管耗 $P_c$。",
          "embeddedCosineTable": [
            {
              "thetaDeg": 68,
              "cosTheta": 0.375,
              "alpha0": 0.246,
              "alpha1": 0.427,
              "g1": 1.74
            },
            {
              "thetaDeg": 70,
              "cosTheta": 0.342,
              "alpha0": 0.253,
              "alpha1": 0.436,
              "g1": 1.73
            },
            {
              "thetaDeg": 72,
              "cosTheta": 0.309,
              "alpha0": 0.259,
              "alpha1": 0.444,
              "g1": 1.71
            },
            {
              "thetaDeg": 74,
              "cosTheta": 0.276,
              "alpha0": 0.266,
              "alpha1": 0.452,
              "g1": 1.7
            },
            {
              "thetaDeg": 76,
              "cosTheta": 0.242,
              "alpha0": 0.273,
              "alpha1": 0.459,
              "g1": 1.68
            },
            {
              "thetaDeg": 78,
              "cosTheta": 0.208,
              "alpha0": 0.279,
              "alpha1": 0.466,
              "g1": 1.67
            },
            {
              "thetaDeg": 80,
              "cosTheta": 0.174,
              "alpha0": 0.286,
              "alpha1": 0.472,
              "g1": 1.65
            },
            {
              "thetaDeg": 82,
              "cosTheta": 0.139,
              "alpha0": 0.293,
              "alpha1": 0.478,
              "g1": 1.63
            }
          ],
          "handCalcFriendlyNote": "$\\alpha_0 = 0.253$ 精准命中 $\\theta_c = 70^\\circ$（$\\alpha_1 = 0.436$），$P_o = 25\\times 0.436^2 = 4.752\\text{ W}$，$P_= = 6.325\\text{ W}$。",
          "steps": [
            "(1) 计算 $\\alpha_0(\\theta_c) = I_{C0}/I_{cM} = 0.253 / 1.0 = 0.253$；查试卷摘录表得 $\\theta_c = 70^\\circ$，同行读得 $\\alpha_1(70^\\circ) = 0.436$，故 $I_{c1m} = I_{cM}\\alpha_1 = 0.436\\text{ A} = 436\\text{ mA}$。",
            "(2) 严守口径 K1（必带 $1/2$）：$P_o = \\frac{1}{2} I_{c1m}^2 R_p = \\frac{1}{2}\\times 0.436^2 \\times 50 = 25\\times 0.1901 \\approx 4.752\\text{ W}$；$P_= = V_{CC} I_{C0} = 25\\times 0.253 = 6.325\\text{ W}$。",
            "(3) 集电极效率 $\\eta_c = (P_o / P_=)\\times 100\\% = (4.752/6.325)\\times 100\\% \\approx 75.14\\%$；管耗 $P_c = P_= - P_o = 6.325 - 4.752 = 1.573\\text{ W}$。"
          ],
          "rubric": [
            "算对 $\\alpha_0=0.253$ 并查表得 $\\theta_c=70^\\circ, \\alpha_1=0.436, I_{c1m}=0.436\\text{ A}$（4 分）",
            "写出 $P_o=\\frac{1}{2}I_{c1m}^2 R_p$ 并算对 $P_o=4.752\\text{ W}, P_==6.325\\text{ W}$（5 分，漏 $1/2$ 扣 4 分）",
            "算对 $\\eta_c\\approx 75.14\\%, P_c\\approx 1.573\\text{ W}$（3 分）"
          ]
        },
        {
          "id": "ME-B03",
          "order": 3,
          "score": 12,
          "chapterCode": "CH6",
          "title": "第 3 题（12 分）：二极管大信号包络检波器计算",
          "stem": "某二极管大信号包络检波器（忽略二极管死区电压 $U_{BZ} = 0$），已知二极管导通电阻 $r_d = 100\\;\\Omega$，并联负载电阻 $R = 15\\text{ k}\\Omega$。输入普通调幅波 $u_i(t) = 12(1 + 0.5\\cos 4\\pi\\times 10^3 t)\\cos(4\\pi\\times 10^6 t)\\;\\text{(V)}$。试求：(1) 载频 $f_c$、调制频率 $F$、最大与最小包络幅值及调幅指数 $m_a$；(2) 结合下方参考选项表计算导通角 $\\theta$（rad）与电压传输系数 $K_d$；(3) 检波输出电压 $u_o(t)$（含直流分量与低频音频振幅）。",
          "embeddedCbrtOptions": [
            {
              "key": "A",
              "expr": "$\\sqrt[3]{0.04712} \\approx 0.3612\\text{ rad}\\;(20.70^\\circ),\\; \\cos\\theta \\approx 0.9355$",
              "isCorrect": false
            },
            {
              "key": "B",
              "expr": "$\\sqrt[3]{0.06283} \\approx 0.3976\\text{ rad}\\;(22.78^\\circ),\\; \\cos\\theta \\approx 0.9220$",
              "isCorrect": true
            },
            {
              "key": "C",
              "expr": "$\\sqrt[3]{0.09425} \\approx 0.4551\\text{ rad}\\;(26.07^\\circ),\\; \\cos\\theta \\approx 0.8982$",
              "isCorrect": false
            },
            {
              "key": "D",
              "expr": "$\\sqrt[3]{0.12566} \\approx 0.5009\\text{ rad}\\;(28.70^\\circ),\\; \\cos\\theta \\approx 0.8771$",
              "isCorrect": false
            }
          ],
          "handCalcFriendlyNote": "$3\\pi r_d / R = 3\\pi\\times 100 / 15000 = 0.02\\pi \\approx 0.06283$，一步对照选项 B 得 $\\theta \\approx 0.3976\\text{ rad}$ 与 $K_d \\approx 0.922$。",
          "steps": [
            "(1) $f_c = 4\\pi\\times 10^6/(2\\pi) = 2\\text{ MHz}$，$F = 4\\pi\\times 10^3/(2\\pi) = 2\\text{ kHz}$；$U_{m\\max} = 12(1+0.5) = 18\\text{ V}$，$U_{m\\min} = 12(1-0.5) = 6\\text{ V}$，$m_a = (18-6)/(18+6) = 0.5 \\le 1$。",
            "(2) 在 $U_{BZ}=0$ 下按式(6.5.16)：$\\frac{3\\pi r_d}{R} = \\frac{3\\times 3.1416\\times 100}{15000} = 0.02\\pi \\approx 0.06283$；查参考选项 B 得 $\\theta \\approx 0.3976\\text{ rad}\\;(22.78^\\circ < 30^\\circ)$，$K_d = \\cos\\theta \\approx 0.922$。",
            "(3) 检波输出 $u_o(t) = K_d U_{cm}(1 + m_a\\cos\\Omega t) = 0.922\\times 12(1 + 0.5\\cos 4\\pi\\times 10^3 t) \\approx 11.06 + 5.53\\cos(4\\pi\\times 10^3 t)\\;\\text{(V)}$（直流 $11.06\\text{ V}$，低频振幅 $5.53\\text{ V}$）。"
          ],
          "rubric": [
            "求对 $f_c=2\\text{ MHz}, F=2\\text{ kHz}, U_{m\\max}=18\\text{ V}, U_{m\\min}=6\\text{ V}, m_a=0.5$（4 分）",
            "算对 $3\\pi r_d/R=0.06283$ 并选对 $\\theta\\approx 0.3976\\text{ rad}, K_d\\approx 0.922$（4 分）",
            "写出完整 $u_o(t)$ 及直流/音频振幅（4 分）"
          ]
        },
        {
          "id": "ME-B04",
          "order": 4,
          "score": 10,
          "chapterCode": "CH7",
          "title": "第 4 题（10 分）：比例鉴频器综合分析与自动限幅计算",
          "stem": "针对互感耦合比例鉴频器电路，完成以下分析与计算（无需手绘完整矢量图）：(1) 写出比例鉴频器的两大显著特点，以及相对相位鉴频器所作的三处核心电路改动；(2) 写出调频信号经过比例鉴频器的四级信号形态变换链路；(3) 说明 $f > f_c$ 与 $f < f_c$ 时 $|\\dot{U}_{D1}|, |\\dot{U}_{D2}|$ 变化趋势、输出 $u_o$ 极性及与相位鉴频器 S 曲线的相位关系；(4) 某瞬时频偏 $f > f_c$ 时测得 $|\\dot{U}_{D1}| = 1.6\\text{ V}, |\\dot{U}_{D2}| = 2.4\\text{ V}, K_d = 0.9$，计算 $U_{C3}, U_{C4}, U_{DC}, u_o$，并利用式(7.6.12)说明输入幅度突增为 $1.25$ 倍时 $u_o$ 为何不变。",
          "handCalcFriendlyNote": "定量计算均为一位小数乘法：$1.44, 2.16, 3.60, +0.36\\text{ V}$；比值 $1.6/2.4 = 2/3$ 恒定。",
          "steps": [
            "(1) 两大特点：抑制寄生调幅能力强、具有自动限幅功能；三处改动：① $a'b'$ 间并接大电容 $C_0$ 稳住 $U_{DC}$；② 二极管 $D_2$ 反接使直流电压极性相同相加；③ 断开 $d,e$ 两点并从 $d,e$ 取出输出 $u_o$。",
            "(2) 信号变换链路：$\\text{调频波 (FM)} \\to \\text{调相调频波 (PM-FM)} \\to \\text{调幅调频波 (AM-FM)} \\to \\text{原调制信号 } u_\\Omega(t)$。",
            "(3) 口径 K4（纠偏 P277）：$f > f_c$ 时 $|\\dot{U}_{D1}|$ 减小、$|\\dot{U}_{D2}|$ 增大、$u_o = \\frac{1}{2}K_d(|\\dot{U}_{D2}|-|\\dot{U}_{D1}|) > 0$；$f < f_c$ 时 $|\\dot{U}_{D1}|$ 增大、$|\\dot{U}_{D2}|$ 减小、$u_o < 0$；比例鉴频器 S 曲线（一、三象限）与相位鉴频器（二、四象限）反相且幅值为其一半。",
            "(4) $U_{C3} = 0.9\\times 1.6 = 1.44\\text{ V}$，$U_{C4} = 0.9\\times 2.4 = 2.16\\text{ V}$，$U_{DC} = 1.44 + 2.16 = 3.60\\text{ V}$，$u_o = \\frac{1}{2}(2.16 - 1.44) = +0.36\\text{ V}$。当输入幅度同增 $1.25$ 倍时，比值 $|\\dot{U}'_{D1}|/|\\dot{U}'_{D2}| = 2.0/3.0 = 2/3$ 不变，大电容 $C_0$ 稳住 $U_{DC}=3.60\\text{ V}$，由式(7.6.12) $u'_o = \\frac{1}{2}\\times 3.60(\\frac{2}{1+2/3}-1) = +0.36\\text{ V}$ 保持不变。"
          ],
          "rubric": [
            "答全两大特点与三处改动（3 分）",
            "写全四级信号形态变换链路（2 分）",
            "三态极性与反相 S 曲线完全符合口径 K4（2 分）",
            "算对 $U_{C3}, U_{C4}, U_{DC}, u_o=+0.36\\text{ V}$ 并用式(7.6.12)完成自动限幅证明（3 分）"
          ]
        }
      ]
    }
  }
};
})();
