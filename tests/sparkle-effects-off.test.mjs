import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';

const rules=[];
for(const name of ['dust.css','dust-growth.css'])
 postcss.parse(readFileSync(new URL('../web/'+name,import.meta.url),'utf8')).walkRules(r=>rules.push(r));
const value=(rule,prop)=>rule.nodes.find(n=>n.prop===prop)?.value;

test('turning sparkle effects off stops every looping twinkle on the galaxy screen',()=>{
 const off=rules.filter(r=>/simple-effects/.test(r.selector)&&!/:not\([^)]*simple-effects/.test(r.selector)&&value(r,'animation')==='none').map(r=>r.selector).join('\n');
 for(const target of ['.rg-prop','.glow-aura','.glow-glyph','.selection-aura'])assert.ok(off.includes(target),target);
});
test('the selected star keeps its light and stars keep their slow movement',()=>{
 const off=rules.filter(r=>r.selector.includes('html.simple-effects'));
 for(const r of off.filter(r=>r.selector.includes('.selection-aura'))){
  assert.equal(value(r,'display'),undefined);
  assert.equal(value(r,'opacity'),undefined);
 }
 assert.ok(rules.some(r=>r.selector.includes('.room-dust.selected .selection-aura')&&value(r,'opacity')==='1'));
 for(const r of off)assert.doesNotMatch(r.selector,/\.dust-lift|\.dust-body|\.dust-shadow|\.gold-slot/);
});
