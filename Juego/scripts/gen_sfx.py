"""Generate heavy, intimidating, metallic, bass-heavy energy weapon & arena SFX for StronggFall."""
import os
import wave
import numpy as np
from scipy.signal import butter, sosfilt

OUT_DIR = "/workspace/assets/audio"
os.makedirs(OUT_DIR, exist_ok=True)
SR = 44100


def save_wav(name, data):
    data = np.asarray(data, dtype=np.float64)
    # Soft-clip headroom safety before normalizing
    data = np.tanh(data * 1.18)
    peak = np.max(np.abs(data))
    if peak > 1e-6:
        data = data / peak * 0.92
    pcm = np.int16(np.clip(data, -1.0, 1.0) * 32767)
    path = os.path.join(OUT_DIR, name)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())
    print(f"Wrote {path} ({len(pcm)/SR:.2f}s)")


def bp_filter(sig, low, high, order=3):
    nyq = SR * 0.5
    lo = max(20.0, min(low, nyq - 200.0)) / nyq
    hi = max(lo + 0.01, min(high, nyq - 50.0) / nyq)
    sos = butter(order, [lo, hi], btype="bandpass", output="sos")
    return sosfilt(sos, sig)


def lp_filter(sig, cutoff, order=3):
    nyq = SR * 0.5
    c = max(20.0, min(cutoff, nyq - 50.0)) / nyq
    sos = butter(order, c, btype="lowpass", output="sos")
    return sosfilt(sos, sig)


def hp_filter(sig, cutoff, order=3):
    nyq = SR * 0.5
    c = max(20.0, min(cutoff, nyq - 50.0)) / nyq
    sos = butter(order, c, btype="highpass", output="sos")
    return sosfilt(sos, sig)


def metal_clack(t, onset, freqs, decay, amp=1.0, rng=None, noise_lo=900, noise_hi=4200):
    """Heavy steel latch/bolt transient with low, intimidating metallic modes."""
    dt = np.maximum(0.0, t - onset)
    mask = (t >= onset).astype(np.float64)
    out = np.zeros_like(t)
    for idx, f in enumerate(freqs):
        w = 1.0 / (1.0 + 0.30 * idx)
        out += w * np.sin(2 * np.pi * f * dt) * np.exp(-dt * (decay * (1.0 + 0.18 * idx)))
    if rng is not None:
        burst = rng.normal(0, 1, len(t)) * np.exp(-dt * (decay * 1.65)) * mask
        out += bp_filter(burst, noise_lo, noise_hi, 2) * 0.72
    return out * mask * amp


def add_industrial_reverb(sig, wet=0.28, cutoff=1050.0):
    """Short, dark, resonant mechanical chamber reverb via low-passed multi-tap reflections."""
    taps = [
        (0.017, 0.52),
        (0.031, 0.38),
        (0.049, 0.28),
        (0.073, 0.20),
        (0.104, 0.13),
    ]
    n = len(sig)
    rev = np.zeros(n, dtype=np.float64)
    for delay_s, gain in taps:
        shift = int(delay_s * SR)
        if shift < n:
            rev[shift:] += sig[: n - shift] * gain
    rev = lp_filter(rev, cutoff, 2)
    return sig + rev * wet


def gen_all():
    rng = np.random.default_rng(209)

    # 1. Blaster (Bláster de Pulso): heavy industrial plasma carbine —
    #    deep sub-bass punch + gritty distorted low-mid plasma discharge + heavy steel bolt clack + dark chamber tail
    dur = 0.30
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n = len(t)
    # Deep sub-bass chamber thump (128Hz -> 38Hz)
    sub_f = 92 * np.exp(-t * 28) + 38
    sub = np.sin(2 * np.pi * np.cumsum(sub_f) / SR) * np.exp(-t * 16) * 1.55
    # Gritty distorted low-mid plasma growl (195Hz -> 68Hz, zero high-pitched pew!)
    plasma_f = 130 * np.exp(-t * 22) + 65
    plasma_p = 2 * np.pi * np.cumsum(plasma_f) / SR
    plasma_raw = np.sin(plasma_p) + 0.65 * np.sign(np.sin(plasma_p * 1.5)) + 0.35 * np.sin(plasma_p * 2.01)
    plasma_grit = lp_filter(np.tanh(plasma_raw * 2.6), 1150, 3) * np.exp(-t * 19) * 0.92
    # Heavy concussive muzzle blast transient (low-mid focused, no squeak)
    blast_noise = bp_filter(rng.normal(0, 1, n), 180, 2400, 2) * np.exp(-t * 36) * 1.25
    # Heavy metallic receiver/bolt cycle clack at 44ms & 96ms
    bolt_back = metal_clack(t, 0.044, [540, 1090, 1980], 72, amp=0.58, rng=rng, noise_lo=800, noise_hi=3400)
    bolt_fwd = metal_clack(t, 0.096, [430, 890, 1620], 68, amp=0.52, rng=rng, noise_lo=700, noise_hi=3000)
    # Pressurized hot-gas vent hiss (darkened)
    vent = bp_filter(rng.normal(0, 1, n), 1100, 3600, 2) * np.exp(-np.maximum(0, t - 0.018) * 20) * (t >= 0.018) * 0.28
    sig = add_industrial_reverb(sub + plasma_grit + blast_noise + bolt_back + bolt_fwd + vent, wet=0.26, cutoff=950.0)
    save_wav("blaster.wav", sig)

    # 2. Rocket fire (Lanzacohetes): massive heavy cannon breech slam + sub-bass launch shock + distorted plasma propellant roar
    dur = 0.62
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n = len(t)
    # Heavy steel breech slam
    breech = metal_clack(t, 0.0, [290, 640, 1320, 2150], 58, amp=0.88, rng=rng, noise_lo=600, noise_hi=3200)
    # Massive chest-rattling sub-bass tube kick (118Hz -> 30Hz)
    kick_f = 88 * np.exp(-t * 14) + 30
    kick = np.tanh(np.sin(2 * np.pi * np.cumsum(kick_f) / SR) * 1.8) * np.exp(-t * 8.2) * 1.65
    # Hollow heavy steel launch-tube resonance
    tube_res = (
        np.sin(2 * np.pi * 142 * t) * 0.45 + np.sin(2 * np.pi * 288 * t) * 0.28
    ) * np.exp(-t * 11) * 0.72
    # Gritty distorted propellant ignition roar
    raw_n = rng.normal(0, 1, n)
    roar_lo = bp_filter(raw_n, 85, 780, 3) * np.exp(-t * 4.5) * (1 - np.exp(-t * 55)) * 1.45
    roar_mid = bp_filter(rng.normal(0, 1, n), 750, 2800, 2) * np.exp(-t * 6.5) * (1 - np.exp(-t * 42)) * 0.62
    # Mechanical exhaust valve + heavy reload lock clunk at 0.34s
    valve = bp_filter(rng.normal(0, 1, n), 1400, 4200, 2) * np.exp(-np.maximum(0, t - 0.16) * 8.5) * (t >= 0.16) * 0.28
    latch = metal_clack(t, 0.34, [480, 960, 1740], 62, amp=0.45, rng=rng, noise_lo=650, noise_hi=2800)
    sig = add_industrial_reverb(breech + kick + tube_res + roar_lo + roar_mid + valve + latch, wet=0.30, cutoff=850.0)
    save_wav("rocket_fire.wav", sig)

    # 2b. Rocket reload (Lanzacohetes recarga): distinct heavy mechanical tube open + warhead slide-in + hydraulic breech slam
    dur = 0.72
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n = len(t)
    # Stage 1: Heavy pneumatic breech unlatch at 0.02s
    unlatch = metal_clack(t, 0.02, [420, 890, 1680], 78, amp=0.72, rng=rng, noise_lo=650, noise_hi=3000)
    # Stage 2: Heavy steel warhead sliding into launch tube (0.14s - 0.42s)
    slide_env = np.where((t >= 0.14) & (t <= 0.42), np.sin(np.pi * np.clip((t - 0.14) / 0.28, 0, 1)), 0.0)
    tube_slide = bp_filter(rng.normal(0, 1, n), 380, 1950, 2) * slide_env * 0.65
    slide_hum = np.sin(2 * np.pi * (165 + 75 * np.clip((t - 0.14) / 0.28, 0, 1)) * t) * slide_env * 0.35
    # Stage 3: Heavy mechanical chamber lock & breech slam at 0.44s
    lock_slam = metal_clack(t, 0.44, [260, 580, 1180, 2100], 54, amp=1.05, rng=rng, noise_lo=550, noise_hi=2900)
    lock_thud = np.sin(2 * np.pi * 82 * np.maximum(0, t - 0.44)) * (t >= 0.44) * np.exp(-np.maximum(0, t - 0.44) * 28) * 0.85
    # Stage 4: Pneumatic pressure seal hiss at 0.52s
    seal = bp_filter(rng.normal(0, 1, n), 1200, 3800, 2) * (t >= 0.52) * np.exp(-np.maximum(0, t - 0.52) * 16) * 0.34
    save_wav("rocket_reload.wav", add_industrial_reverb(unlatch + tube_slide + slide_hum + lock_slam + lock_thud + seal, wet=0.22, cutoff=900.0))

    # 2c. Blaster reload (Bláster recarga): crisp heavy cell eject + fresh pulse cell slam-in + charge lock
    dur = 0.56
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n = len(t)
    eject = metal_clack(t, 0.02, [540, 1120, 2050], 86, amp=0.72, rng=rng, noise_lo=750, noise_hi=3200)
    vent_e = bp_filter(rng.normal(0, 1, n), 1100, 3400, 2) * (t >= 0.04) * np.exp(-np.maximum(0, t - 0.04) * 20) * 0.32
    insert = metal_clack(t, 0.28, [390, 820, 1560], 70, amp=0.92, rng=rng, noise_lo=600, noise_hi=2900)
    charge_mask = (t >= 0.32).astype(np.float64)
    charge_dt = np.maximum(0.0, t - 0.32)
    charge_f = 120 + 130 * (charge_dt / 0.24)
    charge_hum = lp_filter(np.tanh(np.sin(2 * np.pi * np.cumsum(charge_f) / SR) * 1.8), 720, 2) * charge_mask * np.sin(np.pi * np.clip(charge_dt / 0.24, 0, 1)) * 0.38
    save_wav("blaster_reload.wav", add_industrial_reverb(eject + vent_e + insert + charge_hum, wet=0.18, cutoff=950.0))

    # 3. Explosion: seismic concussive shockwave + distorted sub-pressure + heavy debris crunch
    dur = 0.84
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n = len(t)
    shock = bp_filter(rng.normal(0, 1, n), 240, 2800, 2) * np.exp(-t * 34) * 1.25
    sub_f = 78 * np.exp(-t * 6.5) + 24
    sub = np.sin(2 * np.pi * np.cumsum(sub_f) / SR) * np.exp(-t * 3.8) * 1.75
    blast_n = lp_filter(rng.normal(0, 1, n), 380, 3) * np.exp(-t * 3.6) * 1.55
    debris_env = np.exp(-t * 7.5) * (0.65 + 0.35 * np.sin(2 * np.pi * 24 * t) ** 2)
    debris = bp_filter(rng.normal(0, 1, n), 700, 3400, 2) * debris_env * 0.65
    sig = add_industrial_reverb(np.tanh((shock + sub + blast_n + debris) * 1.45), wet=0.25, cutoff=720.0)
    save_wav("explosion.wav", sig)

    # 4. Railgun (Cañón de Riel): terrifying electromagnetic rail cannon —
    #    heavy steel breaker slam + colossal sub-bass boom + distorted low-end magnetic discharge + deep iron rail ring + dark reverb
    dur = 0.72
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n = len(t)
    # Heavy industrial circuit-breaker slam
    relay = metal_clack(t, 0.0, [380, 820, 1540, 2480], 68, amp=0.95, rng=rng, noise_lo=700, noise_hi=3600)
    # Colossal sub-bass rail kick (112Hz -> 28Hz)
    slam_f = 84 * np.exp(-t * 14) + 28
    slam = np.tanh(np.sin(2 * np.pi * np.cumsum(slam_f) / SR) * 1.9) * np.exp(-t * 8.0) * 1.65
    # Gritty distorted magnetic arc tear (low-end sawtooth growl, zero laser pew)
    arc_f = 155 * np.exp(-t * 12) + 52
    arc_p = 2 * np.pi * np.cumsum(arc_f) / SR
    arc_raw = np.sin(arc_p) + 0.75 * np.sign(np.sin(arc_p * 1.01)) + 0.45 * np.sin(arc_p * 2.5)
    arc_growl = lp_filter(np.tanh(arc_raw * 3.0), 1450, 3) * np.exp(-t * 9.5) * 1.05
    # Supersonic ballistic crack (mid-heavy, intimidating)
    crack = bp_filter(rng.normal(0, 1, n), 320, 3600, 2) * np.exp(-t * 28) * 1.35
    # Deep steel girder rail resonance (low, ominous iron modes)
    rail_ring = (
        np.sin(2 * np.pi * 245 * t) * 0.48 * np.exp(-t * 6.2)
        + np.sin(2 * np.pi * 492 * t) * 0.34 * np.exp(-t * 8.0)
        + np.sin(2 * np.pi * 835 * t) * 0.22 * np.exp(-t * 10.5)
    )
    # Pressurized cooling vent + heavy mechanical breech cycle at 0.27s
    vent = bp_filter(rng.normal(0, 1, n), 1200, 4400, 2) * np.exp(-np.maximum(0, t - 0.14) * 7.2) * (t >= 0.14) * 0.34
    cycle = metal_clack(t, 0.27, [460, 940, 1760], 64, amp=0.52, rng=rng, noise_lo=650, noise_hi=3000)
    # Deep ominous sub-capacitor recharge hum at tail (low 95Hz -> 185Hz, not squeaky)
    cap_mask = (t >= 0.30).astype(np.float64)
    cap_dt = np.maximum(0.0, t - 0.30)
    cap_f = 95 + 90 * (cap_dt / 0.42)
    cap_hum = lp_filter(
        np.tanh(np.sin(2 * np.pi * np.cumsum(cap_f) / SR) * 2.0),
        680,
        2,
    ) * cap_mask * np.sin(np.pi * np.clip(cap_dt / 0.42, 0, 1)) * 0.22
    sig = add_industrial_reverb(relay + slam + arc_growl + crack + rail_ring + vent + cycle + cap_hum, wet=0.34, cutoff=920.0)
    save_wav("railgun.wav", sig)

    # 5. Weapon switch: heavy two-stage steel rack & chamber lock
    dur = 0.24
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n = len(t)
    c1 = metal_clack(t, 0.008, [580, 1180, 2150], 95, amp=0.65, rng=rng, noise_lo=800, noise_hi=3500)
    slide_mask = ((t >= 0.045) & (t <= 0.128)).astype(np.float64)
    slide_scrape = bp_filter(rng.normal(0, 1, n), 950, 3600, 2) * slide_mask * 0.42
    c2 = metal_clack(t, 0.118, [420, 880, 1640, 2720], 78, amp=0.92, rng=rng, noise_lo=700, noise_hi=3200)
    thud = np.sin(2 * np.pi * 92 * np.maximum(0, t - 0.118)) * (t >= 0.118) * np.exp(-np.maximum(0, t - 0.118) * 38) * 0.62
    save_wav("weapon_switch.wav", add_industrial_reverb(c1 + slide_scrape + c2 + thud, wet=0.18, cutoff=900.0))

    # 6. Weapon ready / chamber lock: heavy mechanical bolt-ready slam
    dur = 0.13
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    r1 = metal_clack(t, 0.005, [720, 1480, 2650], 105, amp=0.72, rng=rng, noise_lo=800, noise_hi=3400)
    r2 = metal_clack(t, 0.040, [520, 1080, 1980], 92, amp=0.85, rng=rng, noise_lo=700, noise_hi=3000)
    save_wav("weapon_ready.wav", r1 + r2)

    # 7. Hitmarker / ballistic armor impact: punchy metallic crunch
    dur = 0.11
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    tick = metal_clack(t, 0.0, [820, 1640, 2920], 68, amp=0.88, rng=rng, noise_lo=800, noise_hi=3800)
    thwack = np.sin(2 * np.pi * 155 * t) * np.exp(-t * 48) * 0.65
    save_wav("hit.wav", tick + thwack)

    # 8. Critical hit: heavy armor-piercing steel crunch (punchy, not shrill)
    dur = 0.16
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    c_hit = metal_clack(t, 0.0, [680, 1380, 2450], 50, amp=0.95, rng=rng, noise_lo=800, noise_hi=4000)
    sub_hit = np.sin(2 * np.pi * 115 * t) * np.exp(-t * 36) * 0.72
    ring = np.sin(2 * np.pi * 1420 * t) * np.exp(-t * 26) * 0.34
    save_wav("crit_hit.wav", c_hit + sub_hit + ring)

    # 9. Jump: crisp pneumatic servo hop
    dur = 0.16
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    f = 135 + 240 * (t / dur)
    servo = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 15) * 0.85
    puff = bp_filter(rng.normal(0, 1, len(t)), 900, 3400, 2) * np.exp(-t * 24) * 0.38
    save_wav("jump.wav", servo + puff)

    # 10. Slide: metallic scrape/whoosh
    dur = 0.34
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n_arr = rng.normal(0, 1, len(t))
    filt = bp_filter(n_arr, 650, 3200, 2)
    env = np.sin(np.pi * (t / dur)) ** 0.7
    save_wav("slide.wav", filt * env)

    # 11. Portal transition: authentic 90s industrial sci-fi teleporter / dimensional warp —
    #     sub-bass displacement wave + swirling FM/ring-mod vortex sweep + metallic flanger shimmer + dark lock-in cadence
    dur = 1.05
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n = len(t)
    portal_rng = np.random.default_rng(1996)

    # Layer A: Deep sub-bass dimensional displacement wave (soft 15ms onset so it feels like warp pressure, not a gunshot)
    sub_env = (1.0 - np.exp(-t * 48.0)) * np.exp(-t * 3.2)
    sub_f = 82.0 * np.exp(-t * 4.5) + 36.71  # settles into low D1
    sub_wave = np.tanh(np.sin(2 * np.pi * np.cumsum(sub_f) / SR) * 1.65) * sub_env * 1.15

    # Layer B: Iconic 90s sci-fi FM teleporter vortex sweep (dark D-minor/fifth with sweeping FM index + ring-mod flutter)
    # Pitch rises quickly into the rift (73Hz -> 196Hz) then locks down into a brooding 110Hz industrial drone
    warp_arc = np.exp(-((t - 0.22) / 0.19) ** 2)
    base_f = 73.42 + 122.0 * warp_arc + 36.58 * (1.0 - np.exp(-t * 3.8))
    p_base = 2 * np.pi * np.cumsum(base_f) / SR
    # 90s FM metallic sidebands (inharmonic ratios 1.414 & 2.50, decaying modulation index)
    fm_idx = 3.6 * np.exp(-t * 2.8) + 0.65
    m1 = np.sin(p_base * 1.4142) * fm_idx
    m2 = np.sin(p_base * 2.50) * (fm_idx * 0.42)
    # Swirling 90s teleporter tremolo/ring-mod pulse (rate slows from 22Hz -> 7Hz as portal stabilizes)
    lfo_f = 7.0 + 15.0 * np.exp(-t * 3.5)
    lfo = 0.72 + 0.28 * np.sin(2 * np.pi * np.cumsum(lfo_f) / SR)
    fm_vortex = (
        np.sin(p_base + m1) * 0.68
        + np.sin(p_base * 1.502 + m2) * 0.48
        + np.sin(p_base * 2.005 + m1 * 0.55) * 0.34
    ) * lfo
    # Subtle 90s 16kHz/12-bit sampler texture blend
    decim = np.repeat(fm_vortex[::3], 3)[:n]
    fm_env = (1.0 - np.exp(-t * 26.0)) * np.exp(-t * 2.4)
    fm_layer = lp_filter(np.tanh((fm_vortex * 0.75 + decim * 0.25) * 1.65), 2600, 3) * fm_env * 1.05

    # Layer C: Sweeping resonant metallic comb-flanger air-tear (gives the unmistakable sci-fi phase-shift whoosh)
    whoosh_src = bp_filter(portal_rng.normal(0, 1, n), 520, 3800, 2)
    # Sweeping comb delay from 1.2ms -> 6.8ms -> 2.4ms
    comb_ms = 0.0012 + 0.0056 * np.sin(np.pi * np.clip(t / 0.85, 0, 1))
    d_idx = np.clip(np.arange(n) - (SR * comb_ms).astype(np.int32), 0, n - 1)
    comb_whoosh = (whoosh_src + 0.85 * whoosh_src[d_idx]) * (1.0 - np.exp(-t * 18.0)) * np.exp(-t * 3.4) * 0.44

    # Layer D: Dark futuristic 90s lock-in tone & relay click at 0.36s (authoritative sci-fi checkpoint confirmation)
    lock_dt = np.maximum(0.0, t - 0.36)
    lock_mask = (t >= 0.36).astype(np.float64)
    lock_relay = metal_clack(t, 0.36, [480, 990, 1940], 68, amp=0.42, rng=portal_rng, noise_lo=900, noise_hi=3400)
    # Two-stage dark sci-fi synth lock: D3 (146.8Hz) + A3 (220Hz) + metallic FM harmonic
    lock_fm = np.sin(2 * np.pi * 440.0 * lock_dt) * (1.4 * np.exp(-lock_dt * 6.0))
    lock_chord = (
        np.sin(2 * np.pi * 146.83 * lock_dt + lock_fm * 0.6) * 0.55
        + np.sin(2 * np.pi * 220.0 * lock_dt + lock_fm) * 0.45
        + np.sin(2 * np.pi * 293.66 * lock_dt) * 0.28
    ) * lock_mask * (1.0 - np.exp(-lock_dt * 55.0)) * np.exp(-lock_dt * 3.8)
    lock_chord = lp_filter(np.tanh(lock_chord * 1.4), 2400, 2) * 0.78

    portal_mix = sub_wave + fm_layer + comb_whoosh + lock_relay + lock_chord
    save_wav("portal.wav", add_industrial_reverb(portal_mix, wet=0.38, cutoff=1850.0))

    # 12. Hurt / damage: heavy armor impact
    dur = 0.24
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    f = 130 * np.exp(-t * 7) + 42
    impact = np.tanh(np.sin(2 * np.pi * np.cumsum(f) / SR) * 2.4) * np.exp(-t * 10)
    crunch = bp_filter(rng.normal(0, 1, len(t)), 380, 1900, 2) * np.exp(-t * 22) * 0.52
    save_wav("hurt.wav", impact + crunch)

    # 13. Switch / target activated: heavy industrial relay lock
    dur = 0.28
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    sig = np.where(t < 0.12, np.sin(2 * np.pi * 380 * t), np.sin(2 * np.pi * 570 * t)) * np.exp(-t * 7.0)
    latch = metal_clack(t, 0.0, [640, 1340], 75, amp=0.55, rng=rng)
    save_wav("switch.wav", sig + latch)

    # 14. Victory fanfare: heavy industrial power-chord cadence
    dur = 1.15
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    notes = [(0.0, 293.66), (0.18, 349.23), (0.36, 440.0), (0.56, 587.33)]
    sig = np.zeros_like(t)
    for start, freq in notes:
        mask = t >= start
        dt = np.maximum(0, t - start)
        sig += mask * np.tanh((np.sin(2 * np.pi * freq * dt) + 0.5 * np.sin(2 * np.pi * freq * 1.5 * dt)) * 1.5) * np.exp(-dt * 3.6)
    save_wav("victory.wav", add_industrial_reverb(sig, wet=0.25, cutoff=1400.0))

    # 15. Footstep heavy armored boot thud
    dur = 0.08
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    step = metal_clack(t, 0.0, [140, 420, 1080], 72, amp=0.82, rng=rng, noise_lo=300, noise_hi=1800)
    save_wav("step.wav", step)

    # 16. Shotgun (Escopeta): thunderous heavy scattergun boom + pump-action clack
    dur = 0.52
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n = len(t)
    sg_sub_f = 115 * np.exp(-t * 18) + 34
    sg_sub = np.tanh(np.sin(2 * np.pi * np.cumsum(sg_sub_f) / SR) * 2.0) * np.exp(-t * 10.5) * 1.75
    sg_boom = bp_filter(rng.normal(0, 1, n), 140, 2600, 2) * np.exp(-t * 18) * 1.55
    sg_crack = bp_filter(rng.normal(0, 1, n), 900, 4800, 2) * np.exp(-t * 42) * 0.95
    pump_back = metal_clack(t, 0.24, [420, 880, 1720], 68, amp=0.72, rng=rng, noise_lo=650, noise_hi=3200)
    pump_fwd = metal_clack(t, 0.34, [360, 760, 1520], 62, amp=0.82, rng=rng, noise_lo=600, noise_hi=3000)
    save_wav("shotgun.wav", add_industrial_reverb(sg_sub + sg_boom + sg_crack + pump_back + pump_fwd, wet=0.28, cutoff=920.0))

    # 17. Shotgun reload: shell insert + heavy steel pump rack
    dur = 0.64
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    sh1 = metal_clack(t, 0.04, [520, 1080, 1980], 82, amp=0.72, rng=rng, noise_lo=700, noise_hi=3100)
    sh2 = metal_clack(t, 0.20, [480, 1020, 1890], 80, amp=0.78, rng=rng, noise_lo=700, noise_hi=3100)
    rack1 = metal_clack(t, 0.38, [340, 740, 1480], 65, amp=0.90, rng=rng, noise_lo=600, noise_hi=2900)
    rack2 = metal_clack(t, 0.48, [310, 660, 1340], 58, amp=0.98, rng=rng, noise_lo=550, noise_hi=2700)
    save_wav("shotgun_reload.wav", add_industrial_reverb(sh1 + sh2 + rack1 + rack2, wet=0.20, cutoff=950.0))

    # 18. Grenade Launcher (Lanzagranadas): iconic hollow pneumatic-mortar "THOOMP" + rotary drum click
    dur = 0.46
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n = len(t)
    thoomp_f = 155 * np.exp(-t * 16) + 54
    thoomp = np.tanh(np.sin(2 * np.pi * np.cumsum(thoomp_f) / SR) * 1.9) * np.exp(-t * 10.0) * 1.65
    tube_ring = (np.sin(2 * np.pi * 195 * t) * 0.55 + np.sin(2 * np.pi * 392 * t) * 0.25) * np.exp(-t * 14) * 0.85
    puff = bp_filter(rng.normal(0, 1, n), 180, 1650, 2) * np.exp(-t * 22) * 1.15
    drum_click = metal_clack(t, 0.18, [340, 720, 1420], 72, amp=0.68, rng=rng, noise_lo=600, noise_hi=2800)
    save_wav("grenade_fire.wav", add_industrial_reverb(thoomp + tube_ring + puff + drum_click, wet=0.28, cutoff=850.0))

    # 19. Grenade bounce: heavy metallic canister clank
    dur = 0.14
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    clank = metal_clack(t, 0.0, [480, 1120, 2240], 52, amp=0.92, rng=rng, noise_lo=750, noise_hi=3400)
    save_wav("grenade_bounce.wav", clank)

    # 20. Chaingun (Ametralladora Rotativa): punchy heavy-caliber mechanical autocannon bark + rotary whir
    dur = 0.16
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    n = len(t)
    cg_sub_f = 110 * np.exp(-t * 32) + 42
    cg_sub = np.tanh(np.sin(2 * np.pi * np.cumsum(cg_sub_f) / SR) * 2.1) * np.exp(-t * 22) * 1.50
    cg_bark = bp_filter(rng.normal(0, 1, n), 220, 3200, 2) * np.exp(-t * 36) * 1.35
    cg_bolt = metal_clack(t, 0.015, [480, 980, 1920], 95, amp=0.72, rng=rng, noise_lo=800, noise_hi=3600)
    cg_motor = np.sin(2 * np.pi * 145 * t) * np.exp(-t * 14) * 0.35
    save_wav("chaingun.wav", add_industrial_reverb(cg_sub + cg_bark + cg_bolt + cg_motor, wet=0.18, cutoff=900.0))

    # 21. Zoom optic click: crisp tactical servo lens lock
    dur = 0.14
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    z_servo = np.sin(2 * np.pi * (420 + 260 * (t / dur)) * t) * np.exp(-t * 22) * 0.45
    z_click = metal_clack(t, 0.01, [980, 1960], 110, amp=0.55, rng=rng, noise_lo=1200, noise_hi=4200)
    save_wav("zoom.wav", z_servo + z_click)

    # 22. Pickup (Health / Ammo pack): satisfying industrial supply chime + lock
    dur = 0.28
    t = np.linspace(0, dur, int(SR * dur), endpoint=False)
    p1 = np.sin(2 * np.pi * 440 * t) * np.exp(-t * 11) * 0.55
    p2 = (t >= 0.08) * np.sin(2 * np.pi * 659.25 * np.maximum(0, t - 0.08)) * np.exp(-np.maximum(0, t - 0.08) * 10) * 0.65
    p_click = metal_clack(t, 0.0, [740, 1480], 95, amp=0.45, rng=rng)
    save_wav("pickup.wav", p1 + p2 + p_click)


if __name__ == "__main__":
    gen_all()
