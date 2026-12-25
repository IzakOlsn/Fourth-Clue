import {challengePage} from '../server/challenge.js';
/* vercel.json sends /c/4-896 here */
export function GET(request){
 const url=new URL(request.url,'https://sneakylinkee.com'),page=challengePage(url.searchParams.get('code')||url.pathname.split('/').pop());
 if(!page)return new Response(null,{status:302,headers:{location:'/'}});
 return new Response(page,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=0, s-maxage=86400'}});
}
