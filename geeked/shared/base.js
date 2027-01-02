// Shared pieces for geeked episodes. Copy this file into each episode folder (the film server only serves that folder).
import * as T from 'three'; import * as W from './world.js';
export {T,W};
export const {box,cyl,sph,G,sign,person,HAIR,face,mat,ease,out,lerp,back,cl,sin,cos,PI,max,min,abs,exp,glasses,house,tree,cloud}=W;
export const Wd=1080,Ht=1920; await document.fonts.load('80px "Lilita One"');
export const D=await (await fetch('t.json')).json(), A=await (await fetch('amp.json')).json(), L=D.lines;
export const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(Wd,Ht,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.NoToneMapping;
export const S=new T.Scene(),cam=new T.PerspectiveCamera(40,Wd/Ht,.05,600);S.background=new T.Color('#8fd3ff');S.fog=new T.Fog('#bfe6ff',80,300);
export const hemi=new T.HemisphereLight('#ffffff','#a8907a',1.8);S.add(hemi);export const sun=new T.DirectionalLight('#fff1d6',2.4);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-10,near:1,far:70});sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;S.add(sun,sun.target);
export const ST={};export const set=(n)=>{const g=G();S.add(g);return ST[n]=g};export const on=n=>ST[n].visible=true;
let T0=0;export const now=()=>T0;
export const amp=t=>A[Math.round(t*30)]||0;
export const talking=(t,i)=>t>=L[i].t0-.02&&t<=L[i].t1&&amp(t)>.16;
export const s0=i=>L[i].t0,e0=i=>L[i].t1,dur=i=>L[i].t1-L[i].t0;
export const bl=(k=0)=>(T0+k)%3.3<.11;

// ---- the geeked guy: dazed red-veined half-lid eyes, pink bags, messy dreads, orange hoodie
export const SKIN='#8d5a3b',DR='#4a2c17';
const f2={};
export function face2(e,b=0){const k=e+b;if(f2[k])return f2[k];const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.lineCap='round';x.lineJoin='round';const I='#1b1620';
 const Lx=165,Rx=347,Y=236;
 x.fillStyle='rgba(236,112,124,.42)';for(const q of[Lx-34,Rx+34]){x.beginPath();x.ellipse(q,Y+96,50,28,0,0,7);x.fill()}
 if(e=='happy'){for(const q of[Lx,Rx]){x.strokeStyle=I;x.lineWidth=18;x.beginPath();x.arc(q,Y+22,44,1.1*PI,1.9*PI);x.stroke()}}
 else{const wide=e=='wide'||e=='yell',open=b?.04:wide?1:.5,ix=e=='side'?18:e=='side2'?-18:0,iy=e=='down'?22:wide?0:12,ir=e=='yell'?20:27;
  x.strokeStyle='rgba(204,60,80,.85)';x.lineWidth=12;for(const q of[Lx,Rx]){x.beginPath();x.arc(q,Y+6,62,.22*PI,.78*PI);x.stroke()}
  for(const q of[Lx,Rx]){x.save();x.beginPath();x.ellipse(q,Y,58,50,0,0,7);x.fillStyle='#fbe1df';x.fill();x.clip();
   x.strokeStyle='rgba(214,52,66,.75)';x.lineWidth=4;x.beginPath();for(const[a,bb,cc,d]of[[-56,12,-30,4],[-54,26,-32,20],[-44,36,-30,28],[56,14,32,6],[54,28,34,18],[44,38,30,30]]){x.moveTo(q+a,Y+bb);x.lineTo(q+cc,Y+d)}x.stroke();
   x.fillStyle='#4a2a16';x.beginPath();x.arc(q+ix,Y+iy,ir,0,7);x.fill();x.fillStyle=I;x.beginPath();x.arc(q+ix,Y+iy,ir*.48,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(q+ix+10,Y+iy-10,7,0,7);x.fill();
   const ly=Y-50+100*(1-open);if(open<1){x.fillStyle=SKIN;x.fillRect(q-70,Y-62,140,ly-(Y-62))}x.restore();
   x.strokeStyle=I;x.lineWidth=10;x.beginPath();x.ellipse(q,Y,58,50,0,0,7);x.stroke();
   if(open<1){const hw=58*Math.sqrt(max(0,1-((ly-Y)/50)**2));x.lineWidth=14;x.beginPath();x.moveTo(q-hw,ly);x.quadraticCurveTo(q,ly+7,q+hw,ly);x.stroke()}}}
 x.strokeStyle=DR;x.lineWidth=22;const by=e=='wide'||e=='yell'?Y-96:Y-64;for(const[q,s]of[[Lx,1],[Rx,-1]]){x.beginPath();if(e=='yell'){x.moveTo(q-50,by-s*8);x.lineTo(q+50,by+s*8)}else{x.moveTo(q-50,by);x.lineTo(q+50,by+(e=='wide'?-4:4))}x.stroke()}
 x.strokeStyle='rgba(90,48,28,.9)';x.lineWidth=9;x.beginPath();x.moveTo(246,Y+78);x.quadraticCurveTo(236,Y+104,254,Y+108);x.quadraticCurveTo(268,Y+110,272,Y+100);x.stroke();
 const M=256,my=Y+150;
 if(e=='happy'){x.fillStyle='#5d1420';x.beginPath();x.moveTo(M-72,my-14);x.quadraticCurveTo(M,my+84,M+72,my-14);x.closePath();x.fill();x.fillStyle='#fff';x.fillRect(M-56,my-14,112,14)}
 else if(e=='yell'){x.save();x.fillStyle='#5d1420';x.beginPath();x.ellipse(M,my+14,64,58,0,0,7);x.fill();x.clip();x.fillStyle='#e0606c';x.beginPath();x.ellipse(M,my+58,44,26,0,0,7);x.fill();x.fillStyle='#fff';x.fillRect(M-64,my-48,128,20);x.restore()}
 else if(e=='wide'){x.fillStyle='#5d1420';x.beginPath();x.ellipse(M,my+6,22,28,0,0,7);x.fill()}
 else if(e=='talk'){x.fillStyle='#5d1420';x.beginPath();x.ellipse(M,my+4,34,20,0,0,7);x.fill()}
 else{x.strokeStyle=I;x.lineWidth=12;x.beginPath();x.moveTo(M-36,my);x.quadraticCurveTo(M+4,my+12,M+40,my-6);x.stroke()}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return f2[k]=new T.MeshStandardMaterial({map:t,transparent:true,roughness:.8,polygonOffset:true,polygonOffsetFactor:-2})}
function dreads(h,b){h.add(box(1.34,.34,1.24,DR,0,1.08,-.02,.15));
 for(let i=0;i<20;i++){const a=-PI*.7+i*(PI*1.4/19),x=.7*sin(a),z=-.66*cos(a),Ld=.8+((i*37)%5)*.09+(abs(x)<.35?.22:0);const d=cyl(.09,.075,Ld,DR,x,1.05-Ld/2,z);d.rotation.set(-z*.4,0,x*.4);h.add(d);if(i%4==1){const bd=cyl(.11,.11,.09,'#f2b83a',0,0,0,{metalness:.5,roughness:.3});bd.position.set(x*1.08,1.05-Ld+.12,z*1.08);h.add(bd)}}
 const up=new T.Vector3(0,1,0);for(let i=0;i<12;i++){const a=i*PI/6+.2,th=1.05+.15*(i%3),dx=cos(a),dz=sin(a);if(dz>.55)continue;const d=cyl(.09,.08,.78,DR,dx*.38,1.24,dz*.36);d.quaternion.setFromUnitVectors(up,new T.Vector3(dx*sin(th),cos(th),dz*sin(th)).normalize());h.add(d)}
 for(const x of[-.42,.44]){const d=cyl(.085,.075,.38,DR,x,1.0,.6);d.rotation.set(.3,0,x*.9);h.add(d)}
 b.add(box(1.12,.36,.5,'#d8651a',0,2.42,-.44,.14));for(const x of[-.2,.2])b.add(box(.06,.5,.04,'#ffffff',x,1.95,.4,.02))}
// ---- THE GEEKED GUY v2 = the owner's own design (geeked/reference/character.png, Jan 2 2027). Never redesign him.
// Round clay-like head, light skin, short messy dark-brown dreads with a fringe, thick short brows, big heavy-lidded red eyes,
// round button nose, pink cheeks, lazy half smile, orange shirt.
export const SKIN2='#efc6a6',DR2='#3b2416';
export function makeGuy(){const g=person({skin:SKIN2,top:'#f07a24',leg:'#2d3a5a',shoe:'#f2f2f2'});g.shoes=[g.ll.children[1],g.rl.children[1]];
 const h=g.head;h.children[0].visible=false;g.f.visible=false;               // drop the default box head and flat face
 const cx=0,cy=.45,cz=-.2,r=.82,sz=(x,y)=>cz+Math.sqrt(max(0,r*r-x*x-(y-cy)**2));
 const sk={roughness:.55};h.add(sph(r,SKIN2,cx,cy,cz,sk));
 g.b.add(box(.7,.12,.5,'#e06a18',0,2.42,0,.05));                             // shirt collar under the chin
 const F={lids:[],irises:[],brows:[]};
 for(const sx of[-1,1]){const x=.3*sx,y=.62,z=sz(x,y)-.06;const E=G();E.position.set(x,y,z);h.add(E);
  E.add(sph(.22,'#f2aaa4',0,0,0,{roughness:.35}));                          // bloodshot pink-red eyeball
  const ir=G();const i1=sph(.1,'#3a1c12',0,0,.2),i2=sph(.055,'#120806',0,0,.222),i3=sph(.018,'#ffffff',.028,.03,.228);i1.scale.z=i2.scale.z=.35;ir.add(i1,i2,i3);E.add(ir);F.irises.push(ir);
  const lid=new T.Mesh(new T.SphereGeometry(.252,24,14,0,PI*2,0,PI/2),mat(SKIN2,{roughness:.55}));lid.castShadow=true;E.add(lid);F.lids.push(lid);
  const rim=new T.Mesh(new T.TorusGeometry(.205,.017,8,24,PI*.62),mat('#d9525a'));rim.rotation.z=PI+PI*.19;rim.position.set(0,-.02,.12);E.add(rim);   // red lower lid
  const br=box(.3,.075,.1,DR2,x+.02*sx,.9,sz(x,.9)+.05,.035);br.rotation.set(-.45,0,-.12*sx);h.add(br);F.brows.push(br)}
 h.add(sph(.105,'#f0b896',0,.42,sz(0,.42)-.02,sk));                          // round nose
 for(const sx of[-1,1]){const c=sph(.13,'#f49aa6',.44*sx,.36,sz(.44*sx,.36)-.03,{roughness:.7});c.scale.set(1,.62,.22);c.lookAt(h.localToWorld?new T.Vector3(.44*sx*3,cy+(.36-cy)*3,cz+(sz(.44*sx,.36)-cz)*3):0);h.add(c)}
 const smile=new T.Mesh(new T.TorusGeometry(.15,.026,8,20,PI*.62),mat('#5a3322'));smile.rotation.z=PI+PI*.2;smile.position.set(.03,.27,sz(0,.24)+.0);h.add(smile);F.smile=smile;
 const mo=G();mo.position.set(0,.2,sz(0,.2)-.04);const mi=sph(.16,'#4a1620',0,0,0);mi.scale.set(1,1,.35);const tg=sph(.1,'#e0707c',0,-.07,.03);tg.scale.set(1,.5,.35);mo.add(mi,tg);h.add(mo);F.mouth=mo;
 // short messy dreads: a cap plus strands, short fringe in front, longer at the sides and back
 h.add(new T.Mesh(new T.SphereGeometry(r+.045,32,14,0,PI*2,0,.86),mat(DR2,{roughness:.8})));h.children.at(-1).position.set(cx,cy,cz);
 const up=new T.Vector3(0,-1,0);
 for(const[th,n,len0] of[[.86,30,.5],[.6,22,.55],[.34,12,.5],[.12,5,.45]])for(let i=0;i<n;i++){const ph=i*PI*2/n+th*1.7,front=Math.cos(ph),L=front>.55?(th>.7?.15:.3)+.04*((i*7)%3):len0+.1*((i*5)%3)+(front<-.3?.18:0);
  const nx=Math.sin(th)*Math.sin(ph),ny=Math.cos(th),nz=Math.sin(th)*Math.cos(ph);const d=cyl(.095,.08,L,DR2,0,0,0,{roughness:.8});
  const dir=new T.Vector3(nx*(th<.7?1.3:.55)+.12*Math.sin(i*2.1),-1,nz*(th<.7?1.3:.55)).normalize();d.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.clone().negate());
  d.position.set(cx+nx*(r+.03)+dir.x*L/2,cy+ny*(r+.03)+dir.y*L/2,cz+nz*(r+.03)+dir.z*L/2);h.add(d,sph(.078,DR2,cx+nx*(r+.03)+dir.x*L,cy+ny*(r+.03)+dir.y*L,cz+nz*(r+.03)+dir.z*L,{roughness:.8}))}
 g.F=F;return g}
// expressions for the v2 head: daze talk yell wide happy side side2 down (b=1 blinks)
export function setFace(p,e,b=0){const F=p.F;if(!F)return;const lid={daze:-.08,talk:-.08,side:-.08,side2:-.08,down:.08,wide:-.95,yell:-.75,happy:.3}[e]??-.08;
 F.lids.forEach(l=>l.rotation.x=b?.55:lid);const ix=e=='side'?.045:e=='side2'?-.045:0,iy=e=='down'?-.04:e=='wide'?.01:-.015;F.irises.forEach(i=>i.position.set(ix,iy,0));
 F.brows.forEach(br=>br.position.y=.9+(e=='wide'||e=='yell'?.07:0));const op={talk:.5,yell:1,wide:.3,happy:.45}[e]||0;
 F.mouth.visible=op>0;F.mouth.scale.set(e=='wide'?.55:1,max(.05,op),1);F.smile.visible=op==0}
export const me=makeGuy();S.add(me);

// people helpers (feet at y=0, face +z by default)
export function pose(p,x,y,z,ry,o={}){p.visible=true;p.position.set(x,y,z);p.rotation.set(0,ry,0);const br=sin(T0*2.6)*.012;p.b.scale.set(1-br*.5,1+br,1);p.b.position.y=o.by||0;p.b.rotation.set(o.lean||0,0,o.roll||0);
 p.ll.rotation.set(o.ll??(o.sit?-1.5:0),0,o.llz||0);p.rl.rotation.set(o.rl??(o.sit?-1.5:0),0,o.rlz||0);p.la.rotation.set(o.la||0,0,-.07-(o.laz||0));p.ra.rotation.set(o.ra||0,0,.07+(o.raz||0));p.head.rotation.set(o.hx||0,o.hy||0,(o.hz||0)+sin(T0*1.7)*.02)}
export function walk(p,w,k=.6){p.ll.rotation.x=sin(w)*k;p.rl.rotation.x=-sin(w)*k;p.la.rotation.x=-sin(w)*k*.8;p.ra.rotation.x=sin(w)*k*.8;p.b.position.y=abs(cos(w))*.07}
export function guy(x,y,z,ry,e='daze',o={}){pose(me,x,y,z,ry,o);setFace(me,e,o.nb?0:bl(1)?1:0);me.head.rotation.z+=.06*sin(T0*1.1);me.shoes.forEach(s=>s.visible=!o.socks)}
export function faceOf(p,e,k=0,o={}){p.f.material=face(e,o.nb?0:bl(k)?1:0)}
export const at=(o,x,y,z,rx=0,ry=0,rz=0,s=1)=>{o.visible=true;o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.setScalar(s)};
export function C(px,py,pz,tx,ty,tz,fov=40,roll=0,sh=0){cam.fov=fov*1.27;cam.position.set(px+sh*sin(T0*83),py+sh*cos(T0*71),pz);cam.up.set(sin(roll),cos(roll),0);cam.lookAt(tx+sh*.6*cos(T0*67),ty+sh*.6*sin(T0*79),tz);cam.updateProjectionMatrix()}
export function hat(h,c){const g=G();const cn=new T.Mesh(new T.ConeGeometry(.3,.8,18),mat(c));cn.castShadow=true;g.add(cn,sph(.1,'#ffffff',0,.42,0));g.position.set(.15,1.5,0);g.rotation.z=-.2;h.add(g)}
// sparkles / stars / dust pool
const FX=[];for(let i=0;i<40;i++){const m=new T.Mesh(new T.OctahedronGeometry(.1),new T.MeshBasicMaterial({color:'#ffe27a',fog:false}));S.add(m);FX.push(m)}
const PUFF=[];for(let i=0;i<24;i++){const m=new T.Mesh(new T.SphereGeometry(.5,12,10),mat('#f4efe6'));S.add(m);PUFF.push(m)}
export function stars(x,y,z,n=6,r=.9){FX.forEach((m,i)=>{if(i>=n)return;const a=T0*5+i*PI*2/n;m.visible=true;m.position.set(x+r*cos(a),y+.15*sin(a*2),z+r*sin(a));m.scale.setScalar(1.6);m.rotation.set(T0*4,T0*3,0)})}
export function sparkles(x,y,z,u,n=20,rad=1.2){FX.forEach((m,i)=>{if(i>=n)return;const v=(((u*.9+i*.137)%1)+1)%1;m.visible=true;const a=i*2.4;m.position.set(x+cos(a)*rad*v,y+(i%5)*.18+v*.9,z+sin(a)*rad*v*.6);m.scale.setScalar(max(.01,sin(v*PI)*1.3));m.rotation.set(T0*4+i,T0*3,0)})}
export function dust(x,z,u,n=16,s=1){PUFF.forEach((m,i)=>{if(i>=n)return;const a=i*2.4,r=(.4+((i*37)%10)/10*1.6)*s*out(u/.6),v=max(0,1-u/1.4);m.visible=v>.02;m.position.set(x+cos(a)*r,.4+((i*53)%10)/10*1.5*s*out(u/.6),z+sin(a)*r*.7);m.scale.setScalar((.6+.6*((i*29)%10)/10)*s*v)})}

// ---- sets
export function room(n,wall='#f4d9b0',side='#eac79a',floor='#b07a48'){const g=set(n);g.add(box(14,.2,22,floor,0,-.1,-4,0),box(14,14,.3,wall,0,7,5.2,0),box(.3,14,22,side,-6.5,7,-4,0),box(.3,14,22,side,6.5,7,-4,0),box(14,.35,.12,'#ffffff',0,.18,5.0,0));for(let i=-6;i<7;i++)g.add(box(.04,.012,22,'#000000',i*1.1,.0,-4,0));return g}
export function couch(g,x,z,c='#4f9ad8',c2='#3f86c4'){g.add(box(5.2,1.0,2.0,c,x,.8,z,.2),box(5.2,2.0,.6,c2,x,1.9,z+.9,.22),box(.6,1.5,2.0,c2,x-2.45,1.0,z,.2),box(.6,1.5,2.0,c2,x+2.45,1.0,z,.2))}
// a street that runs along x; houses behind it (z>0) face the camera side (z<0)
export function street(n,night=false){const g=set(n);g.add(box(900,.2,900,night?'#1c1330':'#6fce5e',0,-.15,0,0),box(900,.06,10,night?'#2a2340':'#5b6070',0,-.02,0,0));for(const z of[-6.2,6.2])g.add(box(900,.22,2.4,night?'#3b3152':'#d9d3c6',0,0,z,0));
 for(let i=-30;i<31;i++)g.add(box(2.6,.02,.25,'#f4e6a0',i*7,.03,0,0));
 const Cs=[['#ff8f6b','#b5423a'],['#ffd166','#c9822b'],['#8fd6c5','#2f8f7a'],['#b9a3f0','#6a4fb8']];for(let i=-8;i<9;i++){const c=Cs[(i+40)%4],h=house(6,5.4+((i*7+40)%3)*1.2,c[0],c[1]);h.position.set(i*8,0,13);h.rotation.y=PI;g.add(h);g.add(tree(i*8+4,9.5,.9))}
 if(!night)for(let i=-6;i<7;i++)g.add(cloud(i*14,22+(i*i)%6,60,2));return g}
export function moonSky(g){const m=new T.Mesh(new T.SphereGeometry(8,32,20),new T.MeshBasicMaterial({color:'#fff2c8',fog:false}));m.position.set(-40,70,120);g.add(m);return m}
export function light(kind){if(typeof kind=='function'){kind({S,hemi,sun});return}
 if(kind=='intro'){S.background.set('#160c26');S.fog.near=300;S.fog.far=600;hemi.color.set('#c9b6ff');hemi.groundColor.set('#2a1838');hemi.intensity=1.25;sun.color.set('#fff0dc');sun.intensity=2.6;sun.position.set(2.5,6,14);sun.target.position.set(0,3,0);return}
 if(kind=='night'){S.background.set('#140b2e');S.fog.color.set('#3a1f6e');S.fog.near=60;S.fog.far=260;hemi.color.set('#b49cff');hemi.groundColor.set('#3a2450');hemi.intensity=1.5;sun.color.set('#e6dcff');sun.intensity=1.5;sun.position.set(-4,14,-12);sun.target.position.set(0,0,2)}
 else if(kind=='in'){S.background.set('#22202c');S.fog.near=300;S.fog.far=600;hemi.color.set('#fff8ee');hemi.groundColor.set('#a8907a');hemi.intensity=1.9;sun.color.set('#fff1d6');sun.intensity=2.2;sun.position.set(-4,11,-9);sun.target.position.set(0,0,2)}
 else{S.background.set('#8fd3ff');S.fog.color.set('#bfe6ff');S.fog.near=80;S.fog.far=300;hemi.color.set('#ffffff');hemi.groundColor.set('#a8907a');hemi.intensity=1.8;sun.color.set('#fff1d6');sun.intensity=2.4;sun.position.set(-6,14,-10);sun.target.position.set(0,0,2)}}

// ---- captions: censored on screen, big + shaking for all-caps lines, punch-in zoom on emphasis words
const EMPH=/^(BRO|NAH|WHAT|FUCK|F\*CK|WHY|YEAH)\b/;
export const censor=w=>w.replace(/(f)u(ck)/ig,'$1*$2').replace(/(b)i(tch)/ig,'$1*$2');
export const CH=[];
export function captions(o={}){L.forEach((l,k)=>{const ws=l.text.split(' '),wt=ws.map(w=>w.length+1.6+(/\.\.\.$/.test(w)?9:/[.,!?]$/.test(w)?3:0));wt[wt.length-1]=max(2,wt.at(-1)-3);const s=wt.reduce((a,b)=>a+b);let t=l.t0;const caps=l.text===l.text.toUpperCase();
 ws.forEach((w,i)=>{const d=(l.t1-l.t0)*wt[i]/s;const c=censor(w).replace(/[.,]+$/,'');CH.push({w:c,a:t,b:t+d,q:(o.white||[]).includes(k),y:caps||(o.big||[]).includes(k)||EMPH.test(c.toUpperCase())&&c===c.toUpperCase(),z:EMPH.test(c.toUpperCase())&&(c===c.toUpperCase()||/^bro\b/i.test(c))});t+=d})});CH.forEach((c,i)=>{const n=CH[i+1];c.b=min(n?n.a:1e9,c.b+.28)})}
const cv=document.createElement('canvas');cv.width=Wd;cv.height=Ht;export const c2=cv.getContext('2d');
function caption(t){const c=CH.find(c=>t>=c.a-.02&&t<c.b-.02);if(!c)return;const big=c.y;const s=(.7+.3*back((t-c.a+.02)/.1));c2.save();c2.translate(540,1390);if(big)c2.rotate(.035*sin(t*60)*exp(-(t-c.a)*4));let f=big?170:124;c2.font=`${f}px Lilita One`;const w=c2.measureText(c.w).width;const k=min(1,920/w);c2.scale(s*k,s*k);c2.textAlign='center';c2.lineJoin='round';c2.lineWidth=32;c2.strokeStyle='#15101c';c2.strokeText(c.w,0,6);c2.fillStyle=c.q?'#ffffff':'#ffe72e';c2.fillText(c.w,0,0);c2.restore()}
function zoomAt(t){let z=1;for(const c of CH){if(!c.z)continue;if(t>=c.a-.05&&t<c.b+.25){const u=t-c.a+.05;z=max(z,1+.16*min(out(u/.09),1)*(t<c.b?1:max(0,1-(t-c.b)/.25)))}}return z}
export function rrect(x,y,w,h,r,f,st,lw){c2.beginPath();c2.roundRect(x,y,w,h,r);if(f){c2.fillStyle=f;c2.fill()}if(st){c2.lineWidth=lw;c2.strokeStyle=st;c2.stroke()}}
export const tx=(s,x,y,z,f,al='center',sk)=>{c2.font=`${z}px Lilita One`;c2.textAlign=al;c2.textBaseline='alphabetic';if(sk){c2.lineJoin='round';c2.lineWidth=z*.24;c2.strokeStyle='#15101c';c2.strokeText(s,x,y+3)}c2.fillStyle=f;c2.fillText(s,x,y)};
export let ov=[];
function overlay(t,cta){for(const o of ov){c2.save();
 if(o.k=='tag'){const s=max(.01,back(o.u/.2));c2.translate(540,o.y||330);c2.scale(s,s);c2.rotate(o.r||-.04);rrect(-o.w/2,-95,o.w,190,40,'rgba(22,18,32,.93)',o.c||'#ffd23f',9);tx(o.n,0,48,o.z||130,o.c||'#ffd23f')}
 if(o.k=='flash'){c2.fillStyle=`rgba(${o.c||'255,248,220'},${o.a})`;c2.fillRect(0,0,Wd,Ht)}
 if(o.k=='cta'){const s=max(.01,back(o.u/.25));c2.translate(540,420);c2.scale(s,s);rrect(-430,-110,860,220,44,'rgba(22,18,32,.92)','#ffd23f',9);tx(cta[0],0,-14,74,'#ffffff');tx(cta[1],0,72,74,'#ffd23f')}
 c2.restore()}}
export const HIDE=[me,...FX,...PUFF];
// SH: [[start, (t,u)=>{...}], ...]; o.cta: two lines; o.lightOf(): 'day'|'night'|'in'
export function run(SH,o){window.DUR=D.dur;window.starts=SH.map(s=>s[0]);
 window.shot=(t,q=.93)=>{T0=t;for(const k in ST)ST[k].visible=false;HIDE.forEach(h=>{h.visible=false;h.scale.setScalar(1)});ov.length=0;
  let i=SH.length-1;while(i>0&&SH[i][0]>t+1e-6)i--;SH[i][1](t,t-SH[i][0]);light(o.lightOf());
  if(o.cta&&t>D.dur-.35-(o.ctaLen||1.2))ov.push({k:'cta',u:t-(D.dur-.35-(o.ctaLen||1.2))});
  if(o.blackAt!==undefined&&t>=o.blackAt){c2.fillStyle='#000';c2.fillRect(0,0,Wd,Ht);return cv.toDataURL('image/jpeg',q)}
  R.render(S,cam);const z=zoomAt(t);c2.save();c2.translate(540,960);c2.scale(z,z);c2.translate(-540,-960);c2.drawImage(R.domElement,0,0);c2.restore();overlay(t,o.cta);caption(t);return cv.toDataURL('image/jpeg',q)};
 window.ready=1}

// ---- SIGNATURE INTRO (owner, Jan 2 2027): identical in every episode. Extreme close-up, slow zoom into his eyes,
// he stares into the camera while he says "YOU'RE GEEKED AS FUCK." (always line 0). Use as shot 0: [0,(t,u)=>intro(t,u)]
const IB=set('introBg');{const gl=document.createElement('canvas');gl.width=gl.height=256;const g=gl.getContext('2d');const rg=g.createRadialGradient(128,128,10,128,128,128);rg.addColorStop(0,'rgba(255,120,200,.55)');rg.addColorStop(.5,'rgba(140,70,255,.25)');rg.addColorStop(1,'rgba(20,10,40,0)');g.fillStyle=rg;g.fillRect(0,0,256,256);const t=new T.CanvasTexture(gl);t.colorSpace=T.SRGBColorSpace;
 IB.add(box(40,40,.2,'#1d1030',0,10,-6,0));const glow=new T.Mesh(new T.PlaneGeometry(9,9),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,fog:false}));glow.position.set(0,3.1,-5.8);IB.add(glow)}
export function intro(t,u){on('introBg');const d=e0(0)+.35,k=ease(cl(u/d));guy(0,0,0,0,talking(t,0)?'talk':'daze',{nb:u<d*.85,hz:.03*sin(t*1.3)});C(0,3.05,lerp(3.5,2.2,k),0,3.05,.5,lerp(38,32,k))}
