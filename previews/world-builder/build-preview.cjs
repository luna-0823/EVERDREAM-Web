const fs=require('node:fs'),crypto=require('node:crypto')
const hash=(body,format)=>crypto.createHash('sha256').update(body).digest(format)
const page='prototype-3d.html'
let html=fs.readFileSync(page,'utf8').replaceAll('\r\n','\n')
for(const ext of ['css','js']){
 const name='prototype-3d.'+ext
 const data=fs.readFileSync(name,'utf8').replaceAll('\r\n','\n')
 fs.writeFileSync(name,data)
 const sri=hash(data,'base64'),key=hash(data,'hex').slice(0,16)
 html=html.replace(new RegExp('prototype-3d[.]'+ext+'[?]v=[a-zA-Z0-9_]+','g'),name+'?v='+key)
 if(ext==='css')html=html.replace(/integrity="sha256-[^"]+"/,'integrity="sha256-'+sri+'"')
 else html=html.replace(/entry.integrity='sha256-[^']+'/,"entry.integrity='sha256-"+sri+"'")
 console.log(name,key,sri)
}
fs.writeFileSync(page,html)
if(require('node:path').basename(require('node:path').dirname(process.cwd()))==='previews')fs.writeFileSync('index.html',html)
