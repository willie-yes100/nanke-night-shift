// © 2026 Yes100 AI Visual Lab — 音效全部即時合成；配樂為 Yes100 自家曲
import {VO} from './voice.js';
let X,M,N,mus={},cur;export const snd={mute:false};
export function init(){if(X){X.resume();return}X=new(window.AudioContext||window.webkitAudioContext)();M=X.createDynamicsCompressor();M.threshold.value=-14;const g=X.createGain();g.gain.value=.8;M.connect(g).connect(X.destination);snd.g=g;N=X.createBuffer(1,X.sampleRate*2,X.sampleRate);const d=N.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 for(const k of['m1','m2']){const a=new Audio('./'+k+'.mp3');a.loop=true;a.volume=0;mus[k]=a}
 vload();
 const hum=(f,v)=>{const o=X.createOscillator(),q=X.createGain();o.type='sawtooth';o.frequency.value=f;const l=X.createBiquadFilter();l.type='lowpass';l.frequency.value=190;q.gain.value=v;o.connect(l).connect(q).connect(M);o.start()};hum(60,.022);hum(119.6,.012);const w=X.createBufferSource();w.buffer=N;w.loop=true;const l=X.createBiquadFilter();l.type='lowpass';l.frequency.value=420;const q=X.createGain();q.gain.value=.028;w.connect(l).connect(q).connect(M);w.start()}
export function music(k,v=.45){if(!X)return;cur=k;for(const n in mus){const a=mus[n];if(n===k){a.play().catch(()=>{});a._t=v}else a._t=0}}
/* 緊張度：低頻嗡鳴＋心跳；停電時配樂退掉 */
const TN={v:0,d:0,h:0,g:null};export function tense(v,dark,dt){if(!X)return;if(!TN.g){const g=X.createGain(),f=X.createBiquadFilter();g.gain.value=0;f.type='lowpass';f.frequency.value=210;for(const q of[43.6,46.2,65.4,92.5]){const o=X.createOscillator();o.type='sawtooth';o.frequency.value=q;o.connect(f);o.start()}f.connect(g).connect(M);TN.g=g;TN.f=f}TN.v+=(v-TN.v)*Math.min(1,dt*(v>TN.v?1.6:.5));TN.d+=((dark?1:0)-TN.d)*Math.min(1,dt*2);TN.g.gain.value=snd.mute?0:TN.v*.075+TN.d*.03;TN.f.frequency.value=150+TN.v*330;if(TN.v>.28&&(TN.h-=dt)<0){TN.h=1.12-TN.v*.62;sfx('heart',{v:.35+TN.v*.6})}}
export function tick(dt){for(const n in mus){const a=mus[n];const t=snd.mute?0:(a._t||0)*(1-.8*TN.d)*(VN.duck>X.currentTime?.5:1);a.volume=Math.max(0,Math.min(1,a.volume+(t-a.volume)*Math.min(1,dt*1.5)));if(!t&&a.volume<.01&&!a.paused)a.pause()}if(snd.g)snd.g.gain.value=snd.mute?0:.8}
function out(p){if(!p)return M;const n=X.createStereoPanner(),g=X.createGain();n.pan.value=Math.max(-1,Math.min(1,p.pan||0));g.gain.value=p.v??1;n.connect(g).connect(M);return n}
function noise(t,l,v,type,f0,f1,q,o){const s=X.createBufferSource();s.buffer=N;s.loop=true;const f=X.createBiquadFilter(),g=X.createGain();f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+l);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+l);s.connect(f).connect(g).connect(o);s.start(t,Math.random());s.stop(t+l+.02)}
function tone(t,l,v,type,f0,f1,o,a=.002){const s=X.createOscillator(),g=X.createGain();s.type=type;s.frequency.setValueAtTime(f0,t);s.frequency.exponentialRampToValueAtTime(f1,t+l);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+l);s.connect(g).connect(o);s.start(t);s.stop(t+l+.02)}
export function sfx(k,p){if(!X||snd.mute)return;const t=X.currentTime,o=out(p);
 if(k==='nail'){noise(t,.09,.55,'bandpass',3200,900,.8,o);tone(t,.07,.5,'triangle',210,60,o);noise(t+.02,.16,.13,'highpass',5200,7000,.5,o);tone(t,.03,.12,'square',1700,900,o)}
 else if(k==='euv'){tone(t,.5,.35,'sawtooth',2400,70,o);noise(t,.6,.55,'lowpass',7000,160,1,o);tone(t,.4,.6,'sine',120,34,o)}
 else if(k==='charge')tone(t,.32,.10,'sawtooth',180,2100,o,.2);
 else if(k==='hit'){noise(t,.09,.42,'lowpass',1500,260,1,o);tone(t,.08,.3,'sine',150,60,o)}
 else if(k==='head'){noise(t,.14,.6,'lowpass',2600,300,1,o);tone(t,.12,.16,'square',900,240,o)}
 else if(k==='metal'){tone(t,.12,.10,'triangle',2600+Math.random()*900,1900,o);noise(t,.05,.18,'highpass',4000,6000,1,o)}
 else if(k==='disc'){noise(t,.32,.30,'bandpass',900,3800,3,o);tone(t,.3,.05,'sine',1900,2600,o)}
 else if(k==='slice'){noise(t,.12,.55,'highpass',2600,5200,1,o);noise(t+.03,.16,.5,'lowpass',1400,240,1,o);tone(t,.35,.06,'sine',3100,3000,o)}
 else if(k==='ting'){tone(t,.5,.14,'sine',3400+Math.random()*500,3350,o);tone(t,.3,.07,'sine',5600,5500,o)}
 else if(k==='shat'){for(let i=0;i<6;i++)tone(t+i*.025*Math.random(),.25,.06,'sine',2600+Math.random()*3600,2500,o);noise(t,.2,.25,'highpass',5000,8000,1,o)}
 else if(k==='kuai'){[523,659,784,1047].forEach((f,i)=>tone(t+i*.11,.32,.16,'triangle',f,f,o))}
 else if(k==='boom'){noise(t,1.1,1.1,'lowpass',2600,60,.6,o);tone(t,.7,1,'sine',95,26,o);noise(t+.1,1.6,.25,'highpass',3000,7000,.5,o)}
 else if(k==='step')noise(t,.06,.07,'lowpass',900+Math.random()*400,260,1,o);
 else if(k==='splash'){noise(t,.2,.22,'bandpass',700,1900,1,o);noise(t+.05,.22,.12,'highpass',2600,1400,.7,o)}
 else if(k==='scream'){const s=X.createOscillator(),s2=X.createOscillator(),g=X.createGain(),f=X.createBiquadFilter();s.type=s2.type='sawtooth';s.frequency.setValueAtTime(260,t);s.frequency.exponentialRampToValueAtTime(880,t+.35);s.frequency.exponentialRampToValueAtTime(420,t+.8);s2.frequency.setValueAtTime(273,t);s2.frequency.exponentialRampToValueAtTime(940,t+.35);s2.frequency.exponentialRampToValueAtTime(390,t+.8);f.type='bandpass';f.frequency.value=1500;f.Q.value=1.4;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.5,t+.08);g.gain.exponentialRampToValueAtTime(.001,t+.85);s.connect(f);s2.connect(f);f.connect(g).connect(o);s.start(t);s2.start(t);s.stop(t+.9);s2.stop(t+.9);noise(t,.7,.3,'bandpass',1800,2600,1.5,o)}
 else if(k==='roll'){noise(t,.3,.24,'bandpass',420,1300,1.1,o);noise(t+.16,.2,.34,'lowpass',620,140,1,o);tone(t+.2,.14,.35,'sine',92,44,o)}
 else if(k==='slow'){tone(t,.9,.5,'sine',210,38,o,.01);noise(t,.8,.3,'bandpass',2600,240,2,o);tone(t+.02,.7,.07,'sine',1760,1720,o)}
 else if(k==='grab'){noise(t,.12,.4,'bandpass',900,2200,1.4,o);noise(t+.06,.10,.4,'lowpass',900,220,1,o)}
 else if(k==='crack'){noise(t,.10,.8,'lowpass',1500,170,1,o);tone(t,.13,.85,'sine',150,46,o);noise(t+.004,.035,.55,'bandpass',2300,1500,2.2,o);noise(t+.03,.03,.3,'bandpass',3100,1900,3,o)}
 else if(k==='stomp'){noise(t,.2,1,'lowpass',1100,90,.8,o);tone(t,.26,1,'sine',88,28,o);noise(t+.01,.09,.6,'bandpass',1900,700,1.6,o);noise(t+.07,.22,.3,'lowpass',700,160,1,o)}
 else if(k==='whoosh')noise(t,.17,.26,'bandpass',500,1500,1.2,o);
 else if(k==='punch'){noise(t,.10,.8,'lowpass',1300,160,1,o);tone(t,.13,.85,'sine',150,48,o)}
 else if(k==='ram'){noise(t,.16,.95,'lowpass',1700,120,.8,o);tone(t,.2,1,'sine',105,34,o);noise(t+.03,.12,.25,'bandpass',2600,1200,1,o)}
 else if(k==='crash'){noise(t,.4,.95,'lowpass',4200,140,.7,o);tone(t,.24,.8,'sine',90,30,o);for(let i=0;i<5;i++)tone(t+Math.random()*.14,.2,.09,'square',700+Math.random()*1900,500,o)}
 else if(k==='door'){noise(t,.05,.4,'bandpass',1500,700,2,o);noise(t+.24,.10,.7,'lowpass',900,120,1,o)}
 else if(k==='horn'){for(const f of[392,494]){const s=X.createOscillator(),g=X.createGain();s.type='sawtooth';s.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.10,t+.02);g.gain.setValueAtTime(.10,t+.45);g.gain.linearRampToValueAtTime(0,t+.52);s.connect(g).connect(o);s.start(t);s.stop(t+.55)}}
 else if(k==='phone'){for(let i=0;i<6;i++)tone(t+i*.09,.08,.12,'sine',i%2?1320:1056,i%2?1320:1056,o)}
 else if(k==='wood'){for(let i=0;i<7;i++){const d=Math.random()*.32;noise(t+d,.06,.5,'bandpass',500+Math.random()*1500,300,3,o);tone(t+d,.07,.22,'triangle',180+Math.random()*320,90,o)}for(let i=0;i<4;i++)tone(t+.1+Math.random()*.5,.3,.09,'sine',1500+Math.random()*1900,1400,o)}
 else if(k==='poweroff'){tone(t,1.3,.5,'sawtooth',120,22,o);noise(t,.12,.8,'lowpass',2200,200,1,o);noise(t+.3,1.4,.16,'bandpass',900,120,1,o)}
 else if(k==='poweron'){noise(t,.10,.7,'lowpass',1800,200,1,o);tone(t+.05,.9,.16,'sawtooth',50,122,o,.3)}
 else if(k==='buzz'){noise(t,.13,.3,'bandpass',3600,2600,5,o);tone(t,.12,.1,'square',120,118,o)}
 else if(k==='sting'){for(const f of[233,247,466,494,988,1047])tone(t,1.5,.13,'sawtooth',f,f*.96,o,.004);noise(t,.5,.5,'highpass',2400,5200,.7,o);tone(t,.9,.9,'sine',70,28,o)}
 else if(k==='whisper'){for(let i=0;i<5;i++)noise(t+i*.17+Math.random()*.05,.13,.30,'bandpass',2100+Math.random()*1700,1500,2.5,o)}
 else if(k==='heart'){tone(t,.13,.75,'sine',74,42,o,.012);tone(t+.19,.15,.5,'sine',62,36,o,.012)}
 else if(k==='tick'){tone(t,.05,.07,'sine',880,760,o);noise(t,.02,.05,'highpass',5000,6000,1,o)}
 else if(k==='empty')tone(t,.03,.16,'square',900,600,o);
 else if(k==='reload'){noise(t,.05,.3,'bandpass',2600,1500,2,o);noise(t+.38,.05,.35,'bandpass',1800,900,2,o);noise(t+.85,.06,.45,'bandpass',2400,1200,2,o);tone(t+.85,.05,.2,'square',500,240,o)}
 else if(k==='pick'){tone(t,.12,.2,'sine',660,662,o);tone(t+.1,.22,.2,'sine',990,992,o)}
 else if(k==='hurt'){tone(t,.2,.5,'sine',130,50,o);noise(t,.2,.4,'lowpass',900,180,1,o)}
 else if(k==='beep'){tone(t,.09,.12,'square',1180,1180,o)}
 else if(k==='groan'){const l=.9+Math.random()*.9,b=62+Math.random()*48,s=X.createOscillator(),s2=X.createOscillator(),g=X.createGain(),f=X.createBiquadFilter(),f2=X.createBiquadFilter();s.type='sawtooth';s2.type='sawtooth';s.frequency.setValueAtTime(b,t);s.frequency.linearRampToValueAtTime(b*1.35,t+l*.35);s.frequency.linearRampToValueAtTime(b*.7,t+l);s2.frequency.setValueAtTime(b*1.51,t);s2.frequency.linearRampToValueAtTime(b*.98,t+l);const lf=X.createOscillator(),lg=X.createGain();lf.frequency.value=19+Math.random()*9;lg.gain.value=b*.16;lf.connect(lg).connect(s.frequency);lf.start(t);lf.stop(t+l);f.type=f2.type='bandpass';f.frequency.setValueAtTime(420,t);f.frequency.linearRampToValueAtTime(720,t+l*.4);f.frequency.linearRampToValueAtTime(330,t+l);f.Q.value=4;f2.frequency.value=1150;f2.Q.value=6;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.55,t+.18);g.gain.linearRampToValueAtTime(.0001,t+l);s.connect(f);s2.connect(f);s.connect(f2);f.connect(g);f2.connect(g);g.connect(o);s.start(t);s2.start(t);s.stop(t+l);s2.stop(t+l)}
 else if(k==='siren'){const s=X.createOscillator(),g=X.createGain();s.type='triangle';for(let i=0;i<5;i++){s.frequency.setValueAtTime(430,t+i*1.6);s.frequency.linearRampToValueAtTime(820,t+i*1.6+.8);s.frequency.linearRampToValueAtTime(430,t+i*1.6+1.6)}g.gain.value=.10;s.connect(g).connect(o);s.start(t);s.stop(t+8)}}
let rot;export function heli(v){if(!X)return;if(!rot){const s=X.createBufferSource(),f=X.createBiquadFilter(),g=X.createGain(),l=X.createOscillator(),lg=X.createGain(),am=X.createGain();s.buffer=N;s.loop=true;f.type='lowpass';f.frequency.value=520;l.type='sawtooth';l.frequency.value=13;lg.gain.value=.5;am.gain.value=.5;l.connect(lg).connect(am.gain);g.gain.value=0;s.connect(f).connect(am).connect(g).connect(M);s.start();l.start();rot=g}rot.gain.value=snd.mute?0:v}

const LP={};export function loop(k,v,b=0){if(!X)return;let q=LP[k];if(!q){if(!v)return;const g=X.createGain();g.gain.value=0;g.connect(M);if(k==='saw'){const o=X.createOscillator(),o2=X.createOscillator(),n=X.createBufferSource(),f=X.createBiquadFilter(),ng=X.createGain(),og=X.createGain();o.type='sawtooth';o2.type='square';o.frequency.value=90;o2.frequency.value=180;n.buffer=N;n.loop=true;f.type='bandpass';f.frequency.value=2400;f.Q.value=2;ng.gain.value=.5;og.gain.value=.16;o.connect(og);o2.connect(og);og.connect(g);n.connect(f).connect(ng).connect(g);o.start();o2.start();n.start();q=LP[k]={g,o,o2,f}}else if(k==='eng'){const o=X.createOscillator(),o2=X.createOscillator(),f=X.createBiquadFilter();o.type='sawtooth';o2.type='square';f.type='lowpass';f.frequency.value=300;f.Q.value=1.5;o.connect(f);o2.connect(f);f.connect(g);o.start();o2.start();q=LP[k]={g,e:o,e2:o2,f}}else{const n=X.createBufferSource(),f=X.createBiquadFilter();n.buffer=N;n.loop=true;f.type='highpass';f.frequency.value=2600;n.connect(f).connect(g);n.start();q=LP[k]={g}}}
 const t=X.currentTime;q.g.gain.setTargetAtTime(snd.mute?0:v*(k==='saw'?.34:k==='eng'?.13+b*.08:.22),t,.03);if(q.e){const g=b*4.2,n=Math.min(3,g|0),f=46+(g-n)*52+n*9;q.e.frequency.setTargetAtTime(f,t,.07);q.e2.frequency.setTargetAtTime(f*.5,t,.07);q.f.frequency.setTargetAtTime(240+b*900,t,.1)}if(q.o){const f=70+v*250-b*90;q.o.frequency.setTargetAtTime(f,t,.05);q.o2.frequency.setTargetAtTime(f*2.02,t,.05);q.f.frequency.setTargetAtTime(1500+v*2600-b*1400,t,.05)}}

/* ---------- 人聲：每組一個 mp3，按時間表取一段播放 ---------- */
const VB={},VN={ph:null,zs:[],duck:0,n:0};export {VN,VB};
function vload(){let D;try{D=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,24000)}catch{D=X}for(const g in VO)fetch('./v/'+g+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>D.decodeAudioData(b)).then(b=>{VB[g]=b}).catch(()=>{})}
export const vlen=(g,t)=>VO[g]?.[t]?.[1]||0;
export function voice(g,t,p={}){const c=VO[g]?.[t],b=VB[g];if(!c||!b||!X||snd.mute)return null;const now=X.currentTime,ph=!!p.ph;VN.zs=VN.zs.filter(h=>h.e>now);if(ph)VN.ph?.x();else if(!p.pri&&VN.zs.length>1)return null;
 const s=X.createBufferSource(),q=X.createGain(),w=now+(p.d||0);s.buffer=b;q.gain.value=1;s.connect(q).connect(out({pan:p.pan||0,v:p.v??1}));s.start(w,Math.max(0,c[0]-.03),c[1]+.06);
 const h={e:w+c[1],g,t,live:()=>X.currentTime<h.e,x(){if(X.currentTime<h.e){q.gain.setTargetAtTime(0,X.currentTime,.03);try{s.stop(X.currentTime+.15)}catch{}}h.e=0;if(ph)VN.duck=0}};if(ph)VN.ph=h;else VN.zs.push(h);if(ph||p.pri)VN.duck=h.e;VN.n++;return h}
export function hush(){VN.ph?.x();for(const h of VN.zs)h.x();VN.zs=[];VN.duck=0}
