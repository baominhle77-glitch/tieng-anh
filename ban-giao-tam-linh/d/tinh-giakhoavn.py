# Tính cho bộ giakhoavn. Chạy: python3 tinh-giakhoavn.py
from datetime import date,timedelta
from math import comb
from collections import Counter
def dr(n,giu=()):
    b=[n]
    while n>9 and n not in giu:
        n=sum(map(int,str(n)));b.append(n)
    return n,b
def tungphan(d,m,y,giu=(11,22,33)):      # rút gọn ngày, tháng, năm riêng rồi cộng
    a=dr(d,giu)[0];b=dr(m,giu)[0];c=dr(y,giu)[0];return dr(a+b+c,giu)[0],(a,b,c,a+b+c)
def motluot(d,m,y,giu=(11,22,33)):       # cộng mọi chữ số một lượt
    s=sum(map(int,f"{d}{m}{y}"));return dr(s,giu)[0],s
def cheiro(d): return dr(d)[0]           # Cheiro: chỉ lấy ngày trong tháng
print("== tld22 ví dụ")
for t in [(30,10,1877),(22,11,1882),(22,1,1860),(1,3,1899),(15,8,1990),(29,9,1992),(28,3,1986),(19,5,1984)]:
    print(t,"từng phần",tungphan(*t),"một lượt",motluot(*t),"Cheiro",cheiro(t[0]))
a=date(1950,1,1);b=date(2019,12,31);n=0;C1=Counter();C2=Counter();kh=0;kc=0;ph=0
while a<=b:
    x=tungphan(a.day,a.month,a.year)[0];y=motluot(a.day,a.month,a.year)[0]
    C1[x]+=1;C2[y]+=1;n+=1;kh+=x!=y;kc+=dr(x)[0]==cheiro(a.day)
    ph+=(dr(x)[0]==dr(y)[0]);a+=timedelta(1)
print("số ngày 1950-2019",n);print("từng phần %",{k:round(100*v/n,2) for k,v in sorted(C1.items())})
print("một lượt %",{k:round(100*v/n,2) for k,v in sorted(C2.items())})
print("hai cách ra số khác nhau %",round(100*kh/n,2),"| rút hết về 1-9 thì trùng %",100*ph/n)
print("số chủ đạo (rút 1-9) trùng số ngày của Cheiro %",round(100*kc/n,2))
def tail(n,p,k): return sum(comb(n,i)*p**i*(1-p)**(n-i) for i in range(k,n+1))
def nguong(n,p,a=.05):
    k=0
    while tail(n,p,k)>a:k+=1
    return k,tail(n,p,k)
print("== thử mù chọn 1 trong 3");
for n in (6,9,12,20,30): k,q=nguong(n,1/3);print(n,"người: kỳ vọng",round(n/3,1),"cần từ",k,"xác suất may rủi",round(100*q,2),"%")
print("12 người đúng 5:",round(100*tail(12,1/3,5),1),"%")
print("Một trong 9 ô, ít nhất 1 người trong 10 thấy trùng nghề:",round(1-(8/9)**10,3))
# thí nghiệm nhiều con số: xác suất ít nhất 1 trong 11 số 'khớp' ngưỡng 5%
print("11 phép so ngưỡng 5%: ít nhất một lần báo nhầm",round(100*(1-.95**11),1),"%")
print("== tld21")
print("10 ngón, 3 loại vân: số tổ hợp",3**10)
print("tương quan r -> phần giải thích r2:",[(r,round(100*r*r,1)) for r in (.1,.2,.3,.45)])
print("chọn 1 trong 2 bản báo cáo:");
for n in (8,10,12,16,20): k,q=nguong(n,.5);print(n,"trẻ: cần từ",k,"xs",round(100*q,2),"%")
print("== tld20: đếm trúng")
print("8 chi tiết mơ hồ, mỗi cái trúng 50%: trúng >=4",round(100*tail(8,.5,4),1),"%; >=1",round(100*tail(8,.5,1),1),"%")
