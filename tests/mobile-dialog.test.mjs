import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read = name => readFileSync(new URL('../web/'+name,import.meta.url),'utf8');
test('mobile-only full-screen modal layout is loaded after existing modal styles',()=>{
 const html=read('index.html'), css=read('mobile-dialog.css');
 assert.ok(html.indexOf('mobile-dialog.css')>html.indexOf('star-detail.css'));
 assert.match(css,/@media \(max-width: 767px\)/);
 assert.match(css,/#modal\[data-presentation="page"\] > \.modal-card\s*\{[^}]*max-width: none;[^}]*height: 100%;[^}]*border-radius: var\(--radius-flat\)/s);
 for(const side of ['top','bottom','left','right']) assert.ok(css.includes('safe-area-inset-'+side));
 assert.match(css,/position: sticky;\s*bottom: 0;/);
});
test('shared modal chooses page or compact on each open including confirmations and rewards',()=>{
 const source=read('dust.mjs');
 assert.match(source,/dialog\.dataset\.presentation=compact\|\|compactContent\?'compact':'page'/);
 for(const marker of ['.merge-confirm','.merge-complete','.star-greeting','.returned-dust','.desk-return-seal','.trip-return','.observation-birth','#confirmReset','#applyImport','#nicknameForm','[data-final-confirm]']) assert.ok(source.includes(marker));
 assert.equal((source.match(/\{compact:true\}/g)||[]).length,2);
});

test('standalone Nari furniture pages can scroll their modal body and clear the bottom inset',()=>{
 const css=read('mobile-dialog.css');
 const pages=':is(.furniture-mission-dialog, .furniture-quest-dialog) > .modal-body';
 const rules=css.split(pages).slice(1).map(rule=>rule.slice(0,rule.indexOf('}')));
 assert.ok(rules.some(rule=>rule.includes('overflow-y: auto')));
 assert.ok(rules.some(rule=>rule.includes('var(--space-section) + env(safe-area-inset-bottom, 0px)')));
});
test('Nari and Lumi notebooks scroll their tab panel to the bottom edge on mobile',()=>{
 const css=read('mobile-dialog.css');
 assert.match(css,/\.modal-card:is\(\.quest-guide-dialog, \.trip-book-dialog\) > \.modal-body\s*\{\s*padding-block-end: 0;/);
 assert.match(css,/:is\(\.trip-book-dialog \.trip-book-content, \.quest-guide-dialog \[role="tabpanel"\]:not\(\[hidden\]\)\):not\(#postcardKindPanel\)\s*\{\s*padding-block-end: calc\(var\(--space-panel\) \+ var\(--space-section\) \+ env\(safe-area-inset-bottom, 0px\)\);/);
});
test('iOS native tab bar and web layout share one bottom offset and height',()=>{
 const swift=readFileSync(new URL('../ios/App/App/GameTabBar.swift',import.meta.url),'utf8');
 const bridge=readFileSync(new URL('../mobile/tab-bar.mjs',import.meta.url),'utf8');
 assert.match(swift,/bottomAnchor\.constraint\(equalTo: safeArea\.bottomAnchor, constant: 13\)/);
 assert.match(swift,/bottomAnchor\.constraint\(lessThanOrEqualTo: host\.bottomAnchor, constant: -8\)/);
 assert.match(swift,/heightAnchor\.constraint\(equalToConstant: 62\)/);
 assert.ok(bridge.includes("'max(8px, calc(env(safe-area-inset-bottom, 0px) - 13px))'"));
 assert.match(bridge,/setProperty\('--floating-nav-height', '62px'\)/);
 assert.match(bridge,/setProperty\('--floating-nav-bottom', navBottom\)/);
 // 받을 보상 안내가 붙은 aria-label이 네이티브 탭 이름이 되지 않게 화면의 메뉴 이름을 먼저 쓴다(UX 14-5).
 assert.match(bridge,/titles: buttons\.map\(button => button\.querySelector\('\.nav-label'\)\?\.textContent\.trim\(\) \|\|/);
});
