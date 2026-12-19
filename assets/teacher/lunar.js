/* Âm lịch VN GMT+7 (thuật toán Hồ Ngọc Đức, trích từ trang cũ) + tứ trụ. */
function jdFromDate(dd,mm,yy){const a=Math.floor((14-mm)/12),y=yy+4800-a,m=mm+12*a-3;
 return dd+Math.floor((153*m+2)/5)+365*y+Math.floor(y/4)-Math.floor(y/100)+Math.floor(y/400)-32045}
function newMoon(k){const T=k/1236.85,T2=T*T,T3=T2*T,dr=Math.PI/180;
 let Jd1=2415020.75933+29.53058868*k+0.0001178*T2-0.000000155*T3;
 Jd1+=0.00033*Math.sin((166.56+132.87*T-0.009173*T2)*dr);
 const M=359.2242+29.10535608*k-0.0000333*T2-0.00000347*T3;
 const Mpr=306.0253+385.81691806*k+0.0107306*T2+0.00001236*T3;
 const F=21.2964+390.67050646*k-0.0016528*T2-0.00000239*T3;
 let C1=(0.1734-0.000393*T)*Math.sin(M*dr)+0.0021*Math.sin(2*M*dr)-0.4068*Math.sin(Mpr*dr)
  +0.0161*Math.sin(2*Mpr*dr)-0.0004*Math.sin(3*Mpr*dr)+0.0104*Math.sin(2*F*dr)
  -0.0051*Math.sin((M+Mpr)*dr)-0.0074*Math.sin((M-Mpr)*dr)+0.0004*Math.sin((2*F+M)*dr)
  -0.0004*Math.sin((2*F-M)*dr)-0.0006*Math.sin((2*F+Mpr)*dr)+0.0010*Math.sin((2*F-Mpr)*dr)
  +0.0005*Math.sin((2*Mpr+M)*dr);
 const deltat=T<-11?0.001+0.000839*T+0.0002261*T2-0.00000845*T3-0.000000081*T*T3
  :-0.000278+0.000265*T+0.000262*T2;
 return Jd1+C1-deltat}
function sunLong(jd){const T=(jd-2451545.0)/36525,T2=T*T,dr=Math.PI/180;
 const M=357.52910+35999.05030*T-0.0001559*T2-0.00000048*T*T2;
 const L0=280.46645+36000.76983*T+0.0003032*T2;
 let DL=(1.914600-0.004817*T-0.000014*T2)*Math.sin(M*dr)
  +(0.019993-0.000101*T)*Math.sin(2*M*dr)+0.000290*Math.sin(3*M*dr);
 let L=(L0+DL)*dr;L=L-Math.PI*2*Math.floor(L/(Math.PI*2));
 return Math.floor(L/Math.PI*6)}
function newMoonDay(k){return Math.floor(newMoon(k)+0.5+7/24)}
function sunLongDay(jd){return sunLong(jd-0.5-7/24)}
function lunarMonth11(yy){const off=jdFromDate(31,12,yy)-2415021;
 const k=Math.floor(off/29.530588853);let nm=newMoonDay(k);
 if(sunLongDay(nm)>=9)nm=newMoonDay(k-1);return nm}
function leapMonthOffset(a11){const k=Math.floor((a11-2415021.076998695)/29.530588853+0.5);
 let last=0,i=1,arc=sunLongDay(newMoonDay(k+i));
 do{last=arc;i++;arc=sunLongDay(newMoonDay(k+i))}while(arc!==last&&i<14);
 return i-1}
function solarToLunar(dd,mm,yy){const dayNumber=jdFromDate(dd,mm,yy);
 const k=Math.floor((dayNumber-2415021.076998695)/29.530588853);
 let monthStart=newMoonDay(k+1);
 if(monthStart>dayNumber)monthStart=newMoonDay(k);
 let a11=lunarMonth11(yy),b11=a11,lunarYear;
 if(a11>=monthStart){lunarYear=yy;a11=lunarMonth11(yy-1)}
 else{lunarYear=yy+1;b11=lunarMonth11(yy+1)}
 const lunarDay=dayNumber-monthStart+1;
 const diff=Math.floor((monthStart-a11)/29);
 let lunarLeap=false,lunarMonth=diff+11;
 if(b11-a11>365){const leapDiff=leapMonthOffset(a11);
  if(diff>=leapDiff){lunarMonth=diff+10;if(diff===leapDiff)lunarLeap=true}}
 if(lunarMonth>12)lunarMonth-=12;
 if(lunarMonth>=11&&diff<4)lunarYear-=1;
 return{day:lunarDay,month:lunarMonth,year:lunarYear,leap:lunarLeap}}
function pillarYear(lunarYear){const i=((lunarYear-4)%60+60)%60;return{can:i%10,chi:i%12}}
function pillarMonth(yearCan,lunarMonth){const start=[2,4,6,8,0][yearCan%5];return{can:(start+lunarMonth-1)%10,chi:(lunarMonth+1)%12}}
function pillarDay(dd,mm,yy){const i=((jdFromDate(dd,mm,yy)-11)%60+60)%60;return{can:i%10,chi:i%12}}
function pillarHour(dayCan,hourChi){const start=[0,2,4,6,8][dayCan%5];return{can:(start+hourChi-1)%10,chi:hourChi-1}}
function fourPillars(dd,mm,yy,hourChi){const lun=solarToLunar(dd,mm,yy);const y=pillarYear(lun.year);
 const mo=pillarMonth(y.can,lun.month);const d=pillarDay(dd,mm,yy);
 const h=hourChi?pillarHour(d.can,hourChi):null;return{year:y,month:mo,day:d,hour:h}}
function hashStr(t){let h=2166136261;for(const c of t){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return Math.abs(h)}
