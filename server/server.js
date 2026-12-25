const http=require('http'),fs=require('fs'),path=require('path');
const pub=path.join(__dirname,'../public'),db=path.join(__dirname,'../data/orders.json');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.png':'image/png','.jpg':'image/jpeg'};
http.createServer((req,res)=>{
  let url=req.url.split('?')[0];
  if(url.endsWith('/'))url+='index.html';
  if(req.method==='POST'&&url==='/api/order'){
    let body='';req.setEncoding('utf8');req.on('data',d=>{body+=d;if(body.length>1e4)req.destroy()});
    return req.on('end',()=>{try{
      const o=JSON.parse(body);
      if(!o.name||!o.address||!/^01\d{9}$/.test(o.phone)||!o.items.length||!o.items.every(i=>Number.isInteger(i.bottles)&&i.bottles>0))throw 0;
      o.total=o.items.reduce((s,i)=>s+i.bottles*350,0)+(({in:70,sub:90,out:120}[o.area]??120));
      o.status='New';o.time=new Date().toISOString();
      fs.mkdirSync(path.dirname(db),{recursive:true});
      const all=fs.existsSync(db)?JSON.parse(fs.readFileSync(db,'utf8')):[];
      all.push(o);fs.writeFileSync(db,JSON.stringify(all,null,2));
      res.end('ok');
    }catch{res.writeHead(400).end('bad order')}});
  }
  const file=path.join(pub,url);
  if(!file.startsWith(pub+path.sep))return res.writeHead(403).end();
  fs.readFile(file,(e,data)=>{if(e)return res.writeHead(404).end('not found');res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});res.end(data)});
}).listen(3000,'127.0.0.1',()=>console.log('http://localhost:3000'));
