const SUN={...DAY,a:[.16,.44,.9],b:[.72,.88,1],ld:V.n([.6,.72,.62]),lc:[2.9,2.35,1.65],sky:[.38,.48,.72],gnd:[.27,.23,.17],fog:[.66,.82,.95],fd:.006,wet:.15,hz:.3,tint:[1.02,1,.97]},
DUSK={...GOLD,ld:V.n([-.7,.36,.62]),wet:.5,hz:.45},OLDP={...GOLD,wet:.1,hz:.3,fd:.004,tint:[1.12,.98,.8]},
INN={...NIGHT,lc:[1,.85,.7],sky:[.36,.3,.3],gnd:[.2,.15,.11],fog:[.05,.03,.03],fd:.004,tint:[1.03,.99,.95],wet:.3,floor:1,hz:.35},
BLU={...NIGHT,ld:V.n([-.4,.8,.5]),lc:[.9,1.05,1.5],sky:[.2,.24,.44],gnd:[.09,.08,.11],fog:[.02,.02,.05],fd:.004,tint:[.97,.99,1.05],wet:.4,floor:1,hz:.5};
const A=[{sk:0xf0c098,sh:0xe8604a,lg:0x3a5a7a,ha:0xc8702a,long:1},{sk:0x8a5a40,sh:0x2f9a84,lg:0x3a3a48,ha:0x1a1618,big:1},{sk:0xf6d2b4,sh:0xf0b832,lg:0x5a4a7a,ha:0xd8d8e0},{sk:0xc08a62,sh:0x8a5ad0,lg:0x2c3a52,ha:0x2a1a18,long:1},{sk:0xf2caa4,sh:0x5aa84a,lg:0x6a4a34,ha:0xe8c858},{sk:0x70483a,sh:0xe87aa8,lg:0x3c4a6a,ha:0x141216}];
const CW=[0x9a5c30,0xb8452f,0x3a7a9a,0xd8a03a,0x5a8a4a,0x7a4a9a],CU=[0xd84a3a,0xf2d490,0xf0a03a,0x3a5aa0,0xf0e0c0,0xf2c24a];
/* eyes that open on a chair: k 0..1 */
const ce=(m,y,z,s,k,t,o={})=>{for(const g of[-1,1]){B(m,g*.42*s,y,z,.5*s,.62*s*Math.max(.1,k),.14*s,0xffffff,.1,.22*s*Math.max(.3,k));if(k>.3)B(m,g*.42*s+(o.lx||0)*.1*s,y+(o.ly||0)*.1*s,z+.09*s,.22*s,.34*s*k,.06*s,[.008,.006,.01],1,.1*s);if(o.br!=null)B(M(m,T(g*.42*s,y+.5*s,z+.04),RZ(g*o.br)),0,0,0,.55*s,.13*s,.1*s,0x2a1810,0,.05*s)}};
/* wooden chair facing +z, seat top about y 1.15. o: w walk phase, e eyes, b legs bent forward */
function chr(m,i,t,o={}){const c=CW[i%6],d=MIXC(c,0,.22);if(o.w!=null)m=M(m,T(0,abs(sin(o.w))*.35,0),RX(sin(o.w*2)*.1),RZ(cos(o.w)*.08));
 for(const g of[-1,1])for(const f of[-1,1]){const a=o.b?-1.35*o.b:o.w!=null?sin(o.w+(g*f>0?0:PI))*.65:0,L=M(m,T(g*.78,.86,f*.72),RX(a));B(L,0,-.4,0,.26,.92,.26,d,-2,.05)}
 B(m,0,.9,0,2,.24,1.9,c,-2,.07);B(m,0,1.08,.04,1.72,.24,1.6,CU[i%6],-6,.11);const k=M(m,T(0,.95,-.84),RX(-.1));for(const g of[-1,1]){B(k,g*.86,1.3,0,.26,2.7,.24,d,-2,.07);B(k,g*.86,2.72,0,.34,.3,.34,c,-7,.15)}B(k,0,2.1,0,1.9,.95,.2,c,-2,.14);for(const x of[-.42,0,.42])B(k,x,.9,0,.2,1.6,.12,d,-2,.05);
 if(o.e!=null)ce(k,2.12,.14,.9,o.e,t,o)}
/* the mayor: a huge velvet armchair with a top hat and a white moustache. about 11 tall at s 1 */
function mayor(m,t,o={}){const V1=0x8a1f34,V2=0xa82c44,G=0xe0b040,k=o.e??1,op=o.op||0;
 for(const g of[-1,1]){for(const f of[-1.5,1.7])B(m,g*2.2,.45,f,.8,1,.8,G,-7,.36);B(m,g*2.75,2.7,.35,1.15,3.2,4.3,V1,-6,.5);B(m,g*2.75,4.25,.45,1.4,1.1,4.5,V2,-6,.54);B(m,g*2.75,4.25,2.72,.8,.8,.14,G,-7,.38);B(M(m,T(g*2.65,6.6,-.9),RY(-g*.35)),0,0,0,.9,4.6,2.2,V1,-6,.44)}
 B(m,0,1.7,.2,5,1.7,4.3,V1,-6,.4);B(m,0,2.95,.6,4.5,1.1,3.9,V2,-6,.5);B(m,0,6,-1.5,5.5,6.8,1.4,V2,-6,.68);B(m,0,9.1,-1.5,4.4,1,1.5,G,-7,.45);for(const x of[-1.8,-.6,.6,1.8])for(const y of[4.4,8.2])B(m,x,y,-.76,.26,.26,.14,G,-7,.12);
 const h=M(m,T(0,9.6+(o.hat||0),-1.3),RZ(-.07+(o.hat||0)*.12+sin(t*2)*.015));B(h,0,0,0,4.6,.28,3.6,0x1c1a22,-6,.13);B(h,0,1.5,0,3,2.9,2.5,0x1c1a22,-6,.3);B(h,0,.5,0,3.08,.6,2.58,0xc83040,-6,.1);
 const f=M(m,T(0,0,-.72));for(const g of[-1,1]){B(f,g*1.05,7,0,1.3,1.5*Math.max(.1,k),.22,0xffffff,.1,.5*Math.max(.25,k));if(k>.3){B(f,g*1.05+(o.lx||0)*.28,7+(o.ly||0)*.3,.14,.56,.8*k,.1,[.008,.006,.01],1,.25);B(f,g*1.05+(o.lx||0)*.28+.13,7.2+(o.ly||0)*.3,.2,.18,.2,.04,0xffffff,.5,.09)}B(M(f,T(g*1.1,8.05+(o.bu||0),.08),RZ(g*(o.br??-.16))),0,0,0,1.5,.34,.3,0xf4f2ee,-8,.15);
  for(let i=0;i<7;i++)LK(M(f,T(g*(.1+i*.2),5.95-i*.03,.3+.03*(i%2)),RZ(g*(.95+.1*i)),RX(-.1)),.44,1.05+.1*(i%3),-.5+sin(t*9+i)*.05*op,i%2?0xffffff:0xe4e2e8,.3)}
 if(op>.05){B(f,0,4.95,.06,1.1+op*.3,.25+op*.85,.14,0x2a0810,0,.4);B(f,0,4.75-op*.2,.13,.7,.3*op,.06,0xd05060,0,.1)}
 for(let i=0;i<24;i++){const a=i/24*2*PI;B(M(f,T(1.05+cos(a)*.95,7+sin(a)*.95,.16),RZ(a)),0,0,0,.14,.3,.14,G,-7,.05)}for(let i=0;i<9;i++)B(f,1.9+sin(i*.3)*.25,6.4-i*.24,.2,.1,.16,.08,G,-7,.03)}
/* dog, d=1 sitting */
function dog(m,t,d,o={}){const c=0xd99a5a,w=0xfff2dc,k=0x1a1622;const b=M(m,T(0,1-.18*d,-.3),RX(-.72*d));B(b,0,0,0,1.1,1,1.9,c,-12,.3);B(b,0,-.15,.6,.8,.7,.6,w,-12,.2);for(const g of[-1,1]){B(m,g*.35,.35+.1*d,.4+.1*d,.36,.9+.2*d,.36,c,-12,.12);if(d>.5){B(m,g*.55,.3,-.55,.45,.55,1.0,c,-12,.2);B(m,g*.6,.14,.05,.4,.28,.6,w,-12,.12)}else B(m,g*.35,.35,-1,.36,.9,.36,c,-12,.12)}
 const h=M(m,T(0,1.75+.5*d,.7-.3*d),RZ(sin(t*3)*.06+(o.r||0)));B(h,0,0,0,1.25,1.1,1,c,-12,.28);B(h,0,-.2,.55,.75,.5,.5,w,-12,.18);B(h,0,0,.83,.28,.2,.14,k,0,.07);B(h,0,.22,.5,.24,.6,.06,w,-12,.03);for(const g of[-1,1]){B(M(h,T(g*.65,.3,-.05),RZ(g*.3)),0,-.25,0,.28,.85,.5,0x8a5630,-12,.12);B(h,g*.32,.2,.5,.24,.32,.08,k,0,.11);B(h,g*.32+.05,.28,.55,.09,.1,.04,0xffffff,.7,.03);B(M(h,T(g*.32,.45,.5),RZ(-g*.25)),0,0,0,.3,.07,.05,0x8a5630)}
 B(m,0,1.35+.35*d,.5-.25*d,.95,.18,.85,0xe8344a,-6,.07);B(M(m,T(0,1.2-.8*d,-1.2),RX(-.7-.5*d),RZ(sin(t*(o.tail??18))*.5)),0,.35,0,.25,.8,.25,c,-12,.1)}
/* plain room */
function den(t,wl,fl,o={}){B(I,0,-.5,4,34,1,30,0x4a3020,-2);for(let i=-13;i<14;i++)B(I,i*1.0,.0,3,.96,.1,26,[fl,MIXC(fl,0,.12),MIXC(fl,0xffffff,.08)][(i+30)%3],-2,.025);B(I,0,7.5,-5.5,34,16,.6,wl,-4);B(I,0,.5,-5.1,34,1,.24,0xf0e6d4,0,.05);for(const g of[-1,1])B(I,g*12,7,5,.6,16,26,wl,-4);if(o.win!=null){const x=o.win;B(I,x,7.4,-5.15,4,4.4,.1,o.sky,.8,.02);for(const a of[-2,0,2]){B(I,x+a,7.4,-5,.26,4.6,.3,0xf6f0e4,0,.05);B(I,x,7.4+a*1.1,-5,4.3,.26,.3,0xf6f0e4,0,.05)}for(const g of[-1,1])for(let i=0;i<4;i++)B(I,x+g*(2.6-i*.28),7,-4.7+(i%2)*.15,.38,6,.28,i%2?0x3a7a8a:0x4a90a0,-6,.13)}}
const tsign=(z,top,lines,s=1.12,y=7.2)=>{const m=M(T(0,y,z),SC(s));for(const g of[-1,1])B(m,g*3.3,-1.4-y/2/s*.5,-.12,.42,y/s+2.4,.42,0x5a3c26,-2,.08);B(m,0,0,-.06,7.6,5,.3,0x4a3020,-2,.1);SIGN(M(m,T(0,0,.11)),7.1,4.5,top,lines);for(const a of[-3.35,3.35])for(const b of[-2.1,2.1])B(m,a,b,.13,.17,.17,.1,0xd8b04a,-7,.07);SIGN(M(m,T(.95,-3.0,.06)),4.6,.8,'',['SIGNED: MAYOR A. CHAIR'],{bg:'#e9dcb8',fg:'#3a2618',hd:'#7a5430'})};
const bench=(x,z,yaw=0)=>{const m=M(T(x,0,z),RY(yaw));for(let i=0;i<3;i++){B(m,0,1.05,-.55+i*.45,4.4,.16,.38,0x8a5632,-2,.04);B(m,0,1.55+i*.5,-.86,4.4,.36,.14,0x8a5632,-2,.04)}for(const g of[-1.8,1.8]){B(m,g,.5,.2,.2,1.1,.9,0x2c3038,-7,.05);B(m,g,1.5,-1,.2,2.6,.16,0x2c3038,-7,.05)}for(const r of[.28,-.3]){const q=M(m,T(0,1.75,.75),RZ(r));for(let i=-8;i<=8;i++)B(q,i*.3,0,0,.31,.36,.05,i%2?0xf6c81e:0x1c1a20,.05,.01)}};
/* first shot and very last frame */
function opening(t,o={}){town(t,false,{skip:[0]});tsign(1.6,'TOWN LAW No. 33',['IT IS ILLEGAL','TO SIT DOWN']);person(-5.2,0,-2.6,A[2],{t,yaw:.5,arm:[1.3,1.3],elbow:.4,out:-.1,mouth:'sad'});person(5.4,0,-2.4,A[3],{t:t+2,yaw:-.5,arm:[.2,1.9],elbow:1.1,mouth:'x'});person(-1.7,0,6.6,HERO,{t,yaw:o.yaw??.25,mouth:'x',brow:-.05,arm:[.15,.15]});light(0,7,10,14,[1,.92,.8],.7)}
const OE=[.2,4.3,18.2],OL=[0,6.0,1.6],OF=.86;
const sitter=(x,y,z,p,o)=>person(x,y-.05,z,p,{sit:1,kn:.95,...o});
const CHZ=3.4;
const rim=()=>light(3,6,10,14,[1,.82,.6],.9);
F=[
// 0 the law
(t,D,S)=>{opening(t);leaves(t,16);shots(t,D,[[0,SUN,OE,[0,4.4,17.4],OL,0,OF,0,{soft:1}],[D*.62,SUN,[-3.2,4.6,17.6],[-2.2,4.8,16.4],[0,6.5,1],[0,6.5,1],.84,.05]])},
// 1 nobody knows why: taped bench, everyone shrugs
(t,D,S)=>{town(t,false,{sx:12});bench(12,2.6);const u=ea((t-.42)/.16)*(1-.15*ea((t-.7)/.3));[[8.9,2.9,A[0],.35],[15.1,2.9,A[1],-.35]].forEach(([x,z,p,y],i)=>person(x,u*.12,z,p,{t:t+i,yaw:y,arm:[.9*u,.9*u],elbow:1.1,out:.1+.55*u,mouth:'x',brow:.2,hr:(i?-1:1)*.14*u}));person(12,0,5,HERO,{t,mouth:'x',arm:[.9*u,.9*u],elbow:1.1,out:.1+.55*u,brow:.2,hr:-.1*u});light(12,6,11,13,[1,.9,.75],.7);
 shots(t,D,[[0,SUN,[14,3.2,19],[12.8,3.6,17.4],[12,4.2,3],0,.9,-.04]])},
// 2 dinner
(t,D,S)=>{den(t,0xc98a5a,0x8a5a38,{win:-3.6,sky:[1,.72,.4]});B(I,0,2.3,1.4,8.4,.26,3.2,0xb87848,-2,.06);for(const a of[-3.8,3.8])for(const b of[.2,2.6])B(I,a,1.1,b,.34,2.3,.34,0x8a5630,-2);B(I,0,2.45,1.4,7.4,.06,1.2,0xf4eee0,-6,.02);
 [[-2.9,A[0],.95],[0,A[1],1],[2.9,A[2],.97]].forEach(([x,p,s],i)=>{const c=t*7+i*2;person(x,0,-.9,p,{t:t+i,s,arm:[1.1,1.35+.55*max0(sin(c))],elbow:[.5,.6+.9*max0(sin(c))],mouth:sin(c)>.4?'o':'x',hp:.05});B(I,x,2.52,1.1,1.3,.1,1.3,0xf6f4ee,-7,.05);for(let j=0;j<16;j++)LK(M(T(x,2.68,1.1),RY(j*.8),RX(-1.5)),.1,.5+rnd(j)*.15,1.3,j%2?0xf2cc70:0xe8b850,.1);B(I,x,2.85,1.1,.5,.3,.5,0xc83a28,0,.14);for(let j=0;j<2;j++)halo(x,3.1+((t*.8+j/2)%1),1.2,.5,[.5,.45,.4],.3)});
 const j=abs(sin(t*8.5));person(1.3,.0+j*.55,4.3,{...A[5],sh:0x4ab0d8},{t,s:.68,yaw:PI-.35,arm:[2.5,2.7],elbow:.1,mouth:'o'});chr;B(I,-1.9,.0,4.5,.01,.01,.01,0);dog(M(T(-2.2,0,4.4),RY(2.2),SC(.95)),t,0);
 light(0,7.5,3.5,14,[1,.78,.48],2.1);light(1,5,10,10,[1,.82,.62],1);B(I,0,9.2,1.2,2.2,.9,2.2,0xd84a3a,-7,.4);halo(0,8.5,1.4,2,[1,.75,.4],.5);
 shots(t,D,[[0,INN,[-3,5,14.6],[-1.6,4.8,13.4],[0,3.5,0],0,.84,.04],[D*.55,INN,[4,3,11],[3.2,3.2,10.2],[1,3.1,1],0,.82,-.05]])},
// 3 beds on the wall, dominoes
(t,D,S)=>{den(t,0x46528a,0x6a4a34,{win:6.8,sky:[.14,.2,.5]});const k=[.35,.95,1.2].map((a,i)=>ea((t-S[0]-a+.1)/(i?.1:.55)**1)),r=[.2*k[0]*(1+.2*k[1]),.17*k[1],.13*k[2]];
 [-3.6,0,3.6].forEach((x,i)=>{const m=M(T(x+1.3,0,-2.6),RZ(-r[i]),T(-1.3,0,0));B(m,0,2.9,-.3,3,5.9,.5,[0x7a4a2c,0x8a5a3a,0x6a4228][i],-2,.1);B(m,0,3,.1,2.7,5.4,.5,0xe8e4dc,-6,.2);B(m,0,6.1,-.1,3.3,1.1,.6,[0x7a4a2c,0x8a5a3a,0x6a4228][i],-2,.25);B(m,0,4.3,.4,2.1,1.5,.5,0xffffff,-6,.24);
  for(let a=0;a<4;a++)for(let b=0;b<4;b++)B(m,-.99+a*.66,.55+b*.68,1.25+sin(a*1.1+.5)*.06,.7,.72,.34,(a+b)%2?[0x2f6fc8,0xd85a4a,0x3a9a6a][i]:[0x6aa0e8,0xf09080,0x80cc9a][i],-6,.14);for(const g of[-1,1])B(m,g*1.34,1.6,.75,.2,2.75,1.1,[0x2f6fc8,0xd85a4a,0x3a9a6a][i],-6,.1);
  const wx=m[12],wy=m[13];person(x+3.3*sin(r[i])*.0+1.3-1.3*cos(r[i]),1.3*sin(r[i]),-2.0,[A[1],A[4],A[3]][i],{t:t+i*1.3,s:.97,roll:-r[i],sleep:1,mouth:i==1?'o':'x',night:[0xe84a4a,0x6a7af0,0xf2c032][i],arm:[.1,.1],hp:.1});zzz(x+.7+r[i]*5,5.6,-1.2,t+i*.5,.6)});
 for(let i=1;i<3;i++){const q=t-S[0]-[0,.95,1.2][i];if(q>0&&q<.25)FX.shake=Math.max(FX.shake,.06*(1-q*4))}
 light(0,7,8,15,[.55,.68,1.2],1.5);light(-7,4,1,10,[1,.62,.3],1.6);motes(t,12,[.4,.5,.9],{w:12});
 shots(t,D,[[0,BLU,[-1.2,4.4,13.8],[-.4,4.5,13.2],[0,4.2,-2],[.3,4.2,-2],.96,.03]])},
// 4 cinema
(t,D,S)=>{const a=D*.42,fl=.8+.2*sin(t*23)*sin(t*9);for(let r=0;r<4;r++)B(I,0,-.5+r*.0,r*3.4,30,1,3.4,0x5a2030,-6,.02);B(I,0,7,15,30,16,.6,0x3a1624,-6);for(const g of[-1,1]){B(I,g*11,7,4,.6,16,26,0x3a1624,-6);for(let i=0;i<3;i++){B(I,g*10.6,6,i*4,.3,1,.7,0xe0b040,-7,.1);light(g*9.4,6.2,i*4,4,[1,.6,.25],.9)}}
 B(I,0,15,-9.6,40,34,.4,0x2a1020,-6);B(I,0,7.4,-9,17,9,.3,0x1a1620);SIGN(M(T(0,7.4,-8.7)),15.6,8.2,'HOUR SIX',['PLEASE KEEP','STANDING'],{bg:'#dfeaf5',fg:'#1b2438',hd:'#c0392b'});for(const g of[-1,1])for(let i=0;i<5;i++)B(I,g*(9.2+i*.5),7,-8.4+(i%2)*.3,.6,15,.5,i%2?0x8a1a2a:0xa82438,-6,.24);
 const SH=[0,1,2,3,4,5];for(let r=0;r<3;r++)for(let c=0;c<4;c++){const i=r*4+c,z=1+r*3.2,x=(c-1.5)*2.9+(r%2)*.9,w=sin(t*(21+i)+i)*.03;if(r==0&&c==1){person(x,0,z,HERO,{t,yaw:PI,quiet:1,mouth:'sad',brow:.3,roll:w,hp:.15,sq:.05+.03*sin(t*8)});continue}const sl=i%5==2;person(x,0,z,{...A[i%6]},{t:t+i,yaw:PI,mouth:sl?'o':'sad',sleep:sl,roll:w+(sl?sin(t*2)*.1:0),hp:.12,sq:.04+.03*sin(t*7+i),arm:i%3?[.1,.1]:[1,1.1],elbow:i%3?null:1.0,brow:.3});if(i%3==0){B(I,x+.1,2.5,z-1,.8,1,.7,0xf2f0ea,-6,.06);for(let j=0;j<8;j++)B(I,x-.15+rnd(j)*.5,3.05+rnd(j+3)*.15,z-1.2+rnd(j+5)*.4,.24,.22,.24,0xfff0c0,-8,.1)}}
 light(0,7,-4,20,[.6,.8,1.2],1.8*fl);light(0,8,12,10,[.7,.5,.7],.5);
 shots(t,D,[[0,BLU,[.6,7.2,15],[.2,6.8,13.8],[0,5.2,-8],0,1.0,.03],[a,BLU,[-4,2.9,-6.6],[-3.1,3.2,-6],[-.6,3.4,2],[-.5,3.5,2],.86,-.06]])},
// 5 the dog sat; wanted poster
(t,D,S)=>{const c=S[1]-.05;if(t<c){const u=ea((t-S[0]-.42)/.14);town(t,false,{sx:-24});dog(M(T(-24,0,4.5),RY(.35),SC(1.55)),t,u,{r:.14*u});person(-27.3,0,2.6,A[3],{t,yaw:.8,mouth:u>.5?'o':'x',brow:.35,arm:u>.5?[2.2,2.2]:[.1,.1],elbow:1.2});person(-20.6,0,2.4,A[2],{t,yaw:-.8,mouth:u>.5?'o':'x',brow:.35,arm:u>.5?[2.2,2.2]:[.1,.1],elbow:1.2});light(-23,5,11,11,[1,.9,.75],.8);shots(t,D,[[0,SUN,[-25.5,2.6,16.2],[-24.8,3,14.2],[-24,3.3,3],0,.8,.04]]);return}
 const q=t-c;B(I,0,6,-1,40,20,.6,0x9a5040,-9);for(let i=0;i<70;i++)B(I,(i%10-4.5)*1.9+((i/10|0)%2)*.95,1+(i/10|0)*1.25,-.66,1.78,1.12,.12,[0xa85848,0x98483a,0xb06452][i%3],-9,.05);const m=M(T(0,5,.1),RZ(-.03+.05*Math.exp(-q*8)),SC(1+.25*Math.exp(-q*14)));B(m,0,0,-.05,6.6,8.4,.12,0xd8c698,-6,.03);SIGN(M(m,T(0,3.05,.05)),6,1.9,'',['WANTED'],{bg:'#e6d6a8',fg:'#3a2214',hd:'#7a5430'});SIGN(M(m,T(0,-3.1,.05)),6,1.7,'',['FOR SITTING'],{bg:'#e6d6a8',fg:'#a02418',hd:'#7a5430'});B(m,0,0,.03,5.2,4,.1,0x8fa4b0,0,.03);for(let i=0;i<5;i++)B(m,0,-1.6+i*.8,.1,5.1,.05,.03,0x5a707c);dog(M(m,T(0,-1.95,.95),SC(1.2)),t,1,{tail:5});
 const fz=q>.3&&q<.42?1-(q-.3)/.12:0;FX.flash=.3*fz;FX.shake=.08*Math.exp(-q*9);light(-2,8,7,12,[1,.9,.72],1.3);shots(t,D,[[0,SUN,OE,OE,OL],[c,SUN,[1.2,5,15.6],[.5,5.4,14.4],[0,6.3,0],0,.86,.04]])},
// 6 a chair, under the last light
(t,D,S)=>{const c=S[0]+1.05;town(t,false,{});leaves(t,22);chr(T(0,0,CHZ),0,t);if(t<c){const u=cl(t/.95);person(mix(6.6,4.2,u),0,CHZ+1,HERO,{t,yaw:-PI/2+.5*ea((t-.7)/.3),walk:u<1?t*(2.6+2.5*.9):null,stride:.6,mouth:'o',brow:t>.7?.35:0,wide:1});light(5,5,9,10,[1,.82,.6],1)}else{const q=t-c;halo(0,2,CHZ-1,5.5,[1,.75,.35],.55*ea(q/.3));for(let i=0;i<12;i++){const a=i/12*2*PI+t*.4;B(M(T(0,2.2,CHZ-2.2),RZ(a)),0,4.4,0,.22,4.4,.05,[1,.84,.45],.55,.04)}light(0,4.5,CHZ+3,11,[1,.85,.5],2);motes(t,30,[1,.85,.5],{w:9});person(4.2,0,CHZ+1,HERO,{t,yaw:-1.1,mouth:'o',wide:1})}
 shots(t,D,[[0,DUSK,[7.6,3.3,13],[6.2,3.5,11.6],[4.2,3.8,3.6],[3.9,3.9,3.6],.78,.04],[c,DUSK,[-2.4,1.2,13.4],[-.8,2,11.6],[0,2.7,CHZ],[0,2.7,CHZ],.72,-.05]])},
// 7 tired legs
(t,D,S)=>{const c=D*.52;town(t);leaves(t,16);chr(T(0,0,CHZ),0,t);const u=cl((t-.1)/(D-.2)),x=mix(3.6,1.9,u),w=sin(t*52)*.025;person(x,0,CHZ+1.3,HERO,{t,yaw:-.95,roll:w,sq:.05+.04*sin(t*33),mouth:'sad',brow:.34,arm:t<c?[.1,.1]:[.9,.9],elbow:.25,hp:.12,pitch:.1,look:[-.8,-.3]});if(t<c)for(let i=0;i<8;i++){const a=(t*1.9+i/8)%1;B(I,x+sin(i*2.4)*.9,.9+a*1.2,CHZ+2+cos(i)*.3,.1,.26*(1-a),.1,0xa8d8ff,.3,.05)}light(3,4.5,10,10,[1,.84,.62],1.2);
 shots(t,D,[[0,DUSK,[x+1,1.1,11.6],[x+.5,1.1,10.4],[x-.3,1.75,CHZ+1],[x-.5,1.75,CHZ+1],.68,.05],[c,DUSK,[4.2,4,12.5],[3.2,4,10.8],[1.7,3.8,CHZ],0,.74,-.04]])},
// 8 SO I SAT
(t,D,S)=>{const sit=S[0]+.42,hit=S[0]+1.6,on=t>hit,T2=slow(t,hit+.12,2.0,.2),q=Math.max(0,T2-hit),u=q/1.3;town(T2);leaves(T2,20);
 if(!on){const s=t>sit,z=Math.exp(-max0(t-sit)*9);chr(M(T(0,0,CHZ),[1,0,0,0,0,1-(s?.14*z*cos((t-sit)*30):0),0,0,0,0,1,0,0,0,0,1]),0,t);if(s)sitter(0,-.1*z*cos((t-sit)*30),CHZ,HERO,{t,mouth:'smile',sleep:1,quiet:1,brow:.12,hp:-.06,arm:[.35,.35]});else person(0,-.25*ea((t-sit+.3)/.3),CHZ+1.1-.5*ea((t-sit+.3)/.3),HERO,{t,mouth:'x',pitch:.25*ea((t-sit+.3)/.3),arm:[-.3,-.3],hy:.4,look:[.6,-.2]});light(1,5,10,10,[1,.84,.6],1.2)}
 else{const j=sin(cl(q/1.15)*PI);{const m=M(T(0,j*6.2,CHZ),RZ(j*.28),RX(-j*.15));chr(m,0,T2,{e:ea(q/.06),ly:.5,br:-.2,w:null});person(-sin(j*.28)*0,-.05+j*6.2,CHZ,HERO,{t:T2,sit:1,kn:.5,quiet:1,mouth:'o',wide:1,brow:.45,arm:[2.6,2.4],elbow:.2,out:.5,roll:j*.28,pitch:-j*.15})}
  for(let i=0;i<30;i++){const a=i*2.4,r=3.2+rnd(i)*9,dl=rnd(i+2)*.22,k=max0(q-dl),v=10+rnd(i+6)*7,y=-2.6+v*k*1.25-6.2*k*k,X=cos(a)*(r+k*2.4),Z=CHZ-2+sin(a)*(r*.72+k*1.6);if(k<=0||y<-2.5||Z>10.5||(Z>CHZ-1.5&&abs(X)<3))continue;chr(M(T(X,y,Z),RY(a*3+k*2),RX(k*(rnd(i)-.5)*5),RZ(k*(rnd(i+4)-.5)*5),SC(1.05)),i,T2,{e:1,ly:-.3,lx:sin(i),b:.15*sin(k*20+i)})
   if(k<.5)for(let n=0;n<3;n++){const z=.8*(1-k*2);B(M(T(X+sin(n*3+i)*(.6+k*3),.2+k*5-9*k*k+rnd(n+i),Z+cos(n*2+i)*(.6+k*3)),RX(k*9+n)),0,0,0,z,z*.7,z*.8,0x6a6460,-9,.08)}}
  shock(0,.1,CHZ,u,[1,.7,.35],13,1);FX.flash=Math.min(FX.flash,.35);debris(0,.5,CHZ,q,40,[0xf2a03c,0xe8683c,0x62a04c,0x8a7a6a],1);light(0,5,CHZ+7,16,[1,.8,.5],1.3)}
 shots(t,D,[[0,DUSK,[-4.6,2.2,10],[-3.8,2.2,9],[0,2.6,CHZ],0,.8,.06],[S[0]+.8,DUSK,[.5,4,12.2],[.2,3.7,8.8],[0,3.5,CHZ],[0,3.55,CHZ],.68,-.03,{soft:1}],[hit,DUSK,[-2,2.0,16.5],[1,2.6,20],[0,4.4,CHZ],[0,6.6,CHZ],.94,.09,{orbit:.9}],[hit+1.9,DUSK,[6,1.2,15],[4.2,1.3,13.6],[0,6.8,CHZ],[0,7,CHZ],1.04,-.12]])},
// 9 stampede
(t,D,S)=>{const X=t*11;town(t,false,{sx:X,plain:0});for(let i=0;i<17;i++){const a=(i%6-2.6)*3.0+(rnd(i)-.5)*1.1,z=-.4+(i/6|0)*3.3+rnd(i+3)*.6+(i%2)*.4;if(a>-2.4&&z>1.2)continue;chr(M(T(X+a+sin(t*3+i)*.4,0,z),RY(PI/2-.25)),i,t,{w:t*17+i*1.9,e:1,br:-.25,lx:.5});if(i%2)halo(X+a-1.4,.4,z,1.1,[.6,.5,.36],.3)}
 const w=t*17;chr(M(T(X,0,3.6),RY(PI/2-.45)),0,t,{w,e:1,br:-.25});person(X-.0,-.05+abs(sin(w))*.42+.08,3.6,HERO,{t,yaw:PI/2-.45,sit:1,kn:.6+.3*sin(w),arm:[2.6+sin(t*19)*.2,2.5-sin(t*17)*.2],elbow:.2,out:.35,mouth:'o',wide:1,brow:.45});person(X+4.6,0,.2,A[4],{t,yaw:PI/2-.3,walk:t*17,stride:1,arm:[2.7,2.7],mouth:'o',brow:.45});for(let i=0;i<12;i++)B(I,X+9-((t*30+i*3.1)%20),.6+rnd(i)*6,7+rnd(i+2)*2,2.2,.04,.04,[1,.9,.75],.5,.02);light(X+2,6,11,14,[1,.84,.6],1);FX.shake=.05;FX.mb=.8;
 shots(t,D,[[0,DUSK,[X+8,2.2,13.6],[X+6.4,2.6,13],[X+1,4,3],0,.9,-.07],[D*.5,DUSK,[X-7,8.4,13],[X-5,7.4,13],[X,2.9,3],0,.84,.07]])},
// 10 only the hat comes up
(t,D,S)=>{town(t);leaves(t,20);const u=ea((t-.25)/(D-.45));mayor(M(T(0,mix(-24,-6.2,u),-19),SC(1.8)),t,{e:0});FX.shake=.05*(1-u*.7);[[-3.1,A[1],6],[3.0,A[0],6.4]].forEach(([x,p,z],i)=>person(x,0,z,p,{t:t+i,yaw:PI+(i?.15:-.15),arm:[.2,.2],hp:-.2*u}));person(0,0,7.4,HERO,{t,yaw:PI,quiet:1,hp:-.25*u});for(const g of[-1,1])chr(M(T(g*5.6,0,3),RY(PI-g*.3)),g+2,t,{e:1});light(0,13,-9,26,[1,.72,.42],1.2);for(let i=0;i<14;i++)halo((i-7)*1.6,6.5+rnd(i)*2+sin(t*3+i),-13,3.4,[.5,.4,.3],.3*u);rim();
 shots(t,D,[[0,DUSK,[1.6,1.6,19],[.4,2.2,17.6],[0,6,-6],[0,7.4,-10],.98,-.06]])},
// 11 the mayor is a chair
(t,D,S)=>{town(t);const u=pop((t-.1)/.55),op=t>S[0]+1.1?ea((t-S[0]-1.1)/.12):0;mayor(M(T(0,mix(-6.2,5.2,u),-19),SC(1.8)),t,{e:op,bu:.3*op,br:.1,ly:-.6,hat:op*.5*Math.exp(-max0(t-S[0]-1.1)*2)});if(t<.6)FX.shake=.14*(1-t/.6);[[-3.1,A[1],6],[3.0,A[0],6.4]].forEach(([x,p,z],i)=>person(x,0,z,p,{t:t+i,yaw:PI+(i?.15:-.15),arm:[.2,2.4],elbow:1.1,hp:-.3}));person(0,0,7.4,HERO,{t,yaw:PI,quiet:1,hp:-.35});light(0,15,-6,30,[1,.78,.52],1.7);light(-4,24,-6,20,[1,.8,.6],1);rim();
 shots(t,D,[[0,DUSK,[.4,2.2,17.6],[0,3.4,20],[0,7.4,-10],[0,13.4,-10],1.02,0,{soft:1}],[S[0]+1.02,DUSK,[-3.5,13,1],[-2.5,14,-1],[0,20.2,-20],[0,20.4,-20],.86,.05]])},
// 12 imagine being sat on
(t,D,S)=>{const c=S[0]+1.0,w=ND_(t,S);if(t<c){town(t);mayor(M(T(0,5.2,-19),RY(.12),SC(1.8)),t,{e:1,ly:-.5,br:.26,op:w,lx:.2});light(0,19,-5,26,[1,.8,.55],1.5);light(5,15,-4,18,[1,.75,.5],1);shots(t,D,[[0,DUSK,[4,13,2],[3,14,0],[0,19.8,-20],[0,20,-20],.84,-.05]]);return}
 const b=S[1]-.02,q=t>b?t-b:0;den(t,0x7a6a4a,0x7a5234,{win:-4,sky:[1,.85,.55]});const s=t>b?1-.42*Math.exp(-q*2)*(.8+.2*cos(q*26))-.06:1;const m=M(T(0,0,1.5),[1,0,0,0,0,s,0,0,0,0,1,0,0,0,0,1]);chr(M(m,SC(1.5)),3,t,{e:1,ly:t>b?-.6:.9,lx:t>b?0:sin(t*6)*.3,br:t>b?.5:.4});B(M(m,T(0,5.3,-1.55),RZ(-.08)),0,0,0,2.2,.16,1.7,0x1c1a22,-6,.08);B(M(m,T(0,6,-1.55),RZ(-.08)),0,0,0,1.5,1.4,1.2,0x1c1a22,-6,.15);
 const d=t>b?0:max0(1-((t-c)/(b-c))**2)*6+.35;person(1.0*0,s*1.72-1.12+d,2.0,{...A[1],sh:0xd87a3a},{t,s:1.1,sit:1,kn:.95,yaw:0,mouth:'laugh',arm:[1.2,1.2],elbow:.8});light(0,7,9,14,[1,.85,.6],1.9);FX.shake=t>b?.1*Math.exp(-q*8):0;
 shots(t,D,[[0,OLDP,OE,OE,OL],[c,OLDP,[4.6,3.4,13],[3.8,3.6,11.6],[.1,3.9,1],0,.86,.05]])},
// 13 okay, fair
(t,D,S)=>{town(t,false,{sx:12});leaves(t,16,undefined,{x:12});const n=sin(cl((t-S[0]-.45)/.5)*PI)*.2;person(11.2,0,4,HERO,{t,yaw:.12,mouth:'x',brow:-.05,arm:[.1,.1],hp:n,look:[.6,.3]});chr(M(T(13.6,0,3.9),RY(-.25),RX(n*.8),SC(1.15)),1,t,{e:(t%1.2)<.1?.1:1,lx:-.5,br:0});light(13,5,11,11,[1,.84,.62],1.2);
 shots(t,D,[[0,DUSK,[12.8,3.9,15.4],[12.6,3.9,14],[12.35,3.9,4],0,.78,.0]])},
// 14 we take turns
(t,D,S)=>{const c=D*.52;town(t);leaves(t,14);const P=[[-3.3,3.2,HERO,1],[.3,2.2,A[1],3],[3.6,3.4,A[2],2],[-1.4,7,A[3],4]];P.forEach(([x,z,p,i],n)=>{const b=sin(t*5+n)*.04,y=-.74;B(I,x,.1,z+.6,3,.14,3.6,[0xe86a5a,0x5a9ad8,0x6ab86a,0xe8c050][n],-6,.05);person(x,y,z,p,{t:t+n,sit:1,kn:0,mouth:'x',quiet:n?1:0,brow:n==1?.35:.05,arm:[.25,.25],out:.28,look:[0,-.1]});chr(M(T(x+(n%2?.08:-.08),.62+b,z+1.5),SC(.5)),i,t+n,{b:1,e:1,ly:.1,lx:sin(t*2+n)*.5,br:-.1});});
 mayor(M(T(0,0,-19),SC(1.8)),t,{e:1,ly:-.4,br:-.2});light(0,14,-6,24,[1,.9,.75],1);light(0,5,13,14,[1,.92,.8],.8);
 shots(t,D,[[0,SUN,[-5,3.6,13],[-4.2,3.4,11.4],[-3.2,2.3,4],0,.8,.05],[c,SUN,[1.5,4.2,17],[.5,5.4,21],[0,3,2],[0,5.4,-2],.9,-.03]])},
// 15 back to the first frame
(t,D,S)=>{const u=ea(t/(D-.04));opening(t,{yaw:mix(-.5,.25,u)});leaves(t,16);flush(SUN,m3([-3.4,5.4,20],OE,u),m3([-.4,4.9,1.6],OL,u),mix(.9,OF,u),-.03*(1-u))}];
function ND_(t,S){const k=window.TALK||0;return cl(k*1.3)}
