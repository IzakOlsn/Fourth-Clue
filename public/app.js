import {PUZZLES,LAUNCH} from './puzzles.js';
import {LIVES,letters,norm,match,accepted,similar,fresh,left,untouched,dayNumber,MAX,LIFE_COST,seconds,clock,worth,score,points,compareText,stats,shareText,inviteText,pastDays,replyText,versusText,isPhone,textLink} from './logic.js';
import {confetti} from './confetti.js';
import * as cloud from './cloud.js';
import {invite,setInvite} from './invite.js';

/* Keeps the game's first name: changing it would erase every player's progress and streaks */
const KEY='four-to-one-daily';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const SIMILAR='Similar meaning, different word.';
const lives=n=>n+(n===1?' life':' lives');
const today=()=>dayNumber(new Date(),LAUNCH);

const valid=d=>d&&d.v===2&&d.games;
const read=()=>{try{const d=JSON.parse(localStorage.getItem(KEY));return valid(d)?d:null}catch{return null}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
let S=read()||{v:2,games:{}},day=today(),asking=false;
/* An unlocked past puzzle is on screen. Those games are kept apart, so they never touch stats, streaks or places */
let old=false;
/* After a loss, the answers still to be shown, in order (4 = winning word) */
let hidden=[],revealing=0;

const puzzle=()=>PUZZLES[(day-1)%PUZZLES.length];
const game=()=>old?(S.past??={})[day]??=fresh():S.games[day]??=fresh();
const say=t=>{$('say').textContent='';setTimeout(()=>$('say').textContent=t,30)};
function countdown(){
 const n=new Date(),t=Math.max(0,Math.floor((new Date(n.getFullYear(),n.getMonth(),n.getDate()+1)-n)/1000));
 return [t/3600,t/60%60,t%60].map(x=>String(Math.floor(x)).padStart(2,'0')).join(':');
}

/* Tiles show the word/letter breakdown, and fill in with whatever is typed */
function tiles(answer,typed){
 const t=letters(typed),step=Math.min(60,500/letters(answer).length);let n=0; /* the last tile turns within a second */
 return '<div class="tiles" aria-hidden="true">'+answer.split(' ').map(w=>'<span>'+[...w].map(()=>{const c=t[n]||'',at=n===t.length;return `<i class="${c?'full':at?'at':''}" style="animation-delay:${Math.round(n++*step)}ms">${esc(c)}</i>`}).join('')+'</span>').join('')+'</div>';
}
function shape(answer){
 const w=answer.split(' ').map(x=>x.length);
 return w.length===1?`1 word, ${w[0]} letters`:`${w.length} words: ${w.join(' + ')} letters`;
}
const field=(k,label,hint,g,max)=>`<input id="in${k}" aria-label="${label}" placeholder="${hint}" value="${esc(g.draft[k])}" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" enterkeyhint="go" maxlength="${max}">`;

function clueHTML(c,k,g,flip){
 const open=!g.ok[k]&&!g.end,answer=c[1];
 if(g.end&&hidden.includes(k))return `<section class="clue" aria-label="Clue ${k+1}"><h2>${esc(c[0])}</h2>${tiles(answer,'')}</section>`;
 const box=field(k,'Answer to clue '+(k+1),'Your word',g,g.hint[k]?answer.length:30);
 return `<section class="clue ${g.ok[k]?'ok':''} ${flip===k?'flip':''}" aria-label="Clue ${k+1}"><h2>${esc(c[0])}</h2>`+
 (open?`<form data-k="${k}">${g.hint[k]?`<div class="type"><div id="t${k}">${tiles(answer,g.draft[k])}</div>${box}</div>`:box}<button>Check</button>${g.hint[k]?'':`<button class="hint" type="button" data-hint="${k}" aria-label="Hint for clue ${k+1}, costs a life"${left(g)<2?' disabled':''}>Hint</button>`}</form>
  ${g.msg[k]?`<p class="msg${g.msg[k]===SIMILAR?' near':''}">${esc(g.msg[k])}</p>`:''}
  ${g.hint[k]?`<p class="shape">${shape(answer)}</p>`:''}`
 :tiles(answer,answer).replace('aria-hidden="true"',`role="img" aria-label="${esc(answer)}"`))+'</section>';
}
/* The score a friend dared this player to beat, saved by challenge.js. 0 means it stumped them; null means no challenge */
function friend(){
 try{const f=JSON.parse(localStorage.getItem('sneaky-linkee-friend'));return f?.day===day&&f.score>=0&&f.score<=1000?f.score:null}catch{return null}
}
function shareHTML(g){
 const rival=friend(),button=(what,text,go)=>`<button${go?' class="go"':''} type="button" data-do="${what}">${text}</button>`;
 return `<div class="share"><p>${rival!==null?'Let them know how you did.':g.end==='won'?`Who do you know that could beat ${points(score(g))}?`:'Know someone who could get this one?'}</p><div class="row">`+
  (rival!==null?button('reply','Send your score back',1)+button('share','Challenge someone else'):button('share','Challenge a friend',1)+(navigator.share&&isPhone(navigator.userAgent)?button('more','More ways to share'):''))+`</div><div id="unlock">${unlockHTML()}</div></div>`;
}

/* Inviting a friend: when they finish a game, both players unlock a past puzzle.
   perks: {code, earned, days} from Supabase, or null until it is known. Nothing about it shows until then */
let perks=null,both=false;
const title=d=>new Date(LAUNCH[0],LAUNCH[1]-1,LAUNCH[2]+d-1).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
const list=()=>pastDays(today(),PUZZLES.length).filter(d=>!S.games[d]?.end);
const opened=d=>!!(perks?.days.includes(d)||S.past?.[d]);
const locked=()=>list().filter(d=>!opened(d));
const spare=()=>perks&&locked().length?Math.max(0,perks.earned-perks.days.length):0;
function unlockHTML(){
 const n=spare();
 if(n)return `<p>${both?'You and your friend each unlocked a past puzzle!':n===1?'Your friend played! You unlocked a past puzzle.':`You have ${n} past puzzles to unlock!`}</p><div class="row"><button class="go" type="button" data-do="past">Pick a puzzle</button></div>`;
 return perks&&locked().length?'<p class="deal">When a friend you invite finishes a puzzle, you both unlock a past one. <button class="quit" type="button" data-do="past">Past puzzles</button></p>':'';
}
function pastHTML(note){
 const n=spare(),rows=list();
 return `<p>${esc(note||(n?`You can unlock ${n===1?'1 puzzle':n+' puzzles'}. Pick any one below.`:!rows.length?'You’ve played them all.':'Invite a friend. When they finish a puzzle, you both unlock a past one.'))}</p>`+
 (n||!locked().length?'':perks?'<div class="row"><button class="go" type="button" data-invite>Invite a friend</button></div>':'<p>Finish today’s puzzle first, then you can invite.</p>')+
 '<ul class="past">'+rows.map(d=>{
  const g=S.past?.[d],open=opened(d);
  return `<li><span><b>No. ${d}</b> ${title(d).split(',')[0]}</span>${open?`<button type="button" data-play="${d}">${g?.end?points(score(g))+' points':g?'Continue':'Play'}</button>`:n?`<button class="go" type="button" data-unlock="${d}">Unlock</button>`:'<span class="lock">Locked</span>'}</li>`;
 }).join('')+'</ul><p class="fine">Past puzzles don’t count toward your stats or streaks.</p>';
}
function showPerks(){
 if($('unlock'))$('unlock').innerHTML=unlockHTML();
 $('openPast').hidden=!list().length||!perks&&!S.past;
 $('openStats').classList.toggle('new',spare()>0);
 if($('past').open&&!$('past').querySelector(':disabled'))$('pastBody').innerHTML=pastHTML();
}
/* Counts a waiting invite once this player has finished a game, then looks up what they have unlocked */
let checking=null;
const checkPerks=()=>checking??=(async()=>{
 try{
  const i=invite();
  if(i?.played&&S.games[i.played]?.end&&S.quiet!==i.played){
   both=await cloud.claim(S.games,i.played,i.code)||both;
   setInvite(null);
  }
  perks=await cloud.unlocks();
  if(perks)S.code=perks.code;else delete S.code;
  save();showPerks();
 }catch{}
 checking=null;
})();
/* How the score was earned */
function scoreHTML(g){
 const hints=g.hint.filter(Boolean).length,wrong=g.bad.length,rows=[['Time '+clock(seconds(g)),seconds(g)],[hints===1?'1 hint':hints+' hints',hints*LIFE_COST],[wrong===1?'1 wrong guess':wrong+' wrong guesses',wrong*LIFE_COST]];
 return `<p class="score"><b>${points(score(g))}</b> points</p>`+(g.end==='won'?`<dl class="pts"><div><dt>Start</dt><dd>${points(MAX)}</dd></div>`+rows.filter(x=>x[1]).map(([t,p])=>`<div><dt>${t}</dt><dd>−${points(p)}</dd></div>`).join('')+'</dl>':'');
}
/* Days in a row, for signed-in players only */
let member=null;
function daysText(){
 const n=member?stats(S.games,today()).days:0;
 return n>1?`🔥 ${n} days in a row`:n?'🔥 Day 1 of your streak':'';
}
async function checkMember(){
 member=await cloud.account();
 if($('days'))$('days').textContent=daysText();
 return member;
}
function daysHTML(){
 const s=stats(S.games,today()),done=S.games[today()]?.end;
 return `<p class="days">${daysText()||'Daily streak'}</p><p>${!s.days?'Finish today’s puzzle to start one.':done?'Come back tomorrow to keep it going.':'Finish today’s puzzle to keep it going.'}${s.bestDays>1?` Your longest is ${s.bestDays} days.`:''}</p>`;
}
function statsHTML(all){
 const s=stats(S.games,today());
 return `<dl class="stats${all?' all':''}">`+[['Played',s.played],['Win %',s.rate],['Win streak',s.streak],['Best streak',s.best],...(all?[['Best score',points(s.top)],['Average',points(s.average)]]:[])].map(([t,n])=>`<div><dt>${t}</dt><dd>${n}</dd></div>`).join('')+'</dl>';
}
function finalHTML(p,g,flip){
 /* While the answers are being shown one by one, the result waits */
 if(g.end&&revealing)return `<section id="final" class="${flip===4?'flip':hidden.includes(4)?'blank':''}" aria-label="Winning word"><h2 class="tag">Winning word</h2>${tiles(p.word,hidden.includes(4)?'':p.word)}</section>`;
 if(g.end&&old)return `<section id="final" class="result ${flip===4?'flip':''}" aria-label="Result"><h2 class="tag">Winning word</h2>${tiles(p.word,p.word).replace('aria-hidden="true"',`role="img" aria-label="${esc(p.word)}"`)}
  <h2>${g.end==='won'?`You got it with ${lives(left(g))} left`:left(g)?'Not this time':'Out of lives'}</h2>${scoreHTML(g)}<p>${esc(p.why)}</p>
  <div class="row"><button class="go" type="button" data-do="today">${S.games[today()]?.end?'Back to today':'Play today’s puzzle'}</button><button type="button" data-do="past">More past puzzles</button></div></section>`;
 if(g.end)return `<section id="final" class="result ${flip===4?'flip':''}" aria-label="Result"><h2 class="tag">Winning word</h2>${tiles(p.word,p.word).replace('aria-hidden="true"',`role="img" aria-label="${esc(p.word)}"`)}
  <h2>${g.end==='won'?`You got it with ${lives(left(g))} left`:left(g)?'Not this time':'Out of lives'}</h2>${scoreHTML(g)}${friend()===null?'':`<p id="versus">${versusText(g,friend())}</p>`}<p id="compare">${esc(compared[day]||'')}</p><p id="days">${daysText()}</p>${shareHTML(g)}<p>${esc(p.why)}</p>
  ${today()>day?'<div class="row"><button class="go" type="button" data-do="today">Play today’s puzzle</button></div>':''}
  ${statsHTML()}${today()===day?`<p class="wait">Next puzzle in</p><p id="timer">${countdown()}</p>`:''}</section>`;
 return `<section id="final" aria-label="Winning word"><h2 class="tag">Winning word</h2>
  <form data-k="4">${field(4,'Winning word','One word to describe all four',g,30)}<button>Guess</button></form>
  ${g.msg[4]?`<p class="msg">${esc(g.msg[4])}</p>`:''}</section>
  <div class="end">${old?'<button class="quit" type="button" data-do="today">Back to today</button>':''}${asking?'<div class="row"><button type="button" data-do="quit">Yes, show the answers</button><button type="button" data-do="stay">Keep playing</button></div>':'<button class="quit" type="button" data-do="ask">Give up</button>'}</div>`;
}
const scoreNow=g=>points(g.end?score(g):worth(g))+' points';
/* Lives are links in a chain */
const chain=n=>Array.from({length:LIVES},(_,i)=>`<i class="${i<n?'':'off'}"></i>`).join('')+`<span>${lives(n)} left</span>`;
/* focus: the element to focus. flip: the clue whose tiles turn over (4 = winning word) */
function render(focus,flip){
 const p=puzzle(),g=game();
 $('board').innerHTML=p.clues.map((c,k)=>clueHTML(c,k,g,flip)).join('')+finalHTML(p,g,flip);
 /* The date of the puzzle on screen, which stays put if a game runs past midnight */
 $('puzzleDate').textContent=title(day);
 $('lives').innerHTML=chain(left(g))+`<span id="now">${scoreNow(g)}</span>`;
 if(focus)$(focus)?.focus();
 save();
 if(g.end&&!revealing&&!old)showComparison();
}
/* Asks how this score compares, once per finished puzzle. Shows nothing if it can't be reached */
const compared={};
async function showComparison(){
 const d=day;
 if(d in compared||S.quiet===d)return;
 compared[d]='';
 try{
  const c=await cloud.compare(S.games,d);
  if(c)compared[d]=compareText(c);
  if(d===day&&$('compare'))$('compare').textContent=compared[d];
 }catch{delete compared[d]}
 checkPerks();
}
function finish(result,text){
 const g=game();g.time=seconds(g);g.end=result;asking=false;
 document.activeElement?.blur(); /* puts the phone keyboard away so the result is visible */
 if(!old){
  const i=invite();if(i&&(!i.played||S.quiet===i.played))setInvite({...i,played:day});
  syncGames();
 }
 if(result==='lost'){reveal(text);return}
 render(null,4);say(text);$('final').scrollIntoView({block:'start'});
 setTimeout(confetti,450); /* once the tiles have turned over */
}
/* After a loss: shows each missing answer from the top down, then the winning word, one a second */
const SHOW=1000;
function reveal(text){
 const p=puzzle(),g=game(),list=[0,1,2,3].filter(k=>!g.ok[k]).concat(4),start=performance.now();
 hidden=[...list];scrollTo(0,0);
 (function next(){
  const n=list.length-hidden.length,k=hidden.shift();
  if(k===undefined){stopReveal();render();say(text);$('final').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});return}
  revealing=setTimeout(next,start+(n+1)*SHOW-performance.now());
  render(null,k);
  $('board').children[k].scrollIntoView({block:'nearest'});
  if(k<4)say(p.clues[k][0]+': '+p.clues[k][1]+'.');
 })();
}
function stopReveal(){clearTimeout(revealing);revealing=0;hidden=[]}
/* Losing a life: the last link in the chain turns red, snaps off and falls off the bottom of the screen.
   The link is its own element, starting exactly where the lost link was. The lives bar itself never moves:
   if a phone keyboard has pushed the bar out of sight, the link just falls into view from above */
let settle=0;
function loseLife(){
 const from=$('lives').children[left(game())].getBoundingClientRect(),link=document.createElement('div');
 $('lost')?.remove();
 link.id='lost';link.setAttribute('aria-hidden','true');
 for(const side of ['left','top','width','height'])link.style[side]=from[side]+'px';
 link.style.setProperty('--fall',Math.max(innerHeight,document.documentElement.clientHeight)-from.top+40+'px');
 document.body.append(link);setTimeout(()=>link.remove(),1800);
 /* The points it cost drop off the score */
 const now=$('now').getBoundingClientRect(),minus=document.createElement('div');
 $('minus')?.remove();
 minus.id='minus';minus.textContent='−'+LIFE_COST;minus.setAttribute('aria-hidden','true');
 minus.style.left=now.left+now.width/2+'px';minus.style.top=now.bottom+'px';
 document.body.append(minus);setTimeout(()=>minus.remove(),1800);
 $('lives').classList.add('hurt');clearTimeout(settle);settle=setTimeout(()=>$('lives').classList.remove('hurt'),900);
}
function wrong(k,text){
 const g=game(),id=k+':'+norm(g.draft[k]),repeat=g.bad.includes(id);
 if(repeat)text='You already tried that one.'; /* a repeat costs nothing */
 else g.bad.push(id);
 if(!left(g)){finish('lost','Out of lives. The word was '+puzzle().word);loseLife();return}
 g.msg[k]=text;render('in'+k);$('in'+k).select();
 $('in'+k).closest('form').classList.add('shake');
 if(repeat)say(text);
 else{loseLife();say(`${text} ${lives(left(g))} left.`)}
}
function useHint(k){
 const g=game(),a=puzzle().clues[k][1];
 if(g.end||g.ok[k]||g.hint[k]||left(g)<2)return;
 g.hint[k]=1;g.draft[k]=letters(g.draft[k]).slice(0,a.length);
 render('in'+k);loseLife();say(shape(a)+`. ${lives(left(g))} left.`);
}
function go(d,past=false){stopReveal();day=d;old=past;asking=false;render();scrollTo(0,0)}
async function share(b,how){
 const text=how==='reply'?replyText(day,game(),friend(),location.origin):shareText(day,game(),location.origin,S.code);
 await sendText(b,text,how);
}
async function sendText(b,text,how){
 if(how==='more'){try{await navigator.share({text})}catch{}return}
 /* iPhone and Android open a new text message; iPads get their share sheet; computers copy to the clipboard */
 if(isPhone(navigator.userAgent)){const a=document.createElement('a');a.href=textLink(text);a.click();return}
 if(navigator.share&&matchMedia('(pointer:coarse)').matches){
  try{await navigator.share({text});return}catch(e){if(e.name==='AbortError')return}
 }
 try{await navigator.clipboard.writeText(text);b.textContent='Copied. Now paste it to a friend';say('Copied')}catch{b.textContent='Couldn’t copy'}
}

$('board').addEventListener('input',e=>{
 const k=+e.target.id.slice(2),g=game();g.draft[k]=e.target.value;
 if(k<4&&g.hint[k])$('t'+k).innerHTML=tiles(puzzle().clues[k][1],e.target.value);
 save();
});
$('board').addEventListener('submit',e=>{
 e.preventDefault();
 const k=+e.target.dataset.k,p=puzzle(),g=game(),v=g.draft[k];
 if(!norm(v)){$('in'+k).focus();return}
 if(k===4){
  if(match(v,[p.word,...(p.also||[])]))finish('won',`Correct. ${p.word}. You win ${points(worth(g))} points with ${lives(left(g))} left.`);
  else wrong(4,p.clues.some(c=>match(v,accepted(c)))?'That’s one of the four words. What do they all describe?':'Not the winning word. Guess again.');
 }else if(match(v,accepted(p.clues[k]))){
  g.ok[k]=1;g.msg[k]='';
  const n=[1,2,3].map(d=>(k+d)%4).find(j=>!g.ok[j]);
  render('in'+(n??4),k);say(`Correct: ${p.clues[k][1]}.`);
 }else wrong(k,match(v,similar(p.clues[k]))?SIMILAR:'Not that one. Try again.');
});
$('board').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const g=game();
 if(b.dataset.hint){
  /* Every hint asks first; only Yes costs a life */
  hintFor=+b.dataset.hint;$('confirmHint').showModal();
 }
 switch(b.dataset.do){
  case 'ask':asking=true;render();document.querySelector('[data-do=stay]').focus();break;
  case 'stay':asking=false;render('in4');break;
  case 'quit':finish('lost','The word was '+puzzle().word);break;
  case 'today':go(today());break;
  case 'past':openPast();break;
  case 'share':case 'reply':case 'more':share(b,b.dataset.do);
 }
});
function openPast(){$('stats').close();$('pastBody').innerHTML=pastHTML();$('past').showModal();$('past').scrollTop=0}
$('openPast').onclick=openPast;
$('pastBody').onclick=async e=>{
 const b=e.target.closest('button');if(!b)return;
 if('invite' in b.dataset){
  /* A finished game makes the better message: it dares the friend to beat it */
  const g=S.games[today()];
  sendText(b,g?.end?shareText(today(),g,location.origin,S.code):inviteText(location.origin,S.code));return;
 }
 const d=+(b.dataset.play||b.dataset.unlock);
 if(b.dataset.unlock){
  for(const x of $('pastBody').querySelectorAll('button'))x.disabled=true;
  let ok=false,note='That puzzle couldn’t be unlocked. Please try again.';
  try{ok=await cloud.unlockPast(d);if(ok)perks.days.push(d)}catch{}
  if(!ok){$('pastBody').innerHTML=pastHTML(note);return}
  both=false;showPerks();
 }
 $('past').close();go(d,true);
};
let hintFor=0;
$('hintYes').onclick=()=>{$('confirmHint').close();useHint(hintFor)};
$('openHelp').onclick=()=>$('help').showModal();
$('openStats').onclick=()=>{showPerks();$('statsBody').innerHTML=statsHTML(true);$('stats').showModal();showAccount()};

/* Accounts: optional, and only there to carry stats to another device */
async function showAccount(note=''){
 const box=$('account'),line=t=>`<p>${esc(t)}</p>`;
 try{
  const me=await checkMember();
  $('askDelete').hidden=!me;
  if(me)box.innerHTML=daysHTML()+line(note||'Signed in as '+me.email+'. Your stats are saved.')+'<button type="button" data-account="out">Sign out</button>';
  else if(await cloud.canSignIn())box.innerHTML=line(note||'Sign in to track how many days in a row you play, and keep your stats if you change phones.')+'<button class="go" type="button" data-account="in">Sign in with Google</button>';
  else box.innerHTML=note?line(note):'';
 }catch{box.innerHTML=note?line(note):''}
}
async function syncGames(){
 try{await checkMember();if(await cloud.sync(S.games)){save();if(!revealing&&!document.activeElement?.closest?.('#board'))render();if($('stats').open){$('statsBody').innerHTML=statsHTML(true);showAccount()}}}catch{}
}
$('askDelete').onclick=()=>{
 $('askDelete').hidden=true;
 $('account').innerHTML='<p>Delete your account and all your saved scores? This can’t be undone.</p><button type="button" data-account="delete">Yes, delete</button><button type="button" data-account="keep">Keep it</button>';
 $('account').querySelector('[data-account=keep]').focus();
};
$('account').onclick=async e=>{
 const b=e.target.closest('button'),todo=b?.dataset.account;if(!todo)return;
 if(todo==='keep'){showAccount();return}
 b.disabled=true;
 try{
  if(todo==='in'){await cloud.signIn();return}
  /* Without this, today's finished game would be sent again under a new guest id */
  S.quiet=today();perks=null;delete S.code;save();
  if(todo==='out'){await cloud.signOut();showAccount('You’re signed out.')}
  if(todo==='delete'){await cloud.deleteAccount();showAccount('Your account and saved scores are deleted.')}
 }catch{showAccount('That didn’t work. Please try again.')}
};
/* Tapping outside a dialog closes it */
for(const d of [$('help'),$('stats'),$('past'),$('confirmHint')])d.addEventListener('click',e=>{
 if(e.target!==d)return;const r=d.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
});

/* The game clock runs only while the puzzle is on screen. It waits for the first tutorial to be closed */
let learning=false,last=performance.now(),ticks=0;
function runClock(){
 const now=performance.now(),gone=Math.min(2,(now-last)/1000),g=game();last=now; /* a phone waking from sleep doesn't count */
 if(g.end||learning||document.hidden)return;
 g.time=(g.time||0)+gone;
 $('now').textContent=scoreNow(g);
 if(++ticks%5===0)save();
}
addEventListener('pagehide',()=>{if(!game().end)save()});
/* Run the countdown, and bring in the new puzzle at midnight (never in the middle of a game) */
let seen=today();
function tick(){
 runClock();
 if($('timer'))$('timer').textContent=countdown();
 const t=today();if(t===seen)return;seen=t;
 if(t!==day&&!old){if(untouched(game()))go(t);else if(game().end)render()}
}
setInterval(tick,1000);
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){if(!game().end)save();return}
 last=performance.now();tick();
});
/* A second tab follows the first one, so it can't be used for another go */
addEventListener('storage',e=>{if(e.key===KEY){const d=read(),same=x=>JSON.stringify(x,(k,v)=>k==='time'?undefined:v);if(d){const changed=same(d)!==same(S);S=d;if(changed)render()}}});

render();
cloud.returned().then(async back=>{
 await syncGames();
 if(back){delete S.quiet;save();$('openStats').click()}
 checkPerks();
}).catch(()=>{$('openStats').click();showAccount('Sign-in didn’t work. Please try again.')});
/* The tutorial opens by itself once, before a player's first game */
if(!S.seen){S.seen=1;save();learning=true;$('help').addEventListener('close',()=>{learning=false;last=performance.now()},{once:true});$('help').showModal()}
