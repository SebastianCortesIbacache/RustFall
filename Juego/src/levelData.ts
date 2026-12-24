import type { BoxDef, EnemyDef, JumpPadDef, PickupDef, PortalDef, SwitchDef, ZoneId } from './types';
import { ZONES } from './config';

// Distances below are metres from the start. Forward in Three.js is negative Z.
// Flat sections anchor gates, landing pads and spawns to the same lane as the deck.
const bends: [number, number][] = [
  [0, 0], [20, 0], [41, 3], [54, 3], [65, 7], [75, 7], [91, 3], [115, 3],
  [127, 1], [143, -4], [155, -4], [163, -7], [168, -7], [177, -10], [188, -10],
  [198, -6], [226, -6], [242, -2], [270, 3], [301, 3], [312, 4], [326, 7],
  [334, 10], [355, 10], [366, 6], [380, 6], [402, 2], [417, -2], [435, -4],
  [449, -8], [463, -8], [493, -5], [508, 0], [526, 0], [542, 4], [557, 7],
  [574, 7], [590, 3], [604, -1], [612, -1], [631, -5], [650, -5],
];
export function trackCurveX(z: number): number {
  const t = Math.max(0, -z);
  for (let i = 1; i < bends.length; i++) {
    const [b, end] = bends[i];
    if (t > b) continue;
    const [a, start] = bends[i - 1];
    const r = (t - a) / (b - a);
    return start + (end - start) * r * r * (3 - 2 * r);
  }
  return bends[bends.length - 1][1];
}

export const LEVEL_BOXES: BoxDef[] = [];
export const LEVEL_JUMP_PADS: JumpPadDef[] = [];
export const LEVEL_SWITCHES: SwitchDef[] = [];
export const LEVEL_PORTALS: PortalDef[] = [];
let zone: ZoneId = 'foundry';
function box(s: number, bottom: number, w: number, h: number, d: number, offset: number, extra: Partial<BoxDef> = {}) {
  const b: BoxDef = { x: trackCurveX(-s) + offset, z: -s, y: bottom + h / 2, w, d, h, zone, kind: 'solid', ...extra };
  LEVEL_BOXES.push(b);
  return b;
}
function deck(start: number, end: number, top: number, width: number, offset = 0, extra: Partial<BoxDef> = {}) {
  const h = extra.h ?? 1.25;
  return box((start + end) / 2, top - h, width, h, end - start, offset, {
    detail: 'deck', trimColor: parseInt(ZONES[zone].accentHex.slice(1), 16), ...extra
  });
}
function lift(id: string, a: number, b: number, y: number, w: number, amp: number, speed: number, phase: number, axis: 'x'|'y' = 'x', x=0) {
  deck(a, b, y, w, x, { id, kind: 'moving', moveAxis: axis, moveAmp: amp, moveSpeed: speed, movePhase: phase });
}
function cargo(s: number, y: number, x: number, w=1.45) {
  box(s, y, w, w, w, x, {detail:'crate'});
}
function gate(s: number, y: number, width: number, height = 4.6) {
  for (const side of [-1,1]) box(s, y, 0.78, height, 1.05, side * (width / 2 + 0.39), {detail:'post'});
  box(s, y+height, width+1.56, 0.62, 1.05, 0, {detail:'beam'});
}
function wall(id: string, s: number, y: number, width: number, hp: number) {
  gate(s, y, width);
  box(s, y, width, 4.6, 0.96, 0, {id,kind:'destructible',hp});
}
function laser(id: string, s: number, y: number, width: number, clearance: number, height: number, extra: Partial<BoxDef> = {}) {
  gate(s,y,width);
  box(s,y+clearance,width,height,0.36,0,{id,kind:'laser',trimColor:0xff173c,...extra});
}
function press(id: string, s: number, y: number, amp: number, speed: number) {
  gate(s, y, amp * 2 + 3.3, 4.8);
  box(s, y+0.04, 3.1, 3.7, 1.7, 0, {
    id,kind:'crusher', moveAxis:'x', moveAmp:amp,moveSpeed:speed,movePhase:0,trimColor:0xff471c
  });
}
function checkpoint(s: number, y: number, hint: string, isVictory=false) {
  const checkpointIndex=LEVEL_PORTALS.length;
  LEVEL_PORTALS.push({checkpointIndex, x:trackCurveX(-s), y, z:-s, targetZone:zone, hint, isVictory});
}
function pad(s: number, y: number, land: number, endY: number, boostY: number) {
  LEVEL_JUMP_PADS.push({x:trackCurveX(-s), y:y+0.02, z:-s, radius:1.7, boostY,
    targetX:trackCurveX(-land),targetY:endY,targetZ:-land,zone});
}
function target(id: string, triggerId: string, s: number, y: number, x: number, label: string) {
  LEVEL_SWITCHES.push({id, triggerId, x:trackCurveX(-s)+x, y, z:-s, zone, radius:1.12, label});
}
function bridge(id: string, triggerId: string, a: number, b: number, y: number) {
  deck(a,b,y,6,0,{id,triggerId,kind:'bridge',h:0.42,trimColor:0x38eeff});
}

// 01 · La Fundición enseña una acción a la vez antes de combinar obstáculos.
checkpoint(2,0,'Corre y salta desde la franja amarilla. Dispara al muro agrietado.');
deck(-3,14,0,12);
for (const side of [-1,1]) box(5.5,0,0.5,0.78,16,side*5.75,{detail:'rail'});
deck(16.1,23.8,0.25,7.8,-1.2);
lift('mov_foundry_1',26.4,33.7,0.6,7.1,1.3,1.25,0.4,'x',0.8);
deck(36,54.9,1,12);
wall('wall_foundry_1',40.6,1,10.4,45);
cargo(45.0,1,4.65);
checkpoint(48,1,'Pisa el propulsor azul para cruzar la colada.');
pad(52.6,1,66.5,4.2,15.4);
deck(60,74,4.2,13);
deck(74,83.5,4.2,11.5);
deck(83.5,91,4.2,11.5);
cargo(78.5,4.2,-4.1);
cargo(88.6,4.2,4.1,1.3);
checkpoint(76.5,4.2,'Pasa cuando el láser se apague. Dispara al núcleo rojo para desplegar el puente.');
laser('laser_foundry_pulse',81.7,4.2,9.4,0.03,3.8,{pulsePeriod:3.5,pulseDuty:0.41,pulsePhase:0});
bridge('bridge_foundry_1','foundry_bridge',91,103,4.2);
target('sw_foundry_1','foundry_bridge',98,8.45,0,'Puente de Fundición');
deck(103,116,4.2,13);
cargo(106.5,4.2,-4.8);

// 02 · Dos túneles bajos, ascenso doble y cierre de dos circuitos.
zone='spire';
checkpoint(112,4.2,'Mantén deslizar para pasar por debajo de los dos haces.');
deck(116,130,4.2,12);
deck(130,141,4.2,12);
laser('laser_slide_1',123.4,4.2,10.15,1.22,3.35);
laser('laser_slide_2',135.5,4.2,10.15,1.22,3.35);
deck(144.6,155.7,4.5,12);
cargo(147,4.5,4.5);
checkpoint(148,4.5,'Sube por los dos propulsores y rodea la prensa móvil.');
pad(153,4.5,160.8,9.8,18.4);
deck(157.4,169.7,9.8,12.3);
press('crusher_spire_1',164,9.8,3.5,1.7);
pad(167.6,9.8,177.8,15.2,18.5);
deck(172.5,183.4,15.2,12);
deck(186.3,196,15.2,12);
deck(196,208,15.2,12);
checkpoint(188.5,15.2,'Esquiva el haz móvil. Dispara a los dos blancos de las torres laterales.');
cargo(190,15.2,-4.2);
laser('laser_spire_sweep',194,15.2,10,1.52,0.42,{moveAxis:'y',moveAmp:1.32,moveSpeed:2.15});
for (const side of [-1,1]) {
  const index = side<0?'1':'2';
  box(205, 5.2, 4.5, 16.6, 4, side*10,{detail:'pylon'});
  target('sw_spire_'+index,'spire_gate_'+index,202.65,19.4,side*10, side<0?'Cierre izquierdo':'Cierre derecho');
}
gate(204,15.2,10.4);
for (const i of [1,2]) box(204,15.2,5.2,4.6,0.46,i===1?-2.6:2.6,{
  kind:'laser',id:'laser_gate_'+i,triggerId:'spire_gate_'+i,trimColor:0xff293d,
});
deck(211.5,229.1,15.2,13);

// 03 · Dos rutas. Monolitos rápidos al centro o una cornisa de servicio con suministros.
zone='void';
checkpoint(220,15.2,'Sincroniza los saltos con las plataformas móviles o usa la cornisa izquierda.');
deck(233.2,244.6,15.2,11.5);
lift('mov_void_1',248,256,15.8,7.1,2.75,1.55,0.5);
lift('mov_void_2',259.6,267.7,16.45,7,2.8,1.5,Math.PI);
deck(245.9,252.8,15.52,4.4,-8.7);
deck(255.8,262.7,16.1,4.2,-9.55);
deck(265.7,271.4,16.82,4.4,-8.85);
deck(271.6,284.5,17.25,13);
checkpoint(277,17.25,'Activa el puente y rompe el blindaje de obsidiana.');
bridge('bridge_void_1','void_bridge',284.5,300.5,17.25);
target('sw_void_1','void_bridge',295.5,21.4,0,'Puente del Vacío');
deck(300.5,315.3,17.25,12);
wall('wall_void_1',306,17.25,10.4,75);
deck(318.3,327,18,10.8);
checkpoint(321,18,'Salta desde el propulsor y esquiva el fuego del ejecutor.');
pad(324.8,18,335,23.3,18.5);
deck(330.4,339.8,23.3,9.4);
deck(343,358.5,24.5,14);

// 04 · Compuertas desfasadas, islas escalonadas y montacargas.
zone='reactor';
checkpoint(349,24.5,'Cruza las compuertas por turnos. Espera en el tramo central.');
deck(362.2,382.7,24.5,12.3);
cargo(365.6,24.5,4.5);
for (const i of [1,2]) laser('laser_react_'+i,i===1?369:378,24.5,10.6,0.02,4.3,
  {pulsePeriod:2.8,pulseDuty:0.48,pulsePhase:i===1?0:1.4});
deck(386.4,394.7,24.8,7.6,-1.9);
deck(398.3,407.2,25.4,7.5,1.55);
lift('mov_react_1',410.7,420.4,25.85,8.55,0.83,1.9,0.3,'y',1.25);
deck(424,438,26.2,12.8);
cargo(427,26.2,-4.9);
checkpoint(429,26.2,'Usa el propulsor. Aterriza antes de la prensa y pasa por un lateral.');
pad(435.6,26.2,449.1,30.8,18.2);
deck(445.2,462,30.8,13.6);
press('crusher_react_1',453.7,30.8,3.85,2.1);
checkpoint(458,30.8,'Abre el conducto de plasma con un disparo al núcleo rojo.');
bridge('bridge_react_1','reactor_bridge',462,480,30.8);
target('sw_reactor_1','reactor_bridge',473,35,0,'Conducto de plasma');
deck(480,496.8,30.8,13.6);

// 05 · Combina deslizamiento, salto, movimiento lateral y dos lanzamientos precisos.
zone='citadel';
checkpoint(488,30.8,'Deslízate bajo el primer láser. Salta sobre el siguiente.');
deck(501,528.2,30.8,12);
cargo(505,30.8,-4.3);
laser('laser_cit_slide1',510,30.8,10.2,1.23,3.34);
laser('laser_cit_jump',516.9,30.8,10.2,0.13,0.71);
lift('mov_cit_1',530.8,539.3,31.25,8.8,2.75,1.96,0);
lift('mov_cit_2',543,552.9,32,7.8,3.1,1.84,Math.PI);
deck(557,575.5,33,13.1);
checkpoint(561,33,'Abre la compuerta blindada y busca cobertura frente a las torretas.');
wall('wall_citadel_1',568,33,11.4,90);
cargo(563.8,33,-4.8);
cargo(570.3,33,2.1);
deck(579.6,592,33.4,11.5);
checkpoint(584,33.4,'Encadena los dos propulsores. Cruza el último haz para alcanzar el núcleo.');
pad(589.6,33.4,604.7,38.2,19.2);
deck(600.5,613.9,38.2,11.2);
laser('laser_cit_final_sweep',608,38.2,9.6,1.54,0.48,{moveAxis:'y',moveAmp:1.3,moveSpeed:2.45});
pad(611.8,38.2,629,41.2,18.8);
deck(624,660,41.2,18);
for (const side of [-1,1]) {
  cargo(632.4,41.2,side*5.2,2.35);
  cargo(643.5,41.2,side*6.4,1.7);
}
checkpoint(653,41.2,'Núcleo dimensional alcanzado.',true);

const RAW_ENEMIES: EnemyDef[] = [
  // Zone 1: Foundry
  { id: 'en_f_turret', type: 'turret', x: 3.8, y: 4.2, z: -70, patrolRadius: 0, zone: 'foundry' },
  { id: 'en_f_turret2', type: 'turret', x: -4.25, y: 1.0, z: -44.3, patrolRadius: 0, zone: 'foundry' },
  { id: 'en_f_beast', type: 'beast', x: 0, y: 4.2, z: -85, patrolRadius: 3.6, zone: 'foundry' },

  // Zone 2: Spire
  { id: 'en_s_enforcer', type: 'enforcer', x: 0, y: 20.4, z: -170.8, patrolRadius: 4.4, zone: 'spire' },
  { id: 'en_s_turret', type: 'turret_rapid', x: -3.5, y: 15.2, z: -199, patrolRadius: 0, zone: 'spire' },
  { id: 'en_s_turret2', type: 'turret', x: 3.5, y: 15.2, z: -199, patrolRadius: 0, zone: 'spire' },

  // Zone 3: Void (introduces Tracking Laser Turret & Leaping Cyber-Stalker!)
  { id: 'en_v_enforcer', type: 'enforcer', x: 0, y: 21.7, z: -260, patrolRadius: 5.2, zone: 'void' },
  { id: 'en_v_turret_laser', type: 'turret_laser', x: 4.0, y: 17.25, z: -281, patrolRadius: 0, zone: 'void' },
  { id: 'en_v_stalker', type: 'beast_stalker', x: 0, y: 17.25, z: -311, patrolRadius: 4.0, zone: 'void' },
  { id: 'en_v_enforcer2', type: 'enforcer', x: 0, y: 30.1, z: -346, patrolRadius: 4.6, zone: 'void' },

  // Zone 4: Reactor de Plasma (Rapid Plasma Turret, Stalker & Armored Heavy Mutant!)
  { id: 'en_r_turret_rapid', type: 'turret_rapid', x: -3.8, y: 26.2, z: -433, patrolRadius: 0, zone: 'reactor' },
  { id: 'en_r_enforcer1', type: 'enforcer', x: 0, y: 31.2, z: -406, patrolRadius: 5.0, zone: 'reactor' },
  { id: 'en_r_beast_heavy', type: 'beast_heavy', x: -3.5, y: 30.8, z: -459, patrolRadius: 1.6, zone: 'reactor' },
  { id: 'en_r_turret_laser', type: 'turret_laser', x: 4.2, y: 30.8, z: -486, patrolRadius: 0, zone: 'reactor' },

  // Zone 5: Ciudadela Hiperveloz (All elite variants guarding the final gauntlet!)
  { id: 'en_c_enforcer1', type: 'enforcer', x: 0, y: 37.6, z: -543, patrolRadius: 5.5, zone: 'citadel' },
  { id: 'en_c_stalker', type: 'beast_stalker', x: 2.8, y: 33.0, z: -565.5, patrolRadius: 1.1, zone: 'citadel' },
  { id: 'en_c_turret_rapid', type: 'turret_rapid', x: -4.2, y: 33.0, z: -571, patrolRadius: 0, zone: 'citadel' },
  { id: 'en_c_turret_laser', type: 'turret_laser', x: 4.2, y: 33.0, z: -571, patrolRadius: 0, zone: 'citadel' },
  { id: 'en_c_enforcer2', type: 'enforcer', x: 0, y: 44.2, z: -647, patrolRadius: 5.4, zone: 'citadel' },
  { id: 'en_c_beast_heavy', type: 'beast_heavy', x: 1.7, y: 41.2, z: -642.2, patrolRadius: 2.4, zone: 'citadel' },
];

export const LEVEL_ENEMIES: EnemyDef[] = RAW_ENEMIES.map((e) => ({
  ...e,
  x: Number((e.x + trackCurveX(e.z)).toFixed(2)),
}));

const RAW_PICKUPS: PickupDef[] = [
  // Zone 1: Foundry
  { id: 'pk_f_ammo_1', kind: 'ammo', x: 2.6, y: 0.0, z: -10.5, zone: 'foundry', fortuneOnly: true },
  { id: 'pk_f_hp_1', kind: 'health', x: -2.6, y: 1.0, z: -37.6, zone: 'foundry', fortuneOnly: true },
  { id: 'pk_f_ammo_2', kind: 'ammo', x: 2.8, y: 1.0, z: -48.5, zone: 'foundry' },
  { id: 'pk_f_hp_2', kind: 'health', x: -3.2, y: 4.2, z: -66.0, zone: 'foundry' },
  { id: 'pk_f_ammo_3', kind: 'ammo', x: 2.4, y: 4.2, z: -83.0, zone: 'foundry', fortuneOnly: true },
  { id: 'pk_f_hp_3', kind: 'health', x: 0.0, y: 4.2, z: -106.5, zone: 'foundry', fortuneOnly: true },

  // Zone 2: Spire
  { id: 'pk_s_ammo_1', kind: 'ammo', x: -2.8, y: 4.2, z: -120.5, zone: 'spire', fortuneOnly: true },
  { id: 'pk_s_hp_1', kind: 'health', x: 2.3, y: 4.5, z: -149.0, zone: 'spire' },
  { id: 'pk_s_ammo_2', kind: 'ammo', x: -2.8, y: 9.8, z: -162.0, zone: 'spire', fortuneOnly: true },
  { id: 'pk_s_hp_2', kind: 'health', x: 3.0, y: 15.2, z: -176.5, zone: 'spire', fortuneOnly: true },
  { id: 'pk_s_ammo_3', kind: 'ammo', x: -2.6, y: 15.2, z: -191.0, zone: 'spire' },
  { id: 'pk_s_hp_3', kind: 'health', x: 2.8, y: 15.2, z: -217.0, zone: 'spire', fortuneOnly: true },

  // Zone 3: Void
  { id: 'pk_v_ammo_1', kind: 'ammo', x: -2.8, y: 15.2, z: -239.0, zone: 'void', fortuneOnly: true },
  { id: 'pk_v_hp_1', kind: 'health', x: -9.55, y: 16.1, z: -259, zone: 'void' },
  { id: 'pk_v_ammo_2', kind: 'ammo', x: 1.65, y: 17.25, z: -281.5, zone: 'void', fortuneOnly: true },
  { id: 'pk_v_hp_2', kind: 'health', x: -3.0, y: 17.25, z: -303.0, zone: 'void', fortuneOnly: true },
  { id: 'pk_v_ammo_3', kind: 'ammo', x: 2.5, y: 18, z: -322.0, zone: 'void' },
  { id: 'pk_v_hp_3', kind: 'health', x: -3.4, y: 24.5, z: -348.5, zone: 'void', fortuneOnly: true },

  // Zone 4: Reactor
  { id: 'pk_r_ammo_1', kind: 'ammo', x: -2.8, y: 24.5, z: -366.5, zone: 'reactor', fortuneOnly: true },
  { id: 'pk_r_hp_1', kind: 'health', x: 3.0, y: 26.2, z: -429.5, zone: 'reactor' },
  { id: 'pk_r_ammo_2', kind: 'ammo', x: -3.0, y: 26.2, z: -432.5, zone: 'reactor', fortuneOnly: true },
  { id: 'pk_r_hp_2', kind: 'health', x: 3.2, y: 30.8, z: -451.0, zone: 'reactor', fortuneOnly: true },
  { id: 'pk_r_ammo_3', kind: 'ammo', x: -3.2, y: 30.8, z: -485.0, zone: 'reactor' },
  { id: 'pk_r_hp_3', kind: 'health', x: 3.0, y: 30.8, z: -489.0, zone: 'reactor', fortuneOnly: true },

  // Zone 5: Citadel
  { id: 'pk_c_ammo_1', kind: 'ammo', x: 2.8, y: 30.8, z: -506.0, zone: 'citadel', fortuneOnly: true },
  { id: 'pk_c_hp_1', kind: 'health', x: -3.4, y: 33.0, z: -562.0, zone: 'citadel' },
  { id: 'pk_c_ammo_2', kind: 'ammo', x: 3.4, y: 33.0, z: -562.0, zone: 'citadel', fortuneOnly: true },
  { id: 'pk_c_hp_2', kind: 'health', x: -2.8, y: 33.4, z: -585.5, zone: 'citadel', fortuneOnly: true },
  { id: 'pk_c_ammo_3', kind: 'ammo', x: 2.8, y: 38.2, z: -606.0, zone: 'citadel' },
  { id: 'pk_c_hp_3', kind: 'health', x: -2.3, y: 41.2, z: -630.5, zone: 'citadel' },
];

export const LEVEL_PICKUPS: PickupDef[] = RAW_PICKUPS.map((p) => ({
  ...p,
  x: Number((p.x + trackCurveX(p.z)).toFixed(2)),
}));
