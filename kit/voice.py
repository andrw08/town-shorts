import ctypes as C,numpy as np,wave,json,sys,math
from scipy.signal import resample_poly,butter,sosfilt
from numba import njit
L='/usr/lib/x86_64-linux-gnu/'
G=lambda n:C.CDLL(L+n,mode=C.RTLD_GLOBAL)
fl=G('libflite.so.1');G('libflite_cmulex.so.1');G('libflite_usenglish.so.1');vl=G('libflite_cmu_us_slt.so.1')
class Wv(C.Structure): _fields_=[('type',C.c_char_p),('sr',C.c_int),('n',C.c_int),('ch',C.c_int),('s',C.POINTER(C.c_short))]
def sig(n,r,*a): f=getattr(fl,n);f.restype=r;f.argtypes=a;return f
vp,cp=C.c_void_p,C.c_char_p
sig('flite_init',C.c_int)();vl.register_cmu_us_slt.restype=vp;vl.register_cmu_us_slt.argtypes=[cp];V=vl.register_cmu_us_slt(None)
synth=sig('flite_synth_text',vp,cp,vp);uw=sig('utt_wave',C.POINTER(Wv),vp);rel=sig('utt_relation',vp,vp,cp);head=sig('relation_head',vp,vp);nxt=sig('item_next',vp,vp);fs=sig('flite_ffeature_string',cp,vp,cp);ff=sig('flite_ffeature_float',C.c_float,vp,cp)
def raw(text):
    u=synth(text.encode(),V);w=uw(u).contents;x=np.ctypeslib.as_array(w.s,(w.n,)).astype(float)/32768;ws=[];i=head(rel(u,b'Word'))
    while i:
        nm=fs(i,b'name').decode();en=ff(i,b'R:SylStructure.daughtern.daughtern.R:Segment.end')
        if nm.startswith("'") and ws: ws[-1]=(ws[-1][0]+nm,ws[-1][1],en)
        else: ws.append((nm,ff(i,b'R:SylStructure.daughter1.daughter1.R:Segment.p.end'),en))
        i=nxt(i)
    return x,w.sr,ws
def f0track(x,sr,hop):
    lp=sosfilt(butter(4,900,fs=sr,output='sos'),x);N=int(.04*sr);out=[];lo,hi=int(sr/330),int(sr/95)
    for c in range(0,len(x),hop):
        s=lp[max(0,c-N//2):c+N//2]
        if len(s)<N or np.sqrt((s**2).mean())<.006: out.append(0);continue
        s=s-s.mean();F=np.fft.rfft(s,4*N);r=np.fft.irfft(abs(F)**2)[:hi+2];r=r/(r[0]+1e-9)/(1-np.arange(hi+2)/N);k=lo+np.argmax(r[lo:hi]);out.append(sr/k if r[k]>.45 else 0)
    f=np.array(out);g=f.copy();v=f[f>0];m=np.median(v)
    for i in range(len(f)):
        if f[i] and f[i]<m*.6: f[i]*=2
        if f[i] and f[i]>m*1.75: f[i]/=2
        w=f[max(0,i-2):i+3];w=w[w>0];g[i]=np.median(w) if f[i] and len(w) else 0
    return g,m
def psola(x,sr,f0,hop,tgt,tmap,gain):
    """tgt(t)=F0 at source time, tmap = source time -> output time knots"""
    marks=[];t=0.
    while t<len(x):
        f=f0[min(len(f0)-1,int(t/hop))];P=sr/f if f else sr*.006
        if f:
            a=int(max(0,t-P*.3));b=int(min(len(x),t+P*.3))
            if b>a+2: t2=a+int(np.argmax(x[a:b])); t=t2 if not marks or t2-marks[-1][0]>P*.5 else t
        marks.append((int(t),P,f>0));t+=P
    mt=np.array([m[0] for m in marks]);sx,ox=tmap;T=ox[-1];y=np.zeros(int(T*sr)+sr//5);o=0.
    while o<T*sr:
        s=np.interp(o/sr,ox,sx)*sr;k=int(np.argmin(abs(mt-s)));c,P,v=marks[k];n=int(P);w=np.hanning(2*n+1)
        a,b=c-n,c+n+1;g=np.zeros(2*n+1);q0=max(0,a);q1=min(len(x),b);g[q0-a:q1-a]=x[q0:q1];st=sr/tgt(s/sr) if v else P
        p=int(o)-n;A=max(0,-p);y[p+A:p+2*n+1]+=(g*w)[A:]*gain(s/sr)*(1 if not v else min(1.15,(st/P)**.5));o+=st
    return y[:int(T*sr)]
# mood: mean F0, F0 range x, speed, final rise(+)/fall(-), loudness
MOOD=dict(hype=(300,1.7,1.12,.18,1.),wow=(325,1.9,1.1,.3,1.),sad=(225,.8,.9,-.22,.8),scary=(235,1.3,1.0,-.05,.9),panic=(345,1.8,1.2,.22,1.),sly=(265,1.6,1.0,.12,.92),ask=(290,1.5,1.0,.5,.95),win=(315,1.9,1.02,.25,1.))
FORM=1.13
def say(text,mood,out):
    clean=text.replace('|','').replace('^','');x,sr,ws=raw(clean);x=x/np.abs(x).max()*.7;hop=int(.005*sr);f0,m=f0track(x,sr,hop)
    fm,rg,sp,end,ld=MOOD[mood];idx=np.where(f0>0)[0];base=np.interp(np.arange(len(f0)),idx,f0[idx]);base=np.convolve(np.pad(base,8,'edge'),np.hanning(17)/np.hanning(17).sum(),'valid')
    toks=text.replace('|',' ').split();emph=[]
    A=ws[0][1];Z=ws[-1][2];bump=np.zeros(len(f0));tt=np.arange(len(f0))*.005;gb=np.zeros(len(f0));kn=[[A,0.]]
    # align tokens to words by letters
    j=0;tw=[]
    for tk in toks:
        n=max(1,1);tw.append((tk,ws[min(j,len(ws)-1)]));j+=1
    for tk,(w,a,b) in tw:
        s=1/sp
        if '^' in tk:
            c=a+(b-a)*.42;bump+=.34*np.exp(-((tt-c)/max(.07,(b-a)*.38))**2);gb+=.28*np.exp(-((tt-c)/max(.08,(b-a)*.5))**2);s*=1.18
        if a>kn[-1][0]+1e-3: kn.append([a,kn[-1][1]+min(.16,(a-kn[-1][0])*.8)])
        kn.append([b,kn[-1][1]+(b-kn[-1][0])*s])
    u=np.clip((tt-A)/(Z-A),0,1);fin=np.clip((u-.8)/.2,0,1)**1.5;lastlen=ws[-1][2]-ws[-1][1]
    wob=.05*np.sin(2*np.pi*2.6*tt)
    F=fm*np.exp(np.log(base/m)*rg+bump*(1 if mood!='sad' else .4)+end*fin-.10*(u-.4)+wob);F=np.clip(F,150,560)/FORM
    kn=np.array(kn);kn[:,1]*=FORM
    y=psola(x,sr,f0,hop,lambda t:F[min(len(F)-1,int(t/.005))],(kn[:,0],kn[:,1]),lambda t:ld*(1+gb[min(len(gb)-1,int(t/.005))]))
    # younger vocal tract: play 13% faster (duration/pitch already compensated), up to 44.1k
    y=np.interp(np.arange(0,len(y)-1,FORM*sr/44100),np.arange(len(y)),y);SR=44100
    y=sosfilt(butter(2,110,'high',fs=SR,output='sos'),y);pres=sosfilt(butter(2,[2400,5200],'band',fs=SR,output='sos'),y);y=y+.55*pres
    y=np.tanh(y/np.abs(y).max()*1.25*ld)/math.tanh(1.25);r=np.sqrt((y**2).mean());y*=min(.95/np.abs(y).max(),.2*ld/r)
    e=int(.008*SR);y[:e]*=np.linspace(0,1,e);y[-e:]*=np.linspace(1,0,e)
    w=wave.open(out,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(y,-1,1)*32767).astype('<i2').tobytes());w.close()
    T=lambda t:float(np.interp(t,kn[:,0],kn[:,1])/FORM)
    v=F[f0>0]*FORM
    if len(ws)!=len(toks): print('MISMATCH',toks,[q[0] for q in ws])
    return dict(d=len(y)/SR,w=[[tk.replace('^',''),T(a),T(b)] for tk,(_,a,b) in tw],f0=[round(m),round(np.median(v)),round(np.percentile(v,5)),round(np.percentile(v,95))])
