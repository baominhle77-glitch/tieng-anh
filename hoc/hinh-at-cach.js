(function(){
var XANH='#e3f4e6',VX='#3a8a4a',VANG='#fff3d6',VV='#c98a00',DO='#fde4e1',VD='#c0392b',LAM='#e4eefb',VL='#3d6fb6',XAM='#f2f2f2',VXAM='#888';
function T(x,y,s,o){o=o||{};var fs=o.fs||12,lh=o.lh||Math.round(fs*1.3),a=o.a||'start',p=s.split('|');
var r='<text x="'+x+'" y="'+y+'" font-size="'+fs+'" fill="'+(o.c||'#222')+'"'+(a!='start'?' text-anchor="'+a+'"':'')+(o.b?' font-weight="bold"':'')+'>';
for(var i=0;i<p.length;i++)r+='<tspan x="'+x+'" dy="'+(i?lh:0)+'">'+p[i]+'</tspan>';return r+'</text>'}
function R(x,y,w,h,f,s,o){o=o||{};return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(o.rx==null?8:o.rx)+'" fill="'+f+'" stroke="'+s+'" stroke-width="1.5"'+(o.dash?' stroke-dasharray="5 3"':'')+'/>'}
function B(x,y,w,h,f,s,t,o){o=o||{};var fs=o.fs||12,lh=Math.round(fs*1.3),n=t.split('|').length,ty=y+h/2-(n-1)*lh/2+fs*0.35;
if(o.trai)return R(x,y,w,h,f,s,o)+T(x+8,y+fs+6,t,{fs:fs,b:o.b});
return R(x,y,w,h,f,s,o)+T(x+w/2,ty,t,{fs:fs,a:'middle',b:o.b})}
function A(x1,y1,x2,y2,o){o=o||{};var c=o.c||'#555',dx=x2-x1,dy=y2-y1,L=Math.sqrt(dx*dx+dy*dy),ux=dx/L,uy=dy/L,bx=x2-ux*8,by=y2-uy*8,px=-uy*4.5,py=ux*4.5;
return '<line x1="'+x1+'" y1="'+y1+'" x2="'+bx.toFixed(1)+'" y2="'+by.toFixed(1)+'" stroke="'+c+'" stroke-width="1.6"'+(o.dash?' stroke-dasharray="4 3"':'')+'/><polygon points="'+x2+','+y2+' '+(bx+px).toFixed(1)+','+(by+py).toFixed(1)+' '+(bx-px).toFixed(1)+','+(by-py).toFixed(1)+'" fill="'+c+'"/>'}
function L(x1,y1,x2,y2,o){o=o||{};return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(o.c||'#999')+'" stroke-width="'+(o.w||1)+'"'+(o.dash?' stroke-dasharray="'+o.dash+'"':'')+'/>'}
function K(h,tt,n){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 '+h+'" width="100%" style="max-width:620px;display:block;margin:8px auto;background:#fff;border:1px solid #ddd;border-radius:10px" role="img"><title>'+tt+'</title>'+n+'</svg>'}
function GHI(y,s){return T(10,y,s,{fs:11,c:'#666'})}

/* ===== at1: sơ đồ chọn loại câu tự nhủ ===== */
function hang(y,q,co,khong,cao){cao=cao||62;return B(10,y,420,40,VANG,VV,q,{b:1})+A(112,y+40,112,y+52)+A(327,y+40,327,y+52)+
B(10,y+52,205,cao,XANH,VX,co,{fs:11})+B(225,y+52,205,cao,XAM,VXAM,khong,{fs:11})}
var at1chon=K(512,'Sơ đồ chọn loại câu tự nhủ theo ba câu hỏi: loại việc, có đang lo không, và câu có trái xa điều mình tin không',
T(220,22,'Chọn câu tự nhủ qua ba câu hỏi',{fs:14,b:1,a:'middle'})+
hang(36,'1. Việc cần khéo léo, chính xác, hoặc là kỹ năng còn mới?','Có: dùng câu hướng dẫn, nói|ngắn bước cần làm, ví dụ|“mắt nhìn bóng, khuỷu tay cao”.','Không (việc dùng sức, đã thạo):|tự nói vẫn giúp nhưng ít hơn;|nguồn chưa chỉ rõ loại câu|nào hợp hơn.')+
A(220,150,220,166)+
hang(168,'2. Bạn đang lo hoặc căng thẳng về việc đó?','Có: tự nói bằng tên mình hoặc|“bạn”, ví dụ “Vì sao [Tên]|đang lo?”, thay vì xưng “tôi”.','Không: dùng câu ở bước 1;|cách xưng tên được thử chủ|yếu trong tình huống căng thẳng.')+
A(220,282,220,298)+
hang(300,'3. Câu định nói có trái xa điều bạn đang tin về mình?','Có: đừng lặp đi lặp lại câu đó.|Đổi sang câu về việc cụ thể,|hoặc xét câu đó đúng ở đâu|và chưa đúng ở đâu.','Không: dùng câu đó và ghi|lại cảm nhận trước, sau|(bảng tự theo dõi ở phần 3).')+
A(220,414,220,430)+
B(50,428,340,42,LAM,VL,'Tập dùng câu đó trước khi vào việc thật|(số lần tập: nguồn không quy định)')+
GHI(486,'Sơ đồ do web vẽ để tóm tắt các nghiên cứu trong bài (Hatzigeorgiadis 2011,')+GHI(500,'Kross 2014, Wood 2009), không phải hình của nguồn.'));

/* ===== at1: thẻ so sánh câu nên và không nên ===== */
function dong(y,nhan,trai,phai,ghi,cao){cao=cao||48;return T(10,y+12,nhan,{fs:11,b:1,c:'#333'})+
B(10,y+18,195,cao,DO,VD,trai,{fs:11})+A(208,y+18+cao/2,232,y+18+cao/2)+B(235,y+18,195,cao,XANH,VX,phai,{fs:11})+T(10,y+cao+36,ghi,{fs:11,c:'#444'})}
var at1the=K(440,'Thẻ so sánh: ba cặp câu tự nhủ, bên trái là cách kém hơn hoặc có hại, bên phải là cách nghiên cứu cho thấy tốt hơn',
T(220,22,'Câu tự nhủ: thay vì … thì nên thử …',{fs:14,b:1,a:'middle'})+
T(107,44,'Thay vì',{fs:12,b:1,a:'middle',c:VD})+T(332,44,'Nên thử',{fs:12,b:1,a:'middle',c:VX})+
dong(52,'Khi làm việc cần khéo léo (Hatzigeorgiadis 2011)','“Cố lên!”|(câu động viên chung)','“Mắt nhìn bóng, khuỷu tay cao”|(câu hướng dẫn cụ thể)','Câu hướng dẫn hiệu quả hơn câu động viên, rõ nhất|với việc cần khéo léo.')+
dong(170,'Khi đang lo, căng thẳng (Kross 2014)','“Vì sao tôi đang lo?”|(xưng “tôi”)','“Vì sao [Tên] đang lo?”|(xưng tên mình hoặc “bạn”)','Xưng tên giúp nhìn sự việc từ xa hơn, ít xấu hổ và ít|nghiền ngẫm hơn sau đó.')+
dong(288,'Khi đang nghĩ thấp về bản thân (Wood 2009)','Lặp đi lặp lại câu|“Tôi là người đáng|được yêu thương”','Xét xem câu đó đúng|ở điểm nào và chưa|đúng ở điểm nào',
'Người tự trọng thấp lặp câu thì thấy tệ hơn; nhóm xét cả|hai mặt không bị giảm tâm trạng như vậy.',56)+
GHI(414,'Thẻ do web vẽ; câu ở cặp 1 là ví dụ minh hoạ, câu ở cặp 2 và 3')+GHI(428,'theo cách diễn đạt trong các nghiên cứu.'));

/* ===== at1: bảng tự theo dõi 14 ngày ===== */
var bang='',x0=140,cw=20,ys=[52,74,106,138,170,202],nh=['Ngày','Câu đã dùng|(ghi A hoặc B)','Căng thẳng|trước (0–10)','Căng thẳng|sau (0–10)','Kết quả đo được|(số lỗi, thời gian)'];
bang+=R(10,52,410,150,'#fff','#666',{rx:0})+R(10,52,410,22,LAM,'#666',{rx:0});
for(var i=1;i<ys.length-1;i++)bang+=L(10,ys[i+0],420,ys[i+0],{c:'#666'});
for(var d=0;d<=14;d++)bang+=L(x0+d*cw,52,x0+d*cw,202,{c:d==7?'#333':'#aaa',w:d==7?2:1});
for(d=1;d<=14;d++)bang+=T(x0+(d-0.5)*cw,67,''+d,{fs:11,a:'middle'});
bang+=T(16,67,nh[0],{fs:11,b:1});for(i=1;i<5;i++)bang+=T(16,ys[i]+13,nh[i],{fs:11,lh:13});
bang+=T(x0+3.5*cw,44,'Tuần 1: câu cũ (A)',{fs:11,a:'middle',b:1})+T(x0+10.5*cw,44,'Tuần 2: câu mới (B)',{fs:11,a:'middle',b:1});
var thuoc=L(40,236,400,236,{c:'#333',w:1.5});for(i=0;i<=10;i++){var tx=40+i*36;thuoc+=L(tx,231,tx,241,{c:'#333'})+T(tx,254,''+i,{fs:11,a:'middle'})}
thuoc+=T(24,272,'0 = không căng thẳng',{fs:11})+T(400,272,'10 = căng thẳng nhất',{fs:11,a:'end'});
var at1bang=K(368,'Mẫu bảng tự theo dõi 14 ngày: mỗi ngày ghi câu đã dùng, mức căng thẳng trước và sau theo thang 0 đến 10, và một kết quả đo được',
T(220,22,'Bảng tự theo dõi 14 ngày (mẫu do web đề xuất)',{fs:14,b:1,a:'middle'})+bang+
T(10,222,'Thang chấm điểm:',{fs:11,b:1})+thuoc+
T(10,298,'• Chấm điểm ngay trước và ngay sau mỗi lần dùng câu tự nhủ.|• Nếu được, ghi thêm một kết quả đo khách quan, vì điểm tự chấm|  cũng chịu ảnh hưởng của chính kỳ vọng của bạn.|• Số 14 ngày và thang 0–10 là đề xuất của web; nguồn không quy định.',{fs:11,lh:15}));

/* ===== at8: sơ đồ quyết định thuyết phục hay thao túng ===== */
var q3='3. Có dấu hiệu nào sau đây không?|• Thúc bạn quyết định ngay|• Đi từ việc nhỏ đến việc lớn|• Gây tội lỗi, nài nỉ dai dẳng,|   doạ rút tình cảm khi bạn từ chối|• Nói đi nói lại rằng bạn nhớ sai|• Tách bạn khỏi người thân, nguồn tin';
var at8qd=K(432,'Sơ đồ quyết định ba câu hỏi để phân biệt thuyết phục với thao túng và biết nên làm gì',
T(220,22,'Đang được thuyết phục hay bị thao túng?',{fs:14,b:1,a:'middle'})+
B(10,36,250,58,VANG,VV,'1. Có đe doạ bạo lực, hoặc hành vi|kiểm soát lặp lại làm bạn sợ hãi,|đảo lộn sinh hoạt hằng ngày?',{fs:12})+
A(260,65,280,65)+T(262,58,'Có',{fs:11,b:1})+
B(280,26,150,78,DO,VD,'Có thể là kiểm soát|cưỡng ép, ở Anh là tội|hình sự. Hãy tìm cơ|quan có thẩm quyền|hoặc dịch vụ hỗ trợ.',{fs:11})+
A(135,94,135,120)+T(142,111,'Không',{fs:11,b:1})+
B(10,122,250,58,VANG,VV,'2. Người kia đưa lý lẽ, bằng chứng|bạn tự kiểm được, và để bạn có|thời gian suy nghĩ?',{fs:12})+
A(260,151,280,151)+T(262,144,'Có',{fs:11,b:1})+
B(280,118,150,66,XANH,VX,'Gần với thuyết phục|lý tính. Tự kiểm bằng|chứng rồi mới quyết;|bạn vẫn có quyền từ chối.',{fs:11})+
A(135,180,135,206)+T(142,197,'Không',{fs:11,b:1})+
B(10,208,250,114,VANG,VV,q3,{fs:11,trai:1})+
A(260,265,280,265)+T(262,258,'Có',{fs:11,b:1})+
B(280,222,150,86,DO,VD,'Dấu hiệu thao túng.|Dừng lại, chưa quyết.|Hỏi một người ngoài|cuộc, kiểm nguồn độc|lập, ghi chép sự việc.',{fs:11})+
A(135,322,135,348)+T(142,339,'Không',{fs:11,b:1})+
B(10,350,420,34,XAM,VXAM,'Chưa thấy dấu hiệu rõ. Vẫn kiểm thông tin trước khi quyết.',{fs:12})+
GHI(404,'Sơ đồ do web vẽ để tóm tắt các nguồn trong bài; danh sách dấu')+GHI(418,'hiệu là tổng hợp, chưa được kiểm định như công cụ chẩn đoán.'));

/* ===== at8: thang chân trong cửa ===== */
function vach(y,nhan,pt,chu,mau){return T(20,y+10,nhan,{fs:11})+R(175,y,pt*2.4,13,mau,mau,{rx:2})+T(175+pt*2.4+5,y+10,chu,{fs:11,b:1})}
var at8thang=K(448,'Sơ đồ thang chân trong cửa: nhận lời một việc nhỏ trước làm tăng tỷ lệ đồng ý việc lớn sau đó, kèm số liệu của Freedman và Fraser năm 1966',
T(220,22,'Chân trong cửa: từ lời nhận nhỏ đến yêu cầu lớn',{fs:14,b:1,a:'middle'})+
B(10,118,200,62,LAM,VL,'Bậc 1: nhận lời một việc nhỏ|(trả lời vài câu hỏi, dán một|biển nhỏ, ký một kiến nghị)',{fs:11})+
B(210,40,220,140,DO,VD,'Bậc 2: được đề nghị một|việc lớn hơn nhiều, ví dụ|dựng một tấm biển lớn|“Lái xe cẩn thận” trên|bãi cỏ trước nhà',{fs:11})+
A(110,116,205,72,{c:VD})+
T(10,206,'Tỷ lệ đồng ý việc lớn (Freedman và Fraser, 1966):',{fs:12,b:1})+
T(10,226,'Thí nghiệm 1 (36 người mỗi nhóm)',{fs:11,b:1,c:'#555'})+
vach(234,'Chỉ được hỏi việc lớn',22.2,'22,2%',VXAM)+vach(254,'Đã nhận việc nhỏ trước',52.8,'52,8%',VD)+
T(10,288,'Thí nghiệm 2 (tấm biển lớn)',{fs:11,b:1,c:'#555'})+
vach(296,'Chỉ được hỏi việc lớn',16.7,'16,7%',VXAM)+
T(20,326,'Bốn nhóm nhận việc nhỏ',{fs:11})+R(175,316,47*2.4,13,VD,VD,{rx:2})+R(175+47*2.4,316,29*2.4,13,'#f3b3aa',VD,{rx:2})+T(175+76*2.4+5,326,'47–76%',{fs:11,b:1})+
B(10,344,420,62,XANH,VX,'Cách tự vệ: trước mỗi yêu cầu lớn, hãy tự hỏi “Nếu ngay từ đầu|người này đề nghị việc này, mình có đồng ý không?”. Nếu câu trả|lời là không, lời nhận nhỏ trước đó không phải lý do để nhận tiếp.',{fs:11,trai:1})+
GHI(424,'Bậc thang và câu tự hỏi do web vẽ, rút ra từ cơ chế; số liệu')+GHI(438,'lấy từ bài gốc của Freedman và Fraser.'));

/* ===== at8: phiếu ghi sự việc ===== */
function o(y,nhan,dong){var r=T(22,y,nhan,{fs:11,b:1});for(var i=0;i<dong;i++)r+=L(22,y+16+i*18,418,y+16+i*18,{c:'#999',dash:'2 3'});return r}
var at8phieu=K(456,'Mẫu phiếu ghi một sự việc: ngày giờ, nơi, chuyện xảy ra, lời nói nguyên văn, người có mặt, bằng chứng kèm theo, ảnh hưởng tới bạn và đã kể với ai',
T(220,22,'Phiếu ghi một sự việc (khi nghi bị gaslighting)',{fs:14,b:1,a:'middle'})+
R(10,34,420,306,'#fffdf7','#999')+
T(22,56,'Ngày, giờ:',{fs:11,b:1})+L(100,58,220,58,{c:'#999',dash:'2 3'})+T(232,56,'Nơi:',{fs:11,b:1})+L(262,58,418,58,{c:'#999',dash:'2 3'})+
o(84,'Chuyện gì đã xảy ra (kể theo đúng thứ tự):',2)+
o(140,'Lời nói nguyên văn (ghi trong ngoặc kép, không tóm tắt):',2)+
o(196,'Ai có mặt hoặc nghe thấy (nhân chứng):',1)+
o(234,'Bằng chứng kèm theo (tin nhắn đã lưu, ảnh chụp màn hình):',1)+
o(272,'Ảnh hưởng tới bạn (sợ hãi, mất ngủ, phải bỏ việc gì):',1)+
o(310,'Đã kể với ai (người thân, hàng xóm, dịch vụ hỗ trợ), khi nào:',1)+
B(10,350,420,62,DO,VD,'An toàn trước hết: cất phiếu ở nơi người kia không tìm thấy|(sổ đóng gáy hoặc bản điện tử có ngày giờ). Nếu đang sống cùng|người đó, hãy hỏi dịch vụ hỗ trợ cách lưu an toàn trước khi ghi.',{fs:11,trai:1})+
GHI(432,'Các mục rút từ hướng dẫn của Bộ Nội vụ Anh (2023) và luật Anh 2015;')+GHI(446,'mẫu phiếu do web soạn.'));

/* ===== at11: sơ đồ năm câu hỏi ===== */
var at11qd=K(484,'Sơ đồ năm câu hỏi để tự kiểm một ký ức lấy lại qua thôi miên hoặc gợi ý, dẫn tới ba mức kết luận',
T(220,22,'Tự kiểm một ký ức “lấy lại” qua thôi miên',{fs:14,b:1,a:'middle'})+
B(10,36,250,46,VANG,VV,'1. Chi tiết này đã được kể hoặc|ghi lại từ trước buổi đó chưa?',{fs:12})+
A(260,59,280,59)+T(262,52,'Có',{fs:11,b:1})+
B(280,26,150,80,XANH,VX,'Có thể tin ở mức một|ký ức bình thường (vẫn|có thể sai). Chi tiết|mới có sau buổi đó|thì xét tiếp câu 2–4.',{fs:11})+
A(135,82,135,110)+T(142,99,'Không',{fs:11,b:1})+
B(10,112,250,46,VANG,VV,'2. Người hỏi có đặt câu hỏi gợi ý|(như “có thấy hình xăm không?”)?',{fs:12})+
L(260,135,280,135,{c:VV,dash:'4 3',w:1.5})+B(280,112,150,52,VANG,VV,'Nếu có: rủi ro cao, vì|câu hỏi gợi ý có thể|cấy thêm chi tiết.',{fs:11,dash:1})+
A(135,158,135,186)+T(142,175,'Dù có hay không',{fs:11,c:'#555'})+
B(10,188,250,46,VANG,VV,'3. Buổi đó có được ghi âm, ghi hình|toàn bộ (trước, trong và sau)?',{fs:12})+
L(260,211,280,211,{c:VV,dash:'4 3',w:1.5})+B(280,186,150,52,VANG,VV,'Nếu không: không biết|được điều gì đã được|gợi ý; rủi ro cao hơn.',{fs:11,dash:1})+
A(135,234,135,262)+T(142,251,'Dù có hay không',{fs:11,c:'#555'})+
B(10,264,250,58,VANG,VV,'4. Có chứng cứ độc lập xác nhận|không (giấy tờ, người chứng kiến,|vật chứng)?',{fs:12})+
A(260,293,280,293)+T(262,286,'Có',{fs:11,b:1})+
B(280,250,150,86,XANH,VX,'Tin được ở mức chứng|cứ đó cho phép. Cái|đáng tin là chứng cứ,|không phải buổi thôi|miên (như vụ Rock).',{fs:11})+
A(135,322,135,346)+T(142,338,'Không',{fs:11,b:1})+
B(10,348,420,44,DO,VD,'Không coi là bằng chứng về điều đã xảy ra. Kết luận đúng là|“chưa biết”, không phải “chắc chắn có” hay “chắc chắn không”.',{fs:11,b:1})+
B(10,402,420,44,LAM,VL,'5. Ở mọi bước: độ chắc chắn của người kể không thay được chứng cứ,|vì thôi miên làm người nhớ tự tin hơn cả vào chi tiết sai.',{fs:11})+
GHI(464,'Sơ đồ do web vẽ để tóm tắt năm câu hỏi và kết luận của bài,')+GHI(478,'không phải hình của nguồn.'));

/* ===== at11: ký ức được dựng lại mỗi lần nhớ ===== */
var at11dung=K(372,'Sơ đồ ký ức được dựng lại mỗi lần nhớ: sự việc gốc để lại mảnh ký ức, lần nhớ lại dựng từ các mảnh cộng với kỳ vọng, gợi ý và tưởng tượng, tạo ra ký ức mới tự tin hơn; kèm số liệu Scoboria 2017',
T(220,20,'Mỗi lần nhớ lại là một lần dựng lại ký ức',{fs:14,b:1,a:'middle'})+
'<polyline points="368,54 368,40 72,40 72,48" fill="none" stroke="#777" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="72,54 67.5,46 76.5,46" fill="#777"/>'+
R(116,32,208,16,'#fff','#fff',{rx:0})+T(220,44,'lần nhớ sau lại dựng từ bản mới',{fs:11,a:'middle',c:'#555'})+
B(10,56,124,64,LAM,VL,'Sự việc gốc|để lại một số|mảnh ký ức',{fs:11})+A(134,88,156,88)+
B(158,56,124,64,VANG,VV,'Lần nhớ lại: não|dựng lại sự việc|từ các mảnh',{fs:11})+A(282,88,304,88)+
B(306,56,124,64,DO,VD,'Ký ức mới: có thể|thêm chi tiết sai,|nhưng tự tin hơn',{fs:11})+
A(72,156,196,122)+A(220,156,220,122)+A(368,156,244,122)+
B(10,156,124,52,XAM,VXAM,'Hiểu biết chung,|kỳ vọng',{fs:11})+
B(158,156,124,52,XAM,VXAM,'Câu hỏi gợi ý,|thông tin sai|đưa vào sau',{fs:11})+
B(306,156,124,52,XAM,VXAM,'Tưởng tượng,|hình dung lặp lại',{fs:11})+
L(10,226,430,226,{c:'#ddd'})+
T(10,246,'Sau thôi miên (Kihlstrom):',{fs:11,b:1})+
T(20,272,'Độ tự tin',{fs:11})+'<polygon points="130,262 122,276 127,276 127,284 133,284 133,276 138,276" fill="'+VD+'"/>'+T(146,276,'tăng',{fs:11,b:1,c:VD})+
T(20,304,'Độ chính xác',{fs:11})+L(118,300,140,300,{c:'#555',w:3})+T(146,304,'không tăng',{fs:11,b:1})+
T(228,246,'Ký ức giả (Scoboria 2017):',{fs:11,b:1})+
T(228,266,'Có yêu cầu tưởng tượng',{fs:11})+R(228,272,37.3*4,12,VD,VD,{rx:2})+T(228+37.3*4+5,282,'37,3%',{fs:11,b:1})+
T(228,302,'Không yêu cầu tưởng tượng',{fs:11})+R(228,308,19*4,12,VXAM,VXAM,{rx:2})+T(228+19*4+5,318,'19,0%',{fs:11,b:1})+
GHI(346,'Sơ đồ do web vẽ từ Loftus 2005, Kihlstrom 2003 và Scoboria 2017;')+GHI(360,'mũi tên “tăng” chỉ chiều thay đổi, không phải số đo.'));

window.HINH_AT_C={at1chon:at1chon,at1the:at1the,at1bang:at1bang,at8qd:at8qd,at8thang:at8thang,at8phieu:at8phieu,at11qd:at11qd,at11dung:at11dung};
})();
