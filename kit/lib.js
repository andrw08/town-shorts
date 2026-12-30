const abs=Math.abs,sin=Math.sin,cos=Math.cos,PI=Math.PI,cl=x=>Math.max(0,Math.min(1,x)),ea=x=>{x=cl(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,m3=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t)),rnd=i=>{const s=sin(i*127.1+3.3)*43758.5453;return s-Math.floor(s)},pop=x=>{x=cl(x);return 1+2.2*(x-1)**3+1.2*(x-1)**2};
const HERO={sk:0xf0c098,sh:0x3c82f0,lg:0x343a66,ha:0x6a3f24},SIS={sk:0xf0c098,sh:0xf0509a,lg:0x7a3ca0,ha:0xf09632,long:1,cape:0xffd23c},NEI={sk:0xb9825f,sh:0xd83a3a,lg:0x3c3c48,ha:0x221f24,big:1},MAIL={sk:0xfad4b0,sh:0x3aa870,lg:0x2a3e54,ha:0xd2aa4c,cap:0x2c6fc4,bag:1},KID={sk:0x9c6e50,sh:0xf2c032,lg:0x46466e,ha:0x1c1a20};
const COL=[[1,.82,.2],[.3,.85,1],[1,.35,.6],[.45,.95,.4]];
function person(x,y,z,p,o={}){let{yaw=0,s=1,walk=null,arm=[0,0],out=.08,mouth='smile',pitch=0,roll=0,t=0,brow=0,chest0=0,hy=0,hp=0}=o;if(p===HERO&&window.TALK!=null&&TALK>.32)mouth=TALK>.62?'laugh':'o';const R=M(T(x,y,z),RY(yaw),RX(pitch),RZ(roll),SC(s)),w=walk==null?0:sin(walk)*.75,bw=p.big?1.75:1.45,k=0x1a1622;
 for(const g of[-1,1]){const L=M(R,T(g*.37,1.5,0),RX(w*g));B(L,0,-.68,0,.68,1.4,.7,p.lg);B(L,0,-1.4,.08,.7,.26,.88,0x2a2430);
  const a=arm[g<0?0:1],A=M(R,T(g*(bw/2+.3),2.82,0),RZ(g*out),RX(-a-w*g*.8));B(A,0,-.35,0,.56,.86,.62,p.sh);B(A,0,-1.05,0,.52,.66,.56,p.sk)}
 B(R,0,2.2,0,bw,1.45,.86,p.sh);B(R,0,1.55,0,bw+.02,.2,.88,0x2a2430,0,.04);
 if(p.cape||o.cape){const c=M(R,T(0,2.85,-.5),RX(.18+sin(t*7)*.1+(pitch?.12:0)));B(c,0,-1.05,0,1.5,2.2,.1,p.cape||o.cape)}
 if(p.bag){B(R,bw/2+.2,1.6,.15,.5,.8,1.1,0x9a6438);B(R,0,2.25,.45,.2,1.5,.06,0x9a6438)}
 if(chest0)glyph(M(R,T(0,2.25,.47),SC(.17)),'0',0xffffff,.3);
 const h=M(R,T(0,2.95,0),RY(hy),RX(hp));B(h,0,.62,0,1.24,1.2,1.16,p.sk,0,.2);
 const bl=((t+x*.37+9)%2.9)<.11;for(const g of[-1,1]){B(h,g*.28,.7,.57,.17,bl?.05:.3,.08,k,0,.07);if(!bl)B(h,g*.28+.04,.78,.61,.06,.08,.04,0xffffff,.6,.02);if(brow)B(M(h,T(g*.28,1.0,.58),RZ(g*brow)),0,0,0,.3,.07,.07,p.ha,0,.03)}
 const q=(n)=>{for(let i=-3;i<=3;i++)B(h,i*.075,.3+n*(i*i)*.014,.58,.13,.085,.06,k,0,.03)};
 if(mouth=='smile')q(1);else if(mouth=='sad')q(-1);else if(mouth=='o')B(h,0,.28,.57,.22,.28,.08,0x501420,0,.1);else{B(h,0,.27,.57,.52,.32,.08,0x641428,0,.1);B(h,0,.4,.6,.42,.08,.05,0xffffff,0,.02)}
 if(p.cap){B(h,0,1.22,0,1.32,.36,1.26,p.cap,0,.12);B(h,0,1.1,.75,1.1,.1,.5,p.cap)}else{B(h,0,1.22,-.02,1.36,.34,1.3,p.ha,0,.12);B(h,.2,1.42,.1,.8,.2,.8,p.ha,0,.09);B(h,.18,1.1,.6,.9,.26,.16,p.ha)}
 B(h,0,.8,-.56,1.34,.9,.24,p.ha,0,.1);for(const g of[-1,1])B(h,g*.63,.92,-.1,.14,.5,.9,p.ha);if(p.long){B(h,0,.1,-.66,1.2,1.5,.3,p.ha,0,.12)}}
const FT={0:'111101101101111',1:'010110010010111',2:'111001111100111',3:'111001111001111',4:'101101111001001',5:'111100111001111',6:'111100111101111',7:'111001001001001',8:'111101111101111',9:'111101111001111','?':'111001011000010','!':'010010010000010',Z:'111001010100111',E:'111100111100111',R:'110101110101101',O:'111101101101111'};
function glyph(m,s,c,em=0,d=1){[...s].forEach((ch,n)=>{const f=FT[ch],x0=(n-(s.length-1)/2)*4;for(let i=0;i<15;i++)if(+f[i])B(m,x0+i%3-1,2-(i/3|0),0,1.04,1.04,d,c,em,.12)})}
function house(m,w,h,d,c,lit,rf=0xc24a3c){B(m,0,h/2,0,w,h,d,c,0,.1);PR(m,0,h+w*.24,0,w+1.1,w*.48,d+1,rf);B(m,w*.28,h+w*.36,-d*.2,.8,1.7,.8,0x8a4a40);B(m,0,1.35,d/2,1.5,2.7,.2,0x7a4a30);B(m,.45,1.3,d/2+.14,.18,.18,.14,0xffd23c);B(m,0,.12,d/2+.6,2.2,.25,1.1,0xb8b8c4);
 const g=lit?[1,.8,.38]:[.55,.82,.95];for(const x of[-w*.33,w*.33]){B(m,x,h*.58,d/2+.02,w*.2+.3,1.75,.14,0xffffff);B(m,x,h*.58,d/2+.08,w*.2,1.45,.14,g,lit?.85:.15,.03);B(m,x,h*.58,d/2+.16,.1,1.5,.08,0xffffff,0,.02);B(m,x,h*.58-.95,d/2+.2,w*.2+.4,.3,.5,0x9a5c3a);for(let i=-1;i<2;i++)B(m,x+i*.45,h*.58-.7,d/2+.25,.32,.32,.32,[0xff6a8a,0xffd23c,0xff8a3c][i+1])}}
function tree(x,z,s=1){const m=M(T(x,0,z),SC(s));B(m,0,1.2,0,.7,2.6,.7,0x7a5034);B(m,0,3.4,0,3,2.2,3,0x4cb050,0,.3);B(m,.2,4.8,0,2.1,1.6,2.1,0x62c85c,0,.3)}
function cloud(x,y,z,s){const m=M(T(x,y,z),SC(s));B(m,0,0,0,6,1.6,2.6,0xffffff,.6,.6);B(m,-.6,1,0,3.2,1.7,2.2,0xffffff,.6,.6);B(m,1.7,.6,.3,2,1.3,2,0xffffff,.6,.5)}
const HC=[0xf2d498,0x9ccfe6,0xf2aa9c,0xbede9c,0xd4b4ee];
function town(t,n=false,o={}){const sx=o.sx||0;B(I,sx,-.5,-10,260,1,150,n?0x4a8a68:0x7cd068,0,.01);B(I,sx,-.42,4,260,1,9,n?0x55536e:0x6e7288,0,.01);for(const z of[-1.2,9.2])B(I,sx,-.34,z,260,1,1.6,n?0x8a88a4:0xd4d2cc,0,.05);
 const c0=Math.floor(sx/5);for(let i=c0-12;i<c0+13;i++)B(I,i*5,.09,4,2.4,.04,.35,0xf6eecb,0,.01);
 const h0=Math.round(sx/12);for(let i=h0-4;i<=h0+4;i++){const k=((i%5)+5)%5;if(!(o.skip&&o.skip.includes(i)))house(T(i*12,0,-10-(k%2)*1.5),7.6,4.6+(k%3)*.6,6,HC[k],n,[0xc24a3c,0x4a6ab0,0xb0563c][k%3]);tree(i*12+6,-7.5-(k%2)*2,.9+k*.06);
  B(I,i*12+4.5,2.6,-1.6,.22,5.2,.22,0x3a3e50);B(I,i*12+4.5,5.3,-1.6,.75,.7,.75,n?0xffe08a:0xf4f0dc,n?1:.1);if(n)halo(i*12+4.5,5.3,-1.6,2.6,[.55,.4,.14]);
  if(!(o.skip&&o.skip.includes(i)))for(const f of[-5,-4.2,-3.4,-2.6,2.6,3.4])B(I,i*12+f,.8,-3,.34,1.6,.16,0xffffff)}
 for(let i=0;i<9;i++)B(I,sx*.8+(i-4)*26,0,-62-(i%3)*8,30,14+rnd(i)*16,18,n?0x3c4a78:0x6cb87a,0,4);
 if(n){for(let i=0;i<110;i++){const a=(i/110-.5)*3.4,e=.12+rnd(i)*1.1,r=170;B(I,sx+sin(a)*cos(e)*r,sin(e)*r,-cos(a)*cos(e)*r,.7,.7,.7,0xffffff,1)}B(I,sx-17,72,-120,9,9,3,0xfff2c8,1,4);halo(sx-17,72,-118,20,[.4,.36,.25])}
 else for(let i=0;i<9;i++)cloud(sx*.7+(((i*17.3+t*1.2)%120)-60),17+rnd(i)*17,-34-rnd(i+5)*22,1.1+rnd(i+9)*.8)}
function cake(x,y,z,s=1){const m=M(T(x,y,z),SC(s));B(m,0,.05,0,2.8,.12,2.8,0xffffff);B(m,0,.6,0,2.3,1,2.3,0xf79ab8,0,.2);B(m,0,1.02,0,2.42,.28,2.42,0xfff4ea,0,.13);for(let i=0;i<8;i++){const a=i*PI/4;B(m,cos(a)*1.02,.85,sin(a)*1.02,.32,.5,.32,0xfff4ea,0,.14)}B(m,0,1.5,0,1.5,.8,1.5,0xc7a0f0,0,.18);B(m,0,1.88,0,1.6,.22,1.6,0xfff4ea,0,.1);for(const i of[-.4,0,.4]){B(m,i,2.25,0,.14,.6,.14,0x4ab4ff);B(m,i,2.68,0,.17,.28,.17,0xffc83c,1,.08);halo(x+i*s,y+2.68*s,z,.7*s,[.7,.4,.1])}}
function monster(x,y,z,t,mood='mad',s=1,yaw=0,arm=null){const R=M(T(x,y+sin(t*3)*.12,z),RY(yaw),SC(s)),hp=mood=='happy',c=hp?0xa866ee:0x5e3496,c2=hp?0xd0a4ff:0x8450c4;
 B(R,0,4.6,0,7,7.4,5,c,0,.9);B(R,0,3.6,2.3,4.8,4,.7,c2,0,.5);for(const g of[-1,1]){B(R,g*1.9,.7,.3,2.2,1.6,3,c,0,.4);for(let i=-1;i<2;i++)B(R,g*1.9+i*.6,.25,1.9,.45,.5,.5,0xf6ecd8,0,.15);
  B(M(R,T(g*2.4,8.6,0),RZ(-g*.3)),0,0,0,1,2,1,0xf6ddb0,0,.35);B(M(R,T(g*2.75,9.7,0),RZ(-g*.5)),0,0,0,.6,1.1,.6,0xfff2d8,0,.28);
  const a=arm==null?(mood=='mad'?2.2+sin(t*5+g)*.35:hp?2.4+sin(t*8+g)*.4:.25):arm,A=M(R,T(g*3.9,6.2,0),RZ(g*.25),RX(-a));B(A,0,-1.6,0,1.5,3.8,1.7,c,0,.45);for(let i=-1;i<2;i++)B(A,i*.45,-3.6,.1,.34,.7,.34,0xf6ecd8,0,.14);
  B(R,g*1.45,6.4,2.5,1.8,1.9,.35,0xffffff,.35,.5);B(R,g*1.45+(mood=='huh'?-.25:0),6.2,2.72,.8,1,.25,mood=='mad'?0xff2a4a:0x180c24,mood=='mad'?.9:0,.3);B(R,g*1.45+.2,6.5,2.86,.24,.26,.1,0xffffff,.8,.08);
  if(mood=='mad')B(M(R,T(g*1.45,7.35,2.75),RZ(g*.42)),0,0,0,2.5,.6,.5,c,0,.15);if(hp)B(R,g*2.6,4.9,2.52,.9,.5,.3,0xff8ab8,.2,.15)}
 for(let i=-2;i<=2;i++)B(M(R,T(i*1.2,8.4,-1.2),RX(-.3)),0,0,0,.6,1.2+.4*(2-Math.abs(i)),.6,c2,0,.25);
 if(mood=='mad'){B(R,0,4.1,2.65,4.2,1.7,.4,0x24061e,0,.4);for(let i=-3;i<=3;i++){B(R,i*.56,4.7,2.9,.4,.6,.22,0xffffff,.2,.12);B(R,i*.56+.2,3.5,2.9,.36,.45,.22,0xffffff,.2,.12)}}else if(mood=='huh')B(R,.3,4.5,2.7,1,.9,.3,0x24061e,0,.4);else{B(R,0,4.3,2.65,3.4,1.9,.4,0x5a1030,0,.7);B(R,0,3.75,2.8,2,.8,.3,0xff6a8a,0,.35);for(const g of[-1,1])B(R,g*.5,5,2.85,.7,.45,.2,0xffffff,.2,.1)}}
function orb(x,y,z,i,s=1){const c=COL[i%4];B(I,x,y,z,.85*s,.85*s,.85*s,c,1,.42*s);halo(x,y,z,2.4*s,c,.75);light(x,y,z,8,c,1.1)}
function conf(t,n=110,z=4){for(let i=0;i<n;i++){const y=16-((rnd(i)*17+t*(2.4+rnd(i+7)*3))%17),m=M(T((rnd(i+3)-.5)*20,y,z+(rnd(i+11)-.5)*16),RX(t*4+i),RZ(t*3+i));B(m,0,0,0,.3,.42,.05,COL[i%4],.25,.02)}}
const table=(x,z)=>{B(I,x,1.5,z,3.8,.25,2.8,0xb87848);for(const a of[-1.6,1.6])for(const b of[-1.1,1.1])B(I,x+a,.7,z+b,.28,1.5,.28,0x8a5630)};
const bal=(x,y,z,i,t)=>{const a=sin(t*1.6+i)*.25;B(I,x+a,y,z,1.2,1.45,1.2,COL[i%4],.12,.6);B(I,x+a/2,y-1.9,z,.04,2.4,.04,0xffffff)};
const shake=(t,k)=>[sin(t*61)*k,sin(t*47+1)*k,0];

function candy(m,c,s=1){const q=M(m,SC(s));B(q,0,0,0,1.1,.9,.9,c,.12,.4);for(const g of[-1,1]){B(M(q,T(g*.72,0,0),RZ(g*.0)),0,0,0,.35,.4,.4,0xffffff,.1,.1);B(q,g*1.0,0,0,.28,.95,.8,c,.12,.12)}for(const i of[-.25,.25])B(q,i,.02,0,.14,.95,.95,0xffffff,.1,.05)}
const CC=[0xff5a8a,0x4ad0ff,0xffd23c,0x7be06a,0xc07aff];
function rain(t,n=60,o={}){for(let i=0;i<n;i++){const sp=7+rnd(i+7)*5,y=22-((rnd(i)*24+t*sp)%24);if(y<.4)continue;candy(M(T((rnd(i+3)-.5)*(o.w||26)+(o.x||0),y,(o.z||2)+(rnd(i+11)-.5)*16),RX(t*3+i),RZ(t*2.4+i)),CC[i%5],.5+rnd(i+20)*.3)}}
function litter(n=60,o={}){for(let i=0;i<n;i++)candy(M(T((rnd(i+31)-.5)*(o.w||24)+(o.x||0),.35,(o.z||3)+(rnd(i+41)-.5)*13),RY(i*2.1),RZ(rnd(i)*.6)),CC[i%5],.5+rnd(i+20)*.25)}
function dragon(x,y,z,t,o={}){const{s=1,yaw=0,c=0xff6aa8,c2=0xffc0dc,mouth='smile',flap=1,arms=.5,pitch=0,sleep=0}=o,R=M(T(x,y,z),RY(yaw),RX(pitch),SC(s)),k=0x1a1622;
 B(R,0,1.5,0,2,2.2,1.7,c,0,.5);B(R,0,1.35,.55,1.4,1.7,.8,c2,0,.35);for(const g of[-1,1]){B(R,g*.6,.3,.2,.75,.7,1,c,0,.2);for(const i of[-.2,0,.2])B(R,g*.6+i,.14,.75,.16,.2,.2,0xfff6e0,0,.07);
  B(M(R,T(g*1.05,2,.2),RZ(g*.4),RX(-arms-sin(t*6+g)*.12*flap)),0,-.4,0,.42,1,.45,c,0,.16);
  const w=M(R,T(g*.7,2.3,-.75),RY(g*-.35),RZ(g*(.35+sin(t*9)*.45*flap)));B(w,g*1.1,.35,0,2.2,.22,.2,c,0,.09);for(let i=0;i<3;i++)B(w,g*(.55+i*.62),-.1-.12*i+.2,0,.58,1.05-.18*i,.1,c2,.1,.05)}
 const h=M(R,T(0,2.75,.25),RZ(sin(t*2.3)*.05));B(h,0,.75,0,2.1,1.7,1.8,c,0,.4);B(h,0,.42,1,1.3,.85,.75,c2,0,.28);for(const g of[-1,1]){B(h,g*.3,.62,1.38,.13,.13,.06,k,0,.05);B(M(h,T(g*.65,1.75,-.1),RZ(-g*.25)),0,0,0,.35,.75,.35,0xfff0c8,0,.14);
  const bl=sleep||((t+x)%2.7)<.12;B(h,g*.66,.98,.88,.46,bl?.08:.62,.14,bl?k:0xffffff,bl?0:.3,.13);if(!bl){B(h,g*.62,.94,.97,.26,.42,.1,k,0,.1);B(h,g*.62+.06,1.06,1.03,.1,.13,.05,0xffffff,.8,.04)}B(h,g*.95,.5,.8,.25,.2,.2,0xff8aa8,.2,.08)}
 if(mouth=='open'){B(h,0,.18,1.36,.8,.36,.1,0x641428,0,.12);for(const g of[-.22,.22])B(h,g,.32,1.42,.15,.14,.06,0xffffff,.1,.03)}else for(let i=-3;i<=3;i++)B(h,i*.1,.2+i*i*.014,1.38,.14,.08,.06,k,0,.03);
 for(let i=0;i<3;i++)B(R,0,2.3-i*.65,-.95-i*.1,.3,.5,.4,0xffd23c,0,.1);for(let i=0;i<4;i++)B(R,sin(t*3+i*.6)*.18*i,.75-.1*i,-1.1-i*.55,.7-.13*i,.7-.13*i,.7,c,0,.2);B(R,sin(t*3+2.4)*.72,.55,-3.3,.7,.7,.25,0xffd23c,0,.2)}
function pup(x,y,z,t,o={}){const{s=1,yaw=0,mouth=0,run=0,c=0xd99a5a}=o,R=M(T(x,y,z),RY(yaw),SC(s)),k=0x1a1622;B(R,0,1,-.3,1.1,1,1.9,c,0,.3);B(R,0,.85,.4,.8,.7,.6,0xfff2dc,0,.2);for(const g of[-1,1])for(const f of[-1,.4])B(M(R,T(g*.35,.65,f),RX(run?sin(t*18+(g>0)*3+f)*.7:0)),0,-.32,0,.36,.7,.36,c,0,.12);
 const h=M(R,T(0,1.75,.7),RZ(sin(t*3)*.08));B(h,0,0,0,1.25,1.1,1,c,0,.28);B(h,0,-.2,.55,.75,.5,.5,0xfff2dc,0,.18);B(h,0,0,.83,.28,.2,.14,k,0,.07);for(const g of[-1,1]){B(M(h,T(g*.65,.25,-.05),RZ(g*(.25+abs(sin(t*6))*.15))),0,-.25,0,.28,.8,.5,0x8a5630,0,.12);const bl=((t+x)%2.6)<.1;B(h,g*.3,.2,.52,.16,bl?.04:.26,.08,k,0,.07);if(!bl)B(h,g*.3+.04,.27,.56,.06,.07,.04,0xffffff,.7,.02)}if(mouth)B(h,0,-.52,.62,.3,.32,.12,0xff6a8a,0,.08);B(M(R,T(0,1.4,-1.2),RX(-.7),RZ(sin(t*20)*.5)),0,.35,0,.25,.8,.25,c,0,.1);B(R,0,1.42,.42,.95,.18,.8,0xe8344a,0,.07)}
function lava(t,y,o={}){const c=o.c||[1,.36,.06];B(I,o.x||0,y-1,0,260,2,130,c,.75,.01);for(let i=0;i<46;i++){const p=(t*.35+rnd(i))%1,s=(.6+rnd(i+3)*1.8)*sin(p*PI);if(s>.1)B(I,(rnd(i+9)-.5)*34+(o.x||0),y+.02,(rnd(i+17)-.5)*26,s*1.6,.12+.35*s*(i%4==0),s*1.6,[1,.62+.2*(i%2),.15],.85,.5*s)}for(let i=0;i<5;i++)halo((i-2)*6+(o.x||0),y+.4,3-(i%2)*4,5,[.5,.16,.02],.5);light(o.x||0,y+2,4,20,[1,.4,.1],.9)}
function car(x,y,z,c,yaw=0,s=1){const m=M(T(x,y,z),RY(yaw),SC(s));B(m,0,1,0,5,1.3,2.7,c,0,.4);B(m,-.2,2.05,0,2.8,1.3,2.3,0xbfe8ff,.1,.35);B(m,-.2,2.72,0,2.6,.2,2.2,c,0,.09);for(const a of[-1.5,1.5])for(const b of[-1.25,1.25])B(m,a,.5,b,1.05,1.05,.5,0x24242c,0,.4);for(const b of[-.8,.8])B(m,2.5,1.1,b,.12,.4,.5,0xfff2b0,.8,.05)}
function mailbox(x,y,z){B(I,x,y+.9,z,.35,2.2,.35,0x7a5034);B(I,x,y+2.3,z,1.3,1,1.7,0x2c6fc4,0,.3);B(I,x+.72,y+2.6,z,.12,.7,.2,0xe8344a)}
function bell(x,y,z,t,s=1){const m=M(T(x,y,z),SC(s));for(const g of[-1,1])B(m,g*1.8,-1.4,0,.35,4.2,.5,0x7a5034);B(m,0,.8,0,4.4,.4,.7,0x7a5034);const b=M(m,T(0,.6,0),RZ(sin(t*13)*.5));B(b,0,-.9,0,1.5,1.4,1.5,0xffc83c,.1,.45);B(b,0,-1.65,0,2,.35,2,0xffc83c,.1,.15);B(b,sin(t*13+.6)*.4,-2,0,.45,.5,.45,0x8a5a20,0,.2)}
const drop=(t,x,y,z,n=26)=>{for(let i=0;i<n;i++){const a=i*2.4,v=3+rnd(i)*4;B(I,x+cos(a)*v*t*.9,y+(5+rnd(i+4)*6)*t-9*t*t,z+sin(a)*v*t*.7,.4,.4,.4,[1,.45,.1],.8,.2)}};
let F=[];
window.frame=(i,t,D,S,k)=>{window.TALK=k;F[i](t,D,S);return cv.toDataURL('image/jpeg',.94).slice(23)};
