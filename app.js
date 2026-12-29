const $=selector=>document.querySelector(selector)
const motion=$('.motion'), sculpture=$('.sculpture')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let playing=!reduced.matches
function animate(){
 sculpture.classList.toggle('paused',!playing)
 motion.textContent=playing?'Ⅱ':'▶'
 motion.setAttribute('aria-label',playing?'Pause animation':'Play animation')
}
reduced.onchange=()=>{playing=!reduced.matches;animate()}
motion.onclick=()=>{playing=!playing;animate()}
animate()
new IntersectionObserver(([entry])=>sculpture.classList.toggle('away',!entry.isIntersecting)).observe(sculpture)
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('.links').classList.toggle('open'))
$('.links').onclick=()=>{$('.links').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
const projects=[
['HPL Auction','Cricket auction simulator','I built a practice auction for the Hill Country Indoor Premier League. A team owner can shortlist players, bid against nine simulated teams and track how retained players affect the remaining squad slots.','JavaScript · Supabase · Cloudflare Workers','','#361776'],
['Material Estimator App','Final-year project · 2025','I built a MERN app that calculates ceiling panels, main tees, cross tees and wall angles from room dimensions. A 2D plan highlights tiles that need cutting. Users can enter prices, see costs update and compare saved projects on a dashboard.','React · Node.js · Express · MongoDB · Canvas API · JWT','Material-Estimator-App--MEA-','#2052ec'],
['LinkupMe.lk','Marketplace prototype','I designed a responsive marketplace prototype for a Sri Lankan client. The demo shows how visitors can browse products and services, compare listings and explore opportunities on smaller screens.','UI design · Responsive web development · Prototyping','','#067469'],
['Ahamed Technologies','Client portal preview','My software services site combines interactive demos with a client portal for quotations, invoices and project tracking. In the preview, clients can submit bank transfer or cash references for admin review.','CRM · PDF generation · Payment verification','','#102445'],
['Ithikaf Registration','Registration system','A dedicated registration project for people taking part in Ithikaf. The public repository contains the implementation.','Registration workflows','ithikaf-registration','#6244ba'],
['Siva Saloon Management System','Project manager & backend developer · 2025','I led a five-person Scrum team and built APIs for appointments, services and user accounts. The system checks availability when customers book, separates customer and admin access, and supports sandbox payments.','MERN · JWT · bcrypt · REST APIs','siva-saloon','#98405e'],
['Zeno Fuel Station Management System','Inventory & sales · 2023','I built modules for tracking fuel stock, recording sales and producing daily reports. The backend APIs keep inventory and transaction records together and reduce manual calculations.','React · Node.js · Express · MongoDB','ZenoFuelStation_ITP','#224362'],
['MindMap','Android notes app · 2023','I built a native Android app for creating, editing and organizing notes. Users can search notes and filter by category. Room keeps notes available locally between sessions.','Kotlin · Android Studio · XML · Room · MVVM','MindMap','#126666'],
['Math Quiz Game','Semester project · 2025','I built a timed quiz that loads questions from the Banana API and gives instant feedback. Players can sign in, save scores and compare results on a leaderboard.','React · Node.js · Express · MongoDB · REST APIs','IQ-Based-Math-Game','#5633a6']]
function art(i){
let bars=Array.from({length:10},(_,j)=>'<rect x="'+(89+j*22)+'" y="'+(179-(j*23%55))+'" width="10" height="'+(12+j*23%55)+'" rx="2" fill="#9155ff"/>').join('')
let body=[
'<g transform="rotate(-6 200 130)"><rect x="40" y="39" width="320" height="206" rx="12" fill="#100d26"/><text x="59" y="68" font-size="16" font-weight="bold">HPL  /  AUCTION</text><circle cx="291" cy="63" r="4" fill="#56f4aa"/><text x="301" y="67" font-size="10">LIVE</text><rect x="54" y="83" width="292" height="143" rx="7" fill="#231945"/><text x="74" y="109" font-size="12">Team budgets</text>'+bars+'<path d="M75 196H322" stroke="#937ddd"/></g>',
'<defs><pattern id="plan" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" stroke="white" opacity=".6" fill="none"/></pattern></defs><g transform="translate(200 138) scale(1 .58) rotate(45)" stroke="white"><rect x="-109" y="-109" width="218" height="218" fill="url(#plan)" stroke-width="4"/><path d="M-109 -12H16V-109M16 -12H109M-20 109V40H-109" stroke-width="7" fill="none"/><path d="M-125 -109V109M-132 -109h14M-132 109h14M-109 -125H109M109 -132v14M-109 -132v14"/></g><text x="206" y="36" font-size="12">6.0 m</text>',
'<g transform="rotate(7 200 130)"><rect x="92" y="25" width="216" height="330" rx="29" fill="white" stroke="#101a25" stroke-width="7"/><rect x="167" y="34" width="66" height="11" rx="6" fill="#101a25"/><text x="110" y="78" fill="#121f34" font-size="21" font-weight="bold">Linkup<tspan fill="#146ded">Me</tspan><tspan fill="#08845f">.lk</tspan></text><rect x="110" y="94" width="180" height="26" rx="12" fill="#edf1f6"/><text x="122" y="111" fill="#51607a" font-size="11">Search listings</text><rect x="110" y="133" width="180" height="78" rx="10" fill="#124bea"/><text x="123" y="165" font-size="16">Explore local</text><text x="123" y="186" font-size="16">services<i class="arrow" aria-hidden="true"></i></text><text x="110" y="239" font-size="14" fill="#161a26">Latest listings</text></g>'
][i]||illustration(i)
return '<div aria-hidden="true" class="art" style="--bg:linear-gradient(130deg,'+['#b892ff','#719aff','#77edc8'][i%3]+','+projects[i][5]+')"><svg viewBox="0 0 400 258" fill="white" font-family="G,sans-serif">'+body+'</svg></div>'
}
const categories=[2,1,1,1,3,1,1,4,2]
// Keep original indices stable for shared links, illustrations and demos.
const featured = [1, 5, 8, 7, 6]
const displayOrder = [...featured, 0, 2, 3, 4]
let category=0,expanded=false
const dlg=$('dialog')
function render(){
$('.grid').innerHTML=(expanded ? displayOrder : featured)
 .filter(i => !category || categories[i] === category)
 .map(i => {
   const [name, type] = projects[i]
   return '<button data-index="'+i+'" class="card">'+art(i)+'<h3>'+name+' <span>↗</span></h3><p>'+type+'</p></button>'
 }).join('')
document.querySelectorAll('.card').forEach(el=>el.onclick=()=>{
 const index=Number(el.dataset.index)
 history.pushState({fromCard:true},'', '#'+slugs[index])
 showProject(index)
})
}
const slugs=['hpl-auction','material-estimator','linkupme','ahamed-technologies','ithikaf','siva','zeno','mindmap','math-quiz']
function demo(i){
 if(i===0) return '<label>Retained players <select><option>1</option><option selected>2</option></select></label><label><input type="checkbox" checked> Owner plays</label><output></output>'
 if(i===1) return '<label>Room length (m)<input type="number" min="0.1" max="1000" step="any" value="6"></label><label>Width (m)<input type="number" min="0.1" max="1000" step="any" value="4"></label><output></output><small>Area only, using 50 × 50 cm tiles. Excludes cuts and waste.</small>'
 return ''
}
function showProject(i){
 const [title,type,desc,stack,repo]=projects[i]
 const preview=demo(i)
 $('dialog div').innerHTML='<div class="eyebrow">'+type+'</div><h2>'+title+'</h2><p>'+desc+'</p><p class="tags">'+stack+'</p>'+
 (preview?'<fieldset><legend>Interactive example</legend>'+preview+'</fieldset>':'')+
 (repo?'<a class="btn" href="https://github.com/Ahamed-Rahman/'+repo+'">View on GitHub<i class="arrow" aria-hidden="true"></i></a>':'')+
 '<button class="next">Next project →</button>'
 $('dialog .next').hidden = expanded && category > 0 && categories.filter(c => c === category).length === 1
 $('dialog .next').onclick=()=>{
  const order = expanded && category ? displayOrder.filter(id => categories[id] === category) : displayOrder
  const next = order[(order.indexOf(i)+1)%order.length]
  history.replaceState(history.state,'','#'+slugs[next])
  showProject(next)
 }
 if(preview){
  const panel=$('fieldset'),out=$('output')
  panel.oninput=()=>{
   const [a,b]=panel.querySelectorAll('input,select')
   if(i===0) out.textContent=(9-Number(a.value)-Number(b.checked))+' auction picks left in a squad of 9'
   else out.textContent=a.value&&b.value&&a.validity.valid&&b.validity.valid?Math.ceil(Number((a.value*b.value*4).toFixed(8))).toLocaleString()+' tiles required':'Enter dimensions between 0.1 and 1,000 m.'
  }
  panel.oninput()
 }
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
 $('dialog button').focus()
}
$('dialog button').onclick=()=>dlg.close()
dlg.onclose=()=>{
 if(slugs.includes(location.hash.slice(1))){
  if(history.state?.fromCard)history.back()
  else{history.replaceState(null,'','#projects');$('#projects').scrollIntoView()}
 }
}
function route(){
 const slug=location.hash.slice(1),i=slugs.indexOf(slug)
 if(i>=0){showProject(i);return}
 if(dlg.open)dlg.close()
 if(slug==='all-projects'){
  if(!expanded)$('#all').click()
  $('#projects').scrollIntoView()
 }
}
window.addEventListener('hashchange',route)
$('#all').onclick=()=>{expanded=!expanded;if(!expanded&&location.hash==='#all-projects')history.replaceState(null,'','#projects');$('#filters').hidden=!expanded;filterBy(0);$('#all').textContent=expanded?'Show featured ↑':'All projects (9) ↓';$('#all').setAttribute('aria-expanded',expanded);render()}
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

}
try{applyTheme(localStorage.portfolioTheme==='dark')}catch{}
theme.onclick=()=>{
 applyTheme(!root.classList.contains('dark'))
 try{localStorage.portfolioTheme=root.classList.contains('dark')?'dark':'light'}catch{}
}
const copy=$('#copy')
copy.onclick=async()=>{
 try{
  await navigator.clipboard.writeText('frahamed0720@gmail.com')
  copy.textContent='Copied ✓'
 }catch{
  const range=document.createRange()
  range.setStart($('#contact a').firstChild,0);range.setEnd($('#contact a').firstChild,'frahamed0720@gmail.com'.length)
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
window.addEventListener('resize', highlight)
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && $('.links').classList.contains('open'))$('#menu').click()
})
document.addEventListener('click',e=>{
 if(!e.target.closest('nav') && $('.links').classList.contains('open'))$('#menu').click()
})

route()

function illustration(i){
 const shapes=[
  '<rect x="122" y="49" width="156" height="160" rx="12"/><path d="M151 85h54m-54 28h98m-98 26h98m-98 28h48"/><path d="m221 168 10 10 22-25"/>',
  '<path d="M128 188v-69q0-42 72-78 72 36 72 78v69z"/><path d="M170 186v-47q0-21 30-36 30 15 30 36v47M107 188h186"/>',
  '<circle cx="153" cy="167" r="24"/><circle cx="247" cy="167" r="24"/><path d="m168 148 90-91M232 148l-90-91"/>',
  '<path d="M125 196h104M141 196V65h72v131m-71-77h70m1 15c59-30 8 57 47 48 17-4 9-47 9-77l-25-33"/><path d="M258 93v23h11"/>',
  '<rect x="129" y="60" width="142" height="138" rx="18"/><path d="m151 107 9 9 15-20m-24 58 9 9 15-20m20-36h51m-51 46h51"/>',
  '<path d="M148 54v52m-26-26h52m46 0h52M128 150l40 40m0-40-40 40m92-30h52m-52 21h52"/>'
 ]
 return '<g transform="rotate(-7 200 129)" fill="none" stroke="white" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"><circle cx="200" cy="129" r="112" fill="#051540" fill-opacity=".24" stroke-opacity=".22" stroke-width="1"/>'+shapes[i-3]+'</g>'
}
