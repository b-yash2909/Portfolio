/* landing.js: gibberish decode, slide-ins and the name language morph */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],sleep=ms=>new Promise(r=>setTimeout(r,ms));
window.PF=window.PF||{};
PF.initLanding=function({nav,root}){
/* ---- landing: gibberish decode, slide-ins, language morph ---- */
const SCR=[[0x905,0x939],[0x3041,0x3096],[0x30A1,0x30FA],[0xAC00,0xD7A3],[0x4E00,0x9FA5],[0x410,0x44F],[0x391,0x3C9],[0x621,0x64A],[0xE01,0xE2E],[0x5D0,0x5EA]];
const rg=()=>{const [a,b]=SCR[Math.random()*SCR.length|0];return String.fromCodePoint(a+(Math.random()*(b-a)|0))};
const hero=$('#s1'),gc=$('#gc'),gx=gc.getContext('2d'),g1=$('.g1'),nm=$('#nm'),tabs=[...$('#langs').children];
const NAMES=['Yash Bhardwaj','यश भारद्वाज','ヤシュ・バールドワージ','야시 바르드와지'];
const tn=[],tw=document.createTreeWalker(g1,NodeFilter.SHOW_TEXT);let nd;while(nd=tw.nextNode())if(nd.nodeValue.trim())tn.push({n:nd,s:nd.nodeValue,th:[...nd.nodeValue].map(()=>Math.random()*.9)});
let gW,gH,cs,gcols,grows,cells,t=1,gt0=performance.now(),fr=0,decoded=false,gen=0;
const cell=i=>{const x=(i%gcols)*cs,y=Math.floor(i/gcols)*cs;gx.clearRect(x,y,cs,cs);gx.fillStyle=Math.random()<.08?'rgba(255,59,59,.9)':'rgba(220,224,240,.36)';gx.fillText(cells[i],x+cs/2,y+cs/2)};
const gsize=()=>{const d=Math.min(2,devicePixelRatio||1),r=hero.getBoundingClientRect();gW=r.width;gH=r.height;gc.width=gW*d;gc.height=gH*d;gx.setTransform(d,0,0,d,0,0);
 cs=gW<600?17:22;gcols=Math.ceil(gW/cs);grows=Math.ceil(gH/cs);cells=Array.from({length:gcols*grows},rg);gx.font=cs*.8+'px "Noto Sans Devanagari","Noto Sans JP","Noto Sans KR",sans-serif';gx.textBaseline='middle';gx.textAlign='center';for(let i=0;i<cells.length;i++)cell(i)};
const flicker=()=>{for(let k=0;k<cells.length*.05;k++){const i=Math.random()*cells.length|0;cells[i]=rg();cell(i)}};
const scr=()=>tn.forEach(o=>{o.n.nodeValue=[...o.s].map((c,i)=>/\s/.test(c)||t<o.th[i]?c:rg()).join('')});
const morph=(to,ms)=>new Promise(res=>{const n=Math.max([...nm.textContent].length,[...to].length),th=Array.from({length:n},(_,i)=>i/n*.6+Math.random()*.4),s=performance.now(),tt=[...to];
 (function f(now){const p=Math.min(1,(now-s)/ms);let o='';for(let i=0;i<n;i++)o+=p>=th[i]?(tt[i]||''):rg();nm.textContent=o;if(p<1)requestAnimationFrame(f);else{nm.textContent=to;res()}})(s)});
async function cycle(g){let i=0;while(g===gen){await sleep(2200);while(document.hidden)await sleep(500);if(g!==gen)return;i=(i+1)%NAMES.length;tabs.forEach((x,k)=>x.classList.toggle('on',k===i));await morph(NAMES[i],1100)}}
function finishDecode(){tn.forEach(o=>o.n.nodeValue=o.s);gc.style.opacity=0;hero.style.setProperty('--t',0);g1.removeAttribute('aria-busy');decoded=true;g1.classList.add('live');cycle(++gen)}
function gloop(now){try{gloop0(now)}catch(e){console.warn(e);finishDecode()}}
function gloop0(now){const p=Math.min(1,(now-gt0)/7000);t=Math.pow(1-p,1.7);hero.style.setProperty('--t',t.toFixed(3));gc.style.opacity=Math.pow(t,.55);
 if(t>.004){if(fr++%2===0)flicker();if(fr%3===0)scr();requestAnimationFrame(gloop)}else finishDecode()}
const slide=$$('#s1 [data-in]');
slide.forEach(el=>{const r=el.getBoundingClientRect(),d=el.dataset.in;el.style.setProperty('--dx',(d==='left'?-(r.right+40):d==='right'?innerWidth-r.left+40:0)+'px');el.style.setProperty('--dy',(d==='bottom'?innerHeight-r.top+40:d==='top'?-(r.bottom+40):0)+'px')});
root.classList.replace('no-js','js');g1.setAttribute('aria-busy','true');
document.fonts.ready.then(()=>{try{gsize();scr()}catch(e){console.warn(e)}gt0=performance.now();requestAnimationFrame(gloop);
 nav.classList.add('dot');setTimeout(()=>nav.classList.remove('dot'),700);
 setTimeout(()=>slide.forEach((el,i)=>setTimeout(()=>el.classList.add('go'),i*150)),1200)});
addEventListener('resize',()=>{if(!decoded)gsize()});
let pq=false;addEventListener('pointermove',e=>{if(!decoded||pq)return;pq=true;requestAnimationFrame(()=>{pq=false;hero.style.setProperty('--px',(e.clientX/innerWidth-.5).toFixed(3));hero.style.setProperty('--py',(e.clientY/innerHeight-.5).toFixed(3))})});

return{skip(){if(!decoded)gt0=-1e9}}};
})();
