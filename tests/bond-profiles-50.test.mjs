import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DUSTS,STORIES} from '../web/dust-data.mjs';
import {CHARACTERS,characterProfile,firstGreeting,petReaction,rememberPetReaction} from '../web/dust-character.mjs';
import {FAVORITES,personality,nearFavorite,observeLife,resumeLife,companionship,smallWish,claimWish} from '../web/dust-life.mjs';
import {createState,restore,pet,petSparkles,mergeDust} from '../web/dust-engine.mjs';
import {portraitReaction} from '../web/portrait-reactions.mjs';
import {giftMotion} from '../web/gift-motion.mjs';
import {preferredMaterial,giveStarGift,giftStatus} from '../web/star-gifts.mjs';
import {giftVoices,giftVoicesEn} from '../web/star-gift-voices.mjs';
import {journal} from '../web/star-trips.mjs';
import {sharedRecords} from '../web/star-records.mjs';
import {english} from '../web/english.mjs';
import {setStarZone} from '../web/galaxy-zones.mjs';
import {motionGate} from '../web/star-emotion-policy.mjs';
const now=Date.UTC(2026,11,16,0);
const originalOrder=[0,3,1,7,4,8,5,5,2,2,3,1,6,9,2,4,6,5,8,9];
const moods=['조용한 관찰자','수줍은 다정함','호기심 수집가','느긋한 꿈꾸미','장난꾸러기'];
const motionByMood=['lean','peek','look','rest','hop'];
const originalGiftMotion=['knead','roll','peek','sway','rest'];
const originalFavorite=i=>FAVORITES[originalOrder[i]??((i*7+3)%10)];
const entries=(s,d)=>sharedRecords(s,d).flatMap(x=>x.entries);
const money=s=>[s.gold,s.sparkles,s.dusts.map(d=>d.xp),s.gifts];
const translated=s=>{const t=english(s);assert.ok(t&&t!==s);assert.doesNotMatch(t,/[가-힣]/);return t;};
function setup(id,level=3,placed=true){
 const s=createState(now),d=s.dusts[0],favorite=personality(id).favorite.id;
 Object.assign(d,{id,xp:4});
 s.ownedFurniture=[favorite];s.furnitureLevels={[favorite]:level};s.decorations=placed?[favorite]:[];
 s.roomPositions.furniture[favorite]={x:50,y:50};s.roomPositions.dust[d.uid]={x:50,y:54};
 s.life.notedDecorations=[...s.decorations];
 return {s,d,favorite};
}
test('50 exact species profiles, unique bilingual fields, original preference, mood and gift motion',()=>{
 assert.equal(DUSTS.length,50);
 assert.deepEqual(Object.keys(CHARACTERS),DUSTS.map(d=>d.id));
 for(const field of ['action','words','cue','idle','reflection']){
  const lines=DUSTS.map(d=>characterProfile(d.id)[field]);assert.equal(new Set(lines).size,50,field);
  for(const line of lines){assert.ok(line);translated(line);}
  assert.equal(new Set(lines.map(line=>english(line))).size,50,field+' EN');
 }
 for(const [i,d] of DUSTS.entries()){
  const c=characterProfile(d.id),p=personality(d.id),f=originalFavorite(i);
  assert.equal(c.favorite,f.id);assert.equal(p.favorite.id,f.id);assert.equal(p.mood.name,moods[(i*3)%5]);
  assert.equal(giftMotion(d.id).motion,originalGiftMotion[i]??motionByMood[(i*3)%5]);
  assert.equal(giftMotion(d.id,true,true).duration,0);assert.equal(STORIES[d.id].length,5);
  assert.ok(firstGreeting(d));assert.ok(portraitReaction(d.id).reply);
  assert.equal(p.favorite.memory,f.memory+'\n\n'+c.reflection);
  assert.equal(english(p.favorite.memory),english(f.memory)+'\n\n'+english(c.reflection));
 }
 assert.deepEqual(DUSTS.filter(d=>petReaction(d.id)).map(d=>d.id),['pink','milk','toast']);
});
for(const [i,species] of DUSTS.entries())test(species.name+' — favorite, unique journal and gift, restore and repeat protection',()=>{
 const {id}=species,c=characterProfile(id);
 const {s,d,favorite}=setup(id,2),old=originalFavorite(i).memory,baseline=money(s);
 assert.equal(nearFavorite(s,d),true);
 assert.equal(observeLife(s,now).filter(e=>e.kind==='favorite').length,0);
 s.furnitureLevels[favorite]=3;
 s.roomPositions.dust[d.uid]={x:90,y:90};
 assert.equal(observeLife(s,now).filter(e=>e.kind==='favorite').length,0);
 s.roomPositions.dust[d.uid]={x:50,y:54};d.stored=true;
 assert.equal(observeLife(s,now).filter(e=>e.kind==='favorite').length,0);d.stored=false;
 s.decorations=[];
 assert.equal(observeLife(s,now).filter(e=>e.kind==='favorite').length,0);s.decorations=[favorite];
 const event=observeLife(s,now).find(e=>e.kind==='favorite');assert.ok(event);
 assert.equal(event.text,old+'\n\n'+c.reflection);
 assert.equal(event.earnedSparkles,undefined);assert.deepEqual(money(s),baseline);
 assert.equal(observeLife(s,now+1).filter(e=>e.kind==='favorite').length,0);
 let r=restore(JSON.stringify(s),now+1),rd=r.dusts[0];
 const before=JSON.stringify(r),record=entries(r,rd).find(e=>e.key==='memory:favorite');
 assert.equal(record.body,event.text);assert.equal(record.read,true);assert.equal(JSON.stringify(r),before);
 translated(record.body);
 let offline=resumeLife(r,now+60001);assert.ok(offline.text.endsWith(c.action));translated(offline.text);
 r.decorations=[];offline=resumeLife(r,now+120001);assert.ok(offline.text.endsWith(c.idle));translated(offline.text);
 journal(r).stock=[3,3,3];const material=preferredMaterial(id);assert.equal(giftStatus(r,rd.uid,now).known,false);
 const rewardBefore=money(r);const gift=giveStarGift(r,rd.uid,material,now);assert.ok(gift.ok&&gift.preferred&&gift.discovered);
 const stock=[3,3,3];stock[material]--;assert.deepEqual(r.starTrips.stock,stock);assert.deepEqual(money(r),rewardBefore);
 assert.equal(giveStarGift(r,rd.uid,material,now).ok,false);
 r=restore(JSON.stringify(r),now+2);assert.equal(giftStatus(r,r.dusts[0].uid,now).done,true);
 const giftRecord=entries(r,r.dusts[0]).find(e=>e.key==='gift:favorite');
 assert.ok(giftRecord.body.includes(giftVoices[id][1]));assert.ok(english(giftRecord.body).includes(giftVoicesEn[id][1]));
});
test('existing saved journal unchanged; live favorite record expands without extra unlock, rewards or save keys',()=>{
 const {s,d}=setup('crumb'),old=originalFavorite(0).memory;
 s.life.memories=['1'];s.life.nextId=2;s.life.journal=[{id:1,at:now,kind:'favorite',title:'솔라의 오래된 자리',text:old,seen:true}];
 s.life.petReactions=['pink','milk','toast'];const r=restore(JSON.stringify(s),now+1000);
 assert.equal(r.life.journal[0].text,old);assert.equal(observeLife(r,now+2000).filter(e=>e.kind==='favorite').length,0);
 assert.ok(entries(r,r.dusts[0]).find(e=>e.key==='memory:favorite').body.startsWith(old+'\n\n'));
 assert.deepEqual(r.life.petReactions,s.life.petReactions);assert.equal(rememberPetReaction(r,'star'),false);
 assert.deepEqual(r.life.memories,['1']);assert.deepEqual(Object.keys(r.life).sort(),Object.keys(s.life).sort());
});
test('different characters sharing the same favorite keep distinct memories and real friend/space rules',()=>{
 const {s,d}=setup('milk');const v={uid:2,id:'toast',xp:4,stored:false,readStories:[]};s.dusts.push(v);s.nextUid=3;s.roomPositions.dust[2]={x:51,y:54};
 assert.equal(nearFavorite(s,d),true);assert.equal(nearFavorite(s,v),true);
 assert.equal(companionship(s,d).other.uid,2);observeLife(s,now);
 assert.notEqual(entries(s,d).find(e=>e.key==='memory:favorite').body,entries(s,v).find(e=>e.key==='memory:favorite').body);
 assert.deepEqual(s.life.pairs,['1:2']);v.stored=true;assert.equal(companionship(s,d),null);v.stored=false;s.roomLevel=20;setStarZone(v,2);assert.equal(companionship(s,d),null);
});
test('existing motion grammar, reduced motion, selected-only speech and friend priority',()=>{
 const css=readFileSync(new URL('../web/dust.css',import.meta.url),'utf8');
 for(const d of DUSTS)assert.ok(css.includes('.character-active .motion-'+characterProfile(d.id).motion));
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(css,/\.room-dust\.character-active:not\(\.selected\) \.life-bubble\{display:none\}/);
 const live=readFileSync(new URL('../web/live-star-motion.css',import.meta.url),'utf8');
 assert.match(live,/\.live-emotion \.character-performance\s*\{\s*animation:none!important/);
 const ui=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.match(ui,/if\(rank<5\)return .*bond-growth-gesture/);
 assert.match(ui,/personalCareMoment\(\{near,pair,selected:active/);
 assert.match(ui,/const response=displayCopy\(favorite\.action\)/);
 assert.doesNotMatch(ui,/Object\.keys\(CHARACTERS\)\.map/);
 const gate=motionGate(),cancel=[];gate.begin('idle',()=>cancel.push('idle'));gate.begin('gift',()=>cancel.push('gift'));
 assert.deepEqual(cancel,['idle']);assert.equal(gate.begin('pet',()=>{}),null);
});
