module.exports=V=>{const{chu,hop,mui,duong,tron,so,svg,day}=V,T={},td=(t,y=22)=>chu(170,y,t,{a:'middle',b:1,s:13}),gc=(y,t)=>chu(170,y,t,{a:'middle',s:11,i:1});
// tlb7
T.haicu=svg(272,'Bùa và ngải: hai thứ khác nhau',td('Bùa là vật có chữ. Ngải là cây.')
 +hop(14,36,150,112,'',{f:'vang'})+duong('M62,48 L116,48 L116,140 L62,140 Z',{f:'#ffe38a',c:'#b8860b'})+duong('M89,54 q-16,6 0,12 q16,6 0,12 q-16,6 0,12 q16,6 0,12 q-14,6 0,14 q12,6 0,12',{c:'dodam',w:2.4})
 +hop(176,36,150,112,'',{f:'luc'})+duong('M251,112 Q226,78 212,58 Q242,66 251,112 Q250,72 252,46 Q264,78 251,112 Q270,76 292,60 Q284,92 251,112',{f:'#9fd29f',c:'lucdam'})+duong('M232,118 q8,-12 19,-6 q12,-8 20,6 q4,14 -12,14 q-8,8 -16,0 q-14,0 -11,-14',{f:'#d9b48a',c:'#8b5a2b'})
 +hop(14,154,150,74,'BÙA: “đồ ếm, đồ đeo mà trừ tà; thuốc mê”',{f:'trang',s:11.5})+hop(176,154,150,74,'NGẢI: “loại giống như nghệ mà lá lớn, củ lớn”',{f:'trang',s:11.5})
 +gc(246,'Câu trong ngoặc: từ điển Huình Tịnh Của, 1895–1896.|Nhà soạn từ điển ghi cả nghĩa thuốc mê, thuốc độc.'));
{let n=td('Bùa trong sách Việt, theo năm của việc kể');const L=[['1248','Trần Thủ Độ sai thuật sĩ trấn yểm núi sông'],['1302','Đạo sĩ Hứa Tông Đạo tới, lễ phù thủy thịnh hành'],['1369','Nhắc chuyện Nguyên Trác bị vu yểm bùa vua'],['1452','Lê Thụ bị giam vì con làm bùa ếm'],['Nhà Nguyễn','Luật xử người làm bùa trù giết người'],['1895','Từ điển ghi: bùa, bỏ bùa, bùa mê thuốc lú'],['1904','Dumoutier in hình lá bùa trong quan tài'],['1915','Phan Kế Bính: “thuật giả dối”'],['2008','Vũ Hồng Thuật tả chợ bùa ở miền Bắc']];
 n+=duong('M84,42 L84,420',{w:3});L.forEach((l,i)=>{const y=38+i*43;n+=tron(84,y+17,6,{f:i<4?'vang':i==4?'do':'xanh'})+chu(74,y+21,l[0],{a:'end',b:1,s:i==4?11:12})+hop(98,y,230,36,l[1],{f:i<4?'vang':i==4?'do':'xanh',s:11.5})});
 T.moc=svg(456,'Dòng thời gian bùa trong thư tịch Việt',n+gc(438,'Vàng: sử. Đỏ: luật. Xanh: sách, nghiên cứu.'))}
T.balop=svg(262,'Tách một câu chuyện thành ba lớp',td('Một chuyện bùa, tách thành ba lớp')
 +hop(20,36,300,48,'LỚP 1. VIỆC AI CŨNG THẤY: người ốm, có lá bùa, có người bị bắt',{f:'luc',s:11.5})+mui(170,84,170,100)
 +hop(20,102,300,48,'LỚP 2. LỜI GÁN: “ốm là do bị yểm”. Ai nói? Có thấy tận mắt không?',{f:'vang',s:11.5})+mui(170,150,170,166)
 +hop(20,168,300,48,'LỚP 3. KẾT LUẬN CHUNG: “vậy là bùa có thật”',{f:'do',s:11.5})+gc(234,'Sách chép lớp 1 đúng không làm cho lớp 2|và lớp 3 tự đúng theo.'));
T.dem=svg(236,'Bốn ô phải đếm đủ',td('Muốn biết bùa có tác dụng: đếm đủ bốn ô')
 +chu(140,48,'Tai qua',{a:'middle',b:1,s:12})+chu(254,48,'Tai không qua',{a:'middle',b:1,s:12})+chu(8,88,'Có bùa',{b:1,s:12})+chu(8,150,'Không bùa',{b:1,s:12})
 +hop(84,56,112,54,'Hay được kể',{f:'vang',b:1})+hop(200,56,112,54,'Ít ai kể',{f:'xam',dut:1})+hop(84,118,112,54,'Bị quên',{f:'xam',dut:1})+hop(200,118,112,54,'Bị quên',{f:'xam',dut:1})
 +gc(194,'Chuyện truyền miệng thường chỉ có ô màu vàng.|Một ô không cho biết hai hàng khác nhau hay không.'));
// tlb8
{const cn=['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];let n=td('Lá bùa hình 10 trong sách Dumoutier, 1904')+duong('M112,36 L228,36 L228,420 L112,420 Z',{f:'#fff6cf',c:'#b8860b'})
 +chu(170,64,'敕',{a:'middle',s:24})+chu(170,90,'令',{a:'middle',s:24})+tron(170,112,13)+chu(170,117,'日',{a:'middle',s:14})
 +duong('M150,134 h40 v8 h-36 q-10,8 4,10 q8,4 10,-2 q8,6 12,0 q8,4 14,-4')+duong('M150,164 h40 v42 h-40 Z')+chu(170,182,'蓮',{a:'middle',s:16})+chu(170,201,'席',{a:'middle',s:16})
 +[0,1,2,3].map(i=>duong(`M150,${214+i*11} q20,12 40,0 q-20,-8 -40,8`)).join('')+[0,1,2].map(i=>duong(`M${152+i*13},264 h9 v9 h-9 Z M${152+i*13},277 h9 v9 h-9 Z`)).join('')
 +duong('M150,296 h40 M154,304 v18 M186,304 v18 M154,322 h32 M170,304 v18')+duong('M154,336 h32 M154,346 h32 M170,332 v24 q10,6 18,-2')
 +chu(170,382,'殺',{a:'middle',s:22})+chu(170,408,'鬼',{a:'middle',s:22})
 +cn.map((c,i)=>chu(217,140+i*28,c,{a:'middle',s:15})).join('')+['唵','齒','臨','唵','啷','臨','唵','吒','臨'].map((c,i)=>chu(123,140+i*28,c,{a:'middle',s:14})).join('');
 const g=(x,y,w,h,t,k,x2,y2)=>hop(x,y,w,h,t,{f:'xanh',s:11})+so(x+(x<100?w-2:2),y,k)+mui(x<100?x+w:x,y+h/2,x2,y2);
 n+=g(6,48,88,52,'Đầu: Sắc lệnh = lệnh trên ban',1,148,72)+g(6,214,88,66,'Bên trái: câu Phạn đọc theo âm Hán',2,113,247)+g(246,48,88,66,'Vòng có chữ Nhật (mặt trời)',3,186,111)+g(246,180,88,52,'Thân: khung và nét xoắn',4,192,212)+g(246,262,88,52,'Bên phải: mười can',5,227,282)+g(246,384,88,52,'Chân: Sát quỷ = giết quỷ',6,184,404);
 T.catb=svg(462,'Sáu phần của lá bùa hình 10',n+gc(440,'Vẽ lại giản lược để chỉ vị trí, KHÔNG phải mẫu chép.|Chữ hai bên đã bớt so với hình gốc.'))}
T.congvan=svg(296,'Lá bùa phỏng theo công văn',td('Lá bùa bắt chước một tờ công văn')
 +chu(88,46,'CÔNG VĂN CỦA VUA',{a:'middle',b:1,s:11.5})+chu(252,46,'LÁ BÙA',{a:'middle',b:1,s:11.5})
 +[['Mở đầu: vua ra lệnh','Mở đầu: Sắc lệnh'],['Tên người ra lệnh','Tên hoặc hình vị thần'],['Việc phải làm','Đến, giáng, giết, trấn'],['Kết: tuân lệnh ngay','Kết: cấp cấp, nhanh như lửa'],['Giấy vàng, son, ấn','Giấy vàng, son, ấn']].map((r,i)=>hop(12,56+i*40,150,37,r[0],{f:'xanh',s:11.5})+mui(162,73+i*40,177,73+i*40)+hop(178,56+i*40,150,37,r[1],{f:'vang',s:11.5})).join('')
 +gc(272,'Theo Doré, 1914. Giống ở cách trình bày,|khác ở chỗ không ai kiểm được bên nhận lệnh.'));
{let n=td('Bùa năm hướng dán quan tài, 1904');const x=170,y=140;n+=duong(`M${x-36},${y-24} h72 v48 h-72 Z`,{f:'#ffe38a'})+chu(x,y-4,'Trên nắp:',{a:'middle',s:11})+chu(x,y+12,'nhật, nguyệt',{a:'middle',s:11})
 +hop(110,42,120,46,'BẮC: rùa và rắn (Huyền Vũ)',{f:'#4a4f57',c:'trang',s:11.5})+hop(110,192,120,46,'NAM: chim sẻ đỏ (Chu Tước)',{f:'do',s:11.5})+hop(10,112,112,56,'TÂY: hổ trắng (Bạch Hổ)',{f:'trang',s:11.5})+hop(218,112,112,56,'ĐÔNG: rồng xanh (Thanh Long)',{f:'#bcd9f2',s:11.5});
 T.namhuong=svg(280,'Năm lá bùa năm hướng',n+gc(258,'Bản đồ này để hướng Bắc ở trên.|Lá bùa cho biết hướng bằng con vật vẽ trên nó.'))}
T.buocdoc=svg(day(36,['Vật liệu: giấy, gỗ, vải, đồng? Vẽ tay hay in?','Đầu: có chữ Sắc lệnh, có ba nét Tam Thanh?','Thân: con vật, mặt trời, sao, sấm, tên thần?','Hai bên và góc: can, câu Phạn, chữ lôi, hoả?','Chân: sát quỷ, trấn, cấp cấp? Có dấu ấn không?','Ghi rõ: chữ nào đọc chắc, chữ nào đoán, chữ nào chịu']).h+30,'Sáu bước đọc một lá bùa',td('Đọc một lá bùa: đi từ trên xuống')+day(36,['Vật liệu: giấy, gỗ, vải, đồng? Vẽ tay hay in?','Đầu: có chữ Sắc lệnh, có ba nét Tam Thanh?','Thân: con vật, mặt trời, sao, sấm, tên thần?','Hai bên và góc: can, câu Phạn, chữ lôi, hoả?','Chân: sát quỷ, trấn, cấp cấp? Có dấu ấn không?','Ghi rõ: chữ nào đọc chắc, chữ nào đoán, chữ nào chịu']).n);
T.loithoat=svg(250,'Lời giải thích không bao giờ thua',td('Vì sao lời hứa của bùa không bao giờ “thua”?')
 +hop(110,36,120,34,'Đã dán bùa',{f:'vang',b:1})+mui(140,70,90,92)+mui(200,70,250,92)+hop(20,94,140,34,'Khoẻ lên',{f:'luc'})+hop(180,94,140,34,'Vẫn ốm',{f:'do'})
 +mui(90,128,90,146)+mui(250,128,250,146)+hop(20,148,140,48,'“Thấy chưa, bùa thiêng!”',{f:'trang',s:11.5})+hop(180,148,140,48,'“Tại làm lễ sai ngày, thiếu xôi gà”',{f:'trang',s:11.5})
 +gc(214,'Kết quả nào cũng thành bằng chứng “đúng”.|Vậy kết quả không còn kiểm được gì.'));
// tlb9
T.cay=svg(300,'Các bộ phận để nhận một cây ngải họ Gừng',td('Nhìn vào đâu để biết là cây gì?')
 +duong('M120,196 Q70,130 52,70 Q104,96 124,196 Q112,110 126,48 Q148,110 128,196 Q150,120 200,82 Q190,150 130,198',{f:'#9fd29f',c:'lucdam'})
 +duong('M146,196 q-2,-34 8,-46 q12,12 6,46',{f:'#e8b7d8',c:'#8e4585'})
 +duong('M20,200 L230,200',{c:'#8b5a2b',w:2})+duong('M92,214 q12,-14 30,-8 q14,-10 30,2 q18,2 14,18 q-8,14 -26,8 q-16,10 -30,0 q-20,0 -18,-20',{f:'#d9b48a',c:'#8b5a2b'})+duong('M100,236 q-6,14 -14,22 M124,242 q0,14 -4,24 M150,236 q8,12 14,22',{c:'#8b5a2b'})
 +hop(222,40,108,48,'LÁ: mấy lá, có đốm, vệt màu?',{f:'luc',s:11})+so(222,40,1)+mui(222,68,188,98)+hop(222,104,108,48,'HOA: mọc từ đất hay trên cọng?',{f:'tim',s:11})+so(222,104,2)+mui(222,132,166,166)
 +hop(222,172,108,62,'CỦ: cắt ngang, ruột màu gì, mùi gì?',{f:'vang',s:11})+so(222,172,3)+mui(222,208,172,222)
 +gc(284,'Không nếm. Rửa tay sau khi sờ, cắt.'));
T.dau=svg(312,'Cây họ Gừng và cây hành độc họ Thuỷ tiên',td('Hai nhóm “ngải” rất dễ bị gộp chung')
 +chu(88,44,'HỌ GỪNG',{a:'middle',b:1,c:'lucdam'})+chu(252,44,'HỌ THUỶ TIÊN',{a:'middle',b:1,c:'dodam'})
 +duong('M86,122 Q56,90 48,62 Q80,76 88,122 Q84,80 92,54 Q106,86 90,122 Q108,86 130,70 Q124,100 90,124',{f:'#9fd29f',c:'lucdam'})+duong('M58,132 q12,-12 30,-6 q20,-10 34,6 q4,14 -14,12 q-18,10 -30,2 q-20,2 -20,-14',{f:'#e8c48f',c:'#8b5a2b'})
 +duong('M252,120 L228,64 M252,120 L240,58 M252,120 L264,58 M252,120 L278,64',{c:'lucdam',w:6})+duong('M252,116 q-26,14 -20,32 q20,14 40,0 q6,-18 -20,-32',{f:'#f3e3c8',c:'#8b5a2b'})+duong('M242,150 q-4,-16 8,-30 M262,150 q4,-16 -8,-30',{c:'#8b5a2b',w:1})
 +hop(12,162,152,52,'Củ bò ngang, có đốt như củ gừng, thơm',{f:'luc',s:11.5})+hop(176,162,152,52,'Hành tròn, nhiều bẹ lớp như hành tây',{f:'do',s:11.5})
 +hop(12,220,152,52,'Địa liền, nga truật, gừng gió, ngải chúa',{f:'trang',s:11.5})+hop(176,220,152,52,'Ngải hùm, náng, loa kèn: có chất độc gây nôn',{f:'trang',s:11.5})
 +gc(292,'Hình chỉ giúp nghi ngờ, không đủ để ăn uống thử.'));
T.ten=svg(286,'Một loài nhiều tên, công dụng đổi theo tên',td('Cùng loài cây, đổi tên là đổi “phép”?')
 +hop(100,36,140,40,'Một loài: Kaempferia rotunda',{f:'luc',b:1,s:11.5})+mui(120,76,62,98)+mui(170,76,170,98)+mui(220,76,278,98)
 +hop(10,100,102,50,'Tên Thái: Mai-deed',{f:'vang',s:11.5})+hop(119,100,102,50,'Tên Thái: Kai Dam',{f:'vang',s:11.5})+hop(228,100,102,50,'Tên Thái: Thippa-nate',{f:'vang',s:11.5})
 +mui(61,150,61,166)+mui(170,150,170,166)+mui(279,150,279,166)+hop(10,168,102,50,'thuốc và tâm linh',{f:'xanh',s:11.5})+hop(119,168,102,50,'chỉ tâm linh',{f:'tim',s:11.5})+hop(228,168,102,50,'thuốc và tâm linh',{f:'xanh',s:11.5})
 +gc(238,'Theo Picheansoonthon và Koonterm, 2008.|Việt Nam: cây này có tên ngải máu, dùng như tam thất.'));
T.chuoi=svg(day(36,['Chụp cả cây, lá, hoa, củ cắt ngang, có thước đo','Ghi tên người bán gọi và lời hứa của họ','Tra tên đó ra tên khoa học, ít nhất hai sách','So từng nét: họ nào, lá, hoa, củ. Lệch một nét thì dừng','Hỏi người chuyên cây thuốc hoặc bảo tàng thực vật','Tra độc tính. Chưa chắc thì không ăn, không đắp']).h+30,'Sáu bước tra một cây ngải',td('Từ cái tên “ngải” tới cây thật')+day(36,['Chụp cả cây, lá, hoa, củ cắt ngang, có thước đo','Ghi tên người bán gọi và lời hứa của họ','Tra tên đó ra tên khoa học, ít nhất hai sách','So từng nét: họ nào, lá, hoa, củ. Lệch một nét thì dừng','Hỏi người chuyên cây thuốc hoặc bảo tàng thực vật','Tra độc tính. Chưa chắc thì không ăn, không đắp']).n);
return T};
