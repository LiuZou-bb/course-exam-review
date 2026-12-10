#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
超星学习通课后测验 HTML -> Schema v1.0 JSON 解析工具（零第三方依赖）
用于未来第 6 章（或任意章节）课后测验开放后，一键生成标准 quiz_ch6.json：
- 通道 A（静态打包）：不带 --embed-images，输出至 02_pedagogy/data/quiz_ch6.json 后运行 sync_data.py
- 通道 B（网页本地导入）：附加 --embed-images，将有效配图内嵌为 dataUri，直接在网页内导入
"""

import argparse
import base64
import html
import json
import os
import re
import sys

UI_BLACKLIST = {"load.png", "popclose.png", "loading.gif", "blank.png"}
MJX_BLOCK_RE = re.compile(r"<mjx-container\b[^>]*>.*?</mjx-container>", re.S | re.I)
MATH_G_LATEX_RE = re.compile(
    r'<g\b[^>]*(?:data-mml-node="math"[^>]*data-latex="([^"]+)"|data-latex="([^"]+)"[^>]*data-mml-node="math")',
    re.S | re.I,
)
ANY_LATEX_RE = re.compile(r'data-latex="([^"]+)"', re.S | re.I)
IMG_RE = re.compile(r'<img[^>]+src="([^"]+)"[^>]*>', re.I)
TAG_RE = re.compile(r"<[^>]+>")


def detect_ext(data_bytes, orig_path):
    """通过文件头魔数识别图片格式，补齐学习通无扩展名图片后缀。"""
    if data_bytes.startswith(b"\x89PNG\r\n\x1a\n"):
        return "png", "image/png"
    if data_bytes.startswith(b"\xff\xd8\xff"):
        return "jpg", "image/jpeg"
    if data_bytes.startswith((b"GIF87a", b"GIF89a")):
        return "gif", "image/gif"
    if data_bytes.startswith(b"RIFF") and data_bytes[8:12] == b"WEBP":
        return "webp", "image/webp"
    ext = os.path.splitext(orig_path)[1].lstrip(".").lower()
    if ext in ("png", "jpg", "jpeg", "gif", "webp"):
        mime = "image/jpeg" if ext in ("jpg", "jpeg") else f"image/{ext}"
        return ("jpg" if ext == "jpeg" else ext), mime
    return "png", "image/png"


def _extract_mjx_latex(block):
    """从整个 <mjx-container> 块中提取顶层 data-latex（优先匹配 data-mml-node="math"）。"""
    m_math = MATH_G_LATEX_RE.search(block)
    if m_math:
        raw_latex = m_math.group(1) or m_math.group(2) or ""
    else:
        m_any = ANY_LATEX_RE.search(block)
        raw_latex = m_any.group(1) if m_any else ""
    return html.unescape(raw_latex).strip()


def clean_fragment(frag_html):
    """先用占位符保护 MathJax 公式再清理 HTML 标签，避免公式中的 < / > 被误删。"""
    formulas = []

    def _stash(match):
        latex = _extract_mjx_latex(match.group(0))
        if not latex:
            return ""
        token = f"__HF_MJX_{len(formulas)}__"
        formulas.append(f"${latex}$")
        return token

    text = MJX_BLOCK_RE.sub(_stash, frag_html)
    text = re.sub(r"<br\s*/?>", "\n", text, flags=re.I)
    text = TAG_RE.sub("", text)
    text = html.unescape(text)
    for idx, f_str in enumerate(formulas):
        text = text.replace(f"__HF_MJX_{idx}__", f_str)
    text = re.sub(r"[ \t\r\f\v]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def extract_images(frag_html, html_dir, chapter_lower, q_index, slot, embed_images):
    """提取并过滤有效配图，生成符合 Schema v1.0 的图片对象列表。"""
    results = []
    img_idx = 0
    for src in IMG_RE.findall(frag_html):
        src_clean = html.unescape(src).strip()
        if not src_clean or src_clean.startswith("data:"):
            continue
        base = os.path.basename(src_clean.split("?")[0]).lower()
        if base in UI_BLACKLIST:
            continue
        rel_path = src_clean.lstrip("./").replace("\\", "/")
        abs_path = os.path.normpath(os.path.join(html_dir, rel_path))
        if not os.path.isfile(abs_path) or os.path.getsize(abs_path) == 0:
            continue

        with open(abs_path, "rb") as f:
            raw_bytes = f.read()
        img_idx += 1
        ext, mime = detect_ext(raw_bytes, abs_path)
        fname = f"{chapter_lower}_{q_index:02d}_{slot}_{img_idx}.{ext}"
        data_uri = f"data:{mime};base64,{base64.b64encode(raw_bytes).decode('ascii')}" if embed_images else ""
        results.append({
            "origSrc": src_clean,
            "relPath": rel_path,
            "suggestedFileName": fname,
            "sizeBytes": len(raw_bytes),
            "assetPath": f"assets/quiz_images/{chapter_lower}/{fname}",
            "dataUri": data_uri,
        })
    return results


def parse_questions(html_text, html_dir, source_file, chapter_code, chapter_label, embed_images):
    """按超星学习通 questionLi 区块提取全部题目并规范化为 Schema v1.0。"""
    blocks = re.split(r'<div[^>]+class="[^"]*\bquestionLi\b[^"]*"[^>]*>', html_text)[1:]
    chapter_lower = chapter_code.lower()
    questions = []
    total_imgs = 0

    for idx, blk in enumerate(blocks, start=1):
        h3_m = re.search(r'<h3[^>]*class="[^"]*mark_name[^"]*"[^>]*>(.*?)</h3>', blk, re.S | re.I)
        if not h3_m:
            continue
        h3_html = h3_m.group(1)
        if "判断" in h3_html:
            qtype = "judge"
        elif "多选" in h3_html:
            qtype = "multi"
        else:
            qtype = "single"

        stem_html = re.sub(r"^\s*\d+\.\s*<span[^>]*class=\"[^\"]*colorShallow[^\"]*\"[^>]*>.*?</span>", "", h3_html, count=1, flags=re.S | re.I)
        stem_text = clean_fragment(stem_html)
        stem_imgs = extract_images(stem_html, html_dir, chapter_lower, idx, "stem", embed_images)
        total_imgs += len(stem_imgs)

        options = []
        if qtype == "judge":
            options = [
                {"key": "对", "text": "对", "images": []},
                {"key": "错", "text": "错", "images": []},
            ]
        else:
            ul_m = re.search(r'<ul[^>]*class="[^"]*mark_letter[^"]*"[^>]*>(.*?)</ul>', blk, re.S | re.I)
            ul_html = ul_m.group(1) if ul_m else ""
            for li_html in re.findall(r"<li[^>]*>(.*?)</li>", ul_html, re.S | re.I):
                opt_txt_full = clean_fragment(li_html)
                m_key = re.match(r"^([A-F])[.、\s]+(.*)$", opt_txt_full, re.S)
                key = m_key.group(1) if m_key else chr(65 + len(options))
                opt_txt = m_key.group(2).strip() if m_key else opt_txt_full
                opt_imgs = extract_images(li_html, html_dir, chapter_lower, idx, f"opt{key}", embed_images)
                total_imgs += len(opt_imgs)
                options.append({"key": key, "text": opt_txt, "images": opt_imgs})

        ans_m = re.search(r"正确答案[:：]\s*</[^>]+>\s*<span[^>]*>(.*?)</span>", blk, re.S | re.I)
        if not ans_m:
            ans_m = re.search(r"正确答案[:：]\s*([^<\r\n]+)", blk, re.I)
        raw_ans = clean_fragment(ans_m.group(1)) if ans_m else ""
        if qtype == "judge":
            answer = "对" if any(k in raw_ans for k in ("对", "正确", "T", "√")) else "错"
        else:
            letters = sorted(set(re.findall(r"[A-F]", raw_ans.upper())))
            answer = "".join(letters) if qtype == "multi" else (letters[0] if letters else "")

        ana_m = re.search(r"答案解析[:：]\s*</[^>]+>(.*?)</div>", blk, re.S | re.I)
        raw_analysis = clean_fragment(ana_m.group(1)) if ana_m else ""

        questions.append({
            "id": f"Q-{chapter_code}-{idx:02d}",
            "chapter": chapter_label,
            "chapterCode": chapter_code,
            "sourceFile": source_file,
            "sourceIndex": idx,
            "type": qtype,
            "stemText": stem_text,
            "stemImages": stem_imgs,
            "options": options,
            "answer": answer,
            "rawAnalysis": raw_analysis,
            "verifiedAnalysis": raw_analysis,
            "mappedKP": f"{chapter_code}-待补充考点标签",
        })

    return questions, total_imgs


def main():
    parser = argparse.ArgumentParser(description="学习通课后测验 HTML -> Schema v1.0 JSON 解析工具")
    parser.add_argument("--input", required=True, help="学习通导出的测验 HTML 路径")
    parser.add_argument("--chapter-code", required=True, help="章节代码，如 CH6")
    parser.add_argument("--chapter", required=True, help="章节名称，如 第6章")
    parser.add_argument("--module-id", required=True, help="模块 ID，如 quiz_ch6")
    parser.add_argument("--output", required=True, help="输出 JSON 路径")
    parser.add_argument("--embed-images", action="store_true", help="将图片内嵌为 Base64 dataUri（通道 B 专用）")
    args = parser.parse_args()

    in_path = os.path.abspath(args.input)
    if not os.path.isfile(in_path):
        raise FileNotFoundError(f"找不到输入文件: {in_path}")
    with open(in_path, "r", encoding="utf-8", errors="ignore") as f:
        html_text = f.read()

    questions, total_imgs = parse_questions(
        html_text, os.path.dirname(in_path), os.path.basename(in_path),
        args.chapter_code.upper(), args.chapter, args.embed_images
    )
    payload = {
        "schemaVersion": "1.0",
        "moduleId": args.module_id,
        "chapterCode": args.chapter_code.upper(),
        "chapter": args.chapter,
        "status": "ready",
        "sourceFile": os.path.basename(in_path),
        "datasetVersion": "v1.0",
        "questionCount": len(questions),
        "imageCount": total_imgs,
        "questions": questions,
    }
    os.makedirs(os.path.dirname(os.path.abspath(args.output)), exist_ok=True)
    with open(args.output, "w", encoding="utf-8", newline="\n") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)
    print(f"[parse_chaoxing_quiz] 解析完成: {len(questions)} 题 / {total_imgs} 张图 -> {args.output}")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"[parse_chaoxing_quiz] 失败: {exc}", file=sys.stderr)
        sys.exit(1)
