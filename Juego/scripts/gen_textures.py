"""Generate high-detail seamless tileable PBR texture sets (albedo, normal, roughness)
for all 5 zones of StronggFall."""
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

OUT_DIR = "/workspace/assets/textures"
os.makedirs(OUT_DIR, exist_ok=True)
SIZE = 512


def tile_noise(seed, scale=8, octaves=3):
    """Generate seamless tileable 2D value noise in [0, 1]."""
    rng = np.random.default_rng(seed)
    acc = np.zeros((SIZE, SIZE), dtype=np.float32)
    amp = 1.0
    norm = 0.0
    for o in range(octaves):
        grid = max(2, scale * (2 ** o))
        vals = rng.random((grid, grid), dtype=np.float32)
        y = np.linspace(0, grid, SIZE, endpoint=False)
        x = np.linspace(0, grid, SIZE, endpoint=False)
        xi = np.floor(x).astype(int) % grid
        yi = np.floor(y).astype(int) % grid
        xf = x - np.floor(x)
        yf = y - np.floor(y)
        u = xf * xf * (3.0 - 2.0 * xf)
        v = yf * yf * (3.0 - 2.0 * yf)
        xi1 = (xi + 1) % grid
        yi1 = (yi + 1) % grid
        c00 = vals[np.ix_(yi, xi)]
        c10 = vals[np.ix_(yi, xi1)]
        c01 = vals[np.ix_(yi1, xi)]
        c11 = vals[np.ix_(yi1, xi1)]
        nx0 = c00 * (1 - u[None, :]) + c10 * u[None, :]
        nx1 = c01 * (1 - u[None, :]) + c11 * u[None, :]
        n = nx0 * (1 - v[:, None]) + nx1 * v[:, None]
        acc += n * amp
        norm += amp
        amp *= 0.5
    return acc / norm


def height_to_normal(height_img, strength=3.2):
    """Convert grayscale height PIL Image to seamless tangent-space normal map."""
    h = np.asarray(height_img, dtype=np.float32) / 255.0
    dx = (np.roll(h, -1, axis=1) - np.roll(h, 1, axis=1)) * strength
    dy = (np.roll(h, -1, axis=0) - np.roll(h, 1, axis=0)) * strength
    nz = np.ones_like(h)
    nx = -dx
    ny = -dy
    length = np.sqrt(nx * nx + ny * ny + nz * nz) + 1e-6
    r = ((nx / length) * 0.5 + 0.5) * 255.0
    g = ((ny / length) * 0.5 + 0.5) * 255.0
    b = ((nz / length) * 0.5 + 0.5) * 255.0
    rgb = np.stack([r, g, b], axis=-1).clip(0, 255).astype(np.uint8)
    return Image.fromarray(rgb, mode="RGB")


def save_pbr(name, albedo_img, height_img, rough_img, normal_strength=3.4):
    albedo_img.save(os.path.join(OUT_DIR, f"{name}.jpg"), quality=92)
    normal_img = height_to_normal(height_img, strength=normal_strength)
    normal_img.save(os.path.join(OUT_DIR, f"{name}_normal.jpg"), quality=90)
    rough_img.convert("L").save(os.path.join(OUT_DIR, f"{name}_roughness.jpg"), quality=90)
    print(f"Generated PBR set: {name}")


def gen_foundry():
    """Zone 1: Heavy riveted industrial steel deck plates, grated vents & hazard trim."""
    n = tile_noise(101, scale=12, octaves=4)
    scratches = tile_noise(102, scale=32, octaves=2)
    base = np.zeros((SIZE, SIZE, 3), dtype=np.float32)
    base[:, :, 0] = 56 + n * 28 + scratches * 12
    base[:, :, 1] = 48 + n * 22 + scratches * 10
    base[:, :, 2] = 44 + n * 18 + scratches * 8
    img = Image.fromarray(base.clip(0, 255).astype(np.uint8), "RGB")
    h_img = Image.fromarray(((0.55 + n * 0.12) * 255).clip(0, 255).astype(np.uint8), "L")
    r_img = Image.fromarray(((0.52 + (1 - n) * 0.25) * 255).clip(0, 255).astype(np.uint8), "L")

    d_a = ImageDraw.Draw(img)
    d_h = ImageDraw.Draw(h_img)
    d_r = ImageDraw.Draw(r_img)

    # 2x2 heavy bolted steel deck panels
    for py in (0, 256):
        for px in (0, 256):
            # Panel seam grooves
            d_a.rectangle([px + 3, py + 3, px + 252, py + 252], outline=(24, 20, 18), width=5)
            d_a.rectangle([px + 8, py + 8, px + 247, py + 247], outline=(92, 82, 74), width=2)
            d_h.rectangle([px + 2, py + 2, px + 253, py + 253], outline=30, width=6)
            d_h.rectangle([px + 8, py + 8, px + 247, py + 247], outline=210, width=3)
            d_r.rectangle([px + 2, py + 2, px + 253, py + 253], outline=220, width=6)

            # Corner bolts/rivets
            for bx in (px + 22, px + 128, px + 234):
                for by in (py + 22, py + 234):
                    d_a.ellipse([bx - 6, by - 6, bx + 6, by + 6], fill=(108, 96, 86), outline=(28, 22, 18), width=2)
                    d_h.ellipse([bx - 6, by - 6, bx + 6, by + 6], fill=245, outline=45, width=2)
                    d_r.ellipse([bx - 6, by - 6, bx + 6, by + 6], fill=75)

    # Industrial grated vent in top-left & bottom-right quadrants
    for gx, gy in [(42, 48), (298, 304)]:
        d_a.rectangle([gx, gy, gx + 172, gy + 156], fill=(22, 18, 16), outline=(88, 76, 68), width=3)
        d_h.rectangle([gx, gy, gx + 172, gy + 156], fill=40, outline=190, width=3)
        d_r.rectangle([gx, gy, gx + 172, gy + 156], fill=210)
        for sy in range(gy + 12, gy + 150, 18):
            d_a.rectangle([gx + 8, sy, gx + 164, sy + 7], fill=(78, 68, 62))
            d_h.rectangle([gx + 8, sy, gx + 164, sy + 7], fill=175)
            d_r.rectangle([gx + 8, sy, gx + 164, sy + 7], fill=95)
        # Subtle warm molten glow peeking through the bottom of the grate
        for sy in range(gy + 20, gy + 144, 18):
            d_a.rectangle([gx + 14, sy, gx + 158, sy + 4], fill=(120, 46, 16))

    # Hazard stripes band along bottom-left & top-right quadrants
    for hx, hy in [(296, 200), (40, 456)]:
        d_a.rectangle([hx, hy, hx + 176, hy + 24], fill=(26, 22, 20))
        for k in range(0, 176, 28):
            poly = [(hx + k, hy + 24), (hx + k + 14, hy + 24), (hx + min(176, k + 26), hy), (hx + min(176, k + 12), hy)]
            d_a.polygon(poly, fill=(205, 118, 28))
        d_r.rectangle([hx, hy, hx + 176, hy + 24], fill=135)

    h_img = h_img.filter(ImageFilter.GaussianBlur(radius=0.8))
    save_pbr("foundry_metal", img, h_img, r_img, normal_strength=3.8)


def gen_spire():
    """Zone 2: Sleek cybernetic titanium panels with glowing cyan circuit traces."""
    n = tile_noise(201, scale=10, octaves=3)
    base = np.zeros((SIZE, SIZE, 3), dtype=np.float32)
    base[:, :, 0] = 36 + n * 18
    base[:, :, 1] = 48 + n * 22
    base[:, :, 2] = 66 + n * 28
    img = Image.fromarray(base.clip(0, 255).astype(np.uint8), "RGB")
    h_img = Image.fromarray(((0.60 + n * 0.08) * 255).clip(0, 255).astype(np.uint8), "L")
    r_img = Image.fromarray(((0.38 + (1 - n) * 0.18) * 255).clip(0, 255).astype(np.uint8), "L")

    d_a = ImageDraw.Draw(img)
    d_h = ImageDraw.Draw(h_img)
    d_r = ImageDraw.Draw(r_img)

    # Geometric interlocking cyber-tiles
    lines = [(0, 128, 512, 128), (0, 384, 512, 384), (256, 0, 256, 512), (128, 128, 128, 384), (384, 0, 384, 128), (384, 384, 384, 512)]
    for x0, y0, x1, y1 in lines:
        d_a.line([(x0, y0), (x1, y1)], fill=(14, 22, 34), width=5)
        d_h.line([(x0, y0), (x1, y1)], fill=28, width=6)
        d_r.line([(x0, y0), (x1, y1)], fill=215, width=6)

    # Raised beveled sub-plates
    plates = [(18, 18, 238, 110), (274, 146, 494, 366), (18, 402, 238, 494)]
    for x0, y0, x1, y1 in plates:
        d_a.rectangle([x0, y0, x1, y1], fill=(52, 68, 92), outline=(88, 118, 148), width=2)
        d_h.rectangle([x0, y0, x1, y1], fill=195, outline=235, width=3)
        d_r.rectangle([x0, y0, x1, y1], fill=78)

    # Glowing cyan circuit traces & junction nodes
    traces = [
        [(0, 64), (84, 64), (112, 92), (180, 92), (208, 64), (256, 64)],
        [(256, 64), (320, 64), (348, 36), (440, 36), (468, 64), (512, 64)],
        [(0, 320), (64, 320), (96, 288), (192, 288), (224, 320), (256, 320)],
        [(256, 256), (312, 256), (344, 224), (430, 224), (462, 256), (512, 256)],
        [(128, 0), (128, 64)],
        [(128, 384), (128, 512)],
        [(384, 128), (384, 224)],
    ]
    for path in traces:
        d_a.line(path, fill=(14, 96, 130), width=7)
        d_a.line(path, fill=(48, 224, 248), width=3)
        d_h.line(path, fill=70, width=5)
        d_r.line(path, fill=40, width=5)
        for px, py in path[1:-1]:
            d_a.ellipse([px - 5, py - 5, px + 5, py + 5], fill=(130, 245, 255))
            d_h.ellipse([px - 5, py - 5, px + 5, py + 5], fill=230)

    h_img = h_img.filter(ImageFilter.GaussianBlur(radius=0.7))
    save_pbr("spire_concrete", img, h_img, r_img, normal_strength=3.4)


def gen_void():
    """Zone 3: Obsidian monolith plates inlaid with glowing gold & amethyst conduits."""
    n = tile_noise(301, scale=14, octaves=4)
    base = np.zeros((SIZE, SIZE, 3), dtype=np.float32)
    base[:, :, 0] = 34 + n * 24
    base[:, :, 1] = 22 + n * 16
    base[:, :, 2] = 48 + n * 32
    img = Image.fromarray(base.clip(0, 255).astype(np.uint8), "RGB")
    h_img = Image.fromarray(((0.58 + n * 0.15) * 255).clip(0, 255).astype(np.uint8), "L")
    r_img = Image.fromarray(((0.34 + (1 - n) * 0.28) * 255).clip(0, 255).astype(np.uint8), "L")

    d_a = ImageDraw.Draw(img)
    d_h = ImageDraw.Draw(h_img)
    d_r = ImageDraw.Draw(r_img)

    # Diagonal & octagonal monolith tiles
    for cy in (128, 384):
        for cx in (128, 384):
            r = 108
            octa = [
                (cx - r, cy - r // 2), (cx - r // 2, cy - r),
                (cx + r // 2, cy - r), (cx + r, cy - r // 2),
                (cx + r, cy + r // 2), (cx + r // 2, cy + r),
                (cx - r // 2, cy + r), (cx - r, cy + r // 2),
            ]
            d_a.polygon(octa, fill=(42, 26, 58), outline=(14, 8, 22), width=5)
            d_h.polygon(octa, fill=195, outline=30, width=6)
            d_r.polygon(octa, fill=68, outline=210, width=5)

            # Inner golden geometric rune ring
            r2 = 62
            inner = [
                (cx - r2, cy - r2 // 2), (cx - r2 // 2, cy - r2),
                (cx + r2 // 2, cy - r2), (cx + r2, cy - r2 // 2),
                (cx + r2, cy + r2 // 2), (cx + r2 // 2, cy + r2),
                (cx - r2 // 2, cy + r2), (cx - r2, cy + r2 // 2),
            ]
            d_a.polygon(inner, outline=(235, 175, 42), width=3)
            d_h.polygon(inner, outline=95, width=4)
            d_r.polygon(inner, outline=45, width=4)
            # Center violet crystal node
            d_a.polygon([(cx, cy - 20), (cx + 20, cy), (cx, cy + 20), (cx - 20, cy)], fill=(180, 95, 245))
            d_h.polygon([(cx, cy - 20), (cx + 20, cy), (cx, cy + 20), (cx - 20, cy)], fill=240)

    # Outer connecting gold conduits
    for x in (0, 256):
        d_a.line([(x, 0), (x, 512)], fill=(175, 122, 28), width=3)
    for y in (0, 256):
        d_a.line([(0, y), (512, y)], fill=(175, 122, 28), width=3)

    h_img = h_img.filter(ImageFilter.GaussianBlur(radius=0.8))
    save_pbr("void_monolith", img, h_img, r_img, normal_strength=3.6)


def gen_reactor():
    """Zone 4: High-voltage plasma reactor grates, brushed alloy & electric lime/cyan conduits."""
    n = tile_noise(401, scale=16, octaves=3)
    base = np.zeros((SIZE, SIZE, 3), dtype=np.float32)
    base[:, :, 0] = 28 + n * 18
    base[:, :, 1] = 44 + n * 24
    base[:, :, 2] = 46 + n * 22
    img = Image.fromarray(base.clip(0, 255).astype(np.uint8), "RGB")
    h_img = Image.fromarray(((0.56 + n * 0.10) * 255).clip(0, 255).astype(np.uint8), "L")
    r_img = Image.fromarray(((0.42 + (1 - n) * 0.22) * 255).clip(0, 255).astype(np.uint8), "L")

    d_a = ImageDraw.Draw(img)
    d_h = ImageDraw.Draw(h_img)
    d_r = ImageDraw.Draw(r_img)

    # Heavy horizontal turbine channels
    for y in (0, 128, 256, 384):
        d_a.rectangle([0, y, 512, y + 18], fill=(16, 24, 28))
        d_h.rectangle([0, y, 512, y + 18], fill=35)
        d_r.rectangle([0, y, 512, y + 18], fill=200)
        # Electric emerald-cyan busbar inside channel
        d_a.rectangle([0, y + 6, 512, y + 12], fill=(42, 238, 168))
        d_h.rectangle([0, y + 6, 512, y + 12], fill=130)
        d_r.rectangle([0, y + 6, 512, y + 12], fill=40)

    # Diamond-tread metallic walkway plates between channels
    for row in range(4):
        y0 = row * 128 + 22
        y1 = (row + 1) * 128 - 4
        for col in range(2):
            x0 = col * 256 + 6
            x1 = (col + 1) * 256 - 6
            d_a.rectangle([x0, y0, x1, y1], fill=(46, 62, 66), outline=(82, 108, 112), width=2)
            d_h.rectangle([x0, y0, x1, y1], fill=185, outline=225, width=2)
            d_r.rectangle([x0, y0, x1, y1], fill=95)
            # Diamond tread studs
            for dy in range(y0 + 16, y1 - 12, 24):
                for dx in range(x0 + 18, x1 - 14, 28):
                    d_a.polygon([(dx, dy - 5), (dx + 8, dy), (dx, dy + 5), (dx - 8, dy)], fill=(76, 98, 102))
                    d_h.polygon([(dx, dy - 5), (dx + 8, dy), (dx, dy + 5), (dx - 8, dy)], fill=238)
                    d_r.polygon([(dx, dy - 5), (dx + 8, dy), (dx, dy + 5), (dx - 8, dy)], fill=62)

    h_img = h_img.filter(ImageFilter.GaussianBlur(radius=0.7))
    save_pbr("reactor_deck", img, h_img, r_img, normal_strength=3.6)


def gen_citadel():
    """Zone 5: Hyper-velocity crimson-gold carbon-alloy deck with directional chevrons."""
    n = tile_noise(501, scale=12, octaves=3)
    base = np.zeros((SIZE, SIZE, 3), dtype=np.float32)
    base[:, :, 0] = 44 + n * 22
    base[:, :, 1] = 26 + n * 14
    base[:, :, 2] = 32 + n * 16
    img = Image.fromarray(base.clip(0, 255).astype(np.uint8), "RGB")
    h_img = Image.fromarray(((0.58 + n * 0.10) * 255).clip(0, 255).astype(np.uint8), "L")
    r_img = Image.fromarray(((0.35 + (1 - n) * 0.22) * 255).clip(0, 255).astype(np.uint8), "L")

    d_a = ImageDraw.Draw(img)
    d_h = ImageDraw.Draw(h_img)
    d_r = ImageDraw.Draw(r_img)

    # Longitudinal dark titanium armor ribs
    for x in (0, 64, 448):
        d_a.rectangle([x, 0, x + 64, 512], fill=(28, 22, 26), outline=(72, 56, 62), width=2)
        d_h.rectangle([x, 0, x + 64, 512], fill=205, outline=60, width=3)
        d_r.rectangle([x, 0, x + 64, 512], fill=82)

    # Central hyper-velocity lane with glowing crimson-gold forward chevrons
    d_a.rectangle([128, 0, 384, 512], fill=(34, 20, 28))
    d_h.rectangle([128, 0, 384, 512], fill=140)
    d_r.rectangle([128, 0, 384, 512], fill=55)

    for cy in range(32, 512, 128):
        chev = [(152, cy + 54), (256, cy), (360, cy + 54), (360, cy + 78), (256, cy + 24), (152, cy + 78)]
        d_a.polygon(chev, fill=(235, 58, 72), outline=(255, 192, 64), width=3)
        d_h.polygon(chev, fill=232, outline=90, width=3)
        d_r.polygon(chev, fill=42)

    # Crisp gold trim strips flanking the lane
    for lx in (124, 384):
        d_a.rectangle([lx, 0, lx + 6, 512], fill=(248, 186, 48))
        d_h.rectangle([lx, 0, lx + 6, 512], fill=240)
        d_r.rectangle([lx, 0, lx + 6, 512], fill=35)

    h_img = h_img.filter(ImageFilter.GaussianBlur(radius=0.7))
    save_pbr("citadel_alloy", img, h_img, r_img, normal_strength=3.5)


if __name__ == "__main__":
    gen_foundry()
    gen_spire()
    gen_void()
    gen_reactor()
    gen_citadel()
