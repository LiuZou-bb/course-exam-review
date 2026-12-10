// 由 hf_web/tools/sync_data.py 自动生成（Schema v1.0），请勿手工修改
(function () {
  window.HF_DATA = window.HF_DATA || {};
  window.HF_DATA.quizModules = window.HF_DATA.quizModules || {};
  window.HF_DATA.cosineTable = {
  "schemaVersion": "1.0",
  "version": "v1.0",
  "source": "阳昌汉《高频电子线路（第2版）》第4章附录《余弦脉冲分解系数表》P141-144（PDF 1-based 第158-161页）",
  "range": {
    "minDeg": 0,
    "maxDeg": 180,
    "stepDeg": 1,
    "totalRows": 181
  },
  "examCoreRange": {
    "bookPages": "P141-142",
    "minDeg": 0,
    "maxDeg": 99,
    "rows": 100
  },
  "columns": [
    "thetaDeg",
    "cosTheta",
    "alpha0",
    "alpha1",
    "alpha2",
    "g1"
  ],
  "precision": {
    "cosTheta": 3,
    "alpha0": 3,
    "alpha1": 3,
    "alpha2": 3,
    "g1": 2
  },
  "highlightAngles": [
    14,
    22,
    70,
    75,
    80,
    90
  ],
  "bookTyposCorrected": [
    {
      "field": "g1",
      "bookPrinted": 0.53,
      "corrected": 1.53,
      "note": "教材P142印刷笔误：g1印为0.53，按解析值及邻行趋势应为1.53"
    },
    {
      "field": "alpha2",
      "bookPrinted": 0.117,
      "corrected": 0.107,
      "note": "教材P143印刷笔误：alpha2印为0.117，按解析值及邻行趋势应为0.107"
    },
    {
      "field": "alpha0",
      "bookPrinted": 3.479,
      "corrected": 0.479,
      "note": "教材P144印刷笔误：alpha0印为3.479，按解析值及邻行趋势应为0.479"
    }
  ],
  "maxDeviationVsExact": {
    "cosTheta": 0.00052,
    "alpha0": 0.00132,
    "alpha1": 0.00154,
    "alpha2": 0.00076,
    "g1": 0.01366
  },
  "usageTips": [
    "期末必考查表流程：先算 α0(θc) = IC0 / IcM → 在 0°~99° 核心区反查 θc → 同行读取 α1(θc)（与 g1）→ 算 Ic1m = IcM·α1 → 严守 Po = 1/2·Ic1m²·Rp。",
    "P141-142（0°~99°）为丙类/乙类核心考区；教材原表存在 3 处印刷笔误（94° g1、116° α2、154° α0），本表均已修正并保留勘误注释。"
  ],
  "rows": [
    {
      "thetaDeg": 0,
      "bookPage": 141,
      "cosTheta": 1.0,
      "alpha0": 0.0,
      "alpha1": 0.0,
      "alpha2": 0.0,
      "g1": 2.0,
      "exact": {
        "cosTheta": 1.0,
        "alpha0": 0.0,
        "alpha1": 0.0,
        "alpha2": 0.0,
        "g1": 2.0
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 1,
      "bookPage": 141,
      "cosTheta": 1.0,
      "alpha0": 0.004,
      "alpha1": 0.007,
      "alpha2": 0.007,
      "g1": 2.0,
      "exact": {
        "cosTheta": 0.999848,
        "alpha0": 0.003704,
        "alpha1": 0.007407,
        "alpha2": 0.007406,
        "g1": 1.9999
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 2,
      "bookPage": 141,
      "cosTheta": 0.999,
      "alpha0": 0.007,
      "alpha1": 0.015,
      "alpha2": 0.015,
      "g1": 2.0,
      "exact": {
        "cosTheta": 0.999391,
        "alpha0": 0.007407,
        "alpha1": 0.014813,
        "alpha2": 0.014807,
        "g1": 1.9998
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 3,
      "bookPage": 141,
      "cosTheta": 0.999,
      "alpha0": 0.011,
      "alpha1": 0.022,
      "alpha2": 0.022,
      "g1": 2.0,
      "exact": {
        "cosTheta": 0.99863,
        "alpha0": 0.011111,
        "alpha1": 0.022215,
        "alpha2": 0.022197,
        "g1": 1.9995
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 4,
      "bookPage": 141,
      "cosTheta": 0.998,
      "alpha0": 0.014,
      "alpha1": 0.03,
      "alpha2": 0.03,
      "g1": 2.0,
      "exact": {
        "cosTheta": 0.997564,
        "alpha0": 0.014814,
        "alpha1": 0.029613,
        "alpha2": 0.02957,
        "g1": 1.999
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 5,
      "bookPage": 141,
      "cosTheta": 0.996,
      "alpha0": 0.018,
      "alpha1": 0.037,
      "alpha2": 0.037,
      "g1": 2.0,
      "exact": {
        "cosTheta": 0.996195,
        "alpha0": 0.018516,
        "alpha1": 0.037004,
        "alpha2": 0.03692,
        "g1": 1.9985
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 6,
      "bookPage": 141,
      "cosTheta": 0.994,
      "alpha0": 0.022,
      "alpha1": 0.044,
      "alpha2": 0.044,
      "g1": 2.0,
      "exact": {
        "cosTheta": 0.994522,
        "alpha0": 0.022218,
        "alpha1": 0.044388,
        "alpha2": 0.044242,
        "g1": 1.9978
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 7,
      "bookPage": 141,
      "cosTheta": 0.993,
      "alpha0": 0.025,
      "alpha1": 0.052,
      "alpha2": 0.052,
      "g1": 2.0,
      "exact": {
        "cosTheta": 0.992546,
        "alpha0": 0.025919,
        "alpha1": 0.051762,
        "alpha2": 0.05153,
        "g1": 1.997
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 8,
      "bookPage": 141,
      "cosTheta": 0.99,
      "alpha0": 0.029,
      "alpha1": 0.059,
      "alpha2": 0.059,
      "g1": 2.0,
      "exact": {
        "cosTheta": 0.990268,
        "alpha0": 0.02962,
        "alpha1": 0.059125,
        "alpha2": 0.058779,
        "g1": 1.9961
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 9,
      "bookPage": 141,
      "cosTheta": 0.988,
      "alpha0": 0.032,
      "alpha1": 0.066,
      "alpha2": 0.066,
      "g1": 2.0,
      "exact": {
        "cosTheta": 0.987688,
        "alpha0": 0.03332,
        "alpha1": 0.066475,
        "alpha2": 0.065984,
        "g1": 1.9951
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 10,
      "bookPage": 141,
      "cosTheta": 0.985,
      "alpha0": 0.036,
      "alpha1": 0.073,
      "alpha2": 0.073,
      "g1": 2.0,
      "exact": {
        "cosTheta": 0.984808,
        "alpha0": 0.037018,
        "alpha1": 0.073811,
        "alpha2": 0.073139,
        "g1": 1.9939
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 11,
      "bookPage": 141,
      "cosTheta": 0.982,
      "alpha0": 0.04,
      "alpha1": 0.08,
      "alpha2": 0.08,
      "g1": 2.0,
      "exact": {
        "cosTheta": 0.981627,
        "alpha0": 0.040716,
        "alpha1": 0.081132,
        "alpha2": 0.080238,
        "g1": 1.9926
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 12,
      "bookPage": 141,
      "cosTheta": 0.978,
      "alpha0": 0.044,
      "alpha1": 0.088,
      "alpha2": 0.087,
      "g1": 2.0,
      "exact": {
        "cosTheta": 0.978148,
        "alpha0": 0.044412,
        "alpha1": 0.088435,
        "alpha2": 0.087276,
        "g1": 1.9912
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 13,
      "bookPage": 141,
      "cosTheta": 0.974,
      "alpha0": 0.047,
      "alpha1": 0.095,
      "alpha2": 0.094,
      "g1": 2.0,
      "exact": {
        "cosTheta": 0.97437,
        "alpha0": 0.048107,
        "alpha1": 0.09572,
        "alpha2": 0.094249,
        "g1": 1.9897
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 14,
      "bookPage": 141,
      "cosTheta": 0.97,
      "alpha0": 0.051,
      "alpha1": 0.102,
      "alpha2": 0.101,
      "g1": 2.0,
      "exact": {
        "cosTheta": 0.970296,
        "alpha0": 0.0518,
        "alpha1": 0.102984,
        "alpha2": 0.10115,
        "g1": 1.9881
      },
      "isExamCore": true,
      "isHighlight": true,
      "highlightNote": "录音核对基准角：α0=0.051，α1=0.102，cosθ=0.970"
    },
    {
      "thetaDeg": 15,
      "bookPage": 141,
      "cosTheta": 0.966,
      "alpha0": 0.055,
      "alpha1": 0.11,
      "alpha2": 0.108,
      "g1": 2.0,
      "exact": {
        "cosTheta": 0.965926,
        "alpha0": 0.055492,
        "alpha1": 0.110226,
        "alpha2": 0.107975,
        "g1": 1.9863
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 16,
      "bookPage": 141,
      "cosTheta": 0.961,
      "alpha0": 0.059,
      "alpha1": 0.117,
      "alpha2": 0.115,
      "g1": 1.98,
      "exact": {
        "cosTheta": 0.961262,
        "alpha0": 0.059182,
        "alpha1": 0.117445,
        "alpha2": 0.114718,
        "g1": 1.9845
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 17,
      "bookPage": 141,
      "cosTheta": 0.956,
      "alpha0": 0.063,
      "alpha1": 0.124,
      "alpha2": 0.121,
      "g1": 1.98,
      "exact": {
        "cosTheta": 0.956305,
        "alpha0": 0.06287,
        "alpha1": 0.124639,
        "alpha2": 0.121375,
        "g1": 1.9825
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 18,
      "bookPage": 141,
      "cosTheta": 0.951,
      "alpha0": 0.066,
      "alpha1": 0.131,
      "alpha2": 0.128,
      "g1": 1.98,
      "exact": {
        "cosTheta": 0.951057,
        "alpha0": 0.066557,
        "alpha1": 0.131807,
        "alpha2": 0.127941,
        "g1": 1.9804
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 19,
      "bookPage": 141,
      "cosTheta": 0.945,
      "alpha0": 0.07,
      "alpha1": 0.138,
      "alpha2": 0.134,
      "g1": 1.97,
      "exact": {
        "cosTheta": 0.945519,
        "alpha0": 0.070241,
        "alpha1": 0.138946,
        "alpha2": 0.134411,
        "g1": 1.9781
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 20,
      "bookPage": 141,
      "cosTheta": 0.94,
      "alpha0": 0.074,
      "alpha1": 0.146,
      "alpha2": 0.141,
      "g1": 1.97,
      "exact": {
        "cosTheta": 0.939693,
        "alpha0": 0.073923,
        "alpha1": 0.146057,
        "alpha2": 0.140781,
        "g1": 1.9758
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 21,
      "bookPage": 141,
      "cosTheta": 0.934,
      "alpha0": 0.078,
      "alpha1": 0.153,
      "alpha2": 0.147,
      "g1": 1.97,
      "exact": {
        "cosTheta": 0.93358,
        "alpha0": 0.077603,
        "alpha1": 0.153136,
        "alpha2": 0.147045,
        "g1": 1.9733
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 22,
      "bookPage": 141,
      "cosTheta": 0.927,
      "alpha0": 0.082,
      "alpha1": 0.16,
      "alpha2": 0.153,
      "g1": 1.97,
      "exact": {
        "cosTheta": 0.927184,
        "alpha0": 0.08128,
        "alpha1": 0.160183,
        "alpha2": 0.1532,
        "g1": 1.9708
      },
      "isExamCore": true,
      "isHighlight": true,
      "highlightNote": "录音核对基准角：α0=0.082，cosθ=0.927"
    },
    {
      "thetaDeg": 23,
      "bookPage": 141,
      "cosTheta": 0.92,
      "alpha0": 0.085,
      "alpha1": 0.167,
      "alpha2": 0.159,
      "g1": 1.97,
      "exact": {
        "cosTheta": 0.920505,
        "alpha0": 0.084955,
        "alpha1": 0.167196,
        "alpha2": 0.15924,
        "g1": 1.9681
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 24,
      "bookPage": 141,
      "cosTheta": 0.914,
      "alpha0": 0.089,
      "alpha1": 0.174,
      "alpha2": 0.165,
      "g1": 1.96,
      "exact": {
        "cosTheta": 0.913545,
        "alpha0": 0.088627,
        "alpha1": 0.174174,
        "alpha2": 0.165162,
        "g1": 1.9652
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 25,
      "bookPage": 141,
      "cosTheta": 0.906,
      "alpha0": 0.093,
      "alpha1": 0.181,
      "alpha2": 0.171,
      "g1": 1.95,
      "exact": {
        "cosTheta": 0.906308,
        "alpha0": 0.092297,
        "alpha1": 0.181116,
        "alpha2": 0.170962,
        "g1": 1.9623
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 26,
      "bookPage": 141,
      "cosTheta": 0.899,
      "alpha0": 0.097,
      "alpha1": 0.188,
      "alpha2": 0.177,
      "g1": 1.95,
      "exact": {
        "cosTheta": 0.898794,
        "alpha0": 0.095963,
        "alpha1": 0.188019,
        "alpha2": 0.176636,
        "g1": 1.9593
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 27,
      "bookPage": 141,
      "cosTheta": 0.891,
      "alpha0": 0.1,
      "alpha1": 0.195,
      "alpha2": 0.182,
      "g1": 1.95,
      "exact": {
        "cosTheta": 0.891007,
        "alpha0": 0.099627,
        "alpha1": 0.194883,
        "alpha2": 0.182179,
        "g1": 1.9561
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 28,
      "bookPage": 141,
      "cosTheta": 0.883,
      "alpha0": 0.104,
      "alpha1": 0.202,
      "alpha2": 0.188,
      "g1": 1.94,
      "exact": {
        "cosTheta": 0.882948,
        "alpha0": 0.103287,
        "alpha1": 0.201706,
        "alpha2": 0.187589,
        "g1": 1.9529
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 29,
      "bookPage": 141,
      "cosTheta": 0.875,
      "alpha0": 0.107,
      "alpha1": 0.209,
      "alpha2": 0.193,
      "g1": 1.94,
      "exact": {
        "cosTheta": 0.87462,
        "alpha0": 0.106945,
        "alpha1": 0.208486,
        "alpha2": 0.19286,
        "g1": 1.9495
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 30,
      "bookPage": 141,
      "cosTheta": 0.866,
      "alpha0": 0.111,
      "alpha1": 0.215,
      "alpha2": 0.198,
      "g1": 1.94,
      "exact": {
        "cosTheta": 0.866025,
        "alpha0": 0.110598,
        "alpha1": 0.215223,
        "alpha2": 0.197991,
        "g1": 1.946
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 31,
      "bookPage": 141,
      "cosTheta": 0.857,
      "alpha0": 0.115,
      "alpha1": 0.222,
      "alpha2": 0.203,
      "g1": 1.93,
      "exact": {
        "cosTheta": 0.857167,
        "alpha0": 0.114249,
        "alpha1": 0.221915,
        "alpha2": 0.202978,
        "g1": 1.9424
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 32,
      "bookPage": 141,
      "cosTheta": 0.848,
      "alpha0": 0.118,
      "alpha1": 0.229,
      "alpha2": 0.208,
      "g1": 1.93,
      "exact": {
        "cosTheta": 0.848048,
        "alpha0": 0.117895,
        "alpha1": 0.228561,
        "alpha2": 0.207817,
        "g1": 1.9387
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 33,
      "bookPage": 141,
      "cosTheta": 0.839,
      "alpha0": 0.122,
      "alpha1": 0.235,
      "alpha2": 0.213,
      "g1": 1.93,
      "exact": {
        "cosTheta": 0.838671,
        "alpha0": 0.121538,
        "alpha1": 0.235159,
        "alpha2": 0.212506,
        "g1": 1.9349
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 34,
      "bookPage": 141,
      "cosTheta": 0.829,
      "alpha0": 0.125,
      "alpha1": 0.241,
      "alpha2": 0.217,
      "g1": 1.93,
      "exact": {
        "cosTheta": 0.829038,
        "alpha0": 0.125177,
        "alpha1": 0.241708,
        "alpha2": 0.217042,
        "g1": 1.9309
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 35,
      "bookPage": 141,
      "cosTheta": 0.819,
      "alpha0": 0.129,
      "alpha1": 0.248,
      "alpha2": 0.221,
      "g1": 1.92,
      "exact": {
        "cosTheta": 0.819152,
        "alpha0": 0.128813,
        "alpha1": 0.248207,
        "alpha2": 0.221421,
        "g1": 1.9269
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 36,
      "bookPage": 141,
      "cosTheta": 0.809,
      "alpha0": 0.133,
      "alpha1": 0.255,
      "alpha2": 0.226,
      "g1": 1.92,
      "exact": {
        "cosTheta": 0.809017,
        "alpha0": 0.132444,
        "alpha1": 0.254654,
        "alpha2": 0.225642,
        "g1": 1.9227
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 37,
      "bookPage": 141,
      "cosTheta": 0.799,
      "alpha0": 0.136,
      "alpha1": 0.261,
      "alpha2": 0.23,
      "g1": 1.92,
      "exact": {
        "cosTheta": 0.798636,
        "alpha0": 0.13607,
        "alpha1": 0.261049,
        "alpha2": 0.229702,
        "g1": 1.9185
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 38,
      "bookPage": 141,
      "cosTheta": 0.788,
      "alpha0": 0.14,
      "alpha1": 0.268,
      "alpha2": 0.234,
      "g1": 1.91,
      "exact": {
        "cosTheta": 0.788011,
        "alpha0": 0.139693,
        "alpha1": 0.26739,
        "alpha2": 0.233599,
        "g1": 1.9141
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 39,
      "bookPage": 141,
      "cosTheta": 0.777,
      "alpha0": 0.143,
      "alpha1": 0.274,
      "alpha2": 0.237,
      "g1": 1.91,
      "exact": {
        "cosTheta": 0.777146,
        "alpha0": 0.14331,
        "alpha1": 0.273675,
        "alpha2": 0.237331,
        "g1": 1.9097
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 40,
      "bookPage": 141,
      "cosTheta": 0.766,
      "alpha0": 0.147,
      "alpha1": 0.28,
      "alpha2": 0.241,
      "g1": 1.9,
      "exact": {
        "cosTheta": 0.766044,
        "alpha0": 0.146923,
        "alpha1": 0.279904,
        "alpha2": 0.240895,
        "g1": 1.9051
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 41,
      "bookPage": 141,
      "cosTheta": 0.755,
      "alpha0": 0.151,
      "alpha1": 0.286,
      "alpha2": 0.244,
      "g1": 1.9,
      "exact": {
        "cosTheta": 0.75471,
        "alpha0": 0.150532,
        "alpha1": 0.286076,
        "alpha2": 0.244291,
        "g1": 1.9004
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 42,
      "bookPage": 141,
      "cosTheta": 0.743,
      "alpha0": 0.154,
      "alpha1": 0.292,
      "alpha2": 0.248,
      "g1": 1.9,
      "exact": {
        "cosTheta": 0.743145,
        "alpha0": 0.154135,
        "alpha1": 0.292189,
        "alpha2": 0.247516,
        "g1": 1.8957
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 43,
      "bookPage": 141,
      "cosTheta": 0.731,
      "alpha0": 0.158,
      "alpha1": 0.298,
      "alpha2": 0.251,
      "g1": 1.89,
      "exact": {
        "cosTheta": 0.731354,
        "alpha0": 0.157734,
        "alpha1": 0.298242,
        "alpha2": 0.250569,
        "g1": 1.8908
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 44,
      "bookPage": 141,
      "cosTheta": 0.719,
      "alpha0": 0.162,
      "alpha1": 0.304,
      "alpha2": 0.253,
      "g1": 1.88,
      "exact": {
        "cosTheta": 0.71934,
        "alpha0": 0.161327,
        "alpha1": 0.304234,
        "alpha2": 0.25345,
        "g1": 1.8858
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 45,
      "bookPage": 141,
      "cosTheta": 0.707,
      "alpha0": 0.165,
      "alpha1": 0.311,
      "alpha2": 0.256,
      "g1": 1.88,
      "exact": {
        "cosTheta": 0.707107,
        "alpha0": 0.164915,
        "alpha1": 0.310164,
        "alpha2": 0.256156,
        "g1": 1.8808
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 46,
      "bookPage": 141,
      "cosTheta": 0.695,
      "alpha0": 0.169,
      "alpha1": 0.316,
      "alpha2": 0.259,
      "g1": 1.87,
      "exact": {
        "cosTheta": 0.694658,
        "alpha0": 0.168497,
        "alpha1": 0.316031,
        "alpha2": 0.258687,
        "g1": 1.8756
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 47,
      "bookPage": 141,
      "cosTheta": 0.682,
      "alpha0": 0.172,
      "alpha1": 0.322,
      "alpha2": 0.261,
      "g1": 1.87,
      "exact": {
        "cosTheta": 0.681998,
        "alpha0": 0.172074,
        "alpha1": 0.321834,
        "alpha2": 0.261043,
        "g1": 1.8703
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 48,
      "bookPage": 142,
      "cosTheta": 0.669,
      "alpha0": 0.176,
      "alpha1": 0.327,
      "alpha2": 0.263,
      "g1": 1.86,
      "exact": {
        "cosTheta": 0.669131,
        "alpha0": 0.175645,
        "alpha1": 0.327572,
        "alpha2": 0.263222,
        "g1": 1.865
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 49,
      "bookPage": 142,
      "cosTheta": 0.656,
      "alpha0": 0.179,
      "alpha1": 0.333,
      "alpha2": 0.265,
      "g1": 1.85,
      "exact": {
        "cosTheta": 0.656059,
        "alpha0": 0.17921,
        "alpha1": 0.333244,
        "alpha2": 0.265225,
        "g1": 1.8595
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 50,
      "bookPage": 142,
      "cosTheta": 0.643,
      "alpha0": 0.183,
      "alpha1": 0.339,
      "alpha2": 0.267,
      "g1": 1.85,
      "exact": {
        "cosTheta": 0.642788,
        "alpha0": 0.182769,
        "alpha1": 0.338848,
        "alpha2": 0.267051,
        "g1": 1.854
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 51,
      "bookPage": 142,
      "cosTheta": 0.629,
      "alpha0": 0.187,
      "alpha1": 0.344,
      "alpha2": 0.269,
      "g1": 1.84,
      "exact": {
        "cosTheta": 0.62932,
        "alpha0": 0.186322,
        "alpha1": 0.344384,
        "alpha2": 0.2687,
        "g1": 1.8483
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 52,
      "bookPage": 142,
      "cosTheta": 0.616,
      "alpha0": 0.19,
      "alpha1": 0.35,
      "alpha2": 0.27,
      "g1": 1.84,
      "exact": {
        "cosTheta": 0.615661,
        "alpha0": 0.189869,
        "alpha1": 0.349852,
        "alpha2": 0.270173,
        "g1": 1.8426
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 53,
      "bookPage": 142,
      "cosTheta": 0.602,
      "alpha0": 0.194,
      "alpha1": 0.355,
      "alpha2": 0.271,
      "g1": 1.83,
      "exact": {
        "cosTheta": 0.601815,
        "alpha0": 0.193409,
        "alpha1": 0.355249,
        "alpha2": 0.271469,
        "g1": 1.8368
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 54,
      "bookPage": 142,
      "cosTheta": 0.588,
      "alpha0": 0.197,
      "alpha1": 0.36,
      "alpha2": 0.272,
      "g1": 1.82,
      "exact": {
        "cosTheta": 0.587785,
        "alpha0": 0.196942,
        "alpha1": 0.360576,
        "alpha2": 0.272589,
        "g1": 1.8309
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 55,
      "bookPage": 142,
      "cosTheta": 0.574,
      "alpha0": 0.201,
      "alpha1": 0.366,
      "alpha2": 0.273,
      "g1": 1.82,
      "exact": {
        "cosTheta": 0.573576,
        "alpha0": 0.200469,
        "alpha1": 0.365831,
        "alpha2": 0.273534,
        "g1": 1.8249
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 56,
      "bookPage": 142,
      "cosTheta": 0.559,
      "alpha0": 0.204,
      "alpha1": 0.371,
      "alpha2": 0.274,
      "g1": 1.81,
      "exact": {
        "cosTheta": 0.559193,
        "alpha0": 0.203989,
        "alpha1": 0.371013,
        "alpha2": 0.274304,
        "g1": 1.8188
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 57,
      "bookPage": 142,
      "cosTheta": 0.545,
      "alpha0": 0.208,
      "alpha1": 0.376,
      "alpha2": 0.275,
      "g1": 1.81,
      "exact": {
        "cosTheta": 0.544639,
        "alpha0": 0.207502,
        "alpha1": 0.376122,
        "alpha2": 0.274902,
        "g1": 1.8126
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 58,
      "bookPage": 142,
      "cosTheta": 0.53,
      "alpha0": 0.211,
      "alpha1": 0.381,
      "alpha2": 0.275,
      "g1": 1.8,
      "exact": {
        "cosTheta": 0.529919,
        "alpha0": 0.211007,
        "alpha1": 0.381157,
        "alpha2": 0.275326,
        "g1": 1.8064
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 59,
      "bookPage": 142,
      "cosTheta": 0.515,
      "alpha0": 0.215,
      "alpha1": 0.386,
      "alpha2": 0.275,
      "g1": 1.8,
      "exact": {
        "cosTheta": 0.515038,
        "alpha0": 0.214505,
        "alpha1": 0.386118,
        "alpha2": 0.27558,
        "g1": 1.8
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 60,
      "bookPage": 142,
      "cosTheta": 0.5,
      "alpha0": 0.218,
      "alpha1": 0.391,
      "alpha2": 0.276,
      "g1": 1.8,
      "exact": {
        "cosTheta": 0.5,
        "alpha0": 0.217996,
        "alpha1": 0.391002,
        "alpha2": 0.275664,
        "g1": 1.7936
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 61,
      "bookPage": 142,
      "cosTheta": 0.485,
      "alpha0": 0.222,
      "alpha1": 0.396,
      "alpha2": 0.276,
      "g1": 1.78,
      "exact": {
        "cosTheta": 0.48481,
        "alpha0": 0.221478,
        "alpha1": 0.395811,
        "alpha2": 0.275581,
        "g1": 1.7871
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 62,
      "bookPage": 142,
      "cosTheta": 0.469,
      "alpha0": 0.225,
      "alpha1": 0.4,
      "alpha2": 0.275,
      "g1": 1.78,
      "exact": {
        "cosTheta": 0.469472,
        "alpha0": 0.224953,
        "alpha1": 0.400542,
        "alpha2": 0.275331,
        "g1": 1.7806
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 63,
      "bookPage": 142,
      "cosTheta": 0.454,
      "alpha0": 0.229,
      "alpha1": 0.405,
      "alpha2": 0.275,
      "g1": 1.77,
      "exact": {
        "cosTheta": 0.45399,
        "alpha0": 0.22842,
        "alpha1": 0.405196,
        "alpha2": 0.274917,
        "g1": 1.7739
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 64,
      "bookPage": 142,
      "cosTheta": 0.438,
      "alpha0": 0.232,
      "alpha1": 0.41,
      "alpha2": 0.274,
      "g1": 1.77,
      "exact": {
        "cosTheta": 0.438371,
        "alpha0": 0.231879,
        "alpha1": 0.409772,
        "alpha2": 0.274341,
        "g1": 1.7672
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 65,
      "bookPage": 142,
      "cosTheta": 0.423,
      "alpha0": 0.236,
      "alpha1": 0.414,
      "alpha2": 0.274,
      "g1": 1.76,
      "exact": {
        "cosTheta": 0.422618,
        "alpha0": 0.235329,
        "alpha1": 0.414269,
        "alpha2": 0.273604,
        "g1": 1.7604
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 66,
      "bookPage": 142,
      "cosTheta": 0.407,
      "alpha0": 0.239,
      "alpha1": 0.419,
      "alpha2": 0.273,
      "g1": 1.75,
      "exact": {
        "cosTheta": 0.406737,
        "alpha0": 0.23877,
        "alpha1": 0.418687,
        "alpha2": 0.27271,
        "g1": 1.7535
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 67,
      "bookPage": 142,
      "cosTheta": 0.391,
      "alpha0": 0.243,
      "alpha1": 0.423,
      "alpha2": 0.272,
      "g1": 1.74,
      "exact": {
        "cosTheta": 0.390731,
        "alpha0": 0.242203,
        "alpha1": 0.423025,
        "alpha2": 0.271662,
        "g1": 1.7466
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 68,
      "bookPage": 142,
      "cosTheta": 0.375,
      "alpha0": 0.246,
      "alpha1": 0.427,
      "alpha2": 0.27,
      "g1": 1.74,
      "exact": {
        "cosTheta": 0.374607,
        "alpha0": 0.245627,
        "alpha1": 0.427282,
        "alpha2": 0.27046,
        "g1": 1.7396
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 69,
      "bookPage": 142,
      "cosTheta": 0.358,
      "alpha0": 0.249,
      "alpha1": 0.432,
      "alpha2": 0.269,
      "g1": 1.74,
      "exact": {
        "cosTheta": 0.358368,
        "alpha0": 0.249042,
        "alpha1": 0.431459,
        "alpha2": 0.269109,
        "g1": 1.7325
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 70,
      "bookPage": 142,
      "cosTheta": 0.342,
      "alpha0": 0.253,
      "alpha1": 0.436,
      "alpha2": 0.267,
      "g1": 1.73,
      "exact": {
        "cosTheta": 0.34202,
        "alpha0": 0.252448,
        "alpha1": 0.435554,
        "alpha2": 0.267611,
        "g1": 1.7253
      },
      "isExamCore": true,
      "isHighlight": true,
      "highlightNote": "丙类功放最佳导通角下限（70°~80°），α0=0.253，α1=0.436，g1=1.72"
    },
    {
      "thetaDeg": 71,
      "bookPage": 142,
      "cosTheta": 0.326,
      "alpha0": 0.256,
      "alpha1": 0.44,
      "alpha2": 0.266,
      "g1": 1.72,
      "exact": {
        "cosTheta": 0.325568,
        "alpha0": 0.255844,
        "alpha1": 0.439568,
        "alpha2": 0.265969,
        "g1": 1.7181
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 72,
      "bookPage": 142,
      "cosTheta": 0.309,
      "alpha0": 0.259,
      "alpha1": 0.444,
      "alpha2": 0.264,
      "g1": 1.71,
      "exact": {
        "cosTheta": 0.309017,
        "alpha0": 0.259231,
        "alpha1": 0.4435,
        "alpha2": 0.264186,
        "g1": 1.7108
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 73,
      "bookPage": 142,
      "cosTheta": 0.292,
      "alpha0": 0.263,
      "alpha1": 0.448,
      "alpha2": 0.262,
      "g1": 1.7,
      "exact": {
        "cosTheta": 0.292372,
        "alpha0": 0.262607,
        "alpha1": 0.44735,
        "alpha2": 0.262266,
        "g1": 1.7035
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 74,
      "bookPage": 142,
      "cosTheta": 0.276,
      "alpha0": 0.266,
      "alpha1": 0.452,
      "alpha2": 0.26,
      "g1": 1.7,
      "exact": {
        "cosTheta": 0.275637,
        "alpha0": 0.265974,
        "alpha1": 0.451116,
        "alpha2": 0.260212,
        "g1": 1.6961
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 75,
      "bookPage": 142,
      "cosTheta": 0.259,
      "alpha0": 0.269,
      "alpha1": 0.455,
      "alpha2": 0.258,
      "g1": 1.69,
      "exact": {
        "cosTheta": 0.258819,
        "alpha0": 0.26933,
        "alpha1": 0.4548,
        "alpha2": 0.258027,
        "g1": 1.6886
      },
      "isExamCore": true,
      "isHighlight": true,
      "highlightNote": "丙类功放典型考题高频角：α0=0.269，α1=0.455，g1=1.69"
    },
    {
      "thetaDeg": 76,
      "bookPage": 142,
      "cosTheta": 0.242,
      "alpha0": 0.273,
      "alpha1": 0.459,
      "alpha2": 0.256,
      "g1": 1.68,
      "exact": {
        "cosTheta": 0.241922,
        "alpha0": 0.272676,
        "alpha1": 0.458401,
        "alpha2": 0.255716,
        "g1": 1.6811
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 77,
      "bookPage": 142,
      "cosTheta": 0.225,
      "alpha0": 0.276,
      "alpha1": 0.463,
      "alpha2": 0.253,
      "g1": 1.68,
      "exact": {
        "cosTheta": 0.224951,
        "alpha0": 0.276012,
        "alpha1": 0.461918,
        "alpha2": 0.25328,
        "g1": 1.6735
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 78,
      "bookPage": 142,
      "cosTheta": 0.208,
      "alpha0": 0.279,
      "alpha1": 0.466,
      "alpha2": 0.251,
      "g1": 1.67,
      "exact": {
        "cosTheta": 0.207912,
        "alpha0": 0.279336,
        "alpha1": 0.465351,
        "alpha2": 0.250725,
        "g1": 1.6659
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 79,
      "bookPage": 142,
      "cosTheta": 0.191,
      "alpha0": 0.283,
      "alpha1": 0.469,
      "alpha2": 0.248,
      "g1": 1.66,
      "exact": {
        "cosTheta": 0.190809,
        "alpha0": 0.28265,
        "alpha1": 0.468701,
        "alpha2": 0.248055,
        "g1": 1.6582
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 80,
      "bookPage": 142,
      "cosTheta": 0.174,
      "alpha0": 0.286,
      "alpha1": 0.472,
      "alpha2": 0.245,
      "g1": 1.65,
      "exact": {
        "cosTheta": 0.173648,
        "alpha0": 0.285952,
        "alpha1": 0.471966,
        "alpha2": 0.245272,
        "g1": 1.6505
      },
      "isExamCore": true,
      "isHighlight": true,
      "highlightNote": "丙类功放最佳导通角上限（70°~80°），α0=0.286，α1=0.472，g1=1.65"
    },
    {
      "thetaDeg": 81,
      "bookPage": 142,
      "cosTheta": 0.156,
      "alpha0": 0.289,
      "alpha1": 0.475,
      "alpha2": 0.242,
      "g1": 1.64,
      "exact": {
        "cosTheta": 0.156434,
        "alpha0": 0.289243,
        "alpha1": 0.475148,
        "alpha2": 0.242382,
        "g1": 1.6427
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 82,
      "bookPage": 142,
      "cosTheta": 0.139,
      "alpha0": 0.293,
      "alpha1": 0.478,
      "alpha2": 0.239,
      "g1": 1.63,
      "exact": {
        "cosTheta": 0.139173,
        "alpha0": 0.292522,
        "alpha1": 0.478245,
        "alpha2": 0.239387,
        "g1": 1.6349
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 83,
      "bookPage": 142,
      "cosTheta": 0.122,
      "alpha0": 0.296,
      "alpha1": 0.481,
      "alpha2": 0.236,
      "g1": 1.62,
      "exact": {
        "cosTheta": 0.121869,
        "alpha0": 0.29579,
        "alpha1": 0.481259,
        "alpha2": 0.236294,
        "g1": 1.627
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 84,
      "bookPage": 142,
      "cosTheta": 0.105,
      "alpha0": 0.299,
      "alpha1": 0.484,
      "alpha2": 0.233,
      "g1": 1.61,
      "exact": {
        "cosTheta": 0.104528,
        "alpha0": 0.299045,
        "alpha1": 0.484188,
        "alpha2": 0.233104,
        "g1": 1.6191
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 85,
      "bookPage": 142,
      "cosTheta": 0.087,
      "alpha0": 0.302,
      "alpha1": 0.487,
      "alpha2": 0.23,
      "g1": 1.61,
      "exact": {
        "cosTheta": 0.087156,
        "alpha0": 0.302288,
        "alpha1": 0.487033,
        "alpha2": 0.229824,
        "g1": 1.6112
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 86,
      "bookPage": 142,
      "cosTheta": 0.07,
      "alpha0": 0.305,
      "alpha1": 0.49,
      "alpha2": 0.226,
      "g1": 1.61,
      "exact": {
        "cosTheta": 0.069756,
        "alpha0": 0.305518,
        "alpha1": 0.489794,
        "alpha2": 0.226456,
        "g1": 1.6032
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 87,
      "bookPage": 142,
      "cosTheta": 0.052,
      "alpha0": 0.308,
      "alpha1": 0.493,
      "alpha2": 0.223,
      "g1": 1.6,
      "exact": {
        "cosTheta": 0.052336,
        "alpha0": 0.308736,
        "alpha1": 0.492471,
        "alpha2": 0.223007,
        "g1": 1.5951
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 88,
      "bookPage": 142,
      "cosTheta": 0.035,
      "alpha0": 0.312,
      "alpha1": 0.496,
      "alpha2": 0.219,
      "g1": 1.59,
      "exact": {
        "cosTheta": 0.034899,
        "alpha0": 0.311941,
        "alpha1": 0.495064,
        "alpha2": 0.219479,
        "g1": 1.587
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 89,
      "bookPage": 142,
      "cosTheta": 0.017,
      "alpha0": 0.315,
      "alpha1": 0.498,
      "alpha2": 0.216,
      "g1": 1.58,
      "exact": {
        "cosTheta": 0.017452,
        "alpha0": 0.315132,
        "alpha1": 0.497574,
        "alpha2": 0.215877,
        "g1": 1.5789
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 90,
      "bookPage": 142,
      "cosTheta": 0.0,
      "alpha0": 0.319,
      "alpha1": 0.5,
      "alpha2": 0.212,
      "g1": 1.57,
      "exact": {
        "cosTheta": 0.0,
        "alpha0": 0.31831,
        "alpha1": 0.5,
        "alpha2": 0.212207,
        "g1": 1.5708
      },
      "isExamCore": true,
      "isHighlight": true,
      "highlightNote": "乙类临界分界角（习题4-5）：α0=0.319，α1=0.500，g1=1.57"
    },
    {
      "thetaDeg": 91,
      "bookPage": 142,
      "cosTheta": -0.017,
      "alpha0": 0.322,
      "alpha1": 0.502,
      "alpha2": 0.208,
      "g1": 1.56,
      "exact": {
        "cosTheta": -0.017452,
        "alpha0": 0.321474,
        "alpha1": 0.502343,
        "alpha2": 0.208471,
        "g1": 1.5626
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 92,
      "bookPage": 142,
      "cosTheta": -0.035,
      "alpha0": 0.325,
      "alpha1": 0.504,
      "alpha2": 0.205,
      "g1": 1.55,
      "exact": {
        "cosTheta": -0.034899,
        "alpha0": 0.324624,
        "alpha1": 0.504603,
        "alpha2": 0.204676,
        "g1": 1.5544
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 93,
      "bookPage": 142,
      "cosTheta": -0.052,
      "alpha0": 0.328,
      "alpha1": 0.506,
      "alpha2": 0.201,
      "g1": 1.54,
      "exact": {
        "cosTheta": -0.052336,
        "alpha0": 0.32776,
        "alpha1": 0.50678,
        "alpha2": 0.200825,
        "g1": 1.5462
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 94,
      "bookPage": 142,
      "cosTheta": -0.07,
      "alpha0": 0.331,
      "alpha1": 0.508,
      "alpha2": 0.197,
      "g1": 1.53,
      "exact": {
        "cosTheta": -0.069756,
        "alpha0": 0.330882,
        "alpha1": 0.508875,
        "alpha2": 0.196923,
        "g1": 1.5379
      },
      "bookTypo": {
        "field": "g1",
        "bookPrinted": 0.53,
        "corrected": 1.53,
        "note": "教材P142印刷笔误：g1印为0.53，按解析值及邻行趋势应为1.53"
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 95,
      "bookPage": 142,
      "cosTheta": -0.087,
      "alpha0": 0.334,
      "alpha1": 0.51,
      "alpha2": 0.193,
      "g1": 1.53,
      "exact": {
        "cosTheta": -0.087156,
        "alpha0": 0.333988,
        "alpha1": 0.510888,
        "alpha2": 0.192974,
        "g1": 1.5297
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 96,
      "bookPage": 142,
      "cosTheta": -0.105,
      "alpha0": 0.337,
      "alpha1": 0.512,
      "alpha2": 0.189,
      "g1": 1.52,
      "exact": {
        "cosTheta": -0.104528,
        "alpha0": 0.33708,
        "alpha1": 0.512819,
        "alpha2": 0.188984,
        "g1": 1.5214
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 97,
      "bookPage": 142,
      "cosTheta": -0.122,
      "alpha0": 0.34,
      "alpha1": 0.514,
      "alpha2": 0.185,
      "g1": 1.51,
      "exact": {
        "cosTheta": -0.121869,
        "alpha0": 0.340157,
        "alpha1": 0.51467,
        "alpha2": 0.184956,
        "g1": 1.513
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 98,
      "bookPage": 142,
      "cosTheta": -0.139,
      "alpha0": 0.343,
      "alpha1": 0.516,
      "alpha2": 0.181,
      "g1": 1.5,
      "exact": {
        "cosTheta": -0.139173,
        "alpha0": 0.343217,
        "alpha1": 0.516439,
        "alpha2": 0.180895,
        "g1": 1.5047
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 99,
      "bookPage": 142,
      "cosTheta": -0.156,
      "alpha0": 0.347,
      "alpha1": 0.518,
      "alpha2": 0.177,
      "g1": 1.49,
      "exact": {
        "cosTheta": -0.156434,
        "alpha0": 0.346263,
        "alpha1": 0.518128,
        "alpha2": 0.176806,
        "g1": 1.4963
      },
      "isExamCore": true,
      "isHighlight": false
    },
    {
      "thetaDeg": 100,
      "bookPage": 143,
      "cosTheta": -0.174,
      "alpha0": 0.35,
      "alpha1": 0.52,
      "alpha2": 0.172,
      "g1": 1.49,
      "exact": {
        "cosTheta": -0.173648,
        "alpha0": 0.349291,
        "alpha1": 0.519738,
        "alpha2": 0.172693,
        "g1": 1.488
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 101,
      "bookPage": 143,
      "cosTheta": -0.191,
      "alpha0": 0.353,
      "alpha1": 0.521,
      "alpha2": 0.168,
      "g1": 1.48,
      "exact": {
        "cosTheta": -0.190809,
        "alpha0": 0.352304,
        "alpha1": 0.521269,
        "alpha2": 0.168561,
        "g1": 1.4796
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 102,
      "bookPage": 143,
      "cosTheta": -0.208,
      "alpha0": 0.355,
      "alpha1": 0.522,
      "alpha2": 0.164,
      "g1": 1.47,
      "exact": {
        "cosTheta": -0.207912,
        "alpha0": 0.3553,
        "alpha1": 0.522721,
        "alpha2": 0.164413,
        "g1": 1.4712
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 103,
      "bookPage": 143,
      "cosTheta": -0.225,
      "alpha0": 0.358,
      "alpha1": 0.524,
      "alpha2": 0.16,
      "g1": 1.46,
      "exact": {
        "cosTheta": -0.224951,
        "alpha0": 0.358278,
        "alpha1": 0.524095,
        "alpha2": 0.160255,
        "g1": 1.4628
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 104,
      "bookPage": 143,
      "cosTheta": -0.242,
      "alpha0": 0.361,
      "alpha1": 0.525,
      "alpha2": 0.156,
      "g1": 1.45,
      "exact": {
        "cosTheta": -0.241922,
        "alpha0": 0.36124,
        "alpha1": 0.525393,
        "alpha2": 0.156091,
        "g1": 1.4544
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 105,
      "bookPage": 143,
      "cosTheta": -0.259,
      "alpha0": 0.364,
      "alpha1": 0.526,
      "alpha2": 0.152,
      "g1": 1.45,
      "exact": {
        "cosTheta": -0.258819,
        "alpha0": 0.364184,
        "alpha1": 0.526613,
        "alpha2": 0.151924,
        "g1": 1.446
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 106,
      "bookPage": 143,
      "cosTheta": -0.276,
      "alpha0": 0.366,
      "alpha1": 0.527,
      "alpha2": 0.147,
      "g1": 1.44,
      "exact": {
        "cosTheta": -0.275637,
        "alpha0": 0.36711,
        "alpha1": 0.527758,
        "alpha2": 0.14776,
        "g1": 1.4376
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 107,
      "bookPage": 143,
      "cosTheta": -0.292,
      "alpha0": 0.369,
      "alpha1": 0.528,
      "alpha2": 0.143,
      "g1": 1.43,
      "exact": {
        "cosTheta": -0.292372,
        "alpha0": 0.370017,
        "alpha1": 0.528828,
        "alpha2": 0.143602,
        "g1": 1.4292
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 108,
      "bookPage": 143,
      "cosTheta": -0.309,
      "alpha0": 0.373,
      "alpha1": 0.529,
      "alpha2": 0.139,
      "g1": 1.42,
      "exact": {
        "cosTheta": -0.309017,
        "alpha0": 0.372906,
        "alpha1": 0.529824,
        "alpha2": 0.139455,
        "g1": 1.4208
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 109,
      "bookPage": 143,
      "cosTheta": -0.326,
      "alpha0": 0.376,
      "alpha1": 0.53,
      "alpha2": 0.135,
      "g1": 1.41,
      "exact": {
        "cosTheta": -0.325568,
        "alpha0": 0.375777,
        "alpha1": 0.530747,
        "alpha2": 0.135322,
        "g1": 1.4124
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 110,
      "bookPage": 143,
      "cosTheta": -0.342,
      "alpha0": 0.379,
      "alpha1": 0.531,
      "alpha2": 0.131,
      "g1": 1.4,
      "exact": {
        "cosTheta": -0.34202,
        "alpha0": 0.378628,
        "alpha1": 0.531597,
        "alpha2": 0.131207,
        "g1": 1.404
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 111,
      "bookPage": 143,
      "cosTheta": -0.358,
      "alpha0": 0.382,
      "alpha1": 0.532,
      "alpha2": 0.127,
      "g1": 1.39,
      "exact": {
        "cosTheta": -0.358368,
        "alpha0": 0.381459,
        "alpha1": 0.532376,
        "alpha2": 0.127115,
        "g1": 1.3956
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 112,
      "bookPage": 143,
      "cosTheta": -0.375,
      "alpha0": 0.384,
      "alpha1": 0.532,
      "alpha2": 0.123,
      "g1": 1.38,
      "exact": {
        "cosTheta": -0.374607,
        "alpha0": 0.38427,
        "alpha1": 0.533084,
        "alpha2": 0.123049,
        "g1": 1.3873
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 113,
      "bookPage": 143,
      "cosTheta": -0.391,
      "alpha0": 0.387,
      "alpha1": 0.533,
      "alpha2": 0.119,
      "g1": 1.38,
      "exact": {
        "cosTheta": -0.390731,
        "alpha0": 0.387061,
        "alpha1": 0.533722,
        "alpha2": 0.119013,
        "g1": 1.3789
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 114,
      "bookPage": 143,
      "cosTheta": -0.407,
      "alpha0": 0.39,
      "alpha1": 0.534,
      "alpha2": 0.115,
      "g1": 1.37,
      "exact": {
        "cosTheta": -0.406737,
        "alpha0": 0.389832,
        "alpha1": 0.534292,
        "alpha2": 0.11501,
        "g1": 1.3706
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 115,
      "bookPage": 143,
      "cosTheta": -0.423,
      "alpha0": 0.392,
      "alpha1": 0.534,
      "alpha2": 0.111,
      "g1": 1.36,
      "exact": {
        "cosTheta": -0.422618,
        "alpha0": 0.392581,
        "alpha1": 0.534795,
        "alpha2": 0.111045,
        "g1": 1.3623
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 116,
      "bookPage": 143,
      "cosTheta": -0.438,
      "alpha0": 0.395,
      "alpha1": 0.535,
      "alpha2": 0.107,
      "g1": 1.35,
      "exact": {
        "cosTheta": -0.438371,
        "alpha0": 0.395309,
        "alpha1": 0.535231,
        "alpha2": 0.107119,
        "g1": 1.354
      },
      "bookTypo": {
        "field": "alpha2",
        "bookPrinted": 0.117,
        "corrected": 0.107,
        "note": "教材P143印刷笔误：alpha2印为0.117，按解析值及邻行趋势应为0.107"
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 117,
      "bookPage": 143,
      "cosTheta": -0.454,
      "alpha0": 0.398,
      "alpha1": 0.535,
      "alpha2": 0.103,
      "g1": 1.34,
      "exact": {
        "cosTheta": -0.45399,
        "alpha0": 0.398015,
        "alpha1": 0.535601,
        "alpha2": 0.103238,
        "g1": 1.3457
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 118,
      "bookPage": 143,
      "cosTheta": -0.469,
      "alpha0": 0.401,
      "alpha1": 0.535,
      "alpha2": 0.099,
      "g1": 1.33,
      "exact": {
        "cosTheta": -0.469472,
        "alpha0": 0.400699,
        "alpha1": 0.535908,
        "alpha2": 0.099404,
        "g1": 1.3374
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 119,
      "bookPage": 143,
      "cosTheta": -0.485,
      "alpha0": 0.404,
      "alpha1": 0.536,
      "alpha2": 0.096,
      "g1": 1.33,
      "exact": {
        "cosTheta": -0.48481,
        "alpha0": 0.40336,
        "alpha1": 0.536151,
        "alpha2": 0.095619,
        "g1": 1.3292
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 120,
      "bookPage": 143,
      "cosTheta": -0.5,
      "alpha0": 0.406,
      "alpha1": 0.536,
      "alpha2": 0.092,
      "g1": 1.32,
      "exact": {
        "cosTheta": -0.5,
        "alpha0": 0.405999,
        "alpha1": 0.536333,
        "alpha2": 0.091888,
        "g1": 1.321
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 121,
      "bookPage": 143,
      "cosTheta": -0.515,
      "alpha0": 0.408,
      "alpha1": 0.536,
      "alpha2": 0.088,
      "g1": 1.31,
      "exact": {
        "cosTheta": -0.515038,
        "alpha0": 0.408613,
        "alpha1": 0.536454,
        "alpha2": 0.088213,
        "g1": 1.3129
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 122,
      "bookPage": 143,
      "cosTheta": -0.53,
      "alpha0": 0.411,
      "alpha1": 0.536,
      "alpha2": 0.084,
      "g1": 1.3,
      "exact": {
        "cosTheta": -0.529919,
        "alpha0": 0.411204,
        "alpha1": 0.536515,
        "alpha2": 0.084596,
        "g1": 1.3047
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 123,
      "bookPage": 143,
      "cosTheta": -0.545,
      "alpha0": 0.413,
      "alpha1": 0.536,
      "alpha2": 0.081,
      "g1": 1.3,
      "exact": {
        "cosTheta": -0.544639,
        "alpha0": 0.413771,
        "alpha1": 0.536519,
        "alpha2": 0.081041,
        "g1": 1.2967
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 124,
      "bookPage": 143,
      "cosTheta": -0.559,
      "alpha0": 0.416,
      "alpha1": 0.536,
      "alpha2": 0.078,
      "g1": 1.29,
      "exact": {
        "cosTheta": -0.559193,
        "alpha0": 0.416313,
        "alpha1": 0.536467,
        "alpha2": 0.07755,
        "g1": 1.2886
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 125,
      "bookPage": 143,
      "cosTheta": -0.574,
      "alpha0": 0.419,
      "alpha1": 0.536,
      "alpha2": 0.074,
      "g1": 1.28,
      "exact": {
        "cosTheta": -0.573576,
        "alpha0": 0.41883,
        "alpha1": 0.536359,
        "alpha2": 0.074125,
        "g1": 1.2806
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 126,
      "bookPage": 143,
      "cosTheta": -0.588,
      "alpha0": 0.422,
      "alpha1": 0.536,
      "alpha2": 0.071,
      "g1": 1.27,
      "exact": {
        "cosTheta": -0.587785,
        "alpha0": 0.421321,
        "alpha1": 0.536197,
        "alpha2": 0.070769,
        "g1": 1.2727
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 127,
      "bookPage": 143,
      "cosTheta": -0.602,
      "alpha0": 0.424,
      "alpha1": 0.535,
      "alpha2": 0.068,
      "g1": 1.26,
      "exact": {
        "cosTheta": -0.601815,
        "alpha0": 0.423786,
        "alpha1": 0.535983,
        "alpha2": 0.067483,
        "g1": 1.2647
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 128,
      "bookPage": 143,
      "cosTheta": -0.616,
      "alpha0": 0.426,
      "alpha1": 0.535,
      "alpha2": 0.064,
      "g1": 1.25,
      "exact": {
        "cosTheta": -0.615661,
        "alpha0": 0.426225,
        "alpha1": 0.535718,
        "alpha2": 0.06427,
        "g1": 1.2569
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 129,
      "bookPage": 143,
      "cosTheta": -0.629,
      "alpha0": 0.428,
      "alpha1": 0.535,
      "alpha2": 0.061,
      "g1": 1.25,
      "exact": {
        "cosTheta": -0.62932,
        "alpha0": 0.428636,
        "alpha1": 0.535403,
        "alpha2": 0.061131,
        "g1": 1.2491
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 130,
      "bookPage": 143,
      "cosTheta": -0.643,
      "alpha0": 0.431,
      "alpha1": 0.534,
      "alpha2": 0.058,
      "g1": 1.24,
      "exact": {
        "cosTheta": -0.642788,
        "alpha0": 0.43102,
        "alpha1": 0.535041,
        "alpha2": 0.058068,
        "g1": 1.2413
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 131,
      "bookPage": 143,
      "cosTheta": -0.656,
      "alpha0": 0.433,
      "alpha1": 0.534,
      "alpha2": 0.055,
      "g1": 1.23,
      "exact": {
        "cosTheta": -0.656059,
        "alpha0": 0.433376,
        "alpha1": 0.534633,
        "alpha2": 0.055084,
        "g1": 1.2336
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 132,
      "bookPage": 143,
      "cosTheta": -0.669,
      "alpha0": 0.436,
      "alpha1": 0.533,
      "alpha2": 0.052,
      "g1": 1.22,
      "exact": {
        "cosTheta": -0.669131,
        "alpha0": 0.435704,
        "alpha1": 0.53418,
        "alpha2": 0.052178,
        "g1": 1.226
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 133,
      "bookPage": 143,
      "cosTheta": -0.682,
      "alpha0": 0.438,
      "alpha1": 0.533,
      "alpha2": 0.049,
      "g1": 1.22,
      "exact": {
        "cosTheta": -0.681998,
        "alpha0": 0.438002,
        "alpha1": 0.533684,
        "alpha2": 0.049353,
        "g1": 1.2185
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 134,
      "bookPage": 143,
      "cosTheta": -0.695,
      "alpha0": 0.44,
      "alpha1": 0.532,
      "alpha2": 0.047,
      "g1": 1.21,
      "exact": {
        "cosTheta": -0.694658,
        "alpha0": 0.44027,
        "alpha1": 0.533147,
        "alpha2": 0.04661,
        "g1": 1.211
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 135,
      "bookPage": 143,
      "cosTheta": -0.707,
      "alpha0": 0.443,
      "alpha1": 0.532,
      "alpha2": 0.044,
      "g1": 1.2,
      "exact": {
        "cosTheta": -0.707107,
        "alpha0": 0.442508,
        "alpha1": 0.532571,
        "alpha2": 0.043949,
        "g1": 1.2035
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 136,
      "bookPage": 143,
      "cosTheta": -0.719,
      "alpha0": 0.445,
      "alpha1": 0.531,
      "alpha2": 0.041,
      "g1": 1.19,
      "exact": {
        "cosTheta": -0.71934,
        "alpha0": 0.444716,
        "alpha1": 0.531956,
        "alpha2": 0.041372,
        "g1": 1.1962
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 137,
      "bookPage": 143,
      "cosTheta": -0.731,
      "alpha0": 0.447,
      "alpha1": 0.53,
      "alpha2": 0.039,
      "g1": 1.19,
      "exact": {
        "cosTheta": -0.731354,
        "alpha0": 0.446892,
        "alpha1": 0.531306,
        "alpha2": 0.03888,
        "g1": 1.1889
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 138,
      "bookPage": 143,
      "cosTheta": -0.743,
      "alpha0": 0.449,
      "alpha1": 0.53,
      "alpha2": 0.037,
      "g1": 1.18,
      "exact": {
        "cosTheta": -0.743145,
        "alpha0": 0.449036,
        "alpha1": 0.530621,
        "alpha2": 0.036472,
        "g1": 1.1817
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 139,
      "bookPage": 143,
      "cosTheta": -0.755,
      "alpha0": 0.451,
      "alpha1": 0.529,
      "alpha2": 0.034,
      "g1": 1.17,
      "exact": {
        "cosTheta": -0.75471,
        "alpha0": 0.451148,
        "alpha1": 0.529904,
        "alpha2": 0.034149,
        "g1": 1.1746
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 140,
      "bookPage": 143,
      "cosTheta": -0.766,
      "alpha0": 0.453,
      "alpha1": 0.528,
      "alpha2": 0.032,
      "g1": 1.17,
      "exact": {
        "cosTheta": -0.766044,
        "alpha0": 0.453226,
        "alpha1": 0.529157,
        "alpha2": 0.031912,
        "g1": 1.1675
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 141,
      "bookPage": 143,
      "cosTheta": -0.777,
      "alpha0": 0.455,
      "alpha1": 0.527,
      "alpha2": 0.03,
      "g1": 1.16,
      "exact": {
        "cosTheta": -0.777146,
        "alpha0": 0.455271,
        "alpha1": 0.528381,
        "alpha2": 0.029761,
        "g1": 1.1606
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 142,
      "bookPage": 143,
      "cosTheta": -0.788,
      "alpha0": 0.457,
      "alpha1": 0.527,
      "alpha2": 0.028,
      "g1": 1.15,
      "exact": {
        "cosTheta": -0.788011,
        "alpha0": 0.457281,
        "alpha1": 0.527579,
        "alpha2": 0.027696,
        "g1": 1.1537
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 143,
      "bookPage": 143,
      "cosTheta": -0.799,
      "alpha0": 0.459,
      "alpha1": 0.526,
      "alpha2": 0.026,
      "g1": 1.15,
      "exact": {
        "cosTheta": -0.798636,
        "alpha0": 0.459257,
        "alpha1": 0.526752,
        "alpha2": 0.025716,
        "g1": 1.147
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 144,
      "bookPage": 143,
      "cosTheta": -0.809,
      "alpha0": 0.461,
      "alpha1": 0.526,
      "alpha2": 0.024,
      "g1": 1.14,
      "exact": {
        "cosTheta": -0.809017,
        "alpha0": 0.461196,
        "alpha1": 0.525902,
        "alpha2": 0.023822,
        "g1": 1.1403
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 145,
      "bookPage": 143,
      "cosTheta": -0.819,
      "alpha0": 0.463,
      "alpha1": 0.525,
      "alpha2": 0.022,
      "g1": 1.13,
      "exact": {
        "cosTheta": -0.819152,
        "alpha0": 0.463099,
        "alpha1": 0.525032,
        "alpha2": 0.022012,
        "g1": 1.1337
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 146,
      "bookPage": 143,
      "cosTheta": -0.829,
      "alpha0": 0.465,
      "alpha1": 0.524,
      "alpha2": 0.02,
      "g1": 1.13,
      "exact": {
        "cosTheta": -0.829038,
        "alpha0": 0.464965,
        "alpha1": 0.524143,
        "alpha2": 0.020287,
        "g1": 1.1273
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 147,
      "bookPage": 143,
      "cosTheta": -0.839,
      "alpha0": 0.467,
      "alpha1": 0.523,
      "alpha2": 0.019,
      "g1": 1.12,
      "exact": {
        "cosTheta": -0.838671,
        "alpha0": 0.466793,
        "alpha1": 0.523238,
        "alpha2": 0.018646,
        "g1": 1.1209
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 148,
      "bookPage": 143,
      "cosTheta": -0.848,
      "alpha0": 0.468,
      "alpha1": 0.522,
      "alpha2": 0.017,
      "g1": 1.12,
      "exact": {
        "cosTheta": -0.848048,
        "alpha0": 0.468582,
        "alpha1": 0.522319,
        "alpha2": 0.017087,
        "g1": 1.1147
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 149,
      "bookPage": 143,
      "cosTheta": -0.857,
      "alpha0": 0.47,
      "alpha1": 0.521,
      "alpha2": 0.015,
      "g1": 1.11,
      "exact": {
        "cosTheta": -0.857167,
        "alpha0": 0.470332,
        "alpha1": 0.521387,
        "alpha2": 0.015611,
        "g1": 1.1086
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 150,
      "bookPage": 143,
      "cosTheta": -0.866,
      "alpha0": 0.472,
      "alpha1": 0.52,
      "alpha2": 0.014,
      "g1": 1.1,
      "exact": {
        "cosTheta": -0.866025,
        "alpha0": 0.472042,
        "alpha1": 0.520446,
        "alpha2": 0.014215,
        "g1": 1.1025
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 151,
      "bookPage": 143,
      "cosTheta": -0.875,
      "alpha0": 0.474,
      "alpha1": 0.519,
      "alpha2": 0.013,
      "g1": 1.09,
      "exact": {
        "cosTheta": -0.87462,
        "alpha0": 0.473711,
        "alpha1": 0.519497,
        "alpha2": 0.012899,
        "g1": 1.0967
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 152,
      "bookPage": 144,
      "cosTheta": -0.883,
      "alpha0": 0.475,
      "alpha1": 0.517,
      "alpha2": 0.012,
      "g1": 1.09,
      "exact": {
        "cosTheta": -0.882948,
        "alpha0": 0.475339,
        "alpha1": 0.518543,
        "alpha2": 0.011661,
        "g1": 1.0909
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 153,
      "bookPage": 144,
      "cosTheta": -0.891,
      "alpha0": 0.477,
      "alpha1": 0.517,
      "alpha2": 0.01,
      "g1": 1.08,
      "exact": {
        "cosTheta": -0.891007,
        "alpha0": 0.476923,
        "alpha1": 0.517586,
        "alpha2": 0.0105,
        "g1": 1.0853
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 154,
      "bookPage": 144,
      "cosTheta": -0.899,
      "alpha0": 0.479,
      "alpha1": 0.516,
      "alpha2": 0.009,
      "g1": 1.08,
      "exact": {
        "cosTheta": -0.898794,
        "alpha0": 0.478465,
        "alpha1": 0.516629,
        "alpha2": 0.009415,
        "g1": 1.0798
      },
      "bookTypo": {
        "field": "alpha0",
        "bookPrinted": 3.479,
        "corrected": 0.479,
        "note": "教材P144印刷笔误：alpha0印为3.479，按解析值及邻行趋势应为0.479"
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 155,
      "bookPage": 144,
      "cosTheta": -0.906,
      "alpha0": 0.48,
      "alpha1": 0.515,
      "alpha2": 0.008,
      "g1": 1.07,
      "exact": {
        "cosTheta": -0.906308,
        "alpha0": 0.479962,
        "alpha1": 0.515673,
        "alpha2": 0.008403,
        "g1": 1.0744
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 156,
      "bookPage": 144,
      "cosTheta": -0.914,
      "alpha0": 0.481,
      "alpha1": 0.514,
      "alpha2": 0.007,
      "g1": 1.07,
      "exact": {
        "cosTheta": -0.913545,
        "alpha0": 0.481414,
        "alpha1": 0.514721,
        "alpha2": 0.007462,
        "g1": 1.0692
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 157,
      "bookPage": 144,
      "cosTheta": -0.92,
      "alpha0": 0.483,
      "alpha1": 0.513,
      "alpha2": 0.007,
      "g1": 1.07,
      "exact": {
        "cosTheta": -0.920505,
        "alpha0": 0.48282,
        "alpha1": 0.513776,
        "alpha2": 0.006591,
        "g1": 1.0641
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 158,
      "bookPage": 144,
      "cosTheta": -0.927,
      "alpha0": 0.485,
      "alpha1": 0.512,
      "alpha2": 0.006,
      "g1": 1.06,
      "exact": {
        "cosTheta": -0.927184,
        "alpha0": 0.484179,
        "alpha1": 0.51284,
        "alpha2": 0.005788,
        "g1": 1.0592
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 159,
      "bookPage": 144,
      "cosTheta": -0.934,
      "alpha0": 0.486,
      "alpha1": 0.511,
      "alpha2": 0.005,
      "g1": 1.05,
      "exact": {
        "cosTheta": -0.93358,
        "alpha0": 0.48549,
        "alpha1": 0.511915,
        "alpha2": 0.005051,
        "g1": 1.0544
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 160,
      "bookPage": 144,
      "cosTheta": -0.94,
      "alpha0": 0.487,
      "alpha1": 0.51,
      "alpha2": 0.004,
      "g1": 1.05,
      "exact": {
        "cosTheta": -0.939693,
        "alpha0": 0.486753,
        "alpha1": 0.511005,
        "alpha2": 0.004377,
        "g1": 1.0498
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 161,
      "bookPage": 144,
      "cosTheta": -0.946,
      "alpha0": 0.488,
      "alpha1": 0.509,
      "alpha2": 0.004,
      "g1": 1.04,
      "exact": {
        "cosTheta": -0.945519,
        "alpha0": 0.487965,
        "alpha1": 0.510111,
        "alpha2": 0.003764,
        "g1": 1.0454
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 162,
      "bookPage": 144,
      "cosTheta": -0.951,
      "alpha0": 0.489,
      "alpha1": 0.509,
      "alpha2": 0.003,
      "g1": 1.04,
      "exact": {
        "cosTheta": -0.951057,
        "alpha0": 0.489127,
        "alpha1": 0.509236,
        "alpha2": 0.003209,
        "g1": 1.0411
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 163,
      "bookPage": 144,
      "cosTheta": -0.956,
      "alpha0": 0.49,
      "alpha1": 0.508,
      "alpha2": 0.003,
      "g1": 1.04,
      "exact": {
        "cosTheta": -0.956305,
        "alpha0": 0.490236,
        "alpha1": 0.508384,
        "alpha2": 0.002711,
        "g1": 1.037
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 164,
      "bookPage": 144,
      "cosTheta": -0.961,
      "alpha0": 0.491,
      "alpha1": 0.507,
      "alpha2": 0.002,
      "g1": 1.03,
      "exact": {
        "cosTheta": -0.961262,
        "alpha0": 0.491293,
        "alpha1": 0.507556,
        "alpha2": 0.002266,
        "g1": 1.0331
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 165,
      "bookPage": 144,
      "cosTheta": -0.966,
      "alpha0": 0.492,
      "alpha1": 0.506,
      "alpha2": 0.002,
      "g1": 1.03,
      "exact": {
        "cosTheta": -0.965926,
        "alpha0": 0.492296,
        "alpha1": 0.506756,
        "alpha2": 0.001871,
        "g1": 1.0294
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 166,
      "bookPage": 144,
      "cosTheta": -0.97,
      "alpha0": 0.493,
      "alpha1": 0.506,
      "alpha2": 0.002,
      "g1": 1.03,
      "exact": {
        "cosTheta": -0.970296,
        "alpha0": 0.493243,
        "alpha1": 0.505985,
        "alpha2": 0.001525,
        "g1": 1.0258
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 167,
      "bookPage": 144,
      "cosTheta": -0.974,
      "alpha0": 0.494,
      "alpha1": 0.505,
      "alpha2": 0.001,
      "g1": 1.02,
      "exact": {
        "cosTheta": -0.97437,
        "alpha0": 0.494134,
        "alpha1": 0.505248,
        "alpha2": 0.001223,
        "g1": 1.0225
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 168,
      "bookPage": 144,
      "cosTheta": -0.978,
      "alpha0": 0.495,
      "alpha1": 0.504,
      "alpha2": 0.001,
      "g1": 1.02,
      "exact": {
        "cosTheta": -0.978148,
        "alpha0": 0.494967,
        "alpha1": 0.504547,
        "alpha2": 0.000964,
        "g1": 1.0194
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 169,
      "bookPage": 144,
      "cosTheta": -0.982,
      "alpha0": 0.496,
      "alpha1": 0.503,
      "alpha2": 0.001,
      "g1": 1.01,
      "exact": {
        "cosTheta": -0.981627,
        "alpha0": 0.495742,
        "alpha1": 0.503884,
        "alpha2": 0.000744,
        "g1": 1.0164
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 170,
      "bookPage": 144,
      "cosTheta": -0.985,
      "alpha0": 0.496,
      "alpha1": 0.502,
      "alpha2": 0.001,
      "g1": 1.01,
      "exact": {
        "cosTheta": -0.984808,
        "alpha0": 0.496456,
        "alpha1": 0.503262,
        "alpha2": 0.00056,
        "g1": 1.0137
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 171,
      "bookPage": 144,
      "cosTheta": -0.988,
      "alpha0": 0.497,
      "alpha1": 0.502,
      "alpha2": 0.0,
      "g1": 1.01,
      "exact": {
        "cosTheta": -0.987688,
        "alpha0": 0.497109,
        "alpha1": 0.502685,
        "alpha2": 0.000409,
        "g1": 1.0112
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 172,
      "bookPage": 144,
      "cosTheta": -0.99,
      "alpha0": 0.498,
      "alpha1": 0.501,
      "alpha2": 0.0,
      "g1": 1.01,
      "exact": {
        "cosTheta": -0.990268,
        "alpha0": 0.4977,
        "alpha1": 0.502156,
        "alpha2": 0.000287,
        "g1": 1.009
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 173,
      "bookPage": 144,
      "cosTheta": -0.993,
      "alpha0": 0.498,
      "alpha1": 0.501,
      "alpha2": 0.0,
      "g1": 1.01,
      "exact": {
        "cosTheta": -0.992546,
        "alpha0": 0.498227,
        "alpha1": 0.501677,
        "alpha2": 0.000193,
        "g1": 1.0069
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 174,
      "bookPage": 144,
      "cosTheta": -0.994,
      "alpha0": 0.499,
      "alpha1": 0.501,
      "alpha2": 0.0,
      "g1": 1.0,
      "exact": {
        "cosTheta": -0.994522,
        "alpha0": 0.498688,
        "alpha1": 0.501251,
        "alpha2": 0.000122,
        "g1": 1.0051
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 175,
      "bookPage": 144,
      "cosTheta": -0.996,
      "alpha0": 0.499,
      "alpha1": 0.5,
      "alpha2": 0.0,
      "g1": 1.0,
      "exact": {
        "cosTheta": -0.996195,
        "alpha0": 0.499082,
        "alpha1": 0.500883,
        "alpha2": 7e-05,
        "g1": 1.0036
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 176,
      "bookPage": 144,
      "cosTheta": -0.998,
      "alpha0": 0.499,
      "alpha1": 0.5,
      "alpha2": 0.0,
      "g1": 1.0,
      "exact": {
        "cosTheta": -0.997564,
        "alpha0": 0.499408,
        "alpha1": 0.500574,
        "alpha2": 3.6e-05,
        "g1": 1.0023
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 177,
      "bookPage": 144,
      "cosTheta": -0.999,
      "alpha0": 0.5,
      "alpha1": 0.5,
      "alpha2": 0.0,
      "g1": 1.0,
      "exact": {
        "cosTheta": -0.99863,
        "alpha0": 0.499665,
        "alpha1": 0.500328,
        "alpha2": 1.5e-05,
        "g1": 1.0013
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 178,
      "bookPage": 144,
      "cosTheta": -0.999,
      "alpha0": 0.5,
      "alpha1": 0.5,
      "alpha2": 0.0,
      "g1": 1.0,
      "exact": {
        "cosTheta": -0.999391,
        "alpha0": 0.49985,
        "alpha1": 0.500148,
        "alpha2": 5e-06,
        "g1": 1.0006
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 179,
      "bookPage": 144,
      "cosTheta": -1.0,
      "alpha0": 0.5,
      "alpha1": 0.5,
      "alpha2": 0.0,
      "g1": 1.0,
      "exact": {
        "cosTheta": -0.999848,
        "alpha0": 0.499962,
        "alpha1": 0.500038,
        "alpha2": 1e-06,
        "g1": 1.0002
      },
      "isExamCore": false,
      "isHighlight": false
    },
    {
      "thetaDeg": 180,
      "bookPage": 144,
      "cosTheta": -1.0,
      "alpha0": 0.5,
      "alpha1": 0.5,
      "alpha2": 0.0,
      "g1": 1.0,
      "exact": {
        "cosTheta": -1.0,
        "alpha0": 0.5,
        "alpha1": 0.5,
        "alpha2": 0.0,
        "g1": 1.0
      },
      "isExamCore": false,
      "isHighlight": false
    }
  ]
};
})();
