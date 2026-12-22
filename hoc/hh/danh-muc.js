/* Danh mục các môn huyền học Đông Tây Kim Cổ. Chỉ phiên danh mục sửa tệp này. Mỗi dòng: mã|tên|loại|một câu mô tả|bắt nguồn hoặc chịu ảnh hưởng từ (mã, cách nhau bằng dấu phẩy) */
(function(){
HH.vung={th:"Trung Hoa",ca:"Ấn Độ, Tây Tạng, Việt Nam và châu Á khác",pt:"Phương Tây",cd:"Cổ đại, Hồi giáo, châu Phi, châu Mỹ và hiện đại"};
HH.loai=[
["goc","Nền tư tưởng","Vũ trụ vận hành theo quy tắc nào? Các môn khác mượn quy tắc từ đây."],
["troi","Đọc trời và giờ sinh","Lúc tôi sinh ra, bầu trời hoặc lịch nói gì về tôi?"],
["gieo","Gieo ngẫu nhiên rồi giải nghĩa","Tung đồng xu, rút lá bài, gieo hạt: kết quả ngẫu nhiên trả lời câu hỏi của tôi thế nào?"],
["than","Đọc cơ thể","Khuôn mặt, bàn tay, dáng người có lộ ra tính cách và số phận không?"],
["dat","Đọc đất và không gian","Chỗ ở, mồ mả, hướng nhà có ảnh hưởng tới người không?"],
["ngay","Chọn ngày giờ","Làm việc này vào lúc nào thì tốt?"],
["diem","Đọc điềm và dấu hiệu","Chim bay, giấc mơ, vết nứt trên xương đang báo điều gì?"],
["chu","Đọc chữ và số","Tên gọi và con số có mang thông điệp ẩn không?"],
["linh","Tiếp xúc cõi vô hình","Có thể nói chuyện với thần linh, tổ tiên hoặc người đã mất không?"],
["phep","Tác động bằng nghi lễ, bùa chú","Có thể dùng nghi lễ, lời chú, vật phẩm để thay đổi sự việc không?"],
["tu","Tu luyện và chữa lành","Có thể luyện thân và tâm để có năng lực hoặc sức khoẻ khác thường không?"],
["moi","Cận khoa học và phong trào hiện đại","Người hiện đại nói lại những ý trên bằng ngôn ngữ khoa học ra sao?"]];
var D=`
thamduong|Âm dương, Ngũ hành|goc|Hai mặt đối đãi và năm “hành” dùng để xếp loại mọi sự vật, là ngữ pháp chung của huyền học Trung Hoa|
thcanchi|Can chi và lịch pháp|goc|Hệ 10 can và 12 chi ghép thành chu kỳ 60 để ghi ngày tháng, nền của tử vi, bát tự, trạch nhật|thamduong
thhadolacthu|Hà đồ, Lạc thư và Cửu cung|goc|Hai đồ hình số và lưới chín ô mà phong thuỷ, kỳ môn, thái ất dùng làm khung tính|thamduong
thdichly|Kinh Dịch và Dịch học|gieo|Bộ sách 64 quẻ, vừa để bói vừa thành triết lý về biến đổi|cdgiapcot,thamduong
thmaihoa|Mai hoa dịch số|gieo|Lấy quẻ từ con số, giờ giấc hoặc vật tình cờ gặp thay vì gieo cỏ thi|thdichly
thluchao|Lục hào (bói đồng xu, Hoả châu lâm)|gieo|Tung ba đồng xu lấy quẻ rồi gán can chi, lục thân cho từng hào|thdichly,thcanchi
thxamque|Xin xăm, xin keo (âm dương bôi)|gieo|Rút thẻ có thơ trong đền chùa, hoặc gieo hai miếng gỗ để hỏi thần|
thbattu|Bát tự, Tứ trụ (Tử Bình)|troi|Đổi năm, tháng, ngày, giờ sinh thành tám chữ can chi rồi luận sinh khắc|thcanchi,thamduong
thtuvi|Tử vi Đẩu số|troi|Lá số 12 cung an sao theo lịch âm và giờ sinh, rất phổ biến ở Việt Nam và Đài Loan|thcanchi,thamduong,thchiemtinh
ththatchinh|Thất chính Tứ dư|troi|Chiêm tinh dùng vị trí thật của mặt trời, mặt trăng, năm hành tinh và bốn điểm ẩn|cdhylap,cavedic,thchiemtinh
ththietban|Thiết bản thần số|troi|Tính giờ sinh ra mã số rồi tra câu đoán có sẵn trong sách|thbattu,thdichly
thhalac|Hà Lạc lý số|troi|Đổi bát tự thành quẻ Dịch qua số Hà đồ, Lạc thư|thbattu,thdichly,thhadolacthu
thcongiap|12 con giáp và hợp tuổi|troi|Gán tính cách và sự hợp khắc theo con vật của năm sinh|thcanchi
thchiemtinh|Chiêm tinh triều đình (28 tú, phân dã)|troi|Quan thiên văn đọc sao, nhật thực, sao chổi để đoán việc nước|
thkymon|Kỳ môn Độn giáp|troi|Bàn chín cung xoay theo thời gian, dùng chọn giờ, chọn hướng và mưu lược|thhadolacthu,thcanchi
thlucnham|Đại lục nhâm|troi|Bàn trời xoay trên bàn đất theo giờ hỏi để đoán từng sự việc|thcanchi
ththaiat|Thái Ất thần kinh|troi|Hệ tính vận nước, chiến tranh, thiên tai theo chu kỳ|thhadolacthu,thcanchi
thphongthuy|Phong thuỷ (Hình thế, Lý khí, Huyền không, Bát trạch)|dat|Chọn và sắp đặt nhà cửa, mồ mả theo địa hình, hướng và thời vận|thamduong,thhadolacthu
thtuongmat|Tướng mặt, tướng người, cốt tướng|than|Đoán tính cách, vận mệnh từ mặt, vóc dáng, xương cốt|thamduong
thtuongtay|Tướng tay Trung Hoa|than|Đọc hình bàn tay và đường chỉ tay theo ngũ hành, bát quái|thtuongmat
thnotruoi|Xem nốt ruồi|than|Gán điềm lành dữ cho vị trí nốt ruồi trên người|thtuongmat
thtrachnhat|Trạch nhật, Hoàng lịch, Thông thư|ngay|Chọn ngày cưới hỏi, xây nhà theo sao tốt xấu ghi trong lịch|thcanchi
thchiettu|Trắc tự, chiết tự|chu|Tách một chữ Hán người hỏi viết ra để đoán việc|
thtinhdanh|Tính danh học|chu|Đếm nét chữ trong tên để luận cát hung; dạng phổ biến ngày nay thành hình ở Nhật đầu thế kỷ 20|thamduong
thgiaimong|Giải mộng Chu Công|diem|Từ điển tra nghĩa điềm báo của giấc mơ|
thvongkhi|Vọng khí, xem mây gió|diem|Nhìn mây, hơi, gió để đoán quân sự và việc nước|thamduong
thsamvi|Sấm vĩ và lời tiên tri (Thôi bối đồ…)|diem|Văn bản tiên tri chính trị gán cho thánh hiền|
thbuachu|Phù chú, lôi pháp Đạo giáo|phep|Vẽ bùa, đọc chú và nghi lễ gọi thần tướng|
thmaoson|Mao Sơn thuật và đuổi tà|phep|Truyền thống Thượng Thanh ở núi Mao và hình ảnh dân gian về thầy bắt ma|thbuachu
thcodoc|Cổ độc (gu)|phep|Niềm tin về việc nuôi trùng độc để hại người, từng gây ra các vụ án vu cổ|
thngoaidan|Ngoại đan (luyện đan)|tu|Nung khoáng chất để chế thuốc trường sinh, nhiều người từng chết vì ngộ độc|thamduong
thnoidan|Nội đan|tu|Coi cơ thể là lò luyện, dùng hơi thở và ý niệm để “kết đan”|thngoaidan,thdichly
thkhicong|Khí công, đạo dẫn|tu|Bài tập thở và vận động gắn với khái niệm khí|thamduong
thphongtrung|Phòng trung thuật, dưỡng sinh|tu|Các chỉ dẫn cổ về đời sống vợ chồng, ăn uống để sống lâu|thamduong
thphuke|Phù kê, giáng bút|linh|Thần “viết” qua cây bút hoặc giỏ do người lên đồng cầm|
thdongky|Đồng ký, sa man phương Nam|linh|Người được thần nhập để trả lời và chữa bệnh|
cavedic|Chiêm tinh Ấn Độ (Jyotisha)|troi|Hệ chiêm tinh dùng hoàng đạo sao, 27 trạm mặt trăng và các đại vận|cdhylap
canadi|Lá cọ Nadi|troi|Niềm tin rằng cuộc đời từng người đã được viết sẵn trên lá cọ|cavedic
caprashna|Prashna và Muhurta|ngay|Lập lá số cho lúc hỏi việc và chọn thời điểm tốt|cavedic
cavastu|Vastu shastra|dat|Quy tắc Ấn Độ về bố trí đền và nhà theo phương hướng|
casamudrika|Samudrika, tướng tay Ấn Độ|than|Đọc dấu hiệu trên thân thể và bàn tay|
caswapna|Điềm và giấc mơ Ấn Độ|diem|Các sách điềm triệu như trong Brihat Samhita|
cayoga|Yoga, prana và siddhi|tu|Luyện thân, thở, thiền; văn bản cổ kể cả các quyền năng siêu thường|
cachakra|Chakra và kundalini|tu|Bản đồ các “luân xa” trong thân vi tế|cayoga,catantra
catantra|Tantra Ấn Độ|goc|Truyền thống nghi lễ và thiền coi thân thể là đường giải thoát|
camantra|Mantra, yantra, mandala|phep|Âm thanh, hình vẽ thiêng dùng trong nghi lễ|catantra
cavashi|Atharvaveda và bùa chú Ấn Độ|phep|Các bài chú chữa bệnh, cầu may, trừ tà rất sớm|
cakimcuong|Mật tông Tây Tạng (Kim cương thừa)|tu|Quán tưởng bổn tôn, sáu pháp Naropa, tử thư|catantra
cabon|Đạo Bon|goc|Truyền thống tôn giáo Tây Tạng cùng tồn tại với Phật giáo|
catsi|Chiêm tinh và bói toán Tây Tạng (Tsi, Mo)|gieo|Kết hợp lịch Trung Hoa với chiêm tinh Ấn Độ; bói bằng xúc xắc, tràng hạt|cavedic,thamduong,thcanchi
calenh|Thần dụ Tây Tạng (Nechung)|linh|Người đồng cốt nhập thần cho lời khuyên chính thức|cabon
cadaomau|Đạo Mẫu và hầu đồng|linh|Nghi lễ nhập đồng thờ Tam phủ, Tứ phủ của người Việt|
cagoihon|Gọi hồn, áp vong, ngoại cảm Việt Nam|linh|Nói chuyện với người đã mất và tìm mộ|
cabuangai|Bùa ngải, thư ếm Việt Nam|phep|Bùa giấy, ngải và các chuyện bỏ bùa|thbuachu
casamviet|Sấm Trạng Trình và sấm ký Việt|diem|Lời tiên tri gán cho Nguyễn Bỉnh Khiêm và các bậc khác|thsamvi
caphongthuyviet|Phong thuỷ và Tả Ao ở Việt Nam|dat|Truyền thuyết và sách địa lý gán cho Tả Ao|thphongthuy
cathoitiet|Bói dân gian Việt (chân gà, bói Kiều, xem giò)|gieo|Xem chân gà, mở Truyện Kiều ngẫu nhiên, hỏi que|
cadaoviet|Cao Đài, cơ bút|linh|Tôn giáo Việt Nam hình thành từ các buổi cầu cơ thập niên 1920|thphuke,ptthonglinh
cadongnama|Bùa Thái, Sak Yant, Kuman Thong|phep|Hình xăm phép, bùa đeo và tượng nuôi linh ở Thái Lan, Campuchia|
cabomoh|Bomoh, dukun, primbon (Mã Lai, Java)|phep|Thầy pháp và sách tính ngày Java|
cababaylan|Babaylan Philippines|linh|Người trung gian với thần linh thời trước thuộc địa|
caonmyodo|Onmyōdō (Âm dương đạo Nhật)|ngay|Cơ quan bói toán, lịch và trừ tà của triều đình Nhật|thamduong,thcanchi
cashugendo|Shugendō, kuji-in|tu|Tu khổ hạnh trên núi và kết ấn chín chữ|cakimcuong
caomikuji|Omikuji, Kokkuri-san|gieo|Rút thẻ ở đền và trò gọi hồn bằng đồng xu|thxamque,ptouija
camau|Nhóm máu và tính cách|moi|Niềm tin phổ biến ở Nhật, Hàn rằng nhóm máu quyết định tính cách|
camudang|Mudang, Muism (Triều Tiên)|linh|Sa man Triều Tiên và nghi lễ gut|
casaju|Saju, Tojeong bigyeol|troi|Bát tự kiểu Hàn và sách đoán vận năm|thbattu
casaman|Sa man Siberia, Mông Cổ|linh|Người xuất hồn hoặc nhập hồn để chữa bệnh, tìm vật|
ptchiemtinh|Chiêm tinh phương Tây|troi|Bản đồ sao lúc sinh với 12 cung, nhà và góc chiếu|cdhylap,cdhoichiemtinh
pttarot|Tarot|gieo|Bộ bài trò chơi thế kỷ 15 ở Ý, tới thế kỷ 18 mới dùng để bói|ptkabbalahhuyen
ptlenormand|Lenormand và bói bài thường|gieo|Bói bằng bài 36 lá hoặc bài tây|pttarot
ptrune|Rune|gieo|Chữ cổ Bắc Âu; cách bói rune ngày nay phần lớn là sáng tạo thế kỷ 20|
ptogham|Ogham và Druid|gieo|Chữ khắc cổ Ireland và phong trào Druid mới|
ptgeomancy|Địa bốc phương Tây (Geomancy)|gieo|Chấm điểm ngẫu nhiên thành 16 hình rồi luận|cdraml
ptsortes|Bói sách (Bibliomancy, Sortes)|gieo|Mở ngẫu nhiên Kinh Thánh hoặc Virgil để tìm lời đáp|
ptcafe|Bói bã trà, bã cà phê|diem|Nhìn hình cặn trong cốc|
ptcaucoi|Quả cầu pha lê, scrying|diem|Nhìn vào gương, nước, pha lê đến khi thấy hình|
pttay|Xem chỉ tay phương Tây|than|Đọc đường tay và gò bàn tay|cdhylap
pttuong|Nhân tướng học phương Tây|than|Suy tính cách từ khuôn mặt, từ sách gán cho Aristotle tới Lavater|cdhylap
ptnao|Não tướng học (Phrenology)|than|Sờ hộp sọ để đoán tính cách, đã bị bác bỏ|pttuong
ptchu|Bút tướng học (Graphology)|than|Đoán tính cách qua nét chữ viết tay|
ptthanso|Thần số học (Numerology)|chu|Đổi tên và ngày sinh thành số rồi gán nghĩa|cdpythagoras,cdgematria
ptkabbalah|Kabbalah Do Thái|goc|Truyền thống thần bí Do Thái với mười sefirot|cdgematria
ptkabbalahhuyen|Qabalah Ki-tô giáo và huyền bí|goc|Bản mượn Kabbalah của giới huyền bí châu Âu|ptkabbalah,cdhermes
ptgiakim|Giả kim thuật châu Âu|tu|Tìm đá triết gia, biến kim loại; góp phần vào hoá học|cdhoigiakim,cdhermes
ptphepcodien|Phép thuật nghi lễ, grimoire|phep|Sách phép gọi thiên thần và quỷ như Clavicula Salomonis|cdphapai
ptthienthan|Phép Enochian của John Dee|linh|Ngôn ngữ “thiên thần” ghi từ các buổi nhìn pha lê thế kỷ 16|ptcaucoi
ptphuthuy|Phù thuỷ và các vụ săn phù thuỷ|phep|Niềm tin về phù thuỷ và hàng chục nghìn án tử ở châu Âu cận đại|
ptwicca|Wicca và ngoại giáo mới|goc|Tôn giáo phù thuỷ hiện đại, công khai từ thập niên 1950 ở Anh|ptgoldendawn
ptrosi|Hồng Hoa Thập Tự và Hội Tam Điểm|goc|Các hội kín và biểu tượng bí truyền|cdhermes
ptgoldendawn|Golden Dawn|goc|Hội cuối thế kỷ 19 ghép tarot, Kabbalah, chiêm tinh thành một hệ|ptkabbalahhuyen,pttarot,ptrosi
ptthelema|Thelema và Aleister Crowley|goc|Tôn giáo và phép thuật do Crowley lập đầu thế kỷ 20|ptgoldendawn
ptsatan|Satan giáo hiện đại|goc|Từ LaVey 1966 tới các nhóm vô thần dùng biểu tượng|
ptthonglinh|Thông linh học, cầu hồn|linh|Phong trào nói chuyện với người chết, bùng lên năm 1848|ptmesmer
ptouija|Bảng cầu cơ Ouija|linh|Bảng chữ cái và con trỏ tự chạy, bán như trò chơi từ 1890|ptthonglinh
ptthongthien|Thông Thiên học và Nhân trí học|goc|Blavatsky, Steiner: gộp Đông Tây thành một học thuyết|cachakra,ptthonglinh
ptmesmer|Từ tính động vật (Mesmer)|tu|“Dòng từ” chữa bệnh, bị kiểm nghiệm năm 1784; tiền thân của thôi miên|
ptdowsing|Dò mạch nước, con lắc|diem|Dùng que chữ Y hoặc con lắc tìm nước và vật ẩn|
pttuma|Trừ tà Ki-tô giáo|phep|Nghi lễ đuổi quỷ|
ptnostradamus|Nostradamus và lời tiên tri|diem|Các khổ thơ mơ hồ được ghép với sự kiện về sau|
ptthiensu|Thần học huyền nhiệm Ki-tô|tu|Kinh nghiệm hợp nhất với Chúa qua cầu nguyện|
cdluongha|Bói toán Lưỡng Hà|diem|Các bộ điềm báo trên đất sét, xem gan cừu và sao trời|
cdaicap|Phép thuật và giải mộng Ai Cập (heka)|phep|Heka, bùa hộ mệnh, Tử thư và lời sấm|
cdhylap|Chiêm tinh Hy Lạp cổ|troi|Nơi lá số cá nhân có cung mọc thành hình|cdluongha,cdaicap
cddelphi|Sấm truyền Delphi|linh|Nữ tư tế Pythia nói lời thần Apollo|
cdlama|Bói chim, bói gan La Mã và Etrusca|diem|Quan augur và haruspex đọc ý thần trước việc nước|cdluongha
cdmong|Giải mộng cổ đại (Artemidorus)|diem|Sách phân loại giấc mơ thế kỷ 2|
cdpythagoras|Số học huyền bí Pythagoras|chu|Coi con số là bản chất của vạn vật|
cdgematria|Gematria, isopsephy|chu|Cộng giá trị số của chữ cái để tìm liên hệ giữa các từ|
cdhermes|Hermes học (Hermetica)|goc|Các văn bản gán cho Hermes Trismegistus|cdaicap
cdphapai|Bùa chú Hy–La (PGM, defixiones)|phep|Giấy cói phép thuật và bảng chì nguyền rủa|cdaicap
cdngodao|Ngộ đạo và Tân Plato, theurgy|goc|Tri thức cứu rỗi và nghi lễ kéo thần xuống|cdhermes
cdhuyennghi|Các huyền nghi Hy Lạp (Eleusis, Orpheus)|goc|Nghi lễ nhập môn bí mật hứa hẹn số phận tốt sau khi chết|
cdgiapcot|Bói xương (giáp cốt) và bói vai cừu|diem|Hơ nóng xương, mai rùa rồi đọc vết nứt|
cdhoichiemtinh|Chiêm tinh Hồi giáo|troi|Các học giả như Abu Ma'shar giữ và mở rộng chiêm tinh Hy Lạp|cdhylap,cavedic
cdraml|Ilm al-raml (bói cát Ả Rập)|gieo|Chấm cát tạo 16 hình; gốc của địa bốc châu Âu và châu Phi|
cdhuruf|Khoa học chữ cái (ilm al-huruf), bùa Hồi giáo|chu|Giá trị số của chữ Ả Rập và ô vuông thần kỳ|cdgematria
cdhoigiakim|Giả kim thuật Hồi giáo (Jabir)|tu|Kho sách gán cho Jabir ibn Hayyan|cdhermes
cdjinn|Jinn, ruqyah, mắt ác|phep|Niềm tin về jinn, ánh mắt ác và cách chữa bằng đọc kinh|
cdsufi|Sufi và tu luyện Hồi giáo|tu|Con đường thần bí Hồi giáo|
cdifa|Ifá (Yoruba)|gieo|Hệ bói 256 odu bằng hạt cọ hoặc chuỗi|cdraml
cdvodou|Vodou, Santería, Candomblé, Hoodoo|linh|Các truyền thống gốc Phi ở châu Mỹ|cdifa
cdphi|Bói xương Sangoma và phép thuật châu Phi|gieo|Ném bộ xương, vỏ sò rồi đọc vị trí|
cdmaya|Lịch bói Maya, Aztec (tzolkin, tonalpohualli)|troi|Lịch 260 ngày gán tính chất cho từng ngày|
cdinca|Bói toán Andes, coca|gieo|Đọc lá coca, lễ vật cho núi và đất|
cdbacmy|Truyền thống thị kiến bản địa Bắc Mỹ|linh|Tìm thị kiến, túi thuốc, lều xông hơi|
cdcayda|Ayahuasca và cây thiêng|tu|Dùng cây gây ảo giác trong nghi lễ chữa bệnh|
cduc|Pháp sư thổ dân châu Đại Dương|phep|Tohunga, kahuna, phép thuật Melanesia|
cdbatu|Chiêm tinh và phép thuật Ba Tư, Zoroaster|goc|Các magi, nguồn gốc của chữ “magic”|
cdnewage|New Age, pha lê, thiên thần|moi|Phong trào gộp nhiều nguồn từ thập niên 1970|ptthongthien
cdluathapdan|Luật hấp dẫn, manifest|moi|Niềm tin rằng ý nghĩ kéo sự việc tới, gốc từ New Thought|ptmesmer
cdreiki|Reiki và chữa lành năng lượng|tu|Đặt tay truyền “năng lượng”, xuất hiện ở Nhật thập niên 1920|thkhicong
cdhumandesign|Human Design, Gene Keys|moi|Ghép chiêm tinh, Kinh Dịch, chakra và Kabbalah, từ năm 1987|ptchiemtinh,thdichly,cachakra,ptkabbalahhuyen
cdenneagram|Enneagram|moi|Chín kiểu người quanh một hình sao chín cánh|
cdhaoquang|Hào quang, ảnh Kirlian|moi|Niềm tin về trường sáng quanh người|ptthongthien
cdngoaicam|Ngoại cảm và cận tâm lý (ESP, PK)|moi|Nỗ lực đo thần giao cách cảm, tiên tri bằng thí nghiệm|ptthonglinh
cdluanhoi|Tiền kiếp, hồi quy, cận tử|moi|Hồi tưởng tiền kiếp, trải nghiệm cận tử và xuất hồn|
cdnhipsinhhoc|Nhịp sinh học (biorhythm)|moi|Ba chu kỳ 23, 28, 33 ngày tính từ ngày sinh|
cdufo|Channeling, UFO và phi hành gia cổ|moi|Nhận thông điệp từ thực thể ngoài trái đất|ptthonglinh
cdakashic|Akashic, starseed, chiều thứ năm|moi|Khái niệm mới lan trên mạng|ptthongthien
nmbangchung|Nhập môn: đọc huyền học bằng bằng chứng|goc|Vì sao thấy đúng chưa phải là đúng, và cách kiểm một lời đoán|
`;
var M={};D.trim().split('\n').forEach(function(l){var p=l.split('|');M[p[0]]={k:p[0],t:p[1],l:p[2],mo:p[3],tu:p[4]?p[4].split(','):[]}});
HH.dm=M;
})();
