/* Hình tự vẽ cho ykb20 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_MALT={
hailoai:svg(180,c(170,20,'Cùng dạ dày, hai thủ phạm',{a:'middle',b:1,s:14})
 +cot(34,'#ffebee','#c62828','Ung thư thường gặp',['mọc từ tế bào lót','kháng sinh không làm tan'])+cot(108,'#e3f2fd','#1565c0','U lympho MALT',['mọc từ bạch cầu lính canh','giai đoạn sớm hay tan khi hết HP'])),
coi:svg(196,c(170,20,'Lửa ăn ga từ ống HP',{a:'middle',b:1,s:14})
 +[['Có HP','#2e7d32','ống mở',1,'u lớn dần'],['Diệt HP','#b3261e','ống khoá',0,'u tan dần'],['Đổi gen','#6a1b9a','bình riêng',1,'u vẫn sống']].map(function(d,i){var x=58+i*112;return c(x,46,d[0],{a:'middle',b:1})+(d[3]?"<path d='M"+x+" 62 q26 34 0 58 q-26 -24 0 -58' fill='#ff9800' stroke='#e65100'/>":"<path d='M"+(x-8)+" 118 q8 -12 0 -24 M"+(x+8)+" 118 q8 -12 0 -24' stroke='#999' fill='none' stroke-width='2'/>")+"<rect x='"+(x-30)+"' y='124' width='60' height='14' rx='5' fill='"+d[1]+"'/>"+c(x,156,d[2],{a:'middle',s:11.5})+c(x,178,d[4],{a:'middle',s:12,b:1})}).join('')),
tram:svg(178,c(170,20,'100 người giai đoạn sớm, chỉ diệt HP',{a:'middle',b:1,s:13.5})
 +o(100,20,30,36,14,function(i){return i<77?'#66bb6a':'#ffb74d'})+c(170,132,'77 hết u',{a:'middle',b:1})+c(170,154,'23 cần theo dõi tiếp hoặc cách khác',{a:'middle',s:12.5})),
vi:svg(232,c(170,20,'Hết u, tính trên 100 người',{a:'middle',b:1,s:14})
 +[['Nằm nông',82,'#66bb6a'],['Ăn sâu hơn',55,'#ffb74d'],['Chưa ra hạch',78,'#66bb6a'],['Đã ra hạch gần',56,'#ffb74d'],['Không đổi gen',78,'#66bb6a'],['Có đổi gen',22,'#e57373']].map(function(d,i){var y=38+i*31;return c(8,y+15,d[0],{s:12})+"<rect x='112' y='"+y+"' width='"+(d[1]*2)+"' height='21' rx='4' fill='"+d[2]+"'/>"+c(118+d[1]*2,y+15,''+d[1],{s:12.5,b:1})}).join('')),
bon:svg(196,c(170,20,'Bốn câu phải có câu trả lời',{a:'middle',b:1,s:14})
 +[['1. Sâu tới đâu?','siêu âm nội soi'],['2. Lan chưa?','chụp cắt lớp'],['3. Có HP không?','thử hai cách'],['4. Có đổi gen không?','xét nghiệm mẫu']].map(function(d,i){var x=6+(i%2)*168,y=36+Math.floor(i/2)*78;return "<rect x='"+x+"' y='"+y+"' width='160' height='68' rx='10' fill='#fff8e1' stroke='#f9a825'/>"+c(x+80,y+28,d[0],{a:'middle',b:1,s:13})+c(x+80,y+50,d[1],{a:'middle',s:12})}).join('')),
so:svg(190,"<rect x='30' y='10' width='280' height='170' rx='8' fill='#fffde7' stroke='#8d6e63'/>"+c(170,34,'Trang đầu cuốn sổ',{a:'middle',b:1,s:14})
 +[['Độ sâu','lớp nông'],['Hạch','không'],['HP','có, đã diệt ngày …'],['Đổi gen','không'],['Soi lại','ngày …']].map(function(d,i){var y=60+i*25;return c(48,y,d[0]+':',{b:1,s:12.5})+c(130,y,d[1],{s:12.5})+"<path d='M46 "+(y+7)+" H294' stroke='#d7ccc8'/>"}).join(''))
};
})();
