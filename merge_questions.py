#!/usr/bin/env python3
"""
SEEM5840 题库合并 / 同步工具（与网页端校验规则一致）
  python merge_questions.py                  导入 question_bank/ 下所有 *.json → 合并进 quiz_database.json → 重新生成 quiz_data.js 与 notes_data.js
  python merge_questions.py --rebuild        清空已有题库并按 question_bank/*.json 全量重建
  python merge_questions.py a.json b.json    只导入指定批次文件
新批次请放进 question_bank/（建议命名 ch01-topic.json 等），重复运行是安全的：重复 id 自动跳过；
不合法的题目会打印原因并跳过，不会写入题库。批次里的 coverage 等额外字段会被忽略。
"""
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
DB, JS = HERE / "quiz_database.json", HERE / "quiz_data.js"
NOTES_DIR = HERE / "notes"
NOTES_JS = HERE / "notes_data.js"
BANK = HERE / "question_bank"
DEFAULT_TITLE = "SEEM5840 Quantitative Risk Management 苏格拉底刷题题库"
TYPES, DIFFS = {"single", "multi", "tf"}, {"easy", "medium", "hard"}
NOTE_SPECS = [
    ("readme", "README.md", "📋 总览与考务", "hw01"),
    ("01", "notes/01-intro-and-financial-institutions.md", "01. 导论与商业银行", "ch01"),
    ("02", "notes/02-market-dynamics-fx-and-money-market.md", "02. 外汇与货币市场", "ch02"),
    ("03", "notes/03-market-risk-and-option-greeks.md", "03. 期权 Greeks 与对冲", "ch03"),
    ("04", "notes/04-interest-rate-risk-and-pca.md", "04. 利率风险与 PCA", "ch04"),
    ("05", "notes/05-swaps.md", "05. 互换合约 (Ch.7)", "ch05"),
    ("06", "notes/06-volatility-ewma-garch.md", "06. 波动率与 GARCH", "ch06"),
    ("07", "notes/07-var-es-and-coherent-measures.md", "07. VaR 与 ES 一致性", "ch07"),
    ("08", "notes/08-historical-sim-evt-and-var-methods.md", "08. 历史模拟与 EVT", "ch08"),
    ("09", "notes/09-otc-derivatives-regulation.md", "09. OTC 监管与 CCP", "ch09"),
    ("hw", "notes/10-assignments-solutions.md", "HW. Assignment 1 & 2 精解", "hw01"),
]


def check(q, chapter_ids):
    """返回 (题目, None) 或 (None, 错误信息)。"""
    qid = str(q.get("id", "")).strip()
    if not qid:
        return None, "存在缺少 id 的题目"
    errs, t = [], q.get("type", "single")
    if t not in TYPES:
        errs.append("type 非法")
    if not isinstance(q.get("question"), str) or not q["question"].strip():
        errs.append("question 为空")
    opts = q.get("options") if isinstance(q.get("options"), list) else []
    if not 2 <= len(opts) <= 6 or any(not str(o).strip() for o in opts):
        errs.append("options 需为 2-6 个非空字符串")
    if t == "tf" and len(opts) != 2:
        errs.append("tf 题必须正好 2 个选项")
    ans = q.get("answer")
    if (not isinstance(ans, list) or not ans or len(set(ans)) != len(ans)
            or any(isinstance(a, bool) or not isinstance(a, int) or not 0 <= a < len(opts) for a in ans)):
        errs.append("answer 下标越界或重复")
    elif t != "multi" and len(ans) != 1:
        errs.append("单选/判断题只能有 1 个答案")
    elif t == "multi" and len(ans) < 1:
        errs.append("不定项选择题至少 1 个答案")
    if str(q.get("chapter")) not in chapter_ids:
        errs.append(f'chapter "{q.get("chapter")}" 未定义')
    if errs:
        return None, f"[{qid}] " + "；".join(errs)
    q = {**q, "id": qid, "type": t, "answer": sorted(ans)}
    if q.get("hint"):
        q["hint"] = str(q["hint"]).strip()
    if q.get("difficulty") not in DIFFS:
        q["difficulty"] = "medium"
    return q, None


def extract_heading(text, fallback):
    """从 Markdown 首个一级标题提取目录标题。"""
    for line in text.splitlines():
        s = line.strip()
        if s.startswith("# "):
            return s[2:].strip() or fallback
    return fallback


def build_notes_js():
    notes = []
    seen = set()

    def append_note(nid, rel, title, qch):
        p = HERE / rel
        if not p.exists():
            return
        norm_rel = p.relative_to(HERE).as_posix()
        if norm_rel in seen:
            return
        seen.add(norm_rel)
        notes.append({
            "id": nid,
            "file": norm_rel,
            "title": title,
            "quizChapter": qch,
            "content": p.read_text(encoding="utf-8"),
        })

    for nid, rel, title, qch in NOTE_SPECS:
        append_note(nid, rel, title, qch)

    if NOTES_DIR.exists():
        for p in sorted(NOTES_DIR.glob("*.md"), key=lambda item: item.name):
            norm_rel = p.relative_to(HERE).as_posix()
            if norm_rel in seen:
                continue
            content = p.read_text(encoding="utf-8")
            title = extract_heading(content, p.stem)
            seen.add(norm_rel)
            notes.append({
                "id": p.stem,
                "file": norm_rel,
                "title": title,
                "quizChapter": "",
                "content": content,
            })

    NOTES_JS.write_text(
        "// 自动生成，请勿手改：编辑 notes/*.md 后运行 python merge_questions.py\n"
        "window.NOTES_DATA = " + json.dumps(notes, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    print(f"笔记共 {len(notes)} 篇，已同步到 {NOTES_JS.name}")


def main(paths, rebuild=False):
    if DB.exists() and not rebuild:
        db = json.loads(DB.read_text(encoding="utf-8"))
    else:
        db = {
            "schemaVersion": 3,
            "title": DEFAULT_TITLE,
            "chapters": [],
            "questions": [],
        }
    chapter_ids = {c["id"] for c in db["chapters"]}
    ids = {q["id"] for q in db["questions"]}

    for p in paths:
        batch = json.loads(Path(p).read_text(encoding="utf-8"))
        for c in batch.get("chapters", []):
            if c.get("id") and c["id"] not in chapter_ids:
                db["chapters"].append({"id": c["id"], "title": c.get("title", c["id"])})
                chapter_ids.add(c["id"])
        added, skipped, errors = 0, 0, []
        for raw in batch.get("questions", []):
            q, err = check(raw, chapter_ids)
            if err:
                errors.append(err)
            elif q["id"] in ids:
                skipped += 1
            else:
                db["questions"].append(q)
                ids.add(q["id"])
                added += 1
        print(f"{Path(p).name}: 新增 {added}，重复跳过 {skipped}，校验失败 {len(errors)}")
        for e in errors:
            print("   ", e)

    bad = [err for q in db["questions"] if (err := check(q, chapter_ids)[1])]
    if bad:
        print(f"⚠️ 现有题库中 {len(bad)} 题不合法（网页会跳过它们）：", *bad, sep="\n    ")

    db["chapters"].sort(key=lambda c: c["id"])
    db["questions"].sort(key=lambda q: (q["chapter"], q["id"]))
    if paths or rebuild or not DB.exists():
        DB.write_text(json.dumps(db, ensure_ascii=False, indent=2), encoding="utf-8")
    JS.write_text("// 自动生成，请勿手改：编辑 quiz_database.json 后运行 python merge_questions.py\n"
                  "window.QUIZ_DATA = " + json.dumps(db, ensure_ascii=False, indent=2) + ";\n",
                  encoding="utf-8")
    print(f"题库共 {len(db['questions'])} 题，已同步到 {JS.name}")
    build_notes_js()


if __name__ == "__main__":
    raw_args = sys.argv[1:]
    rebuild_flag = "--rebuild" in raw_args
    file_args = [a for a in raw_args if a != "--rebuild"]
    target_paths = file_args or sorted(str(p) for p in BANK.glob("*.json"))
    main(target_paths, rebuild=rebuild_flag)
