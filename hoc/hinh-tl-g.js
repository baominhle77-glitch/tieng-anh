/* Hình cho bài tl17 và tl18 (người viết g). Sơ đồ do web vẽ, không phải hình của nguồn. */
(function(){
var VIEN='#33475b',XANH='#e3effa',VANG='#fff4d6',DO='#fde3e1',LUC='#e4f4e4',TIM='#efe4f7',XAM='#f2f2f2',DOD='#b3261e',XD='#2e6da4',LD='#2e7d32';
function svg(id,h,tieude,n){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 '+h+'" width="100%" font-family="sans-serif" style="max-width:640px;display:block;margin:8px auto;background:#fff;border:1px solid #ddd;border-radius:10px"><title>'+tieude+'</title><defs><marker id="'+id+'" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="'+VIEN+'"/></marker></defs>'+n+'</svg>'}
/* chữ nhiều dòng: dòng cách bằng |, dòng bắt đầu bằng ! tô đỏ đậm */
function ch(x,y,t,o){o=o||{};var s=o.s||11,lh=o.lh||Math.round(s*1.3),p=t.split('|'),r='<text x="'+x+'" y="'+y+'" font-size="'+s+'" fill="'+(o.c||'#222')+'"'+(o.a?' text-anchor="'+o.a+'"':'')+(o.b?' font-weight="bold"':'')+(o.i?' font-style="italic"':'')+'>';
for(var i=0;i<p.length;i++){var d=p[i],dd='';if(d.charAt(0)==='!'){d=d.slice(1);dd=' fill="'+DOD+'" font-weight="bold"'}r+='<tspan x="'+x+'" dy="'+(i?lh:0)+'"'+dd+'>'+d+'</tspan>'}return r+'</text>'}
function hop(x,y,w,h,f,t,o){o=o||{};var r='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+f+'" stroke="'+(o.v||VIEN)+'" stroke-width="1.2"'+(o.dash?' stroke-dasharray="4 3"':'')+'/>';
var n=t.split('|').length,s=o.s||11,lh=Math.round(s*1.3),ty=y+h/2-(n-1)*lh/2+s*0.36;return r+ch(o.a==='start'?x+8:x+w/2,ty,t,{s:s,a:o.a||'middle',b:o.b,c:o.c})}
function mt(x1,y1,x2,y2,id,o){o=o||{};return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+VIEN+'" stroke-width="1.4"'+(o.dash?' stroke-dasharray="5 4"':'')+' marker-end="url(#'+id+')"/>'}
function ln(x1,y1,x2,y2,c,w){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'"/>'}
function chuthich(y,t){return ch(220,y,t,{s:10,a:'middle',c:'#555',i:1})}
/* bảng: cột = [[tiêu đề, độ rộng]], số dòng trống */
function bang(y,cot,dong,o){o=o||{};var n='',x=10,hh=o.hh||36,rh=o.rh||22;n+='<rect x="10" y="'+y+'" width="420" height="'+hh+'" fill="'+XANH+'" stroke="'+VIEN+'"/>';
for(var i=0;i<cot.length;i++){n+=ch(x+cot[i][1]/2,y+15-(cot[i][0].split('|').length-1)*5,cot[i][0],{s:10,a:'middle',b:1,lh:12});if(i)n+=ln(x,y,x,y+hh+rh*dong.length,'#bbb',1);x+=cot[i][1]}
for(var j=0;j<dong.length;j++){var yy=y+hh+rh*j;n+='<rect x="10" y="'+yy+'" width="420" height="'+rh+'" fill="'+(j%2?'#fafafa':'#fff')+'" stroke="#bbb"/>';x=10;for(i=0;i<cot.length;i++){if(dong[j][i])n+=ch(x+cot[i][1]/2,yy+15,dong[j][i],{s:10,a:'middle',c:(dong[j][i].charAt(0)==='('?'#777':'#222'),i:dong[j][i].charAt(0)==='('});x+=cot[i][1]}}
return {n:n,y:y+hh+rh*dong.length}}

/* ===== tl17 ===== */
function duongcong(){var id='tlgm1',n=ch(220,22,'Mức tự động tăng nhanh lúc đầu rồi chậm dần',{s:13,a:'middle',b:1});
var x0=60,x1=420,yb=200,yt=56;function tx(d){return x0+d*(x1-x0)/100}function ty(v){return yb-v*(yb-yt)}
n+=ln(x0,yb,x1,yb,'#555',1.2)+ln(x0,yb,x0,yt-8,'#555',1.2);
n+=ch(x0-6,yt+4,'cao',{s:10,a:'end',c:'#555'})+ch(x0-6,yb,'thấp',{s:10,a:'end',c:'#555'});
n+=ch(20,128,'Mức|tự|động',{s:10,a:'middle',c:'#555',lh:13});
[0,21,66,84,100].forEach(function(d){n+=ch(tx(d),yb+14,d+'',{s:10,a:'middle',c:'#555'})});
n+=ch(240,yb+30,'Số ngày lặp lại hành vi trong cùng bối cảnh',{s:10,a:'middle',c:'#555'});
var p=[];for(var d=0;d<=100;d+=4){p.push(tx(d).toFixed(1)+','+ty(1-Math.exp(-d/22)).toFixed(1))}
n+='<polyline points="'+p.join(' ')+'" fill="none" stroke="'+XD+'" stroke-width="2.5"/>';
n+='<line x1="'+tx(21)+'" y1="'+yb+'" x2="'+tx(21)+'" y2="'+yt+'" stroke="'+DOD+'" stroke-width="1.3" stroke-dasharray="4 3"/>';
n+='<line x1="'+tx(66)+'" y1="'+yb+'" x2="'+tx(66)+'" y2="'+yt+'" stroke="'+LD+'" stroke-width="1.3" stroke-dasharray="4 3"/>';
n+='<line x1="'+tx(84)+'" y1="'+yb+'" x2="'+tx(84)+'" y2="'+yt+'" stroke="#777" stroke-width="1.3" stroke-dasharray="2 3"/>';
n+=ch(tx(21)+4,160,'!21 ngày:|!không có cơ sở',{s:10});
n+=ch(tx(66)-4,150,'Trung vị|66 ngày',{s:10,a:'end',c:LD,b:1});
n+=ch(tx(84)+4,120,'Nghiên cứu|dừng ở|ngày 84',{s:10,c:'#555'});
n+=hop(10,244,420,40,VANG,'Mỗi người một đường: người nhanh nhất đạt sau 18 ngày,|người chậm nhất được dự báo cần 254 ngày (ngoại suy).',{s:10.5});
n+=chuthich(302,'Hình dạng đường cong vẽ theo mô tả của Lally và cộng sự (2010),|không phải số liệu của một người thật. Sơ đồ do web vẽ.');
return svg(id,326,'Đường cong mức tự động theo số ngày, đánh dấu mốc 21, 66 và 84 ngày',n)}

function kehoach(){var id='tlgm2',n=ch(220,22,'Sáu bước tạo thói quen (theo Gardner và cộng sự, 2012)',{s:13,a:'middle',b:1});
var b=[['1. Chọn một mục tiêu','ví dụ: ngủ sớm hơn'],['2. Chọn MỘT hành động nhỏ','làm được mỗi ngày'],['3. Chọn KHI NÀO và Ở ĐÂU','mốc gặp mỗi ngày trong tuần'],['4. Gặp mốc là làm ngay','mỗi lần, không chờ hứng'],['5. Kiên trì khoảng 10 tuần','dễ dần, rồi không cần nghĩ'],['6. Ghi nhận thói quen mới','tự khen, xem lại phiếu']];
for(var i=0;i<6;i++){var c=i<3?0:1,r=i%3,x=10+c*220,y=38+r*58;n+=hop(x,y,200,44,i<3?XANH:LUC,b[i][0]+'|'+b[i][1],{s:10.5});
if(r<2)n+=mt(x+100,y+44,x+100,y+56,id)}
n+=mt(210,176,228,64,id);
n+=hop(10,214,420,62,VANG,'MẪU KẾ HOẠCH: Khi tôi [mốc đã có sẵn mỗi ngày, ở đâu],|thì tôi sẽ [hành động nhỏ, cụ thể].|Ví dụ minh hoạ: Khi tôi đánh răng xong buổi tối ở phòng tắm,|thì tôi sẽ cắm sạc điện thoại ngoài phòng khách.',{s:10.5});
n+=chuthich(294,'Sáu bước tóm tắt từ Hộp 1 của Gardner, Lally và Wardle (2012).|Câu ví dụ là web tự soạn. Sơ đồ do web vẽ.');
return svg(id,318,'Sáu bước tạo thói quen và mẫu kế hoạch khi nào, ở đâu, làm gì',n)}

function phieu17(){var id='tlgm3',n=ch(220,22,'Phiếu đánh dấu 10 tuần (theo Hộp 1, Gardner và cộng sự)',{s:13,a:'middle',b:1});
n+=ch(14,42,'Hành động: ..................................   Mốc: ..................................',{s:10});
var x0=10,lw=80,cw=34,y=54,rh=20,d=['Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7','Chủ nhật','Hơn 5 ngày?','Tự động 1–10'];
n+='<rect x="'+x0+'" y="'+y+'" width="420" height="'+rh+'" fill="'+XANH+'" stroke="'+VIEN+'"/>';n+=ch(x0+lw/2,y+14,'Tuần',{s:10,a:'middle',b:1});
for(var k=0;k<10;k++)n+=ch(x0+lw+cw*k+cw/2,y+14,(k+1)+'',{s:10,a:'middle',b:1});
for(var j=0;j<d.length;j++){var yy=y+rh*(j+1),tong=j>=7;n+='<rect x="'+x0+'" y="'+yy+'" width="420" height="'+rh+'" fill="'+(tong?VANG:(j%2?'#fafafa':'#fff'))+'" stroke="#bbb"/>';n+=ch(x0+4,yy+14,d[j],{s:tong?9:10,b:tong});}
for(k=0;k<=10;k++)n+=ln(x0+lw+cw*k,y,x0+lw+cw*k,y+rh*10,'#bbb',1);
[[0,0],[0,1],[0,2],[0,4],[0,5],[0,6],[1,0],[1,1],[1,3],[1,4],[1,5],[1,6]].forEach(function(p){n+=ch(x0+lw+cw*p[0]+cw/2,y+rh*(p[1]+1)+15,'✓',{s:12,a:'middle',c:LD,b:1})});
n+=ch(x0+lw+cw/2,y+rh*8+14,'có',{s:9.5,a:'middle',c:'#777',i:1})+ch(x0+lw+cw*1.5,y+rh*8+14,'có',{s:9.5,a:'middle',c:'#777',i:1});
n+=ch(x0+lw+cw/2,y+rh*9+14,'2',{s:9.5,a:'middle',c:'#777',i:1})+ch(x0+lw+cw*1.5,y+rh*9+14,'3',{s:9.5,a:'middle',c:'#777',i:1});
y=y+rh*10+18;
n+=ch(14,y,'• Đánh dấu ✓ vào ngày đã làm. Ngày lỡ để trống, hôm sau làm tiếp.|• Cuối tuần: ghi “có” nếu làm hơn 5 ngày, và tự chấm mức “làm mà|  không cần nghĩ” từ 1 (phải nhắc mình) đến 10 (hoàn toàn tự động).',{s:10,lh:15});
n+=ch(14,y+52,'!Dấu và số ở tuần 1–2 là ví dụ minh hoạ, không phải dữ liệu.',{s:10});
n+=chuthich(y+72,'Cấu trúc phiếu lấy từ Hộp 1 của Gardner, Lally và Wardle (2012). Bảng do web vẽ.');
return svg(id,y+86,'Phiếu đánh dấu bảy ngày trong mười tuần, kèm dòng tổng kết và thang tự động',n)}

function ngu(){var id='tlgm4',n=ch(220,22,'Thay vòng “lên giường là lướt” bằng kế hoạch khác',{s:13,a:'middle',b:1});
n+=hop(140,36,160,40,XAM,'TÍN HIỆU BỐI CẢNH|lên giường, tắt đèn',{s:10.5,b:1});
n+=mt(180,76,110,100,id)+mt(260,76,330,100,id);
n+=hop(10,102,200,72,DO,'VÒNG CŨ (tự động)|điện thoại để cạnh gối →|mở máy, lướt video ngắn →|ngủ muộn hơn dự định',{s:10});
n+=hop(230,102,200,72,LUC,'KẾ HOẠCH MỚI|bỏ điện thoại khỏi bối cảnh:|sạc ngoài phòng ngủ;|thay bằng: đọc 2 trang sách',{s:10});
n+=ch(14,194,'Vì sao đổi bối cảnh:',{s:10.5,b:1});
n+=ch(14,210,'Thói quen được tín hiệu bối cảnh kích hoạt (Gardner và cộng sự, 2012).|Nếu điện thoại không còn nằm trong bối cảnh “lên giường”, vòng cũ mất|một mắt xích, và hành động mới có chỗ để lặp lại.',{s:10,lh:14});
n+=hop(10,262,420,46,XANH,'Khuyến nghị cho gia đình của Tổng Y sĩ Hoa Kỳ (2023): không dùng thiết bị|ít nhất 1 giờ trước khi ngủ. Chuyên gia VnExpress dẫn (2026): ít nhất 30 phút.',{s:10});
n+=chuthich(326,'Sơ đồ do web vẽ; “sạc ngoài phòng” và “đọc 2 trang sách” là ví dụ web tự soạn.');
return svg(id,338,'So sánh vòng lướt điện thoại trước khi ngủ với kế hoạch thay thế bằng đổi bối cảnh',n)}

/* ===== tl18 ===== */
function kietsuc(){var id='tlgm5',n=ch(220,22,'Kiệt sức theo WHO (ICD-11): ba chiều, chỉ ở công việc',{s:13,a:'middle',b:1});
n+=hop(10,38,134,62,DO,'1. Cạn năng lượng,|kiệt sức',{s:10.5,b:1});
n+=hop(153,38,134,62,VANG,'2. Xa cách tinh thần,|tiêu cực hoặc hoài|nghi với công việc',{s:10.5,b:1});
n+=hop(296,38,134,62,TIM,'3. Giảm hiệu quả|nghề nghiệp',{s:10.5,b:1});
n+=hop(10,112,420,40,XANH,'Nguồn gốc theo định nghĩa: căng thẳng nơi làm việc kéo dài|mà chưa được quản lý thành công.',{s:10.5});
n+=ch(14,172,'Tự hỏi theo thứ tự:',{s:10.5,b:1});
n+=hop(10,182,200,46,VANG,'Mệt mỏi chủ yếu đến từ|công việc, kéo dài nhiều tuần?',{s:10});
n+=mt(210,205,236,205,id)+ch(214,198,'Có',{s:10});
n+=hop(238,182,192,46,LUC,'Đối chiếu ba chiều ở trên;|ghi vào phiếu ở Phần 4',{s:10});
n+=mt(110,228,110,248,id)+ch(116,242,'Không',{s:10});
n+=hop(10,250,200,46,XAM,'WHO: không dùng từ này cho|mệt mỏi ở lĩnh vực khác',{s:10});
n+=hop(238,250,192,46,DO,'Mất ngủ, ảnh hưởng sức khoẻ|kéo dài: tìm chuyên gia',{s:10});
n+=hop(10,308,420,30,XAM,'!WHO ghi rõ: kiệt sức KHÔNG được phân loại là một tình trạng bệnh lý.',{s:10});
n+=chuthich(356,'Ba chiều và hai giới hạn lấy từ tin của WHO ngày 28/5/2019. Sơ đồ do web vẽ.');
return svg(id,368,'Ba chiều của kiệt sức theo WHO và câu hỏi tự kiểm',n)}

function danhgia(){var id='tlgm6',n=ch(220,22,'Hai bước đánh giá và chỗ đặt bài tập đánh giá lại',{s:13,a:'middle',b:1});
n+=hop(110,36,220,32,XAM,'SỰ VIỆC (ví dụ: phải thuyết trình)',{s:10});
n+=mt(220,68,220,82,id);
n+=hop(10,84,420,54,XANH,'BƯỚC 1 – Đánh giá sơ cấp: chuyện này có hại cho mình không?|ba dạng: tổn hại hay mất mát • đe doạ • thử thách',{s:10.5});
n+=mt(220,138,220,152,id);
n+=hop(10,154,420,40,XANH,'BƯỚC 2 – Đánh giá thứ cấp: mình làm được gì, có đủ nguồn lực không?',{s:10.5});
n+=mt(110,194,110,210,id)+mt(330,194,330,210,id);
n+=hop(10,212,200,50,DO,'Đòi hỏi > nguồn lực|→ căng thẳng cao',{s:10.5});
n+=hop(230,212,200,50,LUC,'Nguồn lực đủ đáp ứng|→ thấy là thử thách',{s:10.5});
n+=hop(10,276,420,66,VANG,'ĐÁNH GIÁ LẠI CƠN HỒI HỘP (Jamieson và cộng sự, 2012):|“Tim đập nhanh không có hại; phản ứng căng thẳng tiến hoá để giúp|mình đối phó và có thể giúp mình làm tốt hơn.”',{s:10});
n+=chuthich(360,'Hai bước theo Lazarus và Folkman (1984); câu trong ngoặc là ý tóm tắt|nội dung can thiệp của Jamieson và cộng sự. Sơ đồ do web vẽ.');
return svg(id,384,'Sơ đồ đánh giá sơ cấp, đánh giá thứ cấp và bài tập đánh giá lại cơn hồi hộp',n)}

function tinxau(){var id='tlgm7',n=ch(220,22,'Xem tin dồn dập cũng có thể kéo theo căng thẳng',{s:13,a:'middle',b:1});
n+=ch(220,40,'Holman, Garfin và Silver (2014), sau vụ đánh bom Boston tháng 4/2013',{s:10,a:'middle',c:'#555'});
n+=hop(10,52,200,58,XANH,'Có mặt hoặc tiếp xúc|trực tiếp với vụ việc',{s:10.5});
n+=hop(230,52,200,58,DO,'Xem từ 6 giờ tin|mỗi ngày trong tuần sau',{s:10.5,b:1});
n+=ch(220,86,'&lt;',{s:18,a:'middle',b:1,c:DOD});
n+=ch(220,128,'Nhóm xem từ 6 giờ/ngày báo cáo căng thẳng cấp tính CAO HƠN nhóm tiếp xúc trực tiếp,|kể cả khi đã tính đến sức khoẻ tâm thần trước đó. Đây là khảo sát, không phải thí nghiệm.',{s:9.5,a:'middle',lh:13});
n+=ch(14,170,'Bốn việc tự làm (thời lượng: nguồn không quy định):',{s:10.5,b:1});
var r=[['1. Chọn trước 1–2 khung giờ đọc tin','ngoài khung đó thì không mở tin nóng'],['2. Tắt thông báo tin nóng','gom tin vào khung đã chọn'],['3. Thấy mình lướt liên tục tin xấu','dừng lại, ghi vào phiếu'],['4. Hỏi: tin này cần cho việc gì?','không cần hành động thì dừng xem']];
for(var i=0;i<4;i++){var x=10+(i%2)*220,y=180+Math.floor(i/2)*56;n+=hop(x,y,200,46,i%2?LUC:VANG,r[i][0]+'|'+r[i][1],{s:10})}
n+=chuthich(312,'Số “6 giờ” là của nghiên cứu, không phải ngưỡng an toàn. Bốn việc là gợi ý|của web dựa trên các nghiên cứu trong bài; số khung giờ là web chọn.');
return svg(id,336,'So sánh căng thẳng giữa người xem nhiều tin và người tiếp xúc trực tiếp, kèm bốn việc tự làm',n)}

function phieu18(){var id='tlgm8',n=ch(220,22,'Phiếu ghi căng thẳng và đánh giá lại (7 ngày)',{s:13,a:'middle',b:1});
var b=bang(34,[['Ngày',36],['Tình huống',80],['Đánh giá|ban đầu',72],['Đánh giá lại',88],['Căng thẳng|trước→sau',80],['Kiểm|soát?',64]],[
['Ví dụ','(họp báo cáo)','(đe doạ)','(cơ hội góp ý)','(8 → 5)','(một phần)'],['Thứ 2','','','','',''],['Thứ 3','','','','',''],['Thứ 4','','','','',''],['Thứ 5','','','','',''],['Thứ 6','','','','',''],['Thứ 7','','','','',''],['CN','','','','','']]);
n+=b.n;var y=b.y+16;
n+=ch(14,y,'Cách ghi:',{s:10.5,b:1});
n+=ch(14,y+16,'• Đánh giá ban đầu: tổn hại, đe doạ hay thử thách; thiếu nguồn lực gì.|• Đánh giá lại: một cách hiểu khác có căn cứ, không tự lừa mình.|• Căng thẳng: tự chấm 0 (không có) đến 10 (rất mạnh), trước và sau.|• Kiểm soát được: có → hành động vào vấn đề; không → làm dịu cảm xúc.',{s:10,lh:15});
n+=ch(14,y+84,'!Số trong ngoặc ở dòng ví dụ là số tự đặt để minh hoạ, không phải dữ liệu.',{s:10});
n+=chuthich(y+104,'Thang 0–10 do web chọn, nguồn không quy định. Bảng do web vẽ.');
return svg(id,y+116,'Phiếu bảy ngày ghi tình huống, đánh giá ban đầu, đánh giá lại và mức căng thẳng',n)}

window.HINH_TL_G={duongcong:duongcong(),kehoach:kehoach(),phieu17:phieu17(),ngu:ngu(),kietsuc:kietsuc(),danhgia:danhgia(),tinxau:tinxau(),phieu18:phieu18()};
})();
