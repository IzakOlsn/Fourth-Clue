import test from 'node:test';
import assert from 'node:assert/strict';
import {PUZZLES,LAUNCH} from '../public/puzzles.js';
import {LIVES,match,accepted,similar,letters,fresh,left,dayNumber,worth,score,MAX,compareText,late,penalty,clock,stats,shareText,isPhone,textLink} from '../public/logic.js';

test('every puzzle is complete',()=>{
 for(const p of PUZZLES){
  assert.ok(p.word&&p.why,p.word);
  assert.equal(p.clues.length,4,p.word);
  for(const [clue,answer] of p.clues){
   assert.ok(clue&&answer,p.word);
   /* Tiles count characters, so answers can only use letters, digits and spaces */
   assert.equal(letters(answer),answer.toUpperCase().replace(/ /g,''),answer);
   assert.ok(!match(p.word,[answer]),`${p.word} is also one of its clues`);
  }
 }
 assert.equal(new Set(PUZZLES.map(p=>p.word)).size,PUZZLES.length);
});
test('guesses forgive case, articles, spaces and plurals',()=>{
 for(const g of ['keys','KEY',' the keys '])assert.ok(match(g,['Keys']),g);
 assert.ok(match('nightlight',['Night light']));
 for(const g of ['','  ','lock'])assert.ok(!match(g,['Keys']),g);
});
test('a different word with a similar meaning is close, not correct',()=>{
 const full=PUZZLES.find(p=>p.word==='Moon').clues[0];
 assert.ok(match('full',accepted(full)));
 assert.ok(!match('stuffed',accepted(full)));
 assert.ok(match('Stuffed',similar(full)));
 for(const p of PUZZLES)for(const c of p.clues){
  assert.ok(accepted(c).includes(c[1]),c[1]);
  for(const s of similar(c))assert.ok(!match(s,accepted(c)),s);
 }
});
test('the puzzle changes at local midnight',()=>{
 const [y,m,d]=LAUNCH;
 assert.equal(dayNumber(new Date(y,m-1,d-3),LAUNCH),1);
 assert.equal(dayNumber(new Date(y,m-1,d,23,59,59),LAUNCH),1);
 assert.equal(dayNumber(new Date(y,m-1,d+1),LAUNCH),2);
 assert.equal(dayNumber(new Date(y+1,m-1,d),LAUNCH),366);
});
test('wrong guesses and letter counts both cost lives',()=>{
 const g=fresh();g.bad.push('0:LOCK');g.hint[1]=1;
 assert.equal(left(g),LIVES-2);
});
test('stats and streaks',()=>{
 const w={...fresh(),end:'won'},l={...fresh(),end:'lost'},open=fresh();
 assert.deepEqual(stats({},1),{top:0,average:0,played:0,rate:0,streak:0,best:0,days:0,bestDays:0});
 assert.deepEqual(stats({1:w,2:w,3:l,4:w,5:open},5),{top:1000,average:750,played:4,rate:75,streak:1,best:2,days:4,bestDays:4});
 assert.equal(stats({1:w,2:w},4).streak,0); /* missed day 3 */
 assert.equal(stats({1:w,2:l},2).streak,0);
});
test('scoring',()=>{
 const g=fresh();
 assert.equal(MAX,1000);
 assert.equal(worth(g),1000);
 assert.equal(score(g),0); /* nothing until it is won */
 g.ok=[1,1,0,0];g.bad.push('0:LOCK');g.end='won';
 assert.equal(score(g),500+200+100);
 g.ok=[1,1,1,1];g.hint[0]=1;
 assert.equal(score(g),500+100); /* a hint costs a life */
 g.end='lost';
 assert.equal(score(g),0);
});
test('time costs points',()=>{
 assert.deepEqual([0,1,239,240,247,248,256,300,480].map(late),[0,1,239,240,240,241,242,247,270]);
 const g=fresh();
 g.time=59.9;assert.equal(worth(g),941);
 g.time=600;assert.equal(worth(g),1000-240-45);
 g.ok=[1,1,1,1];g.bad=['a','b'];g.end='won';assert.equal(score(g),600-285);
 g.time=80000;assert.equal(score(g),0);assert.equal(penalty(g),600); /* never below 0 */
 g.time=undefined;assert.equal(score(g),600); /* games from before the clock keep their score */
 assert.deepEqual([0,9,75,3700].map(clock),['0:00','0:09','1:15','61:40']);
});
test('days in a row',()=>{
 const g=(...d)=>Object.fromEntries(d.map(n=>[n,{...fresh(),end:n%2?'won':'lost'}]));
 const is=(games,today,days,bestDays)=>{const s=stats(games,today);assert.deepEqual([s.days,s.bestDays],[days,bestDays])};
 is(g(1),1,1,1);is(g(1,2,3),3,3,3);      // losing still counts as playing
 is(g(1,2,3),4,3,3);                     // today isn't finished yet
 is({...g(1,2,3),4:fresh()},4,3,3);      // today is started but not finished
 is(g(1,2,3),5,0,3);                     // missed a day
 is(g(1,2,3,5),5,1,3);is(g(2),2,1,1);
});
test('comparing scores',()=>{
 const t=(others,beaten,tied)=>compareText({others,beaten,tied}),is=(got,end)=>assert.equal(got,`You are in the ${end}% of participants today.`);
 assert.match(t(0,0,0),/first to finish/);
 is(t(99,99,0),'top 1');is(t(99,72,0),'top 28');is(t(99,20,0),'bottom 21');is(t(99,0,0),'bottom 1');
 is(t(999,999,0),'top 1');
 is(t(1,1,0),'top 50');is(t(1,0,0),'bottom 50');is(t(2,1,0),'top 67');
 is(t(9,0,9),'top 10');      // everyone level
 is(t(99,0,39),'bottom 40'); // 40 players share last place
 for(let n=1;n<60;n++)for(let b=0;b<=n;b++)for(let e=0;b+e<=n;e++){
  const p=+t(n,b,e).match(/(\d+)%/)[1];assert.ok(p>=1&&p<=67,`${n} ${b} ${e}: ${p}`);
 }
});
test('shared results give nothing away',()=>{
 const g=fresh();g.ok=[1,1,0,1];g.hint=[0,1,0,0];g.end='won';
 const t=shareText(1,g,'https://example.test');
 assert.match(t,/🟦🟨⬜🟦 ✅/);
 assert.match(t,/750 of 1,000 points/);
 for(const s of [PUZZLES[0].word,...PUZZLES[0].clues.map(c=>c[1])])assert.ok(!t.includes(s));
});
test('sharing opens a text message on phones only',()=>{
 assert.ok(isPhone('Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) Version/26.1 Mobile/15E148 Safari/604.1'));
 assert.ok(isPhone('Mozilla/5.0 (Linux; Android 16; Pixel 9) Chrome/143.0 Mobile Safari/537.36'));
 assert.ok(!isPhone('Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/143.0 Safari/537.36'));
 assert.ok(!isPhone('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Version/26.1 Safari/605.1.15'));
 const g=fresh();g.ok=[1,1,0,1];g.end='won';
 const message=shareText(1,g,'https://example.test/?a=1&b=2');
 const link=textLink(message);
 assert.ok(link.startsWith('sms:?&body='));
 assert.ok(!/[\n &]/.test(link.slice('sms:?&body='.length)));
 assert.equal(decodeURIComponent(link.split('body=')[1]),message);
});
