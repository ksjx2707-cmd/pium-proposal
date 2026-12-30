# 여러 파일로 나뉜 제안서를 HTML 파일 하나로 합칩니다. 사용법: python build.py
import base64, re
from pathlib import Path
from datetime import date

ROOT = Path(__file__).resolve().parent
MIME = {".png": "image/png", ".jpg": "image/jpeg", ".woff2": "font/woff2"}


def data_uri(path):
    raw = base64.b64encode((ROOT / path).read_bytes()).decode()
    return f"data:{MIME[Path(path).suffix]};base64,{raw}"


def read(path):
    path = path.split("?")[0]
    text = (ROOT / path).read_text(encoding="utf-8")
    if path == "src/fonts.css":
        text = re.sub(r"url\(\.\./(fonts/[^)]+)\)", lambda m: f"url({data_uri(m[1])})", text)
    if path == "src/img.js":
        text = re.sub(r"'(img/[^']+)'", lambda m: f"'{data_uri(m[1])}'", text)
    return text


html = (ROOT / "index.html").read_text(encoding="utf-8")
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: f"<style>{read(m[1])}</style>", html)
html = re.sub(r'<script src="([^"]+)"></script>', lambda m: f"<script>{read(m[1])}</script>", html)
out = ROOT / "완성본" / f"PIUM_GEO_공통제안서_{date.today():%Y%m%d}.html"
out.parent.mkdir(exist_ok=True)
out.write_text(html, encoding="utf-8")
print(f"저장했습니다: {out.name}")
