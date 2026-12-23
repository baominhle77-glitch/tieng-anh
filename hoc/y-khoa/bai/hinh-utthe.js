/* Hình tự vẽ cho ykb17 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_UTTHE={
hai:svg(226,c(170,20,'Hai kiểu mọc trong thành dạ dày',{a:'middle',b:1,s:14})
 +[[10,0],[178,1]].map(function(d){var x=d[0],r="<rect x='"+x+"' y='76' width='152' height='14' fill='#f4b6a6'/><rect x='"+x+"' y='90' width='152' height='34' fill='#fbe3dc'/><rect x='"+x+"' y='124' width='152' height='26' fill='#e0a899'/>";
 if(d[1]){for(var i=0;i<46;i++){r+="<circle cx='"+(x+8+(i*37)%138)+"' cy='"+(92+(i*23)%54)+"' r='3.2' fill='#6a1b9a'/>"}}else{r+="<path d='M"+(x+40)+" 104 q-6 -52 36 -56 q42 4 36 56 z' fill='#6a1b9a'/>"}return r}).join('')
 +c(86,172,'Kiểu ruột: kết thành khối',{a:'middle',b:1})+c(254,172,'Kiểu lan toả: thấm ngầm',{a:'middle',b:1})
 +c(86,190,'soi là thấy, gắp là trúng',{a:'middle',s:11,f:'#555'})+c(254,190,'lớp mặt có khi vẫn lành',{a:'middle',s:11,f:'#555'})+c(170,216,'Chấm tím: tế bào ung thư. Hồng đậm trên cùng: lớp mặt.',{a:'middle',s:11})),
nhom:svg(196,c(170,20,'100 khối u, chia theo gen',{a:'middle',b:1,s:14})
 +o(100,20,20,34,15,function(i){return i<9?'#c62828':i<31?'#1565c0':i<51?'#6a1b9a':'#8d8d8d'})
 +[['#c62828','9: có virus Epstein-Barr'],['#1565c0','22: hỏng đội sửa lỗi gen'],['#6a1b9a','20: gen khá yên, đa số kiểu lan toả'],['#8d8d8d','50: nhiễm sắc thể rối, hay ở gần thực quản']].map(function(d,i){return "<rect x='20' y='"+(120+i*17)+"' width='11' height='11' fill='"+d[0]+"'/>"+c(38,130+i*17,d[1])}).join('')+c(170,193,'',{})),
khoa:svg(204,c(170,20,'Có ổ khoá thì chìa mới có ích',{a:'middle',b:1,s:14})
 +[['HER2','ăng-ten nhận lệnh lớn','khoảng 16 trên 100 người'],['MMR hỏng','lỗi gen chất đống','khoảng 13 trên 100 (Huế)'],['PD-L1','nút tắt miễn dịch','đổi theo chỗ lấy mẩu'],['Claudin 18.2','khoá dán bị lộ ra','cần từ 75% tế bào u']].map(function(d,i){var y=36+i*41;return "<rect x='14' y='"+y+"' width='312' height='34' rx='7' fill='#f3e5f5' stroke='#6a1b9a'/><circle cx='34' cy='"+(y+14)+"' r='6' fill='#6a1b9a'/><path d='M31 "+(y+16)+" h6 l2 12 h-10z' fill='#6a1b9a'/>"+c(52,y+21,d[0],{b:1})+c(148,y+15,d[1])+c(148,y+29,d[2],{s:11,f:'#555'})}).join('')),
to:svg(186,c(170,20,'Tờ kết quả giả định, đánh dấu cho dễ hỏi',{a:'middle',b:1,s:13})
 +"<rect x='14' y='32' width='312' height='144' fill='#fffdf5' stroke='#999'/>"
 +[['1. Có tế bào ác','có'],['2. Kiểu mọc','lan toả, tế bào nhẫn'],['3. Chỗ lấy','hang vị, 8 mẩu'],['4a. HER2','không có'],['4b. MMR','đủ'],['4c. PD-L1 (CPS)','CHƯA ĐO: hỏi'],['4d. Claudin 18.2','CHƯA ĐO: hỏi']].map(function(d,i){return c(24,51+i*19,d[0],{b:1})+c(160,51+i*19,d[1],{f:/CHƯA/.test(d[1])?'#b3261e':'#222',b:/CHƯA/.test(d[1])})}).join(''))
};
})();
