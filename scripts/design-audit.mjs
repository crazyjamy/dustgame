import {readFileSync, readdirSync} from 'node:fs';
import {resolve} from 'node:path';
import postcss from 'postcss';

export function audit(root) {
  const read = file => readFileSync(resolve(root,file),'utf8');
  const files = readdirSync(resolve(root,'web')).sort();
  const guide = read('COMPONENT-GUIDE.md'), html = read('web/index.html');
  const errors = [], findings = [], warnings = [];
  const definitions = new Set(), refs = [];
  const renderers = read('web/journal-components.mjs');
  const names = [...renderers.matchAll(/export\s+function\s+(\w+)/g)].map(m=>m[1]);
  for (const name of names) {
    if (!guide.includes('`'+name+'`')) errors.push('COMPONENT-GUIDE.md 등록 누락 '+name);
  }
  for (const file of files.filter(f=>f.endsWith('.mjs') && f!=='journal-components.mjs')) {
    const code = read('web/'+file);
    for (const name of names) if (new RegExp('(?:function|const)\\s+'+name+'\\b').test(code))
      warnings.push(file+' 공통 렌더러 중복 확인 '+name);
  }
  for (const file of ['color-tokens','motion-tokens','card-surfaces','action-surfaces','journal-components']) {
    if (!html.includes(file+'.css')) errors.push('index.html 스타일 연결 누락 '+file);
  }
  for (const file of files.filter(f=>f.endsWith('.css') && f!=='galaxy-theme.css')) {
    const sheet = postcss.parse(read('web/'+file),{from:file});
    sheet.walkDecls(d=>{
      const {prop,value} = d, selector = d.parent.selector || d.parent.params || '';
      const loc = file+':'+d.source.start.line;
      if (prop.startsWith('--')) definitions.add(prop);
      for (const [,token] of value.matchAll(/var\(\s*(--(?:color|text|type|size|space|radius|motion|line-height)-[\w-]+)\s*\)/g))
        refs.push([token,loc]);
      // A fallback must not mask a misspelled weight token.
      for (const [,token] of value.matchAll(/var\(\s*(--type-weight-[\w-]+)\s*,/g))
        refs.push([token,loc]);
      if (file.endsWith('-tokens.css')) return;
      let rule;
      if (/^(?:min-)?(?:width|height|inline-size|block-size|grid-template-columns)$/.test(prop) &&
          /(?:button|reader-|summary|filter-choice|action|detail-link)/.test(selector) && /\b(?:[1-4]?\d|5[0-2])px\b/.test(value)) rule='터치 크기';
      else if (/^(?:color|background(?:-color)?|border(?:-color)?|fill|stroke)$/.test(prop) && /#[\da-f]{3,8}\b|(?:rgb|hsl)a?\(/i.test(value)) rule='색상';
      else if (/^(?:font-size|font-weight|line-height|border-radius|(?:padding|margin|gap)(?:-[\w-]+)?|row-gap|column-gap|transition|animation)(?:-duration)?$/.test(prop) &&
        /(?:[\d.]+(?:px|rem|ms|s)\b|^[1-9][\d.]*$)/.test(value)) rule=prop;
      if (rule) findings.push({loc,rule,key:[file,selector.replace(/\s+/g,' '),prop,value.replace(/\s+/g,' ')].join(' | ')});
    });
    if(file==='card-surfaces.css') sheet.walkRules(r=>{
      if (/\.(?:nari-|record-list-|chapter-list-)/.test(r.selector))
        warnings.push(file+':'+r.source.start.line+' 화면 전용 선택자 검토');
    });
  }
  for (const [token,loc] of refs) if(!definitions.has(token)) errors.push(loc+' 정의 누락 '+token);
  for(const doc of ['COLOR-TOKENS.md','ICON-GUIDE.md','COMPONENT-GUIDE.md']){
    for(const [,token] of read(doc).matchAll(/`(--[\w-]+\w)`/g))
      if(!definitions.has(token)) errors.push(doc+' 미정의 토큰 '+token);
  }
  return {errors,findings,warnings};
}

export function compare(result,baseline) {
  const remaining = new Map();
  for (const key of baseline) remaining.set(key,(remaining.get(key)||0)+1);
  const errors = [...result.errors];
  for (const {key,loc,rule} of result.findings) {
    if (remaining.get(key)) remaining.set(key,remaining.get(key)-1);
    else errors.push(loc+' '+rule+' 토큰 사용 확인 '+key);
  }
  return errors;
}
