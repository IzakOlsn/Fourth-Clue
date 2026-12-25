import {cardFile} from '../server/card.js';
/* vercel.json sends /card/896.png here */
export function GET(request){
 const url=new URL(request.url,'https://sneakylinkee.com'),png=cardFile(url.searchParams.get('file')||url.pathname.split('/').pop());
 if(!png)return new Response('Not found',{status:404});
 return new Response(png,{headers:{'content-type':'image/png','cache-control':'public, max-age=86400, s-maxage=31536000'}});
}
