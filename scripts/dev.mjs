/* Serves public/, and the pages made by server/past.js, at http://localhost:4173 */
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname,join,normalize} from 'node:path';
import {fileURLToPath} from 'node:url';
import {pastPage,sitemap} from '../server/past.js';
import {GET as challenge} from '../api/challenge.js';
import {GET as card} from '../api/card.js';
const root=fileURLToPath(new URL('../public',import.meta.url));
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json','.xml':'application/xml','.txt':'text/plain'};
createServer(async(req,res)=>{
 const path=normalize(decodeURIComponent(new URL(req.url,'http://x').pathname));
 const made=req.url.startsWith('/c/')?challenge:req.url.startsWith('/card/')?card:null;
 if(made){
  const a=made(new Request('http://x'+req.url));
  return res.writeHead(a.status,{...Object.fromEntries(a.headers),'cache-control':'no-store'}).end(Buffer.from(await a.arrayBuffer()));
 }
 const past=req.url.match(/^\/puzzles\/([^/?]+)/);
 if(past||req.url==='/sitemap.xml'){
  const body=past?pastPage(past[1]):sitemap();
  return res.writeHead(body?200:404,{'content-type':past?'text/html':'application/xml','cache-control':'no-store'}).end(body||'Not found');
 }
 const file=path.match(/^[\\/]g[\\/]/)?join(root,'groups.html'):join(root,/[\\/]$/.test(path)?path+'index.html':extname(path)?path:path+'.html'); /* /game is game.html, as on Vercel */
 try{const body=await readFile(file);res.writeHead(200,{'content-type':types[extname(file)]||'application/octet-stream','cache-control':'no-store'}).end(body)}
 catch{res.writeHead(404).end('Not found')}
}).listen(4173,'127.0.0.1',()=>console.log('http://localhost:4173'));
