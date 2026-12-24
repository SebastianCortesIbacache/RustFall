import { DEFAULT_SETTINGS } from './config';
import type {UserSettings} from './types';

export function sanitizeSettings(raw:Partial<UserSettings>|null|undefined,base=DEFAULT_SETTINGS):UserSettings {
  const numeric=(key:keyof UserSettings,min:number,max:number)=>{
    const n=raw?.[key];
    return typeof n==='number' && Number.isFinite(n) ? Number(Math.max(min,Math.min(max,n)).toFixed(2)) : base[key] as number;
  };
  const flag=(key:keyof UserSettings)=>typeof raw?.[key]==='boolean'?raw[key] as boolean:base[key] as boolean;
  return {
    mouseSensitivity:numeric('mouseSensitivity',0.2,3),invertY:flag('invertY'),
    musicVolume:numeric('musicVolume',0,1),musicMuted:flag('musicMuted'),
    effectsVolume:numeric('effectsVolume',0,1),voiceVolume:numeric('voiceVolume',0,1),
    crtEnabled:flag('crtEnabled'),reducedMotion:flag('reducedMotion'),guides:flag('guides'),ghost:flag('ghost'),
    fov:Math.round(numeric('fov',65,100)),
    quality:raw?.quality==='high'||raw?.quality==='fast'||raw?.quality==='auto'?raw.quality:base.quality
  };
}

type Key=keyof UserSettings;
interface Row {key:Key;id:string;name:string;type:'level'|'toggle'|'sens'|'fov'|'select'}
const tabs:Record<string,Row[]>={
  Sonido:[
    {key:'musicVolume',id:'music-vol',name:'Música',type:'level'},
    {key:'effectsVolume',id:'effects',name:'Efectos y ambiente',type:'level'},
    {key:'voiceVolume',id:'voices',name:'Voces y radio',type:'level'},
    {key:'musicMuted',id:'music-mute',name:'Banda sonora',type:'toggle'}
  ],
  Imagen:[
    {key:'quality',id:'quality',name:'Calidad gráfica',type:'select'},
    {key:'fov',id:'fov',name:'Campo de visión',type:'fov'},
    {key:'reducedMotion',id:'motion',name:'Reducir movimiento',type:'toggle'},
    {key:'crtEnabled',id:'crt',name:'Filtro CRT',type:'toggle'}
  ],
  Control:[
    {key:'mouseSensitivity',id:'sens',name:'Sensibilidad',type:'sens'},
    {key:'invertY',id:'invert',name:'Invertir eje Y',type:'toggle'},
    {key:'ghost',id:'ghost',name:'Fantasma en contrarreloj',type:'toggle'},
    {key:'guides',id:'guides',name:'Consejos de ruta',type:'toggle'}
  ]
};
export function installSettings(onChange:(patch:Partial<UserSettings>)=>void) {
  const refresh:Array<(s:UserSettings)=>void>=[];
  for(const view of ['title','pause']) {
    const container=document.getElementById('settings-'+view)!;
    const nav=document.createElement('div');
    nav.className='cfg-tabs';
    const pages=document.createElement('div');
    container.append(nav,pages);
    const groups=view==='pause'?{...tabs,Tramos:[] as Row[]}:tabs;
    for(const [name,rows] of Object.entries(groups)){
      const page=document.createElement('div');page.className='cfg-group';
      const tab=document.createElement('button');tab.type='button';tab.textContent=name;
      tab.className='cfg-tab';tab.setAttribute('aria-pressed',String(name==='Sonido'));
      page.hidden=name!=='Sonido';
      nav.append(tab);pages.append(page);
      tab.addEventListener('click',()=>{
        for(const child of nav.children)child.setAttribute('aria-pressed',String(child===tab));
        for(const child of pages.children)(child as HTMLElement).hidden=child!==page;
      });
      if(name==='Tramos'){
        tab.id='practice-tab';tab.hidden=true;
        page.id='practice-stages';
      }
      for(const row of rows) {
        const id='opt-'+row.id+'-'+view;
        const el=document.createElement('div');
        el.className='setting-row';
        el.innerHTML='<div class="setting-label-wrap"><span class="hub-led led-sm hub-led-green" aria-hidden="true"></span><label class="setting-label" for="'+id+'">'+row.name+'</label></div>';
        const control=document.createElement(row.type==='toggle'?'label':'div');
        control.className=row.type==='toggle'?'toggle-wrap':'setting-control';
        el.append(control);page.append(el);
        if(row.type==='select') {
          const select=document.createElement('select');
          select.id=id;select.innerHTML='<option value="auto">Automática</option><option value="high">Alta</option><option value="fast">Rendimiento</option>';
          control.append(select);
          select.onchange=()=>onChange({quality:select.value as UserSettings['quality']});
          refresh.push(s=>{select.value=s.quality});
          continue;
        }
        const input=document.createElement('input');input.id=id;
        const out=document.createElement('span');
        out.id='opt-'+row.id+'-value-'+view;
        control.append(input,out);
        if(row.type==='toggle') {
          const invert=row.key==='musicMuted';
          input.type='checkbox';input.onchange=()=>onChange({[row.key]:invert?!input.checked:input.checked});
          refresh.push(s=>{
            input.checked=invert?!s[row.key]:!!s[row.key];
            out.textContent=input.checked?'Sí':'No';
          });
        } else {
          const pct=row.type==='level',fov=row.type==='fov';
          input.type='range';input.className='setting-range';out.className='setting-val';
          input.min=pct?'0':fov?'65':'0.2';input.max=pct||fov?'100':'3';input.step=pct||fov?'1':'0.05';
          input.oninput=()=>onChange({[row.key]:input.valueAsNumber/(pct?100:1)});
          refresh.push(s=>{
            const value=s[row.key] as number;
            input.value=String(pct?Math.round(value*100):value);
            out.textContent=pct?input.value+'%':fov?input.value+'°':value.toFixed(2)+'×';
          });
        }
      }
      if(name==='Control'){
        const guide=document.createElement('div');guide.className='cfg-help';
        const basic=matchMedia('(pointer: coarse)').matches?
          '<b>Izquierda</b> Mover · <b>Derecha</b> Apuntar<br>Arrastra el botón de tiro para apuntar mientras disparas. Pulsa <b>MIRA</b> para cambiar de aumento con Crisnow.':
          '<b>WASD</b> Mover · <b>Espacio</b> Saltar · <b>Mayús / C</b> Deslizar<br><b>Clic / F</b> Disparar · <b>1–3 / Rueda</b> Arma · <b>R</b> Recargar<br><b>Z / Clic derecho</b> Mira de Crisnow · <b>Esc / P</b> Pausa<br><b>M</b> Silencio · <b>T</b> Reiniciar práctica o contrarreloj';
        const pad='<b>LS</b> Mover · <b>RS</b> Apuntar · <b>A</b> Saltar · <b>B</b> Deslizar<br><b>RT</b> Disparar · <b>LB / RB</b> Arma · <b>X</b> Recargar<br><b>LT</b> Mira de Crisnow · <b>Y</b> Aumento · <b>Start</b> Pausa';
        guide.innerHTML='<div class="basic-controls">'+basic+'</div><div class="controller-controls">'+pad+'</div>';
        page.append(guide);
      }
    }
  }
  return (s:UserSettings)=>{
    for(const sync of refresh)sync(s);
    document.body.classList.toggle('crt-enabled',s.crtEnabled);
    document.body.classList.toggle('no-motion',s.reducedMotion);
    document.body.classList.toggle('no-guides',!s.guides);
  };
}
