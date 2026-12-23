/* node hoc/tam-linh/chia.js <thư mục danh-muc>: chia các tệp gom (a-*.txt, b-*.txt…) vào NN.txt. Chỉ đọc tệp gốc. Mục trong <thư mục>/loai.txt (tệp | tên | lý do) không đưa lên. */
const fs=require('fs'),path=require('path'),src=process.argv[2];
/* [chữ đầu tệp hoặc *, mẫu tên ## , NN] — dòng đầu tiên khớp thì dùng; ### dùng bảng ANH3 trước */
const ANH3=[];
const ANH=[
['a',/^Thần số học/,'22'],['a',/^Mệnh lý/,'01'],['a',/^Chiêm tinh/,'02'],['a',/^Phong thu/,'05'],['a',/^Xem tướng/,'06'],['a',/^Bói bài/,'04'],['a',/^Giải mộng/,'07'],['a',/bói|sấm/i,'03'],
['b',/^(Lên đồng|Then|Gọi hồn|Shaman|Nhập hồn|Thuyết thông linh|Kênh dẫn|Trừ tà)/,'09'],['b',/^Giả kim/,'10'],['b',/^(Thiền|Yoga|Khí công|Nội đan|Thủ ấn|Thần chú|Mạn-đà-la|Kundalini)/,'11'],['b',/^Chữa/,'12'],['b',/^Tantra/,'19'],['b',/^Hiện tượng và trạng thái/,'23'],['b',/thuật|Bùa|bùa|phép|Wicca|Brujer/,'08'],
['c',/dân tộc|^Then|^Mo |người (Tày|Thái|Mường|Chăm|Khmer|H|M|D|Ê|Ba|Gia|X|C)|Tây Nguyên|nhóm ngôn ngữ/,'14'],['c',/./,'13'],
['g',/^(Tử vi|Can chi|Kỳ môn)/,'01'],['g',/^Kinh Dịch/,'03'],['g',/^Phong thu/,'05'],['g',/^(Nhị thập|Chiêm tinh)/,'02'],
['h',/^(Tarot|Chữ rune)/,'04'],['h',/^(Chiêm tinh|Human Design)/,'02'],['h',/^Bói ngày sinh/,'03'],['h',/^Bói bệnh/,'09'],
['i',/^Then/,'09'],['i',/^(Phương thuật|Bùa|Vật hộ mệnh)/,'08'],['i',/chữa/i,'12'],['i',/^(Điều tức|Tư thế|Kinh mạch)/,'11'],
['j',/./,'13'],['k',/./,'14'],['l',/./,'13'],
['s',/^(Tử vi|Bát tự|Sao hạn|Xem ngày)/,'01'],['s',/^Phong thu/,'05'],['s',/^Lịch Pawukon/,'03'],['s',/trải bài/,'04'],['s',/chiêm tinh|Lal Kitab|Human/i,'02'],
['t',/^(Cây Sự|Trạng thái tâm hồn Sufi)/,'19'],['t',/^(Bậc của|Thực thể|Bảy tia|Văn bản Hermes|Sách huyền)/,'10'],['t',/^(Các thân vi|Luân xa|Pháp môn Vô Vi|Lạc mạch)/,'11'],['t',/^(Các hệ Reiki|Thuật thở)/,'12'],['t',/^Bùa/,'08'],['t',/^(Thang bậc|Ba-la|Mười tám|Công đồng|Bảng thiên|Thần học)/,'18'],
['u',/^Then/,'09'],['u',/^(Tín ngưỡng các dân tộc|Hệ chức sắc và nghi lễ của người Chăm|Thầy pháp và người hành lễ Khmer)/,'14'],['u',/./,'13'],
['v',/^(Pháp khí Wicca|Lời nguyền)/,'08'],['v',/^(Múa thiêng|Đồ lễ|Kinh)/,'26'],['v',/^(Các bardo|Các phần hồn|Ba cõi|Thiên đường|Địa ngục|Bảy tầng)/,'25'],['v',/^Mê tín/,'07'],['v',/^(Tôn giáo|Thần thoại|Danh mục|Đạo Bon)/,'24'],
['w',/^(Đề mục|Tâm lý học tôn|Thuật ngữ tâm linh)/,'21'],['w',/^Thuật ngữ huyền/,'10'],['w',/^Cận tâm/,'23'],['w',/^Danh sách giả/,'20'],['w',/^Liệu pháp/,'12'],['w',/^Quỷ/,'25'],['w',/^Tôn giáo La Mã/,'16'],['w',/^(Thị kiến|Thần đạo|Do Thái|Hồi giáo|Ấn Độ giáo)/,'15'],
['x',/^(Shaman|Nhập hồn)/,'09'],['x',/^Bói/,'03'],['x',/^Pháp thuật/,'08'],['x',/^Hồn ma/,'25'],['x',/^Thần linh/,'24'],['x',/^Lễ hội/,'26'],['x',/^Tôn giáo (bản địa|gốc Phi)/,'16'],
['m',/^Dòng tu Sufi/,'19'],['m',/^Đạo mới/,'17'],['m',/./,'15'],
['n',/./,'24'],['q',/^(Mê tín|Vật và con số|Mắt quỷ)/,'07'],['q',/./,'25'],['p',/./,'26'],
['o',/^Quỷ học/,'08'],['o',/^(Kabbalah|Các trạm)/,'19'],['o',/^(Tam Điểm|Hội ma)/,'10'],['o',/./,'18'],
['r',/^Thực hành tâm linh/,'17'],['r',/^Ma thuật/,'10'],['r',/^(Khái niệm tâm linh|Đề tài)/,'21'],['r',/^(Kinh Thánh học|Thần học)/,'18'],['r',/^Tôn giáo cổ/,'16'],['r',/^(Hệ phái|Do Thái|Hồi giáo|Phật giáo|Ấn Độ giáo)/,'15'],
['d',/^(Tân ngoại giáo|Huyền học, New Age|Tôn giáo UFO|Tôn giáo nhại)/,'17'],['d',/^Hệ không theo thần/,'18'],['d',/bản địa|cổ đại|gốc Phi|Shaman|^Ngộ đạo/,'16'],['d',/./,'15'],
['e',/^Bí truyền phương Tây/,'10'],['e',/[Tt]hần bí|^Sufi|^Tantra|^Ngộ giáo/,'19'],['e',/./,'18'],
['f',/^(Cận tâm lý|Nghiên cứu tiềm năng|Nghiên cứu cận tử|Hồn ma|UFO học|Sinh vật học huyền bí|Hiện tượng lạ)/,'23'],['f',/^Giả |^Giả khoa|^Y học thay thế|^Giả sử|^Việt Nam: các môn|^Triết học về ranh giới/,'20'],['f',/./,'21']
];
const DS=require('path').join(__dirname,'danh-sach.js');global.window={};require(DS);
const mon={};window.TL_MON.forEach(m=>mon[m.id]={con:[],ng:new Map()});
const loai=new Set();try{fs.readFileSync(path.join(src,'loai.txt'),'utf8').split('\n').forEach(l=>{const c=l.split('|').map(s=>s.trim());if(c.length>=2)loai.add(c[0]+'|'+c[1].toLowerCase())})}catch(e){}
const B={'##':1,'###':2,'-':3,'--':4},K=['','##','###','-','--'],thieu={},kq={bo:0,trung:0,khong:[]};
function them(cha,o){const k=o.c[0].toLowerCase(),cu=cha.con.find(x=>x.b===o.b&&x.c[0].toLowerCase()===k);if(cu){kq.trung++;if(!cu.c[2])cu.c[2]=o.c[2];if(!cu.c[1])cu.c[1]=o.c[1];o.n.forEach(x=>{if(!cu.n.includes(x))cu.n.push(x)});return cu}cha.con.push(o);return o}
for(const f of fs.readdirSync(src).filter(f=>/^[a-z]\d?-.*\.txt$/.test(f)).sort()){const t=fs.readFileSync(path.join(src,f),'utf8'),L=t.split(/\r?\n/);if(!/\n$/.test(t))L.pop();
 const ng={};L.forEach(l=>{if(l.startsWith('@ ')){const c=l.slice(2).split('|').map(s=>s.trim());if(/^https?:\/\/\S+$/.test(c[2]||''))ng[c[0]]=[c[0],c[1]||c[2],c[2],c.slice(3).join(', ')]}});
 let M=null,st=[],h1='';const bo=(l,w)=>{kq.bo++;(thieu[w]=thieu[w]||[]).push(f+': '+l.slice(0,70))};
 for(const l of L){if(/^# /.test(l)){h1=l;continue}const x=l.match(/^(##|###|--?) +(.+)$/);if(!x)continue;const b=B[x[1]];let c=x[2].split('|').map(s=>s.trim());
  if(c.length!==4||!c[0]){bo(l,'sai cột');st.length=Math.min(st.length,b);continue}
  if(loai.has(f+'|'+c[0].toLowerCase())){bo(l,'loại sau khi rà');st.length=Math.min(st.length,b);continue}
  c[0]=c[0].replace(/( \(bổ sung\)|, phần bổ sung)$/,'');const n=c[3].split(/[,;\s]+/).filter(k=>ng[k]);
  if(b===1){const r=ANH.find(r=>(r[0]==='*'||r[0]===f[0])&&r[1].test(c[0]));M=r?r[2]:null;if(!M)kq.khong.push(f+': '+c[0]);st=[]}
  let mm=M;if(b===2){const r=ANH3.find(r=>r[0]===f[0]&&r[1].test(c[0]));if(r)mm=r[2]}
  if(!M)continue;if(!n.length&&b>2){bo(l,'thiếu nguồn');st.length=Math.min(st.length,b);continue}
  st.length=Math.min(st.length,b);const g=mon[M];const o={b,c,n:n.map(k=>{let q=k;while(g.ng.has(q)&&g.ng.get(q)[2]!==ng[k][2])q+='x';g.ng.set(q,[q].concat(ng[k].slice(1)));return q}),con:[]};
  let cha=null;for(let i=b-1;i>0&&!cha;i--)cha=st[i];st[b]=them(b===1?g:(cha||g),o)}}
function tia(o){o.con=o.con.filter(c=>{tia(c);return c.con.length||c.n.length&&c.b>1})}
function viet(o,r){o.con.forEach(c=>{r.push(K[c.b]+' '+c.c.slice(0,3).concat(c.n.join(',')).join(' | '));c.n.forEach(k=>r.ng.add(k));viet(c,r)})}
for(const id in mon){const g=mon[id];tia(g);const p=path.join(__dirname,id+'.txt');if(!g.con.length)continue;const r=[];r.ng=new Set();viet(g,r);fs.writeFileSync(p,[...g.ng.values()].filter(s=>r.ng.has(s[0])).map(s=>'@ '+s.join(' | ')).concat(r).join('\n')+'\n')}
console.log('bỏ',kq.bo,Object.keys(thieu).map(k=>k+' '+thieu[k].length+' (vd '+thieu[k].slice(0,3).join(' // ')+')').join('\n'),'\ngộp trùng',kq.trung,'\nCHƯA ÁNH XẠ',kq.khong);
