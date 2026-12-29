/* Group leaderboards, at /groups. An invite link, /g/<code>, opens this page too. The rules are in supabase/5-groups.sql */
import {LAUNCH} from './puzzles.js';
import {dayNumber,points,standings,groupText} from './logic.js';
import * as cloud from './cloud.js';
import {keepInvite} from './invite.js';
import {sendText} from './send.js';

const GAME='four-to-one-daily',JOIN='sneaky-linkee-group';
const $=id=>document.getElementById(id),box=$('groups');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const today=()=>dayNumber(new Date(),LAUNCH);
const saved=()=>{try{const d=JSON.parse(localStorage.getItem(GAME));return d?.v===2&&d.games?d:null}catch{return null}};
const people=n=>n===1?'1 member':n+' members';
const PROBLEMS={need_account:'Please sign in first.',no_group:'This invite link no longer works. Ask for a new one.',group_full:'This group is full. Groups can have up to 50 members.',too_many_groups:'You’re already in 20 groups, which is the most you can join. Leave one first.'};
const problem=e=>PROBLEMS[e?.message]||(e?.code==='23514'?'That name can’t be used. Please try another.':'That didn’t work. Please try again.');

/* The invite being answered. Kept while the player signs in with Google */
const waiting=()=>{try{return localStorage.getItem(JOIN)}catch{return null}};
const wait=c=>{try{c?localStorage.setItem(JOIN,c):localStorage.removeItem(JOIN)}catch{}};

let me=null,mine=[],open=null,members=[],by='today',managing=false,asking='';
const back=(text,to)=>{$('back').innerHTML=`<a class="back" href="${to}">${text}</a>`};
const show=html=>{box.innerHTML=html};
const note=t=>t?`<p class="wrong" role="alert">${esc(t)}</p>`:'';
const nameField=v=>`<label>Your name in this group<input name="me" maxlength="20" required autocomplete="nickname" value="${esc((v??me?.name??'').slice(0,20))}"></label>`;
const google='<div class="stack"><button class="go" type="button" data-do="signin">Sign in with Google</button></div>';

function welcome(text=''){
 back('Play','/game');
 show(`<h2>Group leaderboards</h2><p>Make a group for your family, friends or coworkers, share its link, and see who scores highest each day.</p>${note(text)}<p>You need an account to make or join a group.</p>${google}`);
}
function list(text=''){
 open=null;
 back('Play','/game');
 show(`<h2>Your groups</h2>${note(text)}`+(mine.length?`<ul class="mine">${mine.map(g=>`<li><a href="#${g.id}">${esc(g.name)}<small>${people(g.members)}</small></a></li>`).join('')}</ul><div class="stack"><a class="go" href="#new">Make a new group</a></div>`
  :'<p>You’re not in a group yet. Make one, then share its link.</p><div class="stack"><a class="go" href="#new">Make a group</a></div>'));
}
function make(text='',v={}){
 back('Back','/groups#');
 show(`<h2>Make a group</h2>${note(text)}<form data-form="make"><label>Group name<input name="group" maxlength="30" required autocomplete="off" placeholder="Olson Family" value="${esc(v.group||'')}"></label>${nameField(v.me)}<button>Make the group</button></form><p>Members see this name and your scores, never your email.</p>`);
}
/* Someone holding an invite link */
async function invited(code,text='',name){
 back('Play','/game');
 const g=await cloud.groupInfo(code);
 if(!g){wait(null);history.replaceState(null,'','/groups');me?list(PROBLEMS.no_group):welcome(PROBLEMS.no_group);return}
 if(g.joined){wait(null);await load();location.replace('/groups#'+g.id);return}
 wait(code);
 show(`<h2>Join ${esc(g.name)}</h2><p>${people(g.members)}. Everyone plays the same daily word puzzle, and the group sees who scores highest.</p>${note(text)}`+
  (me?`<form data-form="join">${nameField(name)}<button>Join the group</button></form><p>Members see this name and your scores, never your email.</p>`:`<p>Sign in to join. It’s free.</p>${google}`)+'<div class="quiet"><button class="quit" type="button" data-do="skip">Not now</button></div>');
}
function board(text=''){
 const rows=standings(members,by),runs=members.find(m=>m.me)?.runs,played=saved()?.games[today()]?.end;
 back(mine.length>1?'Groups':'Play',mine.length>1?'/groups#':'/game');
 show(`<h2>${esc(open.name)}</h2><p>${people(members.length)}</p>${note(text)}<div class="tabs">`+
  [['today','Today'],['week','This week'],['total','All time']].map(([k,t])=>`<button type="button" data-by="${k}" aria-pressed="${k===by}">${t}</button>`).join('')+'</div><ol class="board">'+
  rows.map(m=>`<li class="${m.me?'me':''}"><b>${m.place??''}</b><span class="name">${esc(m.name)}${m.me?' <small>(you)</small>':''}</span>${m.points===null?'<span class="none">Not yet</span>':`<b>${points(m.points)}</b>`}`+
   (managing&&!m.me?asking===m.member?`<button type="button" data-remove="${m.member}">Yes, remove them</button>`:`<button type="button" data-ask="${m.member}">Remove</button>`:'')+'</li>').join('')+'</ol>'+
  (managing?'<p>Removing someone also changes the invite link, so the old one stops working.</p>':by==='week'?'<p>Total points since Monday.</p>':by==='total'?'<p>Total points since the group began.</p>':'')+
  `<div class="stack">${played?'':'<a class="go" href="/game">Play today’s puzzle</a>'}<button${played?' class="go"':''} type="button" data-do="share">Invite friends</button></div><div class="quiet">`+
  (asking==='leave'?'<button class="quit" type="button" data-do="leave">Yes, leave the group</button><button class="quit" type="button" data-do="stay">Stay</button>'
   :(runs&&members.length>1?`<button class="quit" type="button" data-do="manage">${managing?'Done':'Manage members'}</button>`:'')+'<button class="quit" type="button" data-do="askleave">Leave group</button><a class="quit back" href="/groups#new">New group</a>')+'</div>');
}
const load=async()=>{mine=await cloud.groups()};
async function openBoard(g){
 const rows=await cloud.groupBoard(g.id,today());
 if(!rows.length){await load();list('You’re no longer in that group.');return}
 open=g;members=rows;board();
}
/* What to show, from the address: #new, #<group> or the list */
let turn=0;
async function route(){
 const mineTurn=++turn,at=location.hash.slice(1);managing=false;asking='';
 try{
  if(!me){await (waiting()?invited(waiting()):welcome());return}
  if(waiting()&&!at){await invited(waiting());return}
  if(at==='new'){make();return}
  const g=mine.find(g=>String(g.id)===at);
  if(g){if(open?.id!==g.id)by='today';await openBoard(g)}else list();
 }catch{if(mineTurn===turn)failed()}
}
function failed(){back('Play','/game');show('<h2>Group leaderboards</h2><p>Groups couldn’t be loaded. Check your connection and try again.</p><div class="stack"><button class="go" type="button" data-do="retry">Try again</button></div>')}

box.addEventListener('click',async e=>{
 const b=e.target.closest('button[type=button]');if(!b||b.disabled)return;
 const d=b.dataset;
 if(d.by){by=d.by;board();box.querySelector(`[data-by=${by}]`).focus();return}
 if(d.ask){asking=+d.ask;board();box.querySelector('[data-remove]').focus();return}
 if(d.do==='manage'){managing=!managing;asking='';board();return}
 if(d.do==='askleave'){asking='leave';managing=false;board();box.querySelector('[data-do=stay]').focus();return}
 if(d.do==='stay'){asking='';board();return}
 if(d.do==='skip'){wait(null);history.replaceState(null,'','/groups');me?list():welcome();return}
 if(d.do==='retry'){start();return}
 if(d.do==='share'){sendText(b,groupText(open.name,location.origin,open.code,saved()?.code));return}
 b.disabled=true;
 try{
  if(d.do==='signin'){await cloud.signIn(true);return}
  if(d.do==='leave'){await cloud.leaveGroup(open.id);await load();history.replaceState(null,'','/groups');list();return}
  if(d.remove){
   asking='';
   await cloud.removeMember(+d.remove);await load();open=mine.find(g=>g.id===open.id)||open;members=await cloud.groupBoard(open.id,today());
   if(members.length<2)managing=false;
   board();
  }
 }catch(x){d.do==='signin'?welcome('Sign-in didn’t work. Please try again.'):board(problem(x))}
});
box.addEventListener('submit',async e=>{
 e.preventDefault();
 const v=Object.fromEntries(new FormData(e.target)),b=e.target.querySelector('button'),making=e.target.dataset.form==='make',code=waiting();
 b.disabled=true;
 try{
  const id=making?await cloud.createGroup(v.group,v.me,today()):await cloud.joinGroup(code,v.me);
  wait(null);await load();
  if(location.pathname==='/groups'&&making)location.replace('#'+id);else{history.replaceState(null,'','/groups#'+id);route()}
 }catch(x){making?make(problem(x),v):invited(code,problem(x),v.me).catch(failed)}
});
addEventListener('hashchange',route);
/* Coming back to the page brings in new scores */
document.addEventListener('visibilitychange',async()=>{
 if(document.hidden||!open||managing||asking)return;
 try{const g=open,rows=await cloud.groupBoard(g.id,today());if(open===g&&!managing&&!asking&&rows.length){members=rows;board()}}catch{}
});

async function start(){
 show('<p>Loading…</p>');
 const code=location.pathname.match(/^\/g\/([0-9a-f]{10})\/?$/)?.[1];
 if(code){keepInvite();wait(code)}
 let trouble=false;
 try{
  const back=await cloud.returned().catch(()=>{trouble=true;return false});
  if(back||trouble)try{localStorage.removeItem(cloud.BACK)}catch{}
  me=await cloud.account();
  if(me){
   /* Games finished here before signing in belong on the leaderboard too */
   const s=saved()||{v:2,games:{}},before=Object.keys(s.games).length;
   try{
    const added=await cloud.sync(s.games);
    if(back||added){delete s.quiet;if(before||added)localStorage.setItem(GAME,JSON.stringify(s))}
   }catch{}
   await load();
   /* With only one group, go straight to it */
   if(!location.hash&&!waiting()&&mine.length===1)history.replaceState(null,'','/groups#'+mine[0].id);
  }
  if(trouble&&!me&&!waiting())welcome('Sign-in didn’t work. Please try again.');else await route();
 }catch{failed()}
}
start();
