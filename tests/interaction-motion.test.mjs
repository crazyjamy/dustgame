import { test } from 'node:test';
import assert from 'node:assert/strict';
import { enterSurface, exitSurface } from '../web/interaction-motion.mjs';

test('a pending exit cannot remove a reopened or replaced panel', async t => {
  const attributes = { matches: () => false };
  globalThis.document = { documentElement: attributes };
  globalThis.matchMedia = () => ({matches:true});
  t.after(() => { delete globalThis.document; delete globalThis.matchMedia; });
  let finishAnimation, removals = 0;
  const effect = {animationName:'surface-dismiss', finished:new Promise(r => { finishAnimation = r; })};
  const panel = {dataset:{}, firstElementChild:null, getAnimations:() => [effect]};
  const remove = () => removals++;
  exitSurface(panel, remove);
  assert.equal(panel.inert, true);
  enterSurface(panel);
  finishAnimation();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(removals, 0);
  assert.equal(panel.inert, false);
  exitSurface(panel, remove);
  panel.firstElementChild = {};
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(removals, 0);
  attributes.matches = () => true;
  exitSurface(panel, remove);
  assert.equal(removals, 1);
});

import {motionMs} from '../web/motion-time.mjs';
import {bindPortraitPet} from '../web/petting.mjs';
import {bindPostcardFoil} from '../web/postcard-foil.mjs';
import {armGesture, beginGesture} from '../web/room-gestures.mjs';

test('component timing honors zero, seconds and a missing token', () => {
  const style = value => ({getPropertyValue: () => value});
  assert.equal(motionMs(style('0ms'), 'hold-intent', 650), 0);
  assert.equal(motionMs(style(' 0.24s '), 'x'), 240);
  assert.equal(motionMs(style(''), 'hold-intent', 650), 650);
  const hold = beginGesture(10, 10, 0);
  assert.equal(armGesture(hold, 239, 240).phase, 'holding');
  assert.equal(armGesture(hold, 240, 240).phase, 'moving');
});

test('changing feedback tokens changes the actual pet and foil release timers', t => {
  const timers = [];
  const times = new Map([
    ['--motion-pet-invite-window', '9s'], ['--motion-pet-reply-display', '730ms'],
    ['--motion-postcard-touch-linger', '530ms'],
  ]);
  const listeners = new Map();
  const element = {
    dataset: {}, parentElement:{querySelector:()=>({textContent:''})},
    style: {setProperty(){}, removeProperty(){}},
    classList: {contains:()=>false, add(){}, remove(){}},
    getAttribute:()=>'', setAttribute(){},
    getBoundingClientRect:()=>({left:0,top:0,width:100,height:100}),
    addEventListener:(type, callback)=>listeners.set(type, callback),
  };
  globalThis.getComputedStyle = () => ({getPropertyValue:key=>times.get(key)});
  globalThis.window = {matchMedia:()=>({matches:false})};
  t.after(() => {delete globalThis.getComputedStyle; delete globalThis.window;});
  t.mock.method(globalThis, 'setTimeout', (fn, delay) => {timers.push(delay); return 0;});
  let pets = 0;
  bindPortraitPet(element, 1, ()=>pets++, {reply:'반가워'});
  listeners.get('click')({detail:0});
  listeners.get('click')({detail:0});
  assert.equal(pets, 1);
  assert.equal(element.dataset.response, 'reply');
  bindPostcardFoil(element, ()=>true);
  const touch = {isPrimary:true, button:0, pointerType:'touch', pointerId:1, clientX:30, clientY:40};
  listeners.get('pointerdown')(touch);
  listeners.get('pointerup')(touch);
  assert.deepEqual(timers, [9000,730,530]);
});
