import {test} from 'node:test';
import assert from 'node:assert/strict';
import {matchesStoredStar,storageSearchField} from '../web/storage-search.mjs';

test('the stored search field starts at five',()=>{
 const render=n=>storageSearchField(n,ko=>ko,()=> '');
 assert.equal(render(4),'');
 assert.match(render(5),/id="storedSearch"/);
});
test('nicknames do not hide species and numbers match a single UID',()=>{
 const star=Object.freeze({uid:20,nickname:'달빛'});
 const matches=q=>matchesStoredStar(q,star,'솔라','Sola');
 for(const q of ['','  솔 ','달빛',' solA ','#20','２０','20'])assert.ok(matches(q),q);
 for(const q of ['2','#2','21','달님'])assert.ok(!matches(q),q);
 assert.equal(matchesStoredStar('#2',{uid:20,nickname:'#2'},'솔라','Sola'),false);
});
