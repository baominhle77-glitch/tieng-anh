# Mọi phép tính của bộ ranhgioi (tld1, tld2, tld3). Chạy: python3 tinh-ranhgioi.py
from math import comb
import random
def duoi(n,k,p): return sum(comb(n,i)*p**i*(1-p)**(n-i) for i in range(k,n+1))
def bayes(pr,a,b): return pr*a/(pr*a+(1-pr)*b)
print("BAYES câu chung chung 1%,.95,.80:",round(bayes(.01,.95,.80)*100,2),"%")
print("BAYES câu rất khó đoán 1%,.95,.01:",round(bayes(.01,.95,.01)*100,1),"%")
print("Lần 2 cùng mức khó:",round(bayes(bayes(.01,.95,.01),.95,.01)*100,1),"%")
print("BAYES bài tập: 1%, .9 , .3 :",round(bayes(.01,.9,.3)*100,2))
print("10.000 người: có 100 -> 95 ; không 9900 ->",9900*.8,"tỉ lệ",95/(95+7920))
print("STEP %",315/604,304/597,352/601)
print("Nuremberg: 5 trong 8 ở nhóm muối, may rủi p=1/2, >=5:",round(duoi(8,5,.5),3))
print("Rosa 123/280:",123/280,"P(X>=123)=",round(duoi(280,123,.5),4),"ngưỡng 5%:",next(k for k in range(281) if duoi(280,k,.5)<=.05))
print("Carlson 116, 1/3: trung bình",116/3,"ngưỡng 5%:",next(k for k in range(117) if duoi(116,k,1/3)<=.05)," 50%=58, P(X>=58)=",duoi(116,58,1/3))
print("Ertel 86/116 với 2/3:",116*2/3,round(duoi(116,86,2/3),3))
print("Fisher C(8,4)=",comb(8,4),1/70,"tung 8 lần đúng hết",1/256)
for p,t in((.5,"1/2"),(1/3,"1/3"),(.2,"1/5")):
  for n in(5,8,10,12,16,20,25,30,40,50):
    r=[]
    for a in(.05,.01):
      k=next((k for k in range(n+1) if duoi(n,k,p)<=a),None); r.append((k,round(duoi(n,k,p)*100,2)) if k is not None else None)
    print("NGƯỠNG p=",t,"n=",n,"TB",round(n*p,1),r)
for q in(.6,.7,.8,.9): print("SỨC PHÁT HIỆN tỉ lệ thật",q,{n:round(duoi(n,next(k for k in range(n+1) if duoi(n,k,.5)<=.05),q)*100) for n in(10,20,30,50,100)})
print("20 người cùng thử 5%:",1-.95**20,"với ngưỡng 15/20:",1-(1-duoi(20,15,.5))**20)
print("P đúng k/20:",{k:round(comb(20,k)/2**20*100,2) for k in range(5,16)})
print("P>=12/20",round(duoi(20,12,.5)*100,1),"P>=9",round(duoi(20,9,.5)*100,1),"P(8..12)",round(sum(comb(20,k) for k in range(8,13))/2**20*100,1),"P>=14",round(duoi(20,14,.5)*100,2))
random.seed(2026); a=[random.choice("AB") for _ in range(20)]; b=[random.choice("AB") for _ in range(20)]
print("MÔ PHỎNG đáp án",''.join(a)); print("MÔ PHỎNG trả lời",''.join(b)); print("đúng",sum(x==y for x,y in zip(a,b)))
print("dừng khi đang thắng: thử tới 50, xem sau mỗi lần từ 10, có lúc p<=.05:",end=" ")
random.seed(1);N=20000;c=0
T={n:next(k for k in range(n+1) if duoi(n,k,.5)<=.05) for n in range(10,51)}
for _ in range(N):
  s=0
  for n in range(1,51):
    s+=random.random()<.5
    if n>=10 and s>=T[n]: c+=1;break
print(round(c/N*100,1),"%")
print("50 người đoán 5 lần tung xu đúng hết: mong đợi",50/32,"ít nhất 1:",1-(31/32)**50)
print("16 cốc 13 đúng",duoi(16,13,.5),"thẻ 5 loại 25 lần 9 đúng",duoi(25,9,.2))
# Ghép bản xem: 2 nhóm 5 người, mỗi người chọn 1 trong 5 bản
from itertools import permutations
D=[0]*6
for q in permutations(range(5)): D[sum(i==x for i,x in enumerate(q))]+=1/120
for k in(4,5,6,7): print("ghép 10 người >=",k,": nhị thức",round(duoi(10,k,.2)*100,2),"% ; trường hợp mọi người chọn bản khác nhau",round(sum(D[i]*D[j] for i in range(6) for j in range(6) if i+j>=k)*100,2),"%")
print("P(>=8/20)",round(duoi(20,8,.5)*100,1),"P(>=2/10,1/5)",round(duoi(10,2,.2)*100,1))
import math
print("log: xác suất đoán đúng hết 20",.5**20)
random.seed(3); print("mô phỏng 20.000 người đoán bừa, 20 lần cố định, ngưỡng 15: lọt",sum(sum(random.random()<.5 for _ in range(20))>=15 for _ in range(20000))/200,"%")
print("P(>=15/20 | 0,9) =",round(duoi(20,15,.9)*100,1),"%")
