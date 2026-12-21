"use strict";
/* Ngày giờ sinh của con — hỏi từng bước, thiếu giờ thì hỏi thêm điều con nhớ. */
(function(){
const API="https://api.lll.vn";
const $=id=>document.getElementById(id);
const BUOI=[["Sáng sớm, trời vừa sáng",["Dần","Mão","Thìn"]],["Buổi sáng",["Thìn","Tỵ"]],
 ["Buổi trưa",["Ngọ","Mùi"]],["Buổi chiều",["Thân","Dậu"]],["Buổi tối",["Tuất","Hợi"]],
 ["Đêm khuya",["Tý","Sửu"]]];
const MOC=[["Gà gáy, trời còn tối",["Dần"]],["Rõ mặt người, chợ sớm",["Mão"]],
 ["Bản tin sáng, người đi làm",["Thìn"]],["Tan chợ, nắng đã cao",["Tỵ"]],
 ["Gần bữa cơm trưa",["Ngọ"]],["Xế chiều, nắng dịu",["Thân"]],
 ["Gần bữa cơm tối",["Dậu","Tuất"]],["Khuya, nhà đã yên",["Hợi","Tý"]],
 ["Con không nhớ gì cả",[]]];
let birth=null;try{birth=JSON.parse(localStorage.getItem("dhtl_birth")||"null");}catch(e){}
let draft={},step=1;

const dlg=document.createElement("dialog");dlg.id="birthDlg";
dlg.innerHTML=`<h2>Ngày giờ sinh của con</h2>
<p class="privacy">Ngày giờ sinh là nền để thầy xem cả đời và từng giai đoạn của con.
Con cho thầy từng ý một, thiếu ý nào thầy hỏi ý đó, thầy không đoán. Con càng cung cấp nhiều thông tin, thầy càng có thể hỗ trợ cho con tốt hơn. Con an tâm, những thông tin của con sẽ được giữ bí mật và không chia sẻ với bất kỳ ai.</p>
<div id="birthStep"></div><div id="birthMsg" style="color:#8c2f22;min-height:22px;margin-top:8px"></div>
<div class="row"><button id="birthBack" type="button">Quay lại</button>
<button class="primary" id="birthNext" type="button">Tiếp tục</button></div>
<div class="row"><button id="birthClose" type="button">Đóng</button></div>`;
document.body.appendChild(dlg);
const box=dlg.querySelector("#birthStep"),msg=dlg.querySelector("#birthMsg");
const esc=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/*kiemKhach1355: ngay Viet Nam + han cho mang + vien do dung o cho ho so sinh*/
const vnToday1355=()=>{try{const p=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Ho_Chi_Minh",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date()),o={};p.forEach(x=>o[x.type]=x.value);return o.year+"-"+o.month+"-"+o.day;}catch(e){const n=new Date();return n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0");}};
const fetch1355=(url,opt,ms)=>{const c=new AbortController();const t=setTimeout(()=>c.abort(),ms);return fetch(url,Object.assign({},opt,{signal:c.signal})).finally(()=>clearTimeout(t));};
function markBad1355(els){els=els.filter(Boolean);els.forEach(el=>{el.setAttribute("aria-invalid","true");el.style.outline="3px solid #B3261E";el.style.outlineOffset="1px";const clear=()=>{el.removeAttribute("aria-invalid");el.style.outline="";el.style.outlineOffset="";};el.addEventListener("input",clear,{once:true});el.addEventListener("change",clear,{once:true});});const f=els[0];if(f){f.scrollIntoView({behavior:"smooth",block:"center"});try{f.focus({preventScroll:true});}catch(e){f.focus();}}}
function stash1355(){try{
  if(step===1){if($("bDay").value!=="")draft.day=Number($("bDay").value);if($("bMonth").value!=="")draft.month=Number($("bMonth").value);if($("bYear").value!=="")draft.year=Number($("bYear").value);
    draft.calendar=box.querySelectorAll('[name=bCal]')[1].checked?"lunar":"solar";draft.leap=draft.calendar==="lunar"&&$("bLeap").checked?1:0;
    const g=[...box.querySelectorAll('[name=bGender]')].findIndex(c=>c.checked);if(g>=0)draft.gender=g===1?"nu":"nam";}
  else if(step===2){const v=[...box.querySelectorAll('[name=bConf]')].findIndex(c=>c.checked);
    if(v===0){draft.hour_confidence="exact";draft.hour=$("bHour").value===""?"":Number($("bHour").value);draft.minute=$("bMinute").value===""?0:Number($("bMinute").value);}
    else if(v>0){const list=v===1?BUOI:MOC,name=v===1?"bBuoi":"bMoc";const i=[...box.querySelectorAll(`[name=${name}]`)].findIndex(c=>c.checked);
      draft.hour_confidence=v===1?"buoi":"khong_nho";if(i>=0)draft.candidates=list[i][1];}}
  else{draft.birthplace=$("bPlace").value.trim();draft.events=$("bEvents").value.trim();draft.tzOffset=$("bTz").value===""?null:+$("bTz").value;}
}catch(e){}}
function choices(list,name){
  return list.map((c,i)=>`<label style="display:block;background:#fff;border:1px solid #ddd2bf;border-radius:7px;padding:13px 15px;margin:9px 0;font-size:17px;cursor:pointer">
  <input type="radio" name="${name}" value="${i}" style="width:auto;margin-right:10px">${esc(c[0])}</label>`).join("");
}
function render(){
  msg.textContent="";dlg.querySelector("#birthBack").style.visibility=step===1?"hidden":"visible";
  dlg.querySelector("#birthNext").textContent=step===3?"Lưu ngày giờ sinh của con":"Tiếp tục";
  if(step===1){
    box.innerHTML=`<label>Ngày sinh của con</label>
    <div style="display:flex;gap:8px"><input id="bDay" type="text" inputmode="numeric" autocomplete="bday-day" enterkeyhint="next" maxlength="2" placeholder="Ngày" value="${draft.day||""}">
    <input id="bMonth" type="text" inputmode="numeric" autocomplete="bday-month" enterkeyhint="next" maxlength="2" placeholder="Tháng" value="${draft.month||""}">
    <input id="bYear" type="text" inputmode="numeric" autocomplete="bday-year" enterkeyhint="done" maxlength="4" placeholder="Năm" value="${draft.year||""}"></div>
    <p class="privacy">Con gõ ngày đủ 2 số, thầy tự chuyển sang tháng rồi năm giúp con.</p>
    <label>Ngày trên là lịch nào?</label>
    <div role="group" aria-label="Loại lịch ngày sinh" style="display:flex;gap:0;border:1.5px solid #a33e22;border-radius:12px;overflow:hidden;margin:6px 0 10px">
    <label style="flex:1;order:2;position:relative;margin:0"><input type="radio" name="bCal" value="solar" style="position:absolute;inset:0;opacity:0;width:100%;height:100%;margin:0;cursor:pointer"><span id="bSegSolar" style="display:flex;align-items:center;justify-content:center;min-height:52px;font-size:18px;font-weight:800;background:#173831;color:#fff">Dương lịch</span></label></div>
    <label style="flex:1;order:1;position:relative;margin:0"><input type="radio" name="bCal" value="lunar" style="position:absolute;inset:0;opacity:0;width:100%;height:100%;margin:0;cursor:pointer"><span id="bSegLunar" style="display:flex;align-items:center;justify-content:center;min-height:52px;font-size:18px;font-weight:800;background:#fff;color:#173831">Âm lịch</span></label>
    <label id="bCalDateRow" style="display:block;margin:0 0 8px;font-size:16px">Hoặc bấm vào ô lịch dương này để chọn ngày<input type="date" id="bCalDate" aria-label="Chọn ngày sinh dương lịch" style="display:block;width:100%;min-height:52px;box-sizing:border-box;font-size:17px;margin-top:6px;padding:10px 12px"></label>
    <label id="bLeapRow" style="display:none;align-items:center;gap:10px;min-height:52px;font-size:17px"><input type="checkbox" id="bLeap" style="width:26px;height:26px">Con sinh vào tháng nhuận</label>
    <label>Con là</label>${choices([["Nam"],["Nữ"]],"bGender")}`;
    const adv=(id,next,len)=>{const el=$(id);el.oninput=()=>{el.value=el.value.replace(/\D/g,"").slice(0,len);if(el.value.length===len&&next)$(next).focus();};};
    adv("bDay","bMonth",2);adv("bMonth","bYear",2);adv("bYear",null,4);
    /*amDuong2136: o lich duong hien that, cham truc tiep tren iPhone; huy chon giu nguyen*/
    $("bCalDate").max=vnToday1355();
    $("bCalDate").onchange=e=>{if(!e.target.value)return;const p=e.target.value.split("-");
      $("bDay").value=+p[2];$("bMonth").value=+p[1];$("bYear").value=p[0];
      const r=box.querySelectorAll('[name=bCal]');r[0].checked=true;r[1].checked=false;syncLeap();/*amDuong2136 duong=[0] nhu cu*/
      let both="dương lịch "+p[2]+"/"+p[1]+"/"+p[0];
      if(typeof solarToLunar==="function"){const l=solarToLunar(+p[2],+p[1],+p[0]);both+=", tức âm lịch "+String(l.day).padStart(2,"0")+"/"+String(l.month).padStart(2,"0")+"/"+l.year+(l.leap?" nhuận":"");}
      msg.style.color="#2e5b23";msg.textContent="Ngày sinh của con: "+both+".";};
    const cal=box.querySelectorAll('[name=bCal]'),gen=box.querySelectorAll('[name=bGender]');
    cal[draft.calendar==="lunar"?1:0].checked=true;
    const leapRow=$("bLeapRow"),leapBox=$("bLeap");leapBox.checked=!!draft.leap;
    const syncLeap=()=>{const lu=cal[1].checked;leapRow.style.display=lu?"flex":"none";if(!lu)leapBox.checked=false;const row=$("bCalDateRow");if(row)row.style.display=lu?"none":"block";const sl=$("bSegLunar"),ss=$("bSegSolar");if(sl){sl.style.background=lu?"#173831":"#fff";sl.style.color=lu?"#fff":"#173831";}if(ss){ss.style.background=lu?"#fff":"#173831";ss.style.color=lu?"#173831":"#fff";}};/*amDuong2136*/
    cal.forEach(c=>c.onchange=syncLeap);syncLeap();
    if(draft.gender)gen[draft.gender==="nu"?1:0].checked=true;
  }else if(step===2){
    box.innerHTML=`<label>Con sinh vào lúc nào?</label>
    ${choices([["Con biết giờ sinh"],["Con chỉ nhớ buổi"],["Con không nhớ giờ"]],"bConf")}
    <div id="bHourBox"></div>`;
    const conf=box.querySelectorAll('[name=bConf]');
    conf[draft.hour_confidence==="buoi"?1:draft.hour_confidence==="khong_nho"?2:0].checked=true;
    const show=()=>{
      const v=[...conf].findIndex(c=>c.checked),hb=$("bHourBox");
      if(v===0)hb.innerHTML=`<label>Giờ sinh (0–23 giờ) và phút</label>
        <div style="display:flex;gap:8px"><input id="bHour" type="text" inputmode="numeric" enterkeyhint="next" maxlength="2" placeholder="Giờ" value="${draft.hour??""}">
        <input id="bMinute" type="text" inputmode="numeric" enterkeyhint="done" maxlength="2" placeholder="Phút" value="${draft.minute??0}"></div>
        <p class="privacy">Con gõ giờ đủ 2 số, thầy tự chuyển sang phút giúp con. Giấy chứng sinh thường có ghi giờ. Sinh từ 23:00 đến 23:59, ngày lập lá số tính sang hôm sau. Sinh từ 00:00 đến 00:59, thầy tính đúng ngày con ghi.</p>`;
      else if(v===1)hb.innerHTML=`<label>Con sinh vào buổi nào?</label>${choices(BUOI,"bBuoi")}`;
      else hb.innerHTML=`<p class="privacy">Không sao. Con hỏi người có mặt lúc con sinh, hoặc nhớ lại mốc này:</p>
        <label>Lúc con sinh, nhà mình đang thế nào?</label>${choices(MOC,"bMoc")}`;
    };
    const wireHour=()=>{const hb2=$("bHour");if(hb2){hb2.oninput=()=>{hb2.value=hb2.value.replace(/\D/g,"").slice(0,2);if(hb2.value.length===2)$("bMinute").focus();};
      $("bMinute").oninput=e=>{e.target.value=e.target.value.replace(/\D/g,"").slice(0,2);};}};
    conf.forEach(c=>c.onchange=()=>{show();wireHour();});show();wireHour();
  }else{
    box.innerHTML=`<label>Nơi con sinh (tỉnh, thành hoặc nước)</label>
    <input id="bPlace" type="text" placeholder="Ví dụ: Hà Nội" value="${esc(draft.birthplace)}">
    <label>Giờ sinh ở nơi đó theo múi giờ nào?</label>
    <select id="bTz" style="width:100%;box-sizing:border-box;min-height:52px;font-size:17px;padding:10px 12px;margin:4px 0 8px">
      <option value="7">Việt Nam, Thái Lan (UTC+7)</option>
      <option value="13">Samoa, Tonga (UTC+13)</option>
      <option value="12">New Zealand giờ mùa đông (UTC+12)</option>
      <option value="11">Úc phía đông giờ mùa hè, đảo Solomon (UTC+11)</option>
      <option value="10">Úc phía đông giờ mùa đông (UTC+10)</option>
      <option value="9.5">Úc miền giữa giờ mùa hè (UTC+9:30)</option>
      <option value="9">Nhật Bản, Hàn Quốc (UTC+9)</option>
      <option value="8">Trung Quốc, Singapore, Malaysia (UTC+8)</option>
      <option value="6.5">Myanmar (UTC+6:30)</option>
      <option value="6">Bangladesh (UTC+6)</option>
      <option value="5.75">Nepal (UTC+5:45)</option>
      <option value="5.5">Ấn Độ (UTC+5:30)</option>
      <option value="5">Pakistan (UTC+5)</option>
      <option value="4.5">Afghanistan (UTC+4:30)</option>
      <option value="4">Dubai, Azerbaijan (UTC+4)</option>
      <option value="3.5">Iran (UTC+3:30)</option>
      <option value="3">Nga (Moscow), Thổ Nhĩ Kỳ (UTC+3)</option>
      <option value="2">Ai Cập, Nam Phi; Đức, Pháp giờ mùa hè (UTC+2)</option>
      <option value="1">Đức, Pháp, Ba Lan giờ mùa đông (UTC+1)</option>
      <option value="0">Anh giờ mùa đông, Iceland (UTC+0)</option>
      <option value="-1">Quần đảo Azores giờ mùa đông (UTC-1)</option>
      <option value="-2">Đảo Fernando de Noronha, Brazil (UTC-2)</option>
      <option value="-3">Brazil, Argentina (UTC-3)</option>
      <option value="-3.5">Canada Newfoundland giờ mùa đông (UTC-3:30)</option>
      <option value="-4">Canada phía đông, Chile giờ mùa đông (UTC-4)</option>
      <option value="-5">Mỹ phía đông giờ mùa đông (UTC-5)</option>
      <option value="-6">Mỹ miền giữa giờ mùa đông (UTC-6)</option>
      <option value="-7">Mỹ miền núi giờ mùa đông (UTC-7)</option>
      <option value="-8">Mỹ phía tây giờ mùa đông (UTC-8)</option>
      <option value="-9">Alaska giờ mùa đông (UTC-9)</option>
      <option value="-10">Hawaii (UTC-10)</option>
      <option value="-11">Samoa thuộc Mỹ (UTC-11)</option>
      <option value="">Con chưa rõ múi giờ nơi sinh</option>
    </select><!--kiemKhach1728-->
    <p class="privacy">Sinh ngoài Việt Nam, con chọn múi giờ nơi sinh ở ô trên. Thầy quy đổi giờ sinh ở nơi đó về giờ Việt Nam rồi mới lập lá số. Con chưa rõ múi giờ thì chọn ý cuối, thầy chưa lập lá số vội và không tự đoán múi giờ cho con. Con chọn múi giờ đúng vào ngày sinh nhé: nơi có giờ mùa hè thì vào mùa hè múi giờ cộng thêm một giờ so với mùa đông.</p>
    <label>Hai, ba sự kiện lớn trong đời con, kèm năm (nếu con nhớ)</label>
    <input id="bEvents" type="text" placeholder="Ví dụ: cưới năm 2015, đổi việc năm 2020" value="${esc(draft.events)}">
    <p class="privacy">Sự kiện lớn giúp thầy đối chiếu khi giờ sinh chưa rõ. Chưa nhớ thì để trống cũng được.</p>
    <div id="bSummary"></div>`;
    $("bTz").value=(draft.tzOffset==null?"7":String(draft.tzOffset));
    preview();
  }
}
async function preview(){
  try{
    const r=await fetch1355(API+"/agent/birth/compute",{method:"POST",
      headers:{"Content-Type":"application/json"},body:JSON.stringify(draft)},10000);/*kiemKhach1355*/
    const d=await r.json().catch(()=>null);if(!r.ok||!d||!d.ok)return;
    const s=d.summary;
    $("bSummary").innerHTML=`<p class="privacy" style="font-size:16px;color:#2b2118">
      Ngày giờ sinh của con: âm lịch ${s.lunar.day}/${s.lunar.month}/${s.lunar.year}${s.lunar.leap?" nhuận":""},
      năm ${esc(s.canchiYear)}${s.canh?", canh "+esc(s.canh):""}. ${esc(s.confidenceText)}.${s.note?" "+esc(s.note):""}</p>`;
  }catch(e){}
}
function collect(){
  if(step===1){
    draft.day=Number($("bDay").value);draft.month=Number($("bMonth").value);draft.year=Number($("bYear").value);
    const vnYear1355=Number(vnToday1355().slice(0,4));
    if(!(draft.day>=1&&draft.day<=31&&draft.month>=1&&draft.month<=12&&draft.year>=1900&&draft.year<=vnYear1355)){
      msg.textContent="Con cho thầy đủ ngày, tháng, năm sinh nhé. Ví dụ ngày 26, tháng 2, năm 1987.";
      markBad1355([!(draft.day>=1&&draft.day<=31)&&$("bDay"),!(draft.month>=1&&draft.month<=12)&&$("bMonth"),!(draft.year>=1900&&draft.year<=vnYear1355)&&$("bYear")]);return false;}/*kiemKhach1355*/
    if(box.querySelectorAll('[name=bCal]')[0].checked){
      const dt=new Date(draft.year,draft.month-1,draft.day);
      const dStr1355=draft.year+"-"+String(draft.month).padStart(2,"0")+"-"+String(draft.day).padStart(2,"0");
      if(dt.getFullYear()!==draft.year||dt.getMonth()!==draft.month-1||dt.getDate()!==draft.day||dStr1355>vnToday1355()){
        msg.textContent="Ngày sinh này chưa đúng con ạ. Con kiểm lại ngày, tháng, năm giúp thầy nhé.";markBad1355([$("bDay"),$("bMonth"),$("bYear")]);return false;}}/*kiemKhach1355*/
    draft.calendar=box.querySelectorAll('[name=bCal]')[1].checked?"lunar":"solar";draft.leap=draft.calendar==="lunar"&&$("bLeap").checked?1:0;
    if(draft.calendar==="lunar"&&typeof solarToLunar==="function"){/*amDuong2136 ngay am phai co that ke ca thang nhuan*/
      let found=null;for(let k=0;k<500;k++){const dt2=new Date(draft.year-1,11,1+k);const l2=solarToLunar(dt2.getDate(),dt2.getMonth()+1,dt2.getFullYear());
        if(l2.day===draft.day&&l2.month===draft.month&&l2.year===draft.year&&!!l2.leap===!!draft.leap){found=dt2;break;}}
      if(!found||found>new Date()){msg.textContent=!found?"Ngày âm lịch này chưa có thật con ạ, có thể tháng đó chỉ có 29 ngày hoặc năm đó không có tháng nhuận như con đánh dấu. Con kiểm lại ngày, tháng, năm âm lịch giúp thầy nhé.":"Ngày sinh con ghi đang ở tương lai, chưa tới ngày đó con ạ. Con kiểm lại ngày, tháng, năm giúp thầy nhé.";markBad1355([$("bDay"),$("bMonth"),$("bYear")]);return false;}}
    const g=[...box.querySelectorAll('[name=bGender]')].findIndex(c=>c.checked);
    if(g<0){msg.textContent="Con cho thầy biết con là nam hay nữ nhé.";markBad1355([...box.querySelectorAll('[name=bGender]')]);return false;}/*kiemKhach1355*/
    draft.gender=g===1?"nu":"nam";
  }else if(step===2){
    const v=[...box.querySelectorAll('[name=bConf]')].findIndex(c=>c.checked);
    if(v===0){
      draft.hour_confidence="exact";draft.hour=Number($("bHour").value);draft.minute=Number($("bMinute").value||0);
      if($("bHour").value===""||!(draft.hour>=0&&draft.hour<=23&&draft.minute>=0&&draft.minute<=59)){
        msg.textContent="Giờ sinh từ 0 đến 23, phút từ 0 đến 59, con kiểm lại giúp thầy nhé.";
        markBad1355([($("bHour").value===""||!(draft.hour>=0&&draft.hour<=23))&&$("bHour"),!(draft.minute>=0&&draft.minute<=59)&&$("bMinute")]);return false;}/*kiemKhach1355*/
      draft.candidates=[];
    }else{
      const list=v===1?BUOI:MOC,name=v===1?"bBuoi":"bMoc";
      const i=[...box.querySelectorAll(`[name=${name}]`)].findIndex(c=>c.checked);
      if(i<0){msg.textContent="Con chọn một ý gần nhất, hoặc ý con không nhớ nhé.";markBad1355([...box.querySelectorAll(`[name=${name}]`)]);return false;}/*kiemKhach1355*/
      draft.hour_confidence=v===1?"buoi":"khong_nho";draft.hour=null;draft.minute=null;
      draft.candidates=list[i][1];
    }
  }else{
    draft.birthplace=$("bPlace").value.trim();draft.events=$("bEvents").value.trim();draft.tzOffset=$("bTz").value===""?null:+$("bTz").value;
  }
  return true;
}
async function save(){
  /* birth1832: kiem trang thai HTTP that, khong bao da luu khi chua luu duoc */
  birth={...draft};
  let localOk1355=true;try{localStorage.setItem("dhtl_birth",JSON.stringify(birth));}catch(e){localOk1355=false;}/*kiemKhach1355*/
  const token=localStorage.getItem("dhtl_session")||"";
  const nextBtn=dlg.querySelector("#birthNext");
  nextBtn.disabled=true;msg.textContent="Thầy đang lưu ngày giờ sinh của con…";
  let summary=null,serverOk=false,serverErr="";
  try{
    const r=await fetch1355(API+(token?"/agent/birth":"/agent/birth/compute"),{method:"POST",
      headers:{"Content-Type":"application/json",...(token?{Authorization:"Bearer "+token}:{})},
      body:JSON.stringify(birth)},20000);/*kiemKhach1355*/
    const d=await r.json().catch(()=>null);
    if(r.ok&&d&&d.ok){serverOk=true;summary=d.summary||null;}
    else serverErr=(d&&(d.message||d.error))||("mã "+r.status);
  }catch(e){serverErr=(e&&e.name==="AbortError")?"mạng đang chậm, thầy chờ lâu chưa thấy trả lời":"mạng đang chập chờn";}/*kiemKhach1355*/
  nextBtn.disabled=false;
  if(token&&!serverOk){
    msg.textContent=(localOk1355?"Thầy giữ tạm ngày giờ sinh trên máy này, nhưng chưa lưu vào tài khoản của con được (":"Máy này không cho thầy giữ tạm, mà thầy cũng chưa lưu vào tài khoản của con được (")+serverErr+"). Con kiểm mạng rồi bấm Lưu lại giúp thầy nhé, thầy chưa báo là đã lưu đâu.";/*kiemKhach1355*/
    nextBtn.textContent="Lưu lại ngày giờ sinh của con";
    updateBtn();
    if(window.DHTL_SUBJECT_REFRESH)DHTL_SUBJECT_REFRESH();
    return;
  }
  msg.textContent="";
  dlg.close();updateBtn();
  if(window.DHTL_SUBJECT_REFRESH)DHTL_SUBJECT_REFRESH();
  const log=$("log"),d=document.createElement("div");d.className="msg teacher";
  const where=token?"Thầy đã lưu ngày giờ sinh của con vào tài khoản.":(localOk1355?"Thầy đang giữ ngày giờ sinh của con trên máy này. Con đăng nhập thì thầy lưu vào tài khoản để đổi máy vẫn nhớ.":"Máy này không cho thầy giữ ngày giờ sinh, đóng trang là mất con ạ. Con đăng nhập rồi cho thầy lại ngày giờ sinh để thầy lưu vào tài khoản nhé.");/*kiemKhach1355*/
  const base=summary?where+" Âm lịch "+summary.lunar.day+"/"+summary.lunar.month+"/"+summary.lunar.year+", năm "+summary.canchiYear+(summary.canh?", canh "+summary.canh:"")+". "+summary.confidenceText+".":where;
  d.innerHTML="";
  d.appendChild(document.createTextNode(base+" Từ nay thầy xem giai đoạn đời con dựa trên nền này, không hỏi lại nữa. "));
  const a=document.createElement("a");a.textContent=birth.hour==null?"Tìm giờ sinh cùng thầy":"Xem lá số đầy đủ";
  if(birth.hour==null)d.appendChild(document.createTextNode("Con chưa biết giờ sinh nên thầy chưa lập lá số được, vì thiếu giờ là thiếu một trụ. Con xem giấy chứng sinh, hỏi mẹ hoặc người có mặt lúc con sinh, hoặc nhớ lại sáng hay tối, gần bữa cơm nào rồi kể thầy nghe nhé. "));
  a.style.cssText="color:#8c2f22;font-weight:700";
  /* Khong dua ngay gio sinh vao duong link: giu trong bo nho phien cua trinh duyet */
  a.href="tu-vi-online.html";
  a.onclick=()=>{try{sessionStorage.setItem("dhtl_laso_prefill",JSON.stringify({birth:birth,ts:Date.now()}));}catch(e){}};
  d.appendChild(a);
  log.appendChild(d);log.scrollTop=log.scrollHeight;
}
dlg.querySelector("#birthNext").onclick=()=>{if(!collect())return;if(step<3){step++;render();}else save();};
dlg.querySelector("#birthBack").onclick=()=>{if(step>1){stash1355();step--;render();}};/*kiemKhach1355*/
dlg.querySelector("#birthClose").onclick=()=>dlg.close();
function openBirth(){draft=birth?{...birth}:{};step=1;render();dlg.showModal();}
const btn=document.createElement("button");btn.type="button";btn.id="birthBtn";
function updateBtn(){btn.textContent=birth?"Ngày giờ sinh của con ✓":"Ngày giờ sinh của con";}
updateBtn();btn.onclick=openBirth;
const sub=document.getElementById("subLinks");if(sub)sub.insertBefore(btn,sub.firstChild);
const chips=$("chips");
if(chips){const c=document.createElement("button");c.type="button";
  c.textContent="Thầy xem năm tới cho con";
  c.onclick=()=>{if(!birth){openBirth();return;}
    const input=$("input");input.value="Thầy xem năm tới cho con dựa trên ngày giờ sinh của con";
    $("form").requestSubmit();};
  chips.appendChild(c);}
/* Đã đăng nhập: lấy hồ sơ từ máy chủ nếu máy này chưa có */
(async()=>{const token=localStorage.getItem("dhtl_session")||"";if(!token||birth)return;
  try{const r=await fetch1355(API+"/agent/birth",{headers:{Authorization:"Bearer "+token}},10000);/*kiemKhach1355*/
    const d=await r.json().catch(()=>null);
    if(r.ok&&d&&d.ok&&d.birth&&(localStorage.getItem("dhtl_session")||"")===token){/*kiemKhach2058: ho so ve muon lech phien khong ghi ngay sinh nguoi truoc len may tai khoan moi*/birth=d.birth;localStorage.setItem("dhtl_birth",JSON.stringify(birth));updateBtn();if(window.DHTL_BIRTH&&DHTL_BIRTH.daily)DHTL_BIRTH.daily();}
  }catch(e){}})();
window.addEventListener("storage",e=>{if(!e||(e.key!=="dhtl_session"&&e.key!=="dhtl_birth"&&e.key!==null))return;/*kiemKhach2058: doi/dang xuat tai khoan o tab khac thi bo ngay sinh nguoi truoc, tai ho so tai khoan hien tai*/
 try{birth=JSON.parse(localStorage.getItem("dhtl_birth")||"null");}catch(_){birth=null;}
 updateBtn();if(typeof renderDaily==="function")renderDaily();
 const token2058=localStorage.getItem("dhtl_session")||"";
 if(token2058&&!birth){fetch1355(API+"/agent/birth",{headers:{Authorization:"Bearer "+token2058}},10000).then(r=>r.json().catch(()=>null).then(d=>({r,d}))).then(({r,d})=>{if(r.ok&&d&&d.ok&&d.birth&&(localStorage.getItem("dhtl_session")||"")===token2058){birth=d.birth;try{localStorage.setItem("dhtl_birth",JSON.stringify(birth));}catch(_){}updateBtn();if(typeof renderDaily==="function")renderDaily();}}).catch(()=>{});}});

/* Thẻ Hôm nay của con — đề xuất mỗi ngày từ ngày giờ sinh */
const dailyCard=document.createElement("section");dailyCard.id="dailyCard";
dailyCard.className="dailyCard";
const todayBox=document.getElementById("todayBox");if(todayBox)todayBox.appendChild(dailyCard);
async function renderDaily(){
  const token=localStorage.getItem("dhtl_session")||"";
  dailyCard.style.display=""; /* needsBirthFix */
  if(!birth){
    dailyCard.innerHTML=`<strong style="font-size:19px">Hôm nay của con</strong>
    <p style="margin:8px 0">Con cho thầy ngày giờ sinh, mỗi ngày thầy sẽ nhắc con: cẩn thận gì, mặc màu gì, làm gì, giờ nào tốt. Con càng cung cấp nhiều thông tin, thầy càng có thể hỗ trợ cho con tốt hơn. Con an tâm, những thông tin của con sẽ được giữ bí mật và không chia sẻ với bất kỳ ai.</p>`;
    const b=document.createElement("button");b.type="button";b.textContent="Cho thầy dữ kiện sinh";
    b.className="dailyBtn";
    b.onclick=openBirth;dailyCard.appendChild(b);return;
  }
  try{
    const r=await fetch1355(API+"/agent/daily",{method:"POST",
      headers:{"Content-Type":"application/json",...(token?{Authorization:"Bearer "+token}:{})},
      body:JSON.stringify({birth})},15000);/*kiemKhach1355*/
    const d=await r.json().catch(()=>null);if(!r.ok||!d||!d.ok||!d.daily)throw 0;
    const t=d.daily;
    if(t.needsBirth){birth=null;dailyCard.innerHTML='<strong style="font-size:19px">Hôm nay của con</strong><p style="margin:8px 0">Con cho thầy ngày giờ sinh, mỗi ngày thầy nhắc con màu mặc, giờ tốt và điều cẩn thận nhé.</p>';const b2=document.createElement("button");b2.type="button";b2.textContent="Cho thầy dữ kiện sinh";b2.className="dailyBtn";b2.onclick=openBirth;dailyCard.appendChild(b2);return;}
    dailyCard.innerHTML=`<strong style="font-size:19px">Hôm nay của con</strong>
    <div class="dailySub">${esc(t.date)} · ${esc(t.lunarText)} · ngày ${esc(t.dayCanChi)}</div>
    <p style="margin:10px 0 4px">🕐 Giờ tốt nhất: <strong>${esc(t.bestHour.canh)} ${esc(t.bestHour.gio)}</strong>
    <span class="dailySub">(giờ tốt: ${t.goodHours.map(g=>esc(g.gio)).join(", ")})</span></p>
    <p style="margin:4px 0">👕 Mặc: ${esc(t.colors)}</p>
    <p style="margin:4px 0">🌿 ${esc(t.shouldDo)}</p>
    <p style="margin:4px 0">🐢 ${esc(t.shouldSlow)}</p>
    <p style="margin:4px 0">⚠️ Cẩn thận: ${esc(t.care)}.</p>`;
    const b=document.createElement("button");b.type="button";b.textContent="Thầy nói thêm về hôm nay";
    b.className="dailyBtn";
    b.onclick=()=>{const input=$("input");
      input.value="Thầy nói thêm về hôm nay cho con: con mặc màu gì, giờ nào tốt, nên làm gì và cẩn thận gì?";
      $("form").requestSubmit();};
    dailyCard.appendChild(b);
  }catch(e){dailyCard.innerHTML='<strong style="font-size:19px">Hôm nay của con</strong><p style="margin:8px 0">Thầy đang bận xem cho nhiều người, thầy chưa xem hôm nay cho con được.</p>';const b3=document.createElement("button");b3.type="button";b3.textContent="Thử lại";b3.className="dailyBtn";b3.onclick=renderDaily;dailyCard.appendChild(b3);}
}
renderDaily();
const _save=save;save=async function(){await _save();renderDaily();};

window.DHTL_BIRTH={get:()=>birth,open:openBirth,daily:renderDaily};
})();

/*fixToanBo2121*/
