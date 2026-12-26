"""Draws the site's lockup: the crown in its square with the name and the subtitle beside it.

The name and the subtitle form a block: both have the same width, and the block has the height of the
square, from the top of the letters to the lowest descender. Only the accent of the name rises above it,
so the lockup has almost the same size in both languages. The letters are DM Sans turned into outlines,
so the lockup never depends on a font being loaded.

    pip install fonttools brotli uharfbuzz potracer pillow numpy
    python3 scripts/assets/brand_lockup.py

Writes public/brand/lockup-<language>-<theme>.svg. The header takes its shapes from the light ones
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
from fontTools.ttLib import TTFont
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
FONT = "src/styles/fonts/dm-sans-latin-{}-normal.woff2"
SIDE = 100       # the square
AIR = 16         # above and below, in the files: the accent needs it
SPACE = 24       # between the square and the letters
GAP = 0.27       # between the baseline of the name and the top of the subtitle, in ems of the name
TITLE, SUBTITLE = (700, -0.022), (400, 0.0)  # weight and tracking, in ems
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


def lockup(text):
    title, subtitle = Line(text[0], *TITLE), Line(text[1], *SUBTITLE)
    ratio = title.width / subtitle.width
    top = Line(unaccented(text[0]), *TITLE).top
    size = SIDE / (top + GAP + ratio * (subtitle.top - subtitle.bottom))
    x = SIDE + SPACE
    return {
        "width": round(x + size * title.width, 2),
        "title": title.path(size, x, size * top),
        "subtitle": subtitle.path(size * ratio, x, SIDE + size * ratio * subtitle.bottom),
    }


def main():
    mark = crown()
    for locale, text in TEXT.items():
        shape = lockup(text)
        for theme, (square, figure, ink, muted) in THEMES.items():
            (ROOT / f"public/brand/lockup-{locale}-{theme}.svg").write_text(
                f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 {-AIR} {shape["width"]} {SIDE + 2 * AIR}"><title>{text[0]}</title>'
                f'<g id="mark"><path fill="{square}" d="M0 0h{SIDE}v{SIDE}H0z"/><path fill="{figure}" d="{mark}"/></g>'
                f'<g fill="{ink}"><path id="name" d="{shape["title"]}"/></g>'
                f'<g fill="{muted}"><path id="subtitle" d="{shape["subtitle"]}"/></g></svg>\n')
        print(locale, shape["width"])


if __name__ == "__main__":
    main()
