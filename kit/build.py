"""python3 build.py <story> voice|test|render|final   (stories/<story>.py: TITLE, ST, MOOD, SFX ; stories/<story>.js: F=[...])"""
import sys,os,io,json,wave,base64,subprocess,importlib.util,time
os.chdir(os.path.dirname(os.path.abspath(__file__)));sys.path.insert(0,'.')
from engine import *
name,mode=sys.argv[1:3];sp=importlib.util.spec_from_file_location('st','stories/'+name+'.py');SM=importlib.util.module_from_spec(sp);sp.loader.exec_module(SM);ST=SM.ST;OUT='out_'+name;os.makedirs(OUT,exist_ok=True)
SR=44100;UP=1.07;MIX={'af_bella':.6,'am_puck':.4}
def voice():
    from kvoice import tts,OV;import voice as F;from numba import njit
    OV.update(getattr(SM,'SAY',{}))
    def feat(y,sr):
        y=np.interp(np.arange(0,len(y),sr/16000),np.arange(len(y)),y);y=np.append(y[0],y[1:]-.95*y[:-1]);n=400
        X=np.array([np.abs(np.fft.rfft(y[a:a+n]*np.hanning(n),512))**2 for a in range(0,max(1,len(y)-n),80)]);mel=lambda f:2595*np.log10(1+f/700);e=700*(10**(np.linspace(mel(120),mel(7000),27)/2595)-1);b=np.arange(257)*31.25
        Bk=np.array([np.clip(np.minimum((b-e[k])/(e[k+1]-e[k]),(e[k+2]-b)/(e[k+2]-e[k+1])),0,None) for k in range(25)]);L=np.log(X@Bk.T+1e-7);Q=L@np.cos(np.pi/25*(np.arange(25)[:,None]+.5)*np.arange(1,14));Q=(Q-Q.mean(0))/(Q.std(0)+1e-6);en=L.mean(1);en=(en-en.mean())/en.std();return np.c_[Q,np.gradient(Q,axis=0),en*1.5]
    @njit
    def dtw(D):
        n,m=D.shape;A=np.full((n+1,m+1),1e18);A[0,0]=0
        for i in range(1,n+1):
            for j in range(1,m+1):A[i,j]=D[i-1,j-1]+min(A[i-1,j-1],A[i-1,j]+.6,A[i,j-1]+.6)
        i,j=n,m;p=[(n-1,m-1)]
        while i>1 or j>1:
            a,b,c=A[i-1,j-1],A[i-1,j],A[i,j-1]
            if a<=b and a<=c:i-=1;j-=1
            elif b<=c:i-=1
            else:j-=1
            p.append((i-1,j-1))
        return p[::-1]
    ND=[]
    for i,s in enumerate(ST):
        R=[]
        for j,t in enumerate(s):
            tx=t.replace('|','');v=SM.SPEED.get(i,1.03) if hasattr(SM,'SPEED') else 1.03
            y,p=tts(tx,MIX,v/UP);y=y/np.abs(y).max();en=np.convolve(np.abs(y),np.ones(240)/240,'same');on=np.where(en>.02)[0];y=y[max(0,on[0]-300):on[-1]+900]
            w=wave.open('t.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(round(24000*UP));w.writeframes((y*30000).astype('<i2').tobytes());w.close();f=f'{OUT}/v{i:02}_{j}.wav'
            subprocess.check_call(['ffmpeg','-y','-loglevel','error','-i','t.wav','-af','aresample=44100,highpass=f=90,equalizer=f=3200:t=q:w=1:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=4:release=80:makeup=3,loudnorm=I=-15:TP=-1.5,aresample=44100,afade=t=in:d=0.008','-ac','1','-c:a','pcm_s16le',f])
            w=wave.open(f);y=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768;d=len(y)/SR
            r,sr,ws=F.raw(tx);q0=max(0,ws[0][1]-.02);r=r[int(q0*sr):int((ws[-1][2]+.03)*sr)];A,Bz=feat(r,sr),feat(y,SR);P=np.array(dtw(np.sqrt(((A[:,None]-Bz[None])**2).sum(2))));mp=lambda t:float(np.interp((t-q0)/.005,P[:,0],P[:,1])*.005)
            tk=tx.split();assert len(tk)==len(ws);wt=[[k,mp(a),mp(b)] for k,(_,a,b) in zip(tk,ws)];wt[0][1]=0.;R.append(dict(d=d,w=wt));print(i,j,round(d,2),p,'|',' '.join(f'{k}@{a:.2f}' for k,a,b in wt))
        ND.append(R)
    json.dump(ND,open(OUT+'/nd.json','w'))
if mode=='voice': voice()
ND=json.load(open(OUT+'/nd.json'));DUR=[[q['d'] for q in s] for s in ND];SCD=[];STA=[];HOLD=getattr(SM,'HOLD',{});PRE=getattr(SM,'PRE',{})
for i,q in enumerate(DUR):
    t=.05+PRE.get(i,0);s=[]
    for d in q:s.append(t);t+=d+.08
    STA.append(s);SCD.append(math.ceil((t-.08+.10+HOLD.get(i,0))*FPS)/FPS)
SCD[-1]+=getattr(SM,'TAIL',.5)
rd=lambda f:(lambda w:np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768)(wave.open(f))
ENV=[]
for i in range(len(ST)):
    e=np.zeros(int(SCD[i]*FPS)+3)
    for j in range(len(ST[i])):
        x=np.abs(rd(f'{OUT}/v{i:02}_{j}.wav'))
        for k in range(len(e)):
            a=int((k/FPS-STA[i][j])*SR)
            if 0<=a<len(x):e[k]=x[max(0,a-900):a+900].mean()
    ENV.append(e/e.max())
def cap(img,i,t):
    for j in reversed(range(len(ST[i]))):
        if t>=STA[i][j]-.02 or j==0:break
    ch=[c.split() for c in ST[i][j].split('|')];W2=ND[i][j]['w'];u=t-STA[i][j];n=0
    if getattr(SM,'HOLD',{}).get(i,0)>=1 and j==len(ST[i])-1 and u>W2[-1][1]+1.0:return
    for q,c in enumerate(ch):
        if q==len(ch)-1 or u<W2[n+len(c)][1]-.03:break
        n+=len(c)
    cur=n
    for k in range(len(c)):
        if u>=W2[n+k][1]-.03:cur=n+k
    caption(img,' '.join('*'+w+'*' if n+k==cur else w for k,w in enumerate(c)),max(.05,u-W2[n][1]+.07),y=getattr(SM,'CAPY',{}).get(i,350),size=104)
def page(p):
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.add_script_tag(content=open('eng.js').read()+open('lib.js').read()+open(f'stories/{name}.js').read());return b,g
def shot(g,i,t):
    im=Image.open(io.BytesIO(base64.b64decode(g.evaluate('a=>frame(...a)',[i,t,SCD[i],STA[i],float(ENV[i][int(t*FPS)])])))).convert('RGB');cap(im,i,t);return im
def audio():
    st=np.cumsum([0]+SCD);N=int(st[-1]*SR);m=np.zeros(N);v=np.zeros(N);rng=np.random.default_rng(3)
    def add(a,t,x,g):i=max(0,int(t*SR));x=x[:max(0,N-i)];a[i:i+len(x)]+=x*g
    def tone(f,d,dec=6,f2=None):t=np.arange(int(d*SR))/SR;ph=2*np.pi*np.cumsum(np.linspace(f,f2 or f,len(t)))/SR;return(np.sin(ph)+.25*np.sin(2*ph))*np.exp(-dec*t)*np.minimum(1,t*200)*np.minimum(1,(t[-1]-t)*200)
    n2=lambda n:440*2**((n-69)/12)
    nz=lambda d,dec:rng.normal(size=int(d*SR))*np.exp(-dec*np.arange(int(d*SR))/SR)
    FX=dict(pop=lambda t:add(m,t,tone(600,.1,20,1100),.5),jump=lambda t:add(m,t,tone(280,.25,7,750),.45),boom=lambda t:(add(m,t,tone(75,1.2,2,32),1.),add(m,t,nz(.6,7),.12)),win=lambda t:[add(m,t+a*.08,tone(n2(n),.9,4),.35) for a,n in enumerate((72,76,79,84))],bell=lambda t:[add(m,t+a*.38,tone(880,.8,4)+.5*tone(2217,.8,6),.4) for a in range(3)],splash=lambda t:add(m,t,nz(.8,5),.25),squeak=lambda t:[add(m,t+a,tone(f,.13,5,g),.9) for a,f,g in((0,1150,2350),(.13,2300,1250))],stomp=lambda t:(add(m,t,tone(62,.9,3,30),1.3),add(m,t,nz(.35,12),.18)),whoosh=lambda t:add(m,t,(lambda n:n*np.hanning(len(n)))(rng.normal(size=int(.5*SR))),.16),snore=lambda t:add(m,t,(lambda x:x*np.hanning(len(x)))(np.sign(tone(58,1.0,.1,46))*.3+nz(1.0,.1)*.12),.35),hit=lambda t:(add(m,t,tone(48,2.2,1.3,26),1.8),add(m,t,nz(1.1,4),.3)),rise=lambda t:add(m,t,(lambda x:x*np.linspace(0,1,len(x))**2)(tone(180,1.2,.1,900)),.3),knock=lambda t:[(add(m,t+a,tone(150,.16,26,85),1.5),add(m,t+a,nz(.05,80),.5)) for a in(0,.27,.54)],tap=lambda t:(add(m,t,tone(260,.1,32,150),1.0),add(m,t,nz(.03,120),.35)),click=lambda t:[add(m,t+a,nz(.012,300),.5) for a in(0,.05)],heart=lambda t:[add(m,t+a,tone(56,.22,14,40),g) for a,g in((0,1.3),(.24,.9),(.95,1.3),(1.19,.9))],breath=lambda t:[add(m,t+a,(lambda x:np.convolve(x,np.ones(9)/9,'same')*np.hanning(len(x)))(rng.normal(size=int(d*SR))),g) for a,d,g in((0,.9,.3),(1.05,1.1,.38))],creak=lambda t:add(m,t,(lambda x:x*np.hanning(len(x)))(np.sign(tone(95,.9,.1,140))*.12),.5),tick=lambda t:(add(m,t,tone(1900,.03,90,1400),.5),add(m,t,nz(.012,260),.35)),cheer=lambda t:add(m,t,(lambda x:np.convolve(x,np.ones(5)/5,'same')*np.minimum(1,np.arange(len(x))/SR*4)*np.exp(-1.1*np.arange(len(x))/SR))(rng.normal(size=int(2.6*SR))),.42),kick=lambda t:(add(m,t,tone(120,.16,22,60),1.3),add(m,t,nz(.03,110),.5)),cry=lambda t:[add(m,t+a,tone(620,.3,3,430),.25) for a in(0,.32,.64)],crack=lambda t:[add(m,t+a,nz(.06,60),.4) for a in(0,.09,.15)],fall=lambda t:add(m,t,tone(900,.6,2,140),.35),rumble=lambda t:add(m,t,tone(48,1.8,.8,40),.7),sad=lambda t:add(m,t,tone(320,.6,3,120),.4))
    for i,win,n,turns in getattr(SM,'SPIN',[]):   # wheel clicks, same formula as spinA in lib.js
        last=None
        for q in range(int(SCD[i]*1000)):
            k=math.floor((win*2*np.pi/n+turns*2*np.pi*(1-q/1000/SCD[i])**2.6)*n/(2*np.pi)+.5)
            if last is not None and k!=last:FX['tick'](st[i]+q/1000)
            last=k
    for i,j,off,f in SM.SFX:FX[f](st[i]+STA[i][j]+off)
    for i,r in enumerate(DUR):
        for j in range(len(r)):add(v,st[i]+STA[i][j],rd(f'{OUT}/v{i:02}_{j}.wav'),1.)
    import music;mu,db=music.mix(v,music.make(getattr(SM,'THEME','playful'),SM.MOOD,list(st[:-1]),st[-1]))
    G=np.ones(N)
    for i,off,gn in getattr(SM,'MUSIC',[]): G[int((st[i]+off)*SR):]=gn
    G=np.convolve(np.pad(G,2000,'edge'),np.ones(4001)/4001,'valid')[:N];mu=mu*G;print('music is %.1f dB under the voice'%db)
    a=v+mu+m*.36;a=np.tanh(a);a*=.9/np.abs(a).max()
    w=wave.open(OUT+'/a.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((a*32767).astype('<i2').tobytes());w.close()
if mode=='test':
    from playwright.sync_api import sync_playwright
    pts=[(i,min(SCD[i]-.05,s+DUR[i][j]*.8+.05)) for i in range(len(ST)) for j,s in enumerate(STA[i])]
    with sync_playwright() as p:
        b,g=page(p);t0=time.time();ims=[shot(g,*q) for q in pts]
    print('len',sum(SCD),'s/frame',(time.time()-t0)/len(pts));n=(len(ims)+1)//2
    S=Image.new('RGB',(n*250,2*444))
    for k,m in enumerate(ims):S.paste(m.resize((250,444)),((k%n)*250,(k//n)*444))
    S.save(OUT+'/test.png')
if mode=='render':
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b,g=page(p)
        for i in [int(x) for x in sys.argv[3].split(',')]:
            if os.path.exists(f'{OUT}/s{i:02}.mp4'):continue
            f=subprocess.Popen(f'ffmpeg -y -loglevel error -f rawvideo -pix_fmt rgb24 -s {W}x{H} -r {FPS} -i - -c:v libx264 -crf 19 -preset veryfast -threads 1 -pix_fmt yuv420p {OUT}/tmp{i}.mp4'.split(),stdin=subprocess.PIPE)
            for k in range(round(SCD[i]*FPS)):f.stdin.write(shot(g,i,k/FPS).tobytes())
            f.stdin.close();assert f.wait()==0;os.rename(f'{OUT}/tmp{i}.mp4',f'{OUT}/s{i:02}.mp4')
if mode=='final':
    audio();open(OUT+'/l.txt','w').write(''.join(f"file 's{i:02}.mp4'\n" for i in range(len(ST))))
    subprocess.check_call(f'ffmpeg -y -loglevel error -f concat -i {OUT}/l.txt -i {OUT}/a.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5 -ar 44100 -c:a aac -b:a 192k -movflags +faststart {OUT}/{name}.mp4',shell=True);print(OUT+f'/{name}.mp4',sum(SCD))
