import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import postcss from 'postcss';

const read=name=>readFileSync(new URL('../web/'+name,import.meta.url),'utf8');

test('게임 화면의 글자와 이미지는 선택·복사할 수 없고 별명 칸만 예외다',()=>{
  const js=read('dust.mjs');
  assert.ok(js.includes("const copyAllowed=target=>Boolean(target?.closest?.('#nicknameInput'));"));
  assert.ok(js.includes("for(const type of ['copy','cut','contextmenu','dragstart'])document.addEventListener(type,e=>{if(!copyAllowed(e.target))e.preventDefault();});"));
  for(const file of ['galaxy-theme.css','galaxy-theme-3.css']){
    const rules=new Map();
    postcss.parse(read(file)).walkDecls(/^(?:-webkit-)?(?:user-select|touch-callout|user-drag)$/,d=>{
      const key=d.parent.selector.replace(/\s+/g,' ');
      rules.set(key,{...rules.get(key),[d.prop]:d.value});
    });
    const page=rules.get('html, body');
    assert.equal(page['user-select'],'none',file);
    assert.equal(page['-webkit-user-select'],'none',file);
    assert.equal(page['-webkit-touch-callout'],'none',file);
    assert.equal(rules.get('img, svg')['-webkit-user-drag'],'none',file);
    const open=[...rules].filter(([,v])=>['text','auto','all'].includes(v['user-select'])).map(([k])=>k);
    assert.deepEqual(open,['input, textarea, select','#nicknameInput'],file);
  }
});
