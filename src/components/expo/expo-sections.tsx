import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { DemoRequest } from "@/components/site/demo-request";
import { MergedPrTable } from "@/components/site/merged-pr-table";
import { VisitorCounter } from "@/components/site/visitor-counter";
import {
  experiences,
  moreProjectsUrl,
  profile,
  projects,
  skills,
} from "@/lib/site-data";

import { XP_SECTIONS, type XpSectionId } from "./expo-data";

export type XpArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
};

const colorOf = (id: XpSectionId) =>
  XP_SECTIONS.find((s) => s.id === id)!.color;

/* ───────────── building blocks ───────────── */

function Section({
  id,
  title,
  children,
  hero,
  stat,
}: {
  id: XpSectionId;
  title?: string;
  children: React.ReactNode;
  hero?: boolean;
  /** Two short facts shown in a marker beside the title. */
  stat?: [string, string];
}) {
  const idx = XP_SECTIONS.findIndex((s) => s.id === id);
  return (
    <section
      id={id}
      data-xp-section
      data-xp-color={colorOf(id)}
      data-xp-label={XP_SECTIONS[idx].label}
      className={`xp-section${hero ? " xp-hero" : ""}`}
      style={{ ["--xp-color" as string]: colorOf(id) }}
      aria-labelledby={title ? `${id}-title` : undefined}
    >
      <div className="xp-section-inner">
        {title && (
          <div
            className="xp-block xp-reveal xp-title-block"
            data-xp-block
            data-xp-stand
          >
            <div>
              <h2 id={`${id}-title`} className="xp-title">
                {title}
              </h2>
            </div>
            {stat && (
              <dl className="xp-marker xp-mono">
                <dt>{String(idx).padStart(2, "0")}</dt>
                <dd>
                  <span>{stat[0]}</span>
                  <span>{stat[1]}</span>
                </dd>
              </dl>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

/** "Now" card: a short terminal session summarising where things stand. */
function NowCard() {
  const lines: [string, string][] = [
    ["whoami", "Backend & infrastructure engineer · CS @ UAlberta"],
    ["now", "Contributing Go to Meshery (CNCF)"],
    ["shipped", "UNTAPPED backend · 500+ users across Alberta"],
    ["stack", "Go · Java · C++ · Python · Kubernetes"],
    ["next", "Summer 2027 internship — backend / infra"],
  ];
  return (
    <figure className="xp-now" aria-label="Where things stand">
      <div className="xp-now-bar xp-mono">
        <span />
        <span />
        <span />
        <em>harman — portfolio</em>
      </div>
      <div className="xp-now-body xp-mono">
        {lines.map(([cmd, out]) => (
          <div key={cmd}>
            <p>
              <b>~ %</b> {cmd}
            </p>
            <p className="xp-now-out">{out}</p>
          </div>
        ))}
        <p>
          <b>~ %</b> <i className="xp-caret" />
        </p>
      </div>
    </figure>
  );
}

const MILESTONES: [string, string][] = [
  ["2025", "GeoScope wins the Google Maps Platform Hackathon"],
  ["Jan 2026", "First Go PRs to Volcano, a CNCF scheduler"],
  ["Jan–Apr 2026", "Backend intern at La Connexional, shipping UNTAPPED"],
  ["Oct 2026", "Contributing to Meshery (CNCF)"],
  ["Nov 2026", "3 Meshery pull requests merged"],
];

/** The work I'm drawn to, and what I already bring to it. */
const FIT: { team: string; draw: string; bring: string[] }[] = [
  {
    team: "Google Cloud",
    draw: "Running Kubernetes, schedulers and accelerators as a service — multi-tenant, reliable, at enormous scale.",
    bring: [
      "Go contributions to two CNCF projects: the Volcano scheduler and Meshery",
      "Timeouts and context propagation for Kubernetes cluster discovery (Meshery #23812)",
    ],
  },
  {
    team: "Google Workspace",
    draw: "Real-time collaboration, where many people edit the same thing at once and every change has to converge.",
    bring: [
      "REST APIs in Spring Boot and ASP.NET Core, scheduled jobs and event hooks",
      "Real-time sync with Firebase and Firestore across web and Android clients",
    ],
  },
  {
    team: "Gmail",
    draw: "Storing, delivering and protecting mail for billions of people, with availability that never blinks.",
    bring: [
      "Auth, OAuth and idempotent payment flows in production (UNTAPPED, 500+ users)",
      "Root-caused a Redis pipeline failure under memory pressure in Volcano, with a regression test",
    ],
  },
];

/** A feature "slab": square-marked title, lede, actions, then a large visual. */
function Feature({
  title,
  lede,
  callout,
  meta,
  icon,
  actions,
  media,
  children,
  split,
}: {
  title: string;
  lede?: React.ReactNode;
  callout?: string;
  meta?: string;
  icon?: React.ReactNode;
  actions?: React.ReactNode;
  media?: React.ReactNode;
  children?: React.ReactNode;
  /** Text on the left, a smaller visual on the right. */
  split?: boolean;
}) {
  return (
    <div
      className="xp-block xp-reveal"
      data-xp-block
      data-xp-callout={callout ?? title}
    >
      <article className={`xp-panel xp-feature${split ? " xp-split" : ""}`}>
        <div className="xp-feature-text">
          <div className="xp-feature-head">
            <span className="xp-square" aria-hidden />
            <div style={{ minWidth: 0, flex: 1 }}>
              <div className="xp-feature-title">
                {icon}
                <h3>{title}</h3>
                {meta && <span className="xp-mono xp-meta">{meta}</span>}
              </div>
              {lede && <p className="xp-lede">{lede}</p>}
              {actions && <div className="xp-actions">{actions}</div>}
            </div>
          </div>
          {children}
        </div>
        {media && <div className="xp-feature-media">{media}</div>}
      </article>
    </div>
  );
}

/** A row of short notes, each hung from a dot on a hairline. */
function Notes({
  items,
  callout,
}: {
  items: { title?: string; text: React.ReactNode }[];
  callout?: string;
}) {
  return (
    <div className="xp-block xp-reveal" data-xp-block data-xp-callout={callout}>
      <ul className="xp-notes">
        {items.map((n, i) => (
          <li key={i} className="xp-note">
            {n.title && <b>{n.title}</b>}
            {n.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

const Pill = ({
  href,
  children,
  external,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) =>
  external ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="xp-pill xp-mono"
    >
      {children} <ArrowUpRight size={13} aria-hidden />
    </a>
  ) : (
    <Link href={href} className="xp-pill xp-mono">
      {children}
    </Link>
  );

const FOCUS = [
  "Distributed Systems",
  "Cloud Infrastructure",
  "System Design",
  "Generative AI",
  "LLMs",
  "Android",
  "Low-Level Systems",
];

/* ───────────── page content ───────────── */

export function XpContent({ articles }: { articles: XpArticle[] }) {
  return (
    <>
      {/* ── Opening ── */}
      <Section id="home" hero>
        {/* Expo mode opens like a story… */}
        <div className="xp-block xp-expo-only" data-xp-block>
          <p className="xp-mono xp-kicker">
            Distributed systems · Cloud · Backend
          </p>
          <p className="xp-statement">
            I want to build the systems
            <br />
            billions of people rely on.
          </p>
          <p className="xp-lede" style={{ color: "#fff" }}>
            The work behind Google Cloud, Google Workspace and Gmail is the work
            I want to do: distributed systems, cloud infrastructure and backends
            that never go down. Here&apos;s what draws me to it, and what I
            bring.
          </p>
        </div>
        <div
          className="xp-block xp-expo-only"
          data-xp-block
          data-xp-callout="The work I want to do"
        >
          <ul className="xp-fit">
            {FIT.map((f) => (
              <li key={f.team}>
                <b>{f.team}</b>
                <p className="xp-fit-draw">{f.draw}</p>
                <span className="xp-mono">What I bring</span>
                <ul>
                  {f.bring.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
        <div
          className="xp-block xp-expo-only"
          data-xp-block
          data-xp-callout="The road so far"
        >
          <ol className="xp-timeline">
            {MILESTONES.map(([when, what]) => (
              <li key={when}>
                <span className="xp-mono">{when}</span>
                <p>{what}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* …flat mode opens with a classic introduction. */}
        <div className="xp-block xp-flat-only" data-xp-block>
          <p
            className="xp-mono"
            style={{ margin: "0 0 14px", color: "rgba(255,255,255,.75)" }}
          >
            CS @ University of Alberta
          </p>
          <h1 className="xp-hero-name">Harmanpreet Singh</h1>
          <p className="xp-lede" style={{ marginTop: 18, color: "#fff" }}>
            Backend and infrastructure engineer. I build the services,
            schedulers and data layers that keep products standing — in Java,
            C++, Go and Python.
          </p>
          <ul className="xp-mono xp-focus">
            {FOCUS.map((f) => (
              <li key={f} className="xp-chip">
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="xp-block"
          data-xp-block
          data-xp-callout="Where things stand"
        >
          <div className="xp-hero-grid">
            <div style={{ display: "grid", gap: 14, alignContent: "start" }}>
              {[
                [
                  "Open source",
                  "Contributor to Meshery and Volcano, two CNCF projects",
                ],
                [
                  "Award",
                  "Google Maps Platform Hackathon 2025 winner — GeoScope",
                ],
                [
                  "Production",
                  "Backend for UNTAPPED, used by 500+ people across Alberta",
                ],
              ].map(([k, v]) => (
                <div key={k} className="xp-stat">
                  <p className="xp-mono" style={{ margin: 0, opacity: 0.7 }}>
                    {k}
                  </p>
                  <p
                    style={{
                      margin: "6px 0 0",
                      fontSize: 19,
                      letterSpacing: "-.02em",
                    }}
                  >
                    {v}
                  </p>
                </div>
              ))}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 10,
                  marginTop: 6,
                }}
              >
                <a href="#projects" className="xp-pill xp-mono">
                  View projects
                </a>
                <a href="#writing" className="xp-pill xp-mono">
                  Read articles
                </a>
              </div>
              <VisitorCounter />
            </div>
            <NowCard />
          </div>
        </div>
      </Section>

      {/* ── About ── */}
      <Section
        id="about"
        title="About"
        stat={["Final-year CS", "University of Alberta"]}
      >
        <Feature
          title="Backend first"
          callout="I like the parts nobody sees"
          lede={
            <>
              I&apos;m Harman, a final-year Computer Science student at the
              University of Alberta. I&apos;m happiest on the backend: the
              services, queues and data layers that quietly keep a product
              standing once real traffic shows up.
            </>
          }
          actions={
            <>
              <a href={`mailto:${profile.email}`} className="xp-pill xp-mono">
                Say hello
              </a>
              <Pill href={profile.github} external>
                GitHub
              </Pill>
            </>
          }
        />
        <Notes
          items={[
            {
              title: "Java — everyday services",
              text: "REST APIs with Spring Boot and Spring AI, and a team Android app. Clean structure and real tests.",
            },
            {
              title: "C++ — when performance matters",
              text: "ArenaNet: async TCP on Asio, matchmaking and ELO. Memory, concurrency, every byte on the wire.",
            },
            {
              title: "Go — cloud-native infra",
              text: "Contributions to Meshery and Volcano, including a Redis pipeline bug silently aborting GC batches.",
            },
            {
              title: "Open to Summer 2027",
              text: "Looking for distributed systems, cloud or backend work.",
            },
          ]}
        />
      </Section>

      {/* ── Experience ── */}
      <Section
        id="experience"
        title="Experience"
        stat={[`${experiences.length} roles`, "2 CNCF projects"]}
      >
        {experiences.map((exp) => {
          const [lead, ...rest] = exp.bullets;
          return (
            <div key={`${exp.company}-${exp.role}`}>
              <Feature
                title={exp.role}
                callout={exp.company.replace(" (CNCF)", "")}
                meta={`${exp.company} · ${exp.duration}`}
                icon={
                  exp.logo ? (
                    <span className="xp-logo">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        width={30}
                        height={30}
                      />
                    </span>
                  ) : (
                    <span className="xp-logo xp-logo-ghost" aria-hidden>
                      ▣
                    </span>
                  )
                }
                lede={lead}
                actions={
                  exp.certLink ? (
                    <Pill href={exp.certLink} external>
                      {exp.certText ?? "View certificate"}
                    </Pill>
                  ) : undefined
                }
                media={
                  exp.mergedPrs ? (
                    <div className="xp-card-light">
                      <MergedPrTable
                        source={exp.mergedPrs.source}
                        label={exp.mergedPrs.label}
                      />
                    </div>
                  ) : undefined
                }
              />
              {rest.length > 0 && (
                <Notes items={rest.map((b) => ({ text: b }))} />
              )}
            </div>
          );
        })}
      </Section>

      {/* ── Skills ── */}
      <Section
        id="skills"
        title="Skills"
        stat={[
          `${skills.length} areas`,
          `${skills.reduce((n, g) => n + g.items.length, 0)} tools`,
        ]}
      >
        <Feature
          title="Toolbox"
          callout="From product to the metal"
          lede="Languages, systems and platforms I've shipped with — from Android clients and LLM features down to async TCP servers."
        >
          <div className="xp-skill-grid">
            {skills.map((group) => (
              <div key={group.title}>
                <p
                  className="xp-mono"
                  style={{ margin: "0 0 10px", opacity: 0.75 }}
                >
                  {group.title}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {group.items.map((item) => (
                    <span key={item} className="xp-chip xp-mono">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Feature>
      </Section>

      {/* ── Projects ── */}
      <Section
        id="projects"
        title="Projects"
        stat={[`${projects.length} projects`, "1 hackathon win"]}
      >
        {projects.map((p) => (
          <Feature
            key={p.name}
            split
            title={`${p.name} — ${p.kicker}`}
            callout={p.name}
            lede={p.description}
            actions={
              <>
                <Pill href={p.href} external>
                  View repository
                </Pill>
                {p.award?.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="xp-pill xp-mono xp-pill-gold"
                  >
                    ★ {l.label}
                  </a>
                ))}
              </>
            }
            media={
              p.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={p.image}
                  alt={`${p.name} interface`}
                  loading="lazy"
                  width={1200}
                  height={800}
                />
              ) : undefined
            }
          >
            <div className="xp-mono xp-stack">
              {p.stack.map((s) => (
                <span key={s} className="xp-chip">
                  {s}
                </span>
              ))}
            </div>
            {p.demo && (
              <div
                className="xp-demo"
                style={{ marginTop: 14, paddingLeft: 19 }}
              >
                <DemoRequest project={p.name} />
              </div>
            )}
          </Feature>
        ))}
        <Notes
          items={[
            {
              title: "More on GitHub",
              text: (
                <a
                  href={moreProjectsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Every repository, experiments included ↗
                </a>
              ),
            },
            {
              title: "Stack I reach for",
              text: "Spring Boot, Go, C++20, Next.js, PostgreSQL, Redis, Kubernetes.",
            },
            {
              title: "Open source",
              text: "Go contributions to Meshery and Volcano, both CNCF projects.",
            },
          ]}
        />
      </Section>

      {/* ── Writing ── */}
      <Section
        id="writing"
        title="Writing"
        stat={[`${articles.length} articles`, "Cloud infra · AI"]}
      >
        {articles.map((a) => (
          <Feature
            key={a.slug}
            title={a.title}
            callout={a.category}
            meta={`${a.publishedAt} · ${a.readTime}`}
            lede={a.excerpt}
            actions={<Pill href={`/blog/${a.slug}`}>Read article</Pill>}
          />
        ))}
        <Notes
          items={[
            {
              title: "All articles",
              text: (
                <Link href="/blog">
                  Cloud infrastructure, Kubernetes and AI serving ↗
                </Link>
              ),
            },
          ]}
        />
      </Section>

      {/* ── Contact ── */}
      <Section
        id="contact"
        title="Contact"
        stat={["Open to Summer 2027", "Backend · Cloud · Distributed"]}
      >
        <Feature
          title="Let's build something that holds up"
          callout="Say hello"
          lede="Internships, open-source collaboration, or just a good systems conversation — my inbox is open."
          actions={
            <>
              <a href={`mailto:${profile.email}`} className="xp-pill xp-mono">
                {profile.email}
              </a>
              <Pill href={profile.github} external>
                GitHub
              </Pill>
              <Pill href={profile.linkedin} external>
                LinkedIn
              </Pill>
            </>
          }
        />
        <footer className="xp-block" data-xp-block style={{ paddingTop: 40 }}>
          <p
            style={{
              margin: 0,
              fontSize: 18,
              fontStyle: "italic",
              opacity: 0.8,
              maxWidth: 760,
            }}
          >
            &ldquo;{profile.hindiQuote}&rdquo;
          </p>
          <div
            className="xp-mono"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 18,
              marginTop: 18,
              alignItems: "center",
              opacity: 0.85,
            }}
          >
            <VisitorCounter />
            <span>
              {profile.tag} · © {new Date().getFullYear()}
            </span>
          </div>
        </footer>
      </Section>
    </>
  );
}
