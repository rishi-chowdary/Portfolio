export const featuredEngineering = [
  {
    slug: "kanoonsaathi",
    route: "/projects/kanoonsaathi",
    featured: true,
    primaryFeature: true,
    year: "2026",
    title: "KanoonSaathi",
    category: "AI & Natural Language Processing",
    filterTags: ["ai", "backend"],
    stack: ["Python", "Flask", "NLP", "BM25", "Sentence Embeddings", "RAG"],
    homeSummary:
      "An offline assistant that helps readers understand legal documents, identify potentially risky clauses and find relevant Indian statutory provisions without uploading their documents.",
    contribution:
      "I led architecture and NLP development in a four-member team, working on clause extraction and hybrid information retrieval.",
    repoUrl: "https://github.com/rishi-chowdary/KanoonSaathi",
    liveUrl: null,
    media: {
      base: "/assets/projects/kanoonsaathi-focus",
      widths: [480, 720, 1120],
      width: 1120,
      height: 700,
      lightboxFullSrc: "/assets/projects/kanoonsaathi-clauses-1280.webp",
      alt: "KanoonSaathi clause analysis showing one_sided_agreement.pdf, Section 3 Uncapped Indemnification flagged High risk, and the Simple English rewrite.",
      caption:
        "Sample contract analysis (one_sided_agreement.pdf) displaying extracted clauses, risk flags and plain-language simplification.",
    },
    gallery: [
      {
        base: "/assets/projects/kanoonsaathi-studio",
        widths: [720, 1280],
        width: 1280,
        height: 800,
        alt: "KanoonSaathi Simplification Studio with BNS 2023, IPC 1860 and Constitution of India lookup alongside plain-English rewriting.",
        caption: "Simplification Studio with offline Indian BNS, IPC and Constitutional provision lookup.",
      },
      {
        base: "/assets/projects/kanoonsaathi-summary",
        widths: [720, 1280],
        width: 1280,
        height: 800,
        alt: "KanoonSaathi executive summary view for a sample residential lease agreement showing SHA-256 digest and source quote matching.",
        caption: "Executive summary and SHA-256 document digest on a sample residential lease.",
      },
    ],
    caseStudy: {
      teamAndTimeline: "4-member team (Lead Architect & NLP) · Nov 2026",
      overview:
        "KanoonSaathi is a local Python and Flask application built for Indian contracts and statutory texts, including Bharatiya Nyaya Sanhita (BNS 2023), Indian Penal Code (IPC 1860) cross-references and Constitutional articles. Documents stay on the user's own machine without calling external AI APIs.",
      problem:
        "Rental leases, employment agreements and service contracts often hide one-sided indemnities or termination penalties inside dense legal prose. Uploading confidential agreements to hosted LLM APIs exposes private financial terms, while generative answers can paraphrase or invent clauses that do not exist in the file.",
      role:
        "In a four-member team (with Pooja Kumari, Piyush Saxena and Arvind Bansal), I designed the Flask application architecture, the 10-table MySQL schema and the core NLP pipeline—from PDF extraction and offset-tracked clause segmentation to hybrid retrieval and document Q&A.",
      functionality: [
        "Extracts PDF, DOCX and plain text page by page using PyMuPDF and python-docx, falling back to Tesseract OCR on scanned pages.",
        "Splits clauses along headings and Indian legal abbreviations while keeping exact character offsets (`full_text[start:end]`).",
        "Classifies clauses across 22 contract and statutory categories using LEDGAR DistilBERT, SBERT prototypes and YAML keyword rules.",
        "Rewrites clauses in three modes (Simple English, Detailed, Professional) backed by a 200+ term legal glossary and checks that numbers and negations remain intact.",
        "Flags potential risk patterns, highlights omitted contract provisions and exports 10-section PDF reports via ReportLab.",
      ],
      technicalDecisions: [
        "Ran compact models locally (`all-MiniLM-L6-v2`, `deepset/minilm-uncased-squad2`, `en_core_web_md`, LEDGAR DistilBERT) so zero document bytes ever leave the device.",
        "Built deterministic rule-based clause rewriting instead of using a generative LLM so rupee figures, notice periods and negations are never altered silently.",
        "Validated every extracted clause and evidence quote as an exact substring slice of the extracted text.",
      ],
      challengesAndSolutions: [
        "Everyday questions rarely share exact vocabulary with legal boilerplate, while Indian section citations such as `Section 498A` or `Article 21A` require exact keyword matching that embeddings alone can miss.",
        "I combined dense SBERT cosine similarity with sparse BM25 scores through Reciprocal Rank Fusion (`rrf_k = 60`), then passed top chunks to an extractive SQuAD 2.0 span model that refuses unanswerable questions instead of guessing.",
      ],
      codeSnippet: {
        title: "Hybrid Retrieval with Reciprocal Rank Fusion (app/nlp/retrieval.py)",
        language: "python",
        code: `dense_similarities = np.dot(chunk_embs, q_emb)
dense_indices = np.argsort(-dense_similarities)
dense_ranks = {chunks[idx]: rank + 1 for rank, idx in enumerate(dense_indices)}

bm25_scores = bm25_score_chunks(query, chunks)
bm25_scores.sort(key=lambda x: x[1], reverse=True)
sparse_ranks = {chunk_score[0]: rank + 1 for rank, chunk_score in enumerate(bm25_scores)}

for chunk in chunks:
    d_rank = dense_ranks.get(chunk, len(chunks))
    s_rank = sparse_ranks.get(chunk, len(chunks))
    rrf_score = (1.0 / (rrf_k + d_rank)) + (1.0 / (rrf_k + s_rank))`,
      },
      testing:
        "Covered the application with 114 pytest checks and ran an offline benchmark against annotated gold sample contracts (`100%` clause recall, `100%` character-offset quote match, `9/10` answerable Q&A accuracy, `5/5` unanswerable refusals and `0.65s` average local CPU pipeline latency), alongside Ruff and Black formatting checks.",
      limitations: [
        "Informational tool only, not legal advice; risk outputs filter out definitive legal verdicts such as 'illegal' or 'void'.",
        "Rule-based rewriting keeps numbers intact but can sound more mechanical than generative prose on long boilerplate sentences.",
        "LEDGAR DistilBERT weights come from US corporate filings, and current rules only support English text.",
      ],
      learned:
        "Combining lexical search, dense embeddings and strict substring verification makes document analysis far easier to audit than prompting a single large language model.",
    },
  },
  {
    slug: "ghost-corporation",
    route: "/projects/ghost-corporation",
    featured: true,
    primaryFeature: false,
    year: "2026",
    title: "Ghost Corporation",
    category: "Backend Engineering & Real-Time Systems",
    filterTags: ["backend", "full"],
    stack: ["TypeScript", "Node.js", "Express.js", "Next.js", "MongoDB", "Redis", "Socket.IO"],
    homeSummary:
      "A Discord management platform for moderation, member verification and support tickets, with a web dashboard that receives live updates.",
    contribution:
      "I connected Discord events to the administrative dashboard through a TypeScript backend and real-time communication layer.",
    repoUrl: "https://github.com/rishi-chowdary/Ghost-Corporation",
    liveUrl: "https://ghost-corp.vercel.app/",
    diagramThumb: true,
    media: {
      base: "/assets/projects/ghost-shield",
      widths: [720, 1280],
      width: 1280,
      height: 800,
      alt: "Ghost Corporation Ghost Shield administrative authentication portal.",
      caption: "Public administrative sign-in portal protecting server moderation and ticket controls.",
    },
    caseStudy: {
      teamAndTimeline: "Solo Developer · Late 2026",
      overview:
        "Ghost Corporation brings Discord community moderation, role verification, ticket panels and server audio management into a shared administrative web console without exposing bot tokens to browser clients.",
      problem:
        "Running a Discord bot separately from its web dashboard easily leads to duplicated database schemas and stale browser state whenever moderators act inside Discord itself.",
      role:
        "I structured the TypeScript npm-workspaces monorepo (`apps/bot`, `apps/api`, `apps/dashboard`, `packages/database`, `packages/shared`), built the Express + Socket.IO gateway and built the Next.js administrative dashboard.",
      functionality: [
        "Discord event listeners and slash commands in `discord.js` v14 covering moderation, anti-nuke shield checks, verification buttons and ticket transcripts.",
        "Shared Mongoose schemas and `ioredis` caching in `@ghost-corp/database` so the bot and API read and write consistent guild settings.",
        "Express REST API protected with Helmet headers, CORS rules and rate limiting, paired with Socket.IO live event broadcasts.",
        "Authenticated Next.js dashboard for switching Discord servers and editing shield, ticket, verification and welcome settings.",
      ],
      technicalDecisions: [
        "Moved Mongoose models and Redis connection pools into shared workspace packages (`packages/database`) instead of duplicating database logic across the bot and API.",
        "Separated the persistent Discord gateway worker from the serverless Next.js dashboard so long-lived WebSocket connections stay isolated.",
      ],
      challengesAndSolutions: [
        "When moderators ran slash commands inside Discord, open dashboard pages fell out of sync, while server music playback also hit upstream stream throttling on cloud hosts.",
        "I wired guild mutations through Socket.IO so the browser updates live, and added fallback stream handling with `ffmpeg-static` PCM piping.",
      ],
      testing:
        "Compiled all five TypeScript packages via `tsc -b` during development and checked the deployed `Ghost Shield` sign-in flow at ghost-corp.vercel.app.",
      limitations: [
        "The live URL opens only the `Ghost Shield` login screen publicly; moderation tabs require administrator credentials and an active Discord guild.",
      ],
      learned:
        "Keeping API and dashboard types in shared workspace packages caught inconsistent data structures early before runtime.",
    },
  },
  {
    slug: "lostlink",
    route: "/projects/lostlink",
    featured: true,
    primaryFeature: false,
    year: "2026",
    title: "LostLink",
    category: "Full-Stack Web Development",
    filterTags: ["full", "backend"],
    stack: ["Java", "Servlets", "JDBC", "MySQL", "JavaScript", "Supabase"],
    homeSummary:
      "A campus lost-and-found platform where students can report missing belongings, browse found items and contact each other.",
    contribution:
      "I designed the reporting workflow and database schema, developing an initial Java backend before deploying a JavaScript and Supabase version.",
    repoUrl: "https://github.com/rishi-chowdary/Lost-Link",
    liveUrl: "https://lost-link-kappa.vercel.app/lostlink/index.html",
    media: {
      base: "/assets/projects/lostlink-report",
      widths: [720, 1280],
      width: 1280,
      height: 800,
      alt: "LostLink lost item reporting form showing item name, category, description, date, location and photo upload fields.",
      caption: "Live lost-item reporting workflow (postlost.html) with category, location, optional coordinates and photo upload.",
    },
    gallery: [
      {
        base: "/assets/projects/lostlink-home",
        widths: [720, 1280],
        width: 1280,
        height: 800,
        alt: "LostLink landing page highlighting item reporting and found item previews.",
        caption: "LostLink entry page and sample item card preview.",
      },
    ],
    caseStudy: {
      teamAndTimeline: "Solo Developer · 2026",
      overview:
        "LostLink gives university students a single place to report lost or found belongings with photographs and location details instead of losing notices inside busy chat groups. The project has two distinct versions: an initial Java Servlets, JDBC and MySQL backend packaged for Apache Tomcat 9, and the current static HTML/JavaScript + Supabase deployment.",
      problem:
        "Short text posts like 'lost black bag' rarely help students distinguish similar belongings, and posting phone numbers publicly creates unnecessary privacy friction.",
      role:
        "I designed the relational tables (`profiles`, `lost_items`, `found_items`, `complaints`, `messages`), implemented the reporting and browsing pages, and connected real-time Supabase messaging.",
      functionality: [
        "Structured lost and found item forms capturing category, colour, dimensions, date, location, optional coordinates and item photos.",
        "Community feed and item lookup alongside user dashboards and complaint submission.",
        "In-app direct messaging with live delivery, typing indicators and read receipts via Supabase Realtime.",
      ],
      technicalDecisions: [
        "Kept a clear separation between the Java Servlets/Tomcat 9 architecture and the static Vercel + Supabase client deployment so the project could run publicly without maintaining a hosted servlet server.",
        "Added photo and location fields early in the schema so finders and owners could verify visual details before messaging.",
      ],
      challengesAndSolutions: [
        "Initial inbox loads triggered duplicate unread notifications when re-reading older message rows.",
        "I separated historical unread counts on conversation threads from live `INSERT` listeners so notifications only fire for newly arriving messages.",
      ],
      testing:
        "I checked that the public reporting pages (`index.html`, `postlost.html`) loaded cleanly on Vercel and reviewed how the SQL schema represented lost and found items, user profiles and complaints.",
      limitations: [
        "The live Vercel URL serves the static JavaScript + Supabase edition, not the earlier Java Servlet and MySQL runtime.",
        "The community feed and messaging pages require creating an account before browsing live student posts.",
      ],
      learned:
        "Rebuilding the same schema across Java Servlets and Supabase showed clearly how much backend boilerplate changes when moving from manual JDBC queries to a hosted Postgres platform.",
    },
  },
];

export const nidanaWorkspace = {
  slug: "nidana-workspace",
  route: "/projects/nidana-workspace",
  year: "2026",
  featured: false,
  title: "Nidana Workspace",
  category: "Full-stack collaboration",
  filterTags: ["full", "backend"],
  stack: ["React", "TypeScript", "Node.js", "WebRTC", "Vercel Blob", "Nodemailer"],
  homeSummary:
    "A private workspace for our four-person project team. We track 18 phases, record test results and keep meeting discussions separate from everyday team chat.",
  resumeSummary:
    "Built a workspace for a four-person team to track 18 phases, record test results and run video calls. Verified role-based access, chat isolation and concurrent updates with 21 automated tests.",
  repoUrl: null,
  liveUrl: "https://nidana-ai-progress-site.vercel.app/",
  liveLabel: "Team sign-in",
  caseStudy: {
    teamAndTimeline: "Team lead & backend architect",
    overview:
      "Our final-year project is Nidana AI, an incident response copilot. I built Nidana Workspace to organise the work behind it. Each phase pairs implementation tasks with checks that tell us whether the work is ready for review.",
    problem:
      "When a teammate says an alert parser is done, I still need to know what they tested. Did it handle a duplicate alert? What happened when the timestamp was missing? We needed a place to record those answers alongside the assignment.",
    role:
      "I defined what teammates and administrators could see, designed the phase and test workflow, and used AI-assisted development to build and deploy the React interface and Node.js API. I wanted everyone to see the team roster while keeping individual prompts and assignments private.",
    functionality: [
      "Members open a phase, follow their implementation prompt and record the result of the matching test. An administrator can review work across all four roles.",
      "A teammate can start a video call or schedule one with an email invitation. The meeting has its own chat, which closes at the scheduled end.",
      "Team chat stays available between calls. Members can search the latest 300 messages, reply to a specific update and see unread indicators.",
    ],
    technicalDecisions: [
      "The API checks the session and filters the response for each member before sending it to the browser. Only the administrator can reassign work or change roles.",
      "The server encrypts the workspace before saving it in private Vercel Blob storage. Each write checks the stored version so an older request cannot silently replace a newer update.",
    ],
    challengesAndSolutions: [
      "Two teammates can send messages at the same time. If the stored version changes, the API reloads the workspace, checks access again and retries the write. A unique ID on each send keeps retries from posting the same message twice.",
    ],
    testing:
      "All 21 automated tests passed. They cover access boundaries, password changes, meeting invitations, message isolation and concurrent writes. A separate browser check exchanged messages between two test accounts on desktop and mobile layouts using a simulated video connection.",
    limitations: [
      "Open chats check for updates about every four seconds. This works for a small team, but larger groups would need a different approach to message delivery and storage.",
    ],
    learned:
      "I learned to test what each account receives from the API. A page can look correct while the response still contains another member’s work.",
  },
};

export const additionalEngineering = [
  nidanaWorkspace,
  {
    slug: "android-remote-lab",
    route: "/projects/android-remote-lab",
    featured: false,
    year: "2026",
    title: "Android Remote Lab",
    category: "Android & Device Diagnostics",
    filterTags: ["backend"],
    stack: ["Android", "Kotlin", "FastAPI", "SQLite", "Pytest"],
    homeSummary:
      "A privacy-focused Android diagnostics and local device testing platform that pairs authorized handsets, validates exported JSON reports and stores history in SQLite.",
    repoUrl: null,
    liveUrl: null,
    caseStudy: {
      teamAndTimeline: "Solo Developer · December 2026",
      overview:
        "Android Remote Lab collects non-sensitive device diagnostics (battery, RAM, storage and local hardware checks) through explicit user interaction and sends validated JSON snapshots or opt-in WebRTC sessions to a local FastAPI dashboard.",
      problem:
        "Repeating device checks during development requires predictable authorization boundaries and duplicate filtering without relying on background telemetry.",
      role:
        "I built both the Kotlin/Jetpack Compose Android client (targeting API 37, supporting API 26+) and the Python FastAPI + SQLite dashboard server.",
      functionality: [
        "Manual JSON diagnostic export from Android and parameterized SQLite persistence on localhost.",
        "SHA-256 report fingerprinting to skip duplicate imports, paired with historical trend charts and CSV/JSON export.",
        "Opt-in WebRTC camera and audio preview that starts muted by default and stops capture immediately on navigation.",
      ],
      technicalDecisions: [
        "Bound the FastAPI server strictly to `127.0.0.1`, blocked cleartext HTTP traffic and protected camera/GPS/library views with `FLAG_SECURE`.",
        "Chose explicit snapshot export over silent background collection to keep device permissions minimal and auditable.",
      ],
      challengesAndSolutions: [
        "Optional camera, GPS and microphone tools needed strict permission isolation so normal diagnostics never requested unnecessary access.",
        "Scoped each permission to its dedicated tool screen and audited the compiled APK manifest via `aapt`, `apksigner` and `zipalign`.",
      ],
      testing:
        "Automated host checks ran `85` passing Python tests (`pytest`) for the backend and dashboard alongside `3` JVM unit tests and clean `lintDebug` builds in Android Gradle.",
      limitations: [
        "Diagnostics represent manual snapshots rather than continuous telemetry; SQLite storage is unencrypted locally and automated checks ran on host prior to full on-device instrumentation.",
      ],
      learned:
        "Enforcing strict permission boundaries from the first commit keeps Android manifest audits predictable as new diagnostic tools are added.",
    },
  },
  {
    slug: "teamflow",
    route: "/projects/teamflow",
    featured: false,
    year: "2026",
    title: "TeamFlow",
    category: "Real-Time Collaboration",
    filterTags: ["full", "backend"],
    stack: ["Node.js", "Express.js", "MongoDB", "Server-Sent Events"],
    homeSummary:
      "A collaborative task management application with shared Kanban boards, OTP email verification, role-based permissions and live updates via Server-Sent Events.",
    repoUrl: "https://github.com/rishi-chowdary/TeamFlow",
    liveUrl: null,
    caseStudy: {
      teamAndTimeline: "Solo Developer · May 2026",
      overview:
        "TeamFlow helps small teams organize projects, assign tasks across Kanban columns and control Admin versus Member permissions with live board synchronization.",
      problem:
        "Two teammates updating tasks on separate tabs quickly end up looking at stale board columns unless task changes propagate automatically.",
      role:
        "I built the Express REST API, MongoDB models, JWT/bcrypt authentication with Gmail OTP verification and the SSE broadcast loop.",
      functionality: [
        "6-digit OTP email signup verification via Nodemailer, bcrypt password hashing and 24-hour JWT sessions.",
        "Project creation, member invitations, task assignments and separate Admin and Member dashboard views.",
        "Server-Sent Events stream (`/api/events`) pushing task creation, edits and deletions to connected browsers.",
      ],
      technicalDecisions: [
        "Used native Server-Sent Events (`EventSource`) instead of WebSockets because mutations already go through standard Express REST routes and browsers only need one-way change events.",
      ],
      challengesAndSolutions: [
        "Closing or refreshing browser tabs left stale response streams inside the active client map.",
        "Attached `req.on('close')` cleanup handlers and guarded writes so disconnected sockets are removed safely.",
      ],
      testing:
        "Tested authentication, role middleware, task CRUD routes and live SSE refreshes locally against MongoDB.",
      limitations: [
        "Runs locally with MongoDB and SMTP configuration; no active cloud preview is currently hosted.",
      ],
      learned:
        "Unidirectional Server-Sent Events keep real-time UI synchronization simple when all writes already flow through REST endpoints.",
    },
  },
  {
    slug: "leaddesk-mini",
    route: "/projects/leaddesk-mini",
    featured: false,
    year: "2026",
    title: "LeadDesk Mini",
    category: "Business Software & CRM",
    filterTags: ["full", "backend"],
    stack: ["React", "TypeScript", "Express.js", "Supabase", "JWT"],
    homeSummary:
      "A lead management application connecting a public enquiry form with a JWT-protected admin dashboard for searching, updating and exporting customer leads.",
    repoUrl: "https://github.com/rishi-chowdary/LeadDesk-Mini-Auth",
    liveUrl: "https://lead-desk-mini-auth.vercel.app/",
    media: {
      base: "/assets/projects/leaddesk-desktop",
      widths: [720, 1280],
      width: 1280,
      height: 800,
      alt: "LeadDesk Mini enquiry portal and dashboard overview.",
      caption: "Public enquiry form paired with a protected administrative lead dashboard.",
    },
    caseStudy: {
      teamAndTimeline: "Solo Developer · July 2026",
      overview:
        "LeadDesk Mini separates unauthenticated lead submission from private staff triage. Visitors submit validated enquiries on the landing page while administrators sign in to filter leads, update statuses (`New`, `Contacted`, `Closed`) and export CSV sheets.",
      problem:
        "Enquiry forms need to be open to every visitor without exposing customer contact records to unauthorized reads or automated spam.",
      role:
        "I built the React 19 + TypeScript UI, shared Zod schemas, rate-limited Express API (`server/app.ts` and `api/submit-lead.ts`) and Supabase schema.",
      functionality: [
        "Client and server Zod validation with per-minute rate limiting and HTML entity escaping on lead submissions.",
        "JWT-protected admin dashboard supporting live search, status filters, status updates and one-click CSV export.",
        "Local demo-storage fallback when Supabase credentials are absent.",
      ],
      technicalDecisions: [
        "Shared Zod validation schemas across the React form and Express API rather than trusting client-side validation alone.",
      ],
      challengesAndSolutions: [
        "Public submission routes and private staff queries required distinct access boundaries across local Express and Vercel serverless functions.",
        "Isolated public `POST` intake onto a rate-limited endpoint while guarding read, update and delete routes behind JWT verification.",
      ],
      testing:
        "Checked TypeScript compilation (`tsc -b && vite build`), form validation edge cases and the live Vercel deployment.",
      limitations: [
        "Uses a single-admin credential model suited for small-team demos rather than multi-tenant RBAC.",
      ],
      learned:
        "Keeping public write paths isolated from protected read routes simplifies both rate limiting and server-side validation.",
    },
  },
];

export const featuredClients = [
  {
    slug: "sonu-car-accessories",
    route: "/work/sonu-car-accessories",
    featured: true,
    clientType: "Client Work",
    year: "2026",
    title: "Sonu Car Accessories",
    industry: "Automotive E-Commerce",
    filterTags: ["clients", "full"],
    stack: ["Next.js", "TypeScript", "Supabase", "Razorpay"],
    homeSummary:
      "I developed an automotive storefront with vehicle-based product filtering, online payments, cash on delivery and administrative tools for inventory and order management.",
    liveUrl: "https://sonucaraccessories.in/",
    repoUrl: null,
    media: {
      base: "/assets/clients/sonu-desktop",
      widths: [640, 1280],
      width: 1280,
      height: 800,
      alt: "Sonu Car Accessories desktop storefront showing vehicle fitment selector and workshop services.",
      caption: "Desktop storefront with vehicle-specific compatibility discovery and workshop booking.",
    },
    mobileMedia: {
      base: "/assets/clients/sonu-mobile",
      widths: [420],
      width: 420,
      height: 909,
      alt: "Sonu Car Accessories mobile layout showing search bar, accessories and bottom navigation.",
      caption: "Mobile shopping view with quick WhatsApp enquiries and bottom navigation.",
    },
    caseStudy: {
      overview:
        "Built for an automotive accessories shop and installation studio in Shakarpur, Delhi (`sonucaraccessories.in`), helping car owners match accessories to their vehicle model, book installations and pay online or via cash on delivery.",
      problem:
        "Customers buying car infotainment units, floor mats or dashcams often leave generic stores when they cannot confirm whether a part fits their exact car variant.",
      role:
        "I built the Next.js App Router storefront, Supabase PostgreSQL schema, Razorpay checkout and COD flow, admin inventory tools and printable GST tax invoices.",
      functionality: [
        "Product catalogue with instant search, 3-state vehicle fitment checks, side-by-side comparison and a 5-step audio configurator.",
        "Server-calculated integer-paise checkout supporting Razorpay (HMAC signature checking and webhook idempotency) alongside Cash on Delivery capped at ₹10,000.",
        "Admin portal for catalog updates, stock audit adjustments, order tracking, installation bookings and warranty registration.",
      ],
      technicalDecisions: [
        "Computed every order total on the server in integer paise using current Supabase prices rather than accepting client-side cart totals.",
        "Prerendered product routes with Next.js App Router while refreshing catalog prices through cache-controlled Supabase queries.",
      ],
      challengesAndSolutions: [
        "Fixed-amount and free-shipping coupons risked pulling small cart totals below zero or misaligning printed GST invoice rows.",
        "Added server-side coupon floor validation, isolated print stylesheets for single-page GST invoices and audit logs for inventory edits.",
      ],
      testing:
        "Ran 22 Vitest unit and integration tests covering checkout calculations and coupons, ESLint checks and production Next.js builds before shipping to `sonucaraccessories.in`.",
      learned:
        "Real retail software depends just as much on server-side price integrity and clear shop-floor admin screens as on storefront design.",
    },
  },
  {
    slug: "krisha-event-co",
    route: "/work/krisha-event-co",
    featured: true,
    clientType: "Client Work",
    year: "2026",
    title: "Krisha Event Co",
    industry: "Events & Celebration Services",
    filterTags: ["clients", "full"],
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    homeSummary:
      "I built an event planning website where customers can explore decoration services, browse galleries and request quotations through WhatsApp or an enquiry form.",
    liveUrl: "https://krishaeventco.in/",
    repoUrl: null,
    media: {
      base: "/assets/clients/krisha-desktop",
      widths: [640, 1280],
      width: 1280,
      height: 800,
      alt: "Krisha Event Co desktop website displaying celebration services and quote request actions.",
      caption: "Desktop landing page and celebration service overview for Krisha Event Co.",
    },
    mobileMedia: {
      base: "/assets/clients/krisha-mobile",
      widths: [420],
      width: 420,
      height: 909,
      alt: "Krisha Event Co mobile website displaying 2x2 service grid and WhatsApp quote action.",
      caption: "Mobile service catalogue and direct WhatsApp enquiry flow.",
    },
    caseStudy: {
      overview:
        "Built for Krisha Event Co (`krishaeventco.in`), an event decor and celebration team operating across Noida, Delhi and NCR. The site presents over 14 celebration and corporate add-on services alongside galleries and direct enquiry options.",
      problem:
        "Families and event organizers rarely follow a single enquiry path: some want to browse past decor setups and fill out a structured date form, while others want to message a planner straight on WhatsApp.",
      role:
        "I built the Next.js and TypeScript application, Supabase storage integration, administrative media controls and mobile-first layouts.",
      functionality: [
        "Service browsing across birthdays, engagements, anniversaries and corporate events with visual decor galleries and native MP4 reel previews.",
        "Dual enquiry workflow pairing country-code validated contact forms with pre-filled WhatsApp quote messages.",
        "Admin portal for updating homepage photography and managing service entries.",
      ],
      technicalDecisions: [
        "Replaced third-party social embed iframes with native MP4 video playback and positioned enquiry forms higher on mobile screens.",
      ],
      challengesAndSolutions: [
        "Heavy photo galleries and external embeds slowed mobile rendering and pushed enquiry forms far down the page.",
        "Streamlined media rendering with responsive 2×2 grids on mobile and native video elements without third-party embed scripts.",
      ],
      testing:
        "Checked responsive layouts, country-code phone length validation and Next.js production builds on `krishaeventco.in`.",
      learned:
        "Working directly with an active event team showed how prioritizing fast mobile navigation and visible WhatsApp triggers leads to practical client feedback.",
    },
  },
  {
    slug: "the-chocolate-bouquets",
    route: "/work/the-chocolate-bouquets",
    featured: true,
    clientType: "Client Work",
    year: "2026",
    title: "The Chocolate Bouquets",
    industry: "Custom Gifting & E-Commerce",
    filterTags: ["clients", "full"],
    stack: ["React", "TypeScript", "Supabase", "Tailwind CSS"],
    homeSummary:
      "A custom gifting storefront where customers can browse bouquets and personalized hampers by occasion and request custom arrangements.",
    liveUrl: "https://thechocolatebouquets.in/",
    repoUrl: null,
    media: {
      base: "/assets/clients/bouquet-desktop",
      widths: [640, 1280],
      width: 1280,
      height: 800,
      alt: "The Chocolate Bouquets desktop storefront showcasing handcrafted chocolate bouquets and customisation options.",
      caption: "Desktop storefront highlighting custom gifting collections and occasion navigation.",
    },
    mobileMedia: {
      base: "/assets/clients/bouquet-mobile",
      widths: [420],
      width: 420,
      height: 909,
      alt: "The Chocolate Bouquets mobile storefront with category strip and shopping actions.",
      caption: "Mobile storefront with clean category cards and zero horizontal overflow.",
    },
    caseStudy: {
      overview:
        "Developed for The Chocolate Bouquets (`thechocolatebouquets.in`), allowing shoppers to explore handcrafted chocolate bouquets, flower arrangements and personalized gift hampers across India.",
      problem:
        "Bespoke gifts vary by occasion, chocolate mix and budget, so shoppers need clear visual examples before asking for custom changes.",
      role:
        "I built the React and TypeScript storefront with Vite, connected Supabase product and category tables, added admin picture upload controls and configured SEO metadata.",
      functionality: [
        "Occasion and recipient browsing (`Bouquets`, `Men's Hampers`, `Women's Hampers`) with search and product previews.",
        "Customisation enquiry and WhatsApp order handoff alongside admin category and product photo editing.",
        "Structured JSON-LD product snippets and PWA configuration.",
      ],
      technicalDecisions: [
        "Stored product and category data in Supabase while routing custom gift modifications to WhatsApp so buyers can confirm personal touches before paying.",
      ],
      challengesAndSolutions: [
        "Horizontal category strips caused right-side overflow on narrow mobile screens, and store owners needed a way to swap category thumbnails themselves.",
        "Fixed mobile viewport overflow across breakpoints and added category image upload controls to the admin panel.",
      ],
      testing:
        "Checked TypeScript builds (`tsc -b && vite build`), mobile width rendering and live pages on `thechocolatebouquets.in`.",
      learned:
        "Custom gifting storefronts work best when visual discovery flows smoothly into direct customer communication and non-technical admin editing.",
    },
  },
];

export const additionalClients = [
  {
    slug: "driptown",
    title: "DripTown",
    filterTags: ["clients", "full"],
    stack: ["React", "TypeScript", "Supabase"],
    summary: "Fashion e-commerce storefront with category filtering, wishlist and product management.",
    liveUrl: "https://driptown.in/",
    repoUrl: "https://github.com/rishi-chowdary/Drip-Town",
  },
  {
    slug: "bina-aircon",
    title: "Bina Aircon",
    filterTags: ["clients"],
    stack: ["HTML", "CSS", "JavaScript"],
    summary: "Local AC repair and maintenance site built for mobile search and WhatsApp visit requests.",
    liveUrl: "https://bina-aircon.vercel.app/",
    repoUrl: null,
  },
  {
    slug: "saikiran-digitals",
    title: "Saikiran Digitals",
    filterTags: ["clients", "full"],
    stack: ["React", "TypeScript", "Supabase"],
    summary: "Photography portfolio linking wedding and portrait galleries with client booking enquiries.",
    liveUrl: "https://saikiran-digitals.vercel.app/",
    repoUrl: "https://github.com/rishi-chowdary/Saikiran-Digitals",
  },
];

export const currentlyBuilding = [
  {
    slug: "fitdesk",
    title: "FitDesk",
    category: "Multi-Tenant SaaS",
    status: "In active development",
    filterTags: ["building", "backend", "full"],
    description:
      "A multi-tenant platform for independent gyms and clubhouses to manage memberships, attendance and payments.",
    focus: "Tenant isolation with PostgreSQL row-level security, split-token authentication and permissions.",
    planned: "QR check-in rollout, automated WhatsApp fee reminders and door-access hardware support.",
    stack: ["Python", "FastAPI", "PostgreSQL", "React", "Docker"],
  },
  {
    slug: "ai-financial-os",
    title: "AI Financial OS",
    category: "Financial Software & AI",
    status: "In active development",
    filterTags: ["building", "ai", "backend", "full"],
    description:
      "An accounting workspace for businesses to import, organize and analyse financial transactions.",
    focus: "Double-entry accounting core, CSV/Excel ingestion, GST setup and ARQ background jobs.",
    planned: "Local Ollama transaction classification tuning and interactive financial reporting views.",
    stack: ["FastAPI", "PostgreSQL", "Redis", "Next.js", "Ollama"],
  },
];

export const ideasAndResearch = [
  {
    slug: "ai-incident-response-copilot",
    title: "AI Incident Response Copilot",
    status: "Concept · Planned",
    category: "Artificial Intelligence & Cybersecurity",
    filterTags: ["ai"],
    summary:
      "Concept for a defensive workflow assistant to help security analysts triage logs, prioritise alerts and draft incident remediation notes.",
  },
  {
    slug: "surrogacy-verification-system",
    title: "Surrogacy Verification System (JanmaChain)",
    status: "Research & Specification",
    category: "Digital Trust & Healthcare Compliance",
    filterTags: ["backend"],
    summary:
      "Architecture and regulatory compliance research exploring privacy-preserving, tamper-evident verification records aligned with Indian surrogacy law.",
  },
  {
    slug: "kanoonsaathi-2-0",
    title: "KanoonSaathi 2.0",
    status: "Proposed Extension",
    category: "Legal Technology & AI",
    filterTags: ["ai"],
    summary:
      "Proposed follow-on research to extend KanoonSaathi with Indian regional language support, contract comparison and broader statutory coverage.",
  },
];

export const allCaseStudies = [
  ...featuredEngineering,
  ...additionalEngineering,
  ...featuredClients,
];
