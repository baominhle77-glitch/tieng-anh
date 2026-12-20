/* Hình cho bài tl7 và tl24 (người viết l). Sơ đồ do web vẽ, không phải hình của nguồn. */
(function(){
var VIEN='#33475b',XANH='#e3effa',VANG='#fff4d6',DO='#fde3e1',LUC='#e4f4e4',TIM='#efe4f7',XAM='#f2f2f2',DOD='#b3261e';
function svg(id,h,tieude,n){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 '+h+'" width="100%" font-family="sans-serif" style="max-width:640px;display:block;margin:8px auto;background:#fff;border:1px solid #ddd;border-radius:10px"><title>'+tieude+'</title><defs><marker id="'+id+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="'+VIEN+'"/></marker></defs>'+n+'</svg>'}
function ch(x,y,t,o){o=o||{};var s=o.s||11,lh=o.lh||Math.round(s*1.3),p=t.split('|'),r='<text x="'+x+'" y="'+y+'" font-size="'+s+'" fill="'+(o.c||'#222')+'"'+(o.a?' text-anchor="'+o.a+'"':'')+(o.b?' font-weight="bold"':'')+(o.i?' font-style="italic"':'')+'>';
for(var i=0;i<p.length;i++){var d=p[i],dd='';if(d.charAt(0)==='!'){d=d.slice(1);dd=' fill="'+DOD+'" font-weight="bold"'}r+='<tspan x="'+x+'" dy="'+(i?lh:0)+'"'+dd+'>'+d+'</tspan>'}return r+'</text>'}
function hop(x,y,w,h,f,t,o){o=o||{};var r='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+f+'" stroke="'+(o.v||VIEN)+'" stroke-width="1.2"/>';
var n=t.split('|').length,s=o.s||11,lh=Math.round(s*1.3),ty=y+h/2-(n-1)*lh/2+s*0.36;return r+ch(o.a==='start'?x+8:x+w/2,ty,t,{s:s,a:o.a||'middle',b:o.b,c:o.c})}
function mt(x1,y1,x2,y2,id){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+VIEN+'" stroke-width="1.4" marker-end="url(#'+id+')"/>'}
function ln(x1,y1,x2,y2,c,w){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"/>'}
function chuthich(y,t){return ch(220,y,t,{s:10,a:'middle',c:'#555',i:1})}
function bang(y,cot,dong,o){o=o||{};var n='',x=10,hh=o.hh||36,rh=o.rh||22;n+='<rect x="10" y="'+y+'" width="420" height="'+hh+'" fill="'+XANH+'" stroke="'+VIEN+'"/>';
for(var i=0;i<cot.length;i++){n+=ch(x+cot[i][1]/2,y+15-(cot[i][0].split('|').length-1)*5+(hh<30?0:0),cot[i][0],{s:10,a:'middle',b:1,lh:12});if(i)n+=ln(x,y,x,y+hh+rh*dong.length,'#bbb',1);x+=cot[i][1]}
for(var j=0;j<dong.length;j++){var yy=y+hh+rh*j;n+='<rect x="10" y="'+yy+'" width="420" height="'+rh+'" fill="'+(j%2?'#fafafa':'#fff')+'" stroke="#bbb"/>';x=10;for(i=0;i<cot.length;i++){if(dong[j][i])n+=ch(x+cot[i][1]/2,yy+15,dong[j][i],{s:10,a:'middle',lh:13,c:(dong[j][i].charAt(0)==='('?'#777':'#222'),i:dong[j][i].charAt(0)==='('});x+=cot[i][1]}}
return {n:n,y:y+hh+rh*dong.length}}

/* ===== tl7 ===== */
function gbvideo(){var id='tllm1',n=ch(220,22,'Bốn câu hỏi trước khi tin một video “kiểu gắn bó”',{s:13,a:'middle',b:1});
var q=[['1. Video dựa trên cách đo nào?|Nghiên cứu gốc dùng quan sát theo quy trình (trẻ nhỏ)|hoặc bảng hỏi do chính người đó trả lời (người lớn).',XANH],
['2. Video dán nhãn ai?|Dán nhãn một người vắng mặt (người yêu, người cũ):|không nguồn nào trong bài có quy trình làm việc đó.',XANH],
['3. Video có nói “cả đời là vậy” không?|Phân tích tổng hợp của Fraley (2002): mức ổn định|chỉ vừa phải, kiểu gắn bó còn thay đổi theo trải nghiệm.',XANH],
['4. Ai nói, dựa vào đâu?|Nhà tâm lý được The Irish Times dẫn nhắc: mạng xã hội|không được kiểm soát, hãy kiểm nơi mình lấy thông tin.',XANH]];
for(var i=0;i<4;i++){var y=38+i*66;n+=hop(20,y,400,54,q[i][1],q[i][0],{a:'start'});if(i<3)n+=mt(220,y+54,220,y+64,id)}
n+=mt(220,302,220,312,id);
n+=hop(20,314,400,40,DO,'Một câu “không rõ” trở lên: xem video như giải trí,|đừng dùng nó để kết luận về người yêu hay về chính mình.',{s:11});
n+=chuthich(372,'Sơ đồ do web vẽ để tóm tắt các bước bên dưới, không phải hình của nguồn.');
return svg(id,382,'Bốn câu hỏi kiểm tra một video phân loại kiểu gắn bó trên mạng xã hội',n)}

function gbphieu(){var id='tllm2',n=ch(220,22,'Phiếu tự quan sát phản ứng của mình trong quan hệ',{s:13,a:'middle',b:1});
var b=bang(34,[['Tình huống|(chuyện gì xảy ra)',110],['Mình|cảm thấy',80],['Mình|đã làm gì',90],['Kết quả',70],['Với ai',70]],[
['(Chưa trả lời tin)','(Lo, bồn chồn)','(Nhắn liên tục)','(Cãi nhau)','(Người yêu)'],['','','','',''],['','','','',''],['','','','',''],['','','','',''],['','','','','']],{hh:40});
n+=b.n;var y=b.y+18;
n+=ch(14,y,'Cách dùng:',{s:10.5,b:1});
n+=ch(14,y+16,'• Ghi ngay sau tình huống làm mình xao động, mỗi lần một dòng.|• Cuối tuần đọc lại: mình phản ứng giống nhau với mọi người,|  hay khác nhau giữa người yêu, bạn bè, đồng nghiệp?|• Phiếu chỉ để tự quan sát, không phải bài đo kiểu gắn bó,|  và không dùng để chẩn đoán mình hay người khác.',{s:10,lh:15});
n+=ch(14,y+100,'!Dòng ví dụ do web tự soạn để minh hoạ, không lấy từ nguồn nào.',{s:10});
n+=chuthich(y+120,'Số dòng và thời gian ghi do web chọn, nguồn không quy định. Bảng do web vẽ.');
return svg(id,y+132,'Phiếu ghi tình huống, cảm xúc, việc đã làm và kết quả trong các mối quan hệ',n)}

function gbdienthoai(){var id='tllm3',n=ch(220,22,'Khi con tìm đến bạn: đặt điện thoại xuống trước',{s:13,a:'middle',b:1});
n+=ch(14,46,'A. Khi con buồn, sợ hoặc cần giúp (gợi ý của web)',{s:11,b:1});
n+=hop(10,56,128,48,VANG,'Dừng lại|Úp máy xuống');n+=mt(138,80,154,80,id);
n+=hop(156,56,128,48,VANG,'Quay về phía con|Nhìn, lắng nghe');n+=mt(284,80,300,80,id);
n+=hop(302,56,128,48,LUC,'Đáp lại|Dỗ hoặc trả lời');
n+=ch(14,128,'B. Vùng không thiết bị của cả nhà (Tổng Y sĩ Hoa Kỳ, 2023)',{s:11,b:1});
n+=hop(10,138,128,44,XANH,'Bữa ăn');n+=hop(156,138,128,44,XANH,'Giờ đọc, kể|chuyện với con');n+=hop(302,138,128,44,XANH,'Trước giờ ngủ');
n+=ch(14,206,'C. Phiếu ghi trong tuần',{s:11,b:1});
var b=bang(214,[['Lúc con tìm đến',120],['Mình đang làm gì',110],['Cầm máy?',80],['Mình đáp ra sao',110]],[
['(Con ngã, khóc)','(Đọc tin tức)','(Có)','(Úp máy, ôm con)'],['','','',''],['','','',''],['','','','']],{hh:26});
n+=b.n;
n+=ch(14,b.y+18,'!Dòng ví dụ do web tự soạn. Số ngày ghi: nguồn không quy định.',{s:10});
n+=chuthich(b.y+38,'Sơ đồ do web vẽ, dựa trên khái niệm chỗ dựa an toàn (Ainsworth)|và khuyến nghị gia đình của Tổng Y sĩ Hoa Kỳ (2023); không phải hình của nguồn.');
return svg(id,b.y+62,'Ba bước khi con tìm đến, vùng không thiết bị trong nhà và phiếu ghi trong tuần',n)}

/* ===== tl24 ===== */
function vungpt(){var id='tllm4',n=ch(220,22,'Vùng phát triển gần: chơi cùng trẻ ở “vùng giữa”',{s:13,a:'middle',b:1});
n+=hop(10,38,120,72,LUC,'Trẻ tự làm được|(ví dụ: ghép|hình 12 mảnh)');
n+=hop(136,38,168,72,VANG,'Vùng phát triển gần|Làm được khi có|người lớn gợi ý|(ví dụ: hình 30 mảnh)',{b:0});
n+=hop(310,38,120,72,DO,'Quá khó: có gợi ý|vẫn chưa làm được|(ví dụ: 200 mảnh)');
n+=ch(220,128,'Ba bước khi chơi cùng trẻ (cách làm do web đề xuất)',{s:11,a:'middle',b:1});
var s=['1. Để trẻ tự thử trước; quan sát xem trẻ bắt đầu bí ở chỗ nào.','2. Gợi ý vừa đủ: một câu hỏi, chỉ vào một chỗ, hoặc làm mẫu một bước.','3. Trẻ làm được thì bớt gợi ý; trẻ bí hẳn thì lùi về việc dễ hơn.'];
for(var i=0;i<3;i++){n+=hop(20,140+i*46,400,36,XANH,s[i],{a:'start',s:10.5});if(i<2)n+=mt(220,176+i*46,220,184+i*46,id)}
n+=chuthich(300,'Ba vùng theo định nghĩa của Vygotsky (1978); ví dụ ghép hình do web tự soạn.|Sơ đồ do web vẽ, không phải hình của nguồn. Thời gian chơi: nguồn không quy định.');
return svg(id,322,'Ba vùng: trẻ tự làm được, vùng phát triển gần, quá khó; và ba bước chơi cùng trẻ',n)}

function whotuoi(){var id='tllm5',n=ch(220,22,'Khuyến nghị của WHO (2019) cho trẻ dưới 5 tuổi',{s:13,a:'middle',b:1});
var b=bang(34,[['Tuổi',62],['Màn hình|lúc ngồi yên',108],['Vận động',124],['Ngủ|(kể cả ngủ trưa)',126]],[
['Dưới 1 tuổi','Không khuyến nghị','Nhiều lần mỗi ngày;|nằm sấp ≥30 phút','14–17 giờ (0–3 tháng)|12–16 giờ (4–11 tháng)'],
['1 tuổi','Không khuyến nghị','≥180 phút mỗi ngày','11–14 giờ'],
['2 tuổi','Không quá 1 giờ;|ít hơn càng tốt','≥180 phút mỗi ngày','11–14 giờ'],
['3–4 tuổi','Không quá 1 giờ;|ít hơn càng tốt','≥180 phút, gồm|≥60 phút vừa–mạnh','10–13 giờ']],{hh:36,rh:34});
n+=b.n;var y=b.y+18;
n+=ch(14,y,'Mọi nhóm tuổi trên: không buộc trẻ ngồi yên (xe đẩy, ghế ăn) quá 1 giờ mỗi lần;|khi trẻ ngồi yên, WHO khuyến khích đọc sách và kể chuyện cùng người chăm sóc.',{s:10,lh:14});
n+=ch(14,y+40,'Lập kế hoạch màn hình của gia đình:',{s:10.5,b:1});
n+=ch(14,y+56,'• Ghi thời gian màn hình thật của con trong vài ngày|  (số ngày: nguồn không quy định).|• So với cột “Màn hình”; phần vượt thì thay bằng đọc, kể chuyện, chơi vận động.|• Chọn vùng không thiết bị (bữa ăn, phòng ngủ); người lớn làm gương.',{s:10,lh:15});
n+=chuthich(y+130,'Số liệu theo thông cáo của WHO ngày 24/4/2019.|Bảng do web vẽ, không phải hình của nguồn.');
return svg(id,y+156,'Bảng khuyến nghị màn hình, vận động và giấc ngủ của WHO cho trẻ dưới 5 tuổi',n)}

function kuhl(){var id='tllm6',n=ch(220,22,'Trẻ 9 tháng học âm tiếng lạ: người thật và video',{s:13,a:'middle',b:1});
n+=ch(14,40,'Mỗi nhóm: 12 buổi × 25 phút trong 4 tuần, cùng bốn người nói Quan Thoại.',{s:10});
var r=[['Gặp người nói thật|(đọc truyện, chơi đồ chơi)','Có học: 65,7% đúng|(đối chứng: 56,7%)',LUC],
['Cùng người, cùng tài liệu,|qua video trên màn hình 17 inch','Không học: ngang|nhóm đối chứng',DO],
['Cùng người nói, cùng tài liệu,|chỉ nghe tiếng ghi âm','Không học: ngang|nhóm đối chứng',DO]];
for(var i=0;i<3;i++){var y=50+i*54;n+=hop(10,y,250,44,XAM,r[i][0]);n+=mt(262,y+22,286,y+22,id);n+=hop(290,y,140,44,r[i][2],r[i][1])}
n+=ch(14,224,'Mức chú ý (thang 1–5): người thật khoảng 3,5; video 2,79; ghi âm 1,48.|Trẻ xem video chú ý hơn trẻ nghe ghi âm nhưng vẫn không học được.|Đối chứng = trẻ gặp người nói tiếng Anh; 50% đúng là mức đoán mò.',{s:10,lh:14});
n+=ch(14,282,'Phiếu ghi màn hình của con trong tuần',{s:11,b:1});
var b=bang(290,[['Ngày',60],['Con xem gì, bao lâu',140],['Có người lớn|xem cùng, hỏi?',130],['Thay bằng',90]],[
['(Thứ hai)','(Hoạt hình, 20 phút)','(Có, hỏi 2 câu)','(Đọc truyện)'],['','','',''],['','','',''],['','','','']],{hh:34});
n+=b.n;
n+=ch(14,b.y+18,'!Dòng ví dụ do web tự soạn. Số ngày ghi: nguồn không quy định.',{s:10});
n+=chuthich(b.y+38,'Số liệu theo toàn văn Kuhl, Tsao và Liu (2003), PNAS.|Mỗi nhóm 10–15 trẻ hoàn thành. Sơ đồ do web vẽ, không phải hình của nguồn.');
return svg(id,b.y+62,'So sánh trẻ học âm tiếng Quan Thoại từ người thật, từ video và từ ghi âm; phiếu ghi màn hình',n)}

window.HINH_TL_L={gbvideo:gbvideo(),gbphieu:gbphieu(),gbdienthoai:gbdienthoai(),vungpt:vungpt(),whotuoi:whotuoi(),kuhl:kuhl()};
})();
