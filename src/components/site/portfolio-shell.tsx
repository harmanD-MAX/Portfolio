"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { AppShell } from "@astryxdesign/core/AppShell";
import { Button } from "@astryxdesign/core/Button";
import { Center } from "@astryxdesign/core/Center";
import { Icon } from "@astryxdesign/core/Icon";
import { IconButton } from "@astryxdesign/core/IconButton";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { Text } from "@astryxdesign/core/Text";
import { Divider } from "@astryxdesign/core/Divider";
import { TopNav, TopNavHeading, TopNavItem } from "@astryxdesign/core/TopNav";
import { profile } from "@/lib/site-data";

export type PortfolioNavKey =
  | "home"
  | "experience"
  | "projects"
  | "writing";

export function PortfolioShell({
  children,
  activeNav = "home",
  footerEnd,
}: {
  children: React.ReactNode;
  activeNav?: PortfolioNavKey;
  footerEnd?: React.ReactNode;
}) {
  return (
    <AppShell
      height="auto"
      variant="surface"
      contentPadding={6}
      topNav={
        <TopNav
          label="Primary navigation"
          heading={
            <TopNavHeading
              heading="harman"
              headingHref="/"
            />
          }
          startContent={
            <>
              <TopNavItem
                label="Overview"
                href="/#home"
                isSelected={activeNav === "home"}
              />
              <TopNavItem
                label="Experience"
                href="/#experience"
                isSelected={activeNav === "experience"}
              />
              <TopNavItem
                label="Projects"
                href="/#projects"
                isSelected={activeNav === "projects"}
              />
              <TopNavItem
                label="Writing"
                href="/blog"
                isSelected={activeNav === "writing"}
              />
            </>
          }
          endContent={
            <HStack gap={2} vAlign="center">
              <IconButton
                label="GitHub"
                icon={<Icon icon={Github} />}
                variant="ghost"
                size="sm"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                tooltip="GitHub"
              />
              <IconButton
                label="LinkedIn"
                icon={<Icon icon={Linkedin} />}
                variant="ghost"
                size="sm"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                tooltip="LinkedIn"
              />
              <Button
                label="Email"
                variant="primary"
                size="sm"
                icon={<Icon icon={Mail} />}
                href={`mailto:${profile.email}`}
              />
            </HStack>
          }
        />
      }
    >
      <Center>
        <VStack gap={8} maxWidth={1080} width="100%" paddingBlock={6}>
          {children}

          <Divider />

          <HStack
            as="footer"
            gap={4}
            vAlign="center"
            hAlign="between"
            wrap="wrap"
            paddingBlockEnd={4}
          >
            <VStack maxWidth={640}>
              <Text type="supporting" color="secondary">
                {profile.hindiQuote}
              </Text>
            </VStack>
            {footerEnd}
          </HStack>
        </VStack>
      </Center>
    </AppShell>
  );
}
