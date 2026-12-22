/*pagespeedTrietDe1358: ma trang chu tach khoi index.html, tai song song + nho dem, thu tu chay giu nguyen*/

"use strict";
const API="https://api.lll.vn";
const $=id=>document.getElementById(id);
const log=$("log"),input=$("input");
let history=[],sound=localStorage.getItem("dhtl_sound")!=="0",token=localStorage.getItem("dhtl_session")||"",busy=false,turns=0;

const videos={greeting:$("vGreeting"),listening:$("vListening"),thinking:$("vThinking"),casting:$("vCasting"),answer:$("vAnswer"),comfort:$("vComfort"),ending:$("vEnding")};
function mediaUrl(key){
  const b64=(window.TEACHER_MEDIA||{})[key];if(!b64)return "";
  const bin=atob(b64),bytes=new Uint8Array(bin.length);
  for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
  return URL.createObjectURL(new Blob([bytes],{type:"video/mp4"}));
}
/* QT72ob: greeting video (553KB) loads lazily after the page is shown
   (poster image is inline and paints first), on idle or first
   interaction. Weak network / data saver: keep the static poster. */
function weakNet(){const c=navigator.connection;return !!(c&&(c.saveData||/(^|-)2g$/.test(c.effectiveType||"")));}
const reduceMotion=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
const mediaLoaded={},mediaLoading={},mediaQueue=[];
let mediaBusy=false;
/* Tai tuan tu theo uu tien trang thai dang can: 3 video cung luc (~1,7MB)
   tranh bang thong voi tieng noi; trang thai hien tai nhay len dau hang. */
function loadMedia(k){
  if(!document.querySelector(".stage"))return;
  if(mediaLoaded[k]||mediaLoading[k]||weakNet()||reduceMotion)return;
  if(state===k)mediaQueue.unshift(k);else if(!mediaQueue.includes(k))mediaQueue.push(k);
  pumpMedia();
}
function pumpMedia(){
  if(mediaBusy||!mediaQueue.length)return;
  const k=mediaQueue.shift();
  if(mediaLoaded[k]||mediaLoading[k]){pumpMedia();return;}
  mediaBusy=true;mediaLoading[k]=true;
  const sc=document.createElement("script");
  sc.src="assets/teacher/media-"+k+".js?v=20261221videoThay1629";
  sc.onload=()=>{mediaBusy=false;mediaLoaded[k]=true;videos[k].src=mediaUrl(k+".mp4");
    if(state===k)applyState(k);pumpMedia();};
  sc.onerror=()=>{mediaBusy=false;mediaLoading[k]=false;
    if(state===k)showStill(stillFor[k]||"front");pumpMedia();};
  document.head.appendChild(sc);
}
function loadGreeting(){loadMedia("greeting");}
function scheduleGreeting(){
  if("requestIdleCallback" in window)requestIdleCallback(loadGreeting,{timeout:3000});
  else setTimeout(loadGreeting,1200);
}
if(document.readyState==="complete")scheduleGreeting();
else window.addEventListener("load",scheduleGreeting,{once:true});
["pointerdown","keydown","focusin"].forEach(ev=>document.addEventListener(ev,loadGreeting,{once:true,passive:true}));
let lazyLoaded=false;
function loadLazyMedia(){
  if(lazyLoaded||weakNet())return;lazyLoaded=true;
  for(const k of ["listening","thinking","answer","comfort","ending"])loadMedia(k);
}
["focus","pointerdown","keydown"].forEach(ev=>input.addEventListener(ev,loadLazyMedia,{once:true}));
document.querySelectorAll("#chips button").forEach(b=>b.addEventListener("pointerdown",loadLazyMedia,{once:true}));
/* Bo anh chuan 4 goc (thay gui 15:46): chinh dien poster + ba phan tu +
   nghieng + toan canh dinh. Anh goc tai luoi luc ranh; man cho luan phien
   chuyen canh mem, moi trang thai mot goc anh khop khi video chua san sang
   hoac mang yeu. Khong chan vong noi. */
const stillEls={front:$("poster"),threeQuarter:$("stillThreeQuarter"),side:$("stillSide"),wide:$("stillWide")};
const stillFor={greeting:"front",listening:"threeQuarter",thinking:"side",casting:"side",answer:"front",comfort:"threeQuarter",ending:"wide"};
let stillsReady=false,stillsLoading=false,slideIdx=0,slideTimer=null;
const slideOrder=["front","threeQuarter","side","wide"];
function showStill(key){
  for(const k of Object.keys(stillEls))stillEls[k].classList.toggle("on",k===key);
}
function loadStills(){
  if(!document.querySelector(".stage"))return;
  if(stillsReady||stillsLoading||weakNet())return;stillsLoading=true;
  const sc=document.createElement("script");
  sc.src="assets/teacher/stills.js?v=20261218c";
  sc.onload=()=>{stillsReady=true;const d=window.TEACHER_STILLS||{};
    stillEls.threeQuarter.src=d.threeQuarter||"";stillEls.side.src=d.side||"";stillEls.wide.src=d.wide||"";
    startSlideshow();};
  sc.onerror=()=>{stillsLoading=false;};
  document.head.appendChild(sc);
}
function videoShowing(){return Object.values(videos).some(v=>v.classList.contains("on"));}
function startSlideshow(){
  if(slideTimer||!stillsReady)return;
  slideTimer=setInterval(()=>{
    if(reduceMotion||state!=="greeting"||videoShowing()||document.hidden)return;
    slideIdx=(slideIdx+1)%slideOrder.length;showStill(slideOrder[slideIdx]);
  },7000);
}
if("requestIdleCallback" in window)requestIdleCallback(loadStills,{timeout:4000});
else setTimeout(loadStills,1800);
let state="",stateSince=0,pendingState=null,pendingTimer=null;
/* Chuyen canh doi that (thay gop y 16:42): crossfade 1,05s chong hai lop,
   chi doi trang thai o diem yen (ranh gioi nhip ~2,4s) sau khi giu toi thieu
   2,6s, khong cat giua cu dong, khong nhay lien tuc. Chen loi/khung hoang
   duoc uu tien hon (giu toi thieu 0,7s) nhung van mem. Video ra tiep tuc
   chay suot crossfade roi moi dung; toc do phat tu nhien 1x; lap mem o
   cuoi doan bang giam sang nhe truoc diem noi. */
const URGENT={listening:700,thinking:800,casting:800,answer:800,comfort:700,ending:700};
function applyState(s){
  state=s;stateSince=Date.now();loadMedia(s);
  for(const k of Object.keys(videos)){
    const v=videos[k],on=k===s;
    v.playbackRate=1;
    if(on&&reduceMotion){v.classList.remove("on");showStill(stillFor[s]||"front");}
    else if(on&&v.readyState>=2){v.classList.add("on");showStill("__none__");v.play().catch(()=>{});}
    else if(on){showStill(stillFor[s]||"front");
      v.addEventListener("canplay",()=>{if(state===k){v.classList.add("on");showStill("__none__");v.play().catch(()=>{});}},{once:true});
      v.addEventListener("error",()=>{if(state===k)showStill(stillFor[k]||"front");v.classList.remove("on");},{once:true});}
    else if(v.classList.contains("on")){v.classList.remove("on");
      setTimeout(()=>{if(state!==k)v.pause();},1150);}
  }
}
function setState(s){
  if(s===state){pendingState=null;if(pendingTimer){clearTimeout(pendingTimer);pendingTimer=null;}loadMedia(s);return;}
  pendingState=s;loadMedia(s);
  if(pendingTimer)return;
  const tick=()=>{
    pendingTimer=null;
    if(!pendingState||pendingState===state)return;
    const held=Date.now()-stateSince,minHold=URGENT[pendingState]||2600;
    const phase=held%2400,calm=phase<450||held>=5200;
    if(held>=minHold&&(calm||URGENT[pendingState])){
      const next=pendingState;pendingState=null;applyState(next);return;
    }
    pendingTimer=setTimeout(tick,Math.min(450,Math.max(80,minHold-held)));
  };
  tick();
}
for(const v of Object.values(videos)){
  v.addEventListener("timeupdate",()=>{
    if(!v.duration||!v.classList.contains("on"))return;
    const left=v.duration-v.currentTime;
    v.style.opacity=left<0.55?"0.72":"";
  });
}
setState("greeting");
/* Khung thay cuon khoi man hinh hoac tab an: dung video tiet kiem pin,
   quay lai thi chay tiep dung trang thai dang hien. */
let stageVisible=true;
function syncVideoPlayback(){
  const v=videos[state];if(!v)return;
  if(document.hidden||!stageVisible){if(!v.paused)v.pause();}
  else if(v.classList.contains("on")&&v.paused)v.play().catch(()=>{});
}
document.addEventListener("visibilitychange",syncVideoPlayback);
if("IntersectionObserver" in window){
  new IntersectionObserver(es=>{stageVisible=es[0].isIntersecting;syncVideoPlayback();},
    {threshold:0.15}).observe(document.querySelector(".stage")||document.body);
}

function addMsg(role,text,old){
  const d=document.createElement("div");
  d.className="msg "+(role==="user"?"user":"teacher")+(old?" old":"");
  d.textContent=text;log.appendChild(d);log.scrollTop=log.scrollHeight;return d;
}
let teacherAudio=null,lastSpoken="",audioUnlocked=false,speaking=false,playSettle=null,chunkCache=new Map();
function unlockAudio(){
  /* iPhone: chi mot phan tu tieng duy nhat, mo khoa ngay trong cu bam roi
     dung lai cho moi doan. Tao Audio moi sau khi cho mang bi iOS chan phat
     (thay bao 20:17 khong giao tiep duoc) -> thay nghe ma khong noi. */
  if(!teacherAudio){try{teacherAudio=new Audio();teacherAudio.preload="auto";}catch(e){}}
  if(audioUnlocked||!teacherAudio)return;audioUnlocked=true;
  try{
    teacherAudio.src="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
    const p=teacherAudio.play();if(p&&p.catch)p.catch(()=>{audioUnlocked=false;});
  }catch(e){audioUnlocked=false;}
}
function browserSpeak(text,finish){
  if(!("speechSynthesis" in window)){finish(false);return;}
  /* Giong nam 20:50: chi dung giong trinh duyet khi chac chan la nam
     (Nam/NamMinh). iPhone mac dinh Linh la nu -> khong dung, tha hien nut
     Nghe thay noi con hon thay doi giong nu. */
  const vi=speechSynthesis.getVoices().find(v=>/^vi/i.test(v.lang)&&/nam|minh/i.test(v.name)&&!/hoai|linh|nu/i.test(v.name));
  if(!vi){finish(false);return;}
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);u.voice=vi;u.lang=vi.lang||"vi-VN";u.rate=.9;u.pitch=.85;
  let called=false;const once=ok=>{if(!called){called=true;finish(ok);}};
  u.onend=()=>once(true);u.onerror=()=>once(false);
  speechSynthesis.speak(u);
  setTimeout(()=>{try{speechSynthesis.cancel();}catch(e){}once(true);},Math.min(60000,8000+text.length*220));
}
/* QT72ob: speak in short chunks. First chunk is small so the voice
   starts fast; later chunks download in parallel (max 3 at a time)
   while earlier ones play, instead of waiting for the whole reply. */
let speakGen=0;
function splitChunks(text){
  const parts=String(text).replace(/\s+/g," ").trim()
    .match(/[^.!?…\n]+[.!?…]*/g)||[];
  const chunks=[];let cur="";
  const limit=()=>chunks.length===0?45:170;
  for(let part of parts){
    part=part.trim();if(!part)continue;
    while(part.length>limit()){
      let cut=part.lastIndexOf(",",limit());
      if(cut<40)cut=part.lastIndexOf(" ",limit());
      if(cut<40)break;
      const head=part.slice(0,cut+1).trim();
      if(cur){chunks.push(cur);cur="";}
      chunks.push(head);part=part.slice(cut+1).trim();
    }
    if(!part)continue;
    if(cur&&(cur.length+1+part.length)>limit()){chunks.push(cur);cur=part;}
    else cur=cur?cur+" "+part:part;
  }
  if(cur)chunks.push(cur);
  return chunks.length?chunks:[String(text)];
}
async function fetchChunk(chunk,retried){
  if(chunkCache.has(chunk))return chunkCache.get(chunk);
  const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),20000);
  try{
    const r=await fetch(API+"/agent/speak",{method:"POST",signal:ctrl.signal,
      headers:{"Content-Type":"application/json"},body:JSON.stringify({text:chunk})});
    if(!r.ok)throw new Error("speak "+r.status);
    const blob=await r.blob();
    if(!blob.size)throw new Error("empty audio");
    if(chunkCache.size>40)chunkCache.clear(); chunkCache.set(chunk,blob);
    return blob;
  }catch(e){
    /* Dut ket noi 20:50: mang chap chon thi thu lai mot lan, khong de
       thay im lang giua chung. */
    if(!retried)return fetchChunk(chunk,true);
    throw e;
  }finally{clearTimeout(timer);}
}
function playBlob(blob,gen){
  return new Promise((resolve,reject)=>{
    if(gen!==speakGen){resolve();return;}
    if(!teacherAudio)teacherAudio=new Audio();
    try{teacherAudio.pause();}catch(e){}
    const url=URL.createObjectURL(blob);
    teacherAudio.src=url;
    let settled=false,lastT=-1,lastProgress=Date.now(),retried=false;
    const stall=setInterval(()=>{
      if(settled)return;
      const t=teacherAudio.currentTime||0;
      if(t>lastT+0.05){lastT=t;lastProgress=Date.now();return;}
      /* iOS doi khi dung tieng giua chung ma khong bao loi: thu phat lai
         mot lan, van ket thi qua doan de vong nghe mo lai, khong im 60s. */
      if(Date.now()-lastProgress>3500){
        if(!retried&&!teacherAudio.ended){retried=true;lastProgress=Date.now();
          const p=teacherAudio.play();if(p&&p.catch)p.catch(()=>done(resolve)());}
        else done(resolve)();
      }
    },500);
    const done=fn=>v=>{if(settled)return;settled=true;clearInterval(stall);
      try{URL.revokeObjectURL(url);}catch(e){}fn(v);};
    playSettle=()=>done(resolve)(); teacherAudio.onended=done(resolve);
    teacherAudio.onerror=done(()=>reject(new Error("audio error")));
    setTimeout(done(resolve),45000); /* tran cung, watchdog tien do xu ly truoc */
    const p=teacherAudio.play();
    if(p&&p.catch)p.catch(done(reject));
  });
}
async function speak(text,done){
  let finished=false;
  let finish=()=>{if(!finished){finished=true;speaking=false;if(done)done();}};
  lastSpoken=text;
  const gen=++speakGen; speaking=true;
  if(!sound){finish();return;}
  $("replayBtn").style.display="none";
  if("speechSynthesis" in window)speechSynthesis.cancel();
  const chunks=splitChunks(text);
  // Start downloads in parallel (concurrency 3), play in order.
  const jobs=[];let next=0;
  const launch=()=>{
    while(next<chunks.length&&jobs.filter(j=>j&&j.pending).length<2){
      const i=next++;
      const job={pending:true};
      job.promise=fetchChunk(chunks[i])
        .then(b=>{job.pending=false;launch();return b;},
              e=>{job.pending=false;launch();throw e;});
      job.promise.catch(()=>{});
      jobs[i]=job;
    }
  };
  launch();
  let spokeAny=false;
  for(let i=0;i<chunks.length;i++){
    if(gen!==speakGen){finish();return;}
    try{
      const blob=await jobs[i].promise;
      if(gen!==speakGen){finish();return;}
      if(!spokeAny)setState("answer");
      await playBlob(blob,gen);
      spokeAny=true;
      $("voiceNote").textContent="";
    }catch(e){
      if(gen!==speakGen){finish();return;}
      if(!spokeAny){
        /* Han muc tieng buoi toi chup tat: cho 2,5s thu lai mot lan nua
           truoc khi hien nut nghe lai, khong dut giua chung. */
        try{
          await new Promise(r=>setTimeout(r,2500));
          if(gen!==speakGen){finish();return;}
          const blob2=await fetchChunk(chunks[i]);
          setState("answer");await playBlob(blob2,gen);spokeAny=true;
          $("voiceNote").textContent="";continue;
        }catch(e2){
          if(gen!==speakGen){finish();return;}
          browserSpeak(text,ok=>{if(!ok)showReplay();finish();});
          return;
        }
      }
      const ok=await new Promise(res=>browserSpeak(chunks[i],res));
      if(!ok){showReplay();finish();return;}
    }
  }
  finish();
}
function showReplay(){
  $("voiceNote").textContent="Thầy chưa phát được tiếng trên máy của con. Con bấm nút Nghe thầy nói nhé.";
  $("replayBtn").style.display="block";
}
$("replayBtn").onclick=()=>{unlockAudio();if(!lastSpoken)return;const wasTalk=talkOn;if(wasTalk){listening=false;releaseMic();}speak(lastSpoken,()=>{if(wasTalk&&talkOn)listen();});};
if("speechSynthesis" in window)speechSynthesis.getVoices();
window.toggleSound=()=>{
  sound=!sound;
  localStorage.setItem("dhtl_sound",sound?"1":"0");
  if(!sound){if(talkOn)stopTalk();speakGen++;if(playSettle)playSettle();if(teacherAudio){try{teacherAudio.pause();}catch(e){}}if("speechSynthesis" in window)speechSynthesis.cancel();}
  if(sound)$("voiceNote").textContent="";
};

const CRISIS=["tự tử","tự sát","tự vẫn","giết mình","muốn chết","không muốn sống","nhảy lầu","nhảy cầu","treo cổ","uống thuốc độc","rạch tay","cắt tay","tự hại","muốn biến mất","kết thúc cuộc đời","chán sống"];
function isCrisis(t){const raw=t.toLowerCase();
  if(["tự tử","tự sát","làm hại mình","tự hại mình"].some(w=>raw.includes(w)))return true;
  const s=raw.replace(/từ từ/gi,"dan dan").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");
  if(/(^|\s)(muon|dinh|sap)\s+tu\s+tu(\s|$|[.,!?])/.test(s)||s.trim()==="tu tu")return true;
  return ["tu sat","lam hai minh","muon chet","khong muon song","khong thiet song","ket lieu","treo co","nhay lau","nhay cau","uong thuoc doc","rach tay","tu hai","muon bien mat","ket thuc cuoc doi","chan song","giet minh"].some(w=>s.includes(w));}
function cleanHist1624(a){/*kiemKhach1624: loc lich su sai kieu + go cau khung hoang da luu cu*/
 if(!Array.isArray(a))return[];
 return a.filter(m=>m&&typeof m.text==="string"&&m.text.trim()&&(m.role==="user"||m.role==="model")&&!isCrisis(m.text))
  .map(m=>({role:m.role,text:m.text.slice(0,4000)}));}
let crisisHidden1624=[],crisisXamOpen1624=false;
function showCrisis1624(){/*kiemKhach1624: hop 115 truoc goi y, an ket qua/goi y cu, lich su sach*/
 history=cleanHist1624(history);saveGuest();
 crisisXamOpen1624=document.body.classList.contains("xamOpen");
 document.body.classList.remove("xamOpen");
 crisisHidden1624=[];
 document.querySelectorAll("#chips,#xamResult,.fuSugg,.fuBtn,.fuText,.fuLoginBox").forEach(el=>{
  if(el.style.display!=="none"){crisisHidden1624.push([el,el.style.display,el.hidden]);el.style.display="none";el.hidden=true;}});
 const c=$("crisis");c.style.display="block";c.scrollIntoView({behavior:"smooth",block:"center"});setState("comfort");}
function hideCrisis1624(){/*kiemKhach1624: da on hon thi khoi phuc dung phan da an*/
 $("crisis").style.display="none";
 crisisHidden1624.forEach(([el,d,h])=>{el.style.display=d;el.hidden=h;});crisisHidden1624=[];
 if(crisisXamOpen1624)document.body.classList.add("xamOpen");crisisXamOpen1624=false;}
$("crisisOk").onclick=()=>{hideCrisis1624();setState("comfort");setTimeout(()=>{if(state==="comfort"&&$("crisis").style.display==="none")setState("greeting");},8000);};

const FALLBACK=[
 "Thầy nghe con đây. Điều gì đang làm lòng con nặng nhất lúc này?",
 "Con kể thêm cho thầy nghe, chuyện này bắt đầu từ khi nào?",
 "Trong chuyện này, điều con sợ nhất là gì?",
 "Hôm nay con chỉ cần làm một việc nhỏ thôi: thở chậm, uống một ly nước, rồi kể thầy nghe tiếp nhé."
];
let fbIdx=0;

let fillerBlob=null,fillerPromise=null;
/*banTho3D2017-raDu: bo tai tieng dem luc ranh, Hoi thay chi nhan tin*/
function prefetchFiller(){
  if(!fillerPromise)fillerPromise=fetchChunk("Ừ, thầy nghe con đây.").then(b=>{fillerBlob=b;return b;}).catch(()=>null);
  return fillerPromise;
}
async function ask(text,isRetry,voice,autoRetried,fu){
  loadLazyMedia();
  if(busy)return false;busy=true;if(!isRetry)turns++;
  if(!isRetry)addMsg("user",text);/*kiemKhach1624: chua push/luu truoc khi kiem khung hoang*/
  if(isCrisis(text)){/*kiemKhach1624: khung hoang khong luu, khong gui vong luan thuong*/
    showCrisis1624();
    const reply="Thầy ở đây với con. Xin con gọi 115 ngay, hoặc gọi một người thân tới bên con lúc này nhé.";
    addMsg("model",reply);
    if(voice)stopTalk("Thầy dừng nghe ở đây để con gọi 115 hoặc người thân ngay nhé.");
    speak(reply);
    busy=false;return;
  }
  if(!isRetry){history.push({role:"user",text});saveGuest();}/*kiemKhach1624*/
  setState(/(xem|gieo|quẻ|hai số)/i.test(text)&&/\d+\D+\d+/.test(text)?"casting":"thinking");
  $("send").disabled=true;
  const wait=addMsg("model","");
  wait.innerHTML="Thầy đang lắng nghe, con chờ thầy một chút <span class=\"typing\"><i></i><i></i><i></i></span>";
  let reply="",fillerPlay=null,replyQue=null;
  /* Sesame rhythm: if thinking takes >900ms, a short natural
     acknowledgement (prefetched, cached) fills the silence while the
     real reply is still being composed in parallel. */
  const fillerTimer=(voice&&talkOn)?setTimeout(()=>{
    if(!reply&&talkOn&&fillerBlob&&sound){setState("answer");fillerPlay=playBlob(fillerBlob,speakGen).catch(()=>{});}
  },900):null;
  try{
    const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),fu?35000:20000);
    const headers={"Content-Type":"application/json"};
    const tk=token||localStorage.getItem("dhtl_session")||"";
    if(tk)headers.Authorization="Bearer "+tk;
    const r=await fetch(API+"/agent",{method:"POST",headers,signal:ctrl.signal,
      body:JSON.stringify({history:cleanHist1624(history).slice(voice?-8:-20),voice:!!voice,/*kiemKhach1624*/
        ...(fu?{followupRef:fu.ref,queNums:fu.queNums}:{}),
        birth:(()=>{try{return JSON.parse(localStorage.getItem("dhtl_birth")||"null")}catch(e){return null}})()})});
    const d=await r.json().catch(()=>({}));clearTimeout(timer);/*kiemCheo1503*/
    if(r.ok&&d.ok&&d.text){reply=d.text;replyQue=d.que||null;
      if(fu&&typeof d.balance==="number"){fu.balance=d.balance;fu.charged=d.charged;
        try{const a=JSON.parse(localStorage.getItem("dhtl_account")||"null")||{};a.points=d.balance;localStorage.setItem("dhtl_account",JSON.stringify(a));}catch(e){}}}
    else if(fu&&(d.error==="insufficient"||d.error==="auth_required")){
      wait.remove();$("send").disabled=false;busy=false;
      if(history.length&&history[history.length-1].role==="user")history.pop();
      const m=addMsg("model","");
      m.innerHTML=d.error==="insufficient"
        ?"Con còn "+(typeof d.balance==="number"?d.balance:0)+" điểm, chưa đủ 10 điểm cho lượt hỏi thêm này. Con vào mục Điểm xem số dư và nhận điểm miễn phí rồi hỏi thầy tiếp nhé. <a href=\"diem.html\">Vào mục Điểm</a>"
        :"Con đăng nhập giúp thầy nhé, khách mới được tặng 30 điểm để hỏi thêm, hỏi được 3 lượt. <a href=\"tai-khoan.html\">Đăng nhập / Đăng ký</a>";
      if(fu.card){const fb=fu.card.querySelector(".fuBtn");if(fb)fb.disabled=false;fu.card.scrollIntoView({behavior:"smooth",block:"center"});}
      return;
    }
  }catch(e){}
  if(fillerTimer)clearTimeout(fillerTimer);
  wait.remove();$("send").disabled=false;
  if(!reply){
    if(voice&&talkOn&&!autoRetried){
      setTalkStatus("Thầy nghe con rồi, thầy nghĩ lại một chút…");
      busy=false;
      setTimeout(()=>{if(talkOn)ask(text,true,voice,true);},600);
      return;
    }
    if(fu&&!autoRetried){busy=false;
      if(fu.card){const m=fu.card.querySelector(".fuMsg");if(m)m.textContent="Thầy đang trả lời, con chờ thầy một chút nhé.";}
      setTimeout(()=>ask(text,true,voice,true,fu),800);return;}
    setState("greeting");
    if(fu&&fu.card){const fb=fu.card.querySelector(".fuBtn");if(fb)fb.disabled=false;
      fu.card.querySelectorAll(".fuSugg").forEach(b=>b.disabled=false);
      const m=fu.card.querySelector(".fuMsg");
      if(m)m.textContent="Thầy đang bận xem cho nhiều người, thầy chưa trả lời được. Con bấm nút hỏi thêm để thử lại nhé, lượt này chưa trừ thêm điểm.";
      fu.card.scrollIntoView({behavior:"smooth",block:"center"});busy=false;return;}
    const err=addMsg("model","Thầy đang bận xem cho nhiều người, thầy chưa nghe được lời con. Con bấm thử lại nhé.");
    const btn=document.createElement("button");btn.className="retry";btn.type="button";btn.textContent="Thử lại";
    btn.onclick=()=>{err.remove();ask(text,true,voice,false,fu);};
    err.appendChild(btn);
    if(voice)talkFail("Thầy đang bận xem cho nhiều người, thầy chưa trả lời được.");
    busy=false;return;
  }
  if(!voice)setState("answer");
  const replyEl=addMsg("model",reply);history.push({role:"model",text:reply});saveGuest();
  if(fu&&fu.card)fu.card.remove();
  if(replyQue){const qd=addMsg("model","");qd.innerHTML=queFigure(replyQue);
    const ns=(text.match(/\d+/g)||[]).slice(0,2);
    addFollowupCard(ns.length===2?ns:null,null);}
  else if(fu){addFollowupCard(fu.queNums,fu);
    requestAnimationFrame(()=>replyEl.scrollIntoView({behavior:"smooth",block:"start"}));
    setTimeout(()=>replyEl.scrollIntoView({behavior:"smooth",block:"start"}),450);}
  if(voice&&talkOn)setTalkStatus("Thầy đang trả lời con…");
  busy=false;
  if(voice&&!talkOn){/* khách đã dừng: không phát tiếng nữa */}
  else{
    const go=()=>speak(reply,()=>{if(voice&&talkOn){const g=talkGen;setTimeout(()=>{if(g===talkGen)listen();},120);}});
    if(fillerPlay)Promise.race([fillerPlay,new Promise(r=>setTimeout(r,1600))]).then(go);else go();
  }
  if(!token&&turns===3)addMsg("model","Con đăng nhập ở nút phía dưới nhé, để lần sau ghé lại thầy vẫn nhớ chuyện của con.");
  /* An ui chi den khi thay da noi xong va khach chua noi tiep:
     cau dai hon 9 giay khong bi cat ngang bang video an ui/chao. */
  const comfortWhenCalm=()=>{
    if(state!=="answer")return;
    if(speaking||busy||talkOn){setTimeout(comfortWhenCalm,2500);return;}
    setState("comfort");
    setTimeout(()=>{if(state==="comfort"&&!talkOn&&!busy&&$("crisis").style.display!=="block")setState("greeting");},8000);
  };
  setTimeout(comfortWhenCalm,9000);
}
let fuPendingRef=null;

/* ---- Xin xam moi ngay: tinh tam, khan mot viec, lac ong, gieo keo ---- */
(function(){
  const box=$("xamBox"); if(!box) return;
  const sticks=$("xamSticks");
  for(let i=sticks.children.length?13:0;i<13;i++){const el=document.createElement("i"); /*ongDuPhong0717 que dung san inline*/
    el.style.left=(4+i*6)+"px"; el.style.height=(44+((i*17)%22))+"px";
    el.style.transform="rotate("+(-9+i*1.5)+"deg) translateZ("+((i%5)*7-14)+"px)"; sticks.appendChild(el);}
  let dev=localStorage.getItem("dhtl_device")||"";
  if(!dev){dev="dev"+Date.now().toString(36)+Math.random().toString(36).slice(2,12);
    try{localStorage.setItem("dhtl_device",dev);}catch(e){}}
  const btn=$("xamBtn"),msg=$("xamMsg"),res=$("xamResult"),wrap=$("xamTubeWrap");
  let drawn=null,xamPhase="ritual",xamLockY=0; /* xamHero1733: khai bao xamLockY, thieu la heroShow chet giua chung duoi use strict */ /* xamPhase1601: ritual|drawing|hero|keo|show - cham canh khong bao gio rut lai khi dang xem que/luan */
  /* An ket qua hoan toan toi khi xong xin xam (thay phe 10:29):
     thap nhang khan lac que gieo keo ung moi hien luan + hoi them. */
  function hideResult(){ try{hideStick();}catch(e){} document.body.classList.remove("xamShowResult"); document.body.classList.remove("xamOpen"); res.hidden=true; res.innerHTML=""; const xc=document.querySelector(".xamControls"); if(xc){xc.style.position="";xc.style.display="";} const xh=document.querySelector(".xamHint"); if(xh)xh.hidden=false; }
  const escX=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  /*xamThieuQueNhaO2043: may chu bao ok ma khong tra que thi truoc day heroShow
    nem loi d.stick.so, catch goi openReading(drawn) nem tiep, man hinh ket
    "Thay dang lac ong xam...". Nay kiem que hop le truoc khi hien: so 1-100,
    ten, hang, tho, tich. Thieu que: dung du phong dung que da rut tren may
    neu co; khong co thi mo nut Thu lai dung luot nay, khong rut ngau nhien
    doi que mien phi trong ngay, khong tru diem hai lan (ma ref giu nguyen).*/
  function xamStickOk2043(st){ return !!(st&&Number.isInteger(+st.so)&&+st.so>=1&&+st.so<=100
    &&String(st.ten||"").trim()&&String(st.hangTen||"").trim()
    &&Array.isArray(st.tho)&&st.tho.length&&String(st.tich||"").trim()); }
  function xamDataOk2043(d){ return !!(d&&d.ok&&xamStickOk2043(d.stick)
    &&(d.reading==null||typeof d.reading==="string")); }
  let xamWatch2105=0; /*xamKet2105*/
  function xamRetryDraw2043(){ drawing=false; xamPhase="ritual"; wrap.classList.remove("shaking");
    clearTimeout(xamWatch2105); try{unlockScroll();}catch(e){} try{hideStick();}catch(e){}
    try{$("xamFall").classList.remove("drop");}catch(e){}
    try{const xc=document.querySelector(".xamControls"); if(xc){xc.style.display="";xc.style.position="";} $("xamWish").hidden=false;}catch(e){}
    btn.hidden=false; btn.disabled=false; btn.textContent="Thử lại xin quẻ hôm nay · Miễn phí";
    btn.onclick=()=>drawXam();
    msg.textContent="Thầy chưa mở được quẻ của con lúc này. Quẻ miễn phí hôm nay của con thầy giữ nguyên, chưa đổi quẻ và không trừ điểm đâu. Con bấm Thử lại giúp thầy nhé.";
    try{btn.scrollIntoView({behavior:"smooth",block:"center"});}catch(e){} }
  /* xamRetry1444 19/12 14:44 thay: lac khong ra que, mang chap chon.
     Tu thu lai nhieu duong truoc khi bao loi: JSON+phien, roi text/plain
     khong phien (yeu cau don gian, khong kiem tra truoc CORS - trinh duyet
     trong app Facebook hay chan buoc kiem tra nay), roi no-store.
     Rut xam mien phi idempotent theo thiet bi/ngay, gieo keo theo ma ref,
     xin que khac theo ma ref: thu lai khong dot luot, khong tru trung. */
  async function xamFetch(path,payload,opt){
    /* xamMobile1632: goi song song hai duong, duong nao ve truoc lay
       duong do (rut xam idempotent theo thiet bi/ngay, gieo keo va xin
       que khac theo ma ref nen song song khong dot luot/tru trung).
       Dot hai co duong GET don gian khong kiem tra truoc CORS cho
       trinh duyet trong app chan POST. Tuan tu 5 duong x 12 giay la
       khach cho hon phut roi bao mang chap chon (thay 16:32). */
    opt=opt||{}; const needAuth=!!opt.needAuth, timeout=opt.timeout||12000;
    const one=t=>new Promise((resolve,reject)=>{
      const ctrl=new AbortController();
      const timer=setTimeout(()=>ctrl.abort(),timeout);
      const done=(fn,v)=>{clearTimeout(timer);fn(v);};
      let url=API+path, init={signal:ctrl.signal,cache:t.ns?"no-store":"default",credentials:"omit"};
      if(t.get){
        const q=new URLSearchParams();
        if(payload.deviceId)q.set("deviceId",payload.deviceId);
        if(payload.ref)q.set("ref",payload.ref);
        if(payload.checkOnly)q.set("checkOnly","1");
        url+="?"+q.toString(); init.method="GET";
      }else{
        init.method="POST";
        init.headers={"Content-Type":t.ct,...(t.auth&&token?{Authorization:"Bearer "+token}:{})};
        init.body=JSON.stringify(payload);
      }
      fetch(url,init).then(async r=>{
        const d=await r.json().catch(()=>null);
        if(d&&d.ok&&!xamStickOk2043(d.stick))done(reject,new Error("xamThieuQue2043")); /*xamThieuQueNhaO2043*/
        else if(d&&(d.ok||d.error==="insufficient"||d.error==="auth_required"))done(resolve,d);
        else done(reject,new Error(d&&d.error||("http"+r.status)));
      }).catch(e=>done(reject,e));
    });
    /* xamLocal1728 19/12 17:28 thay quay video iPhone: lac 1-2 giay da
       bao mang chap chon, ca hai dot deu hong nhanh tren may thay du may
       chu tot. Goi lech nhip ba duong cung luc (JSON+phien, text/plain
       khong phien, GET don gian), duong nao ve truoc lay duong do; hong
       het thi rut que ngay tren may khach (xamLocalDraw), khong bao loi. */
    const paths=needAuth
      ? [{ct:"application/json",auth:true},{ct:"text/plain;charset=UTF-8",auth:true},
         {ct:"application/json",auth:true,ns:true}]
      : [{ct:"application/json",auth:!!token},{ct:"text/plain;charset=UTF-8",auth:false},
         {get:true,ns:true},{ct:"application/json",auth:false,ns:true}];
    let settled=false; /* xamHero1733 */
    const staggered=paths.map((t,i)=>new Promise((resolve,reject)=>{
      setTimeout(()=>{ if(settled)return; if(i>0&&opt.onRetry)opt.onRetry(i);
        one(t).then(v=>{settled=true;resolve(v);},reject); },i*700);
    }));
    try{ return await Promise.any(staggered); }
    catch(e){ throw (e&&e.errors&&e.errors[0])||e||new Error("xam"); }
  }
  function xamWarm(){ try{ fetch(API+"/health",{cache:"no-store",credentials:"omit"}).catch(()=>{}); }catch(e){} }
  setTimeout(xamWarm,3000); /*tocDo0659 hoan health*/

  function xamArt(st){
    /* Anh that chi tiet tung dien tich (thay lenh 14:01 19/12/2026: dung
       anh that, go SVG phang toan bo). Du 100 que anh that 1280x720 tai
       api.lll.vn/xam-img/<so>.webp, eye-check tung anh. */
    const CAP=["Chung Ly buông công danh, đắc đạo nơi núi", "Tô Tần đóng cửa khổ học sau khi bất đệ", "Tiên nữ dệt vải giúp Đổng Vĩnh trả nợ", "Ngọc Liên và Thập Bằng đoàn tụ như gương vỡ lại lành", "Lưu Thần hái thuốc lạc vào chốn tiên", "Tiết Nhân Quý giỏi cung nơi quê nghèo chờ minh chủ", "Tô Nương lặn lội qua đường hiểm tìm nơi nương thân", "Diêu Năng bền chí như tùng bách, gặp tiên trưởng chỉ điểm", "Khổng Minh điểm tướng, giao việc theo tài đức", "Bàng Quyên cầm quân nơi chiến trường", "Gia Cát Lượng thu nhận Khương Duy trẻ tuổi", "Vũ Cát lui về nơi vắng, gặp thầy chỉ đường", "La Thông bái sư học võ trong nhà quyền quý", "Tử Nha bỏ quan, ẩn cư bên sông Vị", "Tô Tần đeo ấn tướng sáu nước, vinh hiển đắc chí", "Diệp Mộng Hùng vào chầu, được vua chú ý", "Tào Tháo nói rừng mơ phía trước để quân đỡ khát", "Tào Quốc Cữu bỏ vinh hoa theo tiên trưởng tu hành", "Quách Tử Nghi chờ sóng lặng mới qua ghềnh", "Khương Thái Công câu cá, Văn Vương đích thân đến mời", "Lý Đán kết duyên xứng đôi như rồng gặp phượng", "Lục Lang được cứu như mưa rào giữa mùa hạn", "Hoài Đức được chọn kết duyên, đội hoa vinh hiển", "Ân Giao bái tiên trưởng làm thầy, nhận bảo vật", "Lý Quảng cho quân cởi yên nghỉ, địch nghi có phục binh", "Chung Quỳ thành thần trừ yêu, bảo vệ người lành", "Lưu Cơ can gián vua, tính toán kỹ trước sau", "Lý Hậu mắt lòa kêu oan trước Bao Công", "Triệu Tử Long ôm A Đẩu một mình phá vây", "Hội cờ lớn, mỗi nước đi phải cân nhắc", "Phật Ấn và Đông Pha uống trà luận thơ", "Lưu Bị ba lần đến lều cỏ cầu Gia Cát Lượng", "Trình Giảo Kim đến thôn dã mời Nhân Quý ra giúp nước", "Lưu Quan Trương kết nghĩa vườn đào", "Đường Tăng cùng đồ đệ vượt đường xa thỉnh kinh", "Hàn Tương Tử buông danh lợi, đắc đạo thong dong", "Lý Tịnh tuổi cao lui về núi ở ẩn", "Hà Văn Tú gặp nạn oan như trăng bị mây che", "Khương Nữ khóc tìm chồng nơi chân thành", "Võ Tắc Thiên lên ngôi nữ hoàng", "Đổng Trác dùng ngựa quý vàng bạc thu phục Lữ Bố", "Mục Liên làm lễ Vu Lan cứu mẹ", "Tôn Hành Giả tu sửa tâm tính, đắc đạo thành Phật", "Khương Duy và Đặng Ngải đối trận ngang tài", "Nhân Tông đón mẹ Lý phi về phụng dưỡng", "Khương Tử Nha ngồi câu bên sông Vị chờ thời", "Lương Hạo tuổi cao mới đỗ đạt đăng khoa", "Hàn Tín chịu nhục nơi chợ trước khi bái tướng", "Vương Tường nằm trên băng cầu cá chép cho mẹ", "Phạm Lãi lui về Ngũ Hồ, thong dong tự tại", "Gia Cát Lượng theo Lưu Bị vào đất Thục", "Lý Bạch say vớt bóng trăng dưới nước", "Lưu Bị sang Đông Ngô cầu thân", "Mã Siêu cưỡi ngựa truy đuổi Tào Tháo", "Chu Vũ Vương đăng cơ mở triều Chu", "An Lộc Sơn dấy binh mưu phản", "Họ Đổng lặn lội tìm người thân thất lạc", "Chu Văn Vương hỏi quẻ trước việc lớn", "Trương Lương lui về núi ở ẩn", "Thuyền Tào Tháo cháy rụi ở Xích Bích", "Tô Tiểu Muội ra câu đối thử tài chồng", "Đường Tăng thỉnh kinh đắc đạo", "Nữ Oa luyện đá ngũ sắc vá trời", "Chu Mãi Thần đổ nước khó hốt lại", "Tôn Tẫn bày mưu vây khốn Bàng Quyên", "Hạng Vũ đường cùng bên bờ Ô Giang", "Kim Tinh hóa thân thử lòng người ham học", "Quách Tử Nghi mừng thọ giữa con cháu", "Cây mai già nở hoa lần nữa khi xuân về", "Lý Mật phản Đường dấy binh riêng", "Trác Văn Quân cùng Tương Như bán rượu", "Vương Mãng chiêu mộ hiền tài", "Triệu Khuông Dẫn được tôn lên ngôi ở Trần Kiều", "Ba tướng Tần bị bắt trong vòng vây", "Ngũ Tử Tư trốn qua ải Thiều Quan", "Chu Nguyên Chương thuở nhỏ chăn trâu", "Lạn Tương Như giữ ngọc bích về Triệu", "Người giỏi nghề kịp cứu giá vua", "Người qua nạn nhớ lời nguyện xưa", "Trí Viễn được mời ra giúp việc nước", "Vương Bột thuận gió tới Đằng Vương Các", "Gia Cát Lượng phóng hỏa Hồ Lô Cốc", "Lý Uyên đăng vị lập nhà Đường", "Trang Tử giả chết thử lòng vợ", "Hàn Dũ gặp tuyết lớn ở Lam Quan", "Thương Lộ liên tiếp đỗ Tam nguyên", "Trình Giảo Kim xuống hang sâu thăm dò", "Bàng Hồng chùn bước trước Bao Công", "Mọi người chờ xem hoa quỳnh nở", "Vi Bội trên đường gặp tiên chỉ lối", "Tam Anh cưỡi ngựa đấu Lữ Bố ở Hổ Lao", "Thái Khanh trao lễ vật báo ân", "Cao Quân Bảo được chiêu thân trọng dụng", "Bá Nha gảy đàn cho Chung Tử Kỳ nghe", "Tào Phi phế Hán xưng đế lập nhà Ngụy", "Đậu Vũ Quân tích thiện dạy năm con thành danh", "Gia Cát Lượng sáu lần ra Kỳ Sơn", "Cát Bình gặp nạn như chim sa lưới", "Đào Tam Xuân treo ấn soái cầm quân", "Ba nhà Nho Thích Đạo cùng đàm đạo"];
    const cap=CAP[st.so-1]||st.ten;
    return '<figure style="margin:0 0 10px;position:relative">'
      +'<img src="https://api.lll.vn/xam-img/'+st.so+'.webp" alt="Tranh điển tích '+escX(st.ten)+': '+escX(cap)+'" loading="lazy" style="display:block;width:100%;height:auto;border-radius:10px">'
      +'<span style="position:absolute;top:0;left:0;right:0;padding:7px 14px;background:rgba(43,33,24,.72);color:#f7e8c9;font-family:Georgia,serif;font-size:16px;font-weight:700;border-radius:10px 10px 0 0">Xăm số '+st.so+' · Hạng '+escX(st.hangTen)+' · '+escX(st.ten)+'</span>'
      +'<figcaption style="font-size:14.5px;line-height:1.5;color:#5c4a36;margin-top:6px;text-align:center">'+escX(cap)+'</figcaption></figure>';
  }
  function lockScroll(){ if(document.body.classList.contains("xamLock"))return;
    xamLockY=window.scrollY; document.body.classList.add("xamLock");
    document.body.style.top=(-xamLockY)+"px"; }
  function unlockScroll(){ const was=document.body.classList.contains("xamLock");
    document.body.classList.remove("xamLock"); document.body.style.top=""; /*cuonLuan0802*/
    if(was)window.scrollTo(0,xamLockY); }
  function stickOverlay(st){ let o=$("xamStick");
    if(!o){ o=document.createElement("div"); o.id="xamStick"; document.body.appendChild(o); }
    o.hidden=false;
    o.innerHTML='<div class="xsNo">Xăm số '+st.so+'</div><div class="xsTen">'+escX(st.ten)+'</div>'
      +'<span class="xsHang">Hạng '+escX(st.hangTen)+'</span>'
      +'<div class="xsTho">'+st.tho.map(escX).join("<br>")+'</div>'; }
  function hideStick(){ const o=$("xamStick"); if(o)o.hidden=true; }
  function heroShow(d,next,ms){ if(!xamDataOk2043(d)){xamRetryDraw2043();return;} xamPhase="hero"; /*xamThieuQueNhaO2043*/ hideResult(); stickOverlay(d.stick);
    /* xamHero1733 19/12 17:32 thay chup: the que 92 de canh, nut ket
       "dang lac", khong luan duoi. Hen gio buoc tiep truoc, cuon/khoa
       boc try rieng: loi hieu ung khong bao gio chan gieo keo/luan. */
    btn.disabled=true; btn.textContent="Quẻ đã rơi ra, con xem tên quẻ nhé";
    msg.textContent="Quẻ xăm của con đây: số "+d.stick.so+", "+d.stick.ten+", hạng "+d.stick.hangTen+".";
    setTimeout(()=>{try{next();}catch(e){xamRetryDraw2043();}},window.matchMedia("(prefers-reduced-motion: reduce)").matches?900:(ms||4600)); /*xamKet2105*/
    try{ document.getElementById("xamScene").scrollIntoView({behavior:"auto",block:"center"}); }catch(e){}
    try{ lockScroll(); }catch(e){}
    try{ dispatchEvent(new CustomEvent("dhtl-xam-hero",{detail:d.stick})); }catch(e){} }

  /* xamLuanA1918: tach luan 8 phan hien thi phuong an A */
  const XA_TITLES=[["Thầy dặn con","Thầy dặn","xaFrameSec",["Lời thầy dặn"]],["Lời xăm nói gì","Lời xăm","",[]],["Thời vận hôm nay","Thời vận","",[]],["Công việc và tiền bạc","Công việc","",[]],["Gia đạo và tình cảm","Gia đạo","",[]],["Sức khoẻ và đi lại","Sức khoẻ","",["Sức khỏe và đi lại","Sức khoẻ","Sức khỏe"]],["Việc nên làm hôm nay","Nên làm","xaThuan",["Việc nên làm"]],["Điều cần tránh","Cần tránh","xaLuuy",["Việc cần tránh"]],["Thầy hỏi con","Thầy hỏi","",["Thầy hỏi"]]]; /*nhapHien0702: tieu de muc cung dong van tach, tung phan dong san nhap moi hien*/
  function xamSplitReading(text){
    const t=String(text||"").trim(); if(!t)return[];
    const hits=[];
    XA_TITLES.forEach((x,i)=>{
      [x[0]].concat(x[3]||[]).forEach(tt=>{
        const re=new RegExp("(^|\\n|[.!?…]\\s+)\\s*(?:#{1,3}\\s*)?(?:\\*\\*)?(?:\\d+\\s*[.)]\\s*)?"+tt.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?:\\*\\*)?(?:\\s*[:：]\\s*|\\s*(?=\\n|$))","g");
        let m; while((m=re.exec(t))){ hits.push({i:i,at:m.index+m[1].length,end:m.index+m[0].length}); }
      });
    });
    hits.sort((a,b)=>a.at-b.at);
    const seen=new Set(),uniq=hits.filter(h=>{if(seen.has(h.i))return false;seen.add(h.i);return true;});
    if(uniq.length<3){
      const paras=t.split(/\n\s*\n|\n/).map(x=>x.trim()).filter(Boolean);
      const chunks=paras.length>=3?paras:t.split(/(?<=[.!?…])\s+/).reduce((a,c)=>{if(!a.length||a[a.length-1].length>420)a.push(c);else a[a.length-1]+=" "+c;return a;},[]);
      if(chunks.length>=2)return chunks.map((b,k)=>({i:-1,title:"Phần "+(k+1),short:"Phần "+(k+1),cls:"",body:b}));
      return[{i:-1,title:"Lời luận của thầy",short:"Lời luận",cls:"",body:t}];
    }
    const parts=[];
    uniq.forEach((h,k)=>{
      const body=t.slice(h.end,k+1<uniq.length?uniq[k+1].at:t.length).trim();
      if(body)parts.push({i:h.i,at:h.at,title:XA_TITLES[h.i][0],short:XA_TITLES[h.i][1],cls:XA_TITLES[h.i][2],body:body});
    });
    return parts.length?parts:[{i:-1,title:"Lời luận của thầy",short:"Lời luận",cls:"",body:t}];
  }
  function xamLuanA(st,reading,skipSum1907){ /*nhomA1907*/
    const parts=xamSplitReading(reading||"Thầy đang mở lời luận cho con, con chờ một chút rồi bấm hỏi thầy thêm ở dưới nhé.");
    const nen=parts.find(p=>p.i===6);
    const cauNen=nen?nen.body.split(/(?<=[.!?])\s+/)[0]:"";
    const sum=["Lá xăm số "+st.so+" "+st.ten+", hạng "+st.hangTen+".",cauNen].filter(Boolean).join(" "); /* xamLuanDai1715 khachThuLuan0006: khong lap y chung*/
    const secs=parts.filter(p=>p.i!==0), dan=parts.find(p=>p.i===0);
    const firstAt=Math.min.apply(null,parts.map(p=>typeof p.at==="number"?p.at:Infinity));
    const pre=isFinite(firstAt)?String(reading||"").slice(0,firstAt).trim():"";
    let h='<div id="xaBar" aria-hidden="true"><i></i></div>';
    if(pre&&pre.length>20&&!pre.includes("Lời xăm nói gì"))h+='<div class="xaFrame"><b>Thầy mở lời.</b> '+escX(pre)+'</div>';
    if(!skipSum1907)h+='<div class="xaSum"><h3>Thầy tóm tắt cho con</h3><p>'+escX(sum)+'</p></div>';
    h+='<nav class="xaChips" aria-label="Mục lục lời luận">'+secs.map((p,k)=>'<button type="button" class="xaChip" data-xa="'+k+'">'+escX(p.short)+'</button>').join("")+'</nav>';
    h+=secs.map((p,k)=>((dan&&k===secs.length-1)?'<div class="xaFrame"><b>Thầy dặn con.</b> '+escX(dan.body)+'</div>':"")
      +'<section class="xaSec '+p.cls+'" id="xaSec'+k+'"><button type="button" class="xaSecH" aria-expanded="false"><span>'+(p.i>0?(p.i)+". ":"")+escX(p.title)+'</span><span class="xaChev" aria-hidden="true">Mở đọc</span></button><div class="xaSecB">'
      +p.body.split(/\n\s*\n|\n/).filter(x=>x.trim()).map(x=>'<p>'+escX(x.trim())+'</p>').join("")+'</div></section>').join("");
    h+='<p class="xaAi">Nền tảng trí tuệ nhân tạo hỗ trợ soạn thảo. Lời xăm không thay lời khuyên của bác sĩ, luật sư hay người làm tài chính.</p>';
    return h;
  }
  function xamLuanABind(){
    res.querySelectorAll(".xaSecH").forEach(b=>b.onclick=()=>{const sec=b.parentElement;sec.classList.toggle("open");b.setAttribute("aria-expanded",sec.classList.contains("open"));const ch=b.querySelector(".xaChev");if(ch)ch.textContent=sec.classList.contains("open")?"Thu lại":"Mở đọc";}); /*khachThuLuan0006*/
    res.querySelectorAll(".xaChip").forEach(c=>c.onclick=()=>{const sec=$("xaSec"+c.dataset.xa);if(!sec)return;sec.classList.add("open");const h=sec.querySelector(".xaSecH");if(h){h.setAttribute("aria-expanded","true");const ch=h.querySelector(".xaChev");if(ch)ch.textContent="Thu lại";}sec.scrollIntoView({behavior:reduceMotion?"auto":"smooth",block:"start"});});
    if(!window.__xaBarBound){window.__xaBarBound=true;let tick=false;
      addEventListener("scroll",()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{tick=false;const bar=document.querySelector("#xaBar i");if(!bar)return;const d=document.documentElement;const max=d.scrollHeight-d.clientHeight;bar.style.width=(max>0?Math.min(100,d.scrollTop/max*100):0)+"%";});},{passive:true});}
  }
/*doiA2112-begin: may chot A/B tat dinh phia trang, dung chung Mai Hoa/Lien Hoa/xin xam/bang tra*/
function abCore2112(t,thuan){
 var s=" "+String(t||"").toLowerCase()+" ";
 var ab=/(đường\s*a|a\s*là|a\s*:)/.test(s)&&/(đường\s*b|b\s*là|b\s*:)/.test(s);
 if(!ab)return null;
 function so(re){var m=s.match(re);return m?parseFloat(m[1].replace(",",".")):0;}
 function fmt(x){return String(Math.round(x*10)/10).replace(".",",");}
 function defOf(X){var m=String(t).match(new RegExp("đường\\s*"+X+"\\s*(?:là|:)?\\s*([^.;]+)","i"));
   return m?m[1].replace(/,?\s*đường\s*[AB]\s*(?:là|:).*$/i,"").trim().slice(0,90):"";}
 var defA=defOf("A"),defB=defOf("B");
 var danh=so(/(?:dành được|để dành|dành|tiết kiệm được|tiết kiệm|có sẵn|đang có)\s*([\d.,]+)\s*triệu/);
 var gop=so(/(?:hùn vốn|hùn|góp vốn|góp|đóng|nộp|đầu tư|bỏ vào|chi)\s*([\d.,]+)\s*triệu/);
 var luong=so(/(?:lương|thu nhập)[^.;]*?([\d.,]+)\s*triệu\s*(?:\/\s*tháng|một tháng|mỗi tháng)/)
   ||so(/(?:mỗi tháng làm ra|làm ra|kiếm được)\s*([\d.,]+)\s*triệu/);
 var coDinh=so(/(?:tiền nhà|tiền thuê nhà|tiền thuê|thuê nhà|nhà con thuê)\s*(?:mỗi tháng|một tháng)?\s*([\d.,]+)\s*triệu/)
   ||so(/(?:thuê nhà|nhà con thuê|tiền thuê|chi cố định|trả góp|tiền nhà)[^.;]*?([\d.,]+)\s*triệu\s*(?:\/\s*tháng|một tháng|mỗi tháng)/);
 var tenCoDinh=/thuê|tiền nhà/.test(s)?"tiền nhà":"chi cố định";
 var chia=so(/(?:mỗi tháng chia|chia mỗi tháng|hứa chia|chia)\s*([\d.,]+)\s*triệu/)
   ||so(/chia\s*([\d.,]+)\s*triệu\s*(?:\/\s*tháng|một tháng|mỗi tháng)/);
 var batDau=(String(t).match(/(?:kể từ|từ)\s*tháng\s*(\d{1,2}\/\d{4})/i)||["",""])[1];
 var benKia=(String(t).match(/(em chồng|chị chồng|anh vợ|em vợ|chị họ|anh họ|em họ|chị gái|anh trai|em gái|em trai|bạn thân|chị dâu|anh rể|em rể|em dâu|đối tác|sếp cũ|người quen)/i)||["","phía bên kia"])[1].toLowerCase();
 var han=(String(t).match(/\d{1,2}\/\d{1,2}\/\d{4}/)||[""])[0];
 var moc=han?("trước ngày "+han):"trước ngày con phải trả lời";
 var coTien=!!(danh&&gop),conLai=coTien?danh-gop:0,tyLe=coTien?gop/danh*100:0;
 var thangDu=conLai>0&&coDinh?conLai/coDinh:0,hoanVon=gop&&chia?gop/chia:0;
 var quaNua=tyLe>50,thieuDu=thangDu>0&&thangDu<12,hoanDai=hoanVon>24;
 var ruiRo=quaNua||thieuDu||hoanDai;
 var chot=ruiRo?"B":(thuan?"A":"B");
 var tinh="";
 if(coTien)tinh=" Thầy tính ngay số con kể: con dành "+fmt(danh)+" triệu, đường A tốn "+fmt(gop)+" triệu, tức khoảng "+fmt(tyLe)+"% khoản con dành, còn lại "+fmt(conLai)+" triệu"
   +(thangDu?", đủ khoảng "+fmt(thangDu)+" tháng "+tenCoDinh+" "+fmt(coDinh)+" triệu mỗi tháng":"")
   +(luong&&coDinh?"; lương "+fmt(luong)+" triệu mỗi tháng trừ "+tenCoDinh+" còn dư "+fmt(luong-coDinh)+" triệu mỗi tháng trước các chi khác con chưa kể":"")
   +(hoanVon?"; số hứa chia "+fmt(chia)+" triệu mỗi tháng"+(batDau?" kể từ tháng "+batDau:"")+" phải khoảng "+fmt(hoanVon)+" tháng mới hoàn vốn":"")+".";
 var lyDo=chot==="A"?"Khoản góp không quá nửa tiền con dành, dự phòng còn đủ và thế quẻ thuận, nên đường A đi được nếu giấy tờ rõ ràng."
   :quaNua?"Khoản góp đã quá nửa tiền con dành, một lần góp là con mất phần đệm lớn nhất của mình, thế quẻ thuận cũng không bù được chỗ này."
   :thieuDu?"Tiền còn lại sau khi góp chưa đủ mười hai tháng "+tenCoDinh+", nhà con chưa có đệm an toàn để mạo hiểm."
   :hoanDai?"Số hứa chia quá nhỏ so với khoản góp, tiền của con nằm lâu mới hoàn vốn, rủi ro dồn hết về phía con."
   :"Thế quẻ chưa thuận cho việc xuống tiền lúc này, con giữ nhịp chắc và chờ dấu hiệu rõ hơn.";
 if(!coTien&&!gop){/*doiA2112: viec khong hoi tien thi khong chen tai chinh*/
   var q1="Thầy chốt: con chọn đường "+chot+" trước"+(chot==="A"&&defA?" ("+defA+")":chot==="B"&&defB?" ("+defB+")":"")+". "+(thuan?"Thế quẻ đang thuận cho đường này nếu điều kiện thật được xác nhận rõ ràng.":"Thế quẻ chưa thuận để đổi nhịp lúc này, con giữ đường chắc hơn và chờ dấu hiệu rõ hơn.")+" Thầy chốt theo đúng việc con kể và quẻ này, không chắc trọn mười phần; hai dấu hiệu ở dưới để con đối chiếu với việc thật.";
   var q2="Hai đường cho con nhìn rõ: đường A"+(defA?" ("+defA+")":"")+" thắng khi điều kiện chính của việc được xác nhận bằng văn bản "+moc+" và con còn đường lui nếu việc không như đã nói; đường A gãy khi điều kiện chỉ nói miệng hoặc hạn bị ép sớm hơn. Đường B"+(defB?" ("+defB+")":"")+" thắng khi con giữ được nhịp sống hiện tại và trả lời rõ ràng đúng hạn; đường B chỉ thiệt khi điều kiện đường A đã rõ ràng mà con vẫn chần chừ không quyết.";
   var q3="Điều kiện duy nhất làm thầy đổi chốt: "+(chot==="A"?"điều kiện chính của đường A không được xác nhận bằng văn bản "+moc+"; gặp điều ấy, con dừng đường A.":"điều kiện chính của đường A được xác nhận bằng văn bản "+moc+" và con còn đường lui rõ ràng; chưa đủ thì con giữ nguyên đường B.");
   var q4=chot==="B"?"Dấu hiệu luận đúng: "+moc+", điều kiện chính của đường A vẫn chỉ là lời nói miệng, chưa có xác nhận nhìn thấy được. Dấu hiệu luận sai: "+moc+" mà điều kiện đã được xác nhận rõ ràng và đường lui vẫn còn; khi ấy con kể thầy nghe để cân lại đường A."
     :"Dấu hiệu luận đúng: "+moc+", điều kiện chính của đường A được xác nhận bằng văn bản và đường lui của con vẫn còn. Dấu hiệu luận sai: "+moc+" mà điều kiện vẫn nói miệng hoặc hạn bị ép sớm hơn; khi ấy con dừng lại và kể thầy nghe.";
   var q5="Việc con làm tiếp "+moc+": xin xác nhận bằng văn bản điều kiện chính của việc, tự ghi lại điều con chịu được và điều con không chịu được, rồi trả lời một đường cho rõ ràng, đừng để qua hạn mới quyết. Thầy hỏi con: điều gì trong việc này con chưa dám hỏi thẳng "+benKia+" trước ngày "+(han||"con phải trả lời")+"?";
   return {chot:chot,paras:[q1,q2,q3,q4,q5]};
 }
 var p1="Thầy chốt: con chọn đường "+chot+" trước"+(chot==="A"&&defA?" ("+defA+")":chot==="B"&&defB?" ("+defB+")":"")+"."+tinh+" "+lyDo+" Thầy chốt theo đúng số con kể và quẻ này, không chắc trọn mười phần; hai dấu hiệu ở dưới để con đối chiếu với việc thật.";
 var p2="Hai đường cho con nhìn rõ: đường A"+(defA?" ("+defA+")":"")+" thắng khi "+benKia+" đưa giấy tờ ghi rõ số tiền, thời hạn chia và đường rút lui "+moc+", và tiền còn lại của con vẫn đủ dự phòng; đường A gãy khi giấy tờ chỉ nói miệng, khoản góp bị đòi tăng, hoặc hạn bị ép sớm hơn. Đường B"+(defB?" ("+defB+")":"")+" thắng khi con giữ được tiền dự phòng và trả lời rõ ràng đúng hạn; đường B chỉ thiệt khi giấy tờ đường A đã rõ ràng, khoản góp đã giảm xuống mức con chịu được mà con vẫn chần chừ không quyết.";
 var doi=chot==="B"
   ?(quaNua?"Điều kiện duy nhất làm thầy đổi chốt: khoản góp giảm còn không quá nửa tiền con dành, tức không quá "+fmt(danh/2)+" triệu, và "+benKia+" đưa giấy tờ ghi rõ số tiền, thời hạn chia, đường rút lui "+moc+"; thiếu một trong hai điều ấy, con giữ nguyên đường B."
     :"Điều kiện duy nhất làm thầy đổi chốt: "+benKia+" đưa giấy tờ ghi rõ số tiền, thời hạn chia và đường rút lui "+moc+", và tiền còn lại sau khi góp vẫn đủ mười hai tháng "+tenCoDinh+"; chưa đủ thì con giữ nguyên đường B.")
   :"Điều kiện duy nhất làm thầy đổi chốt: giấy tờ không rõ số tiền, thời hạn chia hoặc đường rút lui "+moc+", hoặc khoản góp bị đòi tăng lên quá nửa tiền con dành; gặp một điều ấy, con dừng đường A và giữ tiền.";
 var dau=chot==="B"
   ?"Dấu hiệu luận đúng: "+moc+", "+benKia+" vẫn chưa đưa được giấy tờ ghi rõ số tiền, thời hạn chia và điều kiện dừng"+(quaNua?", hoặc khoản góp vẫn quá nửa tiền con dành":"")+". Dấu hiệu luận sai: "+moc+" mà giấy tờ đã rõ ràng, khoản góp đã giảm xuống mức con chịu được và dự phòng của con vẫn nguyên; khi ấy con kể thầy nghe để cân lại đường A, đừng tự ký vội."
   :"Dấu hiệu luận đúng: "+moc+", "+benKia+" đưa được giấy tờ ghi rõ số tiền, thời hạn chia và điều kiện dừng, và tiền dự phòng của con vẫn nguyên như đã tính. Dấu hiệu luận sai: "+moc+" mà giấy tờ vẫn nói miệng, số tiền bị đòi tăng, hoặc hạn bị ép sớm hơn; khi ấy con dừng lại và kể thầy nghe, đừng ký vội.";
 var viec="Việc con làm tiếp "+moc+": xin "+benKia+" bản giấy tờ và bảng thu chi, tự tính lại tiền còn lại sau khi góp, rồi trả lời một đường cho rõ ràng, đừng để qua hạn mới quyết. Thầy hỏi con: "+(chot==="B"?"nếu "+benKia+" không đưa được giấy tờ rõ ràng "+moc+", con có dám nói lời giữ tiền không, hay con ngại mất lòng mà gật đầu?":"nếu "+benKia+" đưa giấy tờ rõ ràng "+moc+", con đã sẵn sàng xuống tiền theo đúng số đã tính chưa, hay còn điều gì con chưa dám nói ra?");
 return {chot:chot,paras:[p1,p2,doi,dau,viec]};
}
/*doiA2112-end*/
  function show(d,already){ if(!xamDataOk2043(d)){xamRetryDraw2043();return;} xamPhase="show"; /*xamThieuQueNhaO2043*/ hideStick(); unlockScroll(); document.body.classList.remove("xamOpen"); document.body.classList.add("xamShowResult"); const lh0=document.getElementById("luHint"); if(lh0) lh0.hidden=true;
    drawn=d; const st=d.stick;
    btn.hidden=true; $("xamWish").hidden=true; const xc=document.querySelector(".xamControls"); if(xc){xc.style.position="static";xc.style.display="none";} const xh=document.querySelector(".xamHint"); if(xh)xh.hidden=true; /* xamFix1440 */
    const _p1907=xamSplitReading(d.reading||"");const _cau1907=x=>{const t=String(x||"").trim();const m=t.match(/^[^.!?…]+[.!?…]/);return m?m[0]:t.slice(0,220);};
    const _dap1907=_cau1907(((_p1907.find(x=>x.i===1)||_p1907.find(x=>x.i===0)||{}).body)||st.y||"");
    const _lam1907=_cau1907(((_p1907.find(x=>x.i===6)||{}).body)||"");
    const _wish2112=($("xamWish").value||"").trim();
    const _local2112=(function(){try{return xamLocalState();}catch(e){return null;}})();
    const _ignored2112=!!(d.wishIgnored||d.wishIgnored0718||(already&&_wish2112&&_local2112&&_local2112.wish&&_wish2112!==String(_local2112.wish).trim()));
    if(_ignored2112)d.wishIgnored0718=true; /*doiA2112: loi khan moi chua duoc luan thi khong gan the chot cua viec moi len que cu*/
    const _ab2112=(!_ignored2112&&_wish2112)?abCore2112(_wish2112,st.hang==="thuong"):null;
    const _top1907=_ab2112?'<div class="xaSum"><h3>Thầy chốt cho con</h3>'+_ab2112.paras.map(x=>'<p>'+escX(x)+'</p>').join("")+'</div>' /*doiA2112*/
      :((_dap1907||_lam1907)?'<div class="xaSum"><h3>Quẻ nhắc gì?</h3>'+(_dap1907?'<p>'+escX(_dap1907)+'</p>':"")+(_lam1907?'<p style="margin-top:8px"><b>Việc nên làm trước:</b> '+escX(_lam1907)+'</p>':"")+'</div>':"");
    res.hidden=false;
    res.innerHTML=_top1907+'<div class="xamCard">'+xamArt(st)+'<span class="xamNo">Xăm số '+st.so+'</span>'
      +'<span class="xamHang hang-'+st.hang+'">Hạng '+escX(st.hangTen)+'</span>'
      +'<div class="xamTho">'+st.tho.map(escX).join("<br>")+'</div>'
      +'<div class="xamTich"><b>Điển tích '+escX(st.ten)+'.</b> '+escX(st.tich)+'</div>'
      +(st.y?'<div class="xaY"><b>Ý chung của lá xăm:</b> '+escX(st.y)+'</div>':'')+'</div>'
      +'<div id="xamReadBox">'+xamLuanA(st,d.reading,true)+'</div>'
      +((d.local||d.fallback1907)?'<div class="xamTich" style="margin-top:10px;text-align:center">Lời luận này thầy mở ngay trên máy của con vì chưa nối được tới thầy. Quẻ số '+st.so+' và lời khấn của con thầy giữ nguyên, con thử lại đúng quẻ này nhé, không rút quẻ mới, không trừ điểm.</div><button type="button" id="xamRetryBtn" style="display:block;width:100%;min-height:54px;font:inherit;font-size:17px;font-weight:700;background:transparent;color:#f3dfae;border:1.5px solid #d9a94f;border-radius:10px;cursor:pointer;margin-top:10px">Thử lại đúng quẻ này với thầy · Miễn phí</button><p id="xamRetryMsg" aria-live="polite" style="text-align:center;color:#f3dfae"></p>':"")
      +'<button type="button" id="xamFuBtn">Hỏi thầy thêm về quẻ này · 10 điểm</button>'
      +'<button type="button" id="xamNewBtn" style="display:block;width:100%;min-height:54px;font:inherit;font-size:17px;font-weight:700;background:transparent;color:#f3dfae;border:1.5px solid #d9a94f;border-radius:10px;cursor:pointer;margin-top:10px">Xin quẻ khác · 10 điểm</button>'
      +'<div class="xamTich" style="margin-top:8px;text-align:center">Mỗi ngày thầy tặng một quẻ miễn phí, xin lại trong ngày vẫn là quẻ hôm nay. Muốn xin quẻ khác ngay, con dùng 10 điểm, quẻ mới ngẫu nhiên và khác quẻ này.</div>'
      +'<div class="xamTich" style="margin-top:8px;text-align:center">Con trả lời câu thầy hỏi ở cuối bài, hoặc bấm nút trên để hỏi sâu thêm về quẻ này nhé.</div>'
      +(window.dhShareBar?window.dhShareBar("Con vừa xin được xăm số "+st.so+" "+st.ten+" hạng "+st.hangTen+" ở Đồng Hành Tâm Linh. Mỗi ngày một quẻ xăm miễn phí, con xem thử nhé:"):'<div id="xamShareSlot" aria-live="polite" style="margin:12px 0 4px;background:#FFFBF3;border:1px solid #e8dcc4;border-radius:14px;padding:14px 12px;color:#173831;text-align:center;font-size:16px;line-height:1.55">Thầy đang mở phần chia sẻ, lưu PDF và xuất video cho con…</div>'); /*chiaSePdfVideo2034: share.js tai muon khong duoc lam mat khoi*/
    xamLuanABind();
    const _rb1907=$("xamRetryBtn");
    if(_rb1907)_rb1907.onclick=async()=>{ _rb1907.disabled=true; _rb1907.textContent="Thầy đang nối lại cho con…";
      const _m1907=$("xamRetryMsg");
      try{ const r=await call(true);
        if(r&&r.reading&&r.stick&&r.stick.so===st.so){ show({...r,already:true},true); return; }
        if(_m1907)_m1907.textContent="Thầy chưa nối lại được con ạ. Quẻ số "+st.so+" và lời khấn của con vẫn giữ nguyên ở đây, con chờ ít phút rồi bấm thử lại đúng quẻ này nhé.";
      }catch(e){ if(_m1907)_m1907.textContent="Thầy chưa nối lại được con ạ. Quẻ số "+st.so+" và lời khấn của con vẫn giữ nguyên ở đây, con chờ ít phút rồi bấm thử lại đúng quẻ này nhé."; }
      _rb1907.disabled=false; _rb1907.textContent="Thử lại đúng quẻ này với thầy · Miễn phí"; };
    if(window.dhShareBind)window.dhShareBind(res);
    /*chiaSePdfVideo2034: khoi chia se/PDF/video phai dung chac chan du share.js tai muon (raDu2018 hoan share toi luc ket qua hien, show() dung khoi cung tick nen dhShareBar chua co -> mat khoi). Tai ngay khi luan hien, loi thi nut thu lai ro, khong mat im lang.*/
    (function(){var slot=document.getElementById("xamShareSlot");if(!slot)return;
      var txt="Con vừa xin được xăm số "+st.so+" "+st.ten+" hạng "+st.hangTen+" ở Đồng Hành Tâm Linh. Mỗi ngày một quẻ xăm miễn phí, con xem thử nhé:";
      function fill(){if(!document.getElementById("xamShareSlot"))return;
        if(window.dhShareBar){slot.outerHTML=window.dhShareBar(txt);if(window.dhShareBind)window.dhShareBind(res);return true;}
        return false;}
      function fail(){var sl=document.getElementById("xamShareSlot");if(!sl)return;
        sl.innerHTML='Phần chia sẻ, lưu PDF và xuất video chưa mở được con ạ.<button type="button" id="xamShareRetry" style="display:block;width:100%;min-height:54px;margin-top:10px;font:inherit;font-size:17px;font-weight:800;background:#A33E22;color:#fff;border:0;border-radius:10px;cursor:pointer">Thử mở lại phần chia sẻ, PDF và video</button>';
        var b=document.getElementById("xamShareRetry");if(b)b.onclick=function(){b.disabled=true;b.textContent="Thầy đang mở lại cho con…";load(true);};}
      var tries=0;
      function load(force){if(fill())return;
        var old=document.querySelector('script[data-xam-share2034]');
        if(old&&!force){old.addEventListener("load",function(){if(!fill())fail();});old.addEventListener("error",fail);return;}
        if(old)old.remove();
        var sc=document.createElement("script");sc.src="share.js?v=20261222chiaSePdfVideo2034";sc.async=true;sc.setAttribute("data-xam-share2034","1");
        sc.onload=function(){if(!fill())fail();};
        sc.onerror=function(){tries++;if(tries<2)setTimeout(function(){load(true);},800);else fail();};
        document.body.appendChild(sc);}
      load(false);
      setTimeout(function(){if(document.getElementById("xamShareSlot")&&!fill())load(true);},4000);
    })();
    requestAnimationFrame(()=>res.scrollIntoView({behavior:"smooth",block:"start"}));
    setTimeout(()=>{const rb=$("xamReadBox"); if(rb)rb.scrollIntoView({behavior:"smooth",block:"start"});},650);
    msg.textContent=d.wishIgnored0718 /*khachThuLuan0718*/
      ? "Đây là quẻ xăm hôm nay của con, thầy luận theo lời khấn lúc con xin quẻ này. Lời khấn mới con vừa gõ chưa được luận trong quẻ miễn phí hôm nay; con bấm Hỏi thầy thêm 10 điểm hoặc Xin quẻ khác 10 điểm để thầy luận đúng việc mới nhé."
      : already
      ? "Đây là quẻ xăm hôm nay của con. Mai con quay lại, thầy tặng con quẻ mới nhé."
      : "Quẻ xăm hôm nay của con đây. Mai con quay lại, thầy tặng con quẻ mới nhé.";
    $("xamFuBtn").onclick=()=>{
      const b=$("xamFuBtn");b.remove();
      history.push({role:"user",text:"Con vừa xin xăm số "+st.so+" hạng "+st.hangTen+" hỏi thời vận hôm nay."});
      history.push({role:"model",text:d.reading});
      log.hidden=false;log.innerHTML="";
      const card=addFollowupCard(null,null);
      card.scrollIntoView({behavior:"smooth",block:"center"});
    };
    $("xamNewBtn").onclick=async()=>{
      if(!token){ document.querySelector(".xamControls").style.display="block"; msg.innerHTML='Con <a href="tai-khoan.html" style="color:#ffe9a8;font-weight:800">đăng nhập hoặc đăng ký mới, tặng 30 điểm</a> rồi xin quẻ khác nhé.'; msg.scrollIntoView({behavior:"smooth",block:"center"}); return; }
      const nb=$("xamNewBtn"); nb.disabled=true; nb.textContent="Thầy đang lắc ống xin quẻ khác cho con…";
      if(!window.xamNewRef)window.xamNewRef="xamnew"+Date.now().toString(36)+Math.random().toString(36).slice(2,12);
      const ref=window.xamNewRef;
      try{
        const d=await xamFetch("/agent/xam",{deviceId:dev,newStick:true,ref:ref,wish:$("xamWish").value.trim()},
          {needAuth:true,timeout:20000,onRetry:()=>{nb.textContent="Thầy đang bận, thầy đang thử lại cho con…";}});
        if(!d||!d.ok) throw new Error(d&&d.error||"xamnew");
        if(!xamDataOk2043(d)) throw new Error("xamThieuQue2043"); /*xamThieuQueNhaO2043: giu ma ref, thu lai khong tru trung*/
        drawn=d;window.xamNewRef=null;
        if(typeof d.balance==="number")msg.textContent="Đã trừ 10 điểm, con còn "+d.balance+" điểm.";
        heroShow(d,()=>openReading(d),2600);
      }catch(e){ nb.disabled=false; nb.textContent=e.message==="xamThieuQue2043"?"Thử lại xin quẻ khác · 10 điểm":"Xin quẻ khác · 10 điểm"; /*xamThieuQueNhaO2043*/
        document.querySelector(".xamControls").style.display="block"; msg.textContent=e.message==="insufficient"?"Điểm của con chưa đủ 10 điểm để xin quẻ khác. Con vào mục Điểm xem số dư và nhận điểm miễn phí nhé.":e.message==="xamThieuQue2043"?"Thầy chưa mở được quẻ khác của con lúc này. Thầy giữ nguyên mã lượt này, con bấm Thử lại giúp thầy nhé, không trừ điểm hai lần đâu.":"Thầy đang bận xem cho nhiều người, con chờ ít phút rồi bấm xin quẻ khác lại giúp thầy nhé, thầy giữ nguyên mã lượt này nên không trừ trùng đâu.";
        msg.scrollIntoView({behavior:"smooth",block:"center"}); }
    };
  }
  function showStickCard(st){
    res.hidden=false;
    res.innerHTML='<div class="xamCard">'+xamArt(st)+'<span class="xamNo">Xăm số '+st.so+'</span>'
      +'<span class="xamHang hang-'+st.hang+'">Hạng '+escX(st.hangTen)+'</span>'
      +'<div class="xamTho">'+st.tho.map(escX).join("<br>")+'</div>'
      +'<div class="xamTich"><b>Điển tích '+escX(st.ten)+'.</b> '+escX(st.tich)+'</div></div>';
  }
  function openReading(d){ if(!xamDataOk2043(d)){xamRetryDraw2043();return;} /*xamThieuQueNhaO2043*/ /* xamNoKeo1740: thay lenh 19/12 17:40 bo gieo keo cho gon buoc - rut que xong mo luan ngay duoi the, khong nut xac nhan nua. */
    if(d.reading){ show(d,!!d.already); return; }
    xamPhase="show"; unlockScroll(); hideStick(); document.body.classList.add("xamOpen"); document.body.classList.add("xamShowResult"); /*cuonLuan0802*/
    showStickCard(d.stick);
    res.insertAdjacentHTML("beforeend",'<div class="xamReadWait" id="xamReadWait"><b>Lời luận của thầy</b><br>Quẻ của con đây rồi. Thầy đang mở trọn lời luận ngay tại khung này, ngay dưới thẻ quẻ của con.</div>');
    btn.hidden=true;
    msg.textContent="Quẻ số "+d.stick.so+" "+d.stick.ten+" đã rơi ra. Thầy mở lời luận cho con đây.";
    setTimeout(()=>{const w=$("xamReadWait");(w||res).scrollIntoView({behavior:"smooth",block:"center"});},120);
    (async()=>{ try{
        const r=await call(true);
        if(r&&r.reading&&r.stick&&r.stick.so===d.stick.so){ show({...d,reading:r.reading},!!d.already); return; }
        throw new Error("reading");
      }catch(e){
        try{ const _rd2105=xamLocalReading(d.stick,$("xamWish").value.trim());
          if(_rd2105){ show({...d,fallback1907:true,reading:_rd2105},!!d.already); return; }
          throw new Error("xamKet2105");
        }catch(_){ try{hideResult();}catch(_2){} xamRetryDraw2043(); } /*xamKet2105*/
      } })();
  }
  /* xamLocal1728: du phong tren may khach khi khong cham duoc may chu
     (mang/may chan api). Dung dung kho 100 que Quan Am cua may chu, rut
     ngau nhien that bang crypto, mot ngay mot que luu tren may, gieo keo
     cung luat, luan du phong du 8 phan bam dung la xam. Que hien chac
     chan, khong bao mang chap chon nua. */
  /*tocDo1629: kho 100 que (154KB) tai khi ranh/cham lan dau, khong chan hien thi*/
  let XAM_LOCAL=window.XAM_LOCAL||[],XAM_SAC=window.XAM_SAC||[],XAM_FRAME_LOCAL=window.XAM_FRAME_LOCAL||null;
  let xamDataP=null;
  function loadXamData(){ if(XAM_LOCAL.length&&XAM_SAC.length&&XAM_FRAME_LOCAL)return Promise.resolve(true);
    if(xamDataP)return xamDataP;
    xamDataP=new Promise(res=>{const sc=document.createElement("script");sc.src="assets/xam-data.js?v=20261222pdfXinXamDuPhong1601";
      let done2105=false; const fin2105=v=>{if(done2105)return;done2105=true;if(!v)xamDataP=null;res(v);}; /*xamKet2105*/
      setTimeout(()=>fin2105(!!(window.XAM_LOCAL&&window.XAM_LOCAL.length&&window.XAM_SAC&&window.XAM_SAC.length&&window.XAM_FRAME_LOCAL)),8000);
      sc.onload=()=>{XAM_LOCAL=window.XAM_LOCAL||[];XAM_SAC=window.XAM_SAC||[];XAM_FRAME_LOCAL=window.XAM_FRAME_LOCAL||null;fin2105(!!(XAM_LOCAL.length&&XAM_SAC.length&&XAM_FRAME_LOCAL));};
      sc.onerror=()=>fin2105(false);document.body.appendChild(sc);});
    return xamDataP; }
  /*banTho3D2017-raDu: du kien que chi tai khi bat dau thap nhang, du thoi gian trong nghi thuc*/["xamBtn","xamScene"].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener("pointerdown",()=>loadXamData(),{once:true,passive:true});});
  function xamLocalDay(){ const vn=new Date(Date.now()+7*3600*1000);
    return vn.getUTCFullYear()+"-"+String(vn.getUTCMonth()+1).padStart(2,"0")+"-"+String(vn.getUTCDate()).padStart(2,"0"); }
  function xamLocalState(){ try{ const st=JSON.parse(localStorage.getItem("dhtl_xam_local")||"null");
      if(st&&st.day===xamLocalDay()&&st.so>=1&&st.so<=100)return st; }catch(e){}
    return null; }
  function xamLocalSave(st){ try{localStorage.setItem("dhtl_xam_local",JSON.stringify(st));}catch(e){} }

  function xamLocalStick(n){ const q=XAM_LOCAL[n-1]; if(!q||!XAM_SAC[n-1])return null; /*tocDo1629*/
    const hangTen=q[1]==="thuong"?"Thượng":q[1]==="trung"?"Trung":"Hạ";
    const y=q[1]==="thuong"?"Thời vận đang thuận, việc có chỗ đỡ. Thuận mà giữ khiêm tốn, làm phúc, lộc mới bền."
      :q[1]==="trung"?"Thời vận bình hoà, chưa rõ hẳn tốt xấu. Giữ nhịp đều, quan sát kỹ, chờ thêm thông tin rồi quyết."
      :"Thời vận còn đoạn khó, chưa tới lúc. Đây là nhắc cẩn trọng và chờ thời, không phải thất bại.";
    return {so:n,hang:q[1],hangTen:hangTen,ten:q[0],tho:[q[2],q[3],q[4],q[5]],tich:q[6],y:XAM_SAC[n-1][0],sac:XAM_SAC[n-1], /* xamSac1733 */
      chuDe:XAM_SAC[n-1][0]}; } /* xamSac1733 */
  /* xamKhung1939: khung loi thay cho luan may khach mat mang */

  function xamFrameLocal(st,wish){
    const w=String(wish||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d");
    let viec="điều con đang giữ kín"; /* xamLuanDai1715: het lap trong long */
    for(const kv of XAM_FRAME_LOCAL.topics) if(new RegExp(kv[0]).test(w)){viec=kv[1];break;}
    let hh=0; for(const c of w) hh=(hh*31+c.charCodeAt(0))>>>0;
    const seed=st.so*31+hh;
    const t=XAM_FRAME_LOCAL.touch[st.hang][seed%6].replace("{v}",viec).replace("{V}",viec[0].toUpperCase()+viec.slice(1));
    return {open:XAM_FRAME_LOCAL.gestures[seed%XAM_FRAME_LOCAL.gestures.length]+" "+t,
            close:XAM_FRAME_LOCAL.close[st.hang][Math.floor(seed/6)%6]};
  }

  /*khachThuLuan0006: tinh so that con ke + loc cau kho rieng lech viec*/
  const xamSo0006 = (w) => {
    const s = " " + String(w||"").toLowerCase() + " ";
    const num = (re) => { const m = s.match(re); return m ? parseFloat(m[1].replace(",",".")) : 0; };
    const fmt = (x) => String(Math.round(x*10)/10).replace(".",",");
    const danh = num(/(?:dành(?: được)?|tiết kiệm|có)\s*([\d.,]+)\s*triệu/);
    const gop = num(/góp\s*([\d.,]+)\s*triệu/);
    const chia = num(/chia\s*([\d.,]+)\s*triệu\s*\/\s*tháng/);
    const coDinh = num(/(?:thuê nhà|chi cố định|trả góp)[^.;]*?([\d.,]+)\s*triệu\s*\/\s*tháng/);
    const han = (String(w||"").match(/\d{1,2}\/\d{1,2}\/\d{4}/)||[""])[0];
    const conLai = danh && gop ? danh - gop : 0;
    const thangDu = conLai > 0 && coDinh ? conLai/coDinh : 0;
    const hoanVon = gop && chia ? gop/chia : 0;
    let tinh = "";
    if (danh && gop) tinh = " Thầy tính ngay số con kể: con dành " + fmt(danh) + " triệu, đường A tốn " + fmt(gop)
      + " triệu, còn lại " + fmt(conLai) + " triệu"
      + (thangDu ? ", đủ khoảng " + fmt(thangDu) + " tháng khoản cố định " + fmt(coDinh) + " triệu mỗi tháng" : "")
      + (hoanVon ? ", và số hứa chia " + fmt(chia) + " triệu mỗi tháng phải khoảng " + fmt(hoanVon) + " tháng mới hoàn vốn" : "") + ".";
    const chotTien = (thangDu && thangDu < 12) || (hoanVon && hoanVon > 24) ? "B" : "";
    return { han, tinh, chotTien };
  };
  const xamSacClean0006 = (line, w) => { /*pdfXinXamDuPhong1601: du phong khong tu gan trieu chung/benh/hoi phuc/moc ngay*/
    const wish = String(w||"").toLowerCase();
    const wishDate1601 = /\d{1,2}\/\d{1,2}(\/\d{2,4})?/.test(wish);
    return String(line||"").split(/(?<=[.!?])\s+/).map((cau) => cau
      .replace(/^Coi chừng bỏng[^;]*;/, "Thầy không đoán sức khoẻ từ lá xăm; con để ý ăn ngủ và đi lại chậm hơn thường ngày,")
      .replace(/\bbạn\b(?! bè)/g, "con")).filter((cau) => {
      if (/^Cặp đôi/.test(cau) && !/(người yêu|vợ|chồng|cưới|chia tay|tình cảm)/.test(wish)) return false;
      if (/^Công ty\/nhóm gặp khủng hoảng/.test(cau) && !/(công ty|nhóm làm|nơi làm)/.test(wish)) return false;
      if (/(bệnh cũ|thuyên giảm|hồi phục|khỏi bệnh|mất ngủ|không ngủ được|ngủ chập chờn|chán ăn|nặng ngực|đau mỏi|đau dạ dày|đau đầu|nhức đầu|tim đập nhanh|sốt cao|viêm nhiễm|thuốc men|sức khỏe ổn|sức khoẻ ổn)/i.test(cau)) return false;
      if (!wishDate1601 && /(trong\s+\d+[–-]\d+\s*(tuần|tháng)|trong\s+\d+\s*(ngày|tuần|tháng)\s+tới|sau\s+\d+[–-]\d+\s*(tuần|tháng)\s+(sẽ|có|gặp)|trước cuối tháng|cuối tháng này|trong 48 giờ đầu)/i.test(cau)) return false;
      return true;
    }).join(" ").trim();
  };
  function xamLocalReading(st,wish){ if(!st||!XAM_FRAME_LOCAL||!(st.sac||XAM_SAC[st.so-1]))return ""; const fr=xamFrameLocal(st,wish); /*xamKet2105*/ /* xamLuanDai1715: du phong may khach du chuan 1150-1350 tu xamSau1934, 8 muc, bam la xam + loi khan nhu may chu */
    const w=String(wish||"").trim();
    const viec=w?("việc con khấn hỏi: "+w.slice(0,60)):"thời vận hôm nay của con";
    const soLieu=(w.match(/\d[\d.,/\-]*/g)||[]).slice(0,3).join(", ");
    const moc=""; /*pdfXinXamDuPhong1601: khong tu che moc ngay, chi dung han khach tu neu*/
    const nhanDinh=st.hang==="thuong"
      ?"Nhận định của thầy: "+viec+" có cửa mở rõ nhất khi con chốt được bằng giấy tờ hoặc lời xác nhận cụ thể, không dựa vào hứa miệng."+(soLieu?" Con nhắc tới "+soLieu+" — lấy đúng con số/mốc đó làm điểm kiểm chứng, lệch khỏi nó thì dừng lại tính lại.":"")
      :st.hang==="trung"
      ?"Nhận định của thầy: "+viec+" chưa quyết được hôm nay vì còn thiếu đúng một điều kiện; điều kiện ấy cần lộ diện thành một tin nhắn, một người liên quan lên tiếng, hoặc một giấy tờ còn thiếu rồi con mới chốt."+(soLieu?" Con nhắc tới "+soLieu+" — thầy lấy đúng chi tiết đó làm mốc soi, không nói vòng quanh.":"")
      :"Nhận định của thầy: "+viec+" chưa nên quyết việc lớn lúc này; việc đúng nhất là giữ sức, giữ giấy tờ và chỉ xử lý phần nhỏ chắc chắn."+(soLieu?" Con nhắc tới "+soLieu+" — con số/mốc đó là điểm thầy dặn con theo dõi sát nhất.":"");
    const so0006=xamSo0006(w); const mocHan0006=so0006.han; const truocHan1601=mocHan0006?("trước ngày "+mocHan0006):"trước khi con phải trả lời"; /*pdfXinXamDuPhong1601*/
    const chotAB1622=/\bA\b[\s\S]*\bB\b/.test(w)?(so0006.chotTien==="B"
      ?" Thầy chốt: con chọn đường B trước."+so0006.tinh+" Dự phòng dưới mười hai tháng khoản cố định hoặc hoàn vốn quá hai mươi bốn tháng thì chưa dồn tiền. Đường A chỉ mở lại khi "+truocHan1601+" phía bên kia đưa giấy tờ ghi rõ số tiền, thời hạn chia và đường rút lui, và số tiền góp giảm xuống mức phần còn lại vẫn đủ mười hai tháng khoản cố định. "
      :st.hang==="thuong"
      ?" Thầy chốt: con chọn đường A, nhưng chỉ giao khi giấy tờ và mốc trả ghi rõ trước ngày con phải trả lời; thiếu giấy tờ thì chốt này tự đổi sang đường B. "
      :" Thầy chốt: con chọn đường B trước."+so0006.tinh+" Đường A chỉ mở lại khi "+truocHan1601+" có xác nhận bằng văn bản và con vẫn giữ đủ ba tháng khoản trả cố định; chưa đủ hai điều ấy thì không đổi chốt vì nể nang. "):so0006.tinh; /* khachThuLuan1622 khachThuLuan0006 */
    const dauHieu=st.hang==="thuong"
      ?"Dấu hiệu luận đúng: "+truocHan1601+" có một xác nhận cụ thể đến với con và việc tiến thêm một bước nhìn thấy được. Dấu hiệu luận sai: chỉ có lời hứa miệng, không giấy tờ, không mốc hẹn — gặp vậy con hoãn quyết định lớn và hỏi lại thầy." /*khachThuLuan0006*/
      :st.hang==="trung"
      ?"Dấu hiệu luận đúng: điều kiện còn thiếu tự lộ ra, con sẽ biết rõ mình đang chờ ai, chờ tin gì hoặc chờ giấy gì. Dấu hiệu luận sai: vẫn không một tin tức nào mới — khi đó đừng chờ tiếp, con chủ động hỏi thẳng một lần hoặc đổi cách làm." /*khachThuLuan0006*/
      :"Dấu hiệu luận đúng: áp lực giảm dần nếu con đi chậm và giữ sức, việc nhỏ xong từng việc. Dấu hiệu luận sai: càng cố quyết nhanh càng rối thêm — gặp vậy con dừng việc lớn ngay, chỉ giữ ăn ngủ và giấy tờ cho yên."; /*khachThuLuan0006*/
    const nhip=st.hang==="thuong"
      ?"Nhịp việc đang thuận, có chỗ đỡ, con làm tới đâu chắc tới đó. Thuận thì càng giữ lòng khiêm tốn, đừng khoe khoang hay chủ quan. Việc đã rõ con cứ tiến, việc còn mờ hỏi thêm một người tin cậy rồi mới quyết."
      :st.hang==="trung"
      ?"Nhịp việc đang ở giữa chừng, chưa xấu mà cũng chưa rõ hẳn. Lá xăm nhắc còn thiếu một điều kiện nữa, có thể là một tin chưa tới, một người chưa gặp, hoặc một giấy tờ chưa đủ. Con đừng ép việc phải rõ ngay hôm nay, cứ làm tốt phần trong tay mình và quan sát thêm vài ngày."
      :"Nhịp việc đang còn đoạn khó, chưa tới lúc để quyết việc lớn. Con nghe thầy nói rõ: chưa tới lúc không phải là thất bại, chỉ là thời chưa mở. Hôm nay con giữ sức, giữ giấy tờ cho gọn, tránh vay mượn và hứa hẹn lớn, đừng tự trách mình.";
    const sac=st.sac||XAM_SAC[st.so-1]; /* xamSac1733 */
    const tienRieng=xamSacClean0006(sac[1],w)+" Về tiền bạc riêng của lá này: "+xamSacClean0006(sac[2],w); /*khachThuLuan0006*/
    const tien=st.hang==="thuong"
      ?"Công việc có chiều đi lên, con nên nhận phần việc mình làm tốt nhất và làm cho thật chỉn chu. Tiền bạc con ghi rõ từng khoản, để riêng một phần dự phòng trước khi chi tiêu lớn, thỏa thuận với người hợp tác phải rõ bằng giấy tờ."
      :st.hang==="trung"
      ?"Công việc giữ nhịp đều, chưa nên đổi hướng lớn hay ôm thêm việc quá sức. Tiền bạc con ghi rõ từng khoản nhỏ. Đang chờ một khoản tiền hay lời hồi đáp thì con hỏi thăm nhẹ nhàng một lần, đừng ngồi đoán cho mệt lòng."
      :"Công việc hôm nay hợp thu xếp lại hơn là mở rộng. Con rà soát việc đang dở, việc nào bỏ được thì bỏ, việc nào phải giữ thì làm chậm mà chắc. Tiền bạc tránh vay nóng, tránh cho vay khi lòng chưa yên, tránh mua sắm lớn lúc đang lo.";
    const gia=st.hang==="ha"
      ?"Trong nhà, con nói lời nhẹ nhàng, tránh nhắc lại chuyện cũ khi mọi người đang mệt. Con chọn một người tin cậy nhất mà kể ngắn gọn, đừng ôm hết trong lòng. Tối nay hỏi thăm cha mẹ hoặc người thân một câu."
      :"Trong nhà, con giữ lời nói nhẹ nhàng và rõ ràng, việc gì hiểu lầm thì gỡ ngay bằng một câu hỏi thẳng mà hiền. Hỏi thăm một người thân lâu chưa gặp. Chuyện tình cảm con cứ chân thành, đừng thử lòng nhau.";
    const suc=st.hang==="ha"
      ?"Quẻ không cho biết tình trạng bệnh hay thời điểm hồi phục của con. Con ăn ngủ điều độ, uống nước đều, đi lại cẩn thận; việc nặng chia nhỏ ra làm. Có dấu hiệu bất thường hoặc kéo dài thì con đi khám theo lịch cơ sở y tế, đừng tự đoán bệnh từ lá xăm."
      :"Quẻ không cho biết tình trạng bệnh hay thời điểm hồi phục của con. Con giữ nếp ăn ngủ điều độ, vận động vừa sức, đi lại cẩn thận; việc gấp cũng đừng làm ẩu. Có dấu hiệu bất thường hoặc kéo dài thì con đi khám theo lịch cơ sở y tế.";
    const nen=st.hang==="thuong"
      ?"Hôm nay con chọn một việc quan trọng nhất và làm cho xong hẳn, đừng chia sức ra nhiều hướng. Viết ra ba việc nhỏ của ngày mai, làm một việc thiện nhỏ trong khả năng của mình, tối ghi một điều mình làm tốt rồi ngủ yên."
      :st.hang==="trung"
      ?"Hôm nay con làm một việc nhỏ cho xong hẳn để lòng có điểm tựa. Viết ra điều kiện còn thiếu của việc này và một bước nhỏ bổ sung được ngay. Gọi hỏi thăm một người có thể giúp con rõ thêm thông tin, đừng ép mình quyết cho xong trong hôm nay."
      :"Hôm nay con chỉ làm những việc nhỏ và chắc: dọn một góc nhà, sắp xếp giấy tờ, trả một khoản nhỏ nếu có, hỏi thăm người thân. Viết những điều đang lo thành từng dòng ngắn, dòng nào xử lý được thì xử lý trước. Ăn ngủ cho đều, giữ sức là việc quan trọng nhất lúc này.";
    const tranh=st.hang==="thuong"
      ?"Điều cần tránh là tự mãn khi việc đang thuận. Đừng hứa điều quá khả năng, đừng chi tiêu lớn chỉ vì đang vui, tránh tranh hơn thua chuyện nhỏ."
      :"Điều cần tránh là quyết việc lớn lúc lòng đang nóng hoặc đang quá lo. Đừng vay mượn vội, đừng hứa điều chưa chắc làm được, đừng nghe lời đồn rồi đổi hướng liên tục. Tránh thức khuya suy nghĩ vòng quanh và nói lời nặng với người thân khi mệt.";

    const sau1=" Nút thắt của lá này nằm ở điều kiện con chưa nhìn rõ. Điển tích "+st.ten+" kể người tưởng hết đường, nhưng bước ngoặt chỉ đến khi đổi cách đi, gặp đúng người hoặc chờ đúng lúc. Soi vào "+viec+", con cũng đang ở ngưỡng ấy: một câu trả lời thẳng, một giấy tờ rõ hoặc một việc nhỏ dám làm cho rõ sẽ làm thế việc đổi khác.";
    const sau2=" Dấu hiệu đầu tiên thường rất nhỏ: một tin nhắn, một người nhắc lại chuyện cũ, hoặc chính con chợt thấy chỗ mình bỏ sót. Đừng xem nhẹ nó. Có xác nhận cụ thể thì nhịp đang mở thật; chỉ có lời nói miệng thì đó là dấu hiệu chờ thêm, không phải thất bại."; /*pdfXinXamDuPhong1601*/
    const sau3=" Quanh việc này thường có ba vai: người đỡ con bằng thông tin hay cơ hội, người làm con chậm lại vì chưa rõ ý, và người giữ quyền quyết cuối cùng. Con nhận đúng sự giúp đỡ, hỏi thẳng người mập mờ một câu duy nhất, và chỉ chốt khi người quyết nói rõ điều kiện. Tiền chưa có giấy tờ thì chưa tính là của mình.";
    const sau4=" Điều chưa nói ra mới là phần nặng nhất trong nhà và tình cảm. Con càng giấu để người thân khỏi lo, người kia càng đoán sai ý. Hãy nói ngắn mà thật: điều con cần, điều người kia sợ, rồi chốt một việc nhỏ cả hai làm được trong tuần này. Đừng thử lòng bằng im lặng; mập mờ kéo dài cũng là một câu trả lời.";
    const sau5=" Quẻ không cho biết tình trạng bệnh hay thời điểm hồi phục của con, thầy không đoán sức khoẻ từ lá xăm. Con giữ nếp ăn ngủ điều độ, đi lại cẩn thận và đừng quyết việc lớn lúc đêm khuya; có dấu hiệu bất thường hoặc kéo dài thì đi khám theo lịch cơ sở y tế cho yên tâm."; /*pdfXinXamDuPhong1601*/
    const caoTrao=" Cao trào nằm ở lựa chọn hôm nay và ngày mai. Một đường là chờ trong mơ hồ, hy vọng người khác tự hiểu. Đường còn lại là chủ động một bước nhỏ mà rõ: hỏi một câu, gửi một giấy tờ, hẹn một mốc, nói thẳng điều mình cần. Lá xăm nghiêng về đường thứ hai, làm bình tĩnh và giữ bằng chứng. Có xác nhận thì đi tiếp, chưa có thì đổi cách hỏi.";
    const sau7=" Bẫy lớn nhất là quyết lúc cảm xúc dâng cao nhất: quá vui hứa quá tay, quá lo bỏ cuộc ngay trước lúc điều kiện sắp lộ, quá giận nói câu hỏng một mối quan hệ còn cứu được. Trước quyết định lớn con tự hỏi: giấy tờ rõ chưa, người quyết nói thẳng chưa, sáng mai còn thấy đúng không. Thiếu một điều, chậm lại một nhịp để rõ."; /* xamSau1934 */
    return xamSacClean0006(fr.open,w)+"\n\nLời xăm nói gì\nLá xăm số "+st.so+" "+st.ten+", hạng "+st.hangTen+", chủ đề "+st.chuDe+". Cốt lõi riêng của lá này: "+xamSacClean0006(sac[0],w)+" "+st.tich
      +" Thơ xăm nhắc con: "+st.tho.join(", ").toLowerCase()+"."
      + " " + nhanDinh+chotAB1622+sau1
      +"\nThời vận hôm nay\n"+nhip+sau2
      +"\nCông việc và tiền bạc\n"+tienRieng+" "+tien+sau3
      +"\nGia đạo và tình cảm\n"+[xamSacClean0006(sac[3],w),xamSacClean0006(sac[4],w)].filter(Boolean).join(" ")+" "+gia+sau4 /*khachThuLuan0006*/
      +"\nSức khoẻ và đi lại\n"+xamSacClean0006(sac[5],w)+" "+suc+sau5 /*khachThuLuan0006*/
      +"\nViệc nên làm hôm nay\n"+nen+" "+dauHieu+caoTrao
      +"\nĐiều cần tránh\n"+tranh+sau7
      +"\nThầy dặn con\n"+xamSacClean0006(fr.close,w)
      +"\nThầy hỏi con\nTrong việc con vừa khấn, ai là người đang giữ quyền quyết cuối cùng, và con đã nghe người ấy nói thẳng điều kiện của họ chưa? Con kể thầy nghe đúng chỗ ấy, thầy gỡ cùng con bước tiếp theo nhé."; }
  function xamLocalRand(n){ const lim=Math.floor(4294967296/n)*n,a=new Uint32Array(1);
    do{crypto.getRandomValues(a);}while(a[0]>=lim); return a[0]%n; }
  function xamLocalDraw(wish){ /*xamKet2105: du phong loi/thieu du lieu tra null de duong goi mo nut Thu lai, khong nem loi lam ket lac*/
    try{
    let st=xamLocalState();
    if(st){ const stick=xamLocalStick(st.so); if(!stick)return null;
      const rd=xamLocalReading(stick,st.wish||wish); if(!rd)return null;
      return {ok:true,already:true,local:true,day:st.day,stick:stick,reading:rd}; }
    const n=1+xamLocalRand(100);
    const stick=xamLocalStick(n); if(!stick)return null;
    const rd=xamLocalReading(stick,wish); if(!rd)return null;
    st={day:xamLocalDay(),so:n,keoOk:true,tries:0,redraws:0,wish:wish||""};
    xamLocalSave(st);
    return {ok:true,already:false,local:true,day:st.day,stick:stick,reading:rd};
    }catch(e){ return null; }
  }
  async function call(checkOnly){
    const d=await xamFetch("/agent/xam",{deviceId:dev,checkOnly:!!checkOnly,
        wish:$("xamWish").value.trim()},
      {timeout:9000,onRetry:i=>{msg.textContent="Thầy đang bận, thầy vẫn lắc ống và thử lại cho con (lần "+(i+1)+")…";}});
    if(!d||!d.ok) throw new Error("xam");
    if(!xamDataOk2043(d)) throw new Error("xamThieuQue2043"); /*xamThieuQueNhaO2043*/
    return d;
  }
  let drawing=false;
  async function drawXam(){
    if(drawing||xamPhase==="hero"||xamPhase==="show")return;
    if(lit<3){ msg.textContent="Con thắp đủ ba nén nhang ở lư hương dưới ống xăm, cúi đầu khấn một việc rồi mới lắc ống nhé.";
      btn.hidden=false; btn.disabled=false;
      btn.textContent=lit===0?"Thắp nén nhang đầu tiên · 1/3":(lit===1?"Thắp nén nhang thứ hai · 2/3":"Thắp nén nhang thứ ba · 3/3");
      btn.onclick=ritual; return; }
    drawing=true; xamPhase="drawing"; btn.hidden=false; btn.disabled=true; btn.textContent="Thầy đang lắc ống xăm…"; wrap.classList.add("shaking");
    clearTimeout(xamWatch2105); xamWatch2105=setTimeout(()=>{if(drawing)xamRetryDraw2043();},30000); /*xamKet2105: qua 30 giay con lac thi mo Thu lai ngay, khong bat tai lai trang*/
    msg.textContent="Con tĩnh tâm, thầy lắc ống xăm cho con…";
    try{
      const localToday=xamLocalState();
      const wishNow0718=$("xamWish").value.trim(); /*khachThuLuan0718*/
      const [d]=await Promise.all([(async()=>{ if(localToday){ await loadXamData(); const dl2105=xamLocalDraw(wishNow0718); if(xamDataOk2043(dl2105))return dl2105; } return call(false); })(), /*xamKet2105*/
        new Promise(r=>setTimeout(r,900))]);
      if(!xamDataOk2043(d)) throw new Error("xamThieuQue2043"); /*xamThieuQueNhaO2043*/
      wrap.classList.remove("shaking"); clearTimeout(xamWatch2105); /*xamKet2105*/
      if(d.already&&wishNow0718&&(d.wishIgnored||!localToday||!localToday.wish||wishNow0718!==String(localToday.wish).trim()))d.wishIgnored0718=true; /*khachThuLuan0718 khachThuLuan1618 doiA2112*/
      drawn=d; drawing=false;
      $("xamFall").classList.add("drop");
      if(d.already&&d.reading){ heroShow(d,()=>show(d,true),2600); return; }
      heroShow(d,()=>openReading(d),2600);
    }catch(e){
      try{ /*xamKet2105: du phong cung loi thi van phai thoat lac + nut Thu lai, khong nem loi ra ngoai*/
      if(e&&e.message==="xamThieuQue2043"){ /*xamThieuQueNhaO2043*/
        drawn=null;
        if(xamLocalState()){ await loadXamData(); const dl=xamLocalDraw($("xamWish").value.trim());
          if(xamDataOk2043(dl)){ wrap.classList.remove("shaking"); clearTimeout(xamWatch2105); drawn=dl; drawing=false;
            $("xamFall").classList.add("drop");
            if(dl.already&&dl.reading){ heroShow(dl,()=>show(dl,true),2600); return; }
            heroShow(dl,()=>openReading(dl),2600); return; } }
        xamRetryDraw2043(); return; }
      if(drawn&&xamPhase==="hero"){ /* xamHero1733 */
        drawing=false; wrap.classList.remove("shaking");
        openReading(drawn);
        return; }
      /* xamLocal1728: may chu khong cham duoc thi rut ngay tren may con,
         que van hien, khong bao mang chap chon. Ghi ma loi nho de doi chieu. */
      await loadXamData(); /*tocDo1629*/ const d=xamLocalDraw($("xamWish").value.trim());
      if(!xamDataOk2043(d)){ xamRetryDraw2043(); return; } /*xamThieuQueNhaO2043*/
      wrap.classList.remove("shaking"); clearTimeout(xamWatch2105); /*xamKet2105*/
      drawn=d; drawing=false;
      $("xamFall").classList.add("drop");
      msg.textContent="Thầy đang bận, thầy vẫn lắc ống cho con ngay tại đây. (mã "+String((e&&e.message)||e||"mang").slice(0,24)+")";
      if(d.already&&d.reading){ heroShow(d,()=>show(d,true),2600); return; }
      heroShow(d,()=>openReading(d),2600);
      }catch(_e2105){ xamRetryDraw2043(); } /*xamKet2105*/
    }
  }
  let lit=0,wantShake=false;
  function ritual(){
    if(lit===0){ try{ const lt0718=xamLocalState(); if(!lt0718&&!window.__xamCheck1618){window.__xamCheck1618=true; call(true).then(d1618=>{ if(d1618&&d1618.already){window.__xamAlready0718=true; if(lit<=1)msg.textContent="Hôm nay con đã có quẻ xăm của mình rồi. Con thắp nhang, lắc ống thì thầy mở lại đúng quẻ hôm nay; lời khấn mới hôm nay thầy chưa luận trong quẻ miễn phí, con hỏi thêm 10 điểm hoặc xin quẻ khác 10 điểm nếu muốn luận việc mới nhé.";} }).catch(()=>{});} /*khachThuLuan1618 doiA2112*/ if(lt0718)window.__xamAlready0718=true,msg.textContent="Hôm nay con đã có quẻ xăm của mình rồi. Con thắp nhang, lắc ống thì thầy mở lại đúng quẻ hôm nay; lời khấn mới hôm nay thầy chưa luận trong quẻ miễn phí, con hỏi thêm 10 điểm hoặc xin quẻ khác 10 điểm nếu muốn luận việc mới nhé. /*khachThuLuan0718*/".replace(" /*khachThuLuan0718*/",""); }catch(_){} }
    if(lit<3){ lit++;
      dispatchEvent(new CustomEvent("dhtl-incense",{detail:{count:lit}})); document.querySelectorAll(".xamTicks b").forEach((t,i)=>t.classList.toggle("on",i<lit));
      const lh=document.getElementById("luHint"); if(lh){ if(lit<3) lh.textContent="🪔 Đã thắp "+lit+"/3 nén — chạm lư hương thắp tiếp"; else lh.hidden=true; }
      if(lit===1){ btn.textContent="Thắp nén nhang thứ hai · 2/3"; msg.textContent=(window.__xamAlready0718?"Hôm nay con đã có quẻ của mình rồi, lắc ống thầy mở lại đúng quẻ hôm nay; lời khấn mới chưa được luận trong quẻ miễn phí hôm nay. ":"")+"Nén nhang đầu đã thắp. Con tĩnh tâm, thắp nén thứ hai nhé."; } /*khachThuLuan0718*/
      else if(lit===2){ btn.textContent="Thắp nén nhang thứ ba · 3/3"; msg.textContent="Nén thứ hai đã thắp. Con thắp nốt nén thứ ba, lòng giữ một việc thôi nhé."; }
      else { xamWarm(); btn.disabled=true; btn.textContent="Con cúi đầu khấn một việc…";
        msg.textContent="Ba nén nhang đã thắp, khói đang uốn bay. Con cúi đầu, khấn rõ một việc trong lòng nhé.";
        setTimeout(()=>{ btn.disabled=false; btn.textContent="Lắc ống xăm"; btn.onclick=drawXam;
          msg.textContent="Khấn xong rồi, con lắc ống xăm nhé."; if(wantShake){wantShake=false;drawXam();} },1600); }
      return; }
    drawXam();
  }
  btn.onclick=ritual;
  hideResult(); /* mo trang khong hien ket qua, ke ca que hom nay cu */
  setTimeout(()=>{ if(window.__dh3dImportFail&&!document.body.classList.contains("xam3d-on"))
    document.body.classList.add("xam3d-fail"); },8000); /*raSoatNgoai1652: chi bao loi khi import that su hong, khong an canvas dang tai*/

  const scene=$("xamScene");
  if(scene&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    let raf=0;
    box.addEventListener("pointermove",e=>{
      if(raf)return; raf=requestAnimationFrame(()=>{raf=0;
        const r=box.getBoundingClientRect();
        const dx=(e.clientX-r.left)/r.width-.5, dy=(e.clientY-r.top)/r.height-.5;
        wrap.style.transform="rotateY("+(dx*11)+"deg) rotateX("+(-dy*7)+"deg)";});
    });
    box.addEventListener("pointerleave",()=>{wrap.style.transform="";});
  }
  if(scene){let downAt=null;
    scene.addEventListener("pointerdown",e=>{downAt=[e.clientX,e.clientY];});
    const tapScene=(el,pat)=>{ if(!el)return;
      el.addEventListener("keydown",e=>{if(e.key!=="Enter"&&e.key!==" ")return;e.preventDefault();
        if(!btn.hidden&&!btn.disabled&&pat.test(btn.textContent))btn.click();});
      let handledAt=0;
      el.addEventListener("click",e=>{ if(Date.now()-handledAt<600)return;
        if(lit>=3&&btn.disabled&&/khấn/.test(btn.textContent)){wantShake=true;msg.textContent="Con cúi đầu khấn một việc, thầy lắc ống ngay cho con đây.";return;}
        if(!btn.hidden&&!btn.disabled&&pat.test(btn.textContent))btn.click();
        else if(lit>=3&&!drawing&&xamPhase==="ritual"&&/Lắc ống/.test(btn.textContent))drawXam(); });
      el.addEventListener("pointerup",e=>{
        if(!downAt)return;const dx=e.clientX-downAt[0],dy=e.clientY-downAt[1];downAt=null;
        if(dx*dx+dy*dy>196)return; handledAt=Date.now();
        if(lit>=3&&btn.disabled&&/khấn/.test(btn.textContent)){wantShake=true;msg.textContent="Con cúi đầu khấn một việc, thầy lắc ống ngay cho con đây.";return;}
        if(!btn.hidden&&!btn.disabled&&pat.test(btn.textContent))btn.click();
        else if(lit>=3&&!drawing&&xamPhase==="ritual"&&/Lắc ống/.test(btn.textContent))drawXam();
      }); };
    tapScene(scene,/^(Thắp|Lắc ống)/); /* mot ban tho: cham thap nhang roi lac ong theo nhip nghi thuc */
  }
  const navAsk=$("navAsk");
  if(navAsk&&document.querySelector(".stage"))navAsk.addEventListener("click",e=>{
    e.preventDefault();
    const tb=$("talkBar"); if(tb)tb.scrollIntoView({behavior:"smooth",block:"center"});
    tb.classList.remove("pulse"); void tb.offsetWidth; tb.classList.add("pulse");
  });

})();

function addFollowupCard(queNums,prevFu){
  const card=addMsg("model","");
  let bal=null;try{const a=JSON.parse(localStorage.getItem("dhtl_account")||"null");if(localStorage.getItem("dhtl_session")&&a&&typeof a.points==="number")bal=a.points;}catch(e){}/*kinhDichTarot1915: phien het thi khong hien so du cu*/
  const sugg=["Việc này khi nào nên tiến, khi nào nên chậm?","Người nào con cần để ý nhất trong việc này?","Tuần này con nên làm gì trước tiên?"];
  const needLogin=!token&&!localStorage.getItem("dhtl_session");
  card.innerHTML='<div style="font-weight:800;margin-bottom:6px">Con muốn hỏi thầy thêm điều gì?</div>'
   +(needLogin?'<div class="fuLoginBox" style="background:linear-gradient(180deg,rgba(217,169,79,.30),rgba(217,169,79,.16));border:2.5px solid #d9a94f;border-radius:14px;padding:18px 16px;margin:4px 0 14px;text-align:center;box-shadow:0 0 0 4px rgba(217,169,79,.14)">'
   +'<div style="font-size:24px;font-weight:900;line-height:1.25;color:#ffe9b0;margin-bottom:8px">Đăng nhập để xem tiếp</div>'
   +'<div style="font-size:17px;line-height:1.55;color:#fff3d6;margin-bottom:14px">Con đăng nhập hoặc đăng ký giúp thầy nhé. Khách mới được thầy tặng <b style="color:#ffd98a">30 điểm</b>, hỏi thêm được 3 lượt. Câu con đang hỏi thầy giữ nguyên, đăng nhập xong con quay lại hỏi tiếp ngay.</div>'
   +'<div style="display:flex;gap:10px;flex-wrap:wrap">'
   +'<a class="fuLoginBtn" href="tai-khoan.html?ve=index.html&dang=nhap" style="flex:1 1 140px;display:flex;align-items:center;justify-content:center;min-height:60px;padding:12px 10px;background:#8c2f22;color:#fff;font-size:19px;font-weight:900;border-radius:12px;text-decoration:none;border:2px solid #ffd98a">Đăng nhập</a>'
   +'<a class="fuLoginBtn" href="tai-khoan.html?ve=index.html&dang=ky" style="flex:1 1 160px;display:flex;align-items:center;justify-content:center;min-height:60px;padding:12px 10px;background:#d9a94f;color:#2b1608;font-size:19px;font-weight:900;border-radius:12px;text-decoration:none;border:2px solid #ffe9b0">Đăng ký mới · tặng 30 điểm</a>'
   +'</div></div>':"")
   +'<div style="font-size:15px;margin-bottom:10px">Mỗi lượt hỏi thêm trừ <b>10 điểm</b>. Khách mới được tặng 30 điểm, hỏi được 3 lượt.'
   +(prevFu&&prevFu.charged?" Đã trừ 10 điểm.":"")
   +(bal!==null?" Con đang còn <b>"+bal+" điểm</b>.":(needLogin?" Đăng nhập để xem số dư.":""))+'</div>'
   +sugg.map(q=>'<button type="button" class="fuSugg" style="display:block;width:100%;text-align:left;background:#fffdf6;border:1px solid #cbbd8f;border-radius:10px;padding:12px 14px;font:inherit;font-size:16px;min-height:52px;margin-bottom:8px;cursor:pointer">'+q+'</button>').join("")
   +'<textarea class="fuText" rows="2" placeholder="Hoặc con tự hỏi điều đang băn khoăn nhất…" style="width:100%;box-sizing:border-box;font:inherit;padding:12px;border:1.5px solid #cbbd8f;border-radius:10px;background:#fffdf6;margin-bottom:8px"></textarea>'
   +'<div class="fuMsg" aria-live="polite" style="font-size:15px;margin-bottom:6px"></div>'
   +'<button type="button" class="fuBtn" style="display:block;width:100%;min-height:60px;font:inherit;font-size:19px;font-weight:800;background:#8c2f22;color:#fff;border:0;border-radius:10px;cursor:pointer">Hỏi thầy thêm · 10 điểm</button>';
  const savePending=q=>{try{if(isCrisis(q||""))localStorage.removeItem("dhtl_fu_pending");/*kiemKhach1624: khong giu cau khung hoang*/
 else localStorage.setItem("dhtl_fu_pending",JSON.stringify({q:q||"",queNums:queNums||null,page:"index.html",ts:Date.now()}));}catch(e){}};
  card.querySelectorAll(".fuLoginBtn").forEach(a=>a.addEventListener("click",()=>savePending(card.querySelector(".fuText").value.trim())));
  if(!needLogin){try{const pd=JSON.parse(localStorage.getItem("dhtl_fu_pending")||"null");
    if(pd&&pd.page==="index.html"&&pd.q&&Date.now()-pd.ts<86400000){card.querySelector(".fuText").value=pd.q;
      card.querySelector(".fuMsg").textContent="Câu con hỏi lúc nãy thầy giữ nguyên đây. Con bấm Hỏi thầy thêm là thầy trả lời tiếp nhé.";}}catch(e){}}
  let cardRef=null;
  const send=q=>{
    const msg0=card.querySelector(".fuMsg");
    if(busy){msg0.textContent="Thầy đang trả lời lượt trước, con chờ thầy một chút nhé.";msg0.scrollIntoView({behavior:"smooth",block:"center"});return;}
    q=(q||"").trim();
    const msg=card.querySelector(".fuMsg");
    if(!q){msg.textContent="Con ghi điều muốn hỏi thêm giúp thầy nhé.";card.querySelector(".fuText").focus();return;}
    if(isCrisis(q)){ask(q);return;}
    if(!token&&!localStorage.getItem("dhtl_session")){
      savePending(q);
      const lb=card.querySelector(".fuLoginBox");
      msg.textContent="Thầy giữ nguyên câu hỏi của con rồi. Con đăng nhập hoặc đăng ký ở hộp vàng phía trên nhé, khách mới được tặng 30 điểm.";
      (lb||msg).scrollIntoView({behavior:"smooth",block:"center"});return;}
    try{localStorage.removeItem("dhtl_fu_pending");}catch(e){}
    if(!cardRef)cardRef="fu"+Date.now().toString(36)+Math.random().toString(36).slice(2,10);
    const ref=cardRef;
    card.querySelector(".fuBtn").disabled=true;
    card.querySelectorAll(".fuSugg").forEach(b=>b.disabled=true);
    msg.textContent="Thầy đang trả lời, con chờ thầy một chút nhé.";
    card.scrollIntoView({behavior:"smooth",block:"center"});
    ask(q,false,false,false,{ref,queNums,card});
  };
  card.querySelector(".fuBtn").onclick=()=>send(card.querySelector(".fuText").value);
  card.querySelectorAll(".fuSugg").forEach(b=>b.onclick=()=>send(b.textContent));
  log.scrollTop=log.scrollHeight;
  return card;
}
function saveGuest(){history=cleanHist1624(history);/*kiemKhach1624: luu tru phia khach chi ban sach*/
 if(!token)try{localStorage.setItem("dhtl_guest_history",JSON.stringify(history.slice(-40)));}catch(e){}}

$("form").onsubmit=e=>{e.preventDefault();unlockAudio();const t=input.value.trim();if(!t)return;
  if(typeof liveOn!=="undefined"&&liveOn){cleanupLive(!liveHadTurn);talkOn=false;talkUi();setTalkStatus("Thầy đọc chữ con gõ đây.");}
  if(busy){setTalkStatus("Thầy đang trả lời, con chờ thầy một chút nhé.");return;}
  input.value="";input.style.height="auto";$("chips").style.display="none";ask(t);};
document.querySelectorAll("#chips button").forEach(b=>b.onclick=()=>{if(busy)return;$("chips").style.display="none";ask(b.textContent.trim());});
input.addEventListener("input",()=>{input.style.height="auto";input.style.height=Math.min(input.scrollHeight,130)+"px";
  if(!talkOn&&!busy&&input.value.trim())setState("listening");});
input.addEventListener("blur",()=>{if(!talkOn&&!busy&&state==="listening"&&!input.value.trim())setState("greeting");});

/* ---- Nói chuyện trực tiếp: máy trạng thái nghe -> gửi -> nghĩ -> nói -> nghe tiếp ----
   iPhone lessons (thầy test 10:18: chỉ nhận câu đầu): never reuse the mic
   stream or AudioContext across a playback; iOS mutes the old track and
   suspends the old context, so round 2 recorded silence. Every listen
   takes a fresh stream + fresh context, and the mic is fully released
   before the teacher speaks. Every state shows words to the customer,
   every failure says what happened and the loop recovers or offers retry. */
let talkOn=false,rec=null,mediaStream=null,mediaRec=null,audioCtx=null,emptyRounds=0,talkGen=0,failRounds=0,listening=false,micGrantedOnce=false,listenWaitSince=0,listenSince=0;
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const canRecord=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
function setTalkStatus(t){const e=$("talkStatus");if(e)e.textContent=t;}/*boLiveHoiThay1955*/
function talkUi(){
  const b=$("talkBtn");if(!b)return;
  b.textContent=talkOn?"":"";
  b.classList.toggle("on",talkOn);
  b.setAttribute("aria-pressed",String(talkOn));
}
function releaseMic(){
  if(mediaRec&&mediaRec.state!=="inactive"){try{mediaRec.stop();}catch(e){}}
  mediaRec=null;
  if(mediaStream){mediaStream.getTracks().forEach(t=>{try{t.stop();}catch(e){}});mediaStream=null;}
  if(audioCtx){const c=audioCtx;audioCtx=null;if(c!==talkCtx)c.close().catch(()=>{});}
}
function stopTalk(msg){
  talkOn=false;talkGen++;listening=false;talkUi();
  if(typeof stopLive==="function")stopLive();
  if(playSettle)playSettle();
  if(rec){try{rec.abort();}catch(e){}rec=null;}
  releaseMic();
  if("speechSynthesis" in window)speechSynthesis.cancel();
  speakGen++;
  if(teacherAudio){try{teacherAudio.pause();}catch(e){}}
  if($("talkLive"))$("talkLive").textContent="";
  setTalkStatus(msg||"");
  setState("ending");setTimeout(()=>{if(state==="ending")setState("greeting");},7000);
}
let talkCtx=null;
async function startTalk(){return;/*boLiveHoiThay1955 bo live: khong mo micro tren web*/
  unlockAudio(); speakGen++; if(playSettle)playSettle();
  /* iPhone: AudioContext must be created+resumed inside the tap itself.
     Created after awaiting the mic it stays suspended: Live then hears
     nothing and says nothing (thầy test 12:31 18/12). */
  try{
    if(!talkCtx)talkCtx=new (window.AudioContext||window.webkitAudioContext)();
    if(talkCtx.state!=="running")talkCtx.resume().catch(()=>{});
  }catch(e){}
  if(teacherAudio){try{teacherAudio.pause();}catch(e){}}
  if("speechSynthesis" in window)speechSynthesis.cancel();
  loadLazyMedia();
  if(!canRecord&&!SR){
    setTalkStatus("Máy của con chưa hỗ trợ nói trực tiếp. Con gõ chữ ở ô dưới, thầy vẫn nghe con nhé.");
    input.focus();return;
  }
  if(!sound){sound=true;localStorage.setItem("dhtl_sound","1");}
  talkOn=true;emptyRounds=0;failRounds=0;talkGen++;talkUi();prefetchFiller();
  $("chips").style.display="none";
  if(!liveOff&&canRecord&&window.WebSocket&&(window.AudioContext||window.webkitAudioContext))
    startLive(talkGen);
  else listen();
}
if($("talkBtn"))$("talkBtn").onclick=()=>{};/*boLiveHoiThay1955*/
document.addEventListener("visibilitychange",()=>{
  if(document.hidden||!talkOn)return;
  if(talkCtx&&talkCtx.state!=="running")talkCtx.resume().catch(()=>{});
  if(liveOn&&liveWs&&liveWs.readyState>1)liveFallback(liveGen);
  else if(!liveOn&&!listening&&!busy&&!speaking)listen();
});
/* Canh gac dut ket noi 20:50: dang noi chuyen ma khong nghe/khong nghi/
   khong noi/khong Live qua 6 giay la trang thai ket -> tu mo lai vong nghe,
   khong bao gio dut im lang. Chi nut Dung moi dung han. */
/* mobile-toi-online: mat mang bao loi thuong, co mang nghe tiep */
window.addEventListener("offline",()=>{if(talkOn)setTalkStatus("Mạng vừa mất, con chờ một chút nhé. Thầy vẫn ở đây.");});
window.addEventListener("online",()=>{if(talkOn&&!listening&&!busy&&!speaking){setTalkStatus("Mạng có lại rồi, thầy nghe con tiếp đây…");listen();}});
let idleSince=0;
setInterval(()=>{
  if(!talkOn){idleSince=0;return;}
  const liveBusy=(typeof liveOn!=="undefined"&&liveOn);
  /* Nghe ket qua 30 giay (micro treo, onend khong bao): mo lai vong nghe,
     khong de trang thai listening=true chan mai sau cau dau. */
  if(listening&&!liveBusy&&listenSince&&Date.now()-listenSince>30000){
    listening=false;listenSince=0;releaseMic();
    setTalkStatus("Thầy nghe con tiếp đây…");listen();return;}
  if(listening||busy||speaking||liveBusy){idleSince=0;return;}
  if(!idleSince){idleSince=Date.now();return;}
  if(Date.now()-idleSince>6000){idleSince=0;setTalkStatus("Thầy nghe con tiếp đây…");listen();}
},2000);

function listen(){return;/*boLiveHoiThay1955*/
  if(!talkOn||listening)return;
  const g=talkGen;
  if(busy||speaking){
    if(!listenWaitSince)listenWaitSince=Date.now();
    if(Date.now()-listenWaitSince>25000){speaking=false;busy=false;listenWaitSince=0;}
    else{setTimeout(()=>{if(g===talkGen)listen();},200);return;}
  }
  listenWaitSince=0;
  setState("listening");
  if($("talkLive"))$("talkLive").textContent="";
  setTalkStatus("Thầy đang nghe con nói đây…");
  listening=true;listenSince=Date.now();
  if(canRecord)listenRecord();else listenSR();
}
function heard(text){
  listening=false;
  text=(text||"").trim();
  if(!talkOn)return;
  if(!text){
    emptyRounds++;
    if(emptyRounds>=4){emptyRounds=0;
      setTalkStatus("Thầy vẫn đang nghe đây, con nói gần micro hơn một chút nhé, hoặc gõ chữ cho thầy.");}
    else setTalkStatus("Thầy chưa nghe rõ, con nói lại nhé…");
    const g=talkGen;setTimeout(()=>{if(g===talkGen)listen();},300);return;
  }
  emptyRounds=0;failRounds=0;
  if(busy){const g=talkGen;setTimeout(()=>{if(g===talkGen&&talkOn)heard(text);},700);return;}
  if($("talkLive"))$("talkLive").textContent="Con vừa nói: “"+text+"”";
  setTalkStatus("Thầy đang nghĩ…");
  ask(text,false,true);
}
function talkFail(msg){
  listening=false;
  if(!talkOn)return;
  failRounds++;
  const delay=failRounds>=3?2500:400;
  if(failRounds>=3)failRounds=0;
  setTalkStatus(msg+" Thầy nghe lại nhé…");
  const g=talkGen;setTimeout(()=>{if(g===talkGen)listen();},delay);
}
function listenSR(){
  const gen=talkGen;
  rec=new SR();rec.lang="vi-VN";rec.interimResults=true;rec.continuous=false;
  let finalText="",ended=false;
  rec.onresult=e=>{
    let interim="";
    for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];if(r.isFinal)finalText+=r[0].transcript;else interim+=r[0].transcript;}
    if($("talkLive"))$("talkLive").textContent=(finalText+interim)?"Con đang nói: “"+(finalText+interim).trim()+"”":"";
  };
  rec.onerror=e=>{
    if(!talkOn||gen!==talkGen)return;
    if(e.error==="not-allowed"||e.error==="service-not-allowed"){
      if(canRecord){rec=null;listenRecord();return;}
      stopTalk("Con chưa cho phép dùng micro. Con bấm cho phép trong trình duyệt rồi thử lại, hoặc gõ chữ cho thầy nhé.");input.focus();
    }
  };
  rec.onend=()=>{
    if(ended)return;ended=true;
    const t=finalText;rec=null;
    if(!talkOn||gen!==talkGen)return;
    heard(t);
  };
  setTimeout(()=>{if(!ended&&gen===talkGen&&talkOn){try{rec&&rec.stop();}catch(e){}}},15000);
  try{rec.start();}catch(e){rec=null;listening=false;if(canRecord){listening=true;listenRecord();}else{const g=talkGen;setTimeout(()=>{if(g===talkGen)listen();},600);}}
}
async function listenRecord(){
  const gen=talkGen;
  /* Dut sau cau dau 19/12: tha micro truoc khi thay noi roi xin lai ngoai
     cu cham bi iPhone tu choi/treo -> cau hai khong bao gio duoc nghe.
     Giu nguyen stream suot cuoc tro chuyen (chi dung ghi am), phat tieng
     xong track thuong tu bo tat tieng; cho bo tat 1,5 giay, van tat moi
     xin stream moi. Track chet han thi bo, xin moi. */
  let handed=mediaStream&&mediaStream.getAudioTracks().some(t=>t.readyState==="live");
  if(handed&&mediaStream.getAudioTracks().every(t=>t.muted)){
    await new Promise(res=>{
      const t=mediaStream.getAudioTracks()[0];let done=false;
      const fin=()=>{if(!done){done=true;res();}};
      if(t)t.onunmute=fin;setTimeout(fin,1500);});
    if(!talkOn||gen!==talkGen)return;
    handed=mediaStream&&mediaStream.getAudioTracks().some(t=>t.readyState==="live"&&!t.muted);
  }else handed=handed&&mediaStream.getAudioTracks().some(t=>t.readyState==="live"&&!t.muted);
  if(!handed){releaseMic();
  try{
    mediaStream=await Promise.race([navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}}),
      new Promise((_,rej)=>setTimeout(()=>rej(new Error("mic timeout")),20000))]);
  }catch(e){
    if(gen!==talkGen)return;
    if(micGrantedOnce){talkFail("Micro vừa bị ngắt, thầy mở lại nhé.");return;}
    stopTalk("Con chưa cho phép dùng micro. Con bấm cho phép trong trình duyệt rồi thử lại, hoặc gõ chữ cho thầy nhé.");input.focus();return;
  }}
  micGrantedOnce=true;
  if(!talkOn||gen!==talkGen){releaseMic();return;}
  const mime=["audio/mp4","audio/webm;codecs=opus","audio/webm","audio/ogg"].find(m=>{try{return MediaRecorder.isTypeSupported(m);}catch(e){return false;}})||"";
  const chunks=[];let spoke=false,silenceStart=0,maxRms=0,deadMic=false;const started=Date.now();
  try{mediaRec=mime?new MediaRecorder(mediaStream,{mimeType:mime,audioBitsPerSecond:32000}):new MediaRecorder(mediaStream,{audioBitsPerSecond:32000});}
  catch(e){releaseMic();talkFail("Máy của con chưa ghi âm được.");return;}
  const myRec=mediaRec;
  mediaRec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data);};
  mediaRec.onstop=async()=>{
    const type=myRec.mimeType||mime||"audio/mp4";
    mediaRec=null; /* giu stream micro, chi dung ghi: xem ghi chu tren */
    if(!talkOn||gen!==talkGen){releaseMic();return;}
    if(deadMic){releaseMic();talkFail("Micro chưa thu được tiếng, thầy mở lại nhé.");return;}
    const bytes=chunks.reduce((a,c)=>a+c.size,0);
    if(!chunks.length||(!spoke&&maxRms<0.008&&bytes<6000)){heard("");return;}
    setTalkStatus("Thầy đang nghe lại lời con…");
    try{
      const blob=new Blob(chunks,{type});
      const b64=await new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>res(String(fr.result).split(",")[1]||"");fr.onerror=rej;fr.readAsDataURL(blob);});
      const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),25000);
      const r=await fetch(API+"/agent/listen",{method:"POST",signal:ctrl.signal,headers:{"Content-Type":"application/json"},
        body:JSON.stringify({audio:b64,mime:type.split(";")[0]})});
      const d=await r.json().catch(()=>({}));clearTimeout(timer);/*kiemCheo1503*/
      if(!talkOn||gen!==talkGen)return;
      if(r.ok&&d.ok&&d.text)heard(d.text);
      else if(r.ok&&d.ok)heard("");
      else talkFail("Thầy chưa nghe rõ lời con.");
    }catch(e){if(talkOn&&gen===talkGen)talkFail("Thầy đang bận xem cho nhiều người, thầy chưa nghe được lời con.");}
  };
  try{mediaRec.start(250);}catch(e){releaseMic();talkFail("Máy của con chưa ghi âm được.");return;}
  setTimeout(()=>{if(mediaRec===myRec&&myRec.state!=="inactive"){try{myRec.stop();}catch(e){}}},35000); /* hard watchdog outside tick */
  /* Silence detection on a FRESH AudioContext, resumed explicitly. */
  try{
    audioCtx=talkCtx||new (window.AudioContext||window.webkitAudioContext)();
    if(audioCtx.state!=="running")await audioCtx.resume().catch(()=>{});
    if(audioCtx.state!=="running")throw new Error("ctx suspended");
    const src=audioCtx.createMediaStreamSource(mediaStream);
    const an=audioCtx.createAnalyser();an.fftSize=512;src.connect(an);
    myRec.addEventListener("stop",()=>{try{src.disconnect();an.disconnect();}catch(e){}},{once:true});
    const buf=new Uint8Array(an.frequencyBinCount);
    const tick=()=>{
      if(!talkOn||gen!==talkGen||mediaRec!==myRec||myRec.state==="inactive")return;
      an.getByteTimeDomainData(buf);
      let sum=0;for(const v of buf){const d=(v-128)/128;sum+=d*d;}
      const rms=Math.sqrt(sum/buf.length),now=Date.now();
      if(rms>maxRms)maxRms=rms;
      if(handed&&now-started>3500&&maxRms<0.0015){deadMic=true;try{myRec.stop();}catch(e){}return;}
      if(rms>0.012){spoke=true;silenceStart=0;if($("talkLive"))$("talkLive").textContent="Thầy nghe thấy con rồi, con cứ nói tiếp…";}
      else if(spoke){if(!silenceStart)silenceStart=now;
        if(now-silenceStart>1100){try{myRec.stop();}catch(e){}return;}}
      if(now-started>30000||(!spoke&&now-started>10000)){try{myRec.stop();}catch(e){}return;}
      setTimeout(tick,60);
    };
    tick();
  }catch(e){
    /* No analyser: record a fixed 8s, then send whatever was said. */
    setTimeout(()=>{if(mediaRec===myRec&&myRec.state!=="inactive"){spoke=true;try{myRec.stop();}catch(x){}}},8000);
  }
}

/* ---- Gemini Live: nghe-nói tức thì, ngắt lời được ----
   Ưu tiên khi bấm Nói chuyện. Máy chủ cấp token tạm đã khóa lời dặn
   vị thầy (khóa thật không xuống máy khách) và đếm hạn mức phiên mỗi
   ngày. Hết hạn mức hoặc Live lỗi: tự chuyển đường nghe-gửi-nói cũ,
   khách chỉ thấy thầy vẫn đang nghe. ?live=off tắt để kiểm dự phòng. */
let liveOn=false,liveWs=null,liveStream=null,liveCtx=null,liveSrc=null,liveProc=null,
    liveLease="",liveGen=0,liveReady=false,liveIn="",liveOut="",liveSources=new Set(),
    liveNextPlay=0,livePing=null,liveServerHeard=false,liveSpeechAt=0,liveCapTimer=null,liveSwitchAfterTurn=false,liveCrisisDone=false,liveHadTurn=false,
    liveServerAt=0,liveLoudStart=0,liveLoudLast=0,liveAudioAt=0,liveWatch=null,liveGoAwayAt=0,liveProcAt=0,liveMutedSince=0,liveTurnDone=false;
const liveOff=(()=>{try{return new URLSearchParams(location.search).get("live")==="off";}catch(e){return false;}})();

function queFigure(q){
 if(!q||!q.chu)return "";
 function col(h){
  var green=h.tone==="thuan";
  var lines=h.lines.slice().reverse().map(function(v,i){
   var pos=6-i, mv=(h===q.chu&&pos===q.moving);
   var bar=v?'<span style="display:block;height:7px;border-radius:3px;background:'+(mv?"#b3261e":"#2b2118")+'"></span>'
     :'<span style="display:flex;gap:8px"><i style="flex:1;height:7px;border-radius:3px;background:'+(mv?"#b3261e":"#2b2118")+'"></i><i style="flex:1;height:7px;border-radius:3px;background:'+(mv?"#b3261e":"#2b2118")+'"></i></span>';
   return '<div style="position:relative;margin:5px 0">'+bar+(mv?'<span style="position:absolute;right:-13px;top:-3px;color:#b3261e;font-size:13px">●</span>':"")+'</div>';
  }).join("");
  return '<div style="flex:1;min-width:0;background:'+(green?"#eef6ee":"#fdf0ee")+';border:1px solid '+(green?"#9dbf9d":"#dfa49d")+';border-radius:10px;padding:10px 12px">'
   +'<div style="font-weight:800;font-size:15px">'+h.nhan+'</div>'
   +'<div style="font-size:13px;color:#5a4a38;margin-bottom:6px">'+h.ten+'</div>'
   +'<div style="padding-right:12px">'+lines+'</div>'
   +'<div style="margin-top:7px;font-size:13px;font-weight:700;color:'+(green?"#1e6b2e":"#b3261e")+'">'+(green?"Thuận":"Lưu ý")+'</div></div>';
 }
 return '<div style="display:flex;gap:8px;margin:14px 0" role="img" aria-label="Ba chặng quá khứ hiện tại tương lai">'
  +col(q.chu)+col(q.ho)+col(q.bien)+'</div>'
  +'<p class="note">Chấm đỏ là chỗ đang chuyển. Xanh là thuận, đỏ là chỗ cần lưu ý.</p>';
}

function castDetailClient(a,b){
  const EL=["","Kim","Kim","Hoả","Mộc","Mộc","Thuỷ","Thổ","Thổ"];
  const GEN={Kim:"Thuỷ",Thuỷ:"Mộc",Mộc:"Hoả",Hoả:"Thổ",Thổ:"Kim"};
  const CTL={Kim:"Mộc",Mộc:"Thổ",Thổ:"Thuỷ",Thuỷ:"Hoả",Hoả:"Kim"};
  const up=a%8||8,lo=b%8||8,mv=(a+b)%6||6,ta=mv<=3?up:lo,su=mv<=3?lo:up;
  const kind=EL[su]===EL[ta]?"ngang":GEN[EL[su]]===EL[ta]?"duoc_nuoi"
    :GEN[EL[ta]]===EL[su]?"hao_suc":CTL[EL[ta]]===EL[su]?"chu_dong":"bi_ep";
  const REL={
    ngang:["ngang sức, có người cùng cảnh hỗ trợ","thế cân bằng, chưa bên nào lấn hẳn bên nào, kết quả nghiêng về phía chuẩn bị kỹ hơn","người cùng cảnh, đồng nghiệp hoặc người từng qua việc giống vậy","đừng tự gánh một mình và đừng so mình với người khác","tiến đều từng bước, chốt khi đã có người cùng xem lại"],
    duoc_nuoi:["việc đang nuôi dưỡng, thuận cho con","thế thuận, việc này có chỗ đỡ cho con, càng làm đúng nhịp càng nhẹ","người có kinh nghiệm, người lớn tuổi hoặc người đang giữ nguồn lực con cần","đừng ỷ thuận mà bỏ qua giấy tờ, cam kết và lời hứa nhỏ","tiến được, ưu tiên làm sớm phần việc cần người đỡ"],
    hao_suc:["con đang hao sức cho việc này","con đang bỏ sức nhiều hơn phần nhận lại, làm lâu dễ mệt và nản","người đang nhận phần lợi từ công sức của con, và giới hạn sức của chính con","đừng nhận thêm việc, đừng hứa quá sức, đừng chi tiền để giữ thể diện","chậm lại, cắt bớt phần không cần, chỉ tiến khi có điều kiện rõ ràng"],
    chu_dong:["con nắm thế chủ động hơn việc","con có tay trên nếu giữ bình tĩnh, việc này nghe theo cách con dẫn dắt","người đang chờ con quyết, và người có thể phản ứng mạnh nếu con nói quá thẳng","đừng ép người khác vào đường cùng, đừng thắng bằng lời nặng","tiến được, con nên là người mở lời và đặt mốc rõ ràng"],
    bi_ep:["việc đang ép con, cần chậm và chắc","thế đang chèn ép, càng vội càng dễ sai, cần giữ mình trước khi tính chuyện thắng","người có quyền quyết hoặc người đang gây áp lực trực tiếp lên con","đừng đối đầu lúc nóng, đừng ký, đừng chuyển tiền, đừng hứa khi chưa rõ điều kiện","chậm lại, chờ qua nhịp căng rồi mới chốt việc lớn"]
  }[kind];
  const chang=mv<=2?"việc còn ở chặng đầu, nền chưa chắc, điều quan trọng là thăm dò và chuẩn bị, chưa nên dồn hết sức"
    :mv<=4?"việc đang ở chặng giữa, đã có chuyển động thật, một quyết định lúc này làm hướng đi đổi rõ"
    :"việc đã gần chặng cuối của một vòng, sắp tới lúc phải chốt hoặc buông, kéo dài thêm chỉ hao sức";
  const TRI_L=[null,[1,1,1],[1,1,0],[1,0,1],[1,0,0],[0,1,1],[0,1,0],[0,0,1],[0,0,0]];
  const TINH=[null,"cứng rắn, muốn dẫn đầu","vui vẻ, lời nói và trao đổi","sáng rõ, cần được công nhận","chuyển động bất ngờ, khởi đầu mạnh","mềm dẻo, lan tỏa từ từ","sâu, nhiều chỗ chưa rõ","dừng lại, chắc chắn, giữ giới hạn","nhẫn nại, nuôi dưỡng, chậm mà bền"];
  const triOfL=l=>TRI_L.findIndex(t=>t&&t.join("")===l.join(""));
  const linesL=[...TRI_L[lo],...TRI_L[up]];
  const hoLoL=triOfL([linesL[1],linesL[2],linesL[3]]),hoUpL=triOfL([linesL[2],linesL[3],linesL[4]]);
  const bienL=linesL.slice();bienL[mv-1]=bienL[mv-1]?0:1;
  const bienSuL=mv<=3?triOfL(bienL.slice(0,3)):triOfL(bienL.slice(3));
  const hoTheL=mv<=3?hoUpL:hoLoL,hoSuL=mv<=3?hoLoL:hoUpL;
  const kindOfL=(t,u)=>EL[u]===EL[t]?"ngang sức, có chỗ dựa cùng cảnh":GEN[EL[u]]===EL[t]?"được nâng đỡ, thuận cho con":GEN[EL[t]]===EL[u]?"con hao sức nhiều hơn phần nhận lại":CTL[EL[t]]===EL[u]?"con nắm thế chủ động nếu giữ bình tĩnh":"bị chèn ép, càng vội càng dễ sai";
  return {quan_he:REL[0],the:REL[1],nguoi_de_y:REL[2],dieu_can_tranh:REL[3],nhip:REL[4],chang:chang,
    qua_khu:"Nền việc đã hình thành tới nay: phía con mang tính "+TINH[ta]+"; phía việc mang tính "+TINH[su]+". Quan hệ gốc là "+kindOfL(ta,su)+".",
    hien_tai:"Điều đang diễn ra bên trong lúc này: mặt gần con nhất mang tính "+TINH[hoTheL]+" ("+kindOfL(ta,hoTheL)+"); mặt phía việc mang tính "+TINH[hoSuL]+" ("+kindOfL(ta,hoSuL)+"). Mặt gần con nặng hơn.",
    tuong_lai:"Hướng kết về sau: việc đổi sang tính "+TINH[bienSuL]+", quan hệ với con thành "+kindOfL(ta,bienSuL)+".",
    thoi_diem:(kind==="bi_ep"||kind==="hao_suc")
      ?"hôm nay chỉ nên làm việc nhỏ, việc chốt lớn để sau vài ngày khi đã rõ thêm thông tin"
      :"tuần này là lúc tiến từng bước rõ ràng, đừng để việc treo quá lâu"};
}
function mergeFrag(acc,frag){
  if(!frag)return acc;
  return acc&&frag.startsWith(acc)?frag:acc+frag;
}
function liveStopPlayback(){
  for(const s of liveSources){try{s.stop();}catch(e){}}
  liveSources.clear();liveNextPlay=0;speaking=false;
}
function cleanupLive(refund){
  liveOn=false;liveReady=false;
  if(livePing){clearInterval(livePing);livePing=null;}
  if(liveWatch){clearInterval(liveWatch);liveWatch=null;}
  if(liveCapTimer){clearTimeout(liveCapTimer);liveCapTimer=null;}
  liveStopPlayback();
  if(liveProc){try{liveProc.disconnect();}catch(e){}liveProc=null;}
  if(liveSrc){try{liveSrc.disconnect();}catch(e){}liveSrc=null;}
  if(liveStream){liveStream.getTracks().forEach(t=>{try{t.stop();}catch(e){}});liveStream=null;}
  if(liveCtx){const c=liveCtx;liveCtx=null;if(c!==talkCtx)c.close().catch(()=>{});}
  if(liveWs){const w=liveWs;liveWs=null;try{w.close(1000);}catch(e){}}
  if(liveLease){const lease=liveLease;liveLease="";
    fetch(API+"/agent/live/end",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({lease,refund:!!refund}),keepalive:true}).catch(()=>{});}
}
function stopLive(){liveGen++;cleanupLive();}
function liveFallback(gen){
  if(gen!==liveGen||!talkOn)return;
  /* Dut duong truc tiep giua chung: loi con da noi khong duoc mat.
     Chua co loi dap thi mang thang loi do sang duong du phong; da dap
     mot phan thi chot luot roi nghe tiep. Stream micro chi ban giao khi
     chua phat tieng nao (iOS tat track da qua phat tieng). */
  let pending=liveIn.trim();
  const partialOut=liveOut.trim();
  if(partialOut){liveFinalizeTurn();pending="";}
  const hand=(!partialOut&&liveStream&&liveStream.getAudioTracks().some(t=>t.readyState==="live"&&!t.muted))?liveStream:null;
  if(hand)liveStream=null;
  cleanupLive(!liveHadTurn);
  liveIn="";liveOut="";
  if(pending){
    if(hand)hand.getTracks().forEach(t=>{try{t.stop();}catch(e){}});
    setTalkStatus("Thầy nghe con rồi, thầy nghĩ một chút…");
    ask(pending,false,true);
    return;
  }
  if(hand)mediaStream=hand;
  listening=false;
  setTalkStatus("Thầy đang nghe con nói đây…");
  if(fillerBlob&&sound){
    Promise.race([playBlob(fillerBlob,speakGen).catch(()=>{}),
      new Promise(r=>setTimeout(r,1600))]).then(()=>{if(talkOn)listen();});
  }else listen();
}
function liveWatchTick(myGen){
  if(myGen!==liveGen||!liveOn||!talkOn)return;
  const now=Date.now();
  if(liveCtx&&liveCtx.state!=="running")liveCtx.resume().catch(()=>{});
  if(liveWs&&liveWs.readyState>1){liveFallback(myGen);return;}
  /* Dut sau cau dau 19/12: iPhone phat tieng xong tat track micro / treo
     AudioContext, onaudioprocess dung han ma khong bao loi -> thay noi
     vao khoang khong, watchdog cu chi canh khi con noi ro nen khong bat.
     Nhip tim micro: qua 4 giay khong co mau tieng thi thu hoi sinh,
     qua 7 giay hoac track chet/tat tieng keo dai thi chuyen du phong
     mang nguyen loi con, khong dut im lang. */
  const ltrack=liveStream&&liveStream.getAudioTracks()[0];
  if(liveReady&&ltrack&&ltrack.readyState!=="live"){liveFallback(myGen);return;}
  if(liveReady&&ltrack&&ltrack.muted&&!speaking){
    if(!liveMutedSince)liveMutedSince=now;
    else if(now-liveMutedSince>2500){liveFallback(myGen);return;}
  }else liveMutedSince=0;
  if(liveReady&&liveProcAt&&now-liveProcAt>4000){
    if(liveCtx&&liveCtx.state!=="running")liveCtx.resume().catch(()=>{});
    if(now-liveProcAt>7000){liveFallback(myGen);return;}
  }
  /* Tieng da phat het ma onended khong bao (iOS treo context):
     tra trang thai ve nghe, khong ket "dang tra loi" mai. */
  if(speaking&&liveCtx&&liveNextPlay&&liveNextPlay<=liveCtx.currentTime+0.05&&now-liveAudioAt>3500){
    speaking=false;liveSources.clear();
    if(liveSwitchAfterTurn){liveFallback(myGen);return;}
    setState("listening");setTalkStatus("Thầy đang nghe con nói đây…");
  }
  if(liveSwitchAfterTurn&&liveGoAwayAt&&now-liveGoAwayAt>5000&&!speaking){liveFallback(myGen);return;}
  /* Con da noi ro, da im, may chu khong hoi am tu luc con noi:
     duong truc tiep hong ngam o bat ky luot nao, chuyen du phong. */
  if(liveLoudStart&&now-liveLoudLast>3500&&liveServerAt<liveLoudStart&&now-liveLoudStart>7000){liveFallback(myGen);return;}
  /* Chu con noi da ve, thay im qua lau chua dap. */
  if(liveIn.trim()&&!liveOut.trim()&&liveServerAt&&now-liveServerAt>10000){liveFallback(myGen);return;}
}
function livePlayPcm(b64){
  if(!liveCtx)return;
  const bin=atob(b64),n=Math.floor(bin.length/2);
  if(n<=2)return;
  const buf=liveCtx.createBuffer(1,n,24000),ch=buf.getChannelData(0);
  for(let i=0;i<n;i++){
    let v=bin.charCodeAt(i*2)|(bin.charCodeAt(i*2+1)<<8);
    if(v>=32768)v-=65536;
    ch[i]=v/32768;
  }
  const src=liveCtx.createBufferSource();src.buffer=buf;
  src.connect(liveCtx.destination);
  const at=Math.max(liveCtx.currentTime+0.02,liveNextPlay);
  src.start(at);liveNextPlay=at+buf.duration;
  liveSources.add(src);speaking=true;liveAudioAt=Date.now();setState("answer");
  setTalkStatus("Thầy đang trả lời con, con cứ nói chen vào cũng được…");
  src.onended=()=>{liveSources.delete(src);
    if(!liveSources.size){speaking=false;
      if(liveOn&&talkOn){
        /* Phat tieng xong kiem micro con song khong: chet thi chuyen
           du phong ngay, khong de con noi cau hai vao khoang khong. */
        const t=liveStream&&liveStream.getAudioTracks()[0];
        if(liveTurnDone&&(!t||t.readyState!=="live"||t.muted||
           (liveProcAt&&Date.now()-liveProcAt>4000))){liveFallback(liveGen);return;}
        if(liveCtx&&liveCtx.state!=="running")liveCtx.resume().catch(()=>{});
        setState("listening");
        setTalkStatus("Thầy đang nghe con nói đây…");}}};
}
function liveFinalizeTurn(){
  const u=liveIn.trim(),m=liveOut.trim();liveIn="";liveOut="";
  if($("talkLive"))$("talkLive").textContent="";
  if(!u&&!m)return;
  if(isCrisis(u)){/*kiemKhach1624: live khung hoang khong luu/gui*/
    showCrisis1624();addMsg("user",u);
    addMsg("model","Thầy ở đây với con. Xin con gọi 115 ngay, hoặc gọi một người thân tới bên con lúc này nhé.");
    turns++;return;}
  if(u){addMsg("user",u);history.push({role:"user",text:u});}
  if(m){addMsg("model",m);history.push({role:"model",text:m});lastSpoken=m;}
  turns++;saveGuest();
  if(token&&m)fetch(API+"/agent/live/turn",{method:"POST",
    headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},
    body:JSON.stringify({userText:u,modelText:m})}).catch(()=>{});
  if(!token&&turns===3)addMsg("model","Con đăng nhập ở nút phía dưới nhé, để lần sau ghé lại thầy vẫn nhớ chuyện của con.");
}
function liveCrisis(){
  if(liveCrisisDone)return;liveCrisisDone=true;
  const u=liveIn.trim();
  stopTalk("Thầy dừng nghe ở đây để con gọi 115 hoặc người thân ngay nhé.");
  showCrisis1624();/*kiemKhach1624*/
  if(u)addMsg("user",u);
  const reply="Thầy ở đây với con. Xin con gọi 115 ngay, hoặc gọi một người thân tới bên con lúc này nhé.";
  addMsg("model",reply);
  speak(reply);
}
async function startLive(gen){return;/*boLiveHoiThay1955*/
  const myGen=++liveGen;
  liveCrisisDone=false;liveSwitchAfterTurn=false;liveIn="";liveOut="";liveHadTurn=false;liveServerHeard=false;liveSpeechAt=0;
  liveServerAt=0;liveLoudStart=0;liveLoudLast=0;liveAudioAt=0;liveGoAwayAt=0;liveProcAt=0;liveMutedSince=0;liveTurnDone=false;
  setTalkStatus("Thầy đang mở đường nghe, con chờ thầy một chút…");
  /* Mic + Live token in PARALLEL (was serial: mic wait, then token wait,
     then socket — the customer felt every step). Mic is still requested
     inside the tap for iPhone; the token fetch runs alongside it. */
  const micP=Promise.race([
      navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}}),
      new Promise((_,rej)=>setTimeout(()=>rej(new Error("mic timeout")),20000))]);
  const tokP=(async()=>{
    const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),6000);
    const headers={"Content-Type":"application/json"};
    if(token)headers.Authorization="Bearer "+token;
    try{
      const r=await fetch(API+"/agent/live/token",{method:"POST",headers,signal:ctrl.signal,
        body:JSON.stringify({history:history.slice(-8),
          birth:(()=>{try{return JSON.parse(localStorage.getItem("dhtl_birth")||"null")}catch(e){return null}})()})});
      const tok=await r.json().catch(()=>null);
      if(!r.ok||!tok||!tok.ok||!tok.token)throw new Error("live gate");
      return tok;
    }finally{clearTimeout(timer);}
  })();
  tokP.catch(()=>{});
  try{liveStream=await micP;micGrantedOnce=true;}
  catch(e){
    if(myGen!==liveGen||!talkOn)return;
    stopTalk("Con chưa cho phép dùng micro. Con bấm cho phép trong trình duyệt rồi thử lại, hoặc gõ chữ cho thầy nhé.");
    input.focus();return;
  }
  if(myGen!==liveGen||!talkOn){cleanupLive();return;}
  try{
    liveCtx=talkCtx||new (window.AudioContext||window.webkitAudioContext)();
    if(liveCtx.state!=="running")await liveCtx.resume().catch(()=>{});
    if(liveCtx.state!=="running")throw new Error("ctx suspended");
  }catch(e){liveFallback(myGen);return;}
  let tok=null;
  try{tok=await tokP;}catch(e){liveFallback(myGen);return;}
  if(myGen!==liveGen||!talkOn){cleanupLive();return;}
  liveLease=tok.lease||"";
  liveOn=true;
  const ws=new WebSocket("wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token="+tok.token);
  liveWs=ws;
  const setupTimer=setTimeout(()=>{if(!liveReady)liveFallback(myGen);},8000);
  ws.onopen=()=>{
    if(myGen!==liveGen)return;
    /* Máy chủ không luôn gửi setupComplete khi setup đã khóa trong
       token (kiểm thật 18/12): gửi setup rồi nghe ngay, không chờ. */
    ws.send(JSON.stringify({setup:{model:"models/"+(tok.model||"gemini-4-live"),
      generationConfig:{responseModalities:["AUDIO"],
        speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:"Charon"}}}},
      inputAudioTranscription:{},outputAudioTranscription:{}}}));
    clearTimeout(setupTimer);
    liveReady=true;setState("listening");
    setTalkStatus("Thầy đang nghe con nói đây…");
    liveStartMic(myGen);
    liveServerAt=Date.now();
    liveWatch=setInterval(()=>liveWatchTick(myGen),1000);
    livePing=setInterval(()=>{
      if(liveLease)fetch(API+"/agent/live/ping",{method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({lease:liveLease})}).catch(()=>{});
    },120000);
    liveCapTimer=setTimeout(()=>{
      if(speaking||liveOut){liveSwitchAfterTurn=true;liveGoAwayAt=Date.now();}
      else liveFallback(myGen);
    },8.5*60000);
  };
  ws.onerror=()=>{clearTimeout(setupTimer);liveFallback(myGen);};
  ws.onclose=()=>{clearTimeout(setupTimer);
    if(myGen===liveGen&&talkOn&&liveOn)liveFallback(myGen);};
  ws.onmessage=async ev=>{
    if(myGen!==liveGen||!talkOn)return;
    let m;try{m=JSON.parse(typeof ev.data==="string"?ev.data:await ev.data.text());}catch(e){return;}
    liveServerAt=Date.now();
    if(m.setupComplete){liveReady=true;return;}
    if(m.toolCall){
      setState("casting");
      for(const fc of m.toolCall.functionCalls||[]){
        const a=Number(fc.args&&fc.args.so_mot),b=Number(fc.args&&fc.args.so_hai);
        const det=(a>0&&b>0)?castDetailClient(a,b):{quan_he:"chưa rõ hai con số, con nhắc lại giúp thầy"};
        try{ws.send(JSON.stringify({toolResponse:{functionResponses:[{
          name:fc.name,id:fc.id,response:{result:det}}]}}));}catch(e){}
      }
      return;
    }
    if(m.goAway){liveSwitchAfterTurn=true;liveGoAwayAt=Date.now();return;}
    const sc=m.serverContent;if(!sc)return;liveServerHeard=true;
    if(sc.inputTranscription&&sc.inputTranscription.text){
      liveTurnDone=false;
      liveIn=mergeFrag(liveIn,sc.inputTranscription.text);
      if($("talkLive"))$("talkLive").textContent="Con đang nói: “"+liveIn.trim()+"”";
      if(!speaking)setState(/(xem|gieo|quẻ|hai số)/i.test(liveIn)&&/\d+\D+\d+/.test(liveIn)?"casting":"listening");
      if(isCrisis(liveIn)){liveCrisis();return;}
    }
    if(sc.outputTranscription&&sc.outputTranscription.text){
      liveOut=mergeFrag(liveOut,sc.outputTranscription.text);
      if($("talkLive"))$("talkLive").textContent=liveOut.trim();
    }
    if(sc.interrupted){liveStopPlayback();setState("listening");
      setTalkStatus("Thầy đang nghe con nói đây…");}
    for(const part of (sc.modelTurn&&sc.modelTurn.parts)||[]){
      if(part.inlineData&&part.inlineData.data)livePlayPcm(part.inlineData.data);
    }
    if(sc.turnComplete){
      liveHadTurn=true;liveTurnDone=true;liveLoudStart=0;liveServerAt=Date.now();
      liveFinalizeTurn();
      if(liveSwitchAfterTurn){liveFallback(myGen);return;}
      if(!speaking){setState("listening");
        setTalkStatus("Thầy đang nghe con nói đây…");}
    }
  };
}
function liveStartMic(myGen){
  if(!liveCtx||!liveStream)return;
  liveSrc=liveCtx.createMediaStreamSource(liveStream);
  liveProc=liveCtx.createScriptProcessor(2048,1,1);
  const inRate=liveCtx.sampleRate,ratio=inRate/16000;
  let pending=[];
  liveProcAt=Date.now();
  liveProc.onaudioprocess=e=>{
    liveProcAt=Date.now();
    if(myGen!==liveGen||!liveOn||!liveWs||liveWs.readyState!==1)return;
    const ch=e.inputBuffer.getChannelData(0);
    /* Khach da noi ro ma may chu im lang 7 giay: Live hong ngam, chuyen
       duong du phong ngay thay vi de khach noi vao khoang khong. */
    let sum=0;for(let i=0;i<ch.length;i+=8)sum+=ch[i]*ch[i];
    if(Math.sqrt(sum/(ch.length/8))>0.012){
      const now=Date.now();
      if(!liveLoudStart||now-liveLoudLast>2500)liveLoudStart=now;
      liveLoudLast=now;liveSpeechAt=now;
    }
    for(let i=0;i<ch.length;i+=ratio){
      const v=Math.max(-1,Math.min(1,ch[Math.floor(i)]));
      pending.push(v<0?v*32768:v*32767);
    }
    while(pending.length>=1280){
      const chunk=pending.splice(0,1280);
      let bin="";
      for(let i=0;i<chunk.length;i+=512){
        const part=chunk.slice(i,i+512);
        const bytes=new Uint8Array(part.length*2);
        part.forEach((v,j)=>{const n=Math.round(v);bytes[j*2]=n&255;bytes[j*2+1]=(n>>8)&255;});
        bin+=String.fromCharCode.apply(null,bytes);
      }
      try{liveWs.send(JSON.stringify({realtimeInput:{audio:{
        data:btoa(bin),mimeType:"audio/pcm;rate=16000"}}}));}catch(err){}
    }
  };
  liveSrc.connect(liveProc);
  /* ScriptProcessor cần nối tới đích mới chạy; qua gain 0 để không vọng. */
  const mute=liveCtx.createGain();mute.gain.value=0;
  liveProc.connect(mute);mute.connect(liveCtx.destination);
}


function authUi(){
  $("authForm").hidden=!!token;$("authDone").hidden=!token;
  $("authTitle").textContent=token?"Thầy đang nhớ con":"Đăng nhập để thầy nhớ con";
}
$("authClose").onclick=()=>$("authDlg").close();
async function auth(path){
  const email=$("email").value.trim(),password=$("password").value;
  $("authMsg").textContent="";
  if(!email||password.length<8){$("authMsg").textContent="Con nhập email và mật khẩu từ 8 ký tự nhé.";return;}
  try{
    const r=await fetch(API+path,{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({email,password})});
    const d=await r.json().catch(()=>({}));
    if(!r.ok||!d.token)throw new Error(d.error||"auth");
    token=d.token;localStorage.setItem("dhtl_session",token);
    authUi();$("authDlg").close();await loadHistory(true);
  }catch(e){
    $("authMsg").textContent=path.includes("register")
      ?"Email này có thể đã có tài khoản, con thử đăng nhập nhé."
      :"Email hoặc mật khẩu chưa đúng, con kiểm lại nhé.";
  }
}
$("loginBtn").onclick=()=>auth("/auth/login");
$("registerBtn").onclick=()=>auth("/auth/register");
$("logoutBtn").onclick=async()=>{try{await fetch(API+"/auth/logout",{method:"POST",headers:{Authorization:"Bearer "+token}});}catch(e){}
  token="";history=[];log.innerHTML="";
  ["dhtl_session","dhtl_account","dhtl_guest_history","dhtl_birth"].forEach(k=>localStorage.removeItem(k));
  authUi();$("authDlg").close();
  addMsg("model","Chào con thân mến. Thầy đã quên chuyện cũ trên máy này. Hôm nay lòng con thế nào?");};
$("wipeBtn").onclick=async()=>{
  if(!confirm("Xoá toàn bộ điều thầy nhớ về con? Việc này không khôi phục được."))return;
  try{await fetch(API+"/agent/history",{method:"DELETE",headers:{Authorization:"Bearer "+token}});}catch(e){}
  history=[];log.innerHTML="";localStorage.removeItem("dhtl_guest_history");localStorage.removeItem("dhtl_birth");
  $("authDlg").close();
  addMsg("model","Chào con thân mến. Thầy đã quên hết chuyện cũ như con dặn. Hôm nay lòng con thế nào?");
};
async function loadHistory(justLoggedIn){
  if(!token)return false;
  try{
    const r=await fetch(API+"/agent/history",{headers:{Authorization:"Bearer "+token}});
    if(!r.ok)return false;
    const d=await r.json();
    if(d.ok&&Array.isArray(d.messages)&&d.messages.length){
      const msgs=cleanHist1624(d.messages);/*kiemKhach1624*/
      const guest=justLoggedIn?cleanHist1624(history).filter(h=>!msgs.some(m=>m.text===h.text)):[];
      log.innerHTML="";history=msgs.concat(guest);
      msgs.forEach(m=>addMsg(m.role,m.text,true));
      guest.forEach(m=>addMsg(m.role,m.text));
      addMsg("model","Chào con thân mến, con quay lại rồi. Thầy vẫn nhớ chuyện của mình. Hôm nay lòng con thế nào?");
      return true;
    }
  }catch(e){}
  if(justLoggedIn)addMsg("model","Chào con thân mến. Từ nay thầy sẽ nhớ chuyện của con. Hôm nay lòng con thế nào?");
  return false;
}
(async()=>{
  authUi();
  if(!document.querySelector(".stage")){
    try{const q=new URLSearchParams(location.search).get("hoi");
      if(q){location.replace("hoi-thay.html?hoi="+encodeURIComponent(q.slice(0,300)));return;}}catch(e){}
    if(token){try{const r=await fetch(API+"/agent/history",{headers:{Authorization:"Bearer "+token}});
      const d=await r.json().catch(()=>null);
      if(d&&d.ok&&Array.isArray(d.messages))history=cleanHist1624(d.messages);}catch(e){}}/*kiemKhach1624*/
    else{try{const g=cleanHist1624(JSON.parse(localStorage.getItem("dhtl_guest_history")||"[]"));
      history=g;localStorage.setItem("dhtl_guest_history",JSON.stringify(g.slice(-40)));}catch(e){}}
    return;
  }
  if(token&&await loadHistory(false))return;
  try{
    const g=cleanHist1624(JSON.parse(localStorage.getItem("dhtl_guest_history")||"[]"));/*kiemKhach1624*/
    try{localStorage.setItem("dhtl_guest_history",JSON.stringify(g.slice(-40)));}catch(e){}
    if(g.length){
      history=g;g.forEach(m=>addMsg(m.role,m.text,true));
      addMsg("model","Chào con thân mến, con quay lại rồi. Hôm nay lòng con thế nào?");
      return;
    }
  }catch(e){}
  addMsg("model","Chào con thân mến. Con hãy kể ra những điều trong lòng, thầy đang lắng nghe đây.");
  try{const q=new URLSearchParams(location.search).get("hoi");
    if(q){input.value=q.slice(0,300);input.focus();}}catch(e){}
})();
/* Ban phim dien thoai: khung thay thu nho, o ke + nut gui luon thay. */
(function(){
  const vv=window.visualViewport;if(!vv)return;
  const apply=()=>{
    document.documentElement.style.setProperty("--vvh",vv.height+"px");
    document.body.classList.toggle("kb",vv.height<window.innerHeight*0.78);
    if(document.body.classList.contains("kb"))log.scrollTop=log.scrollHeight;
  };
  vv.addEventListener("resize",apply);vv.addEventListener("scroll",apply);apply();
})();
