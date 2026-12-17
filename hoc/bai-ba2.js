(function(){
var DA='#f1c9a5',VIEN='#7a4a2a',MU='#d9a57e',AO='#c9d6e8',TAYV='#e0b48f';
function tay(tx,ty,rot,flip,o){o=o||{};var g='<g transform="translate('+tx+','+ty+') rotate('+rot+')'+(flip?' scale(-1,1)':'')+'" fill="'+(o.mu?MU:DA)+'" stroke="'+VIEN+'" stroke-width="2">';
var F=[[22,o.ci?22:48],[8,56],[-7,52],[-22,40]];for(var i=0;i<4;i++){g+='<rect x="'+(F[i][0]-6.5)+'" y="'+(6-F[i][1])+'" width="13" height="'+F[i][1]+'" rx="6.5"/>'}
g+='<rect x="-30" y="0" width="60" height="64" rx="14"/>';
if(o.ci){g+='<rect x="-6.5" y="-40" width="13" height="42" rx="6.5" transform="translate(27,44) rotate(-5)"/><circle cx="23" cy="-7" r="9" fill="none" stroke-width="9"/><circle cx="23" cy="-7" r="9" fill="none" stroke="#f1c9a5" stroke-width="5"/><circle cx="23" cy="2" r="3.5" fill="#d33" stroke="none"/>'}
else g+='<rect x="-6.5" y="-40" width="13" height="42" rx="6.5" transform="translate(27,44) rotate(35)"/>';
return g+'</g>'}
function ch(x,y,t){var s=t.split('|'),r='<text x="'+x+'" y="'+y+'" font-size="11" fill="#333" stroke="none">';for(var i=0;i<s.length;i++)r+='<tspan x="'+x+'" dy="'+(i?13:0)+'">'+s[i]+'</tspan>';return r+'</text>'}
function canh(p){return '<polyline points="'+p+'" fill="none" stroke="'+TAYV+'" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'}
function nguoi(tp,tt,them){return '<line x1="5" y1="174" x2="168" y2="174" stroke="#999" stroke-width="2"/><ellipse cx="85" cy="160" rx="64" ry="14" fill="'+AO+'" stroke="'+VIEN+'" stroke-width="1.5"/><path d="M62 66 L108 66 L116 150 L54 150 Z" fill="'+AO+'" stroke="'+VIEN+'" stroke-width="1.5"/><circle cx="85" cy="44" r="17" fill="'+DA+'" stroke="'+VIEN+'" stroke-width="1.5"/>'+canh(tp)+canh(tt)+(them||'')+ch(8,222,'Người ngồi quay mặt về phía bạn:|tay phải của người ngồi nằm bên TRÁI hình')}
function khung(n){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 245" width="100%" style="max-width:620px;display:block;margin:8px auto;background:#fff;border:1px solid #ddd;border-radius:10px">'+n+'</svg>'}
var LAP='108,70 116,112 92,140',LAPR='62,70 54,112 78,140';
window.HINH_BA={
chung:khung(nguoi(LAPR,LAP,'<ellipse cx="85" cy="141" rx="14" ry="6" fill="'+DA+'" stroke="'+VIEN+'"/><line x1="85" y1="50" x2="85" y2="122" stroke="#d33" stroke-dasharray="4 3"/>')+ch(185,30,'Tư thế ngồi chung (theo Dōgen):')+ch(185,52,'• Đệm tròn đặt trên một tấm đệm dày')+ch(185,72,'• Kiết già: bàn chân phải lên đùi trái,|  rồi bàn chân trái lên đùi phải')+ch(185,106,'• Bán già: chỉ đặt bàn chân trái|  lên đùi phải')+ch(185,140,'• Lưng thẳng, không nghiêng 4 phía')+ch(185,160,'• Tai thẳng vai, mũi thẳng rốn|  (đường đỏ)')+ch(185,190,'• Môi, răng khép; lưỡi chạm vòm|  miệng sau răng trên; mắt mở')),
dhyana:khung(nguoi(LAPR,LAP,'<ellipse cx="85" cy="141" rx="14" ry="6" fill="'+DA+'" stroke="'+VIEN+'"/>')+'<rect x="200" y="118" width="125" height="40" rx="16" fill="'+DA+'" stroke="'+VIEN+'" stroke-width="2"/><rect x="208" y="102" width="125" height="40" rx="16" fill="#f7dcc6" stroke="'+VIEN+'" stroke-width="2"/><path d="M238 108 Q268 58 300 108" fill="none" stroke="'+VIEN+'" stroke-width="15" stroke-linecap="round"/><path d="M238 108 Q268 58 300 108" fill="none" stroke="'+DA+'" stroke-width="11" stroke-linecap="round"/><circle cx="269" cy="83" r="4" fill="#d33"/>'+ch(190,30,'Nhìn từ trên xuống:')+ch(190,46,'hai bàn tay ngửa chồng lên nhau,|đầu hai ngón cái đỡ nhau (chấm đỏ)')+ch(190,180,'Tay nào nằm trên: các nguồn khác|nhau, xem mục “Khác biệt”.')),
bhumi:khung(nguoi('62,70 50,112 36,150 34,166',LAP,'<circle cx="34" cy="168" r="6" fill="'+DA+'" stroke="'+VIEN+'"/>')+tay(275,108,180,true,{mu:1})+'<line x1="215" y1="166" x2="335" y2="166" stroke="#999" stroke-width="2"/>'+ch(190,22,'Tay phải duỗi qua đầu gối phải,|các ngón chỉ xuống đất.')+ch(190,180,'Mu bàn tay quay ra ngoài,|lòng bàn tay quay vào trong.')),
abhaya:khung(nguoi('62,70 44,110 42,80',LAP,'<circle cx="42" cy="72" r="7" fill="'+DA+'" stroke="'+VIEN+'"/>')+tay(275,110,0,false)+ch(190,26,'Tay phải giơ lên khoảng ngang vai.')+ch(190,186,'Lòng bàn tay quay ra trước,|các ngón duỗi, chỉ lên trên.')),
varada:khung(nguoi(LAPR,'108,70 122,112 130,150','<circle cx="131" cy="157" r="7" fill="'+DA+'" stroke="'+VIEN+'"/>')+tay(275,100,180,false)+ch(190,26,'Một tay buông xuống phía dưới.')+ch(190,186,'Lòng bàn tay quay ra trước,|các ngón chỉ xuống dưới.')),
dharma:khung(nguoi('62,70 52,110 78,96','108,70 118,110 92,96','<circle cx="80" cy="95" r="6" fill="'+DA+'" stroke="'+VIEN+'"/><circle cx="90" cy="95" r="6" fill="'+DA+'" stroke="'+VIEN+'"/>')+tay(232,98,0,false,{ci:1})+tay(318,98,0,true,{ci:1})+ch(190,26,'Hai tay ngang ngực; mỗi tay đầu ngón cái|chạm đầu ngón trỏ thành vòng (chấm đỏ).')+ch(190,186,'Hướng lòng bàn tay: các nguồn đã đọc|không mô tả; hình chỉ minh hoạ vòng tròn.'))
};})();
window.BAI=(window.BAI||[]).concat([
{id:"ba2",m:"tr",t:"Thực hành bắt ấn: tư thế ngồi, cách thở và cách bắt 5 ấn chính của tượng Phật, có hình minh hoạ",
tom:"Bài này dạy thực hành bắt ấn (mudra). Phần đầu hướng dẫn chung: chuẩn bị chỗ ngồi, tư thế ngồi, cách thở và cách giữ tâm, theo văn bản gốc của Thiền sư Dōgen và kinh Quán niệm hơi thở. Phần sau dạy từng ấn trong 5 ấn chính của tượng Phật, mỗi ấn có hình vẽ và các mục: tư thế ngồi, vị trí tay, ngón nào chạm ngón nào, lực, thở, tâm, giữ bao lâu, lỗi hay gặp và khác biệt giữa các truyền thống. Chỗ nào các nguồn không quy định, bài ghi rõ là không quy định.",
hc:window.HINH_BA.chung,
giai:[
["BC","Chuẩn bị chỗ ngồi. Theo Phổ khuyến toạ thiền nghi (Fukanzazengi), văn bản hướng dẫn ngồi thiền do Thiền sư Dōgen viết năm 1227: trải một tấm đệm dày ở chỗ ngồi quen thuộc, đặt một chiếc đệm tròn lên trên. Kinh Quán niệm hơi thở (Trung Bộ kinh số 118) mô tả vị tỳ kheo đi vào rừng, đến gốc cây hoặc một ngôi nhà trống rồi mới ngồi, tức là chọn chỗ yên tĩnh.",["ba_dogen","ba_mn118"]],
["BC","Tư thế chân. Dōgen hướng dẫn hai cách. Kiết già: đặt bàn chân phải lên đùi trái trước, rồi đặt bàn chân trái lên đùi phải. Bán già: chỉ đặt bàn chân trái lên trên đùi phải. Kinh Quán niệm hơi thở chỉ nói ngắn gọn: ngồi xếp chân, giữ thân thẳng.",["ba_dogen","ba_mn118"]],
["BC","Lưng, đầu, miệng và mắt. Theo Dōgen: ngồi thẳng, không nghiêng sang trái, sang phải, ra trước hay ra sau; tai thẳng hàng với vai, mũi thẳng hàng với rốn (xem đường đỏ trong hình); môi và răng khép lại, lưỡi đặt sát vòm miệng ở sau hàm răng trên; mắt để mở.",["ba_dogen"]],
["BC","Cách thở. Dōgen dặn thở nhẹ nhàng bằng mũi; khi thân đã ổn định thì hít vào và thở ra trọn vẹn một lần rồi lắc nhẹ thân sang trái, sang phải. Kinh Quán niệm hơi thở dạy bốn bước đầu: khi hít vào dài thì biết mình đang hít vào dài, khi thở ra dài thì biết mình đang thở ra dài; khi hít thở ngắn thì biết là ngắn; tập hít vào và thở ra với sự cảm nhận toàn thân; tập hít vào và thở ra làm cho thân lắng dịu. Kinh không bảo cố kéo dài hay ép hơi thở, mà bảo biết rõ hơi thở đang như thế nào.",["ba_dogen","ba_mn118"]],
["BC","Tâm nghĩ gì. Kinh Quán niệm hơi thở dạy đặt chánh niệm ở trước mặt, tức là giữ sự chú tâm tỉnh táo. Dōgen dặn: khi ý nghĩ khởi lên thì đừng dính vào nó, đừng chạy theo nó. Cả hai nguồn đều không dạy phải cố nghĩ hay cố quán tưởng một hình ảnh nào khi ngồi thiền.",["ba_mn118","ba_dogen"]],
["BC","Một điều quan trọng cần biết trước khi tập. Các hướng dẫn về ngồi, thở và tâm ở trên là hướng dẫn ngồi thiền nói chung. Năm ấn chính trên tượng Phật vốn là ngôn ngữ hình ảnh trong điêu khắc: Bảo tàng Rubin viết rằng tư thế tay cho biết nhân vật đang làm gì. Vì vậy, trừ ấn thiền định (là tư thế tay khi ngồi thiền), các nguồn bài này đã đọc chỉ mô tả hình dáng và ý nghĩa của ấn, không quy định cách thở, điều cần nghĩ, lực ấn hay thời gian giữ. Trong Mật tông, thủ ấn đi kèm thần chú và nghi thức riêng của từng tông phái, nên ai muốn tập theo nghi lễ thì cần được thầy của chính tông phái đó hướng dẫn.",["ba_rubin","ba_sahapedia"]]
],
th:[
{t:"Ấn 1. Ấn thiền định (dhyana mudra, còn gọi định ấn)",svg:window.HINH_BA.dhyana,muc:[
["BC","Tư thế ngồi","Ngồi kiết già hoặc bán già, lưng thẳng, theo phần hướng dẫn chung ở trên.",["ba_dogen"]],
["BC","Vị trí tay","Hai bàn tay đặt trong lòng, ngửa lên, bàn tay này chồng lên bàn tay kia. Dōgen viết cụ thể: đặt bàn tay phải lên bàn chân trái (lúc này đang nằm trên đùi phải), rồi đặt bàn tay trái lên lòng bàn tay phải.",["ba_dogen","ba_binghamton"]],
["BC","Ngón nào chạm ngón nào","Đầu hai ngón cái đỡ lấy nhau (bản dịch Barnhard: “the tips of the thumbs supporting each other”). Huntington ghi một biến thể trên tượng: hai ngón cái dựng lên và ép vào nhau.",["ba_dogen","ba_huntington"]],
["BC","Nhẹ hay mạnh","Các nguồn đã đọc không nêu lực bằng con số. Chữ trong bản dịch của Dōgen là hai đầu ngón cái “đỡ nhau”, không phải “ấn mạnh vào nhau”.",["ba_dogen"]],
["BC","Thở","Thở nhẹ bằng mũi, biết rõ hơi thở dài hay ngắn, theo bốn bước của kinh Quán niệm hơi thở ở phần chung.",["ba_dogen","ba_mn118"]],
["BC","Tâm","Giữ chú tâm tỉnh táo; ý nghĩ khởi lên thì không chạy theo. Các nguồn không dạy quán tưởng hình ảnh nào riêng cho ấn này.",["ba_mn118","ba_dogen"]],
["BC","Giữ bao lâu","Các nguồn đã đọc không quy định thời gian.",["ba_dogen","ba_mn118"]],
["GT","Lỗi hay gặp","Suy ra từ hướng dẫn của Dōgen: lưng nghiêng hoặc gù (Dōgen dặn không nghiêng bốn phía), cúi đầu khiến tai không còn thẳng vai, nhắm mắt (Dōgen dặn mở mắt), hai ngón cái rời nhau hoặc ép mạnh đến mức gồng tay.",["ba_dogen"]],
["BC","Khác biệt giữa các truyền thống","Tay nào nằm trên không giống nhau giữa các nguồn: tài liệu của Bảo tàng Đại học Binghamton và Smarthistory mô tả tay phải nằm trên tay trái; Dōgen (Thiền Tào Động, Nhật Bản) dạy tay trái nằm trên lòng bàn tay phải; Huntington ghi tượng Gandhara thời sớm cũng có tay trái nằm trên. Trong bộ năm vị Phật, ấn này gắn với Phật A Di Đà.",["ba_binghamton","ba_smarthistory","ba_dogen","ba_huntington"]]]},
{t:"Ấn 2. Ấn chạm đất (bhumisparsha mudra, còn gọi xúc địa ấn)",svg:window.HINH_BA.bhumi,muc:[
["BC","Tư thế ngồi","Tượng làm ấn này là tượng ngồi. Các nguồn mô tả ấn không quy định riêng kiểu xếp chân; có thể ngồi theo phần hướng dẫn chung.",["ba_smarthistory","ba_binghamton"]],
["BC","Vị trí tay","Bàn tay phải duỗi qua đầu gối phải, các ngón tay chỉ xuống đất, lòng bàn tay quay vào trong (tức là mu bàn tay quay ra ngoài). Các nguồn đã đọc không mô tả tay trái.",["ba_smarthistory","ba_binghamton"]],
["BC","Ngón nào chạm ngón nào","Không có ngón nào chạm ngón nào; các ngón duỗi, hướng xuống mặt đất.",["ba_smarthistory","ba_binghamton"]],
["BC","Nhẹ hay mạnh, thở, giữ bao lâu","Các nguồn đã đọc không quy định.",["ba_smarthistory","ba_binghamton","ba_rubin"]],
["BC","Ý nghĩa của ấn","Ấn này kể lại lúc Đức Phật, trước khi giác ngộ, chạm tay xuống đất để gọi Đất (nữ thần Đất) làm chứng cho quyền được giác ngộ của mình khi chiến thắng ma vương Mara.",["ba_huntington","ba_rubin"]],
["GT","Tâm","Các nguồn không dạy nghĩ gì khi làm ấn này. Nếu muốn giữ một ý trong đầu, điều duy nhất có nguồn là ý nghĩa ở mục trên; đây là gợi ý của bài, không phải quy định của truyền thống.",["ba_huntington"]],
["GT","Lỗi hay gặp","Quay lòng bàn tay ra ngoài: khi đó tay buông xuống với lòng bàn tay quay ra trước lại giống ấn thí nguyện. Dùng tay trái thay vì tay phải cũng sai so với mô tả.",["ba_binghamton","ba_smarthistory"]],
["BC","Khác biệt giữa các truyền thống","Trong bộ năm vị Phật, ấn này gắn với Phật A Súc (Akshobhya).",["ba_smarthistory"]]]},
{t:"Ấn 3. Ấn vô uý (abhaya mudra, ấn “đừng sợ”)",svg:window.HINH_BA.abhaya,muc:[
["BC","Tư thế","Ấn này có ở cả tượng đứng và tượng ngồi; nguồn không quy định tư thế thân riêng.",["ba_huntington","ba_smarthistory"]],
["BC","Vị trí tay","Giơ một bàn tay, thường là tay phải, lên khoảng ngang vai; lòng bàn tay quay ra phía trước; các ngón tay duỗi, chỉ lên trên. Smarthistory ghi lòng bàn tay hơi khum và tay trái thường buông bên người.",["ba_huntington","ba_binghamton","ba_smarthistory"]],
["BC","Ngón nào chạm ngón nào","Không có; các ngón duỗi và khép.",["ba_binghamton"]],
["BC","Nhẹ hay mạnh, thở, giữ bao lâu","Các nguồn đã đọc không quy định.",["ba_huntington","ba_binghamton","ba_smarthistory"]],
["BC","Ý nghĩa của ấn","Ban cho sự không sợ hãi: “đừng sợ”; cũng mang nghĩa trấn an, ban phước và che chở.",["ba_huntington","ba_binghamton"]],
["GT","Tâm","Các nguồn không dạy nghĩ gì. Nếu muốn giữ một ý, ý có nguồn là “đừng sợ”, trấn an và che chở; đây là gợi ý của bài.",["ba_binghamton"]],
["GT","Lỗi hay gặp","Giơ tay quá đầu thay vì ngang vai; quay lòng bàn tay vào mặt mình; xoè rộng các ngón thay vì duỗi thẳng lên.",["ba_huntington","ba_binghamton"]],
["BC","Khác biệt giữa các truyền thống","Trong bộ năm vị Phật, ấn này gắn với Phật Bất Không Thành Tựu (Amoghasiddhi). Huntington ghi một biến thể ở tượng đứng: tay phải làm ấn vô uý, tay trái nắm vạt áo, gọi là ấn thụ ký (báo trước sự giác ngộ).",["ba_smarthistory","ba_huntington"]]]},
{t:"Ấn 4. Ấn thí nguyện (varada mudra, còn gọi dữ nguyện ấn)",svg:window.HINH_BA.varada,muc:[
["BC","Tư thế","Nguồn không quy định riêng; ấn có ở tượng đứng và tượng ngồi.",["ba_huntington","ba_binghamton"]],
["BC","Vị trí tay","Một bàn tay buông xuống phía dưới, lòng bàn tay quay ra trước, các ngón hướng xuống. Binghamton chỉ nói “một tay”; Smarthistory mô tả là tay trái, lòng bàn tay và các ngón nghiêng xuống, hướng về người xem.",["ba_binghamton","ba_smarthistory"]],
["BC","Ngón nào chạm ngón nào","Không có; các ngón duỗi.",["ba_binghamton"]],
["BC","Nhẹ hay mạnh, thở, giữ bao lâu","Các nguồn đã đọc không quy định.",["ba_binghamton","ba_smarthistory","ba_huntington"]],
["BC","Ý nghĩa của ấn","Bố thí, ban điều ước; Huntington còn ghi nghĩa “ban cho, cho phép”.",["ba_binghamton","ba_huntington"]],
["GT","Tâm","Các nguồn không dạy nghĩ gì. Ý có nguồn để giữ là sự rộng lượng, ban cho; đây là gợi ý của bài.",["ba_binghamton"]],
["GT","Lỗi hay gặp","Quay lòng bàn tay vào trong: khi đó tay lại giống ấn chạm đất. Đưa tay ngang ra thay vì buông xuống.",["ba_binghamton","ba_smarthistory"]],
["BC","Khác biệt giữa các truyền thống","Trong bộ năm vị Phật, ấn này gắn với Phật Bảo Sinh (Ratnasambhava). Huntington ghi một biến thể: tay trái giơ lên nắm vạt áo, thường được nhận diện là Phật Di Lặc.",["ba_smarthistory","ba_huntington"]]]},
{t:"Ấn 5. Ấn chuyển pháp luân (dharmachakra mudra)",svg:window.HINH_BA.dharma,muc:[
["BC","Tư thế","Thường thấy ở tượng ngồi giảng pháp; nguồn không quy định riêng kiểu xếp chân.",["ba_binghamton","ba_smarthistory"]],
["BC","Vị trí tay","Cả hai tay đưa lên ngang ngực.",["ba_binghamton","ba_smarthistory"]],
["BC","Ngón nào chạm ngón nào","Ở mỗi bàn tay, đầu ngón cái chạm đầu ngón trỏ thành một vòng tròn; hai vòng đặt gần nhau gợi hình bánh xe. Huntington ghi thêm: một ngón của bàn tay trái chạm vào bàn tay phải, và ngón đó (trỏ, giữa hay út) phân biệt các biến thể gắn với các hội giảng khác nhau. Các nguồn đã đọc không mô tả hướng của lòng bàn tay.",["ba_binghamton","ba_smarthistory","ba_huntington"]],
["BC","Nhẹ hay mạnh, thở, giữ bao lâu","Các nguồn đã đọc không quy định.",["ba_binghamton","ba_smarthistory","ba_huntington"]],
["BC","Ý nghĩa của ấn","Giảng pháp: làm cho bánh xe giáo pháp chuyển động, gắn với bài giảng đầu tiên của Đức Phật.",["ba_binghamton","ba_smarthistory","ba_rubin"]],
["GT","Tâm","Các nguồn không dạy nghĩ gì. Ý có nguồn để giữ là việc giảng dạy giáo pháp; đây là gợi ý của bài.",["ba_binghamton"]],
["GT","Lỗi hay gặp","Chỉ tạo vòng tròn ở một tay (đó là ấn giảng pháp vitarka, một biến thể khác); hạ tay xuống thấp dưới ngực.",["ba_binghamton"]],
["BC","Khác biệt giữa các truyền thống","Trong bộ năm vị Phật, ấn này gắn với Đại Nhật Như Lai (Vairocana).",["ba_smarthistory"]]]}
],
y:[
["BC","Tư thế ngồi chung theo Dōgen: kiết già hoặc bán già, lưng thẳng, tai thẳng vai, mũi thẳng rốn, mắt mở, thở nhẹ bằng mũi.",["ba_dogen"]],
["BC","Cách thở theo kinh Quán niệm hơi thở: không ép hơi thở, mà biết rõ hơi thở dài hay ngắn, cảm nhận toàn thân và làm thân lắng dịu.",["ba_mn118"]],
["BC","Ấn thiền định là tư thế tay khi ngồi thiền: hai tay ngửa chồng lên nhau trong lòng, đầu hai ngón cái đỡ nhau; tay nào nằm trên khác nhau giữa các nguồn.",["ba_dogen","ba_binghamton","ba_huntington"]],
["BC","Với bốn ấn còn lại, các nguồn chỉ mô tả hình dáng và ý nghĩa; cách thở, điều cần nghĩ, lực và thời gian giữ không được quy định.",["ba_binghamton","ba_smarthistory","ba_rubin"]],
["BC","Những ấn chưa có trong bài thực hành này (ấn giảng pháp, chắp tay, pataka, chin, trí quyền, quyết của Đạo giáo) vẫn có mô tả ngắn trong bài 1 và sẽ được bổ sung phần thực hành sau.",["ba_jordan","ba_sahapedia","ba_smithsonian","ba_daoinfo"]]
],
vd:[
{t:"Thử ngồi 5 phút theo đúng hướng dẫn của Dōgen: đệm tròn trên đệm dày, bán già (bàn chân trái lên đùi phải), lưng thẳng, tai thẳng vai, mũi thẳng rốn, tay làm ấn thiền định với đầu hai ngón cái đỡ nhau, mắt mở, thở nhẹ bằng mũi và chỉ biết hơi thở đang dài hay ngắn. Mỗi chi tiết trong bài tập này đều lấy từ văn bản của Dōgen và kinh Quán niệm hơi thở; riêng con số 5 phút là bài đặt ra để tập thử, không phải quy định của nguồn.",n:["ba_dogen","ba_mn118"]},
{t:"Thử ấn vô uý và ấn thí nguyện cùng lúc: tay phải giơ lên ngang vai, lòng bàn tay quay ra trước, các ngón chỉ lên; tay trái buông xuống, lòng bàn tay quay ra trước, các ngón chỉ xuống. Đây là cách nhiều tượng Phật được tạc: một tay trấn an, một tay ban cho.",n:["ba_huntington","ba_binghamton","ba_smarthistory"]}
],
lt:[
{q:"Theo Dōgen, khi ngồi bán già thì đặt chân thế nào?",c:["Bàn chân phải lên đùi trái, rồi bàn chân trái lên đùi phải","Chỉ đặt bàn chân trái lên trên đùi phải","Duỗi thẳng hai chân","Quỳ gối"],d:1,g:"Dōgen viết: bán già là chỉ đặt bàn chân trái lên đùi phải. Đặt cả hai bàn chân lên hai đùi là kiết già."},
{q:"Theo Dōgen, trong ấn thiền định khi ngồi thiền, hai tay đặt thế nào?",c:["Tay phải giơ lên ngang vai","Đặt tay phải lên bàn chân trái, tay trái lên lòng bàn tay phải, đầu hai ngón cái đỡ nhau","Hai tay chắp trước ngực","Hai tay đặt úp lên hai đầu gối"],d:1,g:"Đây là hướng dẫn trong Phổ khuyến toạ thiền nghi. Cần nhớ thêm rằng tài liệu bảo tàng Binghamton lại mô tả tay phải nằm trên, nên tay nào nằm trên khác nhau giữa các nguồn."},
{q:"Kinh Quán niệm hơi thở dạy thở thế nào ở bước đầu?",c:["Cố hít thật sâu và nín thở thật lâu","Hít vào dài thì biết mình hít vào dài, hít thở ngắn thì biết là ngắn","Thở bằng miệng thật mạnh","Đếm đến 100 rồi mới thở ra"],d:1,g:"Kinh dạy biết rõ hơi thở đang dài hay ngắn, cảm nhận toàn thân và làm thân lắng dịu; kinh không dạy ép, nín hay đếm hơi thở."},
{q:"Với ấn chạm đất, ấn vô uý, ấn thí nguyện và ấn chuyển pháp luân, các nguồn bài này đã đọc nói gì về cách thở và thời gian giữ?",c:["Phải giữ đúng 108 nhịp thở","Không quy định; các nguồn chỉ mô tả hình dáng và ý nghĩa của ấn","Phải nín thở khi giữ ấn","Phải giữ ít nhất một giờ"],d:1,g:"Bốn ấn này vốn là ngôn ngữ hình ảnh trong điêu khắc. Các nguồn đã đọc chỉ mô tả tay đặt thế nào và ấn mang nghĩa gì; mọi con số về nhịp thở hay thời gian giữ đều không có nguồn."}
],
vdg:[
{q:"Hãy chụp ảnh mình đang ngồi làm ấn thiền định, nhìn từ phía trước và từ bên cạnh, rồi so với từng điểm trong hướng dẫn của Dōgen: lưng có nghiêng không, tai có thẳng vai không, mũi có thẳng rốn không, hai đầu ngón cái có đỡ nhau không.",g:"Ảnh chụp từ bên cạnh giúp thấy tai có thẳng vai không; ảnh chụp từ phía trước giúp thấy mũi có thẳng rốn và thân có nghiêng sang một bên không. Sửa từng điểm một, không cố sửa tất cả cùng lúc."}
],
lq:["ba1","ba3"]}
]);
