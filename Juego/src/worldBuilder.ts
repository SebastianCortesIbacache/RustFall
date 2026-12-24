import { machinery } from './machinery';
import { furnaceAir, laserCurtain, updateCurtain } from './industrialFX';
import { WorldBatches } from './batches';
import { SignShop } from './signs';
import { buildFactory, dressCollider } from './factory';
import { actorBody } from './actors';
import { makeBody } from './motion';
import * as THREE from 'three';
import { resource } from './resources';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { ZONES } from './config';
import { LEVEL_BOXES, LEVEL_ENEMIES, LEVEL_JUMP_PADS, LEVEL_PICKUPS, LEVEL_PORTALS, LEVEL_SWITCHES, trackCurveX } from './levelData';
import {
  createContactShadowMaterial,
  createMagmaMaterial,
  createPortalVortexMaterial,
  createSkyDomeMaterial,
} from './shaders';
import { applyWorldBoxUVs } from './floorTextures';
import type { RuntimeCollider, RuntimeEnemy, RuntimePickup, RuntimeSwitch, WeaponId, ZoneId } from './types';

export interface ScenicBoxCollider {
  shape: 'box';
  cx: number;
  cy: number;
  cz: number;
  w: number;
  h: number;
  d: number;
  rotY?: number;
  rotZ?: number;
}

export interface ScenicCapsuleCollider {
  shape: 'capsule';
  ax: number;
  ay: number;
  az: number;
  bx: number;
  by: number;
  bz: number;
  radius: number;
}

export type ScenicCollider = ScenicBoxCollider | ScenicCapsuleCollider;

export interface ProjectileTextures {
  blasterEnergy: THREE.Texture;
  rocketSheet: THREE.Texture;
  grenadeSheet: THREE.Texture;
  shotgunShellSheet: THREE.Texture;
  chaingunShellSheet: THREE.Texture;
  railgunBeam: THREE.Texture;
  shotgunPellets: THREE.Texture;
  enemyPlasmaCore: THREE.Texture;
  enemyTrackingLaser: THREE.Texture;
  decalScorchAtlas: THREE.Texture;
  decalBulletAtlas: THREE.Texture;
  fxParticlesAtlas: THREE.Texture;
}

/**
 * Builds 3 crossed longitudinal planes around the Z axis (-dist/2 .. +dist/2)
 * mapped with U along the beam length (0..1) and V across the crimson laser
 * core & concentric pulse rings (0.32..0.68) of `enemy_tracking_laser.jpg`.
 */
export function buildTrackingLaserRibbonGeo(dist: number, halfW = 0.42): THREE.BufferGeometry {
  const angles = [0, Math.PI / 3, (2 * Math.PI) / 3];
  const z0 = -dist * 0.5;
  const z1 = dist * 0.5;
  const vBot = 0.32;
  const vTop = 0.68;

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
      -cx, -cy, z0,
       cx,  cy, z0,
       cx,  cy, z1,
      -cx, -cy, z1
    );
    for (let k = 0; k < 4; k++) normals.push(nx, ny, 0);
    uvs.push(
      0.0, vBot,
      0.0, vTop,
      1.0, vTop,
      1.0, vBot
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
 * Additive-blended dark-keyed ShaderMaterial for the crimson tracking laser beam.
 * Tiles cleanly along beam length via `uBeamLen` and scrolls energy pulses along U.
 */
export function createTrackingLaserMaterial(
  map: THREE.Texture,
  opts?: { boost?: number; opacity?: number; beamLen?: number; scrollSpeed?: number }
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    fog: false,
    uniforms: {
      uMap: { value: map },
      uOpacity: { value: opts?.opacity ?? 1.0 },
      uBoost: { value: opts?.boost ?? 1.75 },
      uBeamLen: { value: opts?.beamLen ?? 14.0 },
      uTime: { value: 0.0 },
      uScrollSpeed: { value: opts?.scrollSpeed ?? 2.6 },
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
      uniform float uBeamLen;
      uniform float uTime;
      uniform float uScrollSpeed;
      varying vec2 vUv;
      void main() {
        float repeatU = max(1.0, uBeamLen / 7.5);
        vec2 uv = vec2(vUv.x * repeatU - uTime * uScrollSpeed, vUv.y);
        vec3 tex = texture2D(uMap, uv).rgb;
        float luma = max(tex.r, max(tex.g, tex.b));
        float key = smoothstep(0.04, 0.18, luma);
        // Subtle vertical edge feather so the ribbon never clips sharply
        float edgeV = 1.0 - smoothstep(0.38, 0.50, abs(vUv.y - 0.5));
        float alpha = key * edgeV * uOpacity;
        if (alpha < 0.002) discard;
        gl_FragColor = vec4(tex * uBoost * key * edgeV, alpha);
      }
    `,
  });
}

export interface BuiltWorld {
  batches: WorldBatches;
  colliders: RuntimeCollider[];
  scenicColliders: ScenicCollider[];
  switches: RuntimeSwitch[];
  enemies: RuntimeEnemy[];
  pickups: RuntimePickup[];
  skyDome: THREE.Mesh;
  skyMat: THREE.ShaderMaterial;
  skyEnvSource: THREE.Texture;
  magmaMat: THREE.ShaderMaterial;
  portalMats: THREE.ShaderMaterial[];
  jumpPadRings: THREE.Mesh[];
  hemiLight: THREE.HemisphereLight;
  dirLight: THREE.DirectionalLight;
  rimLight: THREE.DirectionalLight;
  fog: THREE.FogExp2;
  textures: THREE.Texture[];
  weaponTemplates: Record<WeaponId, THREE.Object3D>;
  projectileTextures: ProjectileTextures;
  applyZoneAtmosphere(zone: ZoneId, dt: number, instant?: boolean): void;
  updateVisuals(time: number, dt: number, detail?:boolean): void;
}

const ARCH_TEXTURE_ASPECT = 16 / 9;

/** Applies world-proportional UVs matching 16:9 architectural textures with zero stretching. */
function applyArchBoxUVs(
  geo: THREE.BoxGeometry,
  w: number,
  h: number,
  d: number,
  tileHeight = 4.5
): void {
  const tileWidth = tileHeight * ARCH_TEXTURE_ASPECT;
  applyWorldBoxUVs(geo, w, h, d, tileWidth, tileWidth, tileHeight, tileHeight);
}

function normalizeGrounded(obj: THREE.Object3D): void {
  obj.position.set(0, 0, 0);
  obj.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(obj);
  if (isFinite(box.min.y)) {
    obj.position.y -= box.min.y;
  }
}

/**
 * Remaps the 6 faces of a Three.js BoxGeometry (+X, -X, +Y, -Y, +Z, -Z) to explicit
 * [u0, v0, u1, v1] UV rectangles (supports repeat > 1 with RepeatWrapping).
 * Optionally pass `rotate90 = true` on a face to swap its local U and V axes.
 */
function mapBoxFaceUVs(
  geo: THREE.BoxGeometry,
  faces: Array<[number, number, number, number, boolean?]>
): void {
  const uv = geo.attributes.uv;
  for (let f = 0; f < 6; f++) {
    const [u0, v0, u1, v1, rot90] = faces[f] ?? faces[0];
    const base = f * 4;
    for (let k = 0; k < 4; k++) {
      const lu = uv.getX(base + k);
      const lv = uv.getY(base + k);
      const su = rot90 ? lv : lu;
      const sv = rot90 ? lu : lv;
      uv.setXY(base + k, u0 + su * (u1 - u0), v0 + sv * (v1 - v0));
    }
  }
  uv.needsUpdate = true;
}

export async function buildWorld(scene: THREE.Scene, progress?:(done:number,total:number)=>void): Promise<BuiltWorld> {
  const manager=new THREE.LoadingManager().setURLModifier(resource);
  manager.onProgress=(_url,done,total)=>progress?.(done,total);
  const texLoader = new THREE.TextureLoader(manager);
  const gltfLoader = new GLTFLoader(manager);

  const allTextures: THREE.Texture[] = [];

  const [
    weaponsGltf,
    enemiesGltf,
    portalGltf,
    skyTexA,
    skyTexB,
    lavaTexA,
    lavaTexB,
    pipeTexA,
    pipeTexB,
    floorFoundryTex,
    floorSpireTex,
    floorVoidTex,
    floorReactorTex,
    floorCitadelTex,
    archFoundryTex,
    archSpireTex,
    archVoidTex,
    archReactorTex,
    archCitadelTex,
    blasterSheetTex,
    chaingunSheetTex,
    shotgunSheetTex,
    rocketSheetTex,
    railgunSheetTex,
    railgunPartsSheetTex,
    grenadeSheetTex,
    blasterProjTex,
    rocketProjTex,
    grenadeProjTex,
    shotgunShellTex,
    chaingunShellTex,
    railgunBeamTex,
    shotgunPelletsTex,
    enemyPlasmaCoreTex,
    enemyTrackingLaserTex,
    decalScorchAtlasTex,
    decalBulletAtlasTex,
    fxParticlesAtlasTex,
    propCratesTex,
    propCargoCrateTex,
    propCrusherTex,
    propDestructibleWallTex,
    propTargetSwitchTex,
    propLaserBarrierTex,
    propEnergyBridgeTex,
    propJumpPadTex,
    propTrimLightsTex,
    propHazardBarrierTex,
    turretSteelTex,
    turretRustTex,
    turretHazardTex,
    turretSensorTex,
    turretWeldsTex,
    turretGrimeTex,
    enforcerSteelTex,
    enforcerRustTex,
    enforcerHazardTex,
    enforcerVisorTex,
    enforcerRingsTex,
    enforcerArmorTex,
    mutantSteelTex,
    mutantHazardTex,
    mutantCablesTex,
    mutantVisorTex,
    mutantVentTex,
    mutantPistonsTex,
    portalFrameTex,
    portalVortexTex,
    portalRingsTex,
    portalPedestalTex,
  ] = await Promise.all([
    gltfLoader.loadAsync('assets/models/weapons.glb'),
    gltfLoader.loadAsync('assets/models/enemies.glb'),
    gltfLoader.loadAsync('assets/models/portal.glb'),
    texLoader.loadAsync('assets/optimized/textures/skybox_ember_1.webp'),
    texLoader.loadAsync('assets/optimized/textures/skybox_ember_2.webp'),
    texLoader.loadAsync('assets/optimized/textures/lava_volcanic_metal.webp'),
    texLoader.loadAsync('assets/optimized/textures/lava_volcanic_fissure.webp'),
    texLoader.loadAsync('assets/optimized/textures/pipe_industrial_1.webp'),
    texLoader.loadAsync('assets/optimized/textures/pipe_industrial_2.webp'),
    texLoader.loadAsync('assets/optimized/textures/floor_foundry.webp'),
    texLoader.loadAsync('assets/optimized/textures/floor_spire.webp'),
    texLoader.loadAsync('assets/optimized/textures/floor_void.webp'),
    texLoader.loadAsync('assets/optimized/textures/floor_reactor.webp'),
    texLoader.loadAsync('assets/optimized/textures/floor_citadel.webp'),
    texLoader.loadAsync('assets/optimized/textures/arch_foundry.webp'),
    texLoader.loadAsync('assets/optimized/textures/arch_spire.webp'),
    texLoader.loadAsync('assets/optimized/textures/arch_void.webp'),
    texLoader.loadAsync('assets/optimized/textures/arch_reactor.webp'),
    texLoader.loadAsync('assets/optimized/textures/arch_citadel.webp'),
    texLoader.loadAsync('assets/optimized/textures/weapon_blaster_sheet.webp'),
    texLoader.loadAsync('assets/optimized/textures/weapon_chaingun_sheet.webp'),
    texLoader.loadAsync('assets/optimized/textures/weapon_shotgun_sheet.webp'),
    texLoader.loadAsync('assets/optimized/textures/weapon_rocket_sheet.webp'),
    texLoader.loadAsync('assets/optimized/textures/weapon_railgun_sheet.webp'),
    texLoader.loadAsync('assets/optimized/textures/weapon_railgun_parts_sheet.webp'),
    texLoader.loadAsync('assets/optimized/textures/weapon_grenade_sheet.webp'),
    texLoader.loadAsync('assets/optimized/textures/projectile_blaster_energy.webp'),
    texLoader.loadAsync('assets/optimized/textures/projectile_rocket_sheet.webp'),
    texLoader.loadAsync('assets/optimized/textures/projectile_grenade_sheet.webp'),
    texLoader.loadAsync('assets/optimized/textures/projectile_shotgun_shell_sheet.webp'),
    texLoader.loadAsync('assets/optimized/textures/projectile_chaingun_shell_sheet.webp'),
    texLoader.loadAsync('assets/optimized/textures/projectile_railgun_beam.webp'),
    texLoader.loadAsync('assets/optimized/textures/projectile_shotgun_pellets.webp'),
    texLoader.loadAsync('assets/optimized/textures/enemy_plasma_core.webp'),
    texLoader.loadAsync('assets/optimized/textures/enemy_tracking_laser.webp'),
    texLoader.loadAsync('assets/optimized/textures/decal_scorch_atlas.webp'),
    texLoader.loadAsync('assets/optimized/textures/decal_bullet_atlas.webp'),
    texLoader.loadAsync('assets/optimized/textures/fx_particles_atlas.webp'),
    texLoader.loadAsync('assets/optimized/textures/prop_crates_sheet.webp'),
    texLoader.loadAsync('assets/optimized/textures/prop_cargo_crate.webp'),
    texLoader.loadAsync('assets/optimized/textures/prop_crusher.webp'),
    texLoader.loadAsync('assets/optimized/textures/prop_destructible_wall.webp'),
    texLoader.loadAsync('assets/optimized/textures/prop_target_switch.webp'),
    texLoader.loadAsync('assets/optimized/textures/prop_laser_barrier.webp'),
    texLoader.loadAsync('assets/optimized/textures/prop_energy_bridge.webp'),
    texLoader.loadAsync('assets/optimized/textures/prop_jump_pad.webp'),
    texLoader.loadAsync('assets/optimized/textures/prop_trim_lights.webp'),
    texLoader.loadAsync('assets/optimized/textures/prop_hazard_barrier.webp'),
    texLoader.loadAsync('assets/optimized/textures/turret_steel.webp'),
    texLoader.loadAsync('assets/optimized/textures/turret_rust.webp'),
    texLoader.loadAsync('assets/optimized/textures/turret_hazard.webp'),
    texLoader.loadAsync('assets/optimized/textures/turret_sensor.webp'),
    texLoader.loadAsync('assets/optimized/textures/turret_welds.webp'),
    texLoader.loadAsync('assets/optimized/textures/turret_grime.webp'),
    texLoader.loadAsync('assets/optimized/textures/enforcer_steel.webp'),
    texLoader.loadAsync('assets/optimized/textures/enforcer_rust.webp'),
    texLoader.loadAsync('assets/optimized/textures/enforcer_hazard.webp'),
    texLoader.loadAsync('assets/optimized/textures/enforcer_visor.webp'),
    texLoader.loadAsync('assets/optimized/textures/enforcer_rings.webp'),
    texLoader.loadAsync('assets/optimized/textures/enforcer_armor.webp'),
    texLoader.loadAsync('assets/optimized/textures/mutant_steel.webp'),
    texLoader.loadAsync('assets/optimized/textures/mutant_hazard.webp'),
    texLoader.loadAsync('assets/optimized/textures/mutant_cables.webp'),
    texLoader.loadAsync('assets/optimized/textures/mutant_visor.webp'),
    texLoader.loadAsync('assets/optimized/textures/mutant_vent.webp'),
    texLoader.loadAsync('assets/optimized/textures/mutant_pistons.webp'),
    texLoader.loadAsync('assets/optimized/textures/portal_frame.webp'),
    texLoader.loadAsync('assets/optimized/textures/portal_vortex.webp'),
    texLoader.loadAsync('assets/optimized/textures/portal_rings.webp'),
    texLoader.loadAsync('assets/optimized/textures/portal_pedestal.webp'),
  ]);

  const floorTextures: Record<ZoneId, THREE.Texture> = {
    foundry: floorFoundryTex,
    spire: floorSpireTex,
    void: floorVoidTex,
    reactor: floorReactorTex,
    citadel: floorCitadelTex,
  };

  const archTextures: Record<ZoneId, THREE.Texture> = {
    foundry: archFoundryTex,
    spire: archSpireTex,
    void: archVoidTex,
    reactor: archReactorTex,
    citadel: archCitadelTex,
  };

  for (const skyTex of [skyTexA, skyTexB]) {
    skyTex.colorSpace = THREE.SRGBColorSpace;
    skyTex.wrapS = THREE.MirroredRepeatWrapping;
    skyTex.wrapT = THREE.ClampToEdgeWrapping;
    skyTex.anisotropy = 4;
    skyTex.needsUpdate = true;
  }
  for (const lavaTex of [lavaTexA, lavaTexB]) {
    lavaTex.colorSpace = THREE.SRGBColorSpace;
    lavaTex.wrapS = THREE.RepeatWrapping;
    lavaTex.wrapT = THREE.RepeatWrapping;
    lavaTex.anisotropy = 8;
    lavaTex.needsUpdate = true;
  }
  for (const pipeTex of [pipeTexA, pipeTexB]) {
    pipeTex.colorSpace = THREE.SRGBColorSpace;
    pipeTex.wrapS = THREE.RepeatWrapping;
    pipeTex.wrapT = THREE.RepeatWrapping;
    pipeTex.anisotropy = 8;
    pipeTex.needsUpdate = true;
  }
  for (const floorTex of Object.values(floorTextures)) {
    floorTex.colorSpace = THREE.SRGBColorSpace;
    floorTex.wrapS = THREE.RepeatWrapping;
    floorTex.wrapT = THREE.RepeatWrapping;
    floorTex.anisotropy = 8;
    floorTex.minFilter = THREE.LinearMipmapLinearFilter;
    floorTex.magFilter = THREE.LinearFilter;
    floorTex.needsUpdate = true;
  }
  for (const archTex of Object.values(archTextures)) {
    archTex.colorSpace = THREE.SRGBColorSpace;
    archTex.wrapS = THREE.RepeatWrapping;
    archTex.wrapT = THREE.RepeatWrapping;
    archTex.anisotropy = 8;
    archTex.minFilter = THREE.LinearMipmapLinearFilter;
    archTex.magFilter = THREE.LinearFilter;
    archTex.needsUpdate = true;
  }
  for (const propTex of [
    propCratesTex,
    propCargoCrateTex,
    propCrusherTex,
    propDestructibleWallTex,
    propTargetSwitchTex,
    propLaserBarrierTex,
    propEnergyBridgeTex,
    propJumpPadTex,
    propTrimLightsTex,
    propHazardBarrierTex,
  ]) {
    propTex.colorSpace = THREE.SRGBColorSpace;
    propTex.wrapS = THREE.RepeatWrapping;
    propTex.wrapT = THREE.RepeatWrapping;
    propTex.anisotropy = 8;
    propTex.minFilter = THREE.LinearMipmapLinearFilter;
    propTex.magFilter = THREE.LinearFilter;
    propTex.needsUpdate = true;
  }
  for (const wepTex of [
    blasterSheetTex,
    chaingunSheetTex,
    shotgunSheetTex,
    rocketSheetTex,
    railgunSheetTex,
    railgunPartsSheetTex,
    grenadeSheetTex,
  ]) {
    wepTex.colorSpace = THREE.SRGBColorSpace;
    wepTex.flipY = false;
    wepTex.wrapS = THREE.ClampToEdgeWrapping;
    wepTex.wrapT = THREE.ClampToEdgeWrapping;
    wepTex.anisotropy = 8;
    wepTex.minFilter = THREE.LinearMipmapLinearFilter;
    wepTex.magFilter = THREE.LinearFilter;
    wepTex.needsUpdate = true;
  }
  for (const projTex of [
    blasterProjTex,
    rocketProjTex,
    grenadeProjTex,
    shotgunShellTex,
    chaingunShellTex,
    railgunBeamTex,
    shotgunPelletsTex,
    enemyPlasmaCoreTex,
    enemyTrackingLaserTex,
    decalScorchAtlasTex,
    decalBulletAtlasTex,
    fxParticlesAtlasTex,
  ]) {
    projTex.colorSpace = THREE.SRGBColorSpace;
    projTex.flipY = true;
    projTex.wrapS = THREE.ClampToEdgeWrapping;
    projTex.wrapT = THREE.ClampToEdgeWrapping;
    projTex.anisotropy = 8;
    projTex.minFilter = THREE.LinearMipmapLinearFilter;
    projTex.magFilter = THREE.LinearFilter;
    projTex.needsUpdate = true;
  }
  // Tracking laser tiles seamlessly horizontally along the beam length (U axis)
  enemyTrackingLaserTex.wrapS = THREE.RepeatWrapping;
  enemyTrackingLaserTex.needsUpdate = true;
  for (const tTex of [
    turretSteelTex,
    turretRustTex,
    turretHazardTex,
    turretWeldsTex,
    turretGrimeTex,
    enforcerSteelTex,
    enforcerRustTex,
    enforcerHazardTex,
    enforcerArmorTex,
    mutantSteelTex,
    mutantHazardTex,
    mutantCablesTex,
    mutantPistonsTex,
  ]) {
    tTex.colorSpace = THREE.SRGBColorSpace;
    tTex.flipY = false;
    tTex.wrapS = THREE.RepeatWrapping;
    tTex.wrapT = THREE.RepeatWrapping;
    tTex.anisotropy = 8;
    tTex.minFilter = THREE.LinearMipmapLinearFilter;
    tTex.magFilter = THREE.LinearFilter;
    tTex.needsUpdate = true;
  }
  for (const lensTex of [
    turretSensorTex,
    enforcerVisorTex,
    enforcerRingsTex,
    mutantVisorTex,
    mutantVentTex,
  ]) {
    lensTex.colorSpace = THREE.SRGBColorSpace;
    lensTex.flipY = false;
    lensTex.wrapS = THREE.ClampToEdgeWrapping;
    lensTex.wrapT = THREE.ClampToEdgeWrapping;
    lensTex.anisotropy = 8;
    lensTex.minFilter = THREE.LinearMipmapLinearFilter;
    lensTex.magFilter = THREE.LinearFilter;
    lensTex.needsUpdate = true;
  }

  for (const pTex of [portalFrameTex, portalVortexTex, portalRingsTex, portalPedestalTex]) {
    pTex.colorSpace = THREE.SRGBColorSpace;
    pTex.wrapS = THREE.RepeatWrapping;
    pTex.wrapT = THREE.RepeatWrapping;
    pTex.anisotropy = 8;
    pTex.minFilter = THREE.LinearMipmapLinearFilter;
    pTex.magFilter = THREE.LinearFilter;
    pTex.needsUpdate = true;
  }
  // GLB portal frame uses GLTF UV orientation (flipY = false) and 16:9 aspect compensation
  portalFrameTex.flipY = false;
  portalFrameTex.repeat.set(0.5625 * 0.85, 0.85);
  portalFrameTex.needsUpdate = true;
  // Concentric stabilizer rings wrap around torus circumference (U) x tube section (V)
  portalRingsTex.repeat.set(3.0, 1.0);
  portalRingsTex.needsUpdate = true;

  allTextures.push(
    skyTexA,
    skyTexB,
    lavaTexA,
    lavaTexB,
    pipeTexA,
    pipeTexB,
    floorFoundryTex,
    floorSpireTex,
    floorVoidTex,
    floorReactorTex,
    floorCitadelTex,
    archFoundryTex,
    archSpireTex,
    archVoidTex,
    archReactorTex,
    archCitadelTex,
    blasterSheetTex,
    chaingunSheetTex,
    shotgunSheetTex,
    rocketSheetTex,
    railgunSheetTex,
    railgunPartsSheetTex,
    grenadeSheetTex,
    blasterProjTex,
    rocketProjTex,
    grenadeProjTex,
    shotgunShellTex,
    chaingunShellTex,
    railgunBeamTex,
    shotgunPelletsTex,
    enemyPlasmaCoreTex,
    enemyTrackingLaserTex,
    decalScorchAtlasTex,
    decalBulletAtlasTex,
    fxParticlesAtlasTex,
    propCratesTex,
    propCargoCrateTex,
    propCrusherTex,
    propDestructibleWallTex,
    propTargetSwitchTex,
    propLaserBarrierTex,
    propEnergyBridgeTex,
    propJumpPadTex,
    propTrimLightsTex,
    propHazardBarrierTex,
    turretSteelTex,
    turretRustTex,
    turretHazardTex,
    turretSensorTex,
    turretWeldsTex,
    turretGrimeTex,
    enforcerSteelTex,
    enforcerRustTex,
    enforcerHazardTex,
    enforcerVisorTex,
    enforcerRingsTex,
    enforcerArmorTex,
    mutantSteelTex,
    mutantHazardTex,
    mutantCablesTex,
    mutantVisorTex,
    mutantVentTex,
    mutantPistonsTex,
    portalFrameTex,
    portalVortexTex,
    portalRingsTex,
    portalPedestalTex
  );

  // Lighting & Atmosphere
  const initTheme = ZONES.foundry;
  const fog = new THREE.FogExp2(initTheme.fogColor, initTheme.fogDensity);
  scene.fog = fog;

  const hemiLight = new THREE.HemisphereLight(
    initTheme.hemiSky,
    initTheme.hemiGround,
    initTheme.hemiIntensity
  );
  scene.add(hemiLight);

  const dirLight = new THREE.DirectionalLight(initTheme.dirColor, initTheme.dirIntensity);
  dirLight.position.set(22, 42, 18);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.set(1024, 1024);
  dirLight.shadow.camera.near = 2;
  dirLight.shadow.camera.far = 140;
  const d = 32;
  dirLight.shadow.camera.left = -d;
  dirLight.shadow.camera.right = d;
  dirLight.shadow.camera.top = d;
  dirLight.shadow.camera.bottom = -d;
  dirLight.shadow.bias = -0.0006;
  scene.add(dirLight);
  scene.add(dirLight.target);

  const rimLight = new THREE.DirectionalLight(initTheme.rimColor, initTheme.rimIntensity);
  rimLight.position.set(-24, 18, -32);
  scene.add(rimLight);

  // Sky dome combining both uploaded orange-red smoky meteor skybox textures
  const skyMat = createSkyDomeMaterial(skyTexA, skyTexB);
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(320, 32, 20), skyMat);
  skyDome.frustumCulled = false;
  skyDome.renderOrder=999;
  scene.add(skyDome);

  // Scorching Volcanic Rock, Rusted Metal & Lava Abyss under all 5 curved racetrack zones (Z = +30 to -710)
  const magmaMat = createMagmaMaterial(lavaTexA, lavaTexB);
  const magmaPlane = new THREE.Mesh(new THREE.PlaneGeometry(280, 760, 1, 1), magmaMat);
  magmaPlane.rotation.x = -Math.PI / 2;
  magmaPlane.position.set(0, -6.5, -340);
  scene.add(magmaPlane);

  const makeTexturedMat = (
    tex: THREE.Texture,
    roughness: number,
    metalness: number,
    bumpScale: number
  ): THREE.MeshStandardMaterial =>
    new THREE.MeshStandardMaterial({
      map: tex,
      bumpMap: tex,
      bumpScale,
      color: 0xffffff,
      roughness,
      metalness,
    });

  const destructibleMat = new THREE.MeshStandardMaterial({
    map: propDestructibleWallTex,
    bumpMap: propDestructibleWallTex,
    bumpScale: 0.06,
    color: 0xffffff,
    emissive: new THREE.Color(0x3a1808),
    emissiveIntensity: 0.24,
    roughness: 0.72,
    metalness: 0.32,
  });

  const crusherMat = new THREE.MeshStandardMaterial({
    map: propCrusherTex,
    bumpMap: propCrusherTex,
    bumpScale: 0.065,
    color: 0xffffff,
    roughness: 0.44,
    metalness: 0.72,
  });

  const cargoCrateMat = new THREE.MeshStandardMaterial({
    map: propCargoCrateTex,
    bumpMap: propCargoCrateTex,
    bumpScale: 0.05,
    color: 0xffffff,
    roughness: 0.60,
    metalness: 0.56,
  });

  const bridgeMat = new THREE.MeshStandardMaterial({
    map: propEnergyBridgeTex,
    emissiveMap: propEnergyBridgeTex,
    color: 0xffffff,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 1.35,
    transparent: true,
    opacity: 0.92,
    roughness: 0.28,
    metalness: 0.55,
  });

  // Per-zone glowing industrial light strip trim materials (row selection handled via UVs)
  const trimRowByZone: Record<ZoneId, [number, number]> = {
    foundry: [0.835, 0.995], // Row 0: yellow/amber light bars + hazard stripes
    spire: [0.67, 0.83],     // Row 1: tinted cyan/electric blue
    void: [0.835, 0.995],    // Row 0: warm gold/amber light bars
    reactor: [0.67, 0.83],   // Row 1: glowing emerald green bars + beacons
    citadel: [0.50, 0.665],  // Row 2: glowing crimson red bars + chevrons
  };
  const makeZoneTrimMat = (tintHex: number): THREE.MeshStandardMaterial =>
    new THREE.MeshStandardMaterial({
      map: propTrimLightsTex,
      emissiveMap: propTrimLightsTex,
      color: new THREE.Color(0xffffff).lerp(new THREE.Color(tintHex), 0.32),
      emissive: new THREE.Color(0xffffff).lerp(new THREE.Color(tintHex), 0.45),
      emissiveIntensity: 1.55,
      roughness: 0.30,
      metalness: 0.62,
    });
  const zoneTrimMats: Record<ZoneId, THREE.MeshStandardMaterial> = {
    foundry: makeZoneTrimMat(0xff8822),
    spire: makeZoneTrimMat(0x22d3ee),
    void: makeZoneTrimMat(0xfbbf24),
    reactor: makeZoneTrimMat(0x10b981),
    citadel: makeZoneTrimMat(0xf43f5e),
  };

  // World-space tile depth (in meters) for each 16:9 zone floor texture (width = depth * 16/9)
  const zoneFloorTileDepth: Record<ZoneId, number> = {
    foundry: 4.5,
    spire: 4.5,
    void: 4.5,
    reactor: 4.2,
    citadel: 4.5,
  };

  // Shared per-zone seamless floor materials (uploaded 16:9 textures with bump relief)
  const zoneFloorMats: Record<ZoneId, THREE.MeshStandardMaterial> = {
    foundry: makeTexturedMat(floorTextures.foundry, 0.68, 0.58, 0.06),
    spire: makeTexturedMat(floorTextures.spire, 0.76, 0.34, 0.055),
    void: makeTexturedMat(floorTextures.void, 0.54, 0.56, 0.06),
    reactor: makeTexturedMat(floorTextures.reactor, 0.62, 0.62, 0.065),
    citadel: makeTexturedMat(floorTextures.citadel, 0.46, 0.72, 0.05),
  };

  // Per-zone architectural materials (walls, pillars, beams, towers, platform skirts)
  const zoneWallMats: Record<ZoneId, THREE.MeshStandardMaterial> = {
    foundry: makeTexturedMat(archTextures.foundry, 0.66, 0.56, 0.05),
    spire: makeTexturedMat(archTextures.spire, 0.76, 0.34, 0.045),
    void: makeTexturedMat(archTextures.void, 0.58, 0.52, 0.055),
    reactor: makeTexturedMat(archTextures.reactor, 0.56, 0.62, 0.048),
    citadel: makeTexturedMat(archTextures.citadel, 0.46, 0.72, 0.042),
  };

  const colliders: RuntimeCollider[] = [];
  const batches = new WorldBatches();
  const signs = new SignShop();
  const hazard = new THREE.MeshStandardMaterial({map:propHazardBarrierTex,color:0xffffff,roughness:0.6,metalness:0.38});

  for (let i = 0; i < LEVEL_BOXES.length; i++) {
    const def = LEVEL_BOXES[i];
    const kind = def.kind ?? 'solid';
    const geo = new THREE.BoxGeometry(def.w, def.h, def.d);
    let mat: THREE.Material | THREE.Material[];

    if (kind === 'destructible') {
      applyArchBoxUVs(geo, def.w, def.h, def.d, 4.2);
      mat = destructibleMat.clone();
    } else if (kind === 'crusher') {
      applyArchBoxUVs(geo, def.w, def.h, def.d, 3.6);
      mat = crusherMat.clone();
    } else if (kind === 'bridge') {
      // Map cyan hex energy grid + steel side rails seamlessly along bridge length (Z) and width (X)
      const repeatV = Math.max(1, Math.round(def.d / (def.w * 0.5625)));
      mapBoxFaceUVs(geo, [
        [0.0, 0.0, 0.14, repeatV], // +X side rail
        [0.86, 0.0, 1.0, repeatV], // -X side rail
        [0.0, 0.0, 1.0, repeatV],  // +Y walkable energy hex deck
        [0.0, 0.0, 1.0, repeatV],  // -Y underside
        [0.0, 0.0, 1.0, 0.15],     // +Z front edge
        [0.0, 0.0, 1.0, 0.15],     // -Z back edge
      ]);
      mat = bridgeMat.clone();
      if (def.trimColor) {
        const bm = mat as THREE.MeshStandardMaterial;
        bm.emissive.setHex(0xffffff).lerp(new THREE.Color(def.trimColor), 0.35);
      }
    } else if (kind === 'laser') {
      mat = laserCurtain(def,propLaserBarrierTex);
    } else {
      const isVerticalStructure = (def.h >= 2.2 || def.detail === 'beam' || def.detail === 'rail') && (kind === 'solid' || kind === 'moving');
      const isSmallCrate =
        !isVerticalStructure &&
        Math.abs(def.w - def.h) < 0.08 &&
        Math.abs(def.h - def.d) < 0.08 &&
        def.w <= 2.0;

      if (isVerticalStructure) {
        applyArchBoxUVs(geo, def.w, def.h, def.d, 4.5);
        mat = zoneWallMats[def.zone];
      } else if (isSmallCrate) {
        applyArchBoxUVs(geo, def.w, def.h, def.d, 1.8);
        mat = cargoCrateMat;
      } else {
        // Walkable platform / walkway / moving deck: 16:9 zone floor on top/bottom, 16:9 zone architecture on sides
        const floorTileD = zoneFloorTileDepth[def.zone];
        const floorTileW = floorTileD * ARCH_TEXTURE_ASPECT;
        const archSideH = 4.2;
        const archSideW = archSideH * ARCH_TEXTURE_ASPECT;
        applyWorldBoxUVs(geo, def.w, def.h, def.d, floorTileW, archSideW, archSideH, floorTileD);
        const sideMat = zoneWallMats[def.zone];
        const floorMat = zoneFloorMats[def.zone];
        mat = [sideMat, sideMat, floorMat, floorMat, sideMat, sideMat];
      }
    }

    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(def.x, def.y, def.z);
    mesh.castShadow = kind !== 'laser' && kind !== 'bridge';
    mesh.receiveShadow = kind !== 'laser';

    // Textured glowing industrial light-strip trim on platforms & crushers for crisp spatial readability
    if (def.trimColor && (kind === 'solid' || kind === 'moving' || kind === 'crusher')) {
      const trimMat = zoneTrimMats[def.zone];
      const [tv0, tv1] = trimRowByZone[def.zone];
      const trimH = 0.16;
      const trimW = def.w + 0.06;
      const trimRepU = Math.max(1, trimW / 2.2);
      const trimGeo = new THREE.BoxGeometry(trimW, trimH, 0.14);
      mapBoxFaceUVs(trimGeo, [
        [0.0, tv0, 0.12, tv1],
        [0.0, tv0, 0.12, tv1],
        [0.0, tv0, trimRepU, tv1],
        [0.0, tv0, trimRepU, tv1],
        [0.0, tv0, trimRepU, tv1],
        [0.0, tv0, trimRepU, tv1],
      ]);
      const trimFront = new THREE.Mesh(trimGeo, trimMat);
      trimFront.position.set(0, def.h / 2 - trimH / 2, -def.d / 2);
      mesh.add(trimFront);
      const trimBack = new THREE.Mesh(trimGeo, trimMat);
      trimBack.position.set(0, def.h / 2 - trimH / 2, def.d / 2);
      mesh.add(trimBack);
    }

    const active = kind !== 'bridge';
    mesh.visible = active;
    dressCollider(mesh,def,signs,hazard);
    if (kind === "solid") batches.fixed.add(mesh);
    else batches.addMoving(mesh);

    colliders.push({...makeBody(def,i),mesh});
  }

  // Architectural Background Landmarks across all 5 zones (solid for projectiles + weathered RustFall logo stencils)
  const logoTex = texLoader.load('assets/optimized/ui/rustfall_logo.webp');
  logoTex.colorSpace = THREE.SRGBColorSpace;
  logoTex.anisotropy = 4;
  allTextures.push(logoTex);
  const scenicColliders: ScenicCollider[] = [];
  const {rotors,vents,rotor}=buildFactory({batches,colliders,scenic:scenicColliders,signs,hazard,walls:zoneWallMats,pipeTextures:[pipeTexA,pipeTexB],logo:logoTex});

  // Jump Pads — mapped cleanly to the circular RF-JP-08 Kinetic Launch Pad on the left half of prop_jump_pad.jpg
  const jumpPadRings: THREE.Mesh[] = [];
  const padBaseMat = new THREE.MeshStandardMaterial({
    map: propJumpPadTex,
    emissiveMap: propJumpPadTex,
    color: 0xffffff,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.78,
    metalness: 0.62,
    roughness: 0.36,
  });
  for (const jp of LEVEL_JUMP_PADS) {
    const g = new THREE.Group();
    g.position.set(jp.x, jp.y, jp.z);
    const padGeo = new THREE.CylinderGeometry(jp.radius, jp.radius * 1.12, 0.24, 24);
    const padUv = padGeo.attributes.uv;
    const padNorm = padGeo.attributes.normal;
    for (let vi = 0; vi < padUv.count; vi++) {
      const ny = padNorm.getY(vi);
      const u = padUv.getX(vi);
      const v = padUv.getY(vi);
      if (Math.abs(ny) > 0.5) {
        // Circular top/bottom cap -> RF-JP-08 Kinetic Launch Pad centered in left square (u: 0..0.5625)
        padUv.setXY(vi, 0.28125 + (u - 0.5) * 0.51, 0.50 + (v - 0.5) * 0.91);
      } else {
        // Cylindrical side collar -> right-half industrial casing & conduit strip
        padUv.setXY(vi, 0.57 + u * 0.41, 0.04 + v * 0.16);
      }
    }
    padUv.needsUpdate = true;

    const base = new THREE.Mesh(padGeo, padBaseMat);
    base.position.y = -0.035;
    g.add(base);

    const glowCol = 0x1dbedb;
    const ringMat = new THREE.MeshStandardMaterial({
      color: glowCol,
      emissive: new THREE.Color(glowCol),
      emissiveIntensity: 1.9,
      roughness: 0.2,
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(jp.radius * 0.88, 0.08, 10, 24), ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.12;
    g.add(ring);
    jumpPadRings.push(ring);
    batches.addMoving(g);
  }

  // Target Switches — rusted steel frame with glowing red bullseye mapped cleanly to front & back faces
  const switches: RuntimeSwitch[] = [];
  for (const sw of LEVEL_SWITCHES) {
    const coreMat = new THREE.MeshStandardMaterial({
      map: propTargetSwitchTex,
      emissiveMap: propTargetSwitchTex,
      color: 0xffffff,
      emissive: new THREE.Color(0xff4422),
      emissiveIntensity: 1.55,
      roughness: 0.40,
      metalness: 0.62,
    });
    const swGeo = new THREE.BoxGeometry(sw.radius * 1.48, sw.radius * 1.48, sw.radius * 0.44);
    const steelSide: [number, number, number, number] = [0.375, 0.25, 0.415, 0.75];
    const bullseyeCell: [number, number, number, number] = [0.375, 0.25, 0.625, 0.75];
    mapBoxFaceUVs(swGeo, [
      steelSide,
      steelSide,
      steelSide,
      steelSide,
      bullseyeCell, // +Z front glowing bullseye
      bullseyeCell, // -Z back glowing bullseye
    ]);
    const core = new THREE.Mesh(swGeo, coreMat);
    core.position.set(sw.x, sw.y, sw.z);
    batches.addMoving(core);

    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: new THREE.Color(0xff5544),
      emissiveIntensity: 1.45,
      roughness: 0.3,
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(sw.radius * 1.05, 0.10, 10, 24), ringMat);
    ring.position.set(sw.x, sw.y, sw.z);
    batches.addMoving(ring);

    switches.push({ def: sw, mesh: core, ring, activated: false });
  }

  // Dimensional Portals (major monument arches at zone transitions 3, 6, 9, 12 and Victory 15)
  const portalArchSrc = portalGltf.scene.getObjectByName('Portal_Arch') ?? portalGltf.scene;
  // Bind uploaded portal frame texture onto the shared GLB archway materials before cloning
  portalArchSrc.traverse((child) => {
    if (!(child as THREE.Mesh).isMesh) return;
    const mesh = child as THREE.Mesh;
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const m of mats) {
      if (!(m instanceof THREE.MeshStandardMaterial)) continue;
      if (m.name === 'PortalFrame') {
        m.map = portalFrameTex;
        m.bumpMap = portalFrameTex;
        m.bumpScale = 0.042;
        m.color.setHex(0xffffff);
        m.metalness = 0.72;
        m.roughness = 0.42;
        m.envMapIntensity = 1.25;
        m.needsUpdate = true;
      } else if (m.name === 'PortalTrim') {
        m.map = portalFrameTex;
        m.bumpMap = portalFrameTex;
        m.bumpScale = 0.032;
        m.color.setHex(0xe2e8f0);
        m.metalness = 0.80;
        m.roughness = 0.34;
        m.envMapIntensity = 1.35;
        m.needsUpdate = true;
      } else if (m.name === 'PortalNodeGlow') {
        m.color.setHex(0xff8c24);
        m.emissive.setHex(0xff5a0a);
        m.emissiveIntensity = 0.95;
        m.metalness = 0.35;
        m.roughness = 0.25;
        m.needsUpdate = true;
      }
    }
  });

  // Shared materials & geometries for portal pedestals and concentric rotating stabilizer rings
  const portalPedestalMat = new THREE.MeshStandardMaterial({
    map: portalPedestalTex,
    bumpMap: portalPedestalTex,
    bumpScale: 0.045,
    metalness: 0.62,
    roughness: 0.48,
    envMapIntensity: 1.15,
    emissive: new THREE.Color(0xff9a3c),
    emissiveMap: portalPedestalTex,
    emissiveIntensity: 0.16,
  });
  const portalPedestalLowerGeo = new THREE.BoxGeometry(6.4, 0.10, 2.8);
  applyWorldBoxUVs(
    portalPedestalLowerGeo,
    6.4,
    0.10,
    2.8,
    2.6 * ARCH_TEXTURE_ASPECT,
    1.6 * ARCH_TEXTURE_ASPECT,
    1.6,
    2.6
  );
  const portalPedestalUpperGeo = new THREE.BoxGeometry(5.5, 0.08, 1.9);
  applyWorldBoxUVs(
    portalPedestalUpperGeo,
    5.5,
    0.08,
    1.9,
    2.6 * ARCH_TEXTURE_ASPECT,
    1.6 * ARCH_TEXTURE_ASPECT,
    1.6,
    2.6
  );

  const portalRingMat = new THREE.MeshStandardMaterial({
    map: portalRingsTex,
    bumpMap: portalRingsTex,
    bumpScale: 0.035,
    metalness: 0.78,
    roughness: 0.34,
    envMapIntensity: 1.3,
    emissive: new THREE.Color(0xff8c24),
    emissiveMap: portalRingsTex,
    emissiveIntensity: 0.58,
  });
  const outerRingGeo = new THREE.TorusGeometry(1.74, 0.14, 12, 40);
  const innerRingGeo = new THREE.TorusGeometry(1.38, 0.095, 10, 36);
  const vortexPlaneGeo = new THREE.PlaneGeometry(3.45, 3.45);

  const portalMats: THREE.ShaderMaterial[] = [];
  const portalStabilizerRings: Array<{ outer: THREE.Mesh; inner: THREE.Mesh; phase: number }> = [];
  const majorIndices = new Set([3, 6, 9, 12]);
  for (const p of LEVEL_PORTALS) {
    const isMajorPortal = majorIndices.has(p.checkpointIndex) || p.isVictory === true;
    const col = p.isVictory ? 0xfbbf24 : ZONES[p.targetZone].portalColor;

    if (isMajorPortal) {
      // Industrial stepped portal pedestal/base platform
      const baseLower = new THREE.Mesh(portalPedestalLowerGeo, portalPedestalMat);
      baseLower.position.set(p.x, p.y + 0.05, p.z);
      baseLower.castShadow = true;
      baseLower.receiveShadow = true;
      batches.fixed.add(baseLower);

      const baseUpper = new THREE.Mesh(portalPedestalUpperGeo, portalPedestalMat);
      baseUpper.position.set(p.x, p.y + 0.14, p.z);
      baseUpper.castShadow = true;
      baseUpper.receiveShadow = true;
      batches.fixed.add(baseUpper);
      for (const [box,w,h,d] of [[baseLower,6.4,0.1,2.8],[baseUpper,5.5,0.08,1.9]] as const) {
        const {x,y,z}=box.position;
        colliders.push({...makeBody({x,y,z,w,h,d,detail:'step',zone:p.targetZone},colliders.length),mesh:box});
      }

      // Outer portal archway seated on top of the pedestal
      const arch = portalArchSrc.clone(true);
      normalizeGrounded(arch);
      arch.position.set(p.x, p.y + 0.16, p.z);
      arch.traverse((c) => {
        if ((c as THREE.Mesh).isMesh) {
          c.castShadow = true;
          c.receiveShadow = true;
        }
      });
      batches.addMoving(arch);
      for (const sign of [-1,1]) {
        const pier = {x:p.x+sign*2.52,y:p.y+2.35,z:p.z,w:0.96,h:4.5,d:1.26,zone:p.targetZone,detail:'post' as const};
        colliders.push({...makeBody(pier,colliders.length),mesh:arch});
      }

      const coreY = p.y + 2.82;

      // Concentric counter-rotating industrial stabilizer rings around the vortex
      const outerRing = new THREE.Mesh(outerRingGeo, portalRingMat);
      outerRing.position.set(p.x, coreY, p.z);
      outerRing.scale.set(1, 1, 0.55);
      outerRing.castShadow = true;
      outerRing.receiveShadow = true;
      batches.addMoving(outerRing);

      const innerRing = new THREE.Mesh(innerRingGeo, portalRingMat);
      innerRing.position.set(p.x, coreY, p.z);
      innerRing.scale.set(1, 1, 0.48);
      innerRing.castShadow = true;
      innerRing.receiveShadow = true;
      batches.addMoving(innerRing);

      portalStabilizerRings.push({
        outer: outerRing,
        inner: innerRing,
        phase: p.checkpointIndex * 0.9,
      });

      // Swirling fiery plasma vortex core disc with additive emissive glow
      const vortexMat = createPortalVortexMaterial(col, portalVortexTex);
      portalMats.push(vortexMat);
      const vortex = new THREE.Mesh(vortexPlaneGeo, vortexMat);
      vortex.position.set(p.x, coreY, p.z);
      batches.addMoving(vortex);
    } else if (p.checkpointIndex > 0) {
      const cpMat = new THREE.MeshStandardMaterial({
        map: portalRingsTex,
        color: col,
        emissive: new THREE.Color(col),
        emissiveMap: portalRingsTex,
        emissiveIntensity: 1.65,
        metalness: 0.65,
        roughness: 0.28,
      });
      const halo = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.10, 10, 28), cpMat);
      halo.rotation.x = Math.PI / 2;
      halo.position.set(p.x, p.y + 0.12, p.z);
      batches.fixed.add(halo);
    }
  }

  // Bind cropped RF-04 turret & Cyber Hound material swatches onto shared GLB materials before cloning
  const enemyMatSpecs: Record<
    string,
    {
      tex: THREE.Texture;
      bumpScale?: number;
      metalness: number;
      roughness: number;
      envMapIntensity: number;
      emissiveHex?: number;
      emissiveIntensity?: number;
    }
  > = {
    TurretMatSteel: {
      tex: turretSteelTex,
      bumpScale: 0.032,
      metalness: 0.74,
      roughness: 0.40,
      envMapIntensity: 1.25,
    },
    TurretMatRust: {
      tex: turretRustTex,
      bumpScale: 0.048,
      metalness: 0.36,
      roughness: 0.74,
      envMapIntensity: 0.85,
    },
    TurretMatHazard: {
      tex: turretHazardTex,
      bumpScale: 0.024,
      metalness: 0.28,
      roughness: 0.48,
      envMapIntensity: 1.0,
    },
    TurretMatSensor: {
      tex: turretSensorTex,
      metalness: 0.24,
      roughness: 0.16,
      envMapIntensity: 1.35,
      emissiveHex: 0xff7722,
      emissiveIntensity: 1.85,
    },
    TurretMatWelds: {
      tex: turretWeldsTex,
      bumpScale: 0.042,
      metalness: 0.64,
      roughness: 0.48,
      envMapIntensity: 1.15,
    },
    TurretMatGrime: {
      tex: turretGrimeTex,
      bumpScale: 0.036,
      metalness: 0.48,
      roughness: 0.64,
      envMapIntensity: 0.95,
    },
    EnforcerMatSteel: {
      tex: enforcerSteelTex,
      bumpScale: 0.032,
      metalness: 0.78,
      roughness: 0.36,
      envMapIntensity: 1.28,
    },
    EnforcerMatRust: {
      tex: enforcerRustTex,
      bumpScale: 0.048,
      metalness: 0.36,
      roughness: 0.72,
      envMapIntensity: 0.85,
    },
    EnforcerMatHazard: {
      tex: enforcerHazardTex,
      bumpScale: 0.024,
      metalness: 0.28,
      roughness: 0.46,
      envMapIntensity: 1.0,
    },
    EnforcerMatVisor: {
      tex: enforcerVisorTex,
      metalness: 0.20,
      roughness: 0.16,
      envMapIntensity: 1.35,
      emissiveHex: 0xff3b18,
      emissiveIntensity: 2.1,
    },
    EnforcerMatRings: {
      tex: enforcerRingsTex,
      metalness: 0.18,
      roughness: 0.16,
      envMapIntensity: 1.4,
      emissiveHex: 0xff6e18,
      emissiveIntensity: 2.4,
    },
    EnforcerMatArmor: {
      tex: enforcerArmorTex,
      bumpScale: 0.038,
      metalness: 0.70,
      roughness: 0.42,
      envMapIntensity: 1.2,
    },
    MutantMatSteel: {
      tex: mutantSteelTex,
      bumpScale: 0.036,
      metalness: 0.74,
      roughness: 0.40,
      envMapIntensity: 1.25,
    },
    MutantMatHazard: {
      tex: mutantHazardTex,
      bumpScale: 0.024,
      metalness: 0.28,
      roughness: 0.46,
      envMapIntensity: 1.0,
    },
    MutantMatCables: {
      tex: mutantCablesTex,
      bumpScale: 0.052,
      metalness: 0.46,
      roughness: 0.50,
      envMapIntensity: 1.12,
    },
    MutantMatVisor: {
      tex: mutantVisorTex,
      metalness: 0.24,
      roughness: 0.18,
      envMapIntensity: 1.35,
      emissiveHex: 0xff3a14,
      emissiveIntensity: 2.0,
    },
    MutantMatVent: {
      tex: mutantVentTex,
      metalness: 0.22,
      roughness: 0.20,
      envMapIntensity: 1.35,
      emissiveHex: 0xff5a12,
      emissiveIntensity: 2.15,
    },
    MutantMatPistons: {
      tex: mutantPistonsTex,
      bumpScale: 0.042,
      metalness: 0.76,
      roughness: 0.34,
      envMapIntensity: 1.3,
    },
  };
  enemiesGltf.scene.traverse((child) => {
    if (!(child as THREE.Mesh).isMesh) return;
    const mesh = child as THREE.Mesh;
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const m of mats) {
      if (!(m instanceof THREE.MeshStandardMaterial)) continue;
      const spec = enemyMatSpecs[m.name];
      if (!spec) continue;
      m.map = spec.tex;
      m.color.setHex(0xffffff);
      m.metalness = spec.metalness;
      m.roughness = spec.roughness;
      m.envMapIntensity = spec.envMapIntensity;
      if (spec.bumpScale !== undefined) {
        m.bumpMap = spec.tex;
        m.bumpScale = spec.bumpScale;
      }
      if (spec.emissiveHex !== undefined) {
        m.emissiveMap = spec.tex;
        m.emissive.setHex(spec.emissiveHex);
        m.emissiveIntensity = spec.emissiveIntensity ?? 1.75;
      }
      m.needsUpdate = true;
    }
  });

  // Enemies
  const turretBaseSrc = enemiesGltf.scene.getObjectByName('Enemy_Turret_Base')!;
  const turretHeavyBaseSrc =
    enemiesGltf.scene.getObjectByName('Enemy_Turret_Heavy_Base') ?? turretBaseSrc;
  const turretHeadSrc = enemiesGltf.scene.getObjectByName('Enemy_Turret_Head')!;
  const turretRapidSrc = enemiesGltf.scene.getObjectByName('Enemy_Turret_Rapid_Head') ?? turretHeadSrc;
  const turretLaserSrc = enemiesGltf.scene.getObjectByName('Enemy_Turret_Laser_Head') ?? turretHeadSrc;
  const enforcerSrc = enemiesGltf.scene.getObjectByName('Enemy_Enforcer')!;
  const beastSrc = enemiesGltf.scene.getObjectByName('Enemy_Beast')!;
  const beastStalkerSrc = enemiesGltf.scene.getObjectByName('Enemy_Beast_Stalker') ?? beastSrc;
  const beastHeavySrc = enemiesGltf.scene.getObjectByName('Enemy_Beast_Heavy') ?? beastSrc;

  const shadowMat = createContactShadowMaterial();
  const shadowGeo = new THREE.PlaneGeometry(2.3, 2.3);
  shadowGeo.rotateX(-Math.PI / 2);

  const telegraphGeo = buildTrackingLaserRibbonGeo(1.0, 0.36);

  const hpBarBgGeo = new THREE.PlaneGeometry(1.45, 0.16);
  const hpBarBgMat = new THREE.MeshBasicMaterial({ color: 0x0a0d14, side: THREE.DoubleSide });
  const hpBarFillGeo = new THREE.PlaneGeometry(1.37, 0.10);

  const enemies: RuntimeEnemy[] = [];
  for (const def of LEVEL_ENEMIES) {
    const root = new THREE.Group();
    root.position.set(def.x, def.y, def.z);
    let head: THREE.Object3D | undefined;
    let telegraph: THREE.Mesh | undefined;
    let maxHp = 135;
    let barY = 2.35;

    if (def.type === 'turret' || def.type === 'turret_rapid' || def.type === 'turret_laser') {
      const baseSrc = def.type === 'turret_rapid' ? turretHeavyBaseSrc : turretBaseSrc;
      const base = baseSrc.clone(true);
      normalizeGrounded(base);
      root.add(base);

      const headPivot = new THREE.Group();
      headPivot.position.set(0, 1.05, 0);
      const srcHead =
        def.type === 'turret_rapid'
          ? turretRapidSrc
          : def.type === 'turret_laser'
            ? turretLaserSrc
            : turretHeadSrc;
      const headMesh = srcHead.clone(true);
      headMesh.position.set(0, 0, 0);
      headPivot.add(headMesh);
      root.add(headPivot);
      head = headPivot;
      maxHp = def.type === 'turret_laser' ? 185 : def.type === 'turret_rapid' ? 165 : 135;
      barY = def.type === 'turret_rapid' ? 2.35 : 2.15;

      if (def.type === 'turret_laser') {
        const telegraphMat = createTrackingLaserMaterial(enemyTrackingLaserTex, {
          boost: 1.6,
          opacity: 0.78,
          beamLen: 18,
          scrollSpeed: 2.4,
        });
        telegraph = new THREE.Mesh(telegraphGeo, telegraphMat);
        telegraph.visible = false;
        batches.addMoving(telegraph,def.z);
      }
    } else if (def.type === 'enforcer') {
      const m = enforcerSrc.clone(true);
      normalizeGrounded(m);
      root.add(m);
      maxHp = 205;
      barY = 2.55;
    } else if (def.type === 'beast_stalker') {
      const m = beastStalkerSrc.clone(true);
      normalizeGrounded(m);
      root.add(m);
      maxHp = 190;
      barY = 2.15;
    } else if (def.type === 'beast_heavy') {
      const m = beastHeavySrc.clone(true);
      normalizeGrounded(m);
      root.add(m);
      maxHp = 380;
      barY = 2.85;
    } else {
      const m = beastSrc.clone(true);
      normalizeGrounded(m);
      root.add(m);
      maxHp = 230;
      barY = 2.25;
    }

    root.traverse((c) => {
      if ((c as THREE.Mesh).isMesh) {
        c.castShadow = true;
        c.receiveShadow = true;
      }
    });

    // Diegetic 3D armored health bar above enemy (appears once damaged)
    const hpBarGroup = new THREE.Group();
    hpBarGroup.position.set(0, barY, 0);
    const hpBg = new THREE.Mesh(hpBarBgGeo, hpBarBgMat);
    const hpFillMat = new THREE.MeshBasicMaterial({
      color: def.type === 'beast_heavy' ? 0xf97316 : 0xff3b30,
      side: THREE.DoubleSide,
    });
    const hpBarFill = new THREE.Mesh(hpBarFillGeo, hpFillMat);
    hpBarFill.position.z = 0.012;
    hpBarGroup.add(hpBg, hpBarFill);
    hpBarGroup.visible = false;
    root.add(hpBarGroup);

    batches.addMoving(root);

    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    shadow.position.set(def.x, def.y + 0.03, def.z);
    if (def.type === 'beast_heavy') shadow.scale.setScalar(1.35);
    batches.addMoving(shadow);

    enemies.push({
      def, hull:actorBody(def),aim:new THREE.Vector3(),alerted:false,
      root,
      head,
      shadow,
      telegraph,
      hpBarGroup,
      hpBarFill,
      x: def.x,
      y: def.y,
      z: def.z,
      hp: maxHp,
      maxHp,
      alive: true,
      fireTimer: 0.7 + Math.random() * 0.7,
      burstLeft: 0,
      chargeTimer: 0,
      lungeTimer: 0,
      phase: Math.random() * Math.PI * 2,
      hurtFlash: 0,
    });
  }

  // 3D Industrial Health & Ammo Pickups — MED-01 (left half) and AMMO (right half) of prop_crates_sheet.jpg
  const pickups: RuntimePickup[] = [];
  const hpCaseGeo = new THREE.BoxGeometry(0.76, 0.52, 0.56);
  const hpFront: [number, number, number, number] = [0.005, 0.505, 0.278, 0.995];
  const hpSide: [number, number, number, number] = [0.282, 0.505, 0.438, 0.995];
  const hpTop: [number, number, number, number] = [0.005, 0.165, 0.278, 0.495];
  mapBoxFaceUVs(hpCaseGeo, [hpSide, hpSide, hpTop, hpTop, hpFront, hpFront]);

  const ammoCaseGeo = new THREE.BoxGeometry(0.76, 0.52, 0.56);
  const ammoFront: [number, number, number, number] = [0.502, 0.505, 0.768, 0.995];
  const ammoSide: [number, number, number, number] = [0.772, 0.505, 0.935, 0.995];
  const ammoTop: [number, number, number, number] = [0.502, 0.165, 0.768, 0.495];
  mapBoxFaceUVs(ammoCaseGeo, [ammoSide, ammoSide, ammoTop, ammoTop, ammoFront, ammoFront]);

  const pickupRingGeo = new THREE.TorusGeometry(0.64, 0.055, 8, 20);

  const hpCaseMat = new THREE.MeshStandardMaterial({
    map: propCratesTex,
    emissiveMap: propCratesTex,
    color: 0xffffff,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.36,
    metalness: 0.46,
    roughness: 0.52,
  });
  const hpGlowMat = new THREE.MeshStandardMaterial({
    color: 0x22e5a8,
    emissive: new THREE.Color(0x10b981),
    emissiveIntensity: 2.0,
    roughness: 0.2,
  });
  const ammoCaseMat = new THREE.MeshStandardMaterial({
    map: propCratesTex,
    emissiveMap: propCratesTex,
    color: 0xffffff,
    emissive: new THREE.Color(0xffffff),
    emissiveIntensity: 0.36,
    metalness: 0.48,
    roughness: 0.50,
  });
  const ammoGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: new THREE.Color(0xf59e0b),
    emissiveIntensity: 2.0,
    roughness: 0.2,
  });

  for (const def of LEVEL_PICKUPS) {
    const root = new THREE.Group();
    root.position.set(def.x, def.y + 0.72, def.z);
    const box = new THREE.Mesh(
      def.kind === 'health' ? hpCaseGeo : ammoCaseGeo,
      def.kind === 'health' ? hpCaseMat : ammoCaseMat
    );
    box.castShadow = true;
    box.receiveShadow = true;
    root.add(box);
    const ring = new THREE.Mesh(pickupRingGeo, def.kind === 'health' ? hpGlowMat : ammoGlowMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.52;
    root.add(ring);
    batches.addMoving(root);

    pickups.push({
      def,
      root,
      ring,
      active: !def.fortuneOnly,
      collected: false,
      phase: Math.random() * Math.PI * 2,
    });
  }

  // Extract all 6 weapon templates
  const getWeapon = (nodeName: string) => {
    const obj = (weaponsGltf.scene.getObjectByName(nodeName) ?? weaponsGltf.scene).clone(true);
    obj.position.set(0, 0, 0);
    return obj;
  };
  const applyWeaponSheet = (
    root: THREE.Object3D,
    tex: THREE.Texture,
    prefix: string,
    glowColorHex = 0xffe066,
    glowIntensity = 0.92
  ) => {
    root.traverse((child) => {
      if (!(child as THREE.Mesh).isMesh) return;
      const mesh = child as THREE.Mesh;
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      const nextMats = mats.map((m) => {
        if (!(m instanceof THREE.MeshStandardMaterial) || !m.name.startsWith(prefix)) return m;
        const cloned = m.clone();
        cloned.map = tex;
        cloned.color.setHex(0xffffff);
        cloned.envMapIntensity = cloned.name.endsWith('Barrel') ? 1.55 : 1.25;
        if (cloned.name.endsWith('Glow')) {
          cloned.emissiveMap = tex;
          cloned.emissive.setHex(glowColorHex);
          cloned.emissiveIntensity = glowIntensity;
        }
        cloned.needsUpdate = true;
        return cloned;
      });
      mesh.material = Array.isArray(mesh.material) ? nextMats : nextMats[0];
    });
  };

  const weaponTemplates: Record<WeaponId, THREE.Object3D> = {
    blaster: getWeapon('Weapon_Blaster'),
    shotgun: getWeapon('Weapon_Shotgun'),
    rocket: getWeapon('Weapon_Rocket'),
    railgun: getWeapon('Weapon_Railgun'),
    grenade: getWeapon('Weapon_Grenade'),
    chaingun: getWeapon('Weapon_Chaingun'),
  };
  applyWeaponSheet(weaponTemplates.blaster, blasterSheetTex, 'BlasterSheet', 0xffe066, 0.92);
  applyWeaponSheet(weaponTemplates.chaingun, chaingunSheetTex, 'ChaingunSheet');
  applyWeaponSheet(weaponTemplates.shotgun, shotgunSheetTex, 'ShotgunSheet');
  applyWeaponSheet(weaponTemplates.rocket, rocketSheetTex, 'RocketSheet');
  applyWeaponSheet(weaponTemplates.railgun, railgunSheetTex, 'RailgunSheet', 0x38bdf8, 1.45);
  applyWeaponSheet(weaponTemplates.railgun, railgunPartsSheetTex, 'RailgunParts');
  applyWeaponSheet(weaponTemplates.grenade, grenadeSheetTex, 'GrenadeSheet');

  // Smooth atmosphere lerping helpers
  const tmpZenith = new THREE.Color();
  const tmpHorizon = new THREE.Color();
  const tmpGround = new THREE.Color();
  const tmpSkyTint = new THREE.Color();
  const tmpFog = new THREE.Color();
  const tmpHemiSky = new THREE.Color();
  const tmpHemiGround = new THREE.Color();
  const tmpDir = new THREE.Color();
  const tmpRim = new THREE.Color();

  const tmpMagA = new THREE.Color();
  const tmpMagB = new THREE.Color();
  const tmpMagC = new THREE.Color();

  const air = furnaceAir(scene);
  const machines=machinery(scene,pipeTexB,fxParticlesAtlasTex,rotors,vents);
  let currentZone:ZoneId="foundry";
  const lasers=colliders.filter(c=>c.kind==="laser");
  const applyZoneAtmosphere = (zone: ZoneId, dt: number, instant = false) => {
    currentZone=zone;
    const t = ZONES[zone];
    const k = instant ? 1.0 : Math.min(1.0, dt * 2.4);
    tmpZenith.set(t.skyZenith);
    tmpHorizon.set(t.skyHorizon);
    tmpGround.set(t.skyGround);
    tmpSkyTint.set(t.skyTint);
    tmpFog.set(t.fogColor);
    tmpHemiSky.setHex(t.hemiSky);
    tmpHemiGround.setHex(t.hemiGround);
    tmpDir.setHex(t.dirColor);
    tmpRim.setHex(t.rimColor);

    let targetZoneMix = 0.48;
    if (zone === 'foundry') {
      tmpMagA.set('#2a0804');
      tmpMagB.set('#e6420e');
      tmpMagC.set('#ffcc44');
      targetZoneMix = 0.46;
    } else if (zone === 'spire') {
      tmpMagA.set('#1c0c0a');
      tmpMagB.set('#b83e18');
      tmpMagC.set('#ff9e44');
      targetZoneMix = 0.56;
    } else if (zone === 'void') {
      tmpMagA.set('#1c070d');
      tmpMagB.set('#a82230');
      tmpMagC.set('#fbbf24');
      targetZoneMix = 0.42;
    } else if (zone === 'reactor') {
      tmpMagA.set('#141008');
      tmpMagB.set('#c44a16');
      tmpMagC.set('#34d399');
      targetZoneMix = 0.54;
    } else {
      tmpMagA.set('#1a0408');
      tmpMagB.set('#bd1d2e');
      tmpMagC.set('#fbbf24');
      targetZoneMix = 0.44;
    }

    skyMat.uniforms.uZenith.value.lerp(tmpZenith, k);
    skyMat.uniforms.uHorizon.value.lerp(tmpHorizon, k);
    skyMat.uniforms.uGround.value.lerp(tmpGround, k);
    skyMat.uniforms.uSkyTint.value.lerp(tmpSkyTint, k);
    skyMat.uniforms.uAzimuthOffset.value +=
      (t.skyAzimuthOffset - skyMat.uniforms.uAzimuthOffset.value) * k;
    magmaMat.uniforms.uColorA.value.lerp(tmpMagA, k);
    magmaMat.uniforms.uColorB.value.lerp(tmpMagB, k);
    magmaMat.uniforms.uColorC.value.lerp(tmpMagC, k);
    magmaMat.uniforms.uZoneMix.value +=
      (targetZoneMix - magmaMat.uniforms.uZoneMix.value) * k;
    fog.color.lerp(tmpFog, k);
    fog.density += (t.fogDensity - fog.density) * k;
    hemiLight.color.lerp(tmpHemiSky, k);
    hemiLight.groundColor.lerp(tmpHemiGround, k);
    hemiLight.intensity += (t.hemiIntensity - hemiLight.intensity) * k;
    dirLight.color.lerp(tmpDir, k);
    dirLight.intensity += (t.dirIntensity - dirLight.intensity) * k;
    rimLight.color.lerp(tmpRim, k);
    rimLight.intensity += (t.rimIntensity - rimLight.intensity) * k;
  };

  let visualTime=0;
  const updateVisuals = (simulationTime: number, dt: number, detail=true) => {
    // Smoke, clouds and rotors can drift on the start line. Gates and moving
    // platforms must remain on the deterministic race clock.
    visualTime+=dt;
    const time=visualTime;
    air.update(time,currentZone,dt);
    machines.update(time,skyDome.position.z,detail);
    rotor.rotation.z=-time*.29;
    for (const laser of lasers) updateCurtain(laser,simulationTime);
    skyMat.uniforms.uTime.value = time;
    magmaMat.uniforms.uTime.value = time;
    for (const pm of portalMats) pm.uniforms.uTime.value = time;
    for (const pr of portalStabilizerRings) {
      pr.outer.rotation.z = time * 0.55 + pr.phase;
      pr.inner.rotation.z = -time * 0.95 - pr.phase;
    }
    for (const r of jumpPadRings) {
      r.rotation.z = time * 2.4;
      const s = 0.94 + Math.sin(time * 5.2) * 0.06;
      r.scale.set(s, s, 1);
    }
    for (let si = 0; si < switches.length; si++) {
      const sw = switches[si];
      const ringMaterial=sw.ring.material as THREE.MeshStandardMaterial;
      ringMaterial.emissive.setHex(sw.activated?0x00fdb5:0xff2912);
      ringMaterial.emissiveIntensity=sw.activated?0.72:1.4+0.24*Math.sin(time*3.8);
      if (sw.activated) {
        sw.mesh.rotation.y += dt * 0.55;
      } else {
        sw.mesh.rotation.y = Math.sin(time * 1.9 + si * 1.3) * 0.34;
      }
      sw.ring.rotation.z -= dt * 1.7;
    }
    for (const pk of pickups) {
      if (!pk.active || pk.collected) continue;
      pk.root.rotation.y += dt * 1.9;
      pk.root.position.y = pk.def.y + 0.72 + Math.sin(time * 3.0 + pk.phase) * 0.14;
      pk.ring.rotation.z = -time * 2.1;
    }
  };

  batches.bake(scene);
  return {
    batches,
    colliders,
    scenicColliders,
    switches,
    enemies,
    pickups,
    skyDome,
    skyMat,
    skyEnvSource: skyTexA,
    magmaMat,
    portalMats,
    jumpPadRings,
    hemiLight,
    dirLight,
    rimLight,
    fog,
    textures: allTextures,
    weaponTemplates,
    projectileTextures: {
      blasterEnergy: blasterProjTex,
      rocketSheet: rocketProjTex,
      grenadeSheet: grenadeProjTex,
      shotgunShellSheet: shotgunShellTex,
      chaingunShellSheet: chaingunShellTex,
      railgunBeam: railgunBeamTex,
      shotgunPellets: shotgunPelletsTex,
      enemyPlasmaCore: enemyPlasmaCoreTex,
      enemyTrackingLaser: enemyTrackingLaserTex,
      decalScorchAtlas: decalScorchAtlasTex,
      decalBulletAtlas: decalBulletAtlasTex,
      fxParticlesAtlas: fxParticlesAtlasTex,
    },
    applyZoneAtmosphere,
    updateVisuals,
  };
}

