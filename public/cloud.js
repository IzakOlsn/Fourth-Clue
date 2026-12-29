/* Scores in Supabase: how a player did against everyone else, and optional accounts.
   The game works without any of this: if it can't be reached, nothing is shown.
   The key is meant to be public. What it may do is limited by supabase/schema.sql */
import {fresh,left,unanswered,seconds} from './logic.js';

const PROJECT='https://zfyjgrzeacnhfpigsssa.supabase.co';
const KEY='sb_publishable_BjXIb_yNGqiMKwGEh09Zcw_UJMcHj4P';
const STORE='sneaky-linkee-account';

/* The library is only loaded once it is needed, so the game itself opens just as fast */
let loading;
const connect=()=>loading??=new Promise((ok,no)=>{
 const s=document.createElement('script');
 s.src='/vendor/supabase.js';s.onerror=no;
 s.onload=()=>ok(window.supabase.createClient(PROJECT,KEY,{auth:{flowType:'pkce',detectSessionInUrl:false,storageKey:STORE}}));
 document.head.append(s);
}).catch(e=>{loading=null;throw e});
const must=({data,error})=>{if(error)throw error;return data};
const known=()=>{try{return !!localStorage.getItem(STORE)}catch{return false}};
const current=async()=>{const sb=await connect();return (await sb.auth.getSession()).data.session?.user||null};

/* The signed-in player, or null for a guest */
export async function account(){
 const u=known()?await current():null;
 return u&&!u.is_anonymous?{email:u.email||'',name:u.user_metadata?.given_name||u.user_metadata?.full_name?.split(' ')[0]||''}:null;
}

/* Only what is needed to show the finished board again; wrong guesses are counted, not kept */
const row=(day,g)=>({day,won:g.end==='won',lives:left(g),unanswered:unanswered(g),seconds:seconds(g),game:{time:seconds(g),end:g.end,ok:g.ok,hint:g.hint,bad:g.bad.map(()=>'')}});
/* Guests get an id of their own the first time one is needed. Only one at a time, or a player could end up with two */
let joining;
const join=sb=>joining??=(async()=>{if(!await current())must(await sb.auth.signInAnonymously())})().finally(()=>{joining=null});
async function send(games,days){
 const rows=days.filter(d=>games[d]?.end&&!(games[d].end==='won'&&!left(games[d]))).map(d=>row(d,games[d]));
 if(rows.length)must(await (await connect()).from('results').upsert(rows,{onConflict:'player,day',ignoreDuplicates:true}));
}

/* How this player did on one day. Guests send only this game */
export async function compare(games,day){
 const sb=await connect();
 await join(sb);
 await send(games,[day]);
 return must(await sb.rpc('compare_scores',{puzzle_day:day}))[0]||null;
}

/* Invites and past puzzles: {code, earned, days}, or null for someone who hasn't finished a game yet */
export async function unlocks(){
 if(!known()||!await current())return null;
 return must(await (await connect()).rpc('my_unlocks'))[0]||null;
}
/* Tells the friend's invite that this player has finished a game. True if it unlocked a past puzzle for both */
export async function claim(games,day,code){
 const sb=await connect();
 await join(sb);
 await send(games,[day]);
 return must(await sb.rpc('claim_invite',{invite:code}));
}
export const unlockPast=async day=>must(await (await connect()).rpc('unlock_past',{puzzle_day:day}));

/* Groups, for signed-in players. The rules are in supabase/5-groups.sql */
const ask=async(what,how)=>must(await (await connect()).rpc(what,how));
export const groups=()=>ask('my_groups');
export const groupInfo=async invite=>(await ask('group_info',{invite}))[0]||null;
export const groupBoard=(which,puzzle_day)=>ask('group_board',{which,puzzle_day});
export const createGroup=(group_name,my_name,puzzle_day)=>ask('create_group',{group_name,my_name,puzzle_day});
export const joinGroup=(invite,my_name)=>ask('join_group',{invite,my_name});
export const leaveGroup=which=>ask('leave_group',{which});
export const removeMember=which=>ask('remove_member',{which});

/* For signed-in players: sends games finished here, and adds games finished on other devices. True if any were added */
export async function sync(games){
 if(!await account())return false;
 const sb=await connect(),saved=must(await sb.from('results').select('day,game')),have=new Set(saved.map(r=>r.day));
 await send(games,Object.keys(games).map(Number).filter(d=>!have.has(d)));
 let added=false;
 for(const r of saved)if(!games[r.day]?.end){games[r.day]={...fresh(),...r.game};added=true}
 return added;
}

/* Google sign-in shows up in the game as soon as it is switched on in Supabase */
let google;
export const canSignIn=()=>google??=fetch(PROJECT+'/auth/v1/settings',{headers:{apikey:KEY}}).then(r=>r.json()).then(s=>!!s.external?.google).catch(()=>{google=null;return false});

/* Google always comes back to /game. Someone who signed in from the groups page is passed on to it, see app.js */
export const BACK='sneaky-linkee-back';
const options=()=>({redirectTo:location.origin+'/game'});
/* A guest keeps the same id when they sign in, so nobody is counted twice */
export async function signIn(toGroups=false){
 try{toGroups?localStorage.setItem(BACK,'1'):localStorage.removeItem(BACK)}catch{}
 const sb=await connect(),u=await current();
 if(u?.is_anonymous&&!(await sb.auth.linkIdentity({provider:'google',options:options()})).error)return;
 must(await sb.auth.signInWithOAuth({provider:'google',options:options()}));
}
/* Back from Google. True once signed in */
export async function returned(){
 const q=new URLSearchParams(location.search),h=new URLSearchParams(location.hash.slice(1)),get=k=>q.get(k)||h.get(k);
 const code=q.get('code'),problem=get('error_code')||get('error');
 if(!code&&!problem)return false;
 history.replaceState(null,'',location.pathname);
 const sb=await connect();
 if(code){must(await sb.auth.exchangeCodeForSession(code));return true}
 if(problem!=='identity_already_exists')throw Error(problem);
 /* They already have an account from another device: drop the guest id and sign in to that instead */
 if((await current())?.is_anonymous)await sb.rpc('delete_my_account');
 await sb.auth.signOut({scope:'local'});
 must(await sb.auth.signInWithOAuth({provider:'google',options:options()}));
 return false;
}
export const signOut=async()=>{await (await connect()).auth.signOut({scope:'local'})};
export async function deleteAccount(){
 const sb=await connect();
 must(await sb.rpc('delete_my_account'));
 await sb.auth.signOut({scope:'local'});
}
