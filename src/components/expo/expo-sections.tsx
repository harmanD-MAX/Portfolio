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

import { XpCluster } from "./expo-cluster";
import { XP_SECTIONS, type XpSectionId } from "./expo-data";
import { XpNetwork } from "./expo-network";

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
}: {
  id: XpSectionId;
  title?: string;
  children: React.ReactNode;
  hero?: boolean;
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
            <h2 id={`${id}-title`} className="xp-title">
              {title}
            </h2>
            <XpCluster label={title} seed={idx * 97 + 13} />
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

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
      {/* ── Hero ── */}
      <Section id="home" hero>
        <div className="xp-block xp-title-block" data-xp-block data-xp-stand>
          <p
            className="xp-mono"
            style={{ margin: "0 0 18px", color: "rgba(255,255,255,.75)" }}
          >
            CS @ University of Alberta · {profile.location}
          </p>
          <h1 className="xp-hero-name">
            Harmanpreet
            <br />
            Singh
          </h1>
        </div>
        <div className="xp-block" data-xp-block>
          <p className="xp-lede" style={{ marginTop: 0, color: "#fff" }}>
            Backend and infrastructure engineer. I build the services,
            schedulers and data layers that keep products standing — in Java,
            C++, Go and Python.
          </p>
          <ul
            className="xp-mono"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
              padding: 0,
              margin: "22px 0 0",
              listStyle: "none",
            }}
          >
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
          data-xp-callout="Everything I build, one map"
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
                      fontSize: 20,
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
                <Pill href="/blog">Read articles</Pill>
              </div>
              <VisitorCounter />
            </div>
            <XpNetwork />
          </div>
        </div>
      </Section>

      {/* ── About ── */}
      <Section id="about" title="About">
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
              text: "Looking for backend, infrastructure or platform internships. Based in Edmonton, Canada.",
            },
          ]}
        />
      </Section>

      {/* ── Experience ── */}
      <Section id="experience" title="Experience">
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
      <Section id="skills" title="Skills">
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
      <Section id="projects" title="Projects">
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
      <Section id="writing" title="Writing">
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
      <Section id="contact" title="Contact">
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
