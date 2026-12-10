#!/usr/bin/env python3
"""
Deterministischer Karten- & Bild-Generator für:
  baalphemor-gaming.de/hoerbuecher/warcraft/
1. Exportiert proportionsgetreue (1:1 Aspect-Ratio, 0 % Stauchung) 16:9-Panel-Bilder
   sowie die 5 quadratischen Heldenporträts nach assets/warcraft/.
2. Rendert die spoilerfreie, mitwachsende Relief-Karte im Stil der Auritan-Kappland-Karte:
   assets/warcraft/elwynn_etappe1_goldhain_nordhain.jpg (Etappe 1: Goldhain -> Handelsweg -> Nordhain).
"""

from pathlib import Path
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "assets" / "warcraft"
YT_AGC = Path(r"H:\Youtube-Automation\assets")


def load_font(size: int, bold: bool = True) -> ImageFont.FreeTypeFont:
    candidates = (
        [
            r"C:\Windows\Fonts\segoeuib.ttf",
            r"C:\Windows\Fonts\arialbd.ttf",
            r"C:\Windows\Fonts\calibrib.ttf",
        ]
        if bold
        else [
            r"C:\Windows\Fonts\segoeui.ttf",
            r"C:\Windows\Fonts\arial.ttf",
            r"C:\Windows\Fonts\calibri.ttf",
        ]
    )
    for c in candidates:
        if Path(c).exists():
            return ImageFont.truetype(c, size=size)
    return ImageFont.load_default()


def catmull_rom_spline(pts: list[tuple[float, float]], samples_per_seg: int = 24) -> list[tuple[float, float]]:
    if len(pts) < 2:
        return pts
    ext = [pts[0]] + pts + [pts[-1]]
    out: list[tuple[float, float]] = []
    for i in range(1, len(ext) - 2):
        p0, p1, p2, p3 = ext[i - 1], ext[i], ext[i + 1], ext[i + 2]
        for s in range(samples_per_seg):
            t = s / float(samples_per_seg)
            t2 = t * t
            t3 = t2 * t
            x = 0.5 * (
                (2.0 * p1[0])
                + (-p0[0] + p2[0]) * t
                + (2.0 * p0[0] - 5.0 * p1[0] + 4.0 * p2[0] - p3[0]) * t2
                + (-p0[0] + 3.0 * p1[0] - 3.0 * p2[0] + p3[0]) * t3
            )
            y = 0.5 * (
                (2.0 * p1[1])
                + (-p0[1] + p2[1]) * t
                + (2.0 * p0[1] - 5.0 * p1[1] + 4.0 * p2[1] - p3[1]) * t2
                + (-p0[1] + 3.0 * p1[1] - 3.0 * p2[1] + p3[1]) * t3
            )
            out.append((x, y))
    out.append(pts[-1])
    return out


def export_artwork_assets() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    panels_16x9 = {
        "panel_fuenf_vom_handelsweg.jpg": YT_AGC / "agc" / "AGC_ROMAN_S01E01" / "elwynn_s01e01_thumb_clean_16x9.jpg",
        "panel_wendepunkte_medivh_thrall.jpg": YT_AGC / "agc" / "AGC_HIST_W01_MEDIVH_THRALL" / "medivh_w01_thumb_clean_16x9.jpg",
    }
    for out_name, src_path in panels_16x9.items():
        with Image.open(src_path) as im:
            rgb = im.convert("RGB")
            fitted = ImageOps.fit(rgb, (1280, 720), method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))
            fitted.save(OUT_DIR / out_name, format="JPEG", quality=86, optimize=True, progressive=True)
            print(f"[OK] 16:9 Panel exportiert: {out_name}")

    anchors_dir = YT_AGC / "branding" / "agc_character_anchors"
    portraits_1x1 = {
        "hero_01_aldric.jpg": anchors_dir / "agc_hero_aldric_paladin_1024.jpg",
        "hero_02_elena.jpg": anchors_dir / "agc_hero_elena_priestess_1024.jpg",
        "hero_03_steinauge.jpg": anchors_dir / "agc_hero_thorek_steinauge_1024.jpg",
        "hero_04_gerrit.jpg": anchors_dir / "agc_hero_vaelen_rogue_1024.jpg",
        "hero_05_mira.jpg": anchors_dir / "agc_hero_mira_mage_1024.jpg",
    }
    for out_name, src_path in portraits_1x1.items():
        with Image.open(src_path) as im:
            rgb = im.convert("RGB")
            fitted = ImageOps.fit(rgb, (480, 480), method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))
            fitted.save(OUT_DIR / out_name, format="JPEG", quality=85, optimize=True, progressive=True)
            print(f"[OK] 1:1 Porträt exportiert: {out_name}")


def fbm_noise(h: int, w: int, seed: int = 42) -> np.ndarray:
    rng = np.random.default_rng(seed)
    acc = np.zeros((h, w), dtype=np.float32)
    amp = 1.0
    total_amp = 0.0
    for gh, gw in [(6, 10), (12, 20), (24, 40), (48, 80), (96, 160), (192, 320), (384, 640)]:
        grid = rng.standard_normal((gh, gw)).astype(np.float32)
        im = Image.fromarray(grid).resize((w, h), resample=Image.Resampling.BICUBIC)
        acc += np.asarray(im, dtype=np.float32) * amp
        total_amp += amp
        amp *= 0.54
    acc /= max(total_amp, 1e-6)
    acc = (acc - acc.min()) / max(acc.max() - acc.min(), 1e-6)
    return acc


def ridged_noise(h: int, w: int, seed: int = 108) -> np.ndarray:
    n1 = fbm_noise(h, w, seed=seed)
    n2 = fbm_noise(h, w, seed=seed + 37)
    r1 = 1.0 - np.abs(2.0 * n1 - 1.0)
    r2 = 1.0 - np.abs(2.0 * n2 - 1.0)
    combined = 0.65 * (r1 ** 1.85) + 0.35 * (r2 ** 2.1)
    return (combined - combined.min()) / max(combined.max() - combined.min(), 1e-6)


def dist_to_polyline(xx: np.ndarray, yy: np.ndarray, pts: list[tuple[float, float]]) -> np.ndarray:
    dmin = np.full_like(xx, 1e9, dtype=np.float32)
    for i in range(len(pts) - 1):
        ax, ay = pts[i]
        bx, by = pts[i + 1]
        vx, vy = bx - ax, by - ay
        denom = vx * vx + vy * vy + 1e-8
        t = np.clip(((xx - ax) * vx + (yy - ay) * vy) / denom, 0.0, 1.0)
        px = ax + t * vx
        py = ay + t * vy
        d = np.hypot(xx - px, yy - py)
        dmin = np.minimum(dmin, d)
    return dmin


def draw_outlined_text(
    draw: ImageDraw.ImageDraw,
    pos: tuple[float, float],
    text: str,
    font: ImageFont.FreeTypeFont,
    fill: tuple[int, int, int] = (255, 255, 255),
    stroke_fill: tuple[int, int, int] = (18, 22, 16),
    stroke_width: int = 3,
    anchor: str = "la",
) -> None:
    draw.text(
        pos,
        text,
        font=font,
        fill=fill,
        stroke_width=stroke_width,
        stroke_fill=stroke_fill,
        anchor=anchor,
    )


def build_elwynn_stage1_map() -> None:
    W, H = 1600, 960
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    nx = xx / W
    ny = yy / H

    base_fbm = fbm_noise(H, W, seed=20261210)
    warp_x = (fbm_noise(H, W, seed=3101) - 0.5) * 42.0
    warp_y = (fbm_noise(H, W, seed=3102) - 0.5) * 42.0
    ridge_tex = ridged_noise(H, W, seed=7741)
    canopy_micro = fbm_noise(H, W, seed=9913)

    # Organisch verworfene Koordinaten gegen künstlich glatte „Donut“-Wälle
    wxx = xx + warp_x
    wyy = yy + warp_y

    # Grundrelief: Sanft hügeliger Wald von Elwynn
    dem = 0.20 + 0.17 * base_fbm + 0.05 * canopy_micro

    # Natürliche Gebirgskette um das Klostertal von Nordhain (organisch verzweigt)
    ring_ctrl = [
        (0.30 * W, 0.44 * H),
        (0.35 * W, 0.36 * H),
        (0.35 * W, 0.22 * H),
        (0.45 * W, 0.14 * H),
        (0.58 * W, 0.14 * H),
        (0.69 * W, 0.24 * H),
        (0.70 * W, 0.39 * H),
        (0.65 * W, 0.45 * H),
    ]
    d_ring = dist_to_polyline(wxx, wyy, catmull_rom_spline(ring_ctrl, 10))
    north_wall = np.exp(-((d_ring / 58.0) ** 1.75)) * (0.34 + 0.58 * ridge_tex)

    # Nördliches Hochgebirge hinter dem Kamm
    far_north_ridge = (np.clip((0.17 - (wyy / H)) / 0.17, 0.0, 1.0) ** 1.35) * (0.32 + 0.52 * ridge_tex)

    # Zwei Durchlässe durch den Gebirgsring:
    # (a) Südlicher Wachtor-Pass für die Straße Goldhain <-> Nordhain
    pass_road = dist_to_polyline(xx, yy, [(0.495 * W, 0.55 * H), (0.504 * W, 0.44 * H), (0.514 * W, 0.32 * H)])
    # (b) Südöstliche Bach-Schlucht für den Nordhain-Bach (damit kein Fluss „bergauf“ über den Kamm läuft!)
    stream_ctrl = [
        (0.555 * W, 0.225 * H),
        (0.578 * W, 0.295 * H),
        (0.602 * W, 0.380 * H),
        (0.612 * W, 0.465 * H),
        (0.638 * W, 0.560 * H),
        (0.665 * W, 0.665 * H),
        (0.682 * W, 0.775 * H),
        (0.705 * W, 0.892 * H),
    ]
    stream_spline = catmull_rom_spline(stream_ctrl, 16)
    d_river = dist_to_polyline(xx, yy, stream_spline)

    pass_carve = (1.0 - 0.86 * np.exp(-((pass_road / 30.0) ** 2))) * (1.0 - 0.88 * np.exp(-((d_river / 28.0) ** 2)))
    north_wall *= pass_carve

    # Geschützter grüner Talboden im Klostertal
    valley_mask = np.exp(-(((nx - 0.52) / 0.12) ** 2 + ((ny - 0.31) / 0.10) ** 2))

    # Sanfte Ausläufer im Osten und Nordwesten
    east_hills = np.exp(-((((wxx / W) - 0.86) / 0.16) ** 2 + (((wyy / H) - 0.44) / 0.26) ** 2)) * (0.16 + 0.24 * ridge_tex)
    west_hills = np.exp(-((((wxx / W) - 0.15) / 0.16) ** 2 + (((wyy / H) - 0.30) / 0.24) ** 2)) * (0.18 + 0.22 * ridge_tex)

    dem = dem * (1.0 - 0.26 * valley_mask) + north_wall + far_north_ridge + east_hills + west_hills

    # Südlicher Grenzfluss (mäandernde Kurve, in die der Nordhain-Bach bei (0.705, 0.892) sauber mündet!)
    south_ctrl = [
        (0.00 * W, 0.945 * H),
        (0.16 * W, 0.915 * H),
        (0.34 * W, 0.935 * H),
        (0.53 * W, 0.905 * H),
        (0.705 * W, 0.892 * H),
        (0.86 * W, 0.918 * H),
        (1.00 * W, 0.902 * H),
    ]
    south_spline = catmull_rom_spline(south_ctrl, 18)
    d_south_river = dist_to_polyline(xx, yy, south_spline)

    dem -= 0.065 * np.exp(-((d_river / 22.0) ** 2))
    dem -= 0.085 * np.exp(-((d_south_river / 30.0) ** 2))
    dem = np.clip(dem, 0.05, 1.35)

    # Avesmaps / GIS Hillshade (Sonne aus Nordwest 315°, Höhe 43°)
    dz_dy, dz_dx = np.gradient(dem * 140.0)
    azimuth = math.radians(315.0)
    altitude = math.radians(43.0)
    slope = np.pi / 2.0 - np.arctan(np.hypot(dz_dx, dz_dy))
    aspect = np.arctan2(-dz_dx, dz_dy)
    shade = np.sin(altitude) * np.sin(slope) + np.cos(altitude) * np.cos(slope) * np.cos(azimuth - aspect)
    shade = np.clip(shade, 0.0, 1.0)

    # Höhen-Farbskala bis über das Maximum hinaus (1.45), damit keine flachen Clamping-Flecken entstehen!
    stops_h = np.array([0.06, 0.22, 0.38, 0.54, 0.72, 0.96, 1.42], dtype=np.float32)
    stops_rgb = np.array(
        [
            [66, 92, 44],     # Flussaue / tiefer Wald
            [92, 119, 55],    # Wald von Elwynn
            [116, 141, 68],   # Offene Lichtungen & Talwiesen
            [134, 146, 82],   # Obere Hügelflanken
            [132, 123, 95],   # Felsflanke
            [154, 144, 119],  # Hochgrat-Gestein
            [192, 184, 165],  # Höchste Felsspitzen
        ],
        dtype=np.float32,
    )

    rgb = np.zeros((H, W, 3), dtype=np.float32)
    for c in range(3):
        rgb[:, :, c] = np.interp(dem, stops_h, stops_rgb[:, c])

    # Feine Wald- & Fels-Mikrotextur auf allen Höhenlagen
    forest_weight = np.clip((0.60 - dem) / 0.36, 0.0, 1.0)
    rock_weight = 1.0 - forest_weight
    rgb[:, :, 0] += (canopy_micro - 0.5) * (13.0 * forest_weight + 16.0 * rock_weight)
    rgb[:, :, 1] += (canopy_micro - 0.5) * (17.0 * forest_weight + 15.0 * rock_weight)
    rgb[:, :, 2] += (canopy_micro - 0.5) * (8.0 * forest_weight + 13.0 * rock_weight)

    light_factor = 0.50 + 0.78 * (shade ** 0.90)
    rgb *= light_factor[:, :, None]

    # Organisch breiter werdender Nordhain-Bach + südlicher Fluss
    stream_progress = np.clip((ny - 0.22) / 0.68, 0.15, 1.0)
    stream_half_w = 1.4 + 2.5 * stream_progress
    water_color = np.array([29, 96, 148], dtype=np.float32)
    bank_color = np.array([56, 84, 58], dtype=np.float32)

    stream_alpha = np.clip((stream_half_w - d_river) / 1.5, 0.0, 1.0) * np.clip((0.896 - ny) / 0.012, 0.0, 1.0)
    south_alpha = np.clip((7.2 - d_south_river) / 2.2, 0.0, 1.0)
    water_alpha = np.maximum(stream_alpha * 0.90, south_alpha * 0.95)
    bank_alpha = np.maximum(
        np.clip((stream_half_w + 3.0 - d_river) / 3.0, 0.0, 1.0) * np.clip((0.90 - ny) / 0.02, 0.0, 1.0),
        np.clip((11.5 - d_south_river) / 4.0, 0.0, 1.0),
    ) * (1.0 - water_alpha)

    rgb = rgb * (1.0 - bank_alpha[:, :, None] * 0.42) + bank_color * (bank_alpha[:, :, None] * 0.42)
    rgb = rgb * (1.0 - water_alpha[:, :, None]) + water_color * water_alpha[:, :, None]

    # Dezenter Rand-Dunst auf den noch unbereisten Außenrändern
    focus_dx = (nx - 0.51) / 0.35
    focus_dy = (ny - 0.49) / 0.40
    fog = np.clip((np.hypot(focus_dx, focus_dy) - 0.90) / 0.65, 0.0, 1.0) ** 1.35
    mist_tint = np.array([44, 54, 42], dtype=np.float32)
    rgb = rgb * (1.0 - 0.40 * fog[:, :, None]) + mist_tint * (0.40 * fog[:, :, None])

    img = Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8))

    # Vektor-Overlay in 2x Supersampling
    SS = 2
    overlay = Image.new("RGBA", (W * SS, H * SS), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)

    def scale_spline(pts_norm: list[tuple[float, float]]) -> list[tuple[float, float]]:
        raw = [(x * W * SS, y * H * SS) for x, y in pts_norm]
        return catmull_rom_spline(raw, 16)

    # Sanft auslaufende Anschlussstraßen ab Goldhain (ohne Zielnamen -> 0 Spoiler!)
    faint_west = scale_spline([(0.495, 0.695), (0.38, 0.708), (0.25, 0.722), (0.13, 0.728)])
    faint_east = scale_spline([(0.495, 0.695), (0.60, 0.688), (0.72, 0.674), (0.84, 0.668)])
    faint_nw = scale_spline([(0.495, 0.695), (0.43, 0.635), (0.35, 0.560), (0.28, 0.485)])
    for fpts in (faint_west, faint_east, faint_nw):
        od.line(fpts, fill=(24, 28, 20, 150), width=5, joint="curve")
        od.line(fpts, fill=(236, 233, 224, 140), width=2, joint="curve")

    # Aktive Route Etappe 1: Goldhain -> Stammlager am Handelsweg -> Talpass -> Abtei & Weinberge von Nordhain
    active_road = scale_spline(
        [
            (0.495, 0.695),
            (0.500, 0.635),
            (0.505, 0.582),
            (0.501, 0.515),
            (0.504, 0.448),
            (0.510, 0.378),
            (0.512, 0.302),
        ]
    )
    vineyard_spur = scale_spline([(0.510, 0.352), (0.538, 0.344), (0.564, 0.330)])
    camp_spur = scale_spline([(0.505, 0.582), (0.518, 0.580), (0.528, 0.578)])

    for rpts, w_out, w_in in [(vineyard_spur, 8, 4), (camp_spur, 8, 4), (active_road, 12, 6)]:
        od.line(rpts, fill=(22, 26, 18, 235), width=w_out, joint="curve")
        od.line(rpts, fill=(250, 248, 242, 252), width=w_in, joint="curve")

    def draw_pin(nx_p: float, ny_p: float, radius: int, inner_rgba: tuple[int, int, int, int]) -> None:
        cx, cy = nx_p * W * SS, ny_p * H * SS
        r_shadow = radius + 6
        od.ellipse((cx - r_shadow, cy - r_shadow + 3, cx + r_shadow, cy + r_shadow + 3), fill=(0, 0, 0, 125))
        r_outer = radius + 5
        od.ellipse((cx - r_outer, cy - r_outer, cx + r_outer, cy + r_outer), fill=(255, 255, 255, 255))
        od.ellipse((cx - radius, cy - radius, cx + radius, cy + radius), fill=inner_rgba)

    RED_PIN = (206, 38, 38, 255)
    GOLD_PIN = (228, 158, 36, 255)

    draw_pin(0.495, 0.695, 17, RED_PIN)   # Goldhain
    draw_pin(0.528, 0.578, 13, GOLD_PIN)  # Stammlager am Handelsweg
    draw_pin(0.512, 0.300, 17, RED_PIN)   # Abtei von Nordhain
    draw_pin(0.565, 0.328, 13, GOLD_PIN)  # Weinberge von Nordhain

    overlay_small = overlay.resize((W, H), resample=Image.Resampling.LANCZOS)
    img = Image.alpha_composite(img.convert("RGBA"), overlay_small)
    draw = ImageDraw.Draw(img)

    f_region = load_font(30, bold=True)
    f_subregion = load_font(18, bold=True)
    f_major = load_font(24, bold=True)
    f_minor = load_font(19, bold=True)
    f_sub = load_font(15, bold=False)

    draw_outlined_text(draw, (0.31 * W, 0.625 * H), "WALD VON ELWYNN", font=f_region, fill=(248, 248, 244), stroke_width=4, anchor="mm")
    draw_outlined_text(draw, (0.515 * W, 0.222 * H), "KLOSTERTAL VON NORDHAIN", font=f_subregion, fill=(234, 236, 225), stroke_width=3, anchor="mm")

    draw_outlined_text(draw, (0.495 * W, 0.724 * H), "Goldhain", font=f_major, anchor="mt", stroke_width=4)
    draw_outlined_text(draw, (0.495 * W, 0.755 * H), "Gasthaus »Zur Höhle des Löwen«", font=f_sub, fill=(232, 224, 198), anchor="mt", stroke_width=3)

    draw_outlined_text(draw, (0.544 * W, 0.575 * H), "Stammlager am Handelsweg", font=f_minor, fill=(255, 236, 184), anchor="lm", stroke_width=3)
    draw_outlined_text(draw, (0.486 * W, 0.455 * H), "Wachtor & Talpass", font=f_sub, fill=(224, 226, 216), anchor="rm", stroke_width=3)
    draw_outlined_text(draw, (0.494 * W, 0.295 * H), "Abtei von Nordhain", font=f_major, anchor="rm", stroke_width=4)
    draw_outlined_text(draw, (0.581 * W, 0.328 * H), "Weinberge von Nordhain", font=f_minor, fill=(255, 236, 184), anchor="lm", stroke_width=3)

    box_x0, box_y0, box_x1, box_y1 = 26, H - 118, 566, H - 22
    draw.rounded_rectangle((box_x0, box_y0, box_x1, box_y1), radius=12, fill=(14, 16, 14, 232), outline=(215, 212, 200, 140), width=1)
    f_box_title = load_font(19, bold=True)
    f_box_scale = load_font(14, bold=False)
    draw.text((box_x0 + 20, box_y0 + 16), "WALD VON ELWYNN · Etappe 1: Goldhain bis Nordhain", font=f_box_title, fill=(248, 246, 240, 255))
    bar_x, bar_y, seg_w = box_x0 + 20, box_y0 + 52, 130
    draw.rectangle((bar_x, bar_y, bar_x + seg_w, bar_y + 8), fill=(245, 245, 245, 255))
    draw.rectangle((bar_x + seg_w, bar_y, bar_x + 2 * seg_w, bar_y + 8), fill=(206, 38, 38, 255))
    draw.text((bar_x, bar_y + 14), "0", font=f_box_scale, fill=(214, 214, 208, 255))
    draw.text((bar_x + seg_w, bar_y + 14), "5 km (~1 Wegstunde)", font=f_box_scale, fill=(214, 214, 208, 255), anchor="ma")
    draw.text((bar_x + 2 * seg_w, bar_y + 14), "10 km", font=f_box_scale, fill=(214, 214, 208, 255), anchor="ra")

    out_map = OUT_DIR / "elwynn_etappe1_goldhain_nordhain.jpg"
    img.convert("RGB").save(out_map, format="JPEG", quality=90, optimize=True, progressive=True)
    print(f"[OK] Relief-Karte Etappe 1 gerendert: {out_map}")


if __name__ == "__main__":
    export_artwork_assets()
    build_elwynn_stage1_map()
