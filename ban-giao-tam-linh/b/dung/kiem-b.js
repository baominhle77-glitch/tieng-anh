const {nap}=require('../../kiem-bai.js'),path=require('path'),k=process.argv[2],L=[];const r=nap(path.join(__dirname,'..'),k),N=r.w.NGUON;
const chu=o=>typeof o==='string'?(/^\s*<svg|^https?:/.test(o)?'':o):Array.isArray(o)?o.map(chu).join(' '):o&&typeof o==='object'?Object.values(o).map(chu).join(' '):'';
for(const b of r.w.BAI){const e=x=>L.push(b.id+': '+x);if(b.m!=='tamlinh')e('m phải "tamlinh"');['nhom','noi','sau'].forEach(x=>b[x]||e('thiếu '+x));
 if(!b.sd||!b.sd.g||(b.sd.n||[]).length<6)e('sd cần g và ≥6 nhánh');else b.sd.n.forEach(n=>{if(!n.t||!(n.c||[]).length)e('sd nhánh thiếu');(n.c||[]).map(c=>Array.isArray(c)?c[0]:c).forEach(c=>c.split(' ').length>8&&e('sd ý dài: '+c))});
 if((b.nhanh||[]).length<3)e('nhanh ≥3 câu');if((b.tukho||[]).length<6)e('tukho ≥6');if((b.giai||[]).length<12)e('giai mới '+(b.giai||[]).length+' đoạn');if((b.chang||[]).length<3)e('chang ≥3');(b.chang||[]).forEach(c=>c[2]||e('chang thiếu câu Nhớ một điều: '+c[0]));if(!(b.logic||{}).nho)e('logic thiếu nho');(b.tukho||[]).forEach(t=>t.length===3||e('tukho cần 3 phần tử: '+t[0]));
 if((b.baitap||[]).length<3)e('baitap ≥3');const th=b.thuchanh||[];if(!th.some(t=>(t.buoc||[]).length>=5))e('thực hành ≥5 bước');if(!th.some(t=>t.mau&&t.mau.buoc&&t.mau.buoc.length>=3))e('thiếu mau làm trọn');
 ['tiende','chuoi','loi','kiem','ketqua','khac','ket'].forEach(x=>((b.logic||{})[x]||[]).length||e('logic thiếu '+x));
 const s=chu(b),n=s.length,ng=new Set(JSON.stringify(b).match(new RegExp('"'+k+'_[a-z0-9_]+"','g'))||[]);if(n<15000)e('mới '+n+' ký tự');if(ng.size<6)e('mới '+ng.size+' nguồn');
 const d=(b.lt||[]).map(q=>q.d);if(new Set(d).size<3)e('xáo vị trí đáp án');(b.lt||[]).forEach((q,i)=>{const c=q.c.map(x=>x.length),m=c[q.d],o=Math.max(...c.filter((_,j)=>j!==q.d));if(m>o*1.6)e('lt'+i+' đáp án đúng dài lộ')});
 const v=s.match(/(^|\s)(ko|vd|đc|v\.v)(?=[\s.,:;]|$)/g);if(v)e('viết tắt: '+[...new Set(v)].join(','));if(/<\/?[a-z]+[ >]/i.test(s))e('có thẻ HTML trong chữ');console.log(b.id,n+' ký tự',ng.size+' nguồn',(b.giai||[]).length+' đoạn')}
const dung=JSON.stringify(r.w.BAI);for(const s in N)if(!dung.includes('"'+s+'"'))L.push('nguồn không dùng: '+s);
console.log(L.length?'CÓ '+L.length+' LỖI\n'+L.join('\n'):'OK');process.exit(L.length?1:0)
