#!/usr/bin/env python3
"""Repository integrity, UTF-8 encoding, JSON schema, and Markdown/HTML link validator."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CHECK_EXTENSIONS = {".md", ".html", ".css", ".js", ".yml", ".yaml", ".py", ".json"}
LINK_PATTERN = re.compile(r"!?\[[^\]]*\]\(([^)\s]+)(?:\s+\"[^\"]*\")?\)")
IMG_TAG_PATTERN = re.compile(r'<img\s+[^>]*src=["\']([^"\']+)["\']', re.IGNORECASE)
FENCE_PATTERN = re.compile(r"```.*?```", re.DOTALL)


def check_utf8_no_bom(path: Path) -> list[str]:
    errors: list[str] = []
    raw = path.read_bytes()
    if raw.startswith(b"\xff\xfe") or raw.startswith(b"\xfe\xff"):
        errors.append(f"{path.relative_to(ROOT)}: UTF-16 BOM detected (must be UTF-8).")
        return errors
    if raw.startswith(b"\xef\xbb\xbf"):
        errors.append(f"{path.relative_to(ROOT)}: UTF-8 BOM detected (must be UTF-8 without BOM).")
    try:
        raw.decode("utf-8")
    except UnicodeDecodeError as exc:
        errors.append(f"{path.relative_to(ROOT)}: Invalid UTF-8 encoding ({exc}).")
    return errors


def strip_fenced_code(text: str) -> str:
    return FENCE_PATTERN.sub("", text)


def validate_markdown_links(md_path: Path) -> list[str]:
    errors: list[str] = []
    content = strip_fenced_code(md_path.read_text(encoding="utf-8"))

    for match in LINK_PATTERN.finditer(content):
        target = match.group(1)
        if target.startswith(("http://", "https://", "mailto:", "#")):
            continue
        rel_path_str = target.split("#", 1)[0]
        if not rel_path_str:
            continue
        resolved = (md_path.parent / rel_path_str).resolve()
        if not resolved.exists():
            errors.append(
                f"{md_path.relative_to(ROOT)}: Broken link target '{target}'."
            )

    for match in IMG_TAG_PATTERN.finditer(content):
        target = match.group(1)
        if target.startswith(("http://", "https://", "data:")):
            continue
        resolved = (md_path.parent / target).resolve()
        if not resolved.exists():
            errors.append(
                f"{md_path.relative_to(ROOT)}: Broken <img> src target '{target}'."
            )

    return errors


def validate_json_file(json_path: Path) -> list[str]:
    errors: list[str] = []
    try:
        data = json.loads(json_path.read_text(encoding="utf-8"))
        if not isinstance(data, (list, dict)) or len(data) == 0:
            errors.append(f"{json_path.relative_to(ROOT)}: JSON must be a non-empty list or object.")
    except (UnicodeDecodeError, json.JSONDecodeError) as exc:
        errors.append(f"{json_path.relative_to(ROOT)}: Invalid JSON ({exc}).")
    return errors


def main() -> int:
    errors: list[str] = []
    ignored_dirs = {".git", ".netlify", "__pycache__"}
    all_files = [
        p
        for p in ROOT.rglob("*")
        if p.is_file() and not (ignored_dirs & set(p.parts))
    ]

    for path in sorted(all_files):
        if path.suffix.lower() in CHECK_EXTENSIONS or path.name == ".editorconfig":
            errors.extend(check_utf8_no_bom(path))

    json_files = [p for p in all_files if p.suffix.lower() == ".json"]
    for jf in sorted(json_files):
        errors.extend(validate_json_file(jf))

    md_files = [
        p
        for p in all_files
        if p.suffix.lower() == ".md" and ".github" not in p.parts
    ]

    readme_path = ROOT / "README.md"
    try:
        readme_text = readme_path.read_text(encoding="utf-8") if readme_path.exists() else ""
    except UnicodeDecodeError:
        readme_text = ""

    for md in sorted(md_files):
        try:
            text = md.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            continue
        errors.extend(validate_markdown_links(md))
        lines = text.splitlines()
        has_h1 = any(line.startswith("# ") for line in lines[:15])
        if not has_h1:
            errors.append(f"{md.relative_to(ROOT)}: Missing top-level '# ' heading.")

        rel_posix = md.relative_to(ROOT).as_posix()
        if rel_posix not in {"README.md", "CONTRIBUTING.md"}:
            if rel_posix not in readme_text:
                errors.append(
                    f"README.md: Document '{rel_posix}' is not referenced in README.md."
                )

    for jf in sorted(json_files):
        rel_posix = jf.relative_to(ROOT).as_posix()
        if rel_posix not in readme_text:
            errors.append(
                f"README.md: Dataset '{rel_posix}' is not referenced in README.md."
            )

    if errors:
        print("Validation FAILED:")
        for err in errors:
            print(f" - {err}")
        return 1

    print(
        f"Validation PASSED: checked {len(all_files)} files, {len(md_files)} Markdown documents, and {len(json_files)} JSON datasets."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
