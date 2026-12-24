import * as THREE from 'three';
import { ImpactParticles } from './impactParticles';
import { WEAPONS_BY_ID } from './config';
import type { WeaponConfig, WeaponId } from './types';
import {
  buildTrackingLaserRibbonGeo,
  createTrackingLaserMaterial,
  type ProjectileTextures,
} from './worldBuilder';

export interface Projectile {
  kind: 'blaster' | 'shotgun_pellet' | 'rocket' | 'grenade' | 'chaingun' | 'enemy_bolt';
  mesh: THREE.Object3D;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  life: number;
  damage: number;
  trailTimer?: number;
  gravity?: number;
  bounces?: number;
}

export interface EjectedShell {
  mesh: THREE.Object3D;
  vel: THREE.Vector3;
  rotVel: THREE.Vector3;
  floorY: number;
  life: number;
  maxLife: number;
  bounces: number;
  baseScale: number;
}

/**
 * Builds a 3D bottlenecked 7.62mm chaingun shell casing whose lathe profile maps
 * V=0..0.24 onto the machined brass extractor rim, V=0.24..0.76 onto the scuffed
 * brass body ('7.62MM'), and V=0.76..1.0 onto the heat-annealed shoulder & mouth.
 */
function buildChaingunShellGeo(): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.0005, -0.042), // base center
    new THREE.Vector2(0.0155, -0.042), // extractor rim outer bottom
    new THREE.Vector2(0.0155, -0.036), // extractor rim outer top
    new THREE.Vector2(0.0125, -0.033), // extractor groove
    new THREE.Vector2(0.0148, -0.029), // body base
    new THREE.Vector2(0.0142, 0.014),  // cylindrical brass body
    new THREE.Vector2(0.0096, 0.026),  // bottleneck shoulder
    new THREE.Vector2(0.0094, 0.042),  // crimped neck mouth
    new THREE.Vector2(0.0072, 0.042),  // inner mouth lip
  ];
  return new THREE.LatheGeometry(pts, 12);
}

/**
 * Builds 3 crossed longitudinal planes around the +Z travel axis so the
 * additive-blended electric blaster bolt reads crisply from every angle.
 * Bright energy head (u = 0.89) sits at +Z; electric spark tail (u = 0.06) trails at -Z.
 */
function buildBlasterEnergyGeo(): THREE.BufferGeometry {
  const zBack = -1.12;
  const zFront = 0.72;
  const halfW = 0.25;
  const uBack = 0.06;
  const uFront = 0.89;
  const vBot = 0.22;
  const vTop = 0.78;
  const angles = [0, Math.PI / 3, (2 * Math.PI) / 3];

  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i < angles.length; i++) {
    const a = angles[i];
    const cx = Math.cos(a) * halfW;
    const cy = Math.sin(a) * halfW;
    const nx = -Math.sin(a);
    const ny = Math.cos(a);
    const base = i * 4;

    positions.push(
      -cx, -cy, zBack,
       cx,  cy, zBack,
       cx,  cy, zFront,
      -cx, -cy, zFront
    );
    for (let k = 0; k < 4; k++) normals.push(nx, ny, 0);
    uvs.push(
      uBack,  vBot,
      uBack,  vTop,
      uFront, vTop,
      uFront, vBot
    );
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

/**
 * Builds 3 crossed longitudinal planes around the Z axis for the textured
 * Railgun blue spiral energy beam (`projectile_railgun_beam.jpg`).
 * First segment maps the bright muzzle shock-ring burst (u = 0.01..0.24),
 * followed by seamless mirrored spiral shaft segments (u = 0.18..0.98) so
 * the glowing spiral stays crisp at any distance without repeating the ring.
 */
function buildRailgunBeamRibbonGeo(dist: number): THREE.BufferGeometry {
  const angles = [0, Math.PI / 3, (2 * Math.PI) / 3];
  const vBot = 0.25;
  const vTop = 0.73;

  const zStart = -dist * 0.5;
  const zEnd = dist * 0.5;
  const muzzleLen = Math.min(dist, 2.8);
  const zMuzzleEnd = zStart + muzzleLen;

  const segments: Array<{ z0: number; z1: number; u0: number; u1: number; halfW: number }> = [
    { z0: zStart, z1: zMuzzleEnd, u0: 0.01, u1: 0.24, halfW: 0.62 },
  ];

  const remaining = zEnd - zMuzzleEnd;
  if (remaining > 0.05) {
    const segCount = Math.max(1, Math.round(remaining / 6.5));
    const segLen = remaining / segCount;
    for (let s = 0; s < segCount; s++) {
      const z0 = zMuzzleEnd + s * segLen;
      const z1 = s === segCount - 1 ? zEnd : z0 + segLen;
      const flip = s % 2 === 1;
      segments.push({
        z0,
        z1,
        u0: flip ? 0.98 : 0.18,
        u1: flip ? 0.18 : 0.98,
        halfW: 0.52,
      });
    }
  }

  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  let vertBase = 0;

  for (const a of angles) {
    const cosA = Math.cos(a);
    const sinA = Math.sin(a);
    const nx = -sinA;
    const ny = cosA;

    for (const seg of segments) {
      const cx = cosA * seg.halfW;
      const cy = sinA * seg.halfW;

      positions.push(
        -cx, -cy, seg.z0,
         cx,  cy, seg.z0,
         cx,  cy, seg.z1,
        -cx, -cy, seg.z1
      );
      for (let k = 0; k < 4; k++) normals.push(nx, ny, 0);
      uvs.push(
        seg.u0, vBot,
        seg.u0, vTop,
        seg.u1, vTop,
        seg.u1, vBot
      );
      indices.push(
        vertBase, vertBase + 1, vertBase + 2,
        vertBase, vertBase + 2, vertBase + 3
      );
      vertBase += 4;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

/**
 * Builds 3 crossed longitudinal planes around the +Z axis displaying the full
 * fiery metallic pellet-spread cone (`projectile_shotgun_pellets.jpg`) erupting
 * from the shotgun muzzle (z = 0) outward into the spread field (z = 6.2).
 */
function buildShotgunBlastConeGeo(): THREE.BufferGeometry {
  const zBack = 0.0;
  const zFront = 6.2;
  const halfW = 1.18;
  const uBack = 0.08;
  const uFront = 0.96;
  const vBot = 0.07;
  const vTop = 0.95;
  const angles = [0, Math.PI / 3, (2 * Math.PI) / 3];

  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i < angles.length; i++) {
    const a = angles[i];
    const cx = Math.cos(a) * halfW;
    const cy = Math.sin(a) * halfW;
    const nx = -Math.sin(a);
    const ny = Math.cos(a);
    const base = i * 4;

    positions.push(
      -cx, -cy, zBack,
       cx,  cy, zBack,
       cx,  cy, zFront,
      -cx, -cy, zFront
    );
    for (let k = 0; k < 4; k++) normals.push(nx, ny, 0);
    uvs.push(
      uBack,  vBot,
      uBack,  vTop,
      uFront, vTop,
      uFront, vBot
    );
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

/**
 * Builds 3 crossed longitudinal planes around the +Z axis mapped to an isolated
 * fiery-trailed metallic pellet streak from `projectile_shotgun_pellets.jpg`.
 */
function buildShotgunPelletGeo(): THREE.BufferGeometry {
  const zBack = -0.82;
  const zFront = 0.16;
  const halfW = 0.15;
  const uBack = 0.81;
  const uFront = 0.95;
  const vBot = 0.595;
  const vTop = 0.655;
  const angles = [0, Math.PI / 3, (2 * Math.PI) / 3];

  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i < angles.length; i++) {
    const a = angles[i];
    const cx = Math.cos(a) * halfW;
    const cy = Math.sin(a) * halfW;
    const nx = -Math.sin(a);
    const ny = Math.cos(a);
    const base = i * 4;

    positions.push(
      -cx, -cy, zBack,
       cx,  cy, zBack,
       cx,  cy, zFront,
      -cx, -cy, zFront
    );
    for (let k = 0; k < 4; k++) normals.push(nx, ny, 0);
    uvs.push(
      uBack,  vBot,
      uBack,  vTop,
      uFront, vTop,
      uFront, vBot
    );
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

/**
 * Additive-blended ShaderMaterial with `fog: false` and smooth dark-floor keying
 * so black-background VFX textures never show fog-tinted rectangular cards.
 */
function createAdditiveKeyedMaterial(
  map: THREE.Texture,
  boost = 1.25,
  opacity = 1.0
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    fog: false,
    uniforms: {
      uMap: { value: map },
      uOpacity: { value: opacity },
      uBoost: { value: boost },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform float uOpacity;
      uniform float uBoost;
      varying vec2 vUv;
      void main() {
        vec3 tex = texture2D(uMap, vUv).rgb;
        float luma = max(tex.r, max(tex.g, tex.b));
        float key = smoothstep(0.05, 0.22, luma);
        float alpha = key * uOpacity;
        if (alpha < 0.002) discard;
        gl_FragColor = vec4(tex * uBoost * key, alpha);
      }
    `,
  });
}

/**
 * Builds a 3D inner plasma core sphere whose UVs sample the fiery molten orb
 * center ([0.26..0.74]) of `enemy_plasma_core.jpg` so the core has rich 3D volume.
 */
function buildEnemyPlasmaCoreGeo(radius = 0.21): THREE.SphereGeometry {
  const geo = new THREE.SphereGeometry(radius, 12, 10);
  const uv = geo.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) {
    const u = uv.getX(i);
    const v = uv.getY(i);
    uv.setXY(i, 0.26 + u * 0.48, 0.26 + v * 0.48);
  }
  uv.needsUpdate = true;
  return geo;
}

/**
 * Camera-facing billboard ShaderMaterial for enemy plasma orb projectiles using
 * `enemy_plasma_core.jpg`. Applies additive blending, dark-floor luma keying,
 * smooth radial vignette, and gentle view-plane rotation so the fiery red/violet
 * lightning orb glows cleanly with zero rectangular card edges.
 */
function createEnemyPlasmaHaloMaterial(
  map: THREE.Texture,
  tintHex = 0xffffff,
  boost = 1.48,
  scale = 1.24
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    fog: false,
    uniforms: {
      uMap: { value: map },
      uTint: { value: new THREE.Color(tintHex) },
      uBoost: { value: boost },
      uOpacity: { value: 1.0 },
      uScale: { value: scale },
      uTime: { value: 0.0 },
    },
    vertexShader: /* glsl */ `
      uniform float uScale;
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mvCenter = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float seed = modelMatrix[3].x * 0.65 + modelMatrix[3].z * 0.45;
        float ang = uTime * 2.6 + seed;
        float c = cos(ang);
        float s = sin(ang);
        vec2 off = position.xy * uScale;
        mvCenter.xy += vec2(off.x * c - off.y * s, off.x * s + off.y * c);
        gl_Position = projectionMatrix * mvCenter;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform vec3 uTint;
      uniform float uBoost;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float r = length((vUv - 0.5) * 2.0);
        float radialMask = 1.0 - smoothstep(0.58, 0.98, r);
        vec3 tex = texture2D(uMap, vUv).rgb;
        float luma = max(tex.r, max(tex.g, tex.b));
        float key = smoothstep(0.11, 0.30, luma);
        float alpha = key * radialMask * uOpacity;
        if (alpha < 0.002) discard;
        gl_FragColor = vec4(tex * uTint * uBoost * key * radialMask, alpha);
      }
    `,
  });
}

/** Remaps cylindrical side + circular cap UVs onto a UV atlas rectangle + optional cap circles. */
function remapCylinderAtlasUVs(
  geo: THREE.CylinderGeometry,
  sideRect: { u0: number; v0: number; u1: number; v1: number },
  topCap?: { uc: number; vc: number; ru: number; rv: number },
  botCap?: { uc: number; vc: number; ru: number; rv: number }
): void {
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const norm = geo.attributes.normal as THREE.BufferAttribute;
  const uv = geo.attributes.uv as THREE.BufferAttribute;
  const du = sideRect.u1 - sideRect.u0;
  const dv = sideRect.v1 - sideRect.v0;

  for (let i = 0; i < uv.count; i++) {
    const ny = norm.getY(i);
    const u = uv.getX(i);
    const v = uv.getY(i);
    if (Math.abs(ny) < 0.7) {
      uv.setXY(i, sideRect.u0 + u * du, sideRect.v0 + v * dv);
    } else if (ny > 0 && topCap) {
      const dx = (u - 0.5) * 2;
      const dy = (v - 0.5) * 2;
      uv.setXY(i, topCap.uc + dx * topCap.ru, topCap.vc + dy * topCap.rv);
    } else if (ny < 0 && botCap) {
      const dx = (u - 0.5) * 2;
      const dy = (v - 0.5) * 2;
      uv.setXY(i, botCap.uc + dx * botCap.ru, botCap.vc + dy * botCap.rv);
    } else {
      // Fallback: sample center of side panel so no stray atlas background appears
      uv.setXY(i, sideRect.u0 + du * 0.5, sideRect.v0 + dv * 0.5);
    }
    void pos;
  }
  uv.needsUpdate = true;
}

/**
 * Builds the conical rocket nosecone mapped cleanly onto the top-left riveted fan
 * unwrap in projectile_rocket_sheet.jpg (orange warhead tip at apex, riveted hull at base).
 */
function buildRocketNoseconeGeo(): THREE.ConeGeometry {
  const geo = new THREE.ConeGeometry(0.108, 0.32, 16, 4, false);
  const norm = geo.attributes.normal as THREE.BufferAttribute;
  const uv = geo.attributes.uv as THREE.BufferAttribute;

  const uc = 0.155;
  const vc = 0.962;
  const aspect = 16 / 9;
  const rInner = 0.030;
  const rOuter = 0.326;
  const angStart = (-135 * Math.PI) / 180;
  const angEnd = (-20 * Math.PI) / 180;

  for (let i = 0; i < uv.count; i++) {
    const ny = norm.getY(i);
    const u = uv.getX(i);
    const v = uv.getY(i);
    if (ny < -0.8) {
      // Flat underside hidden against rocket body
      uv.setXY(i, 0.54, 0.50);
    } else {
      // v = 1 at cone apex (orange tip), v = 0 at cone base (riveted outer arc)
      const r = rInner + (1 - v) * (rOuter - rInner);
      const ang = angStart + u * (angEnd - angStart);
      const outU = uc + (r * Math.cos(ang)) / aspect;
      const outV = vc + r * Math.sin(ang);
      uv.setXY(i, outU, outV);
    }
  }
  uv.needsUpdate = true;
  geo.rotateX(Math.PI / 2);
  return geo;
}

/**
 * Builds the rounded ogive warhead dome for the 40mm industrial grenade,
 * mapped cleanly onto the top-center weathered yellow/red `HE-40G FRAG-MKII`
 * fan island in projectile_grenade_sheet.jpg (riveted rim & radiation icons at base,
 * stencil & red warhead band tapering toward the fuse apex).
 */
function buildGrenadeDomeGeo(): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.118, 0.000),
    new THREE.Vector2(0.116, 0.028),
    new THREE.Vector2(0.106, 0.058),
    new THREE.Vector2(0.088, 0.086),
    new THREE.Vector2(0.068, 0.105),
    new THREE.Vector2(0.052, 0.116),
  ];
  const geo = new THREE.LatheGeometry(pts, 18);
  const uv = geo.attributes.uv as THREE.BufferAttribute;

  const uc = 0.538;
  const vc = 1.028;
  const aspect = 16 / 9;
  const rInner = 0.082;
  const rOuter = 0.278;
  const angStart = (-134 * Math.PI) / 180;
  const angEnd = (-46 * Math.PI) / 180;

  for (let i = 0; i < uv.count; i++) {
    const u = uv.getX(i);
    const v = uv.getY(i);
    // v = 0 at dome base (rOuter: riveted rim & radiation icons), v = 1 at apex (rInner: red band)
    const r = rOuter - v * (rOuter - rInner);
    const ang = angStart + u * (angEnd - angStart);
    const outU = uc + (r * Math.cos(ang)) / aspect;
    const outV = vc + r * Math.sin(ang);
    uv.setXY(i, outU, outV);
  }
  uv.needsUpdate = true;
  return geo;
}

/**
 * Builds a single thin 3D swept-back stabilizer fin prism extending along +X
 * from the rocket body, with both faces UV-mapped onto the top-right fin island
 * (riveted plate, yellow edge stripes, and chevrons).
 */
function buildRocketFinGeo(): THREE.BufferGeometry {
  const rIn = 0.092;
  const rOut = 0.255;
  const zRootFront = -0.04;
  const zRootBack = -0.34;
  const zTipFront = -0.15;
  const zTipBack = -0.35;
  const halfT = 0.011;

  // 4 fin profile corners (x = radial, z = longitudinal) + matching atlas UVs
  const profile: Array<[number, number, number, number]> = [
    [rIn, zRootFront, 0.606, 0.955],
    [rIn, zRootBack, 0.642, 0.778],
    [rOut, zTipBack, 0.507, 0.790],
    [rOut, zTipFront, 0.484, 0.908],
  ];

  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];

  const pushTri = (
    a: [number, number, number],
    b: [number, number, number],
    c: [number, number, number],
    uva: [number, number],
    uvb: [number, number],
    uvc: [number, number],
    n: [number, number, number]
  ): void => {
    positions.push(...a, ...b, ...c);
    normals.push(...n, ...n, ...n);
    uvs.push(...uva, ...uvb, ...uvc);
  };

  // Top (+Y) face
  const p = profile;
  pushTri(
    [p[0][0], halfT, p[0][1]],
    [p[1][0], halfT, p[1][1]],
    [p[2][0], halfT, p[2][1]],
    [p[0][2], p[0][3]],
    [p[1][2], p[1][3]],
    [p[2][2], p[2][3]],
    [0, 1, 0]
  );
  pushTri(
    [p[0][0], halfT, p[0][1]],
    [p[2][0], halfT, p[2][1]],
    [p[3][0], halfT, p[3][1]],
    [p[0][2], p[0][3]],
    [p[2][2], p[2][3]],
    [p[3][2], p[3][3]],
    [0, 1, 0]
  );

  // Bottom (-Y) face
  pushTri(
    [p[0][0], -halfT, p[0][1]],
    [p[2][0], -halfT, p[2][1]],
    [p[1][0], -halfT, p[1][1]],
    [p[0][2], p[0][3]],
    [p[2][2], p[2][3]],
    [p[1][2], p[1][3]],
    [0, -1, 0]
  );
  pushTri(
    [p[0][0], -halfT, p[0][1]],
    [p[3][0], -halfT, p[3][1]],
    [p[2][0], -halfT, p[2][1]],
    [p[0][2], p[0][3]],
    [p[3][2], p[3][3]],
    [p[2][2], p[2][3]],
    [0, -1, 0]
  );

  // Perimeter rim edges
  for (let i = 0; i < 4; i++) {
    const cur = p[i];
    const nxt = p[(i + 1) % 4];
    const dx = nxt[0] - cur[0];
    const dz = nxt[1] - cur[1];
    const len = Math.hypot(dx, dz) || 1;
    const nx = dz / len;
    const nz = -dx / len;
    pushTri(
      [cur[0], halfT, cur[1]],
      [cur[0], -halfT, cur[1]],
      [nxt[0], -halfT, nxt[1]],
      [cur[2], cur[3]],
      [cur[2], cur[3]],
      [nxt[2], nxt[3]],
      [nx, 0, nz]
    );
    pushTri(
      [cur[0], halfT, cur[1]],
      [nxt[0], -halfT, nxt[1]],
      [nxt[0], halfT, nxt[1]],
      [cur[2], cur[3]],
      [nxt[2], nxt[3]],
      [nxt[2], nxt[3]],
      [nx, 0, nz]
    );
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  return geo;
}

/** Builds the flared burnt-bronze thruster nozzle bell mapped onto the rocket UV sheet. */
function buildRocketNozzleGeo(): THREE.CylinderGeometry {
  const geo = new THREE.CylinderGeometry(0.070, 0.114, 0.21, 14, 1, true);
  const uv = geo.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) {
    const u = uv.getX(i);
    const v = uv.getY(i);
    // v = 1 at narrow front collar (u = 0.638), v = 0 at flared rear rim (u = 0.716)
    const atlasU = 0.716 - v * (0.716 - 0.638);
    // Mirror u smoothly across the thruster bell width (v = 0.055..0.285)
    const tri = 1 - Math.abs(u * 2 - 1);
    const atlasV = 0.055 + tri * (0.285 - 0.055);
    uv.setXY(i, atlasU, atlasV);
  }
  uv.needsUpdate = true;
  geo.rotateX(Math.PI / 2);
  return geo;
}

export interface BeamFX {
  group: THREE.Group;
  coreMat: THREE.MeshBasicMaterial;
  ribbonMat: THREE.ShaderMaterial;
  ribbonMesh: THREE.Mesh;
  life: number;
  maxLife: number;
}

export interface ShotgunBlastFX {
  mesh: THREE.Mesh;
  mat: THREE.ShaderMaterial;
  dir: THREE.Vector3;
  life: number;
  maxLife: number;
}

export interface ExplosionFX {
  mesh: THREE.Mesh;
  life: number;
  maxLife: number;
  maxScale: number;
}

interface TrailPuff {
  mesh: THREE.Mesh;
  life: number;
  maxLife: number;
}

interface SmokePuffFX {
  sprite: THREE.Sprite;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
  startScale: number;
  endScale: number;
  maxOpacity: number;
  buoyancy: number;
  spin: number;
}

interface SpriteFX {
  sprite: THREE.Sprite;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
  startScale: number;
  endScale: number;
  maxOpacity: number;
  gravity: number;
  drag: number;
  spin: number;
  fadePow: number;
}

interface ShockwaveFX {
  mesh: THREE.Mesh;
  life: number;
  maxLife: number;
  maxScale: number;
}

const FX_ATLAS_COLS = 5;
const FX_ATLAS_ROWS = 3;

/**
 * Creates lightweight Texture views into each cell of the 5x3 FX particle atlas
 * (`assets/textures/fx_particles_atlas.png`), sharing one underlying GPU image source.
 */
function sliceFxAtlasCells(atlas: THREE.Texture): THREE.Texture[][] {
  const insetU = 0.006;
  const insetV = 0.008;
  const cellW = 1 / FX_ATLAS_COLS;
  const cellH = 1 / FX_ATLAS_ROWS;
  const rows: THREE.Texture[][] = [];

  for (let r = 0; r < FX_ATLAS_ROWS; r++) {
    const rowArr: THREE.Texture[] = [];
    for (let c = 0; c < FX_ATLAS_COLS; c++) {
      const t = atlas.clone();
      t.colorSpace = THREE.SRGBColorSpace;
      t.wrapS = THREE.ClampToEdgeWrapping;
      t.wrapT = THREE.ClampToEdgeWrapping;
      t.repeat.set(cellW - insetU * 2, cellH - insetV * 2);
      // flipY=true: row 0 is at the top (v = 1 - cellH), row 2 is at the bottom (v = 0)
      t.offset.set(
        c * cellW + insetU,
        (FX_ATLAS_ROWS - 1 - r) * cellH + insetV
      );
      t.needsUpdate = true;
      rowArr.push(t);
    }
    rows.push(rowArr);
  }
  return rows;
}

export interface SlotAmmoState {
  mag: number;
  maxMag: number;
  reserve: number;
  maxReserve: number;
  reloadTimer: number;
  reloadDuration: number;
}

export class WeaponSystem {
  public loadout: WeaponId[] = ['blaster', 'rocket', 'railgun'];
  public activeIndex = 0;
  public cooldowns: number[] = [0, 0, 0];
  public ammoStates: SlotAmmoState[] = [];
  public viewRoot = new THREE.Group();
  public projectiles: Projectile[] = [];
  public ejectedShells: EjectedShell[] = [];
  public beams: BeamFX[] = [];
  public explosions: ExplosionFX[] = [];

  private ammoMult = 1.0;
  private shotgunBlasts: ShotgunBlastFX[] = [];
  private trails: TrailPuff[] = [];
  private particles: ImpactParticles;
  private smokePuffs: SmokePuffFX[] = [];
  private fxSprites: SpriteFX[] = [];
  private shockwaves: ShockwaveFX[] = [];
  private fxWarmSparks: THREE.Texture[] = [];
  private fxBlueSpark!: THREE.Texture;
  private fxSmokeTextures: THREE.Texture[] = [];
  private fxFlameTextures: THREE.Texture[] = [];
  private fxExplosionCloudTex!: THREE.Texture;
  private fxExplosionBurstTex!: THREE.Texture;
  private modelsById: Record<WeaponId, THREE.Object3D>;
  private chaingunBarrels: THREE.Object3D | null = null;
  private chaingunSpinSpeed = 0;
  private grenadeDrum: THREE.Object3D | null = null;
  private grenadeDrumAngle = 0;
  private grenadeDrumTarget = 0;
  private railgunGlowMats: THREE.MeshStandardMaterial[] = [];
  private railgunGlowPhase = 0;
  private railgunDischarge = 0;

  private muzzleGroup = new THREE.Group();
  private muzzleLight: THREE.PointLight;
  private muzzleMat: THREE.MeshBasicMaterial;
  private muzzleTimer = 0;
  private muzzlePeakIntensity = 1.4;
  private recoil = 0;
  private recoilPitch = 0;
  private bobPhase = 0;
  private swayX = 0;
  private swayY = 0;
  private landDip = 0;
  private restX=0.28;
  private restY=-0.24;

  setAspect(aspect:number){
    const portrait=THREE.MathUtils.clamp((0.91-aspect)/0.49,0,1);
    this.restX=0.28-0.119*portrait;
    this.restY=-0.24-0.063*portrait;
    this.viewRoot.position.x=this.muzzleLight.position.x=this.restX;
    this.viewRoot.position.y=this.restY;
  }

  resetPose(){
    this.muzzleTimer=this.recoil=this.recoilPitch=this.swayX=this.swayY=this.landDip=this.bobPhase=0;
    this.muzzleGroup.visible=false;
    this.muzzleLight.intensity=0;
    this.viewRoot.position.set(this.restX,this.restY,-0.5);
    this.viewRoot.rotation.set(0,0,0);
    this.cooldowns.fill(0);
  }

  private scene: THREE.Scene;

  // Blaster electric energy bolt (additive crossed planes + bright front core)
  private blasterEnergyGeo = buildBlasterEnergyGeo();
  private blasterEnergyMat: THREE.MeshBasicMaterial;
  private blasterCoreGeo = new THREE.SphereGeometry(0.048, 8, 8);
  private blasterCoreMat = new THREE.MeshBasicMaterial({
    color: 0xfff4b8,
    transparent: true,
    opacity: 0.92,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  // Railgun glowing blue spiral energy beam texture & warmup geometry/material
  private railgunBeamTex: THREE.Texture;
  private railgunWarmupGeo = buildRailgunBeamRibbonGeo(12);
  private railgunWarmupMat: THREE.ShaderMaterial;

  // Shotgun fiery metallic pellet spread cone & individual pellet streaks
  private shotgunPelletsTex: THREE.Texture;
  private shotgunBlastConeGeo = buildShotgunBlastConeGeo();
  private shotgunPelletGeo = buildShotgunPelletGeo();
  private shotgunPelletMat: THREE.ShaderMaterial;
  private shotgunPelletCoreGeo = new THREE.SphereGeometry(0.034, 6, 6);
  private shotgunPelletCoreMat = new THREE.MeshBasicMaterial({
    color: 0xffd28a,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
  });

  // Ejected 12-GA HE shotgun shell (red hull + gleaming brass base)
  private shellHullGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.078, 14, 1, false);
  private shellBrassGeo = new THREE.CylinderGeometry(0.0265, 0.0265, 0.030, 14, 1, false);
  private shellHullMat: THREE.MeshStandardMaterial;
  private shellBrassMat: THREE.MeshStandardMaterial;

  // Ejected 7.62mm chaingun brass/steel shell casing
  private chaingunShellGeo = buildChaingunShellGeo();
  private chaingunShellMat: THREE.MeshStandardMaterial;

  // Chaingun heavy amber-orange tracer
  private chaingunTracerGeo = new THREE.CylinderGeometry(0.026, 0.026, 1.45, 6);
  private chaingunTracerMat = new THREE.MeshBasicMaterial({ color: 0xfdba74 });

  // 3D Textured ROCKET-HE 04 Missile geometries & materials
  private missileBodyGeo = new THREE.CylinderGeometry(0.105, 0.112, 0.68, 16, 1, false);
  private missileConeGeo = buildRocketNoseconeGeo();
  private missileFinGeo = buildRocketFinGeo();
  private missileNozzleGeo = buildRocketNozzleGeo();
  private missileFlameGeo = new THREE.ConeGeometry(0.078, 0.28, 10);
  private missileSheetMat: THREE.MeshStandardMaterial;
  private missileNozzleMat: THREE.MeshStandardMaterial;
  private missileFlameMat = new THREE.MeshBasicMaterial({
    color: 0xffa838,
    transparent: true,
    opacity: 0.92,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  // 3D Textured 40mm HE-40G FRAG-MKII Industrial Grenade geometries & materials
  private grenadeBodyGeo = new THREE.CylinderGeometry(0.118, 0.114, 0.22, 18, 1, false);
  private grenadeRingGeo = new THREE.CylinderGeometry(0.126, 0.126, 0.038, 18, 1, false);
  private grenadeDomeGeo = buildGrenadeDomeGeo();
  private grenadeFuseGeo = new THREE.CylinderGeometry(0.048, 0.056, 0.028, 16, 1, false);
  private grenadeBaseGeo = new THREE.CylinderGeometry(0.098, 0.092, 0.032, 16, 1, false);
  private grenadeLedGeo = new THREE.TorusGeometry(0.054, 0.0085, 6, 16);
  private grenadeSheetMat: THREE.MeshStandardMaterial;
  private grenadeMetalMat: THREE.MeshStandardMaterial;
  private grenadeGlowMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: new THREE.Color(0xf59e0b),
    emissiveIntensity: 1.8,
    roughness: 0.2,
  });

  private trailGeo = new THREE.SphereGeometry(0.11, 6, 6);
  private shockwaveGeo = new THREE.TorusGeometry(0.65, 0.06, 8, 24);
  private expGeo = new THREE.SphereGeometry(1.0, 14, 12);

  // Enemy fiery red/violet plasma orb projectiles (`enemy_plasma_core.jpg`)
  private enemyPlasmaCoreGeo = buildEnemyPlasmaCoreGeo(0.21);
  private enemyPlasmaHaloGeo = new THREE.PlaneGeometry(1.0, 1.0);
  private enemyPlasmaCoreMat: THREE.MeshBasicMaterial;
  private enemyPlasmaCoreRapidMat: THREE.MeshBasicMaterial;
  private enemyPlasmaHaloMat: THREE.ShaderMaterial;
  private enemyPlasmaHaloRapidMat: THREE.ShaderMaterial;

  // Enemy crimson tracking laser beam (`enemy_tracking_laser.jpg`)
  private enemyTrackingLaserTex: THREE.Texture;
  private enemyLaserWarmupGeo = buildTrackingLaserRibbonGeo(12, 0.56);
  private enemyLaserWarmupMat: THREE.ShaderMaterial;

  private muzzleOffsets: Record<WeaponId, THREE.Vector3> = {
    blaster: new THREE.Vector3(0, 0.032, -0.58),
    shotgun: new THREE.Vector3(0, 0.050, -0.66),
    rocket: new THREE.Vector3(0, 0.055, -0.64),
    railgun: new THREE.Vector3(0, 0.042, -0.74),
    grenade: new THREE.Vector3(0, 0.052, -0.58),
    chaingun: new THREE.Vector3(0, 0.022, -0.78),
  };

  constructor(
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    templates: Record<WeaponId, THREE.Object3D>,
    projectileTextures: ProjectileTextures
  ) {
    this.scene = scene;
    this.particles=new ImpactParticles(scene);

    // 1. Blaster electric energy material (black backdrop vanishes cleanly via AdditiveBlending)
    this.blasterEnergyMat = new THREE.MeshBasicMaterial({
      map: projectileTextures.blasterEnergy,
      color: 0xffffff,
      transparent: true,
      opacity: 1.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });

    // 1b. Railgun blue spiral beam texture & additive black-keyed warmup material
    this.railgunBeamTex = projectileTextures.railgunBeam;
    this.railgunWarmupMat = createAdditiveKeyedMaterial(this.railgunBeamTex, 1.45, 1.0);

    // 1c. Shotgun fiery metallic pellet spread texture & additive black-keyed pellet material
    this.shotgunPelletsTex = projectileTextures.shotgunPellets;
    this.shotgunPelletMat = createAdditiveKeyedMaterial(this.shotgunPelletsTex, 1.4, 1.0);

    // 1d. Enemy fiery plasma orb materials (3D molten core + additive billboard lightning corona)
    this.enemyPlasmaCoreMat = new THREE.MeshBasicMaterial({
      map: projectileTextures.enemyPlasmaCore,
      color: 0xffffff,
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    this.enemyPlasmaCoreRapidMat = new THREE.MeshBasicMaterial({
      map: projectileTextures.enemyPlasmaCore,
      color: 0xffcc77,
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    this.enemyPlasmaHaloMat = createEnemyPlasmaHaloMaterial(
      projectileTextures.enemyPlasmaCore,
      0xffffff,
      1.52,
      1.26
    );
    this.enemyPlasmaHaloRapidMat = createEnemyPlasmaHaloMaterial(
      projectileTextures.enemyPlasmaCore,
      0xffcc77,
      1.48,
      1.08
    );

    // 1e. Enemy crimson tracking laser beam texture & warmup shader material
    this.enemyTrackingLaserTex = projectileTextures.enemyTrackingLaser;
    this.enemyLaserWarmupMat = createTrackingLaserMaterial(this.enemyTrackingLaserTex, {
      boost: 1.85,
      opacity: 1.0,
      beamLen: 12,
      scrollSpeed: 3.4,
    });

    // 1d. Slice 5x3 Weld Sparks & FX Particles atlas into reusable sub-texture views
    const fxCells = sliceFxAtlasCells(projectileTextures.fxParticlesAtlas);
    this.fxWarmSparks = [
      fxCells[0][0], // golden directional weld spark spray
      fxCells[0][2], // golden upward spark fan
      fxCells[0][3], // fine white-gold arc weld sparks
      fxCells[0][4], // radial golden ember scatter
      fxCells[1][0], // radial bright star spark burst
      fxCells[1][1], // hot scattered amber sparks
    ];
    this.fxBlueSpark = fxCells[0][1]; // electric blue-white spark spray (railgun / energy)
    this.fxSmokeTextures = [
      fxCells[1][3], // soft grey-brown industrial smoke puff
      fxCells[2][1], // pale grey rising smoke wisp
      fxCells[2][2], // dark thick billowing smoke plume
    ];
    this.fxFlameTextures = [
      fxCells[1][2], // fast diagonal fiery ember streak
      fxCells[1][4], // orange fire flame tongue
      fxCells[2][0], // diagonal fiery spark comet
    ];
    this.fxExplosionCloudTex = fxCells[2][3]; // fiery smoke-and-ember explosion cloud
    this.fxExplosionBurstTex = fxCells[2][4]; // radial orange-yellow explosion starburst

    // 2. ROCKET-HE 04 UV-mapped materials & cylinder UVs
    remapCylinderAtlasUVs(
      this.missileBodyGeo,
      { u0: 0.012, v0: 0.025, u1: 0.495, v1: 0.595 },
      { uc: 0.54, vc: 0.50, ru: 0.022, rv: 0.036 },
      { uc: 0.54, vc: 0.50, ru: 0.022, rv: 0.036 }
    );
    this.missileBodyGeo.rotateX(Math.PI / 2);
    this.missileFlameGeo.rotateX(-Math.PI / 2);

    this.missileSheetMat = new THREE.MeshStandardMaterial({
      map: projectileTextures.rocketSheet,
      metalness: 0.62,
      roughness: 0.36,
    });
    this.missileNozzleMat = new THREE.MeshStandardMaterial({
      map: projectileTextures.rocketSheet,
      metalness: 0.78,
      roughness: 0.32,
      side: THREE.DoubleSide,
    });

    // 2b. 40mm HE-40G FRAG-MKII Grenade UV-mapped geometries & materials
    remapCylinderAtlasUVs(
      this.grenadeBodyGeo,
      { u0: 0.010, v0: 0.515, u1: 0.318, v1: 0.930 },
      { uc: 0.854, vc: 0.740, ru: 0.039, rv: 0.069 },
      { uc: 0.854, vc: 0.740, ru: 0.039, rv: 0.069 }
    );
    remapCylinderAtlasUVs(
      this.grenadeRingGeo,
      { u0: 0.548, v0: 0.466, u1: 0.750, v1: 0.492 },
      { uc: 0.854, vc: 0.740, ru: 0.039, rv: 0.069 },
      { uc: 0.854, vc: 0.740, ru: 0.039, rv: 0.069 }
    );
    remapCylinderAtlasUVs(
      this.grenadeFuseGeo,
      { u0: 0.548, v0: 0.466, u1: 0.750, v1: 0.492 },
      { uc: 0.854, vc: 0.905, ru: 0.039, rv: 0.069 },
      { uc: 0.854, vc: 0.905, ru: 0.039, rv: 0.069 }
    );
    remapCylinderAtlasUVs(
      this.grenadeBaseGeo,
      { u0: 0.548, v0: 0.466, u1: 0.750, v1: 0.492 },
      { uc: 0.854, vc: 0.740, ru: 0.039, rv: 0.069 },
      { uc: 0.854, vc: 0.740, ru: 0.039, rv: 0.069 }
    );
    this.grenadeLedGeo.rotateX(Math.PI / 2);

    this.grenadeSheetMat = new THREE.MeshStandardMaterial({
      map: projectileTextures.grenadeSheet,
      metalness: 0.62,
      roughness: 0.36,
    });
    this.grenadeMetalMat = new THREE.MeshStandardMaterial({
      map: projectileTextures.grenadeSheet,
      metalness: 0.80,
      roughness: 0.28,
    });

    // 3. 12-GA HE Shotgun ejected shell UV-mapped geometries & materials
    remapCylinderAtlasUVs(
      this.shellHullGeo,
      { u0: 0.042, v0: 0.360, u1: 0.303, v1: 0.646 },
      { uc: 0.832, vc: 0.895, ru: 0.038, rv: 0.068 },
      { uc: 0.355, vc: 0.895, ru: 0.038, rv: 0.068 }
    );
    remapCylinderAtlasUVs(
      this.shellBrassGeo,
      { u0: 0.772, v0: 0.254, u1: 0.876, v1: 0.306 },
      { uc: 0.355, vc: 0.895, ru: 0.038, rv: 0.068 },
      { uc: 0.355, vc: 0.895, ru: 0.039, rv: 0.070 }
    );
    this.shellHullMat = new THREE.MeshStandardMaterial({
      map: projectileTextures.shotgunShellSheet,
      metalness: 0.22,
      roughness: 0.42,
    });
    this.shellBrassMat = new THREE.MeshStandardMaterial({
      map: projectileTextures.shotgunShellSheet,
      metalness: 0.86,
      roughness: 0.24,
    });

    // 3b. 7.62mm Chaingun ejected brass/steel shell casing material
    this.chaingunShellMat = new THREE.MeshStandardMaterial({
      map: projectileTextures.chaingunShellSheet,
      metalness: 0.86,
      roughness: 0.26,
      side: THREE.DoubleSide,
    });

    this.chaingunTracerGeo.rotateX(Math.PI / 2);

    this.viewRoot.position.set(0.28, -0.24, -0.50);
    camera.add(this.viewRoot);

    this.muzzleLight = new THREE.PointLight(0xffe033, 0, 7, 2);
    this.muzzleLight.position.set(0.28, -0.15, -1.15);
    camera.add(this.muzzleLight);

    const ids: WeaponId[] = ['blaster', 'shotgun', 'rocket', 'railgun', 'grenade', 'chaingun'];
    const map = {} as Record<WeaponId, THREE.Object3D>;
    for (const id of ids) {
      const m = templates[id].clone(true);
      m.visible = false;
      m.traverse((c) => {
        if ((c as THREE.Mesh).isMesh) {
          c.castShadow = false;
          c.receiveShadow = false;
        }
      });
      if (id === 'chaingun') {
        this.chaingunBarrels = m.getObjectByName('Chaingun_Barrels') ?? null;
      } else if (id === 'grenade') {
        this.grenadeDrum = m.getObjectByName('Grenade_Drum') ?? null;
      } else if (id === 'railgun') {
        m.traverse((c) => {
          if (!(c as THREE.Mesh).isMesh) return;
          const mesh = c as THREE.Mesh;
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          const cloned = mats.map((mat) => {
            if (mat instanceof THREE.MeshStandardMaterial && mat.name.startsWith('RailgunSheetGlow')) {
              const mc = mat.clone();
              this.railgunGlowMats.push(mc);
              return mc;
            }
            return mat;
          });
          mesh.material = Array.isArray(mesh.material) ? cloned : cloned[0];
        });
      }
      this.viewRoot.add(m);
      map[id] = m;
    }
    this.modelsById = map;

    this.muzzleMat = new THREE.MeshBasicMaterial({
      color: 0xffe033,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const flashCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), this.muzzleMat);
    const flashSpikeH = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.045, 0.045), this.muzzleMat);
    const flashSpikeV = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.32, 0.045), this.muzzleMat);
    const flashSpikeD = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.035, 0.035), this.muzzleMat);
    flashSpikeD.rotation.z = Math.PI / 4;
    this.muzzleGroup.add(flashCore, flashSpikeH, flashSpikeV, flashSpikeD);
    this.muzzleGroup.position.copy(this.muzzleOffsets.blaster);
    this.muzzleGroup.visible = false;
    this.viewRoot.add(this.muzzleGroup);

    this.setLoadout(['blaster', 'rocket', 'railgun'], 1.0);
  }

  // Keep the two sprite programs linked between hits, including the first shot.
  private referenceSprites?: THREE.Object3D[];
  /** Representative projectile & shell meshes for pre-gameplay WebGL shader warm-up. */
  public getWarmupMeshes(): THREE.Object3D[] {
    return this.referenceSprites??=[
      new THREE.Mesh(this.chaingunTracerGeo,this.chaingunTracerMat),
      new THREE.Mesh(this.shockwaveGeo,new THREE.MeshBasicMaterial({
        color:0xff7832,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,
      })),
      new THREE.Mesh(this.blasterEnergyGeo, this.blasterEnergyMat),
      new THREE.Mesh(this.blasterCoreGeo, this.blasterCoreMat),
      new THREE.Mesh(this.railgunWarmupGeo, this.railgunWarmupMat),
      new THREE.Mesh(this.enemyPlasmaCoreGeo, this.enemyPlasmaCoreMat),
      new THREE.Mesh(this.enemyPlasmaHaloGeo, this.enemyPlasmaHaloMat),
      new THREE.Mesh(this.enemyLaserWarmupGeo, this.enemyLaserWarmupMat),
      new THREE.Mesh(this.shotgunBlastConeGeo, this.shotgunPelletMat),
      new THREE.Mesh(this.shotgunPelletGeo, this.shotgunPelletMat),
      new THREE.Mesh(this.shotgunPelletCoreGeo, this.shotgunPelletCoreMat),
      new THREE.Mesh(this.missileBodyGeo, this.missileSheetMat),
      new THREE.Mesh(this.missileNozzleGeo, this.missileNozzleMat),
      new THREE.Mesh(this.missileFlameGeo, this.missileFlameMat),
      new THREE.Mesh(this.grenadeBodyGeo, this.grenadeSheetMat),
      new THREE.Mesh(this.grenadeDomeGeo, this.grenadeSheetMat),
      new THREE.Mesh(this.grenadeFuseGeo, this.grenadeMetalMat),
      new THREE.Mesh(this.grenadeLedGeo, this.grenadeGlowMat),
      new THREE.Mesh(this.shellHullGeo, this.shellHullMat),
      new THREE.Mesh(this.shellBrassGeo, this.shellBrassMat),
      new THREE.Mesh(this.chaingunShellGeo, this.chaingunShellMat),
      new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.fxWarmSparks[0],
          transparent: true,
          opacity: 0.72,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          fog: false,
        })
      ),
      new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.fxSmokeTextures[0],
          transparent: true,
          opacity: 0.55,
          depthWrite: false,
        })
      ),
    ];
  }

  public setLoadout(weaponIds: WeaponId[], ammoMult = 1.0): void {
    this.loadout = [...weaponIds];
    this.ammoMult = ammoMult;
    this.activeIndex = 0;
    this.cooldowns = this.loadout.map(() => 0);
    this.ammoStates = this.loadout.map((id) => this.makeAmmoState(id, ammoMult));
    this.syncVisibleModel();
  }

  private makeAmmoState(id: WeaponId, ammoMult: number): SlotAmmoState {
    const cfg = WEAPONS_BY_ID[id];
    const maxMag = Math.max(1, Math.round(cfg.magSize * ammoMult));
    const maxReserve = Number.isFinite(cfg.maxReserve)
      ? Math.max(maxMag, Math.round(cfg.maxReserve * ammoMult))
      : Infinity;
    return {
      mag: maxMag,
      maxMag,
      reserve: maxReserve,
      maxReserve,
      reloadTimer: 0,
      reloadDuration: cfg.reloadDuration,
    };
  }

  private syncVisibleModel(): void {
    const activeId = this.activeWeapon.id;
    for (const id of Object.keys(this.modelsById) as WeaponId[]) {
      this.modelsById[id].visible = id === activeId;
    }
    this.muzzleGroup.position.copy(this.muzzleOffsets[activeId]);
  }

  public get activeWeapon(): WeaponConfig {
    const id = this.loadout[this.activeIndex] ?? this.loadout[0] ?? 'blaster';
    return WEAPONS_BY_ID[id];
  }

  public get activeAmmo(): SlotAmmoState {
    return this.ammoStates[this.activeIndex] ?? this.ammoStates[0];
  }

  public resetAmmo(): void {
    for (let i = 0; i < this.loadout.length; i++) {
      this.ammoStates[i] = this.makeAmmoState(this.loadout[i], this.ammoMult);
      this.cooldowns[i] = 0;
    }
  }

  /** Refills reserve & tops off magazines (used by Ammo Pickups & Portals). */
  public refillAmmo(fraction = 1.0): boolean {
    let anyAdded = false;
    for (let i = 0; i < this.ammoStates.length; i++) {
      const st = this.ammoStates[i];
      if (st.mag < st.maxMag) {
        st.mag = st.maxMag;
        st.reloadTimer = 0;
        anyAdded = true;
      }
      if (Number.isFinite(st.maxReserve) && st.reserve < st.maxReserve) {
        const add = Math.max(1, Math.ceil(st.maxReserve * fraction));
        st.reserve = Math.min(st.maxReserve, st.reserve + add);
        anyAdded = true;
      }
    }
    return anyAdded;
  }

  public startReload(): boolean {
    const st = this.activeAmmo;
    if (!st || st.reloadTimer > 0 || st.mag >= st.maxMag) return false;
    if (Number.isFinite(st.reserve) && st.reserve <= 0) return false;
    st.reloadTimer = st.reloadDuration;
    this.recoilPitch = Math.max(this.recoilPitch, 0.16);
    return true;
  }

  public switchTo(index: number): void {
    const len = this.loadout.length;
    if (len === 0) return;
    const clamped = ((index % len) + len) % len;
    if (clamped === this.activeIndex) return;
    this.activeIndex = clamped;
    this.syncVisibleModel();
    this.recoil = 0.085;
    this.recoilPitch = 0.14;
  }

  public canFire(): boolean {
    const st = this.activeAmmo;
    if (!st) return false;
    return this.cooldowns[this.activeIndex] <= 0 && st.reloadTimer <= 0 && st.mag > 0;
  }

  public hasNoAmmo(): boolean {
    const st = this.activeAmmo;
    if (!st) return false;
    return st.mag <= 0 && Number.isFinite(st.reserve) && st.reserve <= 0;
  }

  /** Triggers weapon fire and returns whether auto-reload just started. */
  public triggerFire(cooldownMult: number, recoilMult = 1.0): { startedReload: boolean; weaponId: WeaponId } {
    const w = this.activeWeapon;
    const st = this.activeAmmo;
    this.cooldowns[this.activeIndex] = w.cooldown * cooldownMult;

    let startedReload = false;
    st.mag = Math.max(0, st.mag - 1);
    if (st.mag <= 0 && (!Number.isFinite(st.reserve) || st.reserve > 0)) {
      st.reloadTimer = st.reloadDuration;
      startedReload = true;
    }

    if (w.id === 'chaingun') {
      this.chaingunSpinSpeed = Math.min(28, this.chaingunSpinSpeed + 12);
    } else if (w.id === 'grenade') {
      this.grenadeDrumTarget += Math.PI / 3;
    } else if (w.id === 'railgun') {
      this.railgunDischarge = 1.0;
    }

    const kickMap: Record<WeaponId, [number, number, number, number]> = {
      blaster: [0.045, 0.075, 0.55, 1.3],
      shotgun: [0.165, 0.26, 0.92, 2.2],
      rocket: [0.18, 0.28, 0.85, 2.1],
      railgun: [0.15, 0.24, 0.80, 2.1],
      grenade: [0.15, 0.22, 0.78, 1.9],
      chaingun: [0.032, 0.048, 0.62, 1.4],
    };
    const [baseKick, basePitch, flashScale, lightInt] = kickMap[w.id];
    this.recoil = baseKick * recoilMult;
    this.recoilPitch = basePitch * recoilMult;
    if (w.id === 'blaster') {
      this.muzzleTimer = 0;
      this.muzzleGroup.visible = false;
      this.muzzleLight.intensity = 0;
    } else {
      this.muzzleTimer = w.id === 'chaingun' ? 0.045 : 0.065;
      this.muzzleGroup.position.copy(this.muzzleOffsets[w.id]);
      this.muzzleGroup.visible = true;
      const flashColor = w.id === 'shotgun' ? 0xff8c38 : w.color;
      this.muzzleMat.color.setHex(flashColor);
      this.muzzleGroup.rotation.z = Math.random() * Math.PI;
      this.muzzleGroup.scale.setScalar(flashScale);
      this.muzzleLight.color.setHex(flashColor);
      this.muzzlePeakIntensity = lightInt;
      this.muzzleLight.intensity = this.muzzlePeakIntensity;
    }

    return { startedReload, weaponId: w.id };
  }

  public triggerLanding(strength: number): void {
    this.landDip = Math.min(0.11, this.landDip + strength * 0.055);
  }

  public spawnParticles(
    pos: THREE.Vector3,
    colorHex: number,
    count = 10,
    speed = 9.5,
    gravity = 16.0
  ): void {
    const cap = Math.min(count, 16);
    for (let i = 0; i < cap; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.35) * Math.PI;
      const sp = speed * (0.45 + Math.random() * 0.85);
      this.particles.emit(pos,colorHex,Math.cos(theta)*Math.cos(phi)*sp,
        Math.abs(Math.sin(phi))*sp+1.5, Math.sin(theta)*Math.cos(phi)*sp,
        gravity,0.22+Math.random()*0.2);
    }
  }

  /** Spawns a pooled/capped billboard FX sprite (weld spark, flame, ember comet, or blast cloud). */
  private spawnFxSprite(
    pos: THREE.Vector3,
    tex: THREE.Texture,
    opts: {
      vel?: THREE.Vector3;
      startScale: number;
      endScale: number;
      maxOpacity: number;
      maxLife: number;
      additive?: boolean;
      colorHex?: number;
      gravity?: number;
      drag?: number;
      spin?: number;
      fadePow?: number;
    }
  ): void {
    if (this.fxSprites.length >= 96) return;
    const additive = opts.additive ?? true;
    const mat = new THREE.SpriteMaterial({
      map: tex,
      color: opts.colorHex ?? 0xffffff,
      transparent: true,
      opacity: opts.maxOpacity,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      depthWrite: false,
      fog: !additive,
    });
    mat.rotation = Math.random() * Math.PI * 2;
    const sprite = new THREE.Sprite(mat);
    sprite.position.copy(pos);
    sprite.scale.setScalar(opts.startScale);
    sprite.renderOrder = additive ? 5 : 4;
    this.scene.add(sprite);

    this.fxSprites.push({
      sprite,
      vel: opts.vel ? opts.vel.clone() : new THREE.Vector3(),
      life: opts.maxLife,
      maxLife: opts.maxLife,
      startScale: opts.startScale,
      endScale: opts.endScale,
      maxOpacity: opts.maxOpacity,
      gravity: opts.gravity ?? 0,
      drag: opts.drag ?? 3.0,
      spin: opts.spin ?? (Math.random() - 0.5) * 2.2,
      fadePow: opts.fadePow ?? 1.25,
    });
  }

  /** Metallic weld-spark sprays & ballistic streaks bouncing off a structure's surface normal. */
  public spawnSurfaceSparks(
    pos: THREE.Vector3,
    normal: THREE.Vector3,
    accentColor = 0xffb347,
    count = 12,
    speed = 11.5
  ): void {
    const n = normal.lengthSq() > 0.001 ? normal.clone().normalize() : new THREE.Vector3(0, 1, 0);
    const refUp = Math.abs(n.y) < 0.92 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const t1 = new THREE.Vector3().crossVectors(n, refUp).normalize();
    const t2 = new THREE.Vector3().crossVectors(n, t1).normalize();

    // Detect cool cyan/blue energy impacts (e.g. railgun) to pick the electric-blue weld spark cell
    const rCh = (accentColor >> 16) & 0xff;
    const bCh = accentColor & 0xff;
    const isBlueEnergy = bCh > rCh + 45;

    // 1-2 crisp atlas weld-spark burst sprites right at the impact point (subtle, eye-comfortable)
    const burstSprites = count >= 14 ? 2 : 1;
    for (let s = 0; s < burstSprites; s++) {
      const tex = isBlueEnergy
        ? this.fxBlueSpark
        : this.fxWarmSparks[Math.floor(Math.random() * this.fxWarmSparks.length)];
      const offsetPos = pos
        .clone()
        .addScaledVector(n, 0.14 + s * 0.10)
        .addScaledVector(t1, (Math.random() - 0.5) * 0.18)
        .addScaledVector(t2, (Math.random() - 0.5) * 0.18);
      const baseSz = count >= 14 ? 1.05 + Math.random() * 0.45 : 0.62 + Math.random() * 0.28;
      this.spawnFxSprite(offsetPos, tex, {
        vel: n.clone().multiplyScalar(1.4 + Math.random() * 1.8),
        startScale: baseSz * 0.68,
        endScale: baseSz * 1.38,
        maxOpacity: isBlueEnergy ? 0.72 : 0.76,
        maxLife: 0.16 + Math.random() * 0.10,
        additive: true,
        gravity: 2.5,
        drag: 5.5,
        spin: (Math.random() - 0.5) * 1.6,
        fadePow: 1.4,
      });
    }



    const cap = Math.min(Math.max(4, Math.round(count * 0.72)), 16);
    for (let i = 0; i < cap; i++) {
      const hotCore = isBlueEnergy
        ? i % 2 === 0
          ? 0xdbeafe
          : accentColor
        : i % 3 === 0
          ? 0xfff3c4
          : i % 3 === 1
            ? 0xff9f38
            : accentColor;
      const angle = Math.random() * Math.PI * 2;
      const spread = 0.28 + Math.random() * 0.95;
      const outBias = 0.45 + Math.random() * 0.85;
      const dir = n
        .clone()
        .multiplyScalar(outBias)
        .addScaledVector(t1, Math.cos(angle) * spread)
        .addScaledVector(t2, Math.sin(angle) * spread)
        .normalize();

      const sp = speed * (0.45 + Math.random() * 0.85);
      const vel = dir.multiplyScalar(sp);
      vel.y += 1.2 + Math.random() * 2.0;
      this.particles.emit(pos,hotCore,vel.x,vel.y,vel.z,22,0.22+Math.random()*0.24,n);
    }
  }

  /** Soft rising industrial smoke puffs billowing off structure impacts and explosions. */
  public spawnSmokePuffs(
    pos: THREE.Vector3,
    normal: THREE.Vector3,
    count = 4,
    baseScale = 0.75,
    tintHex = 0xd6d0ca,
    maxOpacity = 0.54
  ): void {
    if (this.smokePuffs.length > 72) return;
    const n = normal.lengthSq() > 0.001 ? normal.clone().normalize() : new THREE.Vector3(0, 1, 0);
    const refUp = Math.abs(n.y) < 0.92 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const t1 = new THREE.Vector3().crossVectors(n, refUp).normalize();
    const t2 = new THREE.Vector3().crossVectors(n, t1).normalize();

    const cap = Math.min(count, 10);
    for (let i = 0; i < cap; i++) {
      const smokeTex = this.fxSmokeTextures[Math.floor(Math.random() * this.fxSmokeTextures.length)];
      const mat = new THREE.SpriteMaterial({
        map: smokeTex,
        color: tintHex,
        transparent: true,
        opacity: maxOpacity,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      const jitterR = baseScale * 0.28;
      const a = Math.random() * Math.PI * 2;
      sprite.position
        .copy(pos)
        .addScaledVector(n, 0.14 + Math.random() * 0.18)
        .addScaledVector(t1, Math.cos(a) * jitterR)
        .addScaledVector(t2, Math.sin(a) * jitterR);

      const startScale = baseScale * (0.52 + Math.random() * 0.35);
      const endScale = startScale * (2.15 + Math.random() * 0.95);
      sprite.scale.setScalar(startScale);
      sprite.renderOrder = 3;
      mat.rotation = Math.random() * Math.PI * 2;
      this.scene.add(sprite);

      const vel = n
        .clone()
        .multiplyScalar(1.2 + Math.random() * 2.2)
        .addScaledVector(t1, (Math.random() - 0.5) * 2.4)
        .addScaledVector(t2, (Math.random() - 0.5) * 2.4);
      vel.y += 0.6 + Math.random() * 1.1;

      const maxLife = 0.58 + Math.random() * 0.55;
      this.smokePuffs.push({
        sprite,
        vel,
        life: maxLife,
        maxLife,
        startScale,
        endScale,
        maxOpacity,
        buoyancy: 1.8 + Math.random() * 1.4,
        spin: (Math.random() - 0.5) * 1.4,
      });
    }
  }

  /** Combined spark shower + industrial smoke plume when a weapon strikes a map structure. */
  public spawnStructureImpact(
    pos: THREE.Vector3,
    normal: THREE.Vector3,
    colorHex: number,
    scale = 1.0
  ): void {
    this.spawnSurfaceSparks(
      pos,
      normal,
      colorHex,
      Math.max(6, Math.round(11 * scale)),
      9.5 + 3.0 * scale
    );
    this.spawnSmokePuffs(
      pos,
      normal,
      Math.max(2, Math.round(3.5 * scale)),
      0.55 * scale,
      0xc8c2bc,
      0.48
    );
    this.spawnExplosion(pos, 0.55 * scale, colorHex);
  }

  public spawnShockwave(pos: THREE.Vector3, radius: number, colorHex: number): void {
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(this.shockwaveGeo, mat);
    mesh.position.copy(pos);
    mesh.rotation.x = Math.PI / 2;
    mesh.scale.setScalar(0.35);
    this.scene.add(mesh);
    this.shockwaves.push({ mesh, life: 0.34, maxLife: 0.34, maxScale: radius });
  }

  public spawnImpactBurst(pos: THREE.Vector3, colorHex: number, scale = 1.0): void {
    this.spawnParticles(pos, colorHex, Math.round(6 * scale), 7.5 * scale, 15);
    this.spawnExplosion(pos, 0.72 * scale, colorHex);
  }

  public spawnBlasterBolt(origin: THREE.Vector3, dir: THREE.Vector3, damageMult = 1.0): void {
    const group = new THREE.Group();
    const bolt = new THREE.Mesh(this.blasterEnergyGeo, this.blasterEnergyMat);
    bolt.rotation.z = Math.random() * Math.PI;
    const core = new THREE.Mesh(this.blasterCoreGeo, this.blasterCoreMat);
    core.position.z = 0.50;
    core.scale.set(0.95, 0.95, 2.4);
    group.add(bolt, core);
    group.position.copy(origin);
    group.lookAt(origin.clone().add(dir));
    this.scene.add(group);
    this.projectiles.push({
      kind: 'blaster',
      mesh: group,
      pos: origin.clone(),
      vel: dir.clone().multiplyScalar(74),
      life: 1.9,
      damage: Math.round(WEAPONS_BY_ID.blaster.damage * damageMult),
    });
  }

  public spawnShotgunShell(
    camera: THREE.PerspectiveCamera,
    floorY: number,
    playerVel: THREE.Vector3
  ): void {
    // Cap active ejected shells to keep draw calls lean during rapid firing
    if (this.ejectedShells.length >= 36) {
      const oldest = this.ejectedShells.shift();
      if (oldest) this.scene.remove(oldest.mesh);
    }

    const shell = new THREE.Group();
    const hull = new THREE.Mesh(this.shellHullGeo, this.shellHullMat);
    hull.position.y = 0.015;
    const brass = new THREE.Mesh(this.shellBrassGeo, this.shellBrassMat);
    brass.position.y = -0.039;
    shell.add(hull, brass);
    // Slightly larger than real-world 12-GA so the red hull & brass base read crisply in FP view
    const baseScale = 1.35;
    shell.scale.setScalar(baseScale);

    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).normalize();
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion).normalize();
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion).normalize();

    // Eject from the right side of the shotgun receiver in world space
    shell.position
      .copy(camera.position)
      .addScaledVector(right, 0.34)
      .addScaledVector(up, -0.15)
      .addScaledVector(forward, 0.58);
    shell.quaternion.copy(camera.quaternion);
    shell.rotateZ(Math.PI * 0.42);
    shell.rotateX((Math.random() - 0.5) * 0.5);
    this.scene.add(shell);

    const vel = playerVel
      .clone()
      .multiplyScalar(0.55)
      .addScaledVector(right, 2.4 + Math.random() * 1.1)
      .addScaledVector(up, 1.85 + Math.random() * 0.75)
      .addScaledVector(forward, -0.35 - Math.random() * 0.55);

    const rotVel = new THREE.Vector3(
      (Math.random() - 0.5) * 14,
      (Math.random() - 0.5) * 10,
      -(12 + Math.random() * 9)
    );

    this.ejectedShells.push({
      mesh: shell,
      vel,
      rotVel,
      floorY,
      life: 2.4,
      maxLife: 2.4,
      bounces: 0,
      baseScale,
    });
  }

  public spawnChaingunShell(
    camera: THREE.PerspectiveCamera,
    floorY: number,
    playerVel: THREE.Vector3
  ): void {
    // Cap active ejected shells to keep draw calls lean during rapid firing
    if (this.ejectedShells.length >= 36) {
      const oldest = this.ejectedShells.shift();
      if (oldest) this.scene.remove(oldest.mesh);
    }

    const shell = new THREE.Mesh(this.chaingunShellGeo, this.chaingunShellMat);
    const baseScale = 1.28;
    shell.scale.setScalar(baseScale);

    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).normalize();
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion).normalize();
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion).normalize();

    // Eject briskly from the right ejection chute of the chaingun receiver
    shell.position
      .copy(camera.position)
      .addScaledVector(right, 0.36)
      .addScaledVector(up, -0.18)
      .addScaledVector(forward, 0.56);
    shell.quaternion.copy(camera.quaternion);
    shell.rotateZ(Math.PI * 0.45 + (Math.random() - 0.5) * 0.35);
    shell.rotateX((Math.random() - 0.5) * 0.6);
    this.scene.add(shell);

    const vel = playerVel
      .clone()
      .multiplyScalar(0.55)
      .addScaledVector(right, 2.8 + Math.random() * 1.3)
      .addScaledVector(up, 1.55 + Math.random() * 0.85)
      .addScaledVector(forward, -0.25 - Math.random() * 0.65);

    const rotVel = new THREE.Vector3(
      (Math.random() - 0.5) * 18,
      (Math.random() - 0.5) * 14,
      -(15 + Math.random() * 12)
    );

    this.ejectedShells.push({
      mesh: shell,
      vel,
      rotVel,
      floorY,
      life: 1.9,
      maxLife: 1.9,
      bounces: 0,
      baseScale,
    });
  }

  public spawnShotgunBlast(
    origin: THREE.Vector3,
    dir: THREE.Vector3,
    damageMult = 1.0,
    visualOrigin?: THREE.Vector3
  ): void {
    // Build orthonormal basis around firing direction for crisp fan spread
    const up = Math.abs(dir.y) < 0.92 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const right = new THREE.Vector3().crossVectors(dir, up).normalize();
    const realUp = new THREE.Vector3().crossVectors(right, dir).normalize();

    // Volumetric fiery metallic pellet-spread blast erupting from the barrel toward aim point
    const blastStart = visualOrigin ?? origin;
    const blastTarget = origin.clone().addScaledVector(dir, 14.0);
    const blastDir = blastTarget.clone().sub(blastStart).normalize();
    const blastMat = createAdditiveKeyedMaterial(this.shotgunPelletsTex, 1.45, 0.98);
    const blastMesh = new THREE.Mesh(this.shotgunBlastConeGeo, blastMat);
    blastMesh.position.copy(blastStart);
    blastMesh.lookAt(blastTarget);
    blastMesh.rotateZ(Math.random() * Math.PI);
    blastMesh.scale.set(0.72, 0.72, 0.85);
    this.scene.add(blastMesh);
    this.shotgunBlasts.push({
      mesh: blastMesh,
      mat: blastMat,
      dir: blastDir,
      life: 0.24,
      maxLife: 0.24,
    });

    const offsets: Array<[number, number]> = [
      [0, 0],
      [-0.048, 0.012],
      [0.048, 0.012],
      [-0.028, 0.038],
      [0.028, 0.038],
      [-0.032, -0.034],
      [0.032, -0.034],
    ];
    const dmgPerPellet = Math.round(WEAPONS_BY_ID.shotgun.damage * damageMult);

    for (const [ox, oy] of offsets) {
      const jitterX = (Math.random() - 0.5) * 0.014;
      const jitterY = (Math.random() - 0.5) * 0.014;
      const pDir = dir
        .clone()
        .addScaledVector(right, ox + jitterX)
        .addScaledVector(realUp, oy + jitterY)
        .normalize();

      const pelletGroup = new THREE.Group();
      const streak = new THREE.Mesh(this.shotgunPelletGeo, this.shotgunPelletMat);
      streak.rotation.z = Math.random() * Math.PI;
      const core = new THREE.Mesh(this.shotgunPelletCoreGeo, this.shotgunPelletCoreMat);
      core.position.z = 0.11;
      pelletGroup.add(streak, core);
      pelletGroup.position.copy(origin);
      pelletGroup.lookAt(origin.clone().add(pDir));
      this.scene.add(pelletGroup);

      this.projectiles.push({
        kind: 'shotgun_pellet',
        mesh: pelletGroup,
        pos: origin.clone(),
        vel: pDir.multiplyScalar(78),
        life: 0.72,
        damage: dmgPerPellet,
      });
    }
  }

  public spawnChaingunRound(origin: THREE.Vector3, dir: THREE.Vector3, damageMult = 1.0): void {
    const up = Math.abs(dir.y) < 0.92 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const right = new THREE.Vector3().crossVectors(dir, up).normalize();
    const realUp = new THREE.Vector3().crossVectors(right, dir).normalize();
    const spreadX = (Math.random() - 0.5) * 0.026;
    const spreadY = (Math.random() - 0.5) * 0.026;
    const pDir = dir.clone().addScaledVector(right, spreadX).addScaledVector(realUp, spreadY).normalize();

    const mesh = new THREE.Mesh(this.chaingunTracerGeo, this.chaingunTracerMat);
    mesh.position.copy(origin);
    mesh.lookAt(origin.clone().add(pDir));
    this.scene.add(mesh);

    this.projectiles.push({
      kind: 'chaingun',
      mesh,
      pos: origin.clone(),
      vel: pDir.multiplyScalar(86),
      life: 1.5,
      damage: Math.round(WEAPONS_BY_ID.chaingun.damage * damageMult),
    });
  }

  public spawnRocket(origin: THREE.Vector3, dir: THREE.Vector3, damageMult = 1.0): void {
    const missile = new THREE.Group();
    const body = new THREE.Mesh(this.missileBodyGeo, this.missileSheetMat);
    const cone = new THREE.Mesh(this.missileConeGeo, this.missileSheetMat);
    cone.position.z = 0.50;

    // 4 swept-back UV-mapped stabilizer fins at 0, 90, 180, 270 deg around Z
    for (let i = 0; i < 4; i++) {
      const fin = new THREE.Mesh(this.missileFinGeo, this.missileSheetMat);
      fin.rotation.z = (i * Math.PI) / 2 + Math.PI / 4;
      missile.add(fin);
    }

    // Flared burnt-bronze thruster nozzle bell at rear
    const nozzle = new THREE.Mesh(this.missileNozzleGeo, this.missileNozzleMat);
    nozzle.position.z = -0.43;

    // Glowing exhaust plume core emerging from thruster bell
    const flame = new THREE.Mesh(this.missileFlameGeo, this.missileFlameMat);
    flame.position.z = -0.58;

    missile.add(body, cone, nozzle, flame);
    missile.position.copy(origin);
    missile.lookAt(origin.clone().add(dir));
    this.scene.add(missile);

    this.projectiles.push({
      kind: 'rocket',
      mesh: missile,
      pos: origin.clone(),
      vel: dir.clone().multiplyScalar(39),
      life: 3.2,
      damage: Math.round(WEAPONS_BY_ID.rocket.damage * damageMult),
      trailTimer: 0,
    });
  }

  public spawnGrenade(origin: THREE.Vector3, dir: THREE.Vector3, damageMult = 1.0): void {
    const g = new THREE.Group();

    // Gunmetal & hazard-stripe cylindrical casing
    const body = new THREE.Mesh(this.grenadeBodyGeo, this.grenadeSheetMat);
    body.position.y = -0.02;

    // Knurled metallic driving band at shoulder
    const ring = new THREE.Mesh(this.grenadeRingGeo, this.grenadeMetalMat);
    ring.position.y = 0.092;

    // Weathered yellow/red HE-40G FRAG-MKII ogive warhead dome
    const dome = new THREE.Mesh(this.grenadeDomeGeo, this.grenadeSheetMat);
    dome.position.y = 0.102;

    // Machined brass/gold impact fuse cap at apex
    const fuse = new THREE.Mesh(this.grenadeFuseGeo, this.grenadeMetalMat);
    fuse.position.y = 0.224;

    // Glowing amber arming LED ring tucked beneath the fuse cap for crisp mid-air readability
    const led = new THREE.Mesh(this.grenadeLedGeo, this.grenadeGlowMat);
    led.position.y = 0.212;

    // Dark gunmetal notched base primer plug
    const base = new THREE.Mesh(this.grenadeBaseGeo, this.grenadeMetalMat);
    base.position.y = -0.142;

    g.add(body, ring, dome, fuse, led, base);
    g.position.copy(origin);
    this.scene.add(g);

    const launchVel = dir.clone().multiplyScalar(27.5);
    launchVel.y += 5.4;

    this.projectiles.push({
      kind: 'grenade',
      mesh: g,
      pos: origin.clone(),
      vel: launchVel,
      life: 1.55,
      damage: Math.round(WEAPONS_BY_ID.grenade.damage * damageMult),
      gravity: 22.0,
      bounces: 2,
      trailTimer: 0,
    });
  }

  public spawnMissileTrail(pos: THREE.Vector3, colorHex = 0xe67e22): void {
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(this.trailGeo, mat);
    mesh.position.copy(pos);
    this.scene.add(mesh);
    this.trails.push({ mesh, life: 0.24, maxLife: 0.24 });
  }

  public spawnEnemyBolt(origin: THREE.Vector3, dir: THREE.Vector3, speed = 25, colorHex = 0xff2244, damage = 14): void {
    const isRapid = colorHex === 0xffbb22;
    const group = new THREE.Group();
    const core = new THREE.Mesh(
      this.enemyPlasmaCoreGeo,
      isRapid ? this.enemyPlasmaCoreRapidMat : this.enemyPlasmaCoreMat
    );
    const halo = new THREE.Mesh(
      this.enemyPlasmaHaloGeo,
      isRapid ? this.enemyPlasmaHaloRapidMat : this.enemyPlasmaHaloMat
    );
    group.add(core, halo);
    group.position.copy(origin);
    this.scene.add(group);
    this.projectiles.push({
      kind: 'enemy_bolt',
      mesh: group,
      pos: origin.clone(),
      vel: dir.clone().multiplyScalar(speed),
      life: 3.5,
      damage,
    });
  }

  public spawnEnemyLaserBeam(start: THREE.Vector3, end: THREE.Vector3): void {
    const dist = Math.max(0.5, start.distanceTo(end));
    const group = new THREE.Group();
    group.position.copy(start).lerp(end, 0.5);
    group.lookAt(end);

    // Razor-bright crimson-white inner core cylinder for intense center punch
    const coreGeo = new THREE.CylinderGeometry(0.04, 0.04, dist, 8, 1, true);
    coreGeo.rotateX(Math.PI / 2);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xffd2dc,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // 3 crossed longitudinal planes mapped to the crimson pulsing tracking laser texture
    const ribbonGeo = buildTrackingLaserRibbonGeo(dist, 0.56);
    const ribbonMat = createTrackingLaserMaterial(this.enemyTrackingLaserTex, {
      boost: 1.9,
      opacity: 1.0,
      beamLen: dist,
      scrollSpeed: 3.6,
    });
    const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
    ribbonMesh.rotation.z = Math.random() * Math.PI;
    group.add(ribbonMesh);

    this.scene.add(group);
    this.beams.push({ group, coreMat, ribbonMat, ribbonMesh, life: 0.45, maxLife: 0.45 });
    this.spawnImpactBurst(end, 0xff2255, 1.0);
  }

  public spawnRailBeam(start: THREE.Vector3, end: THREE.Vector3, colorHex = 0x38bdf8): void {
    const dist = Math.max(0.5, start.distanceTo(end));
    const group = new THREE.Group();
    group.position.copy(start).lerp(end, 0.5);
    group.lookAt(end);

    // Thin razor-bright inner core cylinder for crisp center punch
    const coreGeo = new THREE.CylinderGeometry(0.036, 0.036, dist, 8, 1, true);
    coreGeo.rotateX(Math.PI / 2);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xd8f5ff,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // 3 crossed longitudinal planes mapped to the glowing blue spiral beam texture
    const ribbonGeo = buildRailgunBeamRibbonGeo(dist);
    const ribbonMat = createAdditiveKeyedMaterial(this.railgunBeamTex, 1.75, 1.0);
    const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
    ribbonMesh.rotation.z = Math.random() * Math.PI;
    group.add(ribbonMesh);

    this.scene.add(group);
    this.beams.push({ group, coreMat, ribbonMat, ribbonMesh, life: 0.50, maxLife: 0.50 });
    this.spawnImpactBurst(end, colorHex, 1.0);
  }

  public spawnExplosion(
    pos: THREE.Vector3,
    radius: number,
    colorHex = 0xff6b22,
    surfaceNormal?: THREE.Vector3
  ): void {
    const n = surfaceNormal && surfaceNormal.lengthSq() > 0.001
      ? surfaceNormal.clone().normalize()
      : new THREE.Vector3(0, 1, 0);
    const isBig = radius >= 2.0;

    // Detect cool cyan/blue energy blasts so they pick electric-blue sparks & cool tint
    const rCh = (colorHex >> 16) & 0xff;
    const bCh = colorHex & 0xff;
    const isBlueEnergy = bCh > rCh + 45;

    // 1. Volumetric fiery smoke-and-ember cloud (NormalBlending for gritty depth without glare)
    this.spawnFxSprite(pos.clone().addScaledVector(n, isBig ? 0.22 : 0.08), this.fxExplosionCloudTex, {
      vel: n.clone().multiplyScalar(isBig ? 1.3 : 0.45),
      startScale: radius * (isBig ? 0.58 : 0.72),
      endScale: radius * (isBig ? 1.52 : 1.38),
      maxOpacity: isBig ? 0.78 : 0.56,
      maxLife: isBig ? 0.46 : 0.28,
      additive: false,
      colorHex: isBlueEnergy ? 0x99d8f5 : 0xf2e6dc,
      gravity: -1.1,
      drag: 3.4,
      spin: (Math.random() - 0.5) * 1.6,
      fadePow: 1.3,
    });

    // 2. Softened radial explosion starburst (AdditiveBlending, kept comfortable for the eyes)
    this.spawnFxSprite(
      pos.clone().addScaledVector(n, isBig ? 0.28 : 0.10),
      isBlueEnergy ? this.fxBlueSpark : this.fxExplosionBurstTex,
      {
        vel: n.clone().multiplyScalar(isBig ? 0.8 : 0.3),
        startScale: radius * (isBig ? 0.48 : 0.62),
        endScale: radius * (isBig ? 1.32 : 1.18),
        maxOpacity: isBig ? 0.58 : 0.46,
        maxLife: isBig ? 0.30 : 0.20,
        additive: true,
        colorHex: isBlueEnergy ? 0xb8eeff : 0xffdfbd,
        gravity: 0,
        drag: 4.5,
        spin: (Math.random() - 0.5) * 2.2,
        fadePow: 1.45,
      }
    );

    if (radius >= 2.2) {
      // 3. Flying flame tongues & fiery ember streaks bursting outward from the blast
      const refUp = Math.abs(n.y) < 0.92 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
      const t1 = new THREE.Vector3().crossVectors(n, refUp).normalize();
      const t2 = new THREE.Vector3().crossVectors(n, t1).normalize();
      for (let f = 0; f < 3; f++) {
        const ang = (f / 3) * Math.PI * 2 + Math.random() * 0.9;
        const burstDir = n
          .clone()
          .multiplyScalar(0.55 + Math.random() * 0.45)
          .addScaledVector(t1, Math.cos(ang) * 0.85)
          .addScaledVector(t2, Math.sin(ang) * 0.85)
          .normalize();
        const flameTex = this.fxFlameTextures[f % this.fxFlameTextures.length];
        this.spawnFxSprite(pos.clone().addScaledVector(burstDir, radius * 0.16), flameTex, {
          vel: burstDir.multiplyScalar(3.6 + Math.random() * 3.2),
          startScale: radius * 0.28,
          endScale: radius * 0.68,
          maxOpacity: 0.62,
          maxLife: 0.28 + Math.random() * 0.14,
          additive: true,
          gravity: 5.5,
          drag: 3.2,
          spin: (Math.random() - 0.5) * 3.0,
          fadePow: 1.35,
        });
      }

      this.spawnShockwave(pos, radius * 1.35, colorHex);
      this.spawnSurfaceSparks(pos, n, colorHex, 16, 14.5);
      this.spawnSmokePuffs(pos, n, 5, Math.min(2.1, radius * 0.46), 0xcbc5be, 0.64);
      this.spawnSmokePuffs(pos, n, 3, Math.min(1.5, radius * 0.34), 0xb88b6d, 0.44);
    }
  }

  public updateViewmodel(
    dt: number,
    speedHoriz: number,
    grounded: boolean,
    sliding: boolean,
    lookDeltaX = 0,
    lookDeltaY = 0,
    zoomed = false,
    reducedMotion = false
  ): { reloadFinished: boolean } {
    for (let i = 0; i < this.cooldowns.length; i++) {
      if (this.cooldowns[i] > 0) this.cooldowns[i] = Math.max(0, this.cooldowns[i] - dt);
    }

    let reloadFinished = false;
    for (let i = 0; i < this.ammoStates.length; i++) {
      const st = this.ammoStates[i];
      if (st.reloadTimer > 0) {
        st.reloadTimer = Math.max(0, st.reloadTimer - dt);
        if (st.reloadTimer <= 0) {
          if (Number.isFinite(st.reserve)) {
            const needed = st.maxMag - st.mag;
            const take = Math.min(needed, st.reserve);
            st.mag += take;
            st.reserve -= take;
          } else {
            st.mag = st.maxMag;
          }
          if (i === this.activeIndex) reloadFinished = true;
        }
      }
    }

    // Spin Chaingun barrels smoothly
    if (this.chaingunSpinSpeed > 0.05) {
      if (this.chaingunBarrels) {
        this.chaingunBarrels.rotation.z += this.chaingunSpinSpeed * dt;
      }
      this.chaingunSpinSpeed = Math.max(0, this.chaingunSpinSpeed - dt * 18);
    }

    // Smoothly index Grenade Launcher 6-chamber rotary drum (and spin during reload)
    if (this.grenadeDrum) {
      const grenadeReloading =
        this.activeWeapon.id === 'grenade' &&
        this.activeAmmo !== undefined &&
        this.activeAmmo.reloadTimer > 0;
      if (grenadeReloading) {
        this.grenadeDrumTarget += dt * 4.5;
      }
      this.grenadeDrumAngle += (this.grenadeDrumTarget - this.grenadeDrumAngle) * Math.min(1, dt * 15);
      this.grenadeDrum.rotation.z = this.grenadeDrumAngle;
    }

    // Pulse Railgun glowing blue plasma coils & animate post-shot recharge surge
    if (this.railgunGlowMats.length > 0) {
      this.railgunGlowPhase += dt * 4.8;
      if (this.railgunDischarge > 0) {
        this.railgunDischarge = Math.max(0, this.railgunDischarge - dt * 1.15);
      }
      const chargeFactor = 1 - this.railgunDischarge * 0.72;
      const idlePulse = 1.35 + Math.sin(this.railgunGlowPhase) * 0.25;
      const intensity = idlePulse * chargeFactor;
      for (const mat of this.railgunGlowMats) {
        mat.emissiveIntensity = intensity;
      }
    }

    if (this.muzzleTimer > 0) {
      this.muzzleTimer -= dt;
      this.muzzleLight.intensity = Math.max(0, (this.muzzleTimer / 0.065) * this.muzzlePeakIntensity);
      if (this.muzzleTimer <= 0) {
        this.muzzleGroup.visible = false;
        this.muzzleLight.intensity = 0;
      }
    }

    this.recoil = Math.max(0, this.recoil - dt * 0.85);
    this.recoilPitch = Math.max(0, this.recoilPitch - dt * 1.5);
    this.landDip += (0 - this.landDip) * Math.min(1, dt * 12);

    const targetSwayX = reducedMotion?0:Math.max(-0.045, Math.min(0.045, -lookDeltaX * 0.55));
    const targetSwayY = reducedMotion?0:Math.max(-0.035, Math.min(0.035, lookDeltaY * 0.45));
    const swayLerp = Math.min(1, dt * 11);
    this.swayX += (targetSwayX - this.swayX) * swayLerp;
    this.swayY += (targetSwayY - this.swayY) * swayLerp;

    if (grounded && speedHoriz > 1.2 && !sliding) {
      this.bobPhase += dt * (7.2 + speedHoriz * 0.34);
    }
    const bobScale = reducedMotion?0:grounded && !sliding ? Math.min(1, speedHoriz / 10) : 0.2;
    const bobX = Math.cos(this.bobPhase) * 0.014 * bobScale;
    const bobY = Math.abs(Math.sin(this.bobPhase)) * 0.015 * bobScale;
    const slideTilt = !reducedMotion&&sliding ? -0.24 : 0;
    const activeReloading = this.activeAmmo && this.activeAmmo.reloadTimer > 0;
    const reloadDip = activeReloading ? 0.09 : 0;

    // Tuck viewmodel out of sight when using Crisnow's sniper scope
    const zoomHideY = zoomed ? -0.35 : 0;
    this.viewRoot.position.set(
      this.restX + bobX + this.swayX,
      this.restY - bobY - (reducedMotion?0:this.landDip) - reloadDip + zoomHideY + this.swayY - (sliding ? 0.045 : 0),
      -0.50 + this.recoil*(reducedMotion?0.35:1)
    );
    this.viewRoot.rotation.set(
      this.recoilPitch*(reducedMotion?0.28:1) + this.swayY * 0.8 - reloadDip * 2.2,
      this.swayX * 1.2,
      slideTilt - this.swayX * 1.1
    );

    // Animate enemy plasma orb lightning halo rotation
    this.enemyPlasmaHaloMat.uniforms.uTime.value += dt;
    this.enemyPlasmaHaloRapidMat.uniforms.uTime.value += dt;

    // Update transient railgun spiral beams & enemy crimson tracking laser beams
    for (let i = this.beams.length - 1; i >= 0; i--) {
      const b = this.beams[i];
      b.life -= dt;
      if (b.life <= 0) {
        this.scene.remove(b.group);
        b.group.traverse((obj) => {
          if ((obj as THREE.Mesh).isMesh) {
            (obj as THREE.Mesh).geometry.dispose();
          }
        });
        b.coreMat.dispose();
        b.ribbonMat.dispose();
        this.beams.splice(i, 1);
      } else {
        const t = b.life / b.maxLife;
        b.coreMat.opacity = t * 0.75;
        b.ribbonMat.uniforms.uOpacity.value = Math.pow(t, 0.7);
        if (b.ribbonMat.uniforms.uTime) {
          b.ribbonMat.uniforms.uTime.value += dt;
        }
        b.ribbonMesh.rotation.z += dt * 3.8;
        const radScale = 0.85 + (1 - t) * 0.45;
        b.ribbonMesh.scale.set(radScale, radScale, 1);
      }
    }

    // Update transient shotgun fiery pellet-spread blast cones
    for (let i = this.shotgunBlasts.length - 1; i >= 0; i--) {
      const sb = this.shotgunBlasts[i];
      sb.life -= dt;
      if (sb.life <= 0) {
        this.scene.remove(sb.mesh);
        sb.mat.dispose();
        this.shotgunBlasts.splice(i, 1);
      } else {
        const p = 1 - sb.life / sb.maxLife;
        sb.mesh.position.addScaledVector(sb.dir, dt * 8.5);
        const xyScale = 0.72 + p * 0.65;
        const zScale = 0.85 + p * 0.45;
        sb.mesh.scale.set(xyScale, xyScale, zScale);
        sb.mat.uniforms.uOpacity.value = Math.pow(1 - p, 1.2) * 0.96;
      }
    }

    // Update missile/grenade trails
    for (let i = this.trails.length - 1; i >= 0; i--) {
      const tr = this.trails[i];
      tr.life -= dt;
      if (tr.life <= 0) {
        this.scene.remove(tr.mesh);
        (tr.mesh.material as THREE.Material).dispose();
        this.trails.splice(i, 1);
      } else {
        const t = tr.life / tr.maxLife;
        tr.mesh.scale.setScalar(0.5 + (1 - t) * 1.5);
        (tr.mesh.material as THREE.MeshBasicMaterial).opacity = t * 0.45;
      }
    }

    this.particles.step(dt);

    // Update rising industrial smoke puffs
    for (let i = this.smokePuffs.length - 1; i >= 0; i--) {
      const sm = this.smokePuffs[i];
      sm.life -= dt;
      if (sm.life <= 0) {
        this.scene.remove(sm.sprite);
        sm.sprite.material.dispose();
        this.smokePuffs.splice(i, 1);
      } else {
        const drag = Math.max(0, 1 - dt * 2.8);
        sm.vel.x *= drag;
        sm.vel.z *= drag;
        sm.vel.y = sm.vel.y * drag + sm.buoyancy * dt;
        sm.sprite.position.addScaledVector(sm.vel, dt);

        const p = 1 - sm.life / sm.maxLife;
        const sc = sm.startScale + (sm.endScale - sm.startScale) * Math.pow(p, 0.75);
        sm.sprite.scale.setScalar(sc);
        sm.sprite.material.rotation += sm.spin * dt;
        const fadeIn = Math.min(1, p * 5.0);
        const fadeOut = Math.pow(1 - p, 1.35);
        sm.sprite.material.opacity = sm.maxOpacity * fadeIn * fadeOut;
      }
    }

    // Update weld-spark, flame, ember & explosion atlas sprites
    for (let i = this.fxSprites.length - 1; i >= 0; i--) {
      const fx = this.fxSprites[i];
      fx.life -= dt;
      if (fx.life <= 0) {
        this.scene.remove(fx.sprite);
        fx.sprite.material.dispose();
        this.fxSprites.splice(i, 1);
      } else {
        const drag = Math.max(0, 1 - dt * fx.drag);
        fx.vel.x *= drag;
        fx.vel.z *= drag;
        fx.vel.y = fx.vel.y * drag - fx.gravity * dt;
        fx.sprite.position.addScaledVector(fx.vel, dt);

        const p = 1 - fx.life / fx.maxLife;
        const sc = fx.startScale + (fx.endScale - fx.startScale) * Math.pow(p, 0.72);
        fx.sprite.scale.setScalar(sc);
        fx.sprite.material.rotation += fx.spin * dt;
        const fadeIn = Math.min(1, p * 8.0);
        const fadeOut = Math.pow(1 - p, fx.fadePow);
        fx.sprite.material.opacity = fx.maxOpacity * fadeIn * fadeOut;
      }
    }

    // Update shockwave rings
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.life -= dt;
      if (sw.life <= 0) {
        this.scene.remove(sw.mesh);
        (sw.mesh.material as THREE.Material).dispose();
        this.shockwaves.splice(i, 1);
      } else {
        const p = 1 - sw.life / sw.maxLife;
        sw.mesh.scale.setScalar(0.35 + p * sw.maxScale);
        (sw.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.42;
      }
    }

    // Update ejected 12-GA HE shotgun shells (tumble, gravity, bounce & despawn)
    for (let i = this.ejectedShells.length - 1; i >= 0; i--) {
      const sh = this.ejectedShells[i];
      sh.life -= dt;
      if (sh.life <= 0) {
        this.scene.remove(sh.mesh);
        this.ejectedShells.splice(i, 1);
      } else {
        sh.vel.y -= 17.5 * dt;
        sh.mesh.position.addScaledVector(sh.vel, dt);
        sh.mesh.rotation.x += sh.rotVel.x * dt;
        sh.mesh.rotation.y += sh.rotVel.y * dt;
        sh.mesh.rotation.z += sh.rotVel.z * dt;

        const minY = sh.floorY + 0.035;
        if (sh.mesh.position.y < minY && sh.vel.y < 0) {
          sh.mesh.position.y = minY;
          sh.vel.y = -sh.vel.y * 0.42;
          sh.vel.x *= 0.65;
          sh.vel.z *= 0.65;
          sh.rotVel.multiplyScalar(0.58);
          sh.bounces++;
          if (Math.abs(sh.vel.y) < 0.35 || sh.bounces >= 3) {
            sh.vel.set(0, 0, 0);
            sh.rotVel.set(0, 0, 0);
          }
        }
        // Subtle shrink-out in final 0.35s
        if (sh.life < 0.35) {
          sh.mesh.scale.setScalar(sh.baseScale * Math.max(0.05, sh.life / 0.35));
        }
      }
    }

    // Update explosions
    for (let i = this.explosions.length - 1; i >= 0; i--) {
      const e = this.explosions[i];
      e.life -= dt;
      if (e.life <= 0) {
        this.scene.remove(e.mesh);
        (e.mesh.material as THREE.Material).dispose();
        this.explosions.splice(i, 1);
      } else {
        const progress = 1 - e.life / e.maxLife;
        const s = 0.3 + progress * e.maxScale;
        e.mesh.scale.setScalar(s);
        (e.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - progress) * 0.48;
      }
    }

    return { reloadFinished };
  }

  public clearProjectiles(): void {
    for (const p of this.projectiles) {
      this.scene.remove(p.mesh);
    }
    this.projectiles.length = 0;
    this.particles.clear();
    for (const group of [this.shockwaves,this.explosions]) {
      for (const fx of group) {this.scene.remove(fx.mesh); (fx.mesh.material as THREE.Material).dispose();}
      group.length=0;
    }
    for (const sh of this.ejectedShells) {
      this.scene.remove(sh.mesh);
    }
    this.ejectedShells.length = 0;
    for (const tr of this.trails) {
      this.scene.remove(tr.mesh);
      (tr.mesh.material as THREE.Material).dispose();
    }
    this.trails.length = 0;
    for (const sm of this.smokePuffs) {
      this.scene.remove(sm.sprite);
      sm.sprite.material.dispose();
    }
    this.smokePuffs.length = 0;
    for (const fx of this.fxSprites) {
      this.scene.remove(fx.sprite);
      fx.sprite.material.dispose();
    }
    this.fxSprites.length = 0;
    for (const b of this.beams) {
      this.scene.remove(b.group);
      b.group.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          (obj as THREE.Mesh).geometry.dispose();
        }
      });
      b.coreMat.dispose();
      b.ribbonMat.dispose();
    }
    this.beams.length = 0;
    for (const sb of this.shotgunBlasts) {
      this.scene.remove(sb.mesh);
      sb.mat.dispose();
    }
    this.shotgunBlasts.length = 0;
  }
}
