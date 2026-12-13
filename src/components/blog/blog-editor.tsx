"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Bold,
  ChevronLeft,
  Code,
  Columns,
  Edit3,
  Eye,
  Heading1,
  Heading2,
  Heading3,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  Quote,
  Redo,
  Save,
  Send,
  Undo,
} from "lucide-react";
import { Banner } from "@astryxdesign/core/Banner";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid } from "@astryxdesign/core/Grid";
import { Icon } from "@astryxdesign/core/Icon";
import { IconButton } from "@astryxdesign/core/IconButton";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
import { Selector } from "@astryxdesign/core/Selector";
import { Heading, Text } from "@astryxdesign/core/Text";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";
import { AuthorAuthModal } from "@/components/blog/author-auth-modal";
import { BlogContentRenderer } from "@/components/blog/blog-renderer";
import type { BlogEntity } from "@/server/repositories/blog-repository";

interface BlogEditorProps {
  initialBlog?: BlogEntity;
  isEditing?: boolean;
}

const CATEGORIES = [
  "Algorithms",
  "Distributed Systems",
  "Backend Architecture",
  "System Design",
  "Cloud Infrastructure",
  "Generative AI",
];

const STARTER_CONTENT = `## Introduction

Write technical notes, architecture breakdowns, or code walkthroughs here.

### 1. Problem and constraints

Describe the workload, failure modes, and invariants.

\`\`\`cpp
#include <iostream>

void solve() {
    std::cout << "Hello from harman_" << std::endl;
}
\`\`\`

### 2. Takeaways

- Systematic pattern recognition
- Cache locality and predictable latency`;

export function BlogEditor({ initialBlog, isEditing = false }: BlogEditorProps) {
  const router = useRouter();

  const [authorToken, setAuthorToken] = useState<string | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [pendingPublishStatus, setPendingPublishStatus] = useState<
    boolean | null
  >(null);

  const getStoredToken = () => {
    if (authorToken) return authorToken;
    if (typeof window === "undefined") return null;
    return (
      localStorage.getItem("harman_author_key") ||
      sessionStorage.getItem("harman_author_key")
    );
  };

  const [title, setTitle] = useState(initialBlog?.title || "");
  const [slug, setSlug] = useState(initialBlog?.slug || "");
  const [excerpt, setExcerpt] = useState(initialBlog?.excerpt || "");
  const [category, setCategory] = useState(
    initialBlog?.category || "Algorithms",
  );
  const [tagsInput, setTagsInput] = useState(
    initialBlog?.tags.join(", ") || "Algorithms, System Design",
  );
  const [content, setContent] = useState(
    initialBlog?.content || STARTER_CONTENT,
  );

  const [viewMode, setViewMode] = useState<"edit" | "preview" | "split">(
    "split",
  );
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "error" | "info" | "success";
    text: string;
  } | null>(null);

  const [history, setHistory] = useState<string[]>([
    initialBlog?.content || STARTER_CONTENT,
  ]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const pushHistory = (newContent: string) => {
    const newHist = history.slice(0, historyIndex + 1);
    newHist.push(newContent);
    setHistory(newHist);
    setHistoryIndex(newHist.length - 1);
    setContent(newContent);
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      setContent(history[historyIndex - 1]);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
      setContent(history[historyIndex + 1]);
    }
  };

  const insertFormatting = (
    prefix: string,
    suffix = "",
    defaultText = "",
  ) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const currentText = textarea.value;
    const selectedText = currentText.substring(start, end) || defaultText;
    const replacement = `${prefix}${selectedText}${suffix}`;

    const newContent =
      currentText.substring(0, start) +
      replacement +
      currentText.substring(end);

    pushHistory(newContent);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(
        start + prefix.length,
        start + prefix.length + selectedText.length,
      );
    }, 50);
  };

  const triggerSaveWithAuthCheck = (publishDraft: boolean) => {
    const token = getStoredToken();
    if (!token) {
      setPendingPublishStatus(publishDraft);
      setIsAuthModalOpen(true);
      return;
    }
    executeSave(publishDraft, token);
  };

  const executeSave = async (publishDraft: boolean, token: string) => {
    if (!title.trim()) {
      setStatusMessage({ type: "error", text: "Title is required" });
      return;
    }
    if (!content.trim()) {
      setStatusMessage({ type: "error", text: "Article content is required" });
      return;
    }

    setIsSaving(true);
    setStatusMessage({ type: "info", text: "Saving article" });

    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const generatedSlug =
      slug.trim() ||
      title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

    const wordCount = content.split(/\s+/).length;
    const readTime = `${Math.max(1, Math.ceil(wordCount / 200))} min read`;

    const payload = {
      title,
      slug: generatedSlug,
      excerpt: excerpt || content.slice(0, 160).replace(/[#*`_]/g, ""),
      content,
      category,
      tags,
      readTime,
      isDraft: publishDraft,
      author: {
        name: "Harmanpreet Singh",
        signature: "Harman",
        role: "Backend & Distributed Systems Engineer",
      },
    };

    try {
      const url =
        isEditing && initialBlog?.slug
          ? `/api/blogs/${initialBlog.slug}`
          : "/api/blogs";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          "x-author-key": token,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (data.success) {
        const targetSlug = data.blog?.slug || generatedSlug;
        setStatusMessage({ type: "success", text: "Article saved" });
        router.refresh();
        window.location.href = `/blog/${targetSlug}`;
      } else {
        setIsSaving(false);
        if (res.status === 401) {
          setIsAuthModalOpen(true);
          setPendingPublishStatus(publishDraft);
        }
        setStatusMessage({
          type: "error",
          text: data.error || "Failed to save article",
        });
      }
    } catch {
      setIsSaving(false);
      setStatusMessage({
        type: "error",
        text: "Unable to communicate with server",
      });
    }
  };

  const handleAuthSuccess = (token: string) => {
    setAuthorToken(token);
    if (pendingPublishStatus !== null) {
      executeSave(pendingPublishStatus, token);
      setPendingPublishStatus(null);
    }
  };

  return (
    <>
      <VStack gap={6} paddingBlockStart={2}>
        <HStack gap={3} hAlign="between" vAlign="center" wrap="wrap">
          <HStack gap={3} vAlign="center">
            <Button
              label="Articles"
              href="/blog"
              variant="ghost"
              size="sm"
              icon={<Icon icon={ChevronLeft} />}
            />
            <Heading level={1} type="display-3">
              {isEditing ? "Edit article" : "Write article"}
            </Heading>
          </HStack>

          <HStack gap={2} vAlign="center" wrap="wrap">
            <SegmentedControl
              label="Editor view mode"
              value={viewMode}
              onChange={(v) => setViewMode(v as "edit" | "preview" | "split")}
              size="sm"
            >
              <SegmentedControlItem
                value="edit"
                label="Edit"
                icon={<Icon icon={Edit3} size="sm" />}
              />
              <SegmentedControlItem
                value="split"
                label="Split"
                icon={<Icon icon={Columns} size="sm" />}
              />
              <SegmentedControlItem
                value="preview"
                label="Preview"
                icon={<Icon icon={Eye} size="sm" />}
              />
            </SegmentedControl>

            <Button
              label="Save draft"
              variant="secondary"
              size="sm"
              icon={<Icon icon={Save} />}
              isLoading={isSaving}
              onClick={() => triggerSaveWithAuthCheck(true)}
            />
            <Button
              label={isEditing ? "Update" : "Publish"}
              variant="primary"
              size="sm"
              icon={<Icon icon={Send} />}
              isLoading={isSaving}
              onClick={() => triggerSaveWithAuthCheck(false)}
            />
          </HStack>
        </HStack>

        {statusMessage && (
          <Banner status={statusMessage.type} title={statusMessage.text} />
        )}

        <Card padding={5} elevation="none">
          <VStack gap={4}>
            <Grid columns={{ minWidth: 260, max: 2 }} gap={4}>
              <TextInput
                label="Title"
                placeholder="Article title"
                isRequired
                value={title}
                onChange={setTitle}
                width="100%"
              />
              <TextInput
                label="Slug"
                placeholder="url-slug"
                isOptional
                value={slug}
                onChange={setSlug}
                width="100%"
              />
            </Grid>

            <Grid columns={{ minWidth: 260, max: 2 }} gap={4}>
              <Selector
                label="Category"
                options={CATEGORIES}
                value={category}
                onChange={(val) => {
                  if (val) setCategory(val);
                }}
                width="100%"
              />
              <TextInput
                label="Tags"
                placeholder="Go, Kubernetes, Distributed Systems"
                isOptional
                value={tagsInput}
                onChange={setTagsInput}
                width="100%"
              />
            </Grid>

            <TextInput
              label="Summary"
              placeholder="Short summary for cards and social previews"
              isOptional
              value={excerpt}
              onChange={setExcerpt}
              width="100%"
            />
          </VStack>
        </Card>

        <Card padding={4} elevation="none">
          <VStack gap={4}>
            <HStack gap={1} vAlign="center" wrap="wrap">
              <IconButton
                label="Undo"
                icon={<Icon icon={Undo} />}
                variant="ghost"
                size="sm"
                isDisabled={historyIndex <= 0}
                onClick={handleUndo}
              />
              <IconButton
                label="Redo"
                icon={<Icon icon={Redo} />}
                variant="ghost"
                size="sm"
                isDisabled={historyIndex >= history.length - 1}
                onClick={handleRedo}
              />
              <Divider orientation="vertical" />
              <IconButton
                label="Heading 1"
                icon={<Icon icon={Heading1} />}
                variant="ghost"
                size="sm"
                onClick={() => insertFormatting("# ", "", "Heading")}
              />
              <IconButton
                label="Heading 2"
                icon={<Icon icon={Heading2} />}
                variant="ghost"
                size="sm"
                onClick={() => insertFormatting("## ", "", "Section")}
              />
              <IconButton
                label="Heading 3"
                icon={<Icon icon={Heading3} />}
                variant="ghost"
                size="sm"
                onClick={() => insertFormatting("### ", "", "Subsection")}
              />
              <IconButton
                label="Bold"
                icon={<Icon icon={Bold} />}
                variant="ghost"
                size="sm"
                onClick={() => insertFormatting("**", "**", "bold")}
              />
              <IconButton
                label="Italic"
                icon={<Icon icon={Italic} />}
                variant="ghost"
                size="sm"
                onClick={() => insertFormatting("*", "*", "italic")}
              />
              <IconButton
                label="Code block"
                icon={<Icon icon={Code} />}
                variant="ghost"
                size="sm"
                onClick={() => insertFormatting("\n```ts\n", "\n```\n", "code")}
              />
              <IconButton
                label="Bullet list"
                icon={<Icon icon={List} />}
                variant="ghost"
                size="sm"
                onClick={() => insertFormatting("- ", "", "Item")}
              />
              <IconButton
                label="Numbered list"
                icon={<Icon icon={ListOrdered} />}
                variant="ghost"
                size="sm"
                onClick={() => insertFormatting("1. ", "", "Item")}
              />
              <IconButton
                label="Blockquote"
                icon={<Icon icon={Quote} />}
                variant="ghost"
                size="sm"
                onClick={() => insertFormatting("> ", "", "Quote")}
              />
              <IconButton
                label="Link"
                icon={<Icon icon={Link2} />}
                variant="ghost"
                size="sm"
                onClick={() => insertFormatting("[", "](https://)", "label")}
              />
              <IconButton
                label="Divider"
                icon={<Icon icon={Minus} />}
                variant="ghost"
                size="sm"
                onClick={() => insertFormatting("\n---\n")}
              />
            </HStack>

            <Divider />

            <Grid
              columns={viewMode === "split" ? { minWidth: 320, max: 2 } : 1}
              gap={5}
              align="start"
            >
              {(viewMode === "edit" || viewMode === "split") && (
                <TextArea
                  ref={textareaRef}
                  label="Markdown content"
                  isLabelHidden
                  rows={24}
                  value={content}
                  onChange={pushHistory}
                  width="100%"
                />
              )}

              {(viewMode === "preview" || viewMode === "split") && (
                <Card padding={5} elevation="none">
                  <VStack gap={4}>
                    <Text type="supporting" color="secondary">
                      Live preview
                    </Text>
                    <Divider />
                    <BlogContentRenderer content={content} />
                  </VStack>
                </Card>
              )}
            </Grid>
          </VStack>
        </Card>
      </VStack>

      <AuthorAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
        actionTitle={
          isEditing ? "Update article access" : "Publish article access"
        }
      />
    </>
  );
}
