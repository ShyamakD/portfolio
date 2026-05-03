'use client'
import { Reveal } from "@/components/reveal";
import { ScrollLink } from "@/components/scroll-link";
import { Menu } from "lucide-react";
import { useState } from "react";

const navItems = [
  { label: "/selected-work", href: "#work" },
  { label: "/experience", href: "#experience" },
  { label: "/stack", href: "#stack" },
  { label: "/Ongoing-Work", href: "#writing" },
  { label: "/contact", href: "#contact" },
];

const profileLinks = {
  resume: "https://drive.google.com/file/d/1r-3PLX_1GuXRtwiJy-LX1h9MryEsSwh3/view?usp=sharing",
  github: "https://github.com/ShyamakD",
  linkedin: "https://www.linkedin.com/in/shyamakd/",
  email: "mailto:shyamak11.danavale@gmail.com",
};

const projects = [
  {
    index: "PROJECT_01",
    label: "AI PRODUCT INFRA",
    name: "Zibe",
    description:
      "AI no-code platform generating deployable applications from natural language.",
    metric: "Reduced AI latency from 5 mins to under 35 secs",
    stack: ["Go", "PostgreSQL", "Gemini", "REST APIs"],
    highlights: [
      "Built backend architecture in Go and PostgreSQL.",
      "Integrated Gemini for prompt understanding and structured generation. Previously done using OpenAI Agents",
      "Designed modular architecture for scalable app synthesis.",
    ],
  },
  {
    index: "PROJECT_02",
    label: "FOCUS WORKSPACE",
    name: "Monastic",
    description:
      "Cal Newport's deep work inspired platform for planning blocks, tracking output, and measuring focused time over weeks.",
    metric: "Planning, streaks and metrics flows in one system",
    stack: ["Next.js", "TypeScript", "Go", "PostgreSQL"],
    highlights: [
      "Designed calendar planning and session tracking flows.",
      "Built weekly metrics and streak analytics around sustained usage.",
      "Currently working on Google calender sync and voice accessibility",
    ],
  },
  {
    index: "PROJECT_03",
    label: "SHARED FINANCE SYSTEM",
    name: "Zeroed",
    description:
      "Expense-sharing platform for group balances, settlements, and structured payment updates.",
    metric: "Reliable add, edit, and delete sync flow for shared state",
    stack: ["Next.js", "Go", "PostgreSQL"],
    highlights: [
      "Designed the relational schema for groups, users, expenses, and balances.",
      "Implemented sync logic for editing and deleting transactions cleanly.",
      "Focused on predictability over one-off patchwork state handling.",
    ],
  },
  {
    index: "PROJECT_04",
    label: "WEARABLE ML",
    name: "Barbell Exercise Classifier",
    description:
      "Sensor-based machine learning system for exercise classification and repetition counting.",
    metric: "High classification accuracy across neural and traditional models",
    stack: ["Python", "PCA", "Fourier Transform", "Neural Networks"],
    highlights: [
      "Worked with accelerometer and gyroscope data.",
      "Applied Butterworth filtering and Fourier-based feature extraction.",
      "Compared neural networks with classical ML approaches.",
    ],
  },
];

const experience = [
  {
    period: "Jan 2025 — Jul 2025",
    role: "Software Engineering Intern",
    company: "Zino Technologies",
    location: "Bengaluru, India",
    summary:
      "Worked on Zibe, an AI-powered no-code platform that lets users generate deployable applications from natural-language prompts.",
    details: [
      "Built backend systems using Go and PostgreSQL for the B2C app-generation platform.",
      "Led Gemini integration across the platform to improve prompt understanding and structured output generation.",
      "Designed a decision engine for dynamic, condition-based workflows used across B2B and B2C products.",
      "Worked on low-latency backend architecture and reduced AI response times from around 5 minutes to under 35 seconds.",
      "Built AI-assisted tooling for implementation teams to speed up internal client application development.",
    ],
  },
  {
    period: "Sep 2023 — Jan 2025",
    role: "Founder",
    company: "Saathi Care",
    location: "India",
    summary:
      "Founded and operated an in-home eldercare service focused on reliable caregiving support for elderly clients in India.",
    details: [
      "Built the service from concept to functioning operations with a multi-founder team.",
      "Managed caregiver onboarding, customer outreach, service workflows, and day-to-day operations.",
      "Secured collaborations with HSCT USA for caregiver training and Portea for staff procurement support.",
      "Handled customer relations and feedback loops in a sensitive, trust-based service domain.",
      "Grew the team across interns, caregivers, and operational contributors.",
    ],
  },
  {
    period: "Dec 2023 — Jan 2024",
    role: "Marketing & Tech Intern",
    company: "Hidoc Dr",
    location: "Remote",
    summary:
      "Worked across outreach and frontend support for a healthcare technology company.",
    details: [
      "Helped increase reach in US pharmaceutical and healthcare markets.",
      "Contacted marketing executives at pharmaceutical companies for outreach efforts.",
      "Supported the tech team with React development tasks.",
    ],
  },
  {
    period: "Apr 2023 — Jun 2023",
    role: "Financial Analyst Intern",
    company: "PredictRAM",
    location: "Remote",
    summary:
      "Worked on financial research, reporting, and market analysis during an early internship.",
    details: [
      "Analyzed financial data, performance metrics, and budget-versus-actual comparisons.",
      "Prepared financial reports, presentations, and analysis deliverables.",
      "Researched historical market data to identify trends, risks, and possible outcomes.",
      "Collaborated with teams to gather financial inputs for analysis.",
    ],
  },
];

const stackGroups = [
  {
    label: "BACKEND",
    items: ["Go", "REST APIs", "PostgreSQL", "Echo", "Mux"],
  },
  {
    label: "FRONTEND",
    items: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
  },
  {
    label: "AI / ML",
    items: [
      "Gemini API",
      "OpenAI API",
      "PCA",
      "Fourier Transform",
      "Neural Networks",
      "Random Forest",
    ],
  },
  {
    label: "TOOLS",
    items: ["Docker", "Git", "Supabase", "Vercel", "Render", "Google Cloud"],
  },
];

const notes = [
  {
    index: "PROJECT_01",
    title: "Nomd — Flexible calorie tracking with dynamic ingredient customization",
  },
];

function SectionHeader({
  label,
  title,
  description,
}: {
  label: string;
  title?: string;
  description?: string;
}) {
  return (
    <div className="grid gap-5 border-t border-border pt-4 lg:grid-cols-[220px_minmax(0,1fr)]">
      {label && (
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-secondary">
          {label}
        </p>
      )}
      <div className="space-y-3">
        <h2 className="text-2xl font-medium tracking-[-0.03em] text-foreground sm:text-3xl">
          {title}
        </h2>
        <p className="max-w-3xl text-base leading-7 text-secondary">
          {description}
        </p>
      </div>
    </div>
  );
}

function ActionButton({
  href,
  label,
  primary = false,
}: {
  href: string;
  label: string;
  primary?: boolean;
}) {
  return (
    <ScrollLink
      href={href}
      className={`inline-flex items-center justify-center border px-4 py-3 font-mono text-[11px] uppercase tracking-[0.2em] ${primary
        ? "btn-accent border-accent"
        : "card-panel border-border text-secondary hover:-translate-y-0.5 hover:border-accent hover:text-foreground"
        }`}
    >
      {label}
    </ScrollLink>
  );
}

function MetricRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-2 border-t border-border py-3 md:grid-cols-[120px_minmax(0,1fr)]">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        {label}
      </p>
      <p className="text-sm leading-6 text-secondary">{value}</p>
    </div>
  );
}


export default function Home() {
  const [toggle, setToggle] = useState(false);
  return (
    <main className="relative min-h-screen">
      <header className="sticky top-0 z-20 border-b border-border/80 bg-background/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-6 lg:px-8">
          <ScrollLink
            href="#top"
            className="font-mono text-[11px] uppercase tracking-[0.26em] text-foreground"
          >
            shyamak_danavale
          </ScrollLink>
          <div className="relative md:hidden">
            <button
              type="button"
              onClick={() => setToggle(!toggle)}
              aria-label="Toggle navigation menu"
              aria-expanded={toggle}
              className="flex items-center justify-center"
            >
              <Menu size={22} />
            </button>

            {toggle && (
              <nav aria-label="Mobile Primary" className="absolute right-0 top-8 z-50 flex w-48 flex-col gap-y-3 rounded-xl border border-border bg-background/95 p-4 shadow-lg backdrop-blur-md">
                {navItems.map((item) => (
                  <ScrollLink
                    key={item.href}
                    href={item.href}
                    onclick={() => setToggle(false)}
                    className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition hover:text-foreground"
                  >
                    {item.label}
                  </ScrollLink>
                ))}
              </nav>
            )}

          </div>
          <nav aria-label="Primary" className="hidden md:flex flex-wrap items-center gap-x-5 gap-y-2">
            {navItems.map((item) => (
              <ScrollLink
                key={item.href}
                href={item.href}
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted hover:text-foreground"
              >
                {item.label}
              </ScrollLink>
            ))}
          </nav>
        </div>
      </header>

      <div
        id="top"
        className="mx-auto flex max-w-6xl scroll-mt-24 flex-col gap-24 px-5 pb-20 pt-10 sm:px-6 lg:gap-28 lg:px-8 lg:pt-14"
      >
        <Reveal className="card-hero-shell overflow-hidden border border-border-soft backdrop-blur-sm">
          <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_280px]">
            <div className="card-hero-main border-b border-border-soft p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
              <div className="space-y-8">
                <div className="space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-secondary">
                    SHYAMAK DANAVALE
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                    NYU MS CS · BACKEND SYSTEMS · AI INFRASTRUCTURE
                  </p>
                </div>

                <div className="space-y-5">
                  <h1 className="max-w-4xl text-4xl font-medium tracking-[-0.04em] text-foreground sm:text-5xl lg:text-[3.85rem] lg:leading-[1.02]">
                    Backend engineer focused on building habit-driven, real-world applications.
                  </h1>
                  <p className="max-w-2xl text-base leading-8 text-secondary sm:text-lg">
                    I build end-to-end products using Go and Next.js, with AI integrated where it meaningfully improves the system.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">

                  <ActionButton href="#work" label="View Projects" primary />
                  <ActionButton href={profileLinks.resume} label="Resume" />
                  <ActionButton href={profileLinks.github} label="GitHub" />
                  <ActionButton href={profileLinks.linkedin} label="LinkedIn" />
                </div>
              </div>
            </div>

            <div className="card-hero-side grid grid-cols-1 divide-y divide-border-soft items-center justify-center">
              <div className="p-6 sm:p-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                  /identity
                </p>
                <p className="mt-4 text-sm leading-7 text-secondary">
                  Built and operated an in-home eldercare service early on, now pursuing my MS in Computer Science at NYU and building software systems in NYC.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <SectionHeader
            label="/about"
            description="Hi, I'm currently in my first year of MS in Computer Science at NYU, after completing my bachelor's from VIT Vellore in 2025. Before this, I started and ran an in-home eldercare service, where I handled everything from getting the first few customers to managing a small team of caregivers. These days, I spend most of my time building products I find useful in my own daily life and experimenting with different ideas. I'm currently looking for software engineering internship opportunities."
          />
        </Reveal>

        <section id="work" className="scroll-mt-24 space-y-8">
          <Reveal>
            <SectionHeader
              label="/selected-work"
            />
          </Reveal>

          <div className="grid gap-5 lg:grid-cols-2">
            {projects.map((project, index) => (
              <Reveal
                key={project.name}
                delay={index * 60}
                className="card-panel group relative border border-border p-6 hover:-translate-y-0.5 hover:border-accent"
              >
                <span className="absolute right-3 top-3 h-3 w-3 border-r border-t border-transparent transition-colors group-hover:border-accent" />
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-4 border-b border-border-soft pb-4">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-secondary">
                        {project.index} / {project.label}
                      </p>
                      <h3 className="mt-3 text-3xl font-medium tracking-[-0.04em] text-foreground">
                        {project.name}
                      </h3>
                    </div>
                  </div>

                  <p className="text-base leading-7 text-secondary">
                    {project.description}
                  </p>

                  <MetricRow label="Metric" value={project.metric} />
                  <MetricRow label="Stack" value={project.stack.join(" · ")} />

                  <div className="border-t border-border-soft pt-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                      Notes
                    </p>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-secondary">
                      {project.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="experience" className="scroll-mt-24 space-y-8">
          <Reveal>
            <SectionHeader
              label="/experience"
            />
          </Reveal>

          <div className="space-y-4">
            {experience.map((item, index) => (
              <Reveal
                key={item.company}
                delay={index * 70}
                className="card-panel border border-border p-6 sm:p-7"
              >
                <div className="grid gap-6 lg:grid-cols-[160px_220px_minmax(0,1fr)]">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-secondary">
                    {item.period}
                  </p>
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                      {item.company}
                    </p>
                    <h3 className="text-xl font-medium tracking-[-0.03em] text-foreground">
                      {item.role}
                    </h3>
                  </div>
                  <div className="space-y-4">
                    <p className="text-base leading-7 text-secondary">
                      {item.summary}
                    </p>
                    <div className="border-t border-border-soft pt-4">
                      <ul className="space-y-2 text-sm leading-6 text-secondary">
                        {item.details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="stack" className="scroll-mt-24 space-y-8">
          <Reveal>
            <SectionHeader
              label="/stack"
            />
          </Reveal>

          <div className="grid gap-4 md:grid-cols-2">
            {stackGroups.map((group, index) => (
              <Reveal
                key={group.label}
                delay={index * 50}
                className="card-panel-strong p-6"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-secondary">
                  {group.label}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="card-chip border border-border-soft px-3 py-2 text-sm text-secondary"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="writing" className="scroll-mt-24 space-y-8">
  <Reveal>
    <SectionHeader label="/CURRENT-WORK" />
  </Reveal>

  <div className="flex flex-wrap justify-center gap-4">
    {notes.map((note, index) => (
      <Reveal
        key={note.title}
        delay={index * 60}
        className="card-panel w-full max-w-md border border-border p-6 hover:-translate-y-0.5 hover:border-accent"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-secondary">
          {note.index}
        </p>

        <h3 className="mt-5 text-2xl font-medium tracking-[-0.03em] text-foreground">
          {note.title}
        </h3>
      </Reveal>
    ))}
  </div>
</section>

        <Reveal id="contact" className="card-panel-soft overflow-hidden border border-border-soft">
          <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_280px]">
            <div className="card-contact-glow border-b border-border-soft p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-secondary">
                /contact
              </p>
              <h2 className="mt-5 max-w-3xl text-3xl font-medium tracking-[-0.04em] text-foreground sm:text-4xl">
                Open to software engineering internships, backend roles, and
                product engineering opportunities.
              </h2>
            </div>

            <div className="card-panel grid divide-y divide-border-soft rounded-none">
              <a
                href={profileLinks.email}
                className="card-link-hover p-6 font-mono text-[11px] uppercase tracking-[0.22em] text-secondary hover:text-foreground"
              >
                Email
              </a>
              <a
                href={profileLinks.github}
                className="card-link-hover p-6 font-mono text-[11px] uppercase tracking-[0.22em] text-secondary hover:text-foreground"
              >
                GitHub
              </a>
              <a
                href={profileLinks.linkedin}
                className="card-link-hover p-6 font-mono text-[11px] uppercase tracking-[0.22em] text-secondary hover:text-foreground"
              >
                LinkedIn
              </a>
              <a
                href={profileLinks.resume}
                className="card-link-hover p-6 font-mono text-[11px] uppercase tracking-[0.22em] text-secondary hover:text-foreground"
              >
                Resume
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </main >
  );
}
