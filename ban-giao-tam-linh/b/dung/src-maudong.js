module.exports=V=>{const{chu,hop,mui,duong,tron,so,svg,nguoi}=V,T={},g='#b8860b';
const K={vai:[0,14],hong:[0,46]};
const ngoi={...K,khuyuT:[-15,28],tayT:[-18,44],khuyuP:[15,28],tayP:[18,44],goiT:[-24,50],chanT:[4,58],goiP:[24,50],chanP:[-4,58]};
const dung={...K,khuyuT:[-13,28],tayT:[-16,44],khuyuP:[13,28],tayP:[16,44],goiT:[-6,66],chanT:[-9,88],goiP:[6,66],chanP:[9,88]};
const gio={...ngoi,khuyuP:[17,4],tayP:[20,-14]};
const haitay={...ngoi,khuyuT:[-16,0],tayT:[-9,-20],khuyuP:[16,0],tayP:[9,-20]};
const mua={...dung,khuyuT:[-17,20],tayT:[-32,10],khuyuP:[17,20],tayP:[32,10],goiT:[-12,64],chanT:[-20,86],goiP:[10,64],chanP:[14,88]};
const chao=(x,y,c)=>duong(`M${x-15},${y+22} Q${x-14},${y-13} ${x},${y-14} Q${x+14},${y-13} ${x+15},${y+22} Z`,{f:'#d9534a',c:'#8c1d18'});
// ---- tlb1
T.lop=svg(300,'Ba lớp thờ nữ thần xếp chồng',chu(170,22,'Ba lớp xếp chồng, đọc từ dưới lên',{a:'middle',b:1,s:13})
 +hop(60,40,220,62,'LỚP 3. Mẫu Tam phủ, Tứ phủ: các Mẫu được xếp vào bốn cõi, có hàng quan, chầu, hoàng, cô, cậu',{f:'do',s:11})
 +mui(170,122,170,104)+hop(40,124,260,48,'LỚP 2. Mẫu thần: nữ thần được tôn là “mẹ” của làng, của nước',{f:'vang'})
 +mui(170,192,170,174)+hop(20,194,300,48,'LỚP 1. Nữ thần: Bà Trời, Bà Đất, Bà Nước, người nữ có công',{f:'luc'})
 +chu(170,262,'Lớp 3 có mượn thêm từ Đạo giáo Trung Hoa.|Lớp mới phủ lên, lớp cũ vẫn còn nhiều nơi thờ riêng.',{a:'middle',s:11,i:1}));
const o=(x,y,f,a,b,c)=>hop(x,y,146,92,'',{f})+chu(x+73,y+22,a,{a:'middle',b:1,s:13})+chu(x+73,y+42,b,{a:'middle',s:11.5})+chu(x+73,y+60,c,{a:'middle',s:11.5});
T.coi=svg(286,'Bốn phủ và bốn màu',chu(170,22,'Bốn phủ: mỗi cõi một Mẫu, một màu',{a:'middle',b:1,s:13})
 +o(16,36,'#f7b4ae','THIÊN PHỦ: trời','Mẫu Thượng Thiên','màu ĐỎ')+o(178,36,'#b9e0b9','NHẠC PHỦ: rừng núi','Mẫu Thượng Ngàn','màu XANH')
 +o(16,136,'#ffffff','THOẢI PHỦ: nước','Mẫu Thoải','màu TRẮNG')+o(178,136,'#ffe38a','ĐỊA PHỦ: đất','Mẫu Địa','màu VÀNG')
 +chu(170,250,'Tam phủ là ba cõi. Tứ phủ là bốn cõi.|UNESCO ghi tên ba cõi: trời, nước, rừng núi.',{a:'middle',s:11.5,i:1}));
{let n=chu(170,22,'Mốc nào có vật thật, mốc nào là lời kể?',{a:'middle',b:1,s:13})+duong('M60,44 L60,372',{w:3});
 const L=[['1557','Năm sinh trong truyện kể. Chỉ là lời kể.','xam',1],['1642','Đạo sắc chỉ còn BẢN SAO.','vang',1],['1683','Đạo sắc GỐC còn ở Phủ Dầy. Mốc chắc nhất.','luc',0],['Thế kỷ 18','Đoàn Thị Điểm viết truyện Vân Cát thần nữ.','xanh',0],['1887','Học giả Pháp tả miếu Liễu Hạnh trong vườn Văn Miếu.','xanh',0],['1913','In sách kể BA lần giáng sinh.','xanh',0],['2016','UNESCO ghi danh.','xanh',0]];
 L.forEach((l,i)=>{const y=44+i*47;n+=tron(60,y+18,6,{f:l[2]})+chu(50,y+22,l[0].replace('Thế kỷ ','TK '),{a:'end',b:1,s:11.5})+hop(76,y,250,38,l[1],{f:l[2],s:11.5,dut:l[3]})});
 T.moc=svg(394,'Dòng thời gian bằng chứng về Liễu Hạnh',n+chu(170,384,'Viền đứt: không còn bản gốc để kiểm',{a:'middle',s:11,i:1}))}
{let n=chu(170,22,'Thang bằng chứng: càng lên cao càng chắc',{a:'middle',b:1,s:13});
 [['4. Vật gốc có ghi năm, đã giám định',150,'luc'],['3. Bản sao của vật gốc',190,'vang'],['2. Sách ghi lại lời kể, biết năm in',230,'xanh'],['1. Lời kể, bảng treo, trang mạng không nguồn',280,'xam']].forEach((l,i)=>{n+=hop(170-l[1]/2,38+i*50,l[1],42,l[0],{f:l[2],s:11.5})});
 T.thang=svg(262,'Thang bốn bậc bằng chứng',n+chu(170,252,'Hỏi một mốc năm: nó đứng ở bậc mấy?',{a:'middle',s:11.5,i:1}))}
// ---- tlb2
{let n=chu(170,22,'Thứ bậc trong điện thờ, từ cao xuống',{a:'middle',b:1,s:13});
 [['Vua cha (Ngọc Hoàng…): thờ, không giáng',150,'xam'],['MẪU: trùm khăn, không múa',176,'do'],['QUAN LỚN: tướng, oai nghiêm',202,'vang'],['CHẦU BÀ: người nữ trưởng thành',228,'luc'],['ÔNG HOÀNG: phong lưu, văn võ',254,'xanh'],['CÔ: thiếu nữ, uyển chuyển',280,'tim'],['CẬU: trẻ nhỏ, tinh nghịch',300,'do']].forEach((l,i)=>{n+=hop(170-l[1]/2,34+i*38+(i==0?0:4),l[1],i==0?36:32,l[0],{f:l[2],s:11})});
 T.bac=svg(332,'Thứ bậc các hàng thánh',n+chu(170,316,'Dưới gầm: Ngũ Hổ (hổ), Ông Lốt (rắn)',{a:'middle',s:11.5,i:1}))}
{let n=chu(170,22,'Năm Quan Lớn: năm màu áo',{a:'middle',b:1,s:13});
 [['Đệ Nhất','trời','#e0463a'],['Đệ Nhị','rừng','#4c9a4f'],['Đệ Tam','nước','#ffffff'],['Đệ Tứ','đất','#f4c430'],['Đệ Ngũ','sông Tranh','#3d6fc4']].forEach((q,i)=>{const x=38+i*66;
  n+=tron(x,56,11,{f:'#fbe3c8'})+duong(`M${x-13},46 L${x+13},46 L${x+8},36 L${x-8},36 Z`,{f:q[2]})+duong(`M${x-9},68 L${x+9},68 L${x+24},98 L${x+15},102 L${x+13},92 L${x+17},140 L${x-17},140 L${x-13},92 L${x-15},102 L${x-24},98 Z`,{f:q[2]})+duong(`M${x-13},100 L${x+13},100`,{w:4,c:g})+chu(x,160,q[0],{a:'middle',b:1,s:11.5})+chu(x,175,q[1],{a:'middle',s:11})});
 T.quan=svg(212,'Màu áo năm vị Quan Lớn',n+chu(170,199,'Bốn vị đầu theo màu phủ. Vị thứ năm lệch luật.',{a:'middle',s:11.5,i:1}))}
{let n=chu(170,22,'Đồ cầm trên tay nói gì?',{a:'middle',b:1,s:13});
 const c=(i,ve,a,b)=>{const x=60+(i%3)*110,y=36+Math.floor(i/3)*122;n+=hop(x-50,y,100,114,'',{f:'trang'})+ve(x,y+36)+chu(x,y+82,a,{a:'middle',b:1,s:11.5})+chu(x,y+97,b,{a:'middle',s:11})};
 c(0,(x,y)=>duong(`M${x-22},${y+22} L${x+20},${y-24} L${x+25},${y-29} L${x+23},${y-20} L${x-18},${y+25} Z`,{f:'#dfe6ee'})+duong(`M${x-26},${y+10} L${x-8},${y+27}`,{w:3,c:g}),'Kiếm, đao','hàng Quan');
 c(1,(x,y)=>duong(`M${x},${y+24} L${x-30},${y-8} Q${x},${y-38} ${x+30},${y-8} Z`,{f:'vang'})+[-18,-6,6,18].map(d=>duong(`M${x},${y+24} L${x+d},${y-20}`,{w:1})).join(''),'Quạt','Chầu, Cô, Hoàng');
 c(2,(x,y)=>duong(`M${x-26},${y+26} L${x+14},${y-14}`,{w:4,c:'#8b5a2b'})+duong(`M${x+10},${y-18} L${x+18},${y-10} L${x+32},${y-24} L${x+24},${y-32} Z`,{f:'#d9b48a',c:'#8b5a2b'}),'Mái chèo','Cô Bơ (nước)');
 c(3,(x,y)=>duong(`M${x-28},${y+22} L${x+28},${y-26}`,{w:4,c:'#8b5a2b'})+[0,1,2].map(k=>duong(`M${x-14+k*14},${y+10-k*12} l-3,14`,{c:'#c0392b',w:3})).join(''),'Hèo (gậy)','Ông Hoàng Bảy');
 c(4,(x,y)=>duong(`M${x-3},${y+26} L${x+3},${y+26} L${x+3},${y-4} L${x-3},${y-4} Z`,{f:'#b98a56'})+duong(`M${x-9},${y-4} Q${x-12},${y-20} ${x},${y-34} Q${x+12},${y-20} ${x+9},${y-4} Z`,{f:'#ffb347',c:'#c0392b'}),'Mồi lửa','hàng Chầu, Cô');
 c(5,(x,y)=>[-16,0,16].map(d=>tron(x+d,y-2+Math.abs(d)/4,9,{f:'#f4c430'})+duong(`M${x+d-5},${y+Math.abs(d)/4} l10,0`)).join('')+duong(`M${x-26},${y-16} Q${x},${y-26} ${x+26},${y-16}`,{w:2}),'Lục lạc','hàng Cậu');
 T.do=svg(286,'Sáu loại đồ cầm',n)}
T.hoi=svg(290,'Bốn câu hỏi để đoán vị thánh',chu(170,22,'Bốn câu hỏi, loại dần',{a:'middle',b:1,s:13})+V.day(36,['Hàng nào? Nhìn dáng: oai nghiêm, đằm, phong lưu, uyển chuyển, trẻ con','Phủ nào? Nhìn màu: đỏ trời, xanh rừng, trắng nước, vàng đất','Đồ gì? Nhìn tay: kiếm, quạt, chèo, hèo, bút, lục lạc','Tên gì? NGHE câu hát xưng danh rồi mới chốt'],{f:['xanh','vang','luc','do']}).n+chu(170,274,'Chưa nghe xưng danh thì chỉ là “có lẽ”.',{a:'middle',s:11.5,i:1}));
{const bar=(y,t,a,b)=>chu(16,y,t,{b:1})+hop(16,y+8,300,22,'',{f:'xam',r:3})+hop(16,y+8,300*a/b,22,'',{f:'luc',r:3})+chu(26,y+24,`khớp ${a} trên ${b} vị`,{b:1});
 T.khop=svg(170,'Độ khớp giữa màu áo và màu phủ',chu(170,22,'Luật “áo theo màu phủ” đúng tới đâu?',{a:'middle',b:1,s:13})+bar(48,'Bốn vị đầu của mỗi hàng',19,19)+bar(102,'Từ vị thứ năm trở đi',10,15)+chu(170,158,'Đếm từ một danh sách 34 vị có ghi phủ và màu',{a:'middle',s:11,i:1}))}
// ---- tlb3
T.cho=svg(300,'Sơ đồ chỗ ngồi trong buổi hầu',chu(170,22,'Ai ngồi ở đâu (nhìn từ trên xuống)',{a:'middle',b:1,s:13})
 +hop(70,34,200,34,'BAN THỜ, gương, lễ vật',{f:'do',b:1})+duong('M100,82 L240,82 L240,186 L100,186 Z',{f:'#fbe9d0'})+chu(170,180,'chiếu hầu',{a:'middle',s:11,i:1})
 +tron(170,122,17,{f:'#d9534a'})+chu(170,152,'thanh đồng',{a:'middle',b:1,s:11.5})+mui(170,103,170,72)
 +tron(122,122,12,{f:'xanh'})+tron(218,122,12,{f:'xanh'})+chu(92,120,'phụ|đồng',{a:'end',s:11})+chu(248,120,'phụ|đồng',{s:11})
 +hop(16,196,104,46,'CUNG VĂN: đàn, trống, phách, hát',{f:'vang',s:11})+[0,1,2,3,4,5,6,7].map(i=>tron(142+(i%4)*46,204+Math.floor(i/4)*32,9,{f:'luc'})).join('')
 +chu(210,266,'người dự',{a:'middle',b:1,s:11.5})+chu(170,288,'Vị trí cung văn mỗi đền mỗi khác.',{a:'middle',s:11,i:1}));
{let n=chu(170,22,'Một giá hầu: tám bước',{a:'middle',b:1,s:13});const h=(i,t,f)=>{const x=i%2?178:20,y=38+Math.floor(i/2)*70;n+=hop(x,y,142,54,t,{f,s:11.5})+so(x+2,y+2,i+1)};
 ['Trùm khăn đỏ, ngồi xếp bằng','Người xoay tròn, giơ tay: “đã giáng”','Tung khăn, mặc áo của vị ấy','Cầm hương lạy, khua khói','Múa bằng đồ cầm của vị ấy','Ngồi nghe văn, rượu, trà','Nhận lễ, ban lộc, nói với người dự','Ra dấu, phủ khăn lại: “thánh thăng”'].forEach((t,i)=>h(i,t,['do','do','vang','vang','luc','luc','luc','do'][i]));
 for(let r=0;r<4;r++){const y=65+r*70;n+=mui(163,y,176,y);if(r<3)n+=mui(240,y+28,104,y+42)}
 T.gia=svg(336,'Tám bước của một giá hầu',n+chu(170,324,'Rồi trùm khăn chờ vị kế tiếp: quay về bước 1',{a:'middle',s:11.5,i:1}))}
T.khan=svg(232,'Ba trạng thái của chiếc khăn đỏ',chu(170,22,'Chiếc khăn đỏ là công tắc của nghi lễ',{a:'middle',b:1,s:13})
 +nguoi(60,82,1,ngoi)+chao(60,82)+nguoi(170,82,1,gio,{f:'#fbe3c8'})+chao(170,82)+nguoi(280,72,1,dung,{c:'#c0392b',f:'#fbe3c8'})
 +duong('M306,52 q14,-12 22,2 q-6,10 -16,8 z',{f:'#d9534a',c:'#8c1d18'})
 +chu(60,186,'Khăn phủ',{a:'middle',b:1})+chu(60,202,'chờ, chưa là ai',{a:'middle',s:11})+chu(170,186,'Giơ tay',{a:'middle',b:1})+chu(170,202,'báo vị đã về',{a:'middle',s:11})+chu(280,186,'Khăn bỏ ra',{a:'middle',b:1})+chu(280,202,'là vị thánh',{a:'middle',s:11})
 +chu(170,222,'Giá Mẫu dừng ở cảnh giữa, không bỏ khăn.',{a:'middle',s:11.5,i:1}));
T.dang=svg(218,'Ba dáng trong giá Quan',chu(170,22,'Ba dáng dễ nhận trong một giá Quan',{a:'middle',b:1,s:13})
 +nguoi(60,66,1,{...dung,khuyuT:[-10,26],tayT:[-3,14],khuyuP:[10,26],tayP:[3,14]},{c:'#c0392b',f:'#fbe3c8'})+duong('M60,78 L56,46 M60,78 L60,44 M60,78 L64,46',{w:2,c:'#8b5a2b'})+duong('M57,40 q-6,-6 1,-12 M63,40 q7,-6 0,-12',{w:1,c:'#888'})
 +nguoi(170,66,1,mua,{c:'#c0392b',f:'#fbe3c8'})+duong('M138,76 L118,44 M202,76 L222,44',{w:3,c:'#6b7c8f'})
 +nguoi(280,92,1,{...ngoi,khuyuP:[14,20],tayP:[8,8]},{c:'#c0392b',f:'#fbe3c8'})+duong('M284,92 L295,92 L293,102 L286,102 Z',{f:'vang'})
 +chu(60,178,'Dâng hương',{a:'middle',b:1})+chu(60,194,'lạy, khua khói',{a:'middle',s:11})+chu(170,178,'Múa kiếm',{a:'middle',b:1})+chu(170,194,'ra oai võ tướng',{a:'middle',s:11})+chu(280,178,'Ngồi',{a:'middle',b:1})+chu(280,194,'rượu, nghe văn',{a:'middle',s:11}));
{let n=chu(170,22,'Cả buổi hầu: một vòng lặp nhiều lần',{a:'middle',b:1,s:13});const d=V.day(36,['TRƯỚC: bày lễ, thầy cúng đọc sớ mời, xin phép','CÁC GIÁ MẪU: trùm khăn, không múa','CÁC GIÁ QUAN: áo từng vị, múa võ','CÁC GIÁ CHẦU, rồi ÔNG HOÀNG','CÁC GIÁ CÔ, rồi CẬU: nhẹ, vui','KẾT: vị cuối cùng thăng, thường là một Cậu'],{f:['xam','do','vang','luc','tim','xam']});
 T.buoi=svg(d.h+26,'Trình tự cả buổi hầu',n+d.n+chu(170,d.h+12,'Một buổi thường có khoảng 15 tới 24 giá',{a:'middle',s:11.5,i:1}))}
return T};
