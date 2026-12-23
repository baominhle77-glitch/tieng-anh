# Ma trận nước/vùng/dân tộc x mảng. Chạy: python3 lo-hong.py > in tóm tắt, ghi ma-tran.tsv
import re,glob,unicodedata,collections
D='/mnt/project-files/danh-muc/';O='/mnt/project-files/tam-linh-bai/'
KHU='''ĐNA|Brunei:brunei;Singapore:singapor;Malaysia:malay,mã lai,sabah,sarawak;Indonesia:indones,java,bali,sumatra,sunda,dayak,toraja,batak;Philippines:philippin,tagalog,visaya,igorot,ifugao;Đông Timor:timor;Thái Lan:thái lan,thailand,thai;Lào:lào,laos,lao;Campuchia:campuchia,khmer,cambodia;Myanmar:myanmar,miến,burm;Hmông/Miêu:hmong,h'mông,hmông,miao
ĐÁ|Trung Quốc:trung hoa,trung quốc,chin,đạo giáo;Đài Loan:đài loan,taiwan;Hồng Kông:hồng kông,hong kong;Ma Cao:macau,ma cao;Nhật Bản:nhật,japan,shinto,thần đạo;Hàn Quốc:hàn quốc,triều tiên,korea;Mông Cổ:mông cổ,mongol,buryat;Tây Tạng:tây tạng,tibet;Ryukyu:ryukyu,okinawa;Ainu:ainu;Mãn Châu:manchu,mãn
NÁ|Ấn Độ:ấn độ,india,hindu,ấn giáo;Sri Lanka:sri lanka,sinhal;Nepal:nepal,newar;Bhutan:bhutan;Bangladesh:bangla,bengal;Pakistan:pakistan,sindh,kalash;Maldives:maldiv;Afghanistan:afghan,nuristan,pashtun
TrÁ|Kazakhstan:kazakh;Kyrgyzstan:kyrgyz;Uzbekistan:uzbek;Turkmenistan:turkmen;Tajikistan:tajik;Duy Ngô Nhĩ:uyghur,duy ngô nhĩ;Siberia:siberia,yakut,evenk,tuva,altai,nenets,chukchi
TĐ|Iran:iran,ba tư,persia;Iraq:iraq,lưỡng hà,mesopotam,mandae;Syria:syria;Lebanon:lebanon,druze;Israel/Do Thái:israel,do thái,jew,kabbal;Palestine:palestin;Jordan:jordan;Ả Rập Saudi:saudi,ả rập,arab;Yemen:yemen;Oman:oman;UAE:emirat,uae;Qatar:qatar;Bahrain:bahrain;Kuwait:kuwait;Thổ Nhĩ Kỳ:thổ nhĩ kỳ,turk,anatol,alevi;Kurd:kurd,yazidi,yarsan;Armenia:armen;Gruzia:gruzia,georgia;Azerbaijan:azerbai;Síp:síp,cyprus
BPhi|Ai Cập:ai cập,egypt,copt;Libya:libya;Tunisia:tunis;Algeria:alger;Maroc:maroc,morocc,gnawa;Berber:berber,amazigh;Sudan:sudan,nubia,dinka,nuer;Mauritania:mauritan
TPhi|Nigeria:nigeria,yoruba,igbo,hausa;Benin:benin,fon,dahomey;Togo:togo,ewe;Ghana:ghana,akan,ashanti;Bờ Biển Ngà:ivor,bờ biển ngà,baoulé,senufo;Senegal:senegal,serer,wolof;Gambia:gambia;Mali:mali,dogon,bambara;Burkina Faso:burkina,mossi,lobi;Niger:niger;Guinea:guinea;Sierra Leone:sierra leone,mende;Liberia:liberia;Cabo Verde:cape verd,cabo verde
TrPhi|Cameroon:cameroon,mambila;Gabon:gabon,bwiti,fang;Congo:congo,kongo,luba,lingala;Trung Phi:central african,trung phi,azande,zande;Tchad:chad,tchad;Angola:angola,chokwe;Guinea Xích Đạo:equatorial guinea,bubi;Rwanda:rwanda;Burundi:burundi;Pygmy:pygm,mbuti,baka
ĐPhi|Kenya:kenya,kikuyu,luo,maasai,kamba;Tanzania:tanzan,chagga,sukuma;Uganda:uganda,baganda,acholi;Ethiopia:ethiop,oromo;Eritrea:eritrea;Somalia:somali;Djibouti:djibouti;Madagascar:madagas,malagas,sikidy;Mauritius:mauriti;Comoros:comor
NPhi|Nam Phi:south africa,nam phi,zulu,xhosa,venda,sotho;Zimbabwe:zimbabw,shona,ndebele;Zambia:zambia,bemba,lozi;Malawi:malawi,chewa;Mozambique:mozambi;Botswana:botswan,tswana;Namibia:namibia,himba,herero;San (Bushmen):bushm,san people,khoi;Lesotho:lesotho;Eswatini:eswatin,swazi
TÂu|Anh:english,britain,british,england;Scotland:scot;Wales:welsh,wales;Ireland:irish,ireland,celt;Pháp:pháp quốc,france,french,breton;Đức:german,nước đức;Hà Lan:dutch,netherland,hà lan;Bỉ:belg;Thuỵ Sĩ:swiss,switz,thuỵ sĩ;Áo:austria;Luxembourg:luxemb
NÂu|Ý:ital,nước ý;Tây Ban Nha:spain,spanish,tây ban nha,catal,galici;Basque:basque;Bồ Đào Nha:portug,bồ đào nha;Hy Lạp:greek,greece,hy lạp;La Mã:roman,la mã;Malta:malta,maltese;Sardinia:sardin;Albania:alban;Bosnia:bosni;Serbia:serb;Croatia:croat;Slovenia:sloven;Bắc Macedonia:macedon;Montenegro:montenegr
BÂu|Thuỵ Điển:swed,thuỵ điển;Na Uy:norw,na uy;Đan Mạch:danish,denmark,đan mạch;Phần Lan:finn,finland,phần lan;Iceland:iceland;Sámi:sami,sámi;Estonia:eston;Latvia:latvia;Litva:lithuan,litva;Bắc Âu cổ:norse,bắc âu
ĐÂu|Nga:russia,nga;Ukraina:ukrain;Belarus:belarus;Ba Lan:poland,polish,ba lan;Séc:czech,séc;Slovakia:slovak;Hungary:hungar;Romania:roman​ia,romania,rumani;Moldova:moldov;Bulgaria:bulgar;Roma/Digan:romani,gypsy,di-gan,digan;Slav cổ:slav;Mari/Udmurt/Komi:mari native,udmurt,komi,mordv;Kavkaz:caucas,ossetia,abkhaz,circass,chechen
BMỹ|Hoa Kỳ:hoa kỳ,american,united states;Canada:canad;Navajo:navajo,diné;Lakota/Sioux:lakota,sioux,dakota;Hopi/Pueblo:hopi,pueblo,zuni;Cherokee:cherokee;Iroquois:iroquois,haudenos,seneca;Ojibwe/Algonquin:ojibw,anishin,algonqu;Apache:apache;Tây Bắc Thái Bình Dương:haida,tlingit,kwakiu;Inuit/Bắc Cực:inuit,eskimo,yupik,greenland;Appalachia/Ozark:appalach,ozark;Hoodoo người Mỹ gốc Phi:hoodoo,rootwork
TrMỹ|Mexico:mexic,aztec,nahua;Guatemala/Maya:guatemal,maya;Belize:belize;Honduras:hondur,garifuna;El Salvador:salvador;Nicaragua:nicarag,miskito;Costa Rica:costa rica,bribri;Panama:panama,guna,kuna;Huichol:huichol,wixá;Cuba:cuba,santer,palo;Haiti:haiti,vodou;Jamaica:jamaica,rasta,obeah,kumina;Dominica CH:dominican;Puerto Rico:puerto ric,taíno,taino;Trinidad và Tobago:trinidad;Bahamas/Barbados:bahama,barbad
NMỹ|Brazil:brazil,candombl,umbanda;Peru:peru,inca,shipibo;Bolivia:bolivia,aymara,quechua;Ecuador:ecuador,shuar;Colombia:colombia,muisca,kogi;Venezuela:venezuel,lionza,yanomam,warao;Guyana/Suriname:guyana,surinam,winti;Chile:chile,mapuche;Argentina:argentin,selk;Paraguay:paragua,guaran;Uruguay:urugua;Amazon:amazon,ayahuasca
CĐD|Thổ dân Úc:aborig,thổ dân úc,yolngu,dreamtime;Úc/New Zealand hiện đại:australia,new zealand;Māori:maori,māori;Hawaii:hawai;Samoa:samoa;Tonga:tonga;Fiji:fiji;Tahiti:tahiti;Đảo Phục Sinh:rapa nui,easter island;Papua New Guinea:papua,trobriand;Tây Papua:asmat,west papua;Solomon:solomon;Vanuatu:vanuatu,john frum;Kiribati:kiribat;Micronesia:micrones,yap,palau,nauru,chamorro'''
COT={'Tôn giáo':r'tôn giáo|giáo hội|hệ phái|thần học|religio|church|kitô|hồi giáo|phật giáo|dòng tu|kinh sách|đạo mới',
'Bản địa':r'bản địa|tín ngưỡng|indigenous|folk|dân gian|traditional',
'Bói toán':r'bói|chiêm tinh|mancy|divinat|astrolog|mệnh lý|lịch|tử vi|sấm',
'Pháp thuật, bùa':r'pháp thuật|bùa|ma thuật|magic|phù thủy|witch|phép|hộ mệnh|amulet|lời nguyền',
'Đồng cốt':r'đồng cốt|shaman|nhập hồn|lên đồng|gọi hồn|medium|possess|then,|thầy cúng',
'Ma quỷ, tang ma':r'ma quỷ|hồn ma|ghost|tang|funera|linh hồn|bên kia|tổ tiên|demon|yêu quái|linh thể',
'Lễ hội, nghi lễ':r'lễ hội|nghi lễ|festival|hành hương|lễ|múa thiêng|nơi linh thiêng',
'Chữa lành':r'chữa lành|heal|y học|medicine|khí công|thiền|yoga|trị',
'Thần thoại':r'thần thoại|mytholog|thần linh|vị thần|goddess|god',
'Hiện đại':r'mới|new relig|neo|tân ngoại giáo|ufo|hiện đại|new age|cận tâm'}
def n(s):return unicodedata.normalize('NFC',s).lower().replace('\u200b','')
it=[]
for f in sorted(glob.glob(D+'?-*.txt')+glob.glob(D+'??-*.txt')):
    h2=h3=''
    for l in open(f,encoding='utf8'):
        l=l.rstrip('\n')
        if l.startswith('## '):h2=n(l[3:].rsplit('|',1)[0]);h3=''
        elif l.startswith('### '):h3=n(l[4:].rsplit('|',1)[0])
        elif re.match(r'--? ',l):it.append((n(l.lstrip('- ').rsplit('|',1)[0]),h3,h2))
CHAT=set('thai java bali mali niger oman cuba peru inca fang baka kuna guna maya komi palo lobi benin roman wales haida luba khoi zande tonga timor'.split())
rows=[];CR={k:re.compile(v) for k,v in COT.items()}
for ln in KHU.split('\n'):
    kv,rest=ln.split('|')
    for p in rest.split(';'):
        ten,ks=p.split(':');ks=[k.strip().replace('\u200b','') for k in ks.split(',')]
        rx=re.compile('|'.join(r'(?<!\w)'+re.escape(k)+(r'(?!\w)' if len(k)<=3 or k in CHAT else '') for k in ks))
        c=collections.Counter();t=0
        for a,h3,h2 in it:
            if rx.search(a) or rx.search(h3) or rx.search(h2.split('|')[0]):
                t+=1;p3=a+' '+h3+' '+h2
                for k,r in CR.items():
                    if r.search(p3):c[k]+=1
        rows.append((kv,ten,t,[c[k] for k in COT]))
with open(O+'ma-tran.tsv','w') as g:
    g.write('Vùng\tNước/dân tộc\tTổng\t'+'\t'.join(COT)+'\n')
    for r in rows:g.write(f'{r[0]}\t{r[1]}\t{r[2]}\t'+'\t'.join(map(str,r[3]))+'\n')
print(len(it),'mục;',len(rows),'hàng')
m=[r for r in rows if r[2]<25];m.sort(key=lambda r:r[2])
print('; '.join(f'{r[1]} {r[2]}' for r in m))
