import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.min.js';
const WORLD_BUILDER_BUILD = Object.freeze({case:'CASE-005',version:'0.2.0',prototype:'WB-000-B'});
const mobile=matchMedia('(max-width: 760px), (pointer:coarse)').matches;

const $ = (id) => document.getElementById(id);
const viewport = $('viewport');
const status = $('renderer-status');
const loading = $('loading');
const errorBox = $('error');
const message = $('message');
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

const SIZE = 24;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#b8c8ae');
scene.fog = new THREE.Fog('#b8c8ae', 58, 84);

const camera = new THREE.OrthographicCamera(-14, 14, 10, -10, 0.1, 150);
camera.position.set(25, 28, 25);
camera.lookAt(0, 0, 0);

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.6));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.toneMappingExposure = 1.15;
  viewport.prepend(renderer.domElement);
  status.textContent = 'WebGL2 已就绪';
  status.previousElementSibling?.classList.add('ok');
} catch (err) {
  showError('当前浏览器无法初始化 WebGL。请使用较新的 Chrome 或 Edge，并确认浏览器已启用硬件加速。详细信息：' + err.message);
  throw err;
}

const hemi = new THREE.HemisphereLight(0xe6f3ff, 0xffe2bb, 1.85);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffeccb, 2.18);
sun.position.set(-15, 23, 9);
sun.castShadow = true;
sun.shadow.mapSize.set(mobile?1024:2048, mobile?1024:2048);
sun.shadow.camera.left = -20;
sun.shadow.camera.right = 20;
sun.shadow.camera.top = 20;
sun.shadow.camera.bottom = -20;
sun.shadow.bias = -0.0002;
sun.shadow.normalBias=.022;
sun.shadow.camera.updateProjectionMatrix();
renderer.shadowMap.autoUpdate=false;
scene.add(sun);

const world = new THREE.Group();
scene.add(world);

const placed=[], land=new Map(), batches=new Map(), shapes=new Map(), paints=new Map();
let era='ancient',activeTool='house',selected=null,rotation=0,drag=null;
let yaw=1.02,pitch=.61,radius=24,target=new THREE.Vector3(),seed=123;
const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
const A=()=>era==='ancient', names={house:'民居',shop:'商铺',tower:'茶楼',landmark:'地标',tree:'树木',road:'道路',park:'园林',bulldoze:'拆除'};
const isBuilding=k=>['house','shop','tower','landmark'].includes(k);
const group=(p,x=0,y=0,z=0)=>{const g=new THREE.Group();p.add(g);g.position.set(x,y,z);return g};
const terrain=new THREE.Group();
const stone='#ada697',ink='#253340',wood='#683827',red='#ad3925',gold='#efb24e',cream='#fff3da';
const V=(...a)=>new THREE.Vector3(...a);
function shape(id,create){
 if(!shapes.has(id))shapes.set(id,create());
 return shapes.get(id);
}
function part(p,geo,color,x,y,z,w,h,d,finish='solid'){
 const o=new THREE.Object3D();
 o.position.set(x,y,z);o.scale.set(w,h,d);o.geo=geo;o.tint=color;o.finish=finish;p.add(o);return o;
}
function box(p,x,y,z,w,h,d,c,f){return part(p,shape('box',()=>new THREE.BoxGeometry()),c,x,y,z,w,h,d,f)}
function ball(p,x,y,z,w,h,d,c){return part(p,shape('orb',()=>new THREE.DodecahedronGeometry(1)),c,x,y,z,w,h,d)}
function pole(p,x,y,z,r,h,c){return part(p,shape('pole',()=>new THREE.CylinderGeometry(1,1,1,6)),c,x,y,z,r,h,r)}
function beam(p,a,b,r,c){
 const mid=a.clone().lerp(b,.5),o=pole(p,...mid.toArray(),r,a.distanceTo(b),c);
 o.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());return o;
}
function texture(label){
 const canvas=document.createElement('canvas');canvas.width=384;canvas.height=128;
 const ctx=canvas.getContext('2d');ctx.fillStyle='#452721';ctx.fillRect(0,0,384,128);
 ctx.strokeStyle=ctx.fillStyle='#ffe29b';ctx.lineWidth=6;ctx.strokeRect(8,8,368,112);
 ctx.font='bold 85px KaiTi,serif';ctx.textAlign='center';ctx.fillText(label,192,95);
 const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;return t;
}
function grassMap(){
 const el=document.createElement('canvas');el.width=el.height=512;
 const ctx=el.getContext('2d'),save=seed;seed=101;
 ctx.fillStyle=A()?'#9eb563':'#83b76a';ctx.fillRect(0,0,512,512);
 for(let i=0;i<11000;i++){
  const r=i<270?rnd()*52:1+rnd()*2;
  ctx.fillStyle=i%2?'rgba(255,243,164,.12)':'rgba(30,83,54,.10)';
  ctx.beginPath();ctx.arc(rnd()*512,rnd()*512,r,0,Math.PI*2);ctx.fill();
 }
 seed=save;
 const t=new THREE.CanvasTexture(el);t.colorSpace=THREE.SRGBColorSpace;return t;
}
function material(key){
 if(!paints.has(key)){
  let opts={roughness:.88};
  if(key==='roof')opts.side=THREE.DoubleSide;
  if(key==='grass'+era)opts.map=grassMap();
  if(key==='glass')opts={metalness:.12,roughness:.2,emissive:0x102834};
  if(key==='water')opts={roughness:.28,metalness:.05};
  if(key.startsWith('sign'))opts.map=texture(key.slice(4));
  paints.set(key,new THREE.MeshStandardMaterial(opts));
 }
 return paints.get(key);
}
// Keep editable object records separate from GPU batches and instance picking.
function compile(){
 for(const m of batches.values()){world.remove(m);m.dispose()}
 batches.clear();
 const sets=new Map();
 for(const root of [terrain,...placed]){
  root.updateMatrixWorld(true);
  root.traverse(o=>{
   if(!o.geo)return;
   const pos=o.matrixWorld.elements;
   const key=o.geo.id+':'+o.finish+':'+Math.floor(pos[12]/8)+':'+Math.floor(pos[14]/8);
   if(!sets.has(key))sets.set(key,[]);
   sets.get(key).push([o,root===terrain?null:root]);
  });
 }
 for(const [key,list] of sets){
  const o=list[0][0],m=new THREE.InstancedMesh(o.geo,material(o.finish),list.length);
  m.userData.owners=[];m.castShadow=!['flat','water'].includes(o.finish);m.receiveShadow=true;
  list.forEach(([node,owner],i)=>{
   m.setMatrixAt(i,node.matrixWorld);m.setColorAt(i,new THREE.Color(node.tint));m.userData.owners.push(owner);
  });
  m.computeBoundingSphere();world.add(m);batches.set(key,m);
 }
 renderer.shadowMap.needsUpdate=true;updateCount();
}


// Four swept hip surfaces with a short ridge, raised corners and real tile ribs.
function roof(p,y,w,d,h,temple=false){
 const peak=temple?0:.57, color=temple?'#273848':'#354050';
 const at=(side,u,t)=>{
  const x=u*w*.5*(1-t+peak*t),z=d*.5*(1-t);
  const rise=h*(.52*t+.48*t*t)+Math.pow(Math.abs(u),4)*(1-t)*h*(temple?.32:.19);
  if(side===0||side===2)return V(x,rise,side===0?z:-z);
  return V((side===1?1:-1)*w*.5*(1-t+peak*t),rise,u*z);
 };
 const geo=shape([w,d,h,peak].join('/'),()=>{
  const v=[];
  for(let s=0;s<4;s++)for(let i=0;i<16;i++)for(let j=0;j<4;j++){
   const u=i/8-1,t=j/4,a=at(s,u,t),b=at(s,u+.125,t),c=at(s,u+.125,t+.25),e=at(s,u,t+.25);
   for(const n of [a,b,c,a,c,e])v.push(...n.toArray());
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.computeVertexNormals();return g;
 });
 const g=group(p,0,y);
 part(g,geo,color,0,0,0,1,1,1,'roof');
 for(let s=0;s<4;s++){
  for(let i=0;i<8;i++)beam(g,at(s,i/4-1,0),at(s,(i+1)/4-1,0),.027,ink);
  const count=mobile?6:12;
  for(let i=0;i<=count;i++){
   const u=2*i/count-1,edge=i===0||i===count;
   if(edge&&s%2)continue;
   for(let j=0;j<4;j++)beam(g,at(s,u,j/4),at(s,u,(j+1)/4),edge?.035:.009,edge?'#657078':'#495460');
  }
 }
 if(!temple)box(g,0,h,0,w*peak+.14,.08,.095,ink);
 for(const x of [-1,1])for(const z of [-1,1]){
  const a=at(z>0?0:2,x,0);
  beam(g,a,a.clone().add(V(x*.046,.09,z*.046)),.025,ink);
 }
}
function windowGrid(p,x,y,z,w,h){
 box(p,x,y,z,w,h,.04,wood);
 box(p,x,y,z+.023,w-.065,h-.06,.02,'#dcb47c');
 for(const u of [-.25,0,.25])box(p,x+w*u,y,z+.04,.022,h,.025,wood);
 for(const v of [-.21,.21])box(p,x,y+h*v,z+.04,w,.022,.025,wood);
}
function lantern(p,x,y,z){
 pole(p,x,y+.12,z,.012,.25,wood);
 ball(p,x,y,z,.094,.12,.094,'#e44224');
 for(const k of [-1,1])pole(p,x,y+k*.105,z,.052,.026,gold);
 pole(p,x,y-.16,z,.013,.1,gold);
}
function gallery(p,y,w,d){
 box(p,0,y,0,w,.092,d,'#893e27');
 for(let side=0;side<4;side++){
  const g=group(p,0,y);g.rotation.y=side*Math.PI/2;
  const length=side%2?d:w,z=(side%2?w:d)*.5;
  for(let i=-4;i<=4;i++)box(g,length*i/8,.155,z,.032,.27,.032,wood);
  for(const v of [.1,.28])box(g,0,v,z,length,.04,.044,'#b34a2c');
 }
}
function makeAncientHouse(p,kind){
 const shop=kind==='shop',tea=kind==='tower',pagoda=kind==='landmark';
 const w=pagoda?1.88:1.52,d=pagoda?1.88:1.29;
 box(p,0,.07,0,w+.2,.14,d+.21,stone);
 box(p,0,.155,0,w+.14,.055,d+.17,'#d1c9b6');
 if(pagoda){
  for(let i=0;i<5;i++){
   const s=1-i*.103,g=group(p,0,.18+i*1.045);g.scale.set(s,1,s);
   box(g,0,.55,0,1.55,1.1,1.55,'#f2d5a7');
   gallery(g,.075,1.94,1.94);
   for(let k=0;k<4;k++){
    const face=group(g);face.rotation.y=k*Math.PI/2;
    for(const x of [-.72,-.26,.26,.72]){
     box(face,x,.48,.815,.087,.9,.09,red);
     box(face,x,.81,.92,.16,.09,.29,gold);
     box(face,x,.89,.96,.29,.08,.35,red);
    }
    for(const x of [-.49,0,.49])windowGrid(face,x,.5,.785,.32,.5);
   }
   roof(g,.93,2.73,2.73,i===4?1.02:.62,true);
  }
  pole(p,0,6.52,0,.044,.8,ink);
  for(let i=0;i<5;i++)pole(p,0,6.27+i*.11,0,.16-i*.024,.065,gold);
  ball(p,0,6.94,0,.08,.1,.08,gold);return;
 }
 const levels=tea?2:1;
 for(let f=0;f<levels;f++){
  const g=group(p,0,.18+f*1.105);
  box(g,0,.485,0,w,.97,d,cream);
  for(let k=0;k<4;k++){
   const face=group(g);face.rotation.y=k*Math.PI/2;
   const z=(k%2?w:d)*.5,len=k%2?d:w;
   for(const v of [.075,.855,.965])box(face,0,v,z,len+.045,.058,.055,wood);
   for(const x of [-len/2,0,len/2]){
    if(x!==0)box(face,x,.48,z,.069,.96,.065,wood);
    box(face,x,.885,z+.04,.12,.078,.17,wood);
    box(face,x,.947,z+.077,.205,.058,.22,'#97543a');
   }
   if(k||f){
    for(const x of [-.29,.29])windowGrid(face,x,.51,z+.015,.45,.43);
   }else{
    for(const x of [-.497,.497])windowGrid(face,x,.48,z+.014,.38,shop?.59:.41);
    box(face,0,.36,z+.02,.48,.72,.07,wood);
    for(const x of [-.106,.106]){
     box(face,x,.34,z+.062,.179,.64,.024,'#995b39');
     ball(face,x*.32,.31,z+.083,.02,.022,.018,gold);
    }
   }
  }
  if(f)gallery(g,.02,1.85,1.74);
  roof(g,.986,1.95,1.79,f||!tea?.59:.36);
 }
 for(let i=0;i<2;i++)box(p,0,.047+i*.075,.845-i*.045,.67,.09,.26,'#c4bcaa');
 if(shop||tea){
  for(const x of [-.66,.66]){box(p,x,.54,.865,.055,.95,.055,wood);lantern(p,x,.65,.943)}
  for(let i=0;i<11;i++)box(p,(i-5)*.143,.86,.818,.145,.043,.355,i%2?'#bb432a':'#dc5d33').rotation.x=.24;
  box(p,0,.947,.92,.78,.26,.055,'white','sign'+(tea?'云水楼':'锦绣坊'));
  if(shop)for(const x of [-.48,.48]){box(p,x,.255,.835,.335,.24,.205,wood);for(let i=-1;i<2;i++)ball(p,x+i*.092,.402,.83,.055,.05,.062,gold)}
 }
}


function makeModernBuilding(p,kind,variant){
 const landmark=kind==='landmark',mall=kind==='shop',high=kind==='tower';
 const floors=landmark?17:high?8+variant*2:mall?3:2;
 const accent=['#bd6944','#456474','#c59c55'][variant],white='#e6ebe9',rail='#405469';
 const step=.43;
 box(p,0,.055,0,landmark?2.85:1.96,.11,landmark?2.85:1.96,'#c3c7bf');
 for(let f=0;f<floors;f++){
  const w=landmark?(f<3?2.38:f<12?1.75:1.38):mall?1.73:high?1.4:1.58;
  const d=landmark?w:mall?1.6:1.36;
  const g=group(p,0,.11+f*step,0);
  if(landmark)g.rotation.y=f*.031;
  box(g,0,step*.5,0,w,step,d,landmark?'#21485e':white);
  box(g,0,step-.026,0,w+.08,.064,d+.08,landmark?'#9bbbc6':white);
  for(let s=0;s<4;s++){
   const face=group(g);face.rotation.y=s*Math.PI/2;
   const len=s%2?d:w,z=(s%2?w:d)/2;
   const cols=landmark?6:4,cell=(len-.09)/cols;
   for(let i=0;i<cols;i++){
    const x=(i-(cols-1)/2)*cell;
    const shade=(i+f*3+s)%7===1?'#b6d6db':landmark?['#347395','#598fab','#3a8097'][s%3]:['#346077','#55849a','#274859'][(f+i+s)%3];
    box(face,x,.195,z+.014,cell-(high?.054:.018),high?.283:.355,.031,shade,'glass');
   }
   if(!landmark&&!mall){
    box(face,-len*.34,.21,z+.05,.16,step,.085,accent);
    if(s%2===0&&f){
     const x=high?(f%2?.32:.12):.22;
     box(face,x,.025,z+.123,.76,.058,.25,white);
     box(face,x,.117,z+.24,.75,.147,.025,'#81b6bb','glass');
     box(face,x,.196,z+.24,.76,.016,.022,rail);
    }
   }
   if(landmark)for(const x of [-1,1])box(face,x*(len/2-.04),.215,z+.026,.057,.435,.05,white);
  }
  if(!f){
   box(g,0,.19,d/2+.056,.45,.386,.063,rail);
   for(const x of [-.1,.1])box(g,x,.18,d/2+.09,.175,.34,.016,'#88aebe','glass');
   box(g,0,.41,d/2+.123,mall?1.67:.72,.084,.24,mall?'#ee8a38':accent);
  }
  if(mall&&f===1){
   box(g,0,.16,d/2+.049,1.25,.23,.03,'#df623a');
   for(let i=-4;i<=4;i++)box(g,i*.13,.16,d/2+.069,.074,.045+(i+4)%3*.045,.02,cream);
  }
  if(f===floors-1){
   box(g,0,step,0,w-.14,.045,d-.14,rail);
   box(g,-.12,step+.14,-.1,w*.54,.27,d*.5,white);
   for(const x of [-.22,.03])pole(g,x,step+.294,-.1,.102,.045,rail);
   if(landmark){
    pole(g,0,step+.81,0,.037,1.53,rail);
    ball(g,0,step+1.59,0,.051,.051,.051,red);
    for(let i=0;i<8;i++)box(g,-.58+i*.17,step+.23,.57,.046,.46+i*.059,.055,'#d2e9eb');
   }else for(let i=0;i<3;i++)box(g,.51,step+.085,-.4+i*.31,.24,.085,.25,'#315778').rotation.z=-.21;
  }
 }
}
function makeTree(p,x=0,z=0,scale=1,v=0){
 const g=group(p,x,0,z);g.scale.setScalar(scale);
 pole(g,0,.41,0,.065,.82,'#69452d');
 const colors=A()?[['#456947','#779747','#99b754'],['#214f46','#376e58','#589564'],['#bd6947','#e5925d','#eebb71'],['#c87777','#ebaba5','#ffcbb6']]:[['#2a6251','#4b9259','#89be55'],['#246754','#3e8c69','#6dad65'],['#618d38','#97b644','#c7d856']];
 const c=colors[v%colors.length];
 for(let i=0;i<5;i++){
  const a=i*2.4,tip=V(Math.sin(a)*.22,.65+i*.105,Math.cos(a)*.21);
  beam(g,V(0,.37,0),tip,.032,wood);
  ball(g,tip.x,tip.y+.052,tip.z,.29,A()?.265:.37,.28,c[Math.floor(i/2)]).rotation.y=a;
 }
 ball(g,0,1.25,0,.28,.29,.3,c[2]);
 if(A()&&v===1){
  for(let i=0;i<13;i++){
   const a=i*2.4,len=.23+.065*(i%5);
   ball(g,.36*Math.cos(a),.96-len*.45,.36*Math.sin(a),.083,len,.079,c[(i+1)%3]);
  }
 }
}
function makeRoad(p,cross=false){
 if(A()){
  for(let i=0;i<4;i++)for(let j=0;j<2;j++)box(p,j*.5-.25,.024,i*.25-.375,.493,.048,.243,['#c4b8a2','#cfc3af','#bfb6a8'][(i+j)%3],'flat');
 }else{
  box(p,0,.026,0,1,.052,1,'#485868','flat');
  if(cross){
   for(const k of [-1,1])for(let i=-2;i<=2;i++)box(p,i*.129,.056,k*.39,.073,.006,.15,'#e6e5da','flat');
   return;
  }
  for(const x of [-.443,.443])box(p,x,.043,0,.114,.086,1,'#ccd1cb','flat');
  for(const z of [-.25,.25])box(p,0,.055,z,.025,.006,.255,'#fff2c6','flat');
 }
}
function park(p){
 box(p,0,.028,0,1.98,.056,1.98,A()?'#91a555':'#7fb45b','flat');
 for(const x of [-.75,.75])for(const z of [-.75,.75])makeTree(p,x,z,.55,A()?3:0);
 for(const k of [-1,1]){
  box(p,0,.061,k*.56,1.91,.022,.25,'#e2cfac');
  box(p,k*.57,.168,0,.17,.1,.65,wood);
  for(const z of [-.25,.25])box(p,k*.57,.102,z,.12,.1,.05,ink);
 }
 pole(p,0,.138,0,.404,.16,stone);pole(p,0,.223,0,.346,.022,'#60bcbf');
 pole(p,0,.33,0,.063,.25,cream);pole(p,0,.458,0,.205,.06,cream);
}


const grid=(x,z)=>z*SIZE+x,cell=(x,z)=>land.get(grid(x,z));
const width=k=>k==='landmark'?3:isBuilding(k)||k==='park'?2:1;
function cells(k,x,z){
 const n=width(k),list=[];
 for(let j=z;j<z+n;j++)for(let i=x;i<x+n;i++){
  if(i<0||j<0||i>=SIZE||j>=SIZE)return [];
  list.push(cell(i,j));
 }
 return list;
}
function place(kind,x,z,r=0,v=0,cross=false){
 const area=cells(kind,x,z);
 if(!area.length||area.some(t=>t.owner||t.type==='river'||t.type==='bank'||(t.type==='hill'&&kind!=='tree')))return null;
 const g=new THREE.Group(),size=width(kind);
 g.position.set(x-12+size/2,area[0].y,z-12+size/2);g.rotation.y=r*Math.PI/2;
 g.userData={kind,era,tileX:x,tileZ:z,rotation:r,area};
 if(kind==='road')makeRoad(g,cross);
 else if(kind==='tree')makeTree(g,0,0,.78+v*.055,v);
 else if(kind==='park')park(g);
 else if(A())makeAncientHouse(g,kind);
 else makeModernBuilding(g,kind,v%3);
 area.forEach(t=>t.owner=g);placed.push(g);return g;
}
function bridge(z){
 const p=group(terrain,-1.5,0,z-11.5),c=A()?'#d1c7ad':'#bfcacc';
 // Ends meet the two paved paths at x=-4 and x=1. Water spans x=-3..0.
 const top=x=>.05+(A()?.54:.09)*(1-(x/2.5)**2);
 const bottom=x=>A()?.406-.22*x*x:top(x)-.115;
 const section=new THREE.Shape();
 for(let i=0;i<=32;i++){
  const x=i*5/32-2.5;
  if(!i)section.moveTo(x,top(x));else section.lineTo(x,top(x));
 }
 for(let i=32;i>=0;i--){const x=i*5/32-2.5;section.lineTo(x,bottom(x))}
 section.closePath();
 const geo=shape('span'+era,()=>new THREE.ExtrudeGeometry(section,{depth:1,bevelEnabled:false}));
 part(p,geo,c,0,0,-.5,1,1,1);
 for(let i=0;i<20;i++){
  const x=i*.25-2.375;
  box(p,x,top(x)+.013,0,.252,.031,.938,A()?(i%2?'#bfb59e':'#c6bca8'):'#495968').rotation.z=Math.atan((top(x+.125)-top(x-.125))*4);
  if(!A()&&i%2)box(p,x,top(x)+.036,0,.19,.012,.022,cream);
 }
 for(const side of [-1,1])for(let i=0;i<=10;i++){
  const x=i*.5-2.5,z=side*.468;
  box(p,x,top(x)+.166,z,.076,.346,.077,c);
  if(A())ball(p,x,top(x)+.358,z,.068,.074,.068,c);
  if(i<10)for(const h of [.116,.275])beam(p,V(x,top(x)+h,z),V(x+.5,top(x+.5)+h,z),.032,A()?stone:ink);
 }
}
function buildTerrain(){
 seed=183;terrain.clear();placed.length=0;land.clear();setSelection(null);rotation=0;
 scene.background.set(A()?'#e5e2cd':'#d8e7ee');scene.fog.color.copy(scene.background);
 sun.color.set(A()?'#ffebcb':'#fff9f1');
 names.tower=A()?'茶楼':'高层';names.park=A()?'园林':'公园';names.house=A()?'民居':'住宅';
 for(const b of document.querySelectorAll('[data-tool]'))b.querySelector('b').textContent=names[b.dataset.tool];
 box(terrain,0,-.79,0,24.04,.42,24.04,A()?'#605b48':'#4b646c','flat');
 box(terrain,0,-.57,0,24.02,.1,24.02,A()?'#b88e57':'#adc0b9','flat');
 for(const [cx,w] of [[-7.5,9],[6,12]]){
  box(terrain,cx,-.29,0,w,.46,24,A()?'#a38d68':'#88999e','flat');
  box(terrain,cx,-.03,0,w,.06,24,'#ffffff','grass'+era);
 }
 box(terrain,-1.5,-.35,0,3,.435,24,A()?'#499e98':'#388eaf','water');
 for(let i=0;i<170;i++)box(terrain,-2.8+rnd()*2.6,-.13,rnd()*23.8-11.9,.038+rnd()*.33,.004,.012+rnd()*.023,i%4?'#81c9bc':'#d3ebe0','flat');
 for(let x=0;x<24;x++)for(let z=0;z<24;z++){
  const type=x>=9&&x<=11?'river':x===8||x===12?'bank':(x<3&&z<4)||(x>20&&z<3)?'hill':'grass';
  const y=type==='hill'?.15+.065*Math.min(3,Math.abs(x-2),Math.abs(x-21)):0;
  land.set(grid(x,z),{x,z,type,y});
  if(type==='hill')box(terrain,x-11.5,y/2,z-11.5,1,y,1,'#7c9858','flat');
  if(type==='grass')for(let i=0;i<6;i++)rnd();
  if(type==='bank'){
   const edge=x===8?-3.04:.04;
   for(let i=0;i<2;i++)box(terrain,edge,-.112,z-11.75+i*.5,.126,.322,.489,i?stone:'#b9b5a0');
   if(z!==8&&z!==16&&(A()||z!==4)){
    box(terrain,x-11.5,.025,z-11.5,.989,.05,.99,A()?'#c9c1ad':'#cbd0c8','flat');
    if(z%3===0&&z!==9)makeTree(terrain,x-11.5,z-11.5,.87,A()&&z%2?3:1);
    else if(z%2===0){
     const g=group(terrain,edge,0,z-11.5);pole(g,0,.51,0,.029,1.02,ink);
     if(A())lantern(g,0,.88,0);else ball(g,0,1.021,0,.075,.103,.075,cream);
    }
   }
  }
 }
 for(const z of A()?[8,16]:[4,8,16])bridge(z);
 const axes=A()?[7,13,20]:[3,7,13,17,21];
 for(let x=0;x<24;x++)for(let z=0;z<24;z++){
  const across=z===8||z===16||(!A()&&z===4),along=axes.includes(x);
  if(across||along)place('road',x,z,along?0:1,0,along&&across);
 }
 const samples=A()?[
 ['landmark',15,4],['tower',5,6],['house',5,9],['shop',5,12],['house',5,14],['house',5,18],['house',5,3],
 ['shop',14,9],['tower',14,12],['house',14,14],['house',14,17],['shop',14,20],
 ['park',2,9],['house',2,6],['shop',2,14],['house',2,17],['house',2,20],['house',17,9],['park',17,12],['house',17,14],['tower',17,18],['house',18,6],['house',21,11],['house',21,14],['house',21,6],['house',1,12]
 ]:[
 ['landmark',14,5],['tower',18,5],['tower',18,10],['shop',18,14],['tower',14,10],['shop',14,14],['park',14,17],['house',14,20],
 ['house',4,5],['tower',4,9],['shop',4,12],['house',4,14],['house',4,17],['park',4,20],['tower',1,6],['house',1,10],['house',1,14],['house',1,18],
 ['tower',14,1],['tower',18,1],['house',18,18],['house',18,21],['house',22,6],['house',22,10],['park',22,14],['house',22,18],['shop',4,1]
 ];
 samples.forEach(([k,x,z],i)=>place(k,x,z,0,i%3));
 for(let i=0;i<125;i++){
  const x=Math.floor(rnd()*24),z=Math.floor(rnd()*24);
  if(z>=20&&(x<8||x>=14&&x<=17))continue;
  if(cell(x,z).type==='hill'||x<3||x>20||z<4||z>20||i<42)place('tree',x,z,0,Math.floor(rnd()*(A()?4:3)));
 }
 for(let i=0;i<36;i++){
  const x=Math.floor(rnd()*24),z=Math.floor(rnd()*24),t=cell(x,z);
  if(t.type==='hill'&&!t.owner)place('tree',x,z,0,i%3);
 }
 // Canal skiffs and traffic sit on their own surfaces, outside building counts.
 if(A())for(const [x,z] of [[-2.28,1.2],[-.74,-7.03],[-1.24,8.12]]){
  const b=group(terrain,x,-.119,z);b.rotation.y=.14;
  ball(b,0,.046,0,.245,.116,.944,wood);box(b,0,.151,0,.38,.03,1.21,'#c28c50');
  pole(b,0,.23,.13,.211,.76,'#786348').rotation.x=Math.PI/2;
  for(const d of [-.22,.1,.46])pole(b,0,.23,d,.218,.025,cream).rotation.x=Math.PI/2;
 }else for(const [x,z] of [[3,12],[7,6],[17,15],[21,9],[13,20]]){
  const t=cell(x,z);if(t.owner?.userData.kind!=='road')continue;
  const b=group(t.owner,.2,.055,0);box(b,0,.095,0,.218,.121,.46,z%2?red:cream);
  box(b,0,.183,0,.19,.078,.24,ink);box(b,0,.23,0,.17,.024,.18,cream);
  for(const k of [-1,1])for(const v of [-1,1])pole(b,k*.104,.061,v*.148,.047,.03,ink).rotation.z=Math.PI/2;
 }
 // Short garden walls with grey coping and planted courtyards.
 if(A())for(const [x,z] of [[2,9],[17,12]]){
  const garden=cell(x,z).owner;if(!garden)continue;
  for(const dir of [-1,1]){
   box(garden,dir*.963,.225,0,.068,.41,1.94,cream);
   box(garden,dir*.963,.446,0,.094,.059,1.98,ink);
   box(garden,dir*.69,.23,.956,.53,.44,.074,cream);
   box(garden,dir*.69,.47,.956,.56,.065,.12,ink);
  }
 }
 $('scene-name').textContent=A()?'江南 · 云水镇':'都市 · 晴川湾';
 compile();setTool(activeTool);overview();viewButtons();
}


const halo=new THREE.Box3Helper(new THREE.Box3(),0xffbd36);
scene.add(halo);
function setSelection(obj){
 selected=obj;halo.visible=!!obj;
 $('empty-detail').hidden=!!obj;$('building-detail').hidden=!obj;
 if(!obj)return;
 const {kind,tileX:x,tileZ:z,rotation:r}=obj.userData,n=width(kind);
 const h=kind==='landmark'?A()?7:9:kind==='tower'?A()?3:5.8:isBuilding(kind)?2:kind==='road'?.11:1.25;
 const lo=V(x-12,.038+obj.position.y,z-12);
 halo.box.set(lo,lo.clone().add(V(n,h,n)));
 $('detail-name').textContent=(A()?'江南':'都市')+names[kind];
 $('detail-type').textContent=names[kind];$('detail-position').textContent=x+', '+z;
 $('detail-direction').textContent=r*90+'°';
}
function setTool(tool){
 activeTool=tool;$('selected-tool').textContent=names[tool];
 document.querySelectorAll('[data-tool]').forEach(b=>b.classList.toggle('active',b.dataset.tool===tool));
 message.textContent=tool==='bulldoze'?'点击对象拆除':'点击空地放置'+names[tool]+' · '+width(tool)+'×'+width(tool);
}
function updateCount(){$('building-count').textContent=placed.filter(o=>isBuilding(o.userData.kind)).length}
function remove(obj){
 if(!obj)return;
 obj.userData.area.forEach(t=>t.owner=null);
 placed.splice(placed.indexOf(obj),1);setSelection(null);compile();message.textContent='已拆除'+names[obj.userData.kind];
}
function rotateSelected(step=1){
 if(!selected)return;
 const d=selected.userData;d.rotation=(d.rotation+step)%4;selected.rotation.y=d.rotation*Math.PI/2;
 compile();setSelection(selected);
}
function pointerEvent(event){
  const rect=renderer.domElement.getBoundingClientRect();
  pointer.x=((event.clientX-rect.left)/rect.width)*2-1;
  pointer.y=-((event.clientY-rect.top)/rect.height)*2+1;
  raycaster.setFromCamera(pointer,camera);
}

function pick(event){
 pointerEvent(event);
 const hit=raycaster.intersectObjects(world.children,false)[0];
 if(!hit)return;
 const t=cell(Math.floor(hit.point.x+12),Math.floor(hit.point.z+12));
 const owner=hit.object.userData.owners[hit.instanceId]||t?.owner;
 if(activeTool==='bulldoze'){remove(owner);return}
 if(owner){setSelection(owner);message.textContent='已选中'+names[owner.userData.kind];return}
 if(!t)return;
 const obj=place(activeTool,t.x,t.z,rotation);
 if(!obj){message.textContent='请避开水面、驳岸、高地或已占用区域';return}
 compile();setSelection(obj);message.textContent='已放置'+names[activeTool];
}
function focus(obj){
 if(!obj)return overview();
 const k=obj.userData.kind;
 setSelection(null);target.copy(obj.position);
 target.y=k==='landmark'?3.7:k==='tower'&&!A()?2.35:isBuilding(k)?1:.5;
 radius=k==='landmark'?11:k==='tower'&&!A()?8:A()&&['house','shop'].includes(k)?3.55:5.1;
 yaw=1.19-obj.userData.rotation*Math.PI/2;pitch=k==='road'?.72:.36;
 updateCamera();
}
function viewButtons(){
 const views=$('views');views.replaceChildren();
 const presets=A()?[['水巷民居',5,18],['锦绣坊',14,20],['临河茶楼',5,6],['五层古塔',15,4],['石桥',10,8]]:[['住宅街区',4,17],['商业街',14,14],['高层住宅',18,10],['滨水地标',14,5],['林荫道',13,18]];
 presets.forEach(([label,x,z],i)=>{
  const b=document.createElement('button');b.textContent='0'+(i+1)+'　'+label;
  b.onclick=()=>{if(i===4){setSelection(null);target.set(x-11.5,.3,z-11.5);radius=A()?6:5;pitch=.63;yaw=A()?1.24:.9;updateCamera()}else focus(cell(x,z).owner)};
  views.append(b);
 });
}
function overview(){
 yaw=1.02;pitch=A()?.63:.58;radius=24;target.set(0,A()?.43:1.19,0);updateCamera();
}
function reset(){buildTerrain();message.textContent='场景已重置'}
function updateCamera(){
 camera.position.set(Math.cos(yaw)*Math.cos(pitch)*51,Math.sin(pitch)*51,Math.sin(yaw)*Math.cos(pitch)*51).add(target);
 camera.lookAt(target);
 const aspect=viewport.clientWidth/Math.max(viewport.clientHeight,1);
 const half=radius*.5*Math.max(1,1.44/aspect);
 camera.left=-half*aspect;camera.right=half*aspect;camera.top=half;camera.bottom=-half;
 camera.updateProjectionMatrix();camera.updateMatrixWorld();
 viewport.dataset.yaw=yaw.toFixed(3);
 $('camera-readout').textContent='正交 · '+(24/radius).toFixed(1)+'×';
}
function resize(){
  const w=viewport.clientWidth,h=viewport.clientHeight;
  if(!w||!h)return;
  renderer.setSize(w,h,false);
  updateCamera();
}

function showError(text){errorBox.hidden=false;errorBox.textContent=text;loading.hidden=true}
let frames=0,lastFpsTime=0;
function animate(now){
 renderer.render(scene,camera);
 if(!lastFpsTime){
  if(!renderer.info.render.calls||!renderer.capabilities.isWebGL2||renderer.getContext().isContextLost())return showError('未能完成 WebGL2 首帧');
  if(getComputedStyle(document.documentElement).getPropertyValue('--wb-release').trim()!=='wb000b')return showError('样式版本未通过核验');
  const b=WORLD_BUILDER_BUILD;
  $('build').textContent=b.case+' · '+b.prototype+' · v'+b.version;
  status.textContent='WebGL2 · Three r'+THREE.REVISION;
  document.body.dataset.rendered=b.version;
  lastFpsTime=performance.now();loading.hidden=true;
 }
 frames++;
 if(frames>=5&&now-lastFpsTime>=1000){
  $('fps').textContent='FPS '+Math.round(frames*1000/(now-lastFpsTime));frames=0;lastFpsTime=now;
 }
 requestAnimationFrame(animate);
}
$('overview').onclick=overview;
$('focus').onclick=()=>focus(selected);
const zoom=d=>{radius=THREE.MathUtils.clamp(radius*d,3,42);updateCamera()};
$('zoom-in').onclick=()=>zoom(.78);$('zoom-out').onclick=()=>zoom(1.28);
document.querySelectorAll('[data-era]').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('[data-era]').forEach(b=>b.classList.toggle('active',b===button));
  era=button.dataset.era;buildTerrain();message.textContent='已切换到'+(era==='ancient'?'古代篇':'现代篇');
}));
document.querySelectorAll('[data-tool]').forEach(button=>button.addEventListener('click',()=>setTool(button.dataset.tool)));

$('rotate-building').onclick=()=>rotateSelected();
$('remove-building').onclick=()=>remove(selected);
$('reset').addEventListener('click',reset);
renderer.domElement.addEventListener('contextmenu',e=>e.preventDefault());
let suppressClick = false;
renderer.domElement.style.touchAction = 'none';
renderer.domElement.addEventListener('pointerdown',e=>{
  if(e.button===2||e.button===1||e.pointerType==='touch'||e.button===0){
    drag={x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,yaw,pitch,moved:false,pointerId:e.pointerId};
    try{renderer.domElement.setPointerCapture(e.pointerId);}catch{}
  }
});
renderer.domElement.addEventListener('pointermove',e=>{
  if(!drag||drag.pointerId!==e.pointerId)return;
  const dx=e.clientX-drag.lastX,dy=e.clientY-drag.lastY;
  if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>5)drag.moved=true;
  if(drag.moved){
    yaw-=dx*0.008;
    pitch=THREE.MathUtils.clamp(pitch+dy*0.006,0.35,1.25);
    updateCamera();
  }
  drag.lastX=e.clientX;drag.lastY=e.clientY;
});
function endOrbit(e){
  if(!drag||drag.pointerId!==e.pointerId)return;
  suppressClick=drag.moved||e.type==='pointercancel';
  drag=null;
}
renderer.domElement.addEventListener('pointerup',endOrbit);
renderer.domElement.addEventListener('pointercancel',endOrbit);

renderer.domElement.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(e.deltaY*.0016))},{passive:false});
renderer.domElement.addEventListener('click',e=>{
 if(suppressClick){suppressClick=false;return}
 if(e.detail>1)return;
 pick(e);
});
window.addEventListener('keydown',e=>{
 const k=e.key.toLowerCase();
 if(k==='q'||k==='e'){
  const step=k==='q'?3:1;
  if(selected)rotateSelected(step);
  else{rotation=(rotation+step)%4;message.textContent='放置方向 '+rotation*90+'°'}
 }
 if(e.key==='Escape')setSelection(null);
});
window.addEventListener('resize',resize);
new ResizeObserver(resize).observe(viewport);
renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();showError('图形上下文已丢失，请重新加载预览')});
buildTerrain();resize();requestAnimationFrame(animate);
