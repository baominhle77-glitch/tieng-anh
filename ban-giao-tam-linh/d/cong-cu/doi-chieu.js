// node doi-chieu.js <k>: mọi khoá nguồn phải có dòng "- khoá | trang | ý" trong kiem-<k>.md; câu trong « » phải có nguyên văn trong kiem-<k>.md; thống kê độ dài, ký tự lạ
const fs=require("fs"),path=require("path");const D=path.join(__dirname,"..");const {nap}=require("../../kiem-bai.js");const k=process.argv[2],r=nap(D,k);let L=0;const E=s=>{L++;console.log(s)};
const f=D+"/kiem-"+k+".md",t=fs.existsSync(f)?fs.readFileSync(f,"utf8"):"";const G=x=>x.replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,"-").replace(/\s+/g," ").toLowerCase(),T=G(t);
const J=JSON.stringify(r.w.BAI);for(const s in r.w.NGUON){if(!t.includes(s))E("nguồn không có trong nhật ký: "+s);if(!J.includes('"'+s+'"'))E("nguồn khai mà không dùng: "+s)}
for(const m of J.replace(/\\"/g,'"').matchAll(/«\s*([^»]+?)\s*»/g))if(!G(m[1]).split(/ ?(?:…|\.\.\.) ?/).every(x=>T.includes(x.trim())))E("trích không có trong nhật ký: "+m[1].slice(0,80));
const dy=JSON.parse(fs.readFileSync(D+"/dan-y.json"));const c=dy.find(x=>x.k===k),ids=new Set(dy.flatMap(x=>x.bai.map(b=>b.id)));
if(c)c.bai.forEach(b=>r.w.BAI.some(x=>x.id===b.id)||E("chưa có bài "+b.id+" "+b.t));
for(const b of r.w.BAI){if(!c||!c.bai.some(x=>x.id===b.id))E(b.id+" id ngoài dàn ý");if(c&&b.mon!==c.nn)E(b.id+" sai mon");if(c&&b.nhom!==c.nhom)E(b.id+" nhom phải là: "+c.nhom);if(b.m!=="tamlinh")E(b.id+" m phải là tamlinh");
(b.lq||[]).forEach(q=>{if(/^tl[de]\d+$/.test(q)&&!ids.has(q))E(b.id+" lq lạ "+q)});
const g=b.giai.length,ch=b.giai.reduce((a,x)=>a+x[1].length,0),lg=Object.values(b.logic||{}).flat().reduce((a,x)=>a+x[1].length,0);console.log(b.id,"giai",g,"chữ",ch,"| logic",lg,"| nguồn",new Set(JSON.stringify(b).match(new RegExp('"'+k+'_\\w+"',"g"))||[]).size,"| thực hành",(b.thuchanh||[]).reduce((a,x)=>a+x.buoc.length,0),"bước");
if(g<12)E(b.id+" ít hơn 12 đoạn giai");if(ch<6500)E(b.id+" giai dưới 6500 chữ cái");if(lg<2000)E(b.id+" logic dưới 2000 chữ cái");b.giai.forEach((x,i)=>{if(x[1].length>900)E(b.id+" đoạn "+i+" dài "+x[1].length+" chữ cái, tách ra")});
if(/—|–\s/.test(JSON.stringify(b)))E(b.id+" có gạch ngang dài, thay bằng dấu phẩy, hai chấm");const v=JSON.stringify([b.giai,b.logic,b.nhanh,b.y]).match(/[^"“]*\b(vd|ko|dc|tức)\b[^"”]*/);if(v)E(b.id+" có viết tắt hoặc chữ 'tức': "+v[0].slice(0,60))}
console.log(L?L+" LỖI":"OK");
