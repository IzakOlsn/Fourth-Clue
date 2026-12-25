import {sitemap} from '../server/past.js';
export function GET(){
 return new Response(sitemap(),{headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public, max-age=0, s-maxage=600'}});
}
