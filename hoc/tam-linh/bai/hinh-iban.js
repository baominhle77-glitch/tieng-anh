/* Hình tự vẽ cho tlc4111 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_IBAN={
nhathan:svg(180,c(170,20,'Lời nhắn đi đường nào?',{a:'middle',b:1,s:14})
 +"<ellipse cx='60' cy='66' rx='16' ry='24' fill='#a1452b'/><circle cx='60' cy='42' r='11' fill='#fff' stroke='#8d6e63' stroke-width='2'/><path d='M44 60 Q14 50 6 74 Q28 72 46 82 M76 60 Q106 50 114 74 Q92 72 74 82' fill='#a1452b'/><path d='M69 42 l9 4 l-9 3 Z' fill='#546e7a'/><ellipse cx='170' cy='72' rx='17' ry='11' fill='#e65100'/><circle cx='186' cy='62' r='8' fill='#263238'/><path d='M193 61 l8 2 l-8 3 Z' fill='#555'/><path d='M154 74 L132 92' stroke='#263238' stroke-width='5'/><circle cx='284' cy='54' r='13' fill='#ffcc80' stroke='#8d6e63' stroke-width='2'/><path d='M264 98 Q284 62 304 98 Z' fill='#5d4037'/><path d='M118 70 H134 M210 68 H250' stroke='#777' stroke-width='3'/><path d='M304 104 Q170 150 60 104' stroke='#2e7d32' stroke-width='3' fill='none' stroke-dasharray='6 5'/>"
 +c(60,118,'thần',{a:'middle',b:1,s:13})+c(170,110,'chàng rể chim',{a:'middle',b:1,s:13})+c(286,118,'người',{a:'middle',b:1,s:13})+c(170,154,'người đáp lại bằng mâm lễ',{a:'middle',s:12.5})),
bachim:svg(150,c(170,20,'Ba con chim, ba lời nhắn',{a:'middle',b:1,s:14})
 +[['#8d6e63','Ketupong','báo nguy'],['#c62828','Beragai','gặp lợn rừng'],['#37474f','Bìm bịp','có người mất']].map(function(d,i){var x=58+i*112;return "<ellipse cx='"+x+"' cy='66' rx='22' ry='14' fill='"+d[0]+"'/><circle cx='"+(x+20)+"' cy='54' r='10' fill='"+d[0]+"'/><circle cx='"+(x+23)+"' cy='52' r='2.5' fill='#fff'/><path d='M"+(x+29)+" 52 l10 3 l-10 3 Z' fill='#f9a825'/><path d='M"+(x-20)+" 68 l-16 12' stroke='"+d[0]+"' stroke-width='6'/>"+c(x,108,d[1],{a:'middle',b:1,s:13})+c(x,130,d[2],{a:'middle',s:12.5})}).join('')),
mam:svg(170,c(170,20,'Một mâm miring ở Saratok',{a:'middle',b:1,s:14})
 +"<ellipse cx='170' cy='88' rx='120' ry='46' fill='#d7b46a' stroke='#8d6e63' stroke-width='3'/><ellipse cx='170' cy='86' rx='18' ry='23' fill='#fffde7' stroke='#bcaaa4' stroke-width='2'/>"
 +[[96,74,'#fff','gạo'],[108,108,'#4a148c','nếp'],[232,108,'#fbc02d','chuối'],[244,74,'#66bb6a','trầu']].map(function(d){return "<circle cx='"+d[0]+"' cy='"+d[1]+"' r='13' fill='"+d[2]+"' stroke='#8d6e63'/>"}).join('')
 +c(170,91,'trứng',{a:'middle',b:1,s:12})+c(34,58,'gạo',{s:12.5})+c(38,132,'nếp',{s:12.5})+c(262,136,'chuối',{s:12.5})+c(276,52,'trầu',{s:12.5})+c(170,162,'thêm muối, cau, bánh chiên, rượu gạo',{a:'middle',s:12.5})),
sole:svg(160,c(170,20,'Số phần nói lên chuyện to hay nhỏ',{a:'middle',b:1,s:14})
 +[[3,'trong gia đình'],[5,'ở hành lang chung'],[7,'lễ hội'],[9,'cầu cho đông người']].map(function(d,i){var y=46+i*28,s=c(10,y+5,String(d[0]),{b:1,s:14});for(var j=0;j<d[0];j++)s+="<circle cx='"+(38+j*17)+"' cy='"+y+"' r='6.5' fill='#ef6c00'/>";return s+c(200,y+5,d[1],{s:12.5})}).join('')),
doi:svg(150,c(170,20,'Điềm xấu chưa phải là hết',{a:'middle',b:1,s:14})
 +"<rect x='6' y='56' width='92' height='40' rx='6' fill='#ffcdd2'/>"+c(52,81,'nghe điềm',{a:'middle',b:1,s:12.5})+"<rect x='124' y='34' width='92' height='40' rx='6' fill='#c8e6c9'/>"+c(170,59,'làm lễ',{a:'middle',b:1,s:12.5})+"<rect x='242' y='34' width='92' height='40' rx='6' fill='#a5d6a7'/>"+c(288,59,'đổi lành',{a:'middle',b:1,s:12.5})
 +"<rect x='124' y='92' width='92' height='40' rx='6' fill='#eceff1'/>"+c(170,117,'làm ngơ',{a:'middle',b:1,s:12.5})+"<rect x='242' y='92' width='92' height='40' rx='6' fill='#ef9a9a'/>"+c(288,117,'tai hoạ',{a:'middle',b:1,s:12.5})
 +"<path d='M98 70 L122 56 M98 82 L122 108 M216 54 H240 M216 112 H240' stroke='#777' stroke-width='3'/>"),
nia:svg(150,c(170,20,'Tối 31 tháng 5: đuổi lòng tham',{a:'middle',b:1,s:14})
 +"<rect x='10' y='44' width='250' height='46' fill='#d7ccc8' stroke='#6d4c41' stroke-width='2'/><path d='M72 44 V90 M134 44 V90 M196 44 V90' stroke='#6d4c41' stroke-width='2'/><path d='M10 90 V122 M72 90 V122 M134 90 V122 M196 90 V122 M260 90 V122' stroke='#6d4c41' stroke-width='4'/><path d='M4 132 H336' stroke='#558b2f' stroke-width='4'/><path d='M24 100 H262 Q300 100 306 122' stroke='#c62828' stroke-width='4' fill='none'/><path d='M299 116 L307 131 L313 115 Z' fill='#c62828'/>"
 +c(41,72,'phòng 1',{a:'middle',s:12})+c(103,72,'phòng 2',{a:'middle',s:12})+c(165,72,'phòng 3',{a:'middle',s:12})+c(228,72,'phòng 4',{a:'middle',s:12})+c(300,84,'hất đi',{a:'middle',b:1,s:12.5})),
ten:svg(140,c(170,20,'150 loài chim quanh rừng Lambir',{a:'middle',b:1,s:14})
 +"<rect x='20' y='40' width='278' height='30' fill='#66bb6a'/><rect x='298' y='40' width='22' height='30' fill='#cfd8dc'/>"+c(159,60,'139 loài có tên Iban',{a:'middle',b:1,s:13})+c(309,60,'11',{a:'middle',b:1,s:12.5})
 +"<rect x='20' y='84' width='78' height='30' fill='#ffa726'/>"+c(108,104,'39 loài gắn với chuyện thần, ma',{s:12.5})+c(170,134,'ô xám: chưa có tên',{a:'middle',s:12}))
};
})();
