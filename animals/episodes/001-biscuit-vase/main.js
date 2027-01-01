import * as T from 'three'; import * as W from './world.js';
const {box,cyl,sph,G,sign,person,HAIR,glasses,house,tree,cloud,face,mat,ease,out,lerp,back,cl,sin,cos,PI,max,min,abs,exp}=W;
const Wd=1080,Ht=1920; await document.fonts.load('80px "Lilita One"');
const D=await (await fetch('t.json')).json(), A=await (await fetch('amp.json')).json(), L=D.lines;
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(Wd,Ht,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.NoToneMapping;
const S=new T.Scene(),cam=new T.PerspectiveCamera(40,Wd/Ht,.1,200);S.background=new T.Color('#7fd0ff');S.fog=new T.Fog('#b5e4ff',40,95);
const hemi=new T.HemisphereLight('#eaf5ff','#9a8f7a',1.75);S.add(hemi);const sun=new T.DirectionalLight('#fff1d6',2.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-11,right:11,top:12,bottom:-9,near:1,far:50});sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;S.add(sun,sun.target);

const ST={};const set=(n)=>{const g=G();S.add(g);return ST[n]=g};
const winM=new T.MeshBasicMaterial({color:'#8fd8ff'});
function room(n,wall,side,floor,trim='#ffffff'){const g=set(n);g.add(box(16,.2,18,floor,0,-.1,1,0),box(16,14,.3,wall,0,7,-4,0),box(.3,14,18,side,-6,7,1,0),box(.3,14,18,side,6,7,1,0),box(16,.35,.12,trim,0,.18,-3.8,0));for(let i=-6;i<7;i++)g.add(box(.04,.012,18,'#000000',i*1.15,.0,1,0));return g}
function windowAt(g,x,y){g.add(box(2.5,2.7,.16,'#fff7ea',x,y,-3.82,.05));const w=new T.Mesh(new T.PlaneGeometry(2.1,2.3),winM);w.position.set(x,y,-3.72);g.add(w,box(.1,2.3,.08,'#fff7ea',x,y,-3.7,0),box(2.1,.1,.08,'#fff7ea',x,y,-3.7,0));for(const s of[-1,1])g.add(box(.6,3.3,.2,'#8fbf6a',x+s*1.45,y-.1,-3.6,.08))}
// living room: sofa, lamp, rug, picture, and the vase table
const TX=1.6,TZ=-1.4,TY=1.9; // table top
{const g=room('live','#f4c9a2','#e8b68c','#a8703f');windowAt(g,-2.6,4.4);
 g.add(box(4.0,.75,1.6,'#4f9ad8',-2.6,.6,-2.5,.18),box(4.0,1.6,.5,'#3f86c4',-2.6,1.3,-3.2,.2),box(.55,1.2,1.7,'#3f86c4',-4.6,.8,-2.5,.18),box(.55,1.2,1.7,'#3f86c4',-.6,.8,-2.5,.18));
 g.add(cyl(.55,.55,.1,'#8a5a34',TX,TY-.05,TZ),cyl(.12,.12,TY-.1,'#6e4428',TX,(TY-.1)/2,TZ),cyl(.45,.5,.1,'#6e4428',TX,.05,TZ));
 const p=sign(1.9,1.3,'#ffe7b8',['HOME','SWEET','HOME'],'#7a3b22',.62);p.position.set(1.6,5.2,-3.8);g.add(box(2.15,1.55,.1,'#7a4a2c',1.6,5.2,-3.86,.03),p);
 g.add(cyl(2.9,2.9,.04,'#e9c46a',0,.03,1.0),cyl(2.2,2.2,.05,'#e2574c',0,.035,1.0));
 g.add(cyl(.05,.05,3.4,'#2b2333',4.2,1.7,-2.9),cyl(.35,.65,.75,'#ffe2a0',4.2,3.6,-2.9));}
{const g=room('hall','#8fb89a','#7fa88a','#a8703f');g.add(box(3.6,6.6,.2,'#fff3e0',0,3.3,-3.78,.04));const l=new T.Mesh(new T.PlaneGeometry(3.0,6.1),new T.MeshBasicMaterial({color:'#fff6d8'}));l.position.set(0,3.05,-3.66);g.add(l);const d=G(box(3.0,6.1,.16,'#c2454d',1.5,3.05,0,.03),sph(.13,'#f2b83a',2.7,3,.16));d.position.set(-1.5,0,-3.55);g.add(d);g.d=d;g.add(box(2.2,.06,1.2,'#e2574c',0,.03,-2.4,.02))}
{const g=set('street');g.add(box(120,.2,120,'#6fce5e',0,-.13,0,0),box(120,.1,6,'#5b6070',0,-.03,7,0),box(120,.16,1.8,'#d9d3c6',0,0,3,0));const C=[['#ff8f6b','#b5423a'],['#ffd166','#c9822b'],['#8fd6c5','#2f8f7a'],['#b9a3f0','#6a4fb8']];for(let i=-3;i<4;i++){const c=C[(i+8)%4],h=house(6,5.4+((i*7+40)%3)*1.2,c[0],c[1]);h.position.set(i*7.4,0,-5);g.add(h)}for(let i=-3;i<4;i++)g.add(tree(i*7.4+3.7,-3.2,.85));for(let i=-4;i<5;i++)g.add(cloud(i*7+2,13+(i*i)%5,-22,1.5))}

// the dog: feet at y=0, faces +z
function dog(){const g=G(),b=G();g.add(b);const F='#e8b04a',F2='#f7d890',E='#c98a2e';
 b.add(box(1.45,1.0,2.1,F,0,1.05,0,.38),box(1.15,.85,.35,F2,0,1.0,1.0,.2));
 const legs=[];for(const[x,z]of[[-.48,.72],[.48,.72],[-.48,-.72],[.48,-.72]]){const l=G(box(.38,.66,.38,F,0,-.3,0,.12),box(.44,.2,.5,F2,0,-.6,.05,.08));l.position.set(x,.68,z);b.add(l);legs.push(l)}
 const tail=G(box(.26,.26,.9,F2,0,.15,-.4,.12));tail.position.set(0,1.4,-1.0);b.add(tail);
 const head=G();head.position.set(0,1.72,1.0);head.add(box(1.25,1.1,1.05,F,0,.3,0,.32));
 const f=new T.Mesh(new T.PlaneGeometry(1.0,1.0),face('flat',0));f.position.set(0,.36,.53);head.add(f);
 head.add(box(.62,.3,.42,F2,0,-.12,.62,.14),sph(.11,'#2a1a14',0,.0,.86));
 for(const s of[-1,1]){const e=box(.28,.7,.5,E,s*.7,.35,-.05,.12);e.rotation.z=s*.25;head.add(e)}
 b.add(head);b.add(box(1.02,.2,.5,'#d8342c',0,1.5,.9,.08),sph(.1,'#f2b83a',0,1.36,1.18,{metalness:.5,roughness:.3}));
 Object.assign(g,{b,head,f,legs,tail});S.add(g);return g}
const bis=dog();
const gran=person({skin:'#ffd9bd',top:'#8d5bd6',leg:'#4b3a78',shoe:'#1b1620',hair:(h)=>{HAIR.bun('#eceaf2')(h);glasses(h)}});S.add(gran);

// vase, whole and fixed with gold
const vaseM='#2f6fd8',goldM=mat('#ffc83a',{metalness:.7,roughness:.25,emissive:'#a86a00',emissiveIntensity:.5});
function vase(){const g=G(cyl(.3,.42,.55,vaseM,0,.28,0),cyl(.42,.26,.55,vaseM,0,.82,0),cyl(.17,.21,.38,vaseM,0,1.28,0),cyl(.27,.2,.12,vaseM,0,1.5,0),cyl(.43,.43,.08,'#ffffff',0,.56,0));
 const gold=G();for(let i=0;i<7;i++){const a=i*.9;const c=box(.05,.5+.15*(i%3),.05,goldM,.4*sin(a),.55+.1*(i%2),.4*cos(a),0);c.rotation.set(0,a,.35*((i%3)-1));gold.add(c)}
 for(const y of[.35,.95]){const r=new T.Mesh(new T.TorusGeometry(.4,.025,6,32),goldM);r.rotation.x=PI/2;r.position.y=y;gold.add(r)}g.add(gold);g.gold=gold;S.add(g);return g}
const vz=vase();
const shards=[];for(let i=0;i<40;i++){const m=new T.Mesh(new T.BoxGeometry(.2,.06,.16),mat(i%5?'#2f6fd8':'#ffffff'));m.castShadow=true;S.add(m);shards.push(m)}
const spark=[];for(let i=0;i<30;i++){const m=new T.Mesh(new T.OctahedronGeometry(.09),new T.MeshBasicMaterial({color:'#ffe27a',fog:false}));S.add(m);spark.push(m)}
const tears=[];for(let i=0;i<8;i++){const m=new T.Mesh(new T.SphereGeometry(.06,10,8),new T.MeshBasicMaterial({color:'#7fd4ff'}));S.add(m);tears.push(m)}
const tape=G(new T.Mesh(new T.TorusGeometry(.2,.09,10,24),mat('#c9c4dc')));S.add(tape);
const glue=G(cyl(.15,.15,.5,'#ffffff',0,0,0),cyl(.08,.05,.22,'#ff8a1f',0,.35,0));{const l=sign(.28,.22,'#ff8a1f',['GLUE'],'#ffffff',.6);l.position.set(0,0,.16);glue.add(l)}S.add(glue);
const car=G(box(3.2,.9,1.6,'#8d5bd6',0,.75,0,.2),box(1.9,.75,1.5,'#8d5bd6',-.2,1.5,0,.2),box(1.75,.6,1.52,'#8fd8ff',-.2,1.5,0,.12));for(const x of[-1.05,1.05])for(const z of[-.8,.8]){const w=cyl(.36,.36,.25,'#1b1620',x,.36,z);w.rotation.x=PI/2;car.add(w)}car.add(box(.1,.25,.4,'#fff3a0',1.62,.85,.5,.03),box(.1,.25,.4,'#fff3a0',1.62,.85,-.5,.03));S.add(car);
const HIDE=[bis,gran,vz,tape,glue,car,...shards,...spark,...tears];

// ---- helpers
let T0=0,ov=[],bg=null;
const amp=t=>A[Math.round(t*30)]||0;
const talking=(t,i)=>t>=L[i].t0-.02&&t<=L[i].t1&&amp(t)>.16;
const s0=i=>L[i].t0,e0=i=>L[i].t1;
const on=n=>ST[n].visible=true;
function C(px,py,pz,tx,ty,tz,fov=40,roll=0,sh=0){cam.fov=fov*1.27;cam.position.set(px+sh*sin(T0*83),py+sh*cos(T0*71),pz);cam.up.set(sin(roll),cos(roll),0);cam.lookAt(tx+sh*.6*cos(T0*67),ty+sh*.6*sin(T0*79),tz);cam.updateProjectionMatrix()}
function dp(x,z,ry,e='flat',o={}){const d=bis;d.visible=true;d.position.set(x,o.y||0,z);d.rotation.set(0,ry,0);d.b.position.y=0;d.b.rotation.set(o.lean||0,0,o.roll||0);
 const blink=(T0+10)%3.1<.1&&!o.nb;d.f.material=face(e,blink?1:0);d.head.rotation.set(o.hx||0,o.hy||0,(o.hz||0)+sin(T0*1.9)*.03);
 d.tail.rotation.set(-.5,(o.wag??0)*sin(T0*16),0);d.legs.forEach(l=>l.rotation.set(0,0,0));
 if(o.run){const w=T0*o.run;d.legs.forEach((l,i)=>l.rotation.x=sin(w+(i%2?PI:0)+(i>1?PI/2:0))*.8);d.b.position.y=abs(sin(w))*.12}
 if(o.lie){d.b.position.y=-.55;d.legs.forEach((l,i)=>l.rotation.x=i<2?-1.45:1.45)}}
function gp(x,z,ry,e='flat',o={}){const p=gran;p.visible=true;p.position.set(x,0,z);p.rotation.set(0,ry,0);const br=sin(T0*2.6)*.015;p.b.scale.set(1-br*.5,1+br,1);p.b.position.y=0;p.b.rotation.set(o.lean||0,0,0);p.head.rotation.set(o.hx||0,o.hy||0,sin(T0*1.7)*.02);
 p.la.rotation.set(o.la||0,0,-.07-(o.laz||0));p.ra.rotation.set(o.ra||0,0,.07+(o.raz||0));p.ll.rotation.set(o.ll||0,0,0);p.rl.rotation.set(o.rl||0,0,0);const blink=(T0+4)%2.9<.1&&!o.nb;p.f.material=face(e,blink?1:0)}
function walk(p,w,k=.6){p.ll.rotation.x=sin(w)*k;p.rl.rotation.x=-sin(w)*k;p.la.rotation.x=-sin(w)*k*.8;p.ra.rotation.x=sin(w)*k*.8;p.b.position.y=abs(cos(w))*.07}
const at=(o,x,y,z,rx=0,ry=0,rz=0,s=1)=>{o.visible=true;o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.setScalar(s)};
// shards: u=0 at the break point, 1 = lying on the floor around (x,z)
function floorShards(x,z,u,k=1){shards.forEach((m,i)=>{const a=i*2.399,r=(.3+((i*37)%50)/50*1.5)*k,h=((i*61)%100)/100;const q=cl(u);m.visible=true;
 m.position.set(x+cos(a)*r*q,max(.04,lerp(TY+.6,.04,q)+(1+h)*2.2*q*(1-q)),z+sin(a)*r*q);m.rotation.set(i+q*6*(1-q),i*2.1,q*4*(1-q))})}
function sparkles(x,y,z,u,n=30,rad=1.2){spark.forEach((m,i)=>{if(i>=n)return;const v=(((u*.9+i*.137)%1)+1)%1;m.visible=true;const a=i*2.4;m.position.set(x+cos(a)*rad*v,y+(i%5)*.18+v*.9,z+sin(a)*rad*v*.6);m.scale.setScalar(max(.01,sin(v*PI)*1.3));m.rotation.set(T0*4+i,T0*3,0)})}
const inMouth=(o,s=1)=>{bis.updateWorldMatrix(true,true);const p=new T.Vector3(0,-.15,.95).applyMatrix4(bis.head.matrixWorld);at(o,p.x,p.y,p.z,0,bis.rotation.y,PI/2,s)};

const SH=[
// 0: the vase is already tipping, it shatters, Biscuit freezes
[0,(t,u)=>{on('live');const B=.55,fall=cl(.25+u/B*.75);if(u<B){at(vz,TX-.3*fall,lerp(TY,.1,fall*fall),TZ+.6*fall,0,0,-.6-1.0*fall);vz.gold.visible=false}else floorShards(TX-.3,TZ+.6,(u-B)/.35);
 dp(-1.0,.9,.7,u<B?'worry':'shock',{nb:1,hx:u>B?-.15:0,lean:u>B?-.08:0,y:u>B&&u<B+.2?.25*sin((u-B)/.2*PI):0});
 C(-.2+.3*u,3.0,7.8-.4*u,.6,1.6,-.6,40,0,u>B?.12*exp(-(u-B)*9):0)}],
// 1: Grandma's car on the way home, clock ticking
[s0(1)-.1,(t,u)=>{on('street');at(car,-9+u*4.2,0,7,0,0,0);const m=max(0,600-Math.floor(u*120));ov.push({k:'clk',n:Math.floor(m/60)+':'+String(m%60).padStart(2,'0')});C(-6+u*3.6,3.0,16,-6+u*3.9,1.6,6,40)}],
// 2: panic laps around the mess
[s0(2)-.1,(t,u)=>{on('live');floorShards(TX-.3,TZ+.6,1);const a=u*7.5,r=1.5;const x=.6+r*cos(a),z=.2+r*sin(a);dp(x,z,-a,u<1.7?'yell':'worry',{run:22,nb:1});
 C(.2,5.2,8.6,.6,.8,.2,42,0,.05)}],
// 3: the plan
[s0(3)-.1,(t,u)=>{on('live');floorShards(TX-.3,TZ+.6,1);dp(.2,.9,.15,'smug',{wag:.5,hx:.05});sparkles(.2,2.6,1.9,u,10,1.0);C(.3,2.3,7.4-.5*u,.2,1.45,.9,38)}],
// 4: tape? too sticky. glue? perfect
[s0(4)-.1,(t,u)=>{on('live');floorShards(TX-.3,TZ+.6,1);const k=t<s0(4)+(e0(4)-s0(4))*.5;dp(.2,.9,0,k?'angry':'happy',{hy:k&&u>.45?.35*sin(u*28):0,wag:k?0:.8});
 if(k)inMouth(tape,1);else inMouth(glue,1.1);if(!k)sparkles(.2,2.5,2.0,u,8,.8);C(.2,2.3,7.0,.15,1.4,.9,38)}],
// 5: every piece glued back
[s0(5)-.1,(t,u)=>{on('live');const q=1-cl(u/1.55);if(q>0.02)floorShards(TX-.3,TZ+.6,q);else{at(vz,TX,TY,TZ);vz.gold.visible=true}
 dp(TX-1.2,TZ+1.3,.9,'happy',{wag:.9,hx:-.2});at(glue,TX-.6,.25,TZ+1.9,0,0,0,1.1);C(-.8,3.3,6.8-.5*u,TX-.4,1.6,TZ+.4,40)}],
// 6: with gold
[s0(6)-.1,(t,u)=>{on('live');at(vz,TX,TY,TZ,0,u*1.2,0);vz.gold.visible=true;sparkles(TX,TY+.2,TZ,u*1.4,30,1.1);C(TX+1.8*sin(u*.8)-.4,TY+1.0,TZ+3.2,TX,TY+.8,TZ,36)}],
// 7: click, the front door
[s0(7)-.1,(t,u)=>{on('hall');const o=ease(u/.55);ST.hall.d.rotation.y=-1.6*o;gp(0,lerp(-4.2,-2.0,ease((u-.35)/.7)),0,'flat',{});if(u>.35&&u<1.05)walk(gran,(u-.35)*14);C(0,3.4,5.4,0,3.0,-3,40)}],
// 8: happy tears
[s0(8)-.1,(t,u)=>{on('live');gp(TX-.2,TZ+1.6,-.35,'happy',{la:-1.2,ra:-1.2,laz:-.55,raz:-.55,nb:1});gran.updateWorldMatrix(true,true);const h=new T.Vector3(0,1.55,.95).applyMatrix4(gran.matrixWorld);at(vz,h.x,h.y-.2,h.z,0,-.35,0,.9);vz.gold.visible=true;
 dp(TX-3.0,TZ+.9,.7,'happy',{wag:1,hx:-.25});gran.updateWorldMatrix(true,true);tears.forEach((m,i)=>{const s=i%2?1:-1,v=((u*1.3+i*.23)%1);const p=new T.Vector3(s*.27,.45-v*.9,.62+v*.15).applyMatrix4(gran.head.matrixWorld);m.visible=true;m.position.copy(p)});
 C(TX-1.0,3.6,TZ+6.6-.5*u,TX-.6,2.8,TZ+1.6,40)}],
// 9: more beautiful than before
[s0(9)-.1,(t,u)=>{on('live');const tk=talking(t,9);gp(TX-.2,TZ+1.6,-.35,tk?'flatT':'happy',{la:-1.2,ra:-1.2,laz:-.55,raz:-.55,nb:1});gran.updateWorldMatrix(true,true);const h=new T.Vector3(0,1.55,.95).applyMatrix4(gran.matrixWorld);at(vz,h.x,h.y-.2,h.z,0,-.35,0,.9);vz.gold.visible=true;sparkles(h.x,h.y,h.z,u,12,.9);
 dp(TX-3.0,TZ+.9,.7,'happy',{wag:1,hx:-.25});C(TX-1.4,3.3,TZ+5.8-.3*u,TX-.6,2.6,TZ+1.6,38)}],
// 10: the hidden piece
[s0(10)-.1,(t,u)=>{on('live');dp(-.8,.3,.3,'smug',{lie:1,nb:1,wag:.4,hx:.05});bis.updateWorldMatrix(true,true);const pw=new T.Vector3(0,-.62,.25).applyMatrix4(bis.legs[1].matrixWorld);const sd=shards[1];sd.visible=true;sd.position.set(pw.x+.15,.05,pw.z+.3);sd.rotation.set(0,.6,0);sd.scale.setScalar(2.4);
 const rv=ease((u-.9)/.8);C(lerp(1.4,1.2,rv),lerp(2.4,1.9,rv),lerp(6.2,5.6,rv),lerp(-.5,pw.x,rv),lerp(1.4,.6,rv),lerp(1.4,pw.z,rv),38);if(t>e0(10)-.2)ov.push({k:'cta',u:t-e0(10)+.2})}],
];

// ---- captions
const CH=[];L.forEach((l,k)=>{const ws=l.text.split(' '),wt=ws.map(w=>w.length+1.6+(/[.,!?]$/.test(w)?3:0));wt[wt.length-1]=max(2,wt.at(-1)-3);const s=wt.reduce((a,b)=>a+b);let t=l.t0;ws.forEach((w,i)=>{const d=(l.t1-l.t0)*wt[i]/s;CH.push({w:w.replace(/[.,]$/,''),a:t,b:t+d,q:[9].includes(k),y:[6].includes(k)});t+=d})});CH.forEach((c,i)=>{const n=CH[i+1];c.b=min(n?n.a:1e9,c.b+.28)});
const cv=document.createElement('canvas');cv.width=Wd;cv.height=Ht;const c2=cv.getContext('2d');
function caption(t){const c=CH.find(c=>t>=c.a-.02&&t<c.b-.02);if(!c)return;const big=c.y;const s=(.7+.3*back((t-c.a+.02)/.1));c2.save();c2.translate(540,1390);if(big)c2.rotate(.03*sin(t*60)*exp(-(t-c.a)*4));let f=big?165:118;c2.font=`${f}px Lilita One`;const w=c2.measureText(c.w).width;const k=min(1,900/w);c2.scale(s*k,s*k);c2.textAlign='center';c2.lineJoin='round';c2.lineWidth=30;c2.strokeStyle='#15101c';c2.strokeText(c.w,0,6);c2.fillStyle=c.q?'#ffffff':'#ffe72e';c2.fillText(c.w,0,0);c2.restore()}
function rrect(x,y,w,h,r,f,st,lw){c2.beginPath();c2.roundRect(x,y,w,h,r);if(f){c2.fillStyle=f;c2.fill()}if(st){c2.lineWidth=lw;c2.strokeStyle=st;c2.stroke()}}
const tx=(s,x,y,z,f,al='center',sk)=>{c2.font=`${z}px Lilita One`;c2.textAlign=al;c2.textBaseline='alphabetic';if(sk){c2.lineJoin='round';c2.lineWidth=z*.24;c2.strokeStyle='#15101c';c2.strokeText(s,x,y+3)}c2.fillStyle=f;c2.fillText(s,x,y)};
function overlay(t){for(const o of ov){c2.save();
 if(o.k=='clk'){c2.translate(540,330);rrect(-230,-95,460,190,40,'rgba(22,18,32,.93)','#ffd23f',9);tx(o.n,0,48,140,'#ffd23f')}
 if(o.k=='cta'){const s=max(.01,back(o.u/.25));c2.translate(540,420);c2.scale(s,s);rrect(-430,-110,860,220,44,'rgba(22,18,32,.92)','#ffd23f',9);tx('Where should Biscuit',0,-14,74,'#ffffff');tx('hide it?',0,72,74,'#ffd23f')}
 c2.restore()}}
window.DUR=D.dur;window.starts=SH.map(s=>s[0]);
window.shot=(t,q=.93)=>{T0=t;for(const k in ST)ST[k].visible=false;HIDE.forEach(o=>{o.visible=false;o.scale.setScalar(1)});ov=[];bg=null;
 let i=SH.length-1;while(i>0&&SH[i][0]>t+1e-6)i--;SH[i][1](t,t-SH[i][0]);
 const inn=!ST.street.visible;sun.position.set(inn?2.5:-7,inn?9:13,inn?11:12);sun.intensity=inn?2.1:2.5;hemi.intensity=inn?1.85:1.75;S.background.set(inn?'#22202c':'#7fd0ff');if(bg)S.background.set(bg);
 R.render(S,cam);c2.drawImage(R.domElement,0,0);overlay(t);caption(t);return cv.toDataURL('image/jpeg',q)};
window.ready=1;
