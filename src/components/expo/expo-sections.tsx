import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { DemoRequest } from "@/components/site/demo-request";
import { MergedPrTable } from "@/components/site/merged-pr-table";
import { VisitorCounter } from "@/components/site/visitor-counter";
import { experiences, moreProjectsUrl, profile, projects, skills } from "@/lib/site-data";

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

const colorOf = (id: XpSectionId) => XP_SECTIONS.find((s) => s.id === id)!.color;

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
  return (
    <section
      id={id}
      data-xp-section
      data-xp-color={colorOf(id)}
      className={`xp-section${hero ? " xp-hero" : ""}`}
      style={{ ["--xp-color" as string]: colorOf(id) }}
      aria-labelledby={title ? `${id}-title` : undefined}
    >
      <div className="xp-dust" aria-hidden />
      <div className="xp-section-inner">
        {title && (
          <div className="xp-block xp-reveal xp-title-block" data-xp-block data-xp-stand>
            <h2 id={`${id}-title`} className="xp-title">
              {title}
            </h2>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

function PanelHead({ title, lede }: { title: string; lede?: React.ReactNode }) {
  return (
    <div className="xp-panel-head">
      <span className="xp-square" aria-hidden />
      <div>
        <h3>{title}</h3>
        {lede && <p className="xp-lede">{lede}</p>}
      </div>
    </div>
  );
}

const LANGUAGES = [
  {
    name: "Java",
    role: "My everyday language for services",
    body: "I build REST APIs with Spring Boot and Spring AI, and shipped a team Android app in it. Java taught me clean structure, real testing, and writing code other people can pick up and run with.",
  },
  {
    name: "C++",
    role: "Where I go when performance matters",
    body: "I wrote ArenaNet, a C++20 multiplayer backend with async TCP on Asio, matchmaking, and ELO rankings. C++ taught me to think about memory, concurrency, and every byte on the wire.",
  },
  {
    name: "Go",
    role: "The language of cloud-native infra",
    body: "I contribute Go to CNCF projects — Volcano's Kubernetes scheduler and Meshery — including tracking down a Redis pipeline bug that was silently aborting GC batches.",
  },
] as const;

const FOCUS = [
  "Distributed Systems",
  "Cloud Infrastructure",
  "System Design",
  "Generative AI",
  "LLMs",
  "Android",
  "Low-Level Systems",
];

export function XpContent({ articles }: { articles: XpArticle[] }) {
  return (
    <>
      {/* ── Hero ── */}
      <Section id="home" hero>
        <div className="xp-block xp-title-block" data-xp-block data-xp-stand>
          <p className="xp-mono" style={{ margin: "0 0 18px", color: "rgba(255,255,255,.75)" }}>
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
            Backend and infrastructure engineer. I build the services, schedulers and data layers that keep
            products standing — in Java, C++, Go and Python.
          </p>
          <ul className="xp-mono" style={{ display: "flex", flexWrap: "wrap", gap: 8, padding: 0, margin: "22px 0 0", listStyle: "none" }}>
            {FOCUS.map((f) => (
              <li key={f} className="xp-chip">
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="xp-block" data-xp-block data-xp-callout="Everything I build, one map">
          <div className="xp-hero-grid">
            <div style={{ display: "grid", gap: 14, alignContent: "start" }}>
              <div className="xp-stat">
                <p className="xp-mono" style={{ margin: 0, opacity: 0.7 }}>Open source</p>
                <p style={{ margin: "6px 0 0", fontSize: 20, letterSpacing: "-.02em" }}>
                  Contributor to Meshery and Volcano, two CNCF projects
                </p>
              </div>
              <div className="xp-stat">
                <p className="xp-mono" style={{ margin: 0, opacity: 0.7 }}>Award</p>
                <p style={{ margin: "6px 0 0", fontSize: 20, letterSpacing: "-.02em" }}>
                  Google Maps Platform Hackathon 2025 winner — GeoScope
                </p>
              </div>
              <div className="xp-stat">
                <p className="xp-mono" style={{ margin: 0, opacity: 0.7 }}>Production</p>
                <p style={{ margin: "6px 0 0", fontSize: 20, letterSpacing: "-.02em" }}>
                  Backend for UNTAPPED, used by 500+ people across Alberta
                </p>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 6 }}>
                <a href="#projects" className="xp-pill xp-mono">View projects</a>
                <Link href="/blog" className="xp-pill xp-mono">Read articles</Link>
              </div>
              <VisitorCounter />
            </div>
            <XpNetwork />
          </div>
        </div>
      </Section>

      {/* ── About ── */}
      <Section id="about" title="About">
        <div className="xp-block xp-reveal" data-xp-block data-xp-callout="I like the parts nobody sees">
          <div className="xp-panel">
            <PanelHead
              title="Backend first"
              lede={
                <>
                  I&apos;m Harman, a final-year Computer Science student at the University of Alberta. I&apos;m happiest
                  on the backend: the services, queues and data layers that quietly keep a product standing once
                  real traffic shows up. Open to Summer 2027 internships.
                </>
              }
            />
            <div className="xp-grid-3" style={{ marginTop: 30 }}>
              {LANGUAGES.map((l) => (
                <div key={l.name}>
                  <p className="xp-mono" style={{ margin: 0 }}>{l.name}</p>
                  <p style={{ margin: "6px 0 8px", fontSize: 18, fontWeight: 500 }}>{l.role}</p>
                  <p className="xp-body">{l.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ── Experience ── */}
      <Section id="experience" title="Experience">
        {experiences.map((exp) => (
          <div
            key={`${exp.company}-${exp.role}`}
            className="xp-block xp-reveal"
            data-xp-block
            data-xp-callout={exp.company.replace(" (CNCF)", "")}
          >
            <div className="xp-panel">
              <div style={{ display: "flex", gap: 16, alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap" }}>
                <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                  {exp.logo ? (
                    <span style={{ width: 46, height: 46, background: "#fff", borderRadius: 10, padding: 6, display: "grid", placeItems: "center" }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={exp.logo} alt={`${exp.company} logo`} width={34} height={34} style={{ objectFit: "contain" }} />
                    </span>
                  ) : (
                    <span className="xp-mono" style={{ width: 46, height: 46, border: "1px solid rgba(255,255,255,.35)", borderRadius: 10, display: "grid", placeItems: "center" }}>
                      ▣
                    </span>
                  )}
                  <div>
                    <h3>{exp.role}</h3>
                    <p className="xp-mono" style={{ margin: "4px 0 0", opacity: 0.75 }}>{exp.company}</p>
                  </div>
                </div>
                <span className="xp-mono" style={{ opacity: 0.75 }}>{exp.duration}</span>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: "22px 0 0", display: "grid", gap: 10, maxWidth: 760 }}>
                {exp.bullets.map((b) => (
                  <li key={b.slice(0, 40)} className="xp-bullet xp-body">
                    {b}
                  </li>
                ))}
              </ul>
              {exp.mergedPrs && <MergedPrTable source={exp.mergedPrs.source} label={exp.mergedPrs.label} />}
              {exp.certLink && (
                <a href={exp.certLink} target="_blank" rel="noopener noreferrer" className="xp-pill xp-mono" style={{ marginTop: 20 }}>
                  {exp.certText ?? "View certificate"} <ArrowUpRight size={13} aria-hidden />
                </a>
              )}
            </div>
          </div>
        ))}
      </Section>

      {/* ── Skills ── */}
      <Section id="skills" title="Skills">
        <div className="xp-block xp-reveal" data-xp-block data-xp-callout="From product to the metal">
          <div className="xp-panel">
            <PanelHead
              title="Toolbox"
              lede="Languages, systems and platforms I've shipped with — from Android clients and LLM features down to async TCP servers."
            />
            <div className="xp-grid-3" style={{ marginTop: 28, rowGap: 30 }}>
              {skills.map((group) => (
                <div key={group.title}>
                  <p className="xp-mono" style={{ margin: "0 0 10px", opacity: 0.75 }}>{group.title}</p>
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
          </div>
        </div>
      </Section>

      {/* ── Projects ── */}
      <Section id="projects" title="Projects">
        {projects.map((p) => (
          <div key={p.name} className="xp-block xp-reveal" data-xp-block data-xp-callout={p.name}>
            <div className="xp-panel">
              <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.05fr) minmax(0,1fr)", gap: 30, alignItems: "start" }} className="xp-proj">
                <div>
                  <PanelHead title={`${p.name} — ${p.kicker}`} />
                  <p className="xp-body" style={{ marginTop: 14, fontSize: 16 }}>{p.description}</p>
                  <div className="xp-mono" style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 16 }}>
                    {p.stack.map((s) => (
                      <span key={s} className="xp-chip">{s}</span>
                    ))}
                  </div>
                  {p.award && (
                    <div className="xp-mono" style={{ marginTop: 16, display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {p.award.links.map((l) => (
                        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="xp-chip" style={{ textDecoration: "none", borderColor: "#ffd166", color: "#ffd166" }}>
                          ★ {l.label}
                        </a>
                      ))}
                    </div>
                  )}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 18, alignItems: "center" }}>
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className="xp-pill xp-mono">
                      View repository <ArrowUpRight size={13} aria-hidden />
                    </a>
                  </div>
                  {p.demo && (
                    <div className="xp-demo" style={{ marginTop: 14 }}>
                      <DemoRequest project={p.name} />
                    </div>
                  )}
                </div>
                {p.image && (
                  <div className="xp-media" style={{ aspectRatio: "4 / 3" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" />
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        <div className="xp-block xp-reveal" data-xp-block>
          <a href={moreProjectsUrl} target="_blank" rel="noopener noreferrer" className="xp-pill xp-mono">
            More on GitHub <ArrowUpRight size={13} aria-hidden />
          </a>
        </div>
      </Section>

      {/* ── Writing ── */}
      <Section id="writing" title="Writing">
        {articles.map((a) => (
          <div key={a.slug} className="xp-block xp-reveal" data-xp-block data-xp-callout={a.category}>
            <div className="xp-panel">
              <PanelHead title={a.title} lede={a.excerpt} />
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14, marginTop: 18, paddingLeft: 19 }}>
                <Link href={`/blog/${a.slug}`} className="xp-pill xp-mono">
                  Read article
                </Link>
                <span className="xp-mono" style={{ opacity: 0.7 }}>
                  {a.publishedAt} · {a.readTime}
                </span>
              </div>
            </div>
          </div>
        ))}
        <div className="xp-block xp-reveal" data-xp-block>
          <Link href="/blog" className="xp-pill xp-mono">
            All articles <ArrowUpRight size={13} aria-hidden />
          </Link>
        </div>
      </Section>

      {/* ── Contact ── */}
      <Section id="contact" title="Contact">
        <div className="xp-block xp-reveal" data-xp-block data-xp-callout="Say hello">
          <div className="xp-panel">
            <PanelHead
              title="Let's build something that holds up"
              lede="Internships, open-source collaboration, or just a good systems conversation — my inbox is open."
            />
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 22, paddingLeft: 19 }}>
              <a href={`mailto:${profile.email}`} className="xp-pill xp-mono">
                {profile.email}
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="xp-pill xp-mono">
                GitHub <ArrowUpRight size={13} aria-hidden />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="xp-pill xp-mono">
                LinkedIn <ArrowUpRight size={13} aria-hidden />
              </a>
            </div>
          </div>
        </div>
        <footer className="xp-block" data-xp-block style={{ paddingTop: 40 }}>
          <p style={{ margin: 0, fontSize: 18, fontStyle: "italic", opacity: 0.8, maxWidth: 760 }}>
            &ldquo;{profile.hindiQuote}&rdquo;
          </p>
          <div className="xp-mono" style={{ display: "flex", flexWrap: "wrap", gap: 18, marginTop: 18, alignItems: "center", opacity: 0.85 }}>
            <VisitorCounter />
            <span>{profile.tag} · © {new Date().getFullYear()}</span>
          </div>
        </footer>
      </Section>
    </>
  );
}
