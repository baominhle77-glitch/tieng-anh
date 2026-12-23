const fs=require('fs'),vm=require('vm');let tot=0;
for(const g of 'abcd'){for(const f of fs.readdirSync(g).filter(x=>/^bai-.*\.js$/.test(x))){const k=f.slice(4,-3);const w={BAI:[],NGUON:{}};const c=vm.createContext({window:w});
for(const p of fs.readdirSync(g).filter(x=>/^(nguon|hinh)-/.test(x)))try{vm.runInContext(fs.readFileSync(g+'/'+p,'utf8'),c)}catch(e){console.log('  tệp phụ lỗi',p,e.message.slice(0,60))}
try{vm.runInContext(fs.readFileSync(g+'/'+f,'utf8'),c);tot+=w.BAI.length;const kp=[g+'/kiem-'+k+'.md',g+'/ghi/kiem-'+k+'.md'].find(p=>fs.existsSync(p));const s=kp?fs.readFileSync(kp,'utf8'):'';console.log(`${g} ${k}: ${w.BAI.length} bài | mục "Soát": ${/^##+ .*Soát/mi.test(s)?'có':'chưa'} | ${w.BAI.map(b=>b.id+' '+b.t).join('; ')}`)}catch(e){console.log(g,k,'LỖI',e.message.slice(0,90))}}}
console.log('Tổng',tot)
