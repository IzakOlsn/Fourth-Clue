/* A friend's challenge: remembered for the result screen if it's for today's puzzle */
import {LAUNCH} from './puzzles.js';
import {dayNumber,score,points} from './logic.js';
import {keepInvite} from './invite.js';
const main=document.getElementById('start'),day=+main.dataset.day,theirs=+main.dataset.score;
const note=t=>{document.getElementById('note').textContent=t},play=t=>{document.getElementById('play').textContent=t};
const invited=keepInvite(),today=dayNumber(new Date(),LAUNCH);
let games={};
try{games=JSON.parse(localStorage.getItem('four-to-one-daily'))?.games||{}}catch{}
const mine=games[day];
if(day!==today){
 note(day<today?'That challenge was for an earlier puzzle, but there’s a new one today. Play it and send a challenge back.':'That puzzle hasn’t reached you yet. Today’s is ready to play.');
 play('Play today’s puzzle');
}else{
 const done=mine?.end;
 /* Tapping your own link isn't a challenge */
 if(!done||score(mine)!==theirs)try{localStorage.setItem('sneaky-linkee-friend',JSON.stringify({day,score:theirs}))}catch{}
 if(done){note(`You’ve already played today. You scored ${points(score(mine))}.`);play('See your result')}
}
if(invited){
 const p=document.createElement('p');p.id='both';
 p.textContent=`Finish ${games[today]?.end?'tomorrow’s':'today’s'} puzzle and you both unlock a past one.`;
 document.getElementById('play').after(p);
}
