import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {collectibleGoldArt,icon} from '../web/icons.mjs';
test('room gold uses separate shaded star coin, unique gradient and unchanged hit area',()=>{
 const a=collectibleGoldArt(),b=collectibleGoldArt();
 assert.match(a,/collectible-gold-art/);
 assert.match(a,/radialGradient/);
 assert.match(a,/aria-hidden="true"/);
 assert.notEqual(a,b);
 assert.doesNotMatch(icon('coin'),/collectible-gold-art/);
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.match(source,/function goldBubble[\s\S]*?data-collect-gold[\s\S]*?\$\{collectibleGoldArt\(\)\}/);
 const css=readFileSync(new URL('../web/galaxy-theme.css',import.meta.url),'utf8');
 assert.match(css,/\.dust-room \.gold-slot \{ width: 44px; height: 44px; \}/);
 assert.match(css,/html:not\(\.reduce-motion, \.simple-effects\) \.gold-bubble/);
});
