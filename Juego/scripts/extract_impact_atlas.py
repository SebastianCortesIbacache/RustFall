#!/usr/bin/env python3
"""
Extracts clean RGBA decal and FX particle sprite atlases from the uploaded
RustFall impact & explosion texture sheet:
  - assets/textures/decal_scorch_atlas.png  (8x3 grid, 1024x384 RGBA)
  - assets/textures/decal_bullet_atlas.png  (8x3 grid, 1024x384 RGBA)
  - assets/textures/fx_particles_atlas.png  (5x3 grid, 800x480 RGBA)
"""

from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

SRC = Path("/uploads/72b4f5c7-1e87-4906-983e-87671b2e3d0c/Sci-fi_texture_sheet_for_game_64abb876.jpg")
OUT_DIR = Path("assets/textures")
OUT_DIR.mkdir(parents=True, exist_ok=True)

SCORCH_COLS = [(94, 241), (248, 395), (402, 549), (556, 703), (710, 857), (864, 1011), (1018, 1165), (1172, 1319)]
SCORCH_ROWS = [(392, 543), (549, 699), (706, 853)]

BULLET_COLS = [(1401, 1548), (1554, 1700), (1707, 1854), (1860, 2008), (2014, 2161), (2167, 2314), (2320, 2467), (2474, 2620)]
BULLET_ROWS = [(392, 544), (549, 700), (706, 853)]

# 5x3 FX cells inside inner panel x=[86..876], y=[975..1449]
FX_COLS = [(86, 242), (244, 400), (402, 558), (560, 718), (718, 876)]
FX_ROWS = [(975, 1135), (1136, 1291), (1292, 1449)]


def smoothstep(edge0: float, edge1: float, x: np.ndarray) -> np.ndarray:
    t = np.clip((x - edge0) / (edge1 - edge0), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def make_radial_grid(h: int, w: int) -> np.ndarray:
    yy, xx = np.mgrid[0:h, 0:w]
    nx = (xx - (w - 1) * 0.5) / (w * 0.5)
    ny = (yy - (h - 1) * 0.5) / (h * 0.5)
    return np.sqrt(nx * nx + ny * ny)


def extract_scorch_cell(cell_rgb: np.ndarray, out_size: int = 128) -> Image.Image:
    # Crop 5px inset to avoid tile border seams
    crop = cell_rgb[5:-5, 5:-5].astype(np.float32)
    h, w, _ = crop.shape
    r = make_radial_grid(h, w)

    # Estimate flat plate color from outer ring (0.72 < r < 0.94)
    ring_mask = (r > 0.72) & (r < 0.94)
    plate_rgb = np.median(crop[ring_mask], axis=0)
    plate_luma = float(np.dot(plate_rgb, [0.299, 0.587, 0.114]))

    luma = crop[:, :, 0] * 0.299 + crop[:, :, 1] * 0.587 + crop[:, :, 2] * 0.114
    # Darkness relative to plate (soot / char / crater)
    darkness = np.clip((plate_luma - luma) / max(plate_luma * 0.72, 24.0), 0.0, 1.0)
    # Warm ember/glow pixels (high R relative to B)
    warmth = np.clip((crop[:, :, 0] - crop[:, :, 2] - 28.0) / 110.0, 0.0, 1.0) * smoothstep(75.0, 155.0, crop[:, :, 0])
    # Color deviation from plate
    color_diff = np.linalg.norm(crop - plate_rgb[None, None, :], axis=2) / 72.0

    signal = np.maximum(darkness * 1.35, np.maximum(warmth * 1.45, np.clip(color_diff - 0.18, 0.0, 1.0) * 0.9))
    signal = ndimage.gaussian_filter(signal, sigma=1.1)

    # Core preservation + smooth radial falloff to zero well inside square border
    radial_fade = 1.0 - smoothstep(0.56, 0.92, r)
    core_boost = (1.0 - smoothstep(0.18, 0.52, r)) * 0.45
    alpha = np.clip((signal + core_boost) * radial_fade * 1.25, 0.0, 1.0)

    # Strict edge zeroing so bilinear filtering never bleeds across atlas cells
    edge_mask = np.ones((h, w), dtype=np.float32)
    edge_mask[:3, :] = 0
    edge_mask[-3:, :] = 0
    edge_mask[:, :3] = 0
    edge_mask[:, -3:] = 0
    alpha = ndimage.gaussian_filter(alpha * edge_mask, sigma=0.7)
    alpha[r > 0.96] = 0.0

    rgba = np.zeros((h, w, 4), dtype=np.uint8)
    rgba[:, :, :3] = np.clip(crop, 0, 255).astype(np.uint8)
    rgba[:, :, 3] = np.clip(alpha * 255.0, 0, 255).astype(np.uint8)
    return Image.fromarray(rgba, mode="RGBA").resize((out_size, out_size), Image.Resampling.LANCZOS)


def extract_bullet_cell(cell_rgb: np.ndarray, out_size: int = 128) -> Image.Image:
    # Crop 6px inset to remove cell border
    crop = cell_rgb[6:-6, 6:-6].astype(np.float32)
    h, w, _ = crop.shape
    r = make_radial_grid(h, w)

    # Sample mid-outer ring (0.58 < r < 0.76) to estimate plate tone while avoiding corner rivets
    ring_mask = (r > 0.58) & (r < 0.76)
    plate_rgb = np.median(crop[ring_mask], axis=0)
    plate_luma = float(np.dot(plate_rgb, [0.299, 0.587, 0.114]))

    luma = crop[:, :, 0] * 0.299 + crop[:, :, 1] * 0.587 + crop[:, :, 2] * 0.114
    # Dark crater/crack pixels
    darkness = np.clip((plate_luma - luma - 4.0) / max(plate_luma * 0.55, 22.0), 0.0, 1.0)
    # Bright torn metallic lip highlights around the hole
    highlight = np.clip((luma - plate_luma - 14.0) / 55.0, 0.0, 1.0)
    # Combined impact feature mask
    feature = np.maximum(darkness * 1.45, highlight * 1.15)
    feature = ndimage.gaussian_filter(feature, sigma=0.8)

    # Tighter radial fade (0.48..0.76) cleanly excludes the 4 corner rivets on the steel plate
    radial_fade = 1.0 - smoothstep(0.46, 0.78, r)
    core_fill = (1.0 - smoothstep(0.14, 0.42, r)) * 0.32
    alpha = np.clip((feature + core_fill) * radial_fade * 1.32, 0.0, 1.0)
    alpha[r > 0.84] = 0.0

    rgba = np.zeros((h, w, 4), dtype=np.uint8)
    rgba[:, :, :3] = np.clip(crop, 0, 255).astype(np.uint8)
    rgba[:, :, 3] = np.clip(alpha * 255.0, 0, 255).astype(np.uint8)
    return Image.fromarray(rgba, mode="RGBA").resize((out_size, out_size), Image.Resampling.LANCZOS)


def extract_fx_cell(cell_rgb: np.ndarray, col: int, row: int, out_size: int = 160) -> Image.Image:
    crop = cell_rgb.astype(np.float32)
    h, w, _ = crop.shape

    # Sample background from the 4 corners of this cell
    corners = np.concatenate([
        crop[:10, :10].reshape(-1, 3),
        crop[:10, -10:].reshape(-1, 3),
        crop[-10:, :10].reshape(-1, 3),
        crop[-10:, -10:].reshape(-1, 3),
    ], axis=0)
    bg_rgb = np.median(corners, axis=0)

    is_smoke_or_cloud = (col == 3 and row == 1) or (col in (1, 2, 3) and row == 2)

    if is_smoke_or_cloud:
        # Smoke & explosion smoke clouds: separate from teal-charcoal background by color distance + saturation
        diff = np.linalg.norm(crop - bg_rgb[None, None, :], axis=2)
        # Background has B > R by ~8-12; smoke is neutral/warm or brighter/darker
        teal_bias = crop[:, :, 2] - crop[:, :, 0]
        bg_teal = float(bg_rgb[2] - bg_rgb[0])
        non_teal = np.clip((bg_teal - teal_bias) / 14.0, 0.0, 1.0)

        # For dark billowing smoke (col=2, row=2), dark pixels have lower luma than bg too
        luma = crop[:, :, 0] * 0.299 + crop[:, :, 1] * 0.587 + crop[:, :, 2] * 0.114
        bg_luma = float(np.dot(bg_rgb, [0.299, 0.587, 0.114]))
        dark_smoke = np.clip((bg_luma - luma - 2.0) / 18.0, 0.0, 1.0) if (col == 2 and row == 2) else 0.0

        alpha = np.maximum(smoothstep(7.0, 32.0, diff), np.maximum(non_teal * smoothstep(4.0, 16.0, diff), dark_smoke * 0.85))
        alpha = ndimage.gaussian_filter(alpha, sigma=1.0)

        # Soft rectangular border fade to zero (8px margin)
        yy, xx = np.mgrid[0:h, 0:w]
        border_dist = np.minimum(np.minimum(xx, w - 1 - xx), np.minimum(yy, h - 1 - yy)).astype(np.float32)
        border_fade = smoothstep(2.0, 12.0, border_dist)
        alpha = np.clip(alpha * border_fade, 0.0, 1.0)

        # Gently de-spill teal background tint from semi-transparent smoke edges
        out_rgb = crop.copy()
        edge_weight = (1.0 - alpha) * 0.65
        out_rgb = np.clip((out_rgb - bg_rgb[None, None, :] * edge_weight[:, :, None]) / np.maximum(1.0 - edge_weight[:, :, None], 0.35), 0, 255)
    else:
        # Emissive sparks, embers, fire, explosion burst:
        # Subtract dark teal background cleanly so additive/alpha blending has zero box halo
        sub = np.maximum(crop - bg_rgb[None, None, :] * 1.08, 0.0)
        peak = np.max(sub, axis=2)
        alpha = smoothstep(6.0, 52.0, peak)

        # Soft rectangular border fade to zero (6px margin)
        yy, xx = np.mgrid[0:h, 0:w]
        border_dist = np.minimum(np.minimum(xx, w - 1 - xx), np.minimum(yy, h - 1 - yy)).astype(np.float32)
        border_fade = smoothstep(2.0, 10.0, border_dist)
        alpha = np.clip(alpha * border_fade, 0.0, 1.0)

        # Un-premultiply slightly on faint spark tips so they stay vibrant
        out_rgb = np.clip(sub * 1.12, 0, 255)

    rgba = np.zeros((h, w, 4), dtype=np.uint8)
    rgba[:, :, :3] = out_rgb.astype(np.uint8)
    rgba[:, :, 3] = np.clip(alpha * 255.0, 0, 255).astype(np.uint8)
    return Image.fromarray(rgba, mode="RGBA").resize((out_size, out_size), Image.Resampling.LANCZOS)


def main() -> None:
    arr = np.array(Image.open(SRC).convert("RGB"))

    # 1. Scorch atlas (8x3, 128px cells -> 1024x384)
    scorch_sheet = Image.new("RGBA", (8 * 128, 3 * 128), (0, 0, 0, 0))
    for r, (y0, y1) in enumerate(SCORCH_ROWS):
        for c, (x0, x1) in enumerate(SCORCH_COLS):
            tile = extract_scorch_cell(arr[y0:y1, x0:x1], 128)
            scorch_sheet.paste(tile, (c * 128, r * 128))
    scorch_path = OUT_DIR / "decal_scorch_atlas.png"
    scorch_sheet.save(scorch_path, optimize=True)
    print(f"Saved {scorch_path} ({scorch_sheet.size})")

    # 2. Bullet hole atlas (8x3, 128px cells -> 1024x384)
    bullet_sheet = Image.new("RGBA", (8 * 128, 3 * 128), (0, 0, 0, 0))
    for r, (y0, y1) in enumerate(BULLET_ROWS):
        for c, (x0, x1) in enumerate(BULLET_COLS):
            tile = extract_bullet_cell(arr[y0:y1, x0:x1], 128)
            bullet_sheet.paste(tile, (c * 128, r * 128))
    bullet_path = OUT_DIR / "decal_bullet_atlas.png"
    bullet_sheet.save(bullet_path, optimize=True)
    print(f"Saved {bullet_path} ({bullet_sheet.size})")

    # 3. FX particles atlas (5x3, 160px cells -> 800x480)
    fx_sheet = Image.new("RGBA", (5 * 160, 3 * 160), (0, 0, 0, 0))
    for r, (y0, y1) in enumerate(FX_ROWS):
        for c, (x0, x1) in enumerate(FX_COLS):
            tile = extract_fx_cell(arr[y0:y1, x0:x1], c, r, 160)
            fx_sheet.paste(tile, (c * 160, r * 160))
    fx_path = OUT_DIR / "fx_particles_atlas.png"
    fx_sheet.save(fx_path, optimize=True)
    print(f"Saved {fx_path} ({fx_sheet.size})")


if __name__ == "__main__":
    main()
