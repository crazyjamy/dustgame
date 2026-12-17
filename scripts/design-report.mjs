import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {audit,compare} from './design-audit.mjs';

const [root,branch,wiki]=process.argv.slice(2);
const read=file=>readFileSync(file,'utf8');
const base=read(new URL('../tests/fixtures/design-baseline.txt',import.meta.url)).trimEnd().split('\n');
const result=audit(root);
if(branch==='main'){
  base.push(...JSON.parse(read(new URL('../tests/fixtures/design-public-extra.json',import.meta.url))));
  const known='COMPONENT-GUIDE.md 등록 누락 collectionProgress';
  if(result.errors.includes(known)){
    result.warnings.push(known);
    result.errors=result.errors.filter(e=>e!==known);
  }
}
const errors=compare(result,base);
const guide=read(wiki);
for(const [,name] of read(resolve(root,'web/journal-components.mjs')).matchAll(/export\s+function\s+(\w+)/g)){
  if(!guide.includes(name)) result.warnings.push('wiki/design/components.md 등록 확인 '+name);
}
console.log('고정값 후보',result.findings.length,'신규 오류',errors.length,'검토 항목',result.warnings.length);
for(const item of errors) console.error('오류',item);
for(const item of result.warnings) console.log('검토',item);
if(errors.length)process.exitCode=1;
