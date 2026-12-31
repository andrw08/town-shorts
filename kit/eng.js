const W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;
const gl=cv.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true,alpha:false});
gl.getExtension('EXT_color_buffer_float');gl.getExtension('EXT_color_buffer_half_float');gl.getExtension('OES_texture_float_linear');
const V={sub:(a,b)=>a.map((v,i)=>v-b[i]),n:a=>{const l=Math.hypot(...a);return a.map(v=>v/l)},x:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],d:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]};
const mul=(a,b)=>{const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
const M=(...m)=>m.reduce(mul),I=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
const T=(x,y,z)=>[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1],SC=s=>[s,0,0,0,0,s,0,0,0,0,s,0,0,0,0,1];
const RX=a=>{const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]},RY=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]},RZ=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]};
const look=(e,c)=>{const z=V.n(V.sub(e,c)),x=V.n(V.x([0,1,0],z)),y=V.x(z,x);return{m:[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-V.d(x,e),-V.d(y,e),-V.d(z,e),1],x,y,z}};
const persp=(f,a,n,r)=>{const t=1/Math.tan(f/2);return[t/a,0,0,0,0,t,0,0,0,0,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0]},ortho=(s,n,f)=>[1/s,0,0,0,0,1/s,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1];
function prog(v,f){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const q=gl.createShader(t);gl.shaderSource(q,'#version 300 es\nprecision highp float;\nprecision highp sampler2DShadow;\n'+s);gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(q);gl.attachShader(p,q)}
 ['p','s','m0','m1','m2','m3','hf','col'].forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p);const u={};return{p,u:n=>u[n]??(u[n]=gl.getUniformLocation(p,n))}}
const VS=`in vec3 p;in vec3 s;in vec4 m0,m1,m2,m3,hf,col;uniform int kind;
invariant gl_Position;
void xf(out vec3 w,out vec3 n){mat4 m=mat4(m0,m1,m2,m3);vec3 q;if(kind==0){float r=min(hf.w,min(hf.x,min(hf.y,hf.z)));q=s*(hf.xyz-r)+p*r;n=p;}else{q=p*hf.xyz;n=normalize(s/hf.xyz);}w=(m*vec4(q,1)).xyz;n=normalize(mat3(m)*n);}`;
const NOISE=`float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
`;
const main=prog(VS+`uniform mat4 vp,sp;out vec3 vw,vn,vl,vm;out vec4 vc;out vec3 vs;void main(){vec3 w,n;xf(w,n);vw=w;vn=n;vc=col;vec3 q0;if(kind==0){float r=min(hf.w,min(hf.x,min(hf.y,hf.z)));q0=s*(hf.xyz-r)+p*r;vm=p;}else{q0=p*hf.xyz;vm=normalize(s/hf.xyz);}vl=q0;vec4 q=sp*vec4(w+n*.05,1);vs=q.xyz*.5+.5;gl_Position=vp*vec4(w,1);}`,
NOISE+`in vec3 vw,vn,vl,vm;in vec4 vc;in vec3 vs;uniform vec3 eye,ld,lc,sky,gnd,fog;uniform float fd;uniform vec4 pl[8];uniform vec3 pc[8];uniform int np;uniform sampler2DShadow sm;out vec4 o;
// mat (negative alpha): 1 grass 2 wood 3 roof tiles 4 plaster 5 asphalt 6 cloth 7 metal/gloss 8 leaves 9 stone
void main(){vec3 n=normalize(vn),v=normalize(eye-vw);vec3 c=pow(vc.rgb,vec3(2.2));int mt=vc.a<0.?int(-vc.a+.5):0;float em=max(vc.a,0.),gl=.35,sh=36.;
vec3 am=abs(vm);vec2 uv=am.y>.6?vl.xz:(am.x>.6?vl.zy:vl.xy);float d0=length(eye-vw),lod=clamp(1.-d0/70.,0.,1.);
if(mt==1){float a=ns(vec3(vw.xz*.35,1.)),b=ns(vec3(vw.xz*2.2,4.)),e=ns(vec3(vw.x*9.,vw.z*3.5,2.));c*=.72+.42*a+.22*b*lod+(e-.5)*.42*lod;c=mix(c,c*vec3(1.35,1.12,.55),smoothstep(.55,.9,a)*.35);gl=.05;}
else if(mt==2){float pw=ns(vec3(uv.x*1.1,uv.y*9.,vl.z*.2+3.)),q=ns(vec3(uv.x*4.,uv.y*30.,1.));c*=.8+.3*pw+.16*(q-.5)*lod;gl=.3;}
else if(mt==3){vec2 g=vec2(uv.x*1.1,uv.y*1.5);g.x+=.5*mod(floor(g.y),2.);vec2 f=fract(g);float e=smoothstep(0.,.1,f.x)*smoothstep(1.,.9,f.x)*smoothstep(0.,.16,f.y);c*=(.66+.4*e)*(.86+.3*h3(vec3(floor(g),1.)));n=normalize(n+vec3(0,(f.y-.5)*.35*lod,0));gl=.18;}
else if(mt==4){float q=ns(vec3(uv*7.,vl.z))*.5+ns(vec3(uv*22.,1.))*.5;c*=.9+.18*q;c*=.9+.1*smoothstep(-2.6,1.,vl.y);gl=.1;}
else if(mt==5){float q=ns(vec3(vw.xz*13.,1.)),w=ns(vec3(vw.xz*.7,2.));c*=.8+.24*w+.3*(q-.5)*lod;gl=.22;sh=18.;}
else if(mt==6){float q=sin(uv.x*46.)*sin(uv.y*46.),w=ns(vec3(uv*2.6,vl.z*2.));c*=.9+.16*w+.035*q*lod;gl=.08;}
else if(mt==7){gl=1.5;sh=90.;}
else if(mt==8){float a=ns(vl*2.4),b=ns(vl*6.5);c*=.6+.55*a+.35*b*lod;n=normalize(n+(vec3(ns(vl*5.),ns(vl*5.+9.),ns(vl*5.+17.))-.5)*1.1);gl=.12;}
else if(mt==9){vec2 g=uv*vec2(.9,1.3);g.x+=.5*mod(floor(g.y),2.);vec2 f=fract(g);float e=smoothstep(0.,.05,f.x)*smoothstep(0.,.07,f.y);c*=(.72+.3*e)*(.88+.22*h3(vec3(floor(g),5.)))*(.92+.16*ns(vec3(uv*9.,2.)));gl=.15;}
else c*=.95+.1*ns(vl*3.);
float s=0.,ra=h3(vec3(gl_FragCoord.xy,1.))*6.283;for(int i=0;i<5;i++){float a=ra+float(i)*2.4,rr=sqrt((float(i)+.5)/5.)*.0015;s+=texture(sm,vec3(vs.xy+vec2(cos(a),sin(a))*rr,vs.z-.0013));}s*=.2;
float nl=dot(n,ld),wr=max(nl,0.);vec3 L=lc*wr*s+lc*.10*max(0.,nl*.5+.5)*vec3(1.1,.75,.6)+mix(gnd,sky,n.y*.5+.5);L*=mix(.66,1.,smoothstep(0.,2.4,vw.y+n.y*1.6));
vec3 sp=vec3(0);for(int i=0;i<np;i++){vec3 d=pl[i].xyz-vw;float q=length(d),a=max(0.,1.-q/pl[i].w);a*=a;vec3 l=d/max(q,.01);L+=pc[i]*a*(max(dot(n,l),0.)*.85+.15);sp+=pc[i]*a*pow(max(dot(n,normalize(l+v)),0.),sh)*gl*.6;}
vec3 h=normalize(ld+v);sp+=lc*s*pow(max(dot(n,h),0.),sh)*gl;float fr=pow(1.-max(dot(n,v),0.),3.);
vec3 r=c*L+sp+sky*fr*(.16+.3*gl)+lc*fr*max(dot(-v,ld)*.5+.5,0.)*.35*s;
r=mix(r,c*(1.25+em*1.25),clamp(em,0.,1.));float f=1.-exp(-pow(d0*fd,2.));r=mix(r,fog,f*(1.-.8*clamp(em,0.,1.)));o=vec4(r,1);}`);
const pre=prog(VS+`uniform mat4 vp;void main(){vec3 w,n;xf(w,n);gl_Position=vp*vec4(w,1);}`,`void main(){}`);
const sh=prog(VS+`uniform mat4 sp;void main(){vec3 w,n;xf(w,n);gl_Position=sp*vec4(w,1);}`,`void main(){}`);
const skyP=prog(`out vec2 u;void main(){u=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(u,1,1);}`,`in vec2 u;out vec4 o;uniform vec3 X,Y,Z,a,b,sd,sc;uniform vec2 k;void main(){vec3 d=normalize(u.x*k.x*X+u.y*k.y*Y-Z);float t=smoothstep(-.05,.6,d.y);vec3 c=mix(b,a,t);float s=pow(max(dot(d,sd),0.),6.)*.18+pow(max(dot(d,sd),0.),90.)*.5;c=pow(c,vec3(2.2))*1.12+sc*s;o=vec4(c,1);}`);
// halo sprites
const hal=prog(`uniform mat4 vp;uniform vec3 c,X,Y;uniform float r;out vec2 u;void main(){u=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;gl_Position=vp*vec4(c+(X*u.x+Y*u.y)*r,1);}`,`in vec2 u;out vec4 o;uniform vec3 k;void main(){float a=max(0.,1.-length(u));o=vec4(k*k*a*a*1.05,1);}`);
function mesh(d){const v=gl.createVertexArray();gl.bindVertexArray(v);{const m=new Map(),o=[],ix=[];for(let i=0;i<d.length;i+=6){const k=d.slice(i,i+6).map(x=>x.toFixed(4)).join();let j=m.get(k);if(j===undefined){j=o.length/6;m.set(k,j);o.push(...d.slice(i,i+6))}ix.push(j)}d=o;d.ix=ix;gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW)}const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);for(let i=0;i<2;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12)}
 const ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ib);for(let i=0;i<6;i++){gl.enableVertexAttribArray(2+i);gl.vertexAttribPointer(2+i,4,gl.FLOAT,false,96,i*16);gl.vertexAttribDivisor(2+i,1)}return{v,ib,n:d.ix.length,L:[]}}
const mkbox=S=>{const th=[],ph=[],o=[];for(const h of[0,1])for(let i=0;i<=S;i++)th.push([(h+i/S)*Math.PI/2,h?-1:1]);for(let q=0;q<4;q++)for(let i=0;i<=S;i++)ph.push([(q+i/S)*Math.PI/2,[[1,1],[-1,1],[-1,-1],[1,-1]][q]]);
 const P=(a,b)=>[Math.sin(a[0])*Math.cos(b[0]),Math.cos(a[0]),Math.sin(a[0])*Math.sin(b[0]),b[1][0],a[1],b[1][1]];
 for(let i=0;i<th.length-1;i++)for(let j=0;j<ph.length;j++){const a=th[i],b=th[i+1],c=ph[j],d=ph[(j+1)%ph.length];o.push(...P(a,c),...P(b,d),...P(b,c),...P(a,c),...P(a,d),...P(b,d))}
 for(const y of[1,-1]){const q=[[1,1],[-1,1],[-1,-1],[1,-1]].map(e=>[0,y,0,e[0],y,e[1]]);for(const k of(y>0?[0,2,1,0,3,2]:[0,1,2,0,2,3]))o.push(...q[k])}return mesh(o)};const box=mkbox(3),boxL=mkbox(1);
const pri=(()=>{const o=[],q=(n,...p)=>{for(const v of p)o.push(...v,...n)};const A=[-1,-1,1],B=[1,-1,1],C=[0,1,1],a=[-1,-1,-1],b=[1,-1,-1],c=[0,1,-1];q([0,0,1],A,B,C);q([0,0,-1],b,a,c);q([2,1,0],B,b,c,B,c,C);q([-2,1,0],a,A,C,a,C,c);q([0,-1,0],a,b,B,a,B,A);return mesh(o)})();
const SM=2048,tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SM,SM);for(const[k,v]of[[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,tx,0);
const tex=(w,h,f,fmt,ty,mip)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,mip||1,f,w,h);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t};
const fbo=(c,d)=>{const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);if(c)gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,c,0);if(d)gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,d,0);return f};
const cT=tex(W,H,gl.RGBA16F,0,0,6),dT=tex(W,H,gl.DEPTH_COMPONENT24);gl.bindTexture(gl.TEXTURE_2D,dT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);const rF=fbo(cT,dT);
const aw=W/3|0,ah=H/3|0,aT=tex(aw,ah,gl.R8),aF=fbo(aT);const BL=[];for(let i=0,w=W>>1,h=H>>1;i<5;i++,w>>=1,h>>=1){const t=tex(w,h,gl.RGBA16F);BL.push({t,f:fbo(t),w,h})}
const FSQ=`out vec2 u;void main(){u=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(u*2.-1.,0,1);}`;
const aoP=prog(FSQ,`in vec2 u;out vec4 o;uniform highp sampler2D d;uniform vec2 k,px;float Z(vec2 p){float z=texture(d,p).r*2.-1.;return 2.*.3*260./(260.3-z*259.7);}
vec3 P(vec2 p){float z=Z(p);return vec3((p*2.-1.)*k*z,-z);}
void main(){vec3 p=P(u);if(-p.z>150.){o=vec4(1);return;}vec3 a=P(u+vec2(px.x,0))-p,a2=p-P(u-vec2(px.x,0)),b=P(u+vec2(0,px.y))-p,b2=p-P(u-vec2(0,px.y));if(abs(a2.z)<abs(a.z))a=a2;if(abs(b2.z)<abs(b.z))b=b2;vec3 n=normalize(cross(a,b));
float r=.95,s=0.,ra=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)*6.283;vec2 rr=r/(k*-p.z)*.5;rr=min(rr,vec2(.12));for(int i=0;i<7;i++){float t=ra+float(i)*2.4,m=(float(i)+.7)/7.;vec3 v=P(u+vec2(cos(t),sin(t))*rr*m)-p;float l=length(v);s+=max(0.,dot(n,v/max(l,.001))-.12)*(1.-smoothstep(r*.6,r*1.6,l));}o=vec4(clamp(1.-s/7.*2.1,0.,1.));}`);
const dnP=prog(FSQ,`in vec2 u;out vec4 o;uniform sampler2D s;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0);for(int i=0;i<4;i++){vec2 d=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);vec3 q=min(texture(s,u+d*px).rgb,vec3(12.));if(th>0.){float l=max(q.r,max(q.g,q.b));q*=smoothstep(th,th*2.2,l);}c+=q;}o=vec4(c*.25,1);}`);
const upP=prog(FSQ,`in vec2 u;out vec4 o;uniform sampler2D s;uniform vec2 px;void main(){vec3 c=texture(s,u).rgb*4.;for(int i=0;i<4;i++){vec2 d=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=texture(s,u+d*px).rgb*2.;vec2 e=i<2?vec2(d.x*1.4,0):vec2(0,d.x*1.4);c+=texture(s,u+e*px).rgb;}o=vec4(c/16.,1);}`);
const coP=prog(FSQ,`in vec2 u;out vec4 o;uniform sampler2D s,b,a;uniform highp sampler2D d;uniform vec2 px,ct;uniform float foc,dof,rad,flash,ca,tm,sat,ex;uniform vec3 fc,tint;
float Z(vec2 p){float z=texture(d,p).r*2.-1.;return 2.*.3*260./(260.3-z*259.7);}
void main(){float z=Z(u);vec3 c=texelFetch(s,ivec2(gl_FragCoord.xy),0).rgb;if(ca>0.){c.r=textureLod(s,u+(u-ct)*ca,0.).r;c.b=textureLod(s,u-(u-ct)*ca,0.).b;}
float co=(clamp((z-foc*1.35)/(foc*2.2),0.,1.)+clamp((foc*.5-z)/(foc*.35),0.,1.))*dof;
if(co>.05){vec2 e=px*(1.+co*7.);float l=min(co*2.4,2.6);vec3 q=textureLod(s,u+vec2(e.x,e.y*.4),l).rgb+textureLod(s,u+vec2(-e.y*.4,e.x),l).rgb+textureLod(s,u-vec2(e.x,e.y*.4),l).rgb+textureLod(s,u+vec2(e.x*.4,-e.y),l).rgb;c=mix(c,q*.25,smoothstep(.05,.3,co));}
if(rad>0.){vec3 q=c;for(int i=1;i<9;i++)q+=textureLod(s,mix(u,ct,float(i)/9.*rad),.6).rgb;c=q/9.;}
float ao=(texture(a,u+px*vec2(1.6,.7)).r+texture(a,u-px*vec2(1.6,.7)).r+texture(a,u+px*vec2(-.7,2.)).r)/3.;c*=mix(1.,ao,.85*(1.-smoothstep(1.2,3.,max(c.r,c.g))));
c+=texture(b,u).rgb*.16;c*=ex;
float pk=max(c.r,max(c.g,c.b));if(pk>1.){float k=1.+(pk-1.)*.55/(1.+(pk-1.)*.5);c=mix(c/pk*k,vec3(k),smoothstep(1.4,7.,pk)*.55);}c=c*(1.+c*.10)/(1.+c*.44)*1.24;c=pow(max(c,0.),vec3(1./2.2));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),.32);c*=mix(tint,vec3(1),smoothstep(.0,.75,l));
vec2 q=u-.5;c*=1.-dot(q,q)*.62;c+=(fract(sin(dot(gl_FragCoord.xy+tm*61.,vec2(12.98,78.23)))*43758.5)-.5)*.014;c=mix(c,fc,flash);o=vec4(c,1);}`);
const lT=tex(W,H,gl.RGBA8),lF=fbo(lT);const fxP=prog(FSQ,`in vec2 u;out vec4 o;uniform sampler2D s;uniform vec2 px;float L(vec3 c){return dot(c,vec3(.3,.59,.11));}
void main(){vec3 m=texture(s,u).rgb;float a=L(texture(s,u+vec2(-1,-1)*px).rgb),b=L(texture(s,u+vec2(1,-1)*px).rgb),c=L(texture(s,u+vec2(-1,1)*px).rgb),d=L(texture(s,u+px).rgb),e=L(m),lo=min(e,min(min(a,b),min(c,d))),hi=max(e,max(max(a,b),max(c,d)));if(hi-lo<max(.025,hi*.08)){o=vec4(m,1);return;}
vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float k=1./(min(abs(g.x),abs(g.y))+max((a+b+c+d)*.03,.008));g=clamp(g*k,vec2(-8),vec2(8))*px;vec3 p=.5*(texture(s,u+g*(1./3.-.5)).rgb+texture(s,u+g*(2./3.-.5)).rgb),q=p*.5+.25*(texture(s,u-g*.5).rgb+texture(s,u+g*.5).rgb);float l=L(q);o=vec4(l<lo||l>hi?p:q,1);}`);
const U1=(p,n,t,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(p.u(n),i)};
const FXR=()=>({rad:0,flash:0,fc:[1,1,1],ca:0,dof:.7,sat:1.14,ex:1,ct:[.5,.45],shake:0,hand:1});let FX=FXR();
function post(E,eye,tgt,fov){
 gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.bindVertexArray(null);const q=(f,w,h)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,w,h)},D=()=>gl.drawArrays(gl.TRIANGLES,0,3);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,cT);gl.generateMipmap(gl.TEXTURE_2D);const tf=Math.tan(fov/2);
 q(aF,aw,ah);gl.useProgram(aoP.p);U1(aoP,'d',dT,0);gl.uniform2f(aoP.u('k'),tf*W/H,tf);gl.uniform2f(aoP.u('px'),1/W,1/H);D();
 gl.useProgram(dnP.p);let src=cT,sw=W,shh=H;for(const[i,b]of BL.entries()){q(b.f,b.w,b.h);U1(dnP,'s',src,0);gl.uniform2f(dnP.u('px'),.5/sw,.5/shh);gl.uniform1f(dnP.u('th'),i?0:1.15);D();src=b.t;sw=b.w;shh=b.h}
 gl.useProgram(upP.p);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);for(let i=3;i>=0;i--){q(BL[i].f,BL[i].w,BL[i].h);U1(upP,'s',BL[i+1].t,0);gl.uniform2f(upP.u('px'),1/BL[i+1].w,1/BL[i+1].h);D()}gl.disable(gl.BLEND);
 q(lF,W,H);gl.useProgram(coP.p);U1(coP,'s',cT,0);U1(coP,'b',BL[0].t,1);U1(coP,'a',aT,2);U1(coP,'d',dT,3);gl.uniform2f(coP.u('px'),1/W,1/H);gl.uniform2fv(coP.u('ct'),FX.ct);gl.uniform1f(coP.u('foc'),Math.hypot(...V.sub(eye,tgt)));for(const k of['dof','rad','flash','ca','sat','ex'])gl.uniform1f(coP.u(k),FX[k]);gl.uniform1f(coP.u('tm'),(window.NOW||0)%7);gl.uniform3fv(coP.u('fc'),FX.fc);gl.uniform3fv(coP.u('tint'),E.tint||[.94,.97,1.08]);D();q(null,W,H);gl.useProgram(fxP.p);U1(fxP,'s',lT,0);gl.uniform2f(fxP.u('px'),1/W,1/H);D();gl.activeTexture(gl.TEXTURE0);FX=FXR()}
let HL=[],PL=[];
const C=h=>[(h>>16)/255,(h>>8&255)/255,(h&255)/255];
const B=(m,x,y,z,a,b,c,col,em=0,r=.08)=>{const k=mul(m,T(x,y,z));box.L.push(...k,a/2,b/2,c/2,r,...(col.length?col:C(col)),em)};
const PR=(m,x,y,z,a,b,c,col,em=0)=>pri.L.push(...mul(m,T(x,y,z)),a/2,b/2,c/2,0,...(col.length?col:C(col)),em);
const halo=(x,y,z,r,c,k=1)=>HL.push([x,y,z,r,c.map(v=>v*k)]),light=(x,y,z,r,c,k=1)=>PL.push([x,y,z,r,c.map(v=>v*k)]);
const DAY={a:[.16,.5,.95],b:[.75,.92,1],ld:V.n([.55,.9,.6]),lc:[2.5,2.15,1.6],sky:[.42,.56,.86],gnd:[.3,.27,.2],fog:[.55,.8,.95],fd:.0085},NIGHT={a:[.05,.03,.16],b:[.32,.17,.48],ld:V.n([-.5,.9,.45]),lc:[.62,.7,1.35],sky:[.26,.25,.62],gnd:[.14,.1,.24],fog:[.09,.04,.17],fd:.012};
function flush(E,eye,tgt,fov=.8,roll=0){{const T0=window.NOW||0,k=.045*FX.hand,S=FX.shake;eye=[eye[0]+(Math.sin(T0*1.1)+.5*Math.sin(T0*2.3+1))*k+Math.sin(T0*71)*S,eye[1]+(Math.sin(T0*.9+2)+.5*Math.sin(T0*1.9))*k+Math.sin(T0*59+1)*S,eye[2]];roll+=Math.sin(T0*.8)*.0022*FX.hand+Math.sin(T0*47)*S*.012}const cam=look(eye,tgt),P=persp(fov,W/H,.3,260),vp=M(P,RZ(roll),cam.m),f=[tgt[0],0,tgt[2]*.6],l=look(f.map((v,i)=>v+E.ld[i]*60),f),sp=mul(ortho(30,1,130),l.m);
 const vis=[[],[],[]],all=[[],[],[]],ty=Math.tan(fov/2),tx2=ty*W/H,ny=Math.hypot(1,ty),nx=Math.hypot(1,tx2);
 for(const[g,G]of[[box,0],[pri,2]]){const L=g.L;for(let i=0;i<L.length;i+=24){const sc=Math.hypot(L[i],L[i+1],L[i+2]),R=sc*Math.hypot(L[i+16],L[i+17],L[i+18]),x=L[i+12]-eye[0],y=L[i+13]-eye[1],z=L[i+14]-eye[2],vz=-(x*cam.z[0]+y*cam.z[1]+z*cam.z[2]),vx=x*cam.x[0]+y*cam.x[1]+z*cam.x[2],vy=x*cam.y[0]+y*cam.y[1]+z*cam.y[2],rr=sc*Math.min(L[i+19],L[i+16],L[i+17],L[i+18]);
  const k=G||(rr/Math.max(vz,1)*H/ty<7?1:0),e=L.slice(i,i+24);if(Math.hypot(L[i+12]-f[0],L[i+14]-f[2])-R<44)all[G||1].push(...e);if(vz>-R&&Math.abs(vx)<vz*tx2+R*nx*1.05&&Math.abs(vy)<vz*ty+R*ny*1.05)vis[k].push(...e)}}
 const GS=[box,boxL,pri],up=A=>GS.forEach((g,i)=>{gl.bindBuffer(gl.ARRAY_BUFFER,g.ib);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(A[i]),gl.DYNAMIC_DRAW)});
 let CUR=all;const dr=p=>GS.forEach((g,i)=>{const n=CUR[i].length/24;if(!n)return;gl.uniform1i(p.u('kind'),i==2?1:0);gl.bindVertexArray(g.v);gl.drawElementsInstanced(gl.TRIANGLES,g.n,gl.UNSIGNED_SHORT,0,n)});up(all);
 gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.depthMask(true);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,SM,SM);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(sh.p);gl.uniformMatrix4fv(sh.u('sp'),false,sp);dr(sh);CUR=vis;up(vis);
 gl.bindFramebuffer(gl.FRAMEBUFFER,rF);gl.viewport(0,0,W,H);gl.clear(gl.DEPTH_BUFFER_BIT);gl.disable(gl.DEPTH_TEST);gl.useProgram(skyP.p);for(const k of'XYZ')gl.uniform3fv(skyP.u(k),cam[k.toLowerCase()]);gl.uniform3fv(skyP.u('a'),E.a);gl.uniform3fv(skyP.u('b'),E.b);gl.uniform3fv(skyP.u('sd'),E.ld);gl.uniform3fv(skyP.u('sc'),E.lc);const tf=Math.tan(fov/2);gl.uniform2f(skyP.u('k'),tf*W/H,tf);gl.bindVertexArray(box.v);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.enable(gl.DEPTH_TEST);gl.colorMask(false,false,false,false);gl.useProgram(pre.p);gl.uniformMatrix4fv(pre.u('vp'),false,vp);dr(pre);gl.colorMask(true,true,true,true);gl.depthFunc(gl.LEQUAL);gl.useProgram(main.p);gl.uniformMatrix4fv(main.u('vp'),false,vp);gl.uniformMatrix4fv(main.u('sp'),false,sp);gl.uniform3fv(main.u('eye'),eye);for(const k of['ld','lc','sky','gnd','fog'])gl.uniform3fv(main.u(k),E[k]);gl.uniform1f(main.u('fd'),E.fd);
 const a=[],b=[];for(let i=0;i<8;i++){const p=PL[i]||[0,0,0,1,[0,0,0]];a.push(p[0],p[1],p[2],p[3]);b.push(...p[4])}gl.uniform1i(main.u('np'),Math.min(8,PL.length));gl.uniform4fv(main.u('pl'),a);gl.uniform3fv(main.u('pc'),b);gl.bindTexture(gl.TEXTURE_2D,tx);dr(main);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);gl.useProgram(hal.p);gl.uniformMatrix4fv(hal.u('vp'),false,vp);gl.uniform3fv(hal.u('X'),cam.x);gl.uniform3fv(hal.u('Y'),cam.y);for(const h of HL){gl.uniform3f(hal.u('c'),h[0],h[1],h[2]);gl.uniform1f(hal.u('r'),h[3]);gl.uniform3fv(hal.u('k'),h[4]);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 gl.depthMask(true);post(E,eye,tgt,fov);const e=gl.getError();if(e)throw'gl '+e;box.L=[];pri.L=[];HL=[];PL=[]}
