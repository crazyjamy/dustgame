// Regenerate delivery chunks whenever the canonical galaxy-theme.css changes.
// Keep top-level rule boundaries, comments, quotes, bytes and cascade order intact.
import {readFileSync,writeFileSync} from 'node:fs';
const root=new URL('../web/',import.meta.url);
const source=readFileSync(new URL('galaxy-theme.css',root),'utf8');
let depth=0,quote='',comment=false,start=0;
const parts=[];
for(let i=0;i<source.length;i++){
 const c=source[i],n=source[i+1];
 if(comment){if(c==='*'&&n==='/'){comment=false;i++;}continue;}
 if(quote){if(c==='\\'){i++;continue;}if(c===quote)quote='';continue;}
 if(c==='/'&&n==='*'){comment=true;i++;continue;}
 if(c==='"'||c==="'"){quote=c;continue;}
 if(c==='{')depth++;
 if(c==='}'){
  if(--depth<0)throw Error('Unbalanced CSS');
  if(depth===0&&Buffer.byteLength(source.slice(start,i+1))>=70000){parts.push(source.slice(start,i+1));start=i+1;}
 }
}
if(depth||quote||comment)throw Error('Unbalanced CSS');
if(start<source.length)parts.push(source.slice(start));
if(parts.join('')!==source)throw Error('CSS changed');
const names=parts.map((part,i)=>{const name='galaxy-theme-'+(i+1)+'.css';writeFileSync(new URL(name,root),part);return name;});
const index=new URL('index.html',root),html=readFileSync(index,'utf8');
const links=names.map(n=>'<link rel="stylesheet" href="'+n+'?v=final-observation-ui-1">').join('');
const next=html.replace(/(?:<link rel="stylesheet" href="galaxy-theme(?:-\d+)?\.css\?v=[^"]+">)+/,links);
if(next===html&&!html.includes(links))throw Error('Theme links missing');
writeFileSync(index,next);
console.log(names.join(', '));
