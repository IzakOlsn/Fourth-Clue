/* Switches on the ad after Play, once Google has approved the site. Run from the project folder: node scripts/ads-on.mjs
   Changes three files together: the switch, the start page's security settings, and the privacy page.
   Only the start page may load Google's ad code; every other page keeps the strict settings */
import {readFileSync,writeFileSync} from 'node:fs';
const read=f=>readFileSync(f,'utf8').replace(/\r\n/g,'\n');
const swap=(t,a,b)=>{if(t.split(a).length!==2)throw Error('Expected exactly once: '+a);return t.replace(a,()=>b)};
const start=swap(read('public/start.js'),'const ADS=false','const ADS=true');
const v=JSON.parse(read('vercel.json')),all=v.headers[0];
if(v.headers.length!==1||all.source!=='/(.*)')throw Error('The headers in vercel.json have changed');
all.source='/(.+)';
v.headers.push({source:'/',headers:all.headers.map(h=>h.key!=='Content-Security-Policy'?h:{key:h.key,value:"default-src 'self' https: data: blob:; script-src 'self' 'unsafe-inline' 'unsafe-eval' https: blob:; style-src 'self' 'unsafe-inline' https:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'"})});
const today=new Date().toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
let p=read('public/privacy.html').replace(/Last updated [^<]*/,'Last updated '+today);
p=swap(p,'Your data isn’t sold or used for advertising.','The scores and account details saved with the game aren’t sold or used for advertising.');
p=swap(p,'  <h2>Deleting your data</h2>',`  <h2>Ads</h2>
  <p>Google may show an ad after you tap Play. Google and its partners use cookies and similar technology to choose and measure ads, including ads based on your earlier visits to this and other websites. They receive information such as your IP address and the page you’re on. They aren’t given your scores, name or email by the game.</p>
  <p>You can turn off personalized ads in <a href="https://myadcenter.google.com/">Google’s ad settings</a>, and read <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that show its ads</a>.</p>
  <h2>Deleting your data</h2>`);
writeFileSync('public/start.js',start);writeFileSync('vercel.json',JSON.stringify(v,null,2)+'\n');writeFileSync('public/privacy.html',p);
console.log('Ads are switched on. Test, then publish.');
