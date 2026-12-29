export const featuredEngineering = [
  {
    slug: "kanoonsaathi",
    route: "/projects/kanoonsaathi",
    featured: true,
    primaryFeature: true,
    year: "2026",
    title: "KanoonSaathi",
    category: "Artificial Intelligence & Natural Language Processing",
    filterTags: ["ai", "backend"],
    stack: ["Python", "Flask", "NLP", "RAG", "BM25", "Sentence Embeddings", "Local AI"],
    homeSummary:
      "An offline legal document assistant that helps readers identify potentially risky clauses, understand complex contract language and find relevant Indian statutory provisions while keeping documents on their own device.",
    contribution:
      "I led system architecture and NLP development in a four-member team, working on clause extraction, hybrid BM25 + semantic retrieval and source-backed answers.",
    repoUrl: "https://github.com/rishi-chowdary/KanoonSaathi",
    liveUrl: null,
    media: {
      base: "/assets/projects/kanoonsaathi-clauses",
      widths: [720, 1280],
      width: 1280,
      height: 800,
      alt: "KanoonSaathi extracted clause analysis view showing a Master Services Agreement, Uncapped Indemnification high-risk flag, source match badge and plain-English explanation.",
      caption: "Sanitized sample contract (`one_sided_agreement.pdf`) showing clause extraction, risk severity and Simple English mode.",
    },
    gallery: [
      {
        base: "/assets/projects/kanoonsaathi-studio",
        widths: [720, 1280],
        width: 1280,
        height: 800,
        alt: "KanoonSaathi Simplification Studio displaying Indian BNS 2023, IPC 1860 and Constitution of India lookup alongside plain-language clause rewriting.",
        caption: "Standalone Simplification Studio with offline BNS 2023, IPC 1860 and Constitutional provision lookup.",
      },
      {
        base: "/assets/projects/kanoonsaathi-summary",
        widths: [720, 1280],
        width: 1280,
        height: 800,
        alt: "KanoonSaathi executive summary view for a sample residential lease agreement showing SHA-256 digest and verified source quote percentage.",
        caption: "Executive summary and SHA-256 document digest for a sample residential rental agreement.",
      },
    ],
    caseStudy: {
      teamAndTimeline: "Team of 4 (Lead Architect & NLP) · Nov 2026",
      overview:
        "KanoonSaathi is a local-first Python and Flask web application built for Indian contracts and statutory texts—including Bharatiya Nyaya Sanhita (BNS 2023), Indian Penal Code (IPC 1860) cross-references and Constitutional articles. Documents are processed completely on-device without transmitting contract text to external AI APIs.",
      problem:
        "Contracts and statutory texts often bury unilateral indemnities, termination penalties and renewal traps inside dense legal prose. Sending private employment contracts, leases or NDAs to external cloud LLM APIs introduces confidentiality risks, while generative models can fabricate quotes or miss exact Indian statutory section mappings.",
      role:
        "Working in a four-member engineering team (Pusuluri Rishi Chowdary, Pooja Kumari, Piyush Saxena and Arvind Bansal), I led the system architecture and core NLP development—designing the modular Flask blueprints, 10-table MySQL schema, character-offset clause segmentation, hybrid BM25 + SBERT retrieval and extractive Q&A with explicit refusal thresholds.",
      functionality: [
        "PDF, DOCX and plain-text ingestion using PyMuPDF, python-docx and automatic Tesseract OCR fallback on low-text scanned pages.",
        "Heading-aware and legal-abbreviation-aware clause segmentation preserving exact character offsets (`full_text[start:end]`).",
        "Ensemble classification across 22 contract and Indian statutory categories combining LEDGAR DistilBERT, SBERT prototypes and YAML keyword rules.",
        "Three deterministic simplification modes (Simple English, Detailed, Professional) backed by a 200+ term legal glossary and preservation checks.",
        "Contract risk flagging, missing-provision checklists, hybrid document Q&A and 10-section ReportLab PDF reports.",
      ],
      technicalDecisions: [
        "Chose fully local in-process inference (all-MiniLM-L6-v2, deepset/minilm-uncased-squad2, spaCy en_core_web_md, LEDGAR DistilBERT) instead of hosted LLM APIs so zero document bytes leave the machine.",
        "Used rule-based glossary rewriting and sentence splitting for simplification instead of a generative LLM, trading conversational fluency for reliable preservation of numbers, rupee amounts, dates and negations.",
        "Required every extracted clause and risk quote to validate as an exact substring slice of the extracted text, preventing paraphrased or fabricated quotes.",
      ],
      challengesAndSolutions: [
        "Challenge: Everyday user questions share few tokens with statutory wording, while section numbers such as `Section 498A` or `Article 21A` fail under pure semantic embeddings.",
        "Solution: Combined dense cosine similarity from Sentence-BERT (`all-MiniLM-L6-v2`) with sparse BM25 token scoring via Reciprocal Rank Fusion (`rrf_k = 60`), followed by an extractive SQuAD 2.0 span scorer that returns `'The document does not appear to address this.'` when below threshold.",
      ],
      codeSnippet: {
        title: "Hybrid Retrieval with Reciprocal Rank Fusion (`app/nlp/retrieval.py`)",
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
        "Verified with 114 automated unit, integration and security tests in pytest, an offline evaluation suite (`evaluation/RESULTS.md`) across annotated gold sample contracts (`100%` clause recall and `100%` source offset match, `9/10` answerable Q&A accuracy, `5/5` unanswerable refusals, `0.65s` average local CPU latency), and Ruff/Black lint checks.",
      limitations: [
        "Not a substitute for qualified legal counsel; risk descriptions filter out definitive legal claims ('illegal', 'void', 'unenforceable').",
        "Rule-based simplification can read mechanically on multi-clause boilerplate compared with generative LLMs.",
        "LEDGAR DistilBERT weights originate from US corporate filings, and NLP rules currently target English documents only.",
      ],
      learned:
        "Combining lexical retrieval, dense embeddings and deterministic verification checks creates more predictable and auditable behaviour on sensitive documents than relying on a single generative prompt.",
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
      "A Discord management platform that brings moderation, member verification and support tickets into a shared administrative dashboard with live event updates.",
    contribution:
      "I structured the npm-workspaces monorepo across three TypeScript applications and two shared packages, wiring Discord gateway events through Express and Socket.IO to the Next.js console.",
    repoUrl: "https://github.com/rishi-chowdary/Ghost-Corporation",
    liveUrl: "https://ghost-corp.vercel.app/",
    diagramThumb: true,
    media: {
      base: "/assets/projects/ghost-shield",
      widths: [720, 1280],
      width: 1280,
      height: 800,
      alt: "Ghost Corporation Ghost Shield administrative sign-in portal deployed on Vercel.",
      caption: "Public administrative authentication gate (`Ghost Shield`) protecting guild controls.",
    },
    caseStudy: {
      teamAndTimeline: "Solo Developer · Late 2026",
      overview:
        "Ghost Corporation connects community operations inside Discord with a browser-based administrative control plane. Moderators manage anti-nuke shield rules, ticket panels, role verification, welcome/goodbye embeds and server playlists without exposing bot credentials on the client.",
      problem:
        "Running a Discord bot alongside a web dashboard often leads to duplicated Mongoose schemas, mismatched configuration validation and stale browser views whenever moderators run slash commands directly inside Discord.",
      role:
        "I architected the TypeScript monorepo (`apps/bot`, `apps/api`, `apps/dashboard`, `packages/database`, `packages/shared`), built the Express + Socket.IO API gateway and created the Next.js administrative portal.",
      functionality: [
        "Discord event listeners and slash commands using `discord.js` v14 and `@discordjs/voice` for moderation, verification buttons, ticket transcripts and server audio queues.",
        "Shared Mongoose models and `ioredis` caching packaged in `@ghost-corp/database` so bot and API read/write identical guild schemas.",
        "Express REST gateway secured with Helmet headers, CORS policies and `express-rate-limit`, paired with Socket.IO live updates.",
        "Protected Next.js 14 dashboard supporting server switching, anti-nuke thresholds, multi-dropdown ticket panels and transcript archiving.",
      ],
      technicalDecisions: [
        "Extracted database models and Redis connection management into a workspace package (`packages/database`) instead of maintaining separate schema definitions in the bot and API.",
        "Separated the long-running Discord gateway + voice worker (`Render` / `PM2`) from the Vercel-hosted Next.js frontend to handle persistent WebSocket and voice stream requirements cleanly.",
      ],
      challengesAndSolutions: [
        "Challenge: Changes triggered by slash commands inside Discord left open administrative browser tabs out of sync, while music streaming encountered upstream YouTube throttling on cloud hosts.",
        "Solution: Broadcast guild mutations over Socket.IO channels to connected dashboard sessions and added resilient fallback audio source resolution with `ffmpeg-static` raw PCM piping.",
      ],
      testing:
        "Verified across TypeScript project builds (`tsc -b` across all five workspaces) and live deployment of the `Ghost Shield` frontend at `ghost-corp.vercel.app` (verified HTTP 200).",
      limitations: [
        "Public visitors see only the `Ghost Shield` authentication portal; guild configuration tabs require valid administrator credentials and a connected Discord server.",
      ],
      learned:
        "Sharing typed schemas across runtime boundaries inside a monorepo eliminates drift early, while decoupling gateway workers from serverless frontends keeps deployment targets clean.",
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
      "A campus lost-and-found platform where students report missing belongings with photos and location coordinates, browse reports and contact finders privately.",
    contribution:
      "I designed the database schema and reporting workflow—building an initial Java Servlets + JDBC + MySQL backend before shipping a serverless JavaScript + Supabase deployment.",
    repoUrl: "https://github.com/rishi-chowdary/Lost-Link",
    liveUrl: "https://lost-link-kappa.vercel.app/lostlink/index.html",
    media: {
      base: "/assets/projects/lostlink-report",
      widths: [720, 1280],
      width: 1280,
      height: 800,
      alt: "LostLink lost item reporting form with category selection, detailed description, date, location and optional photo upload.",
      caption: "Live LostLink item reporting form (`postlost.html`) capturing category, location, optional GPS coordinates and photos.",
    },
    gallery: [
      {
        base: "/assets/projects/lostlink-home",
        widths: [720, 1280],
        width: 1280,
        height: 800,
        alt: "LostLink landing interface highlighting item cards and reporting actions.",
        caption: "LostLink live Vercel entry page and sample item card.",
      },
    ],
    caseStudy: {
      teamAndTimeline: "Solo Developer · 2026",
      overview:
        "LostLink helps students report lost or found belongings across campus without relying on scattered group chat messages. Note the two distinct versions: the original backend was built with Java Servlets, JDBC and MySQL packaged for Apache Tomcat 9, while the live static Vercel deployment runs HTML5/JavaScript directly against Supabase.",
      problem:
        "Short text posts about a missing phone, ID card or backpack rarely contain enough detail to verify ownership, and contacting a stranger across campus often exposes personal phone numbers prematurely.",
      role:
        "I designed the relational schema (`profiles`, `lost_items`, `found_items`, `complaints`, `messages`), implemented authentication and photo uploads, and built the client-side encrypted messaging layer.",
      functionality: [
        "Structured lost and found item reports capturing category, colour, dimensions, date, location, optional latitude/longitude coordinates and uploaded photographs.",
        "Community item feed and filtering across lost and found submissions, plus administrative moderation and complaint handling.",
        "Direct in-app messaging backed by Supabase Realtime presence, typing indicators, read receipts and browser-side Web Crypto encryption (`PBKDF2` + `AES-GCM-256`).",
      ],
      technicalDecisions: [
        "Clearly separated the Tomcat 9 Java Servlets architecture (demonstrating JDBC and relational MySQL engineering) from the serverless Vercel + Supabase edition (allowing zero-cost static hosting without an always-on servlet container).",
        "Added client-side `AES-GCM-256` encryption in `lostlink/js/crypto.js` so message payloads stored in Postgres hold ciphertext rather than plaintext.",
      ],
      challengesAndSolutions: [
        "Challenge: Early inbox reloads triggered double notifications and slow key derivation during rendering of conversation previews.",
        "Solution: Cached derived `CryptoKey` instances per conversation pair in memory, decrypted sidebar previews in parallel and separated historical unread badges from real-time Supabase `INSERT` notifications.",
      ],
      codeSnippet: {
        title: "Client-side Web Crypto Key Derivation (`lostlink/js/crypto.js`)",
        language: "javascript",
        code: `async function _deriveKey(uid1, uid2) {
  const [a, b] = [uid1, uid2].sort();
  const cacheKey = \`\${a}|\${b}\`;
  if (_keyCache.has(cacheKey)) return _keyCache.get(cacheKey);

  const raw = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(\`LL_MSG_\${a}_\${b}\`),
    { name: 'PBKDF2' },
    false,
    ['deriveKey']
  );
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: _SALT, iterations: 10_000, hash: 'SHA-256' },
    raw,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}`,
      },
      testing:
        "Verified live static routes on Vercel (`lost-link-kappa.vercel.app/lostlink/index.html` and `postlost.html`, HTTP 200) and relational table schemas in `supabase_schema.sql`.",
      limitations: [
        "The live Vercel URL hosts the static JavaScript + Supabase version, not the earlier Java Servlet/Tomcat `.war` runtime.",
        "Client-side message key derivation uses deterministic user-ID material for convenience rather than asymmetric key exchange.",
      ],
      learned:
        "Migrating a project across architectures clarifies which guarantees live in the database schema versus the transport layer, and keeping product messaging lightweight lowers friction for campus users.",
    },
  },
];

export const additionalEngineering = [
  {
    slug: "android-remote-lab",
    route: "/projects/android-remote-lab",
    featured: false,
    year: "2026",
    title: "Android Remote Lab",
    category: "Android Development & Device Testing",
    filterTags: ["backend"],
    stack: ["Android", "Kotlin", "Python", "FastAPI", "SQLite", "Pytest"],
    homeSummary:
      "A privacy-focused Android diagnostics and local device testing platform that pairs authorized handsets, validates exported JSON reports and stores history in SQLite.",
    contribution:
      "I built the Kotlin Android diagnostic client, FastAPI backend, SHA-256 duplicate detection and automated test suite (85 Python tests and 3 JVM unit tests verified on host).",
    repoUrl: null,
    repoNote: "Private repository",
    liveUrl: null,
    caseStudy: {
      teamAndTimeline: "Solo Developer · December 2026",
      overview:
        "Android Remote Lab collects non-sensitive system diagnostics (battery, RAM, storage and local tool checks) from an Android device through explicit user interaction and sends validated JSON snapshots or user-approved WebRTC sessions to a local FastAPI dashboard.",
      problem:
        "Testing device diagnostic workflows repeatedly requires clear authorization boundaries, deterministic schema validation and duplicate filtering without relying on background telemetry or cloud storage.",
      role:
        "I developed both the Kotlin/Jetpack Compose Android application (targeting API 37, supporting API 26+) and the Python FastAPI + SQLite dashboard server.",
      functionality: [
        "Manual JSON diagnostic report export from Android and parameterized SQLite ingestion on localhost.",
        "SHA-256 payload fingerprinting to prevent duplicate report imports alongside CSV/JSON export and historical comparison views.",
        "Opt-in WebRTC camera/audio session preview that keeps local streams muted by default and stops captures immediately on navigation.",
      ],
      technicalDecisions: [
        "Bound the FastAPI service strictly to `127.0.0.1` and blocked cleartext traffic and screenshots (`FLAG_SECURE`) on sensitive Android camera/GPS/library screens.",
        "Replaced live remote shell execution with explicit, user-triggered snapshot export to keep privacy boundaries clear.",
      ],
      challengesAndSolutions: [
        "Challenge: Ensuring optional local media tools did not silently request broad storage or background location permissions.",
        "Solution: Scoped permissions per feature, audited the built APK manifest via `aapt` and verified `apksigner` v2 and `zipalign` checks in Phase 10.",
      ],
      testing:
        "Host regression suite (`python -m pytest tests -q -W error`) verified 85 passing backend and dashboard tests in 1.26s, alongside 3 passing JVM unit tests (`assembleDebug`, `testDebugUnitTest`, `lintDebug` with 0 errors in Phase 10).",
      limitations: [
        "Diagnostics represent explicit point-in-time snapshots rather than continuous background telemetry; SQLite storage is unencrypted at rest and Phase 10 checks were executed on host prior to physical device instrumentation.",
      ],
      learned:
        "Designing mobile-to-backend tools with strict consent boundaries early simplifies manifest auditing and prevents accidental privilege creep.",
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
    stack: ["Node.js", "Express.js", "MongoDB", "JavaScript", "Server-Sent Events"],
    homeSummary:
      "A collaborative task management application with shared Kanban boards, OTP email verification, role-based access control and live board synchronization over Server-Sent Events.",
    contribution:
      "I implemented the Express REST API, MongoDB models, JWT/bcrypt authentication with Gmail OTP verification and the SSE event broadcaster.",
    repoUrl: "https://github.com/rishi-chowdary/TeamFlow",
    liveUrl: null,
    caseStudy: {
      teamAndTimeline: "Solo Developer · May 2026",
      overview:
        "TeamFlow enables project teams to organize boards, assign tasks and manage Admin vs Member permissions with live updates across open browser sessions.",
      problem:
        "Teammates viewing the same project board often work off stale state unless task edits, status transitions and assignments propagate automatically.",
      role:
        "I built the full Node.js/Express backend, Mongoose schemas, role-checking middleware, member/admin portals and client-side `EventSource` subscription.",
      functionality: [
        "6-digit OTP email verification via Nodemailer, bcrypt password hashing and 24-hour JWT sessions.",
        "Project creation, email member invitations, role-based task assignments and dedicated Admin/Member dashboards.",
        "Server-Sent Events endpoint (`/api/events`) broadcasting task creation, updates and deletions to active clients.",
      ],
      technicalDecisions: [
        "Selected native Server-Sent Events (`text/event-stream`) instead of bidirectional WebSockets because task mutations already arrive over authenticated REST endpoints and clients only need one-way state invalidation.",
      ],
      challengesAndSolutions: [
        "Challenge: Handling disconnected browser clients inside the active `sseClients` map without throwing unhandled write errors.",
        "Solution: Wrapped stream writes in guarded cleanup handlers and attached `req.on('close')` listeners to prune closed client sockets.",
      ],
      testing:
        "Verified authentication, project membership routes, task CRUD and SSE broadcast events locally against MongoDB Atlas (note: the earlier Railway preview URL now returns 404 and is intentionally omitted).",
      limitations: [
        "No longer hosted on a live preview URL; runs locally against MongoDB and SMTP credentials.",
      ],
      learned:
        "Unidirectional Server-Sent Events keep real-time invalidation simple when mutations already pass through standard REST middleware.",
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
      "A lead management application connecting a public enquiry form with a private JWT-protected administrative dashboard for searching, updating and exporting customer enquiries.",
    contribution:
      "I built the React 19 + TypeScript frontend, shared Zod validation schemas, Express rate-limited API and Supabase persistence.",
    repoUrl: "https://github.com/rishi-chowdary/LeadDesk-Mini-Auth",
    liveUrl: "https://lead-desk-mini-auth.vercel.app/",
    media: {
      base: "/assets/projects/leaddesk-desktop",
      widths: [720, 1280],
      width: 1280,
      height: 800,
      alt: "LeadDesk Mini public enquiry landing page and metrics overview.",
      caption: "Public enquiry portal connected to the private admin lead dashboard.",
    },
    caseStudy: {
      teamAndTimeline: "Solo Developer · July 2026",
      overview:
        "LeadDesk Mini separates unauthenticated lead capture from authenticated administrative triage. Visitors submit validated enquiries without logging in, while staff sign in to search leads, transition statuses (`New`, `Contacted`, `Closed`) and export CSV reports.",
      problem:
        "Businesses need frictionless public enquiry capture without exposing customer contact records to unauthenticated reads or unvalidated spam submissions.",
      role:
        "I built the React Hook Form + Zod frontend, Express serverless API (`api/submit-lead.ts` and `server/app.ts`) with rate limiting and HTML escaping, and Supabase PostgreSQL schema.",
      functionality: [
        "Dual-side Zod validation (client React Hook Form + server API) with rate limiting on `POST` submissions.",
        "JWT-authenticated admin portal featuring instant search, status filtering, status mutation and one-click CSV export.",
        "Graceful local-storage fallback demo mode when Supabase environment keys are not configured.",
      ],
      technicalDecisions: [
        "Used shared Zod validation rules and server-side `he` entity escaping alongside Express rate limits rather than trusting client-side validation alone.",
      ],
      challengesAndSolutions: [
        "Challenge: Separating public `INSERT` permissions from protected `SELECT`/`UPDATE`/`DELETE` operations across both Express routes and Vercel serverless functions.",
        "Solution: Isolated public submission onto a dedicated rate-limited endpoint and enforced JWT verification middleware across administrative routes.",
      ],
      testing:
        "Verified production TypeScript build (`tsc -b && vite build`) and live deployment at `lead-desk-mini-auth.vercel.app` (HTTP 200).",
      limitations: [
        "Single-admin authentication credential configuration intended for small-team evaluation rather than multi-tenant RBAC.",
      ],
      learned:
        "Keeping public write paths isolated from private read/update endpoints makes rate limiting and validation straightforward.",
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
    stack: ["Next.js", "TypeScript", "Supabase", "Razorpay", "Tailwind CSS"],
    homeSummary:
      "I developed an automotive accessories storefront where customers browse products by vehicle compatibility, choose online checkout or cash on delivery, and place orders backed by an admin portal.",
    responsibilities:
      "Storefront UI, vehicle-fitment filtering, Razorpay & COD checkout, inventory/order management and GST invoice printing.",
    liveUrl: "https://sonucaraccessories.in/",
    repoUrl: null,
    media: {
      base: "/assets/clients/sonu-desktop",
      widths: [640, 1280],
      width: 1280,
      height: 800,
      alt: "Sonu Car Accessories desktop storefront showing vehicle fitment selector and Shakarpur workshop hero.",
      caption: "Desktop storefront featuring vehicle-specific fitment discovery and workshop services.",
    },
    mobileMedia: {
      base: "/assets/clients/sonu-mobile",
      widths: [420],
      width: 420,
      height: 909,
      alt: "Sonu Car Accessories mobile layout showing responsive search bar and action buttons.",
      caption: "Mobile shopping layout with quick WhatsApp query and bottom navigation bar.",
    },
    caseStudy: {
      overview:
        "Built for an automotive accessories shop and fitting workshop in Shakarpur, Delhi (`sonucaraccessories.in`), enabling customers across India to find vehicle-compatible accessories, book studio installations and pay online or via cash on delivery.",
      problem:
        "Car owners buying infotainment units, mats, cameras or lighting frequently abandon generic catalogues when they cannot confirm whether a part fits their specific car model and variant.",
      role:
        "I designed and developed the Next.js 16 App Router storefront, Supabase PostgreSQL schema, Razorpay signature-verified checkout, cash-on-delivery enforcement, admin inventory tools and printable GST invoice views.",
      functionality: [
        "Product catalogue with instant search, 3-state vehicle-fitment compatibility (`verified_compatible`, `needs_confirmation`, `not_verified`), side-by-side comparison (`/compare`) and a 5-step sound system configurator (`/builder`).",
        "Integer-paise server-authoritative checkout supporting Razorpay (UPI, cards, netbanking with HMAC SHA-256 verification and idempotent webhook logging) plus Cash on Delivery capped at ₹10,000.",
        "Administrative portal for catalog updates, stock audit adjustments, order fulfillment status, installation slot bookings and warranty registration.",
      ],
      technicalDecisions: [
        "Performed all monetary calculations on the server in integer paise using live Supabase catalog prices rather than trusting client-submitted totals.",
        "Used Next.js App Router with static prerendering across product routes and cache-invalidated Supabase queries for up-to-date pricing.",
      ],
      challengesAndSolutions: [
        "Challenge: Free-shipping and fixed-amount coupons risked driving small cart subtotals to zero or creating mismatched tax invoice totals.",
        "Solution: Added strict server-side coupon floor checks, single-page isolated print stylesheets for GST invoices and explicit stock audit logs on product updates.",
      ],
      testing:
        "Covered core business logic with 22 Vitest unit/integration tests, ESLint checks, Next.js production build checks and live domain verification (`sonucaraccessories.in`, HTTP 200).",
      learned:
        "Commercial e-commerce code lives or dies by server-side price validation, idempotent payment webhooks and clear operational tools for non-technical shop owners.",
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
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "WhatsApp"],
    homeSummary:
      "I developed a website for an event planning business in Noida and Delhi NCR where customers explore decoration services, browse galleries and request quotes via form or WhatsApp.",
    responsibilities:
      "Service catalogue architecture, gallery & reel showcases, WhatsApp enquiry routing, structured quote form and admin portal.",
    liveUrl: "https://krishaeventco.in/",
    repoUrl: null,
    media: {
      base: "/assets/clients/krisha-desktop",
      widths: [640, 1280],
      width: 1280,
      height: 800,
      alt: "Krisha Event Co desktop website displaying event services and quote request calls to action.",
      caption: "Desktop landing page and service overview for Krisha Event Co.",
    },
    mobileMedia: {
      base: "/assets/clients/krisha-mobile",
      widths: [420],
      width: 420,
      height: 909,
      alt: "Krisha Event Co mobile view displaying responsive service grid and WhatsApp quote shortcut.",
      caption: "Mobile service discovery and quick WhatsApp quote workflow.",
    },
    caseStudy: {
      overview:
        "Built for Krisha Event Co (`krishaeventco.in`), an event decor and celebration planning team serving Noida, Delhi and NCR. The website organizes 14+ celebration and corporate add-on services alongside visual galleries and direct enquiry channels.",
      problem:
        "Event clients rarely fit one rigid booking form: some want to browse past decor setups and submit event dates through a structured form, while others prefer messaging a coordinator directly on WhatsApp.",
      role:
        "I developed the Next.js 16 + TypeScript application, Supabase PostgreSQL storage, admin image/reel management portal and mobile-first responsive layouts.",
      functionality: [
        "Service discovery across birthdays, engagements, anniversaries and corporate events with visual decor galleries and native video reel playback.",
        "Dual enquiry workflow combining country-code validated contact forms with pre-filled WhatsApp quote routing.",
        "Administrative portal for updating homepage imagery and managing service/reel entries.",
      ],
      technicalDecisions: [
        "Moved contact forms higher in the mobile viewport and replaced third-party embed frames with native MP4 playback to reduce layout shift and improve mobile responsiveness.",
      ],
      challengesAndSolutions: [
        "Challenge: Balancing heavy visual event photography and Instagram reels against fast mobile page loads.",
        "Solution: Configured responsive grid layouts, streamlined asset loading and native video rendering without heavy social-embed scripts.",
      ],
      testing:
        "Verified production Next.js builds, mobile form validation (country-code and digit length enforcement) and live deployment at `krishaeventco.in` (HTTP 200).",
      learned:
        "Iterating directly with an active events business showed how small mobile layout refinements—like moving enquiry triggers up and avoiding external iframe embeds—make customer outreach much smoother.",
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
    stack: ["React", "TypeScript", "Supabase", "Tailwind CSS", "WhatsApp"],
    homeSummary:
      "A custom gifting storefront where customers browse chocolate bouquets, flower bouquets and personalized hampers by occasion and send customisation requests directly.",
    responsibilities:
      "Occasion-based catalogue, product & category admin panel, SEO metadata/JSON-LD and WhatsApp customisation flow.",
    liveUrl: "https://thechocolatebouquets.in/",
    repoUrl: null,
    media: {
      base: "/assets/clients/bouquet-desktop",
      widths: [640, 1280],
      width: 1280,
      height: 800,
      alt: "The Chocolate Bouquets desktop storefront showcasing handcrafted chocolate bouquets and customisation actions.",
      caption: "Desktop storefront highlighting custom gifting collections and category navigation.",
    },
    mobileMedia: {
      base: "/assets/clients/bouquet-mobile",
      widths: [420],
      width: 420,
      height: 909,
      alt: "The Chocolate Bouquets mobile view displaying category swipe strip and shopping actions.",
      caption: "Mobile storefront with category browsing and zero horizontal overflow.",
    },
    caseStudy: {
      overview:
        "Developed for The Chocolate Bouquets (`thechocolatebouquets.in`), enabling gift buyers to browse handcrafted chocolate arrangements, men's and women's hampers and custom occasion gifts across India.",
      problem:
        "Unlike standardized off-the-shelf items, personalized gift hampers require visual inspiration paired with quick customisation requests for chocolates, ribbons, notes and occasion themes.",
      role:
        "I built the React 19 + TypeScript + Vite storefront, Supabase product and category backend, admin picture upload controls, dynamic per-page SEO/JSON-LD metadata and mobile responsiveness fixes.",
      functionality: [
        "Occasion and recipient category browsing (`Bouquets`, `Men's Hampers`, `Women's Hampers`) with search and product detail views.",
        "Guided customisation enquiry and WhatsApp order handoff alongside admin category and product image management.",
        "PWA manifest configuration and structured product JSON-LD snippets.",
      ],
      technicalDecisions: [
        "Backed product and category listings with Supabase while keeping bespoke arrangement details flowing straight to WhatsApp so customers could adjust gift contents without checkout friction.",
      ],
      challengesAndSolutions: [
        "Challenge: Wide mobile category strips caused subtle horizontal overflow on narrow screens, and non-technical store operators needed a way to update category images.",
        "Solution: Eliminated right-side viewport overflow across narrow breakpoints and built category image upload/editing into the admin panel.",
      ],
      testing:
        "Verified production Vite + TypeScript builds (`tsc -b && vite build`), mobile overflow checks and live domain deployment (`thechocolatebouquets.in`, HTTP 200).",
      learned:
        "Custom gifting sites benefit from clean visual category entry points and simple admin media management more than overly rigid checkout steps.",
    },
  },
];

export const additionalClients = [
  {
    slug: "driptown",
    title: "DripTown",
    category: "Client / Commercial E-Commerce",
    year: "2026",
    filterTags: ["clients", "full"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase"],
    summary:
      "Fashion e-commerce web application with category filtering, wishlist, shopping bag, product management admin dashboard and checkout workflow.",
    liveUrl: "https://driptown.in/",
    repoUrl: "https://github.com/rishi-chowdary/Drip-Town",
  },
  {
    slug: "bina-aircon",
    title: "Bina Aircon",
    category: "Client Work · Local HVAC Services",
    year: "2026",
    filterTags: ["clients"],
    stack: ["HTML", "CSS", "JavaScript", "JSON-LD"],
    summary:
      "Fast, mobile-friendly service site for a Noida AC repair business structured around local SEO schema, service selection and WhatsApp visit requests.",
    liveUrl: "https://bina-aircon.vercel.app/",
    repoUrl: null,
  },
  {
    slug: "saikiran-digitals",
    title: "Saikiran Digitals",
    category: "Client Work · Photography Studio",
    year: "2026",
    filterTags: ["clients", "full"],
    stack: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
    summary:
      "Photography studio portfolio pairing curated wedding and portrait galleries with service packages and client booking enquiries.",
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
    problem:
      "Independent gyms, fitness centres and residential clubhouses often track members, attendance and fee renewals in spreadsheets without proper tenant isolation or audit trails.",
    implemented: [
      "Multi-tenant PostgreSQL architecture enforced with Row-Level Security (`FORCE RLS`) and separate database roles.",
      "Split-token authentication, role-based access control, session management and member/plan lifecycle management.",
      "Attendance logging, GST-aware invoicing, double-entry ledger entries, transactional outbox with ARQ/Redis and React frontend.",
    ],
    nextMilestone:
      "Production hardening across modules, QR check-in rollout, automated WhatsApp fee reminders and optional biometric/door-access hardware integration.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis", "React", "Docker"],
  },
  {
    slug: "ai-financial-os",
    title: "AI Financial OS",
    category: "Financial Software & Artificial Intelligence",
    status: "In active development",
    filterTags: ["building", "ai", "backend", "full"],
    problem:
      "Small businesses spend hours reconciling bank CSV/Excel exports into double-entry ledgers and GST categories while needing strict accounting guarantees.",
    implemented: [
      "Company setup, GST configuration, double-entry accounting core and CSV/Excel data ingestion via FastAPI + Alembic migrations.",
      "Role-based permissions, audit logs and asynchronous background classification queues powered by Redis and ARQ.",
      "Local Ollama provider abstraction (`qwen2.5` + `nomic-embed-text`) with deterministic rule engine and human-in-the-loop review queue.",
    ],
    nextMilestone:
      "Refining local Ollama classification accuracy on real business ledgers and completing interactive financial reporting dashboards.",
    stack: ["FastAPI", "PostgreSQL", "Redis", "ARQ", "Alembic", "Next.js", "Ollama", "Docker"],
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
      "Concept for a defensive workflow assistant to help security analysts triage logs, prioritise alerts and draft structured incident remediation notes.",
  },
  {
    slug: "surrogacy-verification-system",
    title: "Surrogacy Verification System (JanmaChain)",
    status: "Research & Specification",
    category: "Digital Trust & Healthcare Compliance",
    filterTags: ["backend"],
    summary:
      "Ongoing architecture and regulatory compliance research (`JanmaChain`) exploring privacy-preserving, tamper-evident verification workflows aligned with Indian surrogacy regulations.",
  },
  {
    slug: "kanoonsaathi-2-0",
    title: "KanoonSaathi 2.0",
    status: "Proposed Extension",
    category: "Legal Technology & AI",
    filterTags: ["ai"],
    summary:
      "Proposed follow-on research to extend KanoonSaathi with Indian regional language support, side-by-side contract version comparison and broader statutory coverage.",
  },
];

export const allCaseStudies = [
  ...featuredEngineering,
  ...additionalEngineering,
  ...featuredClients,
];

