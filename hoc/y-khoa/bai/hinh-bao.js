/* Hình tự vẽ cho ykc2 */
(function(){
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg'><rect width='340' height='"+h+"' fill='#fff'/>"+b+"</svg>";}
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-size='"+(o.s||12)+"' fill='"+(o.f||"#222")+"' font-family='sans-serif'"+(o.a?" text-anchor='"+o.a+"'":"")+(o.b?" font-weight='bold'":"")+">"+s+"</text>";}
function cot(y,nen,vien,t,ds){return "<rect x='10' y='"+y+"' width='320' height='"+(26+ds.length*18)+"' rx='8' fill='"+nen+"' stroke='"+vien+"' stroke-width='1.5'/>"+c(20,y+18,t,{b:1,f:vien})+ds.map(function(d,i){return c(20,y+37+i*18,d)}).join('');}
var o='';for(var i=0;i<1000;i++){var k=i%50,r=(i-k)/50;o+="<rect x='"+(20+k*6)+"' y='"+(46+r*6)+"' width='5' height='5' fill='"+(i<6?'#b3261e':'#cfd8dc')+"'/>";}
window.HINH_BAO={
mau:svg(236,c(170,22,'Máu đi càng xa càng đen',{a:'middle',b:1,s:14})
 +"<defs><linearGradient id='baomau' x1='0' x2='1'><stop offset='0' stop-color='#d32f2f'/><stop offset='1' stop-color='#1c1412'/></linearGradient></defs>"
 +c(14,54,'Chảy ở dạ dày',{b:1})+"<rect x='14' y='62' width='312' height='20' rx='10' fill='url(#baomau)'/>"+c(14,100,'Qua hết ruột, bị tiêu hoá: phân đen, dính, bóng')
 +c(14,132,'Chảy gần hậu môn',{b:1})+"<rect x='266' y='140' width='60' height='20' rx='10' fill='#d32f2f'/>"+c(14,155,'Đường ngắn: máu còn đỏ tươi')
 +"<rect x='10' y='178' width='320' height='46' rx='8' fill='#fdecea' stroke='#b3261e'/>"+c(20,197,'Ngoại lệ: chảy ồ ạt ở trên cũng ra đỏ.',{b:1,f:'#b3261e'})+c(20,214,'Đỏ nhiều kèm choáng thì đi cấp cứu.')),
bach:svg(206,c(170,20,'1.000 người đi cầu ra máu, theo dõi một năm',{a:'middle',b:1,s:13})+c(170,37,'mỗi ô là một người',{a:'middle',s:11,f:'#555'})+o
 +c(20,184,'6 ô đỏ: tìm ra ung thư ruột',{b:1,f:'#b3261e'})+c(20,200,'994 ô xám: do chuyện khác')),
phanloai:svg(300,c(170,22,'Hỏi theo thứ tự này',{a:'middle',b:1,s:14})
 +cot(34,'#fdecea','#b3261e','1. ĐI NGAY',['Nôn ra máu, bã cà phê; phân đen dính','Đau dữ dội đột ngột; bí trung tiện','Choáng, tay chân lạnh, vã mồ hôi'])
 +cot(124,'#fff3d6','#8a5a00','2. HẸN KHÁM SỚM',['Nuốt nghẹn; sụt cân không rõ lý do','Đi cầu có ít máu; đổi thói quen đi cầu','Xanh xao, thiếu máu; vàng mắt'])
 +cot(214,'#e8f5e9','#1b5e20','3. THEO DÕI, CÓ GHI CHÉP',['Đầy bụng, buồn nôn nhẹ, có lý do','Quá hai ba tuần chưa hết thì đi khám']))
};
})();
