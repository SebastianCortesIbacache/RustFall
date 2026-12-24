import { MODES, formatTime, type RaceBook, type Results } from './race';
import { LEVEL_PORTALS } from './levelData';
import type { RunMode } from './types';
import { installSettings } from './settings';
import { CRISNOW_ZOOM_LEVELS, RUNNERS, WEAPONS_BY_ID, ZONES } from './config';
import type { MenuView, RunnerId, ScreenState, UserSettings, WeaponId, ZoneId } from './types';
import type { SlotAmmoState } from './weapons';

export interface UICallbacks {
  onSelectMode:(id:RunMode)=>void;
  onRestart:()=>void;
  onPracticeFrom:(offset:number)=>void;
  onContinueRoute:()=>void;
  onSelectRunner: (id: RunnerId) => void;
  onSelectZone: (id: ZoneId) => void;
  onMenuViewChange: (view: MenuView) => void;
  onStart: () => void;
  onResume: () => void;
  onRespawn: () => void;
  onMenu: () => void;
  onPlayAgain: () => void;
  onSwitchWeapon: (idx: number) => void;
  onToggleMute: () => boolean;
  onPauseClick: () => void;
  onSettingsChange: (partial: Partial<UserSettings>) => void;
}

const WEAPON_ICONS: Record<WeaponId, string> = {
  blaster: `<svg viewBox="0 0 32 22" width="30" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
    <path d="M2 7h18l6 3-6 3H12l-2 6H6l1.5-6H2V7z"/>
    <line x1="25" y1="10" x2="31" y2="10"/>
    <circle cx="11" cy="10" r="1.5" fill="currentColor"/>
  </svg>`,
  shotgun: `<svg viewBox="0 0 32 22" width="30" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
    <path d="M2 12l4-4h22v3H14l-3 5H7l1-4H2z"/>
    <line x1="12" y1="11" x2="25" y2="11"/>
    <rect x="14" y="11" width="7" height="3" rx="0.5"/>
  </svg>`,
  rocket: `<svg viewBox="0 0 32 22" width="30" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
    <rect x="2" y="6" width="19" height="9" rx="1.5"/>
    <path d="M21 6l8 4.5-8 4.5"/>
    <line x1="7" y1="15" x2="7" y2="20"/>
    <line x1="15" y1="15" x2="15" y2="19"/>
    <line x1="6" y1="10.5" x2="17" y2="10.5"/>
  </svg>`,
  railgun: `<svg viewBox="0 0 32 22" width="30" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
    <path d="M2 8h25M2 14h22"/>
    <rect x="3" y="6" width="9" height="10" rx="1"/>
    <path d="M24 4l5 7-5 7"/>
    <line x1="14" y1="11" x2="23" y2="11" stroke-dasharray="2 2"/>
  </svg>`,
  grenade: `<svg viewBox="0 0 32 22" width="30" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
    <rect x="3" y="8" width="8" height="6" rx="1"/>
    <circle cx="15" cy="11" r="4.5"/>
    <path d="M19.5 8h9.5v6h-9.5"/>
    <line x1="7" y1="14" x2="6" y2="19"/>
  </svg>`,
  chaingun: `<svg viewBox="0 0 32 22" width="30" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
    <rect x="2" y="6" width="11" height="10" rx="1"/>
    <line x1="13" y1="7" x2="30" y2="7"/>
    <line x1="13" y1="11" x2="30" y2="11"/>
    <line x1="13" y1="15" x2="30" y2="15"/>
    <line x1="25" y1="5" x2="25" y2="17"/>
  </svg>`,
};

const WEAPON_MINI_ICONS: Record<WeaponId, string> = {
  blaster: `<svg class="wep-mini-icon" viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 6h14l4 2-4 2H9l-2 4H4l1-4H2V6z"/><line x1="19" y1="8" x2="23" y2="8"/></svg>`,
  shotgun: `<svg class="wep-mini-icon" viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 10l3-4h17v3H11l-2 4H6l1-3H2z"/><rect x="11" y="9" width="6" height="2.5"/></svg>`,
  rocket: `<svg class="wep-mini-icon" viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="5" width="14" height="6" rx="1"/><path d="M16 5l5 3-5 3"/><line x1="5" y1="11" x2="5" y2="14"/></svg>`,
  railgun: `<svg class="wep-mini-icon" viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 7h19M2 10h16"/><rect x="3" y="5" width="7" height="6"/><path d="M18 4l3 4-3 4"/></svg>`,
  grenade: `<svg class="wep-mini-icon" viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="6" width="6" height="4"/><circle cx="11.5" cy="8" r="3.5"/><path d="M15 6h7v4h-7"/></svg>`,
  chaingun: `<svg class="wep-mini-icon" viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="4" width="8" height="8"/><line x1="10" y1="5.5" x2="22" y2="5.5"/><line x1="10" y1="8" x2="22" y2="8"/><line x1="10" y1="10.5" x2="22" y2="10.5"/></svg>`,
};

const ABILITY_ICONS: Record<RunnerId, string> = {
  wuschelkopf: `<svg viewBox="0 0 18 18" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8">
    <path d="M9 1.5L3 4v4.6c0 3.7 2.6 6.8 6 7.9 3.4-1.1 6-4.2 6-7.9V4L9 1.5z"/>
  </svg>`,
  ospen: `<svg viewBox="0 0 18 18" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
    <path d="M10.5 1.5L3.5 10h5l-1 6.5L14.5 8h-5l1-6.5z"/>
  </svg>`,
  crisnow: `<svg viewBox="0 0 18 18" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8">
    <circle cx="9" cy="9" r="5.5"/>
    <line x1="9" y1="1.5" x2="9" y2="5"/>
    <line x1="9" y1="13" x2="9" y2="16.5"/>
    <line x1="1.5" y1="9" x2="5" y2="9"/>
    <line x1="13" y1="9" x2="16.5" y2="9"/>
  </svg>`,
  nocode: `<svg viewBox="0 0 18 18" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
    <path d="M9 1.5L11.2 6.8 16.5 9l-5.3 2.2L9 16.5l-2.2-5.3L1.5 9l5.3-2.2L9 1.5z"/>
  </svg>`,
};

const RUNNER_EMBLEM: Record<RunnerId, string> = {
  wuschelkopf: '🛡',
  ospen: '⚡',
  crisnow: '◎',
  nocode: '✦',
};

export class GameUI {
  private hud = document.getElementById('hud')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private pauseOverlay = document.getElementById('pause-overlay')!;
  private settingsOverlay = document.getElementById('settings-overlay')!;
  private victoryOverlay = document.getElementById('victory-overlay')!;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private btnWorldsPlay = document.getElementById('btn-worlds-play') as HTMLButtonElement | null;
  private btnRunnersPlay = document.getElementById('btn-runners-play') as HTMLButtonElement | null;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private screenFlash = document.getElementById('screen-flash')!;
  private sniperScope = document.getElementById('sniper-scope')!;
  private crosshairWrap = document.getElementById('crosshair-wrap')!;
  private zoneBanner = document.getElementById('zone-banner')!;
  private pointerHint = document.getElementById('pointer-hint')!;
  private hitmarker = document.getElementById('hitmarker')!;

  private elZoneKicker = document.getElementById('hud-zone-kicker')!;
  private elZoneName = document.getElementById('hud-zone-name')!;
  private elCpText = document.getElementById('hud-cp-text')!;
  private elTimer = document.getElementById('hud-timer')!;
  private elSpeed = document.getElementById('hud-speed')!;

  // Runner Health & Badge elements
  private elHealthPlate = document.getElementById('hud-health-plate')!;
  private elRunnerEmblem = document.getElementById('hud-runner-emblem')!;
  private elRunnerName = document.getElementById('hud-runner-name')!;
  private elRunnerBadge = document.getElementById('hud-runner-badge')!;
  private elHp = document.getElementById('hud-hp')!;
  private elHpMax = document.getElementById('hud-hp-max')!;
  private elHpLabel = document.getElementById('hud-hp-label')!;
  private elHpBar = document.getElementById('hud-hp-bar')!;

  // Runner Special Ability & Zoom elements
  private elAbilityPlate = document.getElementById('hud-ability-plate')!;
  private elAbilityIcon = document.getElementById('hud-ability-icon')!;
  private elAbilityName = document.getElementById('hud-ability-name')!;
  private elAbilityStatus = document.getElementById('hud-ability-status')!;
  private elAbilityBar = document.getElementById('hud-ability-bar')!;
  private elZoomPill = document.getElementById('hud-zoom-pill')!;
  private elScopeTag = document.getElementById('scope-tag');
  private elScopeZoomSteps: HTMLElement[] = Array.from(document.querySelectorAll('.scope-zoom-step'));
  private elAbilityToast = document.getElementById('ability-toast')!;
  private elAbilityToastIcon = document.getElementById('ability-toast-icon')!;
  private elAbilityToastText = document.getElementById('ability-toast-text')!;

  // Active Weapon & Ammo/Energy elements
  private elRightCluster = document.getElementById('hud-right-cluster')!;
  private elWeaponBar = document.getElementById('weapon-bar')!;
  private elActiveWeapon = document.getElementById('hud-active-weapon')!;
  private elWepIcon = document.getElementById('hud-wep-icon')!;
  private elWepType = document.getElementById('hud-wep-type')!;
  private elWepName = document.getElementById('hud-wep-name')!;
  private elAmmoVal = document.getElementById('hud-ammo-val')!;
  private elAmmoState = document.getElementById('hud-ammo-state')!;
  private elWepChargeBar = document.getElementById('hud-wep-charge-bar')!;

  private elHint = document.getElementById('hint-bar')!;

  // Industrial Menu Hub & Sub-view elements
  private elHomeZonePill = document.getElementById('home-zone-pill');
  private elHomeRunnerPill = document.getElementById('home-runner-pill');
  private elWorldsRunnerLabel = document.getElementById('worlds-runner-label');
  private elRunnersZoneLabel = document.getElementById('runners-zone-label');

  private elVicTime = document.getElementById('vic-time')!;
  private elVicRunner = document.getElementById('vic-runner')!;
  private elVicKills = document.getElementById('vic-kills')!;

  private refreshSettings: (s:UserSettings)=>void;

  private wepSlots: HTMLElement[] = [];
  private cdBars: HTMLElement[] = [];
  private currentLoadout: WeaponId[] = [];
  private runnerCards: HTMLElement[] = Array.from(document.querySelectorAll('.runner-card'));
  private worldCards: HTMLElement[] = Array.from(document.querySelectorAll('.world-card'));

  private menuView: MenuView = 'home';
  private ready = false;
  private routeAction="INICIAR CAMPAÑA";
  private bannerTimer = 0;
  private hitmarkerTimer = 0;
  private flashTimer = 0;
  private abilityToastTimer = 0;
  private abilityProcTimer = 0;
  private hpHitTimer = 0;
  private lastHp = -1;
  private lastWeaponId: WeaponId | null = null;
  private isCoarse = window.matchMedia('(pointer: coarse)').matches;

  constructor(private cb: UICallbacks) {
    for(const button of document.querySelectorAll<HTMLButtonElement>('.mode-picker button')){
      button.onclick=()=>cb.onSelectMode(button.dataset.mode as RunMode);
    }
    document.getElementById('btn-restart')!.onclick=()=>cb.onRestart();
    document.getElementById('btn-continue-route')!.onclick=()=>cb.onContinueRoute();
    for (const card of this.runnerCards) {
      card.addEventListener('click', () => {
        const id = card.dataset.runner as RunnerId;
        this.cb.onSelectRunner(id);
      });
    }

    for (const card of this.worldCards) {
      card.addEventListener('click', () => {
        const id = card.dataset.zone as ZoneId;
        this.cb.onSelectZone(id);
      });
    }

    const triggerStart = () => {
      if (this.ready && !this.btnStart.disabled) this.cb.onStart();
    };
    this.btnStart.addEventListener('click', triggerStart);
    this.btnWorldsPlay?.addEventListener('click', triggerStart);
    this.btnRunnersPlay?.addEventListener('click', triggerStart);

    // Industrial menu navigation
    document.getElementById('btn-open-worlds')?.addEventListener('click', () => this.setMenuView('worlds'));
    document.getElementById('btn-open-runners')?.addEventListener('click', () => this.setMenuView('runners'));
    document.getElementById('btn-worlds-back')?.addEventListener('click', () => this.setMenuView('home'));
    document.getElementById('btn-runners-back')?.addEventListener('click', () => this.setMenuView('home'));
    document.getElementById('btn-worlds-to-runners')?.addEventListener('click', () => this.setMenuView('runners'));
    document.getElementById('btn-runners-to-worlds')?.addEventListener('click', () => this.setMenuView('worlds'));

    document.getElementById('btn-open-settings')?.addEventListener('click', () => {
      this.settingsOverlay.classList.add('visible');
      this.titleOverlay.inert=true;
    });
    document.getElementById('btn-close-settings')?.addEventListener('click', () => {
      this.closeSettings();
    });

    document.getElementById('btn-resume')?.addEventListener('click', () => this.cb.onResume());
    document.getElementById('btn-respawn')?.addEventListener('click', () => this.cb.onRespawn());
    document.getElementById('btn-menu')?.addEventListener('click', () => this.cb.onMenu());
    document.getElementById('btn-play-again')?.addEventListener('click', () => this.cb.onPlayAgain());
    document.getElementById('btn-vic-menu')?.addEventListener('click', () => this.cb.onMenu());
    document.getElementById('btn-pause')?.addEventListener('click', () => this.cb.onPauseClick());
    document.getElementById('btn-hud-settings')?.addEventListener('click', () => this.cb.onPauseClick());

    this.btnMute.addEventListener('click', () => {
      this.setMuted(this.cb.onToggleMute());
    });

    this.refreshSettings=installSettings((patch)=>this.cb.onSettingsChange(patch));

    this.rebuildWeaponBar(RUNNERS.wuschelkopf.weapons);
    mountBulkheadChrome();
  }

  public rebuildWeaponBar(weaponIds: WeaponId[]): void {
    if(weaponIds.length===this.currentLoadout.length && weaponIds.every((id,i)=>id===this.currentLoadout[i])){
      this.syncActiveWeaponDisplay(weaponIds[0]);
      for(let i=0;i<this.wepSlots.length;i++){
        this.wepSlots[i].classList.toggle('active',i===0);
        this.cdBars[i].style.width='100%';
      }
      return;
    }
    this.currentLoadout = [...weaponIds];
    const isWide = weaponIds.length > 3;
    this.elRightCluster.classList.toggle('wide-arsenal', isWide);
    this.elWeaponBar.classList.toggle('slots-4', weaponIds.length === 4);
    this.elWeaponBar.classList.toggle('slots-5', weaponIds.length >= 5);
    this.elWeaponBar.innerHTML = '';
    this.wepSlots = [];
    this.cdBars = [];

    weaponIds.forEach((wId, idx) => {
      const cfg = WEAPONS_BY_ID[wId];
      const btn = document.createElement('button');
      btn.className = idx === 0 ? 'wep-slot active' : 'wep-slot';
      btn.dataset.wep = String(idx);
      btn.style.setProperty('--slot-color', cfg.colorHex);
      btn.innerHTML = `
        <div class="wep-slot-top">
          <span class="wep-key">${idx + 1}</span>
          ${WEAPON_MINI_ICONS[wId]}
        </div>
        <div class="wep-name">${cfg.shortName}</div>
        <div class="wep-cd-track"><div class="wep-cd-fill" id="cd-bar-${idx}"></div></div>
      `;
      btn.addEventListener('click', () => this.cb.onSwitchWeapon(idx));
      this.elWeaponBar.appendChild(btn);
      this.wepSlots.push(btn);
      this.cdBars.push(btn.querySelector('.wep-cd-fill') as HTMLElement);
    });

    this.lastWeaponId = null;
    if (weaponIds.length > 0) {
      this.syncActiveWeaponDisplay(weaponIds[0]);
    }
  }

  private padMode=false;

  public setInputMode(pad:boolean,zoom:boolean,level:number) {
    this.padMode=pad;
    document.body.classList.toggle('pad-controls',pad);
    this.showStartGuide();
    this.setZoomed(zoom,level);
    if(pad)this.setPointerHintVisible(false);
  }

  public setZoomed(active: boolean, zoomLevel = 0): void {
    const levelIdx = Math.max(0, Math.min(CRISNOW_ZOOM_LEVELS.length - 1, zoomLevel));
    const cfg = CRISNOW_ZOOM_LEVELS[levelIdx];
    this.sniperScope.classList.toggle('active', active);
    this.crosshairWrap.style.opacity = active ? '0' : '1';
    this.elZoomPill.classList.toggle('active', active);
    const step=this.padMode?'Y':this.isCoarse?'MIRA':'RUEDA';
    const label=cfg.label+' ('+(levelIdx+1)+'/'+CRISNOW_ZOOM_LEVELS.length+')';
    this.elZoomPill.textContent=active?'ZOOM '+label+' · '+step:
      this.padMode?'LT · MIRA　 Y · AUMENTO':'CLIC DER. / Z · MIRA　 RUEDA · AUMENTO';
    if(this.elScopeTag)this.elScopeTag.textContent='ÓPTICA TÁCTICA '+label+' · '+step+' PARA CAMBIAR';
    this.elScopeZoomSteps.forEach((el, idx) => {
      el.classList.toggle('active', idx === levelIdx);
    });
  }

  public getMenuView(): MenuView {
    return this.menuView;
  }

  public isSettingsOpen(): boolean {
    return this.settingsOverlay.classList.contains('visible');
  }

  public closeSettings(): void {
    this.settingsOverlay.classList.remove('visible');
    this.titleOverlay.inert=false;
  }

  public setMenuView(view: MenuView): void {
    this.menuView = view;
    this.titleOverlay.dataset.view = view;
    this.cb.onMenuViewChange(view);
  }

  public setMuted(muted:boolean){
    this.btnMute.textContent=muted?'🔇':'🔊';
    this.btnMute.title=muted?'Activar sonido':'Silenciar sonido';
    this.btnMute.setAttribute('aria-pressed',String(muted));
  }

  private graphicsDialog?:HTMLDialogElement;
  public graphicsUnavailable(lost:boolean){
    if(!lost){
      this.graphicsDialog?.close();
      this.graphicsDialog?.remove();
      this.graphicsDialog=undefined;
      return;
    }
    if(this.graphicsDialog)return;
    const dialog=this.graphicsDialog=document.createElement('dialog');
    dialog.id='graphics-recovery';
    dialog.setAttribute('aria-labelledby','graphics-title');
    dialog.innerHTML='<h2 id="graphics-title">Recuperando la imagen</h2>'+
      '<p>El motor 3D se ha detenido. Podrás continuar en cuanto vuelva la imagen.</p>'+
      '<div hidden><p>Si la imagen sigue sin volver, puedes recargar el juego. Perderás la carrera actual.</p>'+
      '<button class="btn-primary" type="button">RECARGAR JUEGO</button></div>';
    dialog.oncancel=event=>event.preventDefault();
    dialog.querySelector('button')!.onclick=()=>location.reload();
    document.body.append(dialog);
    dialog.showModal();
    setTimeout(()=>{if(dialog.open)dialog.querySelector('div')!.hidden=false},8000);
  }

  public loading(label:string,done?:number,total?:number){
    const text=document.getElementById('load-status');
    if(!text||this.ready)return;
    text.textContent=label.toUpperCase()+(done&&total?' · '+done+' / '+total:'…');
    if(done&&total){
      text.style.setProperty('--loaded',(100*done/total).toFixed(1)+'%');
    }else text.style.removeProperty('--loaded');
  }

  public setReady(): void {
    this.ready = true;
    this.btnStart.disabled = false;
    this.btnStart.dataset.gate = 'ready';
    this.btnStart.textContent = 'JUGAR';
    if(this.btnWorldsPlay){
      this.btnWorldsPlay.textContent=this.routeAction;
      this.btnWorldsPlay.disabled=false;
    }
    if(this.btnRunnersPlay){
      this.btnRunnersPlay.textContent='JUGAR AHORA';
      this.btnRunnersPlay.disabled=false;
    }
  }

  public syncSettings(settings: UserSettings): void {
    this.refreshSettings(settings);
  }

  public setSelectedZone(id: ZoneId): void {
    const z = ZONES[id];
    if (!z) return;
    if (this.elHomeZonePill) {
      this.elHomeZonePill.textContent = `ZONA ${z.index} • ${z.name.toUpperCase()}`;
      this.elHomeZonePill.style.setProperty('--pill-color', z.accentHex);
    }
    if (this.elRunnersZoneLabel) {
      this.elRunnersZoneLabel.textContent = `ZONA ${z.index} • ${z.name.toUpperCase()}`;
    }
    for (const card of this.worldCards) {
      card.classList.toggle('selected', card.dataset.zone === id);
    }
  }

  public setSelectedRunner(id: RunnerId): void {
    const cfg = RUNNERS[id];
    document.documentElement.style.setProperty('--accent', cfg.accentHex);
    document.documentElement.style.setProperty('--accent-glow', `${cfg.accentHex}73`);
    this.elRunnerName.textContent = cfg.name.toUpperCase();
    this.elRunnerEmblem.textContent = RUNNER_EMBLEM[id];
    this.elRunnerBadge.textContent = cfg.badgeText;
    this.elHpMax.textContent = `/ ${cfg.maxHp}`;

    this.elAbilityIcon.innerHTML = ABILITY_ICONS[id];
    this.elAbilityName.textContent = cfg.abilityName;
    this.elAbilityStatus.textContent = cfg.badgeText;
    this.elZoomPill.classList.toggle('visible', cfg.hasZoom);
    this.lastHp = cfg.maxHp;

    this.rebuildWeaponBar(cfg.weapons);

    if (this.elHomeRunnerPill) {
      this.elHomeRunnerPill.textContent = cfg.name.toUpperCase();
      this.elHomeRunnerPill.style.setProperty('--pill-color', cfg.accentHex);
    }
    if (this.elWorldsRunnerLabel) {
      this.elWorldsRunnerLabel.textContent = cfg.name.toUpperCase();
    }

    for (const card of this.runnerCards) {
      card.classList.toggle('selected', card.dataset.runner === id);
    }
  }

  public setScreen(screen: ScreenState): void {
    this.titleOverlay.classList.toggle('visible', screen === 'title');
    this.pauseOverlay.classList.toggle('visible', screen === 'paused');
    this.victoryOverlay.classList.toggle('visible', screen === 'gameover');
    this.hud.classList.toggle('visible', screen === 'playing');
    if (screen !== 'title') {
      this.closeSettings();
    }
    if (screen !== 'playing') {
      this.elAbilityToast.classList.remove('show');
      this.abilityToastTimer = 0;
      this.setZoomed(false);
    }
  }

  private intro=document.getElementById('race-start')!;
  private delta=document.getElementById('race-delta')!;
  private fill=document.getElementById('route-fill')!;
  private race:RaceBook|null=null;
  private lastProgress=-1;
  private lastSegment='';
  private splitTime=0;
  private hudStarted=false;

  public setRoute(mode:RunMode,zone:ZoneId,runner:RunnerId,book:RaceBook){
    const label=MODES[mode].label.toUpperCase();
    for(const button of document.querySelectorAll<HTMLButtonElement>('.mode-picker button')){
      button.setAttribute('aria-pressed',String(mode===button.dataset.mode));
    }
    document.getElementById('mode-hint')!.textContent=MODES[mode].hint;
    for(const card of this.worldCards){
      const id=card.dataset.zone as ZoneId;
      const best=book.best(mode,id,runner);
      const tag=card.querySelector<HTMLElement>('.wc-record')!;
      tag.textContent=mode==='practice'?'SIN ENEMIGOS':best?'MEJOR  '+formatTime(best,true):'SIN MARCA';
      card.setAttribute('aria-pressed',String(id===zone));
    }
    for(const card of this.runnerCards)card.setAttribute('aria-pressed',String(card.dataset.runner===runner));
    const short=['FUNDICIÓN','AGUJA','VACÍO','REACTOR','CIUDADELA'][ZONES[zone].index-1];
    if(this.elHomeZonePill)this.elHomeZonePill.textContent=label+' · '+short;
    if(this.elRunnersZoneLabel)this.elRunnersZoneLabel.textContent=label+' · '+short;
    this.routeAction=mode==='practice'?'PRACTICAR':mode==='trial'?'CORRER AHORA':'INICIAR CAMPAÑA';
    if(this.ready&&this.btnWorldsPlay)this.btnWorldsPlay.textContent=this.routeAction;
  }

  /** Make the browser rasterize the HUD under the opaque title while the GPU loads. */
  public prepareHud(enabled:boolean) {
    this.hud.classList.toggle('preparing',enabled);
    this.hud.inert=enabled;
  }

  private practiceStart=0;
  private practicePanel(race:RaceBook,offset:number){
    const button=document.getElementById('practice-tab')!;
    const section=document.getElementById('practice-stages')!;
    const buttons=button.parentElement!;
    const practice=race.mode==='practice';
    this.practiceStart=offset;
    buttons.classList.toggle('has-practice',practice);
    button.hidden=!practice;
    section.replaceChildren();
    if(!practice){
      if(!section.hidden)buttons.querySelector('button')!.click();
      return;
    }
    const titles=[
      'Plataformas y blindaje','Salto sobre la colada','Láser y primer puente',
      'Túnel láser','Torres de impulso','Doble cierre',
      'Cornisa y plataformas','Blindaje de obsidiana','Ascenso al Reactor',
      'Compuertas y elevadores','Prensa móvil','Conducto de plasma',
      'Deslizamiento y salto','Barrera blindada','Impulso final'
    ];
    for(let i=0;i<3;i++){
      const index=race.start+i;
      const action=document.createElement('button');
      action.type='button';
      action.dataset.stage=String(i);
      action.setAttribute('aria-pressed',String(i===offset));
      action.innerHTML='<span>0'+(i+1)+'</span><strong>'+titles[index]+'</strong><small>INICIAR →</small>';
      action.addEventListener('click',()=>this.cb.onPracticeFrom(i));
      section.append(action);
    }
    button.click();
  }

  public beginRace(race:RaceBook,offset=0){
    this.practicePanel(race,offset);
    this.race=race;this.hudStarted=false;
    document.getElementById('attack-direction')!.getAnimations().forEach(a=>a.cancel());
    this.elAbilityToastText.textContent='';
    this.elAbilityToastIcon.textContent='';
    this.elAbilityToast.getAnimations().forEach(a=>a.cancel());
    this.zoneBanner.textContent='';
    this.lastSegment='';this.lastProgress=-1;
    this.lastHp=-1;this.hitmarker.classList.remove('active','crit');this.hitmarkerTimer=0;
    this.screenFlash.style.opacity='0';this.flashTimer=0;
    this.elAbilityToast.classList.remove('show');this.abilityToastTimer=0;
    this.intro.hidden=false;this.delta.hidden=true;this.splitTime=0;
    this.zoneBanner.classList.remove('show');this.bannerTimer=0;
    this.elHealthPlate.classList.remove('hp-hit');
    this.elAbilityPlate.classList.remove('proc');this.abilityProcTimer=0;
    this.showStartGuide();
  }

  private showStartGuide(){
    const pad=this.padMode;
    this.intro.innerHTML=this.isCoarse&&!pad?
      '<b>IZQUIERDA</b> Mover　<b>DERECHA</b> Apuntar':
      pad?'<b>LS</b> Mover　<b>A</b> Saltar　<b>RT</b> Disparar　<b>B</b> Deslizar':
      '<b>WASD</b> Mover　<b>ESPACIO</b> Saltar　<b>CLIC</b> Disparar　<b>C</b> Deslizar';
  }

  public updateProgress(race:RaceBook,checkpoint:number,s:number,kills:number,deaths:number){
    if(race.started&&!this.hudStarted){
      this.hudStarted=true;this.intro.hidden=true;
    }
    const segment=checkpoint+'_'+kills+'_'+deaths;
    if(segment!==this.lastSegment){
      const index=Math.min(checkpoint+1,race.finish)-race.start;
      this.elCpText.textContent='Tramo '+index+' / '+(race.finish-race.start)+(race.mode==='practice'?'':'　'+kills+' '+(kills===1?'baja':'bajas'));
      this.lastSegment=segment;
    }
    const a=-LEVEL_PORTALS[race.start].z,b=-LEVEL_PORTALS[race.finish].z;
    const percent=Math.round(1000*Math.max(0,Math.min(1,(s-a)/(b-a))));
    if(percent!==this.lastProgress){
      this.fill.style.transform='scaleX('+percent/1000+')';this.lastProgress=percent;
    }
  }

  public setSplit(change:number|null){
    this.delta.hidden=change===null;
    if(change===null)return;
    this.splitTime=2.35;
    this.delta.style.color=change<=0?'#5affc0':'#ff9657';
    this.delta.textContent=(change>0?'+':'−')+Math.abs(change).toFixed(2)+' s';
  }

  public setZone(zone:ZoneId,checkpoint:number,total:number,showBanner:boolean){
    const z=ZONES[zone];
    const mode=this.race?.mode??'campaign';
    this.elZoneKicker.textContent=MODES[mode].label.toUpperCase()+'  /  ZONA 0'+z.index;
    this.elZoneName.textContent=z.name;
    if(this.race)this.updateProgress(this.race,checkpoint,-LEVEL_PORTALS[checkpoint].z,0,0);
    if(showBanner&&this.race?.started)this.showBanner('0'+z.index+'　'+z.name.toUpperCase(),1.8);
  }

  public setHint(text: string): void {
    setText(this.elHint,text);
  }

  public showBanner(text: string, duration = 2.5): void {
    this.zoneBanner.textContent = text;
    this.zoneBanner.classList.add('show');
    this.bannerTimer = duration;
  }

  public showAbilityNotice(text: string, icon = '✦', colorHex?: string, duration = 1.65): void {
    if (colorHex) {
      this.elAbilityToast.style.setProperty('--toast-color', colorHex);
      this.elAbilityToast.style.setProperty('--toast-glow', `${colorHex}73`);
    } else {
      this.elAbilityToast.style.removeProperty('--toast-color');
      this.elAbilityToast.style.removeProperty('--toast-glow');
    }
    this.elAbilityToastIcon.textContent = icon;
    this.elAbilityToastText.textContent = text;
    this.elAbilityToast.classList.add('show');
    this.abilityToastTimer = duration;
    this.pulseAbilityPlate(Math.min(duration, 0.9));
  }

  public pulseAbilityPlate(duration = 0.65): void {
    this.elAbilityPlate.classList.add('proc');
    this.abilityProcTimer = Math.max(this.abilityProcTimer, duration);
  }

  public flashScreen(colorCss: string, duration = 0.22): void {
    this.screenFlash.style.background = colorCss;
    this.screenFlash.style.opacity = '0.28';
    this.flashTimer = duration;
  }

  public showAttackDirection(radians:number){
    const wedge=document.getElementById("attack-direction")!;
    wedge.style.transform="translate(-50%,-50%) rotate("+radians+"rad)";
    wedge.getAnimations().forEach(a=>a.cancel());
    wedge.animate([{opacity:0.98},{opacity:0.87,offset:0.32},{opacity:0}],{duration:690});
  }

  public triggerHitmarker(isCrit = false): void {
    this.hitmarker.classList.add('active');
    this.hitmarker.classList.toggle('crit', isCrit);
    this.hitmarkerTimer = isCrit ? 0.19 : 0.14;
  }

  public setPointerHintVisible(show: boolean): void {
    this.pointerHint.classList.toggle('show', show && !this.isCoarse && !this.padMode);
  }

  private syncActiveWeaponDisplay(wId: WeaponId): void {
    if (wId === this.lastWeaponId) return;
    this.lastWeaponId = wId;
    const wep = WEAPONS_BY_ID[wId];
    this.elActiveWeapon.style.setProperty('--wep-color', wep.colorHex);
    this.elWepIcon.innerHTML = WEAPON_ICONS[wId];
    this.elWepType.textContent = wep.ammoLabel;
    this.elWepName.textContent = wep.name;
  }

  public updateHUD(
    dt: number,
    runnerId: RunnerId,
    hp: number,
    maxHp: number,
    elapsed: number,
    speed: number,
    activeWeaponIdx: number,
    ammoStates: SlotAmmoState[],
    fortuneCooldown: number,
    zoomed: boolean,
    zoomLevel: number
  ): void {
    if(this.splitTime>0 && (this.splitTime-=dt)<=0)this.delta.hidden=true;
    // 1. Runner Health
    const displayHp = Math.max(0, Math.ceil(hp));
    if (this.lastHp >= 0 && displayHp < this.lastHp) {
      this.elHealthPlate.classList.add('hp-hit');
      this.hpHitTimer = 0.16;
    }
    this.lastHp = displayHp;

    setText(this.elHp,String(displayHp));
    setText(this.elHpMax,`/ ${maxHp}`);
    const hpPct = Math.max(0, Math.min(100, (hp / Math.max(1, maxHp)) * 100));
    this.elHpBar.style.width = `${hpPct}%`;

    const isLow = hpPct < 30;
    const isMid = !isLow && hpPct < 60;
    this.elHealthPlate.classList.toggle('hp-low', isLow);
    this.elHealthPlate.classList.toggle('hp-mid', isMid);
    this.elHealthPlate.classList.toggle('hp-high', !isLow && !isMid);
    setText(this.elHpLabel,isLow ? '¡SALUD BAJA!' : 'SALUD');

    // 2. Timer & Speed
    setText(this.elTimer,formatTime(elapsed,this.race?.mode==='trial'));
    setText(this.elSpeed,`${(Math.round(speed * 10) / 10).toFixed(1)} m/s`);

    // 3. Per-Runner Special Ability live gauge & status
    if (runnerId === 'wuschelkopf') {
      this.elAbilityBar.style.width = `${Math.round(hpPct)}%`;
      setText(this.elAbilityStatus,this.abilityProcTimer > 0 ? '¡ABSORBIDO!' : '−82% DAÑO PROPIO');
    } else if (runnerId === 'ospen') {
      const momPct = Math.max(0, Math.min(100, (speed / 23.5) * 100));
      this.elAbilityBar.style.width = `${Math.round(momPct)}%`;
      const hyper = speed >= 15.0;
      setText(this.elAbilityStatus,hyper ? `¡VELOZ! ${speed.toFixed(0)}` : this.padMode?'B + A':this.isCoarse?'DESLIZA + SALTA':'C + ESPACIO');
      this.elAbilityPlate.classList.toggle('proc', hyper || this.abilityProcTimer > 0);
    } else if (runnerId === 'crisnow') {
      const levelIdx = Math.max(0, Math.min(CRISNOW_ZOOM_LEVELS.length - 1, zoomLevel));
      const zoomCfg = CRISNOW_ZOOM_LEVELS[levelIdx];
      this.elAbilityBar.style.width = zoomed
        ? `${Math.round(((levelIdx + 1) / CRISNOW_ZOOM_LEVELS.length) * 100)}%`
        : '100%';
      setText(this.elAbilityStatus,zoomed
        ? `ZOOM ${zoomCfg.label} (${levelIdx + 1}/${CRISNOW_ZOOM_LEVELS.length})`
        : this.abilityProcTimer > 0
          ? 'IMPACTO +45%'
          : '+45% DAÑO');
    } else if (runnerId === 'nocode') {
      if (fortuneCooldown <= 0.05) {
        this.elAbilityBar.style.width = '100%';
        setText(this.elAbilityStatus,this.abilityProcTimer > 0 ? '¡FORTUNA!' : '30% EVASIÓN');
      } else {
        const readyPct = Math.max(0, Math.min(100, (1 - fortuneCooldown / 4.0) * 100));
        this.elAbilityBar.style.width = `${Math.round(readyPct)}%`;
        setText(this.elAbilityStatus,`CD ${fortuneCooldown.toFixed(1)}s`);
      }
    }

    // 4. Active Weapon & Magazine/Reserve Ammo + Dynamic Quick-Switch Slots
    const activeWepId = this.currentLoadout[activeWeaponIdx] ?? this.currentLoadout[0] ?? 'blaster';
    this.syncActiveWeaponDisplay(activeWepId);

    for (let i = 0; i < this.wepSlots.length; i++) {
      const st = ammoStates[i];
      if (!st) continue;
      this.wepSlots[i].classList.toggle('active', i === activeWeaponIdx);
      const isReloading = st.reloadTimer > 0.01;
      const ratio = isReloading
        ? Math.max(0, Math.min(1, 1 - st.reloadTimer / Math.max(0.01, st.reloadDuration)))
        : st.mag / Math.max(1, st.maxMag);
      const pct = Math.round(ratio * 100);
      this.cdBars[i].style.width = `${pct}%`;

      if (i === activeWeaponIdx) {
        this.elWepChargeBar.style.width = `${pct}%`;
        const reserveLabel = Number.isFinite(st.reserve) ? String(st.reserve) : '∞';
        setText(this.elAmmoVal,`${st.mag} / ${reserveLabel}`);
        if (isReloading) {
          setText(this.elAmmoState,'RECARGANDO');
          this.elAmmoState.classList.add('cycling');
        } else if (st.mag <= 0 && Number.isFinite(st.reserve) && st.reserve <= 0) {
          setText(this.elAmmoState,'SIN MUNICIÓN');
          this.elAmmoState.classList.add('cycling');
        } else if (st.mag <= Math.max(1, Math.floor(st.maxMag * 0.25)) && (!Number.isFinite(st.reserve) || st.reserve > 0)) {
          setText(this.elAmmoState,this.padMode?'X · RECARGAR':this.isCoarse?'RECARGAR':'R · RECARGAR');
          this.elAmmoState.classList.add('cycling');
        } else {
          setText(this.elAmmoState,'LISTO');
          this.elAmmoState.classList.remove('cycling');
        }
      }
    }

    // 5. Timers
    if (this.bannerTimer > 0) {
      this.bannerTimer -= dt;
      if (this.bannerTimer <= 0) this.zoneBanner.classList.remove('show');
    }
    if (this.abilityToastTimer > 0) {
      this.abilityToastTimer -= dt;
      if (this.abilityToastTimer <= 0) this.elAbilityToast.classList.remove('show');
    }
    if (this.abilityProcTimer > 0) {
      this.abilityProcTimer -= dt;
      if (this.abilityProcTimer <= 0 && runnerId !== 'ospen') {
        this.elAbilityPlate.classList.remove('proc');
      }
    }
    if (this.hpHitTimer > 0) {
      this.hpHitTimer -= dt;
      if (this.hpHitTimer <= 0) this.elHealthPlate.classList.remove('hp-hit');
    }
    if (this.hitmarkerTimer > 0) {
      this.hitmarkerTimer -= dt;
      if (this.hitmarkerTimer <= 0) {
        this.hitmarker.classList.remove('active');
        this.hitmarker.classList.remove('crit');
      }
    }
    if (this.flashTimer > 0) {
      this.flashTimer -= dt;
      if (this.flashTimer <= 0) this.screenFlash.style.opacity = '0';
    }
  }

  public showVictory(result:Results):void {
    const {mode,elapsed,runner,kills,deaths,restarts,previous,valid,improved,zone}=result;
    const text=(id:string,value:string)=>{document.getElementById(id)!.textContent=value};
    text('vic-mode',MODES[mode].label.toUpperCase()+'  /  '+ZONES[zone].name.toUpperCase());
    const partial=mode==='practice'&&this.practiceStart>0;
    const next=document.getElementById('btn-continue-route')!;
    next.hidden=mode==='campaign'||(mode==='trial'&&zone==='citadel');
    next.textContent=mode==='practice'?'PROBAR CONTRARRELOJ':'SIGUIENTE ZONA';
    text('btn-play-again',partial?'REPETIR DESDE EL TRAMO '+(this.practiceStart+1):'JUGAR DE NUEVO');
    text('vic-title',mode==='campaign'?'NÚCLEO ALCANZADO':partial?'TRAMO COMPLETADO':'ZONA COMPLETADA');
    text('vic-tag',mode==='practice'?'PRÁCTICA':improved?'NUEVA MARCA':'VICTORIA');
    const delta=Math.abs(elapsed-previous).toFixed(2);
    text('victory-sub',mode==='practice'?'Prueba ahora la ruta con los enemigos activos.':
      !valid?'Recorrido de prueba. El tiempo queda fuera de la clasificación.':
      !previous?'Primera marca personal con '+RUNNERS[runner].name+'.':
      improved?'Mejoraste tu marca por '+delta+' s.':delta+' s de diferencia con tu mejor carrera.');
    text('vic-deaths',String(deaths));text('vic-retries',String(restarts));
    text('vic-best',improved?formatTime(elapsed,true):previous?formatTime(previous,true):'—');
    this.elVicTime.textContent=formatTime(elapsed,true);
    this.elVicRunner.textContent=RUNNERS[runner].name.toUpperCase();
    this.elVicKills.textContent=String(kills);
    this.setScreen('gameover');
  }
}

function setText(element:HTMLElement,value:string){
  if(element.textContent!==value)element.textContent=value;
}

function createLampSvg(id: string): string {
  return `<svg viewBox="0 0 68 30" aria-hidden="true">
    <defs>
      <radialGradient id="lamp-glow-${id}" cx="50%" cy="46%" r="55%">
        <stop offset="0%" stop-color="#fff8d4"/>
        <stop offset="48%" stop-color="#ffc244"/>
        <stop offset="86%" stop-color="#de6f12"/>
        <stop offset="100%" stop-color="#8a3808"/>
      </radialGradient>
    </defs>
    <!-- Iron mounting rim -->
    <rect x="3" y="13" width="62" height="13" rx="6" fill="#2b2622" stroke="#121315" stroke-width="2.5"/>
    <!-- Glowing amber capsule dome -->
    <rect x="7" y="4" width="54" height="20" rx="10" fill="url(#lamp-glow-${id})" stroke="#121315" stroke-width="2.5"/>
    <!-- Specular warm glass streak -->
    <rect x="14" y="7" width="40" height="4" rx="2" fill="#fffbe0" fill-opacity="0.58"/>
    <!-- Protective wire cage -->
    <path d="M18 5v18M28 4v20M40 4v20M50 5v18" stroke="#2d2014" stroke-width="2.1" stroke-linecap="round"/>
    <path d="M8 14h52" stroke="#2d2014" stroke-width="2.1"/>
    <rect x="7" y="4" width="54" height="20" rx="10" fill="none" stroke="#121315" stroke-width="2.5"/>
    <!-- Side clamp rivets -->
    <circle cx="5.5" cy="19.5" r="2.2" fill="#6d747c" stroke="#121315" stroke-width="1.4"/>
    <circle cx="62.5" cy="19.5" r="2.2" fill="#6d747c" stroke="#121315" stroke-width="1.4"/>
  </svg>`;
}

function createCornerBracketSvg(id: string): string {
  return `<svg viewBox="0 0 60 60" aria-hidden="true">
    <defs>
      <clipPath id="corner-clip-${id}">
        <path d="M12 2 H56 V19 H20 V56 H2 V12 Z"/>
      </clipPath>
    </defs>
    <!-- Weathered hazard stripe fill inside chamfered L-bracket -->
    <g clip-path="url(#corner-clip-${id})">
      <rect x="0" y="0" width="60" height="60" fill="#cfa02a"/>
      <path d="M-12 24 L24 -12 M-12 44 L44 -12 M-12 64 L64 -12 M8 64 L64 8 M28 64 L64 28" stroke="#1e1d19" stroke-width="10"/>
      <!-- Subtle grime & top highlight -->
      <path d="M2 12 L12 2 H56" stroke="#ffe59a" stroke-opacity="0.34" stroke-width="2" fill="none"/>
      <path d="M36 4 l-6 12 M6 38 l11 -7" stroke="#121315" stroke-opacity="0.45" stroke-width="1.3" stroke-linecap="round"/>
    </g>
    <!-- Crisp varied-weight comic ink outline -->
    <path d="M12 2 H56 V19 H20 V56 H2 V12 Z" fill="none" stroke="#121315" stroke-width="2.8" stroke-linejoin="round"/>
    <!-- Slotted industrial screws -->
    <g stroke="#121315" stroke-width="1.6">
      <circle cx="12" cy="12" r="4.2" fill="#7c858e"/>
      <line x1="9.6" y1="9.6" x2="14.4" y2="14.4" stroke-width="1.5"/>
      <circle cx="48" cy="10.5" r="3.2" fill="#7c858e"/>
      <line x1="46.2" y1="12.2" x2="49.8" y2="8.8" stroke-width="1.4"/>
      <circle cx="10.5" cy="48" r="3.2" fill="#7c858e"/>
      <line x1="8.8" y1="46.2" x2="12.2" y2="49.8" stroke-width="1.4"/>
    </g>
  </svg>`;
}

function createSideCableSvg(): string {
  return `<svg viewBox="0 0 32 116" aria-hidden="true">
    <!-- Curved ribbed black conduit body -->
    <path d="M4 14 C25 22, 26 78, 6 92" fill="none" stroke="#121315" stroke-width="13" stroke-linecap="round"/>
    <path d="M4 14 C25 22, 26 78, 6 92" fill="none" stroke="#22262b" stroke-width="8.5" stroke-linecap="round"/>
    <!-- Corrugated rib highlights -->
    <path d="M4 14 C25 22, 26 78, 6 92" fill="none" stroke="#454c54" stroke-width="7.2" stroke-dasharray="2.4 4.2" stroke-linecap="butt"/>
    <path d="M4 14 C25 22, 26 78, 6 92" fill="none" stroke="#0d0e10" stroke-width="9" stroke-dasharray="1.4 5.2" stroke-linecap="butt"/>
    <!-- Bolted steel clamp bracket -->
    <rect x="0" y="82" width="13" height="22" rx="2.5" fill="#464d55" stroke="#121315" stroke-width="2.3"/>
    <circle cx="6.5" cy="87.5" r="1.7" fill="#929ca6" stroke="#121315" stroke-width="1.1"/>
    <circle cx="6.5" cy="98.5" r="1.7" fill="#929ca6" stroke="#121315" stroke-width="1.1"/>
  </svg>`;
}

function createBottomCableSvg(): string {
  return `<svg viewBox="0 0 118 30" aria-hidden="true">
    <!-- Curved ribbed black conduit looping along bottom rim -->
    <path d="M12 6 C28 24, 86 24, 102 6" fill="none" stroke="#121315" stroke-width="13" stroke-linecap="round"/>
    <path d="M12 6 C28 24, 86 24, 102 6" fill="none" stroke="#22262b" stroke-width="8.5" stroke-linecap="round"/>
    <path d="M12 6 C28 24, 86 24, 102 6" fill="none" stroke="#454c54" stroke-width="7.2" stroke-dasharray="2.4 4.2" stroke-linecap="butt"/>
    <path d="M12 6 C28 24, 86 24, 102 6" fill="none" stroke="#0d0e10" stroke-width="9" stroke-dasharray="1.4 5.2" stroke-linecap="butt"/>
    <!-- Dual bolted clamps -->
    <rect x="4" y="0" width="18" height="10" rx="2" fill="#464d55" stroke="#121315" stroke-width="2.2"/>
    <circle cx="13" cy="5" r="1.8" fill="#929ca6" stroke="#121315" stroke-width="1.1"/>
    <rect x="92" y="0" width="18" height="10" rx="2" fill="#464d55" stroke="#121315" stroke-width="2.2"/>
    <circle cx="101" cy="5" r="1.8" fill="#929ca6" stroke="#121315" stroke-width="1.1"/>
  </svg>`;
}

function mountBulkheadChrome(): void {
  const bulkheads = Array.from(document.querySelectorAll<HTMLElement>('.comic-bulkhead'));
  bulkheads.forEach((panel, idx) => {
    if (panel.querySelector('.bulkhead-chrome')) return;
    const chrome = document.createElement('div');
    chrome.className = 'bulkhead-chrome';
    chrome.setAttribute('aria-hidden', 'true');
    const sideSvg = createSideCableSvg();
    chrome.innerHTML = `
      <div class="bh-lamp bh-lamp-left">${createLampSvg(`l-${idx}`)}</div>
      <div class="bh-lamp bh-lamp-right">${createLampSvg(`r-${idx}`)}</div>
      <div class="bh-corner bh-corner-tl">${createCornerBracketSvg(`tl-${idx}`)}</div>
      <div class="bh-corner bh-corner-tr">${createCornerBracketSvg(`tr-${idx}`)}</div>
      <div class="bh-corner bh-corner-bl">${createCornerBracketSvg(`bl-${idx}`)}</div>
      <div class="bh-corner bh-corner-br">${createCornerBracketSvg(`br-${idx}`)}</div>
      <div class="bh-cable bh-cable-tr">${sideSvg}</div>
      <div class="bh-cable bh-cable-bl" style="transform: scale(-1, -1);">${sideSvg}</div>
      <div class="bh-cable bh-cable-br">${createBottomCableSvg()}</div>
    `;
    panel.prepend(chrome);
  });
}

