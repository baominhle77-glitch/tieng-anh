/* Hình SVG cho bài jg4, jg5, jg6 (chuyên đề Jung) — người viết b. Chỉ dùng rect, line, polygon, text, tspan để chạy trên Safari iOS 16. */
(function(){
var VIEN='#33475b',XANH='#e3effa',VANG='#fff4d6',DO='#fde3e1',LUC='#e4f4e4',TIM='#efe4f7',XAM='#f2f2f2',DOD='#b3261e',XD='#2f6fb0',LD='#2e7d32',CAM='#fbe3c8';
function svg(id,h,tieude,n){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 '+h+'" width="100%" font-family="sans-serif" style="max-width:640px;display:block;margin:8px auto;background:#fff;border:1px solid #ddd;border-radius:10px"><title>'+tieude+'</title><defs><marker id="'+id+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><polygon points="0,0 10,5 0,10" fill="'+VIEN+'"/></marker><marker id="'+id+'d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><polygon points="0,0 10,5 0,10" fill="'+DOD+'"/></marker></defs>'+n+'</svg>'}
function ch(x,y,t,o){o=o||{};var s=o.s||11,lh=o.lh||Math.round(s*1.3),p=t.split('|'),r='<text x="'+x+'" y="'+y+'" font-size="'+s+'" fill="'+(o.c||'#222')+'"'+(o.a?' text-anchor="'+o.a+'"':'')+(o.b?' font-weight="bold"':'')+(o.i?' font-style="italic"':'')+'>';
for(var i=0;i<p.length;i++){var d=p[i],dd='';if(d.charAt(0)==='!'){d=d.slice(1);dd=' fill="'+DOD+'" font-weight="bold"'}r+='<tspan x="'+x+'" dy="'+(i?lh:0)+'"'+dd+'>'+d+'</tspan>'}return r+'</text>'}
function hop(x,y,w,h,f,t,o){o=o||{};var r='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+f+'" stroke="'+(o.v||VIEN)+'" stroke-width="1.2"'+(o.dash?' stroke-dasharray="4 3"':'')+'/>';
var n=t.split('|').length,s=o.s||11,lh=Math.round(s*1.3),ty=y+h/2-(n-1)*lh/2+s*0.36;return r+ch(o.a==='start'?x+8:x+w/2,ty,t,{s:s,a:o.a||'middle',b:o.b,c:o.c})}
function mt(x1,y1,x2,y2,id,o){o=o||{};return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(o.do?DOD:VIEN)+'" stroke-width="1.4"'+(o.dash?' stroke-dasharray="5 4"':'')+' marker-end="url(#'+id+(o.do?'d':'')+')"/>'}
function ln(x1,y1,x2,y2,c,w,o){o=o||{};return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"'+(o.dash?' stroke-dasharray="4 3"':'')+'/>'}
function so(x,y,k,c){return '<rect x="'+(x-9)+'" y="'+(y-9)+'" width="18" height="18" rx="9" fill="'+(c||DOD)+'"/>'+ch(x,y+4,String(k),{s:10,a:'middle',b:1,c:'#fff'})}
function mh(a){a.mh=1;return a}
function chuthich(y,t){return ch(220,y,t,{s:9.5,a:'middle',c:'#555',i:1})}
function bang(x,y,cot,tieude,hang,o){o=o||{};var r='',hh=o.hh||34,rh=o.rh||30,xx,i,j;
xx=x;for(i=0;i<cot.length;i++){r+=hop(xx,y,cot[i],hh,XANH,tieude[i],{s:9.5,b:1});xx+=cot[i]}
for(j=0;j<hang.length;j++){xx=x;var yy=y+hh+j*rh;for(i=0;i<cot.length;i++){r+='<rect x="'+xx+'" y="'+yy+'" width="'+cot[i]+'" height="'+rh+'" fill="'+(hang[j].mh?VANG:(i===0&&o.cot0?XAM:'#fff'))+'" stroke="'+VIEN+'" stroke-width="0.8"/>';var t=hang[j][i]||'',n=t.split('|').length;if(t)r+=ch(xx+cot[i]/2,yy+rh/2-(n-1)*6+3.5,t,{s:9,a:'middle',lh:12});xx+=cot[i]}}
return r}

/* ===== jg4 ===== */
function jg4sodo(){var id='jgb4a',n=ch(220,22,'Các phần của tâm trí theo mô tả của Jung',{s:13,a:'middle',b:1});
n+=hop(30,34,380,24,XAM,'Xã hội, người khác, thế giới bên ngoài',{s:10,b:1});
n+=hop(60,76,320,40,XANH,'Mặt nạ (persona): vai trò khoác ra trước người khác|Có nguyên văn: 1917, 1923, 1928',{s:10});
n+=mt(220,76,220,60,id);
n+=hop(100,134,240,40,LUC,'Bản ngã (ego): trung tâm của ý thức (1923),|không phải trung tâm của cả nhân cách',{s:10});
n+=mt(220,134,220,118,id);
n+=ln(20,190,420,190,DOD,1.2,{dash:1})+ch(415,186,'ranh giới ý thức',{s:9,a:'end',c:DOD,i:1});
n+=hop(30,200,180,58,'#ececec','Bóng tối (shadow): thuật ngữ|chỉ ở tác phẩm sau (tóm tắt|Aion); năm 1928 chỉ là mô tả',{s:10,dash:1});
n+=hop(230,200,180,58,TIM,'Anima / animus: “thái độ|bên trong” (1923); nhân vật|tự trị, bù trừ mặt nạ (1928)',{s:10});
n+=mt(120,258,120,284,id,{do:1})+mt(320,258,320,284,id,{do:1});
n+=hop(30,286,380,38,DO,'Phóng chiếu (projection): thấy nét của chính mình ở người|khác; nguyên văn 1928 về anima, tóm tắt Aion về bóng tối',{s:10});
n+=hop(30,338,380,38,VANG,'Cái tôi toàn thể (self): “đứng trên bản ngã ý thức”|(1928), gồm cả ý thức lẫn vô thức',{s:10,dash:1});
n+=chuthich(394,'Sơ đồ do web vẽ theo nguyên văn 1917, 1923, 1928 và tóm tắt Aion của IAAP.');
n+=chuthich(408,'Nét đứt: chưa có nguyên văn trước 1929. Mô hình lý thuyết, chưa đo thực nghiệm.');
return svg(id,420,'Sơ đồ các khái niệm mặt nạ, bản ngã, bóng tối, anima và animus, cái tôi toàn thể theo Jung',n)}

function jg4viet(){var id='jgb4b',n=ch(220,22,'Viết bày tỏ theo khuôn mẫu đã được nghiên cứu',{s:13,a:'middle',b:1});
var B=[['Chuẩn bị: chỗ riêng tư, không bị làm phiền;|tự chấm mức khó chịu từ 0 đến 10','Thang 0–10|do web đặt'],
['Viết tự do 15–20 phút về điều|bạn nghĩ và cảm thấy sâu sắc nhất','Khuôn mẫu|chuẩn'],
['Dừng bút, ngồi lắng lại|khoảng 10 phút','Lời khuyên|cho nhà|lâm sàng'],
['Chấm lại mức khó chịu 0–10|và ghi vào phiếu','Khó chịu tăng|ngắn hạn là|thường gặp'],
['Lặp lại 3–5 buổi,|thường vào các ngày liên tiếp','Khuôn mẫu|chuẩn']];
for(var i=0;i<B.length;i++){var y=38+i*56;n+=hop(46,y,256,42,i===3?VANG:XANH,B[i][0],{s:10})+so(34,y+21,i+1,XD)+hop(316,y,108,42,XAM,B[i][1],{s:9});if(i<B.length-1)n+=mt(174,y+42,174,y+56,id)}
n+=hop(30,322,394,40,DO,'!Được dừng bất cứ lúc nào nếu quá khó chịu.|Viết không thay cho điều trị y khoa hay tâm lý.',{s:10});
n+=chuthich(380,'Sơ đồ do web vẽ theo Baikie và Wilhelm (2005), tạp chí Advances in Psychiatric Treatment.');
n+=chuthich(394,'Ô màu xám ghi chỗ nào là khuôn mẫu chuẩn, chỗ nào do web thêm.');
return svg(id,406,'Năm bước viết bày tỏ cảm xúc theo khuôn mẫu nghiên cứu',n)}

function jg4phieu(){var id='jgb4c',n=ch(220,22,'Phiếu ghi viết phản tư và dấu hiệu cần dừng',{s:13,a:'middle',b:1});
n+=bang(10,36,[44,104,82,126,64],['Buổi','Chủ đề|(vài chữ)','Khó chịu|trước / sau','Điều mình|nhận ra','Có cần|dừng?'],[
mh(['1','Bị chê trước|cả nhóm','6 / 7','Mình sợ bị coi|là kém cỏi','Không']),
['2','','  /  ','',''],['3','','  /  ',''],['4','','  /  ','','']],{rh:34});
n+=ch(10,226,'Hàng tô vàng là ví dụ tự soạn để minh hoạ cách ghi.',{s:9,c:'#555',i:1});
n+=hop(10,238,420,128,DO,'',{});
n+=ch(22,258,'Dừng lại và tìm người hỗ trợ khi:',{s:11,b:1,c:DOD});
n+=ch(22,278,'• Cảm xúc dâng lên tới mức bạn không còn nghĩ rõ được.|• Buồn, mất hứng thú gần như cả ngày, gần như mỗi ngày,|  kéo dài từ hai tuần trở lên.|• Có ý nghĩ tự làm hại mình: nói ngay với người bạn tin cậy|  hoặc nhân viên y tế; nếu nguy hiểm tức thời, gọi cấp cứu.',{s:10,lh:17});
n+=chuthich(384,'Phiếu do web soạn theo Bretherton (2023), Baikie và Wilhelm (2005), WHO.');
return svg(id,396,'Phiếu ghi các buổi viết phản tư và các dấu hiệu cần dừng, tìm chuyên gia',n)}

/* ===== jg5 ===== */
function jg5loai(){var id='jgb5a',n=ch(220,22,'Xếp “kiểu” hay đo trên một chiều liên tục?',{s:13,a:'middle',b:1});
var base=190,h=[10,22,42,68,88,92,80,56,34,18,8],w=30,x0=55,i;
for(i=0;i<h.length;i++){n+='<rect x="'+(x0+i*w+2)+'" y="'+(base-h[i])+'" width="'+(w-4)+'" height="'+h[i]+'" fill="'+XANH+'" stroke="'+VIEN+'" stroke-width="0.8"/>'}
n+=ln(50,base,390,base,VIEN,1.2);
n+=ch(50,base+16,'Hướng nội',{s:10,b:1})+ch(390,base+16,'Hướng ngoại',{s:10,b:1,a:'end'});
n+=ch(220,base+16,'điểm 50',{s:9,a:'middle',c:DOD});
n+=ln(220,78,220,base+4,DOD,1.6,{dash:1});
n+=ch(214,74,'điểm cắt: dưới 50 là “I”, trên là “E”',{s:9.5,c:DOD,a:'middle'});
n+=so(206,base+32,'A',XD)+so(234,base+32,'B',XD)+so(70,base+32,'C',XD);
n+=hop(30,246,186,52,XAM,'A và B gần như giống nhau|(49 và 51 điểm) nhưng bị gán|hai chữ khác nhau',{s:9.5});
n+=hop(226,246,186,52,XAM,'A và C rất khác nhau|(49 và 8 điểm) nhưng cùng|được gán chữ “I”',{s:9.5});
n+=hop(30,310,186,52,DO,'Cách nhìn KIỂU: mỗi người|thuộc một nhóm tách biệt;|MBTI xếp vào 16 kiểu',{s:9.5});
n+=hop(226,310,186,52,LUC,'Cách nhìn CHIỀU: mỗi người|có một điểm trên thang liên|tục (mô hình năm nhân tố)',{s:9.5});
n+=chuthich(380,'Các cột và điểm A, B, C là minh hoạ do web vẽ, không phải số liệu thật.');
n+=chuthich(394,'McCrae và Costa (1989): MBTI đo bốn chiều, không có bằng chứng cho kiểu tách biệt.');
return svg(id,406,'Minh hoạ khác biệt giữa xếp kiểu bằng điểm cắt và đo trên chiều liên tục',n)}

function jg5bang(){var id='jgb5b',n=ch(220,22,'Kiểu của Jung, MBTI và Big Five: so sánh nhanh',{s:13,a:'middle',b:1});
n+=bang(8,34,[76,112,112,124],['','Kiểu tâm lý|của Jung (1921)','MBTI','Big Five|(năm nhân tố)'],[
['Gốc','Kinh nghiệm lâm|sàng, văn học,|triết học, tôn giáo','Bảng hỏi lấy|lý thuyết kiểu|của Jung làm nền','Thống kê trên|nhiều bảng hỏi|và người chấm'],
['Hình thức','2 thái độ × 4 chức|năng; trội tương đối;|phần lớn ở giữa','4 cặp chữ,|xếp vào 16 kiểu','5 chiều liên tục;|mỗi người một|điểm trên mỗi chiều'],
['Cách đo','Mô tả bằng lời|của nhà phân tích','Tự trả lời|bảng hỏi','Tự trả lời và|người quen chấm'],
['Bằng chứng','Lý thuyết; McCrae|và Costa: hoặc sai,|hoặc đo chưa đúng','Điểm khá ổn định|nhưng không thấy|kiểu tách biệt','Năm chiều lặp lại|qua nhiều công cụ|và người chấm']],{rh:48,hh:34,cot0:1});
n+=chuthich(276,'Bảng do web soạn theo Jung (nguyên văn 1923, tóm tắt Tập 6), McCrae và Costa');
n+=chuthich(290,'(1987, 1989), Capraro và Capraro (2002). Mỗi ô là tóm tắt rút gọn.');
return svg(id,302,'Bảng so sánh lý thuyết kiểu của Jung, trắc nghiệm MBTI và mô hình năm nhân tố',n)}

function jg5phieu(){var id='jgb5c',n=ch(220,22,'Tự đối chiếu kết quả MBTI với bảng hỏi có kiểm chứng',{s:13,a:'middle',b:1});
var S=['Làm một bài MBTI, ghi chữ và phần trăm từng chiều','Sau vài tuần làm lại đúng bài đó, ghi lại','Làm bảng hỏi năm nhân tố có công bố (ví dụ BFI-2)','Nhờ 1–2 người thân chấm bạn trên cùng bảng hỏi'];
for(var i=0;i<S.length;i++){n+=so(24,48+i*24,i+1,XD)+ch(40,52+i*24,S[i],{s:10})}
n+=bang(10,146,[112,98,96,114],['Lần đo','Kết quả','Gần điểm|giữa không?','Ghi chú'],[
mh(['MBTI lần 1','I (55%)','Có','Ví dụ tự soạn']),['MBTI lần 2','','',''],['Năm nhân tố:|hướng ngoại','','',''],['Người thân chấm','','','']],{rh:32});
n+=ch(10,330,'Hàng tô vàng là ví dụ tự soạn để minh hoạ cách ghi.',{s:9,c:'#555',i:1});
n+=chuthich(350,'Phiếu do web soạn. Số tuần giữa hai lần làm: nguồn không quy định.');
n+=chuthich(364,'Bảng hỏi BFI-2 theo Soto và John (2017); người quen chấm theo McCrae và Costa (1987).');
return svg(id,376,'Phiếu bốn bước tự đối chiếu kết quả MBTI với bảng hỏi năm nhân tố và người thân chấm',n)}

/* ===== jg6 ===== */
function jg6bang(){var id='jgb6a',n=ch(220,22,'Bảng bốn ô: vì sao phải đếm cả lần không trùng',{s:13,a:'middle',b:1});
n+=hop(150,38,135,30,XANH,'Người đó có gọi',{s:10,b:1})+hop(290,38,135,30,XANH,'Người đó không gọi',{s:10,b:1});
n+=hop(12,74,132,70,XANH,'Vừa nghĩ đến|người đó',{s:10,b:1})+hop(12,150,132,70,XANH,'Không nghĩ đến|người đó',{s:10,b:1});
n+=hop(150,74,135,70,DO,'Ô A: trùng hợp|→ rất dễ nhớ,|hay đem kể lại',{s:10});
n+=hop(290,74,135,70,'#fff','Ô B: nghĩ mà|không ai gọi|→ thường quên ngay',{s:10});
n+=hop(150,150,135,70,'#fff','Ô C: gọi mà|mình không nghĩ|→ không để ý',{s:10});
n+=hop(290,150,135,70,'#fff','Ô D: không nghĩ,|không gọi|→ không ai đếm',{s:10});
n+=hop(12,234,413,58,VANG,'Trí nhớ chủ yếu giữ ô A. Muốn biết “nghĩ đến” có liên quan tới “được gọi”|hay không, phải so hai tỉ lệ: A chia cho (A + B), và C chia cho (C + D).|Hai tỉ lệ gần bằng nhau nghĩa là chưa thấy liên hệ nào.',{s:9.5});
n+=chuthich(310,'Sơ đồ do web vẽ để minh hoạ; ví dụ “nghĩ đến ai thì người đó gọi” là tình huống tự soạn.');
return svg(id,322,'Bảng bốn ô so sánh lần trùng hợp và lần không trùng hợp',n)}

function jg6xacsuat(){var id='jgb6b',n=ch(220,22,'Trùng hợp “hiếm” thật ra xảy ra thường xuyên đến đâu?',{s:13,a:'middle',b:1});
var R=[['Thấy 11:11 ít nhất một lần|trong một ngày',2.7,'2,7%'],['Thấy một giờ số lặp (1:11 … 5:55,|11:11) ít nhất một lần trong ngày',15.4,'15,4%'],['Có hai người trùng ngày sinh|trong nhóm 23 người',50.7,'50,7%'],['Có hai người trùng ngày sinh|trong nhóm 50 người',97.0,'97,0%']];
var x0=200,W=190;
for(var i=0;i<R.length;i++){var y=44+i*50;n+=ch(12,y+12,R[i][0],{s:9.5});n+='<rect x="'+x0+'" y="'+(y+2)+'" width="'+W+'" height="22" fill="'+XAM+'" stroke="'+VIEN+'" stroke-width="0.6"/>';
n+='<rect x="'+x0+'" y="'+(y+2)+'" width="'+(W*R[i][1]/100).toFixed(1)+'" height="22" fill="'+(i<2?XD:LD)+'"/>'+ch(x0+W+6,y+17,R[i][2],{s:10,b:1})}
n+=hop(12,250,416,58,VANG,'Nếu mỗi ngày bạn nhìn đồng hồ 20 lần, trong một năm bạn sẽ thấy|11:11 khoảng 10 lần và thấy một giờ số lặp khoảng 61 lần,|chỉ do ngẫu nhiên.',{s:10});
n+=chuthich(326,'Web tự tính. Giả định: đồng hồ 12 giờ, mỗi lần nhìn rơi ngẫu nhiên vào một phút bất kỳ;');
n+=chuthich(340,'365 ngày sinh như nhau. Thói quen nhìn đồng hồ thật không hoàn toàn ngẫu nhiên.');
return svg(id,352,'Biểu đồ xác suất của một số trùng hợp tưởng là hiếm',n)}

function jg6phieu(){var id='jgb6c',n=ch(220,22,'Nhật ký trùng hợp: ghi cả lần trùng và lần không trùng',{s:13,a:'middle',b:1});
n+=bang(10,36,[56,140,70,70,84],['Ngày','Điều mình nghĩ,|mong, “dấu hiệu”','Xảy ra|(trùng)','Không|xảy ra','Cảm xúc|lúc đó'],[
mh(['Thứ hai','Nghĩ chị Lan sẽ|nhắn tin hỏi thăm','','✓','Hơi buồn']),['','','',''],['','','',''],['','','','']],{rh:34});
n+=ch(10,226,'Hàng tô vàng là ví dụ tự soạn để minh hoạ cách ghi.',{s:9,c:'#555',i:1});
n+=hop(10,240,420,66,LUC,'Cuối tuần: đếm số lần “xảy ra” (T) và “không xảy ra” (K).|Tỉ lệ trùng = T chia cho (T + K). Nếu có thể, đếm thêm những lần|điều đó xảy ra khi bạn không hề nghĩ tới (ô C của bảng bốn ô).',{s:10});
n+=chuthich(324,'Phiếu do web soạn. Số ngày ghi: nguồn không quy định; một đến hai tuần là gợi ý của web.');
return svg(id,336,'Phiếu nhật ký trùng hợp có cột đếm cả lần không trùng',n)}

window.HINH_JG_B={jg4sodo:jg4sodo(),jg4viet:jg4viet(),jg4phieu:jg4phieu(),jg5loai:jg5loai(),jg5bang:jg5bang(),jg5phieu:jg5phieu(),jg6bang:jg6bang(),jg6xacsuat:jg6xacsuat(),jg6phieu:jg6phieu()};
})();
