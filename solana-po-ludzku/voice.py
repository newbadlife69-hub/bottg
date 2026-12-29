from tts import *; import numpy as np,soundfile as sf,json,re,sys,os
from concurrent.futures import ThreadPoolExecutor
SID=int(sys.argv[1]) if len(sys.argv)>1 else 7
# id, scena, napis, wymowa(None=jak napis), pauza po
EP=os.environ.get('EP','01'); L=json.load(open(f'tekst-{EP}.json'))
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
sf.write(f'voice-{EP}.wav',np.concatenate(buf),SR); json.dump(dict(dur=round(pos,3),items=out),open(f'timeline-{EP}.json','w'),ensure_ascii=False)
print('TOTAL',pos)
