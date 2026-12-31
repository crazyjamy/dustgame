import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=n=>readFileSync(new URL('../web/'+n,import.meta.url),'utf8');
test('전체 화면 창은 이름과 상관없이 한 가지 바탕을 쓴다',()=>{
 const css=read('card-surfaces.css');
 assert.match(css,/#modal\[data-presentation="page"\] > \.modal-card \{ background: var\(--color-surface-panel\); \}/);
 assert.match(css,/\[data-section-title\] \{[^}]*font-weight: var\(--type-weight-bold\)/);
});
test('카드 아래 링크와 이동 링크는 같은 모양(detail-link)을 쓴다',()=>{
 const src=read('dust.mjs');
 for(const [,c] of src.matchAll(/class="([^"]*\b(?:card-footer-action|distant-more)\b[^"]*)"/g))assert.match(c,/\bdetail-link\b/,c);
 assert.doesNotMatch(read('star-detail.css'),/card-footer-action::after\s*\{\s*content:\s*none/);
});
test('화면 탭은 page-tabs 하나로 그리고 아이콘을 넣지 않는다',()=>{
 const src=read('dust.mjs')+read('galaxy-looks.mjs');
 assert.equal((src.match(/class="page-tabs[ "]/g)||[]).length,5);
 for(const [,c] of src.matchAll(/class="([^"]*)" role="tablist"/g))assert.match(c,/^page-tabs |album-filters/);
 for(const id of ['collection-tab-','storage-tab-','shop-tab-']){const at=src.indexOf('<button id="'+id);assert.doesNotMatch(src.slice(at,src.indexOf('</button>',at)),/uiIcon/);}
 assert.match(read('card-surfaces.css'),/\[data-disclosure="card"\]\[data-disclosure\] > summary \{ min-block-size: 3\.5rem; \}/);
});
test('상점도 탭이 맨 위이고 확장·모아 카드는 은하계 꾸미기 탭 안에 있다',()=>{
 const src=read('dust.mjs'),shop=src.slice(src.indexOf('function renderShop(){'),src.indexOf('function renderHeader('));
 assert.match(shop,/return `<div class="page-tabs collection-tabs shop-tabs"/);
 assert.match(shop,/shopTab==='furniture'\?`\$\{shopGalaxyCard\(room,next\)\}\$\{fairyShopCard\(\)\}\$\{studioCover\(\)\}/);
 assert.match(src,/if\(b\.dataset\.page==='shop'&&!b\.closest\('\.navigation'\)\)shopTab='furniture';/);
});
test('QA-053·054 짧은 화면 탭과 좁은 영어 상점 필터도 최소 누름 폭을 지킨다',()=>{
 const minimum='min-inline-size: var(--size-reading-target)';
 for(const [file,selector] of [
  ['card-surfaces.css','.page-tabs > button'],
  ['shop-compact.css','#main:lang(en) .furniture-filters.selection-filters > .filter-choice']
 ]){
  const rule=read(file).split(selector+' {')[1].split('}')[0];
  assert.ok(rule.includes(minimum),selector);
 }
});
