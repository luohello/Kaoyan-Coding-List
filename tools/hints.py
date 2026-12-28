"""Build the offline hint dataset and the GitHub editing index from hints/."""
import json
import re
from collections import Counter

from solutions import ROOT, catalog, version_script


EDIT = "https://github.com/luohello/Kaoyan-Coding-List/edit/main/hints/"
HEADING = re.compile(r"^##[ \t]+提示([一二])[ \t]*$", re.M)


def parse_hints(path):
    text = path.read_text(encoding="utf-8-sig")
    sections = list(HEADING.finditer(text))
    if not sections and not text.strip():
        return {"first": "", "second": ""}
    if not sections or text[:sections[0].start()].strip():
        raise ValueError(f"{path} 请从 ## 提示一 或 ## 提示二 开始")
    parts = {}
    for i, heading in enumerate(sections):
        level = heading[1]
        if level in parts:
            raise ValueError(f"{path} 提示{level} 重复")
        end = sections[i + 1].start() if i + 1 < len(sections) else len(text)
        body = text[heading.end():end].strip()
        if re.search(r"^##[ \t]", body, re.M):
            raise ValueError(f"{path} 请检查提示标题，避免提前显示第二层内容")
        parts[level] = body
    return {"first": parts.get("一", ""), "second": parts.get("二", "")}


def hint_paths(entries):
    counts = Counter((n, p["id"]) for n, _, p in entries.values())
    for key, (n, section, problem) in entries.items():
        pid = problem["id"].replace(" ", "")
        prefix = f"{section}-" if counts[n, problem["id"]] > 1 else ""
        yield key, f"{n:02}/{prefix}{pid}.md"


def build_hints(root):
    chapters, entries = catalog(root)
    folder = root / "hints"
    paths = dict(hint_paths(entries))
    hints = {}
    lines = [
        "# 分层提示", "",
        "按题号搜索，点「编辑」直接改对应的 Markdown。保留两个标题，空着的一层在打卡页显示「暂无」。", "",
        "提示一用一句话点出观察角度，也可以问一个小问题，把算法名、公式和操作留给提示二。"
        "提示二按动手的顺序写清关键步骤，有易错的边界时可以举个小例子。", "",
        "例如 [P1179 数字统计](01/P1179.md) 可以这样写。", "",
        "```markdown", "## 提示一", "", "遇到 22，你打算给答案加几？", "",
        "## 提示二", "", "从 L 枚举到 R，复制当前整数。反复取个位检查是否为 2，再整除 10 去掉个位，直到变成 0。", "```", "",
        "可以用反引号标记代码，用 `$...$` 或 `$$...$$` 写公式。同一章内重复的题号按小节分开编辑。", "",
        "提交到 `main` 后，[查看自动同步进度](https://github.com/luohello/Kaoyan-Coding-List/actions/workflows/sync-solutions.yml)。"
        "发布完成后刷新[打卡页](https://luohello.github.io/Kaoyan-Coding-List/)即可。", "",
        "本地预览时，在仓库根目录运行 `python -B tools/hints.py`，再打开 `docs/index.html`。"
        "本页和 `docs/hints.js` 会自动生成。", "",
    ]
    for chapter in chapters:
        lines.extend([f"## 第 {chapter['number']} 章　{chapter['title']}", "",
                      "| 小节 | 题目 | 修改提示 |", "| --- | --- | --- |"])
        for section in chapter["sections"]:
            for p in section["problems"]:
                key = section["id"] + "/" + p["id"]
                path = paths[key]
                source = folder / path
                if not source.is_file() or source.is_symlink():
                    raise ValueError(f"{key} 缺少提示文件 hints/{path}")
                hints[key] = parse_hints(source)
                title = p["title"].replace("|", r"\|")
                lines.append(f"| {section['id']} {section['title']} | [{p['id']} {title}]({path}) | [编辑]({EDIT}{path}) |")
        lines.append("")
    docs = root / "docs"
    script = "const hintsByTask = " + json.dumps(hints, ensure_ascii=False, indent=2) + ";\n"
    version_script(docs, "hints.js", script)
    version_script(docs, "problems.js", (docs / "problems.js").read_text(encoding="utf-8"))
    (docs / "hints.js").write_text(script, encoding="utf-8", newline="\n")
    (folder / "README.md").write_text("\n".join(lines), encoding="utf-8", newline="\n")
    print(f"已整理 {len(hints)} 条练习的分层提示")


if __name__ == "__main__":
    build_hints(ROOT)
