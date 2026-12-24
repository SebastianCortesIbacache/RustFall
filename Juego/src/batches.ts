import * as THREE from 'three';

interface Surface {
  position: number[];
  normal: number[];
  uv: number[];
  material: THREE.Material;
  casts: boolean;
  receives: boolean;
}
const LENGTH = 48;

/** Coalesce static triangle groups by material, shadow flags and nearby track section.
 * Gameplay bodies keep their own bounds. Only the rendered triangles are batched.
 */
export class WorldBatches {
  readonly fixed = new THREE.Group();
  private readonly cells = new Map<number, THREE.Group>();
  private readonly dynamic = new Map<number, THREE.Group>();
  private readonly surfaces = new Map<string, Surface>();
  private readonly p = new THREE.Vector3();
  private readonly n = new THREE.Vector3();
  private readonly normalMatrix = new THREE.Matrix3();

  private cell(map: Map<number,THREE.Group>, z: number) {
    const index=Math.floor((12-z)/LENGTH);
    let g=map.get(index);
    if (!g) {
      g=new THREE.Group();
      g.name=(map===this.cells?'Arquitectura ':'Mecanismos ')+index;
      map.set(index,g);
    }
    return g;
  }

  addMoving(obj: THREE.Object3D, z = obj.position.z) {
    this.cell(this.dynamic,z).add(obj);
  }

  private append(mesh: THREE.Mesh) {
    const geom=mesh.geometry;
    const {position,normal,uv}=geom.attributes;
    if (!position || !normal || !uv) throw Error('Geometría estática sin posición, normal o UV');
    this.normalMatrix.getNormalMatrix(mesh.matrixWorld);
    const z=mesh.matrixWorld.elements[14];
    const index=geom.index;
    const total=index?.count ?? position.count;
    const mats: THREE.Material[] = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    const groups=mats.length>1 ? geom.groups : [{start:0,count:total,materialIndex:0}];
    for (const group of groups) {
      const mat=mats[group.materialIndex ?? 0];
      const key=[Math.floor((12-z)/LENGTH),mat.uuid,mesh.castShadow,mesh.receiveShadow].join('/');
      let layer=this.surfaces.get(key);
      if (!layer) {
        layer={position:[], normal:[], uv:[], material:mat, casts:mesh.castShadow, receives:mesh.receiveShadow};
        this.surfaces.set(key,layer);
      }
      for (let i=group.start;i<group.start+group.count;i++) {
        const j = index ? index.getX(i) : i;
        this.p.fromBufferAttribute(position,j).applyMatrix4(mesh.matrixWorld);
        this.n.fromBufferAttribute(normal,j).applyNormalMatrix(this.normalMatrix);
        layer.position.push(this.p.x,this.p.y,this.p.z);
        layer.normal.push(this.n.x,this.n.y,this.n.z);
        layer.uv.push(uv.getX(j),uv.getY(j));
      }
    }
  }

  bake(scene: THREE.Scene) {
    this.fixed.updateMatrixWorld(true);
    this.fixed.traverse(obj=>{ if(obj instanceof THREE.Mesh) this.append(obj); });
    for (const [key,layer] of this.surfaces) {
      const g=new THREE.BufferGeometry();
      g.setAttribute('position',new THREE.Float32BufferAttribute(layer.position,3));
      g.setAttribute('normal',new THREE.Float32BufferAttribute(layer.normal,3));
      g.setAttribute('uv',new THREE.Float32BufferAttribute(layer.uv,2));
      g.computeBoundingSphere();
      const mesh=new THREE.Mesh(g,layer.material);
      mesh.castShadow=layer.casts;
      mesh.receiveShadow=layer.receives;
      mesh.matrixAutoUpdate=false;
      this.cell(this.cells,12-Number(key.split('/')[0])*LENGTH).add(mesh);
    }
    this.surfaces.clear();
    this.fixed.clear();
    for (const group of [...this.cells.values(),...this.dynamic.values()]) scene.add(group);
    this.cull(0);
  }

  cull(z: number) {
    for(const [index,group] of this.cells) group.visible=Math.abs(z-(12-(index+0.5)*LENGTH))<169;
    for(const [index,group] of this.dynamic) group.visible=Math.abs(z-(12-(index+0.5)*LENGTH))<105;
  }
}
