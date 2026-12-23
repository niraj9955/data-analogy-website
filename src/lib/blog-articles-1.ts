// Rich article bodies for seeded blogs — part 1 (humanized batch 2).
// The detail page prefers DB content when present; these long-form articles
// are used when the DB content is thin or missing (seed blogs).
// The five slugs that previously lived here were humanized in batch 1 and
// now live in blog-articles-5.ts.

export interface ArticleSection {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface BlogArticle {
  sections: ArticleSection[];
}

export const BLOG_ARTICLES_PART1: Record<string, BlogArticle> = {
  "scalable-saas": {
    sections: [
      {
        paragraphs: [
          "Every SaaS platform has an origin story for its worst outage. Ours to witness: a reporting export that ran inside the request thread, and one customer who exported their entire three-year history at 9 a.m. on a Monday. There was no queue — just every other customer's requests standing behind that export, hoping. Forty minutes of 'is the site down for anyone else?' later, the lesson was permanent.",
          "That platform was not badly built. It was badly sequenced: built for ten customers, successful with a hundred, architecturally unprepared for a thousand. After enough of these rescues, we have stopped being surprised by which decisions break. It is always the ones that felt safely reversible in month three.",
        ],
      },
      {
        heading: "Lesson 1 — Multitenancy is a data model decision",
        paragraphs: [
          "How you isolate tenant data decides your scaling ceiling, your security posture, and what each customer costs you. Schema-per-tenant, row-level isolation, dedicated databases for the big accounts — all three are defensible. What is not defensible is drifting into one of them by accident, because retrofitting tenant isolation into a single-tenant codebase is one of the most disruptive migrations in SaaS engineering.",
          "Our rule of thumb: decide it before the second enterprise customer, write it down, and revisit whenever a customer's data volume gets within sight of your assumptions.",
        ],
      },
      {
        heading: "Lesson 2 — Every heavy operation needs an exit path",
        bullets: [
          "Reports and exports → asynchronous jobs, not request threads",
          "Emails and notifications → queues with retries, never inline sends",
          "Large queries → pagination and read replicas, not bigger servers",
          "File processing → object storage plus workers, not memory buffers",
          "Anything that must not be lost → a persistent queue, and only then the user-facing confirmation",
        ],
      },
      {
        heading: "Lesson 3 — Observability before optimisation",
        paragraphs: [
          "You cannot scale what you cannot see. Instrument request latency, queue depth, job duration, and error rates from day one — before there is a problem worth instrumenting. In every rescue we have run, a handful of endpoints eat the majority of the resources. Measurement finds them in minutes. Guesswork argues about them for months.",
        ],
      },
      {
        heading: "Scaling is iterative, not an event",
        paragraphs: [
          "Growth never arrives as one dramatic moment that justifies a grand re-architecture. It arrives as pressure: queries a little slower, queues a little fuller, the pager a little noisier. The systems that scale smoothly belong to teams who treat capacity as a routine — measure, remove the biggest constraint, repeat — not as a crisis project.",
          "Build for the next tenfold. Operate for today. Refactor on evidence, not on conference talks.",
        ],
      },
    ],
  },

  "software-architecture-stability": {
    sections: [
      {
        paragraphs: [
          "The most revealing document in any engineering team is the incident post-mortem — not for the action items, for the timeline. Read enough of them and the same shape appears: the thing that failed is rarely the cause. The database that fell over had been fine for years. What actually failed was an assumption made two years earlier, in a quiet refactoring, that three services could safely share one table.",
          "That is what stability really is: not the absence of failure, but the size of the blast radius when failure shows up. Architecture decides whether a bug is a five-minute fix or a company-wide outage.",
        ],
      },
      {
        heading: "Principles that buy stability",
        bullets: [
          "Clear boundaries — modules with explicit contracts, so a change in one place does not ripple through five others",
          "Fail fast, recover automatically — invalid states rejected at the door, transient errors retried with backoff",
          "Idempotent operations — a retry can never double-charge, double-send, or double-book",
          "Versioned integrations — external APIs can change without taking your product down with them",
          "Boring technology on the critical path — save the innovation budget for the edges",
        ],
      },
      {
        heading: "Coupling is the enemy",
        paragraphs: [
          "Open any chronically unstable system and you will find hidden coupling: modules sharing database tables, services assuming each other's timing, deployments that must happen in a sacred order nobody remembers the reason for. Nobody chose this. It accreted — one convenient shortcut per sprint.",
          "Decoupling is the unglamorous countermeasure: interfaces between modules, event-driven handoffs where timing assumptions used to live, one owner per dataset. It reads like overhead right up until the day a change needs to ship on a Friday afternoon and nothing else has to be touched.",
        ],
      },
      {
        heading: "Stability is measured, then maintained",
        paragraphs: [
          "Define it numerically or do not bother: error budgets, mean time to recovery, change failure rate. Teams that track these numbers improve them. Teams that discuss them vaguely keep having the same meeting.",
          "Then pair the metrics with blameless post-incident review, so every failure permanently buys down future risk instead of just buying pizza for the on-call. The one question every architecture review should ask: if this component fails tomorrow, how big is the blast radius? Designs with small, known blast radii age well. Designs where nobody can answer do not — and no amount of testing fixes a structure that funnels every failure toward the user.",
        ],
      },
    ],
  },

  "system-modernization-mistakes": {
    sections: [
      {
        paragraphs: [
          "Almost every modernisation we have joined began with the same sincere sentence: 'This time we will do it properly.' The intent is real. So are the four mistakes that follow — so reliably that we could hand them out as a checklist at kickoff. In the projects that skip the checklist, we usually end up describing them in the post-mortem instead.",
          "The most dangerous phrase in the whole genre is 'total rewrite'. It promises a clean slate and delivers a two-year capability gap, with the legacy system quietly carrying the company the entire time.",
        ],
      },
      {
        heading: "Mistake 1 — Rewriting instead of strangle-figuring",
        paragraphs: [
          "Big-bang rewrites throw away years of business rules that exist nowhere on earth except the old code. The safer pattern is incremental: wrap the legacy system, build the new one around its edges, route every new capability to the new system, and retire old components piece by piece as traffic moves. It is less exciting. It is also the only version where progress is measurable every quarter instead of promised every year.",
        ],
      },
      {
        heading: "Mistake 2 — Migrating confusion instead of fixing it",
        bullets: [
          "Lifting fifteen workflow variants into the new system when the business actually needs three",
          "Preserving report definitions nobody has opened since the person who asked for them left",
          "Carrying forward custom fields whose purpose retired with their creators",
          "Rebuilding integrations to systems already scheduled for decommissioning",
        ],
      },
      {
        heading: "Mistake 3 — No data strategy until the end",
        paragraphs: [
          "Data migration treated as a final-phase task is the single most common cause of modernisation delay. Quality issues, ownership gaps, and reconciliation requirements surface in month eleven and stall everything. Involve the data workstream from the first architecture sketch, and budget it as a first-class programme component — not as whatever scope is left over.",
        ],
      },
      {
        heading: "Mistake 4 — Big-bang cutover with no rollback",
        paragraphs: [
          "Every cutover plan owes the team one honest answer: if this fails at 2 a.m., what happens? Plans without rehearsed rollback paths are not plans; they are bets with the company's quarter on the table. Phased cutovers, parallel-run periods, and a reversion you have actually practised turn modernisation into what it should have been all along — an engineering project.",
        ],
      },
    ],
  },

  "data-centric-system-design": {
    sections: [
      {
        paragraphs: [
          "We once spent most of a week doing archaeology on a single database column. status_flag_2: four possible values, no surviving documentation. Two of the values meant nothing anymore. One meant 'approved — but under the old process, pre-2021'. Nobody could explain the fourth without laughing. The feature that depended on it took three weeks to build; understanding the field took nearly as long.",
          "That week is the invoice for feature-first design — screens and flows first, data model as whatever the ORM happens to produce. Data-centric design inverts the order, because data outlives features, interfaces, and usually the applications themselves.",
        ],
      },
      {
        heading: "What data-centric design means in practice",
        bullets: [
          "Model the business, not the screens — entities reflect real things and events, not UI panels",
          "Define identity explicitly — what makes a customer a customer, one canonical record per real entity",
          "Design for history — status changes, corrections, and audit trails as first-class citizens",
          "Make integrity structural — constraints enforced by the database, not by developer discipline",
          "Plan the lifecycle — retention, archival, and deletion designed in before compliance asks for them",
        ],
      },
      {
        heading: "The compounding payoff",
        paragraphs: [
          "Systems built on sound data models gain a quiet superpower: change is cheap. New features are new views over stable foundations. New reports need no excavation. New integrations map to clean entities instead of parsing the quirks. Analytics becomes a query, not a rescue mission.",
          "The inverse compounds just as reliably. In systems where the model drifted feature-by-feature, every initiative starts with the same ritual: working out what the fields actually mean, which records are authoritative, and which automations depend on accidents. That ritual recurs on every project, forever. status_flag_2 is still out there somewhere, waiting.",
        ],
      },
      {
        heading: "Start with the questions the business will ask",
        paragraphs: [
          "Here is the practical test we apply to any data model: can it answer the questions leadership will ask in three years? Margin by product line. Customer lifetime value. Cycle time per process variant. If those queries need heroic joins across undocumented tables, the model is feature-centric in a data-centric costume. Design for the questions, and the features genuinely do build themselves on top.",
        ],
      },
    ],
  },

  "clean-data-analytics": {
    sections: [
      {
        paragraphs: [
          "Every analytics project has an unadvertised phase one: discovering the data is not ready. The revenue table carries three currencies in one column. 'Active customer' means something different in each of the four reports that quote it. Someone suggests fixing it in Excel 'just for this analysis' — and just for this analysis becomes the permanent architecture.",
          "This is why analytics teams spend most of their time cleaning instead of analysing. The industry surveys have said it for years; every enterprise confirms it anecdotally in month one of every initiative. Clean data is not an aspiration. It is an engineering discipline with tools, owners, and metrics — and the organisations that treat it that way ship insights in weeks. The rest ship apologies.",
        ],
      },
      {
        heading: "The four pillars of analytics-ready data",
        bullets: [
          "Standardised — consistent formats, units, and codes across every source system",
          "Validated — automated checks at ingestion that reject or quarantine anything failing schema and range rules",
          "Deduplicated — one authoritative record per real-world entity, with survivorship rules for conflicts",
          "Documented — every field has a definition, an owner, and a lineage path back to its source",
        ],
      },
      {
        heading: "Clean at the pipeline, not the chart",
        paragraphs: [
          "The most expensive place to clean data is the dashboard, where every analyst independently re-fixes the same issues — inconsistently. Clean once, upstream, in the pipeline: validation layers that standardise on entry, transformations that apply agreed business rules once, quality metrics published alongside the data itself. Downstream consumers should inherit trust, not perform archaeology.",
        ],
      },
      {
        heading: "Measure cleanliness like production health",
        paragraphs: [
          "Publish the numbers: completeness rate per field, freshness lag per source, failed-validation volume per day, duplicate rate per entity. When quality degrades at 2 a.m., an alert should fire before the CEO's morning report misleads anyone.",
          "And here is the credibility test of a mature analytics team — a sentence most teams are afraid to say: 'the pipeline says no — that data is not ready today.' Saying it early, with numbers behind it, is what prevents the answer from arriving later, on a slide, as a retraction.",
        ],
      },
    ],
  },

  "enterprise-scalability-challenges": {
    sections: [
      {
        paragraphs: [
          "The scalability wall that actually hurts is rarely the one in the architecture diagram. We met an enterprise whose nightly batch — an hour of processing for years — had grown until it outlasted the business day. Orders arriving during the batch read yesterday's prices. Nobody had broken anything. Volume had simply doubled past a design that volume forgot.",
          "That is the pattern with enterprise scale: the systems usually get the blame, but the walls were built earlier, in decisions about process, integration, and data ownership that nobody labelled as scaling decisions at the time.",
        ],
      },
      {
        heading: "Where enterprise systems actually hit walls",
        bullets: [
          "Shared nothing becomes shared everything — modules multiplying against one central database until it cannot breathe",
          "Batch windows collapse — nightly jobs that ran in an hour now overlap the business day",
          "Integration sprawl — point-to-point connections growing quadratically with every new system",
          "Master data divergence — every region maintaining its own version of customer and product truth",
          "Release friction — a monolith that needs a quarter of coordination to deploy safely",
        ],
      },
      {
        heading: "Scaling the architecture",
        paragraphs: [
          "The escape routes are structural, and they are cheaper before the wall than after it. Scale reads before writes: replicas, caching, and materialised views absorb years of growth before sharding ever becomes necessary. Move long-running work off the request path into queues and workers. Put an integration layer between systems — events or APIs with contracts — so adding the tenth system adds one connection instead of nine.",
        ],
      },
      {
        heading: "Scaling the organisation alongside",
        paragraphs: [
          "Architecture and organisation scale together or not at all. Domain ownership lets teams ship without full-programme regression ceremonies. Data governance with named stewards keeps master data converging instead of drifting. Capacity planning becomes a monthly look at measured trends instead of a fire drill when the latency graphs turn upward.",
          "The enterprises that scale gracefully share one habit, and it is worth stealing: they remove their biggest constraint while it is still merely inconvenient. By the time the limit is painful, the window for a calm fix has usually closed. Capacity work pays best exactly when it feels least urgent.",
        ],
      },
    ],
  },
};
