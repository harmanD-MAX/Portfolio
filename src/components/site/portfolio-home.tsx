"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowUp,
  Trophy,
  Github,
  Linkedin,
  Mail,
  Expand,
  X,
  GitMerge,
  Search,
  ArrowUpDown,
  GraduationCap,
} from "lucide-react";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { VisitorCounter } from "./visitor-counter";
import {
  profile,
  skills,
  projects,
  experiences,
  moreProjectsUrl,
  contributions,
  contributionLinks,
  type ProjectEntry,
} from "@/lib/site-data";

const entries = [
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["open-source", "Open source"],
  ["skills", "Skills"],
] as const;

function Contents() {
  const [active, setActive] = useState<string>("projects");
  useEffect(() => {
    const elements = entries.map(([id]) => document.getElementById(id)!);
    function update() {
      const current = elements
        .filter((el) => el.getBoundingClientRect().top <= 120)
        .pop();
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 3;
      setActive(atEnd ? "skills" : (current?.id ?? "projects"));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <nav aria-label="Sections" className="contents">
      {entries.map(([id, title]) => (
        <a
          key={id}
          aria-current={active === id ? "location" : undefined}
          href={"#" + id}
        >
          {title}
        </a>
      ))}
    </nav>
  );
}

const focus = [
  ["c", "C"],
  ["java", "Java"],
  ["javascript", "JavaScript"],
  ["typescript", "TypeScript"],
];
function Profile() {
  return (
    <header id="about" className="profile">
      <section className="intro" aria-label="About Harman">
        <h1>
          Harman<em>.</em>
        </h1>
        <p className="role">Software engineer</p>
        <p className="bio">
          I build backend services and developer tools. I contribute to
          Kubernetes discovery in <a href="#meshery">Meshery</a> and I’m
          building <a href="https://spotmile.com/">SpotMile</a>, a SaaS app for
          group travel.
        </p>
        <nav className="contact" aria-label="Contact">
          <a href={profile.github}>
            <Github />
            GitHub
          </a>
          <a href={profile.linkedin}>
            <Linkedin />
            LinkedIn
          </a>
          <a href={"mailto:" + profile.email}>
            <Mail />
            Email
          </a>
        </nav>
        <p className="location">
          <GraduationCap />
          {profile.university} · Edmonton
        </p>
      </section>
    </header>
  );
}

function Project({ project: p }: { project: ProjectEntry }) {
  const modal = useRef<HTMLDialogElement>(null);
  const [loaded, setLoaded] = useState(false);
  const show = () => {
    setLoaded(true);
    modal.current?.showModal();
  };
  const featured = p.award;
  return (
    <article className={featured ? "project featured" : "project"} id={p.id}>
      <button
        type="button"
        className="cover"
        aria-label={"View " + p.name + " screenshot"}
        onClick={show}
      >
        <Expand size={17} />
      </button>
      <VStack gap={3} hAlign="start" className="project-copy">
        <header>
          <h3>{p.name}</h3>
          <a href={p.href} aria-label={p.name + " repository on GitHub"}>
            <Github size={17} />
            Code
            <ArrowUpRight size={15} />
          </a>
        </header>
        {featured && (
          <a className="winner" href={featured.links[1].href}>
            <Trophy size={19} />
            Google Maps Platform Awards · Best of Finance · 1st place &amp; Top
            Fan Vote
          </a>
        )}
        <p>
          {p.description}
          {featured && (
            <>
              {" "}
              <a href={featured.links[0].href}>2025 Hackathon winner</a>.
            </>
          )}
        </p>
        <small className="stack">
          <b>{p.language}</b>
          {p.stack
            .filter((item) => !item.startsWith(p.language))
            .slice(0, 3)
            .map((item) => (
              <i key={item}>{item}</i>
            ))}
        </small>
      </VStack>
      <dialog
        aria-label={p.name + " screenshot"}
        ref={modal}
        onClick={(e) => {
          if (e.target === modal.current) modal.current?.close();
        }}
      >
        <header>
          <strong>{p.name}</strong>
          <button
            aria-label="Close screenshot"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
        </header>
        {loaded && p.image && (
          <Image
            src={p.image}
            width={1200}
            height={800}
            alt={p.name + " interface"}
          />
        )}
      </dialog>
    </article>
  );
}

function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      <article className="position" id="spot">
        <small>Currently building</small>
        <h3>SpotMile</h3>
        <p>
          I’m building a shared workspace for group travel. Friends can vote on
          plans, organize daily itineraries, keep bookings together, and track
          shared expenses.
        </p>
        <a href="https://spotmile.com/">
          Visit SpotMile <ArrowUpRight />
        </a>
      </article>
      <article className="position">
        <small>Software engineering intern · Jan – Apr 2026</small>
        <h3>La Connexional</h3>
        <p>
          I built backend APIs for UNTAPPED, a platform serving{" "}
          <strong>500+ users</strong> across Alberta. I handled OAuth sign-in,
          password resets, profile management, payment tracking, and invoicing.
        </p>
        <p>
          I added scheduled reminders and made payment processing safe to retry.
          I covered payment flows with integration tests and shipped releases
          with Docker and CI/CD.
        </p>
        <a href={experiences[2].certLink}>
          Verified certificate <ArrowUpRight />
        </a>
      </article>
      <article className="position">
        <small>{profile.degree} · Final year</small>
        <h3>{profile.university}</h3>
        <p>
          I’m looking for a summer 2027 internship in distributed systems or
          cloud infrastructure. I’m especially interested in how queues, APIs,
          and storage systems behave under load.
        </p>
      </article>
    </section>
  );
}

function OpenSource() {
  const [filter, setFilter] = useState("");
  const [oldest, setOldest] = useState(false);
  const visible = contributions.filter((c) =>
    [c.title, c.area, c.href, "#" + c.href.split("/").pop(), c.merged]
      .join(" ")
      .toLowerCase()
      .includes(filter.trim().toLowerCase()),
  );
  return (
    <section id="open-source">
      <h2>Open source</h2>
      {experiences.slice(0, 2).map((org, i) => (
        <article
          className="position"
          key={org.company}
          id={org.mergedPrs?.source}
        >
          <small>CNCF contributor · {org.duration}</small>
          <h3>
            <Image src={org.logo!} width={32} height={32} alt="" />
            {org.mergedPrs?.label}
          </h3>
          {i === 0 ? (
            <p>
              One unreachable Kubernetes cluster could stall discovery. I passed
              cancellation through the Go call chain and added timeouts. In
              React, I removed duplicate connections and fixed how Meshery
              tracks the active environment.
            </p>
          ) : (
            <p>
              A single evicted Redis key could stop an entire cleanup batch. I
              fixed the pipeline to skip missing entries and added a regression
              test with miniredis. I also fixed container startup in custom
              workspaces.
            </p>
          )}
          <HStack gap={5} wrap="wrap">
            <a href={org.links![0].href}>
              View the fix <ArrowUpRight />
            </a>
            <a href={contributionLinks[i]}>
              All contributions <ArrowUpRight />
            </a>
          </HStack>
        </article>
      ))}
      <h3 className="merge-title">Merged pull requests</h3>
      <header className="filters">
        <label>
          <Search size={18} />
          <input
            aria-label="Filter pull requests"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Search pull requests"
            type="search"
          />
        </label>
        <button onClick={() => setOldest(!oldest)}>
          <ArrowUpDown size={17} />
          {oldest ? "Oldest" : "Newest"}
        </button>
      </header>
      <ul className="feed">
        {(oldest ? visible.reverse() : visible).map((c) => (
          <li key={c.href}>
            <a href={c.href}>
              <GitMerge size={19} />
              <VStack gap={1}>
                <strong>{c.title}</strong>
                <small>
                  {c.href.includes("meshery") ? "Meshery · " : ""}
                  {c.area} #{c.href.split("/").pop()} · {c.merged} · {c.files}{" "}
                  {c.files === 1 ? "file" : "files"}
                </small>
              </VStack>
              <code>
                <ins>+{c.added}</ins> <del>−{c.removed}</del>
              </code>
            </a>
          </li>
        ))}
      </ul>
      {!visible.length && (
        <p role="status">
          No matches.{" "}
          <button onClick={() => setFilter("")}>Clear search</button>
        </p>
      )}
    </section>
  );
}

const iconGroups = [
  "cplusplus go python Database",
  "Network Braces postgresql mysql redis mongodb",
  "kubernetes docker amazonwebservices azure firebase cloudflare Workflow githubactions linux git",
  "spring dotnetcore nodejs express react nextjs android Sparkles Sparkles Brain Wand",
  "CodeXml ListChecks Bug Users",
];
function Skill({ title, icon }: { title: string; icon: string }) {
  return (
    <li>
      <Image
        className={/^[A-Z]/.test(icon) ? "line-icon" : "brand"}
        src={"/redesign/icons/" + icon + ".svg"}
        width={24}
        height={24}
        alt=""
      />
      {title}
    </li>
  );
}
function Skills() {
  return (
    <section id="skills">
      <h2>Skills &amp; tools</h2>
      <article>
        <h3>Languages I use most</h3>
        <ul className="primary">
          {focus.map(([icon, title]) => (
            <Skill key={title} title={title} icon={icon} />
          ))}
        </ul>
      </article>
      {skills.map((group, i) => (
        <article key={group.title}>
          <h3>{i === 0 ? "Other languages" : group.title}</h3>
          <ul>
            {(i === 0 ? ["C++", "Go", "Python", "SQL"] : group.items).map(
              (title, j) => (
                <Skill
                  key={title}
                  title={title}
                  icon={iconGroups[i].split(" ")[j]}
                />
              ),
            )}
          </ul>
        </article>
      ))}
    </section>
  );
}

export function PortfolioHome() {
  return (
    <main id="home" className="portfolio">
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <Profile />
      <section className="journal" aria-label="Portfolio">
        <Contents />
        <section id="projects" aria-label="Projects">
          <h2 className="sr-only">Projects</h2>
          {projects.map((project) => (
            <Project key={project.id} project={project} />
          ))}
          <a className="all" href={moreProjectsUrl}>
            All repositories <ArrowUpRight />
          </a>
        </section>
        <Experience />
        <OpenSource />
        <Skills />
        <footer>
          <p lang="hi">{profile.hindiQuote}</p>
          <HStack hAlign="between" vAlign="center">
            <VisitorCounter />
            <a href="#home">
              Back to top <ArrowUp size={16} />
            </a>
          </HStack>
        </footer>
      </section>
    </main>
  );
}
