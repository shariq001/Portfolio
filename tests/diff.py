from pathlib import Path
import json
from PIL import Image, ImageChops

for f in Path("comparisons").glob("app*.json"):
    a, b = [
        json.loads(p.read_text()) for p in [f, Path(str(f).replace("app", "reference"))]
    ]
    diff = {
        k: [round(x - y, 2) for x, y in zip(a[k], b[k])]
        for k in a
        if any(abs(x - y) > 2 for x, y in zip(a[k], b[k]))
    }
    if diff:
        print(f.stem, list(diff.items())[:2])
for f in Path("comparisons").glob("app*.png"):
    a, b = [Image.open(p) for p in [f, Path(str(f).replace("app", "reference"))]]
    if a.size == b.size:
        print(f.stem, ImageChops.difference(a, b).getbbox())
    if "dark" in f.name:
        c = Image.new("RGB", (2 * a.width, max(a.height, b.height)))
        c.paste(b)
        c.paste(a, (a.width, 0))
        c.save(f.parent / (f.stem[4:] + "-pair.png"))
        c.crop((0, 0, c.width, 920)).save(f.parent / (f.stem[4:] + "-hero.png"))
