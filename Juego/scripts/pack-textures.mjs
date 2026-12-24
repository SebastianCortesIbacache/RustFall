import sharp from 'sharp';
import { mkdir, stat, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { parse } from 'node:path';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
// Preserve source art. The runtime uses WebP variants sized for their projected area.
const groups = [
  [/^home_bg/, 2160, 90],
  [/^rustfall_logo/, 1536, 94],
  [/^runner_/, 720, 91],
  [/^skybox_/, 2048, 90],
  [/^floor_/, 1536, 91],
  [/^weapon_/, 1344, 91],
  [/^arch_|^lava_|^pipe_|^prop_(crates_sheet|jump_pad|destructible_wall|trim_lights)/, 1024, 88],
  [/^projectile_|^enemy_/, 640, 88],
  [/^prop_|^portal_/, 896, 89],
  [/^decal_|^fx_/, 1024, 94],
  [/.*/, 512, 90],
];
const todo = [];
let prev = 0, next = 0, before = 0, after = 0;
for (const dir of ['textures','ui']) {
  const output = 'assets/optimized/' + dir;
  await mkdir(output,{recursive:true});
  for (const file of await readdir('assets/' + dir)) {
    const name = parse(file).name;
    if (name === 'start_screen' || !/\.(png|jpeg|jpg)$/i.test(file)) continue;
    const [,width,quality] = groups.find(([test])=>test.test(name));
    const input = 'assets/' + dir + '/' + file;
    todo.push(async()=>{
      const src = sharp(input);
      const info = await src.metadata();
      const out = await src.resize({width,withoutEnlargement:true})
        .webp({quality,effort:4,smartSubsample:true,alphaQuality:96})
        .toFile(output + '/' + name + '.webp');
      prev += (await stat(input)).size;
      next += out.size;
      before += info.width * info.height;
      after += out.width * out.height;
    });
  }
}
const count = todo.length;
await Promise.all(Array.from({length:3},async()=>{while(todo.length)await todo.pop()()}));
const mb = n => (n / 1048576).toFixed(1);
console.log(count + ' imágenes. ' + mb(prev) + ' → ' + mb(next) + ' MiB. ' + Math.round((1-after/before)*100) + '% menos píxeles.');
