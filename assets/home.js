/*pagespeedTrietDe1358: ma trang chu tach khoi ./, tai song song + nho dem, thu tu chay giu nguyen*/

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
        birth:null/*riengTuHoSo2214: mac dinh khong gui ho so ngay sinh, trang chu khong co o dong y*/})});
    const d=await r.json().catch(()=>({}));clearTimeout(timer);/*kiemCheo1503*/
    if(r.ok&&d.ok&&d.text){reply=d.text;replyQue=d.que||null;
      if(fu&&typeof d.balance==="number"){fu.balance=d.balance;fu.charged=d.charged;
        try{const a=JSON.parse(localStorage.getItem("dhtl_account")||"null")||{};a.points=d.balance;localStorage.setItem("dhtl_account",JSON.stringify(a));}catch(e){}}}
    else if(fu&&(d.error==="insufficient"||d.error==="auth_required")){
      wait.remove();$("send").disabled=false;busy=false;
      if(history.length&&history[history.length-1].role==="user")history.pop();
      const m=addMsg("model","");
      m.innerHTML=d.error==="insufficient"
        ?"Con còn "+(typeof d.balance==="number"?d.balance:0)+" điểm, chưa đủ 10 điểm cho lượt hỏi thêm này. Con vào mục Điểm xem số dư và nhận điểm miễn phí rồi hỏi thầy tiếp nhé. <a href=\"diem\">Vào mục Điểm</a>"
        :"Con đăng nhập giúp thầy nhé, khách mới được tặng 30 điểm để hỏi thêm, hỏi được 3 lượt. <a href=\"tai-khoan\">Đăng nhập / Đăng ký</a>";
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
/*xinXamTren95_0625: the xin xam Quan Am tat dinh phia trang cho duong A/B tien tieng Viet - giay trich nguyen van dung ten o dieu kien/dau dung/dau sai/viec/cau hoi (x5, cam bia bang thu chi), ten khach/viec/ben kia/han neo than, tich que soi dung ca tu hinh/nghia rieng cua la xam + hang + mot dong tho, loc gan tam ly/thuat ngu/marker/san khau (rot tra, cao nhan ngoai tho/y chung goc, quy du phong 3 thang lech calc), echo khong cat, mot chot nhat quan the/than, dieu kien so moi nhat quan ca B, moc nhan tien chi khi dieu kien doi chot xay ra, assert render cam khuon loi; chi logic luan, khong dung bo cuc trang chu chot; than may chu generic bo han o duong nay, worker cho quyen repo*/
function dhSachX95(s){return String(s||"").replace(/\/\*[\s\S]*?\*\//g," ").replace(/\b(?:khachThuLuan|kiemKhach|doi[A-E])\w*/g," ").replace(/\s+/g," ").trim();}
function dhGiayX95(t){
 var head="(?:giấy chứng nhận|giấy đăng ký|giấy phép|giấy hẹn|sổ đỏ|sổ hồng|hợp đồng|bảng báo giá|bảng dự toán|bảng kê|bản kê|bảng giá|báo giá|biên bản|quyết định|thông báo|hoá đơn|hóa đơn|chứng từ|phiếu thu|sổ chi|sổ sách|thư mời|email xác nhận)";
 var re=new RegExp(head+"(?:(?:\\s+-\\s+|\\s+)(?!(?:và(?=\\s+(?:giấy|hợp|bảng|bản|sổ|biên|báo|phiếu|chứng|thư|email)(?:\\s|$|[.,;]))|chưa|đã|thì|rồi|trước|để|kèm|ghi|cho|của|còn|sẽ|mà|khi|nên|nhưng)(?:\\s|$|[.,;]))[0-9A-Za-zÀ-ỹ]+(?:-[0-9A-Za-zÀ-ỹ]+)*){0,28}","gi");/*khachThuLuan0618giay khachThuLuan1318xinXam: giay dai nguyen van*/
 var out=[],m;
 var _q=[...String(t||"").matchAll(/"([^"]{12,180})"/g)].map(function(x){return dhSachX95(x[1]).replace(/[.,;]+$/,"").trim();}).filter(function(g){return new RegExp("^(?:bản sao |bản chụp )?"+head+"\\b","i").test(g);});/*khachThuLuan1838xinXamQuanAm: giay ngoac kep nguyen van*/
 if(_q.length)return _q.map(function(g){return g.charAt(0).toLowerCase()+g.slice(1);}).slice(0,3);
 while((m=re.exec(String(t||"")))!==null){
  var g=dhSachX95(m[0]).replace(/\s+(?:rồi|trước|để|kèm|ghi).*$/,"").trim();
  g=g.charAt(0).toLowerCase()+g.slice(1);
  if(g.length>3&&out.indexOf(g)<0)out.push(g);
  if(out.length>=3)break;
 }
 return out;
}
function dhDichSacX95(s){
 return dhSachX95(s)
  .replace(/gặp cao nhân/g,"gặp người đưa được giấy rõ ràng")
  .replace(/cao nhân/g,"người đưa được giấy rõ ràng")
  .replace(/quý nhân chống lưng/g,"người đỡ được việc bằng giấy rõ ràng")
  .replace(/quý nhân/g,"người đỡ được việc")
  .replace(/lập đại công/g,"làm được việc lớn")
  .replace(/đại công/g,"việc lớn")
  .replace(/cát tường/g,"thuận")
  .replace(/phát tài/g,"có tiền vào")
  .replace(/thăng quan/g,"lên vị trí cao hơn")
  .replace(/bảo toàn dòng vốn/g,"giữ tiền dự phòng")
  .replace(/bảo toàn người trước khi bảo toàn danh/g,"giữ người và tiền trước khi giữ tiếng")
  .replace(/nợ ân tình\/lời hứa cũ/g,"điều đã hứa còn chưa rõ")
  .replace(/gặp đúng người mở cửa/g,"gặp đúng người đưa được giấy rõ ràng")
  .replace(/người mở cửa/g,"người đưa được giấy rõ ràng")
  .replace(/[.\s]+$/,"");
}
function dhAssertXam95(text,ctx){
 var v=[],x=String(text||"");
 if(/\/\*|\*\/|##|\b(?:khachThuLuan|kiemKhach|doi[A-E]\d)\w*/.test(x))v.push("marker");
 if(/hào (dương|âm|động)|sinh đạo|tâm đạo|trí đạo|gò cái|định mệnh đã|số phận đã định|cung \d|bảo toàn dòng vốn/.test(x))v.push("thuat-ngu");
 if(/Thầy mỉm cười|rót thêm một chén trà|đặt chén trà|lòng con cứ thấp thỏm|chán việc|Thời vận hôm nay|Công việc và tiền bạc|bảng thu chi|quỹ dự phòng 3 tháng|lập quỹ dự phòng ba tháng|ba tháng khoản trả cố định/.test(x))v.push("generic-san-khau");
 if((x.match(/cao nhân/g)||[]).length>0)v.push("cao-nhan-ngoai-the-que");
 if((x.match(/ý chung/g)||[]).length>0)v.push("y-chung-lap-ngoai-the-que");
 if(/trước trước ngày/.test(x))v.push("lap-truoc-ngay");
 if((x.match(/giấy tờ/g)||[]).length>6)v.push("lap-giay-to");
 if((x.match(/ba mục/g)||[]).length>5)v.push("lap-ba-muc");
 var _hd=x.slice(x.indexOf("Hai đường cho con nhìn rõ:"));
 _hd=_hd.slice(0,_hd.indexOf("Điều kiện duy nhất")>0?_hd.indexOf("Điều kiện duy nhất"):_hd.length);
 var _gd=_hd.match(/giữ đúng ([\d.,]+) triệu[^.;]*không quá (?:mức )?([\d.,]+) triệu/);
 if(_gd&&parseFloat(_gd[1].replace(/\./g,"").replace(",","."))>parseFloat(_gd[2].replace(/\./g,"").replace(",",".")))v.push("hai-duong-giu-dung-qua-nguong");/*khachThuLuan0018xinXamQuanAm*/
 if(ctx.gop<=ctx.muc&&/giảm[^.;]{0,24}không quá|khoản đã giảm|khoản về không quá/.test(x))v.push("giam-khi-da-duoi-nguong");
 _hd.split(/[.;]/).forEach(function(cl){
  var dm=cl.match(/dự phòng (?:còn lại |tính lại theo khoản mới còn )?([\d.,]+) triệu/);
  if(!dm)return;
  var exp=/giảm còn không quá/.test(cl)?(ctx.danh-ctx.muc):ctx.conLai;
  if(Math.abs(parseFloat(dm[1].replace(/\./g,"").replace(",","."))-exp)>0.05)v.push("hai-duong-du-phong-lech-calc:"+dm[1]+"!="+exp);
 });
 if(ctx.chot==="B"&&ctx.gop>ctx.muc){
  if(_hd.indexOf("khoản tiền giảm còn không quá "+ctx.mucTxt+" triệu")<0)v.push("hai-duong-B-thieu-giam-con");
  if(_hd.indexOf("dự phòng tính lại theo khoản mới còn "+ctx.duPhongMoiTxt+" triệu")<0)v.push("hai-duong-B-du-phong-chua-tinh-lai");
 }
 if(ctx.chot==="B"&&/con nhận đủ [\d,]+ triệu đầu tiên như đã hứa/.test(x)&&!/chỉ khi điều kiện duy nhất/.test(x))v.push("moc-nhan-tien-vo-dieu-kien-chot-B");
 var _ds=x.slice(x.indexOf("Dấu hiệu luận sai:"));
 _ds=_ds.slice(0,_ds.indexOf("Việc con làm tiếp")>0?_ds.indexOf("Việc con làm tiếp"):_ds.length);
 if(_ds.indexOf(ctx.ben)<0)v.push("dau-sai-thieu-ben-kia");
 ctx.giay.forEach(function(g){if(_ds.indexOf(g)<0)v.push("dau-sai-thieu-giay:"+g);});
 var _dk=x.slice(x.indexOf("Điều kiện duy nhất"));
 _dk=_dk.slice(0,_dk.indexOf("Dấu hiệu luận đúng:")>0?_dk.indexOf("Dấu hiệu luận đúng:"):_dk.length);
 if(ctx.chot==="B"&&ctx.gop>ctx.muc){
  if(_dk.indexOf("số tiền "+ctx.gopTxt+" triệu con bỏ ra")>=0)v.push("dieu-kien-B-so-cu");
  if(_dk.indexOf(ctx.mucTxt+" triệu con bỏ ra")<0)v.push("dieu-kien-B-thieu-so-moi");
  if(ctx.huaMoiTxt&&_dk.indexOf(ctx.huaMoiTxt+" triệu mỗi tháng")<0)v.push("dieu-kien-B-thieu-muc-chia-moi");
 }
 if(/muốn giúp|sợ mất tiền|làm hài lòng|gồng mình|cả nể|lo âu|ôm đồm|phân tâm|bao dung|tính cách|con là người|bản năng phòng thủ|cơ thể đang cảnh báo|thấp thỏm/.test(x))v.push("gan-tam-ly");
 if((x.match(/Thầy chốt:/g)||[]).length!==1)v.push("mot-chot");
 if((x.match(/Điều kiện duy nhất/g)||[]).length!==1)v.push("mot-dieu-kien");
 if((x.match(/Dấu hiệu luận đúng:/g)||[]).length!==1||(x.match(/Dấu hiệu luận sai:/g)||[]).length!==1)v.push("mot-cap-dau");
 var opp=ctx.chot==="A"?"B":"A";
 if(new RegExp("chọn đường "+opp+" trước").test(x))v.push("than-nguoc-chot");
 var unc=x.split(/(?<=[.!?])\s+/).filter(function(s){return /không chắc/.test(s);});
 if(unc.length!==1||!/100%/.test(unc[0]||""))v.push("mot-cau-khong-chac");
 if(x.indexOf("Nền tảng trí tuệ nhân tạo hỗ trợ soạn thảo.")<0)v.push("dong-ai");
 if(ctx.ten&&x.indexOf(ctx.ten)<0)v.push("ten-khach");
 if(ctx.payerTen&&x.indexOf(ctx.payerTen)<0)v.push("payer-ten");/*khachThuLuan1318xinXam*/
 if((x.split(ctx.ben).length-1)<3)v.push("ben-kia-3");
 if(ctx.han&&(x.split(ctx.han).length-1)<3)v.push("han-3");
 if(x.indexOf(ctx.viec)<0)v.push("viec-dung-ten");
 if(x.indexOf(ctx.tenQue)<0)v.push("ten-que");
 ctx.giay.forEach(function(g){if(/\s+và\s+(giấy|bảng|bản|sổ|hợp đồng|biên bản|báo giá)/.test(g))v.push("giay-gop:"+g);
  var n=x.split(g).length-1;
  if(n<3||n>5)v.push("giay-count:"+g+"="+n);
  ["Điều kiện duy nhất","Dấu hiệu luận đúng:","Việc con làm tiếp"].forEach(function(mark){
   var i=x.indexOf(mark);var seg=i<0?"":x.slice(i,i+700);
   if(seg.indexOf(g)<0)v.push("giay-thieu-cho:"+mark);
  });
 });
 var dates=x.match(/\d{1,2}\/\d{1,2}\/\d{4}/g)||[];
 dates.forEach(function(d){if(ctx.story.indexOf(d)<0&&d!==ctx.ngayNhac)v.push("moc-bia:"+d);});
 var sents=x.split(/(?<=[.!?])\s+/).map(function(s){return s.trim().toLowerCase();}).filter(function(s){return s.length>40;});
 var seen={};sents.forEach(function(s){if(seen[s])v.push("cau-lap");seen[s]=1;});
 if(/chắc chắn sẽ|nhất định sẽ|100%\s*(sẽ|chắc)/.test(x))v.push("phan-chac");
 return v;
}
function dhTheXam95(story,stick){
 var t=String(story||"");
 if(!stick||!stick.so||!stick.ten)return null;
 if(!/(đường\s*a|a\s*là|a\s*:|(?:^|[;,.]\s*)a\s+(?:góp|ký|mua|đi|chọn|thuê|giữ|chờ|đợi|không))/i.test(t)||!/(đường\s*b|b\s*là|b\s*:|(?:^|[;,.]\s*)b\s+(?:giữ|chờ|đợi|không|thuê|ở|về|góp|ký|mua|đi|chọn))/i.test(t))return null;/*khachThuLuan1838xinXamQuanAm: A/B viet tat sau dau cham phay*/
 var s=" "+t.toLowerCase()+" ";
 if(/(không bàn|đừng bàn|không nói|đừng nói|không hỏi|đừng hỏi)[^.;]{0,24}(tiền|tài chính|góp vốn)/.test(s)&&!/góp\s*[\d]/.test(s))return null;/*xinXamTren95_0625: phu dinh tien khong chen tai chinh*/
 if(!/góp vốn|góp tiền|đầu tư|cho vay|vay tiền|rút vốn|triệu|tỷ đồng|lương|thu nhập|chi cố định|tiền thuê|học phí|số tiền|khoản tiền|tiền bạc|ngân sách|chi phí|chuyển tiền/i.test(t))return null;
 function num(re){var m=s.match(re);if(!m)return 0;var v=String(m[m.length-1]);if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(v))v=v.replace(/\./g,"");return parseFloat(v.replace(",","."));}
 function fmt(x){var v=Math.round(x*10)/10,pt=String(Math.abs(v)).split("."),ip=pt[0].replace(/\B(?=(\d{3})+(?!\d))/g,".");return (v<0?"-":"")+ip+(pt[1]?","+pt[1]:"");}/*khachThuLuan0018xinXamQuanAm*/
 function defOf(X){var m=t.match(new RegExp("(?:đường\\s*"+X+"|\\b"+X+"\\s*là|\\b"+X+"\\s*:|(?:^|[;,.]\\s*)"+X+"(?=\\s+(?:giữ|chờ|đợi|không|thuê|ở|về|góp|ký|mua|đi|chọn)))\\s*(?:là|:)?\\s*([^.;]+)","i"));/*khachThuLuan1838xinXamQuanAm*/
  if(!m)return"";var d=dhSachX95(m[1].replace(/,?\s*(?:đường\s*[AB]|[AB]\s*là|[AB]\s*:).*$/i,""));
  return d.length>140?"":d;}
 var defA=defOf("A"),defB=defOf("B");
 var danh=num(/(?:để dành|dành được|dành|tiết kiệm được|tiết kiệm|có sẵn|đang có|khoản dành)[^0-9]{0,20}([\d]+(?:[.,][\d]+)?)\s*triệu/);
 var gop=num(/(?:hùn vốn|hùn|góp vốn|góp|đóng|nộp|đầu tư|bỏ vào|đặt cọc|cọc|chi ra)[^0-9]{0,20}([\d]+(?:[.,][\d]+)?)\s*triệu/);
 if(!danh||!gop)return null;
 var luong=num(/(?:lương|thu nhập)[^0-9.;]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);
 var luongNhan=/thu nhập/.test(s)&&!/lương/.test(s)?"thu nhập":"lương";
 var chi=num(/chi cố định[^0-9]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);var tenChi="chi cố định";
 if(!chi){chi=num(/(?:tiền thuê nhà|thuê nhà|tiền thuê|tiền nhà|nhà con thuê)[^0-9]{0,24}([\d]+(?:[.,][\d]+)?)\s*triệu/);tenChi=/thuê/.test(s)?"tiền thuê nhà":"tiền nhà";}
 var mPay=t.match(/((?:dì họ|cậu họ|mợ họ|chú họ|bác họ|cô họ|anh họ|chị họ|em họ|chị dâu|anh rể|em dâu|em rể|chị gái|anh trai|em gái|em trai|chị chồng|anh chồng|em chồng|anh vợ|chị vợ|em vợ|bạn học cũ|bạn cũ|bạn học|hàng xóm|bạn thân|dì|cậu|mợ|chú|bác|cô)(?:\s+(?:xa\s+)?bên\s+(?:nội|ngoại))?)(?: của con)? (?:là )?([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\s+[A-ZÀ-Ỹ][a-zà-ỹ]+)?) hứa (?:hỗ trợ thêm|phụ thêm|hỗ trợ|phụ) ([\d]+(?:[.,][\d]+)?)\s*triệu\s*(?:\/\s*tháng|một tháng|mỗi tháng)?(?:\s*từ\s*(?:tháng\s*)?(\d{1,2}\/\d{4}))?/i);/*khachThuLuan1318xinXam khachThuLuan1838xinXamQuanAm: payer phu them ben noi ngoai*/
 if(mPay)s=s.replace(mPay[0].toLowerCase()," ");
 var hua=num(/hứa\s*(?:trả|chia)?[^0-9]{0,30}([\d]+(?:[.,][\d]+)?)\s*triệu/)
   ||num(/(?:mỗi tháng|một tháng)\s*(?:chia|trả)\s*([\d]+(?:[.,][\d]+)?)\s*triệu/)
   ||num(/(?:chia|trả)\s*([\d]+(?:[.,][\d]+)?)\s*triệu\s*(?:\/\s*tháng|một tháng|mỗi tháng)/);
 var huaNhan=/hứa\s*chia|mỗi tháng chia|chia[^.;]*triệu\s*(?:\/|một|mỗi)/.test(s)&&!/hứa\s*trả/.test(s)?"chia":"trả";
 var tBen=mPay?t.replace(mPay[0]," "):t;/*khachThuLuan1318xinXam: payer khong vot ben/batDau*/
 var batDau=(tBen.match(/(?:kể từ|từ)\s*(?:tháng\s*)?(\d{1,2}\/\d{4})/i)||["",""])[1];
 var phiM=t.match(/phí\s+([^.,;]{2,40}?)\s+([\d]+(?:[.,][\d]+)?)\s*triệu\s*(?:\/\s*tháng|mỗi tháng|một tháng)\s+cộng\s+([^.,;]{2,40}?)\s+([\d]+(?:[.,][\d]+)?)\s*triệu\s*(?:\/\s*tháng|mỗi tháng|một tháng)(?:\s+từ\s+(\d{1,2}\/\d{1,2}\/\d{4}))?/i);/*khachThuLuan1838xinXamQuanAm: phi cong*/
 var phiTong=phiM?parseFloat(phiM[2].replace(",","."))+parseFloat(phiM[4].replace(",",".")):0;
 var ben=((tBen.match(/(em chồng|chị chồng|anh chồng|anh vợ|chị vợ|em vợ|chị họ|anh họ|em họ|chị gái|anh trai|em gái|em trai|bạn học cũ|bạn cũ|bạn học|hàng xóm|bạn thân|chị dâu|anh rể|em rể|em dâu|đối tác|sếp cũ|đồng nghiệp|người quen|cậu|mợ|dì|chú|bác)/i)||["","phía bên kia"])[1]).toLowerCase();
 /*khachThuLuan0718xinXam khachThuLuan1838xinXamQuanAm*/var _benM=(ben!=="phía bên kia")?tBen.match(new RegExp(ben+"(\\s+(?:xa\\s+)?bên\\s+(?:nội|ngoại))?\\s+(?:con là\\s+|là\\s+)?([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\\s+[A-ZÀ-Ỹ][a-zà-ỹ]+)?)(?=(?:\\s+(?:rủ|chưa|cần|hứa)|,|\\.))","i")):null;if(_benM&&_benM[2])ben=ben+(_benM[1]||"")+" "+_benM[2];/*khachThuLuan0618giay*/
 var han="";var ngayKy="";var dates=[...t.matchAll(/(\d{1,2}\/\d{1,2}\/\d{4})/g)];/*khachThuLuan1318xinXam: han tra loi truoc ngay ky*/
 for(var i=0;i<dates.length;i++){var preK=t.slice(Math.max(0,dates[i].index-48),dates[i].index);
  if(/ký|nộp|đặt cọc|góp|chuyển tiền|xuống tiền|đóng tiền/i.test(preK)/*khachThuLuan0018xinXamQuanAm*/&&!/ngày sinh|sinh ngày/i.test(preK)){ngayKy=dates[i][1];break;}}
 for(var i=0;i<dates.length;i++){var pre=t.slice(Math.max(0,dates[i].index-48),dates[i].index);
  if(/trả lời|hạn chốt|hạn quyết|chốt trước|quyết trước/i.test(pre)&&!/ngày sinh|sinh ngày/i.test(pre)){han=dates[i][1];break;}}
 if(!han)for(var i=0;i<dates.length;i++){var pre2=t.slice(Math.max(0,dates[i].index-48),dates[i].index);
  if(/trước|hạn|chốt|quyết|nộp|hẹn/i.test(pre2)&&!/ngày sinh|sinh ngày/i.test(pre2)){han=dates[i][1];break;}}
 if(!han){var cand=dates.filter(function(d){return !/ngày sinh|sinh ngày/i.test(t.slice(Math.max(0,d.index-32),d.index));});
  han=cand.length?cand[cand.length-1][1]:"";}
 var moc=han?("trước ngày "+han):"trước ngày con phải trả lời";
 var tenM=t.match(/(?:Con là|con là|Tên con là|con tên là|Con tên|con tên)\s+([A-ZÀ-Ỹ][a-zà-ỹ]+(?:\s+[A-ZÀ-Ỹ][a-zà-ỹ]+)?)\s*(?:[,，]|\d{1,2}\s*tuổi)/);/*khachThuLuan0018xinXamQuanAm*/
 var ten=tenM?dhSachX95(tenM[1]):"";
 if(/^(Con|Thầy|Đường|Việc)$/.test(ten))ten="";
 var tuoi=(t.match(/(\d{1,2})\s*tuổi/)||["",""])[1];
 var viecM=t.match(/(?:mở|kinh doanh|làm|đầu tư vào|góp vốn vào)\s+([^.,;]{3,50}?)(?:\s+cùng\s|\s+với\s|\s+hứa|,|\.|$)/i);
 var viec=viecM?dhSachX95(viecM[1]).replace(/\s+(?:cùng|với)\s+.*$/,""):"việc con kể";
 if(viec.length>50)viec="việc con kể";
 var giay=dhGiayX95(t);
 var giayTxt=giay.length?giay.join(" và "):"giấy tờ ghi rõ điều đã hứa";
 var conLai=danh-gop,tyLe=gop/danh*100;
 var thangDu=conLai>0&&chi?conLai/chi:0,hoanVon=hua?gop/hua:0;
 var du=luong&&chi?luong-chi:0,gayLai=du>0?gop/du:0;
 var mucAnToan=Math.min(danh/2,chi?Math.max(danh-12*chi,0):danh/2);
 var quaNua=tyLe>50,thieuDu=thangDu>0&&thangDu<12,hoanDai=hoanVon>24;
 var chot=(quaNua||thieuDu||hoanDai)?"B":((chi&&thangDu>=12&&hoanVon&&hoanVon<=24)?"A":"B");
 var defChot=chot==="A"?defA:defB;
 var ngayNhac="";
 if(han){var hp=han.split("/");var hd=new Date(+hp[2],+hp[1]-1,+hp[0]);hd.setDate(hd.getDate()-7);
  ngayNhac=String(hd.getDate()).padStart(2,"0")+"/"+String(hd.getMonth()+1).padStart(2,"0")+"/"+hd.getFullYear();}
 var baMuc="số tiền "+fmt(gop)+" triệu con bỏ ra, thời hạn "+huaNhan+(hua?" "+fmt(hua)+" triệu mỗi tháng":"")+(batDau?" từ tháng "+batDau:"")+" và đường rút lui khi việc không đi tiếp";
 var huaMoi=(hua&&gop>mucAnToan)?hua*mucAnToan/gop:0;
 var baMucMoi="số tiền không quá "+fmt(mucAnToan)+" triệu con bỏ ra, thời hạn "+huaNhan+(huaMoi?" "+fmt(huaMoi)+" triệu mỗi tháng":"")+(batDau?" từ tháng "+batDau:"")+(hoanVon?" (mức "+huaNhan+" tính lại theo khoản mới, khoảng "+fmt(hoanVon)+" tháng mới hoàn vốn)":"")+" và đường rút lui khi việc không đi tiếp";
 var echo=(ten?ten+(tuoi?", "+tuoi+" tuổi":""):"Con kể rõ việc này"+(tuoi?", con "+tuoi+" tuổi":""))+", việc là "+viec+" cùng "+ben
  +(batDau?", tiền hứa "+huaNhan+" bắt đầu từ tháng "+batDau:"")+".";
 var tinh=" Thầy tính ngay số con kể: con dành "+fmt(danh)+" triệu, đường A tốn "+fmt(gop)+" triệu, tức khoảng "+fmt(tyLe)+"% khoản con dành, còn lại "+fmt(conLai)+" triệu, tức khoảng "+fmt(100-tyLe)+"%"
  +(thangDu?", đủ khoảng "+fmt(thangDu)+" tháng "+tenChi+" "+fmt(chi)+" triệu mỗi tháng":"")
  +(du?". "+luongNhan.charAt(0).toUpperCase()+luongNhan.slice(1)+" "+fmt(luong)+" triệu mỗi tháng trừ "+tenChi+" còn dư "+fmt(du)+" triệu mỗi tháng trước các chi khác con chưa kể, nên nếu mất khoản "+fmt(gop)+" triệu, con phải dành lại khoảng "+fmt(gayLai)+" tháng phần dư ấy mới bù đủ":"")
  +(hoanVon?"; số hứa "+huaNhan+" "+fmt(hua)+" triệu mỗi tháng"+(batDau?" kể từ tháng "+batDau:"")+" phải khoảng "+fmt(hoanVon)+" tháng mới hoàn vốn, và tiền hứa ấy chưa về tay con trước hạn con phải trả lời, chưa tính là tiền đã có":"")
  +(chi?"; mức xuống tiền giữ được cả nửa khoản dành lẫn mười hai tháng "+tenChi+" là không quá "+fmt(mucAnToan)+" triệu":"")+(phiM&&du&&hua?"; phí "+phiM[1].trim()+" "+fmt(parseFloat(phiM[2].replace(",",".")))+" triệu/tháng cộng "+phiM[3].trim()+" "+fmt(parseFloat(phiM[4].replace(",",".")))+" triệu/tháng"+(phiM[5]?" từ "+phiM[5]:"")+" là "+fmt(phiTong)+" triệu mỗi tháng đường A phải gánh, phần dư "+fmt(du)+" cộng số hứa "+huaNhan+" "+fmt(hua)+" trừ phí "+fmt(phiTong)+" còn "+fmt(du+hua-phiTong)+" triệu mỗi tháng"+(mPay?", cộng khoản phụ thêm "+fmt(parseFloat(mPay[3].replace(",",".")))+" triệu của "+mPay[2]+(mPay[4]?" từ tháng "+mPay[4]:"")+" thành "+fmt(du+hua-phiTong+parseFloat(mPay[3].replace(",",".")))+" triệu":"")+"; giữ đường B con không gánh khoản phí ấy":"")/*khachThuLuan1838xinXamQuanAm*/+(mPay?"; "+mPay[1].toLowerCase()+" "+mPay[2]+" hứa hỗ trợ "+fmt(parseFloat(mPay[3].replace(",",".")))+" triệu mỗi tháng"+(mPay[4]?" từ tháng "+mPay[4]:"")+", khoản hỗ trợ ấy chưa về tay con nên thầy chưa tính vào phần dư và dự phòng ở trên, con đừng lấy lời hứa ấy làm lý do xuống tiền quá mức an toàn":"")/*khachThuLuan1318xinXam*/+".";
 var lyDo=chot==="A"?"Khoản này không quá nửa tiền con dành, phần dự phòng còn đủ mười hai tháng "+tenChi+" và số hứa "+huaNhan+" hoàn vốn trong khoảng "+fmt(hoanVon)+" tháng, nên đường A đi được; con chỉ chuyển tiền sau khi đối chiếu đủ điều kiện duy nhất ở dưới."
  :quaNua?"Khoản này đã quá nửa tiền con dành ("+fmt(tyLe)+"%), một lần xuống tiền là con mất phần đệm lớn nhất của mình; hạng quẻ có thuận cũng không bù được chỗ này, nên thầy giữ con ở đường B."
  :thieuDu?"Tiền còn lại sau khi xuống tiền chưa đủ mười hai tháng "+tenChi+", nhà con chưa có đệm an toàn để mạo hiểm, nên thầy giữ con ở đường B."
  :hoanDai?"Số hứa "+huaNhan+" quá nhỏ so với khoản con bỏ ra, tiền của con nằm lâu mới hoàn vốn, phần rủi ro dồn về phía con, nên thầy giữ con ở đường B."
  :"Số con kể chưa đủ chắc để xuống tiền lúc này, con giữ tiền và chờ giấy rõ hơn, nên thầy giữ con ở đường B.";
 var p1="Lá xăm số "+stick.so+" ("+stick.ten+"), hạng "+(stick.hangTen||stick.hang)+". Thầy chốt: con chọn đường "+chot+" trước"+(defChot?" ("+defChot+")":"")+". "+echo+tinh+" "+lyDo
  +" Người quyết là con, thầy chốt theo đúng số con kể.";
 var p2=gop>mucAnToan
  ?"Hai đường cho con nhìn rõ: đường A chỉ thắng khi khoản tiền giảm còn không quá "+fmt(mucAnToan)+" triệu, dự phòng tính lại theo khoản mới còn "+fmt(danh-mucAnToan)+" triệu và "+ben+" gỡ xong điều kiện duy nhất ở dưới "+moc+"; đường A gãy khi khoản tiền còn quá "+fmt(mucAnToan)+" triệu, hạn bị ép sớm hơn hạn con nêu, hoặc một điều trong điều kiện ấy còn thiếu tới hạn. Đường B"+(defB?" ("+defB+")":"")+" thắng khi con giữ nguyên khoản dành "+fmt(danh)+" triệu và trả lời rõ ràng đúng hạn; đường B chỉ thiệt khi khoản đã giảm về không quá "+fmt(mucAnToan)+" triệu, điều kiện duy nhất đã xảy ra mà con vẫn chưa quyết."
  :"Hai đường cho con nhìn rõ: đường A chỉ thắng khi khoản tiền giữ đúng "+fmt(gop)+" triệu, không quá mức "+fmt(mucAnToan)+" triệu thầy vừa tính, dự phòng còn lại "+fmt(conLai)+" triệu nguyên vẹn và "+ben+" gỡ xong điều kiện duy nhất ở dưới "+moc+"; đường A gãy khi khoản bị đòi tăng quá "+fmt(mucAnToan)+" triệu, hạn bị ép sớm hơn hạn con nêu, hoặc một điều trong điều kiện ấy còn thiếu tới hạn. Đường B"+(defB?" ("+defB+")":"")+" thắng khi con giữ nguyên khoản dành "+fmt(danh)+" triệu và trả lời rõ ràng đúng hạn; đường B chỉ thiệt khi điều kiện duy nhất đã xảy ra mà con vẫn chưa quyết.";
 var doi=chot==="B"
  ?"Điều kiện duy nhất làm thầy đổi chốt: "+(gop>mucAnToan?"khoản tiền giảm còn không quá "+fmt(mucAnToan)+" triệu và ":"")+ben+" đưa đủ "+giayTxt+", phần ghi điều đã hứa rõ ba mục "+(gop>mucAnToan?baMucMoi:baMuc)+" "+moc+"; thiếu một điều ấy, con giữ nguyên đường B, không đổi vì lời hứa miệng."
  :"Điều kiện duy nhất làm thầy đổi chốt: "+giayTxt+" chưa được đưa đủ, hoặc phần ghi điều đã hứa chưa rõ ba mục "+baMuc+" "+moc+", hoặc khoản tiền bị đòi tăng quá "+fmt(mucAnToan)+" triệu; gặp một điều ấy, con dừng đường A và giữ tiền.";
 if(ngayKy&&ngayKy!==han)doi+=" Mốc ngày xuống tiền con nêu là "+ngayKy+", hạn trả lời vẫn là "+han+"; con trả lời rõ trước hạn ấy, đừng để ngày ký trôi qua trong im lặng.";/*khachThuLuan1318xinXam: neo ngay ky*/
 var dau=chot==="B"
  ?"Dấu hiệu luận đúng: "+moc+", con đếm được "+giayTxt+" của "+ben+" còn thiếu ít nhất một món, hoặc phần ghi điều đã hứa còn thiếu một trong ba mục số tiền, thời hạn "+huaNhan+", đường rút lui"+(gop>mucAnToan?", hoặc khoản tiền vẫn quá "+fmt(mucAnToan)+" triệu":"")+", thì giữ đường B là đúng. Dấu hiệu luận sai: "+moc+" mà "+ben+" đã đưa đủ "+giayTxt+", phần ghi điều đã hứa rõ ba mục "+(gop>mucAnToan?"theo số mới ở điều kiện trên, khoản tiền đã giảm còn không quá "+fmt(mucAnToan)+" triệu":"ở điều kiện trên")+" và dự phòng của con vẫn nguyên; khi ấy con kể thầy nghe để cân lại đường A, đừng tự đổi một mình."
  :"Dấu hiệu luận đúng: "+moc+", con đếm được "+giayTxt+" của "+ben+" đã đủ, phần ghi điều đã hứa đủ ba mục số tiền, thời hạn "+huaNhan+" và đường rút lui, khoản tiền không quá "+fmt(mucAnToan)+" triệu và tiền dự phòng của con vẫn nguyên như đã tính. Dấu hiệu luận sai: "+moc+" mà "+giayTxt+" của "+ben+" còn thiếu ít nhất một món, hoặc phần ghi điều đã hứa thiếu một trong ba mục số tiền, thời hạn "+huaNhan+", đường rút lui, hoặc số tiền bị đòi tăng quá "+fmt(mucAnToan)+" triệu, hoặc hạn bị ép sớm hơn; khi ấy con dừng lại và kể thầy nghe, đừng ký vội.";
 var viecTxt="Việc con làm tiếp: một, ngay hôm nay con nhắn "+ben+" một câu rõ ràng: “Con cần xem "+giayTxt+" trước ngày "+(han||"hạn đã hẹn")+", và phần ghi ba mục "+(chot==="B"&&gop>mucAnToan?"theo số mới thầy vừa tính":baMuc)+" nằm ở đâu thì chỉ rõ giúp con”; hai, "+(ngayNhac?"tới ngày "+ngayNhac+" (một tuần trước hạn) con nhắc lại một lần và đối chiếu từng mục với số thầy vừa tính, mục nào thiếu con ghi lại đúng mục đó":"khi nhận giấy con đối chiếu từng mục với số thầy vừa tính, mục nào thiếu con ghi lại đúng mục đó")+"; ba, đúng hạn ấy con trả lời một đường cho rõ ràng — "
   +(chot==="A"?"đủ điều kiện ở trên thì đi đường A, thiếu một món hay một mục thì giữ tiền đường B":"chưa đủ điều kiện duy nhất ở trên thì giữ đường B và chưa chuyển tiền")+", đừng để qua hạn mới quyết.";
 /* Tich que soi dung ca: hinh/nghia rieng cua la xam + hang + mot dong tho, neo nguoi/viec/so/han */
 var yTxt=dhSachX95(stick.y||stick.chuDe||"");
 var yParts=yTxt.split(/:\s+/);
 var hinhQue=dhDichSacX95(yParts[0]||stick.ten);
 var nghiaQue=dhDichSacX95(yParts.length>1?yParts.slice(1).join(": "):yTxt);
 var thoLines=Array.isArray(stick.tho)?stick.tho.map(function(x){return dhSachX95(x);}):[];
 var thoChon=thoLines.filter(function(x){return x&&!/cao nhân|quý nhân|đại công/.test(x);})[2]
   ||thoLines.filter(function(x){return x&&!/cao nhân|quý nhân|đại công/.test(x);})[0]||"";
 var hang=String(stick.hang||"").toLowerCase();
 var hangTxt=hang==="thuong"?"hạng Thượng":hang==="ha"?"hạng Hạ":"hạng Trung";
 var chieuQue=chot==="A"
   ?(hang==="ha"?"Quẻ ở "+hangTxt+" là phía cản của chốt này: số tiền của con đủ an toàn để đi đường A, nhưng hạng quẻ nhắc con chỉ đi khi phần giấy ở thẻ chốt phía trên đã đủ, thiếu một món là dừng ngay sang đường B."
     :"Quẻ ở "+hangTxt+" ủng hộ đường A đúng bằng phần số đã tính: khoản "+fmt(gop)+" triệu còn chừa dự phòng "+fmt(conLai)+" triệu"+(thangDu?" ("+fmt(thangDu)+" tháng "+tenChi+")":"")+", và chiều thuận ấy chỉ thành tiền thật khi "+ben+" đưa đủ phần giấy ấy.")
   :(hang==="thuong"?"Quẻ ở "+hangTxt+" là phía ủng hộ việc này về lâu dài, nhưng một mình hạng quẻ không đổi được chốt B: khoản "+fmt(gop)+" triệu đã quyết phần lớn, chỉ khi phần giấy ở thẻ chốt phía trên đủ rõ "+moc+" thầy mới cân lại đường A."
     :"Quẻ ở "+hangTxt+" cùng chiều với chốt B: chưa phải lúc xuống khoản "+fmt(gop)+" triệu khi phần giấy "+ben+" phải đưa còn chưa đủ, con giữ dự phòng "+fmt(conLai)+" triệu"+(thangDu?" ("+fmt(thangDu)+" tháng "+tenChi+")":"")+" và chờ giấy đủ rõ.");
 var loiXam=(ten?ten+", thầy":"Thầy")+" đọc lá xăm số "+stick.so+" "+stick.ten+" vào đúng việc "+viec+" cùng "+ben+". Hình quẻ là “"+hinhQue+"”; đặt vào việc này, nghĩa riêng của lá xăm là: "+nghiaQue+". Soi vào số con kể, chỗ nghĩa ấy chạm đúng ca của con là khoản "+fmt(gop)+" triệu so với khoản dành "+fmt(danh)+" triệu và hạn "+(han||"con phải trả lời")+": "+ben+" đưa được phần giấy đã gọi tên ở thẻ chốt phía trên "+moc+" thì nghĩa ấy đứng được, chưa đưa đủ thì nghĩa ấy chưa thành việc thật, con chưa chuyển tiền."
  +(thoChon?" Câu thơ “"+thoChon+"” thầy không đọc thành lời hứa kết quả; thầy đọc nó là điều kiện của việc "+viec+": "+(chot==="A"?"đi đường A chỉ khi phần ghi điều đã hứa rõ ba mục và khoản tiền giữ đúng "+fmt(gop)+" triệu, không bị đòi tăng quá "+fmt(mucAnToan)+" triệu.":"giữ tiền đường B cho tới khi khoản tiền và phần giấy cùng về mức thầy đã tính ở thẻ chốt, lúc ấy mới cân lại đường A."):"")
  +" "+chieuQue;
 var nenLam=(ten?ten+", ngay hôm nay con nhắn ":"Ngay hôm nay con nhắn ")+ben+" xin xem phần giấy đã gọi tên ở thẻ chốt phía trên và phần ghi điều đã hứa, rồi ghi lại nguyên văn câu trả lời của phía ấy kèm ngày con nhận được. "+(ngayNhac?"Tới ngày "+ngayNhac+" con đối chiếu lại từng mục với số thầy vừa tính; ":"Khi nhận được giấy con đối chiếu lại từng mục với số thầy vừa tính; ")+"mục nào còn thiếu, con nói rõ đúng mục đó với phía ấy, không nói chung chung là giấy chưa rõ.";
 var canTranh="Con tránh chuyển tiền hoặc ký giấy khi phần giấy phía ấy phải đưa còn thiếu, tránh đổi chốt chỉ vì lời hứa miệng, và tránh để hạn "+(han||"con phải trả lời")+" trôi qua trong im lặng. "+(chot==="B"&&batDau&&hua?"Mốc nhận tiền hứa "+huaNhan+" "+fmt(hua)+" triệu mỗi tháng từ tháng "+batDau+" chỉ tính khi điều kiện duy nhất ở thẻ chốt phía trên đã xảy ra và con đã đổi sang đường A; còn giữ đường B thì không có khoản tiền ấy để nhận, con đừng lấy mốc đó làm lý do xuống tiền.":"Tiền hứa "+huaNhan+(hua?" "+fmt(hua)+" triệu mỗi tháng":"")+(batDau?" từ tháng "+batDau:"")+" chưa về tay con thì chưa tính là tiền đã có, con đừng lấy mốc đó làm lý do bỏ qua phần giấy còn thiếu.");
 var dan="Thầy luận tối đa theo điều con kể và lá xăm này, không chắc trọn mười phần, tức không chắc 100%; hai dấu hiệu ở thẻ chốt phía trên là phần con tự kiểm được bằng giấy thật.";
 var question="Trước "+(han||"hạn con nêu")+", "+ben+" đã đưa đủ "+giayTxt+" chưa, và phần ghi điều đã hứa ghi đường rút lui thế nào?";
 var sugs=[
  "Nếu "+ben+" chưa đưa đủ giấy trước "+(han||"hạn con nêu")+" thì con trả lời sao cho êm mà vẫn giữ được tiền?",
  chot==="A"?"Khoản "+fmt(gop)+" triệu, con nên chuyển một lần hay chia đợt sau khi đối chiếu đủ điều kiện thầy vừa chốt?"
            :"Khoản "+fmt(gop)+" triệu, con trả lời giữ tiền thế nào cho êm với "+ben+" mà vẫn còn đường quay lại khi khoản tiền về mức an toàn?",
  chot==="A"?"Đường rút lui ghi thế nào thì con mới yên tâm đi đường A trong việc "+viec+"?"
            :(gop>mucAnToan?"Đường rút lui ghi thế nào, và khoản tiền giảm tới đâu, thì thầy mới cân lại đường A cho việc "+viec+"?":"Đường rút lui ghi thế nào thì thầy mới cân lại đường A cho việc "+viec+"?")];
 var paras=[p1,p2,doi,dau,viecTxt];
 var reading="Lời xăm nói gì\n"+loiXam+"\nViệc nên làm hôm nay\n"+nenLam+"\nĐiều cần tránh\n"+canTranh+"\nThầy dặn con\n"+dan+"\nThầy hỏi con\n"+question;
 var stickCard="Xăm số "+stick.so+" Hạng "+(stick.hangTen||stick.hang)+"\n"+thoLines.join("\n")+"\nĐiển tích "+stick.ten+". "+dhSachX95(stick.tich||"")+(yTxt?"\nÝ chung của lá xăm: "+yTxt:"");
 var aiLine="Nền tảng trí tuệ nhân tạo hỗ trợ soạn thảo. Lời xăm không thay lời khuyên của bác sĩ, luật sư hay người làm tài chính.";
 var ctx={story:t,chot:chot,ten:ten,ben:ben,han:han,payerTen:mPay?mPay[2]:"",/*khachThuLuan1318xinXam*/giay:giay,ngayNhac:ngayNhac,gop:gop,muc:mucAnToan,danh:danh,conLai:conLai,viec:viec,tenQue:stick.ten,gopTxt:fmt(gop),mucTxt:fmt(mucAnToan),conLaiTxt:fmt(conLai),duPhongMoiTxt:fmt(danh-mucAnToan),huaMoiTxt:huaMoi?fmt(huaMoi):"",sugsTxt:sugs.join(" ")};
 function fullText(){return "Thầy chốt cho con\n"+paras.join("\n")+"\n\n"+reading+"\n\n"+aiLine;}/*xinXamTren95_0625: assert ngoai the que goc tho/dien tich/y chung*/
 var viol=dhAssertXam95(fullText(),ctx);
 if(viol.length){
  var sach=function(x){return x.split(/(?<=[.!?])\s+/).filter(function(sn){
   return !/\/\*|\b(?:khachThuLuan|kiemKhach|doi[A-E]\d)\w*|hào (dương|âm|động)|muốn giúp|sợ mất tiền|gồng mình|cả nể|lo âu|thấp thỏm|rót thêm một chén trà|bảng thu chi/.test(sn);}).join(" ");};
  paras=paras.map(sach);
  reading=reading.split("\n").map(function(ln){return /^(Lời xăm nói gì|Việc nên làm hôm nay|Điều cần tránh|Thầy dặn con|Thầy hỏi con)$/.test(ln)?ln:sach(ln);}).join("\n");
  viol=dhAssertXam95(fullText(),ctx);
 }
 return{chot:chot,paras:paras,reading:reading,question:question,sugs:sugs,violations:viol,ctx:ctx};
}
/*doiA2112-begin: may chot A/B tat dinh phia trang, dung chung Mai Hoa/Lien Hoa/xin xam/bang tra*/
function abCore2112(t,thuan){
 var s=" "+String(t||"").toLowerCase()+" ";
 var ab=/(đường\s*a|a\s*là|a\s*:|(?:^|[;,.]\s*)a\s+(?:góp|ký|mua|đi|chọn|thuê|giữ|chờ|đợi|không))/.test(s)&&/(đường\s*b|b\s*là|b\s*:|(?:^|[;,.]\s*)b\s+(?:giữ|chờ|đợi|không|thuê|ở|về|góp|ký|mua|đi|chọn))/.test(s);/*khachThuLuan1838xinXamQuanAm*/
 if(!ab)return null;
 function so(re){var m=s.match(re);return m?parseFloat(m[1].replace(",",".")):0;}
 function fmt(x){var v=Math.round(x*10)/10,pt=String(Math.abs(v)).split("."),ip=pt[0].replace(/\B(?=(\d{3})+(?!\d))/g,".");return (v<0?"-":"")+ip+(pt[1]?","+pt[1]:"");}/*khachThuLuan0018xinXamQuanAm*/
 function defOf(X){var m=String(t).match(new RegExp("đường\\s*"+X+"\\s*(?:là|:)?\\s*([^.;]+)","i"));
   return m?m[1].replace(/,?\s*đường\s*[AB]\s*(?:là|:).*$/i,"").trim().slice(0,90):"";}
 var defA=defOf("A"),defB=defOf("B");
 if(!defA)defA=(String(t).match(/A\s+là\s+([^.;]+?)(?=,\s*B\s+là|[.;]|$)/i)||["",""])[1].trim().slice(0,90);/*khachThuLuanDoiB2122*/
 if(!defB)defB=(String(t).match(/B\s+là\s+([^.;]+?)(?=[.;]|$)/i)||["",""])[1].trim().slice(0,90);
 var danh=so(/(?:dành được|để dành|dành|tiết kiệm được|tiết kiệm|có sẵn|đang có)\s*([\d.,]+)\s*triệu/);
 var gop=so(/(?:hùn vốn|hùn|góp vốn|góp|đóng|nộp|đầu tư|bỏ vào|chi)\s*([\d.,]+)\s*triệu/);
 var luong=so(/(?:lương|thu nhập)\s*(?:là\s*)?([\d.,]+)\s*triệu/)/*khachThuLuan2147: luong bat so ngay sau chu luong, khong vot tien thue*/||so(/(?:lương|thu nhập)[^.;,]*?([\d.,]+)\s*triệu\s*(?:\/\s*tháng|một tháng|mỗi tháng)/)
   ||so(/(?:mỗi tháng làm ra|làm ra|kiếm được)\s*([\d.,]+)\s*triệu/)||so(/lương[^.;]*?([\d.,]+)\s*triệu/);/*khachThuLuanDoiB2122*/
 var coDinh=so(/(?:tiền nhà|tiền thuê nhà|tiền thuê|thuê nhà|nhà con thuê)\s*(?:mỗi tháng|một tháng)?\s*([\d.,]+)\s*triệu/)
   ||so(/(?:thuê nhà|nhà con thuê|tiền thuê|chi cố định|trả góp|tiền nhà)[^.;]*?([\d.,]+)\s*triệu\s*(?:\/\s*tháng|một tháng|mỗi tháng)/);
 var tenCoDinh=/chi cố định\s*[\d]/.test(s)?"chi cố định":/(?:thuê nhà|tiền thuê|nhà con thuê)\s*(?:mỗi tháng|một tháng)?\s*[\d]/.test(s)?"tiền thuê nhà":/tiền nhà\s*[\d]/.test(s)?"tiền nhà":"chi cố định";/*khachThuLuan2147*//*khachThuLuanDoiB2122*/
 var chia=so(/(?:mỗi tháng (?:chia|trả)|chia mỗi tháng|hứa (?:chia|trả)|chia|trả)\s*(?:cho\s+(?:con|mình|em|tôi)\s*)?([\d.,]+)\s*triệu/)/*khachThuLuan2358: hua tra cho con X trieu*/
   ||so(/chia\s*(?:cho\s+(?:con|mình|em|tôi)\s*)?([\d.,]+)\s*triệu\s*(?:\/\s*tháng|một tháng|mỗi tháng)/);
 var batDau=(String(t).match(/(?:kể từ|từ)\s*tháng\s*(\d{1,2}\/\d{4})/i)||["",""])[1];
 var benKia=(String(t).match(/(em chồng|chị chồng|anh vợ|em vợ|chị họ|anh họ|em họ|chị gái|anh trai|em gái|em trai|bạn học cũ|bạn cũ|bạn học|hàng xóm|bạn thân|chị dâu|anh rể|em rể|em dâu|đối tác|sếp cũ|người quen)/i)||["","phía bên kia"])[1].toLowerCase();
 var han=(String(t).match(/\d{1,2}\/\d{1,2}\/\d{4}/)||[""])[0];
 var moc=han?("trước ngày "+han):"trước ngày con phải trả lời";
 var vay2147=so(/(?:vay ngân hàng|nợ ngân hàng|trả nợ ngân hàng|vay)[^.;,]{0,20}?([\d.,]+)\s*triệu\s*(?:\/\s*tháng|một tháng|mỗi tháng)/);/*khachThuLuan2147*/var coTien=!!(danh&&gop),conLai=coTien?danh-gop:0,tyLe=coTien?gop/danh*100:0;
 var thangDu=conLai>0&&(coDinh+vay2147)?conLai/(coDinh+vay2147):0,hoanVon=gop&&chia?gop/chia:0;/*khachThuLuan2147: dem ca khoan vay*/
 var quaNua=tyLe>50,thieuDu=thangDu>0&&thangDu<12,hoanDai=hoanVon>24;
 var ruiRo=quaNua||thieuDu||hoanDai;
 var chot=ruiRo?"B":(thuan?"A":"B");
 var tinh="";
 if(coTien)tinh=" Thầy tính ngay số con kể: con dành "+fmt(danh)+" triệu, đường A tốn "+fmt(gop)+" triệu, tức khoảng "+fmt(tyLe)+"% khoản con dành, còn lại "+fmt(conLai)+" triệu"
   +(thangDu?", đủ khoảng "+fmt(thangDu)+" tháng "+(vay2147?tenCoDinh+" và khoản vay cộng lại":tenCoDinh+" "+fmt(coDinh)+" triệu mỗi tháng"):"")/*khachThuLuan2147*/
   +(luong&&coDinh?"; lương "+fmt(luong)+" triệu mỗi tháng trừ "+tenCoDinh+" "+fmt(coDinh)+" triệu"+(vay2147?" và khoản vay ngân hàng "+fmt(vay2147)+" triệu mỗi tháng con kể":"")+" thì còn dư "+fmt(luong-coDinh-vay2147)+" triệu mỗi tháng trước các chi khác con chưa kể":"")/*khachThuLuan2147*/
   +(hoanVon?"; "+(/hứa trả/.test(s)?"số hứa trả":"số hứa chia")+" "+fmt(chia)+" triệu mỗi tháng"+(batDau?" kể từ tháng "+batDau:"")+" phải khoảng "+fmt(hoanVon)+" tháng mới hoàn vốn":"")+".";
 var lyDo=chot==="A"?"Khoản góp không quá nửa tiền con dành, dự phòng còn đủ và thế quẻ thuận, nên đường A đi được nếu giấy tờ rõ ràng."
   :quaNua?"Khoản góp đã quá nửa tiền con dành, một lần góp là con mất phần đệm lớn nhất của mình"+(thuan?", hạng quẻ thuận cũng không bù được chỗ này":", hạng quẻ chưa phải hạng thuận để xuống tiền lúc này")+"."/*khachThuLuan2147*/
   :thieuDu?"Tiền còn lại sau khi góp chưa đủ mười hai tháng "+tenCoDinh+", nhà con chưa có đệm an toàn để mạo hiểm."
   :hoanDai?(/hứa trả/.test(s)?"Số hứa trả":"Số hứa chia")+" quá nhỏ so với khoản góp, tiền của con nằm lâu mới hoàn vốn, rủi ro dồn hết về phía con."
   :"Hạng quẻ chưa thuận cho việc xuống tiền lúc này, con giữ nhịp chắc và chờ dấu hiệu rõ hơn.";
 if(!coTien&&!gop){/*doiA2112: viec khong hoi tien thi khong chen tai chinh*/
   var q1="Thầy chốt: con chọn đường "+chot+" trước"+(chot==="A"&&defA?" ("+defA+")":chot==="B"&&defB?" ("+defB+")":"")+". "+(thuan?"Hạng quẻ đang thuận cho đường này nếu điều kiện thật được xác nhận rõ ràng.":"Hạng quẻ chưa thuận để đổi nhịp lúc này, con giữ đường chắc hơn và chờ dấu hiệu rõ hơn.")+" Thầy chốt theo đúng việc con kể và quẻ này, không chắc trọn mười phần; hai dấu hiệu ở dưới để con đối chiếu với việc thật.";
   var q2="Hai đường cho con nhìn rõ: đường A"+(defA?" ("+defA+")":"")+" thắng khi điều kiện chính của việc được xác nhận bằng văn bản "+moc+" và con còn đường lui nếu việc không như đã nói; đường A gãy khi điều kiện chỉ nói miệng hoặc hạn bị ép sớm hơn. Đường B"+(defB?" ("+defB+")":"")+" thắng khi con giữ được nhịp sống hiện tại và trả lời rõ ràng đúng hạn; đường B chỉ thiệt khi điều kiện đường A đã rõ ràng mà con vẫn chần chừ không quyết.";
   var q3="Điều kiện duy nhất làm thầy đổi chốt: "+(chot==="A"?"điều kiện chính của đường A không được xác nhận bằng văn bản "+moc+"; gặp điều ấy, con dừng đường A.":"điều kiện chính của đường A được xác nhận bằng văn bản "+moc+" và con còn đường lui rõ ràng; chưa đủ thì con giữ nguyên đường B.");
   var q4=chot==="B"?"Dấu hiệu luận đúng: "+moc+", điều kiện chính của đường A vẫn chỉ là lời nói miệng, chưa có xác nhận nhìn thấy được. Dấu hiệu luận sai: "+moc+" mà điều kiện đã được xác nhận rõ ràng và đường lui vẫn còn; khi ấy con kể thầy nghe để cân lại đường A."
     :"Dấu hiệu luận đúng: "+moc+", điều kiện chính của đường A được xác nhận bằng văn bản và đường lui của con vẫn còn. Dấu hiệu luận sai: "+moc+" mà điều kiện vẫn nói miệng hoặc hạn bị ép sớm hơn; khi ấy con dừng lại và kể thầy nghe.";
   var q5="Việc con làm tiếp "+moc+": xin xác nhận bằng văn bản điều kiện chính của việc, tự ghi lại điều con chịu được và điều con không chịu được, rồi trả lời một đường cho rõ ràng, đừng để qua hạn mới quyết. Thầy hỏi con: điều gì trong việc này "+benKia+" chưa xác nhận bằng văn bản trước ngày "+(han||"con phải trả lời")+"?";
   return {chot:chot,paras:[q1,q2,q3,q4,q5]};
 }
 var p1="Thầy chốt: con chọn đường "+chot+" trước"+(chot==="A"&&defA?" ("+defA+")":chot==="B"&&defB?" ("+defB+")":"")+"."+tinh+" "+lyDo+" Thầy chốt theo đúng số con kể và quẻ này, không chắc trọn mười phần; hai dấu hiệu ở dưới để con đối chiếu với việc thật.";
 var p2="Hai đường cho con nhìn rõ: đường A"+(defA?" ("+defA+")":"")+" thắng khi "+benKia+" đưa giấy tờ ghi rõ số tiền, thời hạn "+(/hứa trả/.test(s)?"trả":"chia")+" và đường rút lui "+moc+", và tiền còn lại của con vẫn đủ dự phòng; đường A gãy khi giấy tờ chỉ nói miệng, khoản góp bị đòi tăng, hoặc hạn bị ép sớm hơn. Đường B"+(defB?" ("+defB+")":"")+" thắng khi con giữ được tiền dự phòng và trả lời rõ ràng đúng hạn; đường B chỉ thiệt khi giấy tờ đường A đã rõ ràng, khoản góp đã giảm xuống mức con chịu được mà con vẫn chần chừ không quyết.";
 var doi=chot==="B"
   ?(quaNua?"Điều kiện duy nhất làm thầy đổi chốt: khoản góp giảm còn không quá nửa tiền con dành, tức không quá "+fmt(danh/2)+" triệu, và "+benKia+" đưa giấy tờ ghi rõ số tiền, thời hạn "+(/hứa trả/.test(s)?"trả":"chia")+", đường rút lui "+moc+"; thiếu một trong hai điều ấy, con giữ nguyên đường B."
     :"Điều kiện duy nhất làm thầy đổi chốt: "+benKia+" đưa giấy tờ ghi rõ số tiền, thời hạn "+(/hứa trả/.test(s)?"trả":"chia")+" và đường rút lui "+moc+", và tiền còn lại sau khi góp vẫn đủ mười hai tháng "+tenCoDinh+"; chưa đủ thì con giữ nguyên đường B.")
   :"Điều kiện duy nhất làm thầy đổi chốt: giấy tờ không rõ số tiền, thời hạn "+(/hứa trả/.test(s)?"trả":"chia")+" hoặc đường rút lui "+moc+", hoặc khoản góp bị đòi tăng lên quá nửa tiền con dành; gặp một điều ấy, con dừng đường A và giữ tiền.";
 var dau=chot==="B"
   ?"Dấu hiệu luận đúng: "+moc+", "+benKia+" vẫn chưa đưa được giấy tờ ghi rõ số tiền, thời hạn "+(/hứa trả/.test(s)?"trả":"chia")+" và điều kiện dừng"+(quaNua?", hoặc khoản góp vẫn quá nửa tiền con dành":"")+". Dấu hiệu luận sai: "+moc+" mà giấy tờ đã rõ ràng, khoản góp đã giảm xuống mức con chịu được và dự phòng của con vẫn nguyên; khi ấy con kể thầy nghe để cân lại đường A, đừng tự ký vội."
   :"Dấu hiệu luận đúng: "+moc+", "+benKia+" đưa được giấy tờ ghi rõ số tiền, thời hạn "+(/hứa trả/.test(s)?"trả":"chia")+" và điều kiện dừng, và tiền dự phòng của con vẫn nguyên như đã tính. Dấu hiệu luận sai: "+moc+" mà giấy tờ vẫn nói miệng, số tiền bị đòi tăng, hoặc hạn bị ép sớm hơn; khi ấy con dừng lại và kể thầy nghe, đừng ký vội.";
 var viec="Việc con làm tiếp "+moc+": xin "+benKia+" bản giấy tờ và bảng thu chi, tự tính lại tiền còn lại sau khi góp, rồi trả lời một đường cho rõ ràng, đừng để qua hạn mới quyết. Thầy hỏi con: "+(chot==="B"?"nếu "+benKia+" không đưa được giấy tờ rõ ràng "+moc+", giấy tờ nào của phía ấy con chưa đọc kỹ mà nếu sai, con sẽ khó lấy lại khoản tiền của mình?":"nếu "+benKia+" đưa giấy tờ rõ ràng "+moc+", con đã sẵn sàng xuống tiền theo đúng số đã tính chưa, hay giấy tờ nào con chưa đọc kỹ?");
 var giay2147=(String(t).match(/(bảng kê[^.,;]{0,40}|bản kê[^.,;]{0,40}|hợp đồng[^.,;]{0,40}|sổ chi|giấy phép[^.,;]{0,32})/i)||["",""])[1].trim().replace(/\s+(và|kèm|cùng)$/,"");/*doiD95: giay to tron ten*/var moc2147="Ba mốc con tự kiểm chứng: một, "+moc+", "+benKia+" đưa"+(giay2147?" "+giay2147+" kèm":"")+" bản ghi rõ số tiền, thời hạn "+(/hứa trả/.test(s)?"trả":"chia")+" và đường rút lui; hai, đúng hạn "+(han||"con phải trả lời")+" con trả lời một đường cho rõ, không để im lặng thay câu trả lời; ba, "+(batDau&&chia?("tháng "+batDau+" con nhận đủ "+fmt(chia)+" triệu đầu tiên như đã hứa, thiếu một tháng là dấu phải dừng lại hỏi rõ"):"ba mươi ngày sau hạn con nhìn lại tiền dự phòng còn nguyên như đã tính hay đã hụt")+". Ba mốc ấy nhìn thấy được, thầy không đoán thay con.";/*khachThuLuan2147*/return {chot:chot,paras:[p1,p2,doi,dau,moc2147,viec]};
}
/*doiA2112-end*/
  function show(d,already){ if(!xamDataOk2043(d)){xamRetryDraw2043();return;} xamPhase="show"; /*xamThieuQueNhaO2043*/ hideStick(); unlockScroll(); document.body.classList.remove("xamOpen"); document.body.classList.add("xamShowResult"); const lh0=document.getElementById("luHint"); if(lh0) lh0.hidden=true;
    drawn=d; const st=d.stick;
    try{ if(!d.wishIgnored0718&&d.reading)d={...d,reading:xamBoSungDoiB(d.reading,($("xamWish")||{}).value||"")}; }catch(_doiB){}/*khachThuLuanDoiB2122*/
    btn.hidden=true; $("xamWish").hidden=true; const xc=document.querySelector(".xamControls"); if(xc){xc.style.position="static";xc.style.display="none";} const xh=document.querySelector(".xamHint"); if(xh)xh.hidden=true; /* xamFix1440 */
    const _p1907=xamSplitReading(d.reading||"");const _cau1907=x=>{const t=String(x||"").trim();const m=t.match(/^[^.!?…]+[.!?…]/);return m?m[0]:t.slice(0,220);};
    const _dap1907=_cau1907(((_p1907.find(x=>x.i===1)||_p1907.find(x=>x.i===0)||{}).body)||st.y||"");
    const _lam1907=_cau1907(((_p1907.find(x=>x.i===6)||{}).body)||"");
    const _wish2112=($("xamWish").value||"").trim();
    const _local2112=(function(){try{return xamLocalState();}catch(e){return null;}})();
    const _ignored2112=!!(d.wishIgnored||d.wishIgnored0718||(already&&_wish2112&&_local2112&&_local2112.wish&&_wish2112!==String(_local2112.wish).trim()));
    if(_ignored2112)d.wishIgnored0718=true; /*doiA2112: loi khan moi chua duoc luan thi khong gan the chot cua viec moi len que cu*/
    const _ab2112=(!_ignored2112&&_wish2112)?abCore2112(_wish2112,st.hang==="thuong"):null;
    const _xam95=(!_ignored2112&&_wish2112&&typeof dhTheXam95==="function")?dhTheXam95(_wish2112,st):null;/*xinXamTren95_0625*/
    if(_xam95)d={...d,reading:_xam95.reading};/*xinXamTren95_0625: than tat dinh thay than may chu generic*/
    const _top1907=_xam95?'<div class="xaSum"><h3>Thầy chốt cho con</h3>'+_xam95.paras.map(x=>'<p>'+escX(x)+'</p>').join("")+'</div>'/*xinXamTren95_0625*/
      :_ab2112?'<div class="xaSum"><h3>Thầy chốt cho con</h3>'+_ab2112.paras.map((x,_i95)=>'<p>'+escX(_i95===0?('Lá xăm số '+st.so+' ('+st.ten+'), hạng '+st.hangTen+(st.y?(', ý chung là: '+String(st.y).split(/(?<=[.!?…])\s+/)[0]):'')+' '+x):x)+'</p>').join("")+'</div>'/*doiD95: the chot neo dung la xam*/ /*doiA2112*/
      :((_dap1907||_lam1907)?'<div class="xaSum"><h3>Quẻ nhắc gì?</h3>'+(_dap1907?'<p>'+escX(_dap1907)+'</p>':"")+(_lam1907?'<p style="margin-top:8px"><b>Việc nên làm trước:</b> '+escX(_lam1907)+'</p>':"")+'</div>':"");
    res.hidden=false;
    res.innerHTML=_top1907+'<div class="xamCard">'+xamArt(st)+'<span class="xamNo">Xăm số '+st.so+' · '+escX(st.ten)+'</span>' /*canCuQue0610*/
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
      if(!token){ document.querySelector(".xamControls").style.display="block"; msg.innerHTML='Con <a href="tai-khoan" style="color:#ffe9a8;font-weight:800">đăng nhập hoặc đăng ký mới, tặng 30 điểm</a> rồi xin quẻ khác nhé.'; msg.scrollIntoView({behavior:"smooth",block:"center"}); return; }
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
    res.innerHTML='<div class="xamCard">'+xamArt(st)+'<span class="xamNo">Xăm số '+st.so+' · '+escX(st.ten)+'</span>' /*canCuQue0610*/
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
    const chia = num(/(?:hứa\s+)?(?:chia|trả)\s*(?:cho\s+(?:con|mình|em|tôi)\s*)?([\d.,]+)\s*triệu\s*(?:\/|một|mỗi)?\s*tháng/);/*khachThuLuanDoiB2122 khachThuLuan2358*/
    const coDinh = num(/(?:thuê nhà|nhà con thuê|thuê|chi cố định|trả góp)[^.;]*?([\d.,]+)\s*triệu\s*(?:\/|một|mỗi)?\s*tháng/);
    const luong = num(/lương[^.;]*?([\d.,]+)\s*triệu/);
    const tenCoDinh = /thuê/.test(s) ? "tiền thuê nhà" : "chi cố định";
    const nhanChia = /hứa trả/.test(s) ? "số hứa trả" : "số hứa chia";
    const batDau = (String(w||"").match(/từ tháng\s*(\d{1,2}\/\d{4})/)||["",""])[1];
    const benKia = (String(w||"").match(/(em chồng|chị chồng|anh vợ|em vợ|chị họ|anh họ|em họ|em rể|chị dâu|em dâu|anh rể|em trai|chị gái|anh trai|em gái|cháu gái|cháu trai|bạn học cũ|bạn cũ|bạn học|hàng xóm|bạn thân|đối tác|sếp cũ|người quen|cậu|mợ|dì|chú|bác|chồng|vợ)/i/*khachThuLuan2358b*/)||["","phía bên kia"])[1].toLowerCase();
    const dinhNghia = (function(){const m=String(w||"").match(/A\s+là\s+([^.;]+?)[,.;]\s*B\s+là\s+([^.;]+)/i);return m?(" Con kể rõ: đường A là "+m[1].trim()+", đường B là "+m[2].trim()+"."):"";})();
    const han = (String(w||"").match(/\d{1,2}\/\d{1,2}\/\d{4}/)||[""])[0];
    const conLai = danh && gop ? danh - gop : 0;
    const thangDu = conLai > 0 && coDinh ? conLai/coDinh : 0;
    const hoanVon = gop && chia ? gop/chia : 0;
    let tinh = "";
    if (danh && gop) tinh = " Thầy tính ngay số con kể: con dành " + fmt(danh) + " triệu, đường A tốn " + fmt(gop)
      + " triệu, tức khoảng " + fmt(gop/danh*100) + "% khoản con dành, còn lại " + fmt(conLai) + " triệu"/*khachThuLuanDoiB2122*/
      + (thangDu ? ", đủ khoảng " + fmt(thangDu) + " tháng " + tenCoDinh + " " + fmt(coDinh) + " triệu mỗi tháng" : "")
      + (luong && coDinh ? ", lương " + fmt(luong) + " triệu trừ " + tenCoDinh + " " + fmt(coDinh) + " triệu thì mỗi tháng con còn dư " + fmt(luong-coDinh) + " triệu" : "")
      + (hoanVon ? ", và " + nhanChia + " " + fmt(chia) + " triệu mỗi tháng" + (batDau ? " từ tháng " + batDau : "") + " phải khoảng " + fmt(hoanVon) + " tháng mới hoàn vốn" : "") + ".";
    const chotTien = (danh && gop && gop > danh/2) || (thangDu && thangDu < 12) || (hoanVon && hoanVon > 24) ? "B" : "";
    return { han, tinh, chotTien, danh, gop, luong, coDinh, chia, benKia, nhanChia, dinhNghia, fmt };
  };

  /*khachThuLuanDoiB2122: bo sung tat dinh A/B tien cho bai may chu thieu manh tinh/dau/cau hoi*/
  const xamBoSungDoiB=(reading,wish)=>{
    const w=String(wish||""); const s=" "+w.toLowerCase()+" ";
    if(!(/a\s+là\s/.test(s)&&/b\s+là\s/.test(s))&&!(/đường\s*a/.test(s)&&/đường\s*b/.test(s)))return reading;
    const so=xamSo0006(w); if(!so.danh||!so.gop)return reading;
    let r=String(reading||"");
    const duManh=/lương dư|mỗi tháng con còn dư/.test(r)&&/hoàn vốn/.test(r)&&/% khoản/.test(r);
    if(duManh&&/Dấu hiệu luận đúng/.test(r))return r;
    const ngayKhan=new Set(w.match(/\d{1,2}\/\d{1,2}(?:\/\d{4})?/g)||[]);
    r=r.split("\n").map(line=>line.split(/(?<=[.!?])\s+/).filter(cau=>{
      const ds=cau.match(/\d{1,2}\/\d{1,2}(?:\/\d{4})?/g)||[];
      if(ds.some(d=>!ngayKhan.has(d)&&!ngayKhan.has(d.replace(/\/\d{4}$/,""))))return false;
      if(/^Dấu hiệu luận (đúng|sai):/.test(cau.trim()))return false;/*khachThuLuan2358b*/if(cau.trim().length>30&&w.includes(cau.trim().replace(/[”"]\.?$/,'')))return false;/*khachThuLuan2147: viec tien A/B go cau gan suc khoe/tinh cam/dau da khach chua ke*/if(/(huyết áp|đau đầu|cáu gắt|quên việc|đấu đá|hai phe|bảo lãnh|giữ tiền hộ|thị phi|chuyện hai người|thử lòng|người kia càng đoán)/i.test(cau)&&!/(huyết áp|đau đầu|bảo lãnh|thị phi|tình cảm|người yêu)/i.test(w))return false;
      return true;}).join(" ")).join("\n");
    r=r.replace(/việc con khấn hỏi: [^.;]{0,90}?(?= chưa quyết| cũng đang| có cửa| chưa nên| chưa đủ| đang ở| có một)/g,"việc con vừa khấn")/*doiD95: echo khong cut giua cau*/.split("\n").map(line=>line.split(/(?<=[.!?])\s+/).filter(cau=>!/^(Thầy tính ngay số con kể|Cao trào nằm ở|Gia đạo và tình cảm Cho đi|Việc con ghi trước khi rút|Con nhắc tới [\d.,/ ]+—)/.test(cau.trim())&&!(/chán việc/.test(cau)&&!/chán việc/.test(w))/*khachThuLuan2358*/&&!/(ba tháng khoản trả cố định|đau mỏi vai gáy|ngủ không sâu|ăn không ngon|lòng bồn chồn|gồng gánh và thiếu ngủ|hy sinh tiếp|oán ngầm|người kia càng đoán|ai đã đỡ con, ai làm con chậm|ba ngày tới|hai mươi bốn giờ tới|trong dự án)/i.test(cau)).join(" ")).join("\n").replace(/\n(Gia đạo và tình cảm|Sức khoẻ và đi lại|Sức khỏe và đi lại)\n[\s\S]*?(?=\n(Việc nên làm hôm nay|Điều cần tránh|Sức khoẻ và đi lại)\n)/g,"\n");/*doiD95: viec tien khong lac gia dao/suc khoe*/
    if(typeof abCore2112==="function"&&abCore2112(w,true)){/*khachThuLuanDoiB2122: the chot san o dau, chi go cau sai*/
      r=r.replace(/\nViệc nên làm hôm nay\n[\s\S]*?(?=\nĐiều cần tránh\n)/,"\nViệc nên làm hôm nay\nTrong hôm nay con chỉ làm một việc cho rõ: nhắn "+so.benKia+" xin bản ghi rõ số tiền góp, thời hạn "+(so.nhanChia==="số hứa trả"?"trả":"chia")+" và đường rút lui, kèm giấy tờ con đã kể, rồi ghi lại câu trả lời của phía ấy. Chưa đủ giấy tờ thì con chưa ký và chưa chuyển tiền "+(so.han?("trước ngày "+so.han):"trước hạn con phải trả lời")+".\n")/*doiD95b: viec hom nay neo viec that*/.replace(/\nĐiều cần tránh\n[\s\S]*?(?=\nThầy dặn con\n)/,"\nĐiều cần tránh\nCon tránh chuyển tiền hoặc ký giấy khi "+so.benKia+" chưa đưa đủ giấy tờ ghi rõ số tiền, thời hạn và đường rút lui; tránh để hạn "+(so.han||"con phải trả lời")+" trôi qua trong im lặng, và tránh đổi chốt chỉ vì lời hứa miệng.\n");r=r.replace(/\nThầy hỏi con\n[\s\S]*$/,"");
      r=r.split("\n").map(line=>line.split(/(?<=[.!?])\s+/).filter(cau=>!/Thầy chốt: con chọn đường [AB]/.test(cau)&&!(/trong \d+[–-]\d+ tháng tới|cấp trên/.test(cau)&&!/cấp trên/.test(w))).join(" ")).join("\n");/*khachThuLuan2358c*/
      return r+"\nThầy hỏi con\nNếu "+so.benKia+" không đưa được giấy tờ rõ ràng "+(so.han?("trước ngày "+so.han):"trước ngày con phải trả lời")+", giấy tờ nào của phía ấy con chưa đọc kỹ mà nếu sai, con sẽ khó lấy lại khoản tiền của mình? Con kể thầy nghe đúng chỗ ấy nhé.";}
    const moc=so.han?("trước ngày "+so.han):"trước ngày con phải trả lời";
    const ben=so.benKia, chot=so.chotTien==="B"?"B":"A";
    const hanChia=so.nhanChia==="số hứa trả"?"trả":"chia";
    const doi=chot==="B"
      ?"Thầy chỉ đổi chốt sang đường A khi "+ben+" đưa giấy tờ ghi rõ số tiền góp, thời hạn "+hanChia+" và đường rút lui "+moc+", đồng thời khoản góp giảm còn không quá nửa tiền con dành, tức không quá "+so.fmt(so.danh/2)+" triệu."
      :"Thầy chỉ đổi chốt sang đường B nếu giấy tờ không rõ số tiền, thời hạn "+hanChia+" hoặc đường rút lui "+moc+".";
    const dau=chot==="B"
      ?"Dấu hiệu luận đúng: "+moc+", "+ben+" vẫn chưa đưa được giấy tờ ghi rõ số tiền, thời hạn "+hanChia+" và điều kiện dừng, hoặc khoản góp vẫn quá nửa tiền con dành. Dấu hiệu luận sai: "+moc+" mà giấy tờ đã rõ ràng và khoản góp đã giảm xuống không quá "+so.fmt(so.danh/2)+" triệu, dự phòng của con vẫn nguyên; khi ấy con kể thầy nghe để cân lại đường A, đừng tự ký vội."
      :"Dấu hiệu luận đúng: "+moc+", "+ben+" đưa được giấy tờ ghi rõ số tiền, thời hạn "+hanChia+" và điều kiện dừng, dự phòng của con vẫn nguyên như đã tính. Dấu hiệu luận sai: "+moc+" mà giấy tờ vẫn nói miệng hoặc số tiền bị đòi tăng; khi ấy con dừng lại và kể thầy nghe, đừng ký vội.";
    const block="\nViệc thầy chốt cho con\nThầy chốt: con chọn đường "+chot+" trước."+so.dinhNghia+so.tinh+" "+doi
      +"\nViệc con làm tiếp "+moc+": xin "+ben+" bản giấy tờ ghi rõ số tiền, thời hạn "+hanChia+" và điều kiện dừng, tự tính lại tiền còn lại sau khi góp, rồi trả lời một đường cho rõ ràng. "+dau+"\n";
    r=r.replace(/\nThầy hỏi con\n[\s\S]*$/,"");
    r=r.replace(/\nThầy dặn con\n/,block+"\nThầy dặn con\n");
    if(!r.includes("Việc thầy chốt cho con"))r+=block;
    r+="\nThầy hỏi con\nNếu "+ben+" không đưa được giấy tờ rõ ràng "+moc+", giấy tờ nào của phía ấy con chưa đọc kỹ mà nếu sai, con sẽ khó lấy lại khoản tiền của mình? Con kể thầy nghe đúng chỗ ấy nhé.";
    return r;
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
      ?" Thầy chốt: con chọn đường B trước."+so0006.tinh+" Dự phòng dưới mười hai tháng khoản cố định hoặc hoàn vốn quá hai mươi bốn tháng thì chưa dồn tiền. Đường A chỉ mở lại khi "+truocHan1601+" phía bên kia đưa giấy tờ ghi rõ số tiền, thời hạn "+(/hứa trả/.test(s)?"trả":"chia")+" và đường rút lui, và số tiền góp giảm xuống mức phần còn lại vẫn đủ mười hai tháng khoản cố định. "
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
    if(isCrisis($("xamWish").value||"")){showCrisis1624();return;}/*khachThuLuan0018xinXamQuanAm: loi khan khung hoang khong gui vong luan thuong*/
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
  let xamCrisis0018=false;$("xamWish").addEventListener("input",e=>{const c=isCrisis(e.target.value||"");if(c&&!xamCrisis0018){xamCrisis0018=true;showCrisis1624();}else if(!c&&xamCrisis0018){xamCrisis0018=false;hideCrisis1624();}});/*khachThuLuan0018xinXamQuanAm*/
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
   +'<a class="fuLoginBtn" href="tai-khoan?ve=./&dang=nhap" style="flex:1 1 140px;display:flex;align-items:center;justify-content:center;min-height:60px;padding:12px 10px;background:#8c2f22;color:#fff;font-size:19px;font-weight:900;border-radius:12px;text-decoration:none;border:2px solid #ffd98a">Đăng nhập</a>'
   +'<a class="fuLoginBtn" href="tai-khoan?ve=./&dang=ky" style="flex:1 1 160px;display:flex;align-items:center;justify-content:center;min-height:60px;padding:12px 10px;background:#d9a94f;color:#2b1608;font-size:19px;font-weight:900;border-radius:12px;text-decoration:none;border:2px solid #ffe9b0">Đăng ký mới · tặng 30 điểm</a>'
   +'</div></div>':"")
   +'<div style="font-size:15px;margin-bottom:10px">Mỗi lượt hỏi thêm trừ <b>10 điểm</b>. Khách mới được tặng 30 điểm, hỏi được 3 lượt.'
   +(prevFu&&prevFu.charged?" Đã trừ 10 điểm.":"")
   +(bal!==null?" Con đang còn <b>"+bal+" điểm</b>.":(needLogin?" Đăng nhập để xem số dư.":""))+'</div>'
   +sugg.map(q=>'<button type="button" class="fuSugg" style="display:block;width:100%;text-align:left;background:#fffdf6;border:1px solid #cbbd8f;border-radius:10px;padding:12px 14px;font:inherit;font-size:16px;min-height:52px;margin-bottom:8px;cursor:pointer">'+q+'</button>').join("")
   +'<textarea class="fuText" rows="2" placeholder="Hoặc con tự hỏi điều đang băn khoăn nhất…" style="width:100%;box-sizing:border-box;font:inherit;padding:12px;border:1.5px solid #cbbd8f;border-radius:10px;background:#fffdf6;margin-bottom:8px"></textarea>'
   +'<div class="fuMsg" aria-live="polite" style="font-size:15px;margin-bottom:6px"></div>'
   +'<button type="button" class="fuBtn" style="display:block;width:100%;min-height:60px;font:inherit;font-size:19px;font-weight:800;background:#8c2f22;color:#fff;border:0;border-radius:10px;cursor:pointer">Hỏi thầy thêm · 10 điểm</button>';
  const savePending=q=>{try{if(isCrisis(q||""))localStorage.removeItem("dhtl_fu_pending");/*kiemKhach1624: khong giu cau khung hoang*/
 else localStorage.setItem("dhtl_fu_pending",JSON.stringify({q:q||"",queNums:queNums||null,page:"./",ts:Date.now()}));}catch(e){}};
  card.querySelectorAll(".fuLoginBtn").forEach(a=>a.addEventListener("click",()=>savePending(card.querySelector(".fuText").value.trim())));
  if(!needLogin){try{const pd=JSON.parse(localStorage.getItem("dhtl_fu_pending")||"null");
    if(pd&&pd.page==="./"&&pd.q&&Date.now()-pd.ts<86400000){card.querySelector(".fuText").value=pd.q;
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

/*pagespeed2130-cat-live-chet: thay lenh 19:55 bo live noi chuyen, web chi nhan tin;
   cat ~35KB ma nghe/noi/Gemini Live chet khoi trang chu, giu stub ten cu de noi khac goi khong gay.*/
let talkOn=false,listening=false,talkGen=0,liveOn=false,liveHadTurn=false;
function setTalkStatus(t){const e=$("talkStatus");if(e)e.textContent=t;}
function talkUi(){}
function releaseMic(){}
function stopTalk(msg){talkOn=false;listening=false;setTalkStatus(msg||"");}
function listen(){}
function cleanupLive(){liveOn=false;}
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
  ["dhtl_session","dhtl_account","dhtl_guest_history","dhtl_birth","dhtl_mach1826"]/*machViecDangXuat2105*/.forEach(k=>localStorage.removeItem(k));
  authUi();$("authDlg").close();
  addMsg("model","Chào con thân mến. Thầy đã quên chuyện cũ trên máy này. Hôm nay lòng con thế nào?");};
$("wipeBtn").onclick=async()=>{/*machViecDangXuat2105: chi bao da quen khi may chu xac nhan*/
  if(!confirm("Xoá toàn bộ điều thầy nhớ về con? Việc này không khôi phục được."))return;
  const tkWipe2105=token;let done2105=false;
  try{const r=await fetch(API+"/agent/history",{method:"DELETE",headers:{Authorization:"Bearer "+tkWipe2105}});
   const d=await r.json().catch(()=>({}));done2105=!!(r.ok&&d&&d.ok===true);}catch(e){done2105=false;}
  if(token!==tkWipe2105||!done2105){addMsg("model","Thầy chưa xoá được chuyện đã lưu trong tài khoản của con, nên thầy chưa quên đâu. Con kiểm tra mạng rồi bấm xoá lại giúp thầy nhé.");return;}
  history=[];log.innerHTML="";localStorage.removeItem("dhtl_guest_history");localStorage.removeItem("dhtl_birth");localStorage.removeItem("dhtl_mach1826");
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
      if(q){location.replace("hoi-thay?hoi="+encodeURIComponent(q.slice(0,300)));return;}}catch(e){}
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
