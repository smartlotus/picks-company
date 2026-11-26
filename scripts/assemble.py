#!/usr/bin/env python3
"""Assemble the federated Picks Pages site from the three product showcases."""
from pathlib import Path
import re
import shutil

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
PICKAPPS = ROOT.parent

PRODUCTS = SITE / "products"
SHELL_TAG = '<script src="/picks-shell.js" defer></script>'


def reset_dir(path: Path) -> None:
    if path.exists():
        shutil.rmtree(path)
    path.mkdir(parents=True, exist_ok=True)


def copytree(src: Path, dst: Path, ignore_names=()) -> None:
    def ignore(_dir, names):
        return {name for name in names if name in ignore_names or name == ".DS_Store"}
    shutil.copytree(src, dst, ignore=ignore, dirs_exist_ok=True)


def rewrite_file(path: Path, replacements: list[tuple[re.Pattern, str]]) -> None:
    try:
        text = path.read_text(encoding="utf-8")
    except (UnicodeDecodeError, OSError):
        return
    original = text
    for pattern, repl in replacements:
        text = pattern.sub(repl, text)
    if text != original:
        path.write_text(text, encoding="utf-8")


def rooted_asset_replacements(prefix: str, roots: list[str]) -> list[tuple[re.Pattern, str]]:
    # Rewrite only string/attribute beginnings and CSS url() beginnings, never absolute external URLs.
    root_group = "(?:" + "|".join(re.escape(root.strip('/')) for root in roots) + ")"
    return [
        (re.compile(r"([\"'`])/" + root_group + r"/"), lambda m: f"{m.group(1)}{prefix}/{m.group(0)[1:].lstrip('/')}" if False else f"{m.group(1)}{prefix}/{m.group(0)[1:].split('/', 1)[1]}"),
        (re.compile(r"url\(/" + root_group + r"/"), lambda m: f"url({prefix}/{m.group(0)[5:].split('/', 1)[1]}"),
    ]


def simpleroots(prefix: str, roots: list[str]) -> list[tuple[re.Pattern, object]]:
    root_group = "(?:" + "|".join(re.escape(root.strip('/')) for root in roots) + ")"
    def quoted(m):
        q = m.group(1)
        rest = m.group(2)
        return f"{q}{prefix}/{rest}/"
    def cssurl(m):
        rest = m.group(1)
        return f"url({prefix}/{rest}/"
    return [
        (re.compile(r"([\"'`])/(" + root_group + r")/"), quoted),
        (re.compile(r"url\(/(" + root_group + r")/"), cssurl),
    ]


def rewrite_tree(root: Path, replacements) -> None:
    for path in root.rglob("*"):
        if path.is_file() and path.suffix.lower() in {".html", ".js", ".css", ".json", ".svg", ".txt"}:
            rewrite_file(path, replacements)


def inject_shell(root: Path) -> None:
    for html in root.rglob("*.html"):
        text = html.read_text(encoding="utf-8")
        if "picks-shell.js" in text:
            continue
        if "</body>" in text:
            text = text.replace("</body>", f"  {SHELL_TAG}\n</body>", 1)
        else:
            text += "\n" + SHELL_TAG + "\n"
        html.write_text(text, encoding="utf-8")


def assemble_pickbank() -> None:
    dst = PRODUCTS / "pickbank"
    src = PICKAPPS / "pickbank-ios-web" / "dist"
    dst.mkdir(parents=True, exist_ok=True)
    shutil.copy2(src / "index.html", dst / "index.html")
    for folder in ("assets", "media", "downloads"):
        copytree(src / folder, dst / folder)
    rewrite_tree(dst, simpleroots("/products/pickbank", ["assets", "media", "downloads"]))
    inject_shell(dst)


def assemble_pickplan() -> None:
    dst = PRODUCTS / "pickplan"
    src = PICKAPPS / "pickplan-ios-website" / "site"
    copytree(src, dst, ignore_names={"_headers"})
    rewrite_tree(dst, simpleroots("/products/pickplan", ["assets", "styles", "scripts"]))
    inject_shell(dst)


def assemble_pickup() -> None:
    dst = PRODUCTS / "pickup"
    src = PICKAPPS / "pickup-ios-website" / "site"
    copytree(src, dst, ignore_names={"_headers"})
    # Pickup already uses relative asset paths. Rewrite only accidental root-rooted references.
    rewrite_tree(dst, simpleroots("/products/pickup", ["assets", "styles", "scripts"]))
    inject_shell(dst)


def main() -> None:
    reset_dir(PRODUCTS)
    assemble_pickbank()
    assemble_pickplan()
    assemble_pickup()
    print(f"assembled product showcases under {PRODUCTS}")


if __name__ == "__main__":
    main()
