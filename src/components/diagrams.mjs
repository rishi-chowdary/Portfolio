/**
 * Clean, theme-aware SVG architecture diagrams derived directly from verified repositories.
 */

export function renderGhostThumbnailSvg() {
  return `
    <svg class="arch-svg arch-svg-thumb" viewBox="0 0 800 500" role="img" aria-label="Ghost Corporation architecture: Discord bot events flow through shared MongoDB and Redis persistence and an Express plus Socket.IO API to the Next.js administrative dashboard." xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="500" fill="var(--diagram-surface)"/>
      <line x1="0" y1="58" x2="800" y2="58" stroke="var(--border)" stroke-width="1"/>
      <text x="32" y="36" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="13" font-weight="500">Ghost Corporation · Real-Time Discord &amp; Dashboard Flow</text>

      <!-- Discord Bot -->
      <rect x="38" y="96" width="212" height="156" rx="10" fill="var(--diagram-node)" stroke="var(--border-strong)" stroke-width="1.4"/>
      <text x="56" y="126" fill="var(--accent)" font-family="var(--font-mono)" font-size="12" font-weight="500">apps/bot</text>
      <text x="56" y="154" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="19" font-weight="600">Discord Bot</text>
      <text x="56" y="182" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13.5">Moderation &amp; Shield</text>
      <text x="56" y="203" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13.5">Verification &amp; Tickets</text>
      <text x="56" y="232" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="12">discord.js v14</text>

      <!-- Express API + Socket.IO -->
      <rect x="294" y="96" width="212" height="156" rx="10" fill="var(--diagram-accent-bg)" stroke="var(--accent)" stroke-width="1.5"/>
      <text x="312" y="126" fill="var(--accent)" font-family="var(--font-mono)" font-size="12" font-weight="500">apps/api</text>
      <text x="312" y="154" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="19" font-weight="600">Express API</text>
      <text x="312" y="182" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13.5">REST Control Endpoints</text>
      <text x="312" y="203" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13.5">Socket.IO Live Events</text>
      <text x="312" y="232" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="12">Express · Socket.IO</text>

      <!-- Next.js Dashboard -->
      <rect x="550" y="96" width="212" height="156" rx="10" fill="var(--diagram-node)" stroke="var(--border-strong)" stroke-width="1.4"/>
      <text x="568" y="126" fill="var(--accent)" font-family="var(--font-mono)" font-size="12" font-weight="500">apps/dashboard</text>
      <text x="568" y="154" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="19" font-weight="600">Next.js Admin UI</text>
      <text x="568" y="182" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13.5">Server Settings &amp; Rules</text>
      <text x="568" y="203" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13.5">Ticket &amp; Activity Views</text>
      <text x="568" y="232" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="12">Next.js 14 · TypeScript</text>

      <!-- Directional Arrows -->
      <line x1="250" y1="174" x2="291" y2="174" stroke="var(--border-strong)" stroke-width="1.8"/>
      <polygon points="286,169 294,174 286,179" fill="var(--border-strong)"/>
      <line x1="506" y1="174" x2="547" y2="174" stroke="var(--accent)" stroke-width="1.8"/>
      <polygon points="542,169 550,174 542,179" fill="var(--accent)"/>

      <!-- Connectors to Data Stores -->
      <line x1="144" y1="252" x2="144" y2="314" stroke="var(--border-strong)" stroke-width="1.5"/>
      <polygon points="139,309 144,317 149,309" fill="var(--border-strong)"/>
      <line x1="400" y1="252" x2="400" y2="314" stroke="var(--border-strong)" stroke-width="1.5"/>
      <polygon points="395,309 400,317 405,309" fill="var(--border-strong)"/>
      <line x1="656" y1="252" x2="656" y2="314" stroke="var(--border-strong)" stroke-width="1.5"/>

      <!-- MongoDB & Redis Layer -->
      <rect x="38" y="317" width="348" height="122" rx="10" fill="var(--background-secondary)" stroke="var(--border-strong)" stroke-width="1.4"/>
      <text x="58" y="348" fill="var(--accent)" font-family="var(--font-mono)" font-size="12" font-weight="500">packages/database</text>
      <text x="58" y="378" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="18" font-weight="600">MongoDB</text>
      <text x="58" y="406" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13.5">Shared Mongoose guild, ticket &amp; log schemas</text>

      <rect x="414" y="317" width="348" height="122" rx="10" fill="var(--background-secondary)" stroke="var(--border-strong)" stroke-width="1.4"/>
      <text x="434" y="348" fill="var(--accent)" font-family="var(--font-mono)" font-size="12" font-weight="500">packages/database</text>
      <text x="434" y="378" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="18" font-weight="600">Redis</text>
      <text x="434" y="406" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13.5">Session caching &amp; fast guild state lookups</text>
    </svg>
  `;
}

export function renderCaseStudyArchitectureSvg(slug) {
  const diagrams = {
    kanoonsaathi: `
      <svg class="arch-svg" viewBox="0 0 920 330" role="img" aria-label="KanoonSaathi local NLP pipeline architecture: Upload and OCR feeds Clause Segmentation, Hybrid BM25 and SBERT Retrieval with Reciprocal Rank Fusion, Risk Rules, and MySQL persistence." xmlns="http://www.w3.org/2000/svg">
        <rect width="920" height="330" rx="12" fill="var(--diagram-surface)"/>
        <text x="28" y="34" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="12">Local Python Pipeline · No External Model APIs</text>

        <rect x="28" y="60" width="190" height="118" rx="8" fill="var(--diagram-node)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="44" y="88" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">01 · Ingestion</text>
        <text x="44" y="114" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">PDF / DOCX / TXT</text>
        <text x="44" y="138" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">PyMuPDF &amp; python-docx</text>
        <text x="44" y="158" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Tesseract OCR fallback</text>

        <rect x="252" y="60" width="200" height="118" rx="8" fill="var(--diagram-node)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="268" y="88" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">02 · Segmentation</text>
        <text x="268" y="114" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">Clauses &amp; Offsets</text>
        <text x="268" y="138" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Legal Punkt + headings</text>
        <text x="268" y="158" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">LEDGAR + SBERT + rules</text>

        <rect x="486" y="60" width="200" height="118" rx="8" fill="var(--diagram-accent-bg)" stroke="var(--accent)" stroke-width="1.4"/>
        <text x="502" y="88" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">03 · Hybrid Retrieval</text>
        <text x="502" y="114" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">BM25 + SBERT RRF</text>
        <text x="502" y="138" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">all-MiniLM-L6-v2 + RRF</text>
        <text x="502" y="158" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Extractive SQuAD 2.0 QA</text>

        <rect x="720" y="60" width="172" height="118" rx="8" fill="var(--diagram-node)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="736" y="88" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">04 · Output</text>
        <text x="736" y="114" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">Source Views</text>
        <text x="736" y="138" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Risk flags &amp; citations</text>
        <text x="736" y="158" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">ReportLab PDF export</text>

        <line x1="218" y1="119" x2="249" y2="119" stroke="var(--border-strong)" stroke-width="1.6"/>
        <polygon points="244,114 252,119 244,124" fill="var(--border-strong)"/>
        <line x1="452" y1="119" x2="483" y2="119" stroke="var(--accent)" stroke-width="1.6"/>
        <polygon points="478,114 486,119 478,124" fill="var(--accent)"/>
        <line x1="686" y1="119" x2="717" y2="119" stroke="var(--border-strong)" stroke-width="1.6"/>
        <polygon points="712,114 720,119 712,124" fill="var(--border-strong)"/>

        <rect x="28" y="212" width="864" height="88" rx="8" fill="var(--background-secondary)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="48" y="242" fill="var(--accent)" font-family="var(--font-mono)" font-size="12">Storage &amp; Guardrails · MySQL 8 (10 Tables) + Flask Blueprints</text>
        <text x="48" y="270" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="14.5" font-weight="500">Exact character-offset quote slicing · Indian BNS / IPC / Constitution lookup · Per-user ownership checks</text>
      </svg>
    `,
    "ghost-corporation": renderGhostThumbnailSvg(),
    lostlink: `
      <svg class="arch-svg" viewBox="0 0 920 320" role="img" aria-label="LostLink two architectures: V1 Java Servlets, JDBC and MySQL on Tomcat 9 versus V2 HTML/JavaScript client with Supabase Auth, Postgres, Storage and Realtime." xmlns="http://www.w3.org/2000/svg">
        <rect width="920" height="320" rx="12" fill="var(--diagram-surface)"/>
        <text x="28" y="34" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="12">LostLink · Two Architecture Editions</text>

        <rect x="28" y="56" width="864" height="104" rx="8" fill="var(--diagram-node)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="48" y="84" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="11.5">Edition 1 · Java Backend (Apache Tomcat 9 WAR)</text>
        <text x="48" y="112" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">Fetch API Frontend → Java Servlets → JDBC Queries → MySQL Schema</text>
        <text x="48" y="138" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13">Session authentication, multipart photo uploads, GPS coordinates and JSON endpoints.</text>

        <rect x="28" y="184" width="864" height="108" rx="8" fill="var(--diagram-accent-bg)" stroke="var(--accent)" stroke-width="1.4"/>
        <text x="48" y="212" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">Edition 2 · Live Vercel Deployment (Static Client + Serverless Supabase)</text>
        <text x="48" y="240" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">HTML5 / Vanilla JS → Supabase Auth, PostgreSQL, Storage &amp; Realtime</text>
        <text x="48" y="266" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13">Public lost/found forms, community browsing and live user-to-user chat updates.</text>
      </svg>
    `,
    "android-remote-lab": `
      <svg class="arch-svg" viewBox="0 0 920 300" role="img" aria-label="Android Remote Lab architecture: Kotlin Android app exports diagnostic JSON or pairs via session token with the FastAPI backend, SQLite database and local web dashboard." xmlns="http://www.w3.org/2000/svg">
        <rect width="920" height="300" rx="12" fill="var(--diagram-surface)"/>
        <text x="28" y="34" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="12">Android Remote Lab · Explicit User Consent &amp; Localhost Analysis</text>

        <rect x="28" y="60" width="252" height="130" rx="8" fill="var(--diagram-node)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="46" y="88" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">Android Client (Kotlin)</text>
        <text x="46" y="116" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">Device Diagnostics</text>
        <text x="46" y="140" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Battery, storage &amp; sensors</text>
        <text x="46" y="160" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Manual JSON export · ADB</text>

        <rect x="334" y="60" width="252" height="130" rx="8" fill="var(--diagram-accent-bg)" stroke="var(--accent)" stroke-width="1.4"/>
        <text x="352" y="88" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">Python Backend (FastAPI)</text>
        <text x="352" y="116" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">Validation &amp; Pairing</text>
        <text x="352" y="140" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">SHA-256 duplicate checks</text>
        <text x="352" y="160" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">85 pytest + 3 JVM unit tests</text>

        <rect x="640" y="60" width="252" height="130" rx="8" fill="var(--diagram-node)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="658" y="88" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">Local Storage &amp; UI</text>
        <text x="658" y="116" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">SQLite &amp; Dashboard</text>
        <text x="658" y="140" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Parameterized SQLite queries</text>
        <text x="658" y="160" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Comparison charts &amp; CSV export</text>

        <line x1="280" y1="125" x2="331" y2="125" stroke="var(--border-strong)" stroke-width="1.6"/>
        <polygon points="326,120 334,125 326,130" fill="var(--border-strong)"/>
        <line x1="586" y1="125" x2="637" y2="125" stroke="var(--accent)" stroke-width="1.6"/>
        <polygon points="632,120 640,125 632,130" fill="var(--accent)"/>

        <text x="28" y="242" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="13.5">Privacy boundary: localhost binding, cleartext traffic blocked, FLAG_SECURE on sensitive screens.</text>
      </svg>
    `,
    teamflow: `
      <svg class="arch-svg" viewBox="0 0 920 270" role="img" aria-label="TeamFlow architecture: Kanban client connects to Express REST routes, MongoDB Atlas models and a Server-Sent Events stream." xmlns="http://www.w3.org/2000/svg">
        <rect width="920" height="270" rx="12" fill="var(--diagram-surface)"/>
        <text x="28" y="34" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="12">TeamFlow · REST + Server-Sent Events Architecture</text>

        <rect x="28" y="60" width="256" height="122" rx="8" fill="var(--diagram-node)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="46" y="88" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">Browser Client</text>
        <text x="46" y="116" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">Kanban &amp; Portals</text>
        <text x="46" y="140" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">EventSource /api/events</text>
        <text x="46" y="160" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Member &amp; Admin views</text>

        <rect x="332" y="60" width="256" height="122" rx="8" fill="var(--diagram-accent-bg)" stroke="var(--accent)" stroke-width="1.4"/>
        <text x="350" y="88" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">Node.js + Express</text>
        <text x="350" y="116" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">API &amp; SSE Broadcaster</text>
        <text x="350" y="140" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">JWT + bcrypt + Gmail OTP</text>
        <text x="350" y="160" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Role-based middleware</text>

        <rect x="636" y="60" width="256" height="122" rx="8" fill="var(--diagram-node)" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="654" y="88" fill="var(--accent)" font-family="var(--font-mono)" font-size="11.5">Persistence</text>
        <text x="654" y="116" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="16" font-weight="600">MongoDB / Mongoose</text>
        <text x="654" y="140" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Users, Projects &amp; Tasks</text>
        <text x="654" y="160" fill="var(--text-secondary)" font-family="var(--font-sans)" font-size="12.5">Project role memberships</text>

        <line x1="284" y1="121" x2="329" y2="121" stroke="var(--accent)" stroke-width="1.6"/>
        <polygon points="324,116 332,121 324,126" fill="var(--accent)"/>
        <line x1="588" y1="121" x2="633" y2="121" stroke="var(--border-strong)" stroke-width="1.6"/>
        <polygon points="628,116 636,121 628,126" fill="var(--border-strong)"/>
      </svg>
    `,
  };
  return diagrams[slug] || "";
}
