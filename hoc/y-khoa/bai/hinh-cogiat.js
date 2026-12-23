(function(){
function c(x,y,s,o){o=o||{};return "<text x='"+x+"' y='"+y+"' font-family='sans-serif' font-size='"+(o.s||12)+"' fill='"+(o.f||'#222')+"' text-anchor='"+(o.a||'start')+"'"+(o.b?" font-weight='bold'":'')+">"+s+"</text>"}
function r(x,y,w,h,f,k){return "<rect x='"+x+"' y='"+y+"' width='"+w+"' height='"+h+"' rx='8' fill='"+f+"' stroke='"+(k||'none')+"'/>"}
function svg(h,b){return "<svg viewBox='0 0 340 "+h+"' xmlns='http://www.w3.org/2000/svg' role='img'>"+r(0,0,340,h,'#fffaf0')+b+"</svg>"}
function cot(y,f,k,t,a){return r(10,y,320,24+a.length*18,f,k)+c(20,y+17,t,{b:1,f:k,s:13})+a.map(function(s,i){return c(20,y+37+i*18,'• '+s)}).join('')}
window.HINH_COGIAT={
lam:svg(252,c(170,22,'Trong cơn co giật do sốt',{a:'middle',b:1,s:14})
 +cot(34,'#e8f5e9','#2e7d32','LÀM NGAY',['Ghi giờ bắt đầu và kết thúc cơn','Bảo vệ đầu bằng tay hoặc gối mềm','Dọn đồ vật nhọn hoặc nguy hiểm quanh trẻ','Sau cơn: đặt trẻ nằm nghiêng, xem thở'])
 +cot(142,'#fdecea','#b3261e','KHÔNG LÀM',['Không giữ chặt trẻ, không cố ngăn cơn','Không nhét gì vào miệng trẻ','Không cởi trần, không chườm nước lạnh','Không để trẻ ở một mình'])),
goi:svg(262,c(170,22,'Khi nào gọi cấp cứu (theo NHS)',{a:'middle',b:1,s:14})
 +cot(34,'#fdecea','#b3261e','GỌI CẤP CỨU NGAY',['Cơn kéo dài trên 5 phút','Cơn đầu tiên của trẻ','Co giật chỉ một bên người','Lơ mơ hơn bình thường quá 1 giờ sau cơn','Hai cơn trở lên trong 24 giờ'])
 +cot(176,'#f3f3f3','#555','Ở VIỆT NAM',['Số cấp cứu là 115 (kiến thức chung, không lấy từ nguồn)','Nguồn Anh dùng số 999; bài này không đổi mốc'])),
};
})();
