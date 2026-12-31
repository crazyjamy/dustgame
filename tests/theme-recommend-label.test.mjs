import {THEMES,themeBoard,claimTheme} from '../web/collection-book.mjs';
import {createTempoState} from '../web/dust-engine.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const ui = readFileSync(new URL('../web/dust.mjs', import.meta.url), 'utf8');

test('theme member recommendation uses the short English label that fits narrow member tracks', () => {
  const line = ui.split('\n').find(row => row.includes('theme-recommend-label'));
  assert.ok(line);
  assert.match(line, /class="theme-recommend-label">\$\{pinned\?uiIcon\('pin'\)\+tripCopy\('목표','Goal'\):tripCopy\('추천','Next'\)\}<\/small>/);
});

test('unfinished sets are ordered by remaining kinds, independent of the pinned star',()=>{
 const [neighbors,forest,moon]=THEMES;
 const state=createTempoState();
 const book=state.collectionBook;
 book.discovered=moon.members.slice(0,-1);
 const order=()=>themeBoard(state).active.map(p=>p.theme.id);
 assert.deepEqual(order(),[moon.id,neighbors.id,forest.id]);
 book.target='soot';
 assert.deepEqual(order(),[moon.id,neighbors.id,forest.id]);
 book.discovered.push(moon.members.at(-1));
 assert.deepEqual(themeBoard(state).ready.map(p=>p.theme.id),[moon.id]);
 assert.ok(claimTheme(state,moon.id).ok);
 assert.deepEqual(order(),[neighbors.id,forest.id]);
 assert.deepEqual(themeBoard(state).claimed.map(p=>p.theme.id),[moon.id]);
 assert.equal(book.target,'soot');
});

test('ties preserve catalog order and all completed sets leave no next goal',()=>{
 const state=createTempoState();
 const [neighbors,forest,moon]=THEMES;
 state.collectionBook.discovered=[...new Set([...neighbors.members,...forest.members,...moon.members])].filter(id=>!['soot','cloud'].includes(id));
 assert.deepEqual(themeBoard(state).active.map(p=>p.theme.id),THEMES.map(t=>t.id));
 state.collectionBook.discovered.push('soot','cloud');
 const {active,ready,claimed}=themeBoard(state);
 assert.equal(active.length,0);
 assert.equal(ready.length,3);
 assert.equal(claimed.length,0);
});
