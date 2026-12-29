const projects = [
  ['LostLink','Campus lost and found','I built a way for students to report lost or found items with photos and location details. The first version used Java Servlets, JDBC and MySQL. I later moved the backend to Supabase.','JavaScript, Supabase, Java, MySQL','Lost-Link','https://lost-link-kappa.vercel.app/lostlink/index.html'],
  ['KanoonSaathi','Offline legal document analysis','I led architecture and natural language processing for a four-person team. The app breaks Indian contracts into clauses, flags potential risks and retrieves relevant statutory text. Documents stay on the user’s machine.','Python, NLP, retrieval-augmented generation','KanoonSaathi'],
  ['TeamFlow','Team task management','I built a shared Kanban board where teammates can track tasks as they change in real time. The application verifies email addresses with one-time codes and limits actions by team role.','Node.js, Express, MongoDB, JavaScript','TeamFlow'],
  ['LeadDesk Mini','Lead management','I connected a public enquiry form to a protected dashboard so administrators can review and manage incoming leads.','React, TypeScript, Express, Supabase, JWT','LeadDesk-Mini-Auth'],
  ['Ghost Corp','Discord community management','I split the Discord bot, API and dashboard into three apps with shared database code. Socket.IO keeps the dashboard updated as events happen.','TypeScript, Express, Socket.IO, Next.js, MongoDB, Redis','Ghost-Corporation','https://ghost-corp.vercel.app/'],
  ['DripTown','Online storefront','I built product browsing and category filters, integrated Razorpay checkout and added an admin interface so the store team can update the catalogue.','React, Node.js, Supabase, Razorpay','Drip-Town'],
  ['Krisha Event Co','Event services and enquiries','I built a responsive site for browsing event services and sending enquiries. I used Next.js server components and API routes, with Supabase for authentication and storage.','Next.js, React, TypeScript, Supabase, Tailwind CSS',null,'https://krisha-delta.vercel.app/'],
  ['Sonu Car Accessories','Automotive e-commerce','I built an accessories store with online payments and cash on delivery. The admin dashboard lets staff track stock and manage customer orders.','Product catalogue, checkout, order management',null,'https://sonucaraccessories.in/']
];
const $ = id => document.getElementById(id);
const marks = [
  '<path d="M26 32 38 20a12 12 0 0 1 17 17l-8 8a12 12 0 0 1-17 0M38 32 26 44A12 12 0 0 1 9 27l8-8a12 12 0 0 1 17 0" stroke-width="7" transform="rotate(90 32 32)"/>',
  '<path d="M32 6v49M16 56h32M6 16q13 4 26-4 13 8 26 4M13 18 3 40h20L13 18m38 0L41 40h20L51 18"/><path fill="currentColor" d="M3 40a10 8 0 0 0 20 0m18 0a10 8 0 0 0 20 0"/>',
  '<path fill="currentColor" stroke="none" d="M1 39 18 10h15L16 39zM12 55 38 10h15L27 55zm20 0 17-29h15L47 55z"/>'
];
function artwork(i,title){
  const lines = Array.from({length:22},(_,j)=>{
    const y=j*5;
    return '<path d="M-10 '+y+' Q85 '+(y-30)+' 200 '+(y-135)+' T430 '+y+'"/>';
  }).join('');
  return `<div class="art a${i}" aria-hidden="true">
    <svg class="pattern" viewBox="0 0 400 240" preserveAspectRatio="none">${lines}<g transform="rotate(180 200 120)">${lines}</g></svg>
    <svg viewBox="0 0 64 64">${marks[i]}</svg>${title}</div>`;
}
projects.forEach(([title,category],i)=>{
  const item=document.createElement('button');
  item.className=i<3?'card':'row';
  item.setAttribute('aria-haspopup','dialog');
  item.innerHTML=(i<3?artwork(i,title):'')+`<strong>${title}</strong><span>${category}</span><b>+</b>`;
  item.onclick=()=>openProject(projects[i]);
  $(i<3?'featured':'more').append(item);
});
const modal=document.querySelector('dialog');
function openProject([title,category,description,tech,repo,site]){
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
  modal.showModal();
}
$('close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal && !modal.matches(':hover')) modal.close()};
$('show').onclick=()=>{
  const hidden=$('more').hidden=!$('more').hidden;
  $('show').setAttribute('aria-expanded',String(!hidden));
  $('show').innerHTML=hidden?'View all projects <b>+</b>':'Show fewer <b>−</b>';
};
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
