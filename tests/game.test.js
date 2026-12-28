import test from 'node:test';
import assert from 'node:assert/strict';
import {PUZZLES,LAUNCH} from '../public/puzzles.js';
import {LIVES,match,accepted,similar,letters,fresh,left,dayNumber,worth,score,MAX,compareText,ordinal,clock,stats,shareText,inviteText,pastDays,replyText,versusText,challengeLink,isPhone,textLink} from '../public/logic.js';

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
 assert.equal(MAX,1000);assert.equal(worth(g),1000);
 assert.equal(score(g),0); /* nothing until it is won */
 g.time=95.9;assert.equal(worth(g),905);
 g.ok=[1,1,0,0];assert.equal(worth(g),905); /* solving clues costs nothing but time */
 g.bad.push('0:LOCK');assert.equal(worth(g),855);
 g.hint[2]=1;assert.equal(worth(g),805); /* a hint takes a life, and 50 points once */
 g.end='won';assert.equal(score(g),805);
 g.time=900;assert.equal(score(g),0);g.time=80000;assert.equal(score(g),0); /* never below 0 */
 g.time=undefined;assert.equal(score(g),900); /* games from before the clock */
 g.end='lost';assert.equal(score(g),0);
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
 const is=(others,beaten,tied,text)=>assert.equal(compareText({others,beaten,tied}),text);
 is(0,0,0,'You’re the first to finish today.');
 is(19,19,0,'You are the top player out of 20 participants today.');
 is(11,2,0,'You are in 10th place out of 12 participants today.');
 is(11,0,0,'You are in 12th place out of 12 participants today.');
 is(1,0,0,'You are in 2nd place out of 2 participants today.');
 is(19,15,4,'You are tied for the top score out of 20 participants today.');
 is(19,10,2,'You are tied for 8th place out of 20 participants today.');
 is(1499,479,0,'You are in 1,021st place out of 1,500 participants today.');
 assert.deepEqual([1,2,3,4,11,12,13,21,22,23,101,111,112].map(ordinal),['1st','2nd','3rd','4th','11th','12th','13th','21st','22nd','23rd','101st','111th','112th']);
});
test('shared results give nothing away',()=>{
 const g=fresh();g.ok=[1,1,0,1];g.hint=[0,1,0,0];g.end='won';g.time=42;
 const site='https://example.test',t=shareText(1,g,site);
 assert.equal(t,'I scored 908 on Sneaky Linkee No. 1 🔗🔗💥\nGot it in 0:42 with 3 of the 4 clues.\nCan you beat me?\nhttps://example.test/c/1-908');
 const lost={...g,end:'lost'};
 assert.equal(shareText(1,lost,site),'Sneaky Linkee No. 1 stumped me 😩\nCan you get it?\nhttps://example.test/c/1');
 for(const text of [t,shareText(1,lost,site),replyText(1,g,900,site),replyText(1,lost,900,site)])
  for(const s of [PUZZLES[0].word,...PUZZLES[0].clues.map(c=>c[1])])assert.ok(!text.includes(s));
 assert.equal(challengeLink(4,{...g,time:5000},site),site+'/c/4'); /* a win worth 0 has no score to beat */
});
test('answering a challenge',()=>{
 const g=fresh();g.end='won';g.time=100;const lost={...g,end:'lost'},r=(x,n)=>replyText(4,x,n,'https://s.test');
 assert.match(r(g,850),/^I beat your 850 .* 900 points/);assert.match(r(g,950),/^You win .* 900 to your 950/);
 assert.match(r(g,900),/^We tied at 900/);assert.match(r(g,0),/stumped you/);assert.match(r(lost,850),/^You win\./);assert.match(r(lost,0),/stumped me too/);
 assert.equal(versusText(g,850),'You beat your friend by 50 points!');assert.equal(versusText(g,901),'Your friend beat you by 1 point.');
 assert.equal(versusText(g,900),'You tied with your friend!');assert.equal(versusText(lost,0),'This one stumped you both.');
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
test('invite codes travel in shared links',()=>{
 const g=fresh();g.end='won';g.time=100;
 assert.ok(shareText(4,g,'https://s.test','abcdef0123').endsWith('\nhttps://s.test/c/4-900?f=abcdef0123'));
 assert.ok(shareText(4,{...g,end:'lost'},'https://s.test','abcdef0123').endsWith('\nhttps://s.test/c/4?f=abcdef0123'));
 assert.ok(shareText(4,g,'https://s.test').endsWith('/c/4-900'));
 assert.ok(inviteText('https://s.test','abcdef0123').endsWith('\nhttps://s.test/?f=abcdef0123'));
});
test('past puzzles never include today’s',()=>{
 assert.deepEqual(pastDays(1,42),[]);
 assert.deepEqual(pastDays(4,42),[3,2,1]);
 assert.equal(pastDays(43,42).length,41);assert.ok(!pastDays(43,42).includes(1)); /* No. 1 is back on day 43 */
 assert.equal(pastDays(100,42).length,41);assert.ok(!pastDays(100,42).includes(16));
});
