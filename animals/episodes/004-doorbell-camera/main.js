import * as T from 'three'; import * as W from './world.js';
const {box,cyl,sph,G,sign,person,HAIR,glasses,house,tree,cloud,face,mat,ease,out,lerp,back,cl,sin,cos,PI,max,min,abs,exp}=W;
const Wd=1080,Ht=1920; await document.fonts.load('80px "Lilita One"');
const D=await (await fetch('t.json')).json(), A=await (await fetch('amp.json')).json(), L=D.lines;
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(Wd,Ht,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.NoToneMapping;
const S=new T.Scene(),cam=new T.PerspectiveCamera(40,Wd/Ht,.1,200);S.background=new T.Color('#7fd0ff');S.fog=new T.Fog('#b5e4ff',40,95);
const hemi=new T.HemisphereLight('#eaf5ff','#9a8f7a',1.75);S.add(hemi);const sun=new T.DirectionalLight('#fff1d6',2.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-11,right:11,top:12,bottom:-9,near:1,far:50});sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;S.add(sun,sun.target);
const lamp=new T.PointLight('#ffd58a',0,14,1.4);lamp.castShadow=false;S.add(lamp);
const ST={};const set=(n,outdoor=false)=>{const g=G();g.out=outdoor;S.add(g);return ST[n]=g};
const winM=new T.MeshBasicMaterial({color:'#8fd8ff'});
function room(n,wall,side,floor,trim='#ffffff'){const g=set(n);g.add(box(16,.2,18,floor,0,-.1,1,0),box(16,14,.3,wall,0,7,-4,0),box(.3,14,18,side,-6,7,1,0),box(.3,14,18,side,6,7,1,0),box(16,.35,.12,trim,0,.18,-3.8,0));for(let i=-6;i<7;i++)g.add(box(.04,.012,18,'#000000',i*1.15,.0,1,0));return g}
function windowAt(g,x,y){g.add(box(2.5,2.7,.16,'#fff7ea',x,y,-3.82,.05));const w=new T.Mesh(new T.PlaneGeometry(2.1,2.3),winM);w.position.set(x,y,-3.72);g.add(w,box(.1,2.3,.08,'#fff7ea',x,y,-3.7,0),box(2.1,.1,.08,'#fff7ea',x,y,-3.7,0));for(const s of[-1,1])g.add(box(.6,3.3,.2,'#8fbf6a',x+s*1.45,y-.1,-3.6,.08))}
function livingRoom(){const g=room('live','#f4c9a2','#e8b68c','#a8703f');windowAt(g,-2.6,4.4);
 g.add(box(4.0,.75,1.6,'#4f9ad8',-2.6,.6,-2.5,.18),box(4.0,1.6,.5,'#3f86c4',-2.6,1.3,-3.2,.2),box(.55,1.2,1.7,'#3f86c4',-4.6,.8,-2.5,.18),box(.55,1.2,1.7,'#3f86c4',-.6,.8,-2.5,.18));
 const p=sign(1.9,1.3,'#ffe7b8',['HOME','SWEET','HOME'],'#7a3b22',.62);p.position.set(1.6,5.2,-3.8);g.add(box(2.15,1.55,.1,'#7a4a2c',1.6,5.2,-3.86,.03),p);
 g.add(cyl(2.9,2.9,.04,'#e9c46a',0,.03,1.0),cyl(2.2,2.2,.05,'#e2574c',0,.035,1.0));
 g.add(cyl(.05,.05,3.4,'#2b2333',4.2,1.7,-2.9),cyl(.35,.65,.75,'#ffe2a0',4.2,3.6,-2.9));return g}
function kitchen(){const g=room('kit','#cfe8d8','#bcdcc8','#d9c3a0');windowAt(g,1.8,4.6);
 g.add(box(9,1.9,1.4,'#f4f4f8',-1,.95,-3.1,.06),box(9,.16,1.5,'#8a6a4a',-1,1.96,-3.05,.03));for(let i=0;i<5;i++)g.add(box(1.6,.9,.05,'#e6e6ee',-4.6+i*1.8,1.05,-2.38,.04),sph(.06,'#9aa3b5',-4.6+i*1.8,1.35,-2.33));
 g.add(box(1.9,5.2,1.5,'#f4f4f8',4.4,2.6,-3.0,.12),box(.08,1.2,.08,'#9aa3b5',3.6,3.6,-2.2,.02),box(.08,1.0,.08,'#9aa3b5',3.6,1.6,-2.2,.02));
 g.add(box(3.2,.14,1.8,'#a8703f',-.6,1.9,.6,.04));for(const[x,z]of[[-2,-.1],[.8,-.1],[-2,1.3],[.8,1.3]])g.add(box(.14,1.9,.14,'#7a4a2c',x,.95,z,0));return g}
function garden(){const g=set('gard',true);g.add(box(60,.2,60,'#6fce5e',0,-.1,0,0));for(let i=-10;i<11;i++)g.add(box(.2,1.6,.15,'#fff3e0',i*.9,.8,-4,.04));g.add(box(19,.18,.1,'#fff3e0',0,1.2,-3.92,.02),box(19,.18,.1,'#fff3e0',0,.5,-3.92,.02));
 for(const[x,z,s]of[[-4,-3,1.2],[3.5,-3.2,1.0],[-1,-3.4,.8],[5.5,-2,1.3]])g.add(box(1.8*s,1.3*s,1.4*s,'#4fb348',x,.6*s,z,.35),sph(.16,'#ff6fae',x+.4*s,1.2*s,z+.6*s),sph(.14,'#ffd166',x-.5*s,1.0*s,z+.6*s));
 for(let i=-4;i<5;i++)g.add(cloud(i*7+2,13+(i*i)%5,-22,1.5));g.add(tree(-7,-6,1.2),tree(7,-6,1.1));return g}
// house front, door at x=dx, z=-3; outdoor
function porch(n,wall='#ffd166',trim='#c9822b',dx=0){const g=set(n,true);g.add(box(60,.2,60,'#5fbf52',0,-.1,0,0),box(3.2,.06,3.6,'#b98a5a',dx,.03,-1.2,.02));
 g.add(box(16,8,.5,wall,0,4,-3.2,.05),box(16.6,.5,1.2,trim,0,8.2,-3.0,.06));for(const x of[-4.5,4.5])g.add(box(1.6,1.8,.14,'#fff7ea',x+dx,3.6,-2.9,.04),box(1.35,1.55,.1,winM,x+dx,3.6,-2.85,.02));
 g.add(box(2.2,3.8,.18,'#fff7ea',dx,1.9,-2.92,.04));const d=G(box(1.8,3.5,.14,'#2f6fd8',.9,1.75,0,.03),sph(.1,'#f2b83a',1.6,1.75,.12));d.position.set(dx-.9,0,-2.82);g.add(d);g.d=d;
 g.add(box(.9,.5,.06,'#3a2a20',dx,.28,-2.78,.02));g.add(cyl(.18,.24,.5,'#2b2333',dx+1.6,4.2,-2.8),cyl(.14,.14,.3,mat('#fff3b0',{emissive:'#ffd58a',emissiveIntensity:1.2}),dx+1.6,3.85,-2.8));g.lampAt=[dx+1.6,3.9,-2.2];
 g.add(tree(-7,-1,1.1),tree(7,0,1.0));for(let i=-3;i<4;i++)g.add(cloud(i*8,13,-22,1.5));return g}
// four-legged animal builder: feet at y=0, faces +z
function quad(o={}){const g=G(),b=G();g.add(b);const F=o.F||'#e8b04a',F2=o.F2||'#f7d890',E=o.E||'#c98a2e';
 b.add(box(1.45,1.0,2.1,F,0,1.05,0,.38),box(1.15,.85,.35,F2,0,1.0,1.0,.2));
 const legs=[];for(const[x,z]of[[-.48,.72],[.48,.72],[-.48,-.72],[.48,-.72]]){const l=G(box(.38,.66,.38,F,0,-.3,0,.12),box(.44,.2,.5,F2,0,-.6,.05,.08));l.position.set(x,.68,z);b.add(l);legs.push(l)}
 const tail=G();if(o.tail=='ring'){for(let i=0;i<5;i++)tail.add(box(.36,.36,.3,i%2?'#2f2f38':F,0,.12+i*.05,-.18-i*.28,.14))}else tail.add(box(.26,.26,.9,F2,0,.15,-.4,.12));tail.position.set(0,1.4,-1.0);b.add(tail);
 const head=G();head.position.set(0,1.72,1.0);head.add(box(1.25,1.1,1.05,F,0,.3,0,.32));
 if(o.mask)head.add(box(1.02,.34,.04,'#2a2a33',0,.42,.53,.08));
 const f=new T.Mesh(new T.PlaneGeometry(1.0,1.0),face('flat',0));f.position.set(0,.36,.555);head.add(f);
 head.add(box(.62,.3,.42,o.snout||F2,0,-.12,.62,.14),sph(.11,'#2a1a14',0,.0,.86));
 for(const s of[-1,1]){let e;if(o.ear=='point'){e=box(.34,.42,.18,E,s*.42,.95,0,.08);e.rotation.z=-s*.3}else{e=box(.28,.7,.5,E,s*.7,.35,-.05,.12);e.rotation.z=s*.25}head.add(e)}
 b.add(head);if(o.collar)b.add(box(1.02,.2,.5,o.collar,0,1.5,.9,.08),sph(.1,'#f2b83a',0,1.36,1.18,{metalness:.5,roughness:.3}));
 Object.assign(g,{b,head,f,legs,tail});g.scale.setScalar(o.s||1);g.s0=o.s||1;S.add(g);return g}
const HIDE=[];const reg=(...a)=>{HIDE.push(...a);return a[0]};
let T0=0,ov=[],bg=null,night=0,camMode=0,lampOn=0;
const amp=t=>A[Math.round(t*30)]||0;
const talking=(t,i)=>t>=L[i].t0-.02&&t<=L[i].t1&&amp(t)>.16;
const s0=i=>L[i].t0,e0=i=>L[i].t1;
const on=n=>{ST[n].visible=true};
function C(px,py,pz,tx,ty,tz,fov=40,roll=0,sh=0){cam.fov=fov*1.27;cam.position.set(px+sh*sin(T0*83),py+sh*cos(T0*71),pz);cam.up.set(sin(roll),cos(roll),0);cam.lookAt(tx+sh*.6*cos(T0*67),ty+sh*.6*sin(T0*79),tz);cam.updateProjectionMatrix()}
function dp(d,x,z,ry,e='flat',o={}){d.visible=true;d.position.set(x,o.y||0,z);d.rotation.set(0,ry,0);d.scale.setScalar(d.s0*(o.s||1));d.b.position.y=0;d.b.rotation.set(o.lean||0,0,o.roll||0);
 const blink=(T0+10+x)%3.1<.1&&!o.nb;d.f.material=face(e,blink?1:0);d.head.rotation.set(o.hx||0,o.hy||0,(o.hz||0)+sin(T0*1.9+x)*.03);
 d.tail.rotation.set(-.5,(o.wag??0)*sin(T0*16),0);d.legs.forEach(l=>l.rotation.set(0,0,0));
 if(o.run){const w=T0*o.run;d.legs.forEach((l,i)=>l.rotation.x=sin(w+(i%2?PI:0)+(i>1?PI/2:0))*.8);d.b.position.y=abs(sin(w))*.12}
 if(o.lie){d.b.position.y=-.55;d.legs.forEach((l,i)=>l.rotation.x=i<2?-1.45:1.45)}
 if(o.sit){d.b.rotation.x=-.45;d.b.position.y=-.2;d.legs[2].rotation.x=d.legs[3].rotation.x=1.2}}
function gp(p,x,z,ry,e='flat',o={}){p.visible=true;p.position.set(x,0,z);p.rotation.set(0,ry,0);const br=sin(T0*2.6+x)*.015;p.b.scale.set(1-br*.5,1+br,1);p.b.position.y=0;p.b.rotation.set(o.lean||0,0,0);p.head.rotation.set(o.hx||0,o.hy||0,sin(T0*1.7)*.02);
 p.la.rotation.set(o.la||0,0,-.07-(o.laz||0));p.ra.rotation.set(o.ra||0,0,.07+(o.raz||0));p.ll.rotation.set(o.ll||0,0,0);p.rl.rotation.set(o.rl||0,0,0);const blink=(T0+4+x)%2.9<.1&&!o.nb;p.f.material=face(e,blink?1:0)}
function walk(p,w,k=.6){p.ll.rotation.x=sin(w)*k;p.rl.rotation.x=-sin(w)*k;p.la.rotation.x=-sin(w)*k*.8;p.ra.rotation.x=sin(w)*k*.8;p.b.position.y=abs(cos(w))*.07}
const at=(o,x,y,z,rx=0,ry=0,rz=0,s=1)=>{o.visible=true;o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.setScalar(s)};
const spark=[];for(let i=0;i<30;i++){const m=new T.Mesh(new T.OctahedronGeometry(.09),new T.MeshBasicMaterial({color:'#ffe27a',fog:false}));S.add(m);spark.push(m)}HIDE.push(...spark);
function sparkles(x,y,z,u,n=30,rad=1.2){spark.forEach((m,i)=>{if(i>=n)return;const v=(((u*.9+i*.137)%1)+1)%1;m.visible=true;const a=i*2.4;m.position.set(x+cos(a)*rad*v,y+(i%5)*.18+v*.9,z+sin(a)*rad*v*.6);m.scale.setScalar(max(.01,sin(v*PI)*1.3));m.rotation.set(T0*4+i,T0*3,0)})}
const hearts=[];for(let i=0;i<8;i++){const m=sign(.5,.5,'rgba(0,0,0,0)',['♥'],'#ff4b6a',.9,{transparent:true});m.material.transparent=true;S.add(m);hearts.push(m)}HIDE.push(...hearts);
function heartsUp(x,y,z,u,n=6){hearts.forEach((m,i)=>{if(i>=n)return;const v=((u*.6+i*.19)%1);m.visible=true;m.position.set(x+.6*sin(i*2.1+v*3),y+v*1.8,z);m.scale.setScalar(max(.01,sin(v*PI)));m.quaternion.copy(cam.quaternion)})}
const mouthAt=(d,o,s=1,rz=PI/2)=>{d.updateWorldMatrix(true,true);const p=new T.Vector3(0,-.15,.95).applyMatrix4(d.head.matrixWorld);at(o,p.x,p.y,p.z,0,d.rotation.y,rz,s*d.s0)};
const cookie=()=>{const g=G(cyl(.28,.28,.08,'#c98a4a'));for(let i=0;i<5;i++)g.add(sph(.045,'#4a2a18',.15*cos(i*1.3),.05,.15*sin(i*1.3)));S.add(g);return g};
// ---- episode 004: the 3 AM doorbell camera
const BIG=[];
porch('yard','#ffd166','#c9822b',-3);{const g=ST.yard;for(let i=0;i<9;i++)g.add(box(.15,1.4,.15,'#fff3e0',1.2,.7,-2.9+i*.7,.03));g.add(box(.08,.15,5.8,'#fff3e0',1.2,1.1,-.1,.02),box(.08,.15,5.8,'#fff3e0',1.2,.5,-.1,.02));
 g.add(box(4.2,.06,3.2,'#9a6b45',4.0,.03,-1.6,.02),box(1.8,.25,1.3,'#4f9ad8',4.0,.13,-1.5,.1));const flap=box(.72,.78,.06,'#1f4fa8',0,0,0,.03);flap.position.set(-3,.45,-2.7);g.add(flap);g.flap=flap}
const bis=reg(quad({collar:'#d8342c'}));
const pep=reg(quad({F:'#9a9aa0',F2:'#d0d0d4',E:'#6e6e74',snout:'#e4e4e8',collar:'#2f8fd8'}));
const gran=reg(person({skin:'#ffd9bd',top:'#e9a6c8',leg:'#8d5bd6',shoe:'#1b1620',hair:HAIR.bun('#eceaf2')}));S.add(gran);
const ck1=reg(cookie()),ck2=reg(cookie());
const jar=reg(G(new T.Mesh(new T.CylinderGeometry(.42,.42,.9,24),new T.MeshStandardMaterial({color:'#cfefff',transparent:true,opacity:.45,roughness:.1})),cyl(.44,.44,.14,'#d8342c',0,.5,0)));for(let i=0;i<5;i++){const c=cyl(.3,.3,.07,'#c98a4a',0,-.35+i*.15,0);c.rotation.z=.2*(i%2);jar.add(c)}S.add(jar);
const milk=reg(G(cyl(.2,.2,.7,'#ffffff',0,.35,0),cyl(.12,.15,.2,'#ffffff',0,.8,0),cyl(.13,.13,.08,'#2f8fd8',0,.93,0)));S.add(milk);
const yardN=()=>{on('yard');night=1;lampOn=1;lamp.position.set(...ST.yard.lampAt);ST.yard.d.rotation.y=0;ST.yard.flap.rotation.x=0};
const CAM=(n)=>{camMode={n};C(-3.2,6.2,-2.0,-.6,0,3.2,60)};
const SH=[
[0,(t,u)=>{yardN();CAM('NIGHT 1');const out_=ease(u/1.6);ST.yard.flap.rotation.x=u<1.6?-.9*sin(u/1.6*PI):0;dp(bis,-3,lerp(-2.6,-.2,out_),.15,'smug',{nb:1,run:u<1.6?12:0,lean:.1})}],
[s0(1)-.1,(t,u)=>{yardN();CAM('NIGHT 1');const x=lerp(-2.6,.4,ease(u/2));dp(bis,x,lerp(-.2,1.8,ease(u/2)),.9,'smug',{nb:1,run:10,s:1})}],
[s0(2)-.1,(t,u)=>{yardN();dp(bis,-.6,.4,.5,'smug',{nb:1,run:10});mouthAt(bis,ck1,1.2,0);C(1.6,1.7,4.2,-.5,1.3,.4,38);camMode={n:'NIGHT 1'}}],
[s0(3)-.1,(t,u)=>{yardN();CAM('NIGHT 2');dp(bis,lerp(-2.6,.2,ease(u/1.4)),lerp(0,1.8,ease(u/1.4)),.9,'smug',{nb:1,run:10});mouthAt(bis,ck1,1.2,0);bis.updateWorldMatrix(true,true);ck2.visible=true;ck2.position.copy(ck1.position);ck2.position.y+=.12;ck2.rotation.copy(ck1.rotation);ck2.scale.copy(ck1.scale)}],
[s0(4)-.1,(t,u)=>{yardN();CAM('NIGHT 3');dp(bis,lerp(-2.8,.0,ease(u/1.8)),lerp(0,1.8,ease(u/1.8)),.9,'happy',{nb:1,run:7,roll:.08*sin(t*7)});mouthAt(bis,jar,1.2,0);jar.rotation.set(0,bis.rotation.y,0);jar.position.y-=.2}],
[s0(5)-.1,(t,u)=>{yardN();const x=lerp(-3,-.8,ease(u/1.6));gp(gran,x,-.9,1.1,'worry',{lean:.12,hy:-.4});walk(gran,u*8,.35);C(-1.0,2.6,5.6,x+.6,2.0,-.6,40)}],
[s0(6)-.1,(t,u)=>{yardN();dp(pep,4.0,-1.5,-.5,'flat',{lie:1,nb:1,hx:.15});ov.push({k:'lab',n:'PEPPER',u:u,c:'#2f6fd8'});C(3.2,2.0,3.2-.3*u,4.0,.9,-1.4,38)}],
[s0(7)-.1,(t,u)=>{yardN();const st=u>.4&&u<1.3;dp(pep,4.0,-1.5,-.5,st?'worry':'flat',{lie:!st,nb:1,roll:st?.15*sin(t*12):0,y:st?-.15:0});C(3.0,2.0,3.0,4.0,1.0,-1.4,38)}],
[s0(8)-.1,(t,u)=>{yardN();dp(pep,4.0,-1.5,-.5,'happy',{lie:1,nb:1,wag:1});dp(bis,5.4,-.4,-1.15,'happy',{wag:1});at(jar,4.75,.45,-.55,0,0,0,1);heartsUp(4.6,2.4,-1.0,u,6);C(2.4,2.7,4.8,4.6,1.1,-1.0,40)}],
[s0(9)-.1,(t,u)=>{yardN();gp(gran,.2,-.2,-1.0,talking(t,9)?'happyT':'happy',{la:-1.6,laz:-.6,ra:-1.6,raz:-.6,nb:1});sparkles(.2,3.2,-.2,u,8,.6);C(-1.6,3.4,2.6,.1,3.0,-.3,36)}],
[s0(10)-.1,(t,u)=>{yardN();dp(pep,4.0,-1.5,-.5,'happy',{lie:1,nb:1,wag:1});dp(bis,5.5,-.6,-1.15,'happy',{lie:1,wag:1,nb:1});gp(gran,4.6,-2.9,0,'happy',{la:-.7,ra:-1.2,nb:1});at(milk,4.8,.06,-.1);heartsUp(4.6,2.8,-1.4,u,6);C(2.6,3.6,5.6-.3*u,4.6,1.9,-1.4,40);if(t>e0(10)-.2)ov.push({k:'cta',u:t-e0(10)+.2,a:'Should Pepper move',b:'in with them?'})}],
];
// ---- captions (white = a character speaking, yellow = narrator)
const CH=[];L.forEach((l,k)=>{const ws=l.text.split(' '),wt=ws.map(w=>w.length+1.6+(/[.,!?]$/.test(w)?3:0));wt[wt.length-1]=max(2,wt.at(-1)-3);const s=wt.reduce((a,b)=>a+b);let t=l.t0;ws.forEach((w,i)=>{const d=(l.t1-l.t0)*wt[i]/s;CH.push({w:w.replace(/[.,]$/,''),a:t,b:t+d,q:l.v!='NARR',y:BIG.includes(k)});t+=d})});CH.forEach((c,i)=>{const n=CH[i+1];c.b=min(n?n.a:1e9,c.b+.28)});
const cv=document.createElement('canvas');cv.width=Wd;cv.height=Ht;const c2=cv.getContext('2d');
function caption(t){const c=CH.find(c=>t>=c.a-.02&&t<c.b-.02);if(!c)return;const big=c.y;const s=(.7+.3*back((t-c.a+.02)/.1));c2.save();c2.translate(540,1390);if(big)c2.rotate(.03*sin(t*60)*exp(-(t-c.a)*4));let f=big?165:118;c2.font=`${f}px Lilita One`;const w=c2.measureText(c.w).width;const k=min(1,900/w);c2.scale(s*k,s*k);c2.textAlign='center';c2.lineJoin='round';c2.lineWidth=30;c2.strokeStyle='#15101c';c2.strokeText(c.w,0,6);c2.fillStyle=c.q?'#ffffff':'#ffe72e';c2.fillText(c.w,0,0);c2.restore()}
function rrect(x,y,w,h,r,f,st,lw){c2.beginPath();c2.roundRect(x,y,w,h,r);if(f){c2.fillStyle=f;c2.fill()}if(st){c2.lineWidth=lw;c2.strokeStyle=st;c2.stroke()}}
const tx=(s,x,y,z,f,al='center',sk)=>{c2.font=`${z}px Lilita One`;c2.textAlign=al;c2.textBaseline='alphabetic';if(sk){c2.lineJoin='round';c2.lineWidth=z*.24;c2.strokeStyle='#15101c';c2.strokeText(s,x,y+3)}c2.fillStyle=f;c2.fillText(s,x,y)};
function overlay(t){for(const o of ov){c2.save();
 if(o.k=='clk'){c2.translate(540,330);rrect(-230,-95,460,190,40,'rgba(22,18,32,.93)','#ffd23f',9);tx(o.n,0,48,140,'#ffd23f')}
 if(o.k=='lab'){const s=max(.01,back(o.u/.2));c2.translate(540,330);c2.scale(s,s);rrect(-280,-90,560,180,40,o.c||'#2b3a8f','#ffffff',10);tx(o.n,0,42,110,'#ffffff')}
 if(o.k=='cta'){const s=max(.01,back(o.u/.25));c2.translate(540,420);c2.scale(s,s);rrect(-430,-110,860,220,44,'rgba(22,18,32,.92)','#ffd23f',9);tx(o.a,0,-14,72,'#ffffff');tx(o.b,0,72,72,'#ffd23f')}
 c2.restore()}}
function camFx(t){const f=Math.floor(t*30);c2.save();c2.fillStyle='rgba(110,255,150,.10)';c2.fillRect(0,0,Wd,Ht);
 for(let i=0;i<700;i++){const h=Math.sin(i*12.9898+f*78.233)*43758.5453;const r=h-Math.floor(h);const h2=Math.sin(i*4.1+f*1.7)*9631.1;const r2=h2-Math.floor(h2);c2.fillStyle=`rgba(255,255,255,${.05+.12*r})`;c2.fillRect(r*Wd,r2*Ht,3,3)}
 const gr=c2.createRadialGradient(540,960,500,540,960,1200);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.6)');c2.fillStyle=gr;c2.fillRect(0,0,Wd,Ht);
 const sec=7+Math.floor(t)%50;tx('CAM 1   '+(camMode.n||'NIGHT 1'),60,140,58,'#eaffea','left',1);tx('03:12:'+String(sec).padStart(2,'0')+' AM',60,210,58,'#eaffea','left',1);
 if(Math.floor(t*2)%2==0){c2.fillStyle='#ff3b3b';c2.beginPath();c2.arc(920,120,20,0,7);c2.fill()}tx('REC',960,140,58,'#eaffea','left',1);c2.restore()}
window.DUR=D.dur;window.starts=SH.map(s=>s[0]);
window.shot=(t,q=.93)=>{T0=t;for(const k in ST)ST[k].visible=false;HIDE.forEach(o=>{o.visible=false;o.scale.setScalar(o.s0||1)});ov=[];bg=null;night=0;camMode=0;lampOn=0;
 let i=SH.length-1;while(i>0&&SH[i][0]>t+1e-6)i--;SH[i][1](t,t-SH[i][0]);
 const out=Object.values(ST).some(g=>g.visible&&g.out);sun.position.set(out?-7:2.5,out?13:9,out?12:11);sun.intensity=(out?2.5:2.1)*(1-.8*night);hemi.intensity=(out?1.75:1.85)*(1-.72*night);hemi.color.set(night>.5?'#8fa6ff':'#eaf5ff');
 S.background.set(out?(night>.5?'#0b1030':'#7fd0ff'):'#22202c');S.fog.color.set(night>.5?'#0b1030':'#b5e4ff');if(bg)S.background.set(bg);winM.color.set('#8fd8ff').lerp(new T.Color(night>.5?'#ffd58a':'#101a44'),night>.5?.9:0);
 lamp.intensity=lampOn?6:0;R.render(S,cam);
 if(camMode){c2.filter='grayscale(1) brightness(1.35) contrast(1.2)';c2.drawImage(R.domElement,0,0);c2.filter='none';camFx(t)}else c2.drawImage(R.domElement,0,0);
 overlay(t);caption(t);return cv.toDataURL('image/jpeg',q)};
window.ready=1;
