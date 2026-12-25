/* The picture shown with a challenge link: "Can you beat my score?" with the score on it */
import {inflateSync,deflateSync} from 'node:zlib';
import {BASE,DIGITS} from './card-art.js';
const W=1200,H=630,CELL=200,TALL=270,TOP=257,DEEP=286; /* the comma hangs below its cell */
const CRC=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
function chunk(type,data){
 const body=Buffer.concat([Buffer.from(type),data]),out=Buffer.alloc(body.length+8);
 let c=~0;for(const b of body)c=CRC[(c^b)&255]^(c>>>8);
 out.writeUInt32BE(data.length);body.copy(out,4);out.writeUInt32BE(~c>>>0,body.length+4);
 return out;
}
let base,digits;
export function card(score){
 base??=inflateSync(Buffer.from(BASE,'base64'));digits??=inflateSync(Buffer.from(DIGITS,'base64'));
 const px=Buffer.from(base),chars=[...score.toLocaleString('en-US')],wide=c=>c===','?80:CELL;
 let x=Math.round((W-chars.reduce((n,c)=>n+wide(c),0))/2);
 for(const c of chars){
  const i='0123456789,'.indexOf(c),w=wide(c),from=(i%6)*CELL+(CELL-w)/2,row=Math.floor(i/6)*TALL;
  for(let y=0;y<DEEP;y++)digits.copy(px,((TOP+y)*W+x)*3,((row+y)*W+from)*3,((row+y)*W+from+w)*3);
  x+=w;
 }
 const lines=Buffer.alloc((W*3+1)*H);for(let y=0;y<H;y++)px.copy(lines,y*(W*3+1)+1,y*W*3,(y+1)*W*3);
 const head=Buffer.alloc(13);head.writeUInt32BE(W);head.writeUInt32BE(H,4);head[8]=8;head[9]=2;
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',head),chunk('IDAT',deflateSync(lines)),chunk('IEND',Buffer.alloc(0))]);
}
/* "896.png" → the picture, or null */
export function cardFile(name){
 const n=/^\d{1,4}\.png$/.test(name)?parseInt(name,10):0;
 return n>0&&n<=1000&&name===n+'.png'?card(n):null;
}
