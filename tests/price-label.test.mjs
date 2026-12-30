import test from 'node:test';
import assert from 'node:assert/strict';
import {paymentLabel} from '../web/price-label.mjs';

test('payment labels retain the currency, handle discounts, and separate a shortage from the price',()=>{
 const ko=k=>k,en=(k,e)=>e;
 assert.match(paymentLabel('gold',15000,15000,'구매하기',ko),/aria-label="15,000골드".*data-icon="gold".*>구매하기</);
 assert.match(paymentLabel('sparkle',80,6,'Invite Moa',en),/is-short.*aria-label="80 sparkles".*data-icon="sparkle".*>Need 74 more</);
 assert.match(paymentLabel('sparkle',8,1,'1개 구매',ko),/is-short.*>7 부족</);
 const free=paymentLabel('sparkle',0,0,'재료 구매',ko);
 assert.match(free,/무료/);
 assert.doesNotMatch(free,/is-short|data-icon/);
});
