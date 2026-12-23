/* Chạy: node hoc/tam-linh/kiem.js  -> kiểm mọi tệp NN.txt, rồi tự điền số mục + phiên bản vào danh-sach.js và đổi ?v= ở hoc/index.html */
const fs=require('fs'),path=require('path'),cr=require('crypto'),d=__dirname;global.window={};require('./danh-sach.js');
const D=window.TL_MON;let loi=0,tong=0;const bao=s=>{if(++loi<=40)console.log('LỖI '+s)},bam=s=>cr.createHash('md5').update(s).digest('hex').slice(0,8);
for(const m of D){const f=path.join(d,m.id+'.txt');if(!fs.existsSync(f)){m.n=0;m.v='';continue}
 const t=fs.readFileSync(f,'utf8'),L=t.split(/\r?\n/),ng=new Set(),da=new Set();let n=0,cha='';
 L.forEach((l,i)=>{if(!l.startsWith('@ '))return;const c=l.slice(2).split('|').map(x=>x.trim()),w=`${m.id}.txt:${i+1}`;if(c.length!==4)bao(w+' nguồn phải đủ 4 cột');if(ng.has(c[0]))bao(w+' trùng mã nguồn '+c[0]);ng.add(c[0]);if(!/^https?:\/\/\S+$/.test(c[2]||''))bao(w+' link nguồn sai')});
 L.forEach((l,i)=>{const w=`${m.id}.txt:${i+1}`;if(!l.trim()||/^(@|#|\?|!) /.test(l))return;const x=l.match(/^(##|###|-|--) (.+)$/);if(!x){bao(w+' dòng lạ: '+l.slice(0,50));return}
  const c=x[2].split('|').map(s=>s.trim());n++;if(c.length!==4)bao(w+' phải đủ 4 cột, đang có '+c.length);if(!c[0])bao(w+' thiếu tên');
  const s=(c[3]||'').split(/[,\s]+/).filter(Boolean);if(!s.length&&x[1][0]!=='#')bao(w+' thiếu nguồn');s.forEach(k=>{if(!ng.has(k))bao(w+' mã nguồn chưa khai: '+k)});
  if(x[1][0]==='#')cha=c[0]+i;else if(x[1]==='-'){const k=cha+'|'+c[0].toLowerCase();if(da.has(k))bao(w+' trùng mục trong cùng nhánh: '+c[0]);da.add(k)}});
 m.n=n;m.v=bam(t);tong+=n;console.log(m.id,m.t,n+' mục',ng.size+' nguồn')}
if(loi){console.log('Có '+loi+' lỗi, chưa ghi gì.');process.exit(1)}
const p=path.join(d,'danh-sach.js'),dau=fs.readFileSync(p,'utf8').split('\n')[0],ra=dau+'\nwindow.TL_MON=[\n'+D.map(x=>JSON.stringify(x)).join(',\n')+'\n];\n';fs.writeFileSync(p,ra);
const h=path.join(d,'../index.html');fs.writeFileSync(h,fs.readFileSync(h,'utf8').replace(/(tam-linh\/danh-sach\.js\?v=)[^"]*/,'$1'+bam(ra)));
console.log('OK, tổng '+tong+' mục');
