import {T,box,cyl,sph,G,sign,person,HAIR,face,mat,ease,out,lerp,back,cl,sin,cos,PI,max,min,abs,exp,S,ST,set,on,now,talking,s0,e0,dur,bl,me,face2,pose,walk,guy,faceOf,at,C,stars,sparkles,dust,street,moonSky,captions,ov,HIDE,run} from './base.js';

// ---- the night street, a mailbox and trash cans on the far sidewalk (z>0)
const st=street('st',true);moonSky(st);
const lm=mat('#ffd98a',{emissive:'#ffb347',emissiveIntensity:1.4});for(let i=-6;i<7;i++){const l=G(cyl(.12,.15,7,'#4a4060',0,3.5,0),box(1.6,.15,.2,'#4a4060',0,7,-.7,.05),sph(.35,'#ffd98a',0,6.8,-1.4));l.children[2].material=lm;l.position.set(i*14+5,0,7.6);st.add(l)}
const MX=30;const mbox=G(box(1.0,1.1,.9,'#2f5fd8',0,0,0,.25),box(.7,.06,.1,'#ffffff',0,.2,.46,.02));S.add(mbox);const post=cyl(.1,.1,1.6,'#3a3f4e',MX,.8,6.2);st.add(post);
const cans=[0,1].map(i=>{const c=G(cyl(.55,.5,1.5,'#4f6b5a',0,.75,0),cyl(.6,.6,.15,'#3f5b4a',0,1.55,0));S.add(c);return c});
const mail=[];for(let i=0;i<12;i++){const m=box(.35,.02,.24,'#ffffff',0,0,0,0);S.add(m);mail.push(m)}

// ---- the car, facing +x: driver front left (z<0), you in the back right
const car=G();S.add(car);{const CC='#2e2e3a',IN='#221c2c';
 car.add(box(6.8,1.6,4.6,CC,0,1.4,0,.35),box(1.7,.45,4.3,'#26262f',2.5,2.15,0,.2));
 for(const x of[-2.2,2.2])for(const z of[-2.3,2.3]){const w=cyl(.75,.75,.5,'#15121c',x,.75,z);w.rotation.x=PI/2;car.add(w)}
 for(const s of[-1,1]){const p=box(.22,2.5,.2,CC,1.35,3.4,s*2.1,.08);p.rotation.z=.35;car.add(p);car.add(box(.22,2.4,.24,CC,-2.7,3.4,s*2.1,.08))}
 car.add(box(4.0,.22,4.3,CC,-.7,4.7,0,.08),box(1.0,.7,4.2,IN,1.55,2.25,0,.2));
 const hl=mat('#fff6c8',{emissive:'#fff2a0',emissiveIntensity:1.6});for(const z of[-1.6,1.6]){const h=box(.1,.35,.8,hl,3.42,1.75,z,.05);car.add(h);car.add(box(.1,.3,.7,mat('#ff3a3a',{emissive:'#c01010',emissiveIntensity:1}),-3.42,1.75,z,.05))}
 for(const z of[-.95,.95])car.add(box(1.4,.3,1.4,'#3a2f4e',.3,1.05,z,.12),box(.3,1.9,1.4,'#3a2f4e',-.45,2.0,z,.12));
 car.add(box(1.3,.3,4.0,'#3a2f4e',-1.9,1.05,0,.12),box(.3,2.1,4.0,'#3a2f4e',-2.6,2.1,0,.12));
 const wh=new T.Mesh(new T.TorusGeometry(.5,.08,10,32),mat('#15121c'));wh.position.set(1.2,2.35,-.95);wh.rotation.set(0,PI/2,0);wh.rotateX(-.35);car.add(wh)}
// driver: cap, gray beard, sunglasses at night
const drv=person({skin:'#c68a5e',top:'#b8864b',leg:'#3a3f4e',hair:(h)=>{HAIR.cap('#3a3f4e','#2a2f3e')(h);h.add(box(.8,.18,.1,'#bdbdbd',0,.1,.56,.06));h.add(box(1.02,.26,.08,'#0d0b12',0,.62,.6,.05));for(const x of[-.26,.26])h.add(box(.42,.3,.06,mat('#15121c',{metalness:.6,roughness:.15}),x,.6,.62,.06))}});car.add(drv);
const phone=G(box(.5,.9,.06,'#15121c',0,0,0,.05));{const sc=sign(.42,.78,'#5fd0ff',['GPS','?'],'#0d2a4a',.7,{emissive:'#2a7ab8',emissiveIntensity:.6});sc.position.z=.035;phone.add(sc)}S.add(phone);
HIDE.push(car,mbox,...cans,...mail,phone);
function carAt(x,z,ry=0,o={}){at(car,x,0,z,o.pitch||0,ry,o.roll||0);pose(drv,.3,.1,-.95,PI/2,{sit:1,la:o.la??-1.35,ra:o.ra??-1.35,laz:-.35,raz:o.raz??-.35,hy:o.hy||0});faceOf(drv,o.e||'flat',3,{nb:1})}
function rider(e='daze',o={}){me.visible=true;pose(me,0,0,0,0,{sit:1,...o});car.add(me);me.position.set(-1.9,.1,.95);me.rotation.set(0,PI/2,0);me.f.material=face2(e,o.nb?0:bl(1)?1:0);me.shoes.forEach(s=>s.visible=true)}
function loose(){if(me.parent!==S)S.add(me)}
function scene(){on('st');mbox.visible=true;mbox.position.set(MX,2.1,6.2);mbox.rotation.set(0,0,0);post.visible=true;cans.forEach((c,i)=>{c.visible=true;c.position.set(14+i*2.2,0,6.4);c.rotation.set(0,0,0)})}

const SH=[
// 0: your Uber just pulled up (behind you)
[0,(t,u)=>{scene();loose();carAt(lerp(-26,-1,out(u/2.2)),0);guy(-1.5,0,-6.4,PI,'daze');C(-1.5,3.4,-10.6,-1.2,2.8,0,40)}],
// 1: you open the door: sunglasses
[s0(1)-.1,(t,u)=>{scene();loose();carAt(-1,0,0,{hy:1.25*ease(u/1.2),e:'flat'});const g=new T.Vector3(-.7,3.2,-1.6);sparkles(g.x,g.y,g.z,u,6,.5);C(1.2,3.6,-6.6+.6*u,-.7,3.2,-.95,34)}],
// 2: it's 11 PM
[s0(2)-.1,(t,u)=>{scene();loose();C(-10,6,-20,-40,70,120,44);ov.push({k:'tag',n:'11:00 PM',u,w:560,z:130})}],
// 3: there's no sun
[s0(3)-.1,(t,u)=>{scene();loose();carAt(-1,0);guy(-2.6,0,-3.2,PI-.3,'side2',{hx:-.55,nb:1});C(-3.4,2.4,-6.6,-2.2,3.5,-1,36)}],
// 4: you get in anyway, 20 minutes late
[s0(4)-.1,(t,u)=>{scene();carAt(-1,0,0,{e:'flat'});rider('daze');me.position.z=lerp(3.2,.95,ease(u/1.0));ov.push({k:'tag',n:'20 MIN LATE',u,w:640,z:110,c:'#ff5a5a',y:300});C(-4.5,5.4,-8.8,-2.2,2.9,.5,38)}],
// 5: he immediately drives onto the sidewalk
[s0(5)-.1,(t,u)=>{scene();const d=dur(5),x=-1+u*9,z=lerp(0,4.6,ease((u-.3)/.9));carAt(x,z,-.35*sin(PI*cl((u-.3)/.9)),{roll:u>1.0?.05*sin(t*30):0,e:'flat'});rider('wide',{nb:1});
 const hit=d*.75;if(u>hit)cans.forEach((c,i)=>{const q=u-hit;c.position.set(14+i*2.2+q*6,max(0,6*q-12*q*q+.0),6.4+q*3);c.rotation.set(q*6,0,q*5)});C(x-6,5.2,-13,x+4,1.6,2,44,0,u>1?.05:0)}],
// 6: WHAT THE FUCK
[s0(6)-.1,(t,u)=>{scene();carAt(16,4.6,0,{roll:.05*sin(t*30),e:'flat'});rider('yell',{nb:1,la:-2.4+.3*sin(t*12),ra:-2.4+.3*sin(t*12+1)});C(16-.45,3.4,4.6+.95,16-1.9,3.15,4.6+.95,52,0,.04)}],
// 7: "Relax, I've been driving for 30 years."
[s0(7)-.1,(t,u)=>{scene();const tk=talking(t,7);carAt(20,4.6,0,{hy:-1.28,e:tk?'flatT':'smug'});rider('wide',{nb:1});C(20+1.0,3.6,4.6+1.4,20+.3,3.2,4.6-.95,38)}],
// 8: INTO A MAILBOX FOR 30 YEARS
[s0(8)-.1,(t,u)=>{scene();const x=lerp(MX-9,MX+3,cl(u/1.2));carAt(x,4.6,0,{e:'flat'});rider('yell',{nb:1});if(x>MX-3.6){const q=u-(1.2*5.4/12);mbox.position.set(MX+q*5,2.1+7*q-9*q*q,6.2+q*2);mbox.rotation.set(q*7,q*3,q*5);post.rotation.z=-.8;
 mail.forEach((m,i)=>{const a=i*2.4;m.visible=true;m.position.set(MX+q*(2+i%4),2.4+q*(3+(i%3))-3*q*q,6.2+cos(a)*q*2);m.rotation.set(q*9+i,i,q*4)});ov.push({k:'tag',n:'30 YEARS',u:q,w:520,z:120,y:300})}else post.rotation.z=0;C(MX+7,3.8,1.2,MX-1,2.6,5.4,46,0,x>MX-3.6?.06:0)}],
// 9: he asks you to read the GPS
[s0(9)-.1,(t,u)=>{scene();post.rotation.z=-.8;mbox.visible=false;carAt(40,4.6,0,{ra:-3.0,raz:.3,hy:-1.2,e:'flat'});rider('side',{nb:1});car.updateWorldMatrix(true,true);const p=new T.Vector3(-.95,3.45,.25).applyMatrix4(car.matrixWorld);at(phone,p.x,p.y,p.z,0,PI/2-.5,.15*sin(t*3),1.3);C(40+.2,3.8,4.6+1.5,40-1.3,3.6,4.6+.3,46)}],
// 10: NAH BRO YOU'RE THE DRIVER, WHY AM I THE PILOT
[s0(10)-.1,(t,u)=>{scene();post.rotation.z=-.8;mbox.visible=false;const d=dur(10);if(u<d*.62){carAt(46,4.6,0,{roll:.05*sin(t*28),e:'flat'});rider('yell',{nb:1,la:-2.5+.3*sin(t*12),ra:-2.5+.3*sin(t*12+1)});C(46-.45,3.4,4.6+.95,46-1.9,3.15,4.6+.95,50,0,.04)}
 else{const k=u-d*.62;carAt(50+k*10,2.3+2.3*sin(k*5),.4*cos(k*5),{e:'flat'});rider('yell',{nb:1});C(44,4.5,-9,52+k*8,2,2,44)}}],
];
captions({white:[7]});
run(SH,{cta:['Would you get','in this car?'],lightOf:()=>'night'});
