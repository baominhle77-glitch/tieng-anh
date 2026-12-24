/* Hình tự vẽ cho tlc4109 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_CAPSAC={
bacden:svg(190,c(170,20,'Ba bậc đèn của nhóm Miền',{a:'middle',b:1,s:14})
 +[[3,36],[7,72],[12,120]].map(function(d,i){var y=36+i*48,s='';for(var j=0;j<d[0];j++){s+="<ellipse cx='"+(84+j*13)+"' cy='"+(y+15)+"' rx='4' ry='8' fill='#fb8c00'/><rect x='"+(82+j*13)+"' y='"+(y+23)+"' width='4' height='10' fill='#8d6e63'/>"}return "<rect x='8' y='"+y+"' width='324' height='42' rx='10' fill='"+['#fff3e0','#ffe0b2','#ffcc80'][i]+"'/>"+c(18,y+27,d[0]+' đèn',{b:1,s:14})+s+c(324,y+20,String(d[1]),{a:'end',b:1,s:15})+c(324,y+36,'binh mã',{a:'end',s:11.5})}).join('')),
tenam:svg(160,c(170,20,'Tờ sắc: quyền đi kèm lời hứa',{a:'middle',b:1,s:14})
 +"<rect x='60' y='32' width='220' height='118' rx='6' fill='#fff8e1' stroke='#c62828' stroke-width='3'/>"
 +c(170,56,'Tên âm',{a:'middle',b:1,s:15})+c(170,74,'để về với tổ tiên',{a:'middle',s:12.5})+"<path d='M74 84 H266 M170 90 V142' stroke='#c62828'/>"
 +c(115,108,'10 điều',{a:'middle',b:1,s:14})+c(115,128,'cấm',{a:'middle',s:14})+c(225,108,'10 điều',{a:'middle',b:1,s:14})+c(225,128,'nguyện',{a:'middle',s:14})),
thudden:svg(180,c(170,20,'Thụ đèn: giữ yên cho đèn sáng',{a:'middle',b:1,s:14})
 +"<circle cx='170' cy='84' r='15' fill='#ffcc80'/><path d='M140 156 Q142 102 170 102 Q198 102 200 156 Z' fill='#c62828'/><path d='M170 50 V160' stroke='#558b2f' stroke-width='5' opacity='.55'/><path d='M96 104 H244' stroke='#558b2f' stroke-width='6'/>"
 +[104,170,236].map(function(x){var y=x===170?46:98;return "<ellipse cx='"+x+"' cy='"+(y-6)+"' rx='6' ry='11' fill='#fb8c00'/>"}).join('')
 +c(170,175,'cây tre có thanh ngang vừa tầm vai',{a:'middle',s:12.5})),
matna:svg(170,c(170,20,'Người đeo mặt nạ của nhóm Mùn',{a:'middle',b:1,s:14})
 +"<path d='M36 44 Q80 28 124 44 Q128 112 80 136 Q32 112 36 44 Z' fill='#a1887f' stroke='#4e342e' stroke-width='3'/><circle cx='62' cy='74' r='8' fill='#fff'/><circle cx='98' cy='74' r='8' fill='#fff'/><path d='M56 100 Q80 124 104 100 Z' fill='#fff'/>"
 +[['Nồi, chảo, chổi','ký ức đi tìm đất'],['Săn bắn, làm nương','dạy việc đàn ông'],['Trò cười','cho bài học dễ nhớ']].map(function(d,i){var y=36+i*42;return "<rect x='146' y='"+y+"' width='186' height='37' rx='8' fill='#ede7f6'/>"+c(156,y+16,d[0],{b:1,s:13})+c(156,y+31,d[1],{s:12})}).join(''))
};
})();
