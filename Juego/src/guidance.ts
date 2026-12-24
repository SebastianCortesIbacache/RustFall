import * as THREE from 'three';
import type {BuiltWorld} from './worldBuilder';
import type {RuntimeCollider,RuntimeSwitch} from './types';
import {LEVEL_PORTALS} from './levelData';

// These markers are strictly visual. They follow live switch positions and
// disappear on the same tick that the circuit closes.
export class RouteGuidance {
  private markers:HTMLDivElement[]=[];
  private targets:RuntimeSwitch[]=[];
  private walls=new Map<string,RuntimeCollider>();
  private location=new THREE.Vector3();
  private shown=true;
  private hint=document.getElementById('hint-bar')!;
  constructor(world:BuiltWorld){
    this.targets=world.switches;
    for(const c of world.colliders)if(c.kind==='destructible')this.walls.set(c.id,c);
    for(let i=0;i<2;i++){
      const el=document.createElement('div');
      el.className='aim-guide';el.hidden=true;
      el.setAttribute('aria-hidden','true');
      document.getElementById('hud')!.append(el);
      this.markers.push(el);
    }
  }
  private put(sw:RuntimeSwitch,cam:THREE.PerspectiveCamera,index:number){
    const el=this.markers[index];
    const p=this.location.copy(sw.mesh.position).applyMatrix4(cam.matrixWorldInverse);
    const d=Math.max(0.05,-p.z),radius=sw.def.radius*0.63*cam.projectionMatrix.elements[5]/d;
    const behind=p.z>=-0.1;
    const side=p.x<0?-1:1;
    p.applyMatrix4(cam.projectionMatrix);
    const edge=behind||Math.abs(p.x)>0.88||Math.abs(p.y)>0.82;
    const x=behind?side*0.86:THREE.MathUtils.clamp(p.x,-0.86,0.86);
    const y=behind?0:edge?THREE.MathUtils.clamp(p.y,-0.5,0.5):Math.min(0.59,p.y+radius+0.066);
    const label=!edge?'▼':behind||Math.abs(p.x)>0.88?(side<0?'◀':'▶'):(p.y>0?'▲':'▼');
    if(el.textContent!==label)el.textContent=label;
    el.classList.toggle('edge',edge);
    el.style.left=(50+50*x).toFixed(2)+'%';
    el.style.top=(50-50*y).toFixed(2)+'%';
    el.hidden=false;
  }

  update(camera:THREE.PerspectiveCamera,cp:number,meters:number,enabled:boolean,scoped:boolean,touch:boolean,pad:boolean){
    if(!enabled){
      if(this.shown)for(const m of this.markers)m.hidden=true;
      this.shown=false;return;
    }
    this.shown=true;
    let count=0;
    for(const sw of this.targets){
      if(sw.activated)continue;
      const ahead=-sw.def.z-meters;
      if(ahead>22||ahead<-2.3)continue;
      if(!scoped){
        if(!count)camera.updateMatrixWorld();
        this.put(sw,camera,count);
      }
      if(++count===this.markers.length)break;
    }
    for(let i=scoped?0:count;i<this.markers.length;i++)this.markers[i].hidden=true;

    let text=LEVEL_PORTALS[cp].hint;
    const s=meters;
    if(cp===0){
      if(s<17)text=pad?'Corre y pulsa A al llegar a las flechas amarillas.':touch?'Corre y pulsa SALTAR al llegar a las flechas.':'Corre y pulsa Espacio al llegar a las flechas amarillas.';
      else if(this.walls.get('wall_foundry_1')?.active)text='Dispara a la diana del muro. Sigue saltando entre plataformas.';
      else text='Cruza el aro para recuperar salud y fijar tu reaparición.';
    }else if(cp===2){
      text=s<82?'Rojo detiene el paso. Cruza en verde antes del aviso ámbar.':
        count?'Dispara al núcleo rojo para desplegar el puente.':'Puente activo. Cruza hacia la Aguja.';
    }else if(cp===3){
      text=s<136.3?(pad?'Mantén B bajo los dos haces.':touch?'Mantén DESLIZAR bajo los dos haces.':'Mantén C o Mayús bajo los dos haces.'):'Suelta el deslizamiento y salta desde la franja amarilla.';
    }else if(cp===4&&s>168){
      text='Al aterrizar, salta hasta la plataforma de las dos torres.';
    }else if(cp===5){
      text=s<194.4?'Deslízate bajo el haz cuando suba.':
        count===2?'Dispara a los dos núcleos rojos de las torres laterales.':
        count===1?'Un cierre abierto. Dispara al núcleo del lado opuesto.':'Compuerta abierta. Salta al otro lado.';
    }else if(cp===7){
      text=count?'Dispara al núcleo para desplegar el puente.':
        this.walls.get('wall_void_1')?.active?'Puente activo. Destruye el muro del otro lado.':'Salta desde el extremo hacia el propulsor.';
    }else if(cp===9&&s>379){
      text='Apunta al centro de las plataformas. El último montacargas cambia de altura.';
    }else if(cp===11&&!count&&s>462){
      text='Conducto activo. Evita el láser de la torreta antes de cruzar el portal.';
    }else if(cp===12&&s>519.9){
      text='Busca el centro de las dos plataformas móviles.';
    }else if(cp===13&&!this.walls.get('wall_citadel_1')?.active){
      text='Usa las cajas como cobertura y salta hacia el último portal de control.';
    }else if(cp===14){
      if(s>621)text='Alcanza el portal dorado. Usa las cajas para esquivar al guardián.';
      else if(s>592)text='Espera a que suba el haz y deslízate hacia el segundo propulsor.';
    }
    if(this.hint.textContent!==text)this.hint.textContent=text;
  }
}
