// Directional focus follows the on-screen layout at each resolution.
type NavControl=HTMLButtonElement|HTMLSelectElement|HTMLInputElement;
const selectors='button:not(:disabled),input:not(:disabled),select:not(:disabled)';
function focus(node:NavControl){
  node.focus({preventScroll:true});
  node.scrollIntoView({block:'nearest',inline:'nearest'});
}
function activeMenu(){
  const overlay=document.querySelector<HTMLElement>('#settings-overlay.visible,#pause-overlay.visible,#victory-overlay.visible');
  return overlay??document.querySelector<HTMLElement>('#title-overlay.visible .menu-view:not([hidden])')?.closest<HTMLElement>('#title-overlay');
}
function controls(){
  const root=activeMenu();
  if(!root)return [];
  return Array.from(root.querySelectorAll<NavControl>(selectors)).filter(c=>c.getClientRects().length>0);
}
function first(list:NavControl[]){
  return list.find(n=>['btn-resume','btn-start','btn-play-again'].includes(n.id))??
    list.find(n=>n.classList.contains('selected'))??list.find(n=>n.getAttribute('aria-pressed')==='true')??list[0];
}
function adjust(node:NavControl,dir:number){
  if(node instanceof HTMLInputElement&&node.type==='range'){
    const amount=node.step==='1'&&node.max==='100'?5:1;
    if(dir>0)node.stepUp(amount);else node.stepDown(amount);
    node.dispatchEvent(new Event('input',{bubbles:true}));return true;
  }
  if(node instanceof HTMLSelectElement){
    node.selectedIndex=Math.min(node.options.length-1,Math.max(0,node.selectedIndex+dir));
    node.dispatchEvent(new Event('change',{bubbles:true}));return true;
  }
  return false;
}
export class MenuNavigation {
  private dir=0;
  private repeatAfter=0;
  private focusStyle=false;
  constructor(private sound:()=>void){
    window.addEventListener('pointerdown',()=>{
      document.body.classList.remove('pad-focus');this.focusStyle=false;
    },{capture:true,passive:true});
  }
  private enableFocus(){
    if(!this.focusStyle){document.body.classList.add('pad-focus');this.focusStyle=true}
  }
  private move(horizontal:number,vertical:number){
    const list=controls();if(!list.length)return;
    const here=document.activeElement as NavControl;
    if(!list.includes(here)){focus(first(list));return}
    if(horizontal&&adjust(here,horizontal))return;
    const r=here.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;
    let best:NavControl|null=null,score=Infinity;
    for(const n of list){
      if(n===here)continue;
      const b=n.getBoundingClientRect();
      const dx=b.x+b.width/2-x,dy=b.y+b.height/2-y;
      const forward=dx*horizontal+dy*vertical;
      if(forward<=3)continue;
      const lateral=Math.abs(horizontal?dy:dx);
      const cost=forward+1.3*lateral+lateral*lateral/(forward*1.6);
      if(cost<score){score=cost;best=n}
    }
    if(best){focus(best);this.sound()}
  }
  private confirm(){
    const list=controls();if(!list.length)return;
    const here=document.activeElement as NavControl;
    const target=list.includes(here)?here:first(list);
    if(target instanceof HTMLSelectElement)adjust(target,target.selectedIndex>=target.options.length-1?-target.selectedIndex:1);
    else if(!(target instanceof HTMLInputElement&&target.type==='range'))target.click();
    const after=controls();
    if(after.length)focus(after.includes(target)?target:first(after));
  }
  keyboard(e:KeyboardEvent){
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key==='Tab'){
      const list=controls();if(!list.length)return;
      const index=list.indexOf(document.activeElement as NavControl);
      e.preventDefault();
      this.enableFocus();
      focus(index<0?first(list):list[(index+list.length+(e.shiftKey?-1:1))%list.length]);
    }else if(e.key.startsWith('Arrow')){
      this.enableFocus();e.preventDefault();
      this.move(Number(e.key==='ArrowRight')-Number(e.key==='ArrowLeft'),
        Number(e.key==='ArrowDown')-Number(e.key==='ArrowUp'));
    }else if(e.key==='Enter'&&!(document.activeElement instanceof HTMLSelectElement)){
      this.enableFocus();e.preventDefault();this.confirm();
    }
  }
  gamepad(pad:Gamepad,pressed:number,dt:number,back:()=>void){
    const b=(i:number)=>Number(!!pad.buttons[i]?.pressed);
    const axis=(i:number)=>Math.abs(pad.axes[i]??0)>0.55?Math.sign(pad.axes[i]):0;
    const dx=b(15)-b(14)||axis(0),dy=b(13)-b(12)||axis(1);
    const dir=dx||dy*2;
    // A single delayed frame should not skip a card while the player releases the D-pad.
    this.repeatAfter-=Math.min(0.05,dt);
    if(pressed||dir)this.enableFocus();
    if(pressed&(1<<1))back();
    else if(pressed&1)this.confirm();
    else if(dir&&(dir!==this.dir||this.repeatAfter<=0)){
      this.move(dx,dx?0:dy);
      this.repeatAfter=dir===this.dir?0.155:0.395;
    }
    this.dir=dir;
  }
}
