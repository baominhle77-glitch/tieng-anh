# Tính toán cho bộ luanchung
from fractions import Fraction as F
from itertools import product
print("== 1. Ba tien de deu 80% va doc lap; can duoi khi khong biet chung lien he ra sao")
p=[F(8,10)]*3
print("tich", float(p[0]*p[1]*p[2]), "| can duoi 1-tong nghi ngo", float(1-sum(1-x for x in p)))
p=[F(8,10),F(7,10)]
print("Kalam P1=0.8 P2=0.7: tich", float(p[0]*p[1]), "can duoi", float(p[0]+p[1]-1))
print("== 2. Cong don bang chung (Bayes), ti so 2, 3/2, 3, 1/4")
for ten,t0 in (("An",F(1,2)),("Binh",F(1,10))):
    o=t0/(1-t0); r=[float(t0)]
    for k in (F(2),F(3,2),F(3),F(1,4)):
        o*=k; r.append(round(float(o/(1+o))*100,1))
    print(ten,r)
print("== 3. Logic tinh thai: quet moi khung 3 the gioi")
W=range(3); c=[(i,j) for i in W for j in W]
def dia(R,s): return {w for w in W if any((w,v) in R and v in s for v in W)}
def box(R,s): return {w for w in W if all((w,v) not in R or v in s for v in W)}
S=[{w for w in W if b[w]} for b in product([0,1],repeat=3)]
tong=td=sai_td=dx=sai_dx=0; mau=None
for b in product([0,1],repeat=9):
    R={c[i] for i in range(9) if b[i]}; tong+=1
    ok=all(not (w in dia(R,box(R,s))) or w in box(R,s) for s in S for w in W)   # <>[]p -> []p
    ok2=all(not (w in dia(R,box(R,s))) or w in s for s in S for w in W)         # <>[]p -> p
    refl=all((w,w) in R for w in W); sym=all((v,u) in R for u,v in R)
    tr=all((u,x) in R for u,v in R for v2,x in R if v==v2)
    if refl and sym and tr: td+=1; sai_td+= not ok
    if sym: dx+=1; sai_dx+= not ok2
    if refl and not ok and mau is None: mau=(sorted(R),)
print("so khung",tong,"| khung S5 (phan xa, doi xung, bac cau)",td,"so khung sai <>[]p->[]p:",sai_td)
print("khung doi xung",dx,"so khung sai <>[]p->p:",sai_dx)
print("khung phan xa, khong phai S5, lam cong thuc sai:",mau)
print("== 4. Ban nguoc: trong khung ma the gioi nao cung thay nhau, tap '[]G' chi co the la 0 hoac 3 the gioi")
R=set(c); print(sorted({len(box(R,s)) for s in S}))
print("== 5. Khao sat: 1785/7685 =",round(1785/7685*100,1),"%")
