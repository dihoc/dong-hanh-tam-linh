import * as THREE from "three";
/* gnmTeacher0738: ban thu vi thay 3D cach dieu, dung bang Three.js tu host.
   GNM la nguon cam hung mo hinh tham so; khong nap ma/mo hinh GNM vao web. */
const stage=document.getElementById("stage");
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
stage.prepend(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x9db8a4);scene.fog=new THREE.Fog(0xa9bfa9,9,20);
const camera=new THREE.PerspectiveCamera(38,1,.1,50);camera.position.set(0,2.35,7.4);camera.lookAt(0,1.55,0);
scene.add(new THREE.HemisphereLight(0xfff3d6,0x40513d,2.4));
const sun=new THREE.DirectionalLight(0xffe2ae,3.2);sun.position.set(-3,6,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const fill=new THREE.PointLight(0xffc98a,18,9);fill.position.set(2.6,2.5,3.5);scene.add(fill);
const M={
 skin:new THREE.MeshStandardMaterial({color:0xd9a37e,roughness:.72}),
 skinDark:new THREE.MeshStandardMaterial({color:0xb97d5c,roughness:.8}),
 robe:new THREE.MeshStandardMaterial({color:0xf3ead8,roughness:.92}),
 robeShade:new THREE.MeshStandardMaterial({color:0xdccdb2,roughness:.95}),
 hair:new THREE.MeshStandardMaterial({color:0xe8e2d4,roughness:.9}),
 wood:new THREE.MeshStandardMaterial({color:0x6b4427,roughness:.85}),
 woodDark:new THREE.MeshStandardMaterial({color:0x452b18,roughness:.9}),
 leaf:new THREE.MeshStandardMaterial({color:0x416b45,roughness:1}),
 leaf2:new THREE.MeshStandardMaterial({color:0x6d8f5d,roughness:1}),
 paper:new THREE.MeshStandardMaterial({color:0xf6e7c8,roughness:.9}),
 ink:new THREE.MeshStandardMaterial({color:0x2b2118,roughness:.8}),
 clay:new THREE.MeshStandardMaterial({color:0x7c4a32,roughness:.75}),
 gold:new THREE.MeshStandardMaterial({color:0xc99a45,roughness:.45,metalness:.35})
};
function mesh(geo,mat,x=0,y=0,z=0,parent=scene){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function ball(r,mat,x,y,z,sx=1,sy=1,sz=1,parent=scene){const m=mesh(new THREE.SphereGeometry(r,40,28),mat,x,y,z,parent);m.scale.set(sx,sy,sz);return m}
function cyl(rt,rb,h,mat,x,y,z,parent=scene,seg=28){return mesh(new THREE.CylinderGeometry(rt,rb,h,seg),mat,x,y,z,parent)}
function box(w,h,d,mat,x,y,z,parent=scene){return mesh(new THREE.BoxGeometry(w,h,d),mat,x,y,z,parent)}
function tube(points,r,mat,parent=scene){const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));return mesh(new THREE.TubeGeometry(curve,24,r,10,false),mat,0,0,0,parent)}
/* Nen nui rung va dinh */
const bg=new THREE.Group();scene.add(bg);
for(let i=0;i<46;i++){const x=-6+((i*37)%120)/10,y=.6+((i*53)%45)/10,z=-4.2-((i*29)%25)/10,r=.45+((i*17)%50)/70;ball(r,i%2?M.leaf:M.leaf2,x,y,z,1.25,.8,.7,bg)}
for(const x of[-3.15,3.15]){cyl(.22,.27,5.4,M.wood,x,2.2,-.7,bg);for(let j=0;j<5;j++){const ring=mesh(new THREE.TorusGeometry(.245,.018,8,28),M.woodDark,x,.2+j*1.05,-.7,bg);ring.rotation.x=Math.PI/2}}
box(7,.28,.45,M.woodDark,0,4.72,-.7,bg);box(7,.16,.3,M.wood,0,.55,-1.15,bg);
for(let i=0;i<13;i++)box(.12,.75,.12,M.wood,-3+i*.5,.95,-1.15,bg);
const floor=box(7,.18,4.6,new THREE.MeshStandardMaterial({color:0xb99a6d,roughness:1}),0,-.18,.4,bg);floor.receiveShadow=true;
/* Vi thay */
const teacher=new THREE.Group();teacher.position.y=-.05;scene.add(teacher);
const body=new THREE.Group();teacher.add(body);
/* Than ao dai dang lathe mem */
const pts=[[.02,0],[1.28,0],[1.34,.22],[1.12,.62],[.88,.92],[.8,1.28],[.78,1.62],[.68,1.92],[.42,2.08],[.24,2.14]].map(a=>new THREE.Vector2(a[0],a[1]))
const robe=mesh(new THREE.LatheGeometry(pts,48),M.robe,0,.05,0,body);robe.scale.set(1.12,1,.78);
/* Vạt áo chéo */
const sash=box(.34,1.55,.08,M.robeShade,.12,1.28,.62,body);sash.rotation.z=-.62;sash.rotation.x=-.08;
const sash2=box(.28,1.35,.07,M.robe,-.18,1.34,.65,body);sash2.rotation.z=.58;
const belt=mesh(new THREE.TorusGeometry(.82,.075,12,48),M.robeShade,0,.82,.03,body);belt.rotation.x=Math.PI/2;belt.scale.set(1.12,.78,1);
ball(.16,M.robeShade,0,.8,.68,1.2,.75,.6,body);
/* Tay ao va ban tay tren ban */
function arm(side){
 const g=new THREE.Group();body.add(g);
 const sleeve=tube([[side*.72,1.72,.18],[side*1.12,1.18,.34],[side*1.02,.62,.72]],.34,M.robe,g);sleeve.scale.z=.82;
 const cuff=cyl(.3,.36,.34,M.robeShade,side*1.0,.58,.76,g);cuff.rotation.x=1.05;cuff.rotation.z=side*.18;
 const hand=ball(.23,M.skin,side*.88,.43,1.08,1.05,.48,1.35,g);
 for(let i=0;i<4;i++){const f=cyl(.035,.045,.34,M.skin,side*.88+(i-1.5)*.085,.38,1.34,g,12);f.rotation.x=1.35;f.rotation.z=(i-1.5)*.06}
 const thumb=cyl(.04,.05,.28,M.skin,side*.68,.4,1.18,g,12);thumb.rotation.z=side*.8;thumb.rotation.x=1.1;
 return g;
}
arm(-1);arm(1);
/* Dau */
const head=new THREE.Group();head.position.set(0,2.62,.08);body.add(head);
cyl(.2,.27,.42,M.skin,0,-.48,-.02,head);
ball(.56,M.skin,0,0,0,.86,1.08,.9,head);               // hop so
ball(.43,M.skin,0,-.34,.13,.82,.78,.78,head);          // ham
ball(.16,M.skin,-.34,-.12,.46,1,.75,.55,head);ball(.16,M.skin,.34,-.12,.46,1,.75,.55,head); // go ma
ball(.13,M.skin,-.5,-.02,0,.45,.8,.55,head);ball(.13,M.skin,.5,-.02,0,.45,.8,.55,head);       // tai
const nose=ball(.13,M.skinDark,0,-.13,.58,.72,1.25,.72,head);
ball(.075,M.skinDark,-.08,-.27,.58,1,.55,.5,head);ball(.075,M.skinDark,.08,-.27,.58,1,.55,.5,head);
/* Mat, mi, long may */
const eyes=[];
for(const side of[-1,1]){
 const eye=ball(.075,new THREE.MeshStandardMaterial({color:0x241812,roughness:.35}),side*.19,.08,.565,1.25,.62,.45,head);eyes.push(eye);
 ball(.022,new THREE.MeshBasicMaterial({color:0xffffff}),side*.16,.11,.625,1,1,.4,head);
 const brow=tube([[side*.05,.27,.57],[side*.2,.32,.59],[side*.36,.25,.53]],.035,M.hair,head);
 const lid=ball(.085,M.skin,side*.19,.13,.57,1.3,.45,.4,head);lid.name="lid"+side;
}
/* Nep nhan tran va quanh mieng */
for(let i=0;i<3;i++)tube([[-.3,.38-i*.09,.52],[0,.42-i*.09,.58],[.3,.38-i*.09,.52]],.012,M.skinDark,head);
for(const side of[-1,1])tube([[side*.13,-.3,.56],[side*.25,-.43,.53],[side*.31,-.58,.46]],.014,M.skinDark,head);
/* Mieng nhap */
const mouth=new THREE.Group();mouth.position.set(0,-.43,.57);head.add(mouth);
const lips=ball(.13,new THREE.MeshStandardMaterial({color:0x9b5a4d,roughness:.65}),0,0,0,1.25,.32,.35,mouth);
const mouthHole=ball(.09,new THREE.MeshStandardMaterial({color:0x3a1712,roughness:.9}),0,-.01,.035,1.15,.18,.25,mouth);
/* Toc bac bui cao va toc mai */
ball(.58,M.hair,0,.22,-.08,.9,.82,.9,head);
ball(.54,M.skin,0,.02,.1,.84,1.02,.86,head); // lo mat truoc lop toc
ball(.25,M.hair,0,.72,-.08,1,.78,1,head);
const bunRing=mesh(new THREE.TorusGeometry(.2,.045,10,28),M.hair,0,.63,-.08,head);bunRing.rotation.x=Math.PI/2.4;
for(const side of[-1,1])for(let i=0;i<7;i++)tube([[side*(.38+i*.018),.38-i*.05,-.05],[side*(.52+i*.012),.05-i*.06,.05],[side*(.47+i*.01),-.42-i*.035,.12]],.018,M.hair,head);
/* Rau dai: nhieu soi thuon, lay dong nhe */
const beard=new THREE.Group();beard.position.set(0,-.5,.5);head.add(beard);
for(let i=0;i<55;i++){
 const a=(i/54-.5)*1.25,x=Math.sin(a)*.34,z=.08-Math.abs(Math.sin(a))*.1,len=1.05+Math.cos(a)*.55+((i*13)%17)/80;
 const strand=mesh(new THREE.ConeGeometry(.035,len,7),M.hair,x,-len/2,z,beard);
 strand.rotation.x=Math.PI;strand.rotation.z=Math.sin(a)*.16;strand.userData.phase=i*.37;strand.userData.len=len;
}
for(const side of[-1,1])tube([[side*.08,-.02,.08],[side*.24,-.16,.1],[side*.34,-.42,.05]],.045,M.hair,beard); // ria
/* Ban, sach, am tra, lu huong */
const table=new THREE.Group();table.position.set(0,.18,1.28);scene.add(table);
box(3.5,.18,1.25,M.wood,0,0,0,table);
for(const x of[-1.55,1.55])for(const z of[-.45,.45])box(.16,.42,.16,M.woodDark,x,-.28,z,table);
const book=new THREE.Group();book.position.set(-.25,.16,.02);book.rotation.y=-.04;table.add(book);
for(const side of[-1,1]){const page=box(.92,.055,.68,M.paper,side*.46,0,0,book);page.rotation.z=side*-.045;
 for(let r=0;r<6;r++)for(let c=0;c<3;c++){const line=box(.16,.012,.025,M.ink,side*.46+(c-1)*.22,.045,-.22+r*.09,book);if((r+c)%3===0)line.scale.x=.55}}
const pot=new THREE.Group();pot.position.set(1.18,.22,.05);table.add(pot);
ball(.3,M.clay,0,0,0,1.15,.82,1,pot);cyl(.16,.2,.1,M.clay,0,.24,0,pot);ball(.07,M.woodDark,0,.34,0,1,1,1,pot);
const spout=cyl(.045,.09,.42,M.clay,-.36,.08,.05,pot);spout.rotation.z=1.05;
const handle=mesh(new THREE.TorusGeometry(.2,.035,10,28,Math.PI),M.clay,.34,.05,0,pot);handle.rotation.z=-Math.PI/2;
cyl(.17,.12,.13,M.paper,.72,.15,.3,table);
const incense=new THREE.Group();incense.position.set(1.55,.14,.38);table.add(incense);
ball(.24,M.gold,0,0,0,1.15,.55,1,incense);cyl(.2,.24,.12,M.gold,0,.12,0,incense);ball(.08,M.gold,0,.25,0,1,.7,1,incense);
for(let i=0;i<5;i++){const coin=cyl(.11,.11,.025,M.gold,-1.25+(i%3)*.2,.12,.34+Math.floor(i/3)*.18,table,24);box(.07,.03,.07,M.woodDark,coin.position.x,.14,coin.position.z,table)}
/* Khoi nhang */
const smoke=[];const smokeMat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.28,depthWrite:false});
for(let i=0;i<16;i++){const s=ball(.05+i*.006,smokeMat,1.55,.65+i*.09,1.66,1,1.5,1,scene);s.castShadow=false;s.userData.i=i;smoke.push(s)}
/* Hat vang */
const dustGeo=new THREE.BufferGeometry();const dustPos=new Float32Array(180*3);
for(let i=0;i<180;i++){dustPos[i*3]=-3+Math.random()*6;dustPos[i*3+1]=Math.random()*4.4;dustPos[i*3+2]=-1+Math.random()*3}
dustGeo.setAttribute("position",new THREE.BufferAttribute(dustPos,3));
const dust=new THREE.Points(dustGeo,new THREE.PointsMaterial({color:0xffd98a,size:.035,transparent:true,opacity:.65}));scene.add(dust);
let speakingUntil=0,nodUntil=0,pointerX=0,pointerY=0;
addEventListener("pointermove",e=>{pointerX=(e.clientX/innerWidth-.5)*2;pointerY=(e.clientY/innerHeight-.5)*2});
document.getElementById("speak").onclick=()=>{speakingUntil=performance.now()+4200;document.getElementById("status").textContent="Thầy đang nói: Chào con thân mến, con cứ kể thầy nghe."};
document.getElementById("nod").onclick=()=>{nodUntil=performance.now()+1800;document.getElementById("status").textContent="Thầy gật đầu lắng nghe con."};
function resize(){const w=stage.clientWidth,h=Math.min(innerHeight*.68,620);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
addEventListener("resize",resize);resize();
const clock=new THREE.Clock();
function animate(){
 requestAnimationFrame(animate);const t=clock.getElapsedTime(),now=performance.now();
 body.position.y=Math.sin(t*1.15)*.018;body.rotation.z=Math.sin(t*.55)*.006;
 const nod=now<nodUntil?Math.sin((nodUntil-now)/1800*Math.PI*4)*.11:0;
 head.rotation.x=.035+Math.sin(t*.8)*.018+nod+pointerY*.035;
 head.rotation.y=Math.sin(t*.42)*.055+pointerX*.12;
 const blink=(t%4.6)>4.42?.12:1;eyes.forEach(e=>e.scale.y=.62*blink);
 const speaking=now<speakingUntil;
 const open=speaking?(.35+Math.abs(Math.sin(t*10.5))*.75):.18;
 mouthHole.scale.y=open;mouth.position.y=-.43-(speaking?Math.abs(Math.sin(t*10.5))*.018:0);
 beard.children.forEach((s,i)=>{if(s.userData.phase!==undefined)s.rotation.z=Math.sin(t*1.3+s.userData.phase)*.018+(s.position.x*.22)});
 smoke.forEach((s,i)=>{const p=((t*.16+i/16)%1);s.position.set(1.55+Math.sin(t*1.4+i)*.08*p,.62+p*1.45,1.66);s.material.opacity=.25*(1-p);const sc=.7+p*1.5;s.scale.set(sc,sc*1.5,sc)});
 dust.rotation.y=t*.018;camera.position.x=Math.sin(t*.25)*.08+pointerX*.08;camera.lookAt(0,1.55,0);
 renderer.render(scene,camera);
}
animate();
window.__teacher3dReady=true;
