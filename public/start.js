import {keepInvite} from './invite.js';
/* The start page: today's date, kept current if the page stays open past midnight */
const showDate=()=>{document.getElementById('date').textContent=new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'})};
showDate();
setInterval(showDate,1000);
document.addEventListener('visibilitychange',showDate);
if(keepInvite())document.getElementById('both').hidden=false;
