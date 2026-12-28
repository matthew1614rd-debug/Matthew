import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export const {sin,cos,PI,max,min,abs,exp}=Math;
export const cl=(x,a=0,b=1)=>max(a,min(b,x)), ease=x=>{x=cl(x);return x*x*(3-2*x)}, out=x=>1-(1-cl(x))**3, lerp=(a,b,t)=>a+(b-a)*t, back=x=>{x=cl(x);return 1+2.7*(x-1)**3+1.7*(x-1)**2};
const mc={}; export const mat=(c,o={})=>{const k=c+JSON.stringify(o);return mc[k]??=new T.MeshStandardMaterial({color:c,roughness:.75,metalness:0,...o})};
export function box(w,h,d,c,x=0,y=0,z=0,r=.06){const m=new T.Mesh(r?new RoundedBoxGeometry(w,h,d,3,min(r,w/2.01,h/2.01,d/2.01)):new T.BoxGeometry(w,h,d),typeof c==='object'?c:mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m}
export function cyl(a,b,h,c,x=0,y=0,z=0,o={}){const m=new T.Mesh(new T.CylinderGeometry(a,b,h,28),mat(c,o));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m}
export function sph(r,c,x=0,y=0,z=0,o={}){const m=new T.Mesh(new T.SphereGeometry(r,28,20),mat(c,o));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m}
export const G=(...k)=>{const g=new T.Group();k.length&&g.add(...k);return g};
export function sign(w,h,bg,lines,fg='#fff',sz=.5,o={}){const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w);const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,c.width,c.height);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';const n=lines.length;lines.forEach((l,i)=>{let s=c.height*sz/n*1.5;x.font=`${s}px Lilita One`;const m=x.measureText(l).width;if(m>930){s*=930/m;x.font=`${s}px Lilita One`}x.fillText(l,512,c.height*(i+.5)/n*.92+c.height*.05)});const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,roughness:.8,...o}));m.receiveShadow=true;return m}
// faces
const fc={};
export function face(e,b){const k=e+b;if(fc[k])return fc[k];const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.lineCap='round';x.lineJoin='round';const I='#1b1620';
 const eye=(cx,cy,rx,ry)=>{x.fillStyle=I;x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(cx+rx*.3,cy-ry*.4,rx*.36,rx*.36,0,0,7);x.fill()};
 const ln=(w,...p)=>{x.strokeStyle=I;x.lineWidth=w;x.beginPath();x.moveTo(p[0],p[1]);if(p.length==4)x.lineTo(p[2],p[3]);else x.quadraticCurveTo(p[2],p[3],p[4],p[5]);x.stroke()};
 const mouth=(cx,cy,rx,ry)=>{x.save();x.fillStyle='#5d1420';x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.fill();x.clip();x.fillStyle='#e0606c';x.beginPath();x.ellipse(cx,cy+ry*.75,rx*.75,ry*.5,0,0,7);x.fill();x.fillStyle='#fff';x.fillRect(cx-rx,cy-ry*1.1,2*rx,ry*.42);x.restore()};
 const L=160,R=352,Y=235;
 if(b){ln(15,L-38,Y,L+38,Y);ln(15,R-38,Y,R+38,Y)}
 else if(e=='shock'||e=='yell'){for(const q of[L,R]){x.fillStyle='#fff';x.strokeStyle=I;x.lineWidth=13;x.beginPath();x.arc(q,Y-10,60,0,7);x.fill();x.stroke();x.fillStyle=I;x.beginPath();x.arc(q,Y-10,20,0,7);x.fill()}}
 else if(e=='happy'){ln(17,L-42,Y+14,L,Y-52,L+42,Y+14);ln(17,R-42,Y+14,R,Y-52,R+42,Y+14)}
 else{eye(L,Y,27,40);eye(R,Y,27,40);if(e=='smug'||e=='flat'||e=='flatT'){x.clearRect(L-60,Y-60,120,42);x.clearRect(R-60,Y-60,120,42);ln(13,L-38,Y-16,L+38,Y-16);ln(13,R-38,Y-16,R+38,Y-16)}}
 if(e=='angry'||e=='angryT'){ln(22,L-50,140,L+48,176);ln(22,R+50,140,R-48,176)}
 else if(e=='worry'||e=='worryT'){ln(18,L-46,172,L+42,140);ln(18,R+46,172,R-42,140)}
 else if(e=='smug'){ln(18,L-46,150,L+46,160);ln(18,R-46,150,R,112,R+46,128)}
 else if(e=='shock'||e=='yell'){ln(18,L-42,118,L,92,L+42,112);ln(18,R-42,112,R,92,R+42,118)}
 else {ln(18,L-44,152,L+44,152);ln(18,R-44,152,R+44,152)}
 const M=256;
 if(e=='yell')mouth(M,390,78,82);else if(e=='shock')mouth(M,380,40,50);else if(e.endsWith('T'))mouth(M,370,52,32);
 else if(e=='happy')mouth(M,355,70,48);else if(e=='smug')ln(16,M-52,366,M+20,392,M+66,340);else if(e=='angry')ln(16,M-54,384,M,346,M+54,384);
 else if(e=='worry'){x.strokeStyle=I;x.lineWidth=15;x.beginPath();x.moveTo(M-60,372);for(let i=1;i<=6;i++)x.lineTo(M-60+i*20,372+(i%2?-13:9));x.stroke()}
 else ln(16,M-44,368,M+44,368);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return fc[k]=new T.MeshStandardMaterial({map:t,transparent:true,roughness:.8,polygonOffset:true,polygonOffsetFactor:-2})}
// character: feet at y=0, faces +z
export function person(o){const g=G(),s=o.skin,b=G();g.add(b);
 const torso=box(1.36,1.3,.76,o.top,0,1.75,0,.13);b.add(torso);
 const mk=(x,y,c,c2,w,h)=>{const p=G();p.position.set(x,y,0);p.add(box(w,h,w+.06,c,0,-h/2+.1,0,.1));p.add(box(w*(c2===s?.92:1.08),.3,(w+.06)*(c2===s?.92:1.25),c2,0,-h+.03,c2===s?0:.05,.1));b.add(p);return p};
 const la=mk(-.93,2.28,o.sleeve||o.top,s,.46,1.16),ra=mk(.93,2.28,o.sleeve||o.top,s,.46,1.16),ll=mk(-.35,1.12,o.leg,o.shoe||'#24202c',.56,1.08),rl=mk(.35,1.12,o.leg,o.shoe||'#24202c',.56,1.08);
 const head=G();head.position.set(0,2.42,0);head.add(box(1.22,1.12,1.1,s,0,.6,0,.2));const f=new T.Mesh(new T.PlaneGeometry(1.06,1.06),face('flat',0));f.position.set(0,.57,.556);head.add(f);b.add(head);
 if(o.zip){b.add(box(.07,1.2,.02,o.zip,0,1.75,.385,0));for(const y of[1.4,1.75,2.1])for(const x of[-.33,.33])b.add(box(.54,.05,.02,o.zip2,x,y,.385,0))}
 if(o.logo){const l=sign(.8,.4,o.top,[o.logo],o.lc||'#fff',.6);l.position.set(0,1.85,.385);b.add(l)}
 (o.hair||(()=>{}))(head,b);
 Object.assign(g,{b,torso,la,ra,ll,rl,head,f,o,hand:()=>ra});return g}
export function horn(sz=1,bulb='#d8342c'){const g=G();const u=sph(.26,bulb,0,0,-.42);g.add(u);const br={metalness:.55,roughness:.28,emissive:'#5a3a00',emissiveIntensity:.35};
 const m=(a,b,h,z)=>{const c=cyl(a,b,h,'#f2b83a',0,0,z,br);c.rotation.x=PI/2;g.add(c)};m(.07,.07,.34,-.1);m(.32,.08,.5,.3);const r=new T.Mesh(new T.TorusGeometry(.32,.045,12,32),mat('#ffd76a',br));r.position.z=.55;g.add(r);const d=new T.Mesh(new T.CircleGeometry(.29,28),mat('#3a2408'));d.position.z=.54;g.add(d);g.scale.setScalar(sz);g.u=u;return g}
export function hold(p,h,arm='ra'){p[arm].add(h);h.position.set(0,-1.02,.36);h.rotation.set(PI/2,0,0);p.horn=h}
export const HAIR={
 beanie:(h)=>{h.add(box(1.32,.42,1.2,'#1fa58f',0,1.14,0,.16),box(1.36,.18,1.25,'#167d6d',0,1.0,0,.08),sph(.17,'#ffffff',0,1.45,0));h.add(box(1.28,.3,.3,'#e8792b',0,.74,-.45,.08),box(.12,.34,.7,'#e8792b',-.62,.7,-.1,.05),box(.12,.34,.7,'#e8792b',.62,.7,-.1,.05))},
 bun:(c)=>(h)=>{h.add(box(1.32,.36,1.2,c,0,1.08,-.02,.15),box(1.32,.95,.36,c,0,.66,-.46,.12),sph(.32,c,0,1.42,-.25),box(.13,.6,.8,c,-.62,.78,-.1,.05),box(.13,.6,.8,c,.62,.78,-.1,.05))},
 long:(c)=>(h)=>{h.add(box(1.34,.34,1.22,c,0,1.1,0,.15),box(1.36,1.5,.34,c,0,.36,-.48,.12),box(.16,1.2,.75,c,-.64,.5,-.15,.07),box(.16,1.2,.75,c,.64,.5,-.15,.07),box(.7,.2,.15,c,-.25,.98,.56,.06))},
 spiky:(c)=>(h)=>{h.add(box(1.3,.3,1.2,c,0,1.1,0,.12));[[-.4,.2],[0,.3],[.42,.15],[-.2,-.3],[.25,-.3]].forEach(([x,z],i)=>{const b=box(.38,.42,.38,c,x,1.32,z,.08);b.rotation.set(.2*i,.5*i,.25*(i-2));h.add(b)})},
 cap:(c,c2)=>(h)=>{h.add(box(1.32,.4,1.2,c,0,1.1,0,.17),box(1.1,.09,.6,c2,0,.96,.78,.04))},
 bald:()=>{} };
export const glasses=(h)=>{for(const x of[-.24,.24]){const t=new T.Mesh(new T.TorusGeometry(.2,.035,8,24),mat('#2b2333'));t.position.set(x,.62,.6);h.add(t)}h.add(box(.1,.04,.04,'#2b2333',0,.62,.6,0))};
export function goose(){const g=G(),b=G();g.add(b);const body=sph(.62,'#fbfaf5',0,.98,0);body.scale.set(.85,.8,1.25);b.add(body);const tail=box(.4,.16,.5,'#fbfaf5',0,1.2,-.85,.07);tail.rotation.x=.5;b.add(tail);
 for(const s of[-1,1]){const w=box(.12,.5,.95,'#e8e5da',s*.54,1.02,-.08,.06);w.rotation.z=s*.12;b.add(w);g[s<0?'wl':'wr']=w;const L=G();L.position.set(s*.25,.55,0);L.add(cyl(.055,.055,.5,'#ee8a24',0,-.25,0),box(.34,.07,.46,'#ee8a24',0,-.5,.1,.03));g.add(L);g[s<0?'ll':'rl']=L}
 const n=G();n.position.set(0,1.2,.5);const nk=cyl(.17,.24,1.15,'#fbfaf5',0,.5,.05);n.add(nk);const h=G();h.position.set(0,1.15,.1);h.add(box(.5,.46,.58,'#fbfaf5',0,0,0,.18));const bk=box(.28,.1,.46,'#ee8a24',0,-.02,.45,.04),bl=box(.24,.07,.38,'#c96b12',0,-.1,.41,.03);h.add(bk,bl);
 for(const s of[-1,1]){h.add(sph(.075,'#15121a',s*.24,.08,.12));const br=box(.05,.05,.24,'#15121a',s*.255,.2,.13,.02);br.rotation.x=.45;h.add(br);h.add(sph(.022,'#ffffff',s*.31,.11,.15))}
 h.add(cyl(.42,.42,.05,'#221d2e',0,.25,0),cyl(.27,.27,.45,'#221d2e',0,.48,0),cyl(.28,.28,.1,'#c8323a',0,.32,0));n.add(h);b.add(n);
 const s=new T.Mesh(new T.TorusGeometry(.6,.075,8,40),mat('#c8323a'));s.position.set(0,1.02,.12);s.rotation.set(.1,.0,.7);s.scale.set(.95,.95,1);s.rotation.y=PI/2.6;b.add(s);
 const md=cyl(.16,.16,.05,'#f2b83a',0,1.12,.82,{metalness:.5,roughness:.3});md.rotation.x=PI/2-.3;b.add(md);Object.assign(g,{b,neck:n,h,bl});return g}
export const glass=new T.MeshStandardMaterial({color:'#7cc6ee',roughness:.2,emissive:'#2a6f9a',emissiveIntensity:.25});
export function house(w,h,c,c2,seed=1){const g=G(box(w,h,4,c,0,h/2,0,.05),box(w+.5,.35,4.5,c2,0,h+.15,0,.06));const N=Math.floor(w/1.9);for(let r=0;r<Math.floor(h/2.4);r++)for(let i=0;i<N;i++){if(r==0&&i==Math.floor(N/2))continue;const x=(i-(N-1)/2)*1.8,y=1.6+r*2.3;g.add(box(1.15,1.25,.14,'#fff7ea',x,y,2.02,.04),box(.95,1.05,.1,glass,x,y,2.07,.02))}
 const dx=(Math.floor(N/2)-(N-1)/2)*1.8;g.add(box(1.25,2.3,.14,'#fff7ea',dx,1.15,2.02,.04),box(1.05,2.1,.12,c2,dx,1.05,2.08,.03),sph(.07,'#f2b83a',dx+.38,1.05,2.18));return g}
export function tree(x,z,s=1){const g=G(cyl(.2,.26,1.6,'#8a5a34',0,.8,0),box(1.9,1.5,1.9,'#4fb348',0,2.2,0,.3),box(1.3,1.1,1.3,'#66c95b',.1,3.2,.1,.25));g.position.set(x,0,z);g.scale.setScalar(s);return g}
export function cloud(x,y,z,s=1){const m=mat('#ffffff',{emissive:'#cfe4ff',emissiveIntensity:.35});const g=G();[[0,0,1.6,1],[1.3,-.15,1.2,.8],[-1.3,-.2,1.3,.7]].forEach(a=>{const b=box(a[2],a[3],1,m,a[0],a[1],0,.3);b.castShadow=false;g.add(b)});g.position.set(x,y,z);g.scale.setScalar(s);return g}
