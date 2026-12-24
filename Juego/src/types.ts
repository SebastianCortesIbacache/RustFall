import * as THREE from 'three';

export type RunnerId = 'wuschelkopf' | 'ospen' | 'crisnow' | 'nocode';
export type WeaponId = 'blaster' | 'shotgun' | 'rocket' | 'railgun' | 'grenade' | 'chaingun';
export type ZoneId = 'foundry' | 'spire' | 'void' | 'reactor' | 'citadel';
export type RunMode = 'campaign'|'trial'|'practice';
export type ScreenState = 'title' | 'playing' | 'paused' | 'gameover';

export interface UserSettings {
  mouseSensitivity: number;
  invertY: boolean;
  musicVolume: number;
  effectsVolume: number;
  voiceVolume: number;
  quality: 'auto'|'fast'|'high';
  fov: number;
  reducedMotion: boolean;
  guides: boolean;
  ghost: boolean;
  musicMuted: boolean;
  crtEnabled: boolean;
}

export interface RunnerConfig {
  id: RunnerId;
  name: string;
  role: string;
  accentHex: string;
  accentColor: number;
  badgeText: string;
  abilityName: string;
  abilityDesc: string;
  maxHp: number;
  moveSpeed: number;
  groundAccel: number;
  groundFriction: number;
  airAccel: number;
  airSpeedCap: number;
  gravity: number;
  fallGravityMult: number;
  jumpSpeed: number;
  slideBoost: number;
  slideJumpBoost: number;
  landingDip: number;
  stepInterval: number;
  stepPitch: number;
  rocketSelfDamageMult: number;
  canRocketJump: boolean;
  canSlideJump: boolean;
  hasZoom: boolean;
  ammoMult: number;
  weapons: WeaponId[];
  cooldownMult: number;
  damageMult: number;
  recoilMult: number;
  luckChance: number;
}

export interface WeaponConfig {
  id: WeaponId;
  name: string;
  shortName: string;
  ammoLabel: string;
  colorHex: string;
  cooldown: number;
  damage: number;
  color: number;
  magSize: number;
  maxReserve: number;
  reloadDuration: number;
}

export interface ZoneTheme {
  id: ZoneId;
  index: number;
  name: string;
  kicker: string;
  skyZenith: string;
  skyHorizon: string;
  skyGround: string;
  skyTint: string;
  skyAzimuthOffset: number;
  fogColor: string;
  fogDensity: number;
  hemiSky: number;
  hemiGround: number;
  hemiIntensity: number;
  dirColor: number;
  dirIntensity: number;
  rimColor: number;
  rimIntensity: number;
  accentHex: string;
  portalColor: number;
  tag: string;
  description: string;
}

export type ColliderKind = 'solid' | 'destructible' | 'bridge' | 'laser' | 'moving' | 'crusher';

export interface BoxDef {
  id?: string;
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  d: number;
  zone: ZoneId;
  kind?: ColliderKind;
  /** For bridges/lasers controlled by switches */
  triggerId?: string;
  /** For moving platforms, crushers, or sweeping lasers */
  moveAxis?: 'x' | 'y' | 'z';
  moveAmp?: number;
  moveSpeed?: number;
  movePhase?: number;
  /** For timed pulsing lasers */
  pulsePeriod?: number;
  pulseDuty?: number;
  pulsePhase?: number;
  /** For destructible walls */
  hp?: number;
  detail?: 'deck' | 'crate' | 'post' | 'rail' | 'beam' | 'step' | 'pylon';
  /** Optional glowing trim color */
  trimColor?: number;
}

export interface JumpPadDef {
  x: number;
  y: number;
  z: number;
  radius: number;
  boostY: number;
  targetX: number;
  targetY: number;
  targetZ: number;
  zone: ZoneId;
}

export interface SwitchDef {
  id: string;
  triggerId: string;
  x: number;
  y: number;
  z: number;
  radius: number;
  zone: ZoneId;
  label?: string;
}

export interface PortalDef {
  checkpointIndex: number;
  x: number;
  y: number;
  z: number;
  targetZone: ZoneId;
  isVictory?: boolean;
  hint: string;
}

export type EnemyType =
  | 'turret'
  | 'turret_rapid'
  | 'turret_laser'
  | 'enforcer'
  | 'beast'
  | 'beast_stalker'
  | 'beast_heavy';

export interface EnemyDef {
  id: string;
  type: EnemyType;
  x: number;
  y: number;
  z: number;
  patrolRadius: number;
  zone: ZoneId;
}

export interface RuntimeCollider {
  id: string;
  mesh: THREE.Object3D;
  kind: ColliderKind;
  active: boolean;
  detail?: BoxDef['detail'];
  /** True if permanently disabled by a switch */
  disabledBySwitch?: boolean;
  triggerId?: string;
  hp: number;
  maxHp: number;
  // Base center & size
  bx: number;
  by: number;
  bz: number;
  w: number;
  h: number;
  d: number;
  // Current world center
  cx: number;
  cy: number;
  cz: number;
  // Velocity for moving platforms & crushers
  vx: number;
  vy: number;
  vz: number;
  moveAxis?: 'x' | 'y' | 'z';
  moveAmp?: number;
  moveSpeed?: number;
  movePhase?: number;
  pulsePeriod?: number;
  pulseDuty?: number;
  pulsePhase?: number;
}

export interface RuntimeSwitch {
  def: SwitchDef;
  mesh: THREE.Mesh;
  ring: THREE.Mesh;
  activated: boolean;
}

export interface RuntimeEnemy {
  def: EnemyDef;
  hull: Omit<RuntimeCollider,'mesh'>;
  aim: THREE.Vector3;
  alerted: boolean;
  root: THREE.Group;
  head?: THREE.Object3D;
  shadow: THREE.Mesh;
  telegraph?: THREE.Mesh;
  hpBarGroup?: THREE.Group;
  hpBarFill?: THREE.Mesh;
  x: number;
  y: number;
  z: number;
  hp: number;
  maxHp: number;
  alive: boolean;
  fireTimer: number;
  burstLeft: number;
  chargeTimer: number;
  lungeTimer: number;
  phase: number;
  hurtFlash: number;
}

export type PickupKind = 'health' | 'ammo';

export interface PickupDef {
  id: string;
  kind: PickupKind;
  x: number;
  y: number;
  z: number;
  zone: ZoneId;
  /** If true, this extra pickup spawns only when playing as NoCode (Fortuna). */
  fortuneOnly?: boolean;
}

export interface RuntimePickup {
  def: PickupDef;
  root: THREE.Group;
  ring: THREE.Mesh;
  active: boolean;
  collected: boolean;
  phase: number;
}

export type MenuView = 'home' | 'worlds' | 'runners';

export interface GameHandle {
  state: {
    screen: ScreenState;
    menuView: MenuView;
    score: number;
    lives: number;
    hp: number;
    maxHp: number;
    runner: RunnerId;
    selectedZone: ZoneId;
    mode: RunMode;
    bestTime: number;
    started:boolean;
    weapon: WeaponId;
    weapons: WeaponId[];
    zoomed: boolean;
    zoomLevel: number;
    zoomLabel: string;
    zone: ZoneId;
    checkpoint: number;
    totalCheckpoints: number;
    kills: number;
    deaths: number;
    elapsed: number;
    victory: boolean;
    musicTrack: string;
    musicIntensity: number;
    settings: UserSettings;
    player: { x: number; y: number; z: number; vx: number; vy: number; vz: number; grounded: boolean };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(runnerId?: RunnerId, zoneId?: ZoneId): void;
  selectMode(mode:RunMode):void;
  selectRunner(runnerId: RunnerId): void;
  selectZone(zoneId: ZoneId): void;
  setMenuView(view: MenuView): void;
  teleportToCheckpoint(index: number): void;
  switchWeapon(index: number): void;
  setZoom(active: boolean): void;
  setZoomLevel(level: number): void;
  fireWeapon(): void;
  setSettings(partial: Partial<UserSettings>): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
