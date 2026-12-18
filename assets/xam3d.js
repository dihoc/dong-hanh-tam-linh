/* Canh 3D ong xam that (WebGL tu viet, ~14KB, 0 phi, khong thu vien).
   Ong go van + chu Phuc, que xam vang dau do, den long, khoi huong, bui vang.
   May yeu/giam chuyen dong: dung yen mot khung dep. Khong WebGL: giu ban CSS cu. */
(function(){
"use strict";
var cv=document.getElementById("xamCanvas"); if(!cv) return;
var gl=cv.getContext("webgl",{alpha:true,antialias:true})||cv.getContext("experimental-webgl");
if(!gl) return;
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var wrap=document.getElementById("xamTubeWrap"), box=document.getElementById("xamBox");
document.body.classList.add("xam3d-on");

var VS="attribute vec3 p;attribute vec3 n;attribute vec2 uv;uniform mat4 mvp;uniform mat4 nm;varying vec3 N;varying vec3 W;varying vec2 V;void main(){V=uv;N=normalize((nm*vec4(n,0.)).xyz);vec4 w=nm*vec4(p,1.);W=w.xyz;gl_Position=mvp*vec4(p,1.);}";
var FS="precision mediump float;varying vec3 N;varying vec3 W;varying vec2 V;uniform vec3 col;uniform float emis;uniform sampler2D tex;uniform float useTex;void main(){vec3 base=useTex>.5?texture2D(tex,V).rgb:col;vec3 L=normalize(vec3(-.45,.75,.65));vec3 L2=normalize(vec3(.6,.25,.5));float d=max(dot(N,L),0.);float d2=max(dot(N,L2),0.);vec3 Vv=normalize(vec3(0.,.4,6.)-W);vec3 H=normalize(L+Vv);float sp=pow(max(dot(N,H),0.),42.)*.35;float rim=pow(1.-max(dot(N,Vv),0.),3.)*.28;vec3 c=base*(.34+.78*d)+base*d2*vec3(.45,.22,.10)+sp*vec3(1.,.88,.66)+rim*vec3(1.,.72,.38)+col*emis;gl_FragColor=vec4(c,1.);}";
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o;}
var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
var aP=gl.getAttribLocation(pr,"p"),aN=gl.getAttribLocation(pr,"n"),aU=gl.getAttribLocation(pr,"uv");
var uMVP=gl.getUniformLocation(pr,"mvp"),uNM=gl.getUniformLocation(pr,"nm"),uCol=gl.getUniformLocation(pr,"col"),uEm=gl.getUniformLocation(pr,"emis"),uTex=gl.getUniformLocation(pr,"tex"),uUse=gl.getUniformLocation(pr,"useTex");

/* mat4 nho gon */
function I(){return [1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];}
function mul(a,b){var o=new Array(16);for(var c=0;c<4;c++)for(var r=0;r<4;r++){var s=0;for(var k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s;}return o;}
function persp(f,asp,n,fa){var t=1/Math.tan(f/2),o=I();o[0]=t/asp;o[5]=t;o[10]=(fa+n)/(n-fa);o[11]=-1;o[14]=2*fa*n/(n-fa);o[15]=0;return o;}
function tr(x,y,z){var o=I();o[12]=x;o[13]=y;o[14]=z;return o;}
function rx(a){var o=I(),c=Math.cos(a),s=Math.sin(a);o[5]=c;o[6]=s;o[9]=-s;o[10]=c;return o;}
function ry(a){var o=I(),c=Math.cos(a),s=Math.sin(a);o[0]=c;o[2]=-s;o[8]=s;o[10]=c;return o;}
function rz(a){var o=I(),c=Math.cos(a),s=Math.sin(a);o[0]=c;o[1]=s;o[4]=-s;o[5]=c;return o;}
function sc(x,y,z){var o=I();o[0]=x;o[5]=y;o[10]=z;return o;}
function chain(){var o=I();for(var i=0;i<arguments.length;i++)o=mul(o,arguments[i]);return o;}

function mesh(pos,nor,uv,idx){function buf(d){var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);return b;}
 var ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);
 return {p:buf(pos),n:buf(nor),u:buf(uv),i:ib,c:idx.length};}
function lathe(prof,seg){var pos=[],nor=[],uv=[],idx=[];
 for(var j=0;j<prof.length;j++)for(var i=0;i<=seg;i++){var a=i/seg*Math.PI*2,r=prof[j][0],y=prof[j][1];
  var j0=Math.max(j-1,0),j1=Math.min(j+1,prof.length-1),dr=prof[j1][0]-prof[j0][0],dy=prof[j1][1]-prof[j0][1];
  var nl=Math.hypot(dy,dr)||1;pos.push(Math.sin(a)*r,y,Math.cos(a)*r);nor.push(Math.sin(a)*dy/nl,-dr/nl,Math.cos(a)*dy/nl);uv.push(i/seg,j/(prof.length-1));}
 for(var j2=0;j2<prof.length-1;j2++)for(var i2=0;i2<seg;i2++){var A=j2*(seg+1)+i2,B=A+seg+1;idx.push(A,B,A+1,B,B+1,A+1);}
 return mesh(pos,nor,uv,idx);}
function cyl(r,h,seg){return lathe([[0,-h/2],[r,-h/2],[r,h/2],[0,h/2]],seg||10);}
function sphere(r){var prof=[];for(var j=0;j<=12;j++){var t=j/12*Math.PI;prof.push([Math.max(Math.sin(t)*r,.001),Math.cos(t)*r]);}return lathe(prof,20);}
function torus(R,r){var pos=[],nor=[],uv=[],idx=[],S=36,T=12;
 for(var j=0;j<=T;j++)for(var i=0;i<=S;i++){var a=i/S*Math.PI*2,b=j/T*Math.PI*2;
  var x=(R+r*Math.cos(b))*Math.sin(a),y=r*Math.sin(b),z=(R+r*Math.cos(b))*Math.cos(a);
  pos.push(x,y,z);nor.push(Math.cos(b)*Math.sin(a),Math.sin(b),Math.cos(b)*Math.cos(a));uv.push(i/S,j/T);}
 for(var j2=0;j2<T;j2++)for(var i2=0;i2<S;i2++){var A=j2*(S+1)+i2,B=A+S+1;idx.push(A,B,A+1,B,B+1,A+1);}
 return mesh(pos,nor,uv,idx);}
function disc(r){return lathe([[0,0],[r,0]],36);}

/* Van go + medallion chu Phuc ve tren canvas, quan quanh ong */
function woodTexture(){var c=document.createElement("canvas");c.width=1024;c.height=512;var x=c.getContext("2d");
 var g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,"#8a5a33");g.addColorStop(.5,"#74471f");g.addColorStop(1,"#5b3413");
 x.fillStyle=g;x.fillRect(0,0,1024,512);
 for(var i=0;i<340;i++){var px=Math.random()*1024;x.strokeStyle="rgba("+(40+Math.random()*60|0)+","+(22+Math.random()*34|0)+",10,"+(.12+Math.random()*.3)+")";
  x.lineWidth=.6+Math.random()*2.2;x.beginPath();x.moveTo(px,0);
  x.bezierCurveTo(px+8-Math.random()*16,170,px+8-Math.random()*16,340,px+4-Math.random()*8,512);x.stroke();}
 for(var k=0;k<26;k++){x.strokeStyle="rgba(232,196,138,"+(.05+Math.random()*.1)+")";x.lineWidth=1+Math.random()*3;
  var q=Math.random()*1024;x.beginPath();x.moveTo(q,0);x.lineTo(q+6-Math.random()*12,512);x.stroke();}
 /* dai son do tren duoi + vien vang */
 x.fillStyle="#7c2415";x.fillRect(0,0,1024,44);x.fillRect(0,468,1024,44);
 x.fillStyle="#d9a94f";x.fillRect(0,44,1024,5);x.fillRect(0,463,1024,5);
 for(var d=0;d<32;d++){x.save();x.translate(d*32+16,22);x.rotate(Math.PI/4);x.fillStyle="#e8cf9f";x.fillRect(-6,-6,12,12);x.restore();
  x.save();x.translate(d*32+16,490);x.rotate(Math.PI/4);x.fillStyle="#e8cf9f";x.fillRect(-6,-6,12,12);x.restore();}
 /* medallion giua mat truoc (u=0.5) va mat sau */
 [512,0,1024].forEach(function(cx){x.beginPath();x.arc(cx,256,104,0,7);x.fillStyle="#8c2f22";x.fill();
  x.lineWidth=7;x.strokeStyle="#d9a94f";x.stroke();
  x.beginPath();x.arc(cx,256,88,0,7);x.lineWidth=2;x.strokeStyle="rgba(232,207,159,.8)";x.stroke();
  x.fillStyle="#f7e8c9";x.font="118px Georgia,serif";x.textAlign="center";x.textBaseline="middle";x.fillText("福",cx,262);});
 var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.generateMipmap(gl.TEXTURE_2D);return t;}
var wood=woodTexture();

var tube=lathe([[0,-1.02],[.52,-1.02],[.60,-.94],[.63,-.55],[.63,.62],[.66,.78],[.60,.86],[.50,.86],[.50,.70]],48);
var rim=torus(.585,.075), baseRing=torus(.56,.06);
var stickM=cyl(.028,1.5,8), tipM=cyl(.031,.22,8);
var lantern=sphere(.30), capM=cyl(.13,.10,14), tableM=cyl(1.55,.14,40), shadowM=disc(1.05);
var sticks=[];var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}
for(var i=0;i<46;i++){var a=rnd()*Math.PI*2,r=Math.sqrt(rnd())*.40;
 sticks.push({x:Math.sin(a)*r,z:Math.cos(a)*r,h:.55+rnd()*.62,tx:(rnd()-.5)*.30,tz:(rnd()-.5)*.30,ph:rnd()*6.28});}
var dust=[];for(var j=0;j<90;j++)dust.push({x:(rnd()-.5)*4.6,y:rnd()*3.4-1.2,z:(rnd()-.5)*2.4,s:.5+rnd(),ph:rnd()*6.28});
var smoke=[];for(var k=0;k<26;k++)smoke.push({ph:rnd(),x:(rnd()-.5)*.5});

function draw(m,model,col,emis,useTex){gl.bindBuffer(gl.ARRAY_BUFFER,m.p);gl.enableVertexAttribArray(aP);gl.vertexAttribPointer(aP,3,gl.FLOAT,false,0,0);
 gl.bindBuffer(gl.ARRAY_BUFFER,m.n);gl.enableVertexAttribArray(aN);gl.vertexAttribPointer(aN,3,gl.FLOAT,false,0,0);
 gl.bindBuffer(gl.ARRAY_BUFFER,m.u);gl.enableVertexAttribArray(aU);gl.vertexAttribPointer(aU,2,gl.FLOAT,false,0,0);
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.i);
 gl.uniformMatrix4fv(uNM,false,model);gl.uniformMatrix4fv(uMVP,false,mul(viewProj,model));
 gl.uniform3fv(uCol,col);gl.uniform1f(uEm,emis||0);gl.uniform1f(uUse,useTex?1:0);
 if(useTex){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,wood);gl.uniform1i(uTex,0);}
 gl.drawElements(gl.TRIANGLES,m.c,gl.UNSIGNED_SHORT,0);}

var viewProj=I(), tiltX=0,tiltY=0,tX=0,tY=0, shakeT=0, fallT=-1, visible=true, last=0;
if(box&&!reduced){box.addEventListener("pointermove",function(e){var r=box.getBoundingClientRect();
 tY=((e.clientX-r.left)/r.width-.5)*.55;tX=((e.clientY-r.top)/r.height-.5)*-.30;});
 box.addEventListener("pointerleave",function(){tX=0;tY=0;});}
if(wrap&&window.MutationObserver){new MutationObserver(function(){
 if(wrap.classList.contains("shaking"))shakeT=1;}).observe(wrap,{attributes:true,attributeFilter:["class"]});}
var fallEl=document.getElementById("xamFall");
if(fallEl&&window.MutationObserver){new MutationObserver(function(){
 if(fallEl.classList.contains("drop")&&fallT<0)fallT=0;}).observe(fallEl,{attributes:true,attributeFilter:["class"]});}
if(window.IntersectionObserver)new IntersectionObserver(function(en){visible=en[0].isIntersecting;}).observe(cv);
document.addEventListener("visibilitychange",function(){visible=!document.hidden;});

function resize(){var r=cv.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2);
 cv.width=Math.max(2,r.width*d);cv.height=Math.max(2,r.height*d);gl.viewport(0,0,cv.width,cv.height);}
window.addEventListener("resize",resize);

function frame(now){requestAnimationFrame(frame);
 if(!visible&&!reduced)return;
 var t=now/1000; if(reduced)t=2.4;
 tiltX+=(tX-tiltX)*.06;tiltY+=(tY-tiltY)*.06;
 if(shakeT>0&&wrap&&!wrap.classList.contains("shaking"))shakeT=Math.max(0,shakeT-.03);
 if(fallT>=0&&fallT<1)fallT=Math.min(1,fallT+.016);
 var asp=cv.width/cv.height;
 viewProj=mul(persp(.62,asp,.1,30),tr(0,-.18,-6.4));
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
 var sway=reduced?0:Math.sin(t*.55)*.16, bob=reduced?0:Math.sin(t*.9)*.045;
 var sh=shakeT>0?Math.sin(t*46)*.14*shakeT:0, shY=shakeT>0?Math.abs(Math.sin(t*38))*.10*shakeT:0;
 var root=chain(tr(0,-.32+bob+shY,0),rx(tiltX+.06),ry(sway+tiltY+sh),rz(sh*.7));
 /* ban tho + bong */
 draw(tableM,chain(tr(0,-1.52,0),sc(1,1,.72)),[.23,.14,.08],0);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
 draw(shadowM,chain(tr(0,-1.44,.1),rx(-Math.PI/2),sc(1,.62,1)),[.05,.03,.02],0);
 gl.depthMask(true);gl.disable(gl.BLEND);
 /* den long hai ben */
 [-1,1].forEach(function(s){var lx=s*1.62,ly=.55+(reduced?0:Math.sin(t*1.1+s)*.05);
  draw(capM,chain(root,tr(lx,ly+.36,-.55)),[.30,.18,.09],0);
  draw(lantern,chain(root,tr(lx,ly,-.55),sc(1,1.18,1)),[.72,.20,.11],.55);
  draw(capM,chain(root,tr(lx,ly-.36,-.55)),[.30,.18,.09],0);});
 /* que xam */
 sticks.forEach(function(s){var wob=shakeT>0?Math.sin(t*40+s.ph)*.16*shakeT:(reduced?0:Math.sin(t*1.3+s.ph)*.012);
  var m=chain(root,tr(s.x,.62+s.h/2,s.z),rx(s.tx+wob),rz(s.tz+wob),sc(1,s.h/1.5,1));
  draw(stickM,m,[.85,.66,.36],0);
  draw(tipM,chain(root,tr(s.x+Math.sin(s.tz)*-.0,.62+s.h+.02,s.z),rx(s.tx+wob),rz(s.tz+wob)),[.62,.16,.10],.06);});
 /* ong */
 draw(tube,root,[1,1,1],0,true);
 draw(rim,chain(root,tr(0,.84,0),rx(Math.PI/2)),[.34,.20,.10],0);
 draw(baseRing,chain(root,tr(0,-.96,0),rx(Math.PI/2)),[.42,.25,.12],0);
 /* que roi */
 if(fallT>=0){var e=fallT,yy=1.55-e*2.35,xx=.55+e*.95,rot=.3+e*1.15;
  draw(stickM,chain(tr(xx,yy,.55),rz(rot),rx(.25),sc(1.25,1.25,1.25)),[.92,.74,.42],.08);
  draw(tipM,chain(tr(xx-Math.sin(rot)*.86,yy+Math.cos(rot)*.86,.55),rz(rot)),[.68,.18,.11],.1);}
 /* bui vang + khoi huong: diem sang mem */
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);gl.depthMask(false);
 dust.forEach(function(d){var y=d.y+((t*.07*d.s+d.ph)%1)*.5;
  draw(shadowM,chain(tr(d.x+Math.sin(t*.6+d.ph)*.08,y,d.z),sc(.018,.018,1)),[.55,.40,.16],1.4);});
 smoke.forEach(function(s){var p=(t*.09+s.ph)%1;
  draw(shadowM,chain(tr(s.x+Math.sin(p*7+s.ph*9)*.22*p,1.15+p*1.7,-.25),sc(.10+p*.30,.10+p*.30,1)),[.10,.09,.08],.5);});
 gl.depthMask(true);gl.disable(gl.BLEND);
 if(reduced){/* mot khung dep dung yen */ }
}
resize();requestAnimationFrame(frame);
setTimeout(resize,350);
})();
