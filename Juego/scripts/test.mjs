import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('..',import.meta.url)));
const result = await build({
  entryPoints:['tests/physics.ts'], platform:'node', target:'node20',
  format:'esm', bundle:true, write:false, sourcemap:'inline',
});
await import('data:text/javascript;base64,' + Buffer.from(result.outputFiles[0].contents).toString('base64'));
