import {L,T,box,cyl,sph,G,sign,person,HAIR,face,mat,ease,out,lerp,back,cl,sin,cos,PI,max,min,abs,exp,S,ST,set,on,now,talking,s0,e0,dur,bl,me,face2,pose,walk,guy,faceOf,at,C,stars,sparkles,dust,room,couch,captions,ov,HIDE,run,intro,hemi,sun,amp,D} from './base.js';

// ---------- props
const bagMat=()=>{const g=G();g.add(box(.62,.82,.16,'#ffcf2e',0,0,0,.05));const l=sign(.5,.34,'#ffcf2e',['SHREDDED','CHEESE'],'#b5361d',.62);l.position.set(0,.05,.085);g.add(l);g.add(box(.64,.1,.18,'#e6a51a',0,.42,0,.03));return g};
const held=bagMat();held.scale.setScalar(.75);held.position.set(0,-1.2,.22);me.ra.add(held);
const guyT=(t,i,e='daze',big=L[i].text===L[i].text.toUpperCase()?'yell':'talk')=>talking(t,i)?(amp(t)>.42?big:'talk'):e;   // mouth moves with his voice

// ---------- his room at night (scene 1 after the intro)
const home=room('home','#3b3358','#332c4e','#5a3f33');couch(home,0,3.9,'#4a4f8a','#3e4378');
{const tv=box(2.6,1.5,.15,'#101018',-3.6,3.4,4.9,.04);home.add(tv);const sc=new T.Mesh(new T.PlaneGeometry(2.4,1.3),new T.MeshBasicMaterial({color:'#6fb6ff'}));sc.position.set(-3.6,3.4,4.8);sc.rotation.y=PI;home.add(sc)}
const tvLight=new T.PointLight('#7ab8ff',6,14,1.6);tvLight.position.set(-2.5,3.4,2);home.add(tvLight);

// ---------- kitchen at night
const kit=room('kit','#e8dcc2','#dccfb2','#c9c2b6');
for(let i=-6;i<7;i++)for(let j=-10;j<6;j++)if((i+j)%2==0)kit.add(box(1.1,.012,1.1,'#b6aea1',i*1.1+.55,.01,j*1.1+.55,0));
kit.add(box(5.2,2.2,1.6,'#f4efe4',-2.6,1.1,4.3,.08),box(5.4,.16,1.7,'#3b3340',-2.6,2.28,4.3,.04),box(5.2,1.6,.9,'#f4efe4',-2.6,5.6,4.7,.08));
for(const x of[-4.3,-2.6,-.9])kit.add(box(.5,.06,.05,'#8a8494',x,1.9,3.47,.02),box(.5,.06,.05,'#8a8494',x,5.0,4.22,.02));
{const w=box(2.4,1.7,.1,'#ffffff',-2.6,3.9,5.08,.03);const sky=new T.Mesh(new T.PlaneGeometry(2.1,1.45),new T.MeshBasicMaterial({color:'#1b2350'}));sky.position.set(-2.6,3.9,5.0);sky.rotation.y=PI;const moon=new T.Mesh(new T.CircleGeometry(.22,24),new T.MeshBasicMaterial({color:'#fff2c8'}));moon.position.set(-2.1,4.25,4.99);moon.rotation.y=PI;kit.add(w,sky,moon)}
kit.add(box(1.6,.5,.9,'#7a7f8a',-2.6,2.5,4.4,.06));   // microwave-ish toaster
kit.add(box(.12,3.6,1.6,'#8a5a3a',-6.3,1.8,-1.5,0));  // doorway frame on the left wall
// the fridge: a shell with shelves, an inside light and a door on a hinge
const FXp=2.9,FZ=4.0;const fr=G();kit.add(fr);
fr.add(box(2.2,.15,1.6,'#e9eef2',FXp,4.6,FZ,.04),box(2.2,.15,1.6,'#e9eef2',FXp,.35,FZ,.04),box(.12,4.4,1.6,'#e9eef2',FXp-1.04,2.45,FZ,.04),box(.12,4.4,1.6,'#e9eef2',FXp+1.04,2.45,FZ,.04));
const inside=new T.Mesh(new T.PlaneGeometry(1.95,4.1),new T.MeshStandardMaterial({color:'#fffdf2',emissive:'#fff6d8',emissiveIntensity:.9}));inside.position.set(FXp,2.45,FZ+.75);inside.rotation.y=PI;fr.add(inside);
for(const y of[1.5,2.6,3.7])fr.add(box(1.95,.05,1.3,'#dff2ff',FXp,y,FZ+.05,.01));
const bag=bagMat();bag.position.set(FXp,3.08,FZ-.2);bag.rotation.y=PI;fr.add(bag);
fr.add(box(.36,.7,.36,'#ffffff',FXp-.6,1.9,FZ,.04),box(.36,.12,.36,'#3f86c4',FXp-.6,2.3,FZ,.02),cyl(.22,.22,.5,'#86c25a',FXp+.55,1.8,FZ),cyl(.2,.2,.08,'#d23a2e',FXp+.55,2.09,FZ));
const doorP=G();doorP.position.set(FXp+1.1,0,FZ-.82);kit.add(doorP);const door=box(2.24,4.4,.22,'#eef3f6',-1.12,2.45,0,.08);doorP.add(door,box(.1,1.2,.12,'#a9b3bb',-2.0,3.2,-.16,.04));
const fLight=new T.PointLight('#fff1c2',0,16,1.4);fLight.position.set(FXp,2.6,FZ-1.2);kit.add(fLight);
const rayTex=(()=>{const c=document.createElement('canvas');c.width=16;c.height=256;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'rgba(255,240,190,0)');g.addColorStop(1,'rgba(255,240,190,1)');x.fillStyle=g;x.fillRect(0,0,16,256);const t=new T.CanvasTexture(c);return t})();
const rays=[];for(let i=0;i<5;i++){const m=new T.Mesh(new T.ConeGeometry(.9+i*.3,5,24,1,true),new T.MeshBasicMaterial({map:rayTex,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false}));m.rotation.x=PI/2;m.position.set(FXp+(i-2)*.25,2.6+(i%2)*.4,FZ-2.7);kit.add(m);rays.push(m)}
function fridge(open,glow=open){doorP.rotation.y=-1.85*open;fLight.intensity=6*glow;inside.material.emissiveIntensity=.15+.75*glow;rays.forEach((r,i)=>r.material.opacity=.05*glow*(1+.25*sin(now()*3+i)))}

// ---------- mom
const mom=person({skin:'#e6b894',top:'#e07aa8',leg:'#e07aa8',shoe:'#f7d4e4',hair:(h)=>{HAIR.bun('#221410')(h);for(const x of[-.35,0,.35])h.add(cyl(.11,.11,.3,'#8fd3ff',x,1.32,.2))}});S.add(mom);HIDE.push(mom);
function mother(x,z,ry,i,o={}){pose(mom,x,0,z,ry,{la:-1.35,ra:-1.35,laz:-.75,raz:-.75,...o});faceOf(mom,talking(now(),i)?'angryT':'angry',3,o)}

// ---------- the cheese dimension
const CD=set('cheese');
{const c=document.createElement('canvas');c.width=16;c.height=512;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,'#3a1a6e');g.addColorStop(.45,'#c0397a');g.addColorStop(.75,'#ff9a3c');g.addColorStop(1,'#ffd86b');x.fillStyle=g;x.fillRect(0,0,16,512);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
 const sky=new T.Mesh(new T.SphereGeometry(280,32,16),new T.MeshBasicMaterial({map:t,side:T.BackSide,fog:false}));CD.add(sky)}
CD.add(box(400,.4,400,'#ffcc33',0,-.2,0,0));
for(let i=0;i<60;i++){const a=i*2.39,r=4+i*1.3;CD.add(cyl(.5+(i%4)*.35,.5+(i%4)*.35,.05,'#e3a516',cos(a)*r,.02,sin(a)*r+8))}
const wedge=(x,z,r,h,ry)=>{const m=new T.Mesh(new T.CylinderGeometry(.01,r,h,3),mat('#ffd23f'));m.position.set(x,h/2,z);m.rotation.y=ry;m.castShadow=m.receiveShadow=true;CD.add(m);for(let j=0;j<7;j++){const a=ry+j*.9,q=.35+((j*37)%10)/25;CD.add(sph(r*.09+.2,'#e0a012',x+cos(a)*r*q*.9,h*(.12+((j*53)%10)/14)*.8,z+sin(a)*r*q*.9))}};
[[-26,46,13,26,.3],[18,58,17,34,1.1],[-6,80,22,44,.7],[40,40,10,18,2],[-44,30,9,16,.4],[30,90,20,38,.2],[-40,70,14,28,1.6]].forEach(w=>wedge(...w));
const BIG=G();BIG.add(box(4.2,3,3,'#ffd23f',0,0,0,.25));for(const [x,y,z,r] of[[-1.2,.6,-1.5,.45],[.8,-.4,-1.5,.6],[1.5,.9,-1.5,.3],[-.4,-.9,-1.5,.35],[2.1,-.2,.4,.5],[-2.1,.3,-.3,.55],[.3,1.5,.5,.5]])BIG.add(sph(r,'#e0a012',x,y,z));CD.add(BIG);
const bigGlow=new T.PointLight('#fff0a0',0,30,1.2);CD.add(bigGlow);
const FOOD=[];const food=(k)=>{const g=G();if(k==0){const p=new T.Mesh(new T.CylinderGeometry(1,1,.14,24,1,false,0,PI/4),mat('#f6c552'));g.add(p,box(.2,.18,1.05,'#c98a2e',.38,0,.92,.05));for(const [x,z] of[[.25,.45],[.12,.75],[.33,.25]])g.add(cyl(.09,.09,.05,'#c9302c',x,.09,z))}
 else if(k==1){g.add(cyl(.55,.6,.3,'#d9923a',0,.5,0),cyl(.6,.6,.18,'#5a3218',0,.26,0),cyl(.66,.66,.06,'#6dc24a',0,.36,0),cyl(.6,.55,.22,'#d9923a',0,.06,0))}
 else if(k==2){const d=new T.Mesh(new T.TorusGeometry(.42,.2,14,26),mat('#ff8fc4'));g.add(d)}
 else{g.add(box(.9,.5,.5,'#ffd23f',0,0,0,.08),sph(.12,'#e0a012',.2,.1,.26))}
 CD.add(g);FOOD.push(g);return g};
for(let i=0;i<16;i++)food(i%4);
function dimension(t){BIG.scale.setScalar(1);BIG.position.set(0,7.8+.5*sin(t*1.4),12);BIG.rotation.set(.15*sin(t*.7),t*.35,.1*sin(t*.9));bigGlow.position.copy(BIG.position);bigGlow.intensity=4;
 FOOD.forEach((g,i)=>{const a=t*(.25+(i%5)*.05)+i*.4,r=6+(i%6)*2.2;g.position.set(cos(a)*r,3.2+(i%7)*1.3+.6*sin(t*1.3+i),14+sin(a)*r*.7);g.rotation.set(t*(.6+i%3*.3),t*.8+i,t*.4)});sparkles(0,3,4,t*.5,24,9)}
const dimLight=({S,hemi,sun})=>{S.background.set('#ff9a3c');S.fog.color.set('#ff9a5e');S.fog.near=60;S.fog.far=240;hemi.color.set('#ffd9f0');hemi.groundColor.set('#ff9a2a');hemi.intensity=1.6;sun.color.set('#ffe6a8');sun.intensity=3.2;sun.position.set(8,16,-6);sun.target.position.set(0,0,6)};
const nightIn=({S,hemi,sun})=>{S.background.set('#120c1e');S.fog.near=300;S.fog.far=600;hemi.color.set('#c6c8ff');hemi.groundColor.set('#5a4a58');hemi.intensity=1.15;sun.color.set('#fff0d8');sun.intensity=1.6;sun.position.set(-3,11,-8);sun.target.position.set(0,0,2)};
const cheeseLight=()=>{};let LK='intro';

// ---------- shots (the set faces the camera on -z; characters look at the camera with ry=PI)
const K=(n)=>{LK=n;held.visible=false};
const SH=[
// SCENE 1. 0: signature intro
[0,(t,u)=>{K('intro');intro(t,u)}],
// 1: "Bro... I'm hungry as shit."  close-up in his dark room, staring into the camera
[s0(1)-.15,(t,u)=>{K('night');on('home');guy(0,0,1.2,PI,guyT(t,1),{hx:.05*sin(t*.8)});C(.15,3.05,-1.6-.15*u,0,3.02,1.2,30)}],
// 2: suddenly looks up: "WAIT. WE GOT CHEESE."
[s0(2)-.1,(t,u)=>{K('night');on('home');const k=out(cl(u/.18));guy(0,0,1.2,PI,talking(t,2)?'yell':'wide',{nb:1,hx:-.32*k});C(0,3.05-.2*k,-2.3+.5*k,0,3.15,1.2,32,0,.04*exp(-u*4))}],
// SCENE 2. 3: slowly walks into the kitchen: "This shit about to change my life."
[s0(3)-.1,(t,u)=>{K('kit');on('kit');fridge(0);const d=dur(3)+1.6,x=lerp(-4.8,FXp-.2,ease(cl(u/d)));guy(x,0,1.6,PI/2+.35,guyT(t,3),{});walk(me,u*4.6,.35);C(x+2.4,3.7,-4.6,x+.1,2.5,1.6,42)}],
// 4: the fridge opens, light pours out (heavenly sting)
[e0(3)+.3,(t,u)=>{K('kit');on('kit');const k=ease(cl(u/.5));fridge(k);guy(FXp-.2,0,1.55,0,'wide',{nb:1,lean:-.08*k});C(FXp-.6,2.9,-4.2+.6*u,FXp,2.8,2.4,44)}],
// 5: "OH MY FUCKING GOD."  face lit by the fridge
[s0(4)-.05,(t,u)=>{K('kit');on('kit');fridge(1);guy(FXp-.2,0,1.55,0,talking(t,4)?'yell':'wide',{nb:1,la:-.5,ra:-.5});C(FXp-.55,3.3,FZ+.4,FXp-.2,3.05,2.2,40,0,.02)}],
// 6: "THE GOLDEN TREASURE."  slow push in on the cheese
[s0(5)-.1,(t,u)=>{K('kit');on('kit');fridge(1);sparkles(FXp,3.6,FZ-.5,u,10,1.0);C(FXp+.1,3.15,FZ-3.2+1.4*ease(cl(u/(dur(5)+1))),FXp,3.08,FZ-.2,32)}],
// SCENE 3. 7: the kitchen melts into the cheese dimension (flash), huge wide crane
[e0(5)+.35,(t,u)=>{K('cheese');on('cheese');dimension(t);guy(0,0,0,PI,'wide',{nb:1,la:-2.6,ra:-2.6});const k=ease(cl(u/2.4));C(lerp(2,6,k),lerp(2.5,9,k),lerp(-5,-16,k),0,lerp(3,6,k),6,lerp(40,52,k));if(u<.55)ov.push({k:'flash',a:1-u/.55})}],
// 8: "I'M IN THE CHEESE DIMENSION."  close, arms up
[s0(7)-.1,(t,u)=>{K('cheese');on('cheese');dimension(t);guy(0,0,0,PI,talking(t,7)?'yell':'happy',{nb:1,la:-2.8+.2*sin(t*8),ra:-2.8+.2*sin(t*8+1),by:.12*abs(sin(t*6))});C(.6,3.3,-3.4+.4*u,0,3.1,0,36)}],
// 9: looks up at the giant floating cheese: "YOU BEAUTIFUL SON OF A BITCH."
[s0(8)-.1,(t,u)=>{K('cheese');on('cheese');dimension(t);const d=dur(8);if(u<d*.45){guy(0,0,0,0,'daze',{hx:-.5});C(-1.2,2.2,-3.2,0,7.5,12,46)}else{guy(0,0,0,PI,guyT(t,8,'happy'),{hx:-.35,ra:-1.6});sparkles(0,3.4,-.6,u,8,.7);C(.3,2.8,-2.9,0,3.2,0,30)}}],
// 10: a voice: "Take the cheese."  the cheese glows with every word
[s0(9)-.15,(t,u)=>{K('cheese');on('cheese');dimension(t);bigGlow.intensity=4+40*amp(t);BIG.scale.setScalar(1+.06*amp(t));C(0,6.2,3.6-.9*u,0,7.8,12,42)}],
// 11: "WHO THE FUCK IS TALKING?"  looks around, camera shakes
[s0(10)-.1,(t,u)=>{K('cheese');on('cheese');dimension(t);guy(0,0,0,PI,talking(t,10)?'yell':'wide',{nb:1,hy:.7*sin(u*9),la:-.4,ra:-.4});C(0,3.2,-2.7,0,3.1,0,34,0,.05)}],
// SCENE 4. 12: hard cut. Normal kitchen, mom behind him: "What are you doing?"
[s0(11)-.3,(t,u)=>{K('kit');on('kit');fridge(1,.35);held.visible=true;guy(FXp-.2,0,1.2,PI,'daze',{ra:-1.25});mother(FXp-2.0,3.0,PI,11);C(FXp-.9,3.3,-5.2+.3*u,FXp-.8,2.9,2.4,40)}],
// 13: "...making a sandwich."
[s0(12)-.1,(t,u)=>{K('kit');on('kit');fridge(1,.35);held.visible=true;guy(FXp-.2,0,1.2,PI,guyT(t,12,'side2'),{ra:-1.25,hy:-.15});C(FXp-.35,3.1,-1.75,FXp-.2,3.0,1.2,30)}],
// 14: mom: "Why are you holding shredded cheese?"
[s0(13)-.1,(t,u)=>{K('kit');on('kit');fridge(1,.35);mother(FXp-2.0,3.0,PI,13);held.visible=true;guy(FXp-.2,0,1.2,PI,'side2',{ra:-1.25});C(1.6,3.4,.4,FXp-2.0,3.05,3.0,30)}],
// 15: "Mind your business."
[s0(14)-.1,(t,u)=>{K('kit');on('kit');fridge(1,.35);held.visible=true;guy(FXp-.2,0,1.2,PI,guyT(t,14),{ra:-1.25,hy:.2});C(FXp-.2,3.05,-1.65,FXp-.2,3.02,1.2,30)}],
// 16: camera zooms into his face: "Time is a social construct."  then cut to black
[s0(15)-.2,(t,u)=>{K('kit');on('kit');fridge(1,.35);held.visible=true;const k=ease(cl(u/(dur(15)+.4)));guy(FXp-.2,0,1.2,PI,guyT(t,15),{nb:1,ra:-1.25});C(FXp-.2,3.04,lerp(-2.4,-1.15,k),FXp-.2,3.04,1.2,lerp(34,30,k))}],
];
captions({white:[9,11,13]});
run(SH,{lightOf:()=>LK=='intro'?'intro':LK=='cheese'?dimLight:nightIn,blackAt:e0(15)+.45});
