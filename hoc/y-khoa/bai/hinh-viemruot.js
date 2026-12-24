/* Hình tự vẽ cho ykc6 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_VIEMRUOT={
noichay:svg(190,c(170,20,'Hai kiểu cháy',{a:'middle',b:1,s:14})
 +[[20,'Viêm loét'],[190,'Crohn']].map(function(d,i){var x=d[0],p="M"+(x+20)+" 130 V60 Q"+(x+20)+" 44 "+(x+36)+" 44 H"+(x+94)+" Q"+(x+110)+" 44 "+(x+110)+" 60 V118 Q"+(x+110)+" 134 "+(x+94)+" 134 H"+(x+72)+" V156";return "<path d='"+p+"' fill='none' stroke='#ffcc80' stroke-width='17' stroke-linejoin='round'/>"+(i?"<path d='M"+(x+20)+" 126 V100 M"+(x+50)+" 44 H"+(x+70)+" M"+(x+110)+" 84 V104' stroke='#d32f2f' stroke-width='17'/>":"<path d='M"+(x+72)+" 156 V134 H"+(x+94)+" Q"+(x+110)+" 134 "+(x+110)+" 118 V70' fill='none' stroke='#d32f2f' stroke-width='17' stroke-linejoin='round'/>")+c(x+65,96,d[1],{a:'middle',b:1,s:13})}).join('')
 +c(85,182,'liền một dải, từ cuối ruột',{a:'middle',s:11.5})+c(255,182,'từng khúc, chỗ nào cũng có',{a:'middle',s:11.5})),
tuong:svg(170,c(170,20,'Cắt ngang thành ruột',{a:'middle',b:1,s:14})
 +[[18,'Viêm loét: cháy mặt'],[182,'Crohn: cháy xuyên']].map(function(d,i){var x=d[0];return "<rect x='"+x+"' y='40' width='140' height='24' fill='#f8bbd0'/><rect x='"+x+"' y='64' width='140' height='28' fill='#ffe0b2'/><rect x='"+x+"' y='92' width='140' height='24' fill='#d7ccc8'/>"+(i?"<path d='M"+(x+56)+" 40 L"+(x+64)+" 124 H"+(x+78)+" L"+(x+88)+" 40 Z' fill='#d32f2f'/>":"<path d='M"+(x+20)+" 40 Q"+(x+70)+" 76 "+(x+120)+" 40 Z' fill='#d32f2f'/>")+c(x+70,140,d[1],{a:'middle',b:1,s:12.5})+c(x+70,158,i?'thủng, hẹp, rò':'máu, nhầy',{a:'middle',s:12})}).join('')),
bachmai:svg(176,c(170,20,'100 người nằm viện ở Bạch Mai',{a:'middle',b:1,s:14})
 +[['Ra máu',61,'#e53935'],['Đau bụng',55,'#fb8c00'],['Đi lỏng',29,'#fdd835'],['Sụt cân',17,'#8d6e63']].map(function(d,i){var y=34+i*35;return c(12,y+18,d[0],{b:1,s:12.5})+"<rect x='92' y='"+y+"' width='200' height='26' rx='6' fill='#eeeeee'/><rect x='92' y='"+y+"' width='"+(d[1]*2)+"' height='26' rx='6' fill='"+d[2]+"'/>"+c(302,y+18,String(d[1]),{b:1,s:13})}).join('')),
chuong:svg(150,c(170,20,'Chuông kêu: có lửa hay không?',{a:'middle',b:1,s:14})+cot(32,'#e8f5e9','#43a047','Ruột kích thích',['chuông nhạy, soi không thấy loét'])+cot(92,'#ffebee','#e53935','Viêm ruột mạn',['có lửa: máu, sụt cân, sốt, loét'])),
lao:svg(176,c(170,20,'Giống mặt, ngược thuốc',{a:'middle',b:1,s:14})
 +"<rect x='110' y='32' width='120' height='30' rx='15' fill='#ffe082'/><path d='M140 62 L86 92 M200 62 L254 92' stroke='#777' stroke-width='3'/><rect x='14' y='92' width='146' height='66' rx='10' fill='#e3f2fd' stroke='#1e88e5'/><rect x='180' y='92' width='146' height='66' rx='10' fill='#fce4ec' stroke='#d81b60'/>"
 +c(170,52,'loét ở ruột',{a:'middle',b:1,s:12.5})+c(87,114,'Lao ruột',{a:'middle',b:1})+c(87,136,'diệt vi khuẩn,',{a:'middle',s:12})+c(87,151,'cần lính khoẻ',{a:'middle',s:12})+c(253,114,'Crohn',{a:'middle',b:1})+c(253,136,'ghìm lính gác,',{a:'middle',s:12})+c(253,151,'cho ngừng bắn',{a:'middle',s:12})),
mo:svg(178,c(170,20,'100 người Crohn, mười năm đầu',{a:'middle',b:1,s:14})
 +o(100,20,30,36,14,function(i){return i<30?'#ef5350':(i<55?'#ffcc80':'#c8e6c9')})+c(170,132,'30 đến 55 người cần mổ, tuỳ nghiên cứu',{a:'middle',b:1,s:12.5})+c(170,154,'45 đến 70 người thì không',{a:'middle',s:12.5})),
sotay:svg(170,c(170,20,'Bảy ngày của Linh',{a:'middle',b:1,s:14})
 +['T2','T3','T4','T5','T6','T7','CN'].map(function(d,i){return c(86+i*38,46,d,{a:'middle',b:1,s:12})}).join('')
 +[['Số lần',['4','5','3','4','4','5','3']],['Có máu',['x','x','','x','x','x','']],['Dậy đêm',['','x','','','','x','']]].map(function(r,j){var y=54+j*34;return c(8,y+20,r[0],{b:1,s:12})+r[1].map(function(v,i){return "<rect x='"+(69+i*38)+"' y='"+y+"' width='34' height='29' rx='5' fill='"+(v===''?'#e8f5e9':(j?'#ffcdd2':'#fff3e0'))+"'/>"+c(86+i*38,y+20,v,{a:'middle',b:1,s:13})}).join('')}).join(''))
};
})();
