"""Compile the supplied library to level-matched mono cues and streaming stereo tracks.
Requires Python, numpy and ffmpeg. The project keeps ready-made output under assets.
"""
from pathlib import Path
import subprocess as sp
import wave
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
LIB = ROOT.parent / 'audio'
OUT = ROOT / 'assets' / 'audio' / 'mix'
OUT.mkdir(parents=True, exist_ok=True)
RATE = 32000
clips = {f.stem: f for f in LIB.rglob('*.mp3') if 'music' not in f.parts}
records = []
def source(key):
    data = sp.check_output(['ffmpeg','-v','error','-i',str(clips[key]),'-ac','1','-ar',str(RATE),'-f','f32le','-'])
    return np.frombuffer(data,dtype='<f4').astype(np.float64)

def write(key,a,seconds=2.5,level=-17,trim=True,tail=0.038,loop=False):
    a=np.asarray(a,dtype=np.float64).copy()
    if trim:
        loud=np.where(abs(a)>np.max(abs(a))*.028)[0]
        a=a[max(0,loud[0]-190):loud[-1]+int(.12*RATE)]
    a=a[:int(seconds*RATE)]
    # Remove offset, tame short peaks and protect the beginning of fast transients.
    a-=np.mean(a)
    a*=min(1.35/np.max(abs(a)),10**(level/20)/np.sqrt(np.mean(a*a)))
    a=np.tanh(a)*.82
    if not loop:
        a[:48]*=np.linspace(0,1,48)
        end=min(len(a)//2,int(RATE*tail))
        a[-end:]*=np.linspace(1,0,end)
    with wave.open(str(OUT/(key+'.wav')),'wb') as f:
        f.setparams((1,2,RATE,len(a),'NONE','not compressed'))
        f.writeframes(np.round(a*32767).astype('<i2').tobytes())
    records.append((key,len(a)/RATE,float(np.max(abs(a)))))
    assert np.isfinite(a).all() and .025<np.max(abs(a))<.85, key

weapons=['blaster_fire','blaster_impact_metal','blaster_equip','shotgun_fire','shotgun_reload','shotgun_shell_drop',
 'rocket_fire','rocket_reload','rocket_explosion','railgun_fire','railgun_reload','railgun_impact_metal',
 'grenade_fire','grenade_reload','grenade_bounce','grenade_explosion',
 'chaingun_reload','chaingun_spin_down','chaingun_spin_up','chaingun_shell_drop',
 'bullet_impact_metal','bullet_ricochet','hit_armor']
for key in weapons:
    write(key,source(key),level=-15.3 if key.endswith(('_fire','explosion')) else -17.6)
for key in ['back','click','hover','play_start','select','character_confirm','menu_open','menu_close','slider_tick','notification','error']:
    write('ui_'+key,source('ui_'+key),.76,-19)
for runner in ['wuschelkopf','ospen','crisnow','nocode']:
    for name,suffix,dur in [('takeoff','jump_takeoff',.48),('land','jump_land',.62),('slide','slide',.68),
        ('hurt','expr_02_hurt',1.16),('critical','expr_03_hurt_low_hp',1.46),('fall','expr_07_death_lava',1.24),
        ('death','expr_09_death_enemy',1.48),('effort','expr_10_jump',.8),('dash','expr_11_dash_slide',.87)]:
        write(runner+'_'+name,source(runner+'_'+suffix),dur,-18,tail=.118 if 'expr' in suffix else .056)
    for i,kind in enumerate(['walk','run']):
        a=source(runner+'_'+kind)
        loud=np.argmax(np.convolve(a*a,np.ones(320),'same')[:int(.72*RATE)])
        start=max(0,loud-int(.04*RATE))
        write(runner+'_step'+str(i),a[start:],.216,-17.5,tail=.054)
# Additional one-shots and room tone from Sound. Edit only the isolated recordings.
def recording(name):
    original=LIB/'sound'/f'{name}.wav'
    data=sp.check_output(['ffmpeg','-v','error','-i',str(original),'-ac','1','-ar',str(RATE),'-f','f32le','-'])
    return np.frombuffer(data,dtype='<f4').astype(np.float64)

def splice(a,start,end):
    return a[round(RATE*start):round(RATE*end)].copy()

bank=recording('impactos')
write('launch',splice(bank,0,1.24),1.05,-15.4)
write('pulse_warn',splice(bank,1.96,2.66),.64,-20.0)
write('gate',recording('cierre'),.86,-16)
write('press',splice(bank,3.94,5.64),1.34,-16.5,tail=.17)
beam=recording('rayo')
write('bolt',beam[::2],.29,-18)
write('laser_lock',splice(bank,11.07,11.97),.82,-20,tail=.093)
write('laser_burst',beam,.72,-15.8)
write('beast',recording('bestia'),1.18,-16)
write('dry',splice(bank,15.94,16.4),.32,-19)
write('collapse',recording('muro'),1.53,-16.5,tail=.16)
write('recovery',splice(bank,19.86,21.34),1.28,-16.8,tail=.12)
write('relay',splice(bank,22.95,23.63),.67,-20)
write('chain',recording('rafaga'),.28,-16.6,tail=.065)
write('dash',recording('aire'),.7,-17)
write('radio',splice(bank,28.14,29.2),.63,-18.5)
ambient=recording('atmosfera')
for name,start,level in [('wind',.35,-19.0),('factory',12.4,-19.0)]:
    # Equal-power splice inside an unchanging bed. The wrap is sample-continuous.
    room=splice(ambient,start,start+11.15)
    half=round(.72*RATE)
    f=np.linspace(0,np.pi/2,half)
    room[-half:]=room[-half:]*np.cos(f)+room[:half]*np.sin(f)
    write(name,room[half:],11,level,trim=False,loop=True)
print(len(records),'cues ·',round(sum(length for _,length,_ in records),2),'seconds · peak',round(20*np.log10(max(peak for _,_,peak in records)),2),'dBFS')
for key,number,gain in [('foundry','05',-3),('spire','02',-3),('void','03',-2),('reactor','04',-1.5),('citadel','06',-3.0)]:
    track=next((LIB/'music/ingame/final_faded').glob('ingame_'+number+'*.mp3'))
    sp.run(['ffmpeg','-y','-v','error','-i',str(track),'-af',f'volume={gain}dB','-c:a','libmp3lame','-b:a','160k','-map_metadata','-1',str(OUT/(key+'.mp3'))],check=True)
    print(key,track.name)
