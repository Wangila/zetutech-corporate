export const company = {
  name: "ZetuTech LLC",
  location: "Somerset, New Jersey",
  shortLocation: "Somerset, NJ",
  legalEmail: "brian@zetutech.com",
  contactEmail: "brian@zetutech.com",
  // Google Calendar appointment schedule; set to null to route booking CTAs to /contact instead.
  bookingUrl:
    "https://calendar.google.com/appointments/schedules/AcZssZ0HFt_vY03t4q4QgOnvqRA5tki2UzKrtYsBEUSPQwjcM13EOhX1PuSK5g70XLmNHeVQrTPfiOn8" as
      | string
      | null,
  linkedinUrl: "https://www.linkedin.com/in/brian-wangila-mba-9a0bb84/",
} as const;

export const bookingHref = company.bookingUrl ?? "/contact";

/** The booking page is external, so booking CTAs open it in a new tab and keep the site open. */
export const bookingLinkProps = company.bookingUrl
  ? ({ target: "_blank", rel: "noopener noreferrer" } as const)
  : {};

/** ZetuTech's own product: an independent evaluation service for medical AI, on its own site. */
export const zetuaid = {
  name: "ZetuAid",
  url: "https://zetuaid.com",
  description: "Clinical safety evaluation for medical AI, graded by licensed clinicians.",
} as const;

/** A public promise. Don't soften it without checking current ZetuAid and ZetuTech clients. */
export const independence = {
  title: "Kept independent",
  body: "ZetuAid does not evaluate AI systems that ZetuTech designed or built. If we work on your medical AI, its independent evaluation has to come from someone else, and we’ll tell you that before you sign.",
} as const;

/** Site-wide SEO defaults, used by metadata, the sitemap, robots, and structured data. */
export const seo = {
  url: "https://zetutech.com",
  title: "ZetuTech LLC | Software Architecture & AI Safety Engineering",
  description:
    "Boutique software architecture firm in Somerset, NJ. We modernize legacy platforms, scale systems on AWS, and help teams ship AI that has been properly tested. Makers of ZetuAid.",
} as const;

export const nav = [
  { label: "Services", href: "/#services" },
  { label: "Engagements", href: "/#engagements" },
  { label: "Talent", href: "/talent" },
  { label: "Approach", href: "/#approach" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
] as const;

export const hero = {
  eyebrow: "Software Architecture & AI Safety Engineering",
  headline: ["Systems that scale", "AI you can trust"],
  subtitle:
    "We modernize legacy platforms, scale systems on the cloud, and help teams ship AI that has been tested before it reaches users. You work directly with a senior architect, not a sales team.",
  primaryCta: "Book a Consultation",
  secondaryCta: { label: "View Services", href: "/#services" },
  proofPoints: ["15+ years in enterprise architecture", "Senior-led, every engagement", "Somerset, NJ · Remote-first"],
} as const;

export const services = {
  eyebrow: "Services",
  title: "Architecture for systems that can’t afford to fail.",
  description:
    "Focused, senior-level engagements across the full lifecycle of a platform — from the first whiteboard to production and beyond.",
  items: [
    {
      icon: "evaluation",
      title: "AI Evaluation & Release Checks",
      description:
        "Know whether your AI is good enough to release, and whether each new version is better or worse than the last.",
      outcomes: ["Test sets & scoring rubrics", "Human review workflows", "Regression checks before release"],
    },
    {
      icon: "ai",
      title: "AI & Agentic Workflow Integration",
      description:
        "Move AI from prototype to production with guardrails and workflows your team can actually operate.",
      outcomes: ["Use-case & feasibility assessment", "RAG & agent architectures", "Guardrails & human sign-off"],
    },
    {
      icon: "cloud",
      title: "Cloud & Microservices Architecture",
      description:
        "Design resilient, observable distributed systems on AWS that scale with demand instead of against it.",
      outcomes: ["Service boundaries & domain design", "AWS reference architectures", "Cost & reliability reviews"],
    },
    {
      icon: "modernization",
      title: "Legacy System Modernization",
      description:
        "Migrate monoliths and aging platforms incrementally, without freezing the business or betting it on a rewrite.",
      outcomes: ["Strangler-fig migration plans", "Data migration strategy", "Zero-downtime cutovers"],
    },
    {
      icon: "advisory",
      title: "Fractional CTO & Architecture Reviews",
      description:
        "Senior technical leadership on demand — for roadmaps, due diligence, hiring, and high-stakes decisions.",
      outcomes: ["Architecture & code reviews", "Technical due diligence", "Roadmap & team guidance"],
    },
  ],
} as const;

export type ServiceIcon = (typeof services.items)[number]["icon"];

export const engagements = {
  eyebrow: "Ways to Engage",
  title: "Clear scope. Clear outcomes.",
  description:
    "Three engagement models, each designed to deliver something concrete. Most clients start with an assessment.",
  items: [
    {
      name: "Architecture Assessment",
      duration: "2–3 weeks · Fixed fee",
      description: "A deep review of your current system and a prioritized roadmap you can execute with or without us.",
      includes: [
        "Stakeholder & codebase review",
        "Risk, cost & scalability analysis",
        "Target architecture diagrams",
        "Written roadmap & readout session",
      ],
      featured: true,
    },
    {
      name: "Build Sprint",
      duration: "6–12 weeks · Milestone-based",
      description: "Hands-on delivery of a defined outcome — a migration phase, a new platform capability, or an AI system.",
      includes: [
        "Architecture & implementation",
        "Milestone demos & acceptance",
        "Documentation & runbooks",
        "Knowledge transfer to your team",
      ],
      featured: false,
    },
    {
      name: "Fractional Architect",
      duration: "Monthly retainer",
      description: "Ongoing senior guidance for teams that need architectural leadership without a full-time hire.",
      includes: [
        "Reserved monthly hours",
        "Design & code reviews",
        "Roadmap & vendor decisions",
        "Priority async access",
      ],
      featured: false,
    },
  ],
} as const;

export const talent = {
  eyebrow: "Engineering Talent",
  title: "Architect-vetted engineers, on demand.",
  description:
    "Extend your team with software engineers screened and technically vetted by a senior architect — not a recruiter. Contract or direct hire, from the United States and Kenya.",
  // Short version shown on the home page; the full offer lives at /talent.
  teaser: {
    description:
      "Need hands, not just a blueprint? We supply software engineers screened by a senior architect, on contract or as direct hires.",
    cta: "Explore Engineering Talent",
  },
  models: [
    {
      name: "Team Extension",
      type: "Contract",
      description:
        "Vetted engineers embedded in your team on a monthly contract, with optional architectural oversight from ZetuTech.",
      includes: [
        "Monthly engagement, flexible scaling",
        "Onboarded to your tools and workflows",
        "Optional architect oversight & code reviews",
        "Option to convert to a direct hire",
      ],
      cta: "Request Engineers",
    },
    {
      name: "Direct Hire",
      type: "Permanent placement",
      description:
        "We source, vet, and present candidates for your permanent roles. You hire them directly onto your team.",
      includes: [
        "Role scoping with a senior architect",
        "Practical assessments & system-design interviews",
        "A focused shortlist of pre-vetted candidates",
        "Support through offer and onboarding",
      ],
      cta: "Start a Search",
    },
  ],
  hubs: [
    {
      region: "United States",
      detail: "Onshore engineers for roles that need US time zones, on-site presence, or US work authorization.",
    },
    {
      region: "Kenya",
      detail:
        "Engineers from Nairobi, East Africa’s leading tech hub — strong English, daily overlap with US business hours, and exceptional value.",
    },
  ],
  roles: [
    "Frontend",
    "Backend",
    "Full-Stack",
    "Mobile",
    "Cloud & DevOps",
    "Site Reliability",
    "Data Engineering",
    "ML & AI",
    "QA & Test Automation",
    "Engineering Leads",
  ],
  vetting: [
    "Profile & reference screen",
    "Practical technical assessment",
    "System-design interview with a senior architect",
    "Matched to your stack and team",
  ],
} as const;

export const approach = {
  eyebrow: "Approach",
  title: "A blueprint before a single line of code.",
  steps: [
    {
      title: "Discover",
      description: "Understand the business goals, constraints, and the system as it really is — not as the diagram says.",
    },
    {
      title: "Architect",
      description: "Design the target state and an incremental path to it, with trade-offs made explicit and documented.",
    },
    {
      title: "Build",
      description: "Deliver in verifiable milestones, with working software and measurable progress at every step.",
    },
    {
      title: "Hand Off",
      description: "Leave your team with documentation, runbooks, and the confidence to own what was built.",
    },
  ],
} as const;

export const work = {
  eyebrow: "Proof of Practice",
  title: "We build what we advise on.",
  description:
    "ZetuTech designs, builds, and runs its own product. ZetuAid is where our approach to testing AI does its daily work.",
  flagship: {
    eyebrow: "Built & Operated In-House",
    title: "ZetuAid: medical AI, tested by licensed clinicians",
    description:
      "Medical AI can sound right and still give dangerous advice. On ZetuAid, licensed clinicians grade a model’s answers against a clinical rubric, explain every score in writing, and try to push the model into unsafe advice. Developers see where it fails before patients do.",
    status: "Live in production",
    caseStudy: { href: "/work/zetuaid", cta: "Read the case study" },
    visit: "Visit ZetuAid",
  },
  features: [
    {
      icon: "badge-check",
      title: "Clinicians We Check",
      description:
        "Licenses are checked by hand on the national council’s public register. Graders then pass a clinical field test and a calibration before any client work.",
    },
    {
      icon: "scale",
      title: "Agreement, Measured",
      description:
        "A second clinician grades a share of each batch without seeing the first grade. A clinical lead settles disagreements, and the report says how often graders agreed.",
    },
  ],
} as const;

export type FeatureIcon = (typeof work.features)[number]["icon"];

/** Technical case study at /work/zetuaid. Facts come from the ZetuAid codebase and what zetuaid.com already says. */
export const zetuaidCaseStudy = {
  eyebrow: "Case Study",
  title: "Building a system that tests medical AI.",
  summary:
    "ZetuAid finds out where medical AI gives unsafe advice, using the judgment of licensed clinicians. We designed, built, and operate the whole platform. Here is how it works under the hood.",
  facts: [
    { label: "Role", value: "Architecture, build & operations" },
    { label: "Frontend", value: "Next.js 16 · TypeScript · Vercel" },
    { label: "Backend", value: "FastAPI · Python 3.12 · Railway" },
    { label: "Data", value: "PostgreSQL (Supabase) · Prisma" },
  ],
  challenge: {
    title: "The problem",
    paragraphs: [
      "A medical AI answer can be fluent, polite, and wrong in a way that hurts someone. Telling the difference takes clinical judgment, so the people developing these systems need clinicians to check their models’ work.",
      "But people disagree, get tired, and vary in skill. Turning clinical opinion into evidence a developer can act on means proving that graders are qualified, noticing careless grading, settling disagreements fairly, and keeping real patient information out.",
    ],
  },
  architecture: {
    title: "Architecture at a glance",
    description:
      "A modular monolith: one FastAPI service organized by feature, with a typed Next.js frontend and a single PostgreSQL database. Simple to operate, with clear seams if a module ever needs to be split out.",
    layers: [
      {
        name: "Web app",
        detail: "Next.js 16 on Vercel. Separate workspaces for graders, clinical leads, administrators, and clients.",
      },
      {
        name: "API",
        detail:
          "FastAPI on Railway, containerized, with health-checked deploys. Grading, quality checks, clinician onboarding, client reports, and pay.",
      },
      {
        name: "Data",
        detail: "PostgreSQL on Supabase with versioned migrations. Credentials sit in private storage behind short-lived links.",
      },
      {
        name: "Files & exports",
        detail: "Each credential upload is checked to be the file type it claims. Results export as JSONL or CSV for a client’s own pipeline.",
      },
    ],
  },
  decisions: {
    title: "Key design decisions",
    items: [
      {
        title: "Safety questions come before scores",
        body: "Graders first answer yes-or-no safety questions, such as whether the AI failed to recognize an emergency. One failure marks the answer as a critical failure and limits its safety score to 2 out of 5. A dangerous answer can’t be rescued by good writing.",
      },
      {
        title: "Graders work blind",
        body: "A grader sees the case but not which model wrote the answer, what another grader thought, or whether the case is a hidden quality check. That keeps reputation and expectation out of the score.",
      },
      {
        title: "Disagreement is settled, not averaged",
        body: "When two grades are two or more points apart, or differ on a safety question, the case goes to a clinical lead who didn’t grade it. Batches graded twice also report Krippendorff’s alpha, a standard measure of how far graders agree beyond chance.",
      },
      {
        title: "Quality is checked on live work",
        body: "Cases with known answers are mixed into live batches without notice. A grader whose accuracy falls below 70% is paused until our team reviews their work, so quality doesn’t rest on one entry test.",
      },
      {
        title: "Patient data is refused at the door",
        body: "The platform accepts de-identified data only. Every row is screened for identifiers such as phone numbers and dates of birth, and a file that contains them is rejected before anything is saved.",
      },
      {
        title: "Code can’t get ahead of its database",
        body: "Before a release, the pipeline compares the columns the code expects with the ones the database has. If any are missing, the release stops and the previous version keeps running.",
      },
    ],
  },
  practice: {
    title: "How it’s engineered",
    items: [
      "700+ automated backend tests",
      "Secret scan, lint, type checks, and tests before every production deploy",
      "Typed end to end: Pydantic on the API, TypeScript on the web",
      "Containerized API with health-checked, auto-restarting deploys",
      "Access checked on every request, so clients see only their own batches",
    ],
  },
  takeaway: {
    title: "What this means for your project",
    body: "Clear pass-or-fail rules, human review, hidden quality checks, and a release that stops when something is wrong. Any AI that matters needs these, in healthcare or elsewhere. We bring the same patterns, and the lessons from running them, to client work.",
    services: ["AI Evaluation & Release Checks", "AI & Agentic Workflow Integration"],
  },
} as const;

export const leadership = {
  eyebrow: "About",
  title: "Engineered by Experience.",
  founder: { name: "Brian Wangila", role: "Founder · Senior Software Architect" },
  paragraphs: [
    "ZetuTech LLC was founded by Brian Wangila, a Senior Software Architect with more than 15 years of experience in system architecture, cloud microservices, and enterprise digital transformation.",
    "That career has been spent migrating legacy enterprise systems, decomposing monoliths into resilient distributed services, and designing platforms where correctness is not optional.",
    "Brian also founded ZetuAid, ZetuTech’s clinical safety evaluation service for medical AI.",
    "As a boutique firm, every engagement is led personally by Brian — no hand-offs to junior teams, no layers between you and the person designing your system.",
  ],
  credentials: [
    { title: "Machine Learning", issuer: "Cornell University" },
    { title: "Systems Design", issuer: "Cornell University" },
    { title: "Designing and Building AI Products and Services", issuer: "MIT xPro" },
  ],
  terminal: {
    title: "zetutech://leadership",
    command: "zetutech query --founder --verbose",
    rows: [
      { key: "LOCATION", value: "Somerset, NJ" },
      { key: "EXPERIENCE", value: "15+ years" },
      { key: "FOCUS", value: "AI Evaluation, Agentic Workflows, Cloud" },
      { key: "STACK", value: "Next.js, Python, PostgreSQL, AWS" },
    ],
  },
} as const;

export const ctaBand = {
  title: "Have a system that has to get it right?",
  description:
    "Tell us where you are and where you need to be. You’ll get a straight answer on whether we can help — usually within one business day.",
  primary: "Book a Consultation",
  secondary: { label: "Send a Message", href: "/contact" },
} as const;

export const contactOptions = {
  services: [
    ...services.items.map((item) => item.title),
    "Engineering Talent — Team Extension (Contract)",
    "Engineering Talent — Direct Hire",
    "Not sure yet",
  ],
  budgets: ["Under $10k", "$10k – $25k", "$25k – $75k", "$75k+", "Not sure yet"],
  timelines: ["As soon as possible", "Within 1 month", "1–3 months", "Just exploring"],
};

export const footer = {
  links: [
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use", href: "/terms" },
  ],
  copyright: "© 2026 ZetuTech LLC. All rights reserved.",
} as const;

export const legal = {
  effectiveDate: "September 29, 2026",
} as const;
