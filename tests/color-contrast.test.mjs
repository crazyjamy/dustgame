import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=n=>readFileSync(new URL('../web/'+n,import.meta.url),'utf8');
const tokens=Object.fromEntries([...read('color-tokens.css').split('@media')[0].matchAll(/(--color-[\w-]+):\s*([^;]+);/g)].map(m=>[m[1],m[2].trim()]));
const color=name=>{let v=tokens['--color-'+name];while(v?.startsWith('var('))v=tokens[v.slice(4,-1)];assert.match(v??'',/^#[0-9a-f]{6}$/i,name);return v;};
const lum=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
const contrast=(a,b)=>{const [x,y]=[lum(color(a)),lum(color(b))].sort((m,n)=>n-m);return (x+.05)/(y+.05);};
const check=(min,pairs)=>{for(const [a,b] of pairs)assert.ok(contrast(a,b)>=min,`${a} / ${b} ${contrast(a,b).toFixed(2)}:1 < ${min}`);};
const surfaces=['surface-page','surface-panel','surface-raised','surface-tag','surface-hover','surface-pressed'];
test('읽는 글자는 모든 불투명 면에서 4.5:1 이상이다',()=>{
 for(const t of ['text-primary','text-reading','text-secondary','link','action-primary','reward','benefit','currency-sparkle'])check(4.5,surfaces.map(s=>[t,s]));
});
test('버튼과 상태 면의 글자는 올림·누름에서도 4.5:1 이상이다',()=>{
 for(const k of ['primary','accent','neutral'])check(4.5,['','-hover','-pressed'].map(s=>['button-on-'+k,'button-'+k+s]));
 check(4.5,[...['','-hover','-pressed'].map(s=>['on-reward','reward'+s]),['action-on-primary','action-primary'],['button-on-disabled','button-disabled'],['button-disabled-detail','button-disabled'],['error-text','error-surface'],['success-text','success-surface'],['benefit','benefit-surface']]);
});
test('포커스, 진행 막대와 카드 위 조작 경계는 3:1 이상이다',()=>{
 check(3,[...surfaces.map(s=>['focus',s]),['progress-fill','progress-track'],['progress-track','surface-raised'],['border-control','surface-panel'],['border-control','surface-raised']]);
});
test('흐리게 하는 처리는 읽는 글자에 겹치지 않는다',()=>{
 assert.match(read('star-detail.css'),/\.star-stages \.unseen \{opacity:1;filter:none;color:var\(--color-text-secondary\)\}/);
 assert.match(read('action-surfaces.css'),/#modal \.reader-navigation \.reader-count \{\s*opacity: 1;/);
 assert.match(read('notebook-layout.css'),/\.nari-track li\.is-next > span \{background:var\(--color-action-primary\);color:var\(--color-action-on-primary\)\}/);
});
