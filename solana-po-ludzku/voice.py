from tts import *; import numpy as np,soundfile as sf,json,re,sys
from concurrent.futures import ThreadPoolExecutor
SID=int(sys.argv[1]) if len(sys.argv)>1 else 7
# id, scena, napis, wymowa(None=jak napis), pauza po
L=[("a1",1,"Zamknij oczy. I otwórz.",None,.18),
("a2",1,"W tyle czasu Solana potrafi zatwierdzić przelew.",None,.2),
("b1",2,"A opłata? Zwykle mniej niż grosz.",None,.15),
("b2",2,"Jak to możliwe?",None,.25),
("c1",3,"Wyobraź sobie sklep. Wiele blockchainów to jedna kasa i jedna długa kolejka.","Wyobraź sobie sklep. Wiele blokczejnów to jedna kasa i jedna długa kolejka.",.25),
("d1",4,"Solana otwiera dużo kas naraz.",None,.12),
("d2",4,"Przelewy, które sobie nie przeszkadzają, idą równolegle.",None,.25),
("e1",5,"Klikasz wyślij. Transakcja leci do lidera.",None,.12),
("e2",5,"To komputer, który właśnie układa blok.",None,.25),
("f1",6,"Reszta sieci sprawdza go i głosuje.",None,.12),
("f2",6,"Osiemdziesiąt procent głosów? Gotowe w jednej rundzie.",None,.25),
("g1",7,"Kiedyś ostateczne potwierdzenie trwało prawie trzynaście sekund.",None,.12),
("g2",7,"Dziś, po aktualizacji Alpenglow, zwykle mniej niż pół sekundy.","Dziś, po aktualizacji Alpengloł, zwykle mniej niż pół sekundy.",.3),
("h1",8,"Ale jest haczyk. Solana miała już awarie.",None,.12),
("h2",8,"A wysłanego przelewu nie cofniesz. Zawsze sprawdź cały adres!",None,.3),
("i1",9,"Jak oszuści opróżniają portfele? O tym w następnym odcinku.",None,.12),
("i2",9,"Zaobserwuj, żeby nie przegapić.",None,1.0)]
t=supertonic(4); r=asr(4); SR=44100
def trim(x):
    e=np.convolve(np.abs(x),np.ones(441)/441,'same'); k=np.where(e>.006)[0]; return x[max(0,k[0]-900):k[-1]+1800]
norm=lambda s:re.sub(r'\W','',s.lower())
import difflib
out=[];pos=.12;buf=[np.zeros(int(.12*SR),'float32')]
for id,sc,cap,sp,gap in L:
    best=None
    for tr in range(4):
        x,_=say(t,sp or cap,SID,1.05,12); x=trim(np.array(x,'float32'))
        h=hear(r,x,SR); q=difflib.SequenceMatcher(None,norm(h),norm(cap)).ratio()
        if best is None or q>best[0]: best=(q,x,h)
        if q>.97: break
    q,x,h=best; x=x*(.12/np.sqrt((x**2).mean())); d=len(x)/SR
    print(f"{id} {q:.2f} {d:.2f}s | {h}",flush=True)
    out.append(dict(id=id,scene=sc,cap=cap,s=round(pos,3),e=round(pos+d,3)))
    buf+=[x,np.zeros(int(gap*SR),'float32')]; pos+=d+int(gap*SR)/SR
sf.write('voice.wav',np.concatenate(buf),SR); json.dump(dict(dur=round(pos,3),items=out),open('timeline.json','w'),ensure_ascii=False)
print('TOTAL',pos)
