import * as THREE from 'three';

const $ = (id) => document.getElementById(id);
const viewport = $('viewport');
const status = $('renderer-status');
const loading = $('loading');
const errorBox = $('error');
const message = $('message');
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

const SIZE = 24;
const TILE = 1;
const scene = new THREE.Scene();
scene.background = new THREE.Color('#b8c8ae');
scene.fog = new THREE.Fog('#b8c8ae', 25, 52);

const camera = new THREE.OrthographicCamera(-14, 14, 10, -10, 0.1, 150);
camera.position.set(25, 28, 25);
camera.lookAt(0, 0, 0);

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  viewport.prepend(renderer.domElement);
  status.textContent = 'WebGL2 已就绪';
  status.previousElementSibling?.classList.add('ok');
} catch (err) {
  showError('当前浏览器无法初始化 WebGL。请使用较新的 Chrome 或 Edge，并确认浏览器已启用硬件加速。详细信息：' + err.message);
  throw err;
}

const hemi = new THREE.HemisphereLight(0xe8f0dc, 0x6b765d, 2.0);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffe7c1, 3.0);
sun.position.set(-14, 24, 12);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -20;
sun.shadow.camera.right = 20;
sun.shadow.camera.top = 20;
sun.shadow.camera.bottom = -20;
sun.shadow.bias = -0.0002;
scene.add(sun);

const world = new THREE.Group();
scene.add(world);
const groundPickables = [];
const placed = [];
let era = 'ancient';
let activeTool = 'house';
let selected = null;
let rotation = 0;
let preview = null;
let drag = null;
let yaw = Math.PI / 4;
let pitch = 0.82;
let radius = 34;
let frames = 0;
let lastFpsTime = performance.now();

const palettes = {
  ancient: {
    background: '#b8c8ae', fog: '#b8c8ae', grass: ['#91a77b','#9aae82','#879f72'],
    river: '#719f9d', road: '#b7a58a', wall: '#eee3c9', roof: '#8e5140',
    wood: '#76563b', trim: '#d3bd91', glass: '#a8c4c2', label: '江南水乡 · 原型场景'
  },
  modern: {
    background: '#b9c8d1', fog: '#b9c8d1', grass: ['#8ca78b','#97ad91','#829e83'],
    river: '#689da9', road: '#69777c', wall: '#d8e0e1', roof: '#4f626e',
    wood: '#657b7c', trim: '#b7c9c7', glass: '#80b8c9', label: '现代都市 · 原型场景'
  }
};

function mat(color, roughness = 0.9, metalness = 0) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}
function mesh(geometry, material, parent, x, y, z, cast = true, receive = true) {
  const obj = new THREE.Mesh(geometry, material);
  obj.position.set(x, y, z);
  obj.castShadow = cast;
  obj.receiveShadow = receive;
  parent.add(obj);
  return obj;
}
function box(parent, x, y, z, sx, sy, sz, color, options = {}) {
  return mesh(new THREE.BoxGeometry(sx, sy, sz), mat(color, options.roughness ?? 0.9, options.metalness ?? 0), parent, x, y, z);
}
function makeRoof(parent, x, y, z, width, depth, height, color) {
  const geometry = new THREE.BufferGeometry();
  const w = width / 2, d = depth / 2;
  const vertices = [
    -w,0,-d, w,0,-d, 0,height,-d,
    w,0,-d, w,0,d, 0,height,d,
    w,0,d, -w,0,d, 0,height,d,
    -w,0,d, -w,0,-d, 0,height,-d,
    -w,0,-d, -w,0,d, 0,height,d,
    w,0,-d, w,0,d, 0,height,d
  ];
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.computeVertexNormals();
  const roof = mesh(geometry, new THREE.MeshStandardMaterial({color, roughness:0.88, side:THREE.DoubleSide}), parent, x, y, z);
  return roof;
}
function makeAncientHouse(parent, kind = 'house') {
  const group = new THREE.Group();
  parent.add(group);
  const w = kind === 'shop' ? 1.02 : kind === 'landmark' ? 1.12 : 0.86;
  const d = kind === 'landmark' ? 1.08 : 0.84;
  const h = kind === 'landmark' ? 1.18 : 0.78;
  const stone = '#9d927d';
  const plaster = kind === 'shop' ? '#eadfc5' : '#f1e8d4';
  box(group,0,0.10,0,w+0.20,0.18,d+0.20,stone);
  box(group,0,0.22,0,w+0.04,0.12,d+0.04,'#c8b99b');
  box(group,0,0.22+h/2,0,w,h,d,plaster);
  // Timber framing and deep-set doors/windows give the facade a Jiangnan character.
  box(group,0,0.55,d/2+0.018,w+0.045,0.055,0.045,'#76513b');
  box(group,-w*0.34,0.56,d/2+0.025,0.045,0.62,0.055,'#80583e');
  box(group,w*0.34,0.56,d/2+0.025,0.045,0.62,0.055,'#80583e');
  box(group,0,0.47,d/2+0.035,0.22,0.48,0.055,'#624631');
  box(group,0,0.47,d/2+0.07,0.14,0.36,0.025,'#b18b61');
  for(const x of [-0.23,0.23]){
    box(group,x,0.62,d/2+0.045,0.16,0.20,0.035,'#9bb8b0');
    box(group,x,0.62,d/2+0.067,0.025,0.22,0.025,'#77543c');
  }
  // Layered pitched roof with raised ridge and projecting eaves.
  makeRoof(group,0,0.22+h+0.04,0,w+0.42,d+0.42,kind==='landmark'?0.78:0.54,kind==='shop'?'#a85f48':'#394b43');
  box(group,0,0.22+h+0.07,-d/2-0.20,w+0.48,0.075,0.13,'#51483b');
  box(group,0,0.22+h+0.07,d/2+0.20,w+0.48,0.075,0.13,'#51483b');
  box(group,0,0.22+h+0.16,0,0.10,0.12,d+0.48,'#80624b');
  if(kind==='shop'){
    box(group,0,0.88,d/2+0.16,0.72,0.07,0.30,'#a45b43');
    box(group,0,0.73,d/2+0.17,0.62,0.06,0.22,'#d6b47a');
    box(group,-0.37,0.72,d/2+0.17,0.045,0.28,0.045,'#77513b');
    box(group,0.37,0.72,d/2+0.17,0.045,0.28,0.045,'#77513b');
  }
  if(kind==='landmark'){
    box(group,0,0.22+h+0.78,0,0.13,0.82,0.13,'#77513b');
    const tip=mesh(new THREE.ConeGeometry(0.17,0.34,4),mat('#a85f48'),group,0,0.22+h+1.34,0);
    tip.rotation.y=Math.PI/4;
    for(const x of [-0.48,0.48])box(group,x,0.22+h+0.16,0,0.09,0.52,0.09,'#76513b');
  }
  return group;
}
function makeModernBuilding(parent, kind='house'){
  const group=new THREE.Group();parent.add(group);
  const w=kind==='landmark'?1.12:kind==='shop'?1.0:0.86,d=kind==='landmark'?1.08:0.84;
  const floors=kind==='landmark'?9:kind==='shop'?2:4;
  const floorH=0.30,height=floors*floorH;
  box(group,0,0.10,0,w+0.18,0.18,d+0.18,'#899697');
  box(group,0,0.22+height/2,0,w,height,d,kind==='shop'?'#c7d0c8':'#cbd5d4');
  for(let f=0;f<floors;f++){
    const y=0.34+f*floorH;
    for(const x of [-0.27,0,0.27]){
      box(group,x,y,d/2+0.018,0.19,0.17,0.035,kind==='shop'?'#88b4b8':'#6f9ca9',{roughness:0.3,metalness:0.12});
      box(group,x,y, -d/2-0.018,0.19,0.17,0.035,'#739eaa',{roughness:0.3,metalness:0.12});
    }
    for(const z of [-0.25,0,0.25]){
      box(group,w/2+0.018,y,z,0.035,0.17,0.18,'#80aab3',{roughness:0.3});
      box(group,-w/2-0.018,y,z,0.035,0.17,0.18,'#80aab3',{roughness:0.3});
    }
  }
  box(group,0,0.24+height,0,w+0.12,0.12,d+0.12,kind==='landmark'?'#526b77':'#73858b');
  if(kind==='shop'){
    box(group,0,0.58,d/2+0.04,0.70,0.32,0.05,'#6f9da5',{roughness:0.3});
    box(group,0,0.82,d/2+0.05,0.88,0.07,0.12,'#d6d8c8');
    box(group,0,0.38,d/2+0.05,0.82,0.06,0.10,'#7c8d85');
  }
  if(kind==='landmark'){
    box(group,0,0.24+height+0.24,0,0.25,0.48,0.25,'#aabbb9');
    box(group,0,0.24+height+0.50,0,0.34,0.06,0.34,'#627b83');
  }
  return group;
}
function makeRoad(parent){
  const group=new THREE.Group();parent.add(group);
  box(group,0,0.035,0,0.98,0.07,0.98,era==='ancient'?'#b8a68a':'#59666d');
  if(era==='modern')box(group,0,0.073,0,0.035,0.008,0.76,'#e5d8a4');
  return group;
}
function makeTree(parent,x,z,scale=1){
  const g=new THREE.Group();parent.add(g);g.position.set(x,0,z);g.scale.setScalar(scale);
  box(g,0,0.38,0,0.13,0.76,0.13,'#74583e');
  const colors=era==='ancient'?['#547b52','#6d925d','#88a66d']:['#4f7858','#69916a','#82a77a'];
  mesh(new THREE.IcosahedronGeometry(0.42,1),mat(colors[0]),g,0,0.92,0);
  mesh(new THREE.IcosahedronGeometry(0.31,1),mat(colors[1]),g,-0.20,1.12,0.10);
  mesh(new THREE.IcosahedronGeometry(0.28,1),mat(colors[2]),g,0.19,1.18,-0.08);
  return g;
}
function makeBuilding(kind){
  let group;
  if(kind==='tree')group=makeTree(world,0,0,1);
  else if(kind==='road')group=makeRoad(world);
  else group=era==='ancient'?makeAncientHouse(world,kind):makeModernBuilding(world,kind);
  group.userData={kind,era,rotation:0};
  return group;
}
function tileAt(x,z){
  return placed.find(p=>p.userData.tileX===x&&p.userData.tileZ===z);
}
function buildTerrain(){
  world.clear();groundPickables.length=0;placed.length=0;selected=null;preview=null;
  const p=palettes[era];
  scene.background.set(p.background);scene.fog.color.set(p.fog);
  for(let z=0;z<SIZE;z++)for(let x=0;x<SIZE;x++){
    const river=(x===7||x===8)&&z>2&&z<21;
    const hill=(x>17&&z<6)||(x<4&&z>17);
    const color=river?p.river:hill?'#829174':p.grass[(x*7+z*3)%p.grass.length];
    const tile=mesh(new THREE.BoxGeometry(TILE,river?0.035:hill?0.25:0.12,TILE),mat(color),world,x-(SIZE-1)/2,river?-0.055:hill?0.04:0,-z+(SIZE-1)/2,false,true);
    tile.userData={tileX:x,tileZ:z,terrain:river?'river':hill?'hill':'grass'};
    groundPickables.push(tile);
    if(!river&&!hill&&((x*13+z*17)%29===0))makeTree(world,x-(SIZE-1)/2,-z+(SIZE-1)/2,0.75+((x+z)%3)*0.12);
  }
  // River banks and a small stone crossing.
  if(era==='ancient'){
    // Stone canal banks and a small arched-looking timber/stone crossing.
    for(let z=8;z<12;z++){
      box(world,-4,0.035,-z+(SIZE-1)/2,1.95,0.11,0.18,'#c8b99d');
      box(world,-4,0.16,-z+(SIZE-1)/2,1.18,0.10,0.22,'#b5a58a');
    }
    for(let x=-1;x<=1;x++)box(world,-4+x*0.34,0.23,0,0.32,0.18,1.35,'#b9a98a');
    box(world,-4,0.34,0,1.35,0.10,1.52,'#d0c2a5');
    for(const x of [-0.62,0.62])box(world,-4+x,0.53,0,0.07,0.34,1.45,'#a99a80');
  }else{
    for(let z=8;z<12;z++){
      box(world,-4,0.035,-z+(SIZE-1)/2,1.95,0.11,0.18,'#7f8c8d');
    }
    for(let x=-1;x<=1;x++)box(world,-4+x*0.34,0.19,0,0.32,0.12,1.35,'#69777c');
    box(world,-4,0.28,0,1.35,0.08,1.52,'#8c999b');
  }
  // Initial showcase buildings.
  const samples=era==='ancient'?[['house',4,5],['shop',10,6],['landmark',15,12],['house',18,17],['shop',3,15]]:[['house',4,5],['shop',10,6],['landmark',15,12],['house',18,17],['landmark',20,5]];
  for(const [kind,x,z] of samples){
    const g=makeBuilding(kind);g.position.set(x-(SIZE-1)/2,0,-z+(SIZE-1)/2);g.userData.tileX=x;g.userData.tileZ=z;placed.push(g);
  }
  $('building-count').textContent=String(placed.length);
  $('scene-name').textContent=p.label;
  setSelection(null);
}
function setSelection(obj){
  selected=obj;
  $('empty-detail').hidden=!!obj;
  $('building-detail').hidden=!obj;
  if(!obj)return;
  const names={house:'住宅',shop:'商铺',landmark:'地标',tree:'树木',road:'道路'};
  $('detail-name').textContent=(era==='ancient'?'古风':'现代')+names[obj.userData.kind];
  $('detail-type').textContent=names[obj.userData.kind]||obj.userData.kind;
  $('detail-position').textContent=obj.userData.tileX+', '+obj.userData.tileZ;
  $('detail-direction').textContent=(obj.userData.rotation||0)*90+'°';
}
function setTool(tool){
  activeTool=tool;
  const names={house:'住宅',shop:'商铺',landmark:'地标',tree:'树木',road:'道路',bulldoze:'拆除'};
  $('selected-tool').textContent=names[tool];
  document.querySelectorAll('[data-tool]').forEach(b=>b.classList.toggle('active',b.dataset.tool===tool));
  message.textContent=tool==='bulldoze'?'点击已有建筑拆除':'点击空地放置'+names[tool];
}
function tilePosition(tile){
  return {x:tile.userData.tileX-(SIZE-1)/2,z:-tile.userData.tileZ+(SIZE-1)/2};
}
function pointerEvent(event){
  const rect=renderer.domElement.getBoundingClientRect();
  pointer.x=((event.clientX-rect.left)/rect.width)*2-1;
  pointer.y=-((event.clientY-rect.top)/rect.height)*2+1;
  raycaster.setFromCamera(pointer,camera);
}
function pick(event){
  pointerEvent(event);
  const hits=raycaster.intersectObjects([...groundPickables,...placed.flatMap(p=>p.children)],true);
  if(!hits.length)return;
  let obj=hits[0].object;
  while(obj.parent&&obj.parent!==world)obj=obj.parent;
  if(obj.userData.tileX!==undefined&&obj.userData.kind===undefined){
    const x=obj.userData.tileX,z=obj.userData.tileZ;
    const existing=tileAt(x,z);
    if(activeTool==='bulldoze'){
      if(existing){world.remove(existing);placed.splice(placed.indexOf(existing),1);setSelection(null);updateCount();}
      return;
    }
    if(existing){setSelection(existing);return;}
    if(obj.userData.terrain==='river'&&activeTool!=='road'){message.textContent='水面不能直接放置建筑';return;}
    if(obj.userData.terrain==='hill'&&activeTool!=='tree'){message.textContent='当前地形不适合放置该建筑';return;}
    const g=makeBuilding(activeTool);
    const pos=tilePosition(obj);
    g.position.set(pos.x,0,pos.z);g.userData.tileX=x;g.userData.tileZ=z;
    g.userData.rotation=rotation;g.rotation.y=rotation*Math.PI/2;
    placed.push(g);setSelection(g);updateCount();message.textContent='已放置'+$('detail-type').textContent;
  }else{
    while(obj.parent&&obj.parent!==world)obj=obj.parent;
    if(obj.userData.kind)setSelection(obj);
  }
}
function updateCount(){$('building-count').textContent=String(placed.length);}
function rotateSelected(){
  if(!selected)return;
  selected.userData.rotation=((selected.userData.rotation||0)+1)%4;
  selected.rotation.y=selected.userData.rotation*Math.PI/2;
  setSelection(selected);
}
function reset(){buildTerrain();message.textContent='场景已重置';}
function updateCamera(){
  const target=new THREE.Vector3(0,0,0);
  camera.position.set(target.x+Math.cos(yaw)*Math.cos(pitch)*radius,Math.sin(pitch)*radius,target.z+Math.sin(yaw)*Math.cos(pitch)*radius);
  camera.lookAt(target);
  const half=radius*0.43;
  const aspect=Math.max(1,viewport.clientWidth/viewport.clientHeight);
  camera.left=-half*aspect;camera.right=half*aspect;camera.top=half;camera.bottom=-half;
  camera.updateProjectionMatrix();
  $('camera-readout').textContent='ORTHOGRAPHIC · '+Math.round(radius);
}
function resize(){
  const w=viewport.clientWidth,h=viewport.clientHeight;
  if(!w||!h)return;
  renderer.setSize(w,h,false);
  updateCamera();
}
function showError(text){errorBox.hidden=false;errorBox.textContent=text;loading.remove();
renderer.domElement.style.position='absolute';
renderer.domElement.style.inset='0';
renderer.domElement.style.width='100%';
renderer.domElement.style.height='100%';
renderer.domElement.style.zIndex='0';}
function animate(now){
  requestAnimationFrame(animate);
  renderer.render(scene,camera);
  frames++;
  if(now-lastFpsTime>=1000){
    $('fps').textContent='FPS '+frames;
    frames=0;lastFpsTime=now;
  }
}
document.querySelectorAll('[data-era]').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('[data-era]').forEach(b=>b.classList.toggle('active',b===button));
  era=button.dataset.era;buildTerrain();message.textContent='已切换到'+(era==='ancient'?'古代篇':'现代篇');
}));
document.querySelectorAll('[data-tool]').forEach(button=>button.addEventListener('click',()=>setTool(button.dataset.tool)));
$('rotate-building').addEventListener('click',rotateSelected);
$('remove-building').addEventListener('click',()=>{
  if(!selected)return;
  world.remove(selected);placed.splice(placed.indexOf(selected),1);setSelection(null);updateCount();
});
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
  suppressClick=drag.moved;
  drag=null;
}
renderer.domElement.addEventListener('pointerup',endOrbit);
renderer.domElement.addEventListener('pointercancel',endOrbit);
renderer.domElement.addEventListener('wheel',e=>{
  e.preventDefault();radius=THREE.MathUtils.clamp(radius+e.deltaY*0.025,18,55);updateCamera();
},{passive:false});
renderer.domElement.addEventListener('click',e=>{
  if(suppressClick){suppressClick=false;return;}
  pick(e);
});
window.addEventListener('keydown',e=>{
  if(e.key.toLowerCase()==='q'){rotation=(rotation+3)%4;message.textContent='建筑预览方向 '+rotation*90+'°';}
  if(e.key.toLowerCase()==='e'){rotation=(rotation+1)%4;message.textContent='建筑预览方向 '+rotation*90+'°';}
  if(e.key==='Escape'){setSelection(null);}
});
window.addEventListener('resize',resize);

buildTerrain();
resize();
requestAnimationFrame(animate);
loading.remove();
message.textContent='3D 原型已就绪。切换时代并尝试放置建筑。';
