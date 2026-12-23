/* Bộ vẽ dùng chung nhóm B. Cách dùng: viết b/dung/src-<k>.js dạng: module.exports=V=>({ten:V.svg(240,'Tiêu đề',V.hop(...)+V.mui(...))});
   rồi chạy: node b/dung/xay.js <k>  -> ghi b/hinh-<k>.js (chuỗi tĩnh), ảnh PNG xem thử ở /tmp/hinh/<k>/, và báo chữ tràn. */
const M={vien:'#33475b',xanh:'#e3effa',vang:'#fff4d6',do:'#fde3e1',luc:'#e4f4e4',tim:'#efe4f7',xam:'#f2f2f2',trang:'#fff',dam:'#1f2d3a',dodam:'#b3261e',xanhdam:'#2f6fb0',lucdam:'#2e7d32'};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const rong=(t,s,b)=>{let w=0;for(const c of t.normalize('NFC'))w+=/[iljtfr.,:;'!|()\[\]I ]/.test(c)?.34:/[mwMW]/.test(c)?.88:/[A-ZĐ]/.test(c)?.70:/[\u3000-\u9fff]/.test(c)?1:.56;return w*s*(b?1.07:1)};
const cat=(t,w,s,b)=>{const L=[];for(const d of String(t).split('|')){let c='';for(const x of d.split(' ')){const n=c?c+' '+x:x;if(c&&rong(n,s,b)>w){L.push(c);c=x}else c=n}L.push(c)}return L};
let id=0;const R=340,V={M,rong,cat,R,
 // toàn hình: cao h, tiêu đề cho người dùng trình đọc, nội dung
 svg:(h,td,n)=>{const k='mb'+(++id)+Math.random().toString(36).slice(2,6);return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${R} ${h}" font-family="sans-serif" style="width:100%;max-width:640px;display:block;margin:8px auto"><title>${esc(td)}</title><defs><marker id="${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><polygon points="0,0 10,5 0,10" fill="${M.vien}"/></marker></defs><rect x="0" y="0" width="${R}" height="${h}" rx="10" fill="#fff" stroke="#ddd"/>${n.replace(/@@MUI/g,k)}</svg>`},
 // chữ; o:{s cỡ (≥11), a 'middle'|'start'|'end', b đậm, i nghiêng, c màu, w tự xuống dòng theo bề rộng}
 chu:(x,y,t,o={})=>{const s=o.s||12,L=o.w?cat(t,o.w,s,o.b):String(t).split('|');return `<text x="${x}" y="${y}" font-size="${s}" fill="${o.c||M.dam}" text-anchor="${o.a||'start'}"${o.b?' font-weight="bold"':''}${o.i?' font-style="italic"':''}>`+L.map((l,i)=>`<tspan x="${x}" dy="${i?Math.round(s*1.3):0}">${esc(l)}</tspan>`).join('')+'</text>'},
 // hộp có chữ tự xuống dòng, canh giữa; nếu chữ cao hơn h thì ném lỗi
 hop:(x,y,w,h,t,o={})=>{const s=o.s||12,L=cat(t,w-12,s,o.b),lh=Math.round(s*1.3);if(L.length*lh+6>h)throw Error(`hộp thấp quá: cần ${L.length*lh+6}, có ${h}: ${t}`);const ty=y+h/2-(L.length-1)*lh/2+s*.36,g=o.a==='start';return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r??7}" fill="${M[o.f]||o.f||M.xanh}" stroke="${M[o.v]||o.v||M.vien}" stroke-width="1.2"${o.dut?' stroke-dasharray="4 3"':''}/>`+V.chu(g?x+7:x+w/2,ty,L.join('|'),{s,b:o.b,c:M[o.c]||o.c,a:g?'start':'middle'})},
 cao:(t,w,o={})=>{const s=o.s||12;return cat(t,w-12,s,o.b).length*Math.round(s*1.3)+12},
 mui:(x1,y1,x2,y2,o={})=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${M[o.c]||o.c||M.vien}" stroke-width="${o.w||1.5}"${o.dut?' stroke-dasharray="5 4"':''} marker-end="url(#@@MUI)"/>`,
 duong:(d,o={})=>`<path d="${d}" fill="${M[o.f]||o.f||'none'}" stroke="${M[o.c]||o.c||M.vien}" stroke-width="${o.w||1.6}" stroke-linecap="round" stroke-linejoin="round"${o.dut?' stroke-dasharray="5 4"':''}/>`,
 tron:(x,y,r,o={})=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${M[o.f]||o.f||'none'}" stroke="${M[o.c]||o.c||M.vien}" stroke-width="${o.w||1.5}"/>`,
 so:(x,y,k)=>`<circle cx="${x}" cy="${y}" r="10" fill="${M.dodam}"/>`+V.chu(x,y+4,k,{s:11,a:'middle',b:1,c:'#fff'}),
 // người que: x,y = tâm đầu; k tỉ lệ; khớp tính theo đơn vị (gốc ở đầu). o.khop = {vai,hong,khuyuT,tayT,khuyuP,tayP,goiT,chanT,goiP,chanP} mỗi cái [dx,dy]
 nguoi:(x,y,k,j,o={})=>{const p=n=>[(x+j[n][0]*k).toFixed(1),(y+j[n][1]*k).toFixed(1)].join(','),l=(...a)=>`<polyline points="${a.map(p).join(' ')}" fill="none" stroke="${M[o.c]||o.c||M.vien}" stroke-width="${o.w||4}" stroke-linecap="round" stroke-linejoin="round"/>`;return l('vai','hong')+l('vai','khuyuT','tayT')+l('vai','khuyuP','tayP')+l('hong','goiT','chanT')+l('hong','goiP','chanP')+`<circle cx="${x}" cy="${y}" r="${(9*k).toFixed(1)}" fill="${M[o.f]||o.f||M.vang}" stroke="${M[o.c]||o.c||M.vien}" stroke-width="2"/>`},
 // chuỗi bước dọc: ds=[chữ,...]; trả {h,n}
 day:(y,ds,o={})=>{let n='';const w=o.w||290,x=(R-w)/2+(o.so===0?0:10);ds.forEach((t,i)=>{const h=V.cao(t,w-10);n+=V.hop(x,y,w-10,h,t,{f:(o.f||['xanh','vang','luc','tim','do'])[i%(o.f||[1,2,3,4,5]).length]});if(o.so!==0)n+=V.so(x-12,y+h/2,i+1);y+=h;if(i<ds.length-1){n+=V.mui(R/2,y,R/2,y+16);y+=17}});return{h:y+12,n}}};
module.exports=V;
