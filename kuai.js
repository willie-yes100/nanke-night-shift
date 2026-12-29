// © 2026 Yes100 AI Visual Lab — 綠色乖乖：手繪包裝（正反面）＋枕頭袋模型
import * as THREE from 'three';
const F='"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif',TAU=Math.PI*2;
let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
export function kuaiCanvas(){const c=document.createElement('canvas');c.width=1536;c.height=1024;const g=c.getContext('2d');g.lineJoin=g.lineCap='round';
 const P=(d,fill,st,lw=5)=>{const p=new Path2D(d);if(fill){g.fillStyle=fill;g.fill(p)}if(st){g.strokeStyle=st;g.lineWidth=lw;g.stroke(p)}},E=(x,y,a,b,r,f,st,lw=5)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);if(f){g.fillStyle=f;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw;g.stroke()}},
 T=(s,x,y,z,f,o={})=>{g.save();g.translate(x,y);g.rotate(o.r||0);g.font=`${o.w||900} ${z}px ${F}`;g.textAlign=o.al||'center';g.textBaseline='middle';if(o.s){g.strokeStyle=o.s;g.lineWidth=o.lw||12;g.strokeText(s,0,0)}g.fillStyle=f;g.fillText(s,0,0);g.restore()};
 // 正面底色
 const bg=g.createLinearGradient(0,0,768,1024);bg.addColorStop(0,'#86c92c');bg.addColorStop(.5,'#7cc125');bg.addColorStop(1,'#69b01f');g.fillStyle=bg;g.fillRect(0,0,768,1024);
 g.strokeStyle='rgba(74,138,18,.55)';for(const[s,x,y,z,r]of[['Dear 乖乖',420,214,34,-.10],['一切順利',480,262,34,-.10],['天天開心',250,470,36,0],['乖乖',680,205,30,.1],['綠色乖乖',330,686,30,0],['lucky',640,250,30,-.2],['happy',88,300,26,.2]])T(s,x,y,z,'rgba(74,138,18,.55)',{r,w:700});
 for(const[x,y]of[[112,372],[560,170],[360,640]]){for(let k=0;k<3;k++)E(x,y,30,11,k*1.05,null,'rgba(74,138,18,.5)',3)}
 // 藍帽男孩（自己重畫的）
 const K='#3d1512',SK='#fbd3b4';
 P('M560 262C566 226 600 206 636 214C684 226 700 270 690 316L640 330Z','#d8232a',K,6);
 P('M296 432L352 384C364 372 372 398 392 404C400 330 470 262 560 262C660 262 726 330 742 420C752 500 752 590 736 640L700 690L430 700C350 640 300 540 296 432Z','#2f2f9d','#1b1b62',7);P('M392 404C388 440 396 462 408 480','none','#1b1b62',5);
 E(452,470,30,44,-.25,SK,K,6);E(452,474,13,22,-.25,null,'#c98a6a',4);E(672,500,34,30,.3,SK,K,6);
 P('M470 470C474 400 520 372 566 376C620 382 654 420 656 486C658 560 616 640 548 642C486 640 462 560 470 470Z',SK,K,6);
 E(520,424,20,9,-.18,'#20100e');E(600,434,20,9,.3,'#20100e');E(520,456,12,19,0,'#160c0c');E(588,464,12,19,0,'#160c0c');E(516,449,4,6,0,'#fff');E(584,457,4,6,0,'#fff');E(552,482,13,12,0,'#fbc9a8',K,4);E(630,516,18,12,0,'rgba(240,120,110,.45)');E(486,508,14,10,0,'rgba(240,120,110,.45)');
 P('M488 496C516 526 574 532 612 508C616 562 590 606 546 608C504 604 486 556 488 496Z','#5a1210',K,6);g.save();g.clip(new Path2D('M488 496C516 526 574 532 612 508C616 562 590 606 546 608C504 604 486 556 488 496Z'));E(548,604,42,34,0,'#ee7d8d');g.restore();P('M524 520L550 524L548 554Q534 558 526 550Z','#fff',K,4);P('M551 524L578 523L574 552Q560 558 549 552Z','#fff',K,4);
 P('M440 636C480 620 500 640 520 660L600 660C640 650 660 620 690 600L720 640L700 706L440 706Z','#d8232a',K,6);P('M500 646C520 630 548 646 552 660C566 640 600 640 606 662C610 690 580 700 556 684C534 704 498 690 500 646Z','#ffd21f','#a87400',5);P('M618 700L672 612L700 626L652 706Z','#39a7a0','#1c6a66',4);T('快樂通行',660,660,20,'#fff',{r:-1.03,w:800});
 P('M446 640C410 640 390 628 372 612C352 616 326 612 322 596C326 582 346 584 360 586C350 560 338 540 350 530C366 524 380 548 390 566C392 544 402 526 416 532C428 542 420 566 418 580C432 590 452 600 462 616Z',SK,K,6);
 // 紅綠燈，三顆都是綠燈
 g.fillStyle='#1b1b1b';g.fillRect(690,470,14,236);g.save();g.translate(697,390);g.rotate(.05);g.fillStyle='#1c1c1e';g.beginPath();g.roundRect(-42,-96,84,192,12);g.fill();for(let k=-1;k<2;k++){E(0,k*58,27,27,0,'#eaf7d2');E(0,k*58,21,21,0,'#9ad72c')}g.restore();for(const[a,b,x,y]of[[742,300,756,288],[748,330,764,328],[640,470,626,478],[640,446,624,444]]){g.strokeStyle='#ffe23a';g.lineWidth=6;g.beginPath();g.moveTo(a,b);g.lineTo(x,y);g.stroke()}
 E(712,536,34,30,0,SK,K,6);for(let k=0;k<3;k++)E(690,518+k*18,17,10,-.1,SK,K,4);
 // 標誌、造句包、緞帶
 P('M104 74C150 58 196 84 222 100C262 116 254 178 222 200C182 232 96 236 64 194C34 150 50 92 104 74Z','#d8232a');T('乖乖',146,140,82,'#fff');T('SINCE 1968',146,196,20,'#fff',{w:700});
 [['造',0,-.08],['句',72,.05],['包',142,-.06]].forEach(([s,x,r])=>T(s,320+x,122,72,'#f3a62c',{s:'#3a2008',lw:18,r}));
 T('玉米脆條',650,120,34,'#fff',{s:'#4a8a12',lw:9,r:-.04});
 const rib=(a,b,f)=>P(`M58 ${330+a}C150 ${300+a} 250 ${232+a} 400 ${236+a}L388 ${276+(a+b)/2}L404 ${236+b}C250 ${234+b} 160 ${306+b} 66 ${334+b}Z`,f);rib(0,92,'#c8202a');rib(0,80,'#fff');rib(0,14,'#2f3a9e');
 [...'法國進口非基因改造玉米'].forEach((s,i)=>{const u=i/10,x=88+u*280;T(s,x,378-u*84+Math.sin(u*3.14)*-10,31,'#1c1c1c',{r:-.36+u*.34,w:800})});
 // 椰子圈
 E(160,570,104,116,0,'#fff','#1f6a3c',8);P('M206 470C230 440 252 462 238 486Z','#fff','#1f6a3c',6);E(150,520,44,36,-.2,'#4c8f2e','#2d5c18',4);E(178,536,40,26,.1,'#8cc152','#2d5c18',4);E(180,532,30,17,.1,'#fffdf2','#c9b98a',3);T('奶油椰子',160,598,46,'#161616');T('口味',160,644,30,'#161616',{w:800});
 // 寫字區
 g.fillStyle='#fbfbf8';g.beginPath();g.moveTo(24,712);g.lineTo(744,706);g.lineTo(744,950);g.lineTo(24,950);g.fill();g.setLineDash([12,9]);g.strokeStyle='#5c9c20';g.lineWidth=5;g.beginPath();g.moveTo(24,724);g.lineTo(744,718);g.stroke();
 T('乖乖',384,770,68,'#d8232a');g.setLineDash([5,7]);g.strokeStyle='#9aa39a';g.lineWidth=2.5;for(const y of[886,944]){g.beginPath();g.moveTo(70,y);g.lineTo(698,y);g.stroke()}g.setLineDash([]);
 g.save();g.translate(384,850);g.rotate(-.025);T('機台順順跑',0,0,60,'#20242c',{w:600});g.restore();T('夜班敬上　不要當機',400,922,36,'#20242c',{w:500,r:-.02});T('淨重 52 公克',384,964,20,'#eaf6d8',{w:700});
 // 背面
 g.translate(768,0);g.fillStyle='#e3efc8';g.fillRect(0,0,768,1024);g.fillStyle='#d2e4ae';g.fillRect(372,60,26,900);T('綠色乖乖',560,110,44,'#2f7a2a');T('放在機台上，不要吃掉',560,156,26,'#2f7a2a',{w:700});g.fillStyle='#fff';g.beginPath();g.roundRect(430,220,280,470,10);g.fill();g.strokeStyle='#9fb27a';g.lineWidth=3;g.stroke();for(let i=0;i<20;i++){g.fillStyle='#8a8f86';g.fillRect(450,300+i*18,110+rn()*130,5)}T('使用說明',570,260,34,'#222');for(let i=0;i<44;i++){g.fillStyle='#111';g.fillRect(440+i*6,720,1+rn()*4,90)}T('乖乖歌',190,470,40,'#d8232a');for(let j=0;j<6;j++)for(let i=0;i<9;i++){g.fillStyle='#d8232a';g.fillRect(60+i*30,520+j*52,12,16);g.fillRect(56+i*30,544+j*52,20,8)}E(190,240,120,96,0,'#8cc63f');E(190,240,78,70,0,'#2f2f9d');E(196,262,46,44,0,SK);T('過期記得換新的',190,390,30,'#2f7a2a',{w:800});g.setTransform(1,0,0,1,0,0);
 // 上下壓邊
 for(const X of[0,768])for(const y of[0,978]){const l=g.createLinearGradient(0,y,0,y+46);l.addColorStop(0,'#7dbb34');l.addColorStop(1,'#569218');g.fillStyle=X?'#c4d99a':l;g.fillRect(X,y,768,46);for(let k=0;k<6;k++){g.fillStyle='rgba(20,50,0,.26)';g.fillRect(X,y+k*8,768,2.5);g.fillStyle='rgba(255,255,255,.30)';g.fillRect(X,y+k*8+3,768,2)}}
 return c}
export function kuaiGeo(w=.26,h=.345,d=.095){const nx=26,ny=34,p=[],u=[],ix=[];for(const s of[1,-1]){const o=p.length/3;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const a=i/nx*2-1,b=j/ny*2-1,ab=Math.abs(b),e=Math.max(0,1-ab/.91),A=Math.pow(Math.max(0,1-Math.pow(Math.abs(a),2.6)),.62),B=Math.pow(Math.min(1,e*1.9),.60),z=d/2*A*B;
  const wr=e>0?(Math.sin(a*19+b*4)*.004+Math.sin(a*31-b*9)*.0022)*Math.pow(1-Math.min(1,e*1.7),1.3)*Math.min(1,e*9)*A+Math.sin(b*21+a*3)*.0016*Math.pow(Math.abs(a),3)*(1-ab):0;
  const cr=ab>.91?Math.sin(a*5+b*2)*.006*(ab-.91)/.09:0,wx=1-.075*Math.pow(Math.max(0,1-ab*ab),.8),hh=1-.035*Math.cos(a*1.57)*(ab>.8?1:ab/.8);
  p.push(a*w/2*wx*s,b*h/2*hh,(z+wr)*s+cr);u.push((i/nx+(s<0?1:0))/2,j/ny)}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=o+j*(nx+1)+i;ix.push(k,k+1,k+nx+2,k,k+nx+2,k+nx+1)}}
 const g=new THREE.BufferGeometry;g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();return g}
