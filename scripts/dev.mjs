/* Serves public/ at http://localhost:4173 */
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {extname,join,normalize} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../public',import.meta.url));
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.png':'image/png','.webmanifest':'application/manifest+json','.xml':'application/xml','.txt':'text/plain'};
createServer(async(req,res)=>{
 const path=normalize(decodeURIComponent(new URL(req.url,'http://x').pathname));
 const file=join(root,/[\\/]$/.test(path)?path+'index.html':extname(path)?path:path+'.html'); /* /game is game.html, as on Vercel */
 try{const body=await readFile(file);res.writeHead(200,{'content-type':types[extname(file)]||'application/octet-stream','cache-control':'no-store'}).end(body)}
 catch{res.writeHead(404).end('Not found')}
}).listen(4173,'127.0.0.1',()=>console.log('http://localhost:4173'));
