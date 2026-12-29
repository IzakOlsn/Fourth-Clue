import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {standings,groupText,dayNumber} from '../public/logic.js';
import {LAUNCH} from '../public/puzzles.js';
const m=(member,today,week)=>({member,name:'p'+member,today,week,total:week});

test('group places: ties share one, and nobody is placed before they play',()=>{
 const rows=standings([m(1,null,900),m(2,700,700),m(3,0,0),m(4,700,2000),m(5,null,0)],'today');
 assert.deepEqual(rows.map(r=>[r.member,r.place]),[[2,1],[4,1],[3,3],[1,null],[5,null]]);
 assert.deepEqual(standings([m(1,null,900),m(2,1,900),m(3,0,2000)],'week').map(r=>[r.member,r.place]),[[3,1],[1,2],[2,2]]);
});
test('the invite says the group name and ends with its link',()=>{
 assert.match(groupText('Olson Family','https://x.com','0123456789'),/“Olson Family”[^]*\nhttps:\/\/x\.com\/g\/0123456789$/);
 assert.match(groupText('A','https://x.com','0123456789','abcdef0123'),/\/g\/0123456789\?f=abcdef0123$/);
});
test('group weeks start on Monday, as the database counts them',()=>{
 for(let i=0;i<30;i++){const d=new Date(2027,0,4+i),n=dayNumber(d,LAUNCH);assert.equal(n%7,(d.getDay()+6)%7)}
});
test('invite links open the groups page',()=>{
 assert.ok(JSON.parse(readFileSync(new URL('../vercel.json',import.meta.url))).rewrites.some(r=>r.source==='/g/:code'&&r.destination==='/groups'));
});
