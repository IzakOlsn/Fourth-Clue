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

export const fresh=()=>({hint:[0,0,0,0],ok:[0,0,0,0],bad:[],end:'',draft:['','','','',''],msg:['','','','','']});
/* A wrong guess costs a life, and so does each word and letter count */
export const left=g=>Math.max(0,LIVES-g.bad.length-g.hint.filter(Boolean).length);
export const untouched=g=>!g.end&&!g.bad.length&&!g.hint.some(Boolean)&&!g.ok.some(Boolean)&&!g.draft.some(Boolean);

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
 return {played:done.length,rate:done.length?Math.round(100*wins/done.length):0,streak,best};
}

/* Spoiler-free: blue = solved, yellow = solved with the letter count, white = not solved */
export function shareText(day,g,url){
 const n=left(g);
 return `Sneaky Linkee No. ${day}\n`+
  g.ok.map((ok,k)=>ok?(g.hint[k]?'🟨':'🟦'):'⬜').join('')+(g.end==='won'?' ✅':' ❌')+'\n'+
  (g.end==='won'?`${n} of ${LIVES} lives left`:'Didn’t get it')+'\n'+url;
}

export const isPhone=userAgent=>/iPhone|iPod|Android/.test(userAgent);
/* "?&" looks odd but is deliberate: iPhones read the message after "&", Android after "?" */
export const textLink=message=>'sms:?&body='+encodeURIComponent(message);
