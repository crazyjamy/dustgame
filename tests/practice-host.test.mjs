import test from 'node:test';
import assert from 'node:assert/strict';
import {isPracticeHost} from '../web/practice-host.mjs';
import {readFileSync} from 'node:fs';
test('DEV is enabled only on the approved preview or local development hosts',()=>{
 for(const host of ['dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app','localhost','127.0.0.1'])assert.equal(isPracticeHost(host),true);
 for(const host of ['crazyjamy.github.io','dustgame-web.vercel.app','example.com',''])assert.equal(isPracticeHost(host),false);
 const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.match(src,/if\(!practiceAllowed\)return false/);
 assert.match(src,/practiceAllowed\?settingsAction/);
 assert.match(src,/if\(practiceAllowed&&location.hash/);
});
