import { EdgeStop, type Spot } from "@/components/home/edge-stop";
import { Journey } from "@/components/home/journey";
import { Signature } from "@/components/home/signature";
import { Ticket } from "@/components/home/ticket";
import {
  about,
  alsoBuilding,
  contact,
  education,
  email,
  github,
  jobs,
  linkedin,
  principles,
  resumeUrl,
  skills,
  type Job,
} from "@/components/home/content";
import { Points } from "@/components/home/points";
import { Projects } from "@/components/home/projects";
import styles from "@/components/home/home.module.css";

/* One stretch of the page: road down one side, food and places at the other edge. */
function Leg({ road, stops, children }: { road: "left" | "right"; stops: Spot[]; children: React.ReactNode }) {
  return (
    <div className={`${styles.leg} ${road === "left" ? styles.roadLeft : styles.roadRight}`}>
      <div className={styles.lane} data-lane aria-hidden="true" />
      <div className={styles.content}>{children}</div>
      <div className={styles.edge}>
        {stops.map((spot) => (
          <EdgeStop key={spot.stop} {...spot} />
        ))}
      </div>
    </div>
  );
}

function Milestone({ marathi, english }: { marathi: string; english: string }) {
  return (
    <p className={styles.milestone}>
      <span lang="mr">{marathi}</span>
      <span>{english}</span>
    </p>
  );
}

function Patya({ marathi, english }: { marathi: string; english: string }) {
  return (
    <div className={styles.patya}>
      <p lang="mr">{marathi}</p>
      <p>{english}</p>
    </div>
  );
}

/* A stop on the route: year sign at the kerb, numbers first, the full story one tap away. */
function JobEntry({ job }: { job: Job }) {
  return (
    <article className={styles.entry}>
      <span className={styles.stop} aria-hidden="true">
        {job.year}
      </span>
      {/* The word joiner keeps "K-12" on one line. */}
      <h3>{job.company.replace("K-12", "K-\u206012")}</h3>
      <p>
        {job.role} · {job.period}
      </p>
      {job.lead && <p className={styles.lead}>{job.lead}</p>}
      <dl className={styles.stats}>
        {job.stats.map(([value, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <details className={styles.more}>
        <summary>
          What I did <span className={styles.srOnly}>at {job.company}</span>
        </summary>
        {job.summary && <p>{job.summary}</p>}
        <Points points={job.points} />
      </details>
    </article>
  );
}

function Pairs({ title, items, className }: { title: string; items: [string, string][]; className?: string }) {
  return (
    <div className={styles.entry}>
      <h3>{title}</h3>
      <dl className={`${styles.pairs} ${className ?? ""}`}>
        {items.map(([term, text]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* Scattered on purpose: no two neighbours share a size, tilt or line. */
const heroStops: Spot[] = [
  { stop: "shaniwarWada", size: 74, x: 2, tilt: -3 },
  { stop: "vadaPav", size: 58, x: 38, tilt: 8 },
];
const experienceStops: Spot[] = [
  { stop: "raigad", size: 70, x: 26, tilt: 2 },
  { stop: "sindhudurg", size: 74, x: 1, tilt: -4 },
  { stop: "misal", size: 60, x: 37, tilt: 9 },
];
const projectStops: Spot[] = [
  { stop: "aluVadi", size: 56, x: 40, tilt: 7 },
  { stop: "tarkarli", size: 76, x: 0, tilt: -4 },
];
const skillStops: Spot[] = [
  { stop: "konkanRailway", size: 76, x: 14, tilt: -3 },
  { stop: "spdp", size: 62, x: 4, tilt: 6 },
];
const contactStops: Spot[] = [{ stop: "chanaPuri", size: 64, x: 26, tilt: 6 }];

export default function Home() {
  return (
    <main className={styles.page}>
      <Journey />

      <section className={styles.hero}>
        <Leg road="left" stops={heroStops}>
          <div className={styles.top}>
            <Milestone marathi="पुणे" english="Pune" />
            <nav className={styles.nav} aria-label="Primary">
              <a href="#experience">Experience</a>
              <a href="#projects">Projects</a>
              <a href="#skills">Skills</a>
              <a href="#contact">Contact</a>
            </nav>
          </div>
          <div className={styles.intro}>
            <div>
              <figure className={styles.name}>
                <Signature className={styles.signature} />
                <figcaption>
                  <span>“Shyamak”,</span> <span>in Marathi</span>
                </figcaption>
              </figure>
              <h1>Shyamak Danavale</h1>
              <p>{about}</p>
            </div>
            <a
              className={styles.ticket}
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open resume"
            >
              <Ticket action="Open ticket" />
            </a>
          </div>
        </Leg>
      </section>

      <section className={styles.experience} id="experience">
        <Leg road="right" stops={experienceStops}>
          <h2>Work experience</h2>
          {jobs.map((job) => (
            <JobEntry key={job.company} job={job} />
          ))}
        </Leg>
      </section>

      <section className={styles.projects} id="projects">
        <Leg road="left" stops={projectStops}>
          <h2>Projects</h2>
          <Projects />
          <p className={styles.subnote}>
            Also building <strong>{alsoBuilding.name}</strong>: {alsoBuilding.text}
          </p>
          <div className={styles.banner}>
            <Patya
              marathi="हा पोर्टफोलिओ आहे, संग्रहालय नाही. तरी निवांत बघा."
              english="This is a portfolio, not a museum. Take your time anyway."
            />
          </div>
        </Leg>
      </section>

      <section className={styles.skills} id="skills">
        <Leg road="right" stops={skillStops}>
          <h2>How I work</h2>
          <div className={styles.rules}>
            {principles.map(({ marathi, title, text }) => (
              <div key={title} className={styles.patya}>
                <p lang="mr">{marathi}</p>
                <p>
                  <strong>{title}</strong> {text}
                </p>
              </div>
            ))}
          </div>
          <Pairs title="Skills" items={skills} className={styles.pairsWide} />
          <Pairs title="Education" items={education} />
        </Leg>
      </section>

      <section className={styles.contact} id="contact">
        <Leg road="left" stops={contactStops}>
          <h2>Contact</h2>
          <p className={styles.contactLead}>{contact}</p>
          <div className={styles.contactRow}>
            <div className={styles.links}>
              <a href={`mailto:${email}`}>Email me</a>
              <a href={github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href={linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </div>
            <Patya
              marathi="येथे उधार मिळणार नाही. ई-मेल केल्यास चालेल."
              english="No credit given here. Emails accepted."
            />
            <Milestone marathi="न्यूयॉर्क" english="New York" />
          </div>
        </Leg>
      </section>
    </main>
  );
}
