#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
《高频电子线路》期末复习网页数据同步与契约校验脚本（JSON -> JS + 配图精选拷贝）
只读读取 hf_project/02_pedagogy/data/*.json 与 资料/课后测验/*_files/，
执行严格 Schema v1.0 与四大口径校验，生成 hf_web/data/*.js（挂载 window.HF_DATA），
并将 67 张有效测验配图精选拷贝至 hf_web/assets/quiz_images/{ch12,ch3,ch4,ch7}/。
"""

import json
import os
import re
import shutil
import sys

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
WEB_DIR = os.path.dirname(SCRIPT_DIR)
HF_ROOT = os.path.dirname(WEB_DIR)
SRC_DATA_DIR = os.path.join(HF_ROOT, "hf_project", "02_pedagogy", "data")
SRC_QUIZ_DIR = os.path.join(HF_ROOT, "资料", "课后测验")
OUT_DATA_DIR = os.path.join(WEB_DIR, "data")

CORE_MODULES = [
    ("meta", "meta"),
    ("chapters", "chapters"),
    ("drill_judge_fill", "drillJudgeFill"),
    ("big_problems", "bigProblems"),
    ("cosine_table", "cosineTable"),
    ("mock_exam", "mockExam"),
    ("quiz_clusters", "quizClusters"),
]

QUIZ_MODULES = [
    "quiz_ch1_2",
    "quiz_ch3",
    "quiz_ch4",
    "quiz_ch6",
    "quiz_ch7",
    "quiz_ch8_extra",
]

ID_PATTERN = re.compile(r"^Q-CH[0-9A-Z]+-\d{2,3}$")
UI_BLACKLIST = {"load.png", "popclose.png", "loading.gif", "blank.png"}


def load_json(name):
    """只读加载 02_pedagogy/data/ 下指定 JSON 文件。"""
    path = os.path.join(SRC_DATA_DIR, f"{name}.json")
    if not os.path.isfile(path):
        raise FileNotFoundError(f"缺少上游数据文件: {path}")
    with open(path, "r", encoding="utf-8") as f:
        raw = f.read()
    return raw, json.loads(raw)


def iter_question_images(q):
    """遍历单道题目题干与所有选项中的图片对象。"""
    for img in q.get("stemImages", []):
        yield img
    for opt in q.get("options", []):
        for img in opt.get("images", []):
            yield img


def validate_quiz_modules(quiz_map):
    """按 incremental_quiz_spec_v1.md 执行 6 项强制校验并收集配图列表。"""
    seen_ids = set()
    img_records = {}
    total_q = 0

    for mod_name, mod in quiz_map.items():
        assert mod.get("schemaVersion") == "1.0", f"{mod_name}: schemaVersion 必须为 1.0"
        assert mod.get("moduleId") == mod_name, f"{mod_name}: moduleId 不匹配"
        status = mod.get("status", "ready")
        questions = mod.get("questions", [])
        if status != "pending_release":
            assert len(questions) > 0, f"{mod_name}: 非占位模块题目不能为空"

        for q in questions:
            qid = q.get("id", "")
            assert ID_PATTERN.match(qid), f"{mod_name}: 题号格式非法 {qid}"
            assert qid not in seen_ids, f"全局题号重复: {qid}"
            seen_ids.add(qid)
            total_q += 1

            qtype = q.get("type")
            assert qtype in ("single", "judge", "multi"), f"{qid}: 非法题型 {qtype}"
            opts = q.get("options", [])
            assert len(opts) >= 2, f"{qid}: 选项数量不足 2"
            if qtype == "judge":
                assert [o["key"] for o in opts] == ["对", "错"], f"{qid}: 判断题选项必须为 对/错"

            opt_keys = {o["key"] for o in opts}
            ans = q.get("answer", "")
            assert ans, f"{qid}: answer 不能为空"
            if qtype == "multi":
                assert all(ch in opt_keys for ch in ans), f"{qid}: 多选答案 {ans} 不在选项中"
            else:
                assert ans in opt_keys, f"{qid}: 答案 {ans} 不在选项中"

            stem = q.get("stemText", "")
            assert "<mjx-container" not in stem, f"{qid}: 题干残留未解析公式标签"
            for o in opts:
                otxt = (o.get("text") or "").strip()
                oimgs = o.get("images") or []
                assert "<mjx-container" not in otxt, f"{qid}: 选项残留未解析公式标签"
                assert not oimgs, f"{qid}: 选择题选项不允许包含图片 ({o.get('key')})"
                assert otxt, f"{qid}: 存在文字为空的选项 {o.get('key')}"

            for img in iter_question_images(q):
                asset_path = img.get("assetPath", "")
                rel_path = img.get("relPath", "")
                fname = os.path.basename(asset_path).lower()
                assert fname not in UI_BLACKLIST, f"{qid}: 混入黑名单图标 {fname}"
                if asset_path:
                    img_records[asset_path] = rel_path

    return total_q, img_records


def validate_core_modules(core_map, raw_map):
    """校验 meta/chapters/drill/big_problems/cosine_table/mock_exam 契约与四大口径。"""
    for name, obj in core_map.items():
        assert obj.get("schemaVersion") == "1.0", f"{name}: schemaVersion 必须为 1.0"

    meta = core_map["meta"]
    cals = {c["id"]: c for c in meta.get("criticalCalibrations", [])}
    assert set(cals.keys()) == {"K1", "K2", "K3", "K4"}, "必须完整包含 K1–K4 四大高危口径"
    assert "1/2" in cals["K1"]["standardFormula"] or "\\frac{1}{2}" in cals["K1"]["standardFormula"], "K1 缺少 1/2"
    assert "U_{BZ}" in cals["K3"]["title"] or "U_{BZ}" in cals["K3"]["pitfall"], "K3 缺少 U_{BZ}"
    assert "P277" in cals["K4"]["title"] or "P277" in cals["K4"]["pitfall"], "K4 缺少 P277 勘误"

    chaps = core_map["chapters"]["chapters"]
    assert len(chaps) == 8, f"章节总数必须为 8，实为 {len(chaps)}"

    djf = core_map["drill_judge_fill"]
    assert len(djf["judgeTopics"]) == 10, "判断方向应为 10 个"
    assert len(djf["judgeQuestions"]) == 20, "判断自测应为 20 题"
    assert len(djf["fillDrills"]) == 4, "填空方向应为 4 组"

    bp = core_map["big_problems"]
    assert len(bp["topics"]) == 4, "大题专题必须为 4 个"

    ct = core_map["cosine_table"]
    rows = ct["rows"]
    assert len(rows) == 181, f"余弦脉冲表应为 181 行，实为 {len(rows)}"
    typo_degs = sorted(r["thetaDeg"] for r in rows if r.get("bookTypo"))
    assert typo_degs == [94, 116, 154], f"教材笔误行异常: {typo_degs}"

    me = core_map["mock_exam"]
    assert me["totalScore"] == 100 and me["calculatorAllowed"] is False, "模拟卷总分与禁计算器配置异常"
    sec_sum = sum(s["totalPoints"] for s in me["sections"].values())
    assert sec_sum == 100, f"模拟卷四部分总分之和应为 100，实为 {sec_sum}"

    qc = core_map["quiz_clusters"]
    clusters = qc.get("clusters", [])
    assert len(clusters) == qc.get("totalClusters"), f"考点簇数量与 totalClusters 不一致: {len(clusters)} vs {qc.get('totalClusters')}"
    is_choice_only = bool(qc.get("choiceOnly"))
    max_per_cluster = 7 if is_choice_only else 8
    expected_total = qc.get("totalQuestions", 76 if is_choice_only else 102)
    c_ids = []
    for cl in clusters:
        assert cl.get("id") and cl.get("title") and cl.get("redline") and cl.get("memoryHook"), f"考点簇字段不全: {cl.get('id')}"
        qids = cl.get("questionIds", [])
        assert 1 <= len(qids) <= max_per_cluster, f"考点簇 {cl.get('id')} 题量应在 1~{max_per_cluster} 题内，实为 {len(qids)}"
        c_ids.extend(qids)
    assert len(c_ids) == len(set(c_ids)) == expected_total, f"考点簇必须零重复零遗漏覆盖 {expected_total} 题，实为总数 {len(c_ids)} / 去重 {len(set(c_ids))}"


def sync_quiz_images(img_records, mock_exam):
    """精选只读拷贝所有测验与模拟卷引用的有效配图，并断言 0 缺失、字节 > 0。"""
    for item in mock_exam["sections"]["choice"]["items"]:
        for img in iter_question_images(item):
            ap = img.get("assetPath", "")
            if ap and ap not in img_records:
                img_records[ap] = img.get("relPath", "")

    copied = 0
    for asset_path, rel_path in sorted(img_records.items()):
        dst = os.path.join(WEB_DIR, asset_path.replace("/", os.sep))
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        src = os.path.join(SRC_QUIZ_DIR, rel_path.replace("/", os.sep)) if rel_path else ""
        if src and os.path.isfile(src):
            shutil.copy2(src, dst)
            copied += 1
        assert os.path.isfile(dst), f"配图缺失: {asset_path} (源路径: {src})"
        assert os.path.getsize(dst) > 0, f"配图为空文件: {asset_path}"

    return len(img_records), copied


def write_js(file_stem, assign_expr, payload_obj):
    """输出挂载到 window.HF_DATA 的离线 Classic JS 脚本。"""
    os.makedirs(OUT_DATA_DIR, exist_ok=True)
    out_path = os.path.join(OUT_DATA_DIR, f"{file_stem}.js")
    raw = json.dumps(payload_obj, ensure_ascii=False, indent=2)
    raw = raw.replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")
    content = (
        f"// 由 hf_web/tools/sync_data.py 自动生成（Schema v1.0），请勿手工修改\n"
        f"(function () {{\n"
        f"  window.HF_DATA = window.HF_DATA || {{}};\n"
        f"  window.HF_DATA.quizModules = window.HF_DATA.quizModules || {{}};\n"
        f"  {assign_expr} = {raw};\n"
        f"}})();\n"
    )
    with open(out_path, "w", encoding="utf-8", newline="\n") as f:
        f.write(content)
    return out_path


def main():
    core_map, raw_map, quiz_map = {}, {}, {}
    for file_stem, _ in CORE_MODULES:
        raw_map[file_stem], core_map[file_stem] = load_json(file_stem)
    for qm in QUIZ_MODULES:
        _, quiz_map[qm] = load_json(qm)

    validate_core_modules(core_map, raw_map)
    total_q, img_records = validate_quiz_modules(quiz_map)
    is_choice_only = bool(core_map["quiz_clusters"].get("choiceOnly"))
    exclude_ch8 = bool(core_map["quiz_clusters"].get("excludeCh8Extra"))
    all_quiz_by_id = {
        q["id"]: q
        for mname, m in quiz_map.items()
        if not (exclude_ch8 and mname == "quiz_ch8_extra")
        for q in m.get("questions", [])
    }
    expected_ids = {qid for qid, q in all_quiz_by_id.items() if (not is_choice_only or q.get("type") in ("single", "multi"))}
    cluster_q_ids = {qid for cl in core_map["quiz_clusters"]["clusters"] for qid in cl.get("questionIds", [])}
    assert cluster_q_ids == expected_ids, f"quiz_clusters 题号集合与目标题集不完全一致: 差集 {cluster_q_ids ^ expected_ids}"
    if is_choice_only:
        assert all(all_quiz_by_id[qid]["type"] in ("single", "multi") for qid in cluster_q_ids), "choiceOnly 模式下禁止包含判断题"
    img_total, img_copied = sync_quiz_images(img_records, core_map["mock_exam"])

    written = []
    for file_stem, prop_name in CORE_MODULES:
        written.append(write_js(file_stem, f"window.HF_DATA.{prop_name}", core_map[file_stem]))
    for qm in QUIZ_MODULES:
        written.append(write_js(qm, f'window.HF_DATA.quizModules["{qm}"]', quiz_map[qm]))

    print("[sync_data] Schema v1.0 与四大口径契约校验全部通过:")
    cl_cnt = len(core_map["quiz_clusters"]["clusters"])
    print(f"  - 核心数据脚本: {len(CORE_MODULES)} 份 (8章 / 10判断20题 / 4填空组 / 4大题 / 181行余弦表 / 100分模考 / {cl_cnt}知识组)")
    print(f"  - 测验模块脚本: {len(QUIZ_MODULES)} 份 (总计 {total_q} 题，CH6 占位预留就绪)")
    print(f"  - 测验有效配图: 校验通过 {img_total} 张（本次拷贝 {img_copied} 张，0 缺失）")
    print(f"[sync_data] 已输出 {len(written)} 份数据脚本至 {OUT_DATA_DIR}")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"[sync_data] 校验或同步失败: {exc}", file=sys.stderr)
        sys.exit(1)
