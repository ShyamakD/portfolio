"use client";

import { Reveal } from "@/components/reveal";
import { ScrollLink } from "@/components/scroll-link";
import { Menu } from "lucide-react";
import { useState } from "react";

const navItems = [
  { label: "ABOUT", href: "#about" },
  { label: "WORK", href: "#work" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "STACK", href: "#stack" },
  { label: "ONGOING", href: "#writing" },
  { label: "CONTACT", href: "#contact" },
];

const profileLinks = [
  {
    label: "GitHub",
    href: "https://github.com/ShyamakD",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shyamakd/",
  },
  {
    label: "Resume",
    href: "https://drive.google.com/file/d/1r-3PLX_1GuXRtwiJy-LX1h9MryEsSwh3/view?usp=sharing",
  },
  {
    label: "Email",
    href: "mailto:shyamak11.danavale@gmail.com",
  },
];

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
      "Integrated Gemini for prompt understanding and structured generation. Previously done using OpenAI Agents.",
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
      "Currently working on Google Calendar sync and voice accessibility.",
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

const primaryExperience = [
  {
    year: "2025",
    company: "Zino Technologies",
    role: "Software Engineering Intern",
    period: "Jan 2025 - Jul 2025",
    summary:
      "Worked on Zibe, an AI-powered no-code platform that lets users generate deployable applications from natural-language prompts.",
    bullets: [
      "Built backend systems using Go and PostgreSQL.",
      "Led Gemini integration across the platform.",
      "Designed a decision engine for condition-based workflows.",
      "Worked on latency improvements and backend architecture.",
    ],
  },
  {
    year: "2023",
    company: "Saathi Care",
    role: "Founder",
    period: "Sep 2023 - Jan 2025",
    summary:
      "Founded and operated an in-home eldercare service focused on reliable caregiving support for elderly clients in India.",
    bullets: [
      "Built the service from concept to functioning operations.",
      "Managed caregiver onboarding, customer outreach, and day-to-day operations.",
      "Secured collaborations with HSCT USA and Portea.",
      "Handled customer relations in a trust-based service domain.",
    ],
  },
];

const earlierExperience = [
  "Hidoc Dr - Marketing & Tech Intern",
  "PredictRAM - Financial Analyst Intern",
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
    title: "Nomd - Flexible calorie tracking with dynamic ingredient customization",
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-pixel text-sm uppercase tracking-[0.18em] text-accent">
      {children}
    </p>
  );
}

function TextButton({ href, children }: { href: string; children: React.ReactNode }) {
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="pixel-button px-4 py-2 text-xs text-foreground transition"
    >
      {children}
    </a>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <p>
      <span className="text-accent">{label}:</span> {value}
    </p>
  );
}

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <main id="top" className="min-h-screen">
      <header className="sticky top-0 z-20 border-b-2 border-border bg-background/92 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[900px] items-center justify-between px-5 py-4 sm:px-6">
          <ScrollLink
            href="#top"
            className="font-pixel text-base tracking-[0.12em] text-foreground transition hover:text-accent"
          >
            SHYAMAK_DANAVALE
          </ScrollLink>

          <nav aria-label="Primary" className="hidden items-center gap-4 md:flex">
            {navItems.map((item) => (
              <ScrollLink
                key={item.href}
                href={item.href}
                className="border-b-2 border-transparent text-[11px] tracking-[0.14em] text-secondary transition hover:border-accent hover:text-accent"
              >
                {item.label}
              </ScrollLink>
            ))}
          </nav>

          <div className="relative md:hidden">
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((open) => !open)}
              className="pixel-button flex h-9 w-9 items-center justify-center text-secondary transition hover:text-surface"
            >
              <Menu size={18} strokeWidth={1.7} />
            </button>

            {isMenuOpen && (
              <nav
                aria-label="Mobile Primary"
                className="pixel-panel absolute right-0 top-11 grid min-w-44 gap-3 px-4 py-4"
              >
                {navItems.map((item) => (
                  <ScrollLink
                    key={item.href}
                    href={item.href}
                    onclick={() => setIsMenuOpen(false)}
                    className="text-[11px] tracking-[0.16em] text-secondary transition hover:text-accent"
                  >
                    {item.label}
                  </ScrollLink>
                ))}
              </nav>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[900px] px-5 sm:px-6">
        <section className="grid min-h-[calc(100vh-68px)] scroll-mt-24 content-center py-16 sm:py-24">
          <Reveal className="pixel-panel px-5 py-7 sm:px-8 sm:py-9">
            <div className="retro-band mb-8" aria-hidden="true" />
            <p className="font-pixel text-sm tracking-[0.18em] text-accent">
              PORTFOLIO_TERMINAL
            </p>
            <h1 className="pixel-cursor mt-7 font-pixel text-4xl leading-none tracking-[0.04em] text-foreground sm:text-5xl">
              SHYAMAK_DANAVALE
            </h1>
            <p className="mt-7 max-w-2xl text-xl leading-8 text-foreground">
              Backend engineer building habit-focused products.
            </p>
            <div className="mt-6 grid gap-2 text-sm leading-7 text-secondary">
              <p>MSCS @ NYU · VIT 2025</p>
              <p>Former founder of an in-home eldercare service</p>
              <p>Go · Next.js · PostgreSQL · Product Engineering</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {profileLinks.map((link) => (
                <TextButton key={link.label} href={link.href}>
                  {link.label}
                </TextButton>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="about" className="scroll-mt-24 py-14 sm:py-20">
          <Reveal className="grid gap-8 border-t-2 border-border pt-6 md:grid-cols-[180px_minmax(0,1fr)]">
            <SectionLabel>ABOUT</SectionLabel>
            <div className="max-w-3xl space-y-6 text-base leading-8 text-secondary">
              <p className="text-accent">&gt; Hi,</p>
              <p>
                I&apos;m currently in my first year of MS in Computer Science at
                NYU, after completing my bachelor&apos;s from VIT Vellore in
                2025.
              </p>
              <p>
                Before this, I started and ran an in-home eldercare service,
                where I handled everything from getting the first few customers
                to managing a small team of caregivers.
              </p>
              <p>
                These days, I spend most of my time building products I find
                useful in my own daily life and experimenting with different
                ideas.
              </p>
              <p>I&apos;m currently looking for software engineering internship opportunities.</p>
            </div>
          </Reveal>
        </section>

        <section id="work" className="scroll-mt-24 py-14 sm:py-20">
          <Reveal className="grid gap-8 border-t-2 border-border pt-6 md:grid-cols-[180px_minmax(0,1fr)]">
            <SectionLabel>SELECTED WORK</SectionLabel>
            <div className="grid gap-4">
              {projects.map((project, index) => (
                <Reveal
                  key={project.name}
                  delay={index * 55}
                  className="pixel-panel px-5 py-5 transition hover:-translate-y-0.5 hover:border-accent sm:px-6"
                >
                  <p className="text-xs tracking-[0.18em] text-accent">
                    {project.index} / {project.label}
                  </p>
                  <h2 className="mt-4 font-pixel text-3xl tracking-[0.03em] text-foreground">
                    {project.name}
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-7 text-foreground">
                    {project.description}
                  </p>
                  <div className="mt-5 grid gap-2 text-xs leading-6 text-muted sm:grid-cols-[160px_minmax(0,1fr)]">
                    <DetailRow label="Metric" value={project.metric} />
                    <DetailRow label="Stack" value={project.stack.join(" · ")} />
                  </div>
                  <ul className="mt-5 space-y-2 border-t border-border pt-4 text-sm leading-6 text-secondary">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>- {highlight}</li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="experience" className="scroll-mt-24 py-14 sm:py-20">
          <Reveal className="grid gap-8 border-t-2 border-border pt-6 md:grid-cols-[180px_minmax(0,1fr)]">
            <SectionLabel>EXPERIENCE</SectionLabel>
            <div className="space-y-10">
              {primaryExperience.map((item, index) => (
                <Reveal key={item.company} delay={index * 60}>
                  <article className="grid gap-5 border-l-2 border-border pl-5 sm:grid-cols-[120px_minmax(0,1fr)]">
                    <p className="text-xs tracking-[0.18em] text-accent">
                      {item.year}
                    </p>
                    <div>
                      <p className="text-sm text-secondary">{item.period}</p>
                      <h2 className="mt-2 text-xl font-medium text-foreground">
                        {item.role}
                      </h2>
                      <p className="mt-1 text-sm text-accent">{item.company}</p>
                      <p className="mt-4 max-w-2xl text-sm leading-7 text-secondary">
                        {item.summary}
                      </p>
                      <ul className="mt-4 space-y-2 text-sm leading-6 text-secondary">
                        {item.bullets.map((bullet) => (
                          <li key={bullet}>- {bullet}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              ))}

              <Reveal className="border-l-2 border-border pl-5">
                <p className="text-xs tracking-[0.18em] text-muted">EARLIER</p>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
                  {earlierExperience.map((item) => (
                    <li key={item}>- {item}</li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </Reveal>
        </section>

        <section id="stack" className="scroll-mt-24 py-14 sm:py-20">
          <Reveal className="grid gap-8 border-t-2 border-border pt-6 md:grid-cols-[180px_minmax(0,1fr)]">
            <SectionLabel>STACK</SectionLabel>
            <div className="grid gap-4 sm:grid-cols-2">
              {stackGroups.map((group, index) => (
                <Reveal
                  key={group.label}
                  delay={index * 45}
                  className="pixel-panel px-5 py-5 sm:px-6"
                >
                  <p className="text-xs tracking-[0.18em] text-accent">
                    {group.label}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="card-chip px-3 py-2 text-sm">
                        {item}
                      </span>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="writing" className="scroll-mt-24 py-14 sm:py-20">
          <Reveal className="grid gap-8 border-t-2 border-border pt-6 md:grid-cols-[180px_minmax(0,1fr)]">
            <SectionLabel>ONGOING WORK</SectionLabel>
            <div className="grid gap-4">
              {notes.map((note, index) => (
                <Reveal
                  key={note.title}
                  delay={index * 55}
                  className="pixel-panel px-5 py-5 transition hover:-translate-y-0.5 hover:border-accent sm:px-6"
                >
                  <p className="text-xs tracking-[0.18em] text-accent">
                    {note.index}
                  </p>
                  <h2 className="mt-4 font-pixel text-2xl tracking-[0.03em] text-foreground">
                    {note.title}
                  </h2>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="contact" className="scroll-mt-24 py-14 sm:py-20">
          <Reveal className="grid gap-8 border-t-2 border-border pb-20 pt-6 md:grid-cols-[180px_minmax(0,1fr)]">
            <SectionLabel>CONTACT</SectionLabel>
            <div className="pixel-panel px-5 py-6 sm:px-6">
              <h2 className="max-w-3xl font-pixel text-3xl leading-tight tracking-[0.03em] text-foreground">
                OPEN_TO_BUILD
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-secondary">
                Open to software engineering internships, backend roles, and
                thoughtful product engineering work.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {profileLinks.map((link) => (
                  <TextButton key={link.label} href={link.href}>
                    {link.label}
                  </TextButton>
                ))}
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </main>
  );
}
