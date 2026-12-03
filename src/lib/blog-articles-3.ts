// Blog articles part 3 — coverage for the services that had no posts yet:
// Application/Mobile development, Web development, and Game development.
// Same structure as parts 1 and 2 (sections of headings/paragraphs/bullets).

import type { BlogArticle } from "./blog-articles-1";

export const BLOG_ARTICLES_PART3: Record<string, BlogArticle> = {
  "offline-first-mobile-apps": {
    sections: [
      {
        heading: "Why offline-first is a design decision, not a feature",
        paragraphs: [
          "Most mobile apps quietly assume one thing: the network is always there. Field engineers in basements, sales teams on flights, drivers in dead zones, and shoppers in crowded stadiums all prove that assumption wrong every single day. When the network disappears, a normal app freezes, loses work, or throws errors — and the user blames the app, not the tower.",
          "Offline-first flips the model. The local device is treated as the primary environment and the network as something that comes and goes. The app reads and writes to a local store instantly, and a sync layer reconciles with the server whenever connectivity returns. Done well, users never even notice the network was gone.",
        ],
      },
      {
        heading: "The architecture that makes it work",
        paragraphs: [
          "Offline-first is not a loading spinner with a cache. It is a deliberate architecture with three layers that each have a clear job.",
        ],
        bullets: [
          "Local source of truth — a structured store (SQLite, Realm, WatermelonDB) that holds the working dataset, sized for the device and pruned deliberately.",
          "Queued writes — every user action is captured as an intent (create, update, delete) and queued durably, so nothing is lost mid-operation.",
          "Sync engine — a reconciliation layer that replays the queue against the API, resolves conflicts with explicit business rules, and reports sync state honestly to the user.",
        ],
      },
      {
        heading: "Conflict resolution is a business decision",
        paragraphs: [
          "The hardest question in offline-first is not technical: when two people edit the same record while offline, whose change wins? Last-write-wins is easy to build and quietly destroys data. The right answer depends on your workflow — perhaps field edits append rather than overwrite, perhaps supervisors approve conflicts, perhaps certain fields are locked by ownership.",
          "We make conflict rules explicit with the business before the first sprint, encode them in the sync layer, and test them with real scenario scripts. Teams that skip this step discover the gaps after launch, when real users have already produced real conflicts.",
        ],
      },
      {
        heading: "What it costs, and what it saves",
        paragraphs: [
          "Offline-first adds honest upfront cost: local schema design, a sync engine, and conflict rules typically add 20 to 40 percent to the first release. What it buys back is bigger. Support tickets about 'the app is stuck' collapse. Field teams stop carrying paper fallbacks. And the local store becomes the foundation for instant UI — screens that render in milliseconds because they read from the device, not the network.",
          "For any workforce that works where the Wi-Fi is not, offline-first is not a luxury. It is the difference between an app that gets adopted and an app that gets tolerated.",
        ],
      },
    ],
  },

  "mobile-app-development-cost-timeline": {
    sections: [
      {
        heading: "Why app budgets are won or lost before development starts",
        paragraphs: [
          "The most common enterprise mobile question — 'what will this cost?' — usually gets answered with a number attached to nothing. A credible estimate starts from decisions, not features: which platforms, which integrations, what backend exists, and what 'done' means for the first release.",
          "The scope trap is well documented but still catches almost everyone: an executive asks for 'a simple app', six months of meetings add capabilities nobody priced, and the first quote becomes fiction. The fix is unglamorous — a written scope with named exclusions, and the discipline to hold it.",
        ],
      },
      {
        heading: "What actually drives the cost",
        paragraphs: [
          "After dozens of builds, the cost drivers are predictable. Ranking them honestly at scoping time is most of the value of a proper estimate.",
        ],
        bullets: [
          "Platform strategy — one native platform, two native platforms, or a cross-platform codebase: a 2–3x swing, decided by audience data, not developer preference.",
          "Backend reality — an app on top of existing, documented APIs is a different project from one that must also design and build the backend.",
          "Integrations — payment rails, ERP connectors, SSO, push infrastructure: each one carries a multiplier in build and in maintenance.",
          "Offline and sync requirements — the offline-first architecture above is worth every rupee where relevant, and pure overhead where not.",
          "Quality bar — automated tests, device-lab coverage, accessibility and security review extend the timeline and slash the post-launch bill.",
        ],
      },
      {
        heading: "A realistic timeline for an enterprise v1",
        paragraphs: [
          "For a mid-complexity enterprise app — 6 to 10 screens, one or two integrations, existing backend — a realistic v1 timeline is 12 to 16 weeks: discovery and UX in weeks 1–3, core build in weekly sprints from week 4, hardening and device testing in the final month, store submission in parallel with release preparation. Anything quoted dramatically under that range is borrowing from the post-launch period, with interest.",
          "The v1 scope discipline matters more than the calendar. Every feature that does not serve the core loop of the app is a v2 candidate. Apps that ship narrow and iterate on real usage data beat apps that ship broad and stall.",
        ],
      },
      {
        heading: "The cost nobody budgets: after launch",
        paragraphs: [
          "Launch is a milestone, not a finish line. OS releases arrive yearly, devices fragment constantly, and every backend change ripples into the app. A sustainable product budgets 15 to 25 percent of the original build cost per year for maintenance, plus a data-driven roadmap for features.",
          "We give every client a maintenance plan alongside the v1 estimate — not because it pads the invoice, but because pretending this cost does not exist is how apps end up abandoned two years later.",
        ],
      },
    ],
  },

  "core-web-vitals-business-impact": {
    sections: [
      {
        heading: "Core Web Vitals are a revenue metric wearing a technical costume",
        paragraphs: [
          "Core Web Vitals — Google's trio of loading (LCP), interactivity (INP), and visual stability (CLS) — are usually discussed as developer chores. That framing misses the point. These metrics measure the exact moments a visitor decides whether your business is competent: does the page appear fast, does it respond when touched, does it stay still long enough to read.",
          "The research is consistent across industries: as load time stretches from one to three seconds, bounce probability jumps sharply; every additional second sheds conversion. Slow pages do not just rank lower — they sell less.",
        ],
      },
      {
        heading: "The three vitals, translated into business language",
        bullets: [
          "LCP (Largest Contentful Paint) — 'how fast does the main thing appear?' Target: under 2.5 seconds on a mid-range phone on 4G, not on your office Wi-Fi.",
          "INP (Interaction to Next Paint) — 'does the page respond instantly when I tap?' Target: under 200 milliseconds. Menus, accordions, and add-to-cart buttons are the usual offenders.",
          "CLS (Cumulative Layout Shift) — 'does the page stay still while I read?' Target: under 0.1. The ad slot that shoves the text down mid-read is CLS at work.",
        ],
        paragraphs: [
          "None of these targets are opinions. They are field-data thresholds, measured on real devices, and they map directly to the behaviours that decide conversions: waiting, tapping, and reading.",
        ],
      },
      {
        heading: "Where enterprise sites actually lose their speed",
        paragraphs: [
          "Performance audits rarely surface exotic problems. The same handful of causes explain most slow corporate sites: hero images shipped at 4K for a 400-pixel slot, three analytics stacks and two tag managers loaded before the first byte, front-end frameworks dragging hundreds of kilobytes of JavaScript to render mostly static text, fonts that block rendering, and third-party chat widgets that hijack the main thread.",
          "The fix pattern is equally consistent — measure with field data first (Chrome UX Report, Search Console), fix the top offender completely, re-measure, and repeat. Teams that chase every recommendation at once lose focus; teams that fix by impact ship measurable gains in weeks.",
        ],
      },
      {
        heading: "Making speed permanent",
        paragraphs: [
          "One optimisation sprint buys a fast site for one quarter. The sites that stay fast treat performance as an engineering constraint, not a campaign: performance budgets enforced in CI, every new dependency justified, Lighthouse runs on key pages in every release, and real-user monitoring watching field data after each deploy.",
          "We build every client platform this way — with a Core Web Vitals budget agreed before the first commit, because a site that regresses each release is quietly refunding its own marketing spend.",
        ],
      },
    ],
  },

  "seo-first-web-architecture": {
    sections: [
      {
        heading: "SEO is an architecture decision made long before content",
        paragraphs: [
          "Most companies treat search visibility as a content exercise: write blogs, sprinkle keywords, build links. All of that matters — but it sits on top of an architecture that either lets search engines understand the site or quietly sabotages them. A crawler that cannot render your pages, differentiate duplicates, or crawl your catalogue efficiently caps your ranking no matter how good the writing is.",
          "SEO-first architecture means the technical foundation is designed for discovery from the first commit: server-side rendering, clean URL design, structured data, and crawl hygiene are engineering deliverables, not afterthoughts bolted on in month six.",
        ],
      },
      {
        heading: "The five foundations that decide whether you rank",
        bullets: [
          "Rendering — content in the initial HTML (server-side or static), not locked behind client-side JavaScript that crawlers may render late or not at all.",
          "URL and metadata discipline — one canonical URL per piece of content, descriptive slugs, unique titles and descriptions generated systematically, never duplicated.",
          "Structured data — Organization, Article, Product, Service, FAQ schema in JSON-LD so results earn rich presentations and machines understand your entities.",
          "Crawl efficiency — a current sitemap, sensible robots rules, no orphaned pages, and internal links that let authority flow to the pages that matter.",
          "Performance and stability — Core Web Vitals in field data, because speed and stability are confirmed ranking signals and user-behaviour multipliers.",
        ],
      },
      {
        heading: "The migration trap",
        paragraphs: [
          "The most expensive SEO failures we see are migrations: a redesign ships on new URLs without redirects, the sitemap goes stale, metadata gets lost in the CMS handover — and years of accumulated ranking evaporate in a month. A safe migration is a project of its own: a URL-by-URL redirect map, staged environment comparisons, structured data validation, and post-launch monitoring of Search Console coverage and impressions for at least eight weeks.",
        ],
      },
      {
        heading: "What good looks like in practice",
        paragraphs: [
          "We ship every web platform with the SEO layer as a defined workstream: rendering strategy chosen for content type, metadata generated from a single source of truth, JSON-LD emitted alongside content, sitemaps that update automatically, and Search Console wired in from launch day. Editors get a preview of titles and descriptions; developers get budgets and checks in CI.",
          "The result is not magic rankings — nobody honest can promise that. It is a site where every piece of content has its best possible chance to be found, understood, and presented by search engines, and where growth in content converts into growth in visibility instead of dying in a rendering quirk.",
        ],
      },
    ],
  },

  "game-development-pipeline-guide": {
    sections: [
      {
        heading: "Great games are built by pipelines, not inspiration",
        paragraphs: [
          "Studios that ship consistently and studios that burn out differ less in talent than in pipeline. A game is the most cross-disciplinary software product there is — art, design, engineering, audio, and narrative evolving together under one frame budget — and without a deliberate pipeline, those disciplines collide weekly instead of compounding monthly.",
          "A production-grade pipeline defines how an idea becomes a scene, how art enters the engine, how gameplay is tuned, and how every build is tested. The studios that get this right make shipping feel boring — in the best possible way.",
        ],
      },
      {
        heading: "The five stages of a disciplined pipeline",
        bullets: [
          "Prototyping — the core loop is proven playable with grey-box art in days, not months. If the mechanic is not fun with placeholder cubes, no amount of polish will save it.",
          "Vertical slice — one small portion of the game built to final quality: real art, real audio, real UI. This is the moment scope, cost, and quality become measurable facts.",
          "Production — content and systems built in parallel tracks with clear handoff formats: asset naming conventions, scene structure rules, and data-driven tuning that designers own without engineering tickets.",
          "Alpha and beta — content-complete, then feature-complete, with playtesting cycles that produce telemetry and notes, not opinions. Bugs are triaged by impact, not by who reported loudest.",
          "Release engineering — builds automated per platform, certification checklists rehearsed, store assets prepared early, and day-one patch infrastructure tested before launch week.",
        ],
      },
      {
        heading: "Where game projects actually die",
        paragraphs: [
          "Post-mortems repeat the same three causes. Scope grows silently — 'just one more mechanic' multiplies across systems that all assume each other. Integration debt piles up — art exported to the wrong scale, audio hooked to the wrong events, physics tuned against placeholder geometry that no longer exists. And testing happens late — a build nobody can play for months hides problems that surface when they are most expensive to fix.",
          "The countermeasures are pipeline rules, not heroics: playable builds every week, asset validation automated at import, and a tuning layer designers can iterate in minutes.",
        ],
      },
      {
        heading: "Multiplatform is a pipeline decision too",
        paragraphs: [
          "Supporting PC, console, and mobile is less a technical port and more an input, performance, and economy redesign — touch versus controller versus keyboard, frame budgets from 30 to 144, and screen sizes from 6 to 27 inches. Studios that plan multiplatform from the vertical slice — abstracting input, scaling UI, and budgeting detail levels per tier — port in weeks. Studios that bolt it on later rebuild half the game.",
          "We help teams build the pipeline first: the automation, validation, and data-driven tuning that make both the first ship and every platform after it routine.",
        ],
      },
    ],
  },

  "multiplatform-game-release-checklist": {
    sections: [
      {
        heading: "A launch is a hundred small failures looking for a checklist",
        paragraphs: [
          "Game launches rarely fail on gameplay. They fail on logistics: a certification rejection for a save-handling edge case, store assets in the wrong resolution, a day-one patch that was never rehearsed, achievements that cannot unlock because a trigger was renamed. Every one of these is cheap to prevent and painful to discover in launch week.",
          "After supporting multi-platform releases, we treat launch as an engineering project with its own timeline, running in parallel with content production for at least the final quarter.",
        ],
      },
      {
        heading: "The platform layer: certification and compliance",
        bullets: [
          "Certification requirements per platform gathered on day one — TRC/XR/lotcheck items are known before the code is written, not discovered in submission.",
          "Save data handling, user accounts, and privacy flows designed against the strictest target platform, then relaxed for the rest.",
          "Achievements and trophies mapped to tracked gameplay events with automated tests that actually unlock each one.",
          "Age ratings and regional compliance (content, monetisation, data) reviewed before content lock, because retro-fitting ratings is a re-submission.",
        ],
        paragraphs: [
          "Certification failures cost weeks, and weeks at launch are not recoverable. Studios that rehearse submission with a checklist pass in one attempt; studios that improvise ship 'when the platform allows'.",
        ],
      },
      {
        heading: "The build and release layer",
        paragraphs: [
          "Every target platform needs a build pipeline that produces a submission-ready package from one command: engine settings per platform, asset packaging per tier, symbol archives for crash triage, and versioning that can bisect a regression across builds. Store listings, screenshots, trailers, and metadata are versioned assets with owners and deadlines — the stores reject more launches for bad metadata than for bad frames.",
          "The day-one patch path deserves its own rehearsal: a post-certification fix built, packaged, submitted, and verified end-to-end before launch, so launch week is execution rather than improvisation.",
        ],
      },
      {
        heading: "The live layer: what happens after the store says yes",
        bullets: [
          "Crash and telemetry dashboards live from launch hour, with severity-based response rules and on-call ownership.",
          "Server capacity modelled for launch spike, with queueing or scaling rehearsed under synthetic load.",
          "Player-facing status channels prepared — known-issues pages and update notes are support deflection, not PR.",
          "A content plan for the first 90 days, because an engaged player base expects the game to keep moving after week one.",
        ],
        paragraphs: [
          "None of this is glamorous, and all of it is why some launches feel calm. The game earns its reviews in development; the launch earns them in logistics. Studios that treat the release checklist as seriously as the design document are the ones players never see stumble.",
        ],
      },
    ],
  },
};
