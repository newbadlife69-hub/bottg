# Muzyka i efekty generowane od zera, miks z lektorem
import numpy as np,soundfile as sf,json
SR=44100;tl=json.load(open('timeline.json'));N=int(tl['dur']*SR);C={i['id']:i for i in tl['items']};rng=np.random.default_rng(3)
m=np.zeros((N+SR*8,2));fx=np.zeros((N+SR*8,2));tt=lambda d:np.arange(int(d*SR))/SR;hz=lambda n:440*2**((n-69)/12)
def put(b,t,x,g=1.,pan=0.):
    k=int(max(t,0)*SR)
    if k<N:e=min(len(x),len(b)-k);b[k:k+e,0]+=x[:e]*g*(1-pan)**.5;b[k:k+e,1]+=x[:e]*g*(1+pan)**.5
def pad(n,d,det=0):
    t=tt(d);f=hz(n)*(1+det);x=sum(np.sin(6.2832*f*h*t+h*det*900)/h**2.1 for h in range(1,7));return x*np.minimum(1,t/1.2)*np.minimum(1,(d-t)/1.4)*(1+.12*np.sin(6.28*.23*t))
def keys(n,d=2.2):t=tt(d);f=hz(n);return(np.sin(6.2832*f*t+1.1*np.exp(-t*5)*np.sin(12.566*f*t)))*np.exp(-t*2.6)*np.minimum(1,t/.006)
def kick():t=tt(.4);return np.sin(6.2832*(44*t+2.4*(1-np.exp(-t*28))))*np.exp(-t*9)*np.minimum(1,t/.002)
def sub(n,d):t=tt(d);return np.sin(6.2832*hz(n)*t)*np.minimum(1,t/.02)*np.exp(-t*1.4)*np.minimum(1,(d-t)/.05)
def noise(d,lo,hi):
    n=int(d*SR);X=np.fft.rfft(rng.normal(size=n));f=np.fft.rfftfreq(n,1/SR);X*=np.exp(-((np.log(f+1)-np.log((lo*hi)**.5))/np.log(hi/lo)*2)**2);x=np.fft.irfft(X,n);return x/np.abs(x).max()
def air(d=.9):x=noise(d,500,3000);return x*np.sin(np.pi*np.linspace(0,1,len(x)))**2.5
def tick(f=1900):t=tt(.05);return np.sin(6.2832*f*t)*np.exp(-t*110)
def bell(n):t=tt(1.8);f=hz(n);return(np.sin(6.2832*f*t)+.4*np.sin(6.2832*2.01*f*t)*np.exp(-t*4))*np.exp(-t*3.2)*np.minimum(1,t/.004)
def riser(d):t=tt(d);k=t/d;return(noise(d,300,2500)*.35+np.sin(6.2832*np.cumsum(150+520*k**2)/SR)*.4)*k**2*np.minimum(1,(d-t)/.05)
def boom():t=tt(1.8);return np.sin(6.2832*(38*t+3*(1-np.exp(-t*16))))*np.exp(-t*2.8)
B=60/92;ch=[(50,57,60,65),(46,53,58,62),(53,57,60,65),(48,55,60,64)]
for b in range(int(tl['dur']/B)+1):
    t=b*B;c=ch[b//8%4]
    if b%8==0:
        for j,n in enumerate(c):put(m,t,pad(n,8*B+1.2,.0015),.05,-.5);put(m,t,pad(n,8*B+1.2,-.0015),.05,.5)
    if b>=4 and b%2==0:put(m,t,kick(),.42);put(m,t,sub(c[0]-12,B*1.7),.24)
    if b>=4:put(m,t+B/2,noise(.05,6000,12000)*np.exp(-tt(.05)*80),.035,.3)
    for o,j in((0,3),(.75,1)):
        if b%2==0:put(m,t+o*B,keys(c[j]+12),.07,.35 if j==1 else -.35)
S=lambda k:C[k]['s'];E=lambda k:C[k]['e'];seen=set()
for i in tl['items']:
    if i['scene'] not in seen:
        seen.add(i['scene']);i['scene']>1 and put(fx,i['s']-.6,air(),.22)
put(fx,.35,riser(2.1),.3);put(fx,2.45,bell(81),.16);put(fx,2.45,bell(88),.09)
d=E('c2')-S('c2')+.05;put(fx,S('c2')-.35,riser(d),.34);put(fx,S('c2')-.35+d,bell(81),.16);put(fx,S('c2')-.35+d,bell(88),.1)
for o in(.5,1.05,1.6):put(fx,S('d1')+o,bell(76),.09)
put(fx,S('b2')-.05,boom(),.25);put(fx,S('g2')-.1,boom(),.3)
put(fx,S('w1')-.05,boom(),.4)
d=E('n2')-S('n2');put(fx,S('n2')-.2,riser(d),.3);put(fx,E('n2')-.15,bell(81),.14);put(fx,E('n2')-.15,bell(88),.08)
for k in range(70):put(fx,S('n2')+.3+k/70*d,noise(.09,1500,6000)*np.exp(-tt(.09)*45),.05,(k*7%11-5)/7)
for k in range(3):put(fx,S('h2')+.35+k*.3,tick(1700),.12)
put(fx,S('h2')+2.1,bell(81),.1)
put(fx,S('i1')+.7,bell(81),.1);put(fx,S('i1')+1.7,bell(88),.07)
v,_=sf.read('voice.wav');v=np.pad(v,(0,max(0,N-len(v))))[:N];v/=np.sqrt((v[np.abs(v)>.01]**2).mean())/.13;m=m[:N];fx=fx[:N]
env=np.convolve(np.abs(v),np.ones(11025)/11025,'same');duck=(1-.45*np.clip(env/.05,0,1))[:,None];f=np.ones(N);f[-SR:]=np.linspace(1,0,SR)
m/=np.sqrt((m**2).mean());bg=(m*.042*duck+fx*.42)*f[:,None];x=v[:,None]+bg
sf.write('mix.wav',x/np.abs(x).max()*.9,SR)
