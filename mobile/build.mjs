import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const repo = new URL('../', import.meta.url);
// 웹 게임 원본은 web/, 앱에 넣을 결과물은 www/에 만듭니다.
const root = new URL('web/', repo);
const output = new URL('www/', repo);
const entryFiles = new Set(['favicon.svg', 'VERSION.json']);
const gameFiles = (await readdir(root, { withFileTypes: true }))
  .filter(file => file.isFile() && !file.name.startsWith('.'))
  .map(file => file.name)
  .filter(name => entryFiles.has(name) || /\.(css|mjs)$/.test(name));

await rm(output, { recursive: true, force: true });
await mkdir(output);
const index = await readFile(new URL('index.html', root), 'utf8');
const mobileIndex = index
  .replace(/<!-- web-analytics:start -->[\s\S]*?<!-- web-analytics:end -->\s*/g, '')
  .replace('</body>', '<script type="module" src="./native-tab-bar.mjs"></script><script type="module" src="./native-tonight-widget.mjs"></script></body>');
await Promise.all([
  writeFile(new URL('index.html', output), mobileIndex),
  ...gameFiles.map(name => cp(new URL(name, root), new URL(name, output))),
  cp(new URL('assets/', root), new URL('assets/', output), { recursive: true }),
  build({
    entryPoints: {
      'native-share-save': fileURLToPath(new URL('./share-save.mjs', import.meta.url)),
      'native-merge-haptics': fileURLToPath(new URL('./merge-haptics.mjs', import.meta.url)),
      'native-tab-bar': fileURLToPath(new URL('./tab-bar.mjs', import.meta.url)),
      'native-tonight-widget': fileURLToPath(new URL('./tonight-widget.mjs', import.meta.url)),
    },
    outdir: fileURLToPath(output),
    outExtension: { '.js': '.mjs' },
    bundle: true,
    splitting: true,
    format: 'esm',
    target: ['safari15', 'chrome109'],
  }),
]);

if (process.argv.includes('--ios')) {
  const background = new URL('assets/galaxy-stars.svg', output);
  const svg = await readFile(background, 'utf8');
  await writeFile(background, svg.replace(/^[ \t]*<!-- decorative-constellations:start -->[\s\S]*?<!-- decorative-constellations:end -->\r?\n/m, ''));
}
