const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 12000;
const host = '0.0.0.0';

const server = http.createServer((req,res)=>{
  let filePath = req.url.split('?')[0];
  if (filePath === '/' || !filePath) filePath = '/index.html';
  const full = path.join(__dirname,'public',filePath);
  fs.readFile(full,(err,data)=>{
    if(err){ res.writeHead(404); res.end('Not found'); return;}
    const ext = path.extname(full);
    const type = ext==='.html'?'text/html': ext==='.css'?'text/css':'text/javascript';
    res.writeHead(200,{'Content-Type': type,'Access-Control-Allow-Origin':'*','X-Frame-Options':'ALLOWALL'});
    res.end(data);
  });
});
server.listen(port, host, ()=>console.log(`Server on http://${host}:${port}`));
