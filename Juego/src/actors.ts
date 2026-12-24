import type {EnemyDef} from './types';
import {makeBody,touches,type Body} from './motion';

/** Enemies have a solid core for movement. Arms and weapons extend beyond it. */
export function actorBody(def:EnemyDef) {
  const heavy=def.type==='beast_heavy';
  const turret=def.type.startsWith('turret');
  const w=heavy?1.66:turret?1.34:1.1;
  const h=heavy?2.48:turret?1.62:def.type==='beast_stalker'?1.43:1.86;
  return makeBody({x:def.x,y:def.y+h/2,z:def.z,w,h,d:w,zone:def.zone,id:'hull_'+def.id},0);
}

/** Refuse to walk through a gate, over an edge or into a crate. Only ground
 * up to a small step away can support a foot. A bridge must be powered. */
export function walkable(x:number, y:number, z:number, h:number, radius:number, terrain:readonly Body[]) {
  let floor=false;
  for (const b of terrain) {
    if(!b.active || Math.abs(b.cz-z)>b.d/2+radius || Math.abs(b.cx-x)>b.w/2+radius)continue;
    const top=b.cy+b.h/2;
    if(Math.abs(top-y)<0.17 && (b.detail==='deck'||b.detail==='step')) {
      if(Math.abs(b.cx-x)<b.w/2-0.14 && Math.abs(b.cz-z)<b.d/2-0.14)floor=true;
      continue;
    }
    if(top>y+0.17 && b.cy-b.h/2<y+h && touches(x,z,b,radius))return false;
  }
  return floor;
}
