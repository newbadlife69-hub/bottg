# Muzyka i efekty generowane od zera (bez praw osob trzecich) + miks z lektorem
import numpy as np,soundfile as sf,json
SR=44100;tl=json.load(open('timeline.json'));N=int(tl['dur']*SR);C={i['id']:i for i in tl['items']};rng=np.random.default_rng(1)
m=np.zeros(N+SR*3);fx=np.zeros(N+SR*3)
def put(b,t,x,g=1.):
    k=int(max(t,0)*SR)
    if k<N: b[k:k+len(x)]+=x*g
tt=lambda d:np.arange(int(d*SR))/SR
hz=lambda n:440*2**((n-69)/12)
def pluck(n,d=.5): t=tt(d);f=hz(n);return (np.sin(6.283*f*t)+.35*np.sin(12.566*f*t)*np.exp(-t*14)+.12*np.sin(25.13*f*t)*np.exp(-t*25))*np.exp(-t*7)*np.minimum(1,t/.004)
def kick(): t=tt(.3);return np.sin(6.283*(48*t+9*(1-np.exp(-t*30))/3))*np.exp(-t*13)
def hat(): t=tt(.05);return np.diff(rng.normal(size=len(t)),prepend=0)*np.exp(-t*90)
def clap(): t=tt(.16);return np.diff(rng.normal(size=len(t)),prepend=0)*np.exp(-t*28)
def bass(n,d): t=tt(d);f=hz(n);return np.tanh(1.6*np.sin(6.283*f*t))*np.exp(-t*3)*np.minimum(1,t/.006)
def whoosh(d=.42):
    t=tt(d);x=np.cumsum(rng.normal(size=len(t)));x-=np.convolve(x,np.ones(160)/160,'same');x/=np.abs(x).max();return x*np.sin(np.pi*t/d)**2
def pop(f=520): t=tt(.12);return np.sin(6.283*(f*t+f*2.2*t*t))*np.exp(-t*32)
def ding(): return sum(pluck(n,.9)*g for n,g in((84,1),(88,.7),(91,.6)))
def thud(): t=tt(.5);return np.tanh(3*np.sin(6.283*(70*t-30*t*t)))*np.exp(-t*7)
B=60/112;ch=[(57,60,64,69),(53,57,60,65),(60,64,67,72),(55,59,62,67)]
for b in range(int(tl['dur']/B)+1):
    t=b*B;c=ch[b//4%4];put(m,t,kick(),.55);put(m,t+B/2,hat(),.07)
    if b%2:put(m,t,clap(),.09)
    if b%4 in(0,1,3):put(m,t+(B/2 if b%4==1 else 0),bass(c[0]-24,.4),.28)
    for k in range(2):put(m,t+k*B/2,pluck(c[(b*2+k*3)%4]+12),.13)
seen=set()
for i in tl['items']:
    if i['scene'] not in seen:
        seen.add(i['scene'])
        if i['scene']>1:put(fx,i['s']-.35,whoosh(),.5)
s=lambda k:C[k]['s']
a=C['a1'];put(fx,s('a1')+(a['e']-a['s'])*.72,pop(700),.4)
for t in(s('a2')+1.35,s('e1')+1.55,s('i2')+.95,s('f2')+(C['f2']['e']-s('f2'))*.5,s('g2')+1.65):put(fx,t,ding(),.17)
for t in(s('b1')+.75,s('b2'),s('c1')+1.15,s('d1')+.35,s('e1')+.62,s('g2')+.55,s('i1')+.7):put(fx,t,pop(),.32)
put(fx,s('e1')+.9,whoosh(.6),.35)
for k in range(8):put(fx,s('e2')+.05+k*.15,pop(380+k*45),.2);put(fx,s('f1')+.45+k*.2,pop(480+k*50),.17)
put(fx,s('h1')-.05,thud(),.4);put(fx,s('h2')+.75,thud(),.28)
v,_=sf.read('voice.wav');v=np.pad(v,(0,max(0,N-len(v))))[:N];m=m[:N];fx=fx[:N]
env=np.convolve(np.abs(v),np.ones(8820)/8820,'same');duck=1-.55*np.clip(env/.05,0,1)
f=np.ones(N);f[-int(.7*SR):]=np.linspace(1,0,int(.7*SR))
x=v*1.6+(m*.55*duck+fx*.5)*f
sf.write('mix.wav',x/np.abs(x).max()*.9,SR)
vr=np.sqrt((v[env>.02]**2).mean())*1.6;mr=np.sqrt(((m*.55*duck)[env>.02]**2).mean());print('lektor/muzyka dB',20*np.log10(vr/mr))
