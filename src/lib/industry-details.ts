// Rich detail content for industries, keyed by slugified industry name.
// Detail page: /industries/[slug] — robust regex matching keeps pages full
// even when admin renames industries (e.g. "Medical" → "Medical Industry ERP").

export interface IndustryOffering {
  title: string;
  desc: string;
}

export interface IndustryProcessStep {
  step: string;
  desc: string;
}

export interface IndustryDetail {
  tagline: string;
  overview: string[];
  offerings: IndustryOffering[];
  process: IndustryProcessStep[];
  benefits: string[];
}

export const INDUSTRY_DETAILS: Record<string, IndustryDetail> = {
  manufacturing: {
    tagline: "Data-driven systems for inventory, operations, and process optimization",
    overview: [
      "Manufacturing runs on timing — raw material arriving when lines need it, machines maintained before they fail, and orders shipped the day they were promised. Yet most factories still juggle spreadsheets, siloed ERPs, and verbal updates. We build connected software that gives plant heads, store managers, and production planners one accurate picture of what is happening on the floor right now.",
      "From inventory and batch tracking to machine uptime dashboards and quality-check workflows, our manufacturing systems integrate with existing ERPs and shop-floor hardware instead of replacing them. The result is fewer stock-outs, less idle machine time, and decisions made on live numbers rather than last week's reports.",
    ],
    offerings: [
      { title: "Inventory & Store Management", desc: "Live stock visibility across raw material, WIP, and finished goods with reorder alerts and consumption analytics." },
      { title: "Production Planning Dashboards", desc: "Plan vs actual tracking per line, shift, and SKU — so delays surface hours before they hit dispatch." },
      { title: "Machine Uptime & OEE Tracking", desc: "Availability, performance, and quality metrics captured automatically from shifts and maintenance logs." },
      { title: "Quality Check Workflows", desc: "Digital inspection checklists with defect classification, photographic evidence, and corrective-action tracking." },
      { title: "ERP Integration", desc: "Two-way sync with SAP, Tally, or custom ERPs so the floor and the finance office always agree." },
      { title: "Vendor & Procurement Portals", desc: "Purchase indents, quotations, and supplier ratings in one workflow with approval trails." },
    ],
    process: [
      { step: "Map", desc: "Walk the shop floor, document the real material flow, and identify where data is lost today." },
      { step: "Integrate", desc: "Connect machines, weighing systems, and existing ERPs into one reliable data backbone." },
      { step: "Roll Out", desc: "Deploy dashboards and workflows shift by shift, training supervisors on their own data." },
      { step: "Optimize", desc: "Review OEE, wastage, and delay patterns monthly to tune plans and settings." },
    ],
    benefits: [
      "One source of truth across stores, production, and dispatch",
      "Stock-outs and overstocking reduced with data-backed reorder points",
      "Machine downtime visible in minutes, not at month-end",
      "Quality issues traced to batch, shift, and supplier quickly",
      "Works alongside your existing ERP — no rip-and-replace",
    ],
  },

  "school-learning-apps": {
    tagline: "Scalable platforms for digital learning and student management",
    overview: [
      "Learning apps live or die on engagement: a student opens the app, and within seconds the experience must be clear, fast, and rewarding. We build education platforms that keep learners moving — structured courses, progress tracking, quizzes with instant feedback, and content that streams smoothly even on modest networks.",
      "For institutes and edtech teams, the same platform is a management console: admissions, batches, attendance, fee status, and performance analytics for every student. Teachers get simple tools to assign and grade; parents get visibility; administrators get numbers they can act on — all from one system built to scale from hundreds to lakhs of learners.",
    ],
    offerings: [
      { title: "Course & Content Management", desc: "Structured chapters, video lessons, PDFs, and live-class links with drip schedules and version control." },
      { title: "Student Progress Tracking", desc: "Per-topic completion, time spent, quiz scores, and weak-area identification for every learner." },
      { title: "Tests & Instant Evaluation", desc: "MCQ and subjective assessments with auto-scoring, negative marking rules, and detailed solution views." },
      { title: "Live Classes & Recordings", desc: "Integrated live sessions with attendance capture and recordings published to the batch automatically." },
      { title: "Fees & Admissions Module", desc: "Enquiry to enrollment workflows, installment tracking, and automated payment reminders." },
      { title: "Parent & Teacher Apps", desc: "Separate mobile experiences for homework, attendance alerts, and performance summaries." },
    ],
    process: [
      { step: "Discover", desc: "Map the teaching model, student journey, and the daily routines of teachers and admins." },
      { step: "Prototype", desc: "Build the core learning flow first and test it with a real batch before scaling features." },
      { step: "Build", desc: "Develop content, assessments, and management modules in sprints with educator feedback." },
      { step: "Scale", desc: "Load-test for exam-day traffic spikes and rollout support across all batches." },
    ],
    benefits: [
      "Built for low-bandwidth realities — lessons start fast and resume cleanly",
      "Exam-day traffic spikes handled without downtime",
      "Teachers spend minutes, not hours, on assignments and grading",
      "Weak areas identified per student, enabling targeted revision",
      "One platform for learning, assessments, fees, and communication",
    ],
  },

  "erp-modules": {
    tagline: "Custom ERP components integrated with your existing business systems",
    overview: [
      "Big ERPs cover the standard 80% of a business — the remaining 20% is where your competitive edge lives, and it is exactly what generic modules cannot handle. We design and build custom ERP modules that snap into SAP, Tally, or your legacy system: niche workflows, industry-specific costing, approval hierarchies, and reports the boxed software never anticipated.",
      "Every module is built with the discipline of core ERP work: proper master-data handling, transaction integrity, role-based access, and audit trails. Whether it is a contractor billing engine, a batch-genealogy tracker, or a multi-branch GST workflow, the module speaks native ERP language — same masters, same document numbers, same financial periods.",
    ],
    offerings: [
      { title: "Custom Module Development", desc: "Purpose-built components for workflows your standard ERP does not cover, following ERP conventions." },
      { title: "SAP & Tally Integration", desc: "Clean master data sync, document flows, and posting interfaces with your existing ERP landscape." },
      { title: "Approval & Workflow Engines", desc: "Multi-level, role-based approvals with delegation, escalation, and complete audit history." },
      { title: "Industry-Specific Costing", desc: "Job costing, batch costing, or contract costing computed the way your business actually bills." },
      { title: "Management Reporting Layer", desc: "Dashboards and scheduled reports drawn from ERP tables without disturbing day-to-day users." },
      { title: "Migration & Upgrades", desc: "Carrying custom logic safely through ERP version changes and S/4HANA transitions." },
    ],
    process: [
      { step: "Gap Analysis", desc: "Document the exact process gap, the masters involved, and the documents it must produce." },
      { step: "Design", desc: "Design data models and integration points that respect ERP standards and audit needs." },
      { step: "Build & Test", desc: "Develop with transaction integrity tests and parallel runs against real ERP data." },
      { step: "Deploy", desc: "Go live module by module with user training and a hypercare window." },
    ],
    benefits: [
      "Custom workflows without breaking ERP upgrade paths",
      "Master data stays consistent across standard and custom modules",
      "Audit-ready trails on every approval and posting",
      "Faster than waiting for a vendor roadmap item",
      "Built by a team that has run full ERP migrations, not just add-ons",
    ],
  },

  "online-kpo-platforms": {
    tagline: "Secure platforms supporting analytics and offshore operations",
    overview: [
      "KPO and BPO operations are judged on turnaround time, accuracy, and auditability. Client data arrives in one shape, must be processed through defined checklists, and leaves with a quality stamp — at thousands of records per day. Generic tools buckle under that volume; email-and-spreadsheet operations simply lose track. We build operations platforms that keep every task, SLA, and quality check measurable.",
      "Our KPO platforms handle work allocation, progress tracking, dual quality checks, and client-facing reporting portals with strict access control. Team leads see live utilization and backlog; clients see their own dashboard without seeing anyone else's data. Everything is logged, because in outsourced operations, disputes are settled by evidence.",
    ],
    offerings: [
      { title: "Work Allocation & Queues", desc: "Automated distribution of tasks across teams with priority rules and SLA countdowns." },
      { title: "SLA & Turnaround Tracking", desc: "Live dashboards on pending, in-progress, and breached items per client and process." },
      { title: "Dual Quality Check Workflows", desc: "Maker-checker processing with sampling rules, error classification, and rework loops." },
      { title: "Client Reporting Portals", desc: "Secure, per-client dashboards and scheduled deliverables with full access isolation." },
      { title: "Secure Data Handling", desc: "Encrypted storage, NDA-aware access controls, and export controls aligned with client contracts." },
      { title: "Utilization & Capacity Reports", desc: "Team-wise productivity, shift coverage, and forecast-based hiring inputs." },
    ],
    process: [
      { step: "Study", desc: "Document each process's intake format, checklist, output format, and SLA commitments." },
      { step: "Systemize", desc: "Convert the manual checklist into digital workflows with quality gates built in." },
      { step: "Pilot", desc: "Run one client process end-to-end, tune queues and reports, then onboard the rest." },
      { step: "Report", desc: "Give clients self-serve dashboards so status calls shrink to exception reviews." },
    ],
    benefits: [
      "Nothing lost in inboxes — every task tracked from intake to delivery",
      "SLA breaches visible before they happen, not in the monthly review",
      "Client trust strengthened with transparent, self-serve reporting",
      "Quality sampling enforced by system, not by memory",
      "Capacity planning grounded in real per-task time data",
    ],
  },

  "courier-logistics": {
    tagline: "Shipment tracking and logistics data management systems",
    overview: [
      "Logistics customers ask one question a hundred times a day: where is my shipment? Answering it accurately — across pickup, hub scans, linehaul, and last-mile — requires a tracking backbone that never drops a scan event. We build courier and logistics platforms that capture every movement, reconcile exceptions, and give operations teams and customers the same truthful picture.",
      "Beyond tracking, the real money is in data: route-wise delivery performance, RTO percentages, COD reconciliation, and hub productivity. Our systems turn daily scan noise into these numbers automatically, so branch managers run tomorrow's plan on today's evidence — and finance stops chasing paper manifests for COD settlement.",
    ],
    offerings: [
      { title: "End-to-End Shipment Tracking", desc: "Scan-based tracking from pickup to POD, with customer-facing status pages and alerts." },
      { title: "Hub & Branch Operations", desc: "Bagging, manifesting, and inflow/outflow reconciliation for every hub and franchise." },
      { title: "COD & Payments Reconciliation", desc: "Remittance tracking against delivered COD, with shortfall and aging reports." },
      { title: "Exception & NDR Management", desc: "Non-delivery reasons, re-attempt scheduling, and customer follow-up workflows." },
      { title: "Routing & Load Planning", desc: "Vehicle load plans, route sheets, and profitability per route or lane." },
      { title: "Client & Franchise Portals", desc: "Self-serve booking, tracking, and billing views for shippers and channel partners." },
    ],
    process: [
      { step: "Model", desc: "Map your network — hubs, routes, scan points, and the exceptions that occur daily." },
      { step: "Digitize", desc: "Build scan capture and reconciliation so every physical movement has a digital record." },
      { step: "Operate", desc: "Roll out branch by branch with handheld-friendly screens and offline tolerance." },
      { step: "Analyze", desc: "Surface RTO, delay, and weight-discrepancy patterns to fix leakages." },
    ],
    benefits: [
      "Every scan event captured — no more 'packet last scanned 4 days ago' mysteries",
      "COD leakage surfaced and closed with hard numbers",
      "NDR follow-ups systematic, improving first-attempt delivery rates",
      "Franchise disputes resolved from shared, immutable records",
      "Customers self-serve tracking, cutting call-center load",
    ],
  },

  medical: {
    tagline: "Reliable software for healthcare data and compliance",
    overview: [
      "Healthcare software carries a double duty: it must be genuinely useful to clinicians under time pressure, and it must protect patient data to a standard that would satisfy an auditor at any hour. We build healthcare systems with that mindset — patient records, appointments, lab workflows, and billing that stay dependable when the OPD is full and the network is slow.",
      "Every screen is designed around real clinical routines: a receptionist booking follow-ups, a doctor reviewing history in seconds, a lab tech entering results with validation. Role-based access, complete audit trails, and data-protection practices are built into the foundation, so compliance is a property of the system rather than an afterthought.",
    ],
    offerings: [
      { title: "Patient Record Management", desc: "Structured EMR with history, prescriptions, allergies, and documents retrievable in seconds." },
      { title: "Appointment & OPD Flow", desc: "Queue management, doctor schedules, and follow-up reminders that keep waiting rooms moving." },
      { title: "Lab & Diagnostics Workflows", desc: "Sample tracking, validated result entry, and report generation with abnormal-value flags." },
      { title: "Pharmacy & Inventory", desc: "Batch-expiry aware medicine stock, indents, and dispensing linked to prescriptions." },
      { title: "Billing & Insurance", desc: "Package-wise billing, insurance/TPA paperwork support, and clean financial summaries." },
      { title: "Access Control & Audit Trails", desc: "Role-based permissions with full logging of every view and edit of patient data." },
    ],
    process: [
      { step: "Understand", desc: "Observe real clinical workflows — reception, consultation, lab, pharmacy — before designing screens." },
      { step: "Design Safe", desc: "Design data models and access rules with patient-privacy and audit requirements first." },
      { step: "Validate", desc: "Pilot with actual staff, refining for speed of use during peak OPD hours." },
      { step: "Support", desc: "Go live with training, backup/restore drills, and responsive support." },
    ],
    benefits: [
      "Patient history available in seconds, not in files",
      "Privacy and audit requirements engineered in from day one",
      "Lab result entry with validation that catches abnormal entries",
      "Billing that reconciles packages, insurance, and cash cleanly",
      "Works reliably through network hiccups and peak-hour loads",
    ],
  },

  "medical-industry-erp": {
    tagline: "ERP-grade systems for hospitals, clinics, and medical businesses",
    overview: [
      "A medical business is a special kind of enterprise: it has ERP needs — procurement, inventory, finance, HR — but every one of those functions touches patient care and compliance. A stock-out is not just a delay when the item is a consumable in an emergency; a billing error is not just a reconciliation when insurance audits are involved. We build medical-industry ERP systems where operational efficiency and clinical safety are designed together.",
      "Our approach covers the full medical enterprise: patient administration and clinical modules on one side, procurement, pharmacy batches, finance, and asset management on the other — integrated so a purchase indent raises itself from consumption data, and every rupee traces to a service or item. Department heads get their own dashboards; management gets consolidated numbers that reconcile.",
    ],
    offerings: [
      { title: "Patient Administration Core", desc: "Registration, case files, admissions/bed management, and discharge summaries as the ERP's backbone." },
      { title: "Pharmacy & Consumables ERP", desc: "Batch and expiry tracking, auto-indents from consumption, supplier grading, and rate contracts." },
      { title: "Departmental Workflows", desc: "OPD, IPD, lab, radiology, and OT scheduling with department-wise dashboards and charges posting." },
      { title: "Finance & Cost Centers", desc: "Department-wise P&L, package vs actual cost analysis, and insurance/TPA receivable tracking." },
      { title: "Procurement & Assets", desc: "Vendor management, GRNs, equipment maintenance schedules, and biomedical asset lifecycle." },
      { title: "Compliance & MIS", desc: "Statutory report formats, audit trails on clinical and financial data, and management review packs." },
    ],
    process: [
      { step: "Assess", desc: "Study each department's registers, charge heads, and the compliance reports you must produce." },
      { step: "Architect", desc: "Design the master-data core (patients, items, departments, rates) that everything else references." },
      { step: "Deploy Department-wise", desc: "Go live one department at a time — front office first, then pharmacy, lab, finance." },
      { step: "Consolidate", desc: "Switch on consolidated MIS and compliance packs once departments are stable." },
    ],
    benefits: [
      "Operations and patient care on one integrated backbone",
      "Consumption-driven procurement — emergency stock-outs prevented systematically",
      "Department-wise costs and margins visible to management monthly",
      "Audit trails across clinical and financial data for inspections",
      "Insurance receivables tracked to closure, not to paperwork piles",
    ],
  },

  "online-delivery": {
    tagline: "Order management and real-time delivery platforms",
    overview: [
      "A delivery platform is a live relay race: order in, kitchen or warehouse confirmed, rider assigned, pickup scanned, customer tracking, delivered, settled. Every hand-off is a chance to drop the baton. We build delivery systems that coordinate each leg in real time — so customers watch accurate ETAs, riders get clean routes, and support sees exceptions before customers call.",
      "Under the hood, the hard problems are assignment logic, live tracking without battery murder, and settlement across customers, partners, and riders. We engineer these deliberately: smart dispatch with load-aware assignment, location updates tuned for accuracy-per-watt, and ledgers that reconcile every order to the paisa across all parties.",
    ],
    offerings: [
      { title: "Order Management Engine", desc: "Order lifecycle from cart to delivered with state machine integrity and modifiable till-dispatch rules." },
      { title: "Smart Rider Dispatch", desc: "Assignment based on proximity, load, and performance — manual override always available." },
      { title: "Live Tracking & ETAs", desc: "Customer-facing maps with honest, continuously corrected delivery estimates." },
      { title: "Partner & Catalog Tools", desc: "Store/merchant panels for menus, availability toggles, prep-time settings, and offers." },
      { title: "Settlement & Payouts", desc: "Automated reconciliation of orders, commissions, rider payouts, and refunds." },
      { title: "Support & Exceptions Console", desc: "Refund, reassign, and compensation workflows with full interaction history." },
    ],
    process: [
      { step: "Map the Race", desc: "Model every hand-off in your delivery flow and where it fails today." },
      { step: "Build the Core", desc: "Implement order state machine and dispatch first — tested under simulated load." },
      { step: "Pilot City/Zone", desc: "Launch in one zone, tune ETAs and dispatch rules on real traffic." },
      { step: "Scale Out", desc: "Expand zones with monitoring, auto-scaling, and on-call support." },
    ],
    benefits: [
      "ETAs customers can trust — powered by live dispatch state, not guesswork",
      "Rider utilization up through smarter, fairer assignment",
      "Every order reconciled across customer, partner, and rider ledgers",
      "Peak-hour surges absorbed with tested auto-scaling",
      "Support resolves disputes from complete order histories",
    ],
  },

  "e-commerce": {
    tagline: "Scalable commerce platforms with analytics and integrations",
    overview: [
      "E-commerce succeeds or fails on conversion and repeat rate — and both are engineering outcomes. Page load that lags a second, a checkout that asks one field too many, a search that misses obvious synonyms: each leaks revenue daily. We build commerce platforms obsessed with these details, on architecture that stays fast during festival-day traffic spikes.",
      "Our commerce work spans storefronts, catalog and pricing engines, cart and checkout, payment integrations, order management, and returns — plus the analytics layer that shows which products, campaigns, and cohorts actually make money. Integrations with payment gateways, shipping providers, ERPs, and marketplaces come standard, because modern retail is connected retail.",
    ],
    offerings: [
      { title: "Storefront Engineering", desc: "Fast, SEO-strong storefronts with product discovery, filters, and mobile-first checkout." },
      { title: "Catalog & Pricing Engine", desc: "Variants, bundles, tiered pricing, schedule discounts, and stock sync across channels." },
      { title: "Payments & Checkout", desc: "Gateway integrations (Razorpay, Stripe, and more), COD rules, and abandoned-cart recovery." },
      { title: "Order & Returns Management", desc: "Status tracking, split shipments, RMA workflows, and refund automation." },
      { title: "Marketplace & ERP Integration", desc: "Sell on Amazon/Flipkart while stock and orders stay synced with your ERP." },
      { title: "Commerce Analytics", desc: "Funnel, cohort, and margin analytics so decisions ride on numbers, not hunches." },
    ],
    process: [
      { step: "Model", desc: "Map catalog structure, pricing rules, and fulfillment flow before any screen is drawn." },
      { step: "Build Core", desc: "Deliver catalog → cart → checkout → order first, performance-tested from day one." },
      { step: "Integrate", desc: "Wire payments, shipping, ERP, and marketplaces with reconciliation checks." },
      { step: "Grow", desc: "Add analytics-driven improvements — search tuning, offers engine, loyalty hooks." },
    ],
    benefits: [
      "Sub-second page loads that hold conversion under load",
      "Checkout friction measured and removed systematically",
      "One inventory truth across site, marketplaces, and stores",
      "Refunds and returns automated, support load down",
      "Margins visible per product and campaign, not just in totals",
    ],
  },

  "education-portals": {
    tagline: "Institutional portals for content, users, and reporting",
    overview: [
      "Institutions — schools, colleges, coaching groups, training organizations — run on records: admissions, attendance, timetables, examinations, fees, certificates. When these live in disconnected registers and spreadsheets, every report becomes a week-long scramble. We build institutional portals that put these records into one coherent system, shaped around academic calendars rather than generic business cycles.",
      "The portals we build serve every stakeholder with a tailored view: students see schedules, materials, and results; teachers see classes, attendance, and grade entry; parents see fees and progress; management sees admissions funnels and financials. Role-based access keeps each view appropriate, and report cards, certificates, and statutory formats generate at the click of a button.",
    ],
    offerings: [
      { title: "Admissions & Enquiry Management", desc: "Enquiry capture, counseling follow-ups, document checklists, and enrollment conversion tracking." },
      { title: "Academic Records", desc: "Batches, subjects, timetables, attendance, and internal assessment in one academic core." },
      { title: "Examination & Results", desc: "Exam scheduling, marks entry with validation, processing rules, and printable report cards." },
      { title: "Fees & Finance", desc: "Fee structures by program, installment plans, dues tracking, and receipts with reconciliation." },
      { title: "Content & Communication", desc: "Notices, study material distribution, and targeted communication to students and parents." },
      { title: "Certificates & Compliance Reports", desc: "Bonafide, transfer, and character certificates plus statutory returns in required formats." },
    ],
    process: [
      { step: "Chart", desc: "Document the academic calendar, every register in use, and each report's deadline." },
      { step: "Build Core", desc: "Implement admissions, academic records, and fees as the portal's foundation." },
      { step: "Onboard", desc: "Roll out to staff with data migration from existing registers and hands-on training." },
      { step: "Extend", desc: "Add parent/student self-service and analytics as data accumulates." },
    ],
    benefits: [
      "Any record — student, fee, exam — retrieved in seconds",
      "Report cards and certificates generated, not handwritten",
      "Fee dues visible in real time, follow-ups systematic",
      "Parents and students self-serve routine queries",
      "Management reviews run on live data, not compiled sheets",
    ],
  },

  "job-portals": {
    tagline: "Systems for job listings and candidate data workflows",
    overview: [
      "Recruitment is a pipeline business: hundreds of applications in, a handful of joins out, and every stage between them needs to move fast or lose good candidates to competitors. We build job portals and recruitment systems that keep the pipeline honest — clean job postings, friction-light applications, screening workflows, interview scheduling, and offer tracking with analytics on where candidates drop off.",
      "For job boards and staffing firms, we add the marketplace layer: employer accounts, posting packages, candidate search with filters that actually work, and communication tools that keep both sides engaged. For HR teams, the same engine becomes an ATS with approval flows and EEO-compliant data handling. Either way, the goal is identical — no good candidate lost to process friction.",
    ],
    offerings: [
      { title: "Job Posting & Employer Accounts", desc: "Company profiles, posting templates, package-based limits, and approval workflows." },
      { title: "Smart Candidate Search", desc: "Filter by skills, experience, location, and availability with saved searches and alerts." },
      { title: "Application Tracking Pipeline", desc: "Stage-wise kanban from applied to hired, with rejection reasons and timeline analytics." },
      { title: "Screening & Assessment Tools", desc: "Questionnaires, scorecards, and integrated assessments feeding structured comparisons." },
      { title: "Interview Scheduling", desc: "Panel availability, calendar sync, reminders, and feedback capture on one screen." },
      { title: "Offer & Joining Analytics", desc: "Offer-to-join rates, source effectiveness, and time-to-hire dashboards." },
    ],
    process: [
      { step: "Model", desc: "Map your recruitment stages, drop-off points, and the data each stage needs." },
      { step: "Build Pipeline", desc: "Implement postings, applications, and stage tracking as the core loop." },
      { step: "Engage", desc: "Add search, alerts, and communication flows that keep candidates warm." },
      { step: "Measure", desc: "Turn on funnel analytics to fix the leakiest stage first." },
    ],
    benefits: [
      "Candidates move through stages in days, not silent weeks",
      "Drop-off stages identified and fixed with data",
      "Employers self-serve postings; your team reviews, not re-types",
      "Every offer and rejection documented for compliance",
      "Source-wise ROI shows where recruitment money works",
    ],
  },

  "multi-service-platforms": {
    tagline: "Unified platforms managing multiple services efficiently",
    overview: [
      "Multi-service businesses — the super-app model — face a unique engineering challenge: every service (salon at home, plumbing, cleaning, repairs) has its own catalogs, pricing, and partner rules, yet the customer must experience one seamless app with one wallet, one support line, and one rating system. We architect platforms that keep services independent behind the scenes but unified at the front.",
      "The backbone of such platforms is shared identity: one customer account, one partner network, one payment and settlement ledger, one notification system — with each service plugging in its own workflow. This is the architecture we build, so adding service number six is a module, not a rebuild, and finance reconciles every service's books from one ledger.",
    ],
    offerings: [
      { title: "Unified Customer App", desc: "One account, cart, wallet, and rating system across all services with consistent UX." },
      { title: "Service Modules", desc: "Independent catalogs, booking flows, and pricing per service, plugging into shared core." },
      { title: "Partner Network Management", desc: "Onboarding, verification, skill tagging, and job allocation across service categories." },
      { title: "Shared Payments & Wallet", desc: "One payment layer, refunds, and promotions working across every service." },
      { title: "Central Settlement Ledger", desc: "Partner payouts and company commissions reconciled per service from one ledger." },
      { title: "Cross-Service Analytics", desc: "Which services drive retention, basket size, and margin — visible in one console." },
    ],
    process: [
      { step: "Unify", desc: "Define the shared core — identity, payments, notifications — before service specifics." },
      { step: "Modularize", desc: "Build service modules against the shared core with clean contracts." },
      { step: "Launch Stack", desc: "Start with two or three services, prove the model, then add more as modules." },
      { step: "Compound", desc: "Use cross-service data to bundle, promote, and prioritize new categories." },
    ],
    benefits: [
      "New services added as modules, not rebuilds",
      "One wallet and support experience across all services",
      "Partner payouts reconciled centrally, disputes shrink",
      "Cross-sell opportunities surfaced from real behavior",
      "Consistent quality standards enforced by shared tooling",
    ],
  },

  "professional-websites": {
    tagline: "High-performance websites for business presence",
    overview: [
      "Your website is often the first conversation a customer has with your business — and it speaks before any salesperson does. A slow, dated, or vague site quietly sends buyers to competitors. We build professional websites that load fast, read clearly, and guide visitors exactly toward the action you want: an enquiry, a call, a booking, a visit.",
      "Every build pairs design with engineering discipline: mobile-first layouts (most business traffic is mobile), Core Web Vitals in the green, clean URL structures and metadata for search visibility, and an admin panel so your team updates content without calling a developer. Analytics and enquiry tracking come wired in, so the site proves its value in leads, not compliments.",
    ],
    offerings: [
      { title: "Design & Brand Presence", desc: "Clean, credible layouts aligned with your brand — built mobile-first for real traffic." },
      { title: "Performance Engineering", desc: "Optimized images, caching, and lean code keeping Core Web Vitals in the green." },
      { title: "SEO Foundations", desc: "Semantic structure, metadata, sitemaps, and schema so search engines rank you correctly." },
      { title: "Lead Capture & Tracking", desc: "Enquiry forms, WhatsApp/call actions, and analytics wired to every conversion point." },
      { title: "Admin Content Panel", desc: "Update services, galleries, and banners yourself — no developer in the loop." },
      { title: "Care & Updates", desc: "Ongoing maintenance, backups, and content updates under a simple retainer." },
    ],
    process: [
      { step: "Clarify", desc: "Define the single action the site must drive and the audience it must convince." },
      { step: "Design", desc: "Draft layouts around your content and goals, refined with your feedback." },
      { step: "Build Fast", desc: "Develop with performance budgets and SEO foundations from the first commit." },
      { step: "Launch & Learn", desc: "Go live, watch analytics, and iterate on what visitors actually do." },
    ],
    benefits: [
      "Loads in under two seconds on real mobile networks",
      "Enquiries measurable at every source and page",
      "Your team edits content without technical help",
      "Search engines index you for what you actually sell",
      "Credibility that closes deals before the first meeting",
    ],
  },

  "online-dating": {
    tagline: "Secure and scalable user-driven platforms",
    overview: [
      "Dating platforms succeed on two things people rarely say out loud: trust and taste. Users must trust that profiles are real, that their photos and data are safe, and that moderation acts fast on bad actors. And the matching must show them people they would actually want to meet — which is part data science, part product craft. We build dating platforms that take both seriously from day one.",
      "Under the trust layer sit hard engineering requirements: photo verification pipelines, abuse reporting with rapid moderation queues, privacy controls that actually restrict who sees whom, and infrastructure that stays smooth through evening traffic peaks when swiping happens at scale. We have built these systems and know where they break.",
    ],
    offerings: [
      { title: "Profiles & Verification", desc: "Rich profiles with photo verification, interest tagging, and completeness scoring." },
      { title: "Matching & Discovery", desc: "Preference-based discovery with distance, interest, and behavior-informed ranking." },
      { title: "Real-Time Chat", desc: "Secure messaging with read states, media sharing, and consent-first photo rules." },
      { title: "Safety & Moderation", desc: "Reporting flows, moderation queues, blocklists, and pattern detection for fake profiles." },
      { title: "Privacy Controls", desc: "Granular visibility, incognito options, and data-deletion compliance built in." },
      { title: "Monetization Modules", desc: "Subscriptions, boosts, and premium features with clean payment integration." },
    ],
    process: [
      { step: "Design for Trust", desc: "Plan verification, moderation, and privacy as core architecture, not features." },
      { step: "Build Core", desc: "Implement profiles, discovery, and chat with security reviews at each step." },
      { step: "Moderate Early", desc: "Launch with human moderation processes running alongside the tools." },
      { step: "Taste-Tune", desc: "Refine matching on real interaction data while protecting user privacy." },
    ],
    benefits: [
      "Trust engineered in — verification and moderation from day one",
      "Privacy controls that are real, not checkbox language",
      "Evening peak loads handled without chat stutter",
      "Bad actors removed fast, protecting community health",
      "Monetization clean, compliant, and user-respecting",
    ],
  },

  "local-listing": {
    tagline: "Location-based discovery and listing platforms",
    overview: [
      "Local discovery platforms — directories for businesses, services, or places — win when two things hold: listings are complete and current, and search results feel locally intelligent. A directory with stale numbers and thin profiles sends users straight to Google Maps. We build listing platforms that make data quality easy for owners and verification efficient for your team.",
      "Our platforms cover the full lifecycle: business onboarding and claim flows, rich listing profiles with photos and hours, category and geo search that understands locality names, reviews with moderation, and monetization through featured placements and subscription tiers. For your operations team, dashboards track listing completeness, verification status, and category health across the map.",
    ],
    offerings: [
      { title: "Listings & Claiming", desc: "Business profiles with owner claims, verification badges, and edit histories." },
      { title: "Geo-Aware Search", desc: "Search by locality, category, and attributes with maps integration and distance ranking." },
      { title: "Rich Listing Profiles", desc: "Photos, hours, menus/service lists, offers, and contact actions per listing." },
      { title: "Reviews & Moderation", desc: "Verified-visit reviews, moderation queues, and response tools for business owners." },
      { title: "Monetization Tiers", desc: "Featured listings, sponsored categories, and subscription plans with billing." },
      { title: "Data Quality Console", desc: "Completeness scores, duplicate detection, and stale-listing alerts for your team." },
    ],
    process: [
      { step: "Seed", desc: "Define categories, import or collect the initial listings, and set quality standards." },
      { step: "Build", desc: "Implement search-first UX — users come to find, so search leads the build." },
      { step: "Activate Owners", desc: "Launch claiming flows so businesses keep their own listings fresh." },
      { step: "Monetize", desc: "Introduce featured placements and subscriptions once traffic proves categories." },
    ],
    benefits: [
      "Search that understands locality names the way locals say them",
      "Listings stay fresh because owners self-serve updates",
      "Review quality protected by systematic moderation",
      "Revenue from featured tiers without polluting results",
      "Data-quality gaps surfaced before users complain",
    ],
  },

  "saas-system": {
    tagline: "Cloud-ready SaaS applications built to scale",
    overview: [
      "Building a SaaS product is running two products at once: the application customers pay for, and the platform machinery — subscriptions, tenants, roles, metering, onboarding — that makes it sellable. Teams that bolt these on later pay for it dearly. We build SaaS systems with the commercial backbone in the architecture from the first sprint.",
      "Our SaaS work covers multi-tenant data design, subscription billing with plan logic and trials, role-based access, usage metering, and the admin console you need to support customers without opening the database. We also build the operational side: environment pipelines, monitoring, and background job systems, because a SaaS promise is uptime and iteration speed, and both are engineering choices.",
    ],
    offerings: [
      { title: "Multi-Tenant Architecture", desc: "Tenant isolation done right — data, files, and jobs separated with safe shared services." },
      { title: "Subscription Billing", desc: "Plans, trials, upgrades/downgrades, coupons, and invoicing with gateway integration." },
      { title: "Roles & Permissions", desc: "Team workspaces, role hierarchies, and audit trails per tenant." },
      { title: "Usage Metering & Limits", desc: "Feature gating and usage caps enforced consistently, with upgrade prompts that convert." },
      { title: "Admin & Support Console", desc: "Impersonation-safe debugging, tenant analytics, and support tooling for your team." },
      { title: "Scalable Infrastructure", desc: "Queues, schedulers, caching, and auto-scaling sized for your growth path." },
    ],
    process: [
      { step: "Architect", desc: "Design tenancy, billing, and access models before features — the reverse is expensive." },
      { step: "Build Core", desc: "Deliver tenant onboarding → core value feature → billing loop first." },
      { step: "Harden", desc: "Load-test, security-review, and set up monitoring before paid customers." },
      { step: "Iterate", desc: "Ship features on a cadence with feature flags and zero-downtime deploys." },
    ],
    benefits: [
      "Billing and tenancy correct from the start, not retrofitted",
      "Upgrades, trials, and plan changes that just work",
      "Support issues debugged safely with impersonation tooling",
      "Deploys without downtime, iteration without fear",
      "Architecture sized for your actual growth path",
    ],
  },

  "community-platforms": {
    tagline: "Engagement-focused platforms for user interaction",
    overview: [
      "Communities are the hardest software category to fake. Features are copyable; culture and engagement are not. But well-built tools make good culture easier: frictionless posting, reputation that rewards real contribution, notifications that pull members back without spamming, and moderation that keeps the space safe. We build community platforms with this craft — forums, social networks, creator communities, and interest groups.",
      "Technically, community platforms are write-heavy and socially volatile: a controversial thread can multiply traffic twenty-fold in an hour, and a moderation mistake can cost trust permanently. Our builds handle both — scalable feeds and comment trees under load, plus moderation tooling with granular permissions, audit logs, and appeal flows that keep governance fair.",
    ],
    offerings: [
      { title: "Feeds & Posting", desc: "Rich posts with media, threaded comments, and fast chronological or ranked feeds." },
      { title: "Reputation & Gamification", desc: "Karma, badges, and levels tuned to reward contribution, not noise." },
      { title: "Groups & Spaces", desc: "Interest groups with per-space rules, membership modes, and dedicated feeds." },
      { title: "Notifications & Retention", desc: "Smart digests, follow alerts, and re-engagement nudges tuned to avoid fatigue." },
      { title: "Moderation Suite", desc: "Reports queue, rule-based filters, moderator permissions, and appeal workflows." },
      { title: "Member Analytics", desc: "Retention cohorts, contributor concentration, and engagement health metrics." },
    ],
    process: [
      { step: "Define Culture", desc: "Decide the behaviors you want rewarded — the product reflects that choice." },
      { step: "Build Loops", desc: "Implement posting → response → reputation loops with minimal friction." },
      { step: "Seed & Moderate", desc: "Launch with active seeding and visible, fair moderation." },
      { step: "Deepen", desc: "Add groups, events, and gamification as the core loop proves sticky." },
    ],
    benefits: [
      "Posting is effortless — the single biggest engagement lever",
      "Reputation systems that reward builders, not trolls",
      "Traffic spikes from hot threads handled gracefully",
      "Moderation fair, fast, and auditable",
      "Retention driven by digests members actually open",
    ],
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Robust matching: admin-renamed industries ("Medical" → "Medical Industry ERP",
// "Education Portals" → "Education Learning Apps") must still resolve to full
// detail content. Ordered rules run against "<name> <slug>"; first hit wins.
// ─────────────────────────────────────────────────────────────────────────────

const INDUSTRY_MATCH_RULES: Array<[RegExp, string]> = [
  // Combined medical+ERP before either single rule — "Medical Industry ERP"
  [/medical.*(erp|module|system)|(erp|module).*medical|healthcare\s*erp/, "medical-industry-erp"],
  // ERP before generic rules — "ERP Modules", "SAP modules"
  [/\berp\b|\bsap\b|module/, "erp-modules"],
  // School/learning before education-portals — "School Learning Apps",
  // "Education Learning Apps", LMS, edtech
  [/school|learning|student|\blms\b|edtech|e.?learning|academy|tuition|coaching/, "school-learning-apps"],
  // Education portals — "Education Portals", institutes, universities
  // (no bare "portal" here — "Job Portals" must fall through to the job rule)
  [/education|institute|university|college|campus/, "education-portals"],
  // Delivery before commerce — "Online Delivery", food/grocery/quick commerce
  [/delivery|food|grocery|quick.?commerce|parcel|order management/, "online-delivery"],
  // Commerce/retail
  [/e.?commerce|commerce|retail|marketplace|shop|store|cart|vendor/, "e-commerce"],
  // Logistics
  [/courier|logistic|shipment|transport|fleet|supply.?chain|cargo/, "courier-logistics"],
  // Healthcare
  [/medical|health|clinic|hospital|pharma|patient|doctor/, "medical"],
  // KPO/BPO operations
  [/\bkpo\b|\bbpo\b|offshore|back.?office|outsourc/, "online-kpo-platforms"],
  // Recruitment
  [/\bjob\b|career|recruit|hiring|candidate|vacancy|placement/, "job-portals"],
  // Late portal catch-all — plain "Portal" after job rule consumed "Job Portals"
  [/\bportal\b/, "education-portals"],
  // Dating
  [/dating|matchmak|matrimonial|relationship/, "online-dating"],
  // SaaS
  [/\bsaas\b|multi.?tenant|subscription|cloud/, "saas-system"],
  // Community
  [/community|social|forum|network|group/, "community-platforms"],
  // Local listing
  [/local.?listing|listing|directory|classified|discovery/, "local-listing"],
  // Multi-service
  [/multi.?service|all.?in.?one|one.?stop|super.?app|aggregat/, "multi-service-platforms"],
  // Professional websites
  [/professional|website|web presence|portfolio|business site/, "professional-websites"],
  // Manufacturing last among specifics
  [/manufactur|factory|industrial|production|inventory|process.?optimi/, "manufacturing"],
];

/**
 * Resolve an industry name and/or URL slug to the closest INDUSTRY_DETAILS key.
 * Exact slug match wins; otherwise ordered keyword rules run against
 * "<name> <slug>" so admin-renamed industries still get full detail content.
 */
export function getIndustryDetailKey(slug: string, name?: string): string | undefined {
  if (INDUSTRY_DETAILS[slug]) return slug;
  const hay = `${name ?? ""} ${slug.replace(/-/g, " ")}`.toLowerCase();
  for (const [pattern, key] of INDUSTRY_MATCH_RULES) {
    if (pattern.test(hay)) return key;
  }
  return undefined;
}

// Fallback industries used when the DB is unreachable — mirrors prisma/seed.ts.
export const FALLBACK_INDUSTRIES = [
  { name: "Manufacturing", icon: "Factory", desc: "Data-driven systems for inventory, operations, and process optimization.", image: "/industries/Manufacturing.png", order: 0 },
  { name: "School Learning Apps", icon: "GraduationCap", desc: "Scalable platforms for digital learning and student management.", image: "/industries/School Learning Apps.png", order: 1 },
  { name: "ERP Modules", icon: "Blocks", desc: "Custom ERP components integrated with business systems.", image: "/industries/ERP Modules.png", order: 2 },
  { name: "Online KPO Platforms", icon: "Globe2", desc: "Secure platforms supporting analytics and offshore operations.", image: "/industries/Online KPO Platforms.png", order: 3 },
  { name: "Courier & Logistics", icon: "Truck", desc: "Shipment tracking and logistics data management systems.", image: "/industries/Courier & Logistics.png", order: 4 },
  { name: "Medical", icon: "Stethoscope", desc: "Reliable software for healthcare data and compliance.", image: "/industries/Medical.png", order: 5 },
  { name: "Online Delivery", icon: "Package", desc: "Order management and real-time delivery platforms.", image: "/industries/Online Delivery.png", order: 6 },
  { name: "E-commerce", icon: "ShoppingCart", desc: "Scalable commerce platforms with analytics and integrations.", image: "/industries/E-commerce.png", order: 7 },
  { name: "Education Portals", icon: "BookOpen", desc: "Institutional portals for content, users, and reporting.", image: "/industries/Education Portals.png", order: 8 },
  { name: "Job Portals", icon: "Briefcase", desc: "Systems for job listings and candidate data workflows.", image: "/industries/Job Portals.png", order: 9 },
  { name: "Multi-Service Platforms", icon: "Layers", desc: "Unified platforms managing multiple services efficiently.", image: "/industries/Multi-Service Platforms.png", order: 10 },
  { name: "Professional Websites", icon: "Monitor", desc: "High-performance websites for business presence.", image: "/industries/Professional Websites.png", order: 11 },
  { name: "Online Dating", icon: "Heart", desc: "Secure and scalable user-driven platforms.", image: "/industries/Online Dating.png", order: 12 },
  { name: "Local Listing", icon: "MapPin", desc: "Location-based discovery and listing platforms.", image: "/industries/Local Listing.png", order: 13 },
  { name: "SaaS System", icon: "Cloud", desc: "Cloud-ready SaaS applications built to scale.", image: "/industries/SaaS System.png", order: 14 },
  { name: "Community Platforms", icon: "Users", desc: "Engagement-focused platforms for user interaction.", image: "/industries/Community Platforms.png", order: 15 },
];
