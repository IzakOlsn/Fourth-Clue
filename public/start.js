import {keepInvite} from './invite.js';
/* The start page: today's date, kept current if the page stays open past midnight */
const showDate=()=>{document.getElementById('date').textContent=new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'})};
showDate();
setInterval(showDate,1000);
document.addEventListener('visibilitychange',showDate);
if(keepInvite())document.getElementById('both').hidden=false;
/* The ad after Play. Switch it on with scripts/ads-on.mjs, which also updates the security settings and privacy page */
const ADS=false;
if(ADS)import('./ads.js').then(a=>a.start()).catch(()=>{});
