/* Game rules with no page access, so they can be tested with `npm test` */
export const LIVES=3;

export const letters=s=>s.toUpperCase().replace(/[^A-Z0-9]/g,'');
export const norm=s=>s.toUpperCase().replace(/&/g,'AND').replace(/[^A-Z0-9 ]/g,'').trim().replace(/^(THE|AN|A) +/,'').replace(/ /g,'');
export const match=(guess,list)=>{
 const g=norm(guess);
 return !!g&&list.some(x=>{const a=norm(x);return g===a||g===a+'S'||g+'S'===a});
};

/* A clue's correct answers, and the different words that only come close (marked "~") */
export const accepted=clue=>clue.slice(1).filter(x=>x[0]!=='~');
export const similar=clue=>clue.slice(1).filter(x=>x[0]==='~').map(x=>x.slice(1));

export const fresh=()=>({time:0,hint:[0,0,0,0],ok:[0,0,0,0],bad:[],end:'',draft:['','','','',''],msg:['','','','','']});
/* A wrong guess costs a life, and so does each word and letter count */
export const left=g=>Math.max(0,LIVES-g.bad.length-g.hint.filter(Boolean).length);
export const untouched=g=>!g.end&&!g.bad.length&&!g.hint.some(Boolean)&&!g.ok.some(Boolean)&&!g.draft.some(Boolean);

/* Points: solving the winning word, plus bonuses for lives kept and clues never needed, less time taken. A loss scores 0.
   Keep in step with supabase/schema.sql.
   worth() is what a correct guess would score right now */
export const POINTS={win:500,life:100,clue:50};
export const unanswered=g=>g.ok.filter(x=>!x).length;
/* A point a second for the first 4 minutes, then a point every 8 seconds. Never takes a score below 0 */
export const seconds=g=>Math.min(86400,Math.floor(g.time||0));
export const late=s=>Math.min(s,240)+Math.floor(Math.max(0,s-240)/8);
const before=g=>POINTS.win+POINTS.life*left(g)+POINTS.clue*unanswered(g);
export const penalty=g=>Math.min(before(g),late(seconds(g)));
export const worth=g=>before(g)-penalty(g);
export const clock=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
export const score=g=>g.end==='won'?worth(g):0;
export const points=n=>n.toLocaleString('en-US');
export const MAX=worth(fresh());

/* Where a score places among everyone who finished the same puzzle, this player included.
   Players with the same score get the same place. Shows whichever end is nearer, and top if they are level */
export function compareText({others,beaten,tied}){
 if(!others)return 'You’re the first to finish today.';
 const share=n=>Math.ceil(100*n/(others+1)),top=share(others-beaten-tied+1),bottom=share(beaten+tied+1);
 return `You are in the ${top<=bottom?'top '+top:'bottom '+bottom}% of participants today.`;
}

/* Day number from the player's own calendar, so a new puzzle arrives at their midnight */
export const dayNumber=(now,launch)=>Math.max(1,Math.round((Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())-Date.UTC(launch[0],launch[1]-1,launch[2]))/864e5)+1);

export function stats(games,today){
 const won=d=>games[d]?.end==='won';
 const done=Object.keys(games).map(Number).filter(d=>games[d].end).sort((a,b)=>a-b);
 const wins=done.filter(won).length;
 let best=0,run=0;
 for(let d=1;d<=today;d++){run=won(d)?run+1:0;best=Math.max(best,run)}
 /* Today's puzzle doesn't break the streak until it is lost */
 let streak=0;
 for(let d=games[today]?.end?today:today-1;d>0&&won(d);d--)streak++;
 /* Days in a row with a finished puzzle, won or lost. Today's doesn't break it until the day is over */
 let bestDays=0,days=0;
 for(let d=1;d<=today;d++){if(games[d]?.end)days++;else if(d<today)days=0;bestDays=Math.max(bestDays,days)}
 const scores=done.map(d=>score(games[d]));
 return {top:Math.max(0,...scores),average:done.length?Math.round(scores.reduce((a,b)=>a+b,0)/done.length):0,played:done.length,rate:done.length?Math.round(100*wins/done.length):0,streak,best,days,bestDays};
}

/* Spoiler-free: blue = solved, yellow = solved with the letter count, white = not solved */
export function shareText(day,g,url){
 const n=left(g);
 return `Sneaky Linkee No. ${day}\n`+
  g.ok.map((ok,k)=>ok?(g.hint[k]?'🟨':'🟦'):'⬜').join('')+(g.end==='won'?' ✅':' ❌')+'\n'+
  (g.end==='won'?`${points(score(g))} of ${points(MAX)} points\n${n} of ${LIVES} lives left`:'Didn’t get it')+'\n'+url;
}

export const isPhone=userAgent=>/iPhone|iPod|Android/.test(userAgent);
/* "?&" looks odd but is deliberate: iPhones read the message after "&", Android after "?" */
export const textLink=message=>'sms:?&body='+encodeURIComponent(message);
