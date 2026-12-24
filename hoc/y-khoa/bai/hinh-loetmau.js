/* Hình tự vẽ cho ykb23 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_LOETMAU={
tuong:svg(176,c(170,20,'Một chỗ bong, hai tai nạn',{a:'middle',b:1,s:14})
 +[0,1].map(function(i){var x=10+i*164;return "<rect x='"+x+"' y='34' width='156' height='104' rx='10' fill='#fff3e0'/><rect x='"+x+"' y='66' width='156' height='46' fill='#ef9a9a'/>"+(i?"<path d='M"+(x+58)+" 66 L"+(x+70)+" 112 H"+(x+86)+" L"+(x+98)+" 66 Z' fill='#fff3e0'/><path d='M"+(x+78)+" 74 V130 M"+(x+70)+" 121 L"+(x+78)+" 132 L"+(x+86)+" 121' fill='none' stroke='#6d4c41' stroke-width='4'/>":"<path d='M"+(x+52)+" 66 Q"+(x+78)+" 104 "+(x+104)+" 66 Z' fill='#fff3e0'/><path d='M"+x+" 92 H"+(x+156)+"' stroke='#b71c1c' stroke-width='7'/><path d='M"+(x+78)+" 88 V46 M"+(x+78)+" 80 L"+(x+66)+" 50 M"+(x+78)+" 80 L"+(x+90)+" 50' stroke='#e53935' stroke-width='4'/>")+c(x+78,156,i?'Thủng':'Chảy máu',{a:'middle',b:1,s:14})+c(x+78,171,i?'xuyên cả thành':'trúng mạch máu',{a:'middle',s:12})}).join('')),
nhan:svg(176,c(170,20,'Nguy cơ loét gấp mấy lần?',{a:'middle',b:1,s:14})
 +[['Không có gì',1,'#a5d6a7'],['Chỉ vi khuẩn',18,'#ffcc80'],['Chỉ thuốc chống viêm',19,'#ffb74d'],['Có cả hai',61,'#e53935']].map(function(d,i){var y=30+i*35,w=Math.max(4,d[1]*4.4);return c(12,y+12,d[0],{b:1,s:12.5})+"<rect x='12' y='"+(y+16)+"' width='"+w+"' height='14' rx='4' fill='"+d[2]+"'/>"+c(18+w,y+28,String(d[1]),{b:1,s:13})}).join('')),
muoi:svg(170,c(88,22,'NÊN',{a:'middle',b:1,s:15})+c(252,22,'ĐỪNG',{a:'middle',b:1,s:15})
 +[['Gọi 115','Nằm, đắp ấm','Nôn thì nằm nghiêng','Mang vỏ thuốc'],['Ăn, uống, kể cả sữa','Thêm viên giảm đau','Tự lái xe','Chờ tới sáng']].map(function(a,i){return a.map(function(s,j){var x=8+i*164,y=32+j*33;return "<rect x='"+x+"' y='"+y+"' width='160' height='28' rx='8' fill='"+(i?'#ffcdd2':'#c8e6c9')+"'/>"+c(x+80,y+19,s,{a:'middle',b:1,s:12.5})}).join('')}).join(''))
};
})();
