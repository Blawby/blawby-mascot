"""Export the canonical mascot viewer as a portable HTML preview."""

from argparse import ArgumentParser
from base64 import b64encode
from pathlib import Path
import re


viewer_dir = Path(__file__).resolve().parent
parser = ArgumentParser(description=__doc__)
parser.add_argument("output", type=Path)
args = parser.parse_args()

page = (viewer_dir / "index.html").read_text()
style = (viewer_dir / "viewer.css").read_text()
page = page.replace('<link rel="stylesheet" href="viewer.css">', f"<style>{style}</style>")
page = re.sub(r'<nav class="page-links">[^\n]+</nav>\n', "", page)

assets = {
    "../experiments/canonical-head/head.mjs": "text/javascript",
    "../experiments/canonical-head/coral-cap.mjs": "text/javascript",
    "../references/blawby-shield.svg": "image/svg+xml",
    "renders/original-quarter.webp": "image/webp",
    "renders/original-art_side.webp": "image/webp",
    "renders/original-back.webp": "image/webp",
}
for asset, mime_type in assets.items():
    contents = b64encode((viewer_dir / asset).read_bytes()).decode("ascii")
    page = page.replace(f"'{asset}'", f"'data:{mime_type};base64,{contents}'")

args.output.write_text(page)
