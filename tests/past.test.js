import test from 'node:test';
import assert from 'node:assert/strict';
import {pastPage,sitemap,finished} from '../server/past.js';
import {PUZZLES} from '../public/puzzles.js';
import {GET} from '../api/puzzle.js';

const at=s=>Date.parse(s);
test('a puzzle gets a page only once its day is over everywhere',()=>{
 assert.equal(pastPage('2026-12-24',at('2026-12-25T11:59:59Z')),null);
 assert.match(pastPage('2026-12-24',at('2026-12-25T12:00:00Z')),/No\. 3/);
 assert.equal(finished(at('2026-12-20T00:00:00Z')),0);
 for(const bad of ['','2026-12-21','2026-12-25','2027-01-15','2026-13-40','2026-12-32','2026-12-1','<script>','../game'])assert.equal(pastPage(bad,at('2026-12-25T12:00:00Z')),null,bad);
});
test('past pages show the answers but cannot be played',()=>{
 const now=at('2027-01-20T12:00:00Z');
 for(let n=1;n<=finished(now);n++){
  const page=pastPage(new Date(Date.UTC(2026,11,21+n)).toISOString().slice(0,10),now);
  assert.ok(page.includes('Winning word: '+PUZZLES[n-1].word.replace(/'/g,'&#39;')),String(n));
  assert.ok(!/<form|<input|app\.js/.test(page));
  assert.ok(!page.includes('/puzzles/2')||page.split('/puzzles/2').length===3); /* only its own address */
 }
});
test('answers are hidden while a repeated puzzle is being played',()=>{
 /* Puzzle 1 comes back once the whole list has run. That day begins at 10:00 UTC the day before, and ends at 12:00 UTC the day after */
 const back=Date.UTC(2026,11,22+PUZZLES.length),HOUR=36e5,word=PUZZLES[0].word,has=t=>pastPage('2026-12-22',t).includes('Winning word: '+word);
 assert.ok(has(back-14*HOUR-1));
 assert.ok(!has(back-14*HOUR));
 assert.ok(!has(back+36*HOUR-1));
 assert.ok(has(back+36*HOUR));
});
test('the sitemap lists finished puzzles only, each once',()=>{
 const count=t=>sitemap(at(t)).split('/puzzles/').length-1;
 assert.equal(count('2026-12-25T12:00:00Z'),3);
 assert.ok(!sitemap(at('2026-12-25T12:00:00Z')).includes('2026-12-25'));
 assert.equal(count('2028-01-01T00:00:00Z'),PUZZLES.length);
});
test('unknown dates are not found',async()=>{
 assert.equal((await GET(new Request('https://x/api/puzzle?date=2099-01-01'))).status,404);
 assert.equal((await GET(new Request('https://x/api/puzzle'))).status,404);
});
test('the date is read from the query or the address',async()=>{
 for(const u of ['https://x/api/puzzle?date=2026-12-22','https://x/puzzles/2026-12-22'])assert.equal((await GET(new Request(u))).status,Date.now()>=at('2026-12-23T12:00:00Z')?200:404,u);
});
