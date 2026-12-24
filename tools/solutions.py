"""Organize the author's submissions and rebuild the public solution indexes."""
import argparse
import json
import re
from collections import defaultdict
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
NAME = re.compile(
    r"(?:(?P<section>\d+(?:\.\d+)+)-)?(?P<id>(?:LC|P|B|T|U)\s*\d+)"
    r"\.(?P<ext>cpp|cc|cxx|c|py|java|go|rs|js|ts|cs|kt)",
    re.IGNORECASE | re.ASCII,
)


def catalog(root):
    text = (root / "docs/problems.js").read_text(encoding="utf-8")
    prefix = "const chapters = "
    if not text.startswith(prefix):
        raise ValueError("无法读取题单，请检查 docs/problems.js")
    chapters = json.loads(text[len(prefix):].strip().removesuffix(";"))
    entries = {}
    for chapter in chapters:
        for section in chapter["sections"]:
            for problem in section["problems"]:
                key = section["id"] + "/" + problem["id"]
                if key in entries:
                    raise ValueError(f"题单中有重复条目 {key}")
                entries[key] = (chapter["number"], section["id"], problem)
    return chapters, entries


def import_files(root, entries):
    by_id = defaultdict(list)
    for number, section, p in entries.values():
        by_id[p["id"].replace(" ", "")].append((number, section))
    skipped = []
    for source in sorted((root / "inbox").iterdir()):
        if source.name in (".gitignore", "README.md"):
            continue
        match = NAME.fullmatch(source.name)
        if not match or source.is_symlink() or not source.is_file():
            skipped.append((source, "请检查题号、文件名和扩展名"))
            continue
        pid = match["id"].upper().replace(" ", "")
        options = [(n, s) for n, s in by_id[pid]
                   if match["section"] in (None, s)]
        if len(options) != 1:
            choices = "、".join(s for _, s in by_id[pid])
            skipped.append((source, f"请指定小节 {choices}" if choices else "题单中没有这个题号"))
            continue
        number, section = options[0]
        target = root / "solutions" / f"{number:02}" / f"{section}-{pid}.{match['ext'].lower()}"
        data = source.read_bytes()
        if not data.removeprefix(b"\xef\xbb\xbf").strip() or b"\x00" in data:
            skipped.append((source, "空文件或非文本文件"))
            continue
        if target.parent.is_symlink() or target.parent.parent.is_symlink():
            raise ValueError("归档目录不能是符号链接")
        target.parent.mkdir(parents=True, exist_ok=True)
        try:
            with target.open("xb") as output:
                output.write(data)
        except FileExistsError:
            skipped.append((source, "已有同名代码，未覆盖"))
            continue
        if target.read_bytes() != data or source.read_bytes() != data:
            raise OSError(f"归档时内容发生变化，已保留原文件 {source.name}")
        source.unlink()
        print(f"{source.name} -> {target.relative_to(root)}")
    return skipped


def build_indexes(root, chapters, entries):
    archive = root / "solutions"
    archive.mkdir(exist_ok=True)
    paths = defaultdict(list)
    counts = defaultdict(int)
    bases = {}
    for key, (number, section, p) in entries.items():
        pid = p["id"].replace(" ", "")
        bases[f"{number:02}/{section}-{pid}"] = key
        counts[number] += 1
    for file in sorted(archive.glob("*/*")):
        path = file.relative_to(archive)
        key = bases.get(path.with_suffix("").as_posix())
        if key and NAME.fullmatch(file.name) and file.is_file() and not file.is_symlink():
            paths[key].append(path.as_posix())

    lines = [
        "# 我的做题代码", "",
        f"已整理 **{len(paths)} / {len(entries)}** 条练习。"
        "同一道题在不同小节用不同解法，分开记录。同一小节的同一道题写了多种语言，只算一次。", "",
        "[回到在线题单](https://luohello.github.io/Kaoyan-Coding-List/) · [放代码的地方](../inbox/)", "",
        "| 章节 | 已整理 / 练习数 |", "| --- | ---: |",
    ]
    for c in chapters:
        n = c["number"]
        count = sum(entries[key][0] == n for key in paths)
        lines.append(f"| 第 {n} 章　{c['title']} | {count} / {counts[n]} |")
    if paths:
        lines.extend(["", "## 已整理的代码", "", "| 小节 | 原题 | 我的代码 |", "| --- | --- | --- |"])
        for key, (_, section, p) in entries.items():
            if key not in paths:
                continue
            links = " · ".join(f"[{Path(path).name}]({path})" for path in paths[key])
            lines.append(f"| {section} | [{p['id']} {p['title']}]({p['url']}) | {links} |")
    else:
        lines.extend(["", "还没上传第一份代码。写完后，原题和源码链接会列在这里。"])
    script = "const solutionFiles = " + json.dumps(paths, ensure_ascii=False, indent=2) + ";\n"
    (archive / "README.md").write_text("\n".join(lines) + "\n", encoding="utf-8", newline="\n")
    (root / "docs/solutions.js").write_text(script, encoding="utf-8", newline="\n")
    print(f"已整理 {len(paths)} / {len(entries)} 条练习")
    return paths


def main():
    parser = argparse.ArgumentParser(description="更新做题代码索引（Python 3.10+）")
    parser.add_argument("--import", dest="collect", action="store_true", help="从 inbox 归档源码")
    args = parser.parse_args()
    chapters, entries = catalog(ROOT)
    skipped = import_files(ROOT, entries) if args.collect else []
    build_indexes(ROOT, chapters, entries)
    for file, reason in skipped:
        print(f"待核对 {file.name}：{reason}")
    if skipped:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
