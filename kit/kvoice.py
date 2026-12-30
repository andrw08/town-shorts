import numpy as np,onnxruntime as ort,json,ctypes as C
import voice as F,os
KK=os.environ.get('KOKORO_DIR',os.path.join(os.path.dirname(os.path.abspath(__file__)),'kk',''))
V={";":1,":":2,",":3,".":4,"!":5,"?":6,"—":9,"…":10,'"':11," ":16,"A":24,"I":25,"O":31,"Q":33,"T":36,"W":39,"Y":41,"ᵊ":42,"b":44,"d":46,"f":48,"h":50,"i":51,"j":52,"k":53,"l":54,"m":55,"n":56,"p":58,"s":61,"t":62,"u":63,"v":64,"w":65,"z":68,"ɑ":69,"æ":72,"ɔ":76,"ð":81,"ʤ":82,"ə":83,"ɛ":86,"ɜ":87,"ɡ":92,"ɪ":102,"ŋ":112,"θ":119,"ɹ":123,"ɾ":125,"ʃ":131,"ʧ":133,"ʊ":135,"ʌ":138,"ʒ":147,"ˈ":156,"ˌ":157}
try:
    v=json.load(open(KK+'config.json'))['vocab'];bad={k for k in V if v.get(k)!=V[k]};assert not bad,bad;print('vocab verified')
except (ValueError,KeyError,FileNotFoundError) as e: print('vocab file unavailable',type(e).__name__)
M=dict(aa='ɑ',ae='æ',ah='ʌ',ao='ɔ',aw='W',ax='ə',ay='I',b='b',ch='ʧ',d='d',dh='ð',eh='ɛ',ey='A',f='f',g='ɡ',hh='h',ih='ɪ',iy='i',jh='ʤ',k='k',l='l',m='m',n='n',ng='ŋ',ow='O',oy='Y',p='p',r='ɹ',s='s',sh='ʃ',t='t',th='θ',uh='ʊ',uw='u',v='v',w='w',y='j',z='z',zh='ʒ',dx='ɾ')
VO=set('aa ae ah ao aw ax ay eh er ey ih iy ow oy uh uw axr'.split())
WEAK=set("a an the and to of in on at it is was for my me we he i so but they their our you that as from with be him his she them us have would had can there's".split())
OV={'every':'ˈɛvɹi','everybody':'ˈɛvɹibˌɑdi','tomato':'təmˈATO'}
def words(t):
    u=F.synth(t.encode(),F.V);seg=F.head(F.rel(u,b'Segment'));out=[];last=None
    w=F.head(F.rel(u,b'Word'));W=[]
    while w: W.append([F.fs(w,b'name').decode(),'' ,None]);w=F.nxt(w)
    k=-1;prev=None
    while seg:
        p=F.fs(seg,b'name').decode()
        if p!='pau':
            pos=F.fs(seg,b'R:SylStructure.p.name').decode();sy=F.fs(seg,b'R:SylStructure.parent.R:Syllable.p.name')
            newsyl=pos=='0';wfirst=newsyl and F.fs(seg,b'R:SylStructure.parent.R:SylStructure.p.R:SylStructure.daughter1.name').decode()=='0'
            if wfirst: k+=1
            st=F.fs(seg,b'R:SylStructure.parent.stress').decode()=='1'
            nm=W[k][0].lower();s='ˈ' if st and p in VO and nm not in WEAK else ''
            W[k][1]+=s+(('ɜɹ' if st else 'əɹ') if p in('er','axr') else M[p])
        seg=F.nxt(seg)
    assert k==len(W)-1,(t,k,len(W));r=[]
    for a in W:
        if a[0].startswith("'") and r: r[-1][0]+=a[0];r[-1][1]+=a[1]
        else: r.append(a)
    return [(a[0],a[1]) for a in r]
def ph(text):
    tk=text.split();ws=words(text);assert len(tk)==len(ws),(tk,[w[0] for w in ws]);o=[]
    for a,(n,p) in zip(tk,ws):
        p=OV.get(a.lower().strip('.,!?'),p);o.append(p+(a[-1] if a[-1] in '.,!?' else ''))
    return ' '.join(o)
S=None
def tts(text,mix,speed=1.):
    global S,N
    if S is None: S=ort.InferenceSession(''+KK+'kokoro-v1.0.fp16.onnx',providers=['CPUExecutionProvider']);N=np.load(''+KK+'voices-v1.0.bin',allow_pickle=False)
    p=ph(text);ids=[V[c] for c in p];st=sum(N[k][len(ids)]*w for k,w in mix.items()).astype(np.float32).reshape(1,256);nm=[i.name for i in S.get_inputs()]
    return S.run(None,{nm[0]:np.array([[0]+ids+[0]],dtype=np.int64),nm[1]:st,nm[2]:np.array([speed],dtype=np.float32 if 'float' in S.get_inputs()[2].type else np.int32)})[0].ravel(),p
