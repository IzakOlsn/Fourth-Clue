/* A burst of confetti from both bottom corners. It never blocks taps, and removes itself when done. */
const COLORS=['#81b6f1','#f6c343','#ef5b5b','#3fb27f','#a56be0'];
const SECONDS=3,PIECES=130;

export function confetti(){
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 document.getElementById('confetti')?.remove();
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d');
 const w=innerWidth,h=innerHeight,scale=Math.min(devicePixelRatio||1,2);
 canvas.id='confetti';canvas.setAttribute('aria-hidden','true');
 canvas.width=w*scale;canvas.height=h*scale;c.scale(scale,scale);
 document.body.append(canvas);

 const rand=(a,b)=>a+Math.random()*(b-a);
 /* Speeds follow the screen size, so the burst reaches the upper part of any screen */
 const pieces=Array.from({length:PIECES},(_,n)=>{
  const side=n%2?1:-1; /* 1 = from the left corner, -1 = from the right */
  return {x:side>0?-10:w+10,y:h*rand(.8,1),vx:side*rand(.1,1)*Math.min(w,900),vy:-h*rand(.9,1.75),
   size:rand(6,11),turn:rand(0,6.3),spin:rand(-9,9),flip:rand(0,6.3),color:COLORS[n%COLORS.length]};
 });
 const gravity=h*1.5;
 let start,last;
 function frame(now){
  start??=now;
  const t=(now-start)/1000,dt=Math.min(.05,(now-(last??now))/1000);last=now;
  if(t>SECONDS){canvas.remove();return}
  c.clearRect(0,0,w,h);
  c.globalAlpha=Math.min(1,(SECONDS-t)/.6);
  for(const p of pieces){
   p.vy+=gravity*dt;p.vx*=1-.9*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.turn+=p.spin*dt;
   c.save();c.translate(p.x,p.y);c.rotate(p.turn);c.scale(1,Math.cos(p.flip+t*8));
   c.fillStyle=p.color;c.fillRect(-p.size/2,-p.size/3,p.size,p.size/1.5);c.restore();
  }
  requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
}
