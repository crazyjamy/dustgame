import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
const web=new URL('../web/',import.meta.url);
const ui=readFileSync(new URL('dust.mjs',web),'utf8');
test('게임 설명의 엽서 위치는 모은 별의 실제 탭 이름과 같다',()=>{
 const [,ko,en]=ui.match(/\['postcards','mail',tripCopy\('([^']+)','([^']+)'\)\]/);
 assert.ok(ui.includes(`받은 엽서는 모은 별의 ‘${ko}’에서 다시 볼 수 있어요.`));
 assert.ok(ui.includes(`Find your postcards in Collection → ${en}.`));
});
test('받침 있는 별·설치물 뒤에는 ‘이에요’를 쓴다',()=>{
 for(const file of readdirSync(web).filter(n=>n.endsWith('.mjs')))
  assert.doesNotMatch(readFileSync(new URL(file,web),'utf8'),/(?:별|설치물)예요/,file);
});
test('꾸미기 물건은 ‘설치물’로만 부른다',()=>{
 for(const file of readdirSync(web).filter(n=>/\.(mjs|html|css)$/.test(n)))
  assert.doesNotMatch(readFileSync(new URL(file,web),'utf8'),/가구/,file);
});
