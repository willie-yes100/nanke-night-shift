// © 2026 Yes100 AI Visual Lab — 廠房門面與大廳
import * as THREE from 'three';
import {lit,Q,ROOM} from './gfx.js';
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const RED='#d8232a',FT='"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif';
// 晶圓標誌：白色圓片、格線、黑色晶粒，下面一條紅線
export function wafer(x,cx,cy,r,bar=true){x.save();x.beginPath();x.arc(cx,cy,r,0,7);x.fillStyle='#f4f5f3';x.fill();x.clip();const n=13,s=2*r/n;x.fillStyle='#14181b';
 for(const[i,j]of[[4,0],[8,1],[2,2],[6,2],[10,3],[1,4],[3,5],[11,5],[0,7],[9,7],[12,8],[2,9],[5,9],[7,10],[10,10],[3,11],[8,12],[5,12]])x.fillRect(cx-r+i*s,cy-r+j*s,s,s);
 x.strokeStyle='#8d979c';x.lineWidth=Math.max(1,r*.018);for(let i=1;i<n;i++){const q=-r+i*s;x.beginPath();x.moveTo(cx+q,cy-r);x.lineTo(cx+q,cy+r);x.moveTo(cx-r,cy+q);x.lineTo(cx+r,cy+q);x.stroke()}x.restore();
 if(bar){x.fillStyle=RED;x.fillRect(cx-r*1.12,cy+r*1.12,r*2.24,r*.17)}}
const can=(w,h,f)=>{const c=cv(w,h);f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
const tx=(x,s,X,Y,z,c,al='center',w=900)=>{x.font=`${w} ${z}px ${FT}`;x.textAlign=al;x.textBaseline='middle';x.fillStyle=c;x.fillText(s,X,Y)};
let R=11;const rn=()=>(R=(R*16807)%2147483647)/2147483647;
const HW=16.5;
// 平面圖：1 公尺 = K 像素；同時畫發光圖
function paint(no,h){const K=Q.low?26:44,W=HW*2*K|0,H=(h-3.3)*K|0;R=no*77+5;const c=cv(W,H),e=cv(W>>1,H>>1),x=c.getContext('2d'),g=e.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,W,H);g.scale(.5,.5);
 const r=(u0,u1,y0,y1,f)=>{x.fillStyle=f;x.fillRect((u0+HW)*K,(h-y1)*K,(u1-u0)*K,(y1-y0)*K)},gl=(u0,u1,y0,y1,f)=>{g.fillStyle=f;g.fillRect((u0+HW)*K,(h-y1)*K,(u1-u0)*K,(y1-y0)*K)};
 const pane=(u0,u1,y0,y1,p=.3)=>{const q=x.createLinearGradient(0,(h-y1)*K,0,(h-y0)*K);q.addColorStop(0,'#6fa3b4');q.addColorStop(1,'#2c4f5d');r(u0,u1,y0,y1,q);if(rn()<p){const w=rn()<.55?'#ffd9a0':'#d6ecff';gl(u0,u1,y0,y1,w);g.fillStyle='rgba(0,0,0,.35)';g.fillRect((u0+HW)*K,(h-y0)*K-(y1-y0)*K*.35,(u1-u0)*K,(y1-y0)*K*.35);if(rn()<.3){const X=(u0+rn()*(u1-u0)+HW)*K,Y=(h-y0)*K;g.fillStyle='#000';g.beginPath();g.ellipse(X,Y-K*1.35,K*.16,K*.2,0,0,7);g.fill();g.fillRect(X-K*.27,Y-K*1.15,K*.54,K*1.2)}}};
 const seams=(u0,u1,y0,y1,a,b,f)=>{for(let u=u0;u<=u1+.01;u+=a)r(u-.03,u+.03,y0,y1,f);for(let y=y0;y<=y1+.01;y+=b)r(u0,u1,y-.03,y+.03,f)};
 if(no==14){r(-HW,HW,0,h,'#b9bfc1');for(let y=3.3;y<h-1;y+=4){for(let u=-10;u<11;u+=1.5)pane(u,u+1.5,y+.9,Math.min(y+4,h-.6),.34);r(-10,11,y,y+.9,'#d9dfe0');r(-10,11,y+.86,y+.98,'#f4f6f6');r(-10,11,y+2.3,y+2.38,'#dfe6e8')}for(let u=-10;u<=11;u+=1.5)r(u-.05,u+.05,3.3,h,'#cfd8da');
  r(11,HW,0,h,'#eceeed');seams(11,HW,3.3,h,2.75,1.6,'#b9bdbd');for(let y=5;y<h-7;y+=4)pane(14,15.4,y,y+2.6,.5);r(-HW,-10,0,h,'#565d62');for(let y=3.4;y<h-7.5;y+=1.9)pane(-14.6,-11.2,y,y+1.75,.8)}
 else if(no==18){r(-HW,HW,0,h,'#a4a9ab');seams(-HW,HW,3.3,h,5.5,(h-3.3)/4,'#7b8082');for(let y=3.3;y<h;y+=.75)r(-HW,HW,y,y+.03,'rgba(60,66,70,.35)');for(const[u,y,n]of[[-13.6,h*.55,5],[-5.4,3.4,6],[-16.2,3.4,2]])for(let i=0;i<n;i++)r(u+i*1.5,u+i*1.5+.75,y,y===3.4?h*.42:h,i%3==1?'#50575b':'#687074');for(let y=3.8;y<h-5;y+=2.2)pane(14.3,15.6,y,y+2.05,.75)}
 else{r(-HW,HW,0,h,'#6d757a');for(let y=3.3;y<h;y+=.95)r(-10,10,y,y+.05,'#4c5357');for(let u=-10;u<=10;u+=3.3)r(u-.03,u+.03,3.3,h,'#4c5357');const cy=Math.min(16.2,h-9.5),cr=6.4;x.save();g.save();for(const q of[x,g]){q.beginPath();q.arc(HW*K,(h-cy)*K,cr*K,0,7);q.clip()}for(let y=cy-cr;y<cy+cr;y+=1.6)for(let u=-6.4;u<6.4;u+=1.6)pane(u,u+1.6,y,y+1.6,.42);seams(-6.4,6.4,cy-cr,cy+cr,1.6,1.6,'#25424e');x.restore();g.restore();x.strokeStyle='#c4cacc';x.lineWidth=K*.3;x.beginPath();x.arc(HW*K,(h-cy)*K,cr*K,0,7);x.stroke();
  r(-10,10,7.2,8.1,RED);gl(-10,10,7.2,8.1,'#5a0a0c');for(let u=-9.6;u<9.6;u+=1.6)pane(u,u+1.5,3.6,6.8,.6);for(const s of[-1,1]){const a=s<0?-HW:10,b=s<0?-10:HW;r(a,b,0,h,'#eef0ef');seams(a,b,3.3,h,3.25,.95,'#b6bbbc');for(let y=5;y<h-2.5;y+=4.2)for(let u=a+.9;u<b-1.4;u+=1.3)pane(u,u+1.25,y,y+2.1,.4)}}
 for(let i=0;i<90;i++){x.fillStyle=`rgba(30,30,26,${rn()*.10})`;x.fillRect(rn()*W,rn()*H*.4,2+rn()*5,H*(.1+rn()*.5))}
 const t=new THREE.CanvasTexture(c),t2=new THREE.CanvasTexture(e);for(const q of[t,t2]){q.colorSpace=THREE.SRGBColorSpace;q.anisotropy=8}return[t,t2]}
const TX={},ex=(k=.10,f=.20)=>({lh:'10.',wall:'.7',u:{uKa:{value:k},uKb:{value:f}},fp:'uniform float uKa,uKb;',pre:'gE=diffuseColor.rgb*(uKa+uKb*exp(-max(vWP.y-3.,0.)*.10));'});
let M=null;const mats=()=>M||(M={slab:lit({color:0xe6e8e7,roughness:.6},ex()),dk:lit({color:0x4a5156,roughness:.6},ex()),wh:lit({color:0xe4e7e6,roughness:.6},ex()),gy:lit({color:0x989ea1,roughness:.6},ex()),red:lit({color:0xc81820,roughness:.45},ex(.85,0)),rim:lit({color:0x70787c,roughness:.4,metalness:.5},ex()),
 disc:lit({map:can(512,512,(x,w)=>{x.fillStyle='#f4f5f3';x.fillRect(0,0,w,w);wafer(x,w/2,w/2,w/2,false)}),roughness:.5},ex(.62,0))});
// 牆面：貼圖當遮罩，亮著的窗用立體房間
function skin(t,e,no){if(Q.low)return lit({map:t,emissiveMap:e,emissive:0xffffff,emissiveIntensity:.85,roughness:.5},ex());const x=ex();return lit({map:t,roughness:.5},{...x,u:{...x.u,uE:{value:e},uRz:{value:new THREE.Vector3(no==14?3:no==18?2.6:3.25,no==6?4.2:4,no==14?3.3:no==18?3.8:5)}},fp:x.fp+'uniform sampler2D uE;uniform vec3 uRz;'+ROOM,pre:x.pre+'{vec3 em=texture2D(uE,vMapUv).rgb;float m=max(em.r,max(em.g,em.b)),gl=smoothstep(.18,.34,diffuseColor.b-diffuseColor.r*.55)*step(diffuseColor.r,.45);vec3 N=normalize(vWN),T=vec3(-N.z,0.,N.x);if(m>.06&&em.g>em.r*.35)gE=room(vec2(dot(vWP,T)+400.,vWP.y-uRz.z),uRz.xy,4.2,N,7.)*.72;else if(m>.004||gl>.5)gR=.07;}'})}
export function logo(r){const m=mats(),g=new THREE.Group,d=new THREE.Mesh(new THREE.CircleGeometry(r,48),m.disc),k=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.35,48,1,true),m.rim),b=new THREE.Mesh(new THREE.BoxGeometry(r*2.24,r*.17,.4),m.red);d.position.z=.36;k.rotation.x=Math.PI/2;k.position.z=.18;b.position.set(0,-r*1.21,.2);g.add(d,k,b);return g}
// 門面：貼在大廳外牆，離地 3.3 公尺以上才往外凸，不影響走路和停車
export function front(c,H){const no=+c.f.no,m=mats(),h=Math.max(H,15)+(no==14?.6:1.6),key=no+'_'+h,[t,e]=TX[key]||(TX[key]=paint(no,h)),G=new THREE.Group;G.position.set(c.x,0,c.z);G.rotation.y=Math.atan2(c.n[0],c.n[1]);
 const add=(q,mt,x,y,z)=>{const o=new THREE.Mesh(q,mt);o.position.set(x,y,z);o.receiveShadow=true;G.add(o);return o},B=(w,a,d)=>new THREE.BoxGeometry(w,a,d),D=1.5,by=3.3;
 const fm=skin(t,e,no);const body=add(new THREE.PlaneGeometry(HW*2,h-by),fm,0,by+(h-by)/2,D);body.castShadow=true;
 const sd=no==14?m.dk:no==18?m.gy:m.wh;for(const s of[-1,1])add(B(.1,h-by,D+.4),sd,s*HW,by+(h-by)/2,D/2-.2);add(B(HW*2,.12,D),m.dk,0,by,D/2);add(B(HW*2,.3,D+.5),m.slab,0,h,D/2-.2);
 const plate=(s,x,y,z,w=2.6)=>add(new THREE.PlaneGeometry(w,w),lit({map:can(128,128,(q)=>{q.fillStyle='#3b4246';q.fillRect(0,0,128,128);tx(q,s,64,69,s.length>2?58:80,'#fff')}),roughness:.6},ex(.3)),x,y,z);
 const fin=(x,y1,z,w=.55)=>add(B(w,y1-.1,.6),m.red,x,y1/2+.05,z);
 if(no==14){const th=h+3.2;add(B(6.5,th-by,D+.7),lit({color:0x4a5156},ex()),-13.25,by+(th-by)/2+h*0,(D-.7)/2);// 塔身
  const w=add(new THREE.PlaneGeometry(6.5,h-by),fm,-13.25,0,0);G.remove(w);
  add(B(3.4,h-by-7.2,.1),lit({color:0x35525c,roughness:.12},{lh:'10.',wall:'.7',pre:'float fl=step(.12,fract(vWP.y/.95)),hu=dot(vWP.xz,vec2(.83,.56)),mu=step(.08,fract(hu/.85));float ho=fract(sin(floor(vWP.y/3.8)*12.9+floor(hu/.85)*4.1)*43758.5);gE=mix(vec3(.02,.03,.035),vec3(.95,.80,.55)*(.18+.4*fract(vWP.y/3.8)),fl*mu*step(.5,ho));diffuseColor.rgb*=mix(.35,1.,fl*mu);'}),-12.9,by+(h-by-7.2)/2,D+.03);
  fin(-16.3,th+.5,D+.1,.7);add(B(6.9,.6,D+1.2),m.red,-13.2,th+.2,D/2);const l=logo(Math.min(2.1,h*.12));l.position.set(-12.9,h-1.6,D+.02);G.add(l);add(B(HW+11.5,.45,D+4.2),m.slab,2.6,h+.35,(D+4.2)/2-.6);plate(c.f.p||'14',13.7,h-2.6,D+.04)}
 else if(no==18){const l=logo(4.1);l.position.set(6.6,h-7.2,D);G.add(l);fin(13.7,h+3,D+.1);plate(c.f.p||'18',-14.2,h*.46,D+.04)}
 else{const l=logo(2);l.position.set(13.2,h-3.6,D+.55);G.add(l);for(const s of[-1,1]){const w=add(new THREE.PlaneGeometry(6.5,h-by),(()=>{const q=t.clone(),r=e.clone();for(const v of[q,r]){v.repeat.set(6.5/33,1);v.offset.x=s<0?0:26.5/33;v.needsUpdate=true}return skin(q,r,no)})(),s*13.25,by+(h-by)/2,D+.5);w.receiveShadow=true;add(B(.08,h-by,.5),m.wh,s*10,by+(h-by)/2,D+.25)}plate(c.f.p||'6',-13.2,h-2.6,D+.55)}
 // 雨遮與門燈
 add(B(12,.28,3.6),m.slab,0,3.42,D+1.2);add(B(11.4,.05,3),lit({color:0xfff0d8},ex(1.4,0)),0,3.26,D+1.2);return G}
// 大廳主牆：深灰石材、晶圓標誌、紅字
export const heroWall=(no,CN)=>can(2048,512,(x,w,h)=>{const bg={6:'#5d656a',14:'#3a4146',18:'#2b3034'}[no];x.fillStyle=bg;x.fillRect(0,0,w,h);R=no;for(let i=0;i<16;i++)for(let j=0;j<4;j++){x.fillStyle=`rgba(${rn()<.5?'255,255,255':'0,0,0'},${rn()*.05})`;x.fillRect(i*128,j*128,127,127)}x.strokeStyle='rgba(0,0,0,.45)';x.lineWidth=2;for(let i=0;i<=16;i++){x.beginPath();x.moveTo(i*128,0);x.lineTo(i*128,h);x.stroke()}for(let j=1;j<4;j++){x.beginPath();x.moveTo(0,j*128);x.lineTo(w,j*128);x.stroke()}
 tx(x,'護國神山',1180,190,176,'#f2f3f1');x.fillStyle=RED;x.fillRect(828,300,704,12);tx(x,`晶圓${CN[no]}廠　FAB ${no}`,1180,352,54,'#dfe3e2','center',700);x.fillStyle=RED;x.fillRect(1960,0,30,h)});
