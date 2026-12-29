/**
 * Authentic, theme-aware SVG architecture diagrams derived directly from verified repositories.
 */

export function renderGhostThumbnailSvg() {
  return `
    <svg class="arch-svg arch-svg-thumb" viewBox="0 0 800 500" role="img" aria-label="Ghost Corporation monorepo architecture: Discord Bot connects to Shared MongoDB and Redis layer, which feeds the Express REST and Socket.IO API gateway and Next.js administrative dashboard." xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="500" fill="var(--diagram-surface)"/>
      <g stroke="var(--border)" stroke-width="1">
        <line x1="0" y1="64" x2="800" y2="64"/>
        <line x1="0" y1="444" x2="800" y2="444"/>
      </g>
      <text x="32" y="40" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="13" font-weight="500">ghost-corp · npm workspaces monorepo</text>
      <text x="768" y="40" text-anchor="end" fill="var(--accent)" font-family="var(--font-mono)" font-size="13" font-weight="500">apps/* + packages/*</text>

      <!-- Node 1: Discord Bot -->
      <rect x="40" y="106" width="210" height="148" rx="10" fill="var(--diagram-node)" stroke="var(--border-strong)" stroke-width="1.5"/>
      <text x="58" y="136" fill="var(--accent)" font-family="var(--font-mono)" font-size="12" font-weight="500">apps/bot</text>
      <text x="58" y="164" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="18" font-weight="600">Discord Client</text>
      <text x="58" y="190" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13">Moderation &amp; Anti-Nuke</text>
      <text x="58" y="210" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13">Ticket Panels &amp; Voice</text>
      <text x="58" y="236" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="11.5">discord.js v14 · @discordjs/voice</text>

      <!-- Node 2: API Gateway -->
      <rect x="295" y="106" width="210" height="148" rx="10" fill="var(--diagram-accent-bg)" stroke="var(--accent)" stroke-width="1.5"/>
      <text x="313" y="136" fill="var(--accent)" font-family="var(--font-mono)" font-size="12" font-weight="500">apps/api</text>
      <text x="313" y="164" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="18" font-weight="600">REST + Socket.IO</text>
      <text x="313" y="190" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13">Live Event Broadcasts</text>
      <text x="313" y="210" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13">Helmet · Rate Limiting</text>
      <text x="313" y="236" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="11.5">Express 4 · Socket.IO 4</text>

      <!-- Node 3: Dashboard -->
      <rect x="550" y="106" width="210" height="148" rx="10" fill="var(--diagram-node)" stroke="var(--border-strong)" stroke-width="1.5"/>
      <text x="568" y="136" fill="var(--accent)" font-family="var(--font-mono)" font-size="12" font-weight="500">apps/dashboard</text>
      <text x="568" y="164" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="18" font-weight="600">Admin Console</text>
      <text x="568" y="190" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13">Shield &amp; Ticket Config</text>
      <text x="568" y="210" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13">Guild Selector &amp; Logs</text>
      <text x="568" y="236" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="11.5">Next.js 14 · TypeScript</text>

      <!-- Horizontal Arrows -->
      <line x1="250" y1="180" x2="292" y2="180" stroke="var(--border-strong)" stroke-width="1.8"/>
      <polygon points="287,175 295,180 287,185" fill="var(--border-strong)"/>
      <line x1="505" y1="180" x2="547" y2="180" stroke="var(--accent)" stroke-width="1.8"/>
      <polygon points="542,175 550,180 542,185" fill="var(--accent)"/>

      <!-- Vertical connectors to shared package -->
      <line x1="145" y1="254" x2="145" y2="298" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="4 4"/>
      <line x1="400" y1="254" x2="400" y2="298" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="4 4"/>
      <line x1="655" y1="254" x2="655" y2="298" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="4 4"/>

      <!-- Shared Database Layer -->
      <rect x="40" y="298" width="720" height="114" rx="10" fill="var(--background-secondary)" stroke="var(--border-strong)" stroke-width="1.5"/>
      <text x="64" y="330" fill="var(--accent)" font-family="var(--font-mono)" font-size="12" font-weight="500">packages/database &amp; packages/shared</text>
      <text x="64" y="358" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="17" font-weight="600">Shared Mongoose Schemas, Redis Caching &amp; Configuration Sync</text>
      <text x="64" y="388" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="12">MongoDB (Mongoose 8) · Redis (ioredis) · Guild Settings · Verification · Transcripts</text>

      <text x="32" y="476" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="12">Event-driven moderation and live dashboard state</text>
    </svg>
  `;
}

export function renderCaseStudyArchitectureSvg(slug) {
  const diagrams = {
    kanoonsaathi: `
      <svg class="arch-svg" viewBox="0 0 920 340" role="img" aria-label="KanoonSaathi local NLP pipeline architecture: Upload and OCR feeds Clause Segmentation, Hybrid BM25 and SBERT Retrieval with Reciprocal Rank Fusion, Risk Rules, and MySQL persistence." xmlns="http://www.w3.org/2000/svg">
        <rect width="920" height="340" rx="12" fill="var(--diagram-surface)"/>
        <text x="28" y="34" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="12">100% Local Python Pipeline · Zero External Model APIs</text>

        <rect x="28" y="64" width="190" height="118" rx="8" fill="var(--diagram-node)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="44" y="92" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">01 · Ingestion</text>
        <text x="44" y="118" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">PDF / DOCX / TXT</text>
        <text x="44" y="142" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">PyMuPDF &amp; python-docx</text>
        <text x="44" y="162" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Tesseract OCR fallback</text>

        <rect x="252" y="64" width="200" height="118" rx="8" fill="var(--diagram-node)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="268" y="92" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">02 · Segmentation</text>
        <text x="268" y="118" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">Clauses &amp; Offsets</text>
        <text x="268" y="142" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Legal Punkt + regex headings</text>
        <text x="268" y="162" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">LEDGAR + SBERT + YAML rules</text>

        <rect x="486" y="64" width="200" height="118" rx="8" fill="var(--diagram-accent-bg)" stroke="var(--accent)" stroke-width="1.4"/>
        <text x="502" y="92" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">03 · Hybrid Retrieval</text>
        <text x="502" y="118" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">BM25 + SBERT RRF</text>
        <text x="502" y="142" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">all-MiniLM-L6-v2 + RRF (k=60)</text>
        <text x="502" y="162" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">minilm-uncased-squad2 QA</text>

        <rect x="720" y="64" width="172" height="118" rx="8" fill="var(--diagram-node)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="736" y="92" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">04 · Output</text>
        <text x="736" y="118" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">Verified Views</text>
        <text x="736" y="142" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Risk flags &amp; citations</text>
        <text x="736" y="162" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">ReportLab PDF export</text>

        <line x1="218" y1="123" x2="249" y2="123" stroke="var(--border-strong)" stroke-width="1.6"/>
        <polygon points="244,118 252,123 244,128" fill="var(--border-strong)"/>
        <line x1="452" y1="123" x2="483" y2="123" stroke="var(--accent)" stroke-width="1.6"/>
        <polygon points="478,118 486,123 478,128" fill="var(--accent)"/>
        <line x1="686" y1="123" x2="717" y2="123" stroke="var(--border-strong)" stroke-width="1.6"/>
        <polygon points="712,118 720,123 712,128" fill="var(--border-strong)"/>

        <rect x="28" y="218" width="864" height="90" rx="8" fill="var(--background-secondary)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="48" y="248" fill="var(--accent)" font-family="var(--font-mono)" font-size="12">Storage &amp; Guardrails · MySQL 8 (10 Tables) + Flask Blueprints</text>
        <text x="48" y="276" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="14.5" font-weight="500">Exact character-offset quote slicing · Indian BNS / IPC / Constitution YAML lookup · Per-user 404 ownership isolation</text>
      </svg>
    `,
    "ghost-corporation": renderGhostThumbnailSvg(),
    lostlink: `
      <svg class="arch-svg" viewBox="0 0 920 330" role="img" aria-label="LostLink dual architecture comparison: Version 1 Java Servlets, JDBC, MySQL on Tomcat 9 versus Version 2 Static Client with Supabase Auth, Postgres, Storage and AES-GCM-256 client messaging." xmlns="http://www.w3.org/2000/svg">
        <rect width="920" height="330" rx="12" fill="var(--diagram-surface)"/>
        <text x="28" y="34" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="12">LostLink · Two Verified Architecture Generations</text>

        <!-- V1 -->
        <rect x="28" y="56" width="864" height="106" rx="8" fill="var(--diagram-node)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="48" y="84" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="11.5">V1 · Classic Java Backend (Local / Apache Tomcat 9 WAR)</text>
        <text x="48" y="112" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">Fetch API Frontend → Java Servlets → JDBC Prepared Statements → MySQL Schema</text>
        <text x="48" y="138" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13">Session authentication, multipart image upload, GPS coordinates and JSON endpoints.</text>

        <!-- V2 -->
        <rect x="28" y="186" width="864" height="114" rx="8" fill="var(--diagram-accent-bg)" stroke="var(--accent)" stroke-width="1.4"/>
        <text x="48" y="214" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">V2 · Live Vercel Deployment (Static Client + Serverless Supabase)</text>
        <text x="48" y="242" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">HTML5 / Vanilla JS → Supabase Auth, PostgreSQL &amp; Storage + Realtime Channels</text>
        <text x="48" y="268" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13">Web Crypto API (PBKDF2 + AES-GCM-256) encrypts direct messages before writing ciphertext to Postgres.</text>
      </svg>
    `,
    "android-remote-lab": `
      <svg class="arch-svg" viewBox="0 0 920 310" role="img" aria-label="Android Remote Lab architecture: Kotlin Android app exports diagnostic JSON or pairs via session token with the FastAPI backend, SQLite database and local web dashboard." xmlns="http://www.w3.org/2000/svg">
        <rect width="920" height="310" rx="12" fill="var(--diagram-surface)"/>
        <text x="28" y="34" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="12">Android Remote Lab · Explicit User Consent &amp; Localhost Analysis</text>

        <rect x="28" y="64" width="252" height="130" rx="8" fill="var(--diagram-node)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="46" y="92" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">Android Client (Kotlin)</text>
        <text x="46" y="120" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">Device Diagnostics</text>
        <text x="46" y="144" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Battery, storage &amp; sensors</text>
        <text x="46" y="164" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Manual JSON export · ADB</text>

        <rect x="334" y="64" width="252" height="130" rx="8" fill="var(--diagram-accent-bg)" stroke="var(--accent)" stroke-width="1.4"/>
        <text x="352" y="92" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">Python Backend (FastAPI)</text>
        <text x="352" y="120" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">Validation &amp; Pairing</text>
        <text x="352" y="144" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">SHA-256 duplicate checks</text>
        <text x="352" y="164" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">85 pytest + 3 JVM unit tests</text>

        <rect x="640" y="64" width="252" height="130" rx="8" fill="var(--diagram-node)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="658" y="92" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">Local Storage &amp; UI</text>
        <text x="658" y="120" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">SQLite &amp; Dashboard</text>
        <text x="658" y="144" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Parameterized SQLite queries</text>
        <text x="658" y="164" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Comparison charts &amp; CSV export</text>

        <line x1="280" y1="129" x2="331" y2="129" stroke="var(--border-strong)" stroke-width="1.6"/>
        <polygon points="326,124 334,129 326,134" fill="var(--border-strong)"/>
        <line x1="586" y1="129" x2="637" y2="129" stroke="var(--accent)" stroke-width="1.6"/>
        <polygon points="632,124 640,129 632,134" fill="var(--accent)"/>

        <text x="28" y="246" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13.5">Privacy boundary: localhost binding, cleartext traffic blocked, FLAG_SECURE on sensitive capture screens.</text>
      </svg>
    `,
    teamflow: `
      <svg class="arch-svg" viewBox="0 0 920 280" role="img" aria-label="TeamFlow architecture: Vanilla JS Kanban client connects to Express REST routes, MongoDB Atlas models and an SSE stream for live board updates." xmlns="http://www.w3.org/2000/svg">
        <rect width="920" height="280" rx="12" fill="var(--diagram-surface)"/>
        <text x="28" y="34" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="12">TeamFlow · REST + Server-Sent Events Architecture</text>

        <rect x="28" y="64" width="256" height="122" rx="8" fill="var(--diagram-node)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="46" y="92" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">Browser Client</text>
        <text x="46" y="120" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">Kanban &amp; Portals</text>
        <text x="46" y="144" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">EventSource /api/events</text>
        <text x="46" y="164" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Member &amp; Admin views</text>

        <rect x="332" y="64" width="256" height="122" rx="8" fill="var(--diagram-accent-bg)" stroke="var(--accent)" stroke-width="1.4"/>
        <text x="350" y="92" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">Node.js + Express</text>
        <text x="350" y="120" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">API &amp; SSE Broadcaster</text>
        <text x="350" y="144" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">JWT + bcrypt + Gmail OTP</text>
        <text x="350" y="164" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Role-based middleware</text>

        <rect x="636" y="64" width="256" height="122" rx="8" fill="var(--diagram-node)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="654" y="92" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">Persistence</text>
        <text x="654" y="120" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">MongoDB / Mongoose</text>
        <text x="654" y="144" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Users, Projects &amp; Tasks</text>
        <text x="654" y="164" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Per-project role memberships</text>

        <line x1="284" y1="125" x2="329" y2="125" stroke="var(--accent)" stroke-width="1.6"/>
        <polygon points="324,120 332,125 324,130" fill="var(--accent)"/>
        <line x1="588" y1="125" x2="633" y2="125" stroke="var(--border-strong)" stroke-width="1.6"/>
        <polygon points="628,120 636,125 628,130" fill="var(--border-strong)"/>
      </svg>
    `,
  };
  return diagrams[slug] || "";
}

