"""Tạo tệp đọc tiếng Việt bằng giọng Microsoft HoaiMy (neural) cho trang Văn và trang tiếng Anh.
Chạy trên máy có mạng thường (máy ở đây không tới được máy chủ giọng):
  pip install edge-tts
  python tools/edge_gen.py
Ghi đè au/vi/<mã>.mp3 (mã = cột 1 của tools/vi_pieces.tsv), rồi ghi au/vi_src.txt để đánh dấu nguồn.
"""
import asyncio, os, sys, edge_tts
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LST=os.path.join(ROOT,'tools','vi_pieces.tsv'); OUT=os.path.join(ROOT,'au','vi')
VOICE='vi-VN-HoaiMyNeural'; RATE='-10%'
items=[l.rstrip('\n').split('\t',1) for l in open(LST,encoding='utf8') if '\t' in l]
done_f=os.path.join(ROOT,'au','vi_src.txt')
done=set(open(done_f,encoding='utf8').read().split()) if os.path.exists(done_f) else set()
todo=[x for x in items if x[0] not in done]
print('cần làm',len(todo),'/',len(items),flush=True)
sem=asyncio.Semaphore(8); ok=[]
async def one(h,t):
    txt=t if t[-1:] in '?!' else t+'.'
    async with sem:
        for k in range(5):
            try:
                tmp=os.path.join(OUT,h+'.tmp.mp3')
                await edge_tts.Communicate(txt,VOICE,rate=RATE).save(tmp)
                if os.path.getsize(tmp)>500: os.replace(tmp,os.path.join(OUT,h+'.mp3')); ok.append(h); return
            except Exception as e: await asyncio.sleep(2*(k+1))
        print('LỖI',h,t,flush=True)
async def main():
    os.makedirs(OUT,exist_ok=True)
    for i in range(0,len(todo),200):
        await asyncio.gather(*[one(h,t) for h,t in todo[i:i+200]])
        with open(done_f,'a',encoding='utf8') as f: f.write(''.join(h+'\n' for h in ok)); ok.clear()
        print('xong',min(i+200,len(todo)),'/',len(todo),flush=True)
asyncio.run(main())
