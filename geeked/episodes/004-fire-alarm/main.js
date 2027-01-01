import {T,box,cyl,sph,G,sign,person,HAIR,face,mat,ease,out,lerp,back,cl,sin,cos,PI,max,min,abs,exp,glasses,house,tree,cloud,S,ST,set,on,now,talking,s0,e0,dur,bl,me,face2,pose,walk,guy,faceOf,at,C,stars,sparkles,dust,captions,ov,HIDE,run} from './base.js';

// ---- lecture hall: tiered rows face -z (toward the professor and the camera side)
const hall=set('hall');{const WL='#e9e2d4';hall.add(box(16,.2,26,'#8a6a50',0,-.1,1,0),box(16,14,.3,WL,0,7,12,0),box(.3,14,26,'#ddd4c2',-8,7,1,0),box(.3,14,26,'#ddd4c2',8,7,1,0),box(16,.3,26,'#f4f0e8',0,12,1,0));
 for(let r=0;r<4;r++){const y=r*.8,z=r*2.6;hall.add(box(16,y+.01,2.6,'#9a7658',0,y/2,z+.4,0),box(14,.15,1.0,'#c8a27a',0,y+1.95,z-.75,.04),box(14,1.9,.15,'#b38c66',0,y+.95,z-1.2,.02))}
 const wb=box(9,3.6,.15,'#fbfbf7',0,4.6,-7.9,.03);hall.add(box(16,14,.3,WL,0,7,-8.1,0),wb);const w=sign(8.4,1.2,'#fbfbf7',['CHEM 101: MIDTERM REVIEW'],'#2f4fae',.6);w.position.set(0,5.4,-7.8);hall.add(w);
 const ex=sign(1.6,.6,'#1a9a4a',['EXIT'],'#ffffff',.7,{emissive:'#0d6a30',emissiveIntensity:.6});ex.position.set(7.8,6.2,-3);ex.rotation.y=-PI/2;hall.add(ex,box(.2,5.2,2.6,'#7a8aa0',7.9,2.6,-3,.03));
 hall.add(box(1.6,.3,1.6,'#8a6a50',-3.5,1.2,-5,.05),box(1.6,1.2,1.0,'#6e5440',-3.5,.6,-5,.05))}
const det=G(cyl(.4,.45,.18,'#ffffff',0,0,0),sph(.07,new T.MeshBasicMaterial({color:'#ff2a2a'}),0,-.1,.25));det.position.set(0,11.8,2.5);hall.add(det);
const strobe=box(.7,.5,.3,mat('#ff3a3a',{emissive:'#ff0000',emissiveIntensity:1.5}),-7.8,7.5,0,.08);hall.add(strobe);
const red=new T.PointLight('#ff2a2a',0,40,1.2);red.position.set(-5,8,1);S.add(red);
const micro=G(box(1.6,1.0,1.1,'#d9d9dc',0,0,0,.08),box(.9,.7,.05,'#3a3a44',-.25,0,.56,.02));{const d=sign(.42,.22,'#0a0a0a',['BEEP'],'#5dff7a',.7,{emissive:'#2a9a3a',emissiveIntensity:.8});d.position.set(.52,.18,.57);micro.add(d)}micro.position.set(-3.5,1.85,-5);hall.add(micro);
// students, your friend, the professor
const cols=[['#2bb3a3','#f1c6a2'],['#ff5fa2','#5e3b27'],['#ffd23f','#c68a5e'],['#5fa8ff','#f1c6a2'],['#9d6bff','#8d5a3b'],['#ff8a3d','#f1c6a2'],['#4fb348','#5e3b27']];
const hairs=[HAIR.spiky('#e0b14a'),HAIR.long('#2b1a10'),HAIR.cap('#1b1620','#ff5a5a'),HAIR.bun('#6a3a1a'),HAIR.spiky('#1b1620'),HAIR.long('#e0b14a'),HAIR.cap('#2f6fd8','#ffffff')];
const kids=cols.map((c,i)=>{const p=person({skin:c[1],top:c[0],leg:'#34405e',hair:hairs[i]});S.add(p);return p});
const seatsAt=[[-4.5,1],[-2.5,2],[2.6,1],[4.6,2],[-5.5,3],[3.5,3],[-2.4,0]];
const fr=person({skin:'#5e3b27',top:'#2bb3a3',leg:'#34405e',hair:HAIR.spiky('#1b1620')});S.add(fr);
const prof=person({skin:'#f1c6a2',top:'#6d7a52',leg:'#3a3f4e',hair:(h,b)=>{HAIR.spiky('#c8c8c8')(h,b);glasses(h);b.add(box(.2,.75,.04,'#b3242c',0,1.85,.4,.02))}});S.add(prof);
const pack=box(1.0,1.1,.45,'#2f6fd8',0,1.8,.62,.15);me.b.add(pack);const socks=[me.ll,me.rl].map(l=>{const s=box(.6,.32,.7,'#ff9ccf',0,-1.05,.05,.1);l.add(s);return s});
HIDE.push(...kids,fr,prof);
// campus outside
const out2=set('campus');{out2.add(box(900,.2,900,'#6fce5e',0,-.15,0,0),box(6,.05,40,'#d9d3c6',0,-.02,0,0));const b=house(26,11,'#c9b8a0','#8a6a50');b.position.set(0,0,12);b.rotation.y=PI;out2.add(b);const s=sign(8,1.2,'#8a2a2a',['LECTURE HALL'],'#ffffff',.6);s.position.set(0,9.2,9.9);s.rotation.y=PI;out2.add(s);
 for(let i=-4;i<5;i++)if(i)out2.add(tree(i*8,4,.9));for(let i=-5;i<6;i++)out2.add(cloud(i*14,24,60,2))}
function row(r){return{y:r*.8+.1,z:r*2.6}}
function classroom(t,run=0){on('hall');const a=Math.floor(t*4)%2;strobe.material.emissiveIntensity=a?2.2:.2;red.intensity=a?14:0;micro.visible=true;
 kids.forEach((p,i)=>{const[x,r]=seatsAt[i],q=row(r);if(run>0){const k=cl(run*(.8+.1*(i%3))-i*.05);const px=lerp(x,8.5,k),pz=lerp(q.z,-3,cl(k*1.3));pose(p,px,k>.1?max(0,q.y-k*q.y):q.y,pz,k>.05?PI/2:PI,{});walk(p,now()*14+i,.8);faceOf(p,'shock',i,{nb:1});p.visible=k<.98}
  else{pose(p,x,q.y,q.z,PI,{sit:1});faceOf(p,'shock',i)}})}
function me2(e,o={}){const q=row(1);guy(0,q.y,q.z,PI,e,{sit:1,...o});pack.visible=!!o.pack;socks.forEach(s=>s.visible=!!o.socks)}

const SH=[
// 0: the fire alarm goes off
[0,(t,u)=>{classroom(t);me2('daze');pose(fr,1.6,row(1).y,row(1).z,PI,{sit:1});faceOf(fr,'shock',0,{nb:1});C(1.5,5.2,-5.5+.5*u,0,2.6,2.5,44,0,.02)}],
// 1: completely still
[s0(1)-.1,(t,u)=>{classroom(t,u*.25);me2('daze',{nb:1});pose(fr,1.6,row(1).y,row(1).z,PI,{sit:1});faceOf(fr,'shock',0,{nb:1});C(0,row(1).y+3.2,row(1).z-2.3,0,row(1).y+3.0,row(1).z,30)}],
// 2: everyone runs out, you stare at the ceiling like it's giving you instructions
[s0(2)-.1,(t,u)=>{const d=dur(2);classroom(t,.25+u*.35);if(u<d*.55){me2('side2',{hx:-.6,nb:1});pose(fr,1.6,row(1).y,row(1).z,PI,{sit:1});faceOf(fr,'shock',0,{nb:1});C(3.5,4.8,-4.8,0,3.0,2.5,42)}
 else{det.children[1].material.color.set(Math.floor(t*5)%2?'#ff2a2a':'#5a0a0a');sparkles(0,11.5,2.5,u,8,.8);ov.push({k:'tag',n:'???',u:u-d*.55,w:300,z:140,y:520});C(0,9.6,1.6,0,11.8,2.5,30)}}],
// 3: your friend grabs your arm
[s0(3)-.1,(t,u)=>{classroom(t,1);me2('daze',{la:-.9,laz:.9});pose(fr,1.3,row(1).y,row(1).z-.3,PI+.6,{ra:-1.4,raz:-.6,la:-.4,lean:.2*sin(t*12)});faceOf(fr,'worry',0,{nb:1});C(.6,row(1).y+3.5,row(1).z-3.6,.6,row(1).y+2.6,row(1).z,36)}],
// 4: BRO WE GOTTA GO
[s0(4)-.1,(t,u)=>{classroom(t,1);pose(fr,1.3,row(1).y,row(1).z-.3,PI+.3,{ra:-1.4,la:-2.5+.4*sin(t*14)});faceOf(fr,'yell',0,{nb:1});C(1.0,row(1).y+3.2,row(1).z-2.5,1.3,row(1).y+3.05,row(1).z-.3,30,0,.03)}],
// 5: stand up, backpack on backwards, walk straight into a wall
[s0(5)-.1,(t,u)=>{classroom(t,1);const d=dur(5),q=row(1);if(u<d*.42){guy(0,q.y,q.z,PI,'daze',{});pack.visible=u>d*.18;socks.forEach(s=>s.visible=false);C(0,q.y+3.4,q.z-3.2,0,q.y+2.4,q.z,36)}
 else{const k=cl((u-d*.42)/(d*.36)),x=lerp(0,-7.2,k),hit=k>=1;guy(x,q.y,q.z,-PI/2,hit?'wide':'daze',{nb:hit,lean:hit?-.25:0});if(!hit)walk(me,t*10,.5);pack.visible=true;socks.forEach(s=>s.visible=false);if(hit)stars(x,q.y+4.1,q.z,6,.8);C(x+.8,q.y+4.6,q.z-3.4,x-.8,q.y+2.7,q.z,42,0,hit?.08*exp(-(u-d*.78)*6):0)}}],
// 6: then the professor starts yelling
[s0(6)-.1,(t,u)=>{classroom(t,1);pose(prof,0,0,-5.5,.2,{la:-2.6+.4*sin(t*10),ra:-2.6+.4*sin(t*10+2)});faceOf(prof,'angry',0,{nb:1});C(1,4.2,-.5,0,3.0,-5.5,38)}],
// 7: EVERYBODY STAY CALM!
[s0(7)-.1,(t,u)=>{classroom(t,1);pose(prof,0,0,-5.5,.1,{la:-2.7+.4*sin(t*12),ra:-2.7+.4*sin(t*12+2)});faceOf(prof,'yell',0,{nb:1});C(.2,3.3,-3.2,0,3.15,-5.5,30,0,.04)}],
// 8: THE BUILDING IS BEEPING LIKE A MICROWAVE
[s0(8)-.1,(t,u)=>{classroom(t,1);const d=dur(8);if(u<d*.5){guy(-6.8,row(1).y,row(1).z,PI,'yell',{nb:1,pack:1,la:-2.5,ra:-2.5});pack.visible=true;socks.forEach(s=>s.visible=false);C(-6.8,row(1).y+3.3,row(1).z-2.4,-6.8,row(1).y+3.1,row(1).z,32,0,.03)}
 else{micro.children[2].visible=Math.floor(t*4)%2==0;C(-2.0,3.1,-1.4,-3.5,1.9,-5,34,0,.02)}}],
// 9: you finally make it outside
[s0(9)-.1,(t,u)=>{on('campus');red.intensity=0;const k=ease(u/1.6);guy(0,0,lerp(8,1,k),PI,'daze',{});walk(me,t*9,.5);pack.visible=true;socks.forEach(s=>s.visible=true);me.shoes.forEach(s=>s.visible=false);
 kids.forEach((p,i)=>{const sd=i%2?1:-1;pose(p,sd*(3.5+1.6*(i%3)),0,1+1.5*(i%4),PI+sd*.5,{});faceOf(p,'flat',i)});C(0,4,-10,0,2.6,2,42)}],
// 10: YOU FORGOT YOUR SHOES
[s0(10)-.1,(t,u)=>{on('campus');red.intensity=0;const d=dur(10);guy(0,0,1,PI,u<d*.45?'down':'yell',{nb:1});pack.visible=true;socks.forEach(s=>s.visible=true);me.shoes.forEach(s=>s.visible=false);kids.forEach((p,i)=>{const sd=i%2?1:-1;pose(p,sd*(3.5+1.6*(i%3)),0,1+1.5*(i%4),PI+sd*.5,{});faceOf(p,'happy',i)});
 if(u<d*.45)C(.4,1.4,-1.6,0,.5,1,32);else C(0,3.3,-1.4,0,3.1,1,30,0,.03)}],
];
captions({white:[4,7]});
run(SH,{cta:['What would you','forget first?'],lightOf:()=>ST.campus.visible?'day':'in'});
