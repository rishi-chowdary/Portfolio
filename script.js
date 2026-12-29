const projects = [
  ['LostLink','Campus lost and found','I built a way for students to report lost or found items with photos and location details. The first version used Java Servlets, JDBC and MySQL. I later moved the backend to Supabase.','JavaScript, Supabase, Java, MySQL','Lost-Link','https://lost-link-kappa.vercel.app/lostlink/index.html'],
  ['KanoonSaathi','Offline legal document analysis','I led architecture and natural language processing for a four-person team. The app breaks Indian contracts into clauses, flags potential risks and retrieves relevant statutory text. Documents stay on the user’s machine.','Python, NLP, retrieval-augmented generation','KanoonSaathi'],
  ['Ghost Corp','Discord community management','I split the Discord bot, API and dashboard into three apps with shared database code. Socket.IO keeps the dashboard updated as events happen.','TypeScript, Express, Socket.IO, Next.js, MongoDB, Redis','Ghost-Corporation','https://ghost-corp.vercel.app/'],
];
const $=id=>document.getElementById(id);
const modal=document.querySelector('dialog');
let current;
projects.forEach((project,i)=>{
  const button=document.createElement('button');
  button.className='card compact';
  button.setAttribute('aria-haspopup','dialog');
  button.innerHTML='<div aria-hidden="true" class="art" style="background:'+['#c3d7ff','#ebd0ad','#b8deca'][i]+'"><div class="stamp">'+['LL','KS','GC'][i]+'</div></div><div class="caption"><strong>'+project[0]+'</strong><span>'+project[1]+'</span></div><b aria-hidden="true">+</b>';
  button.onclick=()=>openProject(project);
  $('featured').append(button);
});
function openProject(p){current=p;const [title,category,description,tech,repo,site]=p;
  $('name').textContent=title;
  $('type').textContent=category;
  $('detail').textContent=description;
  $('stack').textContent=tech;
  $('links').replaceChildren();
  function link(label,url){
    const a=document.createElement('a');
    a.textContent=label;
    a.href=url;
    a.className='primary';
    $('links').append(a);
  }
  if(repo) link('GitHub repository','https://github.com/rishi-chowdary/'+repo);
  if(site) link('Visit site',site);
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;

}
$('close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal && !modal.matches(':hover')) modal.close()};
function menu(open){
  $('nav').classList.toggle('open',open);
  $('menu').setAttribute('aria-expanded',String(open));
}
$('menu').onclick=()=>menu(!$('nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const navLinks=[...$('nav').children];
function highlight(){
  const bottom=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2;
  const active=bottom?null:navLinks.filter(a=>$(a.hash.slice(1)).getBoundingClientRect().top<150).pop();
  navLinks.forEach(a=>a===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
addEventListener('scroll',highlight,{passive:true});
highlight();
$('next').onclick=()=>openProject(projects[(projects.indexOf(current)+1)%projects.length]);
function theme(dark){
  document.documentElement.classList.toggle('dark',dark);
  $('theme').setAttribute('aria-pressed',String(dark));
}
$('theme').onclick=()=>{
  const dark=!document.documentElement.classList.contains('dark');
  theme(dark);
  try{localStorage.setItem('dark',String(dark))}catch{}
};
try{theme(localStorage.getItem('dark')==='true')}catch{}
const time=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit'});
function clock(){$('clock').textContent=time.format(new Date())+' IST'}
clock();setInterval(clock,10000);
