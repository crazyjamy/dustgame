import test from 'node:test';
import assert from 'node:assert/strict';
import {storyNavigation} from '../web/story-navigation.mjs';

for(const [position,count] of [[1,1],[1,3],[2,3],[3,3]]){
  test(`reader keeps all controls at ${position}/${count}`,()=>{
    const html=storyNavigation((ko,en)=>en,position>1 && 'data-prev',position<count && 'data-next','Growth stories',position,count);
    const buttons=html.match(/<button[^>]+>/g);
    assert.equal(buttons.length,3);
    assert.equal(buttons[0].includes('disabled'),position===1);
    assert.equal(buttons[2].includes('disabled'),position===count);
    assert.equal(buttons[0].includes('data-prev'),position>1);
    assert.equal(buttons[2].includes('data-next'),position<count);
    assert.match(buttons[1],/data-reader-list/);
    assert.match(buttons[1],/aria-label="Story list · /);
    assert.match(html,/data-icon="journal"[^>]+aria-hidden="true".*<\/svg>List<\/span>/s);
    assert.ok(html.includes(`${position} / ${count}`));
  });
}

test('reader groups controls with related spacing and keeps one gap before inline actions',async()=>{
  const {readFile}=await import('node:fs/promises');
  const css=await readFile(new URL('../web/action-surfaces.css',import.meta.url),'utf8');
  const dock=css.match(/\.story-reader-page > \.reader-navigation\.story-page-nav \{([^}]+)\}/)[1];
  assert.match(dock,/var\(--size-reading-target\) minmax\(0, 8rem\) var\(--size-reading-target\)/);
  assert.match(dock,/justify-content: center/);
  assert.match(dock,/gap: var\(--space-related\)/);
  assert.match(css,/p\.story-body:has\(\+ .button\) \{\s*margin-block-end: 0/);
  assert.match(css,/p\.story-body \+ .button \{\s*margin-block-start: var\(--space-action\)/);
});

test('afterwords use the reader list to return to shared stories and keep the galaxy action',async()=>{
  const {readFile}=await import('node:fs/promises');
  const source=await readFile(new URL('../web/dust.mjs',import.meta.url),'utf8');
  const reader=source.slice(source.indexOf('function afterwordBook('),source.indexOf('async function commitPlacement('));
  assert.match(reader,/open:\(\)=>sharedStoryBook\(uid\)/);
  assert.match(reader,/data-afterword-room=/);
  assert.doesNotMatch(reader,/data-shared-story=/);
});
