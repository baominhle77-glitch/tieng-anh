/* Hình tự vẽ cho tlc4101 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_MIEUTHAI={
haimieu:svg(200,c(170,20,'Hai vị, hai căn nhà',{a:'middle',b:1,s:14})
 +"<path d='M10 160 H330' stroke='#8d6e63' stroke-width='3'/><rect x='82' y='92' width='10' height='68' fill='#a1887f'/><rect x='54' y='86' width='66' height='7' fill='#ffb300'/><rect x='66' y='58' width='42' height='28' fill='#fff8e1' stroke='#ef6c00'/><path d='M56 60 L87 28 L118 60 Z' fill='#ef6c00'/>"
 +"<path d='M214 160 V128 M286 160 V128 M236 160 V128 M264 160 V128' stroke='#6d4c41' stroke-width='5'/><rect x='206' y='100' width='88' height='28' fill='#efebe9' stroke='#6d4c41'/><path d='M198 102 L250 70 L302 102 Z' fill='#6d4c41'/><path d='M294 128 L318 160' stroke='#6d4c41' stroke-width='3'/>"
 +c(87,178,'Phra Phum: cao, một cột',{a:'middle',s:12,b:1})+c(252,178,'Chao Thi: thấp, nhiều chân',{a:'middle',s:12,b:1})+c(170,195,'cách làm mỗi vùng một khác',{a:'middle',s:11.5})),
lop:svg(186,c(170,20,'Lớp mới chồng lên lớp cũ',{a:'middle',b:1,s:14})
 +[['Thần người Hoa','lư hương','#ffcdd2'],['Đạo Phật','sư tụng kinh','#fff59d'],['Thần gốc Ấn Độ','Brahma bốn mặt','#ffe0b2'],['Phi: hồn của đất, sông, nhà','lớp dưới cùng','#c8e6c9']].map(function(d,i){var y=32+i*38,x=52-i*14;return "<rect x='"+x+"' y='"+y+"' width='"+(340-2*x)+"' height='34' rx='6' fill='"+d[2]+"' stroke='#8d6e63'/>"+c(x+10,y+22,d[0],{b:1,s:12})+c(330-x,y+22,d[1],{a:'end',s:11.5})}).join('')),
le:svg(186,c(170,20,'Một tiếng mời vị giữ đất',{a:'middle',b:1,s:14})
 +['Chọn ngày giờ, chọn chỗ','Trải vải trắng, bày đồ, thắp nhang','Đặt tượng vào: nhà có người ở','Dâng đồ, buộc vải ba màu quanh cột'].map(function(d,i){var y=32+i*38;return "<circle cx='28' cy='"+(y+16)+"' r='13' fill='"+(i==2?'#ef6c00':'#ffcc80')+"'/>"+c(28,y+21,String(i+1),{a:'middle',b:1})+(i<3?"<path d='M28 "+(y+30)+" V"+(y+41)+"' stroke='#ef6c00' stroke-width='2'/>":'')+c(52,y+21,d,{s:12.5,b:i==2?1:0})}).join('')),
erawan:svg(190,c(170,20,'Lễ thường tới lúc đang ở đáy',{a:'middle',b:1,s:14})
 +"<path d='M16 60 L60 84 L104 66 L150 134 L196 78 L244 90 L290 62 L326 76' fill='none' stroke='#5c6bc0' stroke-width='3'/><circle cx='150' cy='134' r='7' fill='#c62828'/><path d='M168 40 V146' stroke='#ef6c00' stroke-width='2' stroke-dasharray='5 4'/>"
 +c(174,50,'dựng miếu',{b:1,s:12.5})+c(140,152,'tệ nhất',{a:'end',s:12.5,b:1})+c(170,174,'sau đáy, đường hay tự đi lên',{a:'middle',s:12.5})+c(170,188,'hình minh hoạ, không phải số đo',{a:'middle',s:11})),
bangrak:svg(182,c(170,20,'100 ngôi miếu ở quận Bang Rak',{a:'middle',b:1,s:14})
 +o(100,20,30,36,14,function(i){return i<60?'#ffb74d':i<87?'#81c784':i<95?'#64b5f6':'#e0e0e0'})+c(170,130,'60 dọc đường, ngõ',{a:'middle',s:12.5,b:1})+c(170,150,'27 trước toà nhà, 8 trên cao',{a:'middle',s:12.5})+c(170,170,'còn lại: chủ yếu bên hông nhà',{a:'middle',s:12}))
};
})();
