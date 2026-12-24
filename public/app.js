import {PUZZLES,LAUNCH} from './puzzles.js';
import {LIVES,letters,norm,match,accepted,similar,fresh,left,untouched,dayNumber,stats,shareText,isPhone,textLink} from './logic.js';
import {confetti} from './confetti.js';

/* Keeps the game's first name: changing it would erase every player's progress and streaks */
const KEY='four-to-one-daily';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const lives=n=>n+(n===1?' life':' lives');
const today=()=>dayNumber(new Date(),LAUNCH);

const valid=d=>d&&d.v===2&&d.games;
const read=()=>{try{const d=JSON.parse(localStorage.getItem(KEY));return valid(d)?d:null}catch{return null}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
let S=read()||{v:2,games:{}},day=today(),asking=false;

const puzzle=()=>PUZZLES[(day-1)%PUZZLES.length];
const game=()=>S.games[day]??=fresh();
const say=t=>{$('say').textContent='';setTimeout(()=>$('say').textContent=t,30)};
function countdown(){
 const n=new Date(),t=Math.max(0,Math.floor((new Date(n.getFullYear(),n.getMonth(),n.getDate()+1)-n)/1000));
 return [t/3600,t/60%60,t%60].map(x=>String(Math.floor(x)).padStart(2,'0')).join(':');
}

/* Tiles show the word/letter breakdown, and fill in with whatever is typed */
function tiles(answer,typed){
 const t=letters(typed);let n=0;
 return '<div class="tiles" aria-hidden="true">'+answer.split(' ').map(w=>'<span>'+[...w].map(()=>{const c=t[n]||'',at=n===t.length;return `<i class="${c?'full':at?'at':''}" style="animation-delay:${n++*60}ms">${esc(c)}</i>`}).join('')+'</span>').join('')+'</div>';
}
function shape(answer){
 const w=answer.split(' ').map(x=>x.length);
 return w.length===1?`1 word, ${w[0]} letters`:`${w.length} words: ${w.join(' + ')} letters`;
}
const field=(k,label,hint,g,max)=>`<input id="in${k}" aria-label="${label}" placeholder="${hint}" value="${esc(g.draft[k])}" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" enterkeyhint="go" maxlength="${max}">`;

function clueHTML(c,k,g,flip){
 const open=!g.ok[k]&&!g.end,answer=c[1];
 const box=field(k,'Answer to clue '+(k+1),'Your word',g,g.hint[k]?answer.length:30);
 return `<section class="clue ${g.ok[k]?'ok':''} ${flip===k?'flip':''}" aria-label="Clue ${k+1}"><h2>${esc(c[0])}</h2>`+
 (open?`<form data-k="${k}">${g.hint[k]?`<div class="type"><div id="t${k}">${tiles(answer,g.draft[k])}</div>${box}</div>`:box}<button>Check</button>${g.hint[k]?'':`<button class="hint" type="button" data-hint="${k}" aria-label="Hint for clue ${k+1}, costs a life"${left(g)<2?' disabled':''}>Hint</button>`}</form>
  ${g.msg[k]?`<p class="msg">${esc(g.msg[k])}</p>`:''}
  ${g.hint[k]?`<p class="shape">${shape(answer)}</p>`:''}`
 :tiles(answer,answer).replace('aria-hidden="true"',`role="img" aria-label="${esc(answer)}"`))+'</section>';
}
function statsHTML(){
 const s=stats(S.games,today());
 return '<dl class="stats">'+[['Played',s.played],['Win %',s.rate],['Streak',s.streak],['Best streak',s.best]].map(([t,n])=>`<div><dt>${t}</dt><dd>${n}</dd></div>`).join('')+'</dl>';
}
function finalHTML(p,g,flip){
 if(g.end)return `<section id="final" class="${flip===4?'flip':''}" aria-label="Result">${tiles(p.word,p.word).replace('aria-hidden="true"',`role="img" aria-label="${esc(p.word)}"`)}
  <h2>${g.end==='won'?`You got it with ${lives(left(g))} left`:left(g)?'Not this time':'Out of lives'}</h2><p>${esc(p.why)}</p>
  <div class="row">${today()>day?'<button class="go" type="button" data-do="today">Play today’s puzzle</button>':''}<button class="go" type="button" data-do="share">Share result</button></div>
  ${statsHTML()}${today()===day?`<p class="wait">Next puzzle in</p><p id="timer">${countdown()}</p>`:''}</section>`;
 return `<section id="final" aria-label="Final word"><h2>What one word do all four describe?</h2>
  <form data-k="4">${field(4,'Final word','Final word',g,30)}<button>Guess</button></form>
  ${g.msg[4]?`<p class="msg">${esc(g.msg[4])}</p>`:''}
  ${asking?'<div class="row"><button type="button" data-do="quit">Yes, show the answers</button><button type="button" data-do="stay">Keep playing</button></div>':'<button class="quit" type="button" data-do="ask">Give up</button>'}</section>`;
}
/* focus: the element to focus. flip: the clue whose tiles turn over (4 = final word) */
function render(focus,flip){
 const p=puzzle(),g=game();
 $('board').innerHTML=p.clues.map((c,k)=>clueHTML(c,k,g,flip)).join('')+finalHTML(p,g,flip);
 /* The date of the puzzle on screen, which stays put if a game runs past midnight */
 $('puzzleDate').textContent=new Date(LAUNCH[0],LAUNCH[1]-1,LAUNCH[2]+day-1).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
 $('lives').innerHTML=Array.from({length:LIVES},(_,n)=>`<i class="${n<left(g)?'':'off'}"></i>`).join('')+`<span>${lives(left(g))} left</span>`;
 if(focus)$(focus)?.focus();
 save();
}
function finish(result,text){
 const g=game();g.end=result;asking=false;
 document.activeElement?.blur(); /* puts the phone keyboard away so the result is visible */
 render(null,4);say(text);$('final').scrollIntoView({block:'start'});
 if(result==='won')setTimeout(confetti,450); /* once the tiles have turned over */
}
/* Losing a life: the lives bar lights up as a pill, and one dot shrinks away */
function loseLife(){
 const n=left(game()),view=window.visualViewport;
 $('lost')?.remove();
 const pill=document.createElement('div');
 pill.id='lost';pill.setAttribute('aria-hidden','true');
 pill.innerHTML=Array.from({length:LIVES},(_,i)=>`<i class="${i<n?'':i===n?'lost':'off'}"></i>`).join('')+`<span>${lives(n)} left</span>`;
 /* Sits on the lives bar, or at the top of what is visible if the phone keyboard has pushed the bar off screen */
 const place=()=>{const r=$('lives').getBoundingClientRect();pill.style.top=Math.max(r.top+r.height/2,(view?.offsetTop??0)+26)+'px'};
 place();document.body.append(pill);
 view?.addEventListener('resize',place);view?.addEventListener('scroll',place);addEventListener('scroll',place);
 setTimeout(()=>{pill.remove();view?.removeEventListener('resize',place);view?.removeEventListener('scroll',place);removeEventListener('scroll',place)},1800);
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
 render('in'+k);say(shape(a)+`. ${lives(left(g))} left.`);
}
function go(d){day=d;asking=false;render();scrollTo(0,0)}
async function share(b){
 const text=shareText(day,game(),location.origin);
 /* iPhone and Android open a new text message; iPads get their share sheet; computers copy to the clipboard */
 if(isPhone(navigator.userAgent)){const a=document.createElement('a');a.href=textLink(text);a.click();return}
 if(navigator.share&&matchMedia('(pointer:coarse)').matches){
  try{await navigator.share({text});return}catch(e){if(e.name==='AbortError')return}
 }
 try{await navigator.clipboard.writeText(text);b.textContent='Copied';say('Result copied')}catch{b.textContent='Couldn’t copy'}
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
  if(match(v,[p.word,...(p.also||[])]))finish('won',`Correct. ${p.word}. You win with ${lives(left(g))} left.`);
  else wrong(4,p.clues.some(c=>match(v,accepted(c)))?'That’s one of the four words. What do they all describe?':'Not the final word. Guess again.');
 }else if(match(v,accepted(p.clues[k]))){
  g.ok[k]=1;g.msg[k]='';
  const n=[1,2,3].map(d=>(k+d)%4).find(j=>!g.ok[j]);
  render('in'+(n??4),k);say(`Correct: ${p.clues[k][1]}.`);
 }else wrong(k,match(v,similar(p.clues[k]))?'Similar meaning, different word.':'Not that one. Try again.');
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
  case 'share':share(b);
 }
});
let hintFor=0;
$('hintYes').onclick=()=>{$('confirmHint').close();useHint(hintFor)};
$('openHelp').onclick=()=>$('help').showModal();
$('openStats').onclick=()=>{$('statsBody').innerHTML=statsHTML();$('stats').showModal()};
/* Tapping outside a dialog closes it */
for(const d of [$('help'),$('stats'),$('confirmHint')])d.addEventListener('click',e=>{
 if(e.target!==d)return;const r=d.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
});

/* Run the countdown, and bring in the new puzzle at midnight (never in the middle of a game) */
let seen=today();
function tick(){
 if($('timer'))$('timer').textContent=countdown();
 const t=today();if(t===seen)return;seen=t;showDate();
 if(t!==day){if(untouched(game()))go(t);else if(game().end)render()}
}
setInterval(tick,1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
/* A second tab follows the first one, so it can't be used for another go */
addEventListener('storage',e=>{if(e.key===KEY){const d=read();if(d){S=d;render()}}});

/* The opening page: title, date and Play */
const showDate=()=>$('date').textContent=new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
$('play').onclick=()=>{$('start').hidden=true;$('game').hidden=false;scrollTo(0,0);$('title').focus();
 /* The tutorial opens by itself once, before a player's first game */
 if(!S.seen){S.seen=1;save();$('help').showModal()}
};
showDate();
render();
