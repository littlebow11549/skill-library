#!/usr/bin/env python3
"""find <關鍵字...>：搜尋技能與筆記。check：檢查連結、索引與筆記編號。"""
import os, re, sys
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parent.parent


def docs():
    return sorted(p for p in ROOT.rglob("*.md") if ".git" not in p.parts)


def find(words):
    words = [w.lower() for w in words]
    hits = []
    for p in docs():
        rel = str(p.relative_to(ROOT))
        text = p.read_text(encoding="utf-8")
        low = text.lower()
        if not all(w in low or w in rel.lower() for w in words):
            continue
        score = sum(low.count(w) + 20 * (w in rel.lower()) for w in words)
        score += 10 * (p.name in ("SKILL.md", "NOTES.md"))
        line = next((l.strip() for l in text.splitlines() if any(w in l.lower() for w in words)), "")
        hits.append((score, rel, line[:110]))
    for _, rel, line in sorted(hits, reverse=True)[:15]:
        print(f"{rel}\n    {line}")
    if not hits:
        print("找不到。換個關鍵字，或在設計調用紀錄寫明缺少的能力。")
    return 0


def prose(text):
    text = re.sub(r"^(`{3,}|~{3,}).*?^\1", "", text, flags=re.S | re.M)
    return re.sub(r"`[^`\n]*`", "", text)


def check():
    errors, links = [], 0
    for p in docs():
        for url in re.findall(r"\]\(([^)\s]+)", prose(p.read_text(encoding="utf-8"))):
            if re.match(r"[a-z]+:|#|/|\$|\{", url):
                continue
            links += 1
            if not (p.parent / unquote(url.split("#")[0])).exists():
                errors.append(f"連結失效：{p.relative_to(ROOT)} -> {url}")
    index = (ROOT / "INDEX.md").read_text(encoding="utf-8")
    skills = [d for d in sorted((ROOT / "skills").iterdir()) if d.is_dir()]
    for d in skills:
        head = (d / "SKILL.md").read_text(encoding="utf-8")[:4000] if (d / "SKILL.md").exists() else ""
        if not re.match(r"---\n.*?^name:.*?^description:", head, re.S | re.M):
            errors.append(f"缺 SKILL.md 或名稱說明：{d.name}")
        if f"(skills/{d.name}/SKILL.md)" not in index:
            errors.append(f"未列入 INDEX.md：{d.name}")
    ids = re.findall(r"^\| (N\d\d) ", (ROOT / "NOTES.md").read_text(encoding="utf-8"), re.M)
    if len(ids) != len(set(ids)):
        errors.append("NOTES.md 編號重複")
    for p in (ROOT / "projects").glob("*.md"):
        for n in sorted(set(re.findall(r"\bN\d\d\b", p.read_text(encoding="utf-8"))) - set(ids)):
            errors.append(f"查無筆記：{p.name} {n}")
    print("\n".join(errors))
    print(f"技能 {len(skills)}，筆記 {len(ids)}，站內連結 {links}，錯誤 {len(errors)}")
    return bool(errors)


if __name__ == "__main__":
    if sys.argv[1:2] == ["check"]:
        sys.exit(check())
    if sys.argv[1:2] == ["find"] and sys.argv[2:]:
        sys.exit(find(sys.argv[2:]))
    sys.exit(__doc__)
