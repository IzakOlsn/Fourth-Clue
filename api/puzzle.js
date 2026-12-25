import {pastPage} from '../server/past.js';
/* vercel.json sends /puzzles/2026-12-24 here. The date may arrive in the query or in the original address */
export function GET(request){
 const url=new URL(request.url,'https://sneakylinkee.com'),date=url.searchParams.get('date')||url.pathname.split('/').pop();
 const page=pastPage(date);
 return new Response(page||'Not found',{status:page?200:404,headers:{'content-type':page?'text/html; charset=utf-8':'text/plain','cache-control':page?'public, max-age=0, s-maxage=600':'no-store'}});
}
