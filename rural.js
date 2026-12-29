// 園區外圍：電線桿與電線、高壓電塔、溫室、鐵皮工寮、甘蔗田
import * as THREE from 'three';
import {lit,Q,U,inst,many,rng} from './gfx.js';
import {A} from './world.js';
const flat=(c,o={},x={})=>lit({color:c,...o},x);
// 合併：[幾何, x,y,z, rx,ry,rz]
function mg(l){const P=[],N=[],I=[];let k=0;for(const[g0,x=0,y=0,z=0,a=0,b=0,c=0]of l){const g=g0.clone();g.rotateZ(c);g.rotateX(a);g.rotateY(b);g.translate(x,y,z);const p=g.attributes.position,n=g.attributes.normal;P.push(...p.array);N.push(...n.array);if(g.index)I.push(...[...g.index.array].map(i=>i+k));else for(let i=0;i<p.count;i++)I.push(i+k);k+=p.count}const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(P,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));o.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(k*2),2));o.setIndex(I);return o}
const B=(x,y,z)=>new THREE.BoxGeometry(x,y,z),C=(a,b,h,n=8)=>new THREE.CylinderGeometry(a,b,h,n);
export function rural(scene,W,{pool,block,res,LZs,WARM,COOL,NEUT,M,jd}){
 const rnd=rng(9917),inA=(x,z,m=0)=>x>A.x0-m&&x<A.x1+m&&z>A.z0-m&&z<A.z1+m,free=(x,z,r)=>W.free(x|0,z|0,r);
 const far=(x,z,d)=>LZs.every(l=>Math.hypot(l.lz[0]-x,l.lz[1]-z)>d&&Math.hypot(l.start[0]-x,l.start[1]-z)>d),pond=(x,z)=>Math.hypot(x+843,z+642)<190;
 // 離廠房多遠
 const fd=(x,z)=>{let d=1e9;for(const f of W.fabs)d=Math.min(d,Math.max(0,Math.hypot(f.x-x,f.z-z)-Math.max(f.o.L,f.o.W)/2));return d};
 const wires=[],wire=(a,b,sag)=>{const n=7;let p=a;for(let i=1;i<=n;i++){const t=i/n,q=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-sag*4*t*(1-t),a[2]+(b[2]-a[2])*t];wires.push(...p,...q);p=q}};
 // 整塊都是草地、沒東西
 const clearRect=(x,z,r,w,d)=>{const c=Math.cos(r),s=Math.sin(r);for(let u=-w/2;u<=w/2+.1;u+=2)for(let v=-d/2;v<=d/2+.1;v+=2){const a=x+u*c+v*s,b=z-u*s+v*c;if(!inA(a,b,-3)||W.kind(a,b)!=='g'||W.solid(a,b))return false}return true};
 const fill=(x,z,r,w,d)=>{const c=Math.cos(r),s=Math.sin(r);for(let u=-w/2;u<=w/2+.1;u+=.7)for(let v=-d/2;v<=d/2+.1;v+=.7)block(x+u*c+v*s,z-u*s+v*c,.4)};
 const at=(o,u,v)=>{const c=Math.cos(o.r),s=Math.sin(o.r);return[o.x+u*c+v*s,o.z-u*s+v*c]};
 const small=M.r.filter(r=>!r.br&&r.w<10&&r.w>=4);
 // 電線桿：小路旁
 const poles=[],lampP=[];for(const r of small){const p=res(r.p,2);let L=0,last=null;const sd=rnd()<.5?1:-1;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!l)continue;L+=l;if(L<36&&last)continue;const dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l,o=r.w/2+2.3,x=b[0]-dz*o*sd,z=b[1]+dx*o*sd;if(!inA(x,z,60)||W.kind(x,z)==='w'||W.kind(x,z)==='r'||W.kind(x,z)==='b'||[0,1,2,3,4,5,6,7].some(k=>W.kind(x+Math.cos(k*.785)*2,z+Math.sin(k*.785)*2)==='r')||pond(x,z)||!far(x,z,14)||jd(x,z)<8||(inA(x,z,-2)&&!free(x,z,0))||poles.some(q=>Math.hypot(q.x-x,q.z-z)<20)){if(L>60)last=null;continue}
   const q={x,z,r:Math.atan2(dx,dz),s:1,dx,dz};poles.push(q);if(inA(x,z,-1))block(x,z,.4);if(last&&Math.hypot(last.x-x,last.z-z)<60)for(const[u,y]of[[-.8,8.75],[0,8.95],[.8,8.75],[0,6.6]])wire([last.x+last.dz*u,y,last.z-last.dx*u],[x+dz*u,y,z-dx*u],.7);last=q;L=0;
   if(poles.length%2===0){const h={x,z,r:Math.atan2(dz*sd,-dx*sd)};lampP.push({...h,r:Math.atan2(-dx*sd,dz*sd)+Math.PI/2});pool(x+dz*sd*2,z-dx*sd*2,15,poles.length%6?COOL:WARM,.62)}}}
 scene.add(many(mg([[C(.11,.17,9.2),0,4.6,0],[B(2.0,.10,.10),0,8.6,0],[B(.10,.22,.10),-.8,8.7,0],[B(.10,.22,.10),.8,8.7,0],[B(.10,.24,.10),0,9.1,0],[B(.5,.8,.34),.34,7.2,0]]),flat(0x8c8a82,{roughness:.85}),poles,0,true,260));
 scene.add(many(mg([[C(.03,.03,1.7),.85,5.9,0,0,0,1.45],[B(.7,.10,.24),1.85,6.0,0]]),flat(0x22272a,{},{pre:'gE=vec3(5.5,6.2,7.)*step(vWN.y,-.6)*step(5.9,vWP.y);'}),lampP,0,false,320));
 // 高壓電塔：沿兩條線跨過園區外圍
 const tw=[];for(const[a,b]of[[[-1560,900],[-330,1060]],[[-1600,-1420],[300,-1900]],[[1130,-1800],[1190,980]]]){const D=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.round(D/190),dx=(b[0]-a[0])/D,dz=(b[1]-a[1])/D;let last=null;for(let i=0;i<=n;i++){let ok=null;for(let k=0;k<14&&!ok;k++){const x=a[0]+dx*(i*D/n+(k%7-3)*9)-dz*(k>6?14:0),z=a[1]+dz*(i*D/n+(k%7-3)*9)+dx*(k>6?14:0);if(inA(x,z,-8)&&clearRect(x,z,Math.atan2(dx,dz),8,8))ok=[x,z]}if(!ok){last=null;continue}
   const q={x:ok[0],z:ok[1],r:Math.atan2(dx,dz)};tw.push(q);for(const u of[-2.6,2.6])for(const v of[-2.6,2.6])block(...at(q,u,v),.5);if(last)for(const[u,y]of[[-6,26],[6,26],[-7.5,31],[7.5,31],[-5.5,36],[5.5,36],[0,41]])wire([...ins(last,u,y)],[...ins(q,u,y)],7);last=q}}
 function ins(o,u,y){const[x,z]=at(o,u,0);return[x,y,z]}
 {const l=[],H=40,hw=y=>y<24?2.7-(2.7-.9)*y/24:.9-.7*(y-24)/16;const bar=(p,q,t=.09)=>{const a=new THREE.Vector3(...p),b=new THREE.Vector3(...q),d=b.clone().sub(a),g=B(t,d.length(),t);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize()));const c=a.add(b).multiplyScalar(.5);l.push([g,c.x,c.y,c.z])};
  const Y=[0,6,11.5,16.5,21,25,29,33,37,H];for(let i=1;i<Y.length;i++){const a=hw(Y[i-1]),b=hw(Y[i]),y=Y[i-1],Z=Y[i];for(const[s,t]of[[-1,-1],[-1,1],[1,1],[1,-1]]){bar([s*a,y,t*a],[s*b,Z,t*b],.16);const S=t,T=-s;bar([s*a,y,t*a],[S*b,Z,T*b]);bar([S*a,y,T*a],[s*b,Z,t*b]);bar([s*b,Z,t*b],[S*b,Z,T*b])}}
  for(const[y,w]of[[27,6],[32,7.5],[37,5.5]])for(const s of[-1,1]){for(const t of[-.5,.5])bar([0,y+1.2,t],[s*w,y,0]);bar([0,y,0],[s*w,y,0]);l.push([C(.12,.12,1),s*w,y-.6,0])}
  scene.add(inst(mg(l),flat(0x767d80,{metalness:.4,roughness:.55,side:2},{lh:'12.'}),tw));scene.add(inst(new THREE.SphereGeometry(.42,8,6),flat(0x200000,{},{u:{uTc:U.t},fp:'uniform float uTc;',pre:'gE=vec3(9.,.35,.2)*(.25+.75*step(.5,fract(uTc*.6+vWP.x*.013)));'}),tw.map(q=>({x:q.x,z:q.z,y:40.6})),0,false))}
 // 農地上的東西：找離廠房 60 公尺以上、整塊空的草地
 const taken=[],spots=(n,w,d,m,near=1e9)=>{const o=[];for(let i=0;i<9000&&o.length<n;i++){const r=small[rnd()*small.length|0],j=1+(rnd()*(r.p.length-1)|0),a=r.p[j-1],b=r.p[j],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<6)continue;const t=rnd(),dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l,s=rnd()<.5?1:-1,k=r.w/2+4.5+d/2+rnd()*8,x=a[0]+dx*l*t-dz*k*s,z=a[1]+dz*l*t+dx*k*s,q={x,z,r:Math.atan2(-dz,dx)+(s>0?Math.PI:0)};if(fd(x,z)<m||pond(x,z)||!far(x,z,40)||taken.some(e=>Math.hypot(e.x-x,e.z-z)<e.R+Math.hypot(w,d)/2)||!clearRect(x,z,q.r,w,d))continue;q.R=Math.hypot(w,d)/2;taken.push(q);o.push(q)}return o};
 const hut=spots(Q.low?14:26,9,7,25),gh=spots(Q.low?12:22,10,28,30),cane=spots(Q.low?8:18,38,24,20);
 // 溫室：半透明、裡面補光
 {const L=26,R=4,s=new THREE.CylinderGeometry(R,R,L,20,1,true,-Math.PI/2,Math.PI);s.rotateX(-Math.PI/2);const e=new THREE.CircleGeometry(R,20,0,Math.PI),ribs=[];for(let i=0;i<=8;i++)ribs.push([new THREE.TorusGeometry(R+.03,.045,5,18,Math.PI),0,.9,-L/2+i*L/8]);for(const x of[-R,R])ribs.push([B(.06,.9,L),x,.45,0]);
  const gg=mg([[s,0,.9,0],[e,0,.9,L/2],[e,0,.9,-L/2,0,Math.PI],[B(.02,.9,L),-R,.45,0],[B(.02,.9,L),R,.45,0]]);[[1,.8,.52,.62],[.72,.92,1,.5],[1,.72,.42,.10]].forEach((q,n)=>scene.add(inst(gg,flat(0xaab4b2,{side:2,roughness:.35},{lh:'10.',u:{uGc:{value:new THREE.Vector4(...q)}},fp:'uniform vec4 uGc;',pre:'{float g=exp(-abs(vWP.y-1.5)*.62)*(.55+.45*texture2D(uN,vec2(vWP.x+vWP.z,vWP.y)*.11).r);gE=uGc.rgb*g*uGc.a;}'}),gh.filter((o,i)=>i%3===n))));scene.add(inst(mg(ribs),flat(0x9ea6a6,{metalness:.5,roughness:.4}),gh));for(const o of gh){fill(o.x,o.z,o.r,8.2,L);for(const v of[-13,0,13])pool(...at(o,0,v),12,NEUT,.34)}}
 // 鐵皮工寮：浪板、斜屋頂、門口一盞燈
 {const w=7,d=5,h=3,ro=[[B(w+1,.08,d*.62),0,h+.55,d*.25,.36],[B(w+1,.08,d*.62),0,h+.55,-d*.25,-.36]];
  const wg=mg([[B(w,h,d),0,h/2,0]]);[0x6f9488,0xada99e,0x5a7ca0].forEach((k,n)=>scene.add(inst(wg,flat(k,{roughness:.6,metalness:.2},{lh:'8.',pre:'{vec3 c=diffuseColor.rgb;float r=.72+.28*sin((vWP.x+vWP.z)*32.);float n=texture2D(uN,vec2(vWP.x+vWP.z,vWP.y)*.23).r;diffuseColor.rgb=mix(c*r,vec3(.23,.10,.05)*r,smoothstep(.55,.72,n+.18*step(vWP.y,.7)));}'}),hut.filter((q,i)=>i%3===n))));
  scene.add(inst(mg(ro),flat(0x5d6668,{roughness:.55,metalness:.3},{lh:'8.',pre:'diffuseColor.rgb*=.7+.3*sin((vWP.x-vWP.z)*22.);'}),hut));
  scene.add(inst(mg([[B(1.1,2.1,.08),-1.6,1.05,d/2+.03],[B(.5,.4,.5),2.6,.2,d/2+.7],[C(.45,.45,1.2,12),3.0,.6,-d/2-.7],[C(.45,.45,1.2,12),2.0,.6,-d/2-.7]]),flat(0x2c3a4a,{roughness:.6}),hut));
  scene.add(inst(mg([[B(1.5,.9,.06),1.3,1.75,d/2+.03]]),flat(0x2a2010,{},{pre:'gE=vec3(1.5,.92,.42)*step(.09,abs(fract((vWP.x+vWP.z)*1.1)-.5));'}),hut.filter((q,i)=>i%3),0,false));
  scene.add(inst(new THREE.SphereGeometry(.09,8,6).translate(-1.6,2.45,d/2+.2),flat(0x111111,{},{pre:'gE=vec3(9.,6.5,3.6);'}),hut,0,false));for(const o of hut){fill(o.x,o.z,o.r,w,d);pool(...at(o,-1.2,d/2+2),12,WARM,.8)}}
 // 甘蔗田：走得進去、看不到裡面有誰
 {const l=[];const rr=rng(41);for(let i=0;i<9;i++){const x=(rr()-.5)*1.1,z=(rr()-.5)*1.1,h=2.0+rr()*.9,a=rr()*6.3;l.push([new THREE.PlaneGeometry(.034,h),x,h/2,z,0,a]);for(let k=0;k<4;k++){const g=new THREE.PlaneGeometry(.07,1.25,1,3),p=g.attributes.position;for(let j=0;j<p.count;j++){const t=p.getY(j)/1.25+.5;p.setXYZ(j,p.getX(j)*(1.2-t),t*.95-t*t*.75,t*1.05)}g.computeVertexNormals();l.push([g,x,h*(.55+k*.14),z,0,a+k*1.7])}}
  const c=[],st=Q.low?2.1:1.45;for(const o of cane)for(let u=-18;u<=18;u+=st)for(let v=-11;v<=11;v+=st){if(Math.abs(v)<.8)continue;const[x,z]=at(o,u+(rnd()-.5)*.6,v+(rnd()-.5)*.6);c.push({x,z,r:rnd()*6.3,s:.85+rnd()*.35})}
  scene.add(many(mg(l),flat(0x5d7a36,{side:2,roughness:.75},{lh:'6.',pre:'if(distance(vWP,cameraPosition)<2.6)discard;diffuseColor.rgb*=mix(vec3(.55,.45,.25),vec3(1.05),smoothstep(.2,1.9,vWP.y))*(.7+.6*texture2D(uN,vWP.xz*.09).r);'}),c,0,false,Q.low?80:130,false))}
 const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(wires,3));const wl=new THREE.LineSegments(wg,new THREE.LineBasicMaterial({color:0x07090b,transparent:true,opacity:.8}));wl.layers.set(1);wl.frustumCulled=false;scene.add(wl);
 W.cane=cane;W.rural={poles:poles.length,towers:tw.length,gh:gh.length,hut:hut.length,cane:cane.length,list:{gh,hut,cane,tw,poles}};
}
