# Nhật ký kiểm bộ tarot (tla17–tla20), 23/12/2026
mã nguồn | trang đã đọc | ý đã đối chiếu
tarot_waite | archive.org, văn bản đầy đủ tải bằng curl | mô tả hình 22 lá, nghĩa xuôi ngược 22 + 56 lá, nghĩa phụ, Celtic Cross, câu “artificial and arbitrary”, “prolonged impertinence”, sáu lá tự ghi mâu thuẫn, 4 Gậy, 5 Kiếm, Át Kiếm ngược không đổi, từ chối phép số
tarot_geb | archive.org, tập VIII, văn bản OCR tiếng Pháp tr. 365–394 | “un quart-d'heure”, Người Treo = Khôn Ngoan, Tar + Ro, luật chơi, bốn chất = bốn giai cấp, tả từng lá
tarot_ett | archive.org, tờ in 1789 | “gần 4000 năm”
tarot_levi | archive.org, bản dịch 1896 | 22 lá với 22 chữ Do Thái; “sole book of the ancient magi”
tarot_gd | archive.org, tập IV | bốn nguyên tố = bốn chất (tr. chìa khoá S.A.), giải thích quẻ sai, không bói lặp (tr. 177)
tarot_crow | archive.org | lý do đổi VIII và XI (Leo, Libra); tên lá Lust, Adjustment, Aeon
tarot_met | WebFetch perspectives/tarot-2 | ghi chép sớm nhất 1440–1450, thứ tự quân chủ bài, bói phổ biến từ thế kỷ 19
tarot_morgan, tarot_morgan35 | WebFetch | 35 + 26 + 13 lá, 1450–1480, ba lá vẽ bù khoảng 1480 (trang này chỗ ghi 3, chỗ ghi 6), lá Time
tarot_yale | WebFetch | 67 lá, 1440–1445, ít nhất 89 lá. Met ghi 69 lá; bài theo Yale là nơi giữ
tarot_wopc | WebFetch | lá mất: Quỷ, Tháp, 3 Kiếm, Kỵ sĩ Tiền
tarot_bnf, tarot_ipcs, tarot_folger | WebFetch | Vachier 1639, tên “Marseille” từ thập niên 1830, sách 1673
tarot_vam, tarot_vamxe, tarot_sola, tarot_smith, tarot_warburg, tarot_thoth, tarot_pdr, tarot_bmht | WebFetch | Etteilla, Bình Minh Vàng 1888, Waite–Smith 1909, Sola Busca khoảng 1491, Harris 1938–1943, in khoảng 1972, giải mã 1822
tarot_hofer | WebFetch PDF luận văn | tóm tắt Blackmore, Ivtzan & French, Tobacyk. CHƯA mở được bài gốc
tarot_ivt07 | WebFetch | chỉ tóm tắt
tarot_brooks | WebFetch PDF | N = 67, r = 0,73; hồi quy không có ý nghĩa
tarot_prock | arXiv 2602.11367 và Crossref 10.1145/3772318.3791571 | 12 người phỏng vấn, giới hạn
tarot_tp22, tarot_nld26, tarot_tp25, tarot_cand, tarot_bht, tarot_sggp19, tarot_sggp22, tarot_tt17, tarot_vne23, tarot_vne04, tarot_vns | WebFetch từng bài báo | số tiền, ngày, giá; không ghi tên bị can, nạn nhân
tarot_luat | WebFetch lsvn.vn | Nghị định 87/2026 Điều 20, Điều 320. Chưa mở văn bản gốc của nghị định

Không mở được: bản PDF ResearchGate của Ivtzan & French (địa chỉ quá dài), thuvienphapluat.vn (lỗi trang), trang ResearchGate “Tarot's Influence on Mindfulness” (không dùng).

## Kết quả tính (python3 tinh.py, hạt giống 20261223)
```
1 lá: [('2 Kiếm', 'xuôi')]
3 lá: [('Thần Chết', 'xuôi'), ('9 Gậy', 'ngược'), ('2 Cốc', 'ngược')]
10 lá, Hoàng hậu Tiền làm lá đại diện: [('Kỵ sĩ Cốc', 'ngược'), ('Kỵ sĩ Gậy', 'xuôi'), ('10 Gậy', 'ngược'), ('Hoàng Đế', 'xuôi'), ('9 Gậy', 'xuôi'), ('Át Cốc', 'xuôi'), ('2 Gậy', 'xuôi'), ('6 Cốc', 'ngược'), ('7 Kiếm', 'xuôi'), ('Át Kiếm', 'xuôi')]
1 lá: P>=1 ẩn chính 0.2821; trung bình ẩn chính 0.282; P>=1 trong Chết/Quỷ/Tháp 0.0385; P>=1 Kiếm 0.1795; P>=1 ngược 0.5000; P>=1 lá trùng lần trước 0.0128
3 lá: P>=1 ẩn chính 0.6356; trung bình ẩn chính 0.846; P>=1 trong Chết/Quỷ/Tháp 0.1124; P>=1 Kiếm 0.4523; P>=1 ngược 0.8750; P>=1 lá trùng lần trước 0.1124
10 lá: P>=1 ẩn chính 0.9717; trung bình ẩn chính 2.821; P>=1 trong Chết/Quỷ/Tháp 0.3412; P>=1 Kiếm 0.8796; P>=1 ngược 0.9990; P>=1 lá trùng lần trước 0.7689
mô phỏng 200000: 10 lá >=1 ẩn chính, >=1 lá đáng sợ, 3 lá >=1 ẩn chính [0.972205, 0.341365, 0.636145]
số cách 3 lá có thứ tự, có xuôi ngược 3651648 ; 10 lá từ 77 4076308137979478016000
10 0.2 ngưỡng 5%: 5 (0.0328); 1%: 6 (0.0064)
20 0.2 ngưỡng 5%: 8 (0.0321); 1%: 9 (0.0100)
20 0.5 ngưỡng 5%: 15 (0.0207); 1%: 16 (0.0059)
30 0.5 ngưỡng 5%: 20 (0.0494); 1%: 22 (0.0081)
phân phối n=20 p=.2 [1.15, 5.76, 13.69, 20.54, 21.82, 17.46, 10.91, 5.45, 2.22, 0.74, 0.2, 0.05, 0.01]
độ nhạy n=20, ngưỡng 8, nếu trúng thật 40/50/60%%: [0.584, 0.868, 0.979]
thử 1 lần, ít nhất một lần lọt ngưỡng 5%: 0.050
thử 3 lần, ít nhất một lần lọt ngưỡng 5%: 0.143
thử 5 lần, ít nhất một lần lọt ngưỡng 5%: 0.226
thử 10 lần, ít nhất một lần lọt ngưỡng 5%: 0.401
thử 20 lần, ít nhất một lần lọt ngưỡng 5%: 0.642
rút 1 lá mỗi ngày: P có lá lặp sau 11 ngày 0.522, 30 ngày 0.9984
một lá cụ thể ra ít nhất 1 lần trong 30 ngày 0.321
10 số, 4 chất, mỗi ô tốt/xấu ngẫu nhiên 50/50: P(một số cùng giọng cả 4)=0.125; trung bình 1.25 số; P(>=1 số)=0.737
4 vòng × 5 người chung 5 quẻ, trường hợp mọi người chọn khác nhau: P(>=8)=0.0510 P(>=9)=0.0214 P(>=5)=0.371
trúng>=5/20 p=.2: 0.370; >=6: 0.196; >=13/20 p=.5: 0.132; 3 lá không gặp Chết/Quỷ/Tháp 0.8876
```

## Mã nguồn tinh.py
```python
import random
from math import comb,perm
S=['Gậy','Cốc','Kiếm','Tiền'];N=['Át']+[str(i) for i in range(2,11)]+['Tiểu đồng','Kỵ sĩ','Hoàng hậu','Vua']
M=['Kẻ Khờ','Nhà Ảo Thuật','Nữ Tư Tế','Hoàng Hậu','Hoàng Đế','Giáo Hoàng','Tình Nhân','Cỗ Xe','Sức Mạnh','Ẩn Sĩ','Bánh Xe','Công Lý','Người Treo','Thần Chết','Tiết Độ','Ác Quỷ','Toà Tháp','Ngôi Sao','Mặt Trăng','Mặt Trời','Phán Xét','Thế Giới']
D=M+[f'{n} {s}' for s in S for n in N]
assert len(set(D))==78
r=random.Random(20261223)
def rut(k,bo=None):
    d=[x for x in D if x!=bo]; r.shuffle(d); return [(x,r.choice(['xuôi','ngược'])) for x in d[:k]]
print('1 lá:',rut(1));print('3 lá:',rut(3));print('10 lá, Hoàng hậu Tiền làm lá đại diện:',rut(10,'Hoàng hậu Tiền'))
def h(K,n,N=78): return 1-comb(N-K,n)/comb(N,n)
for n in (1,3,10): print(n,'lá: P>=1 ẩn chính %.4f; trung bình ẩn chính %.3f; P>=1 trong Chết/Quỷ/Tháp %.4f; P>=1 Kiếm %.4f; P>=1 ngược %.4f; P>=1 lá trùng lần trước %.4f'%(h(22,n),n*22/78,h(3,n),h(14,n),1-.5**n,h(n,n)))
# mô phỏng đối chứng
R=random.Random(1);c=[0]*3;T=200000
for _ in range(T):
    d=R.sample(range(78),10)
    c[0]+=any(x<22 for x in d);c[1]+=any(x in(13,15,16) for x in d);c[2]+=any(x<22 for x in d[:3])
print('mô phỏng 200000: 10 lá >=1 ẩn chính, >=1 lá đáng sợ, 3 lá >=1 ẩn chính',[x/T for x in c])
print('số cách 3 lá có thứ tự, có xuôi ngược',perm(78,3)*8,'; 10 lá từ 77',perm(77,10)*1024)
def bt(n,p,k): return sum(comb(n,i)*p**i*(1-p)**(n-i) for i in range(k,n+1))
for n,p in ((10,.2),(20,.2),(20,.5),(30,.5)):
    k=next(k for k in range(n+1) if bt(n,p,k)<.05);k1=next(k for k in range(n+1) if bt(n,p,k)<.01);print(n,p,'ngưỡng 5%%: %d (%.4f); 1%%: %d (%.4f)'%(k,bt(n,p,k),k1,bt(n,p,k1)))
print('phân phối n=20 p=.2',[round(comb(20,i)*.2**i*.8**(20-i)*100,2) for i in range(13)])
print('độ nhạy n=20, ngưỡng 8, nếu trúng thật 40/50/60%%:',[round(bt(20,t,8),3) for t in(.4,.5,.6)])
for m in(1,3,5,10,20):print('thử',m,'lần, ít nhất một lần lọt ngưỡng 5%%: %.3f'%(1-.95**m))
print('rút 1 lá mỗi ngày: P có lá lặp sau 11 ngày %.3f, 30 ngày %.4f'%(1-perm(78,11)/78**11,1-perm(78,30)/78**30))
print('một lá cụ thể ra ít nhất 1 lần trong 30 ngày %.3f'%(1-(77/78)**30))
print('10 số, 4 chất, mỗi ô tốt/xấu ngẫu nhiên 50/50: P(một số cùng giọng cả 4)=%.3f; trung bình %.2f số; P(>=1 số)=%.3f'%(2/16,10*2/16,1-(1-2/16)**10))
from itertools import permutations
f=[0]*6
for p in permutations(range(5)): f[sum(i==x for i,x in enumerate(p))]+=1/120
d=[1.0]
for _ in range(4):
    n=[0]*(len(d)+5)
    for i,a in enumerate(d):
        for j,b in enumerate(f): n[i+j]+=a*b
    d=n
print('4 vòng × 5 người chung 5 quẻ, trường hợp mọi người chọn khác nhau: P(>=8)=%.4f P(>=9)=%.4f P(>=5)=%.3f'%(sum(d[8:]),sum(d[9:]),sum(d[5:])))
print('trúng>=5/20 p=.2: %.3f; >=6: %.3f; >=13/20 p=.5: %.3f; 3 lá không gặp Chết/Quỷ/Tháp %.4f'%(bt(20,.2,5),bt(20,.2,6),bt(20,.5,13),75*74*73/(78*77*76)))
```
