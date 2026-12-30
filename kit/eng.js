const W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;
const gl=cv.getContext('webgl2',{antialias:true,preserveDrawingBuffer:true,alpha:false});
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
void xf(out vec3 w,out vec3 n){mat4 m=mat4(m0,m1,m2,m3);vec3 q;if(kind==0){float r=min(hf.w,min(hf.x,min(hf.y,hf.z)));q=s*(hf.xyz-r)+p*r;n=p;}else{q=p*hf.xyz;n=normalize(s/hf.xyz);}w=(m*vec4(q,1)).xyz;n=normalize(mat3(m)*n);}`;
const main=prog(VS+`uniform mat4 vp,sp;out vec3 vw,vn;out vec4 vc;out vec3 vs;void main(){vec3 w,n;xf(w,n);vw=w;vn=n;vc=col;vec4 q=sp*vec4(w+n*.06,1);vs=q.xyz*.5+.5;gl_Position=vp*vec4(w,1);}`,
`in vec3 vw,vn;in vec4 vc;in vec3 vs;uniform vec3 eye,ld,lc,sky,gnd,fog;uniform float fd;uniform vec4 pl[4];uniform vec3 pc[4];uniform sampler2DShadow sm;out vec4 o;
void main(){vec3 n=normalize(vn),v=normalize(eye-vw);vec3 c=pow(vc.rgb,vec3(2.2));float s=0.;for(int i=0;i<4;i++){vec2 d=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.)*.00045;s+=texture(sm,vec3(vs.xy+d,vs.z-.0012));}s*=.25;
float nl=max(dot(n,ld),0.);vec3 L=lc*nl*s+mix(gnd,sky,n.y*.5+.5);L*=mix(.72,1.,smoothstep(0.,2.2,vw.y+n.y*1.5));
for(int i=0;i<4;i++){vec3 d=pl[i].xyz-vw;float q=length(d);float a=max(0.,1.-q/pl[i].w);L+=pc[i]*a*a*(max(dot(n,d/q),0.)*.8+.2);}
vec3 h=normalize(ld+v);float sp=pow(max(dot(n,h),0.),40.)*.16*s;float rim=pow(1.-max(dot(n,v),0.),3.)*.18;
vec3 r=c*L+lc*sp+sky*rim*.6;r=mix(r,c*1.5,clamp(vc.a,0.,1.));float f=1.-exp(-pow(length(eye-vw)*fd,2.));r=mix(r,fog,f*(1.-.8*clamp(vc.a,0.,1.)));
r=r*(1.+r*.12)/(1.+r*.42)*1.22;o=vec4(pow(r,vec3(1./2.2)),1);}`);
const sh=prog(VS+`uniform mat4 sp;void main(){vec3 w,n;xf(w,n);gl_Position=sp*vec4(w,1);}`,`void main(){}`);
const skyP=prog(`out vec2 u;void main(){u=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(u,1,1);}`,`in vec2 u;out vec4 o;uniform vec3 X,Y,Z,a,b;uniform vec2 k;void main(){vec3 d=normalize(u.x*k.x*X+u.y*k.y*Y-Z);float t=smoothstep(-.05,.6,d.y);o=vec4(mix(b,a,t),1);}`);
// halo sprites
const hal=prog(`uniform mat4 vp;uniform vec3 c,X,Y;uniform float r;out vec2 u;void main(){u=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;gl_Position=vp*vec4(c+(X*u.x+Y*u.y)*r,1);}`,`in vec2 u;out vec4 o;uniform vec3 k;void main(){float a=max(0.,1.-length(u));o=vec4(k*a*a,1);}`);
function mesh(d){const v=gl.createVertexArray();gl.bindVertexArray(v);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);for(let i=0;i<2;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12)}
 const ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ib);for(let i=0;i<6;i++){gl.enableVertexAttribArray(2+i);gl.vertexAttribPointer(2+i,4,gl.FLOAT,false,96,i*16);gl.vertexAttribDivisor(2+i,1)}return{v,ib,n:d.length/6,L:[]}}
const box=(()=>{const S=3,th=[],ph=[],o=[];for(const h of[0,1])for(let i=0;i<=S;i++)th.push([(h+i/S)*Math.PI/2,h?-1:1]);for(let q=0;q<4;q++)for(let i=0;i<=S;i++)ph.push([(q+i/S)*Math.PI/2,[[1,1],[-1,1],[-1,-1],[1,-1]][q]]);
 const P=(a,b)=>[Math.sin(a[0])*Math.cos(b[0]),Math.cos(a[0]),Math.sin(a[0])*Math.sin(b[0]),b[1][0],a[1],b[1][1]];
 for(let i=0;i<th.length-1;i++)for(let j=0;j<ph.length;j++){const a=th[i],b=th[i+1],c=ph[j],d=ph[(j+1)%ph.length];o.push(...P(a,c),...P(b,d),...P(b,c),...P(a,c),...P(a,d),...P(b,d))}
 for(const y of[1,-1]){const q=[[1,1],[-1,1],[-1,-1],[1,-1]].map(e=>[0,y,0,e[0],y,e[1]]);for(const k of(y>0?[0,2,1,0,3,2]:[0,1,2,0,2,3]))o.push(...q[k])}return mesh(o)})();
const pri=(()=>{const o=[],q=(n,...p)=>{for(const v of p)o.push(...v,...n)};const A=[-1,-1,1],B=[1,-1,1],C=[0,1,1],a=[-1,-1,-1],b=[1,-1,-1],c=[0,1,-1];q([0,0,1],A,B,C);q([0,0,-1],b,a,c);q([2,1,0],B,b,c,B,c,C);q([-2,1,0],a,A,C,a,C,c);q([0,-1,0],a,b,B,a,B,A);return mesh(o)})();
const SM=2048,tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,SM,SM);for(const[k,v]of[[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,tx,0);
let HL=[],PL=[];
const C=h=>[(h>>16)/255,(h>>8&255)/255,(h&255)/255];
const B=(m,x,y,z,a,b,c,col,em=0,r=.08)=>{const k=mul(m,T(x,y,z));box.L.push(...k,a/2,b/2,c/2,r,...(col.length?col:C(col)),em)};
const PR=(m,x,y,z,a,b,c,col)=>pri.L.push(...mul(m,T(x,y,z)),a/2,b/2,c/2,0,...C(col),0);
const halo=(x,y,z,r,c,k=1)=>HL.push([x,y,z,r,c.map(v=>v*k)]),light=(x,y,z,r,c,k=1)=>PL.push([x,y,z,r,c.map(v=>v*k)]);
const DAY={a:[.16,.5,.95],b:[.75,.92,1],ld:V.n([.55,.9,.6]),lc:[1.75,1.6,1.35],sky:[.5,.62,.85],gnd:[.34,.32,.3],fog:[.55,.8,.95],fd:.0085},NIGHT={a:[.05,.03,.16],b:[.32,.17,.48],ld:V.n([-.5,.9,.45]),lc:[.5,.55,1.0],sky:[.3,.27,.6],gnd:[.16,.12,.26],fog:[.09,.04,.17],fd:.012};
function flush(E,eye,tgt,fov=.8,roll=0){const cam=look(eye,tgt),P=persp(fov,W/H,.3,260),vp=M(P,RZ(roll),cam.m),f=[tgt[0],0,tgt[2]*.6],l=look(f.map((v,i)=>v+E.ld[i]*60),f),sp=mul(ortho(30,1,130),l.m);
 for(const g of[box,pri]){gl.bindBuffer(gl.ARRAY_BUFFER,g.ib);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(g.L),gl.DYNAMIC_DRAW)}
 const dr=p=>{for(const[i,g]of[box,pri].entries()){gl.uniform1i(p.u('kind'),i);gl.bindVertexArray(g.v);gl.drawArraysInstanced(gl.TRIANGLES,0,g.n,g.L.length/24)}};
 gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.depthMask(true);gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,SM,SM);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(sh.p);gl.uniformMatrix4fv(sh.u('sp'),false,sp);dr(sh);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.clear(gl.DEPTH_BUFFER_BIT);gl.disable(gl.DEPTH_TEST);gl.useProgram(skyP.p);for(const k of'XYZ')gl.uniform3fv(skyP.u(k),cam[k.toLowerCase()]);gl.uniform3fv(skyP.u('a'),E.a);gl.uniform3fv(skyP.u('b'),E.b);const tf=Math.tan(fov/2);gl.uniform2f(skyP.u('k'),tf*W/H,tf);gl.bindVertexArray(box.v);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.enable(gl.DEPTH_TEST);gl.useProgram(main.p);gl.uniformMatrix4fv(main.u('vp'),false,vp);gl.uniformMatrix4fv(main.u('sp'),false,sp);gl.uniform3fv(main.u('eye'),eye);for(const k of['ld','lc','sky','gnd','fog'])gl.uniform3fv(main.u(k),E[k]);gl.uniform1f(main.u('fd'),E.fd);
 const a=[],b=[];for(let i=0;i<4;i++){const p=PL[i]||[0,0,0,1,[0,0,0]];a.push(p[0],p[1],p[2],p[3]);b.push(...p[4])}gl.uniform4fv(main.u('pl'),a);gl.uniform3fv(main.u('pc'),b);gl.bindTexture(gl.TEXTURE_2D,tx);dr(main);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);gl.useProgram(hal.p);gl.uniformMatrix4fv(hal.u('vp'),false,vp);gl.uniform3fv(hal.u('X'),cam.x);gl.uniform3fv(hal.u('Y'),cam.y);for(const h of HL){gl.uniform3f(hal.u('c'),h[0],h[1],h[2]);gl.uniform1f(hal.u('r'),h[3]);gl.uniform3fv(hal.u('k'),h[4]);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 gl.depthMask(true);const e=gl.getError();if(e)throw'gl '+e;box.L=[];pri.L=[];HL=[];PL=[]}
