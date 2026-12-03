// Rich detail content for services, keyed by slugified service title.
// Detail page: /services/[slug] — falls back gracefully for admin-added services.

export interface ServiceOffering {
  title: string;
  desc: string;
}

export interface ServiceProcessStep {
  step: string;
  desc: string;
}

export interface ServiceDetail {
  tagline: string;
  overview: string[];
  offerings: ServiceOffering[];
  process: ServiceProcessStep[];
  benefits: string[];
}

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  "sap-data-migration": {
    tagline: "Zero-loss migration to SAP S/4HANA with automated validation at every step",
    overview: [
      "Migrating to SAP S/4HANA is one of the highest-stakes projects an enterprise undertakes — every master record, open transaction, and historical balance must arrive correctly or business operations stall. We run SAP data migrations as engineering programmes: measured, rule-driven, automated, and rehearsed until cutover is routine.",
      "Our approach pairs deep SAP knowledge with purpose-built validation tooling. Every migration cycle produces field-level reconciliation reports, so discrepancies are found and dispositioned weeks before go-live — never during it.",
    ],
    offerings: [
      { title: "Data Profiling & Scoping", desc: "Quantified assessment of legacy data quality — duplicates, gaps, and format issues measured before effort is estimated." },
      { title: "Migration Rule Design", desc: "Explicit field mappings, transformation logic, and cleansing rules signed off by process owners." },
      { title: "Automated ETL Pipelines", desc: "Repeatable extraction, transformation, and loading pipelines — idempotent, resumable, and fully logged." },
      { title: "Automated Validation", desc: "Row counts, balance checks, and value-by-value reconciliation between source and target, per object and company code." },
      { title: "Cutover Planning & Rehearsal", desc: "Full cutover scripts rehearsed end-to-end with go/no-go gates and tested rollback paths." },
      { title: "Post-Go-Live Support", desc: "Hypercare with exception dashboards until the business is fully confident on the new platform." },
    ],
    process: [
      { step: "Assess", desc: "Profile legacy data, define scope and quality baseline, agree success metrics." },
      { step: "Design", desc: "Build mapping rules, cleansing policies, and the automated validation framework." },
      { step: "Rehearse", desc: "Execute full migration cycles against realistic volumes, reconcile, and fix." },
      { step: "Cut Over", desc: "Run the proven pipeline, validate balances, and transition with hypercare." },
    ],
    benefits: [
      "Zero-loss reconciliation with auditable field-level reports",
      "Cutover rehearsals that make go-live the tenth run, not the first",
      "Phased wave options that de-risk the transition",
      "Business owners sign off every mapping rule",
      "Post-migration data quality sustained with monitoring",
    ],
  },

  "mobile-app-dev": {
    tagline: "High-performance iOS & Android apps that turn smartphones into your strongest engagement channel",
    overview: [
      "A mobile app is your product in your customer's pocket — and the bar for quality is brutal. Users abandon slow, confusing, or battery-hungry apps within days. We build native-quality mobile applications engineered around performance, offline resilience, and the small interaction details that separate apps people keep from apps they delete.",
      "From consumer platforms to enterprise field-workforce tools, our mobile practice covers the full lifecycle: UX design, development, backend integration, store submission, and post-launch analytics-driven iteration.",
    ],
    offerings: [
      { title: "iOS & Android Development", desc: "Native or cross-platform builds chosen on merit — performance, team fit, and cost modelled explicitly." },
      { title: "Offline-First Architecture", desc: "Local persistence and smart sync so the app stays useful when networks are not." },
      { title: "Backend & API Integration", desc: "Secure, versioned APIs with push notifications, deep links, and real-time channels." },
      { title: "Store Launch & ASO", desc: "App Store and Play Store submission, listing optimisation, and phased rollout strategy." },
      { title: "Crash & Performance Analytics", desc: "Instrumentation from day one — crashes, ANRs, and funnels monitored continuously." },
    ],
    process: [
      { step: "Discover", desc: "Map user journeys, define the core loop, and prototype the critical flows." },
      { step: "Build", desc: "Iterative sprints with design reviews and device-lab testing on real hardware." },
      { step: "Launch", desc: "Store submission, phased rollout, and launch-week monitoring with hotfix readiness." },
      { step: "Grow", desc: "Analytics-driven release cycles improving retention, engagement, and conversion." },
    ],
    benefits: [
      "Sub-second cold starts and jank-free scrolling as explicit targets",
      "Offline resilience designed in, not patched later",
      "Release automation for fast, low-risk update cycles",
      "Security reviewed — secure storage, certificate pinning, hardened APIs",
      "Post-launch iteration driven by real behavioural data",
    ],
  },

  "web-development": {
    tagline: "Fast, SEO-optimised web platforms engineered to convert visitors into clients",
    overview: [
      "Your website is simultaneously your best salesperson and your first technical impression — it must load instantly, rank well, and guide visitors toward action. We build modern web platforms on the MERN stack with performance and search visibility treated as engineering requirements, not afterthoughts.",
      "Every build ships with Core Web Vitals budgets, semantic structure, and clean metadata — because a beautiful site nobody finds is a brochure, not a growth channel.",
    ],
    offerings: [
      { title: "Corporate & Marketing Sites", desc: "Pixel-precise, responsive builds with animation and brand polish that stay fast." },
      { title: "Web Applications & Portals", desc: "Complex authenticated platforms — dashboards, workflows, and customer portals." },
      { title: "SEO Engineering", desc: "Server-side rendering, structured data, sitemaps, and metadata engineered for ranking." },
      { title: "Performance Optimisation", desc: "Core Web Vitals tuning — image pipelines, code splitting, caching, and edge delivery." },
      { title: "CMS & Content Workflows", desc: "Editor-friendly content management so teams publish without engineering tickets." },
    ],
    process: [
      { step: "Blueprint", desc: "Information architecture, page inventory, and SEO strategy before any code." },
      { step: "Build", desc: "Component-driven development with design QA at every breakpoint." },
      { step: "Optimise", desc: "Performance audits, accessibility passes, and search-structure validation." },
      { step: "Launch & Improve", desc: "Analytics, A/B insights, and continuous conversion refinement." },
    ],
    benefits: [
      "Lightning-fast pages that pass Core Web Vitals on mobile",
      "Search visibility engineered in — structured data, sitemaps, clean canonicals",
      "Accessible, responsive builds across devices and browsers",
      "Secure by default — hardened forms, spam protection, safe integrations",
      "Analytics wired to business goals from launch day",
    ],
  },

  "software-dev": {
    tagline: "Custom enterprise software tailored to your workflows — built to adapt as you scale",
    overview: [
      "Off-the-shelf software forces your business into its assumptions; custom software should encode your advantage instead. We design and build enterprise applications — internal platforms, customer systems, workflow engines — with the maintainability discipline that keeps them changeable for years, not months.",
      "Our teams work in iterative sprints with working software demonstrated every cycle, so the business steers the product continuously instead of reviewing it once at the end.",
    ],
    offerings: [
      { title: "Enterprise Application Development", desc: "Custom platforms for operations, customers, and partners — architected for longevity." },
      { title: "Workflow & Process Automation", desc: "Digitalised processes with approvals, audit trails, and integrations replacing spreadsheet chains." },
      { title: "Legacy Modernisation", desc: "Incremental replacement of aging systems using strangle-pattern migrations, not big-bang rewrites." },
      { title: "API & Integration Development", desc: "Clean, versioned interfaces connecting your systems, partners, and data flows." },
      { title: "Modernisation Audits", desc: "Structured assessment of existing systems — risk, cost, and a prioritised way forward." },
    ],
    process: [
      { step: "Frame", desc: "Scope the problem, model the domain, and define success metrics with stakeholders." },
      { step: "Architect", desc: "Design the data model and system boundaries that keep future change cheap." },
      { step: "Deliver", desc: "Sprint-based development with automated tests and staging deploys every cycle." },
      { step: "Sustain", desc: "Documentation, monitoring, and a maintenance roadmap the team actually follows." },
    ],
    benefits: [
      "Software shaped to your real processes — not the reverse",
      "Architecture decisions documented and defensible",
      "Quality gates: automated tests, code review, staging environments",
      "Transparent progress — working software every sprint",
      "Ownership and handover: you own the code and the knowledge",
    ],
  },

  "data-analytics": {
    tagline: "Turn raw data into dashboards and insights that actually drive decisions",
    overview: [
      "Analytics earns its keep when it changes decisions — pricing calls, stock levels, retention plays. We build analytics capabilities engineered backwards from the decisions your teams make weekly: trusted pipelines, one agreed definition per metric, and insights delivered where the work happens rather than locked in a BI tool.",
      "From Power BI implementations to embedded analytics inside your own products, we pair engineering rigour with business empathy — because a dashboard nobody trusts is decoration.",
    ],
    offerings: [
      { title: "Analytics Strategy", desc: "Decision-first roadmap: which decisions matter, what data serves them, in what order." },
      { title: "Data Warehouse & Pipelines", desc: "Modelled, automated pipelines delivering trusted data every morning." },
      { title: "Power BI Dashboards", desc: "Executive and operational reporting with consistent, documented metric logic." },
      { title: "Embedded Analytics", desc: "Scores and insights surfaced inside CRM, ERP, and product workflows." },
      { title: "Data Quality Framework", desc: "Validation, freshness monitoring, and quality metrics published alongside the data." },
    ],
    process: [
      { step: "Decide", desc: "Identify the high-value decisions and define the questions analytics must answer." },
      { step: "Engineer", desc: "Build validated pipelines and a semantic layer with single metric definitions." },
      { step: "Deliver", desc: "Dashboards and embedded views designed around how each team actually works." },
      { step: "Compound", desc: "Add forecasting and prediction once the decision layer is trusted." },
    ],
    benefits: [
      "One number per metric — every report agrees, always",
      "Morning-fresh data with freshness you can monitor",
      "Insights embedded in workflows, not siloed in portals",
      "A trusted foundation that makes AI adoption realistic",
      "Decisions measured by business outcome, not dashboard clicks",
    ],
  },

  "tech-consulting": {
    tagline: "Strategic roadmaps for digital transformation — architecture, modernisation, and AI readiness",
    overview: [
      "Technology strategy fails when it is written as a wish list instead of a sequence. We help enterprises make architecture, modernisation, and AI decisions with honest trade-off analysis: what to build, what to buy, what to retire, and in what order — grounded in your current systems, team capacity, and budget reality.",
      "Our consulting is deliberately practical. Every engagement ends with a roadmap your teams can actually execute: prioritised, costed, and sequenced so value lands in quarters, not years.",
    ],
    offerings: [
      { title: "Digital Transformation Roadmaps", desc: "Phased, costed plans that sequence initiatives by value and dependency." },
      { title: "Architecture Assessment", desc: "Structured review of systems, risks, and the real cost of standing still." },
      { title: "Legacy Modernisation Strategy", desc: "Strangle-pattern plans that replace aging systems without a two-year capability gap." },
      { title: "AI Readiness & Adoption", desc: "Data foundation, use-case selection, and pilot design for practical AI adoption." },
      { title: "Technology Selection", desc: "Build-vs-buy analysis and vendor evaluation with total-cost modelling." },
    ],
    process: [
      { step: "Diagnose", desc: "Audit systems, data, and processes against the business strategy." },
      { step: "Prioritise", desc: "Rank initiatives by impact, risk, and dependency — kill the vanity projects." },
      { step: "Roadmap", desc: "Sequence into phases with budgets, owners, and measurable outcomes." },
      { step: "Execute Support", desc: "Stay involved through delivery — architecture reviews and course corrections." },
    ],
    benefits: [
      "An executive roadmap the board can approve and teams can run",
      "Honest trade-offs — including the option to do nothing, costed",
      "Modernisation without the big-bang rewrite gamble",
      "AI investment gated on real data readiness",
      "Quarterly value delivery instead of a distant transformation finish line",
    ],
  },

  "game-development": {
    tagline: "Game development with a production pipeline — prototypes, vertical slices, and launches that pass certification",
    overview: [
      "Games are the most cross-disciplinary software a studio can build — art, design, engineering, and audio evolving together under one frame budget. We bring software-engineering discipline to game production: playable builds every week, automated asset validation, data-driven tuning, and release engineering rehearsed before launch week.",
      "From mobile titles to multiplatform releases, our game practice covers the full pipeline — prototyping the core loop, building the vertical slice, production with clean handoff formats, and the certification checklist that keeps store submissions to one attempt.",
    ],
    offerings: [
      { title: "Prototype & Vertical Slice", desc: "The core loop proven playable in days, then one slice built to final quality so scope and cost become measurable facts." },
      { title: "Gameplay & Systems Engineering", desc: "Combat, economy, progression, and physics systems built data-driven, so designers tune without engineering tickets." },
      { title: "Multiplatform Porting", desc: "Input, performance, and UI adapted per platform — abstracted from the start so PC, console, and mobile ports stay weeks, not quarters." },
      { title: "Release & Certification Engineering", desc: "Per-platform build pipelines, TRC/XR/lotcheck requirements from day one, and a rehearsed day-one patch path." },
      { title: "LiveOps & Telemetry", desc: "Crash dashboards, player funnels, and severity-based response rules live from launch hour." },
    ],
    process: [
      { step: "Prototype", desc: "Prove the core loop with grey-box art — if it isn't fun with placeholder cubes, no polish will save it." },
      { step: "Slice", desc: "Build one section to final quality; lock scope, art direction, and performance budget on real evidence." },
      { step: "Produce", desc: "Parallel content tracks with validated handoffs, weekly playable builds, and bug triage by impact." },
      { step: "Ship", desc: "Certification rehearsed, stores prepared, day-one patch path tested — launch becomes execution." },
    ],
    benefits: [
      "Playable builds every single week — problems surface while they are cheap",
      "Scope that stays honest: the vertical slice prices features before they multiply",
      "Certification passed on the first attempt, not discovered in submission week",
      "Multiplatform planned from the slice, so ports don't rebuild the game",
      "Launch-week telemetry and on-call rules ready before the store says yes",
    ],
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Robust matching: production/admin service titles change over time and often
// differ from the seed (" Application Development", "Data Science Solutions",
// "Game Development Division"...). Resolve ANY title/slug to the closest
// SERVICE_DETAILS entry so every service page shows full detail content.
// ─────────────────────────────────────────────────────────────────────────────

const DETAIL_MATCH_RULES: Array<[RegExp, string]> = [
  // SAP first — "SAP Data Migration", "S/4HANA conversion", "migration services"
  [/\bsap\b|s\s*\/\s*4\s*hana|\bhana\b|migrat/, "sap-data-migration"],
  // Game development before generic "app/development" rules
  [/\bgame\b|\bgaming\b|\bunity\b|\bunreal\b|\bplayer\b/, "game-development"],
  // Application / mobile development — " Application Development", "Mobile App Dev"
  [/\bmobile\b|\bapp\b|\bapplication\b|smartphone|\bios\b|\bandroid\b|\bflutter\b|\breact native\b/, "mobile-app-dev"],
  // Web development
  [/\bweb\b|\bwebsite\b|\bportal\b|mern|frontend|\bseo\b|\bnext\.?js\b/, "web-development"],
  // Data analytics / data science — " Data Science Solutions", "Data Analytics", BI
  [/analytic|\bscience\b|insight|dashboard|\bbi\b|warehouse|power\s*bi|\breporting\b|\bdata\b/, "data-analytics"],
  // Software / custom development / modernisation
  [/software|custom|\bplatform\b|moderni|legacy|\bsaas\b|enterprise application|\bdevelopment\b|\bdev\b/, "software-dev"],
  // Consulting last — "Tech Consulting", "Digital Transformation", advisory
  [/consult|advisory|strategy|transform|roadmap|\btech\b|technology|\bdigital\b|\bit\b/, "tech-consulting"],
];

/**
 * Resolve a service title and/or URL slug to the closest SERVICE_DETAILS key.
 * Exact slug match wins; otherwise ordered keyword rules run against
 * "<title> <slug>" so admin-renamed services still get full detail content.
 */
export function getServiceDetailKey(slug: string, title?: string): string | undefined {
  if (SERVICE_DETAILS[slug]) return slug;
  const hay = `${title ?? ""} ${slug.replace(/-/g, " ")}`.toLowerCase();
  for (const [pattern, key] of DETAIL_MATCH_RULES) {
    if (pattern.test(hay)) return key;
  }
  return undefined;
}
