import {isPhone,textLink} from './logic.js';
/* Sends a message the way each device does it best. b: the button that was tapped. how: 'more' for the phone's own share sheet */
export async function sendText(b,text,how){
 if(how==='more'){try{await navigator.share({text})}catch{}return}
 /* iPhone and Android open a new text message; iPads get their share sheet; computers copy to the clipboard */
 if(isPhone(navigator.userAgent)){const a=document.createElement('a');a.href=textLink(text);a.click();return}
 if(navigator.share&&matchMedia('(pointer:coarse)').matches){
  try{await navigator.share({text});return}catch(e){if(e.name==='AbortError')return}
 }
 const say=t=>{const s=document.getElementById('say');s.textContent='';setTimeout(()=>s.textContent=t,30)};
 try{await navigator.clipboard.writeText(text);b.textContent='Copied. Now paste it to a friend';say('Copied')}catch{b.textContent='Couldn’t copy'}
}
