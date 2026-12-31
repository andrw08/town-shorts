import sys,math,random,subprocess,os,glob
import numpy as np
from PIL import Image,ImageDraw,ImageFont
from multiprocessing import Pool
W,H,FPS=1080,1920,int(os.environ.get('FPS','60'))
cands=[f for p in ['Poppins-Bold.ttf','Poppins-Black.ttf','Lato-Black.ttf','Montserrat*Bold*.ttf','DejaVuSans-Bold.ttf','LiberationSans-Bold.ttf'] for f in glob.glob('/usr/share/fonts/**/'+p,recursive=True)]
FP=cands[0]; _f={}
def F(s):
    return _f.setdefault(s,ImageFont.truetype(FP,s))
def sh(c,k): return tuple(max(0,min(255,int(v*k))) for v in c)
def cl(x): return max(0.,min(1.,x))
def ease(x): x=cl(x); return x*x*(3-2*x)
def pop(x): x=cl(x); return 1+2.2*(x-1)**3+1.2*(x-1)**2
def grad(a,b):
    t=np.linspace(0,1,H)[:,None,None]; g=np.array(a)*(1-t)+np.array(b)*t
    return Image.fromarray(np.broadcast_to(g,(H,W,3)).astype('uint8'))
def box(d,x,y,w,h,z,c):
    k=z*.6
    d.polygon([(x,y),(x+z,y-k),(x+w+z,y-k),(x+w,y)],fill=sh(c,1.22))
    d.polygon([(x+w,y),(x+w+z,y-k),(x+w+z,y+h-k),(x+w,y+h)],fill=sh(c,.68))
    d.rectangle([x,y,x+w,y+h],fill=c)
_bg={}
def sky():
    if 'sky' not in _bg: _bg['sky']=grad((70,160,245),(200,236,255))
    return _bg['sky'].copy()
def cave():
    if 'cave' not in _bg: _bg['cave']=grad((30,22,58),(74,48,110))
    return _bg['cave'].copy()
def scenery(d,t,oy=0):
    for i,(x,y,s) in enumerate([(100,760,1),(720,860,1.3),(420,1650,1.5),(900,1560,.9)]):
        x=(x+t*18*(1+i*.3)+1500*0)%1400-200; y+=oy*.4
        for dx,dy,w,h in [(0,0,200,54),(40,-40,110,50)]:
            box(d,x+dx*s,y+dy*s,w*s,h*s,24*s,(238,246,255))
def plat(d,x,y,w,c=(88,196,96),h=70):
    box(d,x,y,w,h,50,c); box(d,x+14,y+h,w-28,150,40,(140,98,70))
ME=dict(skin=(236,188,150),shirt=(126,84,226),leg=(48,52,92),hat='phones')
NB=dict(skin=(250,206,160),shirt=(245,130,40),leg=(110,74,52),hat='bucket')
C1=dict(skin=(200,150,120),shirt=(220,60,80),leg=(50,50,60),hat='')
C2=dict(skin=(245,210,180),shirt=(40,170,190),leg=(70,60,110),hat='')
C3=dict(skin=(160,115,90),shirt=(240,200,60),leg=(50,80,60),hat='')
def person(img,x,y,p,s=1.,walk=None,arms=0,rot=0,mouth='smile',crown=False,flip=False):
    """x = centre, y = feet"""
    S=560; L=Image.new('RGBA',(S,S)); d=ImageDraw.Draw(L); cx=S/2-10; by=S/2+140
    sw=math.sin(walk*9)*16 if walk is not None else 0
    for sg in(-1,1):
        o=sw*sg; box(d,cx-46+(46 if sg>0 else 0)+o*.6,by-88-abs(o)*.3,44,88,16,p['leg'])
    if arms<.5: box(d,cx-92-sw*.5,by-182,42,92,16,p['skin'])
    else: box(d,cx-92,by-268+math.sin(arms*12)*10,42,92,16,p['skin'])
    box(d,cx-48,by-184,94,96,18,p['shirt'])
    if arms<.5: box(d,cx+50+sw*.5,by-182,42,92,16,p['skin'])
    else: box(d,cx+50,by-268-math.sin(arms*12)*10,42,92,16,p['skin'])
    hx,hy=cx-42,by-268
    box(d,hx,hy,82,78,20,p['skin'])
    k=(30,26,40)
    for ex in(20,52): d.rounded_rectangle([hx+ex,hy+24,hx+ex+11,hy+44],5,fill=k)
    if mouth=='smile': d.arc([hx+22,hy+34,hx+62,hy+64],20,160,fill=k,width=6)
    elif mouth=='sad': d.arc([hx+24,hy+54,hx+60,hy+80],200,340,fill=k,width=6)
    elif mouth=='o': d.ellipse([hx+32,hy+50,hx+52,hy+70],fill=k)
    elif mouth=='laugh': d.pieslice([hx+18,hy+30,hx+66,hy+72],0,180,fill=(150,30,50))
    if p['hat']=='bucket' and not crown:
        box(d,hx-12,hy-6,106,16,24,(60,160,90)); box(d,hx+6,hy-38,70,34,18,(60,160,90))
    if p.get('hair'):
        box(d,hx-6,hy-16,94,26,22,p['hair']); d.rectangle([hx-6,hy+8,hx+8,hy+44],fill=p['hair'])
    if p['hat']=='phones':
        d.arc([hx-10,hy-26,hx+104,hy+70],180,360,fill=(30,30,40),width=12); box(d,hx-16,hy+18,18,40,8,(255,80,140))
    if crown: crownd(d,hx-2,hy-8,96)
    if flip: L=L.transpose(Image.FLIP_LEFT_RIGHT)
    if rot: L=L.rotate(rot,Image.BICUBIC,center=(S/2,S/2))
    if s!=1: L=L.resize((int(S*s),)*2,Image.BICUBIC)
    img.paste(L,(int(x-S*s/2),int(y-(S/2+140)*s)),L)
def crownd(d,x,y,w):
    g=(255,204,40); h=w*.62
    d.polygon([(x,y),(x,y-h),(x+w*.25,y-h*.5),(x+w*.5,y-h*1.15),(x+w*.75,y-h*.5),(x+w,y-h),(x+w,y)],fill=g,outline=(190,130,10),width=4)
    for i in(.25,.5,.75): d.ellipse([x+w*i-6,y-h*.3-6,x+w*i+6,y-h*.3+6],fill=(230,50,90))
def wrap(s,f,mw):
    out=[];cur=''
    for w in s.split():
        n=(cur+' '+w).strip()
        if f.getlength(n.replace('*',''))>mw: out.append(cur);cur=w
        else: cur=n
    return out+[cur]
def caption(img,s,t,y=330,size=84):
    """*word* = yellow"""
    f=F(size); L=wrap(s,f,900); lh=int(size*1.28); k=pop(t/.22) if t<.22 else 1
    T=Image.new('RGBA',(W,lh*len(L)+50)); d=ImageDraw.Draw(T); yy=20
    for l in L:
        x=(W-f.getlength(l.replace('*','')))/2
        for w in l.split():
            c=(255,224,50) if '*' in w else (255,255,255); w=w.replace('*','')
            d.text((x,yy),w,font=f,fill=c,stroke_width=10,stroke_fill=(18,16,34)); x+=f.getlength(w+' ')
        yy+=lh
    if k!=1:
        k=max(.05,k); n=T.resize((int(T.width*k),int(T.height*k))); img.paste(n,(int((W-n.width)/2),int(y+(T.height-n.height)/2)),n)
    else: img.paste(T,(0,y),T)
def bubble(img,s,cx,by,t,size=52,mw=560):
    if t<0: return
    f=F(size); L=wrap(s,f,mw); w=max(f.getlength(l) for l in L)+64; h=len(L)*size*1.3+44
    k=max(.05,pop(t/.18)); w2,h2=w*k,h*k; cx=max(w/2+30,min(W-w/2-30,cx)); d=ImageDraw.Draw(img)
    d.polygon([(cx-22,by-4),(cx+22,by-4),(cx,by+30)],fill=(255,255,255))
    d.rounded_rectangle([cx-w2/2,by-h2,cx+w2/2,by],30,fill=(255,255,255))
    if k>.9:
        for i,l in enumerate(L): d.text((cx-f.getlength(l)/2,by-h+18+i*size*1.3),l,font=f,fill=(28,26,46))
def counter(img,n,t=1):
    d=ImageDraw.Draw(img); s=f'FALLS: {n}'; z=int(62+18*max(0,1-t/.2)); f=F(z); w=f.getlength(s)
    d.rounded_rectangle([W/2-w/2-36,690,W/2+w/2+36,800],28,fill=(226,48,70)); d.text((W/2,745),s,font=f,fill='white',anchor='mm')
GY=1290
def world(t):
    im=sky();d=ImageDraw.Draw(im);scenery(d,t);plat(d,-60,GY,430);plat(d,740,GY,420,(240,150,70));return im,d
def fall(im,u,p=NB):  # u 0..1 : run, hop, drop
    if u<.28: person(im,60+u/.28*250,GY,p,walk=u*3)
    else:
        v=(u-.28)/.72; person(im,310+v*300,GY-520*v+1900*v*v,p,rot=-v*230,arms=1+v,mouth='o')
def s0(t,D):
    im,d=world(t); c=D/3; i=min(2,int(t/c)); u=(t-i*c)/c; fall(im,u); counter(im,45+i,t-i*c)
    caption(im,'This noob fell off the *SAME* *jump* 47 times',1); return im
def crowd(im,t,laugh=True):
    for i,(p,x) in enumerate([(C1,820),(C2,930),(C3,1030)]):
        person(im,x,GY-abs(math.sin(t*8+i))*26*laugh,p,s=.8,mouth='laugh' if laugh else 'smile')
def s1(t,D):
    im,d=world(t); crowd(im,t); person(im,180,GY,NB,mouth='sad')
    bubble(im,'LOL',760,1010,t-.3,56); bubble(im,'so bad',930,900,t-.9,56); bubble(im,'HAHAHA',700,790,t-1.5,56)
    caption(im,'The whole server was *laughing* at him',t);return im
def s2(t,D):
    im,d=world(t); crowd(im,t,False); person(im,130,GY,NB,mouth='sad' if t<2 else 'o')
    u=cl((t-.7)/1.1); person(im,820-u*510,GY-math.sin(u*math.pi)*300,ME,arms=1 if 0<u<1 else 0,flip=True)
    caption(im,'I felt bad, so I went *back* to help',t);return im
def s3(t,D):
    im,d=world(t); person(im,120,GY,NB,mouth='smile' if t>2 else 'o'); person(im,315,GY,ME,flip=True,arms=1+t if t<1.8 else 0)
    if t<2: bubble(im,'jump right at the edge!',400,960,t-.3)
    else: bubble(im,'ok ty :)',150,960,t-2)
    caption(im,'I told him the *trick*',t);return im
def s4(t,D):
    im,d=world(t); person(im,90,GY,ME,mouth='o',s=.95); c=D/3;i=min(2,int(t/c));u=(t-i*c)/c; fall(im,u);counter(im,48+i,t-i*c)
    caption(im,['He fell *again*','And *again*','And *AGAIN*'][i],t-i*c);return im
def dark(im,k): return Image.blend(im,Image.new('RGB',(W,H),(10,8,30)),k)
def s5(t,D):
    im,d=world(t*.3); person(im,250,GY,ME,mouth='o'); im=dark(im,.45*ease(t/.6))
    bubble(im,'found it.',560,1640,t-1.2,84)
    caption(im,'Then he typed *two* *words*',t);return im
def s6(t,D):
    im=sky(); a=cl(t/D); im=Image.blend(im,cave(),ease(a*1.2)); d=ImageDraw.Draw(im); r=random.Random(4)
    for i in range(34):
        x=r.randrange(W);y=(r.randrange(2300)-t*2600)%2300-200;d.rectangle([x,y,x+7,y+r.randrange(90,260)],fill=(225,235,255))
    if t<.7: plat(d,-60,GY-t*2600,430); plat(d,740,GY-t*2600,420,(240,150,70))
    ly=1420+max(0,(D-.7-t))*2600
    if ly<2300: box(d,200,ly,680,70,60,(120,90,170))
    person(im,540+math.sin(t*5)*14,1420 if t>D-.7 else 1330+math.sin(t*9)*14,NB,s=1.15,arms=1+t if t<D-.7 else 0,mouth='smile')
    caption(im,"He wasn't missing the jump. He was *AIMING*",t);return im
def room(t):
    im=cave();d=ImageDraw.Draw(im);r=random.Random(2)
    for i in range(26):
        x,y=r.randrange(W),r.randrange(650,1300);c=sh((120,90,170),.55+.2*math.sin(t*2+i));d.rectangle([x,y,x+18,y+18],fill=c)
    box(d,-60,1420,1200,560,60,(92,68,140));return im,d
def s7(t,D):
    im,d=room(t); o=ease((t-1.1)/1.2)
    box(d,600,860,400,560,40,(66,48,104)); d.rectangle([650,920,950,1420],fill=(255,226,120))
    if o>0: 
        g=Image.new('RGBA',(W,H));q=ImageDraw.Draw(g);q.polygon([(650,1420),(950,1420),(950-300*o,1760),(300-100*o,1760)],fill=(255,226,120,int(90*o)));im.paste(g,(0,0),g);d=ImageDraw.Draw(im)
    h=500*(1-o)
    if h>4: d.rectangle([650,920,950,920+h],fill=(150,60,190)); 
    if h>270: d.ellipse([770,1100+h-500,830,1160+h-500],fill=(255,210,60))
    person(im,150+ease(t/1)*70,1430,ME,walk=t if t<1 else None,mouth='o'); person(im,340+ease(t/1)*90,1430,NB,walk=t if t<1 else None)
    caption(im,'Under the map was a *SECRET* *DOOR*',t);return im
def rays(im,cx,cy,t):
    g=Image.new('RGBA',(W,H));q=ImageDraw.Draw(g)
    for i in range(12):
        a=t*.4+i*math.pi/6;q.polygon([(cx,cy),(cx+1600*math.cos(a),cy+1600*math.sin(a)),(cx+1600*math.cos(a+.24),cy+1600*math.sin(a+.24))],fill=(255,220,90,46))
    im.paste(g,(0,0),g)
def s8(t,D):
    im,d=room(t); rays(im,540,960,t); d=ImageDraw.Draw(im)
    box(d,440,1120,190,300,40,(170,150,210)); crownd(d,455,1060+math.sin(t*3)*14,170)
    k=t-1
    if k>0:
        z=pop(k/.2); d.rounded_rectangle([540-400*z,1510-85*z,540+400*z,1510+85*z],20,fill=(120,78,48),outline=(80,50,30),width=8)
        if z>.9: 
            d.text((540,1478),'FOR THE ONE',font=F(54),fill=(255,236,190),anchor='mm');d.text((540,1545),'WHO COMES BACK',font=F(54),fill=(255,236,190),anchor='mm')
    person(im,180,1420,ME,mouth='o'); person(im,880,1420,NB,flip=True)
    caption(im,'Inside was a *golden* *crown* and a sign',t);return im
def s9(t,D):
    im,d=room(t); person(im,250,1430,ME,s=1.2,mouth='o'); person(im,770,1430,NB,s=1.2,flip=True)
    if t<2.2: bubble(im,'i made this game.',740,1020,t-.6,60)
    else: bubble(im,"you're the first one who ever came back",700,1020,t-2.2,60,620)
    caption(im,'Then the "noob" *told* *me*',t);return im
def s10(t,D):
    im,d=room(t);rays(im,540,1200,t);d=ImageDraw.Draw(im);r=random.Random(9)
    for i in range(70):
        x=r.randrange(W);y=(r.randrange(2000)+t*r.randrange(300,620))%2000-60;d.rectangle([x,y,x+16,y+24],fill=r.choice([(255,90,130),(90,220,255),(255,220,60),(140,240,120)]))
    j=abs(math.sin(t*6))*40; person(im,380,1430-j,ME,s=1.25,arms=1+t,mouth='laugh',crown=True); person(im,740,1430-abs(math.cos(t*6))*40,NB,s=1.25,arms=1+t,mouth='laugh')
    caption(im,'Would *YOU* have gone back?',t,size=96);return im
