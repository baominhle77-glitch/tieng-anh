const fs=require('fs'),path=require('path'),k=process.argv[2],V=require('./ve.js'),cp=require('child_process');
const H=require('./src-'+k+'.js')(V),B=path.join(__dirname,'..'),T='/tmp/hinh/'+k;fs.mkdirSync(T,{recursive:true});let loi=0;
for(const t in H){const s=H[t];let m,re=/<text x="([\d.-]+)" y="([\d.-]+)" font-size="([\d.]+)"[^>]*text-anchor="(\w+)"([^>]*)>(.*?)<\/text>/g,vb=+/viewBox="0 0 \d+ (\d+)/.exec(s)[1];
 while(m=re.exec(s)){const S=+m[3];if(S<11){loi++;console.log(t,'chữ nhỏ',S)}const L=m[6].match(/<tspan[^>]*>.*?<\/tspan>/g)||[];L.forEach(l=>{const c=l.replace(/<[^>]+>/g,''),w=V.rong(c,S,/bold/.test(m[5])),x=+m[1],a=m[4]==='middle'?x-w/2:m[4]==='end'?x-w:x;if(a<2||a+w>V.R-2){loi++;console.log(t,'CHỮ TRÀN:',c)}});if(+m[2]+(L.length-1)*S*1.3>vb-3){loi++;console.log(t,'chữ quá đáy:',m[6].replace(/<[^>]+>/g,'').slice(0,40))}}
 fs.writeFileSync(T+'/'+t+'.svg',s)}
fs.writeFileSync(path.join(B,'hinh-'+k+'.js'),'/* Dựng từ b/dung/src-'+k+'.js */\nwindow.HINH_'+k.toUpperCase()+'='+JSON.stringify(H)+';\n');
cp.execFileSync('python3',['-c',`import glob,cairosvg\nfor f in glob.glob("${T}/*.svg"): cairosvg.svg2png(url=f,write_to=f[:-3]+"png",output_width=560)`],{stdio:'inherit'});
console.log(loi?loi+' lỗi':'OK',Object.keys(H).length,'hình, PNG ở',T);
