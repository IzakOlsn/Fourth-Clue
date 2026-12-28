/* The friend's code from an invite link (?f=…), kept until this player finishes a game. See supabase/4-invites.sql */
const KEY='sneaky-linkee-invite';
export const invite=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));return /^[0-9a-f]{10}$/.test(v?.code)?v:null}catch{return null}};
export const setInvite=v=>{try{v?localStorage.setItem(KEY,JSON.stringify(v)):localStorage.removeItem(KEY)}catch{}};
/* Reads the code from this page's address. True if a friend's code is waiting */
export function keepInvite(){
 const code=new URLSearchParams(location.search).get('f'),old=invite();
 let mine;try{mine=JSON.parse(localStorage.getItem('four-to-one-daily'))?.code}catch{}
 /* An invite whose game is finished but not yet counted isn't replaced */
 if(/^[0-9a-f]{10}$/.test(code)&&code!==mine&&!old?.played)setInvite({code});
 return /^[0-9a-f]{10}$/.test(code)&&code!==mine;
}
