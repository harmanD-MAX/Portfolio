"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowDownUp, GitMerge } from "lucide-react";
import { Badge } from "@astryxdesign/core/Badge";
import { Banner } from "@astryxdesign/core/Banner";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { EmptyState } from "@astryxdesign/core/EmptyState";
import { Icon } from "@astryxdesign/core/Icon";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { Link } from "@astryxdesign/core/Link";
import { List, ListItem } from "@astryxdesign/core/List";
import { ScrollableArea } from "@astryxdesign/core/ScrollableArea";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { StackItem } from "@astryxdesign/core/Stack";
import { Text } from "@astryxdesign/core/Text";
import { TextInput } from "@astryxdesign/core/TextInput";
import { Token } from "@astryxdesign/core/Token";
import type { MergedPr } from "@/server/github-prs";

type Payload = { prs: MergedPr[] | null; allPrsUrl?: string };

const VISIBLE_ROWS = 3;
const SCROLL_VIEWPORT_HEIGHT = 232;

function formatDate(iso: string) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function MergedPrTable({
  source,
  label,
}: {
  source: string;
  label: string;
}) {
  const [data, setData] = useState<Payload | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [newestFirst, setNewestFirst] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/github-prs?source=${encodeURIComponent(source)}`)
      .then((r) => r.json())
      .then((d: Payload) => {
        if (cancelled) return;
        if (!d.prs) setFailed(true);
        setData(d);
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [source]);

  const rows = useMemo(() => {
    const prs = data?.prs ?? [];
    const q = query.trim().toLowerCase();
    const filtered = q
      ? prs.filter(
          (pr) =>
            pr.title.toLowerCase().includes(q) ||
            pr.repo.toLowerCase().includes(q) ||
            String(pr.number).includes(q) ||
            pr.labels.some((l) => l.name.toLowerCase().includes(q)),
        )
      : prs;
    return newestFirst ? filtered : [...filtered].reverse();
  }, [data, query, newestFirst]);

  const total = data?.prs?.length ?? 0;

  return (
    <Card padding={4} elevation="none">
      <VStack gap={3}>
        <HStack gap={3} hAlign="between" vAlign="center" wrap="wrap">
          <HStack gap={2} vAlign="center">
            <Icon icon={GitMerge} size="sm" color="secondary" />
            <Text type="label">Merged PRs · {label}</Text>
            {data?.prs && <Badge variant="neutral" label={String(total)} />}
          </HStack>
          {data?.allPrsUrl && (
            <Link href={data.allPrsUrl} isExternalLink type="supporting">
              All on GitHub
            </Link>
          )}
        </HStack>

        {total > 0 && (
          <HStack gap={2} vAlign="center">
            <StackItem size="fill">
              <TextInput
                type="search"
                size="sm"
                label="Filter merged pull requests"
                isLabelHidden
                startIcon="search"
                placeholder="Filter by title, label, or number"
                hasClear
                value={query}
                onChange={setQuery}
                width="100%"
              />
            </StackItem>
            <Button
              label={newestFirst ? "Newest" : "Oldest"}
              variant="ghost"
              size="sm"
              icon={<Icon icon={ArrowDownUp} />}
              onClick={() => setNewestFirst((v) => !v)}
            />
          </HStack>
        )}

        {!data && !failed && (
          <VStack gap={2} aria-busy="true" aria-label="Loading pull requests">
            <Skeleton height={18} index={0} />
            <Skeleton height={18} index={1} />
            <Skeleton height={18} index={2} />
          </VStack>
        )}

        {failed && (
          <Banner
            status="warning"
            title="GitHub pull requests unavailable"
            description="See the full list directly on GitHub"
          />
        )}

        {data?.prs && total === 0 && (
          <EmptyState
            title="No merged pull requests yet"
            description="Open contributions will appear here once merged"
            isCompact
          />
        )}

        {total > 0 && rows.length === 0 && (
          <EmptyState
            title={`No pull requests match "${query}"`}
            isCompact
          />
        )}

        {rows.length > 0 && (
          <ScrollableArea
            axis="block"
            label={`Merged pull requests for ${label}`}
            height={rows.length > VISIBLE_ROWS ? SCROLL_VIEWPORT_HEIGHT : undefined}
            overscroll="contain"
          >
            <List hasDividers density="compact" edge="flush">
              {rows.map((pr) => (
                <ListItem
                  key={pr.url}
                  itemKey={pr.url}
                  align="start"
                  label={
                    <Link
                      href={pr.url}
                      isExternalLink
                      color="primary"
                      weight="medium"
                    >
                      {pr.title}
                    </Link>
                  }
                  description={
                    <HStack gap={1.5} wrap="wrap" vAlign="center">
                      <Text type="code" color="secondary" hasTabularNumbers>
                        {pr.repo.split("/")[1]}#{pr.number}
                      </Text>
                      {pr.labels.slice(0, 3).map((l) => (
                        <Token key={l.name} label={l.name} size="sm" />
                      ))}
                    </HStack>
                  }
                  endContent={
                    <Text
                      type="code"
                      color="secondary"
                      hasTabularNumbers
                      textWrap="nowrap"
                    >
                      {formatDate(pr.mergedAt)}
                    </Text>
                  }
                />
              ))}
            </List>
          </ScrollableArea>
        )}
      </VStack>
    </Card>
  );
}
