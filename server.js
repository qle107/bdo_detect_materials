const http = require('http');
const fs = require('fs');
const path = require('path');
const root = __dirname;
const port = 8765;
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.json':'application/json; charset=utf-8','.txt':'text/plain; charset=utf-8'};
const server=http.createServer((req,res)=>{
  let pathname=decodeURIComponent((req.url||'/').split('?')[0]);
  if(pathname==='/') pathname='/index.html';
  const file=path.normalize(path.join(root,pathname));
  if(!file.startsWith(root)){res.writeHead(403);return res.end('Forbidden')}
  fs.stat(file,(err,st)=>{
    if(err||!st.isFile()){res.writeHead(404);return res.end('Not found')}
    res.writeHead(200,{'Content-Type':types[path.extname(file).toLowerCase()]||'application/octet-stream','Cache-Control':'no-cache'});
    fs.createReadStream(file).pipe(res);
  });
});
server.listen(port,'127.0.0.1',()=>{
  console.log(`BDO Harmony app: http://localhost:${port}/index.html`);
  console.log('Keep this window open while using the app. Press Ctrl+C to stop.');
});
