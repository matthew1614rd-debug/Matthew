import * as T from 'three'; import * as W from './world.js';
const {box,cyl,sph,G,sign,person,HAIR,face,mat,ease,out,lerp,back,cl,sin,cos,PI,max,min,abs,exp}=W;
const Wd=1080,Ht=1920; await document.fonts.load('80px "Lilita One"');
const D=await (await fetch('t.json')).json(), A=await (await fetch('amp.json')).json(), L=D.lines;
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(Wd,Ht,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.NoToneMapping;
const S=new T.Scene(),cam=new T.PerspectiveCamera(40,Wd/Ht,.05,600);S.background=new T.Color('#140b2e');S.fog=new T.Fog('#3a1f6e',60,260);
const hemi=new T.HemisphereLight('#eaf5ff','#9a8f7a',1.75);S.add(hemi);const sun=new T.DirectionalLight('#fff1d6',2.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-11,right:11,top:12,bottom:-9,near:1,far:60});sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;S.add(sun,sun.target);
const ST={};const set=(n)=>{const g=G();S.add(g);return ST[n]=g};

// ---- the geeked guy: dazed half-lid eyes, pink under-eye bags, messy dreads, purple hoodie
const SKIN='#8d5a3b',DR='#2b1a10';
const f2={};
function face2(e,bl=0){const k=e+bl;if(f2[k])return f2[k];const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.lineCap='round';x.lineJoin='round';const I='#1b1620';
 const Lx=165,Rx=347,Y=236;
 x.fillStyle='rgba(236,112,124,.42)';for(const q of[Lx-34,Rx+34]){x.beginPath();x.ellipse(q,Y+96,50,28,0,0,7);x.fill()}
 if(e=='happy'){for(const q of[Lx,Rx]){x.strokeStyle=I;x.lineWidth=18;x.beginPath();x.arc(q,Y+22,44,1.1*PI,1.9*PI);x.stroke()}}
 else{const open=bl?.04:e=='wide'?1:.5,ix=e=='side'?18:e=='side2'?-18:0,iy=e=='down'?22:e=='wide'?0:12;
  x.strokeStyle='rgba(204,60,80,.85)';x.lineWidth=12;for(const q of[Lx,Rx]){x.beginPath();x.arc(q,Y+6,62,.22*PI,.78*PI);x.stroke()}
  for(const q of[Lx,Rx]){x.save();x.beginPath();x.ellipse(q,Y,58,50,0,0,7);x.fillStyle='#fbe1df';x.fill();x.clip();
   x.strokeStyle='rgba(214,52,66,.75)';x.lineWidth=4;x.beginPath();for(const[a,b,c,d]of[[-56,12,-30,4],[-54,26,-32,20],[-44,36,-30,28],[56,14,32,6],[54,28,34,18],[44,38,30,30]]){x.moveTo(q+a,Y+b);x.lineTo(q+c,Y+d)}x.stroke();
   x.fillStyle='#4a2a16';x.beginPath();x.arc(q+ix,Y+iy,27,0,7);x.fill();x.fillStyle=I;x.beginPath();x.arc(q+ix,Y+iy,13,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(q+ix+10,Y+iy-10,7,0,7);x.fill();
   const ly=Y-50+100*(1-open);if(open<1){x.fillStyle=SKIN;x.fillRect(q-70,Y-62,140,ly-(Y-62))}x.restore();
   x.strokeStyle=I;x.lineWidth=10;x.beginPath();x.ellipse(q,Y,58,50,0,0,7);x.stroke();
   if(open<1){const hw=58*Math.sqrt(max(0,1-((ly-Y)/50)**2));x.lineWidth=14;x.beginPath();x.moveTo(q-hw,ly);x.quadraticCurveTo(q,ly+7,q+hw,ly);x.stroke()}}}
 x.strokeStyle=DR;x.lineWidth=22;const by=e=='wide'?Y-96:Y-64;for(const q of[Lx,Rx]){x.beginPath();x.moveTo(q-50,by);x.lineTo(q+50,by+(e=='wide'?-4:4));x.stroke()}
 const M=256,my=Y+150;
 if(e=='happy'){x.fillStyle='#5d1420';x.beginPath();x.moveTo(M-72,my-14);x.quadraticCurveTo(M,my+84,M+72,my-14);x.closePath();x.fill();x.fillStyle='#fff';x.fillRect(M-56,my-14,112,14)}
 else if(e=='wide'){x.fillStyle='#5d1420';x.beginPath();x.ellipse(M,my+6,22,28,0,0,7);x.fill()}
 else{x.strokeStyle=I;x.lineWidth=12;x.beginPath();x.moveTo(M-36,my);x.quadraticCurveTo(M+4,my+12,M+40,my-6);x.stroke()}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return f2[k]=new T.MeshStandardMaterial({map:t,transparent:true,roughness:.8,polygonOffset:true,polygonOffsetFactor:-2})}
function dreads(h,b){h.add(box(1.34,.34,1.24,DR,0,1.08,-.02,.15));
 for(let i=0;i<20;i++){const a=-PI*.7+i*(PI*1.4/19),x=.7*sin(a),z=-.66*cos(a),Ld=.8+((i*37)%5)*.09+(abs(x)<.35?.22:0);const d=cyl(.09,.075,Ld,DR,x,1.05-Ld/2,z);d.rotation.set(-z*.4,0,x*.4);h.add(d);if(i%4==1){const bd=cyl(.11,.11,.09,'#f2b83a',0,0,0,{metalness:.5,roughness:.3});bd.position.set(x*1.08,1.05-Ld+.12,z*1.08);h.add(bd)}}
 const up=new T.Vector3(0,1,0);for(let i=0;i<12;i++){const a=i*PI/6+.2,th=1.05+.15*(i%3),dx=cos(a),dz=sin(a);if(dz>.55)continue;const d=cyl(.09,.08,.78,DR,dx*.38,1.24,dz*.36);d.quaternion.setFromUnitVectors(up,new T.Vector3(dx*sin(th),cos(th),dz*sin(th)).normalize());h.add(d)}
 for(const x of[-.42,.44]){const d=cyl(.085,.075,.38,DR,x,1.0,.6);d.rotation.set(.3,0,x*.9);h.add(d)}
 b.add(box(1.12,.36,.5,'#6a3fc0',0,2.42,-.44,.14));for(const x of[-.2,.2])b.add(box(.06,.5,.04,'#ffffff',x,1.95,.4,.02))}
const meOpt={skin:SKIN,top:'#7b4bd6',leg:'#2d3a5a',shoe:'#f2f2f2',hair:dreads};
const me=person(meOpt);S.add(me);
// the wheel and the paper plate sit in his hands
const rig=G();rig.position.set(0,2.1,1.0);me.add(rig);
const wheel=G();{const r=new T.Mesh(new T.TorusGeometry(.6,.09,12,40),mat('#221c2c'));r.castShadow=true;wheel.add(r);for(const a of[0,2.1,4.2]){const s=box(.62,.1,.06,'#2f2838',.3*cos(a-PI/2),.3*sin(a-PI/2),0,.03);s.rotation.z=a-PI/2;wheel.add(s)}const hub=cyl(.18,.18,.12,'#3a3246');hub.rotation.x=PI/2;wheel.add(hub)}
wheel.rotation.x=-.3;rig.add(wheel);
const plate=G();{const p=cyl(.62,.52,.05,'#f7f3e8');p.rotation.x=PI/2;plate.add(p);const rm=new T.Mesh(new T.TorusGeometry(.58,.045,8,40),mat('#ece5d4'));rm.position.z=.02;plate.add(rm);const st=cyl(.2,.2,.01,'#e3a44c');st.rotation.x=PI/2;st.position.set(.16,.12,.035);plate.add(st);for(let i=0;i<6;i++)plate.add(box(.05,.05,.03,'#c98a3a',-.2+.08*i,-.15+.05*(i%3),.04,.01))}
plate.rotation.x=-.3;rig.add(plate);
// a head-only copy for the rear-view mirror
const meHead=person(meOpt);for(const k of['torso','la','ra','ll','rl'])meHead[k].visible=false;meHead.b.children.forEach(c=>{if(c!==meHead.head)c.visible=false});S.add(meHead);

// ---- party people, then the pillows they really are
function hat(h,c){const g=G();const cn=new T.Mesh(new T.ConeGeometry(.3,.8,18),mat(c));cn.castShadow=true;g.add(cn,sph(.1,'#ffffff',0,.42,0));g.position.set(.15,1.5,0);g.rotation.z=-.2;h.add(g)}
const frA=person({skin:'#f1c6a2',top:'#2bb3a3',leg:'#34405e',hair:(h,b)=>{HAIR.spiky('#e0b14a')(h,b);hat(h,'#ff5fa2')}});
const frB=person({skin:'#5e3b27',top:'#ff8a3d',leg:'#34405e',hair:(h,b)=>{HAIR.cap('#1b1620','#ff8a3d')(h,b);hat(h,'#ffd23f')}});
function pillow(c,tuft,hc){const g=G(box(1.3,1.2,.5,c,0,0,0,.24));const f=new T.Mesh(new T.PlaneGeometry(.95,.95),face('happy',0));f.position.set(0,-.02,.26);g.add(f);tuft(g);const hh=G();hh.position.set(0,-.1,0);hat(hh,hc);g.add(hh);return g}
const pilA=pillow('#2bb3a3',g=>{[[-.3,.1],[0,.2],[.3,.05]].forEach(([x,r])=>{const s=box(.2,.28,.2,'#e0b14a',x,.66,0,.05);s.rotation.z=r*3-.3;g.add(s)})},'#ff5fa2');
const pilB=pillow('#ff8a3d',g=>{g.add(box(1.0,.2,.6,'#1b1620',0,.66,0,.08),box(.7,.06,.36,'#ff8a3d',0,.6,.42,.03))},'#ffd23f');
const mom=person({skin:SKIN,top:'#f07aa8',leg:'#f07aa8',shoe:'#ffffff',hair:(h)=>{HAIR.bun('#20140c')(h);for(const x of[-.35,0,.35]){const c=cyl(.11,.11,.32,'#ff9ccf',x,1.3,.1);c.rotation.z=PI/2;h.add(c)}}});

// ---- world 1: the New Year's drive (what he thinks is happening)
const dashes=[],lamps=[];
{const g=set('drive');g.add(box(900,.2,900,'#1c1330',0,-.15,0,0),box(11,.05,900,'#2a2340',0,-.02,0,0));for(const s of[-1,1])g.add(box(1.6,.2,900,'#3b3152',s*6.3,0,0,0));
 for(let i=0;i<60;i++){const d=box(.25,.06,3,'#f4e6a0',0,.03,0,0);d.castShadow=false;g.add(d);dashes.push(d)}
 const lm=mat('#ffd98a',{emissive:'#ffb347',emissiveIntensity:1.4});for(let i=0;i<14;i++)for(const s of[-1,1]){const l=G(cyl(.12,.15,7,'#4a4060',0,3.5,0),box(1.6,.15,.2,'#4a4060',-s*.7,7,0,.05),sph(.35,lm,-s*1.4,6.8,0));l.children[2].material=lm;l.s=s;g.add(l);lamps.push(l)}
 // skyline ring
 const wc=document.createElement('canvas');wc.width=128;wc.height=256;const w=wc.getContext('2d');w.fillStyle='#1d1538';w.fillRect(0,0,128,256);for(let y=8;y<250;y+=14)for(let x=6;x<124;x+=12){const r=Math.sin(x*12.9+y*78.2)*43758.5;if(r-Math.floor(r)<.45){w.fillStyle=['#ffd98a','#ff9ccf','#9fe6ff'][Math.floor((r*7)%3+3)%3];w.fillRect(x,y,6,8)}}
 const wt=new T.CanvasTexture(wc);wt.colorSpace=T.SRGBColorSpace;wt.wrapS=wt.wrapT=T.RepeatWrapping;
 for(let i=0;i<70;i++){const a=i/70*PI*2,r=170+(i*37)%40,h=14+((i*53)%9)*6,wd=8+(i%4)*3;const m=new T.MeshBasicMaterial({map:wt.clone(),color:'#c8b8ff'});m.map.repeat.set(wd/10,h/20);m.map.needsUpdate=true;const b=new T.Mesh(new T.BoxGeometry(wd,h,wd),m);b.position.set(r*sin(a),h/2,r*cos(a));b.rotation.y=a;g.add(b)}
 const moon=new T.Mesh(new T.SphereGeometry(9,32,20),new T.MeshBasicMaterial({color:'#fff2c8',fog:false}));moon.position.set(70,95,-230);g.add(moon);
 // the car (faces -z), driver seat on the left
 const CC='#d6485e',CC2='#b33a4e',IN='#2a2238';
 g.add(box(4.6,1.6,6.8,CC,0,1.4,.6,.35),box(4.4,.5,1.6,CC2,0,2.15,-2.2,.2));
 for(const x of[-1.6,1.6])for(const z of[-1.9,2.9]){const w=cyl(.75,.75,.5,'#15121c',x*1.45,.75,z);w.rotation.z=PI/2;g.add(w)}
 for(const s of[-1,1]){const p=box(.2,2.5,.22,CC,s*2.1,3.4,-1.35,.08);p.rotation.set(-.35,0,s*.1);g.add(p);g.add(box(.2,2.4,.24,CC,s*2.1,3.4,3.1,.08))}
 g.add(box(4.3,.22,3.9,CC,0,4.7,.95,.08));
 g.add(box(4.2,.7,1.0,IN,0,2.25,-1.5,.2));
 for(const x of[-1.75,1.75])g.add(box(.5,.15,.08,'#fff3a0',x,1.6,-2.78,.04));
 for(const x of[-.9,.9])g.add(box(1.4,.3,1.4,'#3a2f4e',x,1.05,.3,.12),box(1.4,1.9,.3,'#3a2f4e',x,2.0,1.1,.12));
 g.add(box(4.0,.3,1.3,'#3a2f4e',0,1.05,2.6,.12),box(4.0,2.1,.3,'#3a2f4e',0,2.1,3.3,.12));
 // rear-view mirror frame with a dark backing, the "reflection" sits between
 g.add(box(1.5,.1,.12,'#111018',0,4.66,-1.25,.03),box(1.5,.1,.12,'#111018',0,4.04,-1.25,.03),box(.1,.72,.12,'#111018',-.72,4.35,-1.25,.03),box(.1,.72,.12,'#111018',.72,4.35,-1.25,.03),box(1.4,.66,.05,'#3a2a5a',0,4.35,-1.75,0),box(.08,.3,.08,'#111018',0,4.82,-1.3,0));
 g.add(frA,frB)}
const blink=sph(.12,new T.MeshBasicMaterial({color:'#5dff7a'}),-.62,4.2,-1.2);ST.drive.add(blink);

// fireworks: bursts every FI seconds, alternating in front of and behind the car (audio.py uses the same times)
const FI=.8,FWN=4,FWP=44,fw=[];const fwM=['#ff5fa2','#5fe3ff','#ffd23f','#b57bff','#7dff8a'].map(c=>new T.MeshBasicMaterial({color:c,fog:false}));const pg=new T.SphereGeometry(.5,8,6);
for(let s=0;s<FWN;s++){const a=[];for(let i=0;i<FWP;i++){const m=new T.Mesh(pg,fwM[0]);ST.drive.add(m);a.push(m)}fw.push(a)}
const h1=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
function fireworks(t,front=0,big=1){fw.forEach(a=>a.forEach(m=>m.visible=false));const b0=Math.floor(t/FI);for(let b=b0-2;b<=b0;b++){if(b<0)continue;const age=t-b*FI;if(age>2.2)continue;const s=b%FWN,zn=front?-1:b%2?1:-1;
 const cx=(h1(b)-.5)*100,cy=26+h1(b+7)*30,cz=zn*(95+h1(b+3)*40),Mt=fwM[Math.floor(h1(b+11)*5)],r=out(age/.7)*(11+h1(b+5)*8)*big,fd=max(0,1-age/2.2);
 fw[s].forEach((m,i)=>{const th=i*2.399,ph=Math.acos(1-2*(i+.5)/FWP);m.material=Mt;m.visible=fd>.03;m.position.set(cx+r*sin(ph)*cos(th),cy+r*cos(ph)-4*age*age,cz+r*sin(ph)*sin(th));m.scale.setScalar(fd*big*(1+.3*sin(age*30+i)))})}}

// ---- world 2: the living room (what is really happening)
{const g=set('home');const WL='#f4d9b0';g.add(box(14,.2,20,'#b07a48',0,-.1,-3,0),box(14,14,.3,WL,0,7,5.2,0),box(.3,14,20,'#eac79a',-6.5,7,-3,0),box(.3,14,20,'#eac79a',6.5,7,-3,0),box(14,.35,.12,'#ffffff',0,.18,5.0,0));
 for(let i=-6;i<7;i++)g.add(box(.04,.012,20,'#000000',i*1.1,.0,-3,0));
 // door to the hall, open
 const lt=new T.Mesh(new T.PlaneGeometry(2.6,5.6),new T.MeshBasicMaterial({color:'#fff3d2'}));lt.position.set(-3.2,2.8,5.03);g.add(box(3.1,6.0,.12,'#ffffff',-3.2,3.0,5.08,.03),lt);const dr=box(2.6,5.6,.15,'#c2454d',0,0,0,.03);dr.position.set(-4.5,2.8,4.1);dr.rotation.y=1.3;g.add(dr);
 // couch with the two pillows
 g.add(box(5.2,1.0,2.0,'#4f9ad8',2.4,.8,4.0,.2),box(5.2,2.0,.6,'#3f86c4',2.4,1.9,4.9,.22),box(.6,1.5,2.0,'#3f86c4',-.05,1.0,4.0,.2),box(.6,1.5,2.0,'#3f86c4',4.85,1.0,4.0,.2));
 pilA.position.set(1.5,1.95,4.1);pilA.rotation.set(-.1,PI,0);pilB.position.set(3.3,1.95,4.1);pilB.rotation.set(-.1,PI,.05);
 // party leftovers
 const bn=sign(5.0,1.0,'#ffd23f',['HAPPY NEW YEAR'],'#7a2b8a',.7);bn.position.set(2.0,6.2,5.02);bn.rotation.y=PI;g.add(bn);
 [[5.2,'#ff5fa2'],[5.8,'#5fe3ff'],[-5.4,'#ffd23f']].forEach(([x,c],i)=>{g.add(sph(.55,c,x,4.6+i*.3,4.3),cyl(.02,.02,4.2,'#ffffff',x,2.3+i*.3,4.3))});
 for(let i=0;i<40;i++){const c=box(.16,.02,.1,['#ff5fa2','#5fe3ff','#ffd23f','#7dff8a'][i%4],((i*73)%100)/100*10-5,.02,((i*37)%100)/100*8-4,0);c.rotation.y=i;c.castShadow=false;g.add(c)}
 // his chair
 g.add(box(1.5,.18,1.4,'#8a5a34',0,1.05,1.5,.05),box(1.5,2.0,.18,'#8a5a34',0,2.1,2.2,.05));for(const x of[-.62,.62])for(const z of[.9,2.1])g.add(cyl(.07,.07,1.0,'#6e4428',x,.5,z));
 g.add(mom)}

// ---- helpers
let T0=0,ov=[];
const amp=t=>A[Math.round(t*30)]||0;
const talking=(t,i)=>t>=L[i].t0-.02&&t<=L[i].t1&&amp(t)>.16;
const s0=i=>L[i].t0,e0=i=>L[i].t1;
const on=n=>ST[n].visible=true;
function C(px,py,pz,tx,ty,tz,fov=40,roll=0,sh=0){cam.fov=fov*1.27;cam.position.set(px+sh*sin(T0*83),py+sh*cos(T0*71),pz);cam.up.set(sin(roll),cos(roll),0);cam.lookAt(tx+sh*.6*cos(T0*67),ty+sh*.6*sin(T0*79),tz);cam.updateProjectionMatrix()}
function seat(p,x,y,z,ry,o={}){p.visible=true;p.position.set(x,y,z);p.rotation.set(0,ry,0);p.b.position.y=0;p.b.rotation.set(o.lean||0,0,o.roll||0);p.ll.rotation.set(-1.5,0,0);p.rl.rotation.set(-1.5,0,0);
 p.la.rotation.set(o.la??0,0,-.07-(o.laz||0));p.ra.rotation.set(o.ra??0,0,.07+(o.raz||0));p.head.rotation.set(o.hx||0,o.hy||0,o.hz||0)}
function stand(p,x,z,ry,o={}){p.visible=true;p.position.set(x,0,z);p.rotation.set(0,ry,0);const br=sin(T0*2.6)*.015;p.b.scale.set(1-br*.5,1+br,1);p.b.position.y=0;p.b.rotation.set(o.lean||0,0,0);
 p.ll.rotation.set(0,0,0);p.rl.rotation.set(0,0,0);p.la.rotation.set(o.la||0,0,-.07-(o.laz||0));p.ra.rotation.set(o.ra||0,0,.07+(o.raz||0));p.head.rotation.set(o.hx||0,o.hy||0,sin(T0*1.7)*.02)}
const bl=(k=0)=>(T0+k)%3.3<.11;
// him at the wheel (car) or on the chair (home); held = 'wheel' | 'plate'
function drive(x,z,e,held,o={}){const st=o.steer??.14*sin(T0*1.2);seat(me,x,.1,z,PI,{la:-1.35,ra:-1.35,laz:-.35,raz:-.35,hx:o.hx??.04*sin(T0*.9),hz:.07*sin(T0*1.1),roll:st*.15+(o.roll||0)});
 me.f.material=face2(e,o.nb?0:bl(1)?1:0);rig.visible=true;wheel.visible=held=='wheel';plate.visible=held=='plate';rig.rotation.z=st;rig.position.y=2.1+(o.lift||0)}
const at=(o,x,y,z,rx=0,ry=0,rz=0,s=1)=>{o.visible=true;o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.setScalar(s)};
function scroll(t){const v=22;dashes.forEach((d,i)=>{d.position.z=-260+((i*9+t*v)%540)});lamps.forEach((l,i)=>{const k=Math.floor(i/2);l.position.set(l.s*7.6,0,-250+((k*36+t*v)%504))})}
function friends(u,cheer){seat(frA,-.4,.1,2.6,PI,{la:cheer?-2.7+.3*sin(T0*9):-.3,ra:cheer?-2.8+.3*sin(T0*9+1):-.3,hz:.08*sin(T0*3)});seat(frB,1.3,.1,2.6,PI,{la:cheer?-2.8+.3*sin(T0*8+2):-.3,ra:cheer?-2.6+.3*sin(T0*8):-.3,hz:-.08*sin(T0*3)});
 frA.f.material=face('happy',0);frB.f.material=face('happy',bl(2)?1:0)}
// the car shot from the front, through the windshield
function carFront(t,u,e,o={}){on('drive');scroll(t);fireworks(t);drive(-.9,.3,e,'wheel',o);friends(u,o.cheer);C(-.9+.15*sin(t*.5),3.7,-3.9+.35*u,-.75,3.3,.6,o.fov||38,.02*sin(t*.7))}

const SH=[
// 0: hook, the proud driver at night
[0,(t,u)=>{carFront(t,u,'daze',{cheer:0})}],
// 1: counting on you: face, then the hands on the wheel
[s0(1)-.1,(t,u)=>{carFront(t,u,'daze',{fov:27-3*u,steer:.05*sin(t*2)})}],
// 2: the friends in the back seat cheer
[s0(2)-.1,(t,u)=>{on('drive');scroll(t);fireworks(t);drive(-.9,.3,'daze','wheel');friends(u,1);C(.35,4.35,-.95,.45,3.15,2.6,50)}],
// 3: his eyes in the rear-view mirror, blinker ticking
[s0(3)-.1,(t,u)=>{on('drive');scroll(t);drive(-.9,.3,'daze','wheel');friends(u,0);const e=u<.6?'side2':u<1.2?'side':'daze';
 at(meHead,0,3.61,-1.5,0,0,0,.24);meHead.head.rotation.set(0,0,.05*sin(t));meHead.f.material=face2(e,bl(2)?1:0);blink.visible=Math.floor(t*2.5)%2==0;C(0,4.36,.1,0,4.35,-1.3,32)}],
// 4: fireworks over the city
[s0(4)-.1,(t,u)=>{on('drive');scroll(t);fireworks(t+.3,1,1.5);drive(-.9,.3,'daze','wheel');friends(u,1);C(4.6-.5*u,4.4,9.5,-1,9+2*u,-40,46)}],
// 5: a voice from the sky
[s0(5)-.1,(t,u)=>{on('drive');scroll(t);fireworks(t);drive(-.9,.3,'daze','wheel',{hx:-.35});friends(u,0);C(-2.5,2.4,-5,-.4,40,-120,48,.12*u)}],
// 6: MOM (a flicker between the two worlds first)
[s0(6)-.08,(t,u)=>{if(u<.32&&Math.floor(u*22)%2==0){carFront(t,u,'wide',{})}else{on('home');const tk=talking(t,6);stand(mom,-3.2,4.5,PI-.25,{ra:-1.55,laz:.55,nb:1});mom.f.material=face(tk?'yell':'angry',0);drive(0,1.5,'wide','plate',{steer:0});C(-1.6,3.8,.2,-3.1,3.1,4.5,42,0,.09*exp(-u*4))}}],
// 7: you look down
[s0(7)-.1,(t,u)=>{on('home');stand(mom,-3.2,4.5,PI-.25,{laz:.55,raz:.55});mom.f.material=face('angry',0);drive(0,1.5,'down','plate',{steer:0,hx:.25*ease(u/.6)});C(.25,3.5,-1.5,0,3.0,1.5,30)}],
// 8: it's a paper plate / the living room / you never left the house
[s0(8)-.1,(t,u)=>{on('home');const d=e0(8)-s0(8);stand(mom,-3.2,4.5,PI-.25,{laz:.55,raz:.55});mom.f.material=face('angry',bl()?1:0);
 if(u<d*.3){drive(0,1.5,'down','plate',{steer:0,hx:.25,lift:.25});C(.45,3.75,-1.35,0,2.45,.55,32)}
 else if(u<d*.66){drive(0,1.5,'daze','plate',{steer:.1*sin(t*1.5)});const k=(u-d*.3)/(d*.36);C(3.2-.5*k,5.1,-6.2+.5*k,.2,2.6,2.6,44)}
 else{drive(0,1.5,'daze','plate',{steer:.08*sin(t*1.5)});const k=ease((u-d*.66)/(d*.34));C(lerp(1.2,2.0,k),lerp(4.0,8.5,k),lerp(-3.0,-8.5,k),0,2.2,1.8,lerp(40,48,k))}}],
// 9: New Year's was last night!
[s0(9)-.1,(t,u)=>{on('home');const tk=talking(t,9);stand(mom,-3.2,4.5,PI-.25,{la:tk?-.5-.4*abs(sin(t*6)):0,ra:tk?-.5-.4*abs(sin(t*6+1)):0,laz:.5,raz:.5});mom.f.material=face(tk?'angryT':'angry',0);drive(0,1.5,'daze','plate',{steer:0});C(-1.9,3.6,1.6,-3.2,3.15,4.5,34,0,.03)}],
// 10: wait... it's New Year's again?
[s0(10)-.1,(t,u)=>{on('home');const d=e0(10)-s0(10);stand(mom,-3.2,4.5,PI-.25,{laz:.55,raz:.55});mom.f.material=face('angry',0);const e=u<d*.45?'daze':u<d*.8?'wide':'happy';drive(0,1.5,e,'plate',{steer:0,nb:1,lift:u>d*.8?.3:0});C(0,3.45,-.9-.25*u,0,3.2,1.5,28)}],
// 11: TEN! NINE! EIGHT! (back in the dream, loops to the start)
[s0(11)-.1,(t,u)=>{carFront(t,u,'happy',{cheer:1,steer:.35*sin(t*3),nb:1});if(t>e0(11)-.25)ov.push({k:'cta',u:t-e0(11)+.25})}],
];

// ---- captions
const CH=[];L.forEach((l,k)=>{const ws=l.text.split(' '),wt=ws.map(w=>w.length+1.6+(/\.\.\.$/.test(w)?9:/[.,!?]$/.test(w)?3:0));wt[wt.length-1]=max(2,wt.at(-1)-3);const s=wt.reduce((a,b)=>a+b);let t=l.t0;ws.forEach((w,i)=>{const d=(l.t1-l.t0)*wt[i]/s;CH.push({w:(k==6?w.toUpperCase():w).replace(/[.,]+$/,'').replace(/fuck/i,'f*ck'),a:t,b:t+d,q:[2,6,9].includes(k),y:[6,11].includes(k)});t+=d})});CH.forEach((c,i)=>{const n=CH[i+1];c.b=min(n?n.a:1e9,c.b+.28)});
const cv=document.createElement('canvas');cv.width=Wd;cv.height=Ht;const c2=cv.getContext('2d');
function caption(t){const c=CH.find(c=>t>=c.a-.02&&t<c.b-.02);if(!c)return;const big=c.y;const s=(.7+.3*back((t-c.a+.02)/.1));c2.save();c2.translate(540,1390);if(big)c2.rotate(.03*sin(t*60)*exp(-(t-c.a)*4));let f=big?165:118;c2.font=`${f}px Lilita One`;const w=c2.measureText(c.w).width;const k=min(1,900/w);c2.scale(s*k,s*k);c2.textAlign='center';c2.lineJoin='round';c2.lineWidth=30;c2.strokeStyle='#15101c';c2.strokeText(c.w,0,6);c2.fillStyle=c.q?'#ffffff':'#ffe72e';c2.fillText(c.w,0,0);c2.restore()}
function rrect(x,y,w,h,r,f,st,lw){c2.beginPath();c2.roundRect(x,y,w,h,r);if(f){c2.fillStyle=f;c2.fill()}if(st){c2.lineWidth=lw;c2.strokeStyle=st;c2.stroke()}}
const tx=(s,x,y,z,f,al='center')=>{c2.font=`${z}px Lilita One`;c2.textAlign=al;c2.textBaseline='alphabetic';c2.fillStyle=f;c2.fillText(s,x,y)};
function overlay(t){for(const o of ov){c2.save();
 if(o.k=='cta'){const s=max(.01,back(o.u/.25));c2.translate(540,420);c2.scale(s,s);rrect(-430,-110,860,220,44,'rgba(22,18,32,.92)','#ffd23f',9);tx('How many times',0,-14,74,'#ffffff');tx('has he done this?',0,72,74,'#ffd23f')}
 c2.restore()}}
const HIDE=[me,meHead,mom,frA,frB,blink];
window.DUR=D.dur;window.starts=SH.map(s=>s[0]);
window.shot=(t,q=.93)=>{T0=t;for(const k in ST)ST[k].visible=false;HIDE.forEach(o=>{o.visible=false;o.scale.setScalar(1)});ov=[];
 let i=SH.length-1;while(i>0&&SH[i][0]>t+1e-6)i--;SH[i][1](t,t-SH[i][0]);
 const night=ST.drive.visible;
 if(night){S.background.set('#140b2e');S.fog.near=60;S.fog.far=260;hemi.color.set('#b49cff');hemi.groundColor.set('#3a2450');hemi.intensity=1.5+.12*sin(t*9);sun.color.set('#e6dcff');sun.intensity=1.6;sun.position.set(-3,12,-14);sun.target.position.set(0,0,0)}
 else{S.background.set('#22202c');S.fog.near=300;S.fog.far=600;hemi.color.set('#fff8ee');hemi.groundColor.set('#a8907a');hemi.intensity=1.9;sun.color.set('#fff1d6');sun.intensity=2.2;sun.position.set(-4,11,-9);sun.target.position.set(0,0,2)}
 R.render(S,cam);c2.drawImage(R.domElement,0,0);overlay(t);caption(t);return cv.toDataURL('image/jpeg',q)};
window.ready=1;
