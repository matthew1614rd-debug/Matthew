import {T,box,cyl,sph,G,sign,person,HAIR,face,mat,ease,out,lerp,back,cl,sin,cos,PI,max,min,abs,exp,glasses,S,ST,set,on,now,talking,s0,e0,dur,bl,me,face2,pose,walk,guy,faceOf,at,C,stars,sparkles,dust,room,couch,street,captions,ov,HIDE,run} from './base.js';

// ---- Grandma: white bun, glasses, green cardigan, pink slippers over neon running shoes
const gma=person({skin:'#f1c6a2',top:'#5fa86a',leg:'#6b4f8a',shoe:'#ff9ccf',hair:(h)=>{HAIR.bun('#f2f0f5')(h);glasses(h)}});S.add(gma);
const slip=[gma.ll.children[1],gma.rl.children[1]];const neon=[gma.ll,gma.rl].map(l=>{const b=box(.62,.3,.78,'#5dff4a',0,-1.05,.08,.1);l.add(b);return b});
const band=box(1.3,.18,1.2,'#e8323a',0,.98,0,.06);gma.head.add(band);
const flyS=[box(.6,.28,.75,'#ff9ccf',0,0,0,.1),box(.6,.28,.75,'#ff9ccf',0,0,0,.1)];flyS.forEach(s=>S.add(s));
function granny(x,z,ry,e='smug',o={}){pose(gma,x,0,z,ry,o);faceOf(gma,e,2,o);const off=o.shoes!==undefined?o.shoes:true;slip.forEach(s=>s.visible=!off);neon.forEach(s=>s.visible=off);band.visible=!!o.band}

// ---- sets
const home=room('home');couch(home,2.4,3.9);{const p=sign(1.9,1.3,'#ffe7b8',['HOME','SWEET','HOME'],'#7a3b22',.62);p.position.set(-2.4,5.2,5.03);p.rotation.y=PI;home.add(box(2.15,1.55,.1,'#7a4a2c',-2.4,5.2,5.08,.03),p)}
const st=street('st');const SX=-10,FX=30;
st.add(box(.5,.04,10,'#ffffff',SX,.05,0,0),box(.5,.04,10,'#ffffff',FX,.05,0,0));
function banner(x,txt,bg,fg){const g=G();for(const z of[-5.4,5.4])g.add(cyl(.12,.12,6,'#e8e4dc',x,3,z));const b=sign(10.6,1.4,bg,[txt],fg,.7);b.position.set(x,5.6,0);b.rotation.y=-PI/2;g.add(b);const b2=b.clone();b2.rotation.y=PI/2;g.add(b2);st.add(g)}
banner(SX,'START','#2f6fd8','#ffffff');banner(FX,'FINISH','#ffd23f','#1b1620');
const lines=[];for(let i=0;i<14;i++){const m=new T.Mesh(new T.BoxGeometry(3,.06,.06),new T.MeshBasicMaterial({color:'#ffffff'}));S.add(m);lines.push(m)}HIDE.push(gma,...flyS,...lines);
function speed(x,y,z){lines.forEach((m,i)=>{m.visible=true;const k=((now()*9+i*.37)%1);m.position.set(x-2-k*6,y+((i*37)%10)/10*2.6-1.1,z+((i*53)%10)/10*1.2-.6);m.scale.x=.6+((i*29)%10)/10})}

const SH=[
// 0: grandma challenges you
[0,(t,u)=>{on('home');granny(1.4,2.2,PI+.35,'smug',{ra:-1.5,raz:-.2,shoes:false});guy(-1.4,0,1.4,PI-.45,'daze');C(0,3.7,-5.6+.4*u,0,2.7,1.6,40)}],
// 1: you laugh / she can barely get off the couch
[s0(1)-.1,(t,u)=>{on('home');const d=dur(1);if(u<d*.45){guy(-.6,0,1.2,PI,'happy',{nb:1,by:.05*abs(sin(t*18)),lean:.1*sin(t*9)});C(-.6,3.3,-2.0,-.6,3.1,1.2,30)}
 else{const k=(u-d*.45);const rock=sin(k*7);pose(gma,1.6,.35,3.9,PI,{sit:1,lean:-.25*max(0,rock),la:-.9,ra:-.9,laz:-.3,raz:-.3});faceOf(gma,rock>0?'worry':'worryT',0,{nb:1});slip.forEach(s=>s.visible=true);neon.forEach(s=>s.visible=false);band.visible=false;C(1.2,3.2,-.4,1.6,2.4,3.6,36)}}],
// 2: she takes off her slippers (neon running shoes underneath)
[s0(2)-.1,(t,u)=>{on('st');const k=cl((u-.35)/.7);granny(SX+1,-1.5,PI,'flat',{shoes:u>.4,rl:u>.3&&u<.6?-.8:0,ll:u>.5&&u<.8?-.8:0});
 flyS.forEach((s,i)=>{const q=cl((u-.35-i*.2)/.7);s.visible=true;s.position.set(SX+1+(i?.4:-.4)+q*(i?2:-2),.2+5*q*(1-q)*2,-1.5-q*3);s.rotation.set(q*8,q*5,0)});C(SX+1.3,1.3,-5.2,SX+1,.9,-1.5,34)}],
// 3: BRO.
[s0(3)-.1,(t,u)=>{on('st');guy(SX,0,1.5,PI,'wide',{nb:1});C(SX,3.2,-1.2,SX,3.1,1.5,28)}],
// 4: she starts stretching
[s0(4)-.1,(t,u)=>{on('st');const ph=Math.floor(u/.55)%3;const o=ph==0?{la:-3.0,ra:-3.0,roll:.25*sin(t*4)}:ph==1?{ll:-.9,rl:.5,lean:.25,la:-.6,ra:-.6}:{la:-1.5,ra:-1.5,laz:-.6,raz:-.6,lean:-.2};granny(SX+1,-1.5,PI-.3,'smug',{...o,band:1});C(SX+.5,3.2,-8,SX+1,2.2,-1.5,38)}],
// 5: WHY IS GRANDMA WARMING UP?
[s0(5)-.1,(t,u)=>{on('st');guy(SX,0,1.5,PI,'yell',{nb:1,la:-.6-.3*sin(t*10),ra:-.6-.3*sin(t*10+1)});C(SX,3.25,-1.9+.5*u,SX,3.1,1.5,32,0,.03)}],
// 6: the starting line
[s0(6)-.1,(t,u)=>{on('st');granny(SX-.4,-1.5,PI/2,'smug',{band:1,lean:.15,ll:-.4,rl:.3,la:.5,ra:-.5});guy(SX-.4,0,1.5,PI/2,'daze',{lean:.05});C(SX-6.5+u,4.2,-9.5,SX+.5,2.3,0,42)}],
// 7: "You ready, sweetheart?"
[s0(7)-.1,(t,u)=>{on('st');const tk=talking(t,7);granny(SX-.4,-1.5,PI/2+.7,tk?'flatT':'smug',{band:1,nb:1});C(SX+2.4,3.35,-3.6,SX-.4,3.15,-1.5,30)}],
// 8: you say yeah
[s0(8)-.1,(t,u)=>{on('st');guy(SX-.4,0,1.5,PI/2+.7,'daze',{hx:.15*sin(t*7)});C(SX+2.4,3.3,-.4,SX-.4,3.1,1.5,30)}],
// 9: she counts to three... and disappears
[s0(9)-.1,(t,u)=>{on('st');const d=dur(9),g=d*.62;if(u<g){granny(SX-.4,-1.5,PI/2,'angry',{band:1,lean:.35,ll:-.6,rl:.6,la:.9,ra:-.9,by:-.25});ov.push({k:'tag',n:String(min(3,1+Math.floor(u/(g/3)))),u:(u%(g/3)),w:260,z:150})}else{dust(SX-.4,-1.5,u-g,18,1.1)}
 guy(SX-.4,0,1.5,PI/2,u<g?'daze':'wide',{nb:u>=g});C(SX-4,3.8,-8.5,SX,2.3,0,40,0,u>g?.08*exp(-(u-g)*5):0)}],
// 10: you turn around and she's already at the finish line
[s0(10)-.1,(t,u)=>{on('st');const z=ease(u/1.2);guy(SX-.4,0,1.5,PI/2,'wide',{nb:1});granny(FX+.8,-.5,-PI/2,'smug',{band:1,la:-2.9+.3*sin(t*8),ra:.2});C(SX-4.5,3.6,2.2,lerp(SX+6,FX,z),lerp(3.2,2.6,z),lerp(1.5,-.5,z),lerp(44,9,z))}],
// 11: 78 years old and running like she owes the IRS money
[s0(11)-.1,(t,u)=>{on('st');const d=dur(11),x=SX+(FX-SX)*cl(u/d);granny(x,-1.5,PI/2,'angry',{band:1,lean:.35,nb:1});walk(gma,t*32,1.15);gma.b.position.y=abs(sin(t*32))*.25;speed(x,2.2,-1.5);dust(x-1.5,-1.5,(u*2)%1,6,.5);
 if(u>.3)ov.push({k:'tag',n:'AGE: 78',u:u-.3,w:520,z:120,y:300});C(x-.5,3.2,-8,x+1.2,2.4,-1.5,38)}],
// 12: then she looks at you
[s0(12)-.1,(t,u)=>{on('st');granny(FX+.8,-.5,-PI/2,'smug',{band:1,hy:-.9*ease(u/.8)});C(FX-3.5,3.4,-3.8,FX+.8,3.0,-.5,32)}],
// 13: "Maybe next time, sweetheart."
[s0(13)-.1,(t,u)=>{on('st');const tk=talking(t,13);granny(FX+.8,-.5,-PI/2-.8,tk?'flatT':'smug',{band:1,nb:1,ra:tk?-.4:0});sparkles(FX+.8,3.4,-.5,u,10,1.1);C(FX-1.9,3.35,-2.6,FX+.8,3.15,-.5,28)}],
// 14: BRO I JUST GOT SONNED BY MY GRANDMA
[s0(14)-.1,(t,u)=>{on('st');guy(SX-.4,0,1.5,PI,'yell',{nb:1,by:-1.05,ll:1.5,rl:1.5,la:-2.6+.3*sin(t*9),ra:-2.6+.3*sin(t*9+1)});C(SX-.4,2.2,-1.6+.5*cl(u/1.5),SX-.4,2.1,1.5,32,0,.03)}],
];
captions({white:[7,13]});
run(SH,{cta:['Could you beat','this grandma?'],lightOf:()=>ST.home.visible?'in':'day'});
