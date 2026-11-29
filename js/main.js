/* main.js: page orchestration (nav, inspector, sideways scroll, landing, robot fabrication per section) */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduceSys=matchMedia('(prefers-reduced-motion: reduce)').matches,fm=document.documentElement.classList.contains('fm'),reduce=reduceSys&&!fm,sleep=ms=>new Promise(r=>setTimeout(r,ms)),root=document.documentElement,nav=$('#nav');
const {cl}=PF.u;
let fab3a,fab3b,fabs=[];
/* nav tint + active link follow the section under the viewport midline */
const links=$$('#nav a'),io0=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id));nav.style.setProperty('--ac',e.target.dataset.ac)}),{rootMargin:'-50% 0px -50% 0px'});
$$('section').forEach(s=>io0.observe(s));
/* diamond inspector panel */
const tiles=$$('.tile'),insp=$('#insp');
const show=t=>{insp.innerHTML=$('.det',t).innerHTML;if(t.dataset.gh)insp.insertAdjacentHTML('beforeend','<a class="gh" href="'+t.dataset.gh+'" target="_blank" rel="noopener">View on GitHub →</a>');tiles.forEach(x=>x.classList.toggle('on',x===t&&matchMedia('(hover:none)').matches))};
tiles.forEach(t=>{['mouseenter','focus','click'].forEach(ev=>t.addEventListener(ev,()=>show(t)));t.setAttribute('aria-label',$('.tt',t).textContent)});
/* sideways scroll: vertical scroll drives the row until the last tile shows, then the page continues */
const hs=$('#s3'),tr=$('#track'),pg=$('#pg');let tk=false;
const hscroll=()=>{tk=false;const r=hs.getBoundingClientRect(),p=Math.max(0,Math.min(1,-r.top/Math.max(1,hs.offsetHeight-innerHeight)));
 tr.style.transform=`translate3d(${-p*Math.max(0,tr.scrollWidth-innerWidth)}px,0,0)`;pg.style.width=p*100+'%';
 if(fab3b&&p>.3&&!fab3b.started)fab3b.play();fabs.forEach(f=>f.refresh())};
if(!reduce){addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(hscroll)}},{passive:true});addEventListener('resize',hscroll);hscroll()}
const spb=$('#spb');let sk2=false;addEventListener('scroll',()=>{if(!sk2){sk2=true;requestAnimationFrame(()=>{sk2=false;spb.style.transform=`scaleX(${cl(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))})`})}},{passive:true});
if(reduce){banner();return}
const landing=PF.initLanding({nav,root});
/* section headings reveal; the robots do the rest */
const rv=$$('#s2 .wrap>.box:first-child,#s2 .lede,#s3 .wrap>*');rv.forEach(e=>e.classList.add('rv'));
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('go');rio.unobserve(e.target)}}),{threshold:.3});rv.forEach(e=>rio.observe(e));
/* ---- robot fabrication per section ---- */
const f2=PF.makeFab({host:$('#s2'),els:$$('#s2 .tile'),order:[4,1,2,3,5,6,7,0,8],gaps:[[1,2],[3,4],[4,5],[6,7]],rows:[0,1,1,2,2,2,3,3,4],out:5,cols:[3,4,5],finish:true});
const sk=$$('#s3 .sk'),stick=$('#s3 .stick');stick.id='s3p';
fab3a=PF.makeFab({host:stick,els:sk.slice(0,4),order:[0,1,2,3],gaps:[[0,1],[1,2],[2,3]],rows:[0,0,0,0],out:2,cols:[0,1,2,3],finish:true,live:true});
fab3b=PF.makeFab({host:stick,els:sk.slice(4),order:[0,1,2,3],gaps:[],rows:[0,0,0,0],out:1,cols:[],finish:false,live:true});
const f4=PF.makeFab({host:$('#s4'),els:$$('#s4 .wrap>*'),order:[0,1,2,3,4],gaps:[],rows:[0,1,2,3,4],out:3,cols:[0],finish:true});
fabs=[f2,fab3a,fab3b,f4];
const map={s2:f2,s3p:fab3a,s4:f4},done={};
document.fonts.ready.then(()=>{const fio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting||done[e.target.id])return;done[e.target.id]=1;map[e.target.id].play()}),{threshold:.4});[$('#s2'),stick,$('#s4')].forEach(n=>fio.observe(n))});
addEventListener('resize',()=>fabs.forEach(f=>f.resize()));
const sb=document.createElement('button');sb.className='skipbtn';sb.type='button';sb.textContent='Skip animations · Esc';sb.addEventListener('click',()=>{dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));sb.remove()});document.body.append(sb);
addEventListener('keydown',e=>{if(e.key==='Escape'){sb.remove();landing.skip();fabs.forEach(f=>f.still())}});
})();

/* shown only when the visitor's device has "Reduce motion" on: lets them opt in to the animations */
function banner(){const d=document.createElement('div');d.className='mbar';d.setAttribute('role','status');
 d.innerHTML='<span>Animations are off because your device has "Reduce motion" turned on.</span><button type="button" id="mp">Play animations</button><button type="button" id="mx" aria-label="Dismiss">×</button>';document.body.append(d);
 d.querySelector('#mp').onclick=()=>{try{localStorage.setItem('pf-motion','on')}catch(e){}location.search='?motion=on'};d.querySelector('#mx').onclick=()=>d.remove()}
