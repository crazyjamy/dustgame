import test from 'node:test';
import assert from 'node:assert/strict';
import {english} from '../web/english.mjs';
import {STAGES} from '../web/dust-data.mjs';
test('a level already followed by a dot does not gain a second one',()=>{
 for(const [i,stage] of STAGES.entries()){
  const label=english('Lv.'+(i+1)+' · '+stage),star=english('솔라 '+stage);
  assert.equal(label.split('·').length,2,label);assert.match(label,/^Lv\.\d · [A-Z]/);
  assert.equal(star.split('·').length,2,star);assert.match(star,/^Sola · [A-Z]/);
 }
});
