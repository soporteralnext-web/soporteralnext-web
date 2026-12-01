"""Genera la imagen Open Graph y los iconos PNG del sitio.

Uso (requiere Pillow):
    python scripts/generate-og.py

Los archivos resultantes se guardan en public/ y public/icons/.
Este script es opcional para el build; los assets ya están versionados.
"""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"

INK = (4, 7, 13)
CLOUD = (233, 240, 251)
MIST = (157, 176, 207)
AQUA = (45, 212, 238)
AQUA_LIGHT = (124, 232, 255)
AZURE = (59, 130, 246)

BOLD = "C:/Windows/Fonts/segoeuib.ttf"
SEMIBOLD = "C:/Windows/Fonts/seguisb.ttf"
REGULAR = "C:/Windows/Fonts/segoeui.ttf"
MONO = "C:/Windows/Fonts/consola.ttf"


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def horizontal_gradient(width: int, height: int, left: tuple[int, int, int], right: tuple[int, int, int]) -> Image.Image:
    gradient = Image.new("RGB", (width, height))
    draw = ImageDraw.Draw(gradient)
    for x in range(width):
        ratio = x / max(width - 1, 1)
        color = tuple(round(left[i] + (right[i] - left[i]) * ratio) for i in range(3))
        draw.line([(x, 0), (x, height)], fill=color)
    return gradient


def glow(image: Image.Image, center: tuple[int, int], radius: int, color: tuple[int, int, int], alpha: int) -> None:
    layer = Image.new("RGBA", image.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    draw.ellipse(
        [center[0] - radius, center[1] - radius, center[0] + radius, center[1] + radius],
        fill=(*color, alpha),
    )
    layer = layer.filter(ImageFilter.GaussianBlur(radius // 2))
    image.alpha_composite(layer)


def draw_grid(image: Image.Image, step: int = 52, alpha: int = 16) -> None:
    layer = Image.new("RGBA", image.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    for x in range(0, image.width, step):
        draw.line([(x, 0), (x, image.height)], fill=(157, 176, 207, alpha), width=1)
    for y in range(0, image.height, step):
        draw.line([(0, y), (image.width, y)], fill=(157, 176, 207, alpha), width=1)
    image.alpha_composite(layer)


def gradient_text(base: Image.Image, text: str, position: tuple[int, int], fnt: ImageFont.FreeTypeFont, left: tuple[int, int, int], right: tuple[int, int, int]) -> None:
    mask = Image.new("L", base.size, 0)
    ImageDraw.Draw(mask).text(position, text, font=fnt, fill=255)
    gradient = horizontal_gradient(base.width, base.height, left, right).convert("RGBA")
    layer = Image.composite(gradient, Image.new("RGBA", base.size, (0, 0, 0, 0)), mask)
    base.alpha_composite(layer)


def build_og() -> None:
    width, height = 1200, 630
    image = Image.new("RGBA", (width, height), (*INK, 255))

    draw_grid(image, alpha=11)
    glow(image, (1000, 40), 520, AQUA, 46)
    glow(image, (1110, 520), 420, AZURE, 38)
    glow(image, (140, 560), 380, AQUA, 18)

    draw = ImageDraw.Draw(image)

    # Marca
    mark_x, mark_y, mark_size = 80, 74, 76
    draw.rounded_rectangle(
        [mark_x, mark_y, mark_x + mark_size, mark_y + mark_size],
        radius=18,
        fill=(10, 18, 32, 255),
        outline=(45, 212, 238, 110),
        width=2,
    )
    code_font = font(MONO, 34)
    code_text = "</>"
    code_w = draw.textlength(code_text, font=code_font)
    draw.text(
        (mark_x + (mark_size - code_w) / 2, mark_y + 17),
        code_text,
        font=code_font,
        fill=AQUA_LIGHT,
    )

    draw.text((mark_x + mark_size + 18, mark_y + 2), "ralnext", font=font(BOLD, 40), fill=CLOUD)
    draw.text(
        (mark_x + mark_size + 20, mark_y + 52),
        "software</>leon",
        font=font(MONO, 17),
        fill=MIST,
    )

    # Titular
    draw.text((78, 244), "Software a medida,", font=font(BOLD, 64), fill=CLOUD)
    gradient_text(image, "soporte TI y CCTV.", (78, 318), font(BOLD, 64), AQUA_LIGHT, AZURE)

    draw.text(
        (80, 414),
        "Desarrollo web · Soporte técnico · Seguridad electrónica CCTV",
        font=font(REGULAR, 24),
        fill=MIST,
    )

    # Línea inferior
    draw.line([(80, 520), (1120, 520)], fill=(27, 42, 67, 255), width=1)
    draw.ellipse([80, 548, 90, 558], fill=AQUA)
    draw.text(
        (104, 542),
        "Charallave · Valles del Tuy · Miranda, Venezuela",
        font=font(REGULAR, 21),
        fill=MIST,
    )
    domain = "ralnext.pages.dev"
    domain_w = draw.textlength(domain, font=font(MONO, 19))
    draw.text((1120 - domain_w, 544), domain, font=font(MONO, 19), fill=(197, 211, 233))

    image.convert("RGB").save(PUBLIC / "og.png", optimize=True)
    print("public/og.png")


def code_mark_mask(size: int) -> Image.Image:
    """Mismo glifo `</>` que src/app/icon.svg, dibujado sobre una máscara."""
    scale = size / 64
    mask = Image.new("L", (size, size), 0)
    draw = ImageDraw.Draw(mask)
    stroke = max(2, round(4.2 * scale))

    def point(x: float, y: float) -> tuple[float, float]:
        return (x * scale, y * scale)

    left = [point(24, 22), point(14, 32), point(24, 42)]
    right = [point(40, 22), point(50, 32), point(40, 42)]
    slash = [point(35, 17.5), point(29, 46.5)]

    draw.line(left, fill=255, width=stroke, joint="curve")
    draw.line(right, fill=255, width=stroke, joint="curve")
    draw.line(slash, fill=255, width=stroke)

    radius = stroke / 2
    for x, y in [*left, *right, *slash]:
        draw.ellipse([x - radius, y - radius, x + radius, y + radius], fill=255)
    return mask


def build_icon(size: int) -> Image.Image:
    image = Image.new("RGBA", (size, size), (*INK, 255))
    radius = round(size * 0.235)
    draw = ImageDraw.Draw(image)
    draw.rounded_rectangle(
        [0, 0, size - 1, size - 1],
        radius=radius,
        outline=(45, 212, 238, 110),
        width=max(1, round(size * 0.014)),
    )

    mark = code_mark_mask(size)
    gradient = horizontal_gradient(size, size, AQUA_LIGHT, AZURE).convert("RGBA")
    image.alpha_composite(Image.composite(gradient, Image.new("RGBA", (size, size), (0, 0, 0, 0)), mark))
    return image


def build_icons() -> None:
    out = PUBLIC / "icons"
    out.mkdir(parents=True, exist_ok=True)
    master = build_icon(1024)
    for size in (192, 512):
        master.resize((size, size), Image.Resampling.LANCZOS).save(
            out / f"icon-{size}.png", optimize=True
        )
        print(f"public/icons/icon-{size}.png")


if __name__ == "__main__":
    PUBLIC.mkdir(parents=True, exist_ok=True)
    build_og()
    build_icons()
