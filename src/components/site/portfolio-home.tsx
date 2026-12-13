"use client";

import { ArrowUpRight, Award, Github, Linkedin, Mail } from "lucide-react";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Avatar } from "@astryxdesign/core/Avatar";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid } from "@astryxdesign/core/Grid";
import { Icon } from "@astryxdesign/core/Icon";
import { Item } from "@astryxdesign/core/Item";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { Link } from "@astryxdesign/core/Link";
import { List, ListItem } from "@astryxdesign/core/List";
import { StatusDot } from "@astryxdesign/core/StatusDot";
import { Heading, Text } from "@astryxdesign/core/Text";
import { Token } from "@astryxdesign/core/Token";
import { DemoRequest } from "@/components/site/demo-request";
import { MergedPrTable } from "@/components/site/merged-pr-table";
import { PortfolioShell } from "@/components/site/portfolio-shell";
import { VisitorCounter } from "@/components/site/visitor-counter";
import {
  SECTION_IDS,
  experiences,
  moreProjectsUrl,
  profile,
  projects,
  skills,
} from "@/lib/site-data";

export type PortfolioArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
};

const HIGHLIGHTS = [
  {
    figure: "2 CNCF projects",
    detail: "Go server and UI contributions merged in Meshery and Volcano",
  },
  {
    figure: "500+ users",
    detail: "Production backend built for UNTAPPED at La Connexional",
  },
  {
    figure: "1st place",
    detail: "Google Maps Platform Hackathon 2025 winner for GeoScope",
  },
] as const;

const FOCUS_NOTES = [
  {
    title: "Java",
    detail:
      "REST APIs built with Spring Boot and Spring AI, plus a team-built Android application with unit and UI test coverage.",
  },
  {
    title: "C++20",
    detail:
      "ArenaNet async TCP server on Asio with matchmaking, binary framing, and PostgreSQL ELO rankings.",
  },
  {
    title: "Go",
    detail:
      "Cluster discovery timeouts in Meshery and Redis pipeline fixes in Volcano.",
  },
  {
    title: "Summer 2027",
    detail:
      "Available for backend, distributed systems, or cloud infrastructure internships.",
  },
] as const;

function renderBulletWithLinks(
  bullet: string,
  links?: { text: string; href: string }[],
): React.ReactNode {
  if (!links?.length) return bullet;
  const match = links.find((l) => bullet.includes(l.text));
  if (!match) return bullet;
  const idx = bullet.indexOf(match.text);
  const before = bullet.slice(0, idx);
  const after = bullet.slice(idx + match.text.length);
  return (
    <>
      {before}
      <Link href={match.href} isExternalLink>
        {match.text}
      </Link>
      {renderBulletWithLinks(after, links)}
    </>
  );
}

export function PortfolioHome({ articles }: { articles: PortfolioArticle[] }) {
  const featuredProject = projects[0];
  const totalTools = skills.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <PortfolioShell activeNav="home" footerEnd={<VisitorCounter />}>
      <VStack gap={10}>
        {/* Hero */}
        <VStack
          as="section"
          id={SECTION_IDS.home}
          gap={8}
          paddingBlockStart={6}
          className="scroll-mt-24"
        >
          <Grid columns={{ minWidth: 320, max: 2 }} gap={8} align="center">
            <VStack gap={5} hAlign="start">
              <HStack gap={2} vAlign="center" wrap="wrap">
                <StatusDot variant="success" label="Open to Summer 2027" />
                <Text type="supporting" color="secondary">
                  {profile.degree} · {profile.university}
                </Text>
              </HStack>

              <Heading level={1} type="display-1">
                {profile.name}
              </Heading>

              <Text type="large" color="secondary" weight="normal">
                Backend and infrastructure engineer building distributed
                services, schedulers, and data layers in Java, C++, Go, and
                Python.
              </Text>

              <HStack gap={3} wrap="wrap">
                <Button
                  label="View projects"
                  variant="primary"
                  size="lg"
                  href={`#${SECTION_IDS.projects}`}
                />
                <Button
                  label="Read articles"
                  variant="secondary"
                  size="lg"
                  href="/blog"
                />
              </HStack>
            </VStack>

            {featuredProject.image && (
              <Card padding={4} elevation="none">
                <VStack gap={3}>
                  <Card padding={0} elevation="none">
                    <AspectRatio ratio={16 / 10} fit="cover">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={featuredProject.image}
                        alt={`${featuredProject.name} interface preview`}
                      />
                    </AspectRatio>
                  </Card>
                  <HStack gap={2} hAlign="between" vAlign="center" wrap="wrap">
                    <VStack gap={0.5}>
                      <Text type="label">{featuredProject.name}</Text>
                      <Text type="supporting" color="secondary">
                        {featuredProject.kicker}
                      </Text>
                    </VStack>
                    <Badge variant="success" label="GMP Hackathon 2025 Winner" />
                  </HStack>
                </VStack>
              </Card>
            )}
          </Grid>

          <Grid columns={{ minWidth: 220, max: 3 }} gap={4}>
            {HIGHLIGHTS.map((item) => (
              <Card key={item.figure} padding={4} elevation="none">
                <VStack gap={1}>
                  <Text
                    type="large"
                    weight="semibold"
                    hasTabularNumbers
                  >
                    {item.figure}
                  </Text>
                  <Text type="supporting" color="secondary">
                    {item.detail}
                  </Text>
                </VStack>
              </Card>
            ))}
          </Grid>
        </VStack>

        <Divider />

        {/* About */}
        <VStack
          as="section"
          id={SECTION_IDS.about}
          gap={5}
          className="scroll-mt-24"
        >
          <VStack gap={1}>
            <Heading level={2} type="display-2">
              About
            </Heading>
            <Text type="supporting" color="secondary">
              Final-year Computer Science · {profile.university}
            </Text>
          </VStack>

          <Grid columns={{ minWidth: 300, max: 2 }} gap={6} align="start">
            <Card padding={5} elevation="none">
              <VStack gap={4} hAlign="start">
                <Heading level={3}>Backend systems</Heading>
                <Text type="body" color="secondary">
                  I focus on the parts of software that run behind the
                  interface: API boundaries, job queues, cluster tooling, and
                  storage layers that remain predictable under real load.
                </Text>
                <HStack gap={2} wrap="wrap">
                  <Button
                    label="Email me"
                    variant="primary"
                    size="sm"
                    icon={<Icon icon={Mail} />}
                    href={`mailto:${profile.email}`}
                  />
                  <Button
                    label="GitHub"
                    variant="secondary"
                    size="sm"
                    icon={<Icon icon={Github} />}
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                  <Button
                    label="LinkedIn"
                    variant="secondary"
                    size="sm"
                    icon={<Icon icon={Linkedin} />}
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                </HStack>
              </VStack>
            </Card>

            <Card padding={4} elevation="none">
              <List hasDividers density="compact">
                {FOCUS_NOTES.map((note) => (
                  <ListItem
                    key={note.title}
                    label={note.title}
                    description={
                      <Text type="supporting" color="secondary">
                        {note.detail}
                      </Text>
                    }
                  />
                ))}
              </List>
            </Card>
          </Grid>
        </VStack>

        <Divider />

        {/* Experience */}
        <VStack
          as="section"
          id={SECTION_IDS.experience}
          gap={5}
          className="scroll-mt-24"
        >
          <VStack gap={1}>
            <Heading level={2} type="display-2">
              Experience
            </Heading>
            <Text type="supporting" color="secondary" hasTabularNumbers>
              {experiences.length} roles · 2 CNCF projects
            </Text>
          </VStack>

          <VStack gap={4}>
            {experiences.map((exp) => (
              <Card
                key={`${exp.company}-${exp.role}`}
                padding={5}
                elevation="none"
              >
                <VStack gap={4}>
                  <Item
                    align="center"
                    startContent={
                      <Avatar
                        src={exp.logo}
                        name={exp.company}
                        shape="rounded"
                        size="md"
                        tooltip={false}
                      />
                    }
                    label={
                      <Heading level={3}>{exp.role}</Heading>
                    }
                    description={
                      <Text type="supporting" color="secondary" hasTabularNumbers>
                        {exp.company} · {exp.duration}
                      </Text>
                    }
                    endContent={
                      exp.certLink ? (
                        <Link href={exp.certLink} isExternalLink type="supporting">
                          {exp.certText ?? "Verified certificate"}
                        </Link>
                      ) : undefined
                    }
                  />

                  <List listStyle="disc" density="compact">
                    {exp.bullets.map((bullet) => (
                      <ListItem
                        key={bullet}
                        label={renderBulletWithLinks(bullet, exp.links)}
                      />
                    ))}
                  </List>

                  {exp.mergedPrs && (
                    <MergedPrTable
                      source={exp.mergedPrs.source}
                      label={exp.mergedPrs.label}
                    />
                  )}
                </VStack>
              </Card>
            ))}
          </VStack>
        </VStack>

        <Divider />

        {/* Skills */}
        <VStack
          as="section"
          id={SECTION_IDS.skills}
          gap={5}
          className="scroll-mt-24"
        >
          <VStack gap={1}>
            <Heading level={2} type="display-2">
              Skills
            </Heading>
            <Text type="supporting" color="secondary" hasTabularNumbers>
              {skills.length} areas · {totalTools} tools
            </Text>
          </VStack>

          <Grid columns={{ minWidth: 260, max: 3 }} gap={4}>
            {skills.map((group) => (
              <Card key={group.title} padding={4} elevation="none">
                <VStack gap={3}>
                  <Heading level={4}>{group.title}</Heading>
                  <HStack gap={1.5} wrap="wrap">
                    {group.items.map((item) => (
                      <Token key={item} label={item} size="sm" />
                    ))}
                  </HStack>
                </VStack>
              </Card>
            ))}
          </Grid>
        </VStack>

        <Divider />

        {/* Projects */}
        <VStack
          as="section"
          id={SECTION_IDS.projects}
          gap={5}
          className="scroll-mt-24"
        >
          <HStack gap={4} hAlign="between" vAlign="end" wrap="wrap">
            <VStack gap={1}>
              <Heading level={2} type="display-2">
                Projects
              </Heading>
              <Text type="supporting" color="secondary" hasTabularNumbers>
                {projects.length} projects · 1 hackathon win
              </Text>
            </VStack>
            <Button
              label="All repositories"
              variant="secondary"
              size="sm"
              endContent={<Icon icon={ArrowUpRight} size="sm" />}
              href={moreProjectsUrl}
              target="_blank"
              rel="noopener noreferrer"
            />
          </HStack>

          <VStack gap={5}>
            {projects.map((p) => (
              <Card key={p.name} padding={5} elevation="none">
                <Grid columns={{ minWidth: 280, max: 2 }} gap={6} align="center">
                  <VStack gap={3} hAlign="start">
                    <VStack gap={1}>
                      <Heading level={3}>{p.name}</Heading>
                      <Text type="supporting" color="secondary">
                        {p.kicker}
                      </Text>
                    </VStack>

                    <Text type="body" color="secondary">
                      {p.description}
                    </Text>

                    <HStack gap={1.5} wrap="wrap">
                      {p.stack.map((tech) => (
                        <Token key={tech} label={tech} size="sm" />
                      ))}
                    </HStack>

                    <HStack gap={2} wrap="wrap" vAlign="center">
                      <Button
                        label="Repository"
                        variant="secondary"
                        size="sm"
                        endContent={<Icon icon={ArrowUpRight} size="sm" />}
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                      {p.award?.links.map((awardLink) => (
                        <Button
                          key={awardLink.label}
                          label={awardLink.label}
                          variant="ghost"
                          size="sm"
                          icon={<Icon icon={Award} size="sm" />}
                          href={awardLink.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      ))}
                    </HStack>

                    {p.demo && <DemoRequest project={p.name} />}
                  </VStack>

                  {p.image && (
                    <Card padding={0} elevation="none">
                      <AspectRatio ratio={3 / 2} fit="cover">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.image}
                          alt={`${p.name} interface`}
                          loading="lazy"
                        />
                      </AspectRatio>
                    </Card>
                  )}
                </Grid>
              </Card>
            ))}
          </VStack>
        </VStack>

        <Divider />

        {/* Writing */}
        <VStack
          as="section"
          id={SECTION_IDS.writing}
          gap={5}
          className="scroll-mt-24"
        >
          <HStack gap={4} hAlign="between" vAlign="end" wrap="wrap">
            <VStack gap={1}>
              <Heading level={2} type="display-2">
                Writing
              </Heading>
              <Text type="supporting" color="secondary" hasTabularNumbers>
                {articles.length} recent articles · Cloud infrastructure & AI
              </Text>
            </VStack>
            <Button
              label="All articles"
              variant="secondary"
              size="sm"
              href="/blog"
            />
          </HStack>

          <Grid columns={{ minWidth: 260, max: 3 }} gap={4}>
            {articles.map((article) => (
              <ClickableCard
                key={article.slug}
                label={article.title}
                href={`/blog/${article.slug}`}
                padding={5}
                elevation="none"
              >
                <VStack gap={3} height="100%" vAlign="between">
                  <VStack gap={2} hAlign="start">
                    <Badge variant="neutral" label={article.category} />
                    <Heading level={3}>{article.title}</Heading>
                    <Text type="supporting" color="secondary" maxLines={3}>
                      {article.excerpt}
                    </Text>
                  </VStack>
                  <Text type="code" color="secondary" hasTabularNumbers>
                    {article.publishedAt} · {article.readTime}
                  </Text>
                </VStack>
              </ClickableCard>
            ))}
          </Grid>
        </VStack>
      </VStack>
    </PortfolioShell>
  );
}
