/* Where a shared result leads: /c/4-896 is "896 points on puzzle 4", /c/4 is "puzzle 4 stumped me".
   A link may also carry the sender's invite code (?f=…), which only public/challenge.js reads. There is no og:url,
   because some apps would open that instead and lose the code.
   The page and its preview dare the friend to do better. It holds nothing but those two numbers */
import {SITE} from './past.js';

export function challengePage(code){
 const m=/^([1-9]\d{0,4})(?:-([1-9]\d{0,3}))?$/.exec(code),score=+(m?.[2]||0);
 if(!m||score>1000)return null;
 const pts=score.toLocaleString('en-US');
 const title=score?`I scored ${pts}. Can you beat me?`:'This one stumped me. Can you get it?';
 const about='Four clues, one sneaky link. A free daily word puzzle, with nothing to download.',image=SITE+(score?`/card/${score}.png`:'/stumped.png');
 return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="google-adsense-account" content="ca-pub-1110405544638380">
<title>${title} | Sneaky Linkee</title>
<meta name="description" content="${about}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#f3f1ec" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#131314" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Sneaky Linkee">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${about}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${title}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/logo.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@500;600;700;800&display=swap">
<link rel="stylesheet" href="/style.css">
<script type="module" src="/challenge.js"></script>
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
<main id="start" class="dare" data-day="${m[1]}" data-score="${score}">
  <img src="/logo.svg" alt="" width="84" height="84">
  <p class="name">Sneaky Linkee</p>
  <h1>${score?`Can you beat <b>${pts}</b>?`:'Can you get the one that <b>stumped</b> your friend?'}</h1>
  <p id="note">${score?`Your friend scored ${pts} points. `:''}Four clues lead to one winning word. You start with 1,000 points, and they drop every second.</p>
  <a id="play" href="/game">Accept the challenge</a>
</main>
</body>
</html>
`;
}
