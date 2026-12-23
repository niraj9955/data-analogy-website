// Static metadata for every blog article, keyed by slug.
// The detail page prefers the DB blog record (title/excerpt/date/image);
// these entries make the page work even when the DB has no row for the
// slug (older seed snapshots, fresh environments) — so no article 404s.

export interface BlogMeta {
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string; // ISO
  image: string;
}

const T = "Data Analogy Team";

export const BLOG_META: Record<string, BlogMeta> = {
  // ── SAP & Data ──────────────────────────────────────────────────────────
  "sap-data-migration": {
    title: "SAP Data Migration: Key Challenges and Best Practices",
    excerpt: "A practical guide to SAP data migration: the key challenges, cutover discipline, and the best practices that make S/4HANA migrations zero-loss and auditable.",
    category: "SAP & Data",
    author: T,
    date: "2025-06-12T09:00:00.000Z",
    image: "/blogs/sap-data-migration.png",
  },
  "data-validation-sap-migration": {
    title: "Understanding the Importance of Data Validation in SAP Migrations",
    excerpt: "Data migration without validation can introduce silent errors.",
    category: "SAP & Data",
    author: T,
    date: "2025-07-03T09:00:00.000Z",
    image: "/blogs/data-validation-sap-migration.png",
  },
  "data-accuracy-over-speed": {
    title: "Why Data Accuracy Matters More Than Speed in Enterprise Systems",
    excerpt: "Fast systems are useless if the data behind them is inaccurate.",
    category: "Enterprise Systems",
    author: T,
    date: "2025-07-24T09:00:00.000Z",
    image: "/blogs/data-accuracy-over-speed.png",
  },
  "automation-data-migration": {
    title: "Automating Data Migration: From Manual Effort to Repeatable Pipelines",
    excerpt: "Manual migrations don't scale — automated pipelines turn migration into an auditable process.",
    category: "SAP & Data",
    author: T,
    date: "2025-08-14T09:00:00.000Z",
    image: "/blogs/automation-data-migration.png",
  },
  "data-integration-challenges": {
    title: "Solving the Hardest Data Integration Challenges in Enterprises",
    excerpt: "Silos, schema drift, and half-documented APIs — integration fails for predictable reasons.",
    category: "SAP & Data",
    author: T,
    date: "2026-01-15T09:00:00.000Z",
    image: "/blogs/data-integration-challenges.png",
  },
  "data-governance-enterprises": {
    title: "Data Governance for Enterprises: Ownership, Quality, and Trust",
    excerpt: "Governance is not paperwork — it is how enterprises make data trustworthy by default.",
    category: "Data Analytics",
    author: T,
    date: "2026-02-05T09:00:00.000Z",
    image: "/blogs/data-governance-enterprises.png",
  },

  // ── Data Analytics ──────────────────────────────────────────────────────
  "data-analytics-decisions": {
    title: "How Data Analytics Drives Better Business Decisions",
    excerpt: "Raw data has little value unless it is transformed into actionable insights.",
    category: "Data Analytics",
    author: T,
    date: "2025-09-04T09:00:00.000Z",
    image: "/blogs/data-analytics-decisions.png",
  },
  "clean-data-analytics": {
    title: "Clean Data, Clear Decisions: Preparing Analytics People Actually Use",
    excerpt: "Analytics is only as good as the data underneath it — cleaning is the real work.",
    category: "Data Analytics",
    author: T,
    date: "2025-10-09T09:00:00.000Z",
    image: "/blogs/clean-data-analytics.png",
  },
  "analytics-business-workflows": {
    title: "Embedding Analytics Into Daily Business Workflows",
    excerpt: "Insights buried in BI portals get ignored — analytics embedded in workflows gets used.",
    category: "Data Analytics",
    author: T,
    date: "2026-03-12T09:00:00.000Z",
    image: "/blogs/analytics-business-workflows.png",
  },
  "decisioning-analytics": {
    title: "Decisioning Analytics: Turning Data Into Real-Time Business Decisions",
    excerpt: "Decisioning analytics combines data, rules, and ML to automate high-stakes business decisions — use cases, architecture, and adoption best practices.",
    category: "Data Analytics",
    author: T,
    date: "2026-12-23T09:00:00.000Z",
    image: "/blogs/decisioning-analytics.png",
  },
  "data-centric-system-design": {
    title: "Data-Centric System Design: Build Around the Data, Not the Features",
    excerpt: "Systems designed around their data stay coherent as features multiply.",
    category: "Enterprise Systems",
    author: T,
    date: "2025-11-20T09:00:00.000Z",
    image: "/blogs/data-centric-system-design.png",
  },

  // ── Software Engineering ────────────────────────────────────────────────
  "software-architecture-stability": {
    title: "The Role of Software Architecture in Long-Term System Stability",
    excerpt: "Short-term development decisions impact long-term success.",
    category: "Software Engineering",
    author: T,
    date: "2025-08-28T09:00:00.000Z",
    image: "/blogs/software-architecture-stability.png",
  },
  "system-modernization-mistakes": {
    title: "The 7 Most Common System Modernization Mistakes (and How to Avoid Them)",
    excerpt: "Big-bang rewrites and missing ownership — the mistakes that turn modernization into a setback.",
    category: "Software Engineering",
    author: T,
    date: "2025-12-11T09:00:00.000Z",
    image: "/blogs/system-modernization-mistakes.png",
  },
  "technical-debt-management": {
    title: "Managing Technical Debt Without Freezing Your Roadmap",
    excerpt: "Technical debt is manageable — if you track it, price it, and pay it down deliberately.",
    category: "Software Engineering",
    author: T,
    date: "2026-01-29T09:00:00.000Z",
    image: "/blogs/technical-debt-management.png",
  },
  "secure-enterprise-applications": {
    title: "Building Secure Enterprise Applications: A Practical Checklist",
    excerpt: "Security is an engineering discipline — identity, data, and supply chain, designed in.",
    category: "Software Engineering",
    author: T,
    date: "2026-03-26T09:00:00.000Z",
    image: "/blogs/secure-enterprise-applications.png",
  },
  "erp-customization-maintainability": {
    title: "ERP Customization Without the Maintenance Nightmare",
    excerpt: "Every ERP customization is a long-term liability — unless it is governed like one.",
    category: "Software Engineering",
    author: T,
    date: "2026-04-16T09:00:00.000Z",
    image: "/blogs/erp-customization-maintainability.png",
  },
  "enterprise-documentation": {
    title: "Why Enterprise Documentation Is a Competitive Advantage",
    excerpt: "Undocumented systems concentrate risk in a few heads — documentation makes teams resilient.",
    category: "Software Engineering",
    author: T,
    date: "2026-05-07T09:00:00.000Z",
    image: "/blogs/enterprise-documentation.png",
  },

  // ── SaaS Engineering ────────────────────────────────────────────────────
  "scalable-saas": {
    title: "Building Scalable SaaS Applications: Lessons from Real Projects",
    excerpt: "Scalability is not just about handling more users — it is about designing system...",
    category: "SaaS Engineering",
    author: T,
    date: "2025-09-25T09:00:00.000Z",
    image: "/blogs/scalable-saas.png",
  },
  "saas-observability": {
    title: "SaaS Observability: Knowing What Your Production System Is Doing",
    excerpt: "Logs, metrics, and traces — the three signals that turn incidents into investigations.",
    category: "SaaS Engineering",
    author: T,
    date: "2026-04-30T09:00:00.000Z",
    image: "/blogs/saas-observability.png",
  },
  "enterprise-scalability-challenges": {
    title: "Enterprise Scalability Challenges: Scaling Beyond the Demo",
    excerpt: "Systems that scale in demos fail with real data volumes, real concurrency, and real mess.",
    category: "SaaS Engineering",
    author: T,
    date: "2026-06-11T09:00:00.000Z",
    image: "/blogs/enterprise-scalability-challenges.png",
  },

  // ── Enterprise Systems ──────────────────────────────────────────────────
  "future-ready-enterprise-systems": {
    title: "Future-Ready Enterprise Systems: Designing for the Next Decade",
    excerpt: "Future-ready systems are modular, observable, and honest about their own limits.",
    category: "Enterprise Systems",
    author: T,
    date: "2026-06-25T09:00:00.000Z",
    image: "/blogs/future-ready-enterprise-systems.png",
  },

  // ── Mobile Engineering (Application Development) ────────────────────────
  "offline-first-mobile-apps": {
    title: "Offline-First Mobile Apps: Designing for Real-World Networks",
    excerpt: "Field teams don't live where the Wi-Fi is — offline-first architecture keeps the app useful everywhere.",
    category: "Mobile Engineering",
    author: T,
    date: "2026-10-15T09:00:00.000Z",
    image: "/blogs/offline-first-mobile-apps.png",
  },
  "mobile-app-development-cost-timeline": {
    title: "What Enterprise Mobile App Development Really Costs (and Why)",
    excerpt: "Honest estimates start from decisions — platforms, integrations, and the cost nobody budgets: after launch.",
    category: "Mobile Engineering",
    author: T,
    date: "2026-10-29T09:00:00.000Z",
    image: "/blogs/mobile-app-development-cost-timeline.png",
  },

  // ── Web Engineering (Web Development) ───────────────────────────────────
  "core-web-vitals-business-impact": {
    title: "Core Web Vitals: The Business Impact of Site Speed",
    excerpt: "LCP, INP, and CLS measure the exact moments a visitor decides whether your business is competent.",
    category: "Web Engineering",
    author: T,
    date: "2026-11-05T09:00:00.000Z",
    image: "/blogs/core-web-vitals-business-impact.png",
  },
  "seo-first-web-architecture": {
    title: "SEO-First Web Architecture: Rank on Engineering, Not Just Content",
    excerpt: "Rendering, metadata, structured data, and crawl hygiene decide whether content can rank at all.",
    category: "Web Engineering",
    author: T,
    date: "2026-11-12T09:00:00.000Z",
    image: "/blogs/seo-first-web-architecture.png",
  },

  // ── Game Development ────────────────────────────────────────────────────
  "game-development-pipeline-guide": {
    title: "The Game Development Pipeline: From Prototype to Ship",
    excerpt: "Studios that ship consistently differ in pipeline, not talent — five stages that make shipping routine.",
    category: "Game Development",
    author: T,
    date: "2026-11-19T09:00:00.000Z",
    image: "/blogs/game-development-pipeline-guide.png",
  },
  "multiplatform-game-release-checklist": {
    title: "Multiplatform Game Release: The Checklist Studios Actually Need",
    excerpt: "Launches fail on logistics, not gameplay — certification, build pipelines, and the live layer.",
    category: "Game Development",
    author: T,
    date: "2026-11-26T09:00:00.000Z",
    image: "/blogs/multiplatform-game-release-checklist.png",
  },
};
