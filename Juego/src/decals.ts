import * as THREE from 'three';
import type { RuntimeCollider } from './types';

export type DecalKind = 'bullet' | 'scorch' | 'rail';

interface PooledDecal {
  mesh: THREE.Mesh;
}

const MAX_BULLET_DECALS = 56;
const MAX_SCORCH_DECALS = 32;
const MAX_RAIL_DECALS = 16;

const ATLAS_COLS = 8;
const ATLAS_ROWS = 3;

// Bullet atlas (8x3 = 24 cells) curated subsets for weapon variety:
// Cells 0..6: clean single holes & ricochet slashes; 7..10: multi-hole pellet clusters;
// 11..15, 17..18, 22..23: jagged/pierced high-energy breaches; 16, 19..21: heavy dents & craters
const BULLET_SINGLE_CELLS = [0, 1, 2, 3, 4, 5, 6, 16, 17, 18, 19, 20, 21, 22, 23];
const BULLET_CLUSTER_CELLS = [0, 1, 2, 7, 8, 9, 10, 16, 19, 20];
const RAIL_BREACH_CELLS = [11, 12, 13, 14, 15, 17, 18, 22, 23];

/**
 * Builds 24 reusable PlaneGeometry(1, 1) meshes UV-mapped to each cell of an 8x3 atlas.
 * A tiny UV inset prevents neighbor-cell bleeding under linear mipmap filtering.
 */
function buildAtlasCellGeometries(cols: number, rows: number): THREE.PlaneGeometry[] {
  const geos: THREE.PlaneGeometry[] = [];
  const insetU = 0.004;
  const insetV = 0.006;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const geo = new THREE.PlaneGeometry(1, 1);
      const uv = geo.attributes.uv as THREE.BufferAttribute;
      const u0 = c / cols + insetU;
      const u1 = (c + 1) / cols - insetU;
      // flipY=true: row 0 is at the top (v near 1), row rows-1 at the bottom (v near 0)
      const v1 = 1 - r / rows - insetV;
      const v0 = 1 - (r + 1) / rows + insetV;

      for (let i = 0; i < uv.count; i++) {
        const u = uv.getX(i);
        const v = uv.getY(i);
        uv.setXY(i, u < 0.5 ? u0 : u1, v < 0.5 ? v0 : v1);
      }
      uv.needsUpdate = true;
      geos.push(geo);
    }
  }
  return geos;
}

export class ImpactDecalSystem {
  private group = new THREE.Group();
  private cellGeos: THREE.PlaneGeometry[];
  private bulletPool: PooledDecal[] = [];
  private scorchPool: PooledDecal[] = [];
  private railPool: PooledDecal[] = [];
  private bulletIdx = 0;
  private scorchIdx = 0;
  private railIdx = 0;

  private readonly up = new THREE.Vector3(0, 0, 1);
  private readonly tmpQuat = new THREE.Quaternion();
  private readonly spinQuat = new THREE.Quaternion();

  constructor(
    scene: THREE.Scene,
    scorchAtlas: THREE.Texture,
    bulletAtlas: THREE.Texture
  ) {
    this.group.name = 'ImpactDecals';
    scene.add(this.group);

    this.cellGeos = buildAtlasCellGeometries(ATLAS_COLS, ATLAS_ROWS);

    const bulletMat = new THREE.MeshBasicMaterial({
      map: bulletAtlas,
      transparent: true,
      opacity: 0.94,
      alphaTest: 0.02,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    const scorchMat = new THREE.MeshBasicMaterial({
      map: scorchAtlas,
      transparent: true,
      opacity: 0.94,
      alphaTest: 0.02,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    const railMat = new THREE.MeshBasicMaterial({
      map: bulletAtlas,
      color: 0x9de4ff,
      transparent: true,
      opacity: 0.96,
      alphaTest: 0.02,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });

    const alloc = (count: number, mat: THREE.MeshBasicMaterial, pool: PooledDecal[]) => {
      for (let i = 0; i < count; i++) {
        const mesh = new THREE.Mesh(this.cellGeos[i % this.cellGeos.length], mat);
        mesh.visible = false;
        mesh.renderOrder = 2;
        this.group.add(mesh);
        pool.push({ mesh });
      }
    };

    alloc(MAX_BULLET_DECALS, bulletMat, this.bulletPool);
    alloc(MAX_SCORCH_DECALS, scorchMat, this.scorchPool);
    alloc(MAX_RAIL_DECALS, railMat, this.railPool);
  }

  public spawn(pos: THREE.Vector3, normal: THREE.Vector3, kind: DecalKind, size?: number, surface?: RuntimeCollider): void {
    if(surface && !surface.active)return;
    let entry: PooledDecal;
    let scale = size ?? 0.52;
    let cellIdx = 0;

    if (kind === 'scorch') {
      entry = this.scorchPool[this.scorchIdx % this.scorchPool.length];
      this.scorchIdx++;
      scale = size ?? 2.45 + Math.random() * 0.72;
      cellIdx = Math.floor(Math.random() * this.cellGeos.length);
    } else if (kind === 'rail') {
      entry = this.railPool[this.railIdx % this.railPool.length];
      this.railIdx++;
      scale = size ?? 1.05 + Math.random() * 0.25;
      cellIdx = RAIL_BREACH_CELLS[Math.floor(Math.random() * RAIL_BREACH_CELLS.length)];
    } else {
      entry = this.bulletPool[this.bulletIdx % this.bulletPool.length];
      this.bulletIdx++;
      scale = size ?? 0.48 + Math.random() * 0.22;
      const poolList = size !== undefined && size <= 0.36 ? BULLET_CLUSTER_CELLS : BULLET_SINGLE_CELLS;
      cellIdx = poolList[Math.floor(Math.random() * poolList.length)];
    }

    entry.mesh.geometry = this.cellGeos[cellIdx];

    const n = normal.lengthSq() > 0.001 ? normal.clone().normalize() : new THREE.Vector3(0, 1, 0);
    // Baked geometry has no scene parent. Moving equipment and doors retain their
    // unrotated local frame, so every decal on them can travel with the surface.
    const anchored=surface && surface.kind!=='solid';
    const parent=anchored?surface.mesh:this.group;
    if(entry.mesh.parent!==parent)parent.add(entry.mesh);
    entry.mesh.position.copy(pos).addScaledVector(n, 0.009 + Math.random() * 0.003);
    if(anchored)entry.mesh.position.sub(surface.mesh.position);
    if(surface) {
      const room=Math.min(
        Math.abs(n.x)>.5?Infinity:surface.w*.5-Math.abs(pos.x-surface.cx),
        Math.abs(n.y)>.5?Infinity:surface.h*.5-Math.abs(pos.y-surface.cy),
        Math.abs(n.z)>.5?Infinity:surface.d*.5-Math.abs(pos.z-surface.cz)
      );
      scale=Math.min(scale,room*1.42);
      if(scale<0.05){entry.mesh.visible=false;return}
    }

    // Orient plane (+Z) along surface normal, with random in-plane roll for organic variety
    if (Math.abs(n.dot(this.up)) > 0.999) {
      this.tmpQuat.setFromAxisAngle(new THREE.Vector3(0, 1, 0), n.z < 0 ? Math.PI : 0);
    } else {
      this.tmpQuat.setFromUnitVectors(this.up, n);
    }
    this.spinQuat.setFromAxisAngle(n, Math.random() * Math.PI * 2);
    entry.mesh.quaternion.copy(this.spinQuat).multiply(this.tmpQuat);
    entry.mesh.scale.set(scale, scale, 1);
    entry.mesh.visible = true;
  }

  public clear(): void {
    for (const d of this.bulletPool) d.mesh.visible = false;
    for (const d of this.scorchPool) d.mesh.visible = false;
    for (const d of this.railPool) d.mesh.visible = false;
  }
}
