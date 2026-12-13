import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {installCardFeedback, CARD_CONTROL, CARD_ELIGIBLE} from '../web/card-feedback.mjs';

function mock() {
  const host = () => {
    const events = new Map();
    return {
      addEventListener(type, fn, options) {
        assert.deepEqual(options, {capture:true, passive:true});
        if (!events.has(type)) events.set(type, new Set());
        events.get(type).add(fn);
      },
      removeEventListener(type, fn) { events.get(type)?.delete(fn); },
      emit(type, event = {}) {
        for (const fn of events.get(type) || []) fn(event);
      }
    };
  };
  const attrs = new Map();
  const doc = {...host(), defaultView:host(), documentElement:{
    setAttribute:(key,value)=>attrs.set(key,value), getAttribute:key=>attrs.get(key)??null,
    removeAttribute:key=>attrs.delete(key)
  }};
  const row = ({eligible=true, scoped=true} = {}) => {
    const a = new Map();
    const e = {
      eligible, isConnected:true,
      closest(selector) { return selector===CARD_ELIGIBLE ? (this.eligible?this:null) : selector==='#main, #modal' && scoped ? {} : null; },
      matches(selector) {return selector===CARD_ELIGIBLE && this.eligible;},
      contains(target) {return target===this || target?.owner===this;},
      setAttribute(key,value) {a.set(key,value);}, removeAttribute(key){a.delete(key);},
      get pressed() {return a.has('data-card-press');}
    };
    return e;
  };
  const event = (target, opts={}) => ({target,pointerType:'touch',pointerId:7,isPrimary:true,button:0,clientX:100,clientY:100,...opts});
  const dispose=installCardFeedback(doc);
  return {doc,row,event,dispose,mode:()=>attrs.get('data-card-pointer')};
}

test('card feedback does not outlive a tap, even when returning to a group',()=>{
  const {doc,row,event,mode}=mock(), postcard=row(), friend=row();
  doc.emit('pointerdown',event(postcard));assert.equal(mode(),'direct');assert.equal(postcard.pressed,true);
  doc.emit('pointerup',event(postcard));assert.equal(postcard.pressed,false);
  doc.emit('pointerdown',event(friend));assert.equal(friend.pressed,true);
  doc.emit('touchend',{});assert.equal(friend.pressed,false);
  doc.emit('pointerdown',event(postcard));doc.emit('click',{});assert.equal(postcard.pressed,false);
  assert.equal(friend.pressed,false);
});

test('panning from a postcard or a first/middle/last friend row cancels its press, and does not re-arm during motion',()=>{
  const {doc,row,event}=mock();
  for(let i=0;i<4;i++){
    const r=row();
    doc.emit('pointerdown',event(r));assert.equal(r.pressed,true);
    doc.emit('pointermove',event(r,{clientY:104}));assert.equal(r.pressed,true);
    doc.emit('pointermove',event(r,{clientY:109}));assert.equal(r.pressed,false);
    doc.emit('pointermove',event(r,{clientY:100}));assert.equal(r.pressed,false);
    doc.emit('pointerup',event(r));assert.equal(r.pressed,false);
  }
});

test('native scroll, pointer cancellation, lost capture, page hide and focus loss all release the pressed row',()=>{
  const {doc,row,event}=mock(), r=row();
  for (const type of ['scroll','pointercancel','lostpointercapture','touchcancel','contextmenu','visibilitychange']) {
    doc.emit('pointerdown',event(r));assert.equal(r.pressed,true,type);
    doc.emit(type,event(r));assert.equal(r.pressed,false,type);
  }
  for (const type of ['blur','pagehide']) {
    doc.emit('pointerdown',event(r));doc.defaultView.emit('blur',{target:r});assert.equal(r.pressed,true);doc.defaultView.emit(type,{target:doc.defaultView});assert.equal(r.pressed,false,type);
  }
  doc.emit('pointerdown',event(r));r.isConnected=false;doc.emit('pointermove',event(r));assert.equal(r.pressed,false);
});

test('touch-to-mouse switching gates common hover by real pointer input, with no synthetic tap activation',()=>{
  const {doc,row,event,mode,dispose}=mock(), r=row();
  doc.emit('pointerdown',event(r));assert.equal(mode(),'direct');
  doc.emit('pointerup',event(r));
  doc.emit('mousemove',event(r,{pointerType:'mouse'}));assert.equal(mode(),'direct');
  doc.emit('pointermove',event(r,{pointerType:'mouse'}));assert.equal(mode(),'mouse');
  doc.emit('pointerdown',event(r,{pointerType:'pen'}));assert.equal(mode(),'direct');assert.equal(r.pressed,true);
  dispose();assert.equal(r.pressed,false);assert.equal(mode(),undefined);
  doc.emit('pointerdown',event(r));assert.equal(r.pressed,false);
});

test('disabled, locked, selected, outside-scope and secondary pointer inputs cannot get press feedback',()=>{
  const {doc,row,event}=mock();
  for(const r of [row({eligible:false}),row({scoped:false})]){doc.emit('pointerdown',event(r));assert.equal(r.pressed,false);}
  const r=row();
  doc.emit('pointerdown',event(r,{button:2}));assert.equal(r.pressed,false);
  doc.emit('pointerdown',event(r));assert.equal(r.pressed,true);
  doc.emit('pointerdown',event(r,{pointerId:8,isPrimary:false}));assert.equal(r.pressed,false);
  doc.emit('pointerdown',event(r));r.eligible=false;doc.emit('pointermove',event(r));assert.equal(r.pressed,false);
  const css=readFileSync(new URL('../web/card-surfaces.css',import.meta.url),'utf8');
  assert.ok(css.includes(CARD_CONTROL+' {\n  scale: 1;'));
  assert.ok(css.includes(CARD_ELIGIBLE+'[data-card-press]'));
  assert.ok(css.includes(CARD_ELIGIBLE+':hover'));
});

test('shared roles include independent profile, growth and postcard cards and grouped non-story rows',()=>{
 assert.equal(CARD_CONTROL,":is(button, summary):is([data-card-surface=\"card\"], [data-card-surface=\"row\"], .chapter-list-row)");
 assert.doesNotMatch(CARD_CONTROL,/data-shared-story|data-shared-entry|star-link/);
 const {doc,row,event,mode}=mock();
 for(const name of ['story card','growth card','postcard card','favorite row','friend row','room disclosure']){
  const r=row(),child={owner:r};
  doc.emit('pointerdown',event(r));assert.equal(r.pressed,true,name);
  doc.emit('pointermove',event(child));assert.equal(r.pressed,true,name);
  doc.emit('pointerout',event(r,{relatedTarget:child}));assert.equal(r.pressed,true,name);
  doc.emit('pointerout',event(r,{relatedTarget:null}));assert.equal(r.pressed,false,name);
 }
 doc.emit('pointerover',event(row(),{pointerType:'mouse'}));
 assert.equal(mode(),'mouse');
});
