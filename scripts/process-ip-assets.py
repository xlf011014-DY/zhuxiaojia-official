"""Turn the curated artwork from the supplied brand IP manual into web assets.

Inputs live in source-assets/ip-manual/ (the original PDF plus the selected
mascot poses, mockup renders and poster crops extracted from it). Outputs go to
public/images/ip/.

Requirements: Pillow + numpy. Run from the project root:
    python scripts/process-ip-assets.py
"""

from __future__ import annotations

from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "source-assets" / "ip-manual"
OUT = ROOT / "public" / "images" / "ip"
CHECK = ROOT / "_hero-work"

MASCOTS = [
    ("float", "float.png"),
    ("box", "box.png"),
    ("sofa", "sofa.png"),
    ("cart", "cart.png"),
    ("cape", "cape.png"),
    ("gift", "gift.png"),
]


def save_webp(image: Image.Image, path: Path, quality: int = 90, method: int = 6) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    image.save(path, "WEBP", quality=quality, method=method)


def dilate(mask: np.ndarray, radius: int) -> np.ndarray:
    img = Image.fromarray(mask.astype(np.uint8) * 255)
    return np.asarray(img.filter(ImageFilter.MaxFilter(radius * 2 + 1))) > 0


def trim_alpha(image: Image.Image, padding: int = 8) -> Image.Image:
    box = image.getchannel("A").getbbox()
    if not box:
        return image
    x0, y0, x1, y1 = box
    x0, y0 = max(0, x0 - padding), max(0, y0 - padding)
    x1, y1 = min(image.width, x1 + padding), min(image.height, y1 + padding)
    return image.crop((x0, y0, x1, y1))


def key_out_white(image: Image.Image) -> Image.Image:
    """Remove the white page behind a black-outlined mascot pose.

    Only white pixels connected to the image border are removed, so white
    highlights inside the character (eyes, socks, paper plane) stay intact.
    A small colour-to-alpha pass un-mattes the anti-aliased outline fringe to
    avoid a pale halo on the blue and pastel cards.
    """
    rgb = np.asarray(image.convert("RGB")).astype(np.float32)
    h, w, _ = rgb.shape
    mn, mx = rgb.min(axis=2), rgb.max(axis=2)
    candidate = (mn >= 232) & ((mx - mn) <= 16)
    bg = np.zeros((h, w), dtype=bool)
    q: deque[tuple[int, int]] = deque()

    for x in range(w):
        for y in (0, h - 1):
            if candidate[y, x] and not bg[y, x]:
                bg[y, x] = True
                q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if candidate[y, x] and not bg[y, x]:
                bg[y, x] = True
                q.append((x, y))
    while q:
        cx, cy = q.popleft()
        for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
            if 0 <= nx < w and 0 <= ny < h and candidate[ny, nx] and not bg[ny, nx]:
                bg[ny, nx] = True
                q.append((nx, ny))

    bg_ratio = float(bg.mean())
    if bg_ratio < 0.08:
        raise RuntimeError(f"White backdrop not detected (only {bg_ratio:.1%} pixels)")

    alpha = (~bg).astype(np.float32)
    border = dilate(bg, 2) & ~bg
    lum = rgb.mean(axis=2)
    soft = np.clip((242.0 - lum) / (242.0 - 30.0), 0.0, 1.0)
    alpha[border] = np.minimum(alpha[border], soft[border])
    alpha[alpha < 0.035] = 0.0

    a3 = alpha[..., None]
    unmixed = np.where(a3 > 0, (rgb - (1.0 - a3) * 255.0) / np.maximum(a3, 0.08), 0.0)
    rgba = np.dstack(
        [
            np.clip(unmixed, 0, 255).astype(np.uint8),
            np.clip(alpha * 255.0, 0, 255).astype(np.uint8),
        ]
    )
    return trim_alpha(Image.fromarray(rgba, "RGBA"), 10)


def process_mascots() -> list[tuple[str, Image.Image]]:
    results = []
    mascots_dir = OUT / "characters"
    mascots_dir.mkdir(parents=True, exist_ok=True)

    main = Image.open(SRC / "mascots" / "scooter-main.png").convert("RGBA")
    main = trim_alpha(main, 6)
    main = main.resize((760, round(main.height * 760 / main.width)), Image.Resampling.LANCZOS)
    save_webp(main, mascots_dir / "scooter-main.webp", 92)
    print("  scooter-main.webp", main.size, (mascots_dir / "scooter-main.webp").stat().st_size // 1024, "KB")
    results.append(("scooter-main", main))

    for name, filename in MASCOTS:
        cut = key_out_white(Image.open(SRC / "mascots" / filename))
        save_webp(cut, mascots_dir / f"{name}.webp", 91)
        print(f"  {name}.webp {cut.size} {(mascots_dir / f'{name}.webp').stat().st_size // 1024} KB")
        results.append((name, cut))
    return results


def process_mockups() -> None:
    for name in ("bag", "vest", "cap"):
        im = Image.open(SRC / "mockups" / f"application-{name}.jpg").convert("RGB")
        im = im.resize((1200, round(im.height * 1200 / im.width)), Image.Resampling.LANCZOS)
        out = OUT / "applications" / f"application-{name}.webp"
        save_webp(im, out, 86)
        print(f"  application-{name}.webp {im.size} {out.stat().st_size // 1024} KB")


def process_posters() -> None:
    mapping = [
        ("posters-grid", "posters-grid.png", 1600),
        ("extension-comic", "extension-comic.png", 1600),
        ("extension-banner", "extension-banner.png", 1600),
        ("extension-slogan", "extension-slogan.png", 1500),
    ]
    for out_name, file_name, target_w in mapping:
        im = Image.open(SRC / "posters" / file_name).convert("RGB")
        if im.width > target_w:
            im = im.resize((target_w, round(im.height * target_w / im.width)), Image.Resampling.LANCZOS)
        out = OUT / "posters" / f"{out_name}.webp"
        save_webp(im, out, 87)
        print(f"  {out_name}.webp {im.size} {out.stat().st_size // 1024} KB")


def write_check_sheet(mascots: list[tuple[str, Image.Image]]) -> None:
    CHECK.mkdir(parents=True, exist_ok=True)
    tile = 300
    sheet = Image.new("RGB", (tile * 4, tile * 2), (225, 240, 252))
    bgs = [(234, 245, 255), (255, 237, 242), (255, 248, 214), (23, 85, 209)]
    for i, (name, im) in enumerate(mascots[:8]):
        cell = Image.new("RGB", (tile, tile), bgs[i % len(bgs)])
        copy = im.copy()
        copy.thumbnail((tile - 30, tile - 30), Image.Resampling.LANCZOS)
        cell.paste(copy, ((tile - copy.width) // 2, (tile - copy.height) // 2), copy)
        sheet.paste(cell, ((i % 4) * tile, (i // 4) * tile))
    sheet.save(CHECK / "ip-mascots-check.jpg", quality=90)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    print("Mascots:")
    mascots = process_mascots()
    print("Mockups:")
    process_mockups()
    print("Posters:")
    process_posters()
    write_check_sheet(mascots)
    print("done ->", OUT.relative_to(ROOT))


if __name__ == "__main__":
    main()
