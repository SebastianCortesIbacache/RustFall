interface Callbacks {
  look(dx:number,dy:number):void;
  next():void; fire():void; jump():void; reload():void; zoom():void;
}
type Finger = { x:number; y:number; role:string; target?:HTMLElement };
const markup=`
  <div id="thumb-base"><div></div></div>
  <button type="button" data-action="zoom" aria-label="Cambiar aumento">MIRA</button>
  <button type="button" data-action="next" aria-label="Cambiar arma">ARMA</button>
  <button type="button" data-action="reload" aria-label="Recargar">↻</button>
  <button type="button" data-action="jump" aria-label="Saltar">SALTAR</button>
  <button type="button" data-action="crouch" aria-label="Deslizarse">DESLIZAR</button>
  <button type="button" data-action="fire" aria-label="Disparar">
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2"><circle r="13" cx="20" cy="20"/><path d="M20 1V13 M20 27V39 M1 20H13 M27 20H39"/><circle cx="20" cy="20" r="3" fill="currentColor"/></svg>
  </button>`;

/** Independent fingers so the player can steer, turn and fire during a jump. */
export class TouchInput {
  private root=document.createElement('div');
  private ring:HTMLElement;
  private thumb:HTMLElement;
  private fingers=new Map<number,Finger>();
  forward=0;
  right=0;
  fire=false;
  jump=false;
  crouch=false;
  constructor(private cb:Callbacks){
    const root=this.root;
    root.id='touch-pad';root.hidden=true;root.innerHTML=markup;
    document.body.appendChild(root);
    this.ring=root.querySelector('#thumb-base')!;
    this.thumb=this.ring.querySelector('div')!;
    root.addEventListener('contextmenu',e=>e.preventDefault());
    root.addEventListener('pointerdown',e=>{
      if(root.hidden)return;
      e.preventDefault();
      const target=(e.target as Element).closest<HTMLElement>('[data-action]');
      let role=target?.dataset.action??'look';
      if(!target&&e.clientX<innerWidth*0.44 && !this.held('move'))role='move';
      root.setPointerCapture(e.pointerId);
      this.fingers.set(e.pointerId,{role,x:e.clientX,y:e.clientY,target:target??undefined});
      target?.classList.add('pressed');
      switch(role){
        case 'move':
          this.ring.style.left=e.clientX+'px';
          this.ring.style.top=e.clientY+'px';
          this.ring.classList.add('pressed'); break;
        case 'jump':this.cb.jump();break;
        case 'fire':this.cb.fire();break;
        case 'next':this.cb.next();break;
        case 'reload':this.cb.reload();break;
        case 'zoom':this.cb.zoom();break;
      }
      this.refresh();
    });
    root.addEventListener('pointermove',e=>{
      const f=this.fingers.get(e.pointerId);
      if(!f)return;
      const x=e.clientX-f.x,y=e.clientY-f.y;
      if(f.role==='move'){
        const radius=Math.max(26,this.ring.offsetWidth*0.4);
        const length=Math.hypot(x,y);
        const r=Math.max(radius,length);
        this.right=length>5?x/r:0;
        this.forward=length>5?-y/r:0;
        this.thumb.style.transform='translate('+this.right*radius+'px,'+(-this.forward*radius)+'px)';
      }else if(f.role==='look'||f.role==='fire'){
        if(Math.hypot(x,y)<200)this.cb.look(x,y);
        f.x=e.clientX;f.y=e.clientY;
      }
    });
    const end=(e:PointerEvent)=>this.release(e.pointerId);
    root.addEventListener('pointerup',end);
    root.addEventListener('pointercancel',end);
    root.addEventListener('lostpointercapture',end);
  }
  private held(action:string){
    for(const f of this.fingers.values())if(f.role===action)return true;
    return false;
  }
  private refresh(){
    this.jump=this.held('jump');this.fire=this.held('fire');this.crouch=this.held('crouch');
  }
  private release(id:number){
    const f=this.fingers.get(id);if(!f)return;
    this.fingers.delete(id);
    if(f.role==='move'){
      this.right=this.forward=0;
      this.ring.removeAttribute('style');
      this.thumb.style.transform='';
      this.ring.classList.remove('pressed');
    }
    if(!this.held(f.role))f.target?.classList.remove('pressed');
    this.refresh();
  }
  setActive(active:boolean,scope=false){
    for(const id of this.fingers.keys()) this.release(id);
    this.root.hidden=!active;
    this.root.querySelector<HTMLElement>('[data-action=zoom]')!.hidden=!scope;
    document.body.classList.toggle('touch-active',active);
  }
}
