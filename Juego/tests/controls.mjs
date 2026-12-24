import {join} from 'node:path';
import {mkdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {launch,inspectPage} from './browser.mjs';
import {serve} from '../scripts/serve.mjs';

const out=process.argv[2];
const server=await serve(0,true);
let browser;
const open=async page=>{
  await page.goto(server.url,{timeout:120000});
  await page.waitForFunction(()=>window.game&&window.debugGame,undefined,{timeout:120000});
};
const capture=async(page,name)=>{
  if(out)await page.screenshot({path:join(out,name+'.jpg'),type:'jpeg',quality:92});
};
const state=page=>page.evaluate(()=>window.debugGame.screen);
const frames=(page,n=3)=>page.evaluate(async n=>{
  while(n-->0)await new Promise(requestAnimationFrame);
},n);

async function desktop(){
  const page=await browser.newPage({viewport:{width:1366,height:768}});
  const errors=inspectPage(page);
  await page.addInitScript(()=>{
    window.pad={axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false})),mapping:'standard',connected:true};
    Object.defineProperty(navigator,'getGamepads',{configurable:true,value:()=>[window.pad]});
  });
  await open(page);
  const active=()=>page.evaluate(()=>document.activeElement.id||document.activeElement.dataset.zone||document.activeElement.dataset.runner);
  const key=key=>page.keyboard.press(key);
  const setPad=async(buttons=[],axes=[0,0,0,0])=>{
    await page.evaluate(([buttons,axes])=>{
      window.pad.buttons.forEach((b,i)=>{b.pressed=buttons.includes(i)});
      window.pad.axes=axes;
    },[buttons,axes]);
    await frames(page);
  };
  const press=async i=>{await setPad([i]);await setPad()};
  await key('Tab');assert.equal(await active(),'btn-start');
  await key('ArrowDown');assert.equal(await active(),'btn-open-worlds');
  await key('Enter');assert.equal(await active(),'foundry');
  await key('ArrowRight');assert.equal(await active(),'spire');
  await key('Enter');assert.equal(await page.evaluate(()=>debugGame.selectedZone),'spire');
  await key('ArrowLeft');await key('Enter');
  await key('Escape');await frames(page);
  assert.equal(await page.evaluate(()=>debugGame.ui.getMenuView()),'home');
  await press(13);
  assert.equal(await active(),'btn-start');
  await press(13);await press(13);assert.equal(await active(),'btn-open-runners');
  await press(0);assert.equal(await active(),'wuschelkopf');
  await press(15);await press(15);assert.equal(await active(),'crisnow');
  await press(0);assert.equal(await page.evaluate(()=>debugGame.runnerId),'crisnow');
  await capture(page,'pad-runner');
  await press(1);await frames(page);
  await setPad([0]);assert.equal(await state(page),'playing');
  // A held from the menu must not consume the first jump or start the stopwatch.
  assert.equal(await page.evaluate(()=>debugGame.elapsed),0);
  assert.match(await page.locator('#race-start').textContent(),/RT/);
  assert.match(await page.locator('#hud-zoom-pill').textContent(),/LT/);
  await setPad();await setPad([6]);
  assert.equal(await page.evaluate(()=>debugGame.zoomed),true);
  await setPad([6,3]);assert.equal(await page.evaluate(()=>debugGame.zoomLevel),1);
  await setPad();assert.equal(await page.evaluate(()=>debugGame.zoomed),false);
  await press(5);assert.equal(await page.evaluate(()=>debugGame.weapons.activeIndex),1);
  await press(4);assert.equal(await page.evaluate(()=>debugGame.weapons.activeIndex),0);
  await setPad([0,7],[0,-1,.4,.2]);
  const status=await page.evaluate(()=>{
    const g=debugGame;
    return [g.elapsed,g.motion.y,g.weapons.activeAmmo.mag<g.weapons.activeAmmo.maxMag,g.targetYaw,g.motion.vz];
  });
  assert.ok(status[0]>0&&status[1]>0&&status[2]&&status[3]!==0&&status[4]<0,JSON.stringify(status));
  await setPad();await press(9);assert.equal(await state(page),'paused');
  const before=await page.evaluate(()=>debugGame.elapsed);
  await frames(page,5);
  assert.equal(await page.evaluate(()=>debugGame.elapsed),before);
  assert.equal(await page.evaluate(()=>debugGame.radio.active.size),0);
  await press(9);assert.equal(await state(page),'playing');
  await page.evaluate(()=>{window.pad.connected=false});
  await frames(page);
  assert.equal(await state(page),'paused','Desconectar el mando debe pausar la carrera');
  assert.match(await page.locator('#hud-zoom-pill').textContent(),/RUEDA/);
  await page.evaluate(()=>{window.pad.connected=true});
  await frames(page);await key('p');assert.equal(await state(page),'playing');
  await key('p');assert.equal(await state(page),'paused');
  await page.locator('#btn-menu').click();assert.equal(await state(page),'title');
  await page.locator('#btn-open-settings').click();
  await key('Tab');
  assert.ok(await page.evaluate(()=>!!document.activeElement.closest('#settings-overlay')));
  await press(1);
  assert.equal(await page.locator('#settings-overlay').isVisible(),false);
  await page.locator('#btn-open-worlds').click();
  await page.locator('[data-mode=practice]').click();
  await page.locator('#btn-worlds-play').click();
  await key('Space');
  await page.waitForFunction(()=>debugGame.elapsed>0);
  await key('t');await frames(page);
  assert.equal(await page.evaluate(()=>debugGame.elapsed),0);
  await page.evaluate(()=>window.dispatchEvent(new Event('blur')));
  assert.equal(await state(page),'paused');
  await capture(page,'pause');
  await page.locator('#btn-menu').click();
  await page.locator('#btn-open-runners').click();
  await page.locator('[data-runner=ospen]').click();
  await page.locator('#btn-runners-play').click();
  await frames(page,4);
  const ability=page.locator('#hud-ability-status');
  assert.equal(await ability.textContent(),'C + ESPACIO');
  await press(5);
  assert.equal(await ability.textContent(),'B + A');
  await key('1');await frames(page);
  assert.equal(await ability.textContent(),'C + ESPACIO');
  assert.deepEqual(errors,[]);
  console.log('OK · Teclado, mando estándar emulado, selección, mira, armas, salto, pausa y reinicio.');
  await page.close();
}

async function mobile(){
  const page=await browser.newPage({viewport:{width:844,height:390},deviceScaleFactor:1,hasTouch:true,isMobile:true});
  const errors=inspectPage(page);
  await open(page);await capture(page,'mobile-home');
  await page.tap('#btn-open-runners');await capture(page,'mobile-runners');
  await page.tap('.runner-card[data-runner=crisnow]');await page.tap('#btn-runners-play');
  await frames(page,6);await capture(page,'mobile-play');
  assert.ok(await page.locator('#touch-pad').isVisible());
  const cdp=await page.context().newCDPSession(page);
  const touch=(type,touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
  const center=async(type,id)=>{
    const b=await page.locator('#touch-pad [data-action='+type+']').boundingBox();
    return {id,x:b.x+b.width*.5,y:b.y+b.height*.5};
  };
  const stick={id:1,x:119,y:222};
  await touch('touchStart',[{...stick,y:288}]);
  await touch('touchMove',[stick]);
  await frames(page,4);
  await touch('touchStart',[stick,await center('jump',2),await center('fire',3)]);
  await frames(page,4);
  const move=await page.evaluate(()=>{
    const g=debugGame;
    return [g.touch.forward,g.touch.jump,g.touch.fire,g.motion.y,g.weapons.activeAmmo.mag<g.weapons.activeAmmo.maxMag];
  });
  assert.ok(move[0]>.7&&move[1]&&move[2]&&move[3]>0&&move[4],JSON.stringify(move));
  await touch('touchEnd',[]);await frames(page);
  assert.deepEqual(await page.evaluate(()=>[debugGame.touch.forward,debugGame.touch.jump,debugGame.touch.fire]),[0,false,false]);
  await page.tap('#btn-pause');assert.equal(await state(page),'paused');
  await capture(page,'mobile-pause');
  await page.setViewportSize({width:390,height:844});await frames(page);
  await capture(page,'portrait-pause');
  await page.tap('#btn-resume');await frames(page);
  await capture(page,'portrait-play');
  await page.tap('#btn-pause');await page.tap('#btn-menu');await frames(page);
  await capture(page,'portrait-home');
  await page.tap('#btn-open-worlds');await capture(page,'portrait-worlds');
  await page.tap('[data-mode=trial]');await page.tap('[data-zone=citadel]');await page.tap('#btn-worlds-play');
  assert.equal(await page.evaluate(()=>debugGame.currentZone),'citadel');
  assert.deepEqual(errors,[]);
  console.log('OK · Pantalla táctil emulada, tres dedos a la vez, rotación y cambio de zona.');
  await page.close();
}
try{
  if(out)await mkdir(out,{recursive:true});
  browser=await launch();
  if(process.argv[3]!=='mobile')await desktop();
  if(process.argv[3]!=='desktop')await mobile();
}finally{await browser?.close();server.close()}
