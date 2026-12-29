const $=s=>document.querySelector(s), c=$('canvas'),ctx=c.getContext('2d'),motion=$('.motion')
let time=0,last=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches
function frame(){
 const w=c.clientWidth,h=c.clientHeight,m=innerWidth<=740,d=Math.min(2,devicePixelRatio)
 if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
 ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h)
 let start=m?-.12*w:w*(w<1000?.49:.42), width=w-start
 for(let j=0;j<106;j++){
 let v=j/105
 ctx.fillStyle=(document.documentElement.classList.contains("dark")?"rgba(117,167,255,":"rgba(41,85,255,")+(.34+.64*v)+')'
 ctx.beginPath()
 for(let i=0;i<=164;i++){
 let u=i/164,x=start+u*width, y=h*(.50+.34*(v-.5)+.21*Math.sin(6.9*u+3*v+time)+.13*Math.cos(10*u-3.3*v+time*.6)+.055*Math.sin(15*u+4*v-time))
 let r=(m?.95:1.65)*(.45+.62*v)*Math.min(1,3.5*u)
 ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,6.29)
 }
 ctx.fill()
 }
}
function loop(t){if(!playing)return;if(c.getBoundingClientRect().bottom>0&&t-last>45){last=t;time+=.009;frame()}requestAnimationFrame(loop)}
function state(){motion.textContent=playing?'Ⅱ':'▶';motion.setAttribute('aria-label',playing?'Pause animation':'Play animation')}
motion.onclick=()=>{playing=!playing;state();if(playing)requestAnimationFrame(loop)}
onresize=frame;state();frame();requestAnimationFrame(loop)
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('.links').classList.toggle('open'))
$('.links').onclick=()=>{$('.links').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
const projects=[
['HPL Auction','Cricket auction simulator','I built a practice auction for the Hill Country Indoor Premier League. A team owner can shortlist players, bid against nine simulated teams and track how retained players affect the remaining squad slots.','JavaScript · Supabase · Cloudflare Workers','','#361776'],
['Material Estimator','Construction planning tool','For my final-year project I built a tool to estimate ceiling and tile quantities and costs. A 2D layout helps users check the plan before comparing estimates across projects.','React · Node.js · Express · MongoDB · Canvas API','Material-Estimator-App--MEA-','#2052ec'],
['LinkupMe.lk','Marketplace prototype','I designed a responsive marketplace prototype for a Sri Lankan client. The demo shows how visitors can browse products and services, compare listings and explore opportunities on smaller screens.','UI design · Responsive web development · Prototyping','','#067469'],
['Ahamed Technologies','Client portal preview','My software services site combines interactive demos with a client portal for quotations, invoices and project tracking. In the preview, clients can submit bank transfer or cash references for admin review.','CRM · PDF generation · Payment verification','','#102445'],
['Ithikaf Registration','Registration system','A dedicated registration project for people taking part in Ithikaf. The public repository contains the implementation.','Registration workflows','ithikaf-registration','#6244ba'],
['Siva Saloon','Appointment management','As project manager and backend developer, I coordinated an Agile team and worked on authentication and appointment booking. When the client requested online payments, we adapted the booking flow.','Node.js · MongoDB · Agile','siva-saloon','#98405e'],
['Zeno Fuel Station','Inventory management','Our HND project brought fuel station inventory and reporting into one system so staff could track stock and review operations.','MongoDB · Express · React · Node.js','ZenoFuelStation_ITP','#224362'],
['MindMap','Android productivity app','An Android app that brings tasks and notes together so users can keep track of work and capture ideas in one place.','Kotlin · Android Studio','MindMap','#126666'],
['Math Quiz','Interactive math game','The quiz loads dynamic puzzles from the Banana API, checks answers immediately and tracks scores on a leaderboard.','MERN · REST APIs','IQ-Based-Math-Game','#5633a6']]
function art(i){
let bars=Array.from({length:13},(_,j)=>'<rect x="'+(105+j*15)+'" y="'+(179-(j*23%55))+'" width="10" height="'+(12+j*23%55)+'" rx="2" fill="#9155ff"/>').join('')
let body=[
'<g transform="rotate(-6 200 130)"><rect x="40" y="39" width="320" height="206" rx="12" fill="#100d26"/><text x="59" y="68" font-size="16" font-weight="bold">HPL  /  AUCTION</text><circle cx="291" cy="63" r="4" fill="#56f4aa"/><text x="301" y="67" font-size="10">LIVE</text><rect x="54" y="83" width="292" height="143" rx="7" fill="#231945"/><text x="74" y="109" font-size="12">Team budgets</text>'+bars+'<path d="M75 196H322" stroke="#937ddd"/></g>',
'<defs><pattern id="plan" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" stroke="white" opacity=".6" fill="none"/></pattern></defs><g transform="translate(200 138) scale(1 .58) rotate(45)" stroke="white"><rect x="-109" y="-109" width="218" height="218" fill="url(#plan)" stroke-width="4"/><path d="M-109 -12H16V-109M16 -12H109M-20 109V40H-109" stroke-width="7" fill="none"/><path d="M-125 -109V109M-132 -109h14M-132 109h14M-109 -125H109M109 -132v14M-109 -132v14"/></g><text x="206" y="36" font-size="12">6.0 m</text>',
'<g transform="rotate(7 200 130)"><rect x="92" y="25" width="216" height="330" rx="29" fill="white" stroke="#101a25" stroke-width="7"/><rect x="167" y="34" width="66" height="11" rx="6" fill="#101a25"/><text x="110" y="78" fill="#121f34" font-size="21" font-weight="bold">Linkup<tspan fill="#146ded">Me</tspan><tspan fill="#08845f">.lk</tspan></text><rect x="110" y="94" width="180" height="26" rx="12" fill="#edf1f6"/><text x="122" y="111" fill="#51607a" font-size="11">Search listings</text><rect x="110" y="133" width="180" height="78" rx="10" fill="#124bea"/><text x="123" y="165" font-size="16">Explore local</text><text x="123" y="186" font-size="16">services ↗</text><text x="110" y="239" font-size="14" fill="#161a26">Latest listings</text></g>'
][i]||'<text x="200" y="153" font-size="78" text-anchor="middle" font-weight="bold">'+['','','','AT','IR','SS','ZF','MM','IQ'][i]+'</text>'
return '<div aria-hidden="true" class="art" style="--bg:linear-gradient(130deg,'+['#b892ff','#719aff','#77edc8'][i%3]+','+projects[i][5]+')"><svg viewBox="0 0 400 258" fill="white" font-family="G,sans-serif">'+body+'</svg></div>'
}
const categories=[2,1,1,1,3,1,1,4,2]
let category=0,expanded=false
const dlg=$('dialog')
function render(){
$('.grid').innerHTML=projects.slice(0,expanded?9:3).map(([name,type],i)=>category && categories[i]!==category?'':'<button data-index="'+i+'" class="card">'+art(i)+'<h3>'+name+' <span>↗</span></h3><p>'+type+'</p></button>').join('')
document.querySelectorAll('.card').forEach((el,i)=>el.onclick=()=>{
let [title,type,desc,stack,repo]=projects[el.dataset.index]
$('dialog div').innerHTML='<div class="eyebrow">'+type+'</div><h2>'+title+'</h2><p>'+desc+'</p><p class="tags">'+stack+'</p>'+(repo?'<a class="btn" href="https://github.com/Ahamed-Rahman/'+repo+'">View on GitHub ↗</a>':'')
dlg.showModal()})
}
$('dialog button').onclick=()=>dlg.close()
$('#all').onclick=()=>{expanded=!expanded;$('#filters').hidden=!expanded;filterBy(0);$('#all').textContent=expanded?'Show featured ↑':'All projects (9) ↓';$('#all').setAttribute('aria-expanded',expanded);render()}
render()
const filters=[...document.querySelectorAll('#filters button')]
function filterBy(n){
 category=n
 filters.forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
}
filters.forEach((button,i)=>button.onclick=()=>{filterBy(i);render()})
const root=document.documentElement,theme=$('.theme')
function applyTheme(dark){
 root.classList.toggle('dark',dark)
 theme.setAttribute('aria-pressed',dark)
 theme.textContent=dark?'☀':'☾'
 frame()
}
try{applyTheme(localStorage.portfolioTheme==='dark')}catch{}
theme.onclick=()=>{
 applyTheme(!root.classList.contains('dark'))
 try{localStorage.portfolioTheme=root.classList.contains('dark')?'dark':'light'}catch{}
}
const copy=$('#copy')
copy.onclick=async()=>{
 try{
  await navigator.clipboard.writeText('ahamedwebsite2002@gmail.com')
  copy.textContent='Copied ✓'
 }catch{
  const range=document.createRange()
  range.selectNodeContents($('#contact a'))
  const sel=window.getSelection()
  sel.removeAllRanges();sel.addRange(range)
  copy.textContent='Select and copy the address'
 }
 setTimeout(()=>copy.textContent='Copy email',3000)
}
const links=[...document.querySelectorAll('.links a')]
function highlight(){
 let active=links.filter(a=>$(a.hash).getBoundingClientRect().top<150).pop()
 if(scrollY+innerHeight>=root.scrollHeight-3)active=links.at(-1)
 links.forEach(a=>a.classList.toggle('active',a===active))
}
addEventListener('scroll',highlight,{passive:true});highlight()
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && $('.links').classList.contains('open'))$('#menu').click()
})
document.addEventListener('click',e=>{
 if(!e.target.closest('nav') && $('.links').classList.contains('open'))$('#menu').click()
})
