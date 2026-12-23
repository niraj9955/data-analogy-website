// Per-blog FAQ content + curated internal links ("Keep exploring" box).
// FAQ data is rendered on the blog detail page AND emitted as FAQPage
// JSON-LD so Google can show rich results. Further links strengthen the
// internal linking between blogs and the money pages (service details).

export interface BlogFaq {
  q: string;
  a: string;
}

export interface FurtherLink {
  label: string;
  href: string;
}

export const BLOG_FAQS: Record<string, BlogFaq[]> = {
  "sap-data-migration": [
    {
      q: "What are the best practices for SAP data migration?",
      a: "Profile legacy data before choosing tooling, define migration rules as signed-off artefacts, automate validation and reconciliation end-to-end, rehearse the cutover until it is routine, and migrate in waves where the business allows it.",
    },
    {
      q: "How long does an SAP data migration take?",
      a: "It depends on object count, data quality, and the custom-code footprint of the legacy system. Mid-size programmes typically run three to nine months including rehearsals — the data-profiling phase is what makes the timeline realistic.",
    },
    {
      q: "What is the biggest risk in an SAP data migration?",
      a: "Unmeasured data quality. Duplicates, incomplete master data, and undocumented custom logic discovered late cause most cutover failures — which is exactly why profiling and automated validation come before any migration tooling.",
    },
    {
      q: "Do we need automated validation for a smaller migration?",
      a: "Yes — volume does not change the principle. Row counts, balance checks, and key-metric reconciliation between source and target turn the migration into an auditable process at any scale.",
    },
  ],
  "data-validation-sap-migration": [
    {
      q: "Why is data validation critical in SAP migrations?",
      a: "Validation is the proof that the target system behaves like the source — same counts, same balances, same business outcomes. Without it, silent errors surface weeks later in finance and operations, when they are far more expensive to fix.",
    },
    {
      q: "What exactly should be validated during a migration?",
      a: "Row counts per object, financial balances, master-data completeness, key business metrics, and reference-data integrity — each compared automatically between source and target after every migration cycle.",
    },
    {
      q: "How often should migration validation run?",
      a: "Every rehearsal and every production cutover cycle. Validation is not a one-time gate — it is a repeatable check that must pass with the same automation each time before go-live is approved.",
    },
  ],
  "data-analytics-decisions": [
    {
      q: "How does analytics actually improve business decisions?",
      a: "It replaces judgement-by-anecdote with measured baselines: what is happening, why it is happening, and what changed after an action. Decisions become comparable across periods instead of being restarted from scratch.",
    },
    {
      q: "What is the first step to becoming more data-driven?",
      a: "Pick one recurring, expensive decision and instrument it end-to-end — define the metric, build the reliable data pipeline behind it, and agree on the action each outcome triggers before expanding further.",
    },
    {
      q: "Do we need a data warehouse before analytics?",
      a: "You need reliable, joined data — whether that lives in a full warehouse or a well-designed operational store depends on scale. The warehouse becomes necessary when sources and history grow beyond what reporting queries can handle.",
    },
  ],
  "decisioning-analytics": [
    {
      q: "What is decisioning analytics?",
      a: "Decisioning analytics is the discipline of using data, business rules, and predictive models to make and automate operational decisions — approvals, prices, next-best-actions — at scale, with consistent logic and an audit trail.",
    },
    {
      q: "How is decisioning analytics different from business intelligence?",
      a: "BI reports what happened; decisioning analytics decides what to do next. It runs inside operational workflows, scores each case in real time, and triggers an action rather than a dashboard.",
    },
    {
      q: "Do we need machine learning to get started?",
      a: "No. Many teams start with deterministic rules on well-understood decisions and add ML only where uplift is measurable. A rules-first decision engine is still decisioning analytics if it is data-driven and monitored.",
    },
    {
      q: "Which decisions should be automated first?",
      a: "High-volume, repeatable decisions with clear outcomes — credit approvals, fraud flags, service routing, pricing exceptions — where consistency and speed matter more than bespoke human judgement.",
    },
  ],
};

export const BLOG_FURTHER_LINKS: Record<string, FurtherLink[]> = {
  "sap-data-migration": [
    { label: "SAP Data Migration Service", href: "/services/sap-data-migration" },
    { label: "Automating Data Migration", href: "/blogs/automation-data-migration" },
    { label: "Data Validation in SAP Migrations", href: "/blogs/data-validation-sap-migration" },
  ],
  "data-validation-sap-migration": [
    { label: "SAP Data Migration Service", href: "/services/sap-data-migration" },
    { label: "SAP Data Migration Best Practices", href: "/blogs/sap-data-migration" },
    { label: "Automating Data Migration", href: "/blogs/automation-data-migration" },
  ],
  "automation-data-migration": [
    { label: "SAP Data Migration Service", href: "/services/sap-data-migration" },
    { label: "SAP Data Migration Best Practices", href: "/blogs/sap-data-migration" },
    { label: "Data Validation in SAP Migrations", href: "/blogs/data-validation-sap-migration" },
  ],
  "data-analytics-decisions": [
    { label: "Data Analytics Service", href: "/services/data-analytics" },
    { label: "What Is Decisioning Analytics?", href: "/blogs/decisioning-analytics" },
    { label: "Clean Data, Clear Decisions", href: "/blogs/clean-data-analytics" },
  ],
  "decisioning-analytics": [
    { label: "Data Analytics Service", href: "/services/data-analytics" },
    { label: "How Analytics Drives Decisions", href: "/blogs/data-analytics-decisions" },
    { label: "Clean Data, Clear Decisions", href: "/blogs/clean-data-analytics" },
  ],
  "clean-data-analytics": [
    { label: "Data Analytics Service", href: "/services/data-analytics" },
    { label: "How Analytics Drives Decisions", href: "/blogs/data-analytics-decisions" },
  ],
  "analytics-business-workflows": [
    { label: "Data Analytics Service", href: "/services/data-analytics" },
    { label: "How Analytics Drives Decisions", href: "/blogs/data-analytics-decisions" },
  ],
  "data-governance-enterprises": [
    { label: "Data Analytics Service", href: "/services/data-analytics" },
    { label: "Clean Data, Clear Decisions", href: "/blogs/clean-data-analytics" },
  ],
  "future-ready-enterprise-systems": [
    { label: "Tech Consulting Service", href: "/services/tech-consulting" },
    { label: "Data-Centric System Design", href: "/blogs/data-centric-system-design" },
  ],
  "core-web-vitals-business-impact": [
    { label: "Web Development Service", href: "/services/web-development" },
    { label: "SEO-First Web Architecture", href: "/blogs/seo-first-web-architecture" },
  ],
  "seo-first-web-architecture": [
    { label: "Web Development Service", href: "/services/web-development" },
    { label: "Core Web Vitals Business Impact", href: "/blogs/core-web-vitals-business-impact" },
  ],
};
