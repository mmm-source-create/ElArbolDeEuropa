"""Draws the site's lockup: the crown in its square with the name and the subtitle beside it.

The name and the subtitle form a block: both have the same width. In the lockup the block is centred on the
square and a little lower than it, so the name does not weigh more than the crown; the accent of the name
stays inside the square too. In the card for shared links the block has the height of the square. The letters are DM Sans turned into outlines,
so the lockup never depends on a font being loaded.

    pip install fonttools brotli uharfbuzz potracer pillow numpy
    python3 scripts/assets/brand_lockup.py

Writes public/brand/lockup-<language>-<theme>.svg and the drawing of the card for shared links,
scripts/assets/tarjeta-<language>.svg, which og-card.mjs turns into an image. The header takes its shapes from the light ones
(SiteLogo.jsx), so its widths there must match the ones printed here.
"""
import io
import unicodedata
from pathlib import Path

import numpy as np
import potrace
import uharfbuzz as hb
from fontTools.misc.transform import Transform
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.svgLib.path import parse_path
from fontTools.ttLib import TTFont
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
FONT = "src/styles/fonts/dm-sans-latin-{}-normal.woff2"
SIDE = 100       # the square
AIR = 16         # above and below, in the files: the accent needs it
SPACE = 24       # between the square and the letters
SUBTITLE = (400, 0.0)  # weight and tracking, in ems
# The style of the name, the space between its baseline and the top of the subtitle (in ems of the name)
# and the height of the block, for the lockup and for the card.
LOCKUP = {"title": (600, 0.0), "gap": 0.36, "height": 82}
CARD_LETTERS = {"title": (700, -0.022), "gap": 0.27, "height": SIDE}
INSET = {"es": 0, "en": 7}  # of the subtitle: under the arm of the T, the H looks too far to the left
# In the card the crown has no square and stands beside the letters. Its base weighs more than its points,
# so it is centred a little higher than they are.
CARD, CARD_SCALE = (1200, 630), 1.31  # the card, and the size of the lockup in it
CROWN_HEIGHT, CROWN_BASE, CROWN_SPACE = 104, 88, 28
TEXT = {
    "es": ("El Árbol de Europa", "Atlas genealógico e histórico"),
    "en": ("The Tree of Europe", "Historical and genealogical atlas"),
}
WINE, CREAM = "#7a2e2e", "#ffefce"
THEMES = {  # square, crown, name and subtitle on a cream and on a dark background
    "claro": (WINE, CREAM, "#25251e", "#655d50"),
    "oscuro": (WINE, CREAM, "#fffaec", "#d0c4ae"),
}


class Line:
    """A line of text as outlines, with the kerning of the font, measured in ems."""

    def __init__(self, text, weight, tracking):
        font = TTFont(ROOT / FONT.format(weight))
        font.flavor = None
        data = io.BytesIO()
        font.save(data)
        shaper = hb.Font(hb.Face(data.getvalue()))
        run = hb.Buffer()
        run.add_str(text)
        run.guess_segment_properties()
        hb.shape(shaper, run)
        self.em, self.glyphs, names, x = font["head"].unitsPerEm, font.getGlyphSet(), font.getGlyphOrder(), 0
        self.placed = []
        for info, position in zip(run.glyph_infos, run.glyph_positions):
            self.placed.append((names[info.codepoint], x + position.x_offset))
            x += position.x_advance + tracking * self.em
        bounds = BoundsPen(self.glyphs)
        self.draw(bounds, Transform())
        self.left, self.bottom, self.right, self.top = (value / self.em for value in bounds.bounds)
        self.width = self.right - self.left

    def draw(self, pen, transform):
        for name, x in self.placed:
            self.glyphs[name].draw(TransformPen(pen, transform.translate(x, 0)))

    def path(self, size, x, baseline):
        pen = SVGPathPen(self.glyphs, ntos=lambda value: f"{value:.2f}".rstrip("0").rstrip("."))
        self.draw(pen, Transform(size / self.em, 0, 0, -size / self.em, x - self.left * size, baseline))
        return pen.getCommands()


def crown():
    """The outline of the crown in public/EADE.png."""
    image = np.asarray(Image.open(ROOT / "public/EADE.png").convert("L"))
    scale = SIDE / image.shape[0]
    point = lambda p: f"{p.x * scale:.2f} {p.y * scale:.2f}"
    path = []
    for curve in potrace.Bitmap(image < 150).trace(turdsize=400, alphamax=1, opttolerance=1):
        path.append("M" + point(curve.start_point))
        for part in curve.segments:
            path.append("L" + point(part.c) + "L" + point(part.end_point) if part.is_corner
                        else "C" + " ".join(map(point, (part.c1, part.c2, part.end_point))))
        path.append("Z")
    return "".join(path)


def unaccented(text):
    return "".join(letter for letter in unicodedata.normalize("NFD", text) if not unicodedata.combining(letter))


def lockup(locale, style):
    title, subtitle = (Line(line, *letters) for line, letters in zip(TEXT[locale], (style["title"], SUBTITLE)))
    height, start = style["height"], (SIDE - style["height"]) / 2
    inset, top = INSET[locale] * height / SIDE, Line(unaccented(TEXT[locale][0]), *style["title"]).top
    slope = (subtitle.top - subtitle.bottom) / subtitle.width
    size = (height + inset * slope) / (top + style["gap"] + title.width * slope)
    small = (size * title.width - inset) / subtitle.width
    x = SIDE + SPACE
    return {
        "width": round(x + size * title.width, 2),
        "title": title.path(size, x, start + size * top),
        "subtitle": subtitle.path(small, x + inset, start + height + small * subtitle.bottom),
        "baseline": start + height + small * subtitle.bottom,
    }


def card(shape, mark):
    """The lockup alone on wine, without the square, centred between the capitals and the last baseline."""
    pen = BoundsPen(None)
    parse_path(mark, pen)
    left, top, right, bottom = pen.bounds
    zoom = CROWN_HEIGHT / (bottom - top)
    letters = zoom * (right - left) + CROWN_SPACE - SIDE - SPACE
    x, y = (CARD[0] - CARD_SCALE * (letters + shape["width"])) / 2, (CARD[1] - CARD_SCALE * shape["baseline"]) / 2
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {CARD[0]} {CARD[1]}"><path fill="{WINE}" d="M0 0h{CARD[0]}v{CARD[1]}H0z"/>'
            f'<g fill="{CREAM}" transform="translate({x:.2f} {y:.2f}) scale({CARD_SCALE})">'
            f'<path transform="translate(0 {CROWN_BASE}) scale({zoom:.4f}) translate({-left:.2f} {-bottom:.2f})" d="{mark}"/>'
            f'<g transform="translate({letters:.2f} 0)"><path fill="{THEMES["oscuro"][2]}" d="{shape["title"]}"/><path d="{shape["subtitle"]}"/></g></g></svg>\n')


def main():
    mark = crown()
    for locale, text in TEXT.items():
        shape = lockup(locale, LOCKUP)
        for theme, (square, figure, ink, muted) in THEMES.items():
            (ROOT / f"public/brand/lockup-{locale}-{theme}.svg").write_text(
                f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 {-AIR} {shape["width"]} {SIDE + 2 * AIR}"><title>{text[0]}</title>'
                f'<g id="mark"><path fill="{square}" d="M0 0h{SIDE}v{SIDE}H0z"/><path fill="{figure}" d="{mark}"/></g>'
                f'<g fill="{ink}"><path id="name" d="{shape["title"]}"/></g>'
                f'<g fill="{muted}"><path id="subtitle" d="{shape["subtitle"]}"/></g></svg>\n')
        (ROOT / f"scripts/assets/tarjeta-{locale}.svg").write_text(card(lockup(locale, CARD_LETTERS), mark))
        print(locale, shape["width"])


if __name__ == "__main__":
    main()
