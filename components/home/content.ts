/* All the words on the homepage. */

/** Opened by the resume ticket. The file must be shared with "Anyone with the link". */
export const resumeUrl = "https://drive.google.com/file/d/182_jy-m9iSaslAFBeiTfIfCwNh4aBhee/view?usp=sharing";

export const email = "shyamak11.danavale@gmail.com";
export const github = "https://github.com/ShyamakD";
export const linkedin = "https://www.linkedin.com/in/shyamakd/";

/** A bullet, with an optional bold lead-in. */
export type Point = string | [label: string, text: string];

export const about =
  "I’m an AI and backend engineer on the founding team at Centh AI, where I build long-horizon agents and the platform behind them for healthcare workforce operations. Before this, I founded Saathi Elderwatch, an eldercare startup in India, and was the sole backend engineer on Zibe at Zino Technologies. I’m finishing my MS in Computer Science at NYU (May 2027), and I like problems where I can sit with the people who have them, then build the thing end to end.";

export type Job = {
  year: string;
  company: string;
  role: string;
  period: string;
  /** What the role covers, shown above the numbers. */
  lead?: string;
  summary?: string;
  /** Headline numbers, taken from the points below. */
  stats: [value: string, label: string][];
  points: Point[];
};

export const jobs: Job[] = [
  {
    year: "2026",
    company: "Centh AI",
    role: "AI Engineering Intern, founding team",
    period: "Sep 2026 to present · New York",
    lead: "I head the onboarding, compliance and credentialing side of the business.",
    summary: "I joined as the third engineer and now work across product, platform and client delivery.",
    stats: [
      ["~50% → 98%", "document classification accuracy"],
      ["32 → 5 days", "onboarding for our largest client"],
      ["97.4% faster", "responses after my agentic rebuild"],
    ],
    points: [
      ["Core platform", "designed the multi-tenant schema, with versioned evidence records and append-only audit events. I’m moving legacy workflows onto it."],
      ["Compliance automation", "raised document classification accuracy from about 50% to 98%, so 93.5% of compliance requirements are now approved automatically."],
      ["Client impact", "cut our largest client’s onboarding time from 32 days to 5."],
      ["Agentic rebuild", "took over an unstable rules-based engagement product and rebuilt it as an agentic system, with 97.4% faster responses and 24.9% better factual correctness."],
      ["Evals", "built the tooling that measures it, using verified datasets, output diffing and LLM-as-judge. It scored 84.2% on tone and intent match."],
      ["Integrations", "replaced cron polling with webhooks, cutting third-party API calls by 97.7% and update latency from hours to seconds. Building ATS, VMS and engagement integrations that customers can connect themselves."],
      ["Database", "shrank it from 125 GB to 59 GB."],
      ["Sales", "shipped an AI recruiter in two days for a demo that turned two leads into paying customers."],
    ],
  },
  {
    year: "2026",
    company: "NYU Tandon K-12 STEM Education Center",
    role: "Course Assistant, ieSoSC Smart Cities Program",
    period: "Jun to Aug 2026 · Brooklyn",
    stats: [
      ["ESP32 to pitch", "five-week curriculum I designed"],
      ["4 teams", "guided to working prototypes"],
      ["3 of 4", "teams pursuing their ideas as startups"],
    ],
    points: [
      "Designed the curriculum and slides for a five-week program covering IoT hardware (ESP32, Arduino, Edge Impulse) and entrepreneurship.",
      "Guided four high school teams from user research to working prototypes and final pitches. Projects included a fire hydrant tamper sensor and a gas exposure badge for firefighters. Three teams are pursuing their ideas as startups.",
      "Built the program’s equipment inventory site in Next.js, TypeScript and Supabase.",
      "Wrote a proposal for a launchpad track that takes students past the demo to a shipped venture.",
    ],
  },
  {
    year: "2025",
    company: "Zino Technologies",
    role: "Software Engineering Intern",
    period: "Jan to Jul 2025 · Bangalore",
    stats: [
      ["5 min → 35 sec", "to generate an app"],
      ["0 → 1", "backend for Zibe, built as its only backend engineer"],
      ["10 enterprise clients", "won with help from the decision engine"],
    ],
    points: [
      "Sole backend engineer on Zibe: authentication, deployment orchestration and the app generation queue in Go and PostgreSQL.",
      "Cut app generation from 5 minutes to 35 seconds by redesigning the prompt pipeline with parallel inference and Gemini API streaming.",
      "Worked with the CTO on schemas and API contracts. A B2B decision engine built on the same backend helped win 10 enterprise clients, including major financial institutions.",
    ],
  },
  {
    year: "2023",
    company: "Saathi Elderwatch",
    role: "Founder",
    period: "Sep 2023 to Jan 2025 · Ahmedabad",
    stats: [
      ["25+ people", "in the team I led"],
      ["Pre-seed", "funding raised"],
      ["50+ leads", "qualified, through digital marketing"],
    ],
    points: [
      "Started an in-home eldercare service matching trained caretakers with families.",
      "Raised pre-seed funding and led a 25+ person cross-functional team.",
      "Ran caregiver sourcing, vetting and retention.",
      "Secured an exclusive training partnership with HSCT (USA) and a workforce partnership with Portea.",
      "Generated 50+ qualified leads through digital marketing.",
    ],
  },
];

export type Project = {
  name: string;
  /** One line for the poster. */
  short: string;
  stack: string;
  note?: string;
  link?: { label: string; href: string };
  description: string;
  points?: Point[];
};

export const projects: Project[] = [
  {
    name: "CertiSniff",
    short: "Early warning for phishing domains",
    stack: "PySpark, Dataproc, Gemini, React",
    note: "Team of three",
    link: { label: "GitHub", href: "https://github.com/CertiSniff/CertiSniff" },
    description:
      "Early warning for phishing domains. Every public TLS certificate shows up in Certificate Transparency logs, so a fake brand domain can be spotted as soon as it gets one.",
    points: [
      ["Scale", "372M log entries and 546M hostname observations over 17 days, matched against a watchlist of more than 370 brands."],
      ["Idea", "Spark does the bulk work, and the model only sees the shortlist."],
      ["Agent", "it reviews suspicious campaigns and asks Spark for more evidence before giving a verdict. Across 100 live campaigns, it marked 5 as likely coordinated and 95 as weak evidence."],
      ["My part", "the live detector, the Gemini investigation agent, the analyst dashboard and its cloud deployment. Teammates led data engineering and batch domain search."],
    ],
  },
  {
    name: "CollateralOS",
    short: "Asset-backed lending on-chain",
    stack: "Solidity, Hardhat, React, wagmi",
    note: "Team of two",
    link: { label: "GitHub", href: "https://github.com/ShyamakD/CollateralOS" },
    description:
      "Asset-backed lending on-chain, demonstrated with an NVIDIA H100 cluster. A borrower pledges the asset as an NFT, many lenders fund the loan, and each receives tradable ERC-20 shares.",
    points: [
      ["Servicing", "each revenue payment is split automatically into interest, principal, reserve and borrower."],
      ["Risk", "an oracle tracks depreciating collateral value. A breached loan can cure, or default into a public Dutch auction."],
      ["Quality", "138 tests, about 96% line coverage on core contracts, and no high or critical Slither findings."],
      ["Cost", "a full 12-period loan is estimated at $0.94 on Base against $81.91 on Ethereum mainnet."],
      ["My part", "the lending architecture, registry, oracle, loan lifecycle, shares, waterfall, secondary market and frontend. My teammate built the auction recovery and CI."],
    ],
  },
  {
    name: "SchemaToMCP",
    short: "Safe, typed MCP servers from a PostgreSQL schema",
    stack: "Java 21, JavaFX, PostgreSQL",
    note: "Solo",
    link: { label: "GitHub", href: "https://github.com/ShyamakD/SchemaToMCP" },
    description:
      "Handing an agent a “run any SQL” tool is unsafe and wasteful. SchemaToMCP reads a PostgreSQL schema and generates a standalone MCP server with narrow, typed, read-only tools.",
    points: [
      ["Safe by default", "queries are parameterized and checked against the real database, and sensitive-looking columns in new tables stay hidden."],
      ["Verified", "generated code is compiled before it is published."],
      ["Stays current", "detects schema drift and regenerates the server."],
      ["Two interfaces", "a desktop app for visual control and a CLI for scripts. AI-written tool descriptions are optional and never see row data."],
    ],
  },
  {
    name: "Monastic",
    short: "A planner for deep work",
    stack: "Next.js, TypeScript, Go, PostgreSQL",
    link: { label: "Live", href: "https://monasticlog.vercel.app" },
    description:
      "A planner for deep work, inspired by Cal Newport. Block focus sessions on a calendar, then see where the time went through a 28-day heatmap, weekly output chart, streaks, peak hours and goals. Along the way I fixed a Safari OAuth redirect loop, cross-domain cookie scoping and time zone bugs in production.",
  },
  {
    name: "Nomd",
    short: "Photo-first food logging",
    stack: "Go, Echo, Next.js, PostgreSQL, Gemini",
    description:
      "Photo-first food logging that handles customized meals. Food lookup checks a cache first and falls back to Gemini, with per-user variants and perceptual hashing to catch duplicate photos.",
  },
  {
    name: "Microservice refactoring with search",
    short: "Which services should be merged?",
    stack: "Python, DEAP, NSGA-II",
    note: "Research project",
    description:
      "Which services should be merged? I framed it as a three-way trade-off between coupling, team fragmentation and size imbalance. NSGA-II beat random search by 3.3x to 5.7x in hypervolume over 30 runs (A12 = 1.0, p < 1e-10).",
  },
];

/** Small note under the project posters. */
export const alsoBuilding = {
  name: "elsewhere",
  text: "an iOS app that nudges you to go offline, saves a photo of each activity, and reveals your week as layers of color in a sky you can share at month’s end.",
};

export const principles = [
  {
    marathi: "ग्राहक आधी. बाकी सगळे नंतर.",
    title: "Customer first.",
    text: "I sit with clients, find the real bottleneck and ship against it.",
  },
  {
    marathi: "आधी आराखडा, मगच कोड.",
    title: "Spec before code.",
    text: "I write the contracts and architecture, direct coding agents to implement, then review.",
  },
  {
    marathi: "मोजल्याशिवाय बढाई मारू नये.",
    title: "Measure it.",
    text: "An agent isn’t better until an eval says so.",
  },
  {
    marathi: "काम अर्धवट सोडले जाणार नाही.",
    title: "Own the whole thing.",
    text: "Schema, service, integration, demo and follow-up.",
  },
];

export const skills: [string, string][] = [
  ["Languages", "Go, TypeScript, JavaScript, Python, Java, SQL, C++, HTML, CSS"],
  ["AI", "Long-Horizon Agents, Agentic Workflows, Agent Memory, Human-in-the-Loop Systems, LLM Evaluation, LLM-as-Judge, Structured Extraction, Prompt Engineering, Claude, Gemini, OpenAI, Vercel AI SDK"],
  ["Backend and Systems", "REST APIs, Webhooks, Event-Driven Architecture, Microservices, Background Jobs, Idempotency, OAuth 2.0, Audit Logging"],
  ["Data", "PostgreSQL, MongoDB, Redis, Schema Design, Multi-Tenancy, Row-Level Security, Event Sourcing"],
  ["Frontend", "React, Next.js, Astro, Node.js, Express, Bun, Tailwind CSS, Radix UI, Zustand"],
  ["Cloud and Tooling", "Google Cloud Run, Cloud Storage, Docker, Supabase, Vercel, GitHub Actions, Vitest, Jest, PyTest"],
  ["Data and Chain", "PySpark, Dataproc, Solidity, Hardhat"],
];

export const education: [string, string][] = [
  ["New York University", "MS Computer Science, May 2027, GPA 3.83/4.0"],
  ["Vellore Institute of Technology", "B.Tech Computer Science, June 2025, GPA 8.67/10"],
];

export const contact =
  "If you’re working on agents, healthcare operations or a problem that software hasn’t fixed properly yet, I’d like to hear about it.";
