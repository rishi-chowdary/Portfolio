// The flow describes the user or data path, not physical infrastructure.
const portfolio = [
  {
    id: "legal",
    name: "KanoonSaathi",
    group: "engineering",
    featured: true,
    category: "Artificial Intelligence & NLP",
    tags: ["ai", "backend"],
    stack: "Python, Flask, NLP, RAG, Local AI",
    repo: "KanoonSaathi",
    image: "legal",
    summary:
      "An offline assistant that flags risky clauses, explains contract language and finds relevant Indian statutes without uploading the document.",
    problem:
      "A reader may need to check one clause against several statutes without sharing a private agreement with an external service.",
    contribution:
      "I led architecture and NLP on a four-person team. I worked on the path from extracting clauses to finding supporting passages.",
    flow: [
      "PDF, DOCX or text",
      "Local clause analysis",
      "Risk flags and references",
    ],
    approach:
      "The Python application segments text and identifies statutory references, dates and amounts. Document Q&A combines keyword search with sentence embeddings and extracts answers from the retrieved passages.",
    challenge:
      "A section number needs an exact match, but a question in everyday language may share few words with a clause.",
    solution:
      "The retriever merges BM25 and semantic rankings with reciprocal rank fusion. The reader can inspect the source clause alongside its simpler wording.",
  },
  {
    id: "ghost",
    name: "Ghost Corporation",
    group: "engineering",
    featured: true,
    category: "Backend Engineering & Real-Time Systems",
    tags: ["backend", "full"],
    stack:
      "TypeScript, Node.js, Express.js, Next.js, MongoDB, Redis, Socket.IO",
    repo: "Ghost-Corporation",
    url: "https://ghost-corp.vercel.app/",
    image: "ghost",
    summary:
      "Discord moderation, member verification and support tickets in one platform, with live updates for administrators.",
    problem:
      "Moderators need to act inside Discord while administrators follow activity from a separate dashboard.",
    contribution:
      "I split the bot, API and dashboard into three applications and shared database code between them.",
    flow: ["Discord bot", "Express API and shared data", "Next.js dashboard"],
    approach:
      "The bot handles community events and automated moderation. The API connects administration tools to shared records. Socket.IO delivers live events to the dashboard.",
    challenge:
      "A dashboard can fall behind when moderators work directly in Discord.",
    solution:
      "I used a live event channel so the browser can reflect changes without requiring an administrator to reload the page.",
  },
  {
    id: "lost",
    name: "LostLink",
    group: "engineering",
    featured: true,
    category: "Full Stack Development",
    tags: ["full", "backend"],
    stack: "Java, Servlets, JDBC, MySQL, JavaScript, Supabase",
    repo: "Lost-Link",
    url: "https://lost-link-kappa.vercel.app/lostlink/index.html",
    image: "lost",
    summary:
      "A campus lost-and-found service where students post photos and locations, compare reports and contact the person who found an item.",
    problem:
      "A short description of a missing bag or phone is rarely enough to identify it on a busy campus.",
    contribution:
      "I designed the reporting flow and built the storage and retrieval of lost and found posts.",
    flow: ["Student report", "Supabase records", "Browse and contact"],
    approach:
      "I first built the backend with Java Servlets, JDBC and MySQL. The current JavaScript application uses Supabase for its backend.",
    challenge:
      "Reports from the owner and finder can describe the same object in different ways.",
    solution:
      "I added photo and location information to give students more than a text description to compare before making contact.",
  },
  {
    id: "team",
    name: "TeamFlow",
    group: "engineering",
    category: "Real-Time Collaboration",
    tags: ["full", "backend"],
    stack: "Node.js, Express.js, MongoDB, JavaScript, SSE",
    repo: "TeamFlow",
    summary:
      "Shared Kanban boards with task assignments, email verification and role-based team management.",
    problem:
      "Two teammates working from different copies of a board can assign or update the same task without seeing each other’s changes.",
    contribution:
      "I built the task board and connected team actions to the backend.",
    flow: ["Kanban board", "Express routes", "MongoDB"],
    approach:
      "The JavaScript client sends updates to Express. Email verification and role checks control access to team actions.",
    challenge: "An edit in one session needs to reach the other open boards.",
    solution:
      "Server-sent events notify connected clients about task creation, updates and deletion so the board can refresh.",
  },
  {
    id: "lab",
    name: "Android Remote Lab",
    group: "engineering",
    category: "Android Development & Device Management",
    tags: ["backend"],
    stack: "Android, Python, FastAPI, ADB",
    summary:
      "A testing platform for pairing authorized Android devices, running controlled operations and automating checks.",
    problem:
      "Repeatedly testing device operations requires a predictable way to connect the intended handset and the backend.",
    contribution:
      "I built the pairing flow, Android communication and automated tests for the device workflow.",
    flow: ["Authorized handset", "Device pairing", "FastAPI service"],
    approach:
      "The Android app communicates with a Python backend. ADB supports device setup and testing.",
    challenge: "Device operations need a clear authorization boundary.",
    solution:
      "I made pairing an explicit step before controlled operations and covered the workflow with automated tests.",
  },
  {
    id: "lead",
    name: "LeadDesk Mini",
    group: "engineering",
    category: "Business Software & CRM",
    tags: ["backend", "full"],
    stack: "React.js, TypeScript, Express.js, Supabase, JWT",
    repo: "LeadDesk-Mini-Auth",
    image: "lead",
    url: "https://lead-desk-mini-auth.vercel.app/",
    summary:
      "A public enquiry form connected to a private dashboard for tracking and managing leads.",
    problem:
      "Visitors need to submit enquiries without creating accounts, while staff need restricted access to the resulting records.",
    contribution:
      "I connected the React lead form and administration dashboard to an Express API.",
    flow: ["Public form", "Express and Supabase", "Staff dashboard"],
    approach:
      "The public form creates a record in Supabase through the API. Administrators authenticate to access lead management.",
    challenge:
      "The public submission route and staff tools have different access requirements.",
    solution:
      "I separated submission from management and protected administrative requests with JWT authentication.",
  },
  {
    id: "sonu",
    stack: "Next.js, React",
    name: "Sonu Car Accessories",
    group: "clients",
    featured: true,
    category: "Automotive E-Commerce",
    tags: ["commerce", "full"],
    url: "https://sonucaraccessories.in/",
    image: "sonu",
    summary:
      "An automotive storefront with product discovery, online payments and cash on delivery, backed by stock and order management.",
    problem:
      "Customers need to find accessories and choose how to pay. The shop needs to manage orders and available inventory.",
    contribution:
      "I built the customer storefront, checkout and administrative tools for the shop.",
    flow: ["Product catalogue", "Checkout", "Order management"],
    approach:
      "The catalogue leads into a checkout with two payment paths. Staff use the administration area to review orders and track stock.",
    challenge:
      "Online payment and cash on delivery place payment at different points in a sale.",
    solution:
      "I exposed both choices at checkout and brought the orders into the same management area.",
  },
  {
    id: "krisha",
    name: "Krisha Event Co",
    group: "clients",
    featured: true,
    category: "Event Management",
    tags: ["full"],
    url: "https://krishaeventco.in/",
    image: "krisha",
    stack: "Next.js, WhatsApp",
    summary:
      "A visual guide to event décor, entertainment and planning services with two ways to request a quote.",
    problem:
      "A customer planning a celebration may want to compare decorations first or start a conversation immediately.",
    contribution:
      "I organised the event catalogue and built both the enquiry form and the WhatsApp contact path.",
    flow: ["Event services", "Décor and entertainment", "Form or WhatsApp"],
    approach:
      "The service pages group options by event and activity. Customers can submit details through a form or speak directly to the team.",
    challenge:
      "A single contact method would force every customer through the same planning process.",
    solution:
      "I kept the structured quote request alongside a direct conversation option.",
  },
  {
    id: "bouquet",
    name: "The Chocolate Bouquets",
    group: "clients",
    featured: true,
    category: "Customized Gifts & Bouquets",
    tags: ["commerce"],
    url: "https://thechocolatebouquets.in/",
    image: "bouquet",
    stack: "JavaScript, Supabase, WhatsApp",
    summary:
      "A custom gifting catalogue for browsing chocolate bouquets, hampers and arrangements by occasion.",
    problem:
      "Gift buyers need a visual starting point before they can describe a personalised arrangement.",
    contribution:
      "I built the browsing experience and connected the collections to a customisation enquiry.",
    flow: ["Occasion", "Gift collection", "Custom request"],
    approach:
      "The storefront leads with product photography and groups arrangements into collections. WhatsApp carries the conversation about personal details.",
    challenge:
      "A product photo represents one arrangement, while the buyer may want a variation.",
    solution:
      "I paired the catalogue with a custom gift path so visitors can ask about alternatives.",
  },
  {
    id: "drip",
    name: "DripTown",
    group: "clients",
    category: "Fashion E-Commerce",
    tags: ["commerce", "full"],
    repo: "Drip-Town",
    url: "https://driptown.in/",
    image: "drip",
    stack: "React, Supabase, Razorpay",
    summary:
      "A responsive fashion store with category filters, Razorpay checkout and product management.",
    problem:
      "Shoppers need to narrow a catalogue on small screens while staff need to keep the selection current.",
    contribution:
      "I built the shopping flow, integrated payments and added administrative product controls.",
    flow: ["Category filters", "Product selection", "Razorpay checkout"],
    approach:
      "A responsive catalogue handles product discovery. The payment integration handles checkout and a separate administration area handles product changes.",
    challenge: "Large product lists are difficult to browse on a phone.",
    solution:
      "I added category filtering so shoppers can narrow the selection before opening a product.",
  },
  {
    id: "bina",
    stack: "HTML, CSS",
    name: "Bina Aircon",
    group: "clients",
    category: "Air Conditioning & HVAC Services",
    tags: [],
    url: "https://bina-aircon.vercel.app/",
    image: "bina",
    summary:
      "A mobile-friendly service directory built around local search and straightforward AC service enquiries.",
    problem:
      "Someone searching for an AC service needs to confirm what the business offers and find a way to contact it quickly.",
    contribution:
      "I built the responsive site and organised the service content for local search.",
    flow: ["Local search", "Service information", "Enquiry"],
    approach:
      "The site connects locally relevant service descriptions with customer contact options.",
    challenge:
      "Visitors arriving from search may already know which service they need.",
    solution:
      "I made the service information easy to scan on mobile and kept the enquiry path close to it.",
  },
  {
    id: "sai",
    stack: "React, Supabase",
    name: "Saikiran Digitals",
    group: "clients",
    category: "Photography & Creative Services",
    tags: [],
    repo: "Saikiran-Digitals",
    url: "https://saikiran-digitals-hjwq.vercel.app/",
    image: "sai",
    summary:
      "A photography portfolio that connects examples of creative work with service information and contact details.",
    problem:
      "Prospective clients need to judge a photographer’s style and understand which services they can enquire about.",
    contribution:
      "I built the portfolio and arranged visual work, service descriptions and contact information.",
    flow: ["Portfolio", "Service details", "Contact"],
    approach:
      "The portfolio uses photography as the entry point and complements it with information about the available services.",
    challenge: "A gallery on its own leaves the next step unclear.",
    solution: "I included a contact path alongside the service information.",
  },
  {
    id: "finance",
    name: "AI Financial OS",
    group: "building",
    category: "FinTech & Artificial Intelligence",
    tags: ["ai", "backend", "full"],
    stack:
      "FastAPI, PostgreSQL, Redis, Docker, Next.js, Tailwind CSS, Ollama, Alembic, ARQ",
    summary:
      "I’m building an accounting workspace for businesses to import transactions, classify them and prepare financial reports.",
    scope:
      "Double-entry accounting, GST management, CSV and Excel imports, background jobs, role-based access and audit logs.",
    plan: "Financial dashboards and AI-assisted classification with local Ollama inference.",
  },
  {
    id: "fit",
    name: "FitDesk",
    group: "building",
    category: "Multi-Tenant SaaS",
    tags: ["saas", "backend", "full"],
    stack: "Node.js, Python, PostgreSQL, Docker",
    summary:
      "I’m building a shared platform for independent gyms, fitness centres and residential clubhouses to manage members and payments.",
    built:
      "Tenant isolation with PostgreSQL row-level security, authentication, role-based permissions and session management.",
    plan: "Memberships, QR attendance, WhatsApp fee reminders, payment tracking, analytics, biometric hardware and automated door access.",
  },
  {
    id: "incident",
    name: "AI Incident Response Copilot",
    group: "nextGroup",
    status: "Planned",
    category: "Artificial Intelligence & Cybersecurity",
    tags: ["ai"],
    summary:
      "A defensive tool to help security teams analyse logs, prioritise alerts, investigate incidents and draft remediation steps.",
  },
  {
    id: "trust",
    name: "Surrogacy Verification System",
    group: "nextGroup",
    status: "Research & Planning",
    category: "Digital Trust & Healthcare Technology",
    tags: [],
    summary:
      "A research proposal for tamper-evident records in India’s surrogacy process, exploring authorised verification, privacy, traceability and regulatory requirements.",
  },
  {
    id: "legal2",
    name: "KanoonSaathi 2.0",
    group: "nextGroup",
    status: "Proposed Concept",
    category: "Legal Technology & AI",
    tags: ["ai"],
    summary:
      "An idea for extending KanoonSaathi with multilingual assistance, side-by-side document comparison and improved retrieval of legal information.",
  },
];
