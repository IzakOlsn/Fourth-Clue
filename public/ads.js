/* A full-screen Google ad between tapping Play and the game, using Google's Ad Placement API for games.
   start.js only loads this once ADS is on. It stays on the start page, so none of Google's code runs in the game
   and the clock hasn't started. If there is no ad, or it is slow, Play works as if this wasn't here */
import {LAUNCH} from './puzzles.js';
import {dayNumber} from './logic.js';

const CLIENT='ca-pub-1110405544638380',SHOWN='sneaky-linkee-ad';
const SLOW=1500; /* how long Play waits for Google to answer */

/* No ad on a first visit, from a friend's link, once today's game is finished, or twice in a day */
export const wanted=(game,day,shown,search)=>!!game?.seen&&!game.games?.[day]?.end&&+shown!==day&&!new URLSearchParams(search).has('f');

export function start(){
 const day=dayNumber(new Date(),LAUNCH),play=document.getElementById('play');
 let game,shown;
 try{game=JSON.parse(localStorage.getItem('four-to-one-daily'));shown=localStorage.getItem(SHOWN)}catch{}
 if(!wanted(game,day,shown,location.search))return;
 let ready=false,busy=false;
 const push=o=>(window.adsbygoogle=window.adsbygoogle||[]).push(o);
 const s=document.createElement('script');
 s.async=true;s.crossOrigin='anonymous';s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+CLIENT;
 /* Practice ads on our own computer: real ones must never be seen or tapped while testing */
 if(/^(localhost|127\.0\.0\.1)$/.test(location.hostname))s.dataset.adbreakTest='on';
 document.head.append(s);
 push({preloadAdBreaks:'on',sound:'off',onReady:()=>{ready=true}});
 play.addEventListener('click',e=>{
  if(!ready||e.ctrlKey||e.metaKey||e.shiftKey)return;
  e.preventDefault();if(busy)return;busy=true;
  let gone=false;
  const go=()=>{if(!gone){gone=true;location.href=play.href}},slow=setTimeout(go,SLOW);
  push({type:'start',name:'play',
   beforeAd:()=>{clearTimeout(slow);try{localStorage.setItem(SHOWN,day)}catch{}},
   adBreakDone:()=>{clearTimeout(slow);go()}});
 });
 /* Back from the game with the browser's Back button: Play goes straight there */
 addEventListener('pageshow',e=>{if(e.persisted)ready=busy=false});
}
