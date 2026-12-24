import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const dev = process.argv.includes('--dev');
await build({
  entryPoints: ['src/main.ts'],
  bundle: true,
  platform: 'browser',
  format: 'esm',
  target: 'es2022',
  minify: !dev,
  sourcemap: dev ? 'inline' : false,
  legalComments: 'inline',
  charset: 'utf8',
  outfile: dev?'dist/dev.js':'dist/bundle.js',
  define: { __DEV__: String(dev) },
  logLevel: 'info',
});
