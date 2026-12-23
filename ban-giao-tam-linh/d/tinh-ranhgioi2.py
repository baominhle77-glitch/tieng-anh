# Tính toán cho bài tld4, tld5. Chạy: python3 tinh-ranhgioi2.py
import random, math
from statistics import NormalDist
Z=NormalDist()
print("== tld4 ==")
# sinh nhật trùng trong nhóm 23
p=1
for i in range(23): p*=(365-i)/365
print("23 người, có ít nhất hai người trùng ngày sinh:",round(1-p,4))
# trùng đúng MỘT ngày cho trước
print("23 người, có người trùng ngày sinh với bạn:",round(1-(364/365)**23,4))
# mơ thấy người thân mất rồi trùng: mô hình minh hoạ
for N in (100_000_000,):
    print("việc 1 phần triệu mỗi ngày, 100 triệu người: trung bình",N*1e-6,"người mỗi ngày;",N*1e-6*365,"lượt mỗi năm")
print("mỗi đêm 1/10000 giấc mơ trùng, 365 đêm: ít nhất một lần",round(1-(1-1e-4)**365,4),"; 100 triệu người:",round(1e8*(1-(1-1e-4)**365)))
# 1024 người đoán 10 trận
print("1024 người đoán hú hoạ 10 trận: đúng cả 10 trung bình",1024/2**10,"; không ai đúng hết xác suất",round((1-1/1024)**1024,3))
for i in range(11): print(i,1024//2**i,end=" | ")
print()
# bảng 2x2 giấc mơ
a,b,c,d=6,54,14,126
print("bảng:",a,b,c,d,"có mơ:",a/(a+b),"không mơ:",c/(c+d))
# hồi quy về trung bình, mô phỏng
random.seed(20261224)
R=[(random.gauss(50,7),) for _ in range(100000)]
L=[(t[0]+random.gauss(0,7),t[0]+random.gauss(0,7)) for t in R]
nang=[x for x in L if x[0]>=65]
print("hồi quy: số người điểm>=65 lần đầu",len(nang),"TB lần 1",round(sum(x[0] for x in nang)/len(nang),1),"TB lần 2",round(sum(x[1] for x in nang)/len(nang),1), "tỉ lệ giảm",round(sum(x[1]<x[0] for x in nang)/len(nang),3))
# tung 20 đồng xu: chuỗi >=4 giống nhau
def run(s):
    m=k=1
    for i in range(1,len(s)):
        k=k+1 if s[i]==s[i-1] else 1; m=max(m,k)
    return m
for L0 in (4,5):
    print("20 lần tung, chuỗi dài nhất >=",L0,":",round(sum(run([(n>>i)&1 for i in range(20)])>=L0 for n in range(2**20))/2**20,4))
print("== tld5 ==")
def nhi(k,n,p=.5): return sum(math.exp(math.lgamma(n+1)-math.lgamma(i+1)-math.lgamma(n-i+1)+i*math.log(p)+(n-i)*math.log(1-p)) for i in range(k,n+1))
print("P(>=8/10)",nhi(8,10),"P(>=80/100)",nhi(80,100),"P(>=60/100)",round(nhi(60,100),4))
for k,n in ((8,10),(53,100),(531,1000),(5310,10000)):
    q=k/n; print(k,n,"KTC95 xấp xỉ",round(q-1.96*math.sqrt(.25/n),3),round(q+1.96*math.sqrt(.25/n),3),"p một phía",round(nhi(k,n),4))
for m in (1,5,8,20): print("làm",m,"phép thử, có ít nhất một p<0,05:",round(1-.95**m,3))
# Bem TN1: 100 người, 36 lượt hình? KTC từ 53,1%
t=2.51
from math import sqrt
se=3.1/t
print("Bem TN1: sai số chuẩn ngầm",round(se,3),"KTC95 (t=1,984)",round(53.1-1.984*se,2),round(53.1+1.984*se,2),"d",round(t/10,3))
# Kekecs
n=37836
h=.4989
s=math.sqrt(.25/n)
print("Kekecs: sai số chuẩn",round(100*s,3),"KTC95",round(100*(h-1.96*s),2),round(100*(h+1.96*s),2),"số lượt đúng ~",round(h*n), "cách 50%:",round((h-.5)/s,2),"sai số chuẩn; cách 53,1:",round((h-.531)/s,1))
# cỡ mẫu cần
for d in (.2,.25,.5):
    z=(Z.inv_cdf(.95)+Z.inv_cdf(.8))/d; print("d",d,"một nhóm, một phía 5%, lực 80%: n",math.ceil(z*z))
print("lực thật để bắt 53,1% so 50% với n lượt:",[(n,round(1-Z.cdf(1.645-(.031)/math.sqrt(.25/n)),2)) for n in (100,500,1560,3000,6000)])
# mô phỏng giấu kết quả: 1000 nghiên cứu, không có hiệu ứng, n=40, chỉ đăng p<.05
random.seed(7)
ds=[]
for _ in range(1000):
    x=random.gauss(0,1/math.sqrt(40)); ds.append(x)
dang=[x for x in ds if x*math.sqrt(40)>1.645]
print("1000 nghiên cứu rỗng n=40: đăng",len(dang),"d TB được đăng",round(sum(dang)/len(dang),2),"d TB tất cả",round(sum(ds)/1000,3))
