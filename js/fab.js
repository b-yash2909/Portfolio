/* fab.js: the robot-arm fabrication system (datum, build, finishing). One instance per section. */
(function(){
const {cl,seg,ez,lp,lpp,sm,PI,TT}=PF.u;
const SPD=3.2; /* animation speed multiplier: 1 = original slow pace */
function makeFab(cfg){const host=cfg.host,els=cfg.els,ORDER=cfg.order,GAPS=cfg.gaps,ROW=cfg.rows,OUT=cfg.out;let FIN,END,P0,P1,started=false,cr;
 const cb=document.createElement('canvas'),cf=document.createElement('canvas');[cb,cf].forEach(c=>{c.className='fabc';c.setAttribute('aria-hidden','true');host.append(c)});cb.style.zIndex=0;cf.style.zIndex=4;
 const xb=cb.getContext('2d'),xf=cf.getContext('2d');
 const readSlots=()=>{cr=cb.getBoundingClientRect();return els.map(t=>{const r=t.getBoundingClientRect(),k=t.classList.contains('tile')&&t.matches(':hover')?1.3:1;return{x:r.left-cr.left+r.width/2,y:r.top-cr.top+r.height/2,w:r.width/k+12,h:r.height/k+12}})};
 const geom=()=>{bb=[Math.min(...slots.map(q=>q.x-q.w/2)),Math.min(...slots.map(q=>q.y-q.h/2)),Math.max(...slots.map(q=>q.x+q.w/2)),Math.max(...slots.map(q=>q.y+q.h/2))];DM=[[bb[0]-24,bb[1]-24],[bb[2]+24,bb[1]-24],[bb[0]-24,bb[3]+24],[bb[2]+24,bb[3]+24]]};
 els.forEach(e=>e.classList.add('fabbed'));
 const fail=err=>{console.warn('fab fallback',err);els.forEach(t=>{t.classList.add('pw');t.style.translate='';t.style.rotate=''});cb.remove();cf.remove()};
let W,H,L,aw,ts,bases,rest,park,mags,slots,eff,tasks,start=[],T=0,last=0,raf=0,bb,DM,ER,fix=[],nud=[],eng=[],cm=[0,0];
function measure(){const d=Math.min(2,devicePixelRatio||1),hr=host.getBoundingClientRect();W=Math.round(hr.width);H=Math.round(hr.height);[cb,cf].forEach(c=>{c.style.left='0';c.style.top='0';c.style.width=W+'px';c.style.height=H+'px';c.width=W*d;c.height=H*d});[xb,xf].forEach(x=>x.setTransform(d,0,0,d,0,0));
 L=Math.min(Math.max(W,H)*.5,540);aw=Math.max(16,Math.min(28,L*.05));
 bases=[[0,0],[W,0],[0,H],[W,H]];const m=[W/2,H/2];rest=bases.map(b=>lpp(b,m,.3));park=bases.map(b=>lpp(b,m,.07));mags=bases.map(b=>lpp(b,m,.14));
 slots=readSlots();
 ts=cl(slots[0].w/90,.7,1.25);tasks=[[],[],[],[]];ORDER.forEach((ti,j)=>{const a=j%4,s=1.7+Math.floor(j/4)*TT+a*.3;tasks[a].push({ti,s});start[ti]=s});
 const lastEnd=Math.max(...ORDER.map(ti=>start[ti]))+TT;FIN=cfg.finish?lastEnd-.5:1e9;END=cfg.finish?lastEnd+7:lastEnd+.6;P0=FIN+4.6;P1=FIN+6.2;geom();
 ER=els.map((_,i)=>!cfg.finish?[0,0,0]:i===OUT?[6,-5,3.4]:[(((i*37)%7)-3)*.8,(((i*53)%5)-2)*.9,(((i*29)%5)-2)*.5]);
 nud=[];let n=0;ORDER.forEach(ti=>{if(ti===OUT)return;const k=n%3,q=Math.floor(n/3),t=FIN+.9+q*.45;nud.push({a:[0,2,3][k],ti,t0:t});fix[ti]=t+.25;n++});fix[OUT]=FIN+3.4;
 eng=ORDER.map((ti,k)=>({a:k%2?3:0,ti,t0:FIN+3.3+k*.2,d:.38}))}
const screwPos=(ti,k)=>{const s=slots[ti];return[s.x+(k%2?1:-1)*(s.w/2-5),s.y+(k<2?-1:1)*(s.h/2-5)]};
/* one pick-place-screw cycle per tile. Times are seconds since the task started; every move uses a min-jerk profile */
const gapNow=(g,x)=>{const A=slots[g[0]],B=slots[g[1]],f=i=>ER[i][0]*(1-sm(seg(T,fix[i],fix[i]+.35)));return(B.x-B.w/2+f(g[1]))-(A.x+A.w/2+f(g[0]))};
function finT(a){for(const j of nud)if(j.a===a&&T>=j.t0-.2&&T<j.t0+.5){const q=slots[j.ti];return{p:[q.x,q.y],z:.3-.3*Math.sin(seg(T,j.t0+.1,j.t0+.4)*PI),tool:0,vac:0,spin:0,flip:0,busy:1}}
 if(a===1){for(let k=0;k<GAPS.length;k++){const t=FIN+.2+k*.45;if(T>=t-.15&&T<t+.5){const A=slots[GAPS[k][0]],B=slots[GAPS[k][1]];return{p:[(A.x+A.w/2+B.x-B.w/2)/2,A.y],z:.3,tool:2,jaw:gapNow(GAPS[k]),vac:0,spin:0,flip:0,busy:1}}}
  if(T>=P0-.2&&T<P1+.2){const u=sm(seg(T,P0,P1)),w=(bb[2]-bb[0]),h=(bb[3]-bb[1]),tri=Math.abs(((u*3)%2)-1);return{p:[bb[0]+w*(u*3%1<.5?tri:tri),bb[1]+h*u],z:0,tool:4,vac:0,spin:T*30,flip:0,busy:1}}}
 if(a===2&&T>=FIN+2.8&&T<FIN+4.0){const q=slots[OUT];return{p:[q.x,q.y],z:.25,tool:0,vac:0,spin:0,flip:0,busy:1}}
 for(const e of eng)if(e.a===a&&T>=e.t0-.12&&T<e.t0+e.d+.05){const q=slots[e.ti];return{p:[lp(q.x-q.w/2+8,q.x+q.w/2-8,seg(T,e.t0,e.t0+e.d)),q.y-q.h/2+5],z:.2,tool:3,vac:0,spin:0,flip:0,busy:1}}
 return null}
function target(a){if(T>=END-.6)return{p:lpp(rest[a],park[a],sm(seg(T,END-.6,END))),z:0,tool:0,vac:0,spin:0,flip:0,busy:0};if(T<1.4){const d=DM[a],u=sm(seg(T,.15,.8)),v=sm(seg(T,1,1.4));return{p:lpp(lpp(rest[a],d,u),rest[a],v),z:T>.8&&T<1?0:.3,tool:0,vac:0,spin:0,flip:0,busy:T>.15&&T<1.4?1:0}}
 if(T>=FIN-.3){const f=finT(a);if(f)return f}
 let k=null;for(const q of tasks[a])if(T>=q.s)k=q;
 if(!k)return{p:[rest[a][0]+Math.sin(T*1.3+a)*1.4,rest[a][1]+Math.cos(T*1.1+a*2)*1.4],z:0,tool:0,vac:0,spin:0,flip:0,busy:0};
 const tau=T-k.s,s=slots[k.ti],c=[s.x,s.y],mg=mags[a],o={z:0,tool:0,vac:0,spin:0,flip:0,busy:1,lamp:0};
 if(tau<.4){o.p=lpp(rest[a],mg,sm(tau/.4));o.z=.3}
 else if(tau<.55){o.p=mg;o.vac=sm(seg(tau,.4,.55))}
 else if(tau<.65){o.p=mg;o.vac=1;o.z=sm(seg(tau,.55,.65))}
 else if(tau<1.3){const u=sm(seg(tau,.65,1.3)),d=Math.hypot(c[0]-mg[0],c[1]-mg[1]),nx=-(c[1]-mg[1])/d,ny=(c[0]-mg[0])/d,arc=Math.sin(u*PI)*d*.08;o.p=[lp(mg[0],c[0],u)+nx*arc,lp(mg[1],c[1],u)+ny*arc];o.vac=1;o.z=1}
 else if(tau<1.5){o.p=c;o.vac=1;o.z=1-sm(seg(tau,1.3,1.5))}
 else if(tau<1.7){o.p=c;o.flip=2*PI*sm(seg(tau,1.5,1.7));o.vac=1-seg(tau,1.5,1.55)}
 else if(tau<2.78){const u=(tau-1.7)/.27,i=Math.min(3,Math.floor(u)),f=u-i,prev=i?screwPos(k.ti,i-1):c;o.p=lpp(prev,screwPos(k.ti,i),sm(seg(f,0,.35)));o.tool=1;o.flip=2*PI;o.spin=f>.35?T*50:0;o.lamp=f>.8?2:f>.35?1:0;o.z=f>.35?0:.25}
 else if(tau<TT){const u=sm(seg(tau,2.78,TT));o.p=lpp(screwPos(k.ti,3),rest[a],u);o.tool=1;o.flip=2*PI;o.z=.3}
 else{o.p=rest[a];o.busy=0}
 o.tool=o.flip>PI?1:0;return o}
const metal=(x,x0,y0,x1,y1)=>{const g=x.createLinearGradient(x0,y0,x1,y1);[[0,'#e7eaef'],[.4,'#9aa0ab'],[.6,'#c6cbd3'],[1,'#6c727d']].forEach(([o,c])=>g.addColorStop(o,c));return g};
function plate(x,cx,cy,w,h,sc=1,z=0){w*=sc;h*=sc;x.fillStyle=`rgba(0,0,0,${.36-.1*z})`;x.beginPath();x.roundRect(cx-w/2+3+9*z,cy-h/2+5+12*z,w,h,5);x.fill();
 x.fillStyle=metal(x,cx-w/2,cy-h/2,cx+w/2,cy+h/2);x.beginPath();x.roundRect(cx-w/2,cy-h/2,w,h,5);x.roundRect(cx-w/2+7*sc,cy-h/2+7*sc,w-14*sc,h-14*sc,3);x.fill('evenodd');
 x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=1;x.beginPath();x.roundRect(cx-w/2+.5,cy-h/2+.5,w-1,h-1,5);x.stroke()}
function screw(x,p,s){x.fillStyle='#0d0f13';x.beginPath();x.arc(p[0],p[1],3.6,0,7);x.fill();if(s<=0)return;
 x.fillStyle='#c8ccd4';x.beginPath();x.arc(p[0],p[1],3.1,0,7);x.fill();x.strokeStyle='#2b2f38';x.lineWidth=1.1;const a=s*PI*10;x.beginPath();x.moveTo(p[0]-Math.cos(a)*2.5,p[1]-Math.sin(a)*2.5);x.lineTo(p[0]+Math.cos(a)*2.5,p[1]+Math.sin(a)*2.5);x.stroke()}
/* two-link IK: elbow bends away from the screen center, like a SCARA arm */
function ik(b,t){const dx=t[0]-b[0],dy=t[1]-b[1],d=Math.min(Math.hypot(dx,dy),2*L-1),a=Math.atan2(dy,dx),c=Math.acos(d/(2*L));
 const e1=[b[0]+Math.cos(a+c)*L,b[1]+Math.sin(a+c)*L],e2=[b[0]+Math.cos(a-c)*L,b[1]+Math.sin(a-c)*L],m=[W/2,H/2];
 return{e:Math.hypot(e1[0]-m[0],e1[1]-m[1])>Math.hypot(e2[0]-m[0],e2[1]-m[1])?e1:e2,f:[b[0]+Math.cos(a)*d,b[1]+Math.sin(a)*d]}}
function link(a,b,w,shadow,z){const d=Math.hypot(b[0]-a[0],b[1]-a[1]),an=Math.atan2(b[1]-a[1],b[0]-a[0]);xf.save();xf.translate(a[0],a[1]);xf.rotate(an);
 if(shadow){xf.fillStyle=`rgba(0,0,0,${.3-.08*z})`;xf.rotate(-an);xf.translate(5+14*z,7+16*z);xf.rotate(an);xf.beginPath();xf.roundRect(-w*.5,-w*.5,d+w,w,w*.35);xf.fill();xf.restore();return}
 const g=xf.createLinearGradient(0,-w/2,0,w/2);[[0,'#7c828d'],[.16,'#e9ecf0'],[.5,'#c4c9d1'],[.86,'#8d939e'],[1,'#5f6570']].forEach(([o,c])=>g.addColorStop(o,c));
 xf.fillStyle=g;xf.beginPath();xf.roundRect(-w*.5,-w*.5,d+w,w,w*.35);xf.fill();xf.strokeStyle='rgba(0,0,0,.5)';xf.lineWidth=1;xf.stroke();
 xf.strokeStyle='rgba(0,0,0,.35)';xf.beginPath();xf.moveTo(d*.33,-w/2);xf.lineTo(d*.33,w/2);xf.moveTo(d*.7,-w/2);xf.lineTo(d*.7,w/2);xf.stroke();
 xf.fillStyle='#ff8a1f';xf.fillRect(d*.7+3,-w/2,w*.16,w);xf.fillStyle='#20232b';xf.beginPath();xf.arc(d*.33+8,-w*.28,1.6,0,7);xf.arc(d*.33+8,w*.28,1.6,0,7);xf.fill();xf.restore()}
function cap(p,r,lamp){const g=xf.createRadialGradient(p[0]-r*.35,p[1]-r*.35,r*.1,p[0],p[1],r);g.addColorStop(0,'#5a606b');g.addColorStop(1,'#1c1f26');xf.fillStyle=g;xf.beginPath();xf.arc(p[0],p[1],r,0,7);xf.fill();
 xf.strokeStyle='rgba(255,255,255,.25)';xf.lineWidth=1;xf.beginPath();xf.arc(p[0],p[1],r*.78,0,7);xf.stroke();xf.fillStyle='#9aa0ab';for(let i=0;i<6;i++){const q=i*PI/3;xf.beginPath();xf.arc(p[0]+Math.cos(q)*r*.6,p[1]+Math.sin(q)*r*.6,1.3,0,7);xf.fill()}
 if(lamp!==undefined){xf.fillStyle=lamp?'#ffb020':'#3ddc84';xf.beginPath();xf.arc(p[0],p[1],r*.2,0,7);xf.fill()}}
function cable(a,b,n,w){xf.strokeStyle='#14161b';xf.lineWidth=2.6;xf.beginPath();xf.moveTo(a[0]+n[0]*w,a[1]+n[1]*w);xf.quadraticCurveTo((a[0]+b[0])/2+n[0]*w*1.9,(a[1]+b[1])/2+n[1]*w*1.9,b[0]+n[0]*w,b[1]+n[1]*w);xf.stroke()}
function arm(a,o){const bs=bases[a],{e,f}=ik(bs,eff[a]),an=Math.atan2(f[1]-e[1],f[0]-e[0]),off=24*ts,dir=[Math.cos(an),Math.sin(an)],wr=[f[0]-dir[0]*off,f[1]-dir[1]*off],z=o.z;
 const jx=o.spin?Math.sin(T*90)*.7:0;
 link(bs,e,aw*1.25,1,z);link(e,wr,aw,1,z);
 xf.fillStyle='#262a32';xf.beginPath();xf.arc(bs[0],bs[1],aw*1.9,0,7);xf.fill();cap(bs,aw*1.55);
 link(bs,e,aw*1.25,0,z);const n1=ik(bs,eff[a]),nrm=(p,q)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1])||1;return[-(q[1]-p[1])/d,(q[0]-p[0])/d]};
 cable(bs,e,nrm(bs,e),aw*.78);link(e,wr,aw,0,z);cable(e,wr,nrm(e,wr),aw*.62);cap(e,aw*.95,o.busy);
 xf.save();xf.translate(f[0]+jx,f[1]);xf.rotate(an);const sc=ts;
 /* wrist cap, then the active tool. suction head for plates, nut runner for screws */
 xf.save();xf.rotate(-an);cap(wr,aw*.55);xf.restore();
 if(o.tool===2){const j=Math.max(6,Math.min(o.jaw||20,60));xf.fillStyle='#2a2e36';xf.fillRect(-26*sc,-6*sc,20*sc,12*sc);xf.fillStyle='#cfd3db';xf.fillRect(-6*sc,-j/2-3,10*sc,3);xf.fillRect(-6*sc,j/2,10*sc,3);xf.fillStyle='#4ad0ff';xf.beginPath();xf.arc(-20*sc,0,2*sc,0,7);xf.fill()}
 else if(o.tool===3){xf.fillStyle='#20232b';xf.beginPath();xf.roundRect(-30*sc,-6*sc,26*sc,12*sc,3);xf.fill();xf.fillStyle='#ff5a3c';xf.fillRect(-4*sc,-1.5*sc,6*sc,3*sc);xf.globalAlpha=.5;xf.beginPath();xf.arc(2*sc,0,6*sc,0,7);xf.fill();xf.globalAlpha=1}
 else if(o.tool===4){xf.fillStyle='#2a2e36';xf.fillRect(-26*sc,-5*sc,16*sc,10*sc);xf.fillStyle='#d9dde4';xf.beginPath();xf.arc(0,0,13*sc,0,7);xf.fill();xf.strokeStyle='#8a909b';xf.lineWidth=1.2;for(let i=0;i<5;i++){const q=o.spin*.2+i*PI*.4;xf.beginPath();xf.moveTo(0,0);xf.lineTo(Math.cos(q)*13*sc,Math.sin(q)*13*sc);xf.stroke()}}
 else if(!o.tool){xf.fillStyle='#2a2e36';xf.beginPath();xf.roundRect(-30*sc,-12*sc,28*sc,24*sc,3);xf.fill();xf.fillStyle='#454a55';xf.fillRect(-6*sc,-12*sc,6*sc,24*sc);
  for(let i=0;i<4;i++){const cx=(i%2?-8:-1)*sc,cy=(i<2?-6:6)*sc,r=4.6*sc*(1-.25*o.vac);xf.fillStyle='#0c0d10';xf.beginPath();xf.arc(cx,cy,r+1.2*sc,0,7);xf.fill();xf.fillStyle='#3a3e48';xf.beginPath();xf.arc(cx,cy,r*.65,0,7);xf.fill()}}
 else{const g=xf.createLinearGradient(0,-7*sc,0,7*sc);[[0,'#6e747f'],[.3,'#e2e5ea'],[1,'#5f6570']].forEach(([q,c])=>g.addColorStop(q,c));xf.fillStyle=g;xf.beginPath();xf.roundRect(-34*sc,-7*sc,28*sc,14*sc,3);xf.fill();
  xf.fillStyle='#20232b';xf.fillRect(-18*sc,-8*sc,6*sc,16*sc);xf.strokeStyle='#ff8a1f';xf.lineWidth=1.4;for(let i=0;i<3;i++){const x=-34*sc+((i*5+o.spin*.4)%14)*sc;xf.beginPath();xf.moveTo(x,-7*sc);xf.lineTo(x,7*sc);xf.stroke()}
  xf.fillStyle='#8a909b';xf.fillRect(-6*sc,-2*sc,6*sc,4*sc);xf.fillStyle=o.lamp===2?'#3ddc84':o.lamp===1?'#ffb020':'#555a64';xf.beginPath();xf.arc(-26*sc,0,1.8*sc,0,7);xf.fill()}
 xf.restore()}
const rail=(x,y,w,h,v)=>{xb.fillStyle=metal(xb,x,y,x+(v?0:w),y+(v?h:0));xb.fillRect(x,y,w,h);xb.strokeStyle='rgba(0,0,0,.55)';xb.lineWidth=1;xb.beginPath();for(let i=0;i<(v?h:w);i+=14){const l=i%70?3:6;if(v){xb.moveTo(x+w,y+i);xb.lineTo(x+w-l,y+i)}else{xb.moveTo(x+i,y+h);xb.lineTo(x+i,y+h-l)}}xb.stroke()};
const dim=(x0,y0,x1,y1,txt,al)=>{xf.strokeStyle=`rgba(74,208,255,${al})`;xf.fillStyle=xf.strokeStyle;xf.lineWidth=1;xf.beginPath();xf.moveTo(x0,y0);xf.lineTo(x1,y1);const v=x0===x1;[[x0,y0],[x1,y1]].forEach(p=>{xf.moveTo(p[0]-(v?5:0),p[1]-(v?0:5));xf.lineTo(p[0]+(v?5:0),p[1]+(v?0:5))});xf.stroke();xf.font='600 10px "IBM Plex Sans"';xf.textAlign='center';xf.fillText(txt,(x0+x1)/2,(y0+y1)/2-6)};
function draw(){xb.clearRect(0,0,W,H);xf.clearRect(0,0,W,H);const tg=[0,1,2,3].map(target),sw=Math.min(90,slots[0].w);
 /* dimension rails with a carriage that follows the work */
 rail(0,H-12,W,8,0);rail(W-12,0,8,H,1);const ax=eff.reduce((p,q)=>p+q[0],0)/4,ay=eff.reduce((p,q)=>p+q[1],0)/4;cm[0]=lp(cm[0]||ax,ax,.12);cm[1]=lp(cm[1]||ay,ay,.12);
 xb.fillStyle='#2a2e36';xb.fillRect(cm[0]-14,H-16,28,16);xb.fillRect(W-16,cm[1]-14,16,28);xb.fillStyle='#ffb020';xb.fillRect(cm[0]-3,H-14,6,3);xb.fillRect(W-14,cm[1]-3,3,6);xb.fillStyle='#aab0bb';xb.font='600 9px "IBM Plex Sans"';xb.textAlign='center';xb.fillText('X '+Math.round(cm[0]),cm[0],H-20);xb.textAlign='right';xb.fillText('Y '+Math.round(cm[1]),W-20,cm[1]+3);
 /* datum marks */
 const da=sm(seg(T,.2,.7))*.6;DM.concat([[ (bb[0]+bb[2])/2,(bb[1]+bb[3])/2 ]]).forEach(p=>{xb.strokeStyle=`rgba(255,138,31,${da})`;xb.lineWidth=1.2;xb.beginPath();xb.arc(p[0],p[1],7,0,7);xb.moveTo(p[0]-12,p[1]);xb.lineTo(p[0]+12,p[1]);xb.moveTo(p[0],p[1]-12);xb.lineTo(p[0],p[1]+12);xb.stroke()});
 /* plate magazines with a live count */
 if(T<END-.6)for(let a=0;a<4;a++){const m=mags[a],left=tasks[a].filter(q=>T-q.s<.55).length;xb.fillStyle='rgba(255,255,255,.05)';xb.strokeStyle='rgba(255,255,255,.14)';xb.beginPath();xb.roundRect(m[0]-sw/2-9,m[1]-sw/2-9,sw+18,sw+18,7);xb.fill();xb.stroke();
  for(let i=0;i<Math.min(3,left);i++)plate(xb,m[0]+i*1.2,m[1]-i*2.4,sw,sw);xb.fillStyle='#aab0bb';xb.font='600 10px "IBM Plex Sans"';xb.textAlign='left';xb.fillText('PLATES '+left,m[0]-sw/2-9,m[1]+sw/2+22)}
 const hl=sm(seg(T,P0,P1)),hx=bb[0]-60+(bb[2]-bb[0]+120)*hl,fade=1-sm(seg(T,FIN+3.0,FIN+3.4));
 els.forEach((t,i)=>{const tau=T-start[i],s=slots[i],a=ORDER.indexOf(i)%4;if(tau<0)return;
  const fx=sm(seg(T,fix[i],fix[i]+.35)),ox=ER[i][0]*(1-fx),oy=ER[i][1]*(1-fx),ro=ER[i][2]*(1-fx);
  if(tau>=1.5){const v=Math.sin((tau-1.5)*55)*Math.exp(-(tau-1.5)*16)*1.3;
   xb.save();xb.translate(s.x+ox,s.y+oy+v);xb.rotate(ro*PI/180);plate(xb,0,0,s.w,s.h);
   for(let k=0;k<4;k++){const q=screwPos(i,k);screw(xb,[q[0]-s.x,q[1]-s.y],sm(seg(tau,1.7+k*.27+.1,1.7+(k+1)*.27)))}
   const g=sm(seg(tau,2.95,3.2));if(g>0){xb.strokeStyle=`rgba(255,59,59,${g})`;xb.lineWidth=2;xb.beginPath();xb.roundRect(-s.w/2+7,-s.h/2+7,s.w-14,s.h-14,3);xb.stroke()}
   const e=eng[ORDER.indexOf(i)],pr=sm(seg(T,e.t0,e.t0+e.d)),lab='SEC 02·0'+(i+1);xb.font='600 6.5px "IBM Plex Sans"';xb.textAlign='left';const tw=xb.measureText(lab).width;
   if(pr>0){xb.save();xb.beginPath();xb.rect(-s.w/2+7,-s.h/2,tw*pr+1,10);xb.clip();xb.fillStyle='rgba(30,34,42,.9)';xb.fillText(lab,-s.w/2+9,-s.h/2+5.2);xb.restore()}
   if(hl>0&&hl<1){xb.save();xb.beginPath();xb.roundRect(-s.w/2,-s.h/2,s.w,s.h,5);xb.roundRect(-s.w/2+7,-s.h/2+7,s.w-14,s.h-14,3);xb.clip('evenodd');xb.rotate(-ro*PI/180);xb.translate(-s.x-ox,-s.y-oy);
    const gr=xb.createLinearGradient(hx-45,0,hx+45,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,'rgba(255,255,255,.85)');gr.addColorStop(1,'rgba(255,255,255,0)');xb.fillStyle=gr;xb.globalCompositeOperation='lighter';xb.fillRect(hx-45,s.y-s.h,90,s.h*2);xb.restore()}
   xb.restore();
   t.style.translate=ox||oy?`${ox}px ${oy}px`:'';t.style.rotate=ro?ro+'deg':'';
   /* vision check: a scan line, then a flag on the outlier until the arm re-seats it */
   const ss=FIN+2.5+ROW[i]*.14,sc=sm(seg(T,ss,ss+.4));if(sc>0&&sc<1){xf.strokeStyle='rgba(90,255,170,.85)';xf.lineWidth=1.5;const y=s.y-s.h/2+7+sc*(s.h-14);xf.beginPath();xf.moveTo(s.x-s.w/2+7,y);xf.lineTo(s.x+s.w/2-7,y);xf.stroke()}
   if(i===OUT&&T>ss+.3&&T<fix[i]+.5){xf.strokeStyle=Math.floor(T*6)%2?'#ff3b3b':'rgba(255,59,59,.4)';xf.lineWidth=2;xf.strokeRect(s.x-s.w/2-3,s.y-s.h/2-3,s.w+6,s.h+6);xf.fillStyle='#ff3b3b';xf.fillRect(s.x+s.w/2-34,s.y-s.h/2-17,38,13);xf.fillStyle='#fff';xf.font='600 9px "IBM Plex Sans"';xf.textAlign='center';xf.fillText('Δ 6.0px',s.x+s.w/2-15,s.y-s.h/2-7)}
   if(T>ss+.45&&(i!==OUT||T>fix[i]+.4)){xf.strokeStyle=`rgba(90,255,170,${Math.min(1,(T-ss-.45)*3)})`;xf.lineWidth=2;xf.beginPath();xf.moveTo(s.x+s.w/2-12,s.y+s.h/2-8);xf.lineTo(s.x+s.w/2-8,s.y+s.h/2-4);xf.lineTo(s.x+s.w/2-1,s.y+s.h/2-13);xf.stroke()}}
  else if(tau>=.55){plate(xf,eff[a][0],eff[a][1],s.w,s.h,1+.06*tg[a].z,tg[a].z)}});
 /* laser level lines */
 if(T>FIN+.3&&fade>0){const la=.7*fade,rows=[...new Set(slots.map(q=>Math.round(q.y)))],cols=(cfg.cols||[]).map(i=>slots[i].x);xf.lineWidth=1;
  rows.forEach((y,r)=>{const u=sm(seg(T,FIN+.4+r*.12,FIN+1.1+r*.12));xf.strokeStyle=`rgba(255,70,70,${la})`;xf.beginPath();xf.moveTo(bb[0]-30,y);xf.lineTo(lp(bb[0]-30,bb[2]+30,u),y);xf.stroke()});
  cols.forEach((x,c)=>{const u=sm(seg(T,FIN+.6+c*.15,FIN+1.3+c*.15));xf.strokeStyle=`rgba(255,70,70,${la})`;xf.beginPath();xf.moveTo(x,bb[1]-30);xf.lineTo(x,lp(bb[1]-30,bb[3]+30,u));xf.stroke()})}
 /* caliper readouts converge on the design gap as els are aligned */
 if(T>FIN+.1&&T<FIN+3.6)GAPS.forEach((g,k)=>{if(T<FIN+.2+k*.45)return;const A=slots[g[0]],B=slots[g[1]],f=i=>ER[i][0]*(1-sm(seg(T,fix[i],fix[i]+.35))),al=1-sm(seg(T,FIN+3.1,FIN+3.6));
  dim(A.x+A.w/2+f(g[0]),A.y,B.x-B.w/2+f(g[1]),A.y,gapNow(g).toFixed(1)+' px',al)});
 const dl=sm(seg(T,FIN+.2,FIN+.9));if(dl>0){dim(bb[0],bb[3]+30,bb[2],bb[3]+30,Math.round(bb[2]-bb[0])+' px',dl*.85);dim(bb[0]-30,bb[1],bb[0]-30,bb[3],Math.round(bb[3]-bb[1])+' px',dl*.85)}
 /* engraving laser glow */
 eng.forEach(e=>{const pr=seg(T,e.t0,e.t0+e.d);if(pr>0&&pr<1){const s=slots[e.ti];xf.fillStyle='rgba(255,90,60,.9)';xf.beginPath();xf.arc(lp(s.x-s.w/2+8,s.x+s.w/2-8,pr),s.y-s.h/2+5,2.2,0,7);xf.fill()}});
 for(let a=0;a<4;a++)arm(a,tg[a]);return tg}
function frame(now){try{frame0(now)}catch(err){fail(err)}}
 function frame0(now){if(cfg.live){slots=readSlots();geom()}const dt=Math.min(.05,(now-last)/1000);last=now;T+=dt*SPD;const kk=T<.5?10:44;
 for(let a=0;a<4;a++)eff[a]=lpp(eff[a],target(a).p,1-Math.exp(-dt*kk));
 draw();els.forEach((t,i)=>t.classList.toggle('pw',T-start[i]>=2.95));
 if(T<END)raf=requestAnimationFrame(frame)}
function play(){try{play0()}catch(err){fail(err)}}
 function play0(){cancelAnimationFrame(raf);measure();eff=bases.map(b=>[...b]);els.forEach(t=>t.classList.remove('pw'));last=performance.now();T=0;cm=[0,0];els.forEach(t=>{t.style.translate='';t.style.rotate=''});raf=requestAnimationFrame(frame)}
function still(){try{still0()}catch(err){fail(err)}}
 function still0(){measure();T=END+1;cm=[W/2,H/2];eff=park.map(r=>[...r]);draw();els.forEach(t=>t.classList.add('pw'))}

 return{play(){started=true;play()},still(){started=true;still()},resize(){if(started)(T>=END?still():play())},refresh(){if(cfg.live&&started&&T>=END){slots=readSlots();geom();draw()}},get started(){return started}}}

PF.makeFab=makeFab;
})();
