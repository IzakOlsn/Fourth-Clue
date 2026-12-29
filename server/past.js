/* Pages for finished puzzles, for people arriving from a search. They can be read but not played,
   and nothing in the game links to them: only the sitemap does */
import {PUZZLES,LAUNCH} from '../public/puzzles.js';

export const SITE='https://sneakylinkee.com';
const DAY=864e5,HOUR=36e5,START=Date.UTC(LAUNCH[0],LAUNCH[1]-1,LAUNCH[2]);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const number=ms=>Math.floor((ms-START)/DAY)+1;
/* The first and last puzzle being played somewhere: midnight comes 14 hours before UTC in the first place, 12 after in the last */
const newest=now=>number(now+14*HOUR),oldest=now=>number(now-12*HOUR);
const iso=n=>new Date(START+(n-1)*DAY).toISOString().slice(0,10);
const same=(a,b)=>(a-b)%PUZZLES.length===0;

/* Finished everywhere in the world, and only the first time each puzzle ran */
export const finished=now=>Math.max(0,Math.min(PUZZLES.length,oldest(now)-1));

export function pastPage(date,now=Date.now()){
 const n=/^\d{4}-\d\d-\d\d$/.test(date)?number(Date.parse(date)):NaN;
 if(!(n>=1&&n<=finished(now))||iso(n)!==date)return null;
 const p=PUZZLES[n-1],url=`${SITE}/puzzles/${date}`;
 const day=new Date(START+(n-1)*DAY).toLocaleDateString('en-US',{timeZone:'UTC',month:'long',day:'numeric',year:'numeric'});
 /* When a puzzle comes round again, its answers are hidden for as long as anyone can be playing it */
 let live=false;for(let d=oldest(now);d<=newest(now);d++)live||=same(d,n);
 const title=`Sneaky Linkee No. ${n}: clues and answer for ${day}`,about=`The four clues from the Sneaky Linkee word puzzle for ${day}${live?'':', with the winning word and why it fits'}.`;
 return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="google-adsense-account" content="ca-pub-1110405544638380">
<title>${title}</title>
<meta name="description" content="${about}">
<meta name="theme-color" content="#f3f1ec" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#131314" media="(prefers-color-scheme: dark)">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${about}">
<meta property="og:image" content="${SITE}/preview.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/logo.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@500;600;700;800&display=swap">
<link rel="stylesheet" href="/style.css">
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
<main id="about" class="page">
  <h1>Sneaky Linkee No. ${n}</h1>
  <p>${day}</p>
  <h2>The four clues</h2>
  <ol>${p.clues.map(c=>`<li>${esc(c[0])}</li>`).join('')}</ol>
  <p>Each clue leads to a word, and all four words describe one winning word.</p>
${live?'  <p>This puzzle is being played again right now, so its answers are hidden.</p>':`  <details>
    <summary>Show the answers</summary>
    <ol>${p.clues.map(c=>`<li>${esc(c[0])}: <b>${esc(c[1])}</b></li>`).join('')}</ol>
    <h2>Winning word: ${esc(p.word)}</h2>
    <p>${esc(p.why)}</p>
  </details>`}
  <h2>Play today’s puzzle</h2>
  <p>This one is finished, but there’s a new Sneaky Linkee every day. It’s free, with nothing to download.</p>
  <a class="cta" href="/game">Play today’s puzzle</a>
</main>
</body>
</html>
`;
}

export function sitemap(now=Date.now()){
 const pages=['/','/game','/daily-word-puzzle','/word-puzzles'];
 for(let n=finished(now);n>0;n--)pages.push('/puzzles/'+iso(n));
 return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p=>`  <url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`;
}
