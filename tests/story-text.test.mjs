import test from 'node:test';
import assert from 'node:assert/strict';
import {questPage,questNotes,memoryPage} from '../web/field-book.mjs';
import {storySentences,storyParagraph,storyNote} from '../web/story-text.mjs';

test('sentence animation preserves dialogue and all original punctuation and whitespace',()=>{
  const body='솔라는 편지를 그렸어요. “멀리 닿을까?” 루미가 말했어요.\n“천천히 보내보자.” 마지막 인사';
  const sentences=storySentences(body);
  assert.equal(sentences.join(''),body);
  assert.ok(sentences.length>3);
  assert.equal(storySentences('').join(''),'');
});
test('first reads have independently delayed sentence spans, while rereads stay still',()=>{
  const html=storyParagraph('첫 문장. 두 번째 문장. 마지막 문장.',true,'story-body');
  assert.equal((html.match(/class="story-sentence"/g)||[]).length,3);
  assert.ok(html.includes('--sentence-index:0'));assert.ok(html.includes('--sentence-index:2'));
  assert.equal(storyParagraph('첫 문장. 두 번째 문장.',false,'story-body'),'<p class="story-body">첫 문장. 두 번째 문장.</p>');
});
test('story rendering treats markup as text in both animated and static paragraphs',()=>{
  for(const firstRead of [false,true]){
    const html=storyParagraph('<img src=x onerror="alert(1)"> & 친구.',firstRead);
    assert.ok(!html.includes('<img'));assert.ok(html.includes('&lt;img'));
    assert.ok(html.includes('&amp;'));
  }
});

test('Nari’s scene and Lumi’s source are sibling notes for every mission topic', () => {
  const goals = ['birth','story','furniture','adventure','fairy','room','collection'].map(id => ({id}));
  for (let level = 10; level <= 100; level += 10) goals.push({id:'room-memory', chapter:level});
  for (const goal of goals) {
    const entry = questPage(goal);
    const html = questNotes(entry);
    const [nari, lumi] = html.split('</section><section ');
    assert.match(nari, /data-note-author="nari"/);
    assert.match(lumi, /data-note-author="lumi"/);
    assert.ok(nari.includes('<h3>나리의 노트</h3>') && nari.includes(entry[1]));
    assert.doesNotMatch(nari, /<a |루미의 관측 노트/);
    assert.ok(lumi.includes('<h3>루미의 관측 노트</h3>') && lumi.includes(entry[2]) && lumi.includes(entry[3]));
    assert.doesNotMatch(html, /<details|<summary/);
  }
  assert.equal(questNotes(undefined), '');
  assert.equal(storyNote('나리의 노트', ''), '');
  assert.doesNotMatch(storyNote('나리의 노트','<section>장면</section>'), /<section>장면/);
});

test('each of the five shelter memories has its own observation and source', () => {
  const pages = Array.from({length:5}, (_, i) => memoryPage(i));
  assert.equal(new Set(pages.map(page => page[2])).size, 5);
  assert.ok(pages.every(page => page[3].startsWith('https://')));
});

test('both languages share the UI typeface and narrative paragraphs use the story typeface', async () => {
  const {readFile} = await import('node:fs/promises');
  const css = await readFile(new URL('../web/dust.css', import.meta.url), 'utf8');
  assert.doesNotMatch(css, /DM[ +]Sans/);
  assert.match(css, /body\{[^}]*font:[^}]*'Noto Sans KR',sans-serif/);
  assert.match(css, /family=Noto\+Serif\+KR:wght@400/);
  const rule = css.match(/#modal :is\(([^)]+)\)\s*\{\s*font-family: 'Noto Serif KR', serif;/);
  assert.ok(rule);
  assert.match(css, /#modal \.archive-observation > \.story-body\s*\{\s*font-family: inherit;/);
  assert.ok(rule[1].includes('.story-body'));
  assert.ok(rule[1].includes('.postcard-body'));
  assert.doesNotMatch(rule[1], /button|heading|title|journal-line/);
});

test('star speech has its own type rule and pet instructions stay outside it', async () => {
  const {readFile} = await import('node:fs/promises');
  const read = file => readFile(new URL('../web/' + file, import.meta.url), 'utf8');
  const css = await read('dust.css');
  const detail = await read('dust.mjs');
  assert.match(css, /#modal \[data-star-speech\],\s*\.room-dust:is\(\.story-speaking, \.character-active\) \.life-bubble\s*\{\s*font-family: 'Noto Serif KR', serif;\s*font-weight: var\(--type-weight-medium\);/);
  assert.match(detail, /class="star-quote" \$\{bond\.speech\?'data-star-speech':''\}/);
  assert.match(detail, /quote\.toggleAttribute\('data-star-speech',!!hello\|\|!!response\|\|voice\.speech\)/);
  assert.doesNotMatch(detail, /<(?:small|button|span)[^>]*data-star-speech/);
});

test('passage breaks keep a quotation intact and preserve narration on first read and reread',()=>{
 const text='솔라가 물었어요. “어? 진짜 해에도 있네.” 지우개를 내려놨어요. 두 별이 웃었어요.';
 for(const first of [true,false]){
  const html=storyParagraph(text,first,'story-body');
  const lines=html.split('<span class="story-passage">').map(s=>s.replace(/<[^>]+>/g,'')).filter(Boolean);
  assert.equal(lines.join(''),text);
  assert.ok(lines.some(line=>line.includes('“어? 진짜 해에도 있네.”')));
  assert.ok(lines.length>1);
 }
});
