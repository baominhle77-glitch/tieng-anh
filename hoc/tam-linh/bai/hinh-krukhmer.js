/* Hình tự vẽ cho tlc4103 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_KRUKHMER={
nghe:svg(190,c(170,20,'Một tên, nhiều nghề',{a:'middle',b:1,s:14})
 +[['Pha thuốc','lá, rễ, vỏ cây','#c8e6c9'],['Nắn xương','bó, buộc','#ffe0b2'],['Xem bói','tìm vì sao','#d1c4e9'],['Lên đồng','cho hồn mượn thân','#ffcdd2']].map(function(d,i){var x=14+(i%2)*160,y=36+Math.floor(i/2)*74;return "<rect x='"+x+"' y='"+y+"' width='152' height='64' rx='12' fill='"+d[2]+"'/>"+c(x+76,y+28,d[0],{a:'middle',b:1,s:13.5})+c(x+76,y+49,d[1],{a:'middle',s:12})}).join('')),
bongde:svg(160,c(170,20,'Tỉnh lệch nhau',{a:'middle',b:1,s:14})
 +[['Não',150,'#ffb74d'],['Cơ thể',230,'#90a4ae']].map(function(d,i){var y=36+i*42;return c(10,y+20,d[0],{b:1,s:12.5})+"<rect x='66' y='"+y+"' width='"+(d[1]-66)+"' height='30' rx='6' fill='#37474f'/><rect x='"+d[1]+"' y='"+y+"' width='"+(330-d[1])+"' height='30' rx='6' fill='"+d[2]+"'/>"+c(74,y+20,'ngủ',{s:12,f:'#fff'})+c(322,y+20,'tỉnh',{a:'end',s:12})}).join('')
 +"<path d='M150 32 V126 M230 32 V126' stroke='#d32f2f' stroke-width='2.5' stroke-dasharray='5 4'/>"+c(190,146,'khoảng này là bóng đè',{a:'middle',b:1,s:12.5})),
balan:svg(156,c(170,20,'Bị bóng đè, trên 100 người khám',{a:'middle',b:1,s:14})
 +[['Có chấn thương nặng',67,'#e53935'],['Không có',22,'#64b5f6']].map(function(d,i){var y=34+i*56;return c(16,y+14,d[0],{b:1,s:12.5})+"<rect x='16' y='"+(y+20)+"' width='260' height='24' rx='6' fill='#eeeeee'/><rect x='16' y='"+(y+20)+"' width='"+(d[1]*2.6)+"' height='24' rx='6' fill='"+d[2]+"'/>"+c(286,y+38,String(d[1]),{b:1,s:14})}).join('')),
lan:svg(178,c(170,20,'48 xưởng được hỏi',{a:'middle',b:1,s:14})
 +o(48,12,30,34,23,function(i){return i<9?'#8e24aa':(i<34?'#ef5350':'#c8e6c9')})+c(16,142,'9 bắt đầu bằng hồn nhập',{b:1,s:12.5,f:'#8e24aa'})+c(16,158,'25 ngất hàng loạt, khởi đầu khác',{s:12.5})+c(16,174,'14 không có vụ nào',{s:12.5})),
haitang:svg(156,c(170,20,'Hai câu hỏi cho một chuyện',{a:'middle',b:1,s:14})+cot(32,'#e3f2fd','#1e88e5','Làm sao mà ngã?',['mệt, nóng, đói, thở gấp'])+cot(94,'#f3e5f5','#8e24aa','Vì sao là chúng tôi?',['đất có oan, chủ không kính']))
};
})();
