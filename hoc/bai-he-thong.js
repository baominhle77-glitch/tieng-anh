/* Mảng 1: Tư duy hệ thống. Nhãn: BC = bằng chứng, GT = giả thuyết, PD = phỏng đoán */
window.BAI=(window.BAI||[]).concat([
{id:"ht1",m:"ht",t:"Hệ thống là gì?",tom:"Một hệ thống gồm ba thứ: các phần, cách chúng nối với nhau, và điều mà cả khối thực sự làm ra.",
y:[["BC","Donella Meadows định nghĩa hệ thống là một tập hợp các phần tử được nối với nhau theo một cách có tổ chức, để cùng tạo ra một điều gì đó. Theo bà, hệ thống nào cũng có ba thành phần: phần tử, mối liên kết giữa chúng, và chức năng hay mục đích.",["meadows2008"]],
["GT","Meadows lập luận rằng phần tử là thứ dễ thấy nhất nhưng thường ít quyết định nhất: thay hết cầu thủ, đội bóng vẫn là đội bóng; nhưng đổi luật chơi hay đổi mục tiêu thì cả hệ thống đổi khác. Đây là nhận định của tác giả, chưa phải kết quả đo lường.",["meadows2008"]],
["GT","Cũng theo Meadows, muốn biết mục đích thật của một hệ thống thì nhìn vào hành vi của nó, không nhìn vào lời tuyên bố.",["meadows2008"]]],
vd:"Một trường học: phần tử là thầy, trò, phòng học; liên kết là thời khoá biểu, điểm số, quy chế; còn mục đích thật, nhìn từ cách mọi người hành xử, có thể là “thi đỗ” chứ không phải “ham học”.",lq:["ht2","ht3","ht8"]},

{id:"ht2",m:"ht",t:"Kho và dòng: vì sao mọi thứ thay đổi chậm",tom:"Thứ tích luỹ lại (kho) chỉ đổi khi có dòng chảy vào hay ra, nên luôn có độ trễ.",
y:[["BC","Kho (stock) là lượng tích luỹ đếm được tại một thời điểm, như nước trong bồn, tiền trong tài khoản. Dòng (flow) là tốc độ làm kho tăng hoặc giảm theo thời gian, như vòi chảy vào, lỗ thoát ra.",["meadows2008","sterman2000"]],
["BC","Kho chỉ thay đổi thông qua dòng. Vì vậy kho tạo ra quán tính: dù đã khoá bớt vòi, nếu nước chảy vào vẫn nhiều hơn chảy ra thì bồn vẫn tiếp tục đầy thêm; và dù khoá hẳn vòi, bồn cũng cần thời gian mới cạn.",["meadows2008","sterman2000"]],
["BC","Thí nghiệm với sinh viên đại học cho thấy nhiều người đoán sai lượng tích luỹ khi chỉ được xem đồ thị dòng vào và dòng ra; nhóm tác giả gọi đây là lỗi kho–dòng (stock-flow failure).",["cronin2009"]]],
vd:"Cân nặng là kho; ăn vào và tiêu hao là hai dòng. Ăn ít đi một bữa không làm cân giảm ngay, vì kho chỉ giảm khi dòng ra lớn hơn dòng vào trong một thời gian.",lq:["ht3","ht5"]},

{id:"ht3",m:"ht",t:"Vòng phản hồi cân bằng",tom:"Vòng cân bằng luôn kéo mọi thứ về một mục tiêu, như cái máy điều hoà giữ nhiệt độ phòng.",
y:[["BC","Vòng phản hồi cân bằng (còn gọi là phản hồi âm) so sánh trạng thái hiện tại với mục tiêu rồi tác động để thu hẹp khoảng cách. Ví dụ kinh điển là bộ điều nhiệt: phòng lạnh hơn mức đặt thì bật sưởi, đủ ấm thì tắt.",["meadows2008","sterman2000"]],
["BC","Khi thông tin hoặc tác động đến chậm (có độ trễ), vòng cân bằng thường làm hệ thống dao động: vượt quá mục tiêu rồi lại hụt xuống.",["sterman2000","meadows2008"]]],
vd:"Chỉnh vòi sen nóng lạnh: nước đổi nhiệt chậm nên ta vặn quá tay, bị bỏng, lại vặn quá về phía lạnh. Cách tốt hơn là vặn ít rồi chờ.",lq:["ht4","ht5"]},

{id:"ht4",m:"ht",t:"Vòng phản hồi tăng cường",tom:"Vòng tăng cường làm điều đang xảy ra càng xảy ra mạnh hơn: lãi mẹ đẻ lãi con, hoặc tin đồn lan nhanh.",
y:[["BC","Vòng phản hồi tăng cường (còn gọi là phản hồi dương) khuếch đại thay đổi: kho càng lớn thì dòng vào càng lớn, làm kho lớn hơn nữa. Nó tạo ra tăng trưởng theo cấp số nhân, hoặc sụp đổ theo cấp số nhân nếu chạy theo chiều ngược lại.",["meadows2008","sterman2000"]],
["BC","Với tăng trưởng đều theo tỷ lệ phần trăm, thời gian để gấp đôi xấp xỉ bằng 70 chia cho tỷ lệ tăng (%). Ví dụ tăng 7% mỗi năm thì khoảng 10 năm gấp đôi.",["meadows2008"]],
["BC","Trong thế giới vật chất, không vòng tăng cường nào chạy mãi; sớm muộn nó gặp giới hạn và một vòng cân bằng nào đó sẽ trở nên mạnh hơn.",["meadows2008"]]],
vd:"Một kênh mạng có nhiều người xem thì được đề xuất nhiều hơn, nên càng nhiều người xem. Chiều ngược lại cũng đúng: ít người xem thì ít được đề xuất.",lq:["ht3","ht12"]},

{id:"ht5",m:"ht",t:"Độ trễ và trò chơi bia",tom:"Khi hậu quả đến chậm, người giỏi cũng ra quyết định sai và làm cả chuỗi dao động mạnh.",
y:[["BC","Trong “trò chơi bia” (Beer Game), người chơi lần lượt đóng vai bán lẻ, bán sỉ, nhà phân phối, nhà máy. Nhu cầu của khách chỉ tăng một lần (từ 4 lên 8 thùng mỗi tuần) rồi giữ nguyên, nhưng đơn hàng và tồn kho trong chuỗi dao động rất lớn.",["sterman1989"]],
["BC","Sterman phân tích rằng người chơi bỏ qua lượng hàng đã đặt nhưng chưa về (hàng “đang trên đường”), nên đặt thêm quá nhiều; ông gọi đó là nhận thức sai về phản hồi.",["sterman1989"]],
["GT","Sterman cho rằng nhiều chu kỳ thừa thiếu trong kinh tế (hàng hoá, nhà đất, nhân lực) có cùng cấu trúc: kho, độ trễ và vòng cân bằng phản ứng quá tay.",["sterman2000"]]],
vd:"Giá một loại nông sản lên cao, nhiều người cùng trồng; vài tháng sau thu hoạch rộ thì thừa, giá rớt, người ta bỏ trồng, rồi lại thiếu.",lq:["ht2","ht3"]},

{id:"ht6",m:"ht",t:"Tính trồi: toàn thể có thứ mà từng phần không có",tom:"Đàn kiến khôn ngoan dù từng con kiến rất đơn giản; đó là tính trồi.",
y:[["BC","Trong triết học, “tính trồi” (emergence) chỉ những thực thể hay thuộc tính sinh ra từ các thành phần cơ bản hơn nhưng lại mới mẻ, không quy giản hẳn về các thành phần ấy.",["sep_emergence"]],
["BC","Giới học thuật phân biệt hai loại: trồi “yếu” là cái mới mà về nguyên tắc vẫn giải thích được từ các phần (chỉ là khó đoán trước); trồi “mạnh” là cái không thể suy ra từ các phần. Trồi mạnh có thật hay không vẫn đang tranh luận.",["sep_emergence"]],
["BC","Đàn kiến, hệ miễn dịch hay bộ não là ví dụ: mỗi cá thể làm theo quy tắc cục bộ đơn giản, không có chỉ huy trung tâm, nhưng cả đàn có hành vi phức tạp và thích nghi.",["mitchell2009"]]],
vd:"Tắc đường giờ cao điểm: không ai muốn tắc, không ai ra lệnh tắc, nhưng mỗi người chen một chút thì cả con đường đứng yên.",lq:["ht1"]},

{id:"ht7",m:"ht",t:"Hậu quả ngoài ý muốn",tom:"Hành động có ý tốt vẫn có thể gây kết quả ngược, vì hệ thống phản ứng theo cách ta không lường.",
y:[["BC","Năm 1936, nhà xã hội học Robert Merton phân tích “hậu quả không lường trước của hành động có mục đích”. Ông nêu các nguyên nhân: thiếu hiểu biết, sai lầm khi phân tích, lợi ích trước mắt lấn át (chỉ nghĩ cái lợi ngay bây giờ), giá trị cốt lõi khiến ta không nhìn xa, và lời dự báo tự làm mình sai.",["merton1936"]],
["GT","Jay Forrester (1971) cho rằng hệ thống xã hội có hành vi “trái trực giác”: chính sách nhắm vào triệu chứng dễ thấy thường thất bại hoặc phản tác dụng, vì nguyên nhân thật nằm trong cấu trúc phản hồi.",["forrester1971"]]],
vd:"Thưởng tiền cho mỗi con chuột bắt được, người ta có thể đi nuôi chuột để lấy thưởng. (Ví dụ minh hoạ cho cơ chế, không phải dữ kiện có nguồn.)",lq:["ht10","ht14"]},

{id:"ht8",m:"ht",t:"Điểm đòn bẩy: chỗ nào can thiệp thì hiệu quả",tom:"Meadows xếp 12 chỗ can thiệp vào hệ thống, từ yếu nhất (chỉnh con số) đến mạnh nhất (đổi cách nghĩ).",
y:[["BC","Trong bài viết năm 1999, Meadows liệt kê 12 điểm can thiệp, xếp từ yếu đến mạnh: (12) hằng số và con số; (11) độ lớn của vùng đệm; (10) cấu trúc kho và dòng vật chất; (9) độ dài độ trễ; (8) sức mạnh vòng cân bằng; (7) độ khuếch đại vòng tăng cường; (6) cấu trúc dòng thông tin (ai biết gì); (5) luật lệ; (4) khả năng tự tổ chức, tự thay đổi cấu trúc; (3) mục tiêu của hệ thống; (2) mô thức tư duy sinh ra hệ thống; (1) khả năng vượt lên mọi mô thức.",["meadows1999"]],
["GT","Thứ tự này là đánh giá của Meadows dựa trên kinh nghiệm làm mô hình, chưa được kiểm chứng bằng đo lường.",["meadows1999"]],
["GT","Meadows cũng nhận xét rằng người ta thường tìm ra đúng điểm đòn bẩy nhưng lại đẩy nó theo hướng sai.",["meadows1999"]]],
vd:"Muốn nhà gọn gàng: tăng tiền phạt người bừa bộn là chỉnh con số (yếu); thêm kệ đúng chỗ là đổi cấu trúc; cả nhà cùng đổi mục tiêu từ “nhà đẹp để khoe” sang “nhà dễ sống” là đổi mục tiêu (mạnh).",lq:["ht1","ht14"]},

{id:"ht9",m:"ht",t:"Bi kịch mảnh đất chung, và lời giải của Ostrom",tom:"Tài nguyên dùng chung dễ bị khai thác cạn, nhưng nhiều cộng đồng đã tự quản lý thành công.",
y:[["BC","Garrett Hardin (1968) lập luận: khi một đồng cỏ mở cho tất cả, mỗi người thêm một con bò thì hưởng trọn phần lợi, còn phần thiệt hại bị chia cho mọi người; ai cũng tính như vậy nên đồng cỏ bị phá.",["hardin1968"]],
["BC","Elinor Ostrom nghiên cứu thực địa nhiều nơi (đồng cỏ, rừng núi, thuỷ lợi, nước ngầm) và thấy nhiều cộng đồng tự quản tài nguyên chung bền vững trong thời gian dài, không cần tư nhân hoá hay nhà nước quản thay.",["ostrom1990"]],
["BC","Ostrom rút ra 8 nguyên tắc thiết kế: ranh giới rõ ràng; luật hợp với điều kiện địa phương; người dùng được tham gia làm luật; có giám sát; chế tài tăng dần; có cách giải quyết tranh chấp rẻ và nhanh; quyền tự tổ chức được bên ngoài công nhận; tổ chức nhiều tầng lồng nhau khi hệ thống lớn.",["ostrom1990"]],
["BC","Ostrom nhận giải Nobel Kinh tế năm 2009 cho phân tích về quản trị kinh tế, đặc biệt là tài sản chung.",["nobel_ostrom"]]],
vd:"Tủ lạnh chung ở văn phòng: không ai dọn thì bốc mùi. Một bảng phân công, luật ghi tên đồ, và người giám sát xoay vòng chính là áp dụng vài nguyên tắc của Ostrom.",lq:["ht14","xh8"]},

{id:"ht10",m:"ht",t:"Định luật Goodhart: khi con số thành mục tiêu",tom:"Đo một thứ rồi lấy con số đó làm chỉ tiêu, người ta sẽ chạy theo con số chứ không theo điều nó đại diện.",
y:[["BC","Nhà kinh tế Charles Goodhart (1975), khi bàn về chính sách tiền tệ ở Anh, nhận xét rằng một quy luật thống kê quan sát được sẽ có xu hướng sụp đổ khi người ta gây sức ép lên nó để điều khiển.",["goodhart1975"]],
["BC","Trong bài năm 1997, nhà nhân học Marilyn Strathern viết lại định luật Goodhart thành câu được trích nhiều: khi một thước đo trở thành mục tiêu, nó không còn là thước đo tốt.",["strathern1997"]]],
vd:"Chỉ tiêu “số bài đăng mỗi tuần” dễ dẫn tới nhiều bài nhưng chất lượng thấp. Thường nên theo dõi vài con số cùng lúc và hỏi thẳng mục đích thật.",lq:["ht7","ht14"]},

{id:"ht11",m:"ht",t:"Mô hình nào cũng sai, nhưng có cái hữu ích",tom:"Mọi cách ta hình dung thế giới đều là bản đơn giản hoá; điều cần biết là nó sai ở chỗ nào.",
y:[["BC","Nhà thống kê George Box (1976) viết rằng vì mọi mô hình đều sai, nhà khoa học không thể có mô hình “đúng” bằng cách làm nó phức tạp thêm mãi; điều cần là cảnh giác với chỗ sai quan trọng.",["box1976"]],
["GT","Meadows nhấn mạnh mọi điều ta nghĩ mình biết về thế giới đều là mô hình trong đầu; mô hình có thể giống thực tế nhiều nhưng không bao giờ trùng khít, nên hệ thống luôn có thể làm ta bất ngờ.",["meadows2008"]]],
vd:"Bản đồ trên điện thoại giúp đi đường rất tốt, nhưng nó không biết con hẻm hôm nay đang đào. Dùng bản đồ, nhưng vẫn nhìn đường.",lq:["tr6","ht1"]},

{id:"ht12",m:"ht",t:"Phụ thuộc lối mòn: chuyện nhỏ lúc đầu khoá chặt về sau",tom:"Khi càng nhiều người dùng thì càng có lợi, may rủi lúc đầu có thể quyết định người thắng mãi mãi.",
y:[["BC","Brian Arthur (1989) chứng minh bằng mô hình: khi công nghệ có lợi suất tăng dần (càng nhiều người dùng càng tốt), các sự kiện nhỏ ngẫu nhiên lúc đầu có thể khoá cả thị trường vào một lựa chọn, và lựa chọn đó không nhất thiết là tốt nhất.",["arthur1989"]],
["GT","Bàn phím QWERTY hay được kể làm ví dụ cho việc bị khoá vào công nghệ kém hơn. Nhưng Liebowitz và Margolis (1990) xem lại bằng chứng và cho rằng việc QWERTY kém hơn bàn phím Dvorak chưa hề được chứng minh rõ. Vì vậy ví dụ này còn tranh cãi.",["liebowitz1990"]]],
vd:"Một nhóm bạn đã quen dùng một ứng dụng chat thì rất khó chuyển sang ứng dụng khác, dù ứng dụng mới tốt hơn, vì ai cũng chờ người khác chuyển trước.",lq:["ht4"]},

{id:"ht13",m:"ht",t:"Điểm bùng phát và dấu hiệu báo trước",tom:"Nhiều hệ thống đổi trạng thái đột ngột khi vượt một ngưỡng; trước đó đôi khi có dấu hiệu.",
y:[["BC","Hệ sinh thái, thị trường tài chính, khí hậu đều có thể chuyển từ trạng thái này sang trạng thái khác rất đột ngột khi vượt qua một ngưỡng (gọi là chuyển pha tới hạn).",["scheffer2009"]],
["BC","Scheffer và cộng sự (2009) tổng hợp các dấu hiệu cảnh báo sớm: hệ thống hồi phục chậm dần sau cú sốc nhỏ, dao động lớn dần, và trạng thái hôm nay ngày càng giống hôm qua.",["scheffer2009"]],
["BC","Các tác giả cũng lưu ý rằng dự đoán điểm tới hạn trước khi nó xảy ra là cực kỳ khó trong thực tế.",["scheffer2009"]]],
vd:"Một người kiệt sức lâu ngày thường hồi phục ngày càng chậm sau mỗi lần căng thẳng nhỏ. (Ví dụ minh hoạ cho ý “hồi phục chậm dần”, chưa phải kết luận y khoa.)",lq:["ht3","ht4"]},

{id:"ht14",m:"ht",t:"Các cái bẫy hệ thống thường gặp",tom:"Có những cấu trúc lặp đi lặp lại ở gia đình, công ty, xã hội; nhận ra chúng giúp tránh sa lầy.",
y:[["BC","Meadows mô tả 8 “bẫy hệ thống”: chính sách bị kháng cự (mỗi bên kéo về mục tiêu riêng); bi kịch tài sản chung; trượt dần xuống chuẩn thấp (lấy kết quả tệ gần đây làm chuẩn mới); leo thang (hai bên đua nhau); kẻ thắng càng thắng; chuyển gánh nặng cho người can thiệp (lệ thuộc vào giải pháp bên ngoài); lách luật; và theo đuổi sai mục tiêu.",["meadows2008"]],
["BC","Peter Senge (1990) cũng mô tả các khuôn mẫu tương tự, ví dụ “giải pháp phản tác dụng”, “chuyển gánh nặng”, “giới hạn tăng trưởng”.",["senge1990"]],
["GT","Các khuôn mẫu này là công cụ để nhận diện và trao đổi, chưa phải quy luật đã được kiểm chứng định lượng.",["meadows2008","senge1990"]]],
vd:"Uống cà phê để chống buồn ngủ mà không ngủ đủ là “chuyển gánh nặng”: triệu chứng đỡ, nguyên nhân nặng thêm, và ngày càng cần nhiều cà phê hơn.",lq:["ht7","ht8","ht9","ht10"]}
]);
