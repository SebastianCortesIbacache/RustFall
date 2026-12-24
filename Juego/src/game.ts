import { RouteGuidance } from './guidance';
import { RaceBook, MODES } from './race';
import { GhostRunner } from './ghost';
import type { RunMode } from './types';
import { walkable } from './actors';
import type { Body } from './motion';
import { MenuNavigation } from './navigation';
import { TouchInput } from './touch';
import { sanitizeSettings } from './settings';
import { advanceBody, CollisionGrid, pipeBody, RunnerMotor, STEP } from './motion';
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import {RaceOutputPass} from './raceOutput';
import { createAudio, type AudioManager } from './audio';
import { loadState, saveState, setTouchControls } from './platform';
import { CRISNOW_ZOOM_LEVELS, DEFAULT_SETTINGS, RUNNERS, WEAPONS_BY_ID, ZONES, ZONE_START_CHECKPOINT } from './config';
import {WallFragments} from './fragments';
import { ImpactDecalSystem } from './decals';
import { LEVEL_JUMP_PADS, LEVEL_PORTALS, trackCurveX } from './levelData';
import { IndustrialMusicEngine } from './music';
import { RadioCommsSystem } from './radioComms';
import { warmupShaders } from './shaderWarmup';
import { GameUI } from './ui';
import { WeaponSystem } from './weapons';
import { buildWorld, type BuiltWorld, type ScenicCollider } from './worldBuilder';
import type { GameHandle, MenuView, RunnerId, RuntimeCollider, ScreenState, UserSettings, ZoneId } from './types';

const SETTINGS_KEY = 'rustfall_settings';
const STAND_EYE = 1.54;
const SLIDE_EYE = 0.78;
const MAX_PITCH = 1.46;
const START_KEYS=['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','KeyF','ShiftLeft','ShiftRight','KeyC'];

// Composer propagates resize to every pass. Downsample here so it allocates
// the bloom chain once per resize, at its actual working resolution.
class HalfResolutionBloom extends UnrealBloomPass {
  override setSize(width:number,height:number){
    super.setSize(Math.max(1,Math.floor(width/2)),Math.max(1,Math.floor(height/2)));
  }
}

export class RustFallGame {
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer;
  private output=new RaceOutputPass();
  private scene: THREE.Scene;
  private race=new RaceBook();
  private selectedMode:RunMode='campaign';
  private ghost:GhostRunner;
  private guidance!:RouteGuidance;
  private coarse=matchMedia('(pointer:coarse)').matches;
  private camera: THREE.PerspectiveCamera;
  private composer: EffectComposer;
  private bloomPass: UnrealBloomPass;
  private timer = new THREE.Timer();
  private audio: AudioManager;
  private music: IndustrialMusicEngine;
  private radio: RadioCommsSystem;

  private world!: BuiltWorld;
  private weapons!: WeaponSystem;
  private decals!: ImpactDecalSystem;
  private fragments?: WallFragments;
  private ui!: GameUI;
  private contextLost = false;
  private composerFailed = false;
  private environment?:THREE.WebGLRenderTarget;
  private resizeObserver: ResizeObserver | null = null;
  private combatHeat = 0;
  private rocketReloadSfxTimer = 0;

  // Game state
  private screen: ScreenState = 'title';
  private runnerId: RunnerId = 'wuschelkopf';
  private selectedZone: ZoneId = 'foundry';
  private currentZone: ZoneId = 'foundry';
  private checkpoint = 0;
  private hp = 200;
  private maxHp = 200;
  private kills = 0;
  private deaths = 0;
  private elapsed = 0;
  private worldTime = 0;
  private victory = false;
  private zoomed = false;
  private zoomLevel = 0;
  private speedBurst = 0;
  private settings: UserSettings = { ...DEFAULT_SETTINGS,reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches };
  // Players can open the options before an embedded host has returned its save.
  private startupChanges:Partial<UserSettings>|null={};
  private savingSettings=false;

  // Player kinematics
  private motion = new RunnerMotor();
  private solids:Body[]=[];
  private collisionGrid!:CollisionGrid;
  private purgeShots=false;
  private accumulator = 0;
  private gamepad: Gamepad | null = null;
  private padMode=false;
  private usePad(active:boolean){
    if(active===this.padMode)return;
    this.padMode=active;
    this.ui.setInputMode(active,this.zoomed,this.zoomLevel);
  }
  private gamepadButtons=0;
  private padSuppressed=0;
  private nav=new MenuNavigation(()=>this.audio.playSfx('ui_hover',{volume:0.19,minGapMs:75}));
  private padHeld(button:number){
    return !!(this.gamepadButtons & ~this.padSuppressed & (1<<button));
  }
  private touch: TouchInput|null=null;
  private padAim=false;
  private yaw = 0;
  private pitch = 0;
  private targetYaw = 0;
  private targetPitch = 0;
  private frameLookDX = 0;
  private frameLookDY = 0;
  private currentEyeHeight = STAND_EYE;
  private landingDipOffset = 0;
  private stepTimer = 0;
  private hurtInvuln = 0;
  private fortuneCooldown = 0;
  private critNoticeCooldown = 0;
  private prevCooldowns: number[] = [0, 0, 0, 0, 0];

  // Input state
  private keys = new Set<string>();
  private firingHeld = false;
  private pointerLocked = false;
  private pointerLockIgnoreCount = 0;
  private dragLooking = false;
  private lastPointerX = 0;
  private lastPointerY = 0;

  private rafId = 0;
  private disposed = false;

  public handle!: GameHandle;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.AgXToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;

    this.scene = new THREE.Scene();
    this.ghost=new GhostRunner(this.scene);
    const { w, h } = this.getViewportSize();
    this.camera = new THREE.PerspectiveCamera(76, w / h, 0.1, 380);
    this.camera.rotation.order = 'YXZ';
    this.scene.add(this.camera);

    // Balanced viewmodel key + rim lights harmonized with the warm ember skybox
    const vmKey = new THREE.DirectionalLight(0xceebff, 0.66);
    vmKey.position.set(1.6, 2.2, 2.0);
    vmKey.target = this.camera;
    this.camera.add(vmKey);
    const vmRim = new THREE.DirectionalLight(0xffae72, 0.47);
    vmRim.position.set(-2.0, 0.8, -1.5);
    vmRim.target = this.camera;
    this.camera.add(vmRim);

    this.renderer.setSize(w, h, false);

    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new HalfResolutionBloom(
      new THREE.Vector2(Math.max(1, Math.floor(w / 2)), Math.max(1, Math.floor(h / 2))),
      0.23,
      0.42,
      0.94
    );
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(this.output);

    this.audio = createAudio({ bgmVolume: 0.42, sfxVolume: 0.74, muteStorageKey: 'rustfall_mute' });
    this.music = new IndustrialMusicEngine(this.audio);
    this.radio = new RadioCommsSystem(this.audio);
  }

  private getViewportSize(): { w: number; h: number } {
    const rawW = window.innerWidth || this.canvas.clientWidth || 1280;
    const rawH = window.innerHeight || this.canvas.clientHeight || 720;
    return {
      w: Math.max(2, Math.round(rawW)),
      h: Math.max(2, Math.round(rawH)),
    };
  }

  private unlockAudioAndMusic(): void {
    this.audio.unlock();
    this.music.startIfUnlocked();
    this.radio.warmDecode();
  }

  public async init(): Promise<void> {
    this.ui = new GameUI({
      onSelectMode:(mode)=>this.selectMode(mode),
      onRestart:()=>this.startGame(this.practiceOffset),
      onPracticeFrom:offset=>{
        if(this.screen==='paused' && this.race.mode==='practice')this.startGame(offset);
      },
      onContinueRoute:()=>{
        if(this.screen!=='gameover')return;
        if(this.race.mode==='practice')this.selectMode('trial');
        else if(this.race.mode==='trial'&&this.race.finish<LEVEL_PORTALS.length-1){
          this.selectZone(LEVEL_PORTALS[this.race.finish].targetZone);
        }else return;
        this.startGame();
      },
      onSelectRunner: (id) => this.selectRunner(id),
      onSelectZone: (id) => this.selectZone(id),
      onMenuViewChange: (_view) => {
        this.unlockAudioAndMusic();
        if (this.screen === 'title') {
          this.music.setTrack('menu');
        }
        if (this.handle) this.syncHandleState();
      },
      onStart: () => this.startGame(),
      onResume: () => this.resume(),
      onRespawn: () => {
        this.race.restarts++;
        this.respawnAtCheckpoint(false);
        this.resume();
      },
      onMenu: () => this.returnToMenu(),
      onPlayAgain: () => this.startGame(this.practiceOffset),
      onSwitchWeapon: (idx) => this.switchWeapon(idx),
      onToggleMute: () => this.audio.toggleMute(),
      onPauseClick: () => {
        if (this.screen === 'playing') this.pause();
        else if (this.screen === 'paused') this.resume();
      },
      onSettingsChange: (partial) => this.updateSettings(partial),
    });

    this.ui.syncSettings(this.settings);
    this.refreshSelection();
    void this.radio.preload();
    void this.audio.prepare(this.runnerId);

    // Load world geometry and persisted settings in parallel
    const [world] = await Promise.all([
      buildWorld(this.scene,(done,total)=>this.ui.loading('Recursos',done,total)),
      loadState<Partial<UserSettings>>(SETTINGS_KEY, {}).catch(() => ({})).then(saved=>this.applyLoadedSettings(saved)),
      this.race.load(),
    ]);

    this.ui.loading('Preparando iluminación');
    await new Promise<void>(ok=>requestAnimationFrame(()=>ok()));
    this.world = world;
    this.guidance=new RouteGuidance(world);
    this.solids=[...world.colliders,...world.enemies.map(e=>e.hull)];
    for(const pipe of world.scenicColliders){
      if(pipe.shape==='capsule')this.solids.push(pipeBody(pipe,this.solids.length));
    }
    this.collisionGrid=new CollisionGrid(this.solids);

    const wall=world.colliders.find(c=>c.kind==='destructible');
    if(wall)this.fragments=new WallFragments(this.scene,wall);
    this.weapons = new WeaponSystem(this.scene, this.camera, world.weaponTemplates, world.projectileTextures);
    this.weapons.viewRoot.visible = false;
    this.weapons.setAspect(this.camera.aspect);
    this.decals = new ImpactDecalSystem(
      this.scene,
      world.projectileTextures.decalScorchAtlas,
      world.projectileTextures.decalBulletAtlas
    );

    this.buildEnvironment();

    // Prepare the compositor, view model and instanced impact pass during loading.
    this.ui.setSelectedRunner(this.runnerId);
    this.ui.prepareHud(true);
    this.weapons.viewRoot.visible=true;
    this.weapons.spawnParticles(new THREE.Vector3(0,3.5,-1),0xffca91,2);

    this.camera.position.set(0, 4.2, 5.5);
    this.camera.lookAt(0, 2.2, -32);
    this.world.skyDome.position.copy(this.camera.position);
    this.world.applyZoneAtmosphere('foundry', 1, true);
    this.onResize();

    try {
      this.ui.loading('Preparando materiales');
      await warmupShaders({
        renderer:this.renderer,scene:this.scene,camera:this.camera,composer:this.composer,
        deferredObjects:this.weapons.getWarmupMeshes(),
        status:label=>this.ui.loading(label),lowMemory:this.coarse||this.settings.quality==='fast',
      });
    } catch (err) {
      console.warn('Precalentamiento de shaders omitido:', err);
    } finally {
      this.weapons.clearProjectiles();
      this.weapons.viewRoot.visible=false;
      this.ui.prepareHud(false);
    }

    this.bindMenuSounds();
    this.bindEvents();
    this.registerHandle();
    this.selectRunner(this.runnerId);
    this.selectZone(this.selectedZone);
    this.ui.setMuted(this.audio.isMuted());
    this.ui.setReady();

    this.timer.reset();
    this.loop(performance.now());
  }

  private buildEnvironment(){
    // A PMREM is rendered on the GPU. Its pixels have to be baked again after
    // losing the WebGL context, even though the source texture is still valid.
    const source=this.world.skyEnvSource.clone();
    const pmrem=new THREE.PMREMGenerator(this.renderer);
    try{
      source.mapping=THREE.EquirectangularReflectionMapping;
      source.colorSpace=THREE.SRGBColorSpace;
      source.needsUpdate=true;
      this.environment=pmrem.fromEquirectangular(source);
      this.scene.environment=this.environment.texture;
      this.scene.environmentIntensity=0.32;
    }catch(err){
      console.warn('Reflejos ambientales no disponibles',err);
    }finally{
      pmrem.dispose();
      source.dispose();
    }
  }

  private releaseRenderTargets(){
    // Detach the old context's disposal listeners before the new GL context
    // receives a resize event. The composer recreates these buffers on demand.
    const bloom=this.bloomPass;
    for(const target of [this.composer.renderTarget1,this.composer.renderTarget2,
      bloom.renderTargetBright,...bloom.renderTargetsHorizontal,...bloom.renderTargetsVertical]){
      target.dispose();
    }
    this.scene.environment=null;
    this.environment?.dispose();
    this.environment=undefined;
  }

  private applyLoadedSettings(raw: Partial<UserSettings> | null | undefined): void {
    const defaults={...DEFAULT_SETTINGS, reducedMotion:window.matchMedia('(prefers-reduced-motion: reduce)').matches};
    const changes=this.startupChanges??{};
    this.startupChanges=null;
    this.settings=sanitizeSettings(changes,sanitizeSettings(raw,defaults));
    this.applyMix();
    this.applyGraphics();
    if(Object.keys(changes).length)void this.persistSettings();
  }

  private applyMix() {
    this.music.setVolume(this.settings.musicVolume);
    this.music.setMuted(this.settings.musicMuted);
    this.audio.setMix(this.settings.effectsVolume,this.settings.voiceVolume);
    this.ui.syncSettings(this.settings);
  }

  private resolution=1;
  private sampleTime=0;
  private sampleCount=0;
  private applyGraphics():void {
    const low=this.settings.quality==='fast';
    const auto=this.settings.quality==='auto';
    this.resolution=low?0.8:auto?(window.matchMedia('(pointer: coarse)').matches?0.86:1):1;
    this.sampleTime=this.sampleCount=0;
    this.renderer.shadowMap.enabled=!low;
    this.bloomPass.enabled=!low;
    this.onResize();
  }

  public updateSettings(partial: Partial<UserSettings>): void {
    const previous=this.settings;
    this.settings=sanitizeSettings(partial,this.settings);
    this.applyMix();
    if(previous.quality!==this.settings.quality)this.applyGraphics();
    if(this.handle)this.syncHandleState();
    if(this.startupChanges)Object.assign(this.startupChanges,partial);
    else void this.persistSettings();
  }

  // Serialize writes and coalesce slider movements while a save is pending.
  private async persistSettings(){
    if(this.savingSettings)return;
    this.savingSettings=true;
    try{
      let submitted:UserSettings;
      do{
        submitted=this.settings;
        await saveState(SETTINGS_KEY,submitted);
      }while(submitted!==this.settings);
    }finally{this.savingSettings=false}
  }

  private registerHandle(): void {
    this.handle = {
      state: {
        screen: this.screen,
        menuView: this.ui.getMenuView(),
        score: 0,
        lives: -1,
        hp: this.hp,
        maxHp: this.maxHp,
        runner: this.runnerId,
        selectedZone: this.selectedZone,
        mode:this.selectedMode,bestTime:0,started:false,
        weapon: this.weapons.activeWeapon.id,
        weapons: [...this.weapons.loadout],
        zoomed: this.zoomed,
        zoomLevel: this.zoomLevel,
        zoomLabel: CRISNOW_ZOOM_LEVELS[this.zoomLevel]?.label ?? '2.0x',
        zone: this.currentZone,
        checkpoint: this.checkpoint,
        totalCheckpoints: LEVEL_PORTALS.length - 1,
        kills: this.kills,
        deaths: this.deaths,
        elapsed: this.elapsed,
        victory: this.victory,
        musicTrack: this.music.getTrackId(),
        musicIntensity: this.music.getIntensity(),
        settings: { ...this.settings },
        player: { x: this.motion.x, y: this.motion.y, z: this.motion.z, vx: this.motion.vx, vy: this.motion.vy, vz: this.motion.vz, grounded: this.motion.grounded },
      },
      sim: (seconds: number) => {
        if(this.screen==='playing')this.race.valid=false;
        this.advance(Math.min(seconds,120));
      },
      selectMode:(mode:RunMode)=>this.selectMode(mode),
      pause: () => this.pause(),
      resume: () => this.resume(),
      startGame: (runnerId?: RunnerId, zoneId?: ZoneId) => {
        if (runnerId) this.selectRunner(runnerId);
        if (zoneId) this.selectZone(zoneId);
        this.startGame();
      },
      selectRunner: (runnerId: RunnerId) => this.selectRunner(runnerId),
      selectZone: (zoneId: ZoneId) => this.selectZone(zoneId),
      setMenuView: (view: MenuView) => this.setMenuView(view),
      teleportToCheckpoint: (idx: number) => {
        if(this.screen!=='playing'||!Number.isFinite(idx))return;
        this.race.valid=false;this.teleportToCheckpoint(Math.floor(idx));
      },
      switchWeapon: (idx: number) => this.switchWeapon(idx),
      setZoom: (active: boolean) => this.setZoom(active),
      setZoomLevel: (level: number) => this.setZoomLevel(level),
      fireWeapon: () => this.fireWeapon(),
      setSettings: (partial: Partial<UserSettings>) => this.updateSettings(partial),
    };
    window.game = this.handle;
  }

  private syncHandleState(): void {
    const s = this.handle.state;
    s.screen = this.screen;
    s.menuView = this.ui.getMenuView();
    s.score = this.checkpoint * 100 + this.kills * 50 + (this.victory ? 500 : 0);
    s.hp = Math.round(this.hp);
    s.maxHp = this.maxHp;
    s.runner = this.runnerId;
    s.selectedZone = this.selectedZone;
    s.mode=this.selectedMode;
    s.started=this.race.started;
    s.bestTime=this.bestTime;
    s.weapon = this.weapons.activeWeapon.id;
    if(this.weapons.loadout.length!==s.weapons.length||this.weapons.loadout.some((id,i)=>s.weapons[i]!==id))s.weapons=[...this.weapons.loadout];
    s.zoomed = this.zoomed;
    s.zoomLevel = this.zoomLevel;
    s.zoomLabel = CRISNOW_ZOOM_LEVELS[this.zoomLevel]?.label ?? '2.0x';
    s.zone = this.currentZone;
    s.checkpoint = this.checkpoint;
    s.kills = this.kills;
    s.deaths = this.deaths;
    s.elapsed = Number(this.elapsed.toFixed(2));
    s.victory = this.victory;
    s.musicTrack = this.music.getTrackId();
    s.musicIntensity = this.music.getIntensity();
    Object.assign(s.settings,this.settings);
    s.player.x = Number(this.motion.x.toFixed(2));
    s.player.y = Number(this.motion.y.toFixed(2));
    s.player.z = Number(this.motion.z.toFixed(2));
    s.player.vx = Number(this.motion.vx.toFixed(2));
    s.player.vy = Number(this.motion.vy.toFixed(2));
    s.player.vz = Number(this.motion.vz.toFixed(2));
    s.player.grounded = this.motion.grounded;
  }

  private bestTime=0;
  private refreshSelection(){
    this.bestTime=this.race.best(this.selectedMode,this.selectedZone,this.runnerId);
    this.ui.setRoute(this.selectedMode,this.selectedZone,this.runnerId,this.race);
  }
  public selectMode(mode:RunMode){
    if(!Object.hasOwn(MODES,mode))return;
    this.selectedMode=mode;
    this.refreshSelection();
    if(this.handle)this.syncHandleState();
  }

  public selectRunner(id: RunnerId): void {
    if (!RUNNERS[id]) return;
    this.runnerId = id;
    const cfg = RUNNERS[id];
    this.maxHp = cfg.maxHp;
    this.hp = cfg.maxHp;
    this.zoomLevel = 0;
    this.weapons?.setLoadout(cfg.weapons, cfg.ammoMult);
    this.setZoom(false);
    this.ui.setSelectedRunner(id);
    this.refreshSelection();
    if (this.handle) this.syncHandleState();
  }

  public selectZone(id: ZoneId): void {
    if (!ZONES[id]) return;
    this.selectedZone = id;
    this.ui.setSelectedZone(id);
    this.refreshSelection();
    if (this.handle) this.syncHandleState();
  }

  public setMenuView(view: MenuView): void {
    this.ui.setMenuView(view);
  }

  public setZoom(active: boolean): void {
    const canZoom = RUNNERS[this.runnerId]?.hasZoom ?? false;
    const next = canZoom && this.screen === 'playing' ? active : false;
    if (next === this.zoomed) return;
    this.zoomed = next;
    this.ui.setZoomed(next, this.zoomLevel);
    if (this.screen === 'playing') {
      const levelRate = 0.94 + this.zoomLevel * 0.16;
      this.audio.playSfx('zoom', { volume: 0.48, rate: next ? levelRate : 0.84 });
    }
    if (this.handle) this.syncHandleState();
  }

  public setZoomLevel(level: number): void {
    if (!RUNNERS[this.runnerId]?.hasZoom) return;
    const clamped = Math.max(0, Math.min(CRISNOW_ZOOM_LEVELS.length - 1, Math.round(level)));
    if (clamped === this.zoomLevel) return;
    this.zoomLevel = clamped;
    this.ui.setZoomed(this.zoomed, this.zoomLevel);
    if (this.zoomed && this.screen === 'playing') {
      this.audio.playSfx('zoom', { volume: 0.42, rate: 0.94 + clamped * 0.16 });
    }
    if (this.handle) this.syncHandleState();
  }

  private practiceOffset=0;
  public startGame(requestedOffset=0): void {
    if(this.contextLost)return;
    this.audio.unlock();
    this.radio.warmDecode();
    this.firingHeld=this.dragLooking=false;
    this.padSuppressed=this.gamepadButtons;
    (document.activeElement as HTMLElement)?.blur?.();

    const cfg = RUNNERS[this.runnerId];
    this.race.begin(this.selectedMode,this.selectedZone,this.runnerId);
    this.ghost.stop();
    if(this.selectedMode==='trial')void this.ghost.start(this.runnerId,this.race.loadGhost());
    this.practiceOffset=this.selectedMode==='practice'?Math.max(0,Math.min(2,requestedOffset|0)):0;
    const startCp=this.race.start+this.practiceOffset;
    this.maxHp = cfg.maxHp;
    this.hp = cfg.maxHp;
    this.kills = 0;
    this.deaths = 0;
    this.elapsed = 0;
    this.victory = false;
    this.zoomed = false;
    this.zoomLevel = 0;
    this.speedBurst = 0;
    this.combatHeat = 0.25;
    this.checkpoint = startCp;
    this.currentZone = this.selectedZone;

    this.weapons.setLoadout(cfg.weapons, cfg.ammoMult);
    this.prevCooldowns = cfg.weapons.map(() => 0);
    this.ui.rebuildWeaponBar(cfg.weapons);
    this.ui.setZoomed(false, 0);

    this.audio.reset();
    this.vocalGate=this.bumpGate=this.critNoticeCooldown=0;
    this.sampleTime=this.sampleCount=0;
    this.chainRunning=false;
    this.audio.primeRunner(this.runnerId);
    this.audio.playSfx("ui_play_start",{volume:0.6});
    this.worldTime = 0;
    this.accumulator = 0;
    this.keys.clear();
    this.motion.clearInput();
    this.resetWorldEntities();
    this.updateDynamicColliders(0);
    this.weapons.resetAmmo();
    this.rocketReloadSfxTimer = 0;
    this.weapons.switchTo(0);
    this.weapons.viewRoot.visible = true;
    this.ui.beginRace(this.race,this.practiceOffset);
    this.teleportToCheckpoint(startCp, false);
    this.race.sample(0,this.motion,this.yaw);

    this.music.setPaused(false);
    this.music.setTrack(this.currentZone);
    this.music.startIfUnlocked();
    this.radio.resetCooldowns();

    this.screen = 'playing';
    this.ui.setScreen('playing');
    this.ui.setZone(this.selectedZone, startCp, LEVEL_PORTALS.length - 1, true);
    this.ui.setHint(LEVEL_PORTALS[startCp].hint);
    this.ui.setPointerHintVisible(!this.pointerLocked);

    this.onResize();
    this.render();

    this.enableTouchControls();
    this.timer.reset();
    this.requestPointerLockSafe();
    this.syncHandleState();
  }

  private resetWorldEntities(): void {
    this.weapons.clearProjectiles();
    this.decals?.clear();
    for (const col of this.world.colliders) {
      col.disabledBySwitch = false;
      if (col.kind === 'destructible') {
        col.hp = col.maxHp;
        col.active = true;
        col.mesh.visible = true;
      } else if (col.kind === 'bridge') {
        col.active = false;
        col.mesh.visible = false;
      } else if (col.kind === 'laser') {
        col.active = true;
        col.mesh.visible = true;
      }
    }
    for (const sw of this.world.switches) {
      sw.activated = false;
      const m = sw.mesh.material as THREE.MeshStandardMaterial;
      m.color.setHex(0xffffff);
      m.emissive.setHex(0xff4422);
    }
    for (const en of this.world.enemies) {
      en.alive = this.race.mode!=='practice';
      en.alerted=false;
      en.hull.active=en.alive;
      en.hull.cx=en.def.x;en.hull.cy=en.def.y+en.hull.h/2;en.hull.cz=en.def.z;
      en.phase=0;en.hurtFlash=0;
      en.root.scale.setScalar(1);
      en.hp = en.maxHp;
      en.x = en.def.x;
      en.y = en.def.y;
      en.z = en.def.z;
      en.root.position.set(en.x, en.y, en.z);
      en.root.rotation.set(0, 0, 0);
      en.root.visible=en.alive;
      en.shadow.visible=en.alive;
      if (en.telegraph) en.telegraph.visible = false;
      if (en.hpBarGroup) en.hpBarGroup.visible = false;
      if (en.hpBarFill) {
        en.hpBarFill.scale.x = 1;
        en.hpBarFill.position.x = 0;
      }
      en.fireTimer = 0.8;
      en.burstLeft = 0;
      en.chargeTimer = 0;
      en.lungeTimer = 0;
    }
    // Reset Health & Ammo pickups (NoCode Fortuna spawns all extra packs!)
    const isNoCode = this.runnerId === 'nocode';
    for (const pk of this.world.pickups) {
      pk.active = !pk.def.fortuneOnly || isNoCode;
      pk.collected = false;
      pk.root.visible = pk.active;
    }
  }

  public pause(): void {
    if (this.screen !== 'playing') return;
    this.setZoom(false);
    this.screen = 'paused';
    this.radio.stop();
    this.audio.reset();
    this.audio.listen(0,0,0,0,0,this.currentZone,false);
    this.audio.playSfx('ui_menu_open',{volume:0.32});
    this.firingHeld = false;
    this.dragLooking = false;
    this.keys.clear();
    this.motion.clearInput();
    if (document.pointerLockElement === this.canvas) {
      document.exitPointerLock?.();
    }
    this.disableTouchControls();
    this.music.setPaused(true);
    this.ui.setScreen('paused');
    this.syncHandleState();
  }

  public resume(): void {
    if (this.screen !== 'paused' || this.contextLost) return;
    this.unlockAudioAndMusic();
    this.screen = 'playing';
    this.padSuppressed=this.gamepadButtons;
    (document.activeElement as HTMLElement)?.blur?.();
    this.timer.reset();
    this.music.setPaused(false);
    this.ui.setScreen('playing');
    this.ui.setPointerHintVisible(!this.pointerLocked);
    this.enableTouchControls();
    this.requestPointerLockSafe();
    this.syncHandleState();
  }

  private returnToMenu(): void {
    this.setZoom(false);
    this.screen = 'title';
    this.ghost.stop();
    this.refreshSelection();
    this.audio.listen(0,0,0,0,0,this.currentZone,false);
    this.radio.stop();
    this.audio.reset();
    this.audio.playSfx('ui_back',{volume:0.45});
    this.firingHeld = false;
    this.dragLooking = false;
    this.keys.clear();
    this.motion.clearInput();
    this.weapons.viewRoot.visible = false;
    if (document.pointerLockElement === this.canvas) {
      document.exitPointerLock?.();
    }
    this.disableTouchControls();
    this.music.setPaused(false);
    this.music.setTrack('menu');
    this.ui.setScreen('title');
    this.ui.setMenuView('home');
    this.syncHandleState();
  }

  private applyLookDelta(dx: number, dy: number, baseSens: number): void {
    const zoomScale = this.zoomed ? (CRISNOW_ZOOM_LEVELS[this.zoomLevel]?.sensScale ?? 0.42) : 1.0;
    const sens = baseSens * this.settings.mouseSensitivity * zoomScale;
    const ySign = this.settings.invertY ? -1 : 1;
    const dYaw = -dx * sens;
    const dPitch = -dy * sens * ySign;
    this.targetYaw += dYaw;
    this.targetPitch = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, this.targetPitch + dPitch));
    this.frameLookDX += dYaw;
    this.frameLookDY += dPitch;
  }

  private enableTouchControls(): void {
    const managed=setTouchControls({
      dpad: 'wasd',
      a: { label: 'SALTAR', key: 'Space' },
      b: { label: 'DISPARAR', key: 'KeyF' },
      x: { label: 'DESLIZAR', key: 'ShiftLeft' },
      y: { label: 'ARMA', key: 'KeyE' },
      look: (dx: number, dy: number) => {
        if (this.screen !== 'playing') return;
        this.applyLookDelta(dx, dy, 0.0052);
      },
    });
    if(!window.matchMedia('(pointer: coarse)').matches||managed)return;
    this.touch ??= new TouchInput({
      look:(x,y)=>this.applyLookDelta(x,y,0.0052),
      next:()=>this.switchWeapon(this.weapons.activeIndex+1),
      fire:()=>this.fireWeapon(),jump:()=>{this.race.started=true;this.motion.jump()},reload:()=>this.reload(),
      zoom:()=>{
        if(!this.zoomed){this.setZoomLevel(0);this.setZoom(true)}
        else if(this.zoomLevel<2)this.setZoomLevel(this.zoomLevel+1);
        else this.setZoom(false);
      },
    });
    this.touch.setActive(true,RUNNERS[this.runnerId].hasZoom);
  }

  private disableTouchControls(){
    setTouchControls(null);this.touch?.setActive(false);
    this.padAim=false;
  }

  private reload(){
    if(this.weapons.startReload())this.audio.playSfx(this.weapons.activeWeapon.id+'_reload',{volume:0.65});
  }

  public switchWeapon(idx: number): void {
    const prevIdx = this.weapons.activeIndex;
    this.weapons.switchTo(idx);
    if (this.weapons.activeIndex !== prevIdx && this.screen === 'playing') {
      const pitchByWeapon = [1.10, 0.86, 0.98, 0.78, 0.72];
      this.audio.playSfx('weapon_switch', {
        volume: 0.56,
        rate: pitchByWeapon[this.weapons.activeIndex] ?? 1.0,
        jitter: 0.03,
      });
    }
    this.syncHandleState();
  }

  public teleportToCheckpoint(index: number, playSfx = true): void {
    const clamped = Math.max(0, Math.min(LEVEL_PORTALS.length - 1, index));
    const p = LEVEL_PORTALS[clamped];
    this.checkpoint = clamped;
    const afterPortal = clamped>0 && clamped%3===0 && !p.isVictory;
    this.motion.reset(p.x,p.y,p.z - (afterPortal ? 2.05 : 0));
    this.stepTimer=0;
    this.fortuneCooldown=0;
    this.hurtInvuln=1.3;
    this.speedBurst=0;
    this.output.movement(0,false,0,0,true);
    const aheadX = trackCurveX(p.z - 12);
    const curveYaw = Math.atan2(-(aheadX - p.x), 12);
    this.yaw = curveYaw;
    this.pitch = -0.105;
    this.targetYaw = curveYaw;
    this.targetPitch = this.pitch;
    this.landingDipOffset = 0;
    this.currentEyeHeight = STAND_EYE;
    this.motion.grounded = true;
    this.motion.sliding = false;
    this.camera.position.set(this.motion.x, this.motion.y + this.currentEyeHeight, this.motion.z);
    this.camera.rotation.set(this.pitch, this.yaw, 0);
    this.camera.fov = this.baseFov();
    this.weapons.resetPose();
    this.fragments?.clear();
    this.camera.updateProjectionMatrix();
    this.setZoom(false);
    this.rocketReloadSfxTimer = 0;
    this.weapons.resetAmmo();
    if(this.inProjectileStep)this.purgeShots=true;
    else {this.weapons.clearProjectiles();this.purgeShots=false;}
    for(const en of this.world.enemies){
      if(!en.alive || Math.abs(en.def.z-p.z)>52)continue;
      en.chargeTimer=0;en.fireTimer=1.25;en.burstLeft=0;
      if(en.telegraph)en.telegraph.visible=false;
      en.x=en.def.x;en.y=en.def.y;en.z=en.def.z;en.root.position.set(en.x,en.y,en.z);
      en.hull.cx=en.x;en.hull.cy=en.y+en.hull.h/2;en.hull.cz=en.z;
    }
    this.hp = this.maxHp;

    const prevZone = this.currentZone;
    this.currentZone = p.targetZone;
    if (this.screen === 'playing' && prevZone !== this.currentZone) {
      this.music.setTrack(this.currentZone);
    }
    this.world.applyZoneAtmosphere(this.currentZone, 1, true);
    this.world.batches.cull(this.motion.z);
    this.world.skyDome.position.copy(this.camera.position);
    this.world.updateVisuals(this.worldTime,0,this.settings.quality!=='fast');
    this.ui.setZone(this.currentZone, this.checkpoint, LEVEL_PORTALS.length - 1, prevZone !== this.currentZone);
    this.ui.setHint(p.hint);
    if (playSfx) {
      this.audio.playSfx('portal', { volume: 0.7 });
      if (this.screen === 'playing') {
        this.radio.playPortalAlert(prevZone !== this.currentZone);
      }
      this.ui.flashScreen('rgba(34, 211, 238, 0.24)', 0.22);
    }
    this.syncHandleState();
  }

  private respawnAtCheckpoint(countDeath = true): void {
    if (countDeath) this.deaths++;
    this.audio.reset();
    this.audio.playSfx('recovery',{volume:0.65});
    if(countDeath)this.expression(this.hp<=0?'death':'fall',0.47);
    this.radio.resetCooldowns();
    this.ui.flashScreen('rgba(255, 50, 20, 0.28)', 0.24);
    this.teleportToCheckpoint(this.checkpoint, false);
  }

  private onFirstGesture = (event:Event): void => {
    this.usePad(false);
    if(this.audio.context?.state==='running')return;
    if(event.target instanceof Element && event.target.closest('#btn-start,#btn-worlds-play,#btn-runners-play')){
      this.audio.unlock();
      return;
    }
    this.unlockAudioAndMusic();
  };

  private bindEvents(): void {
    window.addEventListener('resize', this.onResize);
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.onResize());
      this.resizeObserver.observe(this.canvas);
    }
    window.addEventListener('pointerdown', this.onFirstGesture, { passive: true });
    window.addEventListener('keydown', this.onFirstGesture, { passive: true });
    window.addEventListener('blur', () => this.pause());
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden){
        this.pause();
        void this.audio.context?.suspend().catch(()=>{});
      }else if(this.audio.context)this.unlockAudioAndMusic();
    });
    this.canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.contextLost = true;
      this.pause();
      this.ui.graphicsUnavailable(true);
      this.releaseRenderTargets();
    });
    this.canvas.addEventListener('webglcontextrestored', () => {
      this.contextLost = false;
      this.lastViewport=undefined;
      this.composerFailed = false;
      this.renderer.shadowMap.needsUpdate = true;
      this.buildEnvironment();
      this.onResize();
      this.ui.graphicsUnavailable(false);
      this.timer.reset();
    });
    this.canvas.addEventListener('contextmenu', (e) => {
      e.preventDefault();
    });

    window.addEventListener('keydown', (e) => {
      if(e.repeat||this.contextLost)return;
      if (e.code === 'Escape' || e.code === 'KeyP') {
        if (this.screen === 'playing') this.pause();
        else if (this.screen === 'paused') this.resume();
        else if (this.screen === 'title' && e.code === 'Escape') {
          if (this.ui.isSettingsOpen()) this.ui.closeSettings();
          else if (this.ui.getMenuView() !== 'home') this.ui.setMenuView('home');
        }
        return;
      }
      if(this.screen!=='playing'){this.nav.keyboard(e);return;}

      if(['Space','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Tab'].includes(e.code))e.preventDefault();
      this.keys.add(e.code);
      const wepCount = this.weapons.loadout.length;
      if (e.code === 'Space') {
        this.race.started=true;this.motion.jump();
      } else if (e.code === 'Digit1') {
        this.switchWeapon(0);
      } else if (e.code === 'Digit2' && wepCount > 1) {
        this.switchWeapon(1);
      } else if (e.code === 'Digit3' && wepCount > 2) {
        this.switchWeapon(2);
      } else if (e.code === 'Digit4' && wepCount > 3) {
        this.switchWeapon(3);
      } else if (e.code === 'Digit5' && wepCount > 4) {
        this.switchWeapon(4);
      } else if (e.code === 'KeyE') {
        this.switchWeapon((this.weapons.activeIndex + 1) % wepCount);
      } else if (e.code === 'KeyQ') {
        this.switchWeapon((this.weapons.activeIndex + wepCount - 1) % wepCount);
      } else if (e.code === 'KeyZ') {
        if (RUNNERS[this.runnerId].hasZoom) {
          this.setZoom(!this.zoomed);
        }
      } else if (e.code === 'KeyR') {
        this.reload();
      } else if (e.code === 'KeyF') {
        this.fireWeapon();
      } else if(e.code==='KeyT'&&this.race.mode!=='campaign'){
        this.startGame(this.practiceOffset);
      } else if(e.code==='KeyM'){
        this.ui.setMuted(this.audio.toggleMute());
      }
    });

    window.addEventListener('keyup', (e) => this.keys.delete(e.code));

    window.addEventListener('wheel', (e) => {
      if (this.screen !== 'playing') return;
      if (Math.abs(e.deltaY) > 4) {
        if (this.zoomed && RUNNERS[this.runnerId].hasZoom) {
          const delta = e.deltaY < 0 ? 1 : -1;
          this.setZoomLevel(this.zoomLevel + delta);
        } else {
          this.switchWeapon(this.weapons.activeIndex + (e.deltaY > 0 ? 1 : -1));
        }
      }
    });

    document.addEventListener('pointerlockchange', () => {
      const nowLocked = document.pointerLockElement === this.canvas;
      if(nowLocked&&this.screen!=='playing'){
        document.exitPointerLock?.();this.pointerLocked=false;return;
      }
      if (nowLocked && !this.pointerLocked) {
        this.pointerLockIgnoreCount = 2;
      }
      const lost=this.pointerLocked&&!nowLocked;
      this.pointerLocked = nowLocked;
      if(lost&&this.screen==='playing')this.pause();
      this.dragLooking = false;
      this.ui.setPointerHintVisible(this.screen === 'playing' && !this.pointerLocked);
    });

    this.canvas.addEventListener('mousedown', (e) => {
      if (this.screen !== 'playing') return;
      this.unlockAudioAndMusic();
      if (!this.pointerLocked) {
        this.requestPointerLockSafe();
        this.dragLooking = true;
        this.lastPointerX = e.clientX;
        this.lastPointerY = e.clientY;
      }
      if (e.button === 0) {
        this.firingHeld = true;
        this.fireWeapon();
      } else if (e.button === 2 && RUNNERS[this.runnerId].hasZoom) {
        this.setZoom(true);
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) this.firingHeld = false;
      if (e.button === 2 && this.zoomed) this.setZoom(false);
      this.dragLooking = false;
    });

    window.addEventListener('mousemove', (e) => {
      if (this.screen !== 'playing') return;
      if (this.pointerLocked) {
        if (this.pointerLockIgnoreCount > 0) {
          this.pointerLockIgnoreCount--;
          return;
        }
        const dx = e.movementX || 0;
        const dy = e.movementY || 0;
        if (Math.hypot(dx, dy) > 360) return;
        const clampedX = Math.max(-140, Math.min(140, dx));
        const clampedY = Math.max(-140, Math.min(140, dy));
        this.applyLookDelta(clampedX, clampedY, 0.0020);
      } else if (this.dragLooking) {
        const dx = e.clientX - this.lastPointerX;
        const dy = e.clientY - this.lastPointerY;
        this.lastPointerX = e.clientX;
        this.lastPointerY = e.clientY;
        if (Math.hypot(dx, dy) > 220) return;
        this.applyLookDelta(dx, dy, 0.0036);
      }
    });
  }

  private requestPointerLockSafe(): void {
    if (this.pointerLocked||this.padMode||window.matchMedia('(pointer: coarse)').matches) return;
    try {
      const lock=this.canvas.requestPointerLock?.();
      void lock?.catch(() => this.ui.setPointerHintVisible(this.screen==='playing' && !this.pointerLocked));
    } catch {
      // Headless or sandboxed iframes may reject pointer lock silently
    }
  }

  private baseFov():number {
    const vertical=this.settings.fov;
    if(this.camera.aspect>=0.8)return vertical;
    // On a tall display preserve peripheral space for lateral jumps.
    return Math.min(106,THREE.MathUtils.radToDeg(2*Math.atan(
      Math.tan(THREE.MathUtils.degToRad(vertical/2))*Math.min(1.51,0.8/this.camera.aspect)
    )));
  }

  private lastViewport?: { w:number; h:number; ratio:number };
  private onResize = (): void => {
    const { w, h } = this.getViewportSize();
    this.camera.aspect = w / h;
    if(!this.zoomed)this.camera.fov=this.baseFov();
    this.weapons?.setAspect(this.camera.aspect);
    this.camera.updateProjectionMatrix();
    const dpr=Math.min(window.devicePixelRatio || 1,this.settings.quality==="high"?1.5:1.15);
    const maxPixels=this.settings.quality==="high"?4200000:2150000;
    const ratio=Math.min(dpr,Math.sqrt(maxPixels/(w*h)))*this.resolution;
    const last=this.lastViewport;
    if(last && w===last.w && h===last.h && ratio===last.ratio)return;
    this.lastViewport={w,h,ratio};
    this.renderer.setDrawingBufferSize(w,h,ratio);
    if(!last || ratio!==last.ratio)this.composer.setPixelRatio(ratio);
    if(!last || w!==last.w || h!==last.h)this.composer.setSize(w,h);
  };

  private adaptResolution(dt:number) {
    if(this.settings.quality!=="auto"||dt<=0||this.elapsed<1.5)return;
    this.sampleTime+=dt;this.sampleCount++;
    if(this.sampleTime<2.5)return;
    const fps=this.sampleCount/this.sampleTime;
    this.sampleTime=this.sampleCount=0;
    const next=fps<46?Math.max(0.68,this.resolution-0.1):fps>57?Math.min(1,this.resolution+0.05):this.resolution;
    if(next!==this.resolution){this.resolution=next;this.onResize();}
  }

  private loop = (now: number): void => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.loop);
    this.timer.update(now);
    if(this.contextLost || document.hidden)return;
    const dt = Math.min(0.1, Math.max(0, this.timer.getDelta()));
    this.pollHardwareGamepad(dt);
    if(this.screen!=='playing') return;
    this.advance(dt);
    this.adaptResolution(dt);
    this.render();
  };

  private advance(seconds: number): void {
    if (this.screen !== 'playing' || !Number.isFinite(seconds) || seconds <= 0) return;
    this.accumulator += seconds;
    let steps = 0;
    while (this.accumulator >= STEP-1e-9 && this.screen === 'playing') {
      this.accumulator -= STEP;
      this.stepSimulation(STEP);
      steps++;
    }
    if (!steps || this.screen !== 'playing') return;
    const dt = STEP*steps;
    this.world.applyZoneAtmosphere(this.currentZone, dt);
    this.world.updateVisuals(this.worldTime,dt,this.settings.quality!=='fast'&&this.resolution>0.72);
    this.fragments?.update(dt);
    this.ghost.update(this.elapsed,this.camera.position,this.settings.ghost);
    this.guidance.update(this.camera,this.checkpoint,-this.motion.z,this.settings.guides,this.zoomed,this.coarse,this.padMode);
    const horizSpeed = Math.hypot(this.motion.vx, this.motion.vz);
    this.audio.listen(this.motion.x,this.motion.y+this.currentEyeHeight,this.motion.z,this.yaw,horizSpeed,this.currentZone);
    const heat = Math.min(1, this.combatHeat);
    const speed = THREE.MathUtils.clamp((horizSpeed-8)/12,0,1);
    this.music.setIntensity(Math.min(1,0.43+speed*0.28+heat*0.29),dt);
    this.world.dirLight.position.set(this.motion.x + 20, this.motion.y + 38, this.motion.z + 16);
    this.world.dirLight.target.position.set(this.motion.x, this.motion.y, this.motion.z);
    this.ui.updateProgress(this.race,this.checkpoint,-this.motion.z,this.kills,this.deaths);
    this.output.movement(horizSpeed,this.motion.sliding,this.speedBurst,dt,this.settings.reducedMotion||this.zoomed);
    this.ui.updateHUD(
      dt, this.runnerId, this.hp, this.maxHp, this.elapsed, horizSpeed,
      this.weapons.activeIndex, this.weapons.ammoStates, this.fortuneCooldown,
      this.zoomed, this.zoomLevel
    );
    this.syncHandleState();
  }

  private stepSimulation(dt: number): void {
    if(!this.race.started){
      const pad=this.gamepad;
      this.race.started=START_KEYS.some(code=>this.keys.has(code)) || this.firingHeld ||
        !!(this.touch?.forward||this.touch?.right||this.touch?.jump||this.touch?.crouch)||
        !!(pad&&(Math.abs(pad.axes[0])>0.17||Math.abs(pad.axes[1])>0.17||this.padHeld(0)||this.padHeld(1)||this.padHeld(7)));
      if(!this.race.started){
        this.yaw=this.targetYaw;this.pitch=this.targetPitch;
        this.camera.rotation.set(this.pitch,this.yaw,0);
        const fov=this.zoomed?(CRISNOW_ZOOM_LEVELS[this.zoomLevel]?.fov??38):this.baseFov();
        if(this.camera.fov!==fov){this.camera.fov=fov;this.camera.updateProjectionMatrix()}
        this.frameLookDX=this.frameLookDY=0;
        return;
      }
    }
    this.worldTime += dt;
    this.elapsed += dt;
    if(this.purgeShots){this.weapons.clearProjectiles();this.purgeShots=false;}
    this.combatHeat = Math.max(0, this.combatHeat - dt * 0.28);
    if (this.hurtInvuln > 0) this.hurtInvuln -= dt;
    if (this.fortuneCooldown > 0) this.fortuneCooldown -= dt;
    if (this.critNoticeCooldown > 0) this.critNoticeCooldown -= dt;
    if (this.speedBurst > 0) this.speedBurst = Math.max(0, this.speedBurst - dt * 1.9);

    // Tight exponential camera look smoothing
    const lookAlpha = 1 - Math.exp(-44 * dt);
    this.yaw += (this.targetYaw - this.yaw) * lookAlpha;
    this.pitch += (this.targetPitch - this.pitch) * lookAlpha;

    this.updateDynamicColliders(dt);
    this.updatePlayerMovement(dt);
    this.camera.rotation.set(this.pitch, this.yaw, this.motion.sliding && !this.settings.reducedMotion ? -0.035 : 0);

    if (this.firingHeld||this.keys.has('KeyF')||this.padHeld(7)||this.touch?.fire) {
      this.fireWeapon();
    }

    if(this.chainRunning&&this.elapsed-this.lastChain>0.16){
      this.chainRunning=false;
      this.audio.playSfx('chaingun_spin_down',{volume:0.34});
    }
    this.inProjectileStep=true;
    this.updateProjectiles(dt);
    this.inProjectileStep=false;
    this.updateEnemies(dt);
    this.checkPickups();
    this.race.sample(this.elapsed,this.motion,this.yaw);
    this.checkPortalsAndHazards();

    const horizSpeed = Math.hypot(this.motion.vx, this.motion.vz);
    const { reloadFinished } = this.weapons.updateViewmodel(
      dt,
      horizSpeed,
      this.motion.grounded,
      this.motion.sliding,
      this.frameLookDX,
      this.frameLookDY,
      this.zoomed,
      this.settings.reducedMotion
    );
    this.frameLookDX = 0;
    this.frameLookDY = 0;

    if (reloadFinished) {
      this.audio.playSfx('weapon_ready', { volume: 0.44, rate: 1.04 });
    }

    // Distinct mechanical rocket-loading/chambering sound after rocket launch
    if (this.rocketReloadSfxTimer > 0) {
      this.rocketReloadSfxTimer -= dt;
      if (this.rocketReloadSfxTimer <= 0) {
        this.rocketReloadSfxTimer = 0;
        this.audio.playSfx('rocket_reload', { volume: 0.68 });
      }
    }

    // Mechanical chamber-lock click when heavy weapons finish cycling
    for (let i = 0; i < this.weapons.cooldowns.length; i++) {
      if ((this.prevCooldowns[i] ?? 0) > 0 && this.weapons.cooldowns[i] <= 0 && i === this.weapons.activeIndex) {
        const wId = this.weapons.loadout[i];
        if (wId === 'rocket' || wId === 'grenade' || wId === 'railgun') {
          this.audio.playSfx('weapon_ready', { volume: 0.34, rate: wId === 'rocket' ? 0.90 : 1.02 });
        }
      }
      this.prevCooldowns[i] = this.weapons.cooldowns[i];
    }

    // Smooth eye height + weighted landing camera dip recovery
    const targetEye = this.motion.sliding ? SLIDE_EYE : STAND_EYE;
    this.currentEyeHeight += (targetEye - this.currentEyeHeight) * Math.min(1, dt * 16);
    this.landingDipOffset += (0 - this.landingDipOffset) * Math.min(1, dt * 11);

    this.camera.position.set(this.motion.x, this.motion.y + this.currentEyeHeight + this.landingDipOffset, this.motion.z);
    this.camera.rotation.set(this.pitch, this.yaw, this.motion.sliding && !this.settings.reducedMotion ? -0.035 : 0);

    // Smooth 3-distance Zoom FOV for Crisnow or exhilarating dynamic speed FOV
    const baseTargetFov = this.baseFov() + (this.settings.reducedMotion ? 0 : Math.min(12, Math.max(0,horizSpeed-10.5)*0.9)+(this.motion.sliding ? 3 : 0)+this.speedBurst*3);
    const zoomFov = CRISNOW_ZOOM_LEVELS[this.zoomLevel]?.fov ?? 38;
    const targetFov = this.zoomed ? zoomFov : baseTargetFov;
    if (Math.abs(this.camera.fov - targetFov) > 0.08) {
      this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * (this.zoomed ? 16 : 11));
      this.camera.updateProjectionMatrix();
    }

  }

  private pollHardwareGamepad(dt: number): void {
    let pads:(Gamepad|null)[]|undefined;
    try{pads=navigator.getGamepads?.()}catch{return}
    const pad=this.gamepad=pads?.find(p=>!!p&&p.connected&&p.mapping==='standard')??null;
    if (!pad) {
      if(this.padAim){this.setZoom(false);this.padAim=false}
      if(this.padMode){
        this.usePad(false);
        if(this.screen==='playing')this.pause();
      }
      this.gamepadButtons=this.padSuppressed=0;return;
    }
    let mask=0;
    for(let i=0;i<pad.buttons.length&&i<30;i++)if(pad.buttons[i].pressed)mask|=1<<i;
    const pressed=mask&~this.gamepadButtons;
    this.gamepadButtons=mask;
    this.padSuppressed&=mask;
    if(pressed||pad.axes.some(v=>Math.abs(v)>.24))this.usePad(true);
    if((pressed&(1<<9))&&(this.screen==='playing'||this.screen==='paused')){
      if(this.screen==='playing')this.pause();else this.resume();
      return;
    }
    if(this.screen!=='playing'){
      this.nav.gamepad(pad,pressed,dt,()=>{
        if(this.screen==='paused')this.resume();
        else if(this.screen==='gameover')this.returnToMenu();
        else if(this.ui.isSettingsOpen())this.ui.closeSettings();
        else if(this.ui.getMenuView()!=='home')this.ui.setMenuView('home');
      });
      return;
    }
    const axis=(v=0)=>Math.abs(v)>0.14?Math.sign(v)*Math.pow((Math.abs(v)-0.14)/0.86,1.36):0;
    const rx=axis(pad.axes[2]),ry=axis(pad.axes[3]);
    if(rx||ry||pressed)this.ui.setPointerHintVisible(false);
    if(rx||ry)this.applyLookDelta(rx*280*dt,ry*218*dt,0.011);
    if(pressed&1)this.motion.jump();
    if(pressed&(1<<2))this.reload();
    if(pressed&(1<<4))this.switchWeapon(this.weapons.activeIndex-1);
    if(pressed&(1<<5))this.switchWeapon(this.weapons.activeIndex+1);
    if(RUNNERS[this.runnerId].hasZoom){
      const trigger=this.padHeld(6);
      if(trigger!==this.padAim)this.setZoom(trigger);
      this.padAim=trigger;
      if(this.zoomed&&pressed&(1<<3))this.setZoomLevel((this.zoomLevel+1)%3);
    }
  }

  private updateDynamicColliders(dt: number): void {
    for (const col of this.world.colliders) {
      if (!col.moveAxis && !col.pulsePeriod) continue;
      const powered=col.active;
      const velocity=col.vx;
      advanceBody(col,this.worldTime,dt);
      if(dt>0 && Math.abs(col.cz-this.motion.z)<21){
        if(col.kind==="crusher"&&velocity*col.vx<0)this.audio.at("press",col.cx,col.cy,col.cz,0.8,{jitter:0.053});
        if(col.pulsePeriod && !col.disabledBySwitch){
          const left=col.pulsePeriod-(this.worldTime+(col.pulsePhase??0))%col.pulsePeriod;
          if(left<=0.6&&left+dt>0.6)this.audio.at("pulse_warn",col.cx,col.cy,col.cz,0.63);
          if(powered!==col.active)this.audio.at("gate",col.cx,col.cy,col.cz,0.66,{rate:col.active?1.1:0.78});
        }
      }
      col.mesh.position.set(col.cx,col.cy,col.cz);
      col.mesh.visible = col.active;
    }
  }

  private updatePlayerMovement(dt: number): void {
    const cfg = RUNNERS[this.runnerId];
    const key = (code: string, alt: string) => Number(this.keys.has(code) || this.keys.has(alt));
    const pad = this.gamepad;
    const axis = (n: number) => {
      const value=pad?.axes[n] ?? 0;
      return Math.abs(value)>0.17 ? Math.sign(value)*(Math.abs(value)-0.17)/0.83 : 0;
    };
    this.motion.step(dt,cfg,{
      forward:key('KeyW','ArrowUp') - key('KeyS','ArrowDown') - axis(1) + (this.touch?.forward??0),
      right:key('KeyD','ArrowRight') - key('KeyA','ArrowLeft') + axis(0) + (this.touch?.right??0),
      yaw:this.yaw,
      crouch:!!key('ShiftLeft','ShiftRight') || this.keys.has('KeyC') || this.padHeld(1) || !!this.touch?.crouch,
      jumpHeld:this.keys.has('Space') || this.padHeld(0) || !!this.touch?.jump
    }, this.collisionGrid.at(this.motion.z), LEVEL_JUMP_PADS);
    this.currentEyeHeight=this.motion.eyeLimit(this.currentEyeHeight);
    const e=this.motion.events;
    if (e.hazard) this.damagePlayer(e.hazard.kind==='crusher'?24:20,this.enemyFrom.set(e.hazard.cx,e.hazard.cy,e.hazard.cz));
    if(e.bump>7.8&&this.elapsed>=this.bumpGate){
      this.bumpGate=this.elapsed+0.55;
      this.audio.playSfx('hit_armor',{volume:0.27,rate:0.74});
    }
    if (e.slide) {
      this.speedBurst = Math.max(this.speedBurst,0.72);
      this.audio.playSfx(this.runnerId+'_slide',{volume:0.57,jitter:0.04});
    }
    if (e.jump) {
      this.audio.playSfx(this.runnerId+'_takeoff',{volume:0.49,jitter:0.045});
      if(e.dash){this.audio.playSfx('dash',{volume:0.59});this.expression('dash',0.36,4.5);}
      else if(this.elapsed>2.5)this.expression('effort',0.3,7.4);
      if (e.dash) {
        this.speedBurst=1;
        this.ui.flashScreen('rgba(34,211,238,0.14)',0.14);
        this.ui.pulseAbilityPlate(0.45);
      }
    }
    if (e.pad) {
      this.speedBurst = Math.max(this.speedBurst,0.85);
      this.audio.playSfx('launch',{volume:0.85,jitter:0.032});
      this.ui.flashScreen('rgba(34,211,238,0.16)',0.16);
    }
    if (e.landing>0) {
      this.landingDipOffset=this.settings.reducedMotion?0:-cfg.landingDip*e.landing;
      this.weapons.triggerLanding(e.landing*(cfg.landingDip/0.14));
      this.playRunnerFootstep(true,e.landing);
      this.stepTimer=0.16;
    }
    const speed=Math.hypot(this.motion.vx,this.motion.vz);
    if (this.motion.grounded && !this.motion.sliding && speed>2.2) {
      this.stepTimer-=dt;
      if (this.stepTimer<=0) {
        this.playRunnerFootstep(false,1);
        this.stepTimer=cfg.stepInterval*THREE.MathUtils.clamp(cfg.moveSpeed/speed,0.72,1.25);
      }
    } else this.stepTimer=Math.min(this.stepTimer,0.08);
  }

  public fireWeapon(): void {
    if(this.screen!=='playing')return;
    this.race.started=true;
    if(!this.weapons.canFire()){
      if(this.weapons.hasNoAmmo())this.audio.playSfx('dry',{volume:0.49,minGapMs:385});
      return;
    }
    const runner = RUNNERS[this.runnerId];
    const { startedReload, weaponId } = this.weapons.triggerFire(runner.cooldownMult, runner.recoilMult);
    this.combatHeat = Math.min(1, this.combatHeat + 0.24);

    const origin = new THREE.Vector3(this.motion.x, this.motion.y + this.currentEyeHeight - 0.08, this.motion.z);
    const dir = new THREE.Vector3(0, 0, -1).applyEuler(this.camera.rotation).normalize();
    const muzzleHit = this.raycastWorld(origin, dir, 0.72, 0.04);
    const muzzleDist = muzzleHit ? Math.max(0.05, muzzleHit.dist - 0.05) : 0.72;
    const muzzleWorld = origin.clone().addScaledVector(dir, muzzleDist);

    if (weaponId === 'blaster') {
      this.weapons.spawnBlasterBolt(muzzleWorld, dir, runner.damageMult);
      this.audio.playSfx('blaster', { volume: 0.62, jitter: 0.05 });
      if (startedReload) this.audio.playSfx('blaster_reload', { volume: 0.65 });
    } else if (weaponId === 'shotgun') {
      const camRight = new THREE.Vector3(1, 0, 0).applyEuler(this.camera.rotation).normalize();
      const camUp = new THREE.Vector3(0, 1, 0).applyEuler(this.camera.rotation).normalize();
      const visualOrigin = origin
        .clone()
        .addScaledVector(dir, 0.92)
        .addScaledVector(camRight, 0.23)
        .addScaledVector(camUp, -0.15);
      this.weapons.spawnShotgunBlast(muzzleWorld, dir, runner.damageMult, visualOrigin);
      this.weapons.spawnShotgunShell(this.camera, this.motion.y, new THREE.Vector3(this.motion.vx, this.motion.vy, this.motion.vz));
      this.audio.playSfx('shotgun', { volume: 0.78, jitter: 0.04 });
      if (startedReload) this.audio.playSfx('shotgun_reload', { volume: 0.61,delay:0.25 });
      this.audio.playSfx('shotgun_shell_drop',{volume:0.32,pan:0.56,delay:0.31,jitter:0.07});
    } else if (weaponId === 'rocket') {
      this.weapons.spawnRocket(muzzleWorld, dir, runner.damageMult);
      this.audio.playSfx('rocket_fire', { volume: 0.78 });
      this.rocketReloadSfxTimer = 0.48;
    } else if (weaponId === 'railgun') {
      this.fireRailgun(origin, dir, runner.damageMult);
      this.audio.playSfx('railgun', { volume: 0.80 });
      if (startedReload) this.audio.playSfx('railgun_reload', { volume: 0.53,delay:0.26 });
    } else if (weaponId === 'grenade') {
      this.weapons.spawnGrenade(muzzleWorld, dir, runner.damageMult);
      this.audio.playSfx('grenade_fire', { volume: 0.76, jitter: 0.04 });
      if (startedReload) this.audio.playSfx('grenade_reload', { volume: 0.58,delay:0.3 });
    } else if (weaponId === 'chaingun') {
      this.weapons.spawnChaingunRound(muzzleWorld, dir, runner.damageMult);
      this.weapons.spawnChaingunShell(this.camera, this.motion.y, new THREE.Vector3(this.motion.vx, this.motion.vy, this.motion.vz));
      this.audio.playSfx('chaingun', { volume: 0.54, jitter: 0.06, minGapMs: 55 });
      if (startedReload) this.audio.playSfx('chaingun_reload', { volume: 0.57,delay:0.23 });
      this.audio.playSfx('chaingun_shell_drop',{volume:0.19,pan:0.48,delay:0.22,minGapMs:215,jitter:0.1});
      if(!this.chainRunning)this.audio.playSfx('chaingun_spin_up',{volume:0.28});
      this.chainRunning=true;this.lastChain=this.elapsed;
    }

    // NoCode Fortune: lucky chance on shot to auto-unlock a nearby target switch!
    if (runner.luckChance > 0 && this.fortuneCooldown <= 0 && Math.random() < runner.luckChance * 0.45) {
      this.tryTriggerNoCodeFortune('shot');
    }
  }

  private tryTriggerNoCodeFortune(source: 'shot' | 'kill' | 'hurt'): boolean {
    const runner = RUNNERS[this.runnerId];
    if (runner.luckChance <= 0) return false;

    if (source === 'hurt') {
      if (Math.random() < runner.luckChance) {
        this.hurtInvuln = 0.65;
        this.audio.playSfx('switch', { volume: 0.7, rate: 1.4 });
        this.ui.flashScreen('rgba(192, 132, 252, 0.28)', 0.22);
        this.ui.showAbilityNotice('¡FORTUNA! DAÑO ANULADO', '✦', '#c084fc', 1.8);
        return true;
      }
      return false;
    }

    // Check for an unactivated switch within 44m to auto-unlock
    for (const sw of this.world.switches) {
      if (sw.activated) continue;
      const d = Math.hypot(sw.def.x - this.motion.x, sw.def.y - this.motion.y, sw.def.z - this.motion.z);
      if (d < 44) {
        this.fortuneCooldown = 4.0;
        this.activateSwitch(sw, true);
        return true;
      }
    }

    // On kill: lucky health + ammo supply drop!
    if (source === 'kill') {
      this.fortuneCooldown = 3.2;
      this.hp = Math.min(this.maxHp, this.hp + 20);
      this.weapons.refillAmmo(0.35);
      this.audio.playSfx('pickup', { volume: 0.65, rate: 1.15 });
      this.ui.flashScreen('rgba(251, 191, 36, 0.20)', 0.18);
      this.ui.showAbilityNotice('¡FORTUNA! +20 SALUD Y MUNICIÓN', '✦', '#fbbf24', 1.7);
      return true;
    }

    // A random speed change can ruin a timed jump. Fortune supplies armor and rounds instead.
    if (Math.random() < 0.45) {
      this.fortuneCooldown = 3.5;
      this.hp = Math.min(this.maxHp, this.hp+10);
      this.weapons.refillAmmo(0.18);
      this.audio.playSfx('pickup', { volume: 0.5, rate: 1.32 });
      this.ui.showAbilityNotice('FORTUNA · SUMINISTROS', '✦', '#fbbf24', 1.4);
      return true;
    }
    return false;
  }

  private footPhase=0;
  private vocalGate=0;
  private lastChain=-1;
  private chainRunning=false;
  private bumpGate=0;

  private expression(key:'dash'|'hurt'|'critical'|'death'|'fall'|'effort',gain:number,interval=2) {
    if(this.elapsed<this.vocalGate && key!=='fall' && key!=='death')return;
    this.vocalGate=this.elapsed+interval;
    this.audio.playSfx(this.runnerId+'_'+key,{volume:gain,voice:true,minGapMs:500});
  }

  private playRunnerFootstep(isLanding: boolean, impact: number): void {
    const variant=(this.footPhase++%2);
    const lane=variant===0?-0.14:0.14;
    const heavy=this.runnerId==='wuschelkopf';
    const volume = isLanding ? 0.4+impact*0.31 : heavy?0.39:0.30;
    const key=this.runnerId+(isLanding?'_land':'_step'+variant);
    this.audio.playSfx(key,{volume,pan:isLanding?0:lane,jitter:0.05});
    if(this.motion.support?.kind==='bridge')this.audio.playSfx('ui_notification',{volume:0.2,rate:1.54,jitter:0.12});
  }

  private bindMenuSounds(){
    document.addEventListener('pointerover',event=>{
      if(this.screen==='playing'||!this.audio.context||event.pointerType==='touch')return;
      const button=(event.target as Element)?.closest('button:not(:disabled)');
      if(!button||button.contains(event.relatedTarget as Node|null))return;
      this.audio.playSfx('ui_hover',{volume:0.18,minGapMs:100,jitter:0.025});
    });
    document.addEventListener('click',event=>{
      const button=(event.target as Element)?.closest('button:not(:disabled)');
      if(!button||!this.handle||(!event.isTrusted&&this.screen!=='paused'&&button.classList.contains('cfg-tab')))return;
      const id=button.id;
      if(['btn-start','btn-worlds-play','btn-runners-play','btn-play-again','btn-menu','btn-continue-route'].includes(id))return;
      this.unlockAudioAndMusic();
      const clip=button.hasAttribute('data-runner')?'ui_character_confirm':
        button.hasAttribute('data-zone')?'ui_select':id.includes('back')?'ui_back':
        id.includes('open')?'ui_menu_open':id.includes('close')||id==='btn-resume'?'ui_menu_close':'ui_click';
      this.audio.playSfx(clip,{volume:0.38,jitter:0.035});
    },true);
    document.addEventListener('input',event=>{
      if((event.target as HTMLInputElement)?.type==='range')
        this.audio.playSfx('ui_slider_tick',{volume:0.21,minGapMs:95});
    });
  }

  private raycastWorld(
    origin: THREE.Vector3,
    dir: THREE.Vector3,
    maxDist: number,
    pad = 0
  ): {
    dist: number;
    point: THREE.Vector3;
    normal: THREE.Vector3;
    surface?: RuntimeCollider;
  } | null {
    let bestDist = maxDist;
    let bestPoint: THREE.Vector3 | null = null;
    let bestNormal: THREE.Vector3 | null = null;
    let surface: RuntimeCollider | undefined;

    for (const col of this.world.colliders) {
      if (!col.active || col.kind === 'laser') continue;
      if (Math.abs(origin.z-col.cz)>col.d*0.5+pad+Math.abs(dir.z)*bestDist ||
          Math.abs(origin.x-col.cx)>col.w*0.5+pad+Math.abs(dir.x)*bestDist ||
          Math.abs(origin.y-col.cy)>col.h*0.5+pad+Math.abs(dir.y)*bestDist) continue;
      const hit = rayIntersectBox(origin, dir, bestDist, col.cx, col.cy, col.cz, col.w, col.h, col.d, 0, 0, pad);
      if (hit && hit.dist <= bestDist) {
        bestDist = hit.dist;
        bestPoint = hit.point;
        bestNormal = hit.normal;
        surface = col;
      }
    }

    for (const sc of this.world.scenicColliders) {
      if (sc.shape==='capsule' && (Math.abs(origin.z-(sc.az+sc.bz)*0.5)>Math.abs(sc.az-sc.bz)*0.5+sc.radius+pad+Math.abs(dir.z)*bestDist ||
        Math.abs(origin.x-(sc.ax+sc.bx)*0.5)>Math.abs(sc.ax-sc.bx)*0.5+sc.radius+pad+Math.abs(dir.x)*bestDist)) continue;
      const hit = rayIntersectScenic(origin, dir, bestDist, sc, pad);
      if (hit && hit.dist <= bestDist) {
        bestDist = hit.dist;
        bestPoint = hit.point;
        bestNormal = hit.normal;
        surface = undefined;
      }
    }

    if (!bestPoint || !bestNormal) return null;
    return {
      dist: bestDist,
      point: bestPoint,
      normal: bestNormal,
      surface,
    };
  }

  private fireRailgun(origin: THREE.Vector3, dir: THREE.Vector3, damageMult: number): void {
    const maxDist = 145;
    const dmg = Math.round(WEAPONS_BY_ID.railgun.damage * damageMult);

    const worldHit = this.raycastWorld(origin, dir, maxDist, 0);
    const endDist = worldHit ? worldHit.dist : maxDist;
    if (worldHit?.surface?.kind==='destructible') {
      this.damageDestructible(worldHit.surface, dmg);
    }

    for (const sw of this.world.switches) {
      if (sw.activated) continue;
      const d = rayIntersectSphere(origin, dir, sw.def.x, sw.def.y, sw.def.z, sw.def.radius + 0.15);
      if (d !== null && d <= endDist) {
        this.activateSwitch(sw);
      }
    }

    for (const en of this.world.enemies) {
      if (!en.alive) continue;
      const hitRad=en.hull.w*0.5+0.22;
      const d=rayIntersectCapsule(origin, dir,endDist,en.x,en.hull.cy-en.hull.h*0.22,en.z,en.x,en.hull.cy+en.hull.h*0.22,en.z,hitRad)?.dist??null;
      if (d !== null && d <= endDist) {
        this.damageEnemy(en, dmg);
      }
    }

    const camRight = new THREE.Vector3(1, 0, 0).applyEuler(this.camera.rotation).normalize();
    const camUp = new THREE.Vector3(0, 1, 0).applyEuler(this.camera.rotation).normalize();
    const startVisual = origin
      .clone()
      .addScaledVector(dir, 0.98)
      .addScaledVector(camRight, this.zoomed ? 0.04 : 0.24)
      .addScaledVector(camUp, this.zoomed ? -0.06 : -0.14);
    const endPoint = worldHit ? worldHit.point.clone() : origin.clone().addScaledVector(dir, endDist);
    this.weapons.spawnRailBeam(startVisual, endPoint, 0x38bdf8);

    if (worldHit) {
      this.audio.at('railgun_impact_metal',worldHit.point.x,worldHit.point.y,worldHit.point.z,0.69);
      this.decals.spawn(worldHit.point, worldHit.normal, 'rail',undefined,worldHit.surface);
      this.weapons.spawnStructureImpact(worldHit.point, worldHit.normal, 0x38bdf8, 1.15);
    }
  }

  private inProjectileStep=false;
  private updateProjectiles(dt: number): void {
    const projs = this.weapons.projectiles;
    const stepDir = new THREE.Vector3();
    for (let i = projs.length - 1; i >= 0; i--) {
      if(this.purgeShots)break;
      const p = projs[i];
      p.life -= dt;
      if (p.life <= 0) {
        if (p.kind === 'grenade') {
          this.detonateExplosive(p.pos, 6.2, p.damage, false);
          this.stampNearestSurfaceScorch(p.pos);
        }
        this.scene.remove(p.mesh);
        projs.splice(i, 1);
        continue;
      }

      if (p.gravity) {
        p.vel.y -= p.gravity * dt;
      }

      const prevPos = p.pos.clone();
      p.pos.addScaledVector(p.vel, dt);
      p.mesh.position.copy(p.pos);

      if (p.kind === 'grenade') {
        p.mesh.rotation.x += dt * 9.5;
        p.mesh.rotation.z += dt * 6.0;
        p.trailTimer = (p.trailTimer ?? 0) - dt;
        if (p.trailTimer <= 0) {
          p.trailTimer = 0.045;
          this.weapons.spawnMissileTrail(p.pos, 0xf59e0b);
        }
      } else if (p.kind === 'rocket') {
        p.trailTimer = (p.trailTimer ?? 0) - dt;
        if (p.trailTimer <= 0) {
          p.trailTimer = 0.028;
          this.weapons.spawnMissileTrail(p.pos, 0xe67e22);
        }
      } else if (p.kind === 'enemy_bolt') {
        p.mesh.rotation.y += dt * 4.4;
        p.mesh.rotation.x += dt * 2.9;
      }

      const segLen = stepDir.subVectors(p.pos, prevPos).length();
      if (segLen > 1e-6) {
        stepDir.divideScalar(segLen);
      } else {
        stepDir.set(0, 0, -1);
      }

      const projPad = p.kind === 'grenade' ? 0.10 : p.kind === 'rocket' ? 0.06 : 0.02;
      const worldHit = this.raycastWorld(prevPos, stepDir, segLen, projPad);
      const maxEntityDist = worldHit ? worldHit.dist : segLen;

      let hit = false;

      if (p.kind === 'enemy_bolt') {
        const playerHit=this.hitsPlayer(prevPos,stepDir,maxEntityDist);
        if (playerHit) {
          this.damagePlayer(p.damage,prevPos);
          hit = true;
        }
      } else {
        let bestSwitch: (typeof this.world.switches)[number] | null = null;
        let bestSwitchDist = maxEntityDist;
        for (const sw of this.world.switches) {
          if (sw.activated) continue;
          const d = rayIntersectSphere(prevPos, stepDir, sw.def.x, sw.def.y, sw.def.z, sw.def.radius + 0.15);
          if (d !== null && d <= bestSwitchDist) {
            bestSwitchDist = d;
            bestSwitch = sw;
          }
        }
        if (bestSwitch) {
          const hitPos = prevPos.clone().addScaledVector(stepDir, bestSwitchDist);
          this.activateSwitch(bestSwitch);
          this.weapons.spawnImpactBurst(hitPos, 0x22ff88, 1.1);
          hit = true;
        }

        if (!hit) {
          let bestEnemy: (typeof this.world.enemies)[number] | null = null;
          let bestEnemyDist = maxEntityDist;
          for (const en of this.world.enemies) {
            if (!en.alive) continue;
            const hitRad=en.hull.w*0.5+0.22;
            const d=rayIntersectCapsule(prevPos, stepDir,bestEnemyDist,en.x,en.hull.cy-en.hull.h*0.22,en.z,en.x,en.hull.cy+en.hull.h*0.22,en.z,hitRad)?.dist??null;
            if (d !== null && d <= bestEnemyDist) {
              bestEnemyDist = d;
              bestEnemy = en;
            }
          }
          if (bestEnemy) {
            const hitPos = prevPos.clone().addScaledVector(stepDir, bestEnemyDist);
            if (p.kind === 'rocket') {
              this.detonateExplosive(hitPos, 6.8, p.damage, true);
              this.stampNearestSurfaceScorch(hitPos);
            } else if (p.kind === 'grenade') {
              this.detonateExplosive(hitPos, 6.4, p.damage, false);
              this.stampNearestSurfaceScorch(hitPos);
            } else {
              this.damageEnemy(bestEnemy, p.damage);
              const burstCol = p.kind === 'shotgun_pellet' ? 0xff8c38 : p.kind === 'chaingun' ? 0xfb923c : 0xffe033;
              this.weapons.spawnImpactBurst(hitPos, burstCol, p.kind === 'shotgun_pellet' ? 0.6 : 0.95);
            }
            hit = true;
          }
        }
      }

      if (!hit && worldHit) {
        const { point, normal, surface } = worldHit;
        const destructibleCol=surface?.kind==='destructible'?surface:undefined;
        if (p.kind === 'rocket') {
          this.detonateExplosive(point, 6.8, p.damage, true, normal);
          this.decals.spawn(point, normal, 'scorch',undefined,surface);
          hit = true;
        } else if (p.kind === 'grenade') {
          if (destructibleCol || (p.bounces ?? 0) <= 0) {
            this.detonateExplosive(point, 6.4, p.damage, false, normal);
            this.decals.spawn(point, normal, 'scorch',undefined,surface);
            hit = true;
          } else {
            p.bounces = (p.bounces ?? 1) - 1;
            p.pos.copy(point).addScaledVector(normal, 0.14);
            const vn = p.vel.dot(normal);
            if (Math.abs(normal.y) > 0.5) {
              if (vn < 0) p.vel.addScaledVector(normal, -(1 + 0.54) * vn);
              p.vel.x *= 0.78;
              p.vel.z *= 0.78;
            } else if (vn < 0) {
              p.vel.addScaledVector(normal, -(1 + 0.56) * vn);
            }
            p.mesh.position.copy(p.pos);
            this.weapons.spawnSurfaceSparks(point, normal, 0xf59e0b, 5, 7.0);
            this.audio.at('grenade_bounce',point.x,point.y,point.z,0.74,{jitter:0.08});
          }
        } else if (p.kind === 'blaster' || p.kind === 'shotgun_pellet' || p.kind === 'chaingun') {
          if (destructibleCol) this.damageDestructible(destructibleCol, p.damage);
          const impactSound=p.kind==='blaster'?'blaster_impact_metal':p.kind==='shotgun_pellet'?'bullet_impact_metal':'bullet_ricochet';
          this.audio.at(impactSound,point.x,point.y,point.z,0.46,{minGapMs:110,jitter:0.1});
          const burstCol = p.kind === 'shotgun_pellet' ? 0xff8c38 : p.kind === 'chaingun' ? 0xfb923c : 0xffe033;
          this.weapons.spawnStructureImpact(point, normal, burstCol, p.kind === 'shotgun_pellet' ? 0.6 : 0.92);
          this.decals.spawn(point, normal, 'bullet', p.kind === 'shotgun_pellet' ? 0.34 : 0.50,surface);
          hit = true;
        } else {
          this.weapons.spawnStructureImpact(point, normal, 0xff4433, 0.7);
          this.decals.spawn(point, normal, 'bullet', 0.38,surface);
          hit = true;
        }
      }

      if (hit) {
        this.scene.remove(p.mesh);
        projs.splice(i, 1);
      }
    }
  }

  private stampNearestSurfaceScorch(pos: THREE.Vector3): void {
    let bestDist = 2.8;
    let surface:RuntimeCollider|undefined;
    let bestSurf: { point: THREE.Vector3; normal: THREE.Vector3 } | null = null;
    for (const col of this.world.colliders) {
      if (!col.active || col.kind === 'laser') continue;
      const res = closestSurfaceOnBox(pos, col.cx, col.cy, col.cz, col.w, col.h, col.d, 0, 0);
      if (res.dist < bestDist) {
        bestDist = res.dist;
        bestSurf = res;
        surface=col;
      }
    }
    for (const sc of this.world.scenicColliders) {
      const res =
        sc.shape === 'capsule'
          ? closestSurfaceOnCapsule(pos, sc.ax, sc.ay, sc.az, sc.bx, sc.by, sc.bz, sc.radius)
          : closestSurfaceOnBox(pos, sc.cx, sc.cy, sc.cz, sc.w, sc.h, sc.d, sc.rotY ?? 0, sc.rotZ ?? 0);
      if (res.dist < bestDist) {
        bestDist = res.dist;
        bestSurf = res;
        surface=undefined;
      }
    }
    if (bestSurf) {
      this.decals.spawn(bestSurf.point, bestSurf.normal, 'scorch',undefined,surface);
      this.weapons.spawnSmokePuffs(bestSurf.point, bestSurf.normal, 4, 1.15, 0xc4beb8, 0.56);
    }
  }

  private detonateExplosive(
    pos: THREE.Vector3,
    blastRadius: number,
    dmgBase: number,
    isRocket: boolean,
    surfaceNormal?: THREE.Vector3
  ): void {
    const colorHex = isRocket ? 0xff6b22 : 0xf59e0b;
    this.weapons.spawnExplosion(pos, isRocket ? 4.2 : 3.9, colorHex, surfaceNormal);
    this.audio.at(isRocket?'rocket_explosion':'grenade_explosion',pos.x,pos.y,pos.z,0.93,{jitter:0.04});
    this.audio.duck(0.2,0.73);

    const cfg = RUNNERS[this.runnerId];

    // Rocket-Jump / Blast Impulse & Runner-Specific Self-Damage Rules
    // Offset an impact out of the wall it touched. Solid cover shields the
    // player, enemies and remote relays. Laser curtains can still be shot through.
    const source=surfaceNormal?pos.clone().addScaledVector(surfaceNormal,0.035):pos;
    const ray=new THREE.Vector3();
    const exposed=(x:number,y:number,z:number,target?:RuntimeCollider)=>{
      ray.set(x,y,z).sub(source);
      const length=ray.length();
      if(length<.08)return true;
      const obstruction=this.raycastWorld(source,ray.multiplyScalar(1/length),length-.02);
      return !obstruction||!!target&&obstruction.surface===target;
    };
    const playerCenter = new THREE.Vector3(this.motion.x, this.motion.y + (this.motion.sliding?.5:.9), this.motion.z);
    const delta = playerCenter.sub(pos);
    const dist = delta.length();
    if (dist < blastRadius && exposed(this.motion.x,this.motion.y+(this.motion.sliding?.5:.9),this.motion.z)) {
      const falloff = 1 - dist / blastRadius;

      if (!cfg.canRocketJump) {
        // Ospen: CANNOT rocket jump (no self-propulsion impulse)
        const selfDmg = Math.round(12 * falloff * cfg.rocketSelfDamageMult);
        if (selfDmg > 0 && this.hp - selfDmg > 10) {
          this.hp -= selfDmg;
        }
        if (isRocket) {
          this.ui.showAbilityNotice('OSPEN · USA EL SALTO DESLIZADO', '⚡', '#22d3ee', 1.35);
        }
      } else {
        const dir = dist > 0.05 ? delta.normalize() : new THREE.Vector3(0, 1, 0);
        const gravScale = Math.sqrt(cfg.gravity / 24.0);
        const power = isRocket ? 19.2 : 13.5;
        const boost = power * (0.48 + 0.52 * falloff);
        this.motion.vx += dir.x * boost * 1.12;
        this.motion.vz += dir.z * boost * 1.12;
        this.motion.vy = Math.max(
          this.motion.vy + Math.max(0.60, dir.y) * boost * gravScale,
          (isRocket ? 15.6 : 11.5) * gravScale * (0.55 + 0.45 * falloff)
        );
        this.motion.detach();
        this.speedBurst = Math.max(this.speedBurst, 0.88);

        const baseSelf = isRocket ? 14 : 11;
        const selfDmg = Math.round(baseSelf * falloff * cfg.rocketSelfDamageMult);
        if (selfDmg > 0) {
          // Crisnow takes heavy dangerous self-damage on rocket jumps (can even kill if abused!)
          if (this.runnerId === 'crisnow') {
            this.hp -= selfDmg;
            this.ui.showAbilityNotice(`DAÑO PROPIO · −${selfDmg}`, '◎', '#ff453a', 1.5);
            if (this.hp <= 0) {
              this.respawnAtCheckpoint(true);
              return;
            }
            if (this.hp / Math.max(1, this.maxHp) <= 0.35) {
              this.radio.playCriticalDamageAlert();
            }
          } else if (this.hp - selfDmg > 8) {
            this.hp -= selfDmg;
            if (this.hp / Math.max(1, this.maxHp) <= 0.35) {
              this.radio.playCriticalDamageAlert();
            }
          }
        }

        if (this.runnerId === 'nocode') {
          this.ui.showAbilityNotice('SALTO CON COHETE · SIN DAÑO', '✦', '#c084fc', 1.4);
        } else if (this.runnerId === 'wuschelkopf') {
          this.ui.showAbilityNotice('BLINDAJE · −82% DE DAÑO PROPIO', '🛡', '#fb923c', 1.4);
        }
      }

      this.ui.flashScreen('rgba(255, 120, 34, 0.20)', 0.16);
      if(!this.settings.reducedMotion)navigator.vibrate?.(20);
    }

    for (const en of this.world.enemies) {
      if (!en.alive) continue;
      const d = Math.hypot(en.x - pos.x, en.y + 1.0 - pos.y, en.z - pos.z);
      if (d < blastRadius && exposed(en.x,en.hull.cy,en.z)) {
        this.damageEnemy(en, Math.round(dmgBase * (1 - (d / blastRadius) * 0.42)));
      }
    }

    for (const sw of this.world.switches) {
      if (sw.activated) continue;
      const {x,y,z}=sw.def;
      if(Math.hypot(x-pos.x,y-pos.y,z-pos.z)<blastRadius&&exposed(x,y,z))this.activateSwitch(sw);
    }

    for(const col of this.world.colliders) {
      if(!col.active||col.kind!=='destructible')continue;
      const closest=closestSurfaceOnBox(pos,col.cx,col.cy,col.cz,col.w,col.h,col.d,0,0);
      const target=closest.point;
      if(closest.dist<blastRadius&&exposed(target.x,target.y,target.z,col)){
        this.damageDestructible(col,dmgBase);
      }
    }
  }

  private damageDestructible(col:RuntimeCollider, dmg:number):void {
    if(!col.active)return;
    col.hp = Math.max(0,col.hp-dmg);
    const isCrit = this.runnerId === 'crisnow';
    this.ui.triggerHitmarker(isCrit);
    this.audio.playSfx(isCrit ? 'crit_hit' : 'hit', { volume: isCrit ? 0.65 : 0.6 });
    if (isCrit) {
      this.ui.pulseAbilityPlate(0.55);
      if (this.critNoticeCooldown <= 0) {
        this.ui.showAbilityNotice('PRECISIÓN · +45% DE DAÑO', '◎', '#38bdf8', 1.15);
        this.critNoticeCooldown = 5.2;
      }
    }
    if (col.hp <= 0) {
      col.active = false;
      col.mesh.visible = false;
      this.fragments?.burst(col,this.camera.position.z,this.settings.reducedMotion);
      const center=new THREE.Vector3(col.cx,col.cy,col.cz);
      this.weapons.spawnExplosion(center,this.settings.reducedMotion?1.6:3.5,0xff8833);
      if(!this.settings.reducedMotion){
        this.weapons.spawnParticles(center,0xffad47,16,12,23);
        this.weapons.spawnSmokePuffs(center,new THREE.Vector3(0,1,0),5,1.97,0xb28c73,.36);
      }
      this.audio.at('collapse',col.cx,col.cy,col.cz,0.9);
      this.ui.showBanner('¡MURO DESTRUIDO!', 1.6);
    }
  }

  private activateSwitch(sw: { def: { triggerId: string; label?: string }; mesh: THREE.Mesh; activated: boolean }, fromFortune = false): void {
    if (sw.activated) return;
    sw.activated = true;
    const mat = sw.mesh.material as THREE.MeshStandardMaterial;
    mat.color.setHex(0x88ffbb);
    mat.emissive.setHex(0x10b981);

    this.ui.triggerHitmarker();
    this.audio.playSfx('relay',{volume:0.65,rate:fromFortune?1.25:1.0});
    const paired=sw.def.triggerId.startsWith('spire_gate_');
    const pending=paired&&this.world.switches.some(other=>other.def.triggerId.startsWith('spire_gate_')&&!other.activated);
    if (fromFortune) {
      this.ui.showAbilityNotice(
        `¡FORTUNA! ${(sw.def.label ?? 'OBJETIVO').toUpperCase()} DESBLOQUEADO`,
        '✦',
        '#c084fc',
        2.0
      );
      this.ui.flashScreen('rgba(192, 132, 252, 0.24)', 0.22);
    } else {
      this.ui.showBanner(paired?(pending?'CIERRE 1 / 2':'CIERRE 2 / 2 · PASO LIBRE'):(sw.def.label??'INTERRUPTOR').toUpperCase()+' · ACTIVO',1.55);
    }

    if(pending)return;
    for (const col of this.world.colliders) {
      if(paired?!col.triggerId?.startsWith('spire_gate_'):col.triggerId!==sw.def.triggerId)continue;
      if (col.kind === 'bridge') {
        col.active = true;
        col.mesh.visible = true;
      } else if (col.kind === 'laser') {
        col.active = false;
        col.disabledBySwitch = true;
        col.mesh.visible = false;
      }
    }
  }

  private damageEnemy(
    en: {
      hp: number;
      maxHp: number;
      alive: boolean;
      root: THREE.Group;
      shadow: THREE.Mesh;
      telegraph?: THREE.Mesh;
      hpBarGroup?: THREE.Group;
      hpBarFill?: THREE.Mesh;
      x: number;
      y: number;
      z: number;
      hurtFlash: number;
      hull: Body;
    },
    dmg: number
  ): void {
    en.hp -= dmg;
    en.hurtFlash = 0.14;
    this.combatHeat = Math.min(1, this.combatHeat + 0.35);
    const isCrit = this.runnerId === 'crisnow';
    this.ui.triggerHitmarker(isCrit);
    this.audio.playSfx(isCrit ? 'crit_hit' : 'hit', { volume: isCrit ? 0.74 : 0.7, minGapMs: 45 });
    if (isCrit) {
      this.ui.pulseAbilityPlate(0.6);
      if (this.critNoticeCooldown <= 0) {
        this.ui.showAbilityNotice('PRECISIÓN · +45% DE DAÑO', '◎', '#38bdf8', 1.15);
        this.critNoticeCooldown = 5.2;
      }
    }

    // Update diegetic enemy HP bar
    if (en.hpBarGroup && en.hpBarFill) {
      const ratio = Math.max(0, Math.min(1, en.hp / Math.max(1, en.maxHp)));
      en.hpBarGroup.visible = en.hp > 0 && ratio < 0.999;
      en.hpBarFill.scale.x = Math.max(0.01, ratio);
      en.hpBarFill.position.x = -0.685 * (1 - ratio);
    }

    if (en.hp <= 0) {
      en.alive = false;
      en.hull.active=false;
      en.root.visible = false;
      en.shadow.visible = false;
      if (en.telegraph) en.telegraph.visible = false;
      if (en.hpBarGroup) en.hpBarGroup.visible = false;
      this.kills++;
      this.combatHeat = Math.min(1, this.combatHeat + 0.55);
      this.weapons.spawnExplosion(new THREE.Vector3(en.x, en.y + 1.0, en.z), 3.0, 0xff4433);
      this.audio.at('explosion',en.x,en.y,en.z,0.72);

      const runner = RUNNERS[this.runnerId];
      if (runner.luckChance > 0 && this.fortuneCooldown <= 0 && Math.random() < runner.luckChance * 1.4) {
        this.tryTriggerNoCodeFortune('kill');
      }
    }
  }

  private damagePlayer(dmg: number, origin?:THREE.Vector3): void {
    if (this.hurtInvuln > 0) return;
    if (this.tryTriggerNoCodeFortune('hurt')) return;

    this.hp -= dmg;
    if(origin)this.ui.showAttackDirection(Math.atan2(origin.x-this.motion.x,this.motion.z-origin.z)+this.yaw);
    this.hurtInvuln = 0.42;
    this.combatHeat = Math.min(1, this.combatHeat + 0.50);
    this.audio.playSfx('hurt',{volume:0.34});
    if(this.hp>this.maxHp*0.35)this.expression('hurt',0.58);
    else if(this.hp>0)this.expression('critical',0.5,4);
    this.ui.flashScreen('rgba(255, 36, 20, 0.24)', 0.20);
    if(!this.settings.reducedMotion)navigator.vibrate?.(25);
    if (this.hp <= 0) {
      this.respawnAtCheckpoint(true);
    } else {
      const hpRatio = this.hp / Math.max(1, this.maxHp);
      if (hpRatio <= 0.35 || (dmg >= this.maxHp * 0.25 && hpRatio <= 0.50)) {
        this.radio.playCriticalDamageAlert();
      }
    }
  }

  private checkPickups(): void {
    for (const pk of this.world.pickups) {
      if (!pk.active || pk.collected) continue;
      const dx = this.motion.x - pk.def.x;
      const dy = this.motion.y + 0.8 - (pk.def.y + 0.72);
      const dz = this.motion.z - pk.def.z;
      if (dx * dx + dy * dy + dz * dz < 1.65 * 1.65) {
        if (pk.def.kind === 'health') {
          if (this.hp >= this.maxHp) continue;
          const heal = 45;
          this.hp = Math.min(this.maxHp, this.hp + heal);
          pk.collected = true;
          pk.root.visible = false;
          this.audio.playSfx('pickup', { volume: 0.72, rate: 1.05 });
          this.ui.flashScreen('rgba(34, 229, 168, 0.18)', 0.16);
          const prefix = pk.def.fortuneOnly ? '¡FORTUNA! ' : '';
          this.ui.showAbilityNotice(`${prefix}+${heal} SALUD`, '✚', '#22e5a8', 1.5);
        } else {
          this.weapons.refillAmmo(0.65);
          pk.collected = true;
          pk.root.visible = false;
          this.audio.playSfx('pickup', { volume: 0.72, rate: 0.92 });
          this.ui.flashScreen('rgba(251, 191, 36, 0.18)', 0.16);
          const prefix = pk.def.fortuneOnly ? '¡FORTUNA! ' : '';
          this.ui.showAbilityNotice(`${prefix}+MUNICIÓN RECARGADA`, '▣', '#fbbf24', 1.5);
        }
      }
    }
  }

  private readonly enemyFrom = new THREE.Vector3();
  private readonly enemyAim = new THREE.Vector3();
  private readonly enemyDir = new THREE.Vector3();
  private readonly enemyEnd = new THREE.Vector3();

  private hitsPlayer(origin:THREE.Vector3,dir:THREE.Vector3,dist:number) {
    const {x,y,z,sliding}=this.motion;
    return rayIntersectCapsule(origin,dir,dist,x,y+0.37,z,x,y+(sliding?0.61:1.39),z,0.39,0.09);
  }

  private updateEnemies(dt: number): void {
    const m=this.motion;
    for (const en of this.world.enemies) {
      if(!en.alive || Math.abs(m.z-en.z)>68)continue;
      const {def,root,hull}=en;
      const flying=def.type==='enforcer';
      const stalker=def.type==='beast_stalker';
      const heavy=def.type==='beast_heavy';
      const melee=def.type.startsWith('beast');
      en.phase+=dt;
      en.hurtFlash=Math.max(0,en.hurtFlash-dt);
      root.scale.setScalar(1+en.hurtFlash*0.25);
      if(en.hpBarGroup?.visible)en.hpBarGroup.lookAt(this.camera.position);
      if (flying) {
        en.x=def.x+Math.sin(en.phase*1.55)*def.patrolRadius;
        en.y=def.y+Math.sin(en.phase*2.9)*0.56;
        root.position.set(en.x,en.y,en.z);
        root.rotation.z=0.11*Math.cos(en.phase*1.55);
        en.shadow.visible=false;
      }
      const from=this.enemyFrom.set(en.x,en.y+(heavy?1.4:1.14),en.z);
      const target=this.enemyAim.set(m.x,m.y+(m.sliding?0.51:0.98),m.z);
      const dir=this.enemyDir.subVectors(target,from);
      const dist=Math.max(0.001,dir.length());
      dir.divideScalar(dist);
      const watch=dist<(melee?(stalker?21:17):(flying?34:39));
      const facing=Math.atan2(dir.x,dir.z)+Math.PI;
      const canSee = watch && !this.raycastWorld(from,dir,dist-0.1);
      const awake = canSee && this.hurtInvuln<0.84;
      en.fireTimer=Math.max(0,en.fireTimer-dt);
      if(melee){
        const reach=heavy?2.38:1.86;
        let lift=0;
        let dx=def.x-en.x, dz=def.z+Math.sin(en.phase*1.38)*def.patrolRadius-en.z;
        let step=2.1*dt;
        if(awake){
          if(!en.alerted)this.audio.at('beast',en.x,en.y,en.z,0.63,{minGapMs:1300,rate:heavy?0.8:stalker?1.26:1});
          root.rotation.y=facing;
          if(stalker) {
            en.lungeTimer-=dt;
            if(en.lungeTimer<=0 && dist>3 && dist<10)en.lungeTimer=1.56;
            const arc=Math.max(0,en.lungeTimer-1.08)/0.48;
            lift=Math.sin(arc*Math.PI)*1.12;
          }
          step=dt*(stalker?7.7:heavy?3.55:4.96)*(lift>0.1?1.48:1);
          dx=m.x-en.x; dz=m.z-en.z;
          if(dist<reach+0.2) {
            step=0;
            if(en.fireTimer<=0) {
              en.fireTimer=heavy?1.48:1.14;
              en.chargeTimer=heavy?0.46:0.3;
              this.audio.at('beast',en.x,en.y,en.z,0.69,{rate:heavy?0.79:1.23,minGapMs:350});
            }
          }
          if(en.chargeTimer>0){
            en.chargeTimer-=dt;
            if(en.chargeTimer<=0 && dist<reach+0.4)this.damagePlayer(heavy?30:18,from);
          }
        }else{
          en.chargeTimer=0;
          if(Math.abs(dz)>0.03)root.rotation.y=dz<0?0:Math.PI;
        }
        en.alerted=awake;
        const len=Math.max(0.001,Math.hypot(dx,dz));
        step=Math.min(step,len);
        const nx=THREE.MathUtils.clamp(en.x+dx/len*step,def.x-4.25,def.x+4.25);
        const nz=THREE.MathUtils.clamp(en.z+dz/len*step,def.z-6.7,def.z+6.7);
        const valid=(x:number,z:number)=>walkable(x,en.y,z,hull.h,hull.w/2,this.world.colliders) &&
          (Math.abs(m.y-en.y)>2.2 || Math.hypot(x-m.x,z-m.z)>hull.w/2+0.56);
        if(valid(nx,en.z))en.x=nx;
        if(valid(en.x,nz))en.z=nz;
        // A pulse gate that closes while a guard crosses pushes it back to its patrol side.
        if(!walkable(en.x,en.y,en.z,hull.h,hull.w/2,this.world.colliders)) {
          en.x=def.x;en.z=def.z;
        }
        const gait=Math.sin(en.phase*(stalker?14:9));
        root.rotation.x=en.chargeTimer>0?-0.19:gait*(step>0.002?0.057:0.018);
        root.rotation.z=gait*0.042;
        root.position.set(en.x,en.y+lift+Math.abs(gait)*0.046,en.z);
        en.shadow.position.set(en.x,en.y+0.022,en.z);
      } else {
        if (watch) {
          if(en.head)en.head.rotation.y=facing;
          else root.rotation.y=facing;
        }
        if(def.type==='turret_laser') {
          if(!awake && en.chargeTimer>0.26) en.chargeTimer=0;
          if(en.chargeTimer<=0 && awake && en.fireTimer<=0) {
            en.chargeTimer=0.86;
            en.aim.copy(target);
            this.audio.at('laser_lock',en.x,en.y,en.z,0.88);
          }
          if(en.chargeTimer>0) {
            // The final part of the charge is locked to a point in space. Sidestepping,
            // jumping or ducking behind cover can all defeat the beam.
            if(en.chargeTimer>0.28)en.aim.copy(target);
            en.chargeTimer-=dt;
            dir.subVectors(en.aim,from).normalize();
            const range=Math.max(0.1,from.distanceTo(en.aim));
            const hit=this.raycastWorld(from,dir,en.chargeTimer>0?range:54);
            const end=this.enemyEnd.copy(from).addScaledVector(dir,hit?.dist??(en.chargeTimer>0?range:54));
            if(en.telegraph){
              const gun=en.telegraph;
              gun.visible=true;
              const d=from.distanceTo(end);
              gun.position.copy(from).lerp(end,0.5);
              gun.scale.set(0.54,0.54,d);gun.lookAt(end);gun.rotateZ(this.elapsed*1.5);
              const u=(gun.material as THREE.ShaderMaterial).uniforms;
              u.uBeamLen.value=d;u.uTime.value=this.elapsed;u.uOpacity.value=en.chargeTimer<0.28?0.97:0.4;
            }
            if(en.chargeTimer<=0){
              const playerHit=this.hitsPlayer(from,dir,hit?.dist??54);
              if(playerHit)end.copy(playerHit.point);
              this.weapons.spawnEnemyLaserBeam(from,end);
              this.audio.at('laser_burst',en.x,en.y,en.z,0.89);
              if(playerHit)this.damagePlayer(23,from);
              en.fireTimer=2.06;
            }
          }
          if(en.telegraph && en.chargeTimer<=0)en.telegraph.visible=false;
        } else if(awake && en.fireTimer<=0) {
          const rapid=def.type==='turret_rapid';
          this.weapons.spawnEnemyBolt(from,dir,rapid?31:flying?27:25,rapid?0xffbb22:0xff2244,rapid?11:15);
          this.audio.at('bolt',en.x,en.y,en.z,0.72,{rate:rapid?1.15:flying?0.86:1,jitter:0.075});
          if(rapid) {
            en.burstLeft=(en.burstLeft+1)%3;
            en.fireTimer=en.burstLeft?0.16:1.54;
          }else en.fireTimer=flying?1.46:1.62;
        }else if(!awake) {
          en.fireTimer=Math.max(en.fireTimer,0.38);
        }
      }
      hull.cx=en.x;hull.cz=en.z;hull.cy=root.position.y+hull.h*0.5;
    }
  }

  private checkPortalsAndHazards():void {
    const {x,y,z}=this.motion;
    const cpY=LEVEL_PORTALS[this.checkpoint].y;
    if(y < -5.2 || y < cpY-10.5){
      this.respawnAtCheckpoint(true);
      return;
    }
    const index=Math.min(this.race.finish,this.checkpoint+1);
    const p=LEVEL_PORTALS[index];
    const dx=Math.abs(x-p.x),dy=y-p.y,dz=z-p.z;
    // An intermediate checkpoint still counts if a rocket jump clears its ring.
    // At the exit the player has to enter the visible core.
    const finish=index===this.race.finish;
    const crossed=dz<=0.55 && dy>=-0.45 && dy<4.1 && (finish?(dz>=-1.05&&dx<1.98):dx<3.3);
    const past=dz<=-0.1 && y>=p.y-0.3 && (dx<7.6||dz<-6);
    if(!crossed&&(finish||!past))return;

    const prevZone=this.currentZone;
    this.checkpoint=index;
    const split=this.race.mark(index,this.elapsed);
    if(finish){
      this.setZoom(false);
      this.victory=true;
      this.screen='gameover';
      this.radio.resetCooldowns();
      this.audio.reset();
      this.audio.listen(0,0,0,0,0,this.currentZone,false);
      this.firingHeld=this.dragLooking=false;
      this.keys.clear();this.motion.clearInput();
      if(document.pointerLockElement===this.canvas)document.exitPointerLock?.();
      this.disableTouchControls();
      this.music.setIntensity(0.45,0.2);
      this.audio.playSfx('victory',{volume:0.83});
      this.radio.playPortalAlert(true);
      const result=this.race.complete(this.elapsed,this.kills,this.deaths);
      this.refreshSelection();
      this.ui.showVictory(result);
      this.syncHandleState();
      return;
    }

    this.currentZone=p.targetZone;
    this.hp=this.maxHp;
    this.weapons.refillAmmo(0.5);
    const changed=prevZone!==this.currentZone;
    if(changed)this.music.setTrack(this.currentZone);
    this.audio.playSfx('portal',{volume:0.72});
    this.radio.playPortalAlert(changed);
    this.ui.flashScreen('rgba(34,211,238,0.18)',0.2);
    this.ui.setZone(this.currentZone,this.checkpoint,this.race.finish,changed);
    if(!changed)this.ui.showBanner('Punto de control  ·  '+index,1.36);
    this.ui.setSplit(split);
    this.ui.setHint(p.hint);
  }

  private render(): void {
    if (this.contextLost) return;
    if (this.world) {
      this.world.skyDome.position.copy(this.camera.position);
      this.world.batches.cull(this.camera.position.z);
    }
    if (!this.composerFailed) {
      try {
        this.composer.render();
        return;
      } catch (err) {
        this.composerFailed = true;
        console.warn('EffectComposer falló, usando renderizado directo:', err);
      }
    }
    this.renderer.render(this.scene, this.camera);
  }
}

interface RayHit {
  dist: number;
  point: THREE.Vector3;
  normal: THREE.Vector3;
}

function worldToLocalVec(
  x: number,
  y: number,
  z: number,
  rotY: number,
  rotZ: number
): [number, number, number] {
  let lx = x;
  let ly = y;
  let lz = z;
  if (rotY !== 0) {
    const cy = Math.cos(rotY);
    const sy = Math.sin(rotY);
    const nx = lx * cy - lz * sy;
    const nz = lx * sy + lz * cy;
    lx = nx;
    lz = nz;
  }
  if (rotZ !== 0) {
    const cz = Math.cos(rotZ);
    const sz = Math.sin(rotZ);
    const nx = lx * cz + ly * sz;
    const ny = -lx * sz + ly * cz;
    lx = nx;
    ly = ny;
  }
  return [lx, ly, lz];
}

function localToWorldVec(
  x: number,
  y: number,
  z: number,
  rotY: number,
  rotZ: number
): [number, number, number] {
  let wx = x;
  let wy = y;
  let wz = z;
  if (rotZ !== 0) {
    const cz = Math.cos(rotZ);
    const sz = Math.sin(rotZ);
    const nx = wx * cz - wy * sz;
    const ny = wx * sz + wy * cz;
    wx = nx;
    wy = ny;
  }
  if (rotY !== 0) {
    const cy = Math.cos(rotY);
    const sy = Math.sin(rotY);
    const nx = wx * cy + wz * sy;
    const nz = -wx * sy + wz * cy;
    wx = nx;
    wz = nz;
  }
  return [wx, wy, wz];
}

function snapLocalPointAndNormalToBox(
  lx: number,
  ly: number,
  lz: number,
  hx: number,
  hy: number,
  hz: number
): { px: number; py: number; pz: number; nx: number; ny: number; nz: number } {
  const dx = Math.abs(Math.abs(lx) - hx);
  const dy = Math.abs(Math.abs(ly) - hy);
  const dz = Math.abs(Math.abs(lz) - hz);

  const clampedX = Math.max(-hx, Math.min(hx, lx));
  const clampedY = Math.max(-hy, Math.min(hy, ly));
  const clampedZ = Math.max(-hz, Math.min(hz, lz));

  if (dy <= dx && dy <= dz) {
    const sy = ly >= 0 ? 1 : -1;
    return { px: clampedX, py: sy * hy, pz: clampedZ, nx: 0, ny: sy, nz: 0 };
  }
  if (dx <= dz) {
    const sx = lx >= 0 ? 1 : -1;
    return { px: sx * hx, py: clampedY, pz: clampedZ, nx: sx, ny: 0, nz: 0 };
  }
  const sz = lz >= 0 ? 1 : -1;
  return { px: clampedX, py: clampedY, pz: sz * hz, nx: 0, ny: 0, nz: sz };
}

function rayIntersectBox(
  o: THREE.Vector3,
  d: THREE.Vector3,
  maxDist: number,
  cx: number,
  cy: number,
  cz: number,
  w: number,
  h: number,
  dep: number,
  rotY = 0,
  rotZ = 0,
  pad = 0
): RayHit | null {
  const [ox, oy, oz] = worldToLocalVec(o.x - cx, o.y - cy, o.z - cz, rotY, rotZ);
  const [dx, dy, dz] = worldToLocalVec(d.x, d.y, d.z, rotY, rotZ);

  const hx = w / 2 + pad;
  const hy = h / 2 + pad;
  const hz = dep / 2 + pad;

  let tmin = -Infinity;
  let tmax = Infinity;
  let hitAxis = 0;
  let hitSign = 1;

  // X slab
  if (Math.abs(dx) < 1e-7) {
    if (ox < -hx || ox > hx) return null;
  } else {
    let t1 = (-hx - ox) / dx;
    let t2 = (hx - ox) / dx;
    let sign = -1;
    if (t1 > t2) {
      [t1, t2] = [t2, t1];
      sign = 1;
    }
    if (t1 > tmin) {
      tmin = t1;
      hitAxis = 0;
      hitSign = sign;
    }
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) return null;
  }

  // Y slab
  if (Math.abs(dy) < 1e-7) {
    if (oy < -hy || oy > hy) return null;
  } else {
    let t1 = (-hy - oy) / dy;
    let t2 = (hy - oy) / dy;
    let sign = -1;
    if (t1 > t2) {
      [t1, t2] = [t2, t1];
      sign = 1;
    }
    if (t1 > tmin) {
      tmin = t1;
      hitAxis = 1;
      hitSign = sign;
    }
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) return null;
  }

  // Z slab
  if (Math.abs(dz) < 1e-7) {
    if (oz < -hz || oz > hz) return null;
  } else {
    let t1 = (-hz - oz) / dz;
    let t2 = (hz - oz) / dz;
    let sign = -1;
    if (t1 > t2) {
      [t1, t2] = [t2, t1];
      sign = 1;
    }
    if (t1 > tmin) {
      tmin = t1;
      hitAxis = 2;
      hitSign = sign;
    }
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) return null;
  }

  if (tmax < 0 || tmin > maxDist) return null;

  if (tmin < 0) {
    // Ray starts inside the padded box: snap to the nearest face of the actual visual box
    const snap = snapLocalPointAndNormalToBox(ox, oy, oz, w / 2, h / 2, dep / 2);
    const [wpx, wpy, wpz] = localToWorldVec(snap.px, snap.py, snap.pz, rotY, rotZ);
    const [wnx, wny, wnz] = localToWorldVec(snap.nx, snap.ny, snap.nz, rotY, rotZ);
    return {
      dist: 0,
      point: new THREE.Vector3(cx + wpx, cy + wpy, cz + wpz),
      normal: new THREE.Vector3(wnx, wny, wnz).normalize(),
    };
  }

  // Compute exact impact point clamped onto the actual (unpadded) box surface so decals sit flush
  const hitLx = Math.max(-w / 2, Math.min(w / 2, ox + dx * tmin));
  const hitLy = Math.max(-h / 2, Math.min(h / 2, oy + dy * tmin));
  const hitLz = Math.max(-dep / 2, Math.min(dep / 2, oz + dz * tmin));
  const px = hitAxis === 0 ? hitSign * (w / 2) : hitLx;
  const py = hitAxis === 1 ? hitSign * (h / 2) : hitLy;
  const pz = hitAxis === 2 ? hitSign * (dep / 2) : hitLz;
  const lnx = hitAxis === 0 ? hitSign : 0;
  const lny = hitAxis === 1 ? hitSign : 0;
  const lnz = hitAxis === 2 ? hitSign : 0;

  const [wpx, wpy, wpz] = localToWorldVec(px, py, pz, rotY, rotZ);
  const [wnx, wny, wnz] = localToWorldVec(lnx, lny, lnz, rotY, rotZ);
  return {
    dist: tmin,
    point: new THREE.Vector3(cx + wpx, cy + wpy, cz + wpz),
    normal: new THREE.Vector3(wnx, wny, wnz).normalize(),
  };
}

function rayIntersectCapsule(
  o: THREE.Vector3,
  d: THREE.Vector3,
  maxDist: number,
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
  radius: number,
  pad = 0
): RayHit | null {
  const r = radius + pad;
  const r2 = r * r;
  const bax = bx - ax;
  const bay = by - ay;
  const baz = bz - az;
  const baba = bax * bax + bay * bay + baz * baz;
  const oax = o.x - ax;
  const oay = o.y - ay;
  const oaz = o.z - az;

  if (baba < 1e-8) {
    const tSphere = rayIntersectSphere(o, d, ax, ay, az, r);
    if (tSphere === null || tSphere > maxDist) return null;
    const hitP = o.clone().addScaledVector(d, tSphere);
    const norm = new THREE.Vector3(hitP.x - ax, hitP.y - ay, hitP.z - az);
    if (norm.lengthSq() < 1e-8) norm.set(0, 1, 0);
    else norm.normalize();
    return {
      dist: tSphere,
      point: new THREE.Vector3(ax + norm.x * radius, ay + norm.y * radius, az + norm.z * radius),
      normal: norm,
    };
  }

  // Check if ray origin starts inside the padded capsule
  const u0 = Math.max(0, Math.min(1, (oax * bax + oay * bay + oaz * baz) / baba));
  const c0x = ax + bax * u0;
  const c0y = ay + bay * u0;
  const c0z = az + baz * u0;
  const dx0 = o.x - c0x;
  const dy0 = o.y - c0y;
  const dz0 = o.z - c0z;
  const d0Sq = dx0 * dx0 + dy0 * dy0 + dz0 * dz0;
  if (d0Sq <= r2) {
    const norm =
      d0Sq > 1e-8 ? new THREE.Vector3(dx0, dy0, dz0).normalize() : new THREE.Vector3(0, 1, 0);
    return {
      dist: 0,
      point: new THREE.Vector3(c0x + norm.x * radius, c0y + norm.y * radius, c0z + norm.z * radius),
      normal: norm,
    };
  }

  const bard = bax * d.x + bay * d.y + baz * d.z;
  const baoa = bax * oax + bay * oay + baz * oaz;
  const rdoa = d.x * oax + d.y * oay + d.z * oaz;
  const oaoa = oax * oax + oay * oay + oaz * oaz;

  const a = baba - bard * bard;
  const b = baba * rdoa - baoa * bard;
  const c = baba * oaoa - baoa * baoa - r2 * baba;
  const h = b * b - a * c;
  if (h < 0) return null;

  let t = -1;
  if (a > 1e-8) {
    const tc = (-b - Math.sqrt(h)) / a;
    const y = baoa + tc * bard;
    if (y >= 0 && y <= baba) {
      t = tc;
    } else {
      const capX = y < 0 ? ax : bx;
      const capY = y < 0 ? ay : by;
      const capZ = y < 0 ? az : bz;
      const tCap = rayIntersectSphere(o, d, capX, capY, capZ, r);
      if (tCap !== null) t = tCap;
    }
  } else {
    // Ray parallel to capsule axis: check both end spheres
    const tA = rayIntersectSphere(o, d, ax, ay, az, r);
    const tB = rayIntersectSphere(o, d, bx, by, bz, r);
    if (tA !== null && tB !== null) t = Math.min(tA, tB);
    else if (tA !== null) t = tA;
    else if (tB !== null) t = tB;
  }

  if (t < 0 || t > maxDist) return null;

  const hitX = o.x + d.x * t;
  const hitY = o.y + d.y * t;
  const hitZ = o.z + d.z * t;
  const u = Math.max(0, Math.min(1, ((hitX - ax) * bax + (hitY - ay) * bay + (hitZ - az) * baz) / baba));
  const cx = ax + bax * u;
  const cy = ay + bay * u;
  const cz = az + baz * u;
  const norm = new THREE.Vector3(hitX - cx, hitY - cy, hitZ - cz);
  if (norm.lengthSq() < 1e-8) norm.set(0, 1, 0);
  else norm.normalize();

  return {
    dist: t,
    point: new THREE.Vector3(cx + norm.x * radius, cy + norm.y * radius, cz + norm.z * radius),
    normal: norm,
  };
}

function rayIntersectScenic(
  o: THREE.Vector3,
  d: THREE.Vector3,
  maxDist: number,
  sc: ScenicCollider,
  pad = 0
): RayHit | null {
  if (sc.shape === 'capsule') {
    return rayIntersectCapsule(o, d, maxDist, sc.ax, sc.ay, sc.az, sc.bx, sc.by, sc.bz, sc.radius, pad);
  }
  return rayIntersectBox(
    o,
    d,
    maxDist,
    sc.cx,
    sc.cy,
    sc.cz,
    sc.w,
    sc.h,
    sc.d,
    sc.rotY ?? 0,
    sc.rotZ ?? 0,
    pad
  );
}

function rayIntersectSphere(
  o: THREE.Vector3,
  d: THREE.Vector3,
  sx: number,
  sy: number,
  sz: number,
  r: number
): number | null {
  const ocx = o.x - sx;
  const ocy = o.y - sy;
  const ocz = o.z - sz;
  const c = ocx * ocx + ocy * ocy + ocz * ocz - r * r;
  if (c <= 0) return 0;
  const b = ocx * d.x + ocy * d.y + ocz * d.z;
  const disc = b * b - c;
  if (disc < 0) return null;
  const t = -b - Math.sqrt(disc);
  return t >= 0 ? t : null;
}

function closestSurfaceOnBox(
  pos: THREE.Vector3,
  cx: number,
  cy: number,
  cz: number,
  w: number,
  h: number,
  dep: number,
  rotY = 0,
  rotZ = 0
): { dist: number; point: THREE.Vector3; normal: THREE.Vector3 } {
  const [lx, ly, lz] = worldToLocalVec(pos.x - cx, pos.y - cy, pos.z - cz, rotY, rotZ);
  const hx = w / 2;
  const hy = h / 2;
  const hz = dep / 2;
  const ex = Math.max(0, Math.abs(lx) - hx);
  const ey = Math.max(0, Math.abs(ly) - hy);
  const ez = Math.max(0, Math.abs(lz) - hz);
  const dist = Math.hypot(ex, ey, ez);

  const snap = snapLocalPointAndNormalToBox(lx, ly, lz, hx, hy, hz);
  const [wpx, wpy, wpz] = localToWorldVec(snap.px, snap.py, snap.pz, rotY, rotZ);
  const [wnx, wny, wnz] = localToWorldVec(snap.nx, snap.ny, snap.nz, rotY, rotZ);
  return {
    dist,
    point: new THREE.Vector3(cx + wpx, cy + wpy, cz + wpz),
    normal: new THREE.Vector3(wnx, wny, wnz).normalize(),
  };
}

function closestSurfaceOnCapsule(
  pos: THREE.Vector3,
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
  radius: number
): { dist: number; point: THREE.Vector3; normal: THREE.Vector3 } {
  const bax = bx - ax;
  const bay = by - ay;
  const baz = bz - az;
  const baba = bax * bax + bay * bay + baz * baz;
  const u =
    baba > 1e-8
      ? Math.max(0, Math.min(1, ((pos.x - ax) * bax + (pos.y - ay) * bay + (pos.z - az) * baz) / baba))
      : 0;
  const cx = ax + bax * u;
  const cy = ay + bay * u;
  const cz = az + baz * u;
  const dx = pos.x - cx;
  const dy = pos.y - cy;
  const dz = pos.z - cz;
  const len = Math.hypot(dx, dy, dz);
  const norm = len > 1e-6 ? new THREE.Vector3(dx / len, dy / len, dz / len) : new THREE.Vector3(0, 1, 0);
  return {
    dist: Math.max(0, len - radius),
    point: new THREE.Vector3(cx + norm.x * radius, cy + norm.y * radius, cz + norm.z * radius),
    normal: norm,
  };
}

