#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
数据同步与契约校验脚本（JSON -> JS）
读取 project/02_pedagogy/data/*.json，执行严格结构与数量断言，
生成 web/data/*.js 并挂载到 window.DSP_DATA.*，实现 file:// 零 CORS 运行。
"""

import json
import os
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
WEB_DIR = os.path.dirname(SCRIPT_DIR)
ROOT_DIR = os.path.dirname(WEB_DIR)
SRC_DIR = os.path.join(ROOT_DIR, "project", "02_pedagogy", "data")
OUT_DIR = os.path.join(WEB_DIR, "data")

MODULES = [
    "meta",
    "chapters_1_3",
    "chapters_4_7",
    "big_problems",
    "quiz_and_exam",
]


def load_json(name):
    """读取并解析指定模块的 JSON 源文件。"""
    path = os.path.join(SRC_DIR, f"{name}.json")
    if not os.path.isfile(path):
        raise FileNotFoundError(f"缺少源数据文件: {path}")
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)


def validate_all(data):
    """执行教学内容与契约断言校验。"""
    # 1. meta.json 校验：28 集网课（19/7/2）与 3 大权威口径
    meta = data["meta"]
    for key in ("version", "courseInfo", "authorityAlerts", "reductionList", "videoCatalog"):
        assert key in meta, f"meta.json 缺少键: {key}"
    assert len(meta["authorityAlerts"]) == 3, "权威口径警报必须恰好 3 条"
    videos = meta["videoCatalog"]
    assert len(videos) == 28, f"网课数量应为 28，实为 {len(videos)}"
    p_counts = {"must": 0, "support": 0, "skip": 0}
    for idx, v in enumerate(videos, start=1):
        expected_id = f"V{idx:02d}"
        assert v["id"] == expected_id, f"网课编号错位: 期望 {expected_id}，实为 {v['id']}"
        assert v["priority"] in p_counts, f"未知网课优先级: {v['priority']}"
        p_counts[v["priority"]] += 1
    assert p_counts == {"must": 19, "support": 7, "skip": 2}, (
        f"网课分级计数不符（期望 19/7/2），实为 {p_counts}"
    )

    # 2. chapters_1_3 + chapters_4_7 校验：7 章 24 考点
    c13 = data["chapters_1_3"]["chapters"]
    c47 = data["chapters_4_7"]["chapters"]
    all_chapters = c13 + c47
    assert len(all_chapters) == 7, f"章节总数应为 7，实为 {len(all_chapters)}"
    kp_ids = []
    for c_idx, chap in enumerate(all_chapters, start=1):
        assert chap["id"] == f"Chap-{c_idx}", f"章节编号异常: {chap['id']}"
        for kp in chap["kps"]:
            kp_ids.append(kp["id"])
    expected_kps = [f"KP-{i:02d}" for i in range(1, 25)]
    assert sorted(kp_ids) == expected_kps, f"考点清单异常: 共 {len(kp_ids)} 个"

    # 3. big_problems.json 校验：7 大专题与 6 组合
    bp = data["big_problems"]
    assert len(bp["topics"]) == 7, f"大题专题应为 7 个，实为 {len(bp['topics'])}"
    combos = bp["iirDesignMatrix"]["combinations"]
    assert len(combos) == 6, f"IIR 设计矩阵组合应为 6 个，实为 {len(combos)}"
    for combo in combos:
        assert len(combo["steps"]) == 6, f"组合 {combo['key']} 步骤数应为 6"

    # 4. quiz_and_exam.json 校验：题库非空且模拟卷总分 100
    qe = data["quiz_and_exam"]
    assert len(qe["quizBank"]) > 0, "自测题库不能为空"
    exam = qe["mockExam"]
    assert exam["totalScore"] == 100, f"模拟卷总分应为 100，实为 {exam['totalScore']}"
    subtotal_sum = sum(sec["subtotalScore"] for sec in exam["sections"])
    assert subtotal_sum == 100, f"各分节小计之和应为 100，实为 {subtotal_sum}"
    q_sum = sum(q["score"] for sec in exam["sections"] for q in sec["questions"])
    assert q_sum == 100, f"所有小题分值之和应为 100，实为 {q_sum}"

    return {
        "videos": len(videos),
        "priorities": p_counts,
        "chapters": len(all_chapters),
        "kps": len(kp_ids),
        "topics": len(bp["topics"]),
        "iirCombos": len(combos),
        "quizCount": len(qe["quizBank"]),
        "examTotal": exam["totalScore"],
    }


def write_js_module(name, obj):
    """将 JSON 对象包装为挂载到 window.DSP_DATA.<name> 的 Classic JS 文件。"""
    os.makedirs(OUT_DIR, exist_ok=True)
    out_path = os.path.join(OUT_DIR, f"{name}.js")
    payload = json.dumps(obj, ensure_ascii=False, indent=2)
    # 防止极少数 U+2028/U+2029 行分隔符破坏旧版 JS 解析器
    payload = payload.replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")
    content = (
        f"// 由 web/tools/sync_data.py 自动生成，请勿手工修改\n"
        f"(function () {{\n"
        f"  window.DSP_DATA = window.DSP_DATA || {{}};\n"
        f"  window.DSP_DATA.{name} = {payload};\n"
        f"}})();\n"
    )
    with open(out_path, "w", encoding="utf-8", newline="\n") as f:
        f.write(content)
    return out_path


def main():
    data = {m: load_json(m) for m in MODULES}
    stats = validate_all(data)
    written = [write_js_module(m, data[m]) for m in MODULES]
    print("[sync_data] 契约校验全部通过:")
    print(
        f"  - 网课: {stats['videos']} 集 "
        f"(must={stats['priorities']['must']}, "
        f"support={stats['priorities']['support']}, "
        f"skip={stats['priorities']['skip']})"
    )
    print(f"  - 章节与考点: {stats['chapters']} 章 / {stats['kps']} 考点 (KP-01~KP-24)")
    print(f"  - 大题专题: {stats['topics']} 专题 / IIR 设计矩阵 {stats['iirCombos']} 组合")
    print(f"  - 题库与模考: 自测 {stats['quizCount']} 题 / 模拟卷 {stats['examTotal']} 分")
    print(f"[sync_data] 已生成 {len(written)} 份数据脚本至 {OUT_DIR}")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"[sync_data] 失败: {exc}", file=sys.stderr)
        sys.exit(1)
