import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore} from '../web/dust-engine.mjs';
import {preserveFarewellMigration,MIGRATION_BACKUP_KEY,encodeSave,decodeSave} from '../web/save-files.mjs';
import {defaultPreferences,BACKUP_KEY} from '../web/player-settings.mjs';
import {completeObservation,completeCompanionFarewell,inviteStar} from '../web/star-lifecycle.mjs';
import {readableRecords} from '../web/star-records.mjs';
const now=Date.UTC(2026,11,11), key='tiny-dust-club-v1';
const legacy=()=>{const s=createState(now);delete s.farewellVersion;delete s.departedStars;return JSON.stringify(s,null,2)};
function store(raw,fail=false){const m=new Map([[key,raw],[BACKUP_KEY,'existing import backup']]);return {getItem:k=>m.get(k)??null,setItem(k,v){if(fail)throw Error('quota');m.set(k,v)}};}
test('first legacy migration retains exact original separately; never overwrites current or import backup',()=>{
 const raw=legacy(),storage=store(raw);assert.equal(preserveFarewellMigration(storage,raw),true);
 assert.equal(storage.getItem(key),raw);assert.equal(storage.getItem(MIGRATION_BACKUP_KEY),raw);
 assert.equal(storage.getItem(BACKUP_KEY),'existing import backup');
 const migrated=restore(raw,now);storage.setItem(key,JSON.stringify(migrated));
 assert.equal(preserveFarewellMigration(storage,storage.getItem(key)),false);
 assert.equal(preserveFarewellMigration(storage,raw.replace('"gold": 60','"gold": 90')),false);
 assert.equal(storage.getItem(MIGRATION_BACKUP_KEY),raw);
 assert.equal(decodeSave(storage.getItem(MIGRATION_BACKUP_KEY),now).state.gold,60);
});
test('quota failure leaves raw save intact and signals caller to block migration',()=>{
 const raw=legacy(),storage=store(raw,true);
 assert.throws(()=>preserveFarewellMigration(storage,raw),/quota/);
 assert.equal(storage.getItem(key),raw);assert.equal(storage.getItem(MIGRATION_BACKUP_KEY),null);
 assert.equal(storage.getItem(BACKUP_KEY),'existing import backup');
});
test('new games and v2 empty/reinvited saves never trigger legacy backup and round trip losslessly',()=>{
 const s=createState(now),d=Object.assign(s.dusts[0],{xp:10,readStories:[0,1,2,3,4],nickname:'QA'});
 assert.equal(s.farewellVersion,2);const storage=store(JSON.stringify(s));
 assert.equal(preserveFarewellMigration(storage,JSON.stringify(s)),false);
 assert.ok(completeObservation(s,d.uid,readableRecords(s,d),now));
 assert.ok(completeCompanionFarewell(s,d.uid,readableRecords(s,d),now));
 assert.equal(preserveFarewellMigration(storage,JSON.stringify(s)),false);
 const restored=decodeSave(encodeSave(s,defaultPreferences(true),now),now).state;
 assert.equal(restored.dusts.length,0);assert.ok(inviteStar(restored,d.uid,now).ok);
 assert.equal(restore(JSON.stringify(restored),now).dusts[0].nickname,'QA');
 assert.equal(storage.getItem(MIGRATION_BACKUP_KEY),null);
});
