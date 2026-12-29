# Zywsza, pozytywna intonacja: wyzszy ton i szersza melodia (PSOLA), barwa glosu zostaje
import parselmouth as pm,numpy as np
from parselmouth.praat import call
def ozyw(x,sr=22050,st=1.8,zakres=1.4,lo=65,hi=400):
    s=pm.Sound(x.astype('float64'),sr);m=call(s,'To Manipulation',.01,lo,hi);t=call(m,'Extract pitch tier');n=call(t,'Get number of points')
    if n<3:return x
    P=[(call(t,'Get time from index',i),call(t,'Get value at index',i)) for i in range(1,n+1)]
    f=np.array([p[1] for p in P]);L=12*np.log2(f);med=np.median(L);d=np.clip((L-med)*zakres,-7,9)
    new=2**((med+d+st)/12);call(t,'Remove points between',0,s.duration)
    for (tm,_),v in zip(P,new):call(t,'Add point',tm,float(v))
    call([t,m],'Replace pitch tier');y=call(m,'Get resynthesis (overlap-add)').values[0]
    return y.astype('float32')
def melodia(x,sr=22050):
    f=pm.Sound(x.astype('float64'),sr).to_pitch(.01,65,400).selected_array['frequency'];f=f[f>0];return np.median(f),np.std(12*np.log2(f/np.median(f)))
