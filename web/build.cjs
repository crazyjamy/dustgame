// Build only the hosted game. Native builds continue to use the source modules.
const {execFileSync} = require('node:child_process');
const {cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync} = require('node:fs');
const {createHash} = require('node:crypto');

process.chdir(__dirname);
const html = readFileSync('index.html','utf8');
const entries = [...html.matchAll(/<script type="module" src="([^"]+)"><\/script>/g)];
if (!entries.length || !entries[0][1].startsWith('dust.mjs?')) throw Error('Missing game entry');
const input = entries.map(([,src]) => 'import "./'+src.split('&amp;')[0]+'";').join('\n');
const bundle = execFileSync('esbuild', [
  '--bundle','--format=esm','--target=es2022','--minify','--charset=utf8','--keep-names',
  '--external:./native-share-save.mjs','--external:./native-merge-haptics.mjs'
], {input, maxBuffer: 8*1024*1024});
const name = 'game-'+createHash('sha256').update(bundle).digest('hex').slice(0,16)+'.mjs';
mkdirSync('dist',{recursive:true});
for (const file of readdirSync('.')) {
  if (file === 'index.html') continue;
  if (!['assets','VERSION.json','.nojekyll'].includes(file) && !/\.(css|html|mjs|svg)$/.test(file)) continue;
  cpSync(file,'dist/'+file,{recursive:true});
}
writeFileSync('dist/'+name,bundle);
let page = html;
for (const [tag] of entries) page = page.replace(tag,'');
page = page.replace('</head>', '<script type="module" src="'+name+'"></script></head>');
writeFileSync('dist/index.html',page);
console.log('Web entry:', name, bundle.length, 'bytes');
