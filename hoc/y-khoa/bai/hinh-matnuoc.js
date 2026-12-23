(function(){
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-family='sans-serif' font-size='"+(o.s||12)+"' fill='"+(o.f||'#222')+"' text-anchor='"+(o.a||'start')+"'"+(o.b?" font-weight='bold'":'')+">"+s+"</text>"}
function r(x,y,w,h,f,k){return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='8' fill='"+f+"' stroke='"+(k||'none')+"'/>"}
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg' role='img'>"+r(0,0,340,h,'#fffaf0')+b+"</svg>"}
function cot(y,f,k,t,a){return r(10,y,320,24+a.length*18,f,k)+c(20,y+17,t,{b:1,f:k,s:13})+a.map(function(s,i){return c(20,y+37+i*18,'• '+s)}).join('')}
window.HINH_MATNUOC={
mucdo:svg(330,c(170,22,'Mức mất nước theo dấu lâm sàng',{a:'middle',b:1,s:14})
 +cot(34,'#e8f5e9','#2e7d32','KHÔNG ĐÁNG KỂ',['Uống tốt, tiểu đều, vẫn chơi','Không có hai dấu của nhóm dưới'])
 +cot(118,'#fff3d6','#a86400','MẤT NƯỚC VỪA: từ hai dấu trở lên',['Bứt rứt hoặc cáu','Khát, uống háo hức','Mắt trũng'])
 +cot(230,'#fdecea','#b3261e','MẤT NƯỚC NẶNG: từ hai dấu trở lên, khám ngay',['Lừ đừ hoặc bất tỉnh','Mắt trũng','Uống kém hoặc không uống được','Véo da trở lại từ 2 giây trở lên'])),
goi:svg(196,c(170,22,'Đi cấp cứu ngay, hoặc gọi 115',{a:'middle',b:1,s:14})
 +cot(34,'#fdecea','#b3261e','THẤY MỘT TRONG CÁC DẤU NÀY',['Khó gọi dậy, lơ mơ','Không uống được gì','Da, môi xanh tái, da lạnh','Thở nhanh hoặc khó thở'])
 +c(170,156,'Còn tỉnh và nuốt được thì vẫn cho uống',{a:'middle',f:'#555'})+c(170,174,'từng chút trên đường đi',{a:'middle',f:'#555'})),
tile:svg(190,c(170,22,'Cùng mất nửa lít nước',{a:'middle',b:1,s:14})
 +c(20,56,'Người lớn 60 kg')+r(20,64,300,22,'#e3eefb','#1565c0')+r(20,64,3,22,'#b3261e')+c(320,104,'mất chưa tới 1%',{a:'end',f:'#1565c0'})
 +c(20,126,'Bé 10 kg')+r(20,134,300,22,'#e3eefb','#1565c0')+r(20,134,15,22,'#b3261e')+c(320,176,'mất 5% cân nặng',{a:'end',b:1,f:'#b3261e'})),
bon:svg(210,c(170,22,'Ruột như cái bồn có hai vòi',{a:'middle',b:1,s:14})
 +r(10,36,155,130,'#e8f5e9','#2e7d32')+c(87,56,'BÌNH THƯỜNG',{a:'middle',b:1,f:'#2e7d32'})+c(20,82,'Chảy vào: 8–9 lít')+c(20,104,'Hút lại: gần hết')+c(20,126,'Ra theo phân: rất ít')
 +r(175,36,155,130,'#fdecea','#b3261e')+c(252,56,'TIÊU CHẢY',{a:'middle',b:1,f:'#b3261e'})+c(185,82,'Chảy vào: vẫn nhiều')+c(185,104,'Hút lại: hỏng')+c(185,126,'Ra ngoài: rất nhiều')
 +c(170,190,'Số lít là của người lớn trong một ngày',{a:'middle',f:'#555'}))
};
})();
