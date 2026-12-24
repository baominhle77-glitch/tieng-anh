/* Hình tự vẽ cho ykb30 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
function o(n,cotSo,x,y,w,mau){var r='';for(var i=0;i<n;i++){r+="<rect x='"+(x+(i%cotSo)*w)+"' y='"+(y+Math.floor(i/cotSo)*w)+"' width='"+(w-2)+"' height='"+(w-2)+"' rx='1' fill='"+mau(i)+"'/>";}return r;}
window.HINH_AITOAN={
lenh:svg(150,c(170,20,'Ai gọi đội quân tới?',{a:'middle',b:1,s:14})
 +"<rect x='8' y='34' width='96' height='36' rx='9' fill='#ffe0b2'/><rect x='8' y='86' width='96' height='36' rx='9' fill='#f8bbd0'/><rect x='136' y='58' width='76' height='40' rx='9' fill='#fff59d'/><rect x='244' y='58' width='88' height='40' rx='9' fill='#ffcdd2'/><path d='M104 52 L134 70 M104 104 L134 88 M212 78 H242' stroke='#546e7a' stroke-width='3'/>"
 +c(56,57,'giun',{a:'middle',b:1})+c(56,109,'sữa, mì, trứng',{a:'middle',s:12})+c(174,76,'còi báo',{a:'middle',s:12})+c(174,91,'IL-4, IL-13',{a:'middle',s:12})+c(288,76,'bạch cầu',{a:'middle',s:12})+c(288,91,'ái toan',{a:'middle',s:12})+c(170,142,'Hai người gọi, một đội quân',{a:'middle',s:12})),
balop:svg(166,c(170,20,'Đóng ở lớp nào, hỏng việc lớp ấy',{a:'middle',b:1,s:14})
 +[['Lớp trong','đau, nôn, tiêu chảy, mất đạm','#ffccbc'],['Lớp cơ','no nhanh, nôn cơm cũ, tắc','#ffe0b2'],['Lớp ngoài','bụng đầy nước','#b3e5fc']].map((d,i)=>"<rect x='8' y='"+(32+i*44)+"' width='324' height='38' rx='8' fill='"+d[2]+"'/>"+c(18,56+i*44,d[0],{b:1})+c(324,56+i*44,d[1],{a:'end',s:12})).join('')),
dau:svg(152,c(170,20,'Bốn mảnh ghép nên nghĩ tới bệnh',{a:'middle',b:1,s:14})
 +[['Đau, nôn nhiều tháng','thuốc axit không đỡ'],['HP âm tính','soi: viêm nhẹ'],['Chàm, hen, mũi dị ứng','từ nhỏ'],['EOS cao','trong tờ máu']].map((d,i)=>"<rect x='"+(8+(i%2)*164)+"' y='"+(32+Math.floor(i/2)*58)+"' width='158' height='50' rx='9' fill='#e8eaf6'/>"+c(87+(i%2)*164,53+Math.floor(i/2)*58,d[0],{a:'middle',b:1,s:12})+c(87+(i%2)*164,71+Math.floor(i/2)*58,d[1],{a:'middle',s:12})).join('')),
mau:svg(136,c(170,20,'8 mẫu dạ dày của một người bệnh',{a:'middle',b:1,s:14})
 +[0,1,2,3,4,5,6,7].map(i=>"<circle cx='"+(30+i*40)+"' cy='60' r='16' fill='"+([1,4,6].includes(i)?'#e57373':'#eceff1')+"' stroke='#90a4ae'/>").join('')
 +c(170,100,'Chỉ khoảng 3 mẫu đủ tế bào để kết luận',{a:'middle',s:12})+c(170,122,'Lấy 1 mẫu: khoảng 2 phần 3 là trượt',{a:'middle',b:1,s:12,f:'#c62828'})),
saututuan:svg(140,c(170,20,'15 người lớn, 6 tuần không đạm thức ăn',{a:'middle',b:1,s:13})
 +"<rect x='14' y='40' width='92' height='46' rx='9' fill='#ef9a9a'/><rect x='124' y='40' width='92' height='46' rx='9' fill='#a5d6a7'/><rect x='234' y='40' width='92' height='46' rx='9' fill='#ef9a9a'/><path d='M106 63 H122 M216 63 H232' stroke='#546e7a' stroke-width='3'/>"
 +c(60,60,'Trước',{a:'middle',b:1})+c(60,77,'đầy tế bào',{a:'middle',s:12})+c(170,60,'Sau 6 tuần',{a:'middle',b:1})+c(170,77,'15/15 sạch',{a:'middle',s:12})+c(280,60,'Ăn lại',{a:'middle',b:1})+c(280,77,'bệnh trở lại',{a:'middle',s:12})+c(170,118,'Bỏ và thêm đều khớp: thức ăn là mồi',{a:'middle',s:12}))
};
})();
