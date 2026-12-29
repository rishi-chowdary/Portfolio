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
const groups=['Full stack','AI & automation','Full stack','Full stack','AI & automation','Full stack','Websites','Websites'];
projects.forEach((p,i)=>p[6]=groups[i]);
projects[3][7]='LeadDesk-Mini';
projects[5][5]='https://driptown.in/';
function add(group, rows){
  rows.forEach(([name,brief,story,stack,repo,site,other])=>projects.push([name,brief,story,stack,repo,site,group,other]));
}
add('Full stack',[
 ['RetailPulse','Inventory and point of sale','I connected checkout, stock deductions and receipt creation in one database transaction. Staff can record deliveries and sales, while managers review returns and profit reports.','Next.js, TypeScript, Express, MongoDB','Retail-Inventory-System-Task-2','https://retail-inventory-system-task-2.vercel.app/'],
 ['Savor POS','Restaurant and kitchen orders','I built the order flow between a restaurant counter and its kitchen. Staff can place orders and track their progress, with a Node.js API coordinating changes.','Next.js, TypeScript, Node.js, Express, MongoDB','Restaurent-pos-Task-1','https://restaurent-pos-task-1.vercel.app/'],
 ['Ira','Student lending prototype','I designed a student lending prototype around borrower verification, loan requests and repayment tracking. The two repositories document different iterations.','Node.js, authentication, repayment tracking','Ira',null,'Team-Sprint'],
 ['FitDesk','Gym management · In development','I’m building a system for gym owners to manage members and attendance. My work so far focuses on sign-in, sessions and staff permissions.','Node.js, PostgreSQL, Docker'],
 ['Student Records','Student management','I modelled student records in SQLAlchemy and connected them to a Python web app with routes for managing entries.','Python, Flask, SQLAlchemy','Student-mgmt'],
 ['Hospital Management','Hospital administration project','An early management system project. The repository contains the original source archive.','Hospital management, application development','HOSPITAL-MANAGEMENT-']
]);
add('Engineering',[
 ['The Untested API','API testing and maintenance','I worked with an existing task API, writing tests for request handling and investigating failures before changing the implementation.','Node.js, Express, Jest, Supertest','Take-Home-Assignment-The-Untested-API'],
 ['Android Remote Lab','Device testing · In development','I paired an Android test device with a local FastAPI service and wrote automated checks for the pairing and session flows.','Android, ADB, Python, FastAPI'],
 ['Financial OS','Financial records · In development','I’m working on a double-entry ledger with transaction imports, background jobs and an audit trail. The design separates company records and user permissions.','FastAPI, PostgreSQL, Redis, Alembic, Docker'],
 ['YouTube Channel Reporter','Browser interface prototype','A standalone browser interface exploring how to collect a channel URL and a report reason in one form.','HTML, CSS, JavaScript','sgff']
]);
add('Websites',[
 ['Saikiran Digitals','Photography portfolio','A portfolio site for a photography studio, organised around its visual work and services.','Web design, responsive layout','Saikiran-Digitals'],
 ['Bina Aircon','Local services website','I organised AC repair services around the areas the business serves in Noida and added page metadata for local search.','HTML, CSS, local SEO'],
 ['Personal Portfolio','The site you’re viewing','I built this site with native HTML, CSS and JavaScript. Project data lives in a local catalogue, so search and filtering work without API requests.','HTML, CSS, JavaScript, Vercel','Portfolio'],
 ['Login Page','Sign-in interface study','An early interface exercise focused on the sign-in screen. The original project is available as an archive.','Interface design','LOGINPAGE']
]);
add('AI & automation',[
 ['AI Receptionist','Voice scheduling prototype','I connected speech recognition to an appointment workflow so callers could ask common questions and request a time slot.','Whisper, ElevenLabs, React'],
 ['Gemini Chatbot','Conversational assistant','I built a chat service that keeps context across follow-up questions in the same conversation.','Python, FastAPI, Gemini API'],
 ['SunBuzz AI','Chatbot project','A chatbot project from my SunBuzz work. The repository contains the original project archive.','Conversational AI','Chatbot'],
 ['Email Automation','Inbox organisation','I built a workflow to categorise incoming messages and draft replies using the email context.','Node.js, OpenAI, Nodemailer'],
 ['AI Calling Bot','Voice automation prototype','I explored how speech transcription and synthesis can support a short lead-verification conversation.','Python, Twilio, Deepgram']
]);
add('Data analysis',[
 ['Retail Profitability','Margin and demand analysis','I used SQL to calculate margins by subcategory and explored seasonal demand and inventory patterns in Python and Tableau.','SQL, Pandas, Seaborn, Tableau','Elevate-Labs-Projects'],
 ['YouTube Trends','Trending video analytics','I built a Tableau dashboard for exploring trends in video engagement and comparing videos across categories.','Tableau, data visualisation','Elevate-Labs-Projects'],
 ['Mall Customers','Customer data preparation','I cleaned customer segmentation data and checked inconsistent values before analysis.','Data cleaning, preprocessing','data-cleaning-task1'],
 ['Amazon Reviews','Customer review storytelling','I explored product reviews and assembled a Tableau story to communicate patterns in customer feedback.','Tableau, exploratory analysis','Data-Visualization-and-Storytelling---Task-2'],
 ['Walmart Sales','Interactive retail dashboard','I turned Walmart sales records into a dashboard for exploring retail performance across different parts of the dataset.','Tableau, data visualisation','Task-3-'],
 ['E-commerce SQL','Online shopping data analysis','I queried a relational e-commerce dataset to investigate order and customer activity.','SQL, relational databases','Task-4'],
 ['Titanic Explorer','Passenger data analysis','I explored missing values and compared survival patterns across passenger groups in the Titanic dataset.','Python, exploratory data analysis','Task-5'],
 ['Monthly Sales Trends','Revenue and order volume','I grouped transactions by month in PostgreSQL to compare revenue changes with shifts in order volume.','PostgreSQL, SQL','TASK-6'],
 ['Product Revenue','Sales reporting in Python','I queried SQLite for product-level revenue and plotted the results in a bar chart.','Python, SQLite, Matplotlib','Task-7'],
 ['Superstore Sales','Regional sales dashboard','I built a Tableau dashboard to compare Superstore sales by product category, region and time period.','Tableau, dashboard design','Task-8']
]);
const order=['RetailPulse','KanoonSaathi','Savor POS','LostLink','Ghost Corp','Krisha Event Co','TeamFlow','DripTown','Retail Profitability'];
const rank=p=>order.includes(p[0])?order.indexOf(p[0]):100;
projects.sort((a,b)=>rank(a)-rank(b));
const $=id=>document.getElementById(id);
const palette=['#c3d7ff','#ebd0ad','#b8deca','#d9cbf6','#ffbfa8','#c4e1ea'];
const art=[
 '<div class="window"><label>RetailPulse</label><small>Sales overview</small><div class="bars">'+[23,44,32,64,51,80,55,92,69,98,82,100].map(h=>'<i style="height:'+h+'%"></i>').join('')+'</div></div>',
 '<div class="paper"><label>§ &nbsp; KanoonSaathi</label><small>Service Agreement</small><div></div><mark>Termination clause</mark><div></div></div>',
 '<div class="kitchen"><label>Savor <i>POS</i></label><small>Kitchen orders</small><div><b>Table 04<br><em>Preparing</em></b><b>Table 07<br><em>Ready</em></b></div></div>'
];
function visual(p){
  const i=projects.indexOf(p);
  if(i<3)return art[i];
  const initials=p[0].match(/[A-Z]/g)?.slice(0,2).join('')||p[0][0];
  return '<div class="stamp">'+initials+'</div>';
}
let group='All',limit=9,matched=[],current;
for(const g of ['All','Full stack','Websites','AI & automation','Data analysis','Engineering']){
  const b=document.createElement('button');
  b.textContent=g;
  b.onclick=()=>{group=g;limit=9;render()};
  $('filters').append(b);
}
function render(){
  const words=$('query').value.trim().toLowerCase().split(/\s+/);
  matched=projects.filter(p=>(group==='All'||p[6]===group)&&words.every(w=>p.join(' ').toLowerCase().includes(w)));
  for(const b of $('filters').children)b.setAttribute('aria-pressed',String(b.textContent===group));
  $('featured').replaceChildren();
  $('results').textContent=matched.length?matched.length+' project'+(matched.length===1?'':'s'):'No matches. Try another project name or technology.';
  matched.slice(0,limit).forEach(p=>{
    const i=projects.indexOf(p);
    const b=document.createElement('button');
    b.className='card'+(i>2?' compact':'');
    b.setAttribute('aria-haspopup','dialog');
    b.innerHTML='<div aria-hidden="true" class="art" style="background:'+palette[i%6]+'">'+visual(p)+'</div><div class="caption"><strong>'+p[0]+'</strong><span>'+p[1]+'</span></div><b aria-hidden="true">+</b>';
    b.onclick=()=>openProject(p);
    $('featured').append(b);
  });
  $('show').hidden=matched.length<=9;
  $('show').textContent=limit>=matched.length?'Show fewer projects':'Show all '+matched.length+' projects';
}
$('query').oninput=()=>{limit=9;render()};
$('show').onclick=()=>{
  const expand=limit<matched.length;
  limit=expand?matched.length:9;
  render();
  if(expand)$('featured').children[9].focus();
  else $('projects').scrollIntoView();
};
render();
const modal=document.querySelector('dialog');
function openProject(p){current=p;const [title,category,description,tech,repo,site,,other]=p;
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
  if(other)link("Other version","https://github.com/rishi-chowdary/"+other); if(!site&&!repo)link("Ask about this project","mailto:rishi2006h@gmail.com?subject="+encodeURIComponent(title)); $("next").hidden=matched.length<2;if(!modal.open)modal.showModal();modal.scrollTop=0;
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
$('next').onclick=()=>openProject(matched[(matched.indexOf(current)+1)%matched.length]);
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
