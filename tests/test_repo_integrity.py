#!/usr/bin/env python3
"""Automated repository integrity test suite for sis-perdesi."""

from __future__ import annotations

import json
import re
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


class TestRepoIntegrity(unittest.TestCase):
    def test_validate_repo_script_passes(self) -> None:
        result = subprocess.run(
            [sys.executable, str(ROOT / "scripts" / "validate_repo.py")],
            cwd=ROOT,
            capture_output=True,
            text=True,
        )
        self.assertEqual(
            result.returncode,
            0,
            msg=f"validate_repo.py failed:\n{result.stdout}\n{result.stderr}",
        )

    def test_json_datasets_schema_and_unique_ids(self) -> None:
        quotes = json.loads((ROOT / "data" / "quotes.json").read_text(encoding="utf-8"))
        self.assertGreaterEqual(len(quotes), 60)
        q_ids = [item["id"] for item in quotes]
        self.assertEqual(len(q_ids), len(set(q_ids)), "Duplicate IDs in quotes.json")
        for item in quotes:
            for key in ("id", "category", "stance", "author", "work", "year", "text"):
                self.assertTrue(item.get(key), f"Missing '{key}' in {item}")

        timeline = json.loads((ROOT / "data" / "timeline.json").read_text(encoding="utf-8"))
        self.assertGreaterEqual(len(timeline), 25)
        for item in timeline:
            for key in ("year", "era", "region", "category", "title", "summary"):
                self.assertTrue(item.get(key), f"Missing '{key}' in {item}")

        products = json.loads(
            (ROOT / "data" / "products-comparison.json").read_text(encoding="utf-8")
        )
        self.assertGreaterEqual(len(products), 6)
        p_ids = [item["id"] for item in products]
        self.assertEqual(len(p_ids), len(set(p_ids)), "Duplicate IDs in products-comparison.json")

        glossary = json.loads((ROOT / "data" / "glossary.json").read_text(encoding="utf-8"))
        self.assertGreaterEqual(len(glossary), 35)
        g_ids = [item["id"] for item in glossary]
        self.assertEqual(len(g_ids), len(set(g_ids)), "Duplicate IDs in glossary.json")
        for item in glossary:
            doc_path = ROOT / item["relatedDoc"]
            self.assertTrue(doc_path.exists(), f"Missing relatedDoc '{item['relatedDoc']}'")

    def test_images_are_valid_jpeg_and_referenced(self) -> None:
        images_dir = ROOT / "assets" / "images"
        jpegs = sorted(images_dir.glob("*.jpg"))
        self.assertGreaterEqual(len(jpegs), 12)

        all_md_text = "\n".join(
            p.read_text(encoding="utf-8")
            for p in ROOT.rglob("*.md")
            if ".git" not in p.parts and ".github" not in p.parts
        )
        for img in jpegs:
            header = img.read_bytes()[:3]
            self.assertEqual(header, b"\xff\xd8\xff", f"{img.name} is not a valid JPEG.")
            self.assertIn(img.name, all_md_text, f"Orphaned image: {img.name}")

    def test_web_dom_ids_exist_in_html(self) -> None:
        html_text = (ROOT / "docs" / "index.html").read_text(encoding="utf-8")
        js_text = (ROOT / "docs" / "app.js").read_text(encoding="utf-8")

        html_ids = set(re.findall(r'id="([^"]+)"', html_text))
        js_static_ids = set(re.findall(r'getElementById\("([^"$]+)"\)', js_text))

        missing = sorted(js_static_ids - html_ids)
        self.assertEqual(
            missing,
            [],
            msg=f"JS references missing DOM IDs in docs/index.html: {missing}",
        )

    def test_docs_images_match_root_assets(self) -> None:
        root_imgs = sorted((ROOT / "assets" / "images").glob("*.jpg"))
        docs_imgs_dir = ROOT / "docs" / "assets" / "images"
        self.assertTrue(docs_imgs_dir.exists(), "docs/assets/images directory is missing.")
        for img in root_imgs:
            copy_path = docs_imgs_dir / img.name
            self.assertTrue(copy_path.exists(), f"Missing web asset copy: {copy_path}")
            self.assertEqual(
                img.stat().st_size,
                copy_path.stat().st_size,
                f"Web asset size mismatch for {img.name}",
            )

    def test_site_bundles_in_sync_with_sources(self) -> None:
        result = subprocess.run(
            [sys.executable, str(ROOT / "scripts" / "build_site_data.py"), "--check"],
            cwd=ROOT,
            capture_output=True,
            text=True,
        )
        self.assertEqual(
            result.returncode,
            0,
            msg=f"build_site_data.py --check failed:\n{result.stdout}\n{result.stderr}",
        )

    def test_netlify_config_and_gitignore(self) -> None:
        netlify_toml = (ROOT / "netlify.toml").read_text(encoding="utf-8")
        self.assertIn('publish = "docs"', netlify_toml)
        gitignore = (ROOT / ".gitignore").read_text(encoding="utf-8")
        self.assertIn(".netlify/", gitignore)


if __name__ == "__main__":
    unittest.main()
