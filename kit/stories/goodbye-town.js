const SNO={...NIGHT,a:[.03,.06,.2],b:[.17,.23,.44],ld:V.n([-.5,.75,.5]),lc:[1.2,1.4,1.9],sky:[.2,.26,.48],gnd:[.1,.1,.13],fog:[.05,.07,.15],fd:.010,tint:[.98,.99,1.04],wet:.55,hz:.5},
MRN={...DAWN,wet:.45,hz:.4},OLD={...GOLD,wet:.2,hz:.45,tint:[1.1,.98,.84]},WARM={...NIGHT,lc:[1,.85,.7],sky:[.34,.28,.3],gnd:[.2,.14,.1],fog:[.05,.03,.03],fd:.004,tint:[1.03,.99,.95],wet:.4,floor:1,hz:.4};
const RED=0xd02a3a,GRAN={sk:0xf4cfb4,sh:0x6a4a9c,lg:0x3a3350,ha:0xd4d4de,long:1},GRAM=GRAN,YOUNG={...GRAN,ha:0x7a3a22,sh:0x8a5ac0},GENT={sk:0xe8b894,sh:0x2f6a56,lg:0x3a3c48,ha:0xe6e6ee,cap:0x3a5a4c},LAD={...GENT,ha:0x2c2420};
const P5=[SIS,NEI,KID,MAIL].map(p=>({...p,cap:0,bag:0,cape:0}));
const scarf=(x,y,z,yaw,t,pitch=0)=>{const m=M(T(x,y,z),RY(yaw),RX(pitch));B(m,0,2.98,.02,1.12,.32,.98,RED,-6,.13);let q=M(m,T(.34,2.86,.5));for(let i=0;i<4;i++){B(q,0,-.16,0,.4,.38,.13,i==3?0xffffff:RED,-6,.05);q=M(q,T(0,-.33,0),RX(.03-sin(t*2.4-i)*.07))}};
const pal=(p,x,y,z,o)=>{person(x,y,z,p,o);scarf(x,y,z,o.yaw||0,o.t,o.pitch||0)};
const bench=(x,z,yaw)=>{const m=M(T(x,0,z),RY(yaw));for(let i=0;i<3;i++){B(m,0,.98,-.55+i*.45,4,.16,.38,0x7a4c2e,-2,.04);B(m,0,1.5+i*.5,-.86,4,.36,.14,0x7a4c2e,-2,.04)}for(const g of[-1.7,1.7]){B(m,g,.5,.2,.2,1,.9,0x2c3038,-7,.05);B(m,g,1.4,-1,.2,2.6,.16,0x2c3038,-7,.05)}};
const lampP=(x,z,on=1,day=0)=>{B(I,x,3.2,z,.26,6.4,.26,0x2a2e3a,-7,.08);B(I,x,.3,z,.6,.6,.6,0x2a2e3a,-7,.1);B(I,x,6.6,z,.9,.9,.9,on&&!day?[1,.8,.45]:0xe8e0c8,on&&!day?.95:.05,.2);B(I,x,7.15,z,1.25,.2,1.25,0x2a2e3a,-7,.08);B(I,x,7.3,z,1.1,.16,1.1,0xf2f6ff,-8,.08);if(on&&!day){halo(x,6.6,z+.3,2.6,[.8,.5,.2],.6);light(x,6,z+.8,13,[1,.66,.32],1.6)}};
const clockP=(x,z,h)=>{B(I,x,3.6,z,.3,7.2,.3,0x2a2e3a,-7,.08);const m=M(T(x,7.6,z));B(m,0,0,0,2.5,2.5,.5,0x2a2e3a,-7,1.2);B(m,0,0,.1,2.15,2.15,.5,0xfaf4e0,.25,1.05);for(let i=0;i<12;i++)B(M(m,RZ(i*PI/6)),0,.88,.37,.07,.18,.04,0x222630);B(M(m,RZ(-h/12)),0,.28,.38,.12,.6,.05,0x222630);B(M(m,RZ(-h)),0,.4,.4,.08,.85,.05,0x222630)};
/* the station: platform top y=0 from z -1.6 to 12, rails at z -4, village behind. lit(i) = are the lights of house i on */
function station(t,o={}){const sx=o.sx||0,day=o.day||0,lit=o.lit||(()=>!day);window.SX=sx;B(I,sx,-1.75,-46,280,1,90,day?0xe6ecf6:0xc4d0e8,-4,.02);B(I,sx,-.5,5.4,260,1,14,0x8f8c98,-9,.03);B(I,sx,.03,-.95,260,.08,.42,0xe8c23c,-5,.02);B(I,sx,.05,11.4,260,.3,3,0xe6eefa,-8,.1);
 const a=Math.round(sx/2);for(let i=a-22;i<a+23;i++)B(I,i*2,-1.2,-4,.7,.22,4.4,0x5a4232,-2,.04);for(const z of[-5.2,-2.8])B(I,sx,-1.0,z,260,.2,.18,0xa8b0bc,-7,.04);
 const h=Math.round(sx/11);for(let i=h-4;i<=h+4;i++){const k=((i%5)+5)%5,z=-19-(k%2)*3;house(T(i*11+4,-1.2,z),7.4,4.8+(k%3)*.7,6,HC[k],lit(i),0xe4ecf8);if(lit(i)&&!day)light(i*11+4,2,z+5,9,[1,.66,.3],1.1);const m=M(T(i*11-1.6,-1.2,-14-(k%3)*2),SC(1+k*.08));B(m,0,.8,0,.6,1.8,.6,0x5a4030,-2,.1);for(let j=0;j<5;j++){const w=3.4-j*.62;B(M(m,T(0,1.7+j*1.05,0),RY(j*.5)),0,0,0,w,.9,w,0x2f5a4c,-8,.35);B(M(m,T(0,2.1+j*1.05,0),RY(j*.5)),0,0,0,w*.84,.34,w*.84,0xeef4ff,-8,.16)}}
 for(let i=0;i<9;i++){const x=sx*.8+(i-4)*26,hh=12+rnd(i)*14;B([26,0,0,0,0,hh,0,0,0,0,13,0,x,-3,-64-(i%3)*10,1],0,0,0,2,2,2,day?0xd4def0:0x6a7ca8,-1,1)}
 if(!o.nolamp)for(const x of[-10,8])lampP(x,.6,1,day);if(!o.nosnow)snow(t,o.sn||130,{x:sx})}
/* steam train, nose at x=X. o.on lights 0..1, o.r distance rolled, o.sn snow on top, o.arm passengers' arms */
function train(X,t,o={}){const on=o.on||0,r=o.r||0,sn=o.sn??1,m=T(X,o.y||0,-4),G=0x1f5c5c,K=0x23262e,BR=0xd8b04a,WH=(a,s)=>{for(const z of[1.35]){B(m,a,-1+s/2,z,s,s,.35,K,-7,s*.48);B(m,a,-1+s/2,z+.17,s*.72,s*.72,.1,RED,0,s*.34);const q=M(m,T(a,-1+s/2,z+.25),RZ(-r/(s/2)));B(q,0,0,0,s*.86,.16,.08,BR,-7,.03);B(q,0,0,0,.16,s*.86,.08,BR,-7,.03)}};
 // engine
 B(m,-4.4,.35,0,8.8,.5,2.9,K,-7,.1);B(m,-3.6,2.2,0,6.6,2.9,2.9,G,-7,1.3);for(const x of[-5.8,-3.9,-2])B(m,x,2.2,0,.22,3.02,3.02,BR,-7,1.35);B(m,-.3,2.2,0,.35,2.6,2.6,K,-7,1.2);B(m,-1.6,4.2,0,.95,1.7,.95,K,-7,.3);B(m,-1.6,5.1,0,1.4,.4,1.4,BR,-7,.18);B(m,-4,3.9,0,1.1,1,1.1,BR,-7,.45);
 B(m,-7.9,2.3,0,2.4,3.6,3.5,G,-7,.14);B(m,-7.9,5.2,0,.3,1.4,3.3,G);for(const x of[-6.9,-8.9])B(m,x,4.9,1.5,.25,1.8,.25,G);B(m,-7.9,5.95,0,3,.3,4,K,-7,.12);B(m,-7.9,4.9,1.4,1.7,1.3,.1,on>.5?[1,.78,.4]:0x3a4658,on>.5?.6:-7);
 B(M(m,T(.45,-.2,0),RZ(-.5)),0,0,0,.3,1.5,2.8,RED,-7,.08);B(m,.05,.5,0,.4,.5,3.1,RED,-7,.1);
 B(m,.05,3.35,0,.7,1.1,1.1,BR,-7,.45);B(m,.3,3.35,0,.4,.84,.84,on?[1,.95,.75]:0x6a7080,on?1:-7,.4);if(on){halo(X+.7,3.35,-3.8,2.6*on+1,[1,.85,.5],.9*on);light(X+4,3.4,-2.5,17,[1,.82,.5],2.2*on);for(let i=0;i<5;i++)halo(X+2+i*2.2,3.2-i*.15,-4,1.2+i*.55,[1,.85,.55],.13*on)}
 for(const a of[-2,-4.2,-6.4])WH(a,2);WH(-8.3,1.4);B(M(m,T(-4.2+cos(-r)*.5,0+sin(-r)*.5,1.75)),0,0,0,5,.2,.14,0xc8ccd4,-7,.06);
 if(sn>.02){B(m,-4.6,3.72,0,4.4,.45*sn,1.9,0xf2f6ff,-8,.2*sn);B(m,-7.9,6.2,0,3,.5*sn,3.9,0xf2f6ff,-8,.22*sn)}
 // coaches
 for(let c=0;c<(o.n||2);c++){const k=M(m,T(-15.6-c*12.4,0,0));B(k,6.2,.3,0,1.4,.3,.5,K);B(k,0,0,0,11.4,.5,2.9,K,-7,.08);B(k,0,1.35,1.6,11.4,2.4,.25,c%2?0x8a2c38:0x8a2c38,-7,.08);B(k,0,1.35,1.75,11.5,.2,.08,BR,-7,.03);B(k,0,2.6,1.66,11.5,.22,.3,0xf2e6c8,0,.05);B(k,0,3,-1.6,11.4,6,.25,on?[.95,.72,.42]:0x3a3040,on?.5:-2);B(k,0,5.35,1.6,11.4,.9,.25,0x8a2c38,-7,.08);for(const x of[-5.6,-2.85,0,2.85,5.6])B(k,x,3.8,1.62,.5,2.4,.3,0x8a2c38,-7,.06);B(k,0,6,0,12,.45,3.9,K,-7,.2);if(sn>.02)B(k,0,6.35,0,11.6,.55*sn,3.8,0xf2f6ff,-8,.26*sn);for(const g of[-5.65,5.65])B(k,g,3,0,.2,5.6,3.2,0x6a2230,-2);
  for(const a of[-4.3,-2.8,2.8,4.3])WH(-15.6-c*12.4+a,1.3);if(on)light(X-15.6-c*12.4,3.6,-3.2+1,10,[1,.72,.38],1.6*on);
  if(o.ppl!==0)for(let i=0;i<4;i++){const p=P5[(i+c)%4],w=-4.2+i*2.8;if(o.skipP===i&&c==0)continue;person(X-15.6-c*12.4+w,.7,-3.5,{...p,sh:[0xd88a3a,0x4a8ac8,0xc85a8a,0x6aa85a][(i+c*3)%4]},{t:t+i*1.3,nolegs:1,arm:o.arm!=null?[o.arm+sin(t*7+i)*.2,.2]:[.1,.1],mouth:o.mo||(on?'laugh':'x'),sleep:o.zz?(i%2):0,quiet:1,s:.93})}}
 if(on){const sp=o.sp??1;for(let i=0;i<26;i++){const u=(t*.55+i/26)%1,b=(.5+2.4*u)*Math.min(1,on*1.2),z=-4+sin(i*2.4)*u*1.2;halo(X-1.6-u*7*sp+sin(i*3)*u,5.4+u*6,z,b*1.5,[.55,.56,.62],.5*(1-u)*sin(Math.min(1,u*8)*1.57))}}}
/* a room: pal = wall colour, sky = colour outside the window */
function den(t,wl,sky,o={}){B(I,0,-.5,4,30,1,26,0x5a3a26,-2);for(let i=-11;i<12;i++)B(I,i*1.0,.0,3,.96,.1,24,[0x8a5a38,0x7d5032,0x94633f][(i+30)%3],-2,.025);B(I,0,7,-5.5,30,15,.6,wl,-4);B(I,0,1.5,-5.1,30,.3,.2,0xf0e6d4,0,.05);B(I,0,.5,-5.1,30,1,.24,0xf0e6d4,0,.05);for(const g of[-1,1])B(I,g*11,7,5,.6,15,24,wl,-4);
 const x=o.wx??-2.6;B(I,x,7,-5.15,4.6,4.6,.1,sky,.75,.02);for(const a of[-2.3,0,2.3]){B(I,x+a,7,-5,.28,4.8,.3,0xf6f0e4,0,.05);B(I,x,7+a,-5,4.9,.28,.3,0xf6f0e4,0,.05)}for(const g of[-1,1])for(let i=0;i<4;i++)B(M(T(x+g*(2.9-i*.3),6.7,-4.7+(i%2)*.15),RX(sin(t+i)*.01)),0,0,0,.4,6.4,.28,i%2?0xb8503c:0xc86048,-6,.14);
 B(I,4.3,7.2,-5.1,2.4,2.8,.16,0x8a5a30,-2,.06);B(I,4.3,7.2,-5,2,2.4,.1,0x9ac0c8);B(I,4.3,6.6,-4.95,1.2,1,.06,0x4a8a5a,0,.4);B(I,0,.1,3,11,.14,7,0x4a5a8a,-6,.06);B(I,0,.13,3,9.8,.14,5.8,0x6a7ab0,-6,.06)}
const SGN=['IT IS ILLEGAL','TO SAY','GOODBYE'];
const tsign=(z,top,lines,s=1.12,y=7.2,dx=0)=>{const m=M(T(dx,y,z),SC(s));for(const g of[-1,1]){B(m,g*3.3,-1.4-y/2/s*.5,-.12,.42,y/s+2.4,.42,0x5a3c26,-2,.08)}B(m,0,0,-.06,7.6,5,.3,0x4a3020,-2,.1);SIGN(M(m,T(0,0,.11)),7.1,4.5,top,lines);B(m,0,2.62,0,7.8,.3,.7,0xf2f6ff,-8,.14);for(const a of[-3.35,3.35])for(const b of[-2.1,2.1])B(m,a,b,.13,.17,.17,.1,0xd8b04a,-7,.07)};
/* the first shot and the very last frame share this set */
function opening(t,o={}){station(t,{lit:i=>1});train(14.5,t,{on:0,arm:2.5,sn:1,n:2});tsign(1.6,'TOWN LAW No. 51',SGN);light(0,8,8,15,[1,.84,.6],1.9);person(-1.7,0,6.6,HERO,{t,yaw:o.yaw??.25,mouth:'smile',brow:-.1,arm:[.15,.15],hp:0,...o.z})}
const OE=[.2,4.3,18.2],OL=[0,6.0,1.6],OF=.86;
F=[
// 0 the law
(t,D,S)=>{opening(t);shots(t,D,[[0,SNO,OE,[0,4.4,17.4],OL,0,OF,0,{soft:1}],[D*.6,SNO,[-3.4,4.6,17.4],[-2.4,4.8,16.0],[0,6.5,1],[0,6.5,1],.84,.05]])},
// 1 mayor won't say why
(t,D,S)=>{station(t);train(14.5,t,{sn:1,zz:1});const u=ea((t-.45)/.5);pal(GRAN,.2,0,4,{t,yaw:mix(.1,-1.9,u),mouth:'sad',brow:.2,arm:[.25,.9],elbow:[.2,1.3],hp:.14*u,look:[0,-.4]});person(-3.0,0,6,HERO,{t,yaw:1.7,mouth:'o',quiet:0,arm:[.1,.6]});light(2,5,9,12,[1,.8,.58],1.7);light(-3,4,8,7,[.6,.7,1.1],.8);
 shots(t,D,[[0,SNO,[1.4,4.3,13.2],[.8,4.2,11.6],[-.5,4.2,4],0,.74,-.03]])},
// 2 phone calls: days flash past, the knitting grows
(t,D,S)=>{const cy=t*2.6,d=.5+.5*sin(cy*PI*2/2),sky=m3([.05,.08,.28],[.62,.86,1],ea(d)),L=cl(t/1.6);den(t,0x6f8f7c,sky);const m=M(T(0,0,.2));B(m,0,.9,0,4.4,1.3,3.2,0xc88a3c,-6,.35);B(m,0,2.8,-1.5,4.4,4,.9,0xc88a3c,-6,.4);for(const g of[-1,1])B(m,g*2.1,1.8,.1,.9,1.6,3.2,0xb87a30,-6,.38);
 person(0,.35,.5,{...NEI,big:0,sh:0x3a8a9a,lg:0x4a4060,ha:0x6a6468},{t,sit:1,mouth:(t*3.3%1)>.5?'o':'laugh',arm:[1.1+sin(t*18)*.12,2.15],elbow:[.7,1.55],out:-.04,hr:-.1});
 const h=M(T(.98,4.1,1.1),RZ(-.12),RX(-.1));B(h,0,0,0,.3,1.3,.34,0x1e1c24,-7,.14);B(h,-.08,.55,.05,.46,.36,.5,0x1e1c24,-7,.15);B(h,-.08,-.55,.1,.46,.36,.5,0x1e1c24,-7,.15);
 B(I,4.1,1.3,.6,1.8,2.6,1.8,0x6a4228,-2,.08);B(I,4.1,2.85,.6,1.3,.6,1.2,0x1e1c24,-7,.2);let p=[1.05,3.5,1.2];for(let i=1;i<10;i++){const q=[mix(1.05,4.1,i/9),3.5-sin(i/9*PI)*1.2-.06*i,mix(1.2,.8,i/9)+sin(i*9)*.1];seg(p,q,.07,C(0x1e1c24),0);p=q}
 const N=Math.floor(5+L*30);for(let i=0;i<N;i++){const a=i<5?[-.35,2.15-i*.38+.1,2.1+i*.16]:[-.35+sin(i*.42)*(1.1+i*.05),.32+.05*(i%2)+.25*abs(sin(i*.8)),2.7+(i-5)*.2];B(M(T(...a),RY(sin(i*.42)*.5),RX(i<5?-1.2:0)),0,0,0,1.15,.13,.42,i%4<2?0x4a86d8:0xf2f4fa,-6,.05)}
 for(let i=0;i<Math.floor(1+L*6);i++){B(I,-3.6+(i%3)*.75,.5+Math.floor(i/3)*.55,2.6-(i%2)*.4,.55,.5,.55,[0xf2e6d8,0xe07a6a,0x7ab0d8][i%3],-7,.14)}
 light(-2.4,7,-1,16,d>.5?[1,.9,.7]:[.3,.42,1],1.9);light(1,6,8,13,[1,.78,.52],1.5);
 shots(t,D,[[0,WARM,[-3,4.4,14],[-1.6,4.3,12.6],[.1,3.6,0],0,.78,.05],[D*.5,WARM,[2.4,2.2,12.4],[1.6,2.6,11.4],[0,3.3,0],0,.84,-.05]])},
// 3 dinner guests
(t,D,S)=>{den(t,0x9a6a5a,[.06,.1,.3],{wx:-3});B(I,0,1.75,1.8,10,.28,3,0xb87848,-2,.06);for(const a of[-4.5,4.5])for(const b of[.7,2.9])B(I,a,.85,b,.35,1.7,.35,0x8a5630,-2);B(I,0,1.92,1.8,9,.06,1.3,0xf4eee0,-6,.02);
 [[-3.3,0],[-1.1,1],[1.1,2],[3.3,3]].forEach(([x,i])=>{person(x,.5,-.6,{...P5[i],sh:[0xe0a0b8,0x88b8d8,0xe8d890,0xa0d0a8][i]},{t:t+i,arm:[1,1],elbow:.9,sleep:1,night:[0x6a8af0,0xe86a7a,0x58b088,0xf0b040][i],mouth:i%2?'o':'smile',hp:.14+sin(t*1.8+i)*.06,hr:(i%2?-.16:.16)});if(t>.3+i*.16)B(I,x,2.1,1.9,.95,.1,.95,0xf6f4ee,-7,.05);zzz(x,4.6,-.4,t+i*.6,.55)});
 for(let i=0;i<3;i++){const m=M(T(-3.8+i*.3,.55+i*1.0,5.1-i*.1),RY(.3-i*.35));B(m,0,0,0,2.3-.3*i,.95,1.1,[0x8a4a30,0x3a6a8a,0xc89a3a][i],-7,.12);B(m,0,.55,0,.6,.14,.16,0x2a2420,0,.05)}
 const u=ea(t/.7);person(mix(5.4,2.7,u),0,4.9,{...SIS,cape:0,sh:0xe87a50},{t,yaw:-.55,walk:u<.97?t*9:null,arm:[1.25,1.25],elbow:.35,out:-.1,mouth:'sad',brow:.25,look:[-.6,0]});const px=mix(5.4,2.7,u)-.9;B(I,px+.1,2.85,6.3,1.5,.14,1.5,0xf6f4ee,-7,.06);B(I,px+.1,3.05,6.3,1.3,.36,1.3,0xd89a4a,0,.16);for(let i=0;i<3;i++)halo(px+.1,3.5+((t*.8+i/3)%1)*1.2,6.3,.45,[.5,.45,.4],.4);
 light(0,7.5,3.5,14,[1,.74,.42],2.1);light(1,4,10,10,[1,.8,.6],1);halo(0,8.4,1,1.6,[1,.75,.4],.5);
 shots(t,D,[[0,WARM,[-4.2,5.2,14.5],[-2.8,4.9,13.6],[-1.2,3.4,0],[-.8,3.4,0],.84,.05],[D*.5,WARM,[2.2,4.6,14.4],[1.6,4.5,13],[1.3,3.5,2],0,.8,-.04]])},
// 4 no train has left
(t,D,S)=>{const X=mix(9,10,.5);station(t,{nolamp:1,lit:i=>i%2});lampP(1.2,.6);train(X,t,{sn:1.25,arm:2.3,mo:'x',n:2});for(let i=0;i<8;i++)LK(M(T(X-.6-i*.9,.9,-2.35),RX(PI-.05)),.16,.7+rnd(i)*.5,0,0xd8ecff,.3);const u=ea((t-.9)/.25);light(4,5,4,13,[.6,.74,1.25],1.5);light(-6,4,2,9,[1,.75,.45],1);person(7,0,1.3,{...MAIL,bag:0,cap:0x223a66,sh:0x2a4a80},{t,yaw:-.25,sleep:1,mouth:'o',hp:.22,arm:[.1,.1]});B(I,7,4.95,1.3,1.1,.34,1.1,0xf2f6ff,-8,.15);for(const g of[-1,1])B(I,7+g*1.1,3.15,1.3,.7,.24,.7,0xf2f6ff,-8,.1);
 shots(t,D,[[0,SNO,[-9,5,14],[-5.6,4.6,12.4],[-6,3.9,-4],[-4.6,3.9,-4],.82,-.05],[D*.5,SNO,[12.6,1.8,11],[11.4,2.4,10],[7.7,3.6,-2],[7.7,3.6,-2],.86,.07]])},
// 5 the mayor on the bench
(t,D,S)=>{station(t,{sx:2,lit:i=>i%2});train(-4,t,{sn:1,zz:1,n:1});clockP(-6.2,.2,1.1);bench(0,3.6,1.05);pal(GRAM,.0,0,3.6,{t,yaw:1.05,sit:1,mouth:'x',brow:.24,arm:[.75,.75],elbow:.5,out:-.1,hp:.05,look:[.2,0]});light(2.5,5.5,7,10,[1,.78,.5],1.7);if(t>S[1]-.1)person(-3.4,0,6.6,HERO,{t,yaw:1.9,mouth:'o',brow:.2,arm:[.1,.1]});
 shots(t,D,[[0,SNO,[9,6.6,15],[6.6,5,14],[.4,3.6,3],0,.8,.05,{soft:1}],[S[1]-.1,SNO,[3.6,3.9,10.4],[3.1,3.9,8.8],[.2,3.7,3.6],[.3,3.75,3.6],.7,-.03]])},
// 6 lean in
(t,D,S)=>{station(t,{sx:4,lit:i=>0});train(.2,t,{sn:1,zz:1,n:1});clockP(-7.5,.2,1.1);const u=ea((t-.15)/.8);person(3.3-u*.3,0,-1,HERO,{t,yaw:-1.25+.3*(1-u),pitch:.16*u,mouth:'o',brow:.12,arm:[2.0*u+.1,.2],elbow:[1.35*u,.2],out:.05,hp:-.05});light(3.6,4.5,3.4,9,[1,.8,.55],1.5);light(.6,4,0,6,[.6,.75,1.3],1);FX.hz=.25;
 shots(t,D,[[0,SNO,[6.4,3.6,11],[4.6,3.5,8.6],[1.9,3.5,-2],[1.8,3.5,-2],.72,.05,{soft:1}]])},
// 7 BYE
(t,D,S)=>{const hit=S[0]+.75,on=t>hit,T2=slow(t,hit+.14,1.7,.2),q=Math.max(0,T2-hit),u=q/1.25,go=max0(t-hit-2.05),X=.2+go*go*4.3,li=on?1:0;
 station(T2,{sx:2+Math.min(X,9)*.4,lit:i=>on&&q>.1+abs(i)*.06,sn:110,nolamp:1,nosnow:!on});lampP(-9,.6);lampP(13,-9.5,on&&q>.2);train(X,T2,{on:li*(1+.5*Math.exp(-q*5)),r:go*go*4.3+(on?sin(cl(q/.5)*PI)*.6:0),sn:on?max0(1-q*4):1,zz:on?0:1,n:3,arm:on?2.6:null,y:on?.35*sin(cl(q/.5)*PI):0,sp:1+go*.5});clockP(-7.5,.2,1.1+(on?go*5+q*.6:0));
 const j=on?sin(cl(q/.95)*PI):0;person(on?3+ea(q/.9)*1.4:3,j*1.2,on?-1+ea(q/.9)*2.6:-1,HERO,{t:T2,yaw:on?mix(-1.25,-.7,ea(q/.5)):-1.25,pitch:on?-.22*j:.16,mouth:'o',quiet:on?1:0,brow:on?.34:.12,arm:on?[2.5*Math.max(j,.2),2.5*Math.max(j,.2)]:[2.1,.2],elbow:on?.2:[1.35,.2],out:on?.4:.05,hp:-.06});
 if(!on){const k=cl((t-S[0]-.12)/.6);for(let i=0;i<5;i++)halo(mix(2.2,.85,k)+i*.05,3.35+sin(i*2)*.1,mix(-.8,-3.2,k)+i*.14,.35+.25*k,[.75,.85,1],.6*sin(Math.min(1,k*3)*1.57))}
 else{shock(.6,.1,-2.4,u,[1,.8,.45],22,1);for(let i=0;i<90;i++){const a=rnd(i)*6.28,v=2+rnd(i+3)*7,y=(i%2?6.3:3.9)+(3+rnd(i+6)*6)*q-5.5*q*q;if(y>0&&q<2)B(M(T(X-rnd(i+9)*26+cos(a)*v*q,y,-4+sin(a)*v*q+q*3),RX(q*5+i),RZ(i)),0,0,0,.2+rnd(i+1)*.5,.16+rnd(i+2)*.3,.3,0xf4f8ff,-8,.1)}for(const g of[0,1])for(let i=0;i<16;i++){const e=1-Math.exp(-q*3);halo(X-1-i*.5,-.4+rnd(i)*1.6+e,-2+e*(2+rnd(i)*4)*(g?1:-1),(1+e*2.6),[.5,.5,.55],.42*Math.exp(-q*1.3))}FX.flash=Math.min(FX.flash,.4);light(.5,4,1,16,[1,.8,.48],1.7*Math.exp(-q*1.2)+.5);if(go>0)motes(t,22,[1,.8,.45],{w:16,x:2})}
 if(!on){light(3.6,4.5,3.4,9,[1,.8,.55],1.1);light(.8,4,0,5,[.6,.75,1.3],1);FX.hz=.25}FX.shake=Math.max(FX.shake,go>0?.02:0);
 shots(t,D,[[0,SNO,[2.6,3.5,6.2],[2.2,3.45,5],[1.9,3.45,-2],0,.66,-.03],[hit,SNO,[7.5,2.0,10.5],[9,3.6,14.5],[.8,4,-2.6],[.2,4.4,-3],.92,.08,{orbit:.75}],[hit+2.0,SNO,[15.5,1.5,.6],[17.5,3.4,2.6],[2,3.7,-3.2],[2,4.1,-3.6],.8,-.05]])},
// 8 fifty years ago
(t,D,S)=>{station(t,{sx:0,day:1,sn:70});const go=max0(t-S[0]-1.3);train(15.6+4.2+go*go*.3,t,{on:.6,r:go*go*.3,sn:0,ppl:0,n:1,sp:.6});const x=go*go*.3;pal(LAD,x,.7,-3.1,{t,nolegs:1,mouth:'smile',wave:1,arm:[.9,0],yaw:.05,brow:.2});pal(YOUNG,-2.6,0,1.9,{t,yaw:PI-.55+Math.min(.5,x*.1),wave:1,arm:[.1,0],mouth:'smile'});light(0,5,3,11,[1,.8,.5],.9);motes(t,20,[1,.85,.5]);
 shots(t,D,[[0,OLD,[-2.6,4.7,13],[-1.4,4.6,11.4],[-1,4,-1],[-.9,4,-1],.76,.04,{soft:1}],[S[0]+1.15,OLD,[2.8,4.4,5.8],[2.6,4.4,5.4],[.1,4.2,-3],[.5,4.2,-3],.74,-.04]])},
// 9 never came back: seasons turn, empty rails
(t,D,S)=>{const k=cl(t/(D*.8)),E={...OLD,a:m3(OLD.a,SNO.a,k),b:m3(OLD.b,SNO.b,k),lc:m3(OLD.lc,SNO.lc,k),sky:m3(OLD.sky,SNO.sky,k),gnd:m3(OLD.gnd,SNO.gnd,k),fog:m3(OLD.fog,SNO.fog,k),tint:m3(OLD.tint,SNO.tint,k)};station(t,{sx:2,day:k<.45?1:0,lit:i=>k>.45&&i%2,sn:150});const p={...YOUNG,ha:[...MIXC(YOUNG.ha,GRAN.ha,ea((k-.25)/.5))],sh:k<.5?YOUNG.sh:GRAN.sh};pal(p,0,0,2.2,{t,yaw:.95,mouth:k>.3?'sad':'smile',brow:.25*k,arm:[.1,mix(1.2,.1,ea(k*1.4))],hp:.13*k,look:[.3,0]});light(2.5,5,6,9,[1,.8,.55],1.2);
 shots(t,D,[[0,E,[4.2,4.2,11.5],[3,4.1,8.4],[.3,4,2],0,.72,.0,{soft:1}]])},
// 10 banned the word, trains stop
(t,D,S)=>{const c=S[1]-.08,b=S[1]+.55;if(t<c){station(t);const h=max0(1-abs((t-.55)/.12)),p=ea((t-.1)/.45);{const m=M(T(0,(1-p)*3.4+0,2),I);B(M(m,T(-3.6,4.1,0)),0,0,0,.4,8.4,.4,0x5a3c26,-2);B(M(m,T(3.6,4.1,0)),0,0,0,.4,8.4,.4,0x5a3c26,-2);SIGN(M(m,T(0,6.3,.2)),7.4,4,'NEW TOWN LAW',['NOBODY SAYS','GOODBYE'],{})}FX.shake=.09*h;pal(GRAN,1.7,0,6.4,{t,yaw:PI+.5,mouth:'sad',arm:[.3,1.9-p*.6],elbow:.2});light(0,7,8,13,[1,.82,.58],1.9)}else{const z=t-b,v=z<0?-z*8:0;station(t,{sx:2,lit:i=>z<.1});train(3.4-v,t,{on:z<0?1:max0(1-z*3)*(.5+.5*sin(z*50)),r:-v,sn:cl(z*1.5)*.6,n:2,arm:z<0?2.3:.2,mo:z<0?0:'o'});FX.shake=z>0?.12*Math.exp(-z*7):.015;if(z>-.35&&z<.5)for(let i=0;i<22;i++){const q=(t*3+rnd(i))%1;halo(3.4-v-2-rnd(i+2)*6+q*1.5,-.7+q*1.2,-2.2+q,.3,[1,.7,.25],1-q)}light(5,5,4,10,[.6,.75,1.2],1.2)}
 shots(t,D,[[0,SNO,[-2.4,4.2,17.5],[-1.2,4.3,16.2],[0,5.4,2],0,.86,-.04],[c,SNO,[11,1.5,8.5],[10,2.2,8],[1,3.2,-4],[1.4,3.3,-4],.9,.07]])},
// 11 including his
(t,D,S)=>{B(I,0,-.9,-10,280,1,120,0xc4d0e8,-4,.02);window.SX=0;for(let i=0;i<9;i++){const x=(i-4)*26,hh=12+rnd(i)*14;B([26,0,0,0,0,hh,0,0,0,0,13,0,x,-3,-60-(i%3)*10,1],0,0,0,2,2,2,0x6a7ca8,-1,1)}for(const z of[-5.2,-2.8])B(I,0,-.3,z,260,.2,.18,0xa8b0bc,-7,.04);snow(t,230);const X=16.3+4.2-3.3;train(19.8,t,{sn:1.6,ppl:0,n:1});pal(GENT,0,.7,-3.1,{t,nolegs:1,mouth:t>S[0]+1.05?'smile':'sad',brow:.28,arm:[.9,.9],elbow:.6,hp:.05,look:[-.5,.1]});light(0,4.6,-.4,6,[1,.74,.42],2);halo(-1.5,3.2,-2,1,[1,.7,.3],.5);FX.hz=.25;
 shots(t,D,[[0,SNO,[-1.2,5.6,17],[-.6,4.9,10],[0,4,-3],[0,4.2,-3],.8,.03,{soft:1}],[S[0]+.9,SNO,[1.2,4.5,5.2],[.9,4.45,4.2],[0,4.3,-3],0,.7,-.03]])},
// 12 this morning
(t,D,S)=>{const a=S[0]+1.05,b=a+.95;let v=max0(1-t/(a+.1));station(t,{sx:2,day:1,sn:60});const X=19.8-v*v*22;train(X,t,{on:1,r:X,sn:0,arm:2.5,n:2,skipP:t<b?9:1,sp:.3});
 if(t<a){pal(GRAM,.3,0,.5,{t,yaw:1.35,mouth:t>S[0]?'o':'x',brow:.3,arm:[.2,.2]});person(3.5,0,1,HERO,{t,yaw:.9,mouth:'o',quiet:1})}
 else{const u=ea((t-a)/.9),h=ea((t-b-.2)/.55),gx=mix(2.5,.8,Math.max(u*.45,h)),mx=mix(-2.3,-.7,Math.max(u*.4,h)),w=h>.01&&h<.99;pal(GENT,gx,0,2-.05*h,{t,yaw:-PI/2+.3,walk:u<.95||w?t*9:null,stride:.5,mouth:'laugh',brow:.22,arm:[mix(.2,1.5,h),mix(.5,1.35,h)],elbow:h>.5?.75:.1,out:-.05,pitch:.07*h});pal(GRAM,mx,0,1.25,{t,yaw:PI/2-.3,walk:u<.95||w?t*9+1:null,stride:.5,mouth:t>b?'laugh':'o',brow:.3,arm:[mix(.2,1.35,h),mix(.5,1.5,h)],elbow:h>.5?.75:.1,out:-.05,pitch:.07*h});if(t>b+.6){person(-4.1,0,-.2,HERO,{t,yaw:.9,mouth:'smile',quiet:1,arm:[.2,.2]})}motes(t,34,[1,.85,.55]);if(t>b+.6)conf(t,36,-2)}
 light(0,5,7,13,[1,.84,.66],1.2);light(0,4,-1,8,[1,.7,.4],.8);
 shots(t,D,[[0,MRN,[8.4,1.7,11],[7.4,2.6,10.4],[0,3.6,-3],[.4,3.7,-3],.9,.06,{soft:1}],[a,MRN,[2.4,4.7,16.4],[1,4.3,14.4],[.4,4,1],[.1,4,1],.82,-.04],[b,MRN,[-2.6,3.4,9.4],[1.6,3.9,10.6],[.2,3.9,1.6],0,.76,.03,{orbit:.3}]])},
// 13 new law
(t,D,S)=>{station(t,{day:1,sn:50});train(18,t,{on:.7,sn:0,arm:2.5,n:2,sp:.3});const k=ea((t-S[1]+.05)/.16);tsign(1.6,'TOWN LAW No. 52',k<1?['ALWAYS',' ']:['ALWAYS','COME BACK']);FX.shake=k>=1?.1*Math.exp(-(t-S[1]-.1)*9):0;pal(GRAM,-2.2,0,6.2,{t,yaw:.3,mouth:'smile',arm:[.2,.2]});pal(GENT,2.2,0,6.2,{t,yaw:-.3,mouth:'smile',arm:[.2,.2]});light(0,6,10,13,[1,.88,.7],1);
 shots(t,D,[[0,MRN,[-1,4.3,18.8],[-.3,4.4,17.8],[0,6.0,1.6],0,.86,-.03]])},
// 14 back to the first frame
(t,D,S)=>{const u=ea(t/(D-.04));opening(t,{yaw:mix(-.5,.25,u)});flush(SNO,m3([-3.4,5.4,20],OE,u),m3([-.4,4.9,1.6],OL,u),mix(.9,OF,u),-.03*(1-u))}];
