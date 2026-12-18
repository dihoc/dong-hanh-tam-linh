/* Đồng Hành Tâm Linh — kho dữ liệu chỉ tay / nhân tướng + đo ảnh trên máy khách.
   Thầy lệnh 16/12/2026 14:01: nạp dữ liệu xem chỉ tay và nhận diện khuôn mặt.
   Nguồn kho: ~/workspace/your_files/dong-hanh-tam-linh/nhan-tuong-chi-tay/
   (tổng hợp trường phái Việt/Trung, Hàn, Nhật, Ấn, phương Tây + khoa học hiện đại).
   Nguyên tắc cứng:
   - Ảnh chỉ xử lý ngay trên máy khách, không tải lên máy chủ, không lưu.
   - Chỉ nói điều máy thật sự đo được trên ảnh (độ sáng, độ rõ, khuôn mặt
     trình duyệt nhận ra nếu có). Không giả mắt AI, không bịa nét không thấy.
   - Ý nghĩa truyền thống là góc nhìn tham khảo, không phải sự thật khoa học.
     Không chẩn đoán sức khoẻ, không nói tuổi thọ, hôn nhân, tiền bạc chắc chắn,
     không chấm điểm hay xếp hạng ngoại hình, không suy luận giới tính,
     chủng tộc, khuynh hướng hay tội phạm từ ảnh.
   - Đường cong ôm ngón cái không nói tuổi thọ. Một đường ngang duy nhất
     trong lòng bàn tay là biến thể bình thường gặp ở nhiều người. */
(function(){
"use strict";

/* ---------- Kho dữ liệu (nạp từ kho nhân tướng/chỉ tay đợt 1) ---------- */
var DATA={
 palm:{
  /* Bốn đường chính hầu hết các hệ đều nhắc tới. Lời thường cho khách. */
  lines:{
   sinh:{name:"Đường cong ôm quanh ngón cái",
    where:"đường cong lớn ôm lấy phần thịt ở gốc ngón cái",
    note:"Cách xem truyền thống hay đọc đường này như nhịp sống và sức bền của con. Thầy không đọc tuổi thọ từ đường này đâu con ạ."},
   tri:{name:"Đường ngang ở giữa lòng bàn tay",
    where:"đường ngang nằm giữa lòng bàn tay, dưới đường ngang trên cùng",
    note:"Cách xem truyền thống hay đọc đường này như cách con suy nghĩ và quyết việc."},
   tam:{name:"Đường ngang phía trên cùng",
    where:"đường ngang cao nhất trong lòng bàn tay, gần gốc các ngón",
    note:"Cách xem truyền thống hay đọc đường này như cách con mở lòng và gắn bó với người khác."},
   van:{name:"Đường dọc giữa lòng bàn tay",
    where:"đường dọc chạy giữa lòng bàn tay, hướng lên ngón giữa; có người rõ, có người mờ, có người gần như không có",
    note:"Cách xem truyền thống hay đọc đường này như hướng đi trong công việc. Đường mờ hay vắng là chuyện thường gặp, không phải điều xấu."}
  },
  /* Gò: phần thịt nổi trong lòng bàn tay. Chỉ ghi nhận đầy/gọn, không gán tốt xấu. */
  mounts:{
   thumb:"Phần thịt ở gốc ngón cái đầy thường được đọc như sự ấm áp và gắn bó. Con nhớ giữ sức cho con trước khi lo cho người khác nhé.",
   index:"Phần thịt dưới ngón trỏ đầy thường được đọc như mong muốn tự đứng vững và dẫn dắt. Con hợp khi được giao việc rõ ràng.",
   middle:"Phần thịt dưới ngón giữa đầy thường được đọc như sự nghiêm túc và bền bỉ. Con nhớ chừa lúc nghỉ cho con nhé.",
   ring:"Phần thịt dưới ngón áp út đầy thường được đọc như thích biểu đạt và được ghi nhận. Con hợp khi được chia sẻ điều con làm tốt.",
   little:"Phần thịt dưới ngón út đầy thường được đọc như khéo lời và nhanh nhạy trong giao tiếp."
  },
  /* Hình tay tổng thể: mô tả trung tính theo ngũ hành thủ tướng, ẩn thuật ngữ. */
  shapes:{
   square:"Bàn tay con trông vuông và chắc. Cách xem truyền thống hay gắn nét này với người thực tế, bền bỉ, thích việc rõ ràng.",
   long:"Bàn tay con trông dài, ngón thon. Cách xem truyền thống hay gắn nét này với người nghĩ sâu, để ý chi tiết, hợp việc cần học hỏi.",
   round:"Bàn tay con trông tròn và đầy. Cách xem truyền thống hay gắn nét này với người linh hoạt, dễ gần, hợp việc giao tiếp.",
   firm:"Bàn tay con trông dày và chắc. Cách xem truyền thống hay gắn nét này với người giữ lời, làm việc dài hơi được."
  },
  singleLine:"Nếu lòng bàn tay con chỉ có một đường ngang duy nhất, con đừng lo nhé. Đây là biến thể bình thường, gặp ở khoảng một trong ba mươi người. Mỗi nước gán cho nét này một ý nghĩa khác nhau, nên thầy chỉ ghi nhận nhẹ nhàng thôi.",
  step:"Bước nhỏ hôm nay cho con nhé: con chọn một việc đang dang dở, làm xong một phần nhỏ của nó, rồi ghi lại một dòng thật lòng vào nhật ký."
 },
 face:{
  /* Ba tầng trán – mũi – cằm (tam đình), lời thường. */
  thirds:{
   even:"Ba phần trán, mũi và cằm của con trông khá cân nhau. Cách xem truyền thống hay đọc nét cân đối này như nhịp sống quân bình.",
   forehead:"Phần trán của con trông nổi hơn hai phần còn lại. Cách xem truyền thống hay gắn nét này với đầu óc ham hiểu và nhiều ý tưởng. Con chia việc nhỏ ra làm từng phần sẽ nhẹ hơn.",
   middle:"Phần giữa khuôn mặt của con trông nổi hơn. Cách xem truyền thống hay gắn nét này với giai đoạn lập thân, lo việc và lo cho người thân.",
   chin:"Phần cằm của con trông nổi hơn. Cách xem truyền thống hay gắn nét này với sự bền bỉ và coi trọng gia đình, hậu vận."
  },
  /* Năm vùng mày, mắt, mũi, miệng, tai (ngũ quan), ghi nhận trung tính. */
  features:{
   eyes:"Ánh mắt là phần sống nhất trên khuôn mặt con ạ. Mắt sáng và tỉnh thường gợi một ngày con đang có sức. Mắt hơi mệt thì con nên nghỉ sớm hơn một chút.",
   brows:"Lông mày của con là nét đầu tiên người đối diện nhìn thấy cùng ánh mắt. Mày rõ thường gợi sự thẳng thắn, mày dịu thường gợi sự mềm mỏng.",
   nose:"Mũi nằm giữa khuôn mặt, là vùng các sách xưa hay nhắc khi nói chuyện tiền bạc. Thầy chỉ ghi nhận nét này thôi, không nói chắc điều gì về tiền của con đâu.",
   mouth:"Miệng là nơi lời nói đi ra. Khóe miệng hơi hướng lên thường tạo cảm giác dễ gần cho người bên cạnh.",
   ears:"Tai là nơi con lắng nghe. Cách xem truyền thống hay gắn tai đầy với khả năng tiếp nhận và học nhanh."
  },
  /* Tâm tướng: phần thay đổi được, nhân văn nhất của các trường phái. */
  heart:"Điều thầy quý nhất trong cách xem này là nét mặt không cố định đâu con ạ. Ngủ đủ, ăn điều độ, lòng bớt căng thì ánh mắt và sắc diện của con cũng khác đi. Con chăm mình tốt lên từng chút là được.",
  step:"Bước nhỏ hôm nay cho con nhé: con uống một cốc nước, thở chậm vài phút, rồi nhắn cho một người bạn quý một lời hỏi thăm ngắn."
 },
 /* Giới hạn nói rõ với khách, dùng chung hai luồng. */
 limit:"Đây là góc nhìn từ truyền thống văn hoá nhiều nước, để con tham khảo và tự nhìn lại mình thôi nhé. Nó không nói chắc tính cách hay tương lai của con, và không thay thế tư vấn y tế, tâm lý, pháp lý hay tài chính."
};

/* ---------- Đo ảnh ngay trên máy khách ---------- */
function drawScaled(img,maxSide){
 var nw=img.naturalWidth||img.width||0, nh=img.naturalHeight||img.height||0;
 if(!nw||!nh)return null;
 var scale=Math.min(1,maxSide/Math.max(nw,nh));
 var w=Math.max(1,Math.round(nw*scale)), h=Math.max(1,Math.round(nh*scale));
 var c=document.createElement("canvas");c.width=w;c.height=h;
 var ctx=c.getContext("2d",{willReadFrequently:true});
 ctx.drawImage(img,0,0,w,h);
 return {canvas:c,ctx:ctx,w:w,h:h,naturalWidth:nw,naturalHeight:nh};
}

function measurePixels(img){
 try{
  var d=drawScaled(img,320);if(!d)return null;
  var data=d.ctx.getImageData(0,0,d.w,d.h).data;
  var n=d.w*d.h,sum=0,sumSq=0,satSum=0;
  var lum=new Float32Array(n);
  for(var i=0,p=0;i<data.length;i+=4,p++){
   var r=data[i],g=data[i+1],b=data[i+2];
   var y=0.2126*r+0.7152*g+0.0722*b;
   lum[p]=y;sum+=y;sumSq+=y*y;
   var mx=Math.max(r,g,b),mn=Math.min(r,g,b);
   satSum+=mx?((mx-mn)/mx):0;
  }
  var mean=sum/n;
  var sd=Math.sqrt(Math.max(0,sumSq/n-mean*mean));
  /* Mật độ đường nét: chênh sáng giữa điểm kề nhau, tính riêng vùng giữa ảnh
     (nơi lòng bàn tay/khuôn mặt thường nằm) và toàn ảnh. Đây là số đo độ rõ
     của nét vẽ trên ảnh, không phải nhận diện từng đường chỉ tay. */
  var edgeAll=0,edgeAllN=0,edgeMid=0,edgeMidN=0;
  var x0=Math.floor(d.w*0.2),x1=Math.ceil(d.w*0.8);
  var y0=Math.floor(d.h*0.2),y1=Math.ceil(d.h*0.8);
  for(var yy=0;yy<d.h;yy++){
   for(var xx=1;xx<d.w;xx++){
    var idx=yy*d.w+xx;
    var diff=Math.abs(lum[idx]-lum[idx-1]);
    edgeAll+=diff;edgeAllN++;
    if(xx>=x0&&xx<x1&&yy>=y0&&yy<y1){edgeMid+=diff;edgeMidN++}
   }
  }
  return {
   width:d.naturalWidth,height:d.naturalHeight,
   aspect:d.naturalWidth/d.naturalHeight,
   mean:mean,sd:sd,saturation:satSum/n,
   edge:edgeAllN?edgeAll/edgeAllN:0,
   edgeCenter:edgeMidN?edgeMid/edgeMidN:0
  };
 }catch(e){return null}
}

/* Nhận diện khuôn mặt bằng khả năng có sẵn của trình duyệt (FaceDetector).
   Chỉ chạy trên máy khách. Trình duyệt không hỗ trợ thì trả null, không bịa. */
function detectFace(img){
 return new Promise(function(resolve){
  try{
   if(!("FaceDetector" in window)){resolve({supported:false,faces:[]});return}
   var detector=new window.FaceDetector({fastMode:true,maxDetectedFaces:3});
   detector.detect(img).then(function(faces){
    resolve({supported:true,faces:faces||[]});
   }).catch(function(){resolve({supported:true,faces:[],error:true})});
  }catch(e){resolve({supported:false,faces:[]})}
 });
}

function faceFacts(img,det){
 if(!det||!det.supported)return {supported:false};
 if(!det.faces.length)return {supported:true,count:0};
 var nw=img.naturalWidth||img.width||1, nh=img.naturalHeight||img.height||1;
 var f=det.faces[0],box=f.boundingBox||{};
 var facts={
  supported:true,count:det.faces.length,
  widthRatio:box.width?box.width/nw:0,
  heightRatio:box.height?box.height/nh:0,
  faceAspect:(box.width&&box.height)?box.width/box.height:0,
  centerX:box.width?(box.x+box.width/2)/nw:0.5,
  landmarks:{}
 };
 (f.landmarks||[]).forEach(function(lm){
  if(lm&&lm.type&&lm.locations&&lm.locations.length){
   facts.landmarks[lm.type]=lm.locations.map(function(p){
    return {x:p.x/nw,y:p.y/nh};
   });
  }
 });
 return facts;
}

/* Phân tích ảnh: trả số đo thật + điều nhận diện được, không suy diễn thêm. */
function analyze(img,kind){
 var px=measurePixels(img);
 if(kind!=="face"){
  return Promise.resolve({kind:kind,pixels:px,face:null});
 }
 return detectFace(img).then(function(det){
  return {kind:kind,pixels:px,face:faceFacts(img,det)};
 });
}

/* ---------- Lời nói với khách từ số đo thật ---------- */
function pct(x){return Math.round(x*100)}

function describe(result){
 var lines=[];
 if(!result)return lines;
 var px=result.pixels;
 if(result.kind==="face"){
  var f=result.face;
  if(f&&f.supported&&f.count>=1){
   lines.push("Máy của con nhận ra "+(f.count===1?"một khuôn mặt":f.count+" khuôn mặt")+
    " trong ảnh. Khuôn mặt chiếm khoảng "+pct(f.widthRatio)+"% chiều ngang ảnh"+
    (f.faceAspect?", dáng mặt "+(f.faceAspect>=0.85?"khá tròn và đầy":(f.faceAspect<=0.68?"thon và dài":"cân đối")):"")+
    ". Thầy chỉ đo được chừng này trên máy của con thôi, phần nét chi tiết thầy hỏi con tự nhìn nhé.");
   var lm=f.landmarks||{};
   if(lm.eye&&lm.eye.length>=2&&lm.nose&&lm.nose.length&&lm.mouth&&lm.mouth.length){
    lines.push("Thầy cũng thấy vị trí hai mắt, mũi và miệng trong ảnh rồi. Ba phần trán, mũi, cằm của con thầy sẽ cùng con nhìn từng phần một nhé.");
   }
  }else if(f&&f.supported){
   lines.push("Máy của con chưa nhận rõ khuôn mặt trong ảnh này. Con vẫn xem tiếp được nhé, thầy hỏi con điều con tự nhìn thấy. Ảnh nhìn thẳng, đủ sáng sẽ rõ hơn.");
  }else{
   lines.push("Trình duyệt của con chưa có sẵn khả năng nhận diện khuôn mặt, nên thầy không tự nhìn ảnh thay con được. Thầy hỏi con điều con tự nhìn thấy, rồi gợi ý từ chính lựa chọn của con nhé.");
  }
 }else{
  if(px){
   var clear=px.edgeCenter>=6&&px.sd>=28;
   var faint=px.edgeCenter<2.5||px.sd<16;
   lines.push(clear?
    "Ảnh lòng bàn tay của con khá rõ nét, vùng giữa ảnh thấy được nhiều đường nét. Thầy chưa tự đọc được từng đường chỉ tay đâu, nên thầy hỏi con từng đường một nhé.":
    faint?
    "Ảnh lòng bàn tay của con hơi mờ, đường nét ở vùng giữa ảnh chưa rõ lắm. Con vẫn xem tiếp được nhé, thầy hỏi con điều con tự nhìn thấy. Ảnh xòe phẳng, đủ sáng sẽ rõ hơn.":
    "Ảnh lòng bàn tay của con xem được rồi nhé. Thầy chưa tự đọc được từng đường chỉ tay đâu, nên thầy hỏi con từng đường một, con chạm chọn điều giống nhất là được.");
  }
 }
 return lines;
}

/* Gợi ý bổ sung từ kho dữ liệu, nối vào cuối lời luận chính. */
function extra(kind){
 if(kind==="palm"){
  return [DATA.palm.singleLine,DATA.palm.step];
 }
 return [DATA.face.heart,DATA.face.step];
}

window.DHTL_TUONG={DATA:DATA,analyze:analyze,describe:describe,extra:extra,
 measurePixels:measurePixels,detectFace:detectFace};
})();
