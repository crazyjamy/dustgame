import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {english} from '../web/english.mjs';
const ui=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
const body=(from,to)=>ui.slice(ui.indexOf(from),ui.indexOf(to,ui.indexOf(from)));
test('the starlight window keeps only observed constellations; trips and the calendar stay with Lumi',()=>{
 const win=body('function windowStory(','function skyButton(');
 assert.doesNotMatch(win,/distantChooser|data-trip-tab|data-distant/);
 assert.match(win,/if\(locked\)return toast\(/);
 assert.match(win,/windowStoryChoice/);assert.match(win,/data-month-read/);assert.match(win,/data-month-card/);
 // 원정과 달력은 루미의 탐험 수첩에 그대로 있다.
 assert.match(ui,/const options=!locked&&!busy&&pet\?distantChooser\(\):'';/);
});
test('the gold timer is a label, and the growth and gold guide stays in settings',()=>{
 const income=body('function selectedIncome(','function updateGoldUI(');
 assert.doesNotMatch(income,/<button|data-economy/);assert.match(income,/role="img"/);
 assert.match(ui,/settingsAction\('gold','성장과 골드 안내','data-economy','arrow'\)/);
 assert.equal(english('12초 뒤 골드'),'Gold in 12s');
 assert.equal(english('8 골드 받기 가능'),'8 gold ready to collect');
});
test('claiming from the shop stays in the shop',()=>{
 const receive=body('async function receiveFurniture(','function sparkleTask(');
 assert.match(receive,/fromShop=page==='shop'&&!\$\('#modal:not\(\.hidden\)'\)/);
 assert.ok(receive.indexOf('else if(fromShop)')<receive.indexOf("openQuestGuide(fromToday?'today':'furniture')"));
});
