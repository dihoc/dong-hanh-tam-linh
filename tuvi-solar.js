/*tuViP02232 gio mat troi thuc: 63 tinh cu + 34 don vi moi 2025, EoT NOAA, mui gio lich su.
  Du lieu kinh do tinh ly cu tu nghien cuu 26/12/2026 (provinces.json), diem dai dien gan dung.
  Cong thuc: gio mat troi thuc = gio dong ho + 4*(kinh do - 15*UTC offset) + EoT (phut).*/
(function(root){
"use strict";
var OLD63=[["An Giang", "Long Xuyên", 105.435, "nam"], ["Bà Rịa - Vũng Tàu", "Bà Rịa", 107.169, "nam"], ["Bắc Giang", "Bắc Giang", 106.194, "bac"], ["Bắc Kạn", "Bắc Kạn", 105.835, "bac"], ["Bạc Liêu", "Bạc Liêu", 105.728, "nam"], ["Bắc Ninh", "Bắc Ninh", 106.076, "bac"], ["Bến Tre", "Bến Tre", 106.375, "nam"], ["Bình Định", "Quy Nhơn", 109.219, "nam"], ["Bình Dương", "Thủ Dầu Một", 106.652, "nam"], ["Bình Phước", "Đồng Xoài", 106.85, "nam"], ["Bình Thuận", "Phan Thiết", 108.1, "nam"], ["Cà Mau", "Cà Mau", 105.152, "nam"], ["Cần Thơ", "Ninh Kiều (Cần Thơ)", 105.788, "nam"], ["Cao Bằng", "Cao Bằng", 106.257, "bac"], ["Đà Nẵng", "Hải Châu (Đà Nẵng)", 108.22, "nam"], ["Đắk Lắk", "Buôn Ma Thuột", 108.038, "nam"], ["Đắk Nông", "Gia Nghĩa", 107.69, "nam"], ["Điện Biên", "Điện Biên Phủ", 103.023, "bac"], ["Đồng Nai", "Biên Hòa", 106.843, "nam"], ["Đồng Tháp", "Cao Lãnh", 105.632, "nam"], ["Gia Lai", "Pleiku", 108.0, "nam"], ["Hà Giang", "Hà Giang", 104.984, "bac"], ["Hà Nam", "Phủ Lý", 105.912, "bac"], ["Hà Nội", "Hoàn Kiếm (Hà Nội)", 105.852, "bac"], ["Hà Tĩnh", "Hà Tĩnh", 105.906, "bac"], ["Hải Dương", "Hải Dương", 106.314, "bac"], ["Hải Phòng", "Hồng Bàng (Hải Phòng)", 106.683, "bac"], ["Hậu Giang", "Vị Thanh", 105.47, "nam"], ["Hòa Bình", "Hòa Bình", 105.338, "bac"], ["Hưng Yên", "Hưng Yên", 106.051, "bac"], ["Khánh Hòa", "Nha Trang", 109.196, "nam"], ["Kiên Giang", "Rạch Giá", 105.08, "nam"], ["Kon Tum", "Kon Tum", 108.008, "nam"], ["Lai Châu", "Lai Châu", 103.458, "bac"], ["Lâm Đồng", "Đà Lạt", 108.458, "nam"], ["Lạng Sơn", "Lạng Sơn", 106.762, "bac"], ["Lào Cai", "Lào Cai", 103.97, "bac"], ["Long An", "Tân An", 106.413, "nam"], ["Nam Định", "Nam Định", 106.168, "bac"], ["Nghệ An", "Vinh", 105.692, "bac"], ["Ninh Bình", "Ninh Bình", 105.975, "bac"], ["Ninh Thuận", "Phan Rang - Tháp Chàm", 108.989, "nam"], ["Phú Thọ", "Việt Trì", 105.402, "bac"], ["Phú Yên", "Tuy Hòa", 109.293, "nam"], ["Quảng Bình", "Đồng Hới", 106.622, "bac"], ["Quảng Nam", "Tam Kỳ", 108.474, "nam"], ["Quảng Ngãi", "Quảng Ngãi", 108.792, "nam"], ["Quảng Ninh", "Hạ Long", 107.076, "bac"], ["Quảng Trị", "Đông Hà", 107.1, "nam"], ["Sóc Trăng", "Sóc Trăng", 105.973, "nam"], ["Sơn La", "Sơn La", 103.914, "bac"], ["Tây Ninh", "Tây Ninh", 106.098, "nam"], ["Thái Bình", "Thái Bình", 106.336, "bac"], ["Thái Nguyên", "Thái Nguyên", 105.825, "bac"], ["Thanh Hóa", "Thanh Hóa", 105.776, "bac"], ["Thừa Thiên Huế", "Huế", 107.59, "nam"], ["Tiền Giang", "Mỹ Tho", 106.36, "nam"], ["Thành phố Hồ Chí Minh", "Quận 1 (Sài Gòn)", 106.7, "nam"], ["Trà Vinh", "Trà Vinh", 106.345, "nam"], ["Tuyên Quang", "Tuyên Quang", 105.214, "bac"], ["Vĩnh Long", "Vĩnh Long", 105.972, "nam"], ["Vĩnh Phúc", "Vĩnh Yên", 105.605, "bac"], ["Yên Bái", "Yên Bái", 104.87, "bac"]];
var NEW34=[["Hà Nội", "Hà Nội"], ["Huế", "Thừa Thiên Huế"], ["Lai Châu", "Lai Châu"], ["Điện Biên", "Điện Biên"], ["Sơn La", "Sơn La"], ["Lạng Sơn", "Lạng Sơn"], ["Quảng Ninh", "Quảng Ninh"], ["Thanh Hóa", "Thanh Hóa"], ["Nghệ An", "Nghệ An"], ["Hà Tĩnh", "Hà Tĩnh"], ["Cao Bằng", "Cao Bằng"], ["Tuyên Quang", "Tuyên Quang"], ["Lào Cai", "Lào Cai"], ["Thái Nguyên", "Thái Nguyên"], ["Phú Thọ", "Phú Thọ"], ["Bắc Ninh", "Bắc Giang"], ["Hưng Yên", "Hưng Yên"], ["Hải Phòng", "Hải Phòng"], ["Ninh Bình", "Ninh Bình"], ["Quảng Trị", "Quảng Trị"], ["Đà Nẵng", "Đà Nẵng"], ["Quảng Ngãi", "Quảng Ngãi"], ["Gia Lai", "Bình Định"], ["Khánh Hòa", "Khánh Hòa"], ["Lâm Đồng", "Lâm Đồng"], ["Đắk Lắk", "Đắk Lắk"], ["Thành phố Hồ Chí Minh", "Thành phố Hồ Chí Minh"], ["Đồng Nai", "Đồng Nai"], ["Tây Ninh", "Long An"], ["Cần Thơ", "Cần Thơ"], ["Vĩnh Long", "Vĩnh Long"], ["Đồng Tháp", "Đồng Tháp"], ["Cà Mau", "Cà Mau"], ["An Giang", "An Giang"]];
function byName(n){for(var i=0;i<OLD63.length;i++)if(OLD63[i][0]===n)return OLD63[i];return null;}
function resolve(code){
 if(!code)return null;
 var p=String(code).split(":");
 if(p[0]==="old"){var o=byName(p.slice(1).join(":"));return o?{name:o[0],capital:o[1],lon:o[2],side:o[3],kind:"old"}:null;}
 if(p[0]==="new"){var nm=p.slice(1).join(":");
  for(var i=0;i<NEW34.length;i++)if(NEW34[i][0]===nm){var c=byName(NEW34[i][1]);
   return c?{name:nm,capital:c[1],lon:c[2],side:c[3],kind:"new"}:null;}}
 return null;}
function eot(y,mo,d,hour){
 var start=Date.UTC(y,0,0),cur=Date.UTC(y,mo-1,d);
 var N=Math.round((cur-start)/864e5);
 var D=((y%4===0&&y%100!==0)||y%400===0)?366:365;
 var g=2*Math.PI/D*(N-1+((hour==null?12:hour)-12)/24);
 return 229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g));}
/* UTC offset lich su Viet Nam theo ngay + phia Geneve (bac/nam). Tra {offset,note} note: ma canh bao. */
function histOffset(y,mo,d,side,hour){
 var t=y*10000+mo*100+d;
 if(t<19060701)return{offset:7.1083,note:"pre1906"};
 if(t<19110501)return{offset:7.1083,note:"phulien"};
 if(t<19430101)return{offset:7,note:""};
 if(t<19450315)return{offset:8,note:"1942"};
 if(t<19450902)return{offset:9,note:"1945tokyo"};
 if(t<19470401)return{offset:7,note:"1945"};
 if(t<19540721)return{offset:7,note:"1947control"};
 if(side==="nam"){
  if(t<19550701)return{offset:8,note:"nam1954"};
  if(t<19600101)return{offset:7,note:"nam1955"};
  if(t<19750613)return{offset:8,note:"nam1960"};
  return{offset:7,note:""};
 }
 return{offset:7,note:""};
}
function solar(y,mo,d,hour,minute,prov){
 var ho=histOffset(y,mo,d,prov.side,hour);
 var lonCorr=4*(prov.lon-15*ho.offset);
 var e=eot(y,mo,d,hour+(minute||0)/60);
 var clock=hour*60+(minute||0);
 var total=clock+lonCorr+e;
 return{offset:ho.offset,note:ho.note,lonCorr:lonCorr,eot:e,corr:lonCorr+e,clock:clock,total:total};}
/* khoang cach phut tu gio dong ho toi ranh gio le gan nhat (23,1,3,...,21) */
function boundaryDist(clockMin){
 var best=1e9,bnd=null;
 for(var k=0;k<12;k++){var b=((23+2*k)%24)*60;
  [b-1440,b,b+1440].forEach(function(x){var dd=Math.abs(clockMin-x);if(dd<best){best=dd;bnd=x;}});}
 return{dist:best,boundary:bnd};}
var api={OLD63:OLD63,NEW34:NEW34,resolve:resolve,eot:eot,histOffset:histOffset,solar:solar,boundaryDist:boundaryDist};
root.DHTL_TUVI_SOLAR=api;
if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof window!=="undefined"?window:this);
