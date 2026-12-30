import * as THREE from 'three';
const canvas=document.querySelector('#islandCanvas'),frame=document.querySelector('#stageFrame'),fallback=document.querySelector('#fallback'),loading=document.querySelector('#stageLoading');
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function showFallback(){frame.hidden=true;fallback.hidden=false;}
try{
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.7));renderer.setSize(frame.clientWidth,frame.clientHeight,false);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x111d38,.022);
const camera=new THREE.PerspectiveCamera(34,frame.clientWidth/frame.clientHeight,.1,100);camera.position.set(0,8.5,17);
scene.add(new THREE.HemisphereLight(0xbfdcff,0x24304d,2.1));
const key=new THREE.DirectionalLight(0xffe3b0,3.1);key.position.set(-7,12,8);scene.add(key);
const rim=new THREE.PointLight(0x77cfff,32,30);rim.position.set(6,3,-5);scene.add(rim);
const warm=new THREE.PointLight(0xffc878,24,24);warm.position.set(-3,5,4);scene.add(warm);
const world=new THREE.Group();scene.add(world);
new THREE.TextureLoader().load('./assets/everdream-kingdom-main.webp',texture=>{texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=renderer.capabilities.getMaxAnisotropy();const top=new THREE.Mesh(new THREE.CircleGeometry(5.2,96),new THREE.MeshStandardMaterial({map:texture,roughness:.94,metalness:.02}));top.rotation.x=-Math.PI/2;top.position.y=.86;world.add(top);},undefined,()=>{loading.textContent='Texture unavailable - rendering procedural island';});
const body=new THREE.Mesh(new THREE.CylinderGeometry(5.15,3.35,2.35,72,4,false),new THREE.MeshStandardMaterial({color:0x344968,roughness:.96,flatShading:true}));body.position.y=-.15;world.add(body);
const lower=new THREE.Mesh(new THREE.ConeGeometry(3.55,3,9,3),new THREE.MeshStandardMaterial({color:0x1c2b49,roughness:1,flatShading:true}));lower.position.y=-2.15;lower.rotation.y=.28;world.add(lower);
const ring=new THREE.Mesh(new THREE.CylinderGeometry(5.18,4.95,.24,72),new THREE.MeshStandardMaterial({color:0x4f9c87,roughness:.92}));ring.position.y=.93;world.add(ring);
const stone=new THREE.MeshStandardMaterial({color:0xc3cbd6,roughness:.75}),roof=new THREE.MeshStandardMaterial({color:0x637fa4,metalness:.18,roughness:.56}),windowMat=new THREE.MeshStandardMaterial({color:0xffe5a1,emissive:0xffbd58,emissiveIntensity:2.4});
function tower(x,z,height,radius){const g=new THREE.Group();const shaft=new THREE.Mesh(new THREE.CylinderGeometry(radius*.82,radius,height,8),stone);shaft.position.y=height/2;g.add(shaft);const cap=new THREE.Mesh(new THREE.ConeGeometry(radius*1.35,height*.38,8),roof);cap.position.y=height+height*.19;g.add(cap);const win=new THREE.Mesh(new THREE.BoxGeometry(radius*.34,height*.22,.035),windowMat);win.position.set(0,height*.52,radius*.83);g.add(win);g.position.set(x,1.02,z);world.add(g);}
tower(-1.25,-.55,2.4,.52);tower(.15,-.95,3.2,.68);tower(1.5,-.35,2,.44);
function tree(x,z,s=1){const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.12*s,.2*s,.9*s,7),new THREE.MeshStandardMaterial({color:0x73563e}));trunk.position.set(x,1.45+.45*s,z);world.add(trunk);const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(.68*s,2),new THREE.MeshStandardMaterial({color:0x4f9b80,roughness:.92}));crown.position.set(x,2.25+.55*s,z);world.add(crown);const light=new THREE.Mesh(new THREE.IcosahedronGeometry(.44*s,1),new THREE.MeshStandardMaterial({color:0x9bd6b2,emissive:0x1c503d,emissiveIntensity:.3}));light.position.set(x+.18*s,2.5+.55*s,z+.06);world.add(light);}
tree(-3.15,.35,1.15);tree(3,.45,1.05);tree(-2.5,-1.8,.72);tree(2.65,-1.75,.78);
const crystalMat=new THREE.MeshStandardMaterial({color:0x82c9f1,emissive:0x2867a6,emissiveIntensity:1.15,metalness:.28,roughness:.2});
for(const p of [[-3.8,1.1,-1.3],[3.75,1,-1.1],[0,1,2.4]]){const m=new THREE.Mesh(new THREE.OctahedronGeometry(.52,0),crystalMat);m.scale.set(.58,1.75,.58);m.position.set(...p);world.add(m);}
const waterMat=new THREE.MeshPhysicalMaterial({color:0x83e4e8,transparent:true,opacity:.72,roughness:.16,metalness:.12,transmission:.15});
for(const x of [-2.8,2.35]){const fall=new THREE.Mesh(new THREE.PlaneGeometry(.62,3.2,1,12),waterMat);fall.position.set(x,-1.95,3.25);fall.rotation.x=-.13;world.add(fall);}
const cloudMat=new THREE.MeshStandardMaterial({color:0xc7d9ed,transparent:true,opacity:.22,roughness:1});
for(let i=0;i<18;i++){const cloud=new THREE.Mesh(new THREE.SphereGeometry(.5+Math.random()*.55,12,8),cloudMat);const a=i/18*Math.PI*2;cloud.position.set(Math.cos(a)*(6.3+Math.random()),-1.6+Math.random()*1.1,Math.sin(a)*(5.4+Math.random()));cloud.scale.set(1.5,.42,.85);world.add(cloud);}
const count=180,positions=new Float32Array(count*3);for(let i=0;i<count;i++){const r=5+Math.random()*7,a=Math.random()*Math.PI*2;positions[i*3]=Math.cos(a)*r;positions[i*3+1]=Math.random()*7-1;positions[i*3+2]=Math.sin(a)*r;}
const pgeo=new THREE.BufferGeometry();pgeo.setAttribute('position',new THREE.BufferAttribute(positions,3));const particles=new THREE.Points(pgeo,new THREE.PointsMaterial({color:0xf4d99a,size:.045,transparent:true,opacity:.82}));scene.add(particles);
let dragging=false,lastX=0,lastY=0,auto=!reducedMotion,targetZoom=17;
canvas.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(!dragging)return;world.rotation.y+=(e.clientX-lastX)*.008;world.rotation.x=THREE.MathUtils.clamp(world.rotation.x+(e.clientY-lastY)*.004,-.25,.3);lastX=e.clientX;lastY=e.clientY;});
canvas.addEventListener('pointerup',()=>dragging=false);canvas.addEventListener('pointercancel',()=>dragging=false);
canvas.addEventListener('wheel',e=>{e.preventDefault();targetZoom=THREE.MathUtils.clamp(targetZoom+e.deltaY*.012,11.5,23);},{passive:false});
document.querySelector('#resetView').addEventListener('click',()=>{world.rotation.set(0,0,0);targetZoom=17;});
const autoButton=document.querySelector('#autoRotate');autoButton.setAttribute('aria-pressed',String(auto));autoButton.textContent='Auto rotate: '+(auto?'on':'off');autoButton.addEventListener('click',()=>{auto=!auto;autoButton.setAttribute('aria-pressed',String(auto));autoButton.textContent='Auto rotate: '+(auto?'on':'off');});
function resize(){const w=frame.clientWidth,h=frame.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.7));}
window.addEventListener('resize',resize);const clock=new THREE.Clock();
function animate(){requestAnimationFrame(animate);const t=clock.getElapsedTime();if(auto&&!dragging)world.rotation.y+=.0017;world.position.y=Math.sin(t*.55)*.12;particles.rotation.y=t*.018;camera.position.z+=(targetZoom-camera.position.z)*.06;renderer.render(scene,camera);}
loading.remove();animate();window.addEventListener('pagehide',()=>{renderer.dispose();pgeo.dispose();});
}catch(error){console.error('EVERDREAM 3D preview failed:',error);showFallback();}
