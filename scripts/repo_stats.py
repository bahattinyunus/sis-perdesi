#!/usr/bin/env python3
"""Zero-dependency analytics and statistics CLI for the sis-perdesi repository."""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PILLARS = [
    "tarihce",
    "kulturler-ve-edebiyat",
    "biyokimya",
    "ekonomi-ve-ekoloji",
    "psikoloji-ve-sosyoloji",
    "hukuk-ve-politika",
    "maneviyat",
]


def collect_stats() -> dict:
    md_files = [
        p
        for p in ROOT.rglob("*.md")
        if ".git" not in p.parts and ".github" not in p.parts
    ]
    total_lines = 0
    total_words = 0
    for md in md_files:
        text = md.read_text(encoding="utf-8")
        total_lines += len(text.splitlines())
        total_words += len(re.findall(r"\S+", text))

    pillars = {}
    for pillar in PILLARS:
        p_dir = ROOT / pillar
        count = len(list(p_dir.glob("*.md"))) if p_dir.exists() else 0
        pillars[pillar] = count

    alintilar_path = ROOT / "alintilar.md"
    quote_attributions = 0
    if alintilar_path.exists():
        quote_attributions = sum(
            1
            for line in alintilar_path.read_text(encoding="utf-8").splitlines()
            if line.startswith("> —")
        )

    datasets = {}
    data_dir = ROOT / "data"
    if data_dir.exists():
        for jf in sorted(data_dir.glob("*.json")):
            loaded = json.loads(jf.read_text(encoding="utf-8"))
            datasets[jf.name] = len(loaded)

    images_dir = ROOT / "assets" / "images"
    image_count = len(list(images_dir.glob("*.jpg"))) if images_dir.exists() else 0

    return {
        "markdown_documents": len(md_files),
        "total_markdown_lines": total_lines,
        "total_markdown_words": total_words,
        "pillars": pillars,
        "anthology_quotes": quote_attributions,
        "json_datasets": datasets,
        "editorial_images": image_count,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Print sis-perdesi repository statistics.")
    parser.add_argument("--json", action="store_true", help="Output statistics as JSON.")
    args = parser.parse_args()

    stats = collect_stats()
    if args.json:
        print(json.dumps(stats, ensure_ascii=False, indent=2))
        return 0

    print("=== Sis Perdesi Depo İstatistikleri ===")
    print(f"Markdown Belgesi : {stats['markdown_documents']}")
    print(f"Toplam Satır     : {stats['total_markdown_lines']:,}")
    print(f"Toplam Kelime    : {stats['total_markdown_words']:,}")
    print(f"Antoloji Alıntısı: {stats['anthology_quotes']}")
    print(f"Editoryal Görsel : {stats['editorial_images']}")
    print("\n--- 7 Araştırma Sütunu ---")
    for name, count in stats["pillars"].items():
        print(f"  {name:<26} {count} belge")
    print("\n--- Açık JSON Veri Setleri ---")
    for name, count in stats["json_datasets"].items():
        print(f"  {name:<26} {count} kayıt")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
