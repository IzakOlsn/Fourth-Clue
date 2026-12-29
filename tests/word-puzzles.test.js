import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {PUZZLES} from '../public/puzzles.js';
import {sitemap} from '../server/past.js';
const page=readFileSync(new URL('../public/word-puzzles.html',import.meta.url),'utf8');

test('sample puzzles are complete and never give away a daily one',()=>{
 const words=[...page.matchAll(/Winning word: <b>([^<]+)/g)].map(m=>m[1]),daily=new Set(PUZZLES.map(p=>p.word.toLowerCase()));
 assert.equal(words.length,12);assert.equal(new Set(words).size,12);
 assert.deepEqual(words.filter(w=>daily.has(w.toLowerCase())),[]);
 const hints=[...page.matchAll(/winning word has (\d+) letters/g)].map(m=>+m[1]);
 assert.deepEqual(hints,words.map(w=>w.length));
});
test('the sitemap lists the sample puzzles',()=>assert.ok(sitemap().includes('<loc>https://sneakylinkee.com/word-puzzles</loc>')));
