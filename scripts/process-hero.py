"""Build the layered hero from the supplied brand banner.

The original banner is flattened artwork. This script separates the two pigs
and the clouds into transparent layers, then reconstructs (inpaints) the blue
sky behind them with a fitted smooth gradient. The web hero layers those
cut-outs back over the reconstructed background, which lets them move a few
pixels with the pointer without exposing any holes.

Requires Pillow and numpy. Run from the project root:
    python scripts/process-hero.py

Outputs:
    public/images/hero/hero-brand-banner-{1200,1800,2400}.webp
    public/images/hero/hero-brand-banner-2400.jpg
    public/images/hero/layers/*.webp
    src/config/heroLayers.generated.ts
"""

from __future__ import annotations

import math
from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "source-assets" / "originals" / "hero-brand-banner-original.jpg"
HERO_DIR = ROOT / "public" / "images" / "hero"
LAYERS_DIR = HERO_DIR / "layers"
WORK_DIR = ROOT / "_hero-work"
GENERATED = ROOT / "src" / "config" / "heroLayers.generated.ts"

ART_W, ART_H = 1800, 1013
OUT_W, OUT_H = 2400, 1351
SKY = np.array([59, 183, 252], dtype=np.float32)

# Seeds are picked inside each foreground object on the 1800px working copy.
# Objects that touch (pig + box + the big cloud + the can) stay in one layer so
# they can never separate or reveal a seam while drifting.
LAYER_SPECS = [
    {"id": "cloud-top-left", "seeds": [(130, 200)]},
    {"id": "cloud-top", "seeds": [(830, 300), (900, 340)]},
    {"id": "cloud-left", "seeds": [(585, 400)]},
    {"id": "cloud-mid", "seeds": [(1000, 635)]},
    {"id": "cloud-right", "seeds": [(1735, 560)]},
    # The three small motion strokes to the right of the float drift with the pig.
    {"id": "pig-main", "seeds": [(750, 450), (1005, 555), (1023, 545), (1022, 562)]},
    # Includes the pig in the box, the big cloud to its left and the little can:
    # they touch in the artwork, so they drift as one foreground cluster.
    {"id": "pig-box", "seeds": [(1540, 560), (1600, 486)]},
]


def upscale(size: tuple[int, int]) -> Image.Image:
    return (
        Image.open(SOURCE)
        .convert("RGB")
        .resize(size, Image.Resampling.LANCZOS)
        .filter(ImageFilter.UnsharpMask(radius=1.25, percent=72, threshold=2))
    )


def distance_to_sky(rgb: np.ndarray) -> np.ndarray:
    return np.sqrt(((rgb.astype(np.float32) - SKY) ** 2).sum(axis=2))


def label_foreground(rgb: np.ndarray, threshold: float = 42.0) -> tuple[np.ndarray, dict[int, tuple[int, int, int, int, int]]]:
    """Flood-fill non-sky pixels on the 1800px working copy."""
    fg = distance_to_sky(rgb) > threshold
    h, w = fg.shape
    labels = np.zeros((h, w), dtype=np.int32)
    info: dict[int, tuple[int, int, int, int, int]] = {}
    cid = 0
    for y in range(h):
        xs = np.flatnonzero(fg[y] & (labels[y] == 0))
        for x in xs:
            x = int(x)
            if labels[y, x]:
                continue
            cid += 1
            q = deque([(x, y)])
            labels[y, x] = cid
            area = 0
            minx = maxx = x
            miny = maxy = y
            while q:
                cx, cy = q.popleft()
                area += 1
                minx, maxx = min(minx, cx), max(maxx, cx)
                miny, maxy = min(miny, cy), max(maxy, cy)
                for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                    if 0 <= nx < w and 0 <= ny < h and fg[ny, nx] and labels[ny, nx] == 0:
                        labels[ny, nx] = cid
                        q.append((nx, ny))
            info[cid] = (minx, miny, maxx, maxy, area)
    return labels, info


def dilate(mask: np.ndarray, radius: int = 2) -> np.ndarray:
    img = Image.fromarray(mask.astype(np.uint8) * 255)
    return np.asarray(img.filter(ImageFilter.MaxFilter(radius * 2 + 1))) > 0


def fit_sky_model(rgb: np.ndarray, valid: np.ndarray) -> np.ndarray:
    """Fit a smooth quadratic field to the untouched sky and return all pixels."""
    h, w, _ = rgb.shape
    yy, xx = np.mgrid[0:h, 0:w]
    xn = xx / (w - 1) * 2 - 1
    yn = yy / (h - 1) * 2 - 1
    terms = np.stack([np.ones_like(xn), xn, yn, xn * xn, xn * yn, yn * yn], axis=-1).astype(np.float32)
    sample = valid & (distance_to_sky(rgb) < 24)
    step = 4
    sample_grid = sample[::step, ::step].reshape(-1)
    xs = terms[::step, ::step].reshape(-1, 6)[sample_grid]
    ys = rgb[::step, ::step].reshape(-1, 3)[sample_grid]
    if xs.shape[0] < 200:
        raise RuntimeError("Not enough clean sky pixels to fit the background gradient")
    coef, *_ = np.linalg.lstsq(xs, ys.astype(np.float32), rcond=None)
    pred = terms @ coef
    return np.clip(pred, 0, 255)


def save_webp(image: Image.Image, path: Path, quality: int = 92) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    image.save(path, "WEBP", quality=quality, method=6)


def repair_hidden_wordmark(filled: np.ndarray, original: np.ndarray, factor: float) -> None:
    """Restore the last “IA” of XIAOJIA that the pink float overlaps in the
    source. The artwork's letterforms repeat, so the first “I” and “A” can be
    cloned onto the hidden positions; without this, moving the float would
    expose a notch in the wordmark behind it. Coordinates are in 1800px space.
    """

    def clone(src_x0: int, src_x1: int, dst_x0: int, dst_x1: int, y0: int, y1: int) -> None:
        sx0, sx1 = round(src_x0 * factor), round(src_x1 * factor)
        dx0, dx1 = round(dst_x0 * factor), round(dst_x1 * factor)
        dy0, dy1 = round(y0 * factor), round(y1 * factor)
        # Same width is kept, so the glyph is not stretched.
        patch = original[dy0:dy1, sx0:sx1]
        ph, pw = dy1 - dy0, dx1 - dx0
        if patch.shape[1] != pw or patch.shape[0] != ph:
            patch = np.asarray(
                Image.fromarray(np.clip(patch, 0, 255).astype(np.uint8)).resize(
                    (pw, ph), Image.Resampling.LANCZOS
                )
            ).astype(np.float32)
        filled[dy0:dy1, dx0:dx1] = patch

    clone(166, 207, 517, 558, 506, 697)  # I: +351 px
    clone(206, 325, 553, 672, 506, 697)  # A: +347 px


def main() -> None:
    LAYERS_DIR.mkdir(parents=True, exist_ok=True)
    WORK_DIR.mkdir(parents=True, exist_ok=True)

    img18 = upscale((ART_W, ART_H))
    img24 = upscale((OUT_W, OUT_H))
    arr18 = np.asarray(img18)
    labels, info = label_foreground(arr18)
    dist18 = distance_to_sky(arr18)

    # Map each layer to its connected component(s), using the seeds.
    assigned: set[int] = set()
    raw_layers: list[dict] = []
    for spec in LAYER_SPECS:
        ids: list[int] = []
        for sx, sy in spec["seeds"]:
            label = int(labels[sy, sx])
            if label == 0:
                raise RuntimeError(f"Seed {(sx, sy)} for {spec['id']} is not on foreground")
            if label in assigned:
                raise RuntimeError(f"Component {label} for {spec['id']} was already assigned to another layer")
            if label not in ids:
                ids.append(label)
                assigned.add(label)
        core = np.isin(labels, ids)
        raw_layers.append({"id": spec["id"], "ids": ids, "core": core})

    union_core = np.zeros((ART_H, ART_W), dtype=bool)
    for layer in raw_layers:
        union_core |= layer["core"]

    # Add a two-pixel anti-aliased fringe (kept out of the cores) so edges blend
    # cleanly whether they sit on the sky or drift over it.
    union_dilated = dilate(union_core, 2)
    exclusive_fringe = union_dilated & ~union_core
    for layer in raw_layers:
        core = layer["core"]
        fringe = dilate(core, 2) & ~core & exclusive_fringe
        alpha = core.astype(np.float32)
        alpha[fringe] = np.clip((dist18[fringe] - 10.0) / 34.0, 0.0, 1.0)
        layer["alpha18"] = alpha
        ys, xs = np.nonzero(alpha > 0.008)
        if len(xs) == 0:
            raise RuntimeError(f"Empty layer {layer['id']}")
        layer["bbox"] = (int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max()))
        print(f"  {layer['id']}: ids={layer['ids']} bbox={layer['bbox']} area={len(xs)}")

    # Combined alpha → hole mask used to reconstruct the background.
    union_alpha18 = np.zeros((ART_H, ART_W), dtype=np.float32)
    for layer in raw_layers:
        union_alpha18 = np.maximum(union_alpha18, layer["alpha18"])
    union_alpha24 = np.asarray(
        Image.fromarray((union_alpha18 * 255).astype(np.uint8)).resize((OUT_W, OUT_H), Image.Resampling.LANCZOS)
    ).astype(np.float32) / 255.0
    hole24 = dilate(union_alpha24 > 0.012, 1)
    arr24 = np.asarray(img24).astype(np.float32)
    sky_pred = fit_sky_model(arr24, ~hole24)
    filled = arr24.copy()
    filled[hole24] = sky_pred[hole24]
    repair_hidden_wordmark(filled, arr24, factor=OUT_W / ART_W)
    bg24 = Image.fromarray(np.clip(filled, 0, 255).astype(np.uint8))
    bg24.save(WORK_DIR / "bg-inpainted-2400.jpg", quality=92)
    print("  background rebuilt; removed", int(hole24.sum()), "foreground pixels")

    # Keep the original blue frame on the sides/top. The CSS adds a sky fade at
    # the bottom of the stage so the framed illustration opens into the copy.
    save_webp(bg24, HERO_DIR / "hero-brand-banner-2400.webp", 92)
    bg24.save(HERO_DIR / "hero-brand-banner-2400.jpg", "JPEG", quality=92, optimize=True, progressive=True)
    for width, height in ((1800, 1013), (1200, 675)):
        resized = bg24.resize((width, height), Image.Resampling.LANCZOS)
        save_webp(resized, HERO_DIR / f"hero-brand-banner-{width}.webp", 92)
        print(f"  background {width}: {width}x{height}")

    # Export transparent layers at 2400px canvas scale; positions are expressed
    # as percentages of the 1800×1013 art box so CSS stays resolution-agnostic.
    f = OUT_W / ART_W
    generated_entries = []
    composite = Image.fromarray(np.clip(filled, 0, 255).astype(np.uint8)).convert("RGBA")
    preview18 = Image.fromarray(arr18).convert("RGBA")
    for layer in raw_layers:
        x0, y0, x1, y1 = layer["bbox"]
        # Include one pixel of breathing room for WebP alpha compression.
        x0 = max(0, x0 - 1)
        y0 = max(0, y0 - 1)
        x1 = min(ART_W - 1, x1 + 1)
        y1 = min(ART_H - 1, y1 + 1)
        a18 = layer["alpha18"][y0 : y1 + 1, x0 : x1 + 1]
        X0, Y0 = round(x0 * f), round(y0 * f)
        X1, Y1 = round((x1 + 1) * f), round((y1 + 1) * f)
        crop = img24.crop((X0, Y0, X1, Y1))
        a24 = Image.fromarray((a18 * 255).astype(np.uint8)).resize(crop.size, Image.Resampling.LANCZOS)
        rgba = Image.merge("RGBA", (*crop.split(), a24))
        out_path = LAYERS_DIR / f"{layer['id']}.webp"
        save_webp(rgba, out_path, 92)

        # Local 1800px composite for a fast visual sanity check.
        preview_layer = Image.merge("RGBA", (*img18.crop((x0, y0, x1 + 1, y1 + 1)).split(), Image.fromarray((a18 * 255).astype(np.uint8))))
        preview18.alpha_composite(preview_layer, (x0, y0))
        layer["rgba18"] = preview_layer
        layer["paste18"] = (x0, y0)

        generated_entries.append(
            {
                "id": layer["id"],
                "path": f"/images/hero/layers/{layer['id']}.webp",
                "left": f"{x0 / ART_W * 100:.3f}%",
                "top": f"{y0 / ART_H * 100:.3f}%",
                "width": f"{(x1 + 1 - x0) / ART_W * 100:.3f}%",
                "height": f"{(y1 + 1 - y0) / ART_H * 100:.3f}%",
            }
        )
        print(f"  layer {layer['id']}: {rgba.size} -> {out_path.name} ({out_path.stat().st_size // 1024} KB)")

    for layer in raw_layers:
        composite.alpha_composite(
            Image.merge(
                "RGBA",
                (
                    *img24.crop(
                        (
                            round(layer["bbox"][0] * f),
                            round(layer["bbox"][1] * f),
                            round((layer["bbox"][2] + 1) * f),
                            round((layer["bbox"][3] + 1) * f),
                        )
                    ).split(),
                    Image.fromarray((layer["alpha18"][layer["bbox"][1] : layer["bbox"][3] + 1, layer["bbox"][0] : layer["bbox"][2] + 1] * 255).astype(np.uint8)).resize(
                        (
                            round((layer["bbox"][2] + 1) * f) - round(layer["bbox"][0] * f),
                            round((layer["bbox"][3] + 1) * f) - round(layer["bbox"][1] * f),
                        ),
                        Image.Resampling.LANCZOS,
                    ),
                ),
            ),
            (round(layer["bbox"][0] * f), round(layer["bbox"][1] * f)),
        )
    composite.resize((1800, 1013), Image.Resampling.LANCZOS).convert("RGB").save(WORK_DIR / "composite-check.jpg", quality=92)
    preview18.convert("RGB").save(WORK_DIR / "composite-1800-check.jpg", quality=92)
    # Difference map (amplified) to spot any foreground pixels left behind or
    # any obvious holes in the reconstructed background.
    diff = np.abs(np.asarray(preview18.convert("RGB")).astype(np.int16) - arr18.astype(np.int16)).max(axis=2)
    print(f"  composite vs original: mean abs diff={diff.mean():.2f}, p99={np.percentile(diff, 99):.0f}, max={diff.max()}")
    Image.fromarray(np.clip(diff * 4, 0, 255).astype(np.uint8)).save(WORK_DIR / "diff-map.png")

    # Keep layer order: clouds first, then pigs (z-index handles fine ordering in CSS).
    lines = [
        "// AUTO-GENERATED by scripts/process-hero.py — do not edit by hand.",
        "// Geometry is relative to the 1800 × 1013 art box and scales with the hero stage.",
        "",
        f"export const HERO_ART_WIDTH = {ART_W};",
        f"export const HERO_ART_HEIGHT = {ART_H};",
        "",
        "export interface HeroLayerGeometry {",
        "  id: string;",
        "  path: string;",
        "  left: string;",
        "  top: string;",
        "  width: string;",
        "  height: string;",
        "}",
        "",
        "export const heroLayers: HeroLayerGeometry[] = [",
    ]
    for entry in generated_entries:
        lines += [
            "  {",
            f"    id: '{entry['id']}',",
            f"    path: '{entry['path']}',",
            f"    left: '{entry['left']}',",
            f"    top: '{entry['top']}',",
            f"    width: '{entry['width']}',",
            f"    height: '{entry['height']}',",
            "  },",
        ]
    lines += ["];", ""]
    GENERATED.write_text("\n".join(lines), encoding="utf-8", newline="\n")
    print("wrote", GENERATED.relative_to(ROOT))


if __name__ == "__main__":
    main()
