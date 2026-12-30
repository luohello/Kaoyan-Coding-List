"""Organize the author's submissions and rebuild the public solution indexes."""
import argparse
import hashlib
import json
import re
from collections import defaultdict
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
NAME = re.compile(
    r"(?:(?P<section>\d+(?:\.\d+)+)-)?(?P<id>(?:LC|P|B|T|U)\s*\d+)"
    r"(?:_s(?P<method>[1-9]\d*))?\.(?P<ext>md|cpp|cc|cxx|c|py|java|go|rs|js|ts|cs|kt)",
    re.IGNORECASE | re.ASCII,
)


def decode(data):
    try:
        return data.decode("utf-8-sig")
    except UnicodeDecodeError:
        return data.decode("gb18030")


def parse_note(text):
    """Separate the template's final code section from the author's prose."""
    heading = re.search(r"^#{1,6}[ \t]+(?:我的)?代码[ \t]*$", text, re.M)
    note = text[:heading.start()] if heading else text
    code = []
    fence = re.compile(r"^```([^\n`]*)\n(.*?)^```[ \t]*$", re.M | re.S)
    # Without a code heading, accept a final fenced block as the solution.
    blocks = list(fence.finditer(text, heading.end() if heading else 0))
    if not heading:
        blocks = blocks[-1:] if blocks and not text[blocks[-1].end():].strip() else []
        if blocks:
            note = text[:blocks[0].start()]
    for block in blocks:
        if block[2].strip():
            code.append({"lang": block[1].strip(), "text": block[2].rstrip("\n")})
    if heading:
        rest = fence.sub("", text[heading.end():]).strip()
        if rest:
            # Keep un-fenced code hidden until the reader expands it.
            code.append({"lang": "", "text": rest})
    note = re.sub(r"<!--.*?-->", "", note, flags=re.S)
    note = re.sub(r"^#{1,6} [^\n]+\n*(?=^#{1,6} |\Z)", "", note, flags=re.M)
    return note.strip(), code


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
        if source.name in (".gitignore", "README.md", "TEMPLATE.md"):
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
        suffix = f"_s{match['method']}" if match["method"] else ""
        target = root / "solutions" / f"{number:02}" / f"{section}-{pid}{suffix}.{match['ext'].lower()}"
        data = source.read_bytes()
        if not data.removeprefix(b"\xef\xbb\xbf").strip() or b"\x00" in data:
            skipped.append((source, "空文件或非文本文件"))
            continue
        try:
            text = decode(data).replace("\r\n", "\n")
        except UnicodeDecodeError:
            skipped.append((source, "无法识别编码，请另存为 UTF-8"))
            continue
        if target.suffix == ".md" and not any(parse_note(text)):
            skipped.append((source, "还没有填写思路或代码"))
            continue
        if target.parent.is_symlink() or target.parent.parent.is_symlink():
            raise ValueError("归档目录不能是符号链接")
        target.parent.mkdir(parents=True, exist_ok=True)
        try:
            with target.open("xb") as output:
                output.write(data)
        except FileExistsError:
            skipped.append((source, "已有同名文件，未覆盖"))
            continue
        if target.read_bytes() != data or source.read_bytes() != data:
            raise OSError(f"归档时内容发生变化，已保留原文件 {source.name}")
        source.unlink()
        print(f"{source.name} -> {target.relative_to(root)}")
    return skipped


def split_analysis(note):
    # Keep the attribution in the original heading, without counting it as an author's note.
    heading = re.search(r"^#{1,6}[ \t]+复杂度(?:分析)?(?:[（(].*?[）)])?[ \t]*$", note, re.M)
    if not heading:
        return note, ""
    later = re.search(r"^#{1,2} ", note[heading.end():], re.M)
    end = heading.end() + later.start() if later else len(note)
    return (note[:heading.start()] + note[end:]).strip(), note[heading.start():end].strip()


def read_solution(archive, files):
    result = {"note": "", "complexity": "", "code": [], "files": files}
    for path in files:
        text = decode((archive / path).read_bytes()).replace("\r\n", "\n")
        if path.endswith(".md"):
            title = re.match(r"^# +(.+)\n(?=\s*## )", text)
            if title:
                result["title"] = title[1].strip()
                text = text[title.end():]
            note, blocks = parse_note(text)
            result["note"], result["complexity"] = split_analysis(note)
            result["code"].extend(dict(block, path=path) for block in blocks)
        elif text.strip():
            result["code"].append({"lang": Path(path).suffix[1:], "text": text.rstrip("\n"), "path": path})
    return result


def version_script(docs, filename, script):
    """Give each generated dataset a stable URL, including for offline copies."""
    page = docs / "index.html"
    html = page.read_text(encoding="utf-8")
    version = hashlib.sha256(script.encode("utf-8")).hexdigest()[:12]
    updated, count = re.subn(r'src="' + re.escape(filename) + r'(?:\?v=[a-f0-9]+)?"',
                             f'src="{filename}?v={version}"', html)
    if count != 1:
        raise ValueError(f"请检查 docs/index.html 中的 {filename} 引用")
    if updated != html:
        page.write_text(updated, encoding="utf-8", newline="\n")


def read_guide(path, problems):
    """Read a section introduction, concept definitions and per-problem tags."""
    text = path.read_text(encoding="utf-8-sig").strip()
    intro, _, rest = text.partition("## 知识点")
    concepts, _, points = rest.partition("## 每题考点")

    def bullets(block):
        for line in block.splitlines():
            if not line.strip():
                continue
            match = re.fullmatch(r"- \*\*(.+?)\*\*\s+(.+)", line.strip())
            if not match:
                raise ValueError(f"{path} 需要使用「- **名称** 内容」格式：{line}")
            yield match[1].strip(), match[2].strip()

    topics = list(bullets(concepts))
    tags = {}
    for pid, labels in bullets(points):
        if pid in tags:
            raise ValueError(f"{path} 重复的题号 {pid}")
        tags[pid] = [s.strip() for s in labels.split("、") if s.strip()]
    if not intro.strip() or not topics or not tags or not all(tags.values()):
        raise ValueError(f"{path} 请填写引言、知识点和每题考点")
    if set(tags) != {p["id"] for p in problems}:
        print(f"暂不显示 {path.name}，请核对导引中的题号与题单是否一致")
        return None
    return {"intro": intro.strip(), "concepts": topics, "tags": tags}


def build_indexes(root, chapters, entries):
    archive = root / "solutions"
    archive.mkdir(exist_ok=True)
    paths = defaultdict(lambda: defaultdict(list))
    counts = defaultdict(int)
    bases = {}
    for key, (number, section, p) in entries.items():
        pid = p["id"].replace(" ", "")
        bases[f"{number:02}/{section}-{pid}"] = key
        counts[number] += 1
    for file in sorted(archive.glob("*/*")):
        path = file.relative_to(archive)
        match = NAME.fullmatch(file.name)
        if not match:
            continue
        key = bases.get(f"{path.parent.as_posix()}/{match['section']}-{match['id']}")
        if (key and file.is_file()
                and not file.is_symlink() and not file.parent.is_symlink()):
            paths[key][int(match["method"] or 0)].append(path.as_posix())

    methods = {key: [read_solution(archive, files) for _, files in sorted(groups.items())]
               for key, groups in paths.items()}
    complete = {key for key, group in methods.items() if any(s["note"] and s["code"] for s in group)}
    guides = {}
    for chapter in chapters:
        for section in chapter["sections"]:
            sid, problems = section["id"], section["problems"]
            path = archive / f"{chapter['number']:02}" / f"{sid}-导引.md"
            if not all(f"{sid}/{p['id']}" in complete for p in problems):
                continue
            if not path.is_file() or path.is_symlink():
                print(f"小节题解已齐，可添加 {path.relative_to(root)}")
                continue
            guide = read_guide(path, problems)
            if guide:
                guides[sid] = guide
    lines = [
        "# 我的做题思路和代码", "",
        f"已整理 **{len(paths)} / {len(entries)}** 条练习，其中 **{len(complete)}** 条同时有思路和代码。"
        "同一道题在不同小节分开记录。同一小节内的多种解法或语言只算一次。", "",
        "[回到在线题单](https://luohello.github.io/Kaoyan-Coding-List/) · [题解投递区](../inbox/)", "",
        "| 章节 | 已整理 / 练习数 |", "| --- | ---: |",
    ]
    for c in chapters:
        n = c["number"]
        count = sum(entries[key][0] == n for key in paths)
        lines.append(f"| 第 {n} 章　{c['title']} | {count} / {counts[n]} |")
    if paths:
        lines.extend(["", "## 题解", "", "| 小节 | 原题 | 思路 | 复杂度 | 代码 |", "| --- | --- | --- | --- | --- |"])
        for key, (_, section, p) in entries.items():
            group = methods.get(key, [])
            for i, item in enumerate(group, 1):
                md = next((f for f in item["files"] if f.endswith(".md")), None)
                analysis = f"[看分析]({md})" if item["complexity"] else "暂无"
                title = item.get("title", "看思路").replace("|", r"\|")
                note = f"[{title}]({md})" if item["note"] else "暂无"
                links = []
                for path in item["files"]:
                    if any(block["path"] == path for block in item["code"]):
                        name = "文中代码" if path == md else Path(path).name
                        links.append(f"[{name}]({path})")
                method = f" · 解法 {i}" if len(group) > 1 else ""
                lines.append(f"| {section} | [{p['id']} {p['title']}]({p['url']}){method} | {note} | {analysis} | {' · '.join(links) or '暂无'} |")
    else:
        lines.extend(["", "第一篇题解整理好后，原题、思路和代码会列在这里。"])
    solutions = {key: group[0] if len(group) == 1 else {"methods": group}
                 for key, group in methods.items()}
    script = "const solutionFiles = " + json.dumps(solutions, ensure_ascii=False, indent=2) + ";\n"
    script += "const guidesBySection = " + json.dumps(guides, ensure_ascii=False, indent=2) + ";\n"
    version_script(root / "docs", "solutions.js", script)
    (archive / "README.md").write_text("\n".join(lines) + "\n", encoding="utf-8", newline="\n")
    (root / "docs/solutions.js").write_text(script, encoding="utf-8", newline="\n")
    print(f"已整理 {len(paths)} / {len(entries)} 条练习，{len(guides)} 篇小节导引")
    return paths


def main():
    parser = argparse.ArgumentParser(description="更新做题代码索引（Python 3.10+）")
    parser.add_argument("--import", dest="collect", action="store_true", help="从 inbox 归档思路与源码")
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
