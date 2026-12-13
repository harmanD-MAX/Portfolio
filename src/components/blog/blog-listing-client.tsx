"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, PenLine } from "lucide-react";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { ClickableCard } from "@astryxdesign/core/ClickableCard";
import { Divider } from "@astryxdesign/core/Divider";
import { EmptyState } from "@astryxdesign/core/EmptyState";
import { Grid } from "@astryxdesign/core/Grid";
import { Icon } from "@astryxdesign/core/Icon";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { StackItem } from "@astryxdesign/core/Stack";
import { Tab, TabList } from "@astryxdesign/core/TabList";
import { Heading, Text } from "@astryxdesign/core/Text";
import { TextInput } from "@astryxdesign/core/TextInput";
import { Token } from "@astryxdesign/core/Token";
import { AuthorAuthModal } from "@/components/blog/author-auth-modal";
import type { BlogEntity } from "@/server/repositories/blog-repository";

const CATEGORIES = [
  "All",
  "Algorithms",
  "Distributed Systems",
  "Backend Architecture",
  "System Design",
  "Cloud Infrastructure",
  "Generative AI",
];

export function BlogListingClient({
  initialBlogs = [],
}: {
  initialBlogs: BlogEntity[];
}) {
  const router = useRouter();
  const [blogs, setBlogs] = useState<BlogEntity[]>(initialBlogs);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  useEffect(() => {
    setBlogs(initialBlogs);
  }, [initialBlogs]);

  const handleWriteClick = () => {
    const key =
      typeof window !== "undefined"
        ? localStorage.getItem("harman_author_key") ||
          sessionStorage.getItem("harman_author_key")
        : null;
    if (key) {
      router.push("/blog/write");
    } else {
      setIsAuthModalOpen(true);
    }
  };

  const filteredBlogs = blogs.filter((blog) => {
    if (activeCategory !== "All" && blog.category !== activeCategory) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const inTitle = blog.title.toLowerCase().includes(q);
      const inExcerpt = blog.excerpt?.toLowerCase().includes(q);
      const inTags = blog.tags?.some((t) => t.toLowerCase().includes(q));
      if (!inTitle && !inExcerpt && !inTags) return false;
    }
    return true;
  });

  return (
    <>
      <VStack gap={6} paddingBlockStart={4}>
        <HStack gap={4} hAlign="between" vAlign="end" wrap="wrap">
          <VStack gap={2} maxWidth={680}>
            <Text type="supporting" color="secondary">
              Journal · Engineering & Systems
            </Text>
            <Heading level={1} type="display-1">
              Technical writing
            </Heading>
            <Text type="large" color="secondary">
              Notes on cloud infrastructure, Kubernetes scheduling, service
              meshes, and serving AI workloads at scale.
            </Text>
          </VStack>

          <Button
            label="Write article"
            variant="primary"
            icon={<Icon icon={PenLine} />}
            onClick={handleWriteClick}
          />
        </HStack>

        <Divider />

        <HStack gap={4} hAlign="between" vAlign="center" wrap="wrap">
          <StackItem size="fill">
            <TabList
              value={activeCategory}
              onChange={setActiveCategory}
              size="sm"
              edge="bleed"
            >
              {CATEGORIES.map((cat) => (
                <Tab key={cat} value={cat} label={cat} />
              ))}
            </TabList>
          </StackItem>

          <TextInput
            type="search"
            size="sm"
            label="Search articles"
            isLabelHidden
            startIcon="search"
            placeholder="Search articles"
            hasClear
            value={searchQuery}
            onChange={setSearchQuery}
            width={280}
          />
        </HStack>

        {filteredBlogs.length === 0 ? (
          <EmptyState
            title="No articles match your filter"
            description="Adjust the search query or pick another category"
            actions={
              <Button
                label="Reset filters"
                variant="secondary"
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                }}
              />
            }
          />
        ) : (
          <Grid columns={{ minWidth: 320, max: 2 }} gap={4}>
            {filteredBlogs.map((blog) => (
              <ClickableCard
                key={blog.id}
                label={blog.title}
                href={`/blog/${blog.slug}`}
                padding={5}
                elevation="none"
              >
                <VStack gap={4} height="100%" vAlign="between">
                  <VStack gap={3} hAlign="start">
                    <HStack gap={2} hAlign="between" vAlign="center" width="100%">
                      <Badge variant="neutral" label={blog.category} />
                      <Text type="code" color="secondary" hasTabularNumbers>
                        {blog.readTime} · {blog.publishedAt}
                      </Text>
                    </HStack>

                    <Heading level={2}>{blog.title}</Heading>

                    {blog.excerpt && (
                      <Text type="body" color="secondary" maxLines={3}>
                        {blog.excerpt}
                      </Text>
                    )}

                    {blog.tags && blog.tags.length > 0 && (
                      <HStack gap={1.5} wrap="wrap">
                        {blog.tags.map((tag) => (
                          <Token key={tag} label={tag} size="sm" />
                        ))}
                      </HStack>
                    )}
                  </VStack>

                  <HStack
                    gap={2}
                    hAlign="between"
                    vAlign="center"
                    width="100%"
                  >
                    <Text type="code" color="secondary">
                      harman
                    </Text>
                    <HStack gap={1} vAlign="center">
                      <Text type="supporting" weight="medium">
                        Read article
                      </Text>
                      <Icon icon={ArrowUpRight} size="sm" />
                    </HStack>
                  </HStack>
                </VStack>
              </ClickableCard>
            ))}
          </Grid>
        )}
      </VStack>

      <AuthorAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={() => {
          router.push("/blog/write");
        }}
        actionTitle="Write article access"
      />
    </>
  );
}
