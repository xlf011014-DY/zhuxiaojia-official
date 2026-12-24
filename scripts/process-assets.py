"""Build web-ready image variants from the supplied, unmodified original photos.

Requires Pillow. Run from the project root:
    python scripts/process-assets.py

The script never downloads images. Every store, plush, collection, news and
contact-card picture is derived from source-assets/originals. Raw photos stay
outside public/; the web-facing store copies soften two faces and crop out QR
stands and an outdated in-store promotion. The contact QR cards and Christmas
activity photo are published only after the client's explicit request.
"""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter


ROOT = Path(__file__).resolve().parents[1]
IMAGES = ROOT / "public" / "images"
# Raw uploads stay outside public/ so faces, QR codes and dated in-store signs
# are never copied into the production bundle. Only the sanitized variants below
# are published.
ORIGINALS = ROOT / "source-assets" / "originals"
STORE = IMAGES / "store"
COLLECTION = IMAGES / "collection"
NEWS = IMAGES / "news"
CONTACT = IMAGES / "contact"
BRAND = IMAGES / "brand"
HERO = IMAGES / "hero"


def save_webp(image: Image.Image, path: Path, quality: int = 82) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    image.save(path, "WEBP", quality=quality, method=6)


def save_jpeg(image: Image.Image, path: Path, quality: int = 82) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    if image.mode == "RGBA":
        image = image.convert("RGB")
    image.save(path, "JPEG", quality=quality, optimize=True, progressive=True)


def blur_ellipse(
    image: Image.Image,
    box: tuple[int, int, int, int],
    radius: int,
    feather: int = 6,
) -> None:
    """Soften one face with a feathered oval so no hard censored block appears."""
    x0, y0, x1, y1 = box
    pad = feather * 3
    region_box = (x0 - pad, y0 - pad, x1 + pad, y1 + pad)
    region = image.crop(region_box)
    blurred = region.filter(ImageFilter.GaussianBlur(radius))
    mask = Image.new("L", region.size, 0)
    ImageDraw.Draw(mask).ellipse(
        (pad, pad, pad + (x1 - x0), pad + (y1 - y0)),
        fill=255,
    )
    mask = mask.filter(ImageFilter.GaussianBlur(feather))
    region.paste(blurred, (0, 0), mask)
    image.paste(region, region_box)


def prepare_source(name: str) -> Image.Image:
    """Return the sanitized source used for every web-facing variant."""
    image = Image.open(ORIGINALS / name).convert("RGB")

    if name == "storefront-original.jpg":
        # Faces only: a staff member seated at the left and one standing inside.
        blur_ellipse(image, (426, 1232, 494, 1314), 11, 8)
        blur_ellipse(image, (1048, 1054, 1142, 1155), 12, 8)

    elif name == "store-wide-original.jpg":
        # Reframe around the brand sign and interior ceiling. This naturally
        # removes the dated promotion, QR stand and staff at the lower left.
        image = image.crop((780, 100, 2364, 760))

    return image


def make_responsive(
    source_name: str,
    slug: str,
    widths: list[int],
    *,
    quality: int = 82,
    crop: tuple[int, int, int, int] | None = None,
    out_dir: Path = STORE,
) -> None:
    """Resize one original into a WebP srcset and one JPEG fallback."""
    out_dir.mkdir(parents=True, exist_ok=True)
    source = prepare_source(source_name)
    if crop is not None:
        source = source.crop(crop)
    for width in widths:
        height = round(source.height * width / source.width)
        resized = source.resize((width, height), Image.Resampling.LANCZOS)
        save_webp(resized, out_dir / f"{slug}-{width}.webp", quality)
    largest = source.resize(
        (widths[-1], round(source.height * widths[-1] / source.width)),
        Image.Resampling.LANCZOS,
    )
    save_jpeg(largest, out_dir / f"{slug}-{widths[-1]}.jpg", quality)
    print(f"{slug}: {len(widths)} WebP widths + JPEG fallback")


def make_crop(
    source_name: str,
    box: tuple[int, int, int, int],
    slug: str,
    *,
    width: int | None = None,
    quality: int = 84,
) -> None:
    """Create a real-photo crop for a collection card."""
    source = prepare_source(source_name)
    crop = source.crop(box)
    if width is not None and width != crop.width:
        crop = crop.resize(
            (width, round(crop.height * width / crop.width)),
            Image.Resampling.LANCZOS,
        )
    save_webp(crop, COLLECTION / f"{slug}.webp", quality)
    save_jpeg(crop, COLLECTION / f"{slug}.jpg", quality + 1)
    print(f"collection/{slug}: {crop.size[0]}x{crop.size[1]}")


def extract_logo() -> Image.Image:
    """Lift the real circular shop-sign emblem with an antialiased oval mask."""
    plate = Image.open(ORIGINALS / "storefront-original.jpg").convert("RGB")
    # Sign emblem measured on the supplied 1773 x 2364 photo.
    crop = plate.crop((473, 41, 773, 341)).convert("RGBA")
    scale = 4
    mask = Image.new("L", (300 * scale, 300 * scale), 0)
    ImageDraw.Draw(mask).ellipse(
        (20.5 * scale, 11.5 * scale, 279.5 * scale, 290.5 * scale),
        fill=255,
    )
    mask = mask.resize((300, 300), Image.Resampling.LANCZOS).filter(
        ImageFilter.GaussianBlur(0.35)
    )
    crop.putalpha(mask)
    logo = crop.resize((320, 320), Image.Resampling.LANCZOS)
    BRAND.mkdir(parents=True, exist_ok=True)
    logo.save(BRAND / "logo-mark.png", optimize=True)
    save_webp(logo, BRAND / "logo-mark.webp", 92)

    # Favicons: transparent 32 px + opaque touch icon.
    logo.resize((64, 64), Image.Resampling.LANCZOS).save(
        BRAND / "favicon-64.png", optimize=True
    )
    logo.resize((32, 32), Image.Resampling.LANCZOS).save(
        BRAND / "favicon-32.png", optimize=True
    )
    ico = logo.resize((128, 128), Image.Resampling.LANCZOS)
    ico.save(ROOT / "public" / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
    touch = Image.new("RGBA", (180, 180), "#EAF5FF")
    mark = logo.resize((156, 156), Image.Resampling.LANCZOS)
    touch.alpha_composite(mark, (12, 11))
    touch.convert("RGB").save(ROOT / "public" / "apple-touch-icon.png", optimize=True)
    return logo


def make_contact_cards() -> None:
    """Publish the two QR cards explicitly supplied for Douyin hover/tap use."""
    for slug in ("official", "manager"):
        image = Image.open(ORIGINALS / f"douyin-{slug}-card.jpg").convert("RGB")
        save_webp(image, CONTACT / f"douyin-{slug}-card.webp", 88)
        save_jpeg(image, CONTACT / f"douyin-{slug}-card.jpg", 89)
        print(f"contact/douyin-{slug}-card: {image.size[0]}x{image.size[1]}")


def make_hero_banner() -> None:
    """Upscale the supplied 828px brand illustration with Lanczos + light unsharp."""
    source = Image.open(ORIGINALS / "hero-brand-banner-original.jpg").convert("RGB")
    HERO.mkdir(parents=True, exist_ok=True)
    for width in (1200, 1800, 2400):
        height = round(source.height * width / source.width)
        enlarged = source.resize((width, height), Image.Resampling.LANCZOS).filter(
            ImageFilter.UnsharpMask(radius=1.25, percent=72, threshold=2)
        )
        save_webp(enlarged, HERO / f"hero-brand-banner-{width}.webp", 92)
        if width == 2400:
            save_jpeg(enlarged, HERO / "hero-brand-banner-2400.jpg", 92)
        print(f"hero/hero-brand-banner-{width}: {width}x{height}")


def main() -> None:
    STORE.mkdir(parents=True, exist_ok=True)
    COLLECTION.mkdir(parents=True, exist_ok=True)

    extract_logo()

    # Hero: front entrance portrait. 1600 px is the largest web variant.
    make_responsive("storefront-original.jpg", "storefront", [640, 900, 1200, 1600])
    make_responsive("store-wide-original.jpg", "store-wide", [640, 960, 1280])
    # Crop above the tabletop QR stand and below the ceiling; no QR is published.
    make_responsive(
        "gift-market-original.jpg",
        "gift-market",
        [640, 900, 1200],
        crop=(0, 260, 2364, 1590),
    )
    make_responsive("plush-wall-original.jpg", "plush-wall", [640, 900, 1200])
    make_responsive("plush-friends-original.jpg", "plush-friends", [640, 900, 1200])

    # Collection crops keep the focus on real merchandise; no generated products.
    make_crop(
        "plush-friends-original.jpg",
        (800, 540, 2250, 1000),
        "plush-pals",
    )
    make_crop(
        "gift-market-original.jpg",
        (900, 595, 1650, 1010),
        "figures",
    )
    make_crop(
        "gift-market-original.jpg",
        (930, 1030, 1830, 1580),
        "fun-toys",
    )
    make_crop(
        "gift-market-original.jpg",
        (0, 260, 2364, 1590),
        "gifts",
        width=1200,
    )
    make_contact_cards()
    make_hero_banner()

    # Christmas 2026 storefront activity photo, published at the client's request.
    make_responsive(
        "christmas-activity-original.jpg",
        "christmas-activity",
        [640, 900, 1200, 1600],
        quality=84,
        out_dir=NEWS,
    )

    print("Done. Originals were not modified.")


if __name__ == "__main__":
    main()
