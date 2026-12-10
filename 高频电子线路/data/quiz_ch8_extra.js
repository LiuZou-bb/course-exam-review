// 由 hf_web/tools/sync_data.py 自动生成（Schema v1.0），请勿手工修改
(function () {
  window.HF_DATA = window.HF_DATA || {};
  window.HF_DATA.quizModules = window.HF_DATA.quizModules || {};
  window.HF_DATA.quizModules["quiz_ch8_extra"] = {
  "schemaVersion": "1.0",
  "moduleId": "quiz_ch8_extra",
  "chapterCode": "CH8",
  "chapter": "第8章（补充训练）",
  "status": "ready",
  "sourceFile": "第8章_变频电路终.ppt & 教材P300-324（教研补编）",
  "datasetVersion": "v1.0",
  "questionCount": 10,
  "imageCount": 0,
  "questions": [
    {
      "id": "Q-CH8-01",
      "chapter": "第8章",
      "chapterCode": "CH8",
      "sourceFile": "第8章_变频电路终.ppt & 教材P300-324（教研补编）",
      "sourceIndex": 1,
      "type": "single",
      "stemText": "超外差接收机变频电路的核心功能是将已调波的（ ）变换成固定的中频频率，而保持调制规律不变。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "调制信号频率",
          "images": []
        },
        {
          "key": "B",
          "text": "载频（中心频率）",
          "images": []
        },
        {
          "key": "C",
          "text": "带宽宽度",
          "images": []
        },
        {
          "key": "D",
          "text": "包络幅值",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "教材 P300 & 第8章 PPT Slide 5：变频属于线性频谱搬移电路，核心功能是把已调波的载频变换为固定中频 $f_I$，调制规律（AM/FM/PM 类型与包络/频偏信息）保持不变。",
      "mappedKP": "CH8-变频核心功能",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "【填空 F3 必考】变频是线性频谱搬移电路：只把已调波的【载频】变换成固定【中频】$f_I$，其调制规律（AM/FM/PM 类型及包络/频偏信息）严格不变。",
        "memoryHook": "变频只换载频不改调制，变完仍是原波形！"
      }
    },
    {
      "id": "Q-CH8-02",
      "chapter": "第8章",
      "chapterCode": "CH8",
      "sourceFile": "第8章_变频电路终.ppt & 教材P300-324（教研补编）",
      "sourceIndex": 2,
      "type": "single",
      "stemText": "变频器通常由混频器和（ ）组成；混频器输出端为取出所需中频信号，应采用（ ）滤波器。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "低频放大器；低通",
          "images": []
        },
        {
          "key": "B",
          "text": "本地振荡器；带通",
          "images": []
        },
        {
          "key": "C",
          "text": "检波器；高通",
          "images": []
        },
        {
          "key": "D",
          "text": "本地振荡器；带阻",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "教材 P301 & 第8章 PPT Slide 6-8：变频器由混频器和本地振荡器（本振）组成；混频器由输入回路、非线性器件和带通滤波器组成，输出端必须用带通滤波器（LC 并联选频回路）取出中频 $f_I$。",
      "mappedKP": "CH8-变频器组成与带通滤波器",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "【填空 F3 必考】变频器 = 混频器 + 本地振荡器；混频器 = 输入回路 + 非线性器件 + 【带通滤波器】（中频属高频段，绝非低通滤波器）。",
        "memoryHook": "混频配本振，输出必【带通】（防误选低通）！"
      }
    },
    {
      "id": "Q-CH8-03",
      "chapter": "第8章",
      "chapterCode": "CH8",
      "sourceFile": "第8章_变频电路终.ppt & 教材P300-324（教研补编）",
      "sourceIndex": 3,
      "type": "single",
      "stemText": "已知输入高频已调波载频 $f_s = 6.3\\text{ MHz}$，本振频率 $f_L = 8.8\\text{ MHz}$，则混频后产生的低中频（差频）与高中频（和频）分量分别为（ ）。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "$2.5\\text{ MHz}$ 和 $15.1\\text{ MHz}$",
          "images": []
        },
        {
          "key": "B",
          "text": "$2.5\\text{ MHz}$ 和 $12.6\\text{ MHz}$",
          "images": []
        },
        {
          "key": "C",
          "text": "$3.5\\text{ MHz}$ 和 $15.1\\text{ MHz}$",
          "images": []
        },
        {
          "key": "D",
          "text": "$1.25\\text{ MHz}$ 和 $17.6\\text{ MHz}$",
          "images": []
        }
      ],
      "answer": "A",
      "rawAnalysis": "",
      "verifiedAnalysis": "低中频（下变频/差频）$f_I = |f_L - f_s| = |8.8 - 6.3| = 2.5\\text{ MHz}$；高中频（上变频/和频）$f_I = f_L + f_s = 8.8 + 6.3 = 15.1\\text{ MHz}$（亦对应实验四实测超外差链路参数）。",
      "mappedKP": "CH8-低中频与高中频计算",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "calc",
        "subLabel": "定量速算",
        "relatedKnowledge": "直接加减两步秒算：低中频（差频）$f_I = |f_L - f_s| = |8.8 - 6.3| = 2.5\\text{ MHz}$；高中频（和频）$f_I = f_L + f_s = 8.8 + 6.3 = 15.1\\text{ MHz}$。",
        "memoryHook": "低中频相减 $|f_L-f_s|$，高中频相加 $f_L+f_s$。"
      }
    },
    {
      "id": "Q-CH8-04",
      "chapter": "第8章",
      "chapterCode": "CH8",
      "sourceFile": "第8章_变频电路终.ppt & 教材P300-324（教研补编）",
      "sourceIndex": 4,
      "type": "single",
      "stemText": "普通中波 AM 超外差接收机固定中频 $f_I = 465\\text{ kHz}$，采用高本振方案（$f_L > f_s$）。当接收载频 $f_s = 640\\text{ kHz}$ 的电台信号时，本振频率 $f_L$ 与可能引起镜像干扰的干扰频率 $f_n$ 分别为（ ）。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "$1105\\text{ kHz}$ 和 $1570\\text{ kHz}$",
          "images": []
        },
        {
          "key": "B",
          "text": "$1105\\text{ kHz}$ 和 $1105\\text{ kHz}$",
          "images": []
        },
        {
          "key": "C",
          "text": "$175\\text{ kHz}$ 和 $1570\\text{ kHz}$",
          "images": []
        },
        {
          "key": "D",
          "text": "$1105\\text{ kHz}$ 和 $1395\\text{ kHz}$",
          "images": []
        }
      ],
      "answer": "A",
      "rawAnalysis": "",
      "verifiedAnalysis": "高本振 $f_L = f_s + f_I = 640 + 465 = 1105\\text{ kHz}$；镜像频率满足 $f_n - f_L = f_I$，即 $f_n = f_s + 2f_I = 640 + 930 = 1570\\text{ kHz}$（与 $f_s$ 关于 $f_L$ 对称）。",
      "mappedKP": "CH8-镜像频率干扰计算",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "calc",
        "subLabel": "定量速算",
        "relatedKnowledge": "高本振速算：$f_L = f_s + f_I = 640 + 465 = 1105\\text{ kHz}$；镜像干扰 $f_n = f_s + 2f_I = 640 + 930 = 1570\\text{ kHz}$。",
        "memoryHook": "AM 广播高本振加 $465$，镜像直接加 $930\\text{ kHz}$！"
      }
    },
    {
      "id": "Q-CH8-05",
      "chapter": "第8章",
      "chapterCode": "CH8",
      "sourceFile": "第8章_变频电路终.ppt & 教材P300-324（教研补编）",
      "sourceIndex": 5,
      "type": "single",
      "stemText": "调频（FM）广播超外差接收机标准中频 $f_I = 10.7\\text{ MHz}$，采用高本振。当接收 $f_s = 98.0\\text{ MHz}$ 的调频电台时，其镜像干扰频率 $f_n$ 为（ ）。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "$108.7\\text{ MHz}$",
          "images": []
        },
        {
          "key": "B",
          "text": "$119.4\\text{ MHz}$",
          "images": []
        },
        {
          "key": "C",
          "text": "$87.3\\text{ MHz}$",
          "images": []
        },
        {
          "key": "D",
          "text": "$76.6\\text{ MHz}$",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "高本振下 $f_L = 98.0 + 10.7 = 108.7\\text{ MHz}$，镜像频率 $f_n = f_s + 2f_I = 98.0 + 2\\times 10.7 = 119.4\\text{ MHz}$（验证：$119.4 - 108.7 = 10.7\\text{ MHz} = f_I$）。",
      "mappedKP": "CH8-FM广播镜像干扰",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "calc",
        "subLabel": "定量速算",
        "relatedKnowledge": "FM 广播中频 $f_I = 10.7\\text{ MHz}$，高本振下镜像频率 $f_n = f_s + 2f_I = 98.0 + 21.4 = 119.4\\text{ MHz}$（注意勿错选本振 $108.7\\text{ MHz}$）。",
        "memoryHook": "FM 镜像 = 信号 + $21.4\\text{ MHz}$（别选成本振 $+10.7$）！"
      }
    },
    {
      "id": "Q-CH8-06",
      "chapter": "第8章",
      "chapterCode": "CH8",
      "sourceFile": "第8章_变频电路终.ppt & 教材P300-324（教研补编）",
      "sourceIndex": 6,
      "type": "single",
      "stemText": "教材 P323 经典例题：中波 AM 接收机（$f_I = 465\\text{ kHz}$，高本振）接收 $f_s = 931\\text{ kHz}$ 电台时听到 $1\\text{ kHz}$ 音频干扰哨声，其根源是混频器非线性三次方项产生的（ ）组合频率与中频差拍所致。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "$f_L - f_s$（$p=1, q=1$）",
          "images": []
        },
        {
          "key": "B",
          "text": "$2f_s - f_L$（$p=1, q=2$）",
          "images": []
        },
        {
          "key": "C",
          "text": "$2f_L - f_s$（$p=2, q=1$）",
          "images": []
        },
        {
          "key": "D",
          "text": "$f_L + f_s$（$p=1, q=1$）",
          "images": []
        }
      ],
      "answer": "B",
      "rawAnalysis": "",
      "verifiedAnalysis": "此时 $f_L = 931 + 465 = 1396\\text{ kHz}$。三次方项产生组合频率 $2f_s - f_L = 2\\times 931 - 1396 = 466\\text{ kHz}$，落入中频通带内与正常中频 $465\\text{ kHz}$ 差拍产生 $|466 - 465| = 1\\text{ kHz}$ 音频哨声。",
      "mappedKP": "CH8-组合频率与干扰哨声",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "calc",
        "subLabel": "定量速算",
        "relatedKnowledge": "先算 $f_L = 931 + 465 = 1396\\text{ kHz}$，再代入三次项 $2f_s - f_L = 1862 - 1396 = 466\\text{ kHz}$，与 $f_I=465\\text{ kHz}$ 差拍正好出 $1\\text{ kHz}$ 哨声。",
        "memoryHook": "P323 干扰哨声固定记三次项：$2f_s - f_L$（$p=1,q=2$）。"
      }
    },
    {
      "id": "Q-CH8-07",
      "chapter": "第8章",
      "chapterCode": "CH8",
      "sourceFile": "第8章_变频电路终.ppt & 教材P300-324（教研补编）",
      "sourceIndex": 7,
      "type": "single",
      "stemText": "某混频器输入信号频率 $f_s = 12\\text{ MHz}$，本振频率 $f_L = 10\\text{ MHz}$，非线性器件最高计及三次方项（组合阶数 $p + q \\le 3$）。下列频率分量中，**不可能**由 $p + q \\le 3$ 组合频率 $|p f_L \\pm q f_s|$ 产生的是（ ）。",
      "stemImages": [],
      "options": [
        {
          "key": "A",
          "text": "$2\\text{ MHz}$（$p=1, q=1$）",
          "images": []
        },
        {
          "key": "B",
          "text": "$14\\text{ MHz}$（$p=1, q=2$）",
          "images": []
        },
        {
          "key": "C",
          "text": "$8\\text{ MHz}$（$p=2, q=1$）",
          "images": []
        },
        {
          "key": "D",
          "text": "$6\\text{ MHz}$（$p=3, q=2$）",
          "images": []
        }
      ],
      "answer": "D",
      "rawAnalysis": "",
      "verifiedAnalysis": "检验各选项：A 为 $|10-12|=2\\text{ MHz}$（$p+q=2$）；B 为 $|2\\times 12 - 10|=14\\text{ MHz}$（$p+q=3$）；C 为 $|2\\times 10 - 12|=8\\text{ MHz}$（$p+q=3$）；D 需 $3f_L - 2f_s = 30 - 24 = 6\\text{ MHz}$，阶数 $p+q=5>3$，不可能由三次方项产生。",
      "mappedKP": "CH8-一般组合频率分量",
      "memoryAid": {
        "category": "non_concept",
        "subCategory": "calc",
        "subLabel": "定量速算",
        "relatedKnowledge": "逐项查组合阶数 $p+q$：A 项 $1+1=2$、B 项 $1+2=3$、C 项 $2+1=3$ 均 $\\le 3$；仅 D 项 $3f_L-2f_s=6\\text{ MHz}$ 需 $p+q=5>3$，三次方项绝产不出。",
        "memoryHook": "看阶数 $p+q$：三次项只出 $p+q\\le 3$，超 3 秒排除！"
      }
    },
    {
      "id": "Q-CH8-08",
      "chapter": "第8章",
      "chapterCode": "CH8",
      "sourceFile": "第8章_变频电路终.ppt & 教材P300-324（教研补编）",
      "sourceIndex": 8,
      "type": "judge",
      "stemText": "变频电路因采用非线性器件实现频率变换，所以它是一种非线性频谱搬移电路，会改变输入信号的调制规律。",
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
      "verifiedAnalysis": "虽然混频器依赖非线性器件（或时变参量器件）产生组合频率，但对有用信号而言其输出包络/相角调制规律严格保持不变，属于**线性频谱搬移**电路。",
      "mappedKP": "CH8-线性频谱搬移本质",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "切勿被“非线性器件”字样迷惑：混频器借非线性产生和差频，但有用信号调制规律不变，属于【线性频谱搬移】电路，故说“非线性频谱搬移且改调制规律”判【错】。",
        "memoryHook": "器件虽非线性，功能却是【线性频谱搬移】！"
      }
    },
    {
      "id": "Q-CH8-09",
      "chapter": "第8章",
      "chapterCode": "CH8",
      "sourceFile": "第8章_变频电路终.ppt & 教材P300-324（教研补编）",
      "sourceIndex": 9,
      "type": "judge",
      "stemText": "中频干扰是指频率等于接收机固定中频 $f_I$ 的外部干扰信号直接经输入回路进入混频器，由非线性一次方项（$p=0, q=1$）直通中放所形成的干扰。",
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
      "verifiedAnalysis": "教材 P324 & 第8章 PPT Slide 57：当干扰信号频率 $f_n = f_I$ 时，对应 $p=0, q=1$（一次方项），可直接进入中频放大器形成中频干扰，常用提高输入回路选择性或加中频串联陷波器来抑制。",
      "mappedKP": "CH8-中频干扰机理与抑制",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "中频干扰（$p=0, q=1$ 一次方项）是频率恰好等于 $f_I$ 的外部干扰直穿混频器进入中放所致；抑制法为提高输入回路选择性或加中频串联陷波器。",
        "memoryHook": "中频干扰 = $f_n=f_I$ 一次项直通，加陷波器挡它。"
      }
    },
    {
      "id": "Q-CH8-10",
      "chapter": "第8章",
      "chapterCode": "CH8",
      "sourceFile": "第8章_变频电路终.ppt & 教材P300-324（教研补编）",
      "sourceIndex": 10,
      "type": "judge",
      "stemText": "在超外差接收机中，适当提高中频频率 $f_I$ 或提高混频前输入回路的选择性，均有助于抑制镜像频率干扰。",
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
      "verifiedAnalysis": "镜像频率 $f_n = f_s + 2f_I$ 距有用信号 $f_s$ 间隔 $2f_I$。提高中频 $f_I$ 使镜像频点远离 $f_s$，或提高高放/输入回路选择性，均可大幅衰减镜像干扰信号。",
      "mappedKP": "CH8-镜像干扰抑制方法",
      "memoryAid": {
        "category": "concept",
        "subCategory": "concept",
        "subLabel": "考概念",
        "relatedKnowledge": "镜像频点 $f_n = f_s + 2f_I$ 距信号 $2f_I$：提高中频 $f_I$ 把镜像推更远，提高混频前输入回路选择性把镜像拦在门外，两者均有效抑镜像。",
        "memoryHook": "抑镜像两绝招：提高中频 $f_I$ + 提高前端选择性。"
      }
    }
  ]
};
})();
