import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import postcss from 'postcss';
import {audit,compare} from '../scripts/design-audit.mjs';

const web=new URL('../web/',import.meta.url);
const read=name=>readFileSync(new URL(name,web),'utf8');
const scale={regular:400,medium:500,semibold:600,title:650,bold:700,heavy:800};
const weights=new Map(Object.entries(scale).map(([name,n])=>['--type-weight-'+name,n]));

test('글자 굵기 여섯 단계의 이름과 수치를 유지한다',()=>{
  const found=new Map();
  postcss.parse(read('color-tokens.css')).walkDecls(/^--type-weight-/,d=>{
    assert.equal(d.parent.selector,':root');
    assert.ok(!found.has(d.prop),d.prop);
    found.set(d.prop,Number(d.value));
  });
  assert.deepEqual(found,weights);
});

test('테마 원본, 분할 CSS, HTML 스타일에서 숫자 굵기와 미정의 참조를 금지한다',()=>{
  for(const file of readdirSync(web).filter(f=>/\.(css|html)$/.test(f))){
    const source=read(file);
    const styles=file.endsWith('.css')?[source]:Array.from(source.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi),m=>m[1]);
    for(const style of styles){
      postcss.parse(style,{from:file}).walkDecls(d=>{
        const loc=file+':'+d.source.start.line;
        if(d.prop.toLowerCase()==='font-weight'){
          assert.ok(![...weights.values()].includes(Number(d.value)),loc+' 숫자 굵기 '+d.value);
        }
        for(const [,token] of d.value.matchAll(/var\(\s*(--type-weight-[\w-]+)/g)){
          assert.ok(weights.has(token),loc+' 정의 누락 '+token);
        }
      });
    }
  }
  assert.doesNotMatch(read('../tests/fixtures/design-baseline.txt'),/ \| font-weight \| /);
});

test('디자인 검사가 숫자 굵기와 대체값이 있는 미정의 토큰도 보고한다',t=>{
  const root=mkdtempSync(join(tmpdir(),'weight-audit-'));
  t.after(()=>rmSync(root,{recursive:true,force:true}));
  mkdirSync(join(root,'web'));
  for(const file of ['COMPONENT-GUIDE.md','COLOR-TOKENS.md','ICON-GUIDE.md','web/journal-components.mjs']){
    writeFileSync(join(root,file),'');
  }
  writeFileSync(join(root,'web/index.html'),read('index.html'));
  writeFileSync(join(root,'web/color-tokens.css'),read('color-tokens.css'));
  const rules=[...weights.values()].map(n=>'.w'+n+'{font-weight:'+n+' !important}').join('\n');
  writeFileSync(join(root,'web/probe.css'),rules+
    '\n.a{font-weight:var(--type-weight-missing)}.b{font-weight:var(--type-weight-typo, 500)}.c{font-weight:var(--type-weight-title)}');
  const result=audit(root);
  assert.deepEqual(result.errors.map(e=>e.split(' ').at(-1)),['--type-weight-missing','--type-weight-typo']);
  assert.deepEqual(result.findings.map(f=>f.key.split(' | ').at(-1)),[...weights.values()].map(String));
  assert.equal(compare(result,[]).length,weights.size+2);
});
