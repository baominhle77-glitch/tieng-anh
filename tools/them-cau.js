// node tools/them-cau.js : lấy mọi câu tiếng Việt của trang Khoa học (mọi năm đã có), tách đoạn như audio.js, thêm đoạn mới vào tools/vi_pieces.tsv
const fs=require('fs'),vm=require('vm'),path=require('path');const R=path.join(__dirname,'..');
const a={document:{currentScript:{src:'x/audio.js'},addEventListener(){}},Audio:function(){},setTimeout};a.window=a;vm.createContext(a);vm.runInContext(fs.readFileSync(R+'/audio.js','utf8'),a);
const D=R+'/khoa-hoc/';const c={window:{}};c.window=c;vm.createContext(c);
fs.readdirSync(D).filter(f=>/^nam\d+\.js$/.test(f)).forEach(f=>vm.runInContext(fs.readFileSync(D+f,'utf8'),c));
const S=new Set();const add=s=>{s=String(s);if(s.includes('#'))s=s.split('#').slice(1).join('#');if(/[A-Za-zÀ-ỹ]/.test(s)&&!/^https?:/.test(s)&&s.length<300)S.add(s)};
for(const n in c.KH){const y=c.KH[n];if(!y||!y.bai)continue;
 y.bai.forEach(b=>{add(b.t);add('Hoan hô! Con học xong bài '+b.t+'.');add('Chào Boo-Shin-Tủn! Hôm nay mình học bài '+b.t+'. Bấm nút Học tiếp nhé.');
  (b.y||[]).forEach(x=>add(x[1]));(b.q||[]).forEach(q=>q.forEach(add));(b.nn||[]).forEach(p=>{const t=String(p[0]).split('#').slice(1).join('#');add(t);add((p[1]?'Nên ':'Không nên ')+t.charAt(0).toLowerCase()+t.slice(1))})});
 (y.cd||[]).forEach(x=>add(typeof x==='string'?x:''))}
// câu cố định trong app.js
(fs.readFileSync(D+'app.js','utf8').match(/'[^'\\\n]*[À-ỹ][^'\\\n]*'/g)||[]).forEach(q=>add(q.slice(1,-1)));
for(let i=0;i<=5;i++)add('Con được '+i+' sao.');
const F=R+'/tools/vi_pieces.tsv';const have=new Set(fs.readFileSync(F,'utf8').split('\n').map(l=>l.split('\t')[0]));
const out=[];for(const s of S)for(const p of a.AU.pieces(s,'vi')){const h=a.AU.h(p);if(!have.has(h)){have.add(h);out.push(h+'\t'+p)}}
if(out.length)fs.appendFileSync(F,out.join('\n')+'\n');console.log('thêm',out.length,'đoạn, tổng',have.size-1);
