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

/* Points start at 1,000. Every second costs 1, and every life lost costs 50, whether to a wrong guess or a hint.
   Never below 0, and a loss scores 0. worth() is what a correct guess would score right now.
   Keep in step with supabase/schema.sql */
export const MAX=1000,LIFE_COST=50;
export const unanswered=g=>g.ok.filter(x=>!x).length;
export const seconds=g=>Math.min(86400,Math.floor(g.time||0));
export const worth=g=>Math.max(0,MAX-seconds(g)-LIFE_COST*(LIVES-left(g)));
export const clock=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
export const score=g=>g.end==='won'?worth(g):0;
export const points=n=>n.toLocaleString('en-US');

/* 1st, 2nd, 3rd, 4th, 11th, 21st */
export const ordinal=n=>points(n)+(n%100>10&&n%100<14?'th':['th','st','nd','rd'][n%10]||'th');
/* Where a score places among everyone who finished the same puzzle, this player included.
   Players with the same score share a place */
export function compareText({others,beaten,tied}){
 if(!others)return 'You’re the first to finish today.';
 const place=others-beaten-tied+1,all=`out of ${points(others+1)} participants today.`;
 if(place===1)return tied?`You are tied for the top score ${all}`:`You are the top player ${all}`;
 return `You are ${tied?'tied for':'in'} ${ordinal(place)} place ${all}`;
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

/* A link that dares a friend to beat this result. See server/challenge.js */
export const challengeLink=(day,g,site,code)=>`${site}/c/${day}${score(g)?'-'+score(g):''}${code?'?f='+code:''}`;
const NEEDED=['without solving a single clue','with just 1 of the 4 clues','with 2 of the 4 clues','with 3 of the 4 clues','with all 4 clues'];
/* Spoiler-free. The link goes last, on its own line, so phones turn it into a picture */
export function shareText(day,g,site,code){
 const link=challengeLink(day,g,site,code),n=left(g);
 if(g.end!=='won')return `Sneaky Linkee No. ${day} stumped me 😩\nCan you get it?\n${link}`;
 return `I scored ${points(score(g))} on Sneaky Linkee No. ${day} ${'🔗'.repeat(n)}${'💥'.repeat(LIVES-n)}\n`+
  `Got it${seconds(g)?' in '+clock(seconds(g)):''} ${NEEDED[4-unanswered(g)]}.\nCan you beat me?\n${link}`;
}
/* For inviting someone before today's puzzle is finished */
export const inviteText=(site,code)=>`Play today’s Sneaky Linkee with me 🔗\nFinish it and we both unlock a past puzzle.\n${site}/?f=${code}`;
/* Past puzzles that can be unlocked, newest first. Only the first time each one ran, and never one that is back today */
export const pastDays=(today,count)=>Array.from({length:Math.max(0,Math.min(today-1,count))},(_,i)=>Math.min(today-1,count)-i).filter(d=>(today-d)%count);
/* The answer to a friend's challenge. theirs: the friend's score, or 0 if they were stumped */
export function replyText(day,g,theirs,site){
 const mine=score(g),won=g.end==='won',p=points(mine),t=points(theirs),name='Sneaky Linkee No. '+day;
 return (!won?(theirs?`You win. ${name} stumped me 😩`:`${name} stumped me too 😩`)
  :!theirs?`I got the one that stumped you 😎 ${p} points on ${name}`
  :mine>theirs?`I beat your ${t} 😎 ${p} points on ${name}`
  :mine===theirs?`We tied at ${p} on ${name} 🤝`
  :`You win 👏 I got ${p} to your ${t} on ${name}`)+`\nRematch tomorrow?\n${site}`;
}
/* The same thing, said to the player */
export function versusText(g,theirs){
 const mine=score(g),d=points(Math.abs(mine-theirs))+(Math.abs(mine-theirs)===1?' point':' points');
 if(g.end!=='won')return theirs?`Your friend wins this one with ${points(theirs)}.`:'This one stumped you both.';
 if(!theirs)return 'You got the one that stumped your friend!';
 return mine>theirs?`You beat your friend by ${d}!`:mine===theirs?'You tied with your friend!':`Your friend beat you by ${d}.`;
}

export const isPhone=userAgent=>/iPhone|iPod|Android/.test(userAgent);
/* "?&" looks odd but is deliberate: iPhones read the message after "&", Android after "?" */
export const textLink=message=>'sms:?&body='+encodeURIComponent(message);

/* A group's leaderboard. by: 'today', 'week' or 'total'. Equal scores share a place; anyone who hasn't played today goes last, with no place */
export function standings(members,by){
 const list=members.map(m=>({...m,points:m[by]})).sort((a,b)=>(b.points??-1)-(a.points??-1)||a.member-b.member);
 return list.map(m=>({...m,place:m.points===null?null:1+list.filter(x=>x.points>m.points).length}));
}
export const groupText=(name,site,code,mine)=>`Join “${name}” on Sneaky Linkee 🔗\nOne word puzzle a day. Let’s see who scores highest.\n${site}/g/${code}${mine?'?f='+mine:''}`;
