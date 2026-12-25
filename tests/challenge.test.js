import test from 'node:test';
import assert from 'node:assert/strict';
import {inflateSync} from 'node:zlib';
import {challengePage} from '../server/challenge.js';
import {GET as page} from '../api/challenge.js';
import {GET as picture} from '../api/card.js';

test('a challenge page names the score to beat',()=>{
 const p=challengePage('4-896');
 assert.match(p,/og:title" content="I scored 896\. Can you beat me\?"/);
 assert.match(p,/og:image" content="https:\/\/sneakylinkee\.com\/card\/896\.png"/);
 assert.match(challengePage('4'),/stumped\.png/);
 assert.match(challengePage('4-1000'),/1,000/);
});
test('made-up links go to the start page',async()=>{
 for(const bad of ['','x','0','4-','4-0','4-1001','4-896-1','-5','4-08','<b>'])assert.equal(challengePage(bad),null,bad);
 for(const u of ['https://x/api/challenge?code=4-9999','https://x/c/nope'])assert.equal((await page(new Request(u))).headers.get('location'),'/');
 for(const u of ['https://x/api/challenge?code=4-896','https://x/c/4-896'])assert.equal((await page(new Request(u))).status,200);
});
test('every score has a picture of the right size',async()=>{
 for(const n of [1,57,896,1000]){
  const r=await picture(new Request('https://x/card/'+n+'.png')),b=Buffer.from(await r.arrayBuffer());
  assert.equal(r.status,200);assert.equal(b.readUInt32BE(16),1200);assert.equal(b.readUInt32BE(20),630);
  assert.ok(b.length<300000);
  const at=b.indexOf('IDAT'),size=b.readUInt32BE(at-4);
  assert.equal(inflateSync(b.subarray(at+4,at+4+size)).length,(1200*3+1)*630);
 }
 for(const bad of ['0.png','1001.png','08.png','896','x.png'])assert.equal((await picture(new Request('https://x/card/'+bad))).status,404,bad);
});
