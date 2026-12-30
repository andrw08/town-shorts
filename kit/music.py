"""Original background music made from scratch. THEME picks the band, MOOD (per scene) changes how it plays."""
import numpy as np
from scipy.signal import butter,sosfilt,lfilter
SR=44100;hz=lambda n:440*2**((n-69)/12);rng=np.random.default_rng(7)
def env(n,a,d):t=np.arange(n)/SR;return np.minimum(1,t/a)*np.exp(-d*t)*np.minimum(1,(n-np.arange(n))/300)
def T(d):return np.arange(int(d*SR))/SR
def filt(x,k,f):return sosfilt(butter(2,f,k,fs=SR,output='sos'),x)
def pluck(f,d):
    p=int(SR/f);b=np.zeros(int(d*SR));b[:p]=rng.uniform(-1,1,p);a=np.zeros(p+2);a[0]=1;a[p]=-.497;a[p+1]=-.497;x=lfilter([1],a,b);return x*env(len(x),.002,3)
def marimba(f,d):t=T(d);return(np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*4*f*t)*np.exp(-22*t))*env(len(t),.003,7)
def musicbox(f,d):t=T(d);return(np.sin(4*np.pi*f*t)+.4*np.sin(2*np.pi*5.4*f*t)*np.exp(-9*t)+.2*np.sin(2*np.pi*f*t))*env(len(t),.002,4)
def steel(f,d):t=T(d);return(np.sin(2*np.pi*f*t)+.6*np.sin(4*np.pi*f*t+.6*np.sin(2*np.pi*5*t))+.25*np.sin(6.02*np.pi*f*t))*env(len(t),.004,5)
def brass(f,d):t=T(d);x=sum(np.sin(2*np.pi*f*k*t+.1*k*np.sin(2*np.pi*5.5*t))/k for k in range(1,8));return x*np.minimum(1,t/.04)*np.exp(-2*t)*np.minimum(1,(len(t)-np.arange(len(t)))/2000)*.6
def theremin(f,d):t=T(d);return np.sin(2*np.pi*f*t+2.2*np.sin(2*np.pi*5.2*t))*np.minimum(1,t/.12)*np.minimum(1,(len(t)-np.arange(len(t)))/6000)
def organ(f,d):t=T(d);return sum(np.sin(2*np.pi*f*k*t)*a for k,a in((1,.7),(2,.4),(3,.2)))*np.minimum(1,t/.02)*np.minimum(1,(len(t)-np.arange(len(t)))/2500)*.6
def synth(f,d):t=T(d);x=sum(np.sin(2*np.pi*f*k*t)/k for k in(1,3,5,7));return x*env(len(t),.006,4)
def pad(f,d):t=T(d);x=sum(np.sin(2*np.pi*f*(1+e)*t)+.3*np.sin(4*np.pi*f*(1+e)*t) for e in(-.003,.003));return x*np.minimum(1,t/.35)*np.minimum(1,(t[-1]-t)/.4)*.4
def bass(f,d):t=T(d);return(np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t))*env(len(t),.006,3.5)
def kick():t=T(.25);return np.sin(2*np.pi*(45*t+55*(1-np.exp(-28*t))/28*1.8))*np.exp(-13*t)
def snare():x=rng.normal(size=int(.16*SR));return filt(x,'high',1400)*np.exp(-24*T(.16)[:len(x)])*.45
def hat():x=rng.normal(size=int(.05*SR));return filt(x,'high',7000)*np.exp(-75*T(.05)[:len(x)])*.4
def shaker():x=rng.normal(size=int(.07*SR));return filt(x,'high',5000)*np.hanning(len(x))*.3
def sleigh():x=sum(np.sin(2*np.pi*f*T(.16)) for f in(5200,6400,7700));return x*np.exp(-26*T(.16))*.09
# lead, chords, beats per minute, key, drum style, major chords, minor chords
THEMES=dict(
 playful=(marimba,pluck,122,60,'pop'),candy=(musicbox,pluck,118,65,'light'),adventure=(brass,pluck,132,62,'drive'),spooky=(theremin,organ,104,57,'light'),
 beach=(steel,pluck,112,60,'shaker'),winter=(musicbox,pad,108,67,'sleigh'),space=(synth,pad,116,57,'pop'),cozy=(pluck,pad,96,62,'light'),
 robot=(synth,synth,126,60,'drive'),jungle=(marimba,marimba,118,57,'shaker'),magic=(musicbox,pad,110,62,'light'),silly=(marimba,organ,136,60,'pop'))
MAJ=[(0,4,7),(9,12,16),(5,9,12),(7,11,14)];MIN=[(0,3,7),(8,12,15),(5,8,12),(7,10,14)];DARK=[(0,3,7),(1,5,8),(0,3,7),(-1,3,6)]
MEL=dict(j=[7,None,9,12,None,9,7,4, 9,None,12,9,7,None,4,None, 5,None,9,12,14,12,9,None, 7,11,14,None,12,11,7,None],k=[7,None,None,None,3,None,None,None]*4,m=[0,0,None,0,3,None,1,None]*4,s=[0,None,3,None,6,None,3,None, 7,None,6,None,3,None,None,None]*2)
def make(theme,moods,starts,total):
    """moods: one letter per scene (j happy, k sad, m danger, s sneaky). Returns mono music, peak about 1."""
    L,CH,bpm,key,dr=THEMES[theme];N=int(total*SR);a=np.zeros(N+SR*3);q=30/bpm;k=0;t=0.
    def add(t,x,g):i=int(t*SR);a[i:i+len(x)]+=x[:max(0,len(a)-i)]*g
    sc=lambda t:max(i for i in range(len(starts)) if starts[i]<=t+.02)
    while t<total-.05:
        m=moods[sc(t)];bar=(k//8)%4;s=k%8;C={'j':MAJ,'k':MIN,'m':DARK,'s':MIN}[m][bar];g={'j':1,'k':.75,'m':1,'s':.8}[m]
        n=MEL[m][k%32]
        if n is not None:
            if m!='j': n={4:3,9:8,11:10,14:15}.get(n,n)
            add(t,L(hz(key+n+(12 if L in(marimba,pluck,steel,synth) else 0)-(12 if L is brass else 0)),q*(3.2 if L in(theremin,) else 2.4)),.34*g)
        if CH in(pad,organ):
            if s==0:
                for c in C:add(t,CH(hz(key-12+c),q*8),.11*g)
        elif s in((2,3,6,7) if m=='j' else (0,3,6)):
            for c in C:add(t+.008*c/7,CH(hz(key+c),q*2),.12*g)
        if s in((0,3,4,6) if m in'jm' else (0,4)):add(t,bass(hz(key-24+C[0]+(12 if s==6 else 0)),q*1.8),.5*g)
        if m!='k':
            hard=dr=='drive' or m=='m'
            if s in((0,2,4,6) if hard else (0,4)) and (dr!='sleigh' or s==0):add(t,kick(),.55 if dr!='light' else .35)
            if s in(2,6) and dr in('pop','drive') and m!='s':add(t,snare(),.45)
            if dr=='shaker':add(t,shaker(),.4 if k%2 else .25)
            elif dr=='sleigh':add(t,sleigh(),.8 if s%2==0 else .4)
            else:add(t,hat(),.25 if k%2 else .14)
        k+=1;t+=q
    e=int(.11*SR);w=np.zeros(len(a))
    for d,g in((.029,.5),(.043,.4),(.071,.3),(.113,.22),(.17,.14)):i=int(d*SR);w[i:]+=a[:-i]*g
    a=(a+.35*filt(w,'low',3800))[:N];f=int(.6*SR);a[-f:]*=np.linspace(1,0,f)**1.3;return a/np.percentile(np.abs(a),99.7)
def mix(voice,music,under=17,gap=5):
    """Music sits `under` dB below the voice while someone talks and comes up `gap` dB in the pauses. Speech band is thinned too."""
    e=np.convolve(np.abs(voice)[::200],np.ones(20)/20,'same');talk=(e>.02).astype(float);r=np.zeros_like(talk);y=0
    for i,v in enumerate(talk):y=max(v,y-200/SR/.35) if v<y else min(v,y+200/SR/.06);r[i]=y
    r=np.interp(np.arange(len(voice)),np.arange(len(r))*200,r)
    m=music-.45*filt(music,'band',[1200,4200]);rms=lambda x,k:np.sqrt((x[k]**2).mean());k=r>.9
    base=rms(voice,k)/rms(m,k)*10**(-under/20);out=m*base*10**(gap*(1-r)/20)
    return out,20*np.log10(rms(voice,k)/rms(out,k))
