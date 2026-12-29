# Lektor: piper, glos mc_speech (CC0, nagrania polskiego lektora) + kontrola zrozumialosci przez Whisper
import warnings;warnings.filterwarnings('ignore')
from piper import PiperVoice,SynthesisConfig
import sherpa_onnx as s,numpy as np,soundfile as sf,json,re,difflib,subprocess
from concurrent.futures import ThreadPoolExecutor
import os
L=json.load(open('tekst.json'));
# kwestie juz nagrane (to samo id i tekst) zostaja bez zmian; NOWE=1 nagrywa wszystko od nowa
OLD={(i['id'],i['cap']):i for i in json.load(open('timeline.json'))['items']} if os.path.exists('timeline.json') and not os.environ.get('NOWE') else {}
PREV=sf.read('voice.wav',dtype='float32')[0] if OLD else None
V=PiperVoice.load('models/v_mc_speech/vits-piper-pl_PL-mc_speech-medium/pl_PL-mc_speech-medium.onnx');SR=44100
W='models/sherpa-onnx-whisper-small/small-'
R=[s.OfflineRecognizer.from_whisper(encoder=W+'encoder.int8.onnx',decoder=W+'decoder.int8.onnx',tokens=W+'tokens.txt',language='pl',num_threads=1) for _ in range(3)]
n=lambda x:re.sub(r'\W','',x.lower())
def hear(r,x):
    st=r.create_stream();st.set_option('max_tokens_per_second','25');st.accept_waveform(22050,np.concatenate([np.zeros(4000,'float32'),x,np.zeros(6000,'float32')]));r.decode_stream(st);return st.result.text
def trim(x):
    e=np.convolve(np.abs(x),np.ones(220)/220,'same');k=np.where(e>.006)[0];return x[max(0,k[0]-400):k[-1]+900]
def one(a):
    k,(id,sc,cap,sp,gap)=a;T=sp or cap;best=None;r=R[k%3]
    for i in range(3):
        x=trim(np.concatenate([c.audio_float_array for c in V.synthesize(T,SynthesisConfig(length_scale=.93,noise_scale=.45,noise_w_scale=.6))]).astype('float32'))
        h=hear(r,x);q=difflib.SequenceMatcher(None,n(h),n(cap)).ratio()
        if best is None or q>best[0]:best=(q,x,h)
        if q>.98:break
    return best
for q in os.environ.get('NAGRAJ','').split(','):OLD={k:v for k,v in OLD.items() if k[0]!=q}  # NAGRAJ=g1,w1 wymusza ponowne nagranie
TODO=[k for k,l in enumerate(L) if (l[0],l[2]) not in OLD]
def lane(j):return [(k,one((k,L[k]))) for k in TODO[j::3]]
with ThreadPoolExecutor(3) as ex:res=dict(sum(ex.map(lane,range(3)),[]))
# bez efektow: tylko glosnosc i zmiana probkowania (obrobka brudzila glos)
def master(x):
    sf.write('raw.wav',np.concatenate([x*(.12/np.sqrt((x**2).mean())),np.zeros(2000,'float32')]),22050)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','raw.wav','-ar',str(SR),'raw2.wav'],check=True)
    return sf.read('raw2.wav',dtype='float32')[0]
pos=.1;buf=np.zeros(SR*180,'float32');out=[]
for k,(id,sc,cap,sp,gap) in enumerate(L):
    if (id,cap) in OLD:
        o=OLD[(id,cap)];d=o['e']-o['s'];y=PREV[int(o['s']*SR):int((o['e']+.04)*SR)]
    else:
        q,x,h=res[k];d=len(x)/22050;y=master(x);print(f"{id} {q:.2f} {d:.2f}s | {h}")
    p=int(pos*SR);buf[p:p+len(y)]+=y;out.append(dict(id=id,scene=sc,cap=cap,s=round(pos,3),e=round(pos+d,3)));pos=round(pos,3)+round(d,3)+gap
sf.write('voice.wav',buf[:int(pos*SR)],SR)
json.dump(dict(dur=round(pos,3),items=out),open('timeline.json','w'),ensure_ascii=False);print('TOTAL',round(pos,2))
