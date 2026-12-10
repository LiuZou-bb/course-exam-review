#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
数据同步与 v2.0 契约校验脚本（JSON -> JS）
读取 project/02_pedagogy/data/*.json，执行 v2.0 严格结构、去网课与数量断言，
生成 web/data/*.js 并挂载到 window.DSP_DATA.*，实现 file:// 零 CORS 运行。
"""

import json
import os
import re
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

FORBIDDEN_PATTERNS = [
    ("videoCatalog", re.compile(r"videoCatalog")),
    ("videoId", re.compile(r"videoId")),
    ("videos", re.compile(r"\bvideos\b")),
    ("网课", re.compile(r"网课")),
    ("V01~V28", re.compile(r"\bV(?:0[1-9]|1[0-9]|2[0-8])\b")),
]

# 严格对齐《考点图片与录音对照表》老师标注的 24 个考点题型红线
BIG_PROBLEM_KPS = {"KP-02", "KP-06", "KP-07", "KP-14", "KP-16", "KP-19", "KP-22"}
QUIZ_KP_TYPE_MAP = {
    # 10 个选择题考点（single）
    "KP-01": "single", "KP-08": "single", "KP-12": "single", "KP-13": "single",
    "KP-15": "single", "KP-18": "single", "KP-20": "single", "KP-21": "single",
    "KP-23": "single", "KP-24": "single",
    # 5 个填空题考点（blank）
    "KP-03": "blank", "KP-05": "blank", "KP-09": "blank", "KP-10": "blank",
    "KP-17": "blank",
    # 2 个判断题考点（judge）
    "KP-04": "judge", "KP-11": "judge",
}


def load_json_with_raw(name):
    """读取指定模块的 JSON 源文本与解析结果。"""
    path = os.path.join(SRC_DIR, f"{name}.json")
    if not os.path.isfile(path):
        raise FileNotFoundError(f"缺少源数据文件: {path}")
    with open(path, "r", encoding="utf-8") as f:
        raw = f.read()
    return raw, json.loads(raw)


def validate_no_video_residue(raw_map):
    """断言 5 份 JSON 全文 0 处网课/视频/V01~V28 残留。"""
    for mod, raw in raw_map.items():
        for label, pat in FORBIDDEN_PATTERNS:
            m = pat.search(raw)
            assert m is None, f"{mod}.json 存在禁词残留 [{label}]: {m.group(0)}"


def validate_all(data, raw_map):
    """执行 v2.0 教学内容与契约断言校验。"""
    validate_no_video_residue(raw_map)

    # 1. meta.json 校验
    meta = data["meta"]
    for key in ("version", "courseInfo", "authorityAlerts", "reductionList"):
        assert key in meta, f"meta.json 缺少键: {key}"
    assert "videoCatalog" not in meta, "meta.json 不允许包含 videoCatalog"
    assert len(meta["authorityAlerts"]) == 3, "权威口径警报必须恰好 3 条"

    # 2. chapters_1_3 + chapters_4_7 校验：7 章 24 考点 + 例题硬规则
    all_chapters = data["chapters_1_3"]["chapters"] + data["chapters_4_7"]["chapters"]
    assert len(all_chapters) == 7, f"章节总数应为 7，实为 {len(all_chapters)}"
    kp_ids = []
    kp_more_total = 0
    for c_idx, chap in enumerate(all_chapters, start=1):
        assert chap["id"] == f"Chap-{c_idx}", f"章节编号异常: {chap['id']}"
        for kp in chap["kps"]:
            kp_ids.append(kp["id"])
            exs = kp.get("examples", [])
            more = kp.get("moreExamples", [])
            assert len(exs) == 2, f"{kp['id']} 主例题数应为 2，实为 {len(exs)}"
            has_gen = any(e.get("originType") == "generated" for e in exs)
            if has_gen:
                assert len(more) == 0, f"{kp['id']} 含 generated 补编例题，moreExamples 必须为空"
            kp_more_total += len(more)
    expected_kps = [f"KP-{i:02d}" for i in range(1, 25)]
    assert sorted(kp_ids) == expected_kps, f"考点清单异常: 共 {len(kp_ids)} 个"

    # 3. big_problems.json 校验：7 专题（每专题 2 道 original 主例题）+ 6 组合，并与 chapters 7 个大题考点严格同步
    bp = data["big_problems"]
    assert len(bp["topics"]) == 7, f"大题专题应为 7 个，实为 {len(bp['topics'])}"
    bp_counts_by_kp = {}
    bp_more_total = 0
    for topic in bp["topics"]:
        exs = topic.get("examples", [])
        more = topic.get("moreExamples", [])
        assert len(exs) == 2, f"{topic['id']} 主例题数应为 2，实为 {len(exs)}"
        for e in exs + more:
            assert e.get("originType") == "original", f"{topic['id']} 例题 {e.get('id')} 必须为 original"
        bp_more_total += len(more)
        bp_counts_by_kp[topic["kpId"]] = (len(exs), len(more))
    assert set(bp_counts_by_kp.keys()) == BIG_PROBLEM_KPS, "big_problems 专题 kpId 集合与 7 大题考点不一致"
    ch_big_total = 0
    for chap in all_chapters:
        for kp in chap["kps"]:
            if kp["id"] in BIG_PROBLEM_KPS:
                c_pair = (len(kp.get("examples", [])), len(kp.get("moreExamples", [])))
                assert c_pair == bp_counts_by_kp[kp["id"]], (
                    f"{kp['id']} 在 chapters 中的例题数 {c_pair} 与 big_problems {bp_counts_by_kp[kp['id']]} 不一致"
                )
                for e in kp.get("examples", []) + kp.get("moreExamples", []):
                    assert e.get("originType") == "original", f"大题考点 {kp['id']} 禁止包含补编题"
                ch_big_total += sum(c_pair)
    assert ch_big_total == 14 + bp_more_total and ch_big_total >= 33, f"7 个大题考点例题总数异常，实为 {ch_big_total}"

    combos = bp["iirDesignMatrix"]["combinations"]
    assert len(combos) == 6, f"IIR 设计矩阵组合应为 6 个，实为 {len(combos)}"
    for combo in combos:
        assert len(combo["steps"]) == 6, f"组合 {combo['key']} 步骤数应为 6"

    # 4. quiz_and_exam.json 校验：严格按 17 个客观小题考点与老师标注题型红线校验 + 模拟卷 100 分
    qe = data["quiz_and_exam"]
    bank = qe["quizBank"]
    assert len(bank) > 0, "自测题库不能为空"
    quiz_by_kp = {k: [] for k in QUIZ_KP_TYPE_MAP}
    for q in bank:
        kid = q.get("kpId")
        assert kid not in BIG_PROBLEM_KPS, f"大题/简答考点 {kid} 严禁出现在 quizBank ({q.get('id')})"
        assert kid in QUIZ_KP_TYPE_MAP, f"未知考点 {kid} ({q.get('id')})"
        expected_type = QUIZ_KP_TYPE_MAP[kid]
        assert q.get("type") == expected_type, (
            f"{q.get('id')} ({kid}) 题型应为 {expected_type}，实为 {q.get('type')}"
        )
        if expected_type == "single":
            assert len(q.get("options", [])) == 4 and q.get("answer") in ("A", "B", "C", "D"), f"{q.get('id')} 单选格式异常"
        elif expected_type == "judge":
            assert q.get("options") == ["正确", "错误"] and q.get("answer") in ("正确", "错误"), f"{q.get('id')} 判断格式异常"
        elif expected_type == "blank":
            avs = q.get("acceptVariants", [])
            assert len(avs) > 0, f"{q.get('id')} 缺少 acceptVariants"
            assert any(all(ord(c) < 128 for c in v) and "\\" not in v and "$" not in v for v in avs), (
                f"{q.get('id')} 缺少纯 ASCII acceptVariants"
            )
        quiz_by_kp[kid].append(q)
    for kid, qs in quiz_by_kp.items():
        assert len(qs) >= 2, f"客观考点 {kid} 在 quizBank 中至少需 2 题，实为 {len(qs)}"
        orig_cnt = sum(1 for q in qs if q.get("originType") == "original")
        gen_cnt = sum(1 for q in qs if q.get("originType") == "generated")
        if gen_cnt > 0:
            assert orig_cnt < 2, f"{kid} 原题数已达 {orig_cnt} >= 2，禁止补编"
            assert len(qs) == 2, f"{kid} 含补编题时总数应恰好补齐至 2，实为 {len(qs)}"

    exam = qe["mockExam"]
    assert exam["totalScore"] == 100, f"模拟卷总分应为 100，实为 {exam['totalScore']}"
    subtotal_sum = sum(sec["subtotalScore"] for sec in exam["sections"])
    assert subtotal_sum == 100, f"各分节小计之和应为 100，实为 {subtotal_sum}"
    q_sum = sum(q["score"] for sec in exam["sections"] for q in sec["questions"])
    assert q_sum == 100, f"所有小题分值之和应为 100，实为 {q_sum}"

    return {
        "chapters": len(all_chapters),
        "kps": len(kp_ids),
        "kpMore": kp_more_total,
        "topics": len(bp["topics"]),
        "bpMore": bp_more_total,
        "iirCombos": len(combos),
        "quizCount": len(bank),
        "quizOrig": sum(1 for q in bank if q.get("originType") == "original"),
        "quizGen": sum(1 for q in bank if q.get("originType") == "generated"),
        "examTotal": exam["totalScore"],
    }


def write_js_module(name, obj):
    """将 JSON 对象包装为挂载到 window.DSP_DATA.<name> 的 Classic JS 文件。"""
    os.makedirs(OUT_DIR, exist_ok=True)
    out_path = os.path.join(OUT_DIR, f"{name}.js")
    payload = json.dumps(obj, ensure_ascii=False, indent=2)
    payload = payload.replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")
    content = (
        f"// 由 web/tools/sync_data.py 自动生成（v2.0），请勿手工修改\n"
        f"(function () {{\n"
        f"  window.DSP_DATA = window.DSP_DATA || {{}};\n"
        f"  window.DSP_DATA.{name} = {payload};\n"
        f"}})();\n"
    )
    with open(out_path, "w", encoding="utf-8", newline="\n") as f:
        f.write(content)
    return out_path


def main():
    raw_map, data = {}, {}
    for m in MODULES:
        raw_map[m], data[m] = load_json_with_raw(m)
    stats = validate_all(data, raw_map)
    written = [write_js_module(m, data[m]) for m in MODULES]
    print("[sync_data] v2.0 契约校验全部通过（0 网课残留）:")
    print(f"  - 章节与考点: {stats['chapters']} 章 / {stats['kps']} 考点（每点 2 主例题 + 共 {stats['kpMore']} 道折叠原题）")
    print(f"  - 大题专题: {stats['topics']} 专题（每题 2 原题 + 共 {stats['bpMore']} 道折叠原题）/ IIR {stats['iirCombos']} 组合")
    print(f"  - 题库与模考: 自测 {stats['quizCount']} 题（原题 {stats['quizOrig']} / 补编 {stats['quizGen']}，严格覆盖 17 客观考点）/ 模拟卷 {stats['examTotal']} 分")
    print(f"[sync_data] 已生成 {len(written)} 份数据脚本至 {OUT_DIR}")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"[sync_data] 失败: {exc}", file=sys.stderr)
        sys.exit(1)
