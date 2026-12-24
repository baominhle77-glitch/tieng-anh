/* Hình tự vẽ cho tlc4110 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_BENNUOC={
bennuoc:svg(180,c(170,20,'Một bến nước, nhìn từ bên cạnh',{a:'middle',b:1,s:14})
 +"<path d='M0 60 H190 L230 120 H340 V180 H0 Z' fill='#a1887f'/><path d='M0 104 H196 L216 122' stroke='#4fc3f7' stroke-width='10' fill='none'/><path d='M200 96 H262' stroke='#7cb342' stroke-width='8'/><path d='M262 98 Q270 112 270 150' stroke='#29b6f6' stroke-width='6' fill='none'/><path d='M255 150 H340' stroke='#29b6f6' stroke-width='8'/>"
 +[30,80,130].map(function(x){return "<rect x='"+(x-4)+"' y='40' width='8' height='24' fill='#5d4037'/><circle cx='"+x+"' cy='36' r='16' fill='#388e3c'/>"}).join('')
 +c(14,96,'mạch nước ngầm',{s:12.5,f:'#fff',b:1})+c(236,84,'ống tre',{s:12.5,b:1})+c(334,172,'chảy ra ruộng',{a:'end',s:12.5,f:'#fff',b:1})),
muaray:svg(150,c(170,20,'Đếm tuổi bằng mùa rẫy',{a:'middle',b:1,s:14})
 +"<path d='M30 74 H310' stroke='#8d6e63' stroke-width='4'/>"
 +[[30,'0','đặt tên'],[86,'1',''],[142,'3',''],[198,'7',''],[254,'15',''],[310,'17','lớn']].map(function(d){return "<circle cx='"+d[0]+"' cy='74' r='15' fill='#fdd835' stroke='#8d6e63' stroke-width='2'/>"+c(d[0],79,d[1],{a:'middle',b:1,s:13})+c(d[0],108,d[2],{a:'middle',s:12.5})}).join('')
 +c(170,136,'mỗi mốc là một lần cúng cho đứa trẻ',{a:'middle',s:12.5})),
chuben:svg(150,c(170,20,'Ai giữ, ai ra nói?',{a:'middle',b:1,s:14})
 +"<rect x='8' y='36' width='150' height='72' rx='10' fill='#f8bbd0'/><rect x='182' y='36' width='150' height='72' rx='10' fill='#bbdefb'/><path d='M160 72 H178' stroke='#555' stroke-width='3'/>"
 +c(83,62,'Dòng họ vợ',{a:'middle',b:1,s:14})+c(83,84,'giữ quyền với bến',{a:'middle',s:12.5})+c(257,62,'Người chồng',{a:'middle',b:1,s:14})+c(257,84,'thay mặt vợ',{a:'middle',s:12.5})
 +c(170,134,'có buôn, người vợ đứng ra lo lễ luôn',{a:'middle',s:12.5})),
rungnuoc:svg(170,c(170,20,'Rừng nuôi bến, bến nuôi buôn',{a:'middle',b:1,s:14})
 +[['Mưa','rơi xuống','#b3e5fc'],['Đất rừng','giữ rồi nhả dần','#c8e6c9'],['Bến nước','có nước mùa khô','#81d4fa'],['Cả buôn','giữ lại rừng','#ffe0b2']].map(function(d,i){var x=i%2?176:8,y=i<2?36:104;return "<rect x='"+x+"' y='"+y+"' width='156' height='52' rx='10' fill='"+d[2]+"'/>"+c(x+78,y+22,(i+1)+'. '+d[0],{a:'middle',b:1,s:13.5})+c(x+78,y+41,d[1],{a:'middle',s:12.5})}).join(''))
};
})();
