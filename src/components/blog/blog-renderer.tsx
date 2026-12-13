"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, Edit3, Eye, Heart, Share2, Trash2 } from "lucide-react";
import { AlertDialog } from "@astryxdesign/core/AlertDialog";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Divider } from "@astryxdesign/core/Divider";
import { Icon } from "@astryxdesign/core/Icon";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { Markdown } from "@astryxdesign/core/Markdown";
import { Heading, Text } from "@astryxdesign/core/Text";
import { useToast } from "@astryxdesign/core/Toast";
import { Token } from "@astryxdesign/core/Token";
import { AuthorAuthModal } from "@/components/blog/author-auth-modal";
import type { BlogEntity } from "@/server/repositories/blog-repository";

export function BlogContentRenderer({ content }: { content: string }) {
  return (
    <Markdown contentWidth="100%" headingLevelStart={2} autolink="gfm">
      {content}
    </Markdown>
  );
}

export function BlogArticleView({ blog }: { blog: BlogEntity }) {
  const router = useRouter();
  const showToast = useToast();
  const [likesCount, setLikesCount] = useState(blog.likes || 0);
  const [viewsCount, setViewsCount] = useState(blog.views || 0);
  const [hasLiked, setHasLiked] = useState(false);
  const [isLiking, setIsLiking] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<"edit" | "delete" | null>(
    null,
  );
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const viewRecordedRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const storedLike = localStorage.getItem(`liked_blog_${blog.slug}`);
    if (storedLike === "true") {
      setHasLiked(true);
    }

    const viewKey = `viewed_blog_${blog.slug}`;
    const alreadyViewed = localStorage.getItem(viewKey);

    if (!alreadyViewed && !viewRecordedRef.current) {
      viewRecordedRef.current = true;
      localStorage.setItem(viewKey, "true");

      fetch(`/api/blogs/${blog.slug}/view`, { method: "POST" })
        .then((res) => res.json())
        .then((data) => {
          if (data.success && typeof data.views === "number") {
            setViewsCount(data.views);
          }
        })
        .catch(() => {});
    }
  }, [blog.slug]);

  const handleToggleLike = async () => {
    if (isLiking) return;
    const newLiked = !hasLiked;
    const nextCount = Math.max(0, likesCount + (newLiked ? 1 : -1));

    setHasLiked(newLiked);
    setLikesCount(nextCount);

    if (typeof window !== "undefined") {
      localStorage.setItem(
        `liked_blog_${blog.slug}`,
        newLiked ? "true" : "false",
      );
    }

    setIsLiking(true);
    try {
      const res = await fetch(`/api/blogs/${blog.slug}/like`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: newLiked ? "like" : "unlike" }),
      });
      const data = await res.json();
      if (data.success && typeof data.likes === "number") {
        setLikesCount(data.likes);
      }
    } catch (err) {
      console.error("Failed to sync like:", err);
    } finally {
      setIsLiking(false);
    }
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      showToast({
        body: "Article link copied to clipboard",
        type: "info",
        isAutoHide: true,
        autoHideDuration: 2500,
      });
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const getStoredAuthorKey = () => {
    if (typeof window === "undefined") return null;
    return (
      localStorage.getItem("harman_author_key") ||
      sessionStorage.getItem("harman_author_key")
    );
  };

  const handleEditClick = () => {
    const authorKey = getStoredAuthorKey();
    if (authorKey) {
      router.push(`/blog/edit/${blog.slug}`);
    } else {
      setPendingAction("edit");
      setIsAuthModalOpen(true);
    }
  };

  const handleDeleteClick = () => {
    const authorKey = getStoredAuthorKey();
    if (authorKey) {
      setIsDeleteModalOpen(true);
    } else {
      setPendingAction("delete");
      setIsAuthModalOpen(true);
    }
  };

  const executeDelete = async (token?: string) => {
    const keyToUse = token || getStoredAuthorKey() || "";
    if (!keyToUse) {
      setPendingAction("delete");
      setIsAuthModalOpen(true);
      return;
    }

    setIsDeleting(true);
    try {
      const res = await fetch(`/api/blogs/${blog.slug}`, {
        method: "DELETE",
        headers: {
          "x-author-key": keyToUse,
        },
      });
      const data = await res.json();
      if (data.success) {
        window.location.replace("/blog");
      } else {
        showToast({
          body: data.error || "Failed to delete article",
          type: "error",
          isAutoHide: true,
          autoHideDuration: 3500,
        });
        setIsDeleting(false);
      }
    } catch {
      showToast({
        body: "Error deleting article",
        type: "error",
        isAutoHide: true,
        autoHideDuration: 3500,
      });
      setIsDeleting(false);
    }
  };

  const handleAuthSuccess = () => {
    if (pendingAction === "edit") {
      router.push(`/blog/edit/${blog.slug}`);
    } else if (pendingAction === "delete") {
      setIsDeleteModalOpen(true);
    }
  };

  return (
    <>
      <VStack as="article" gap={6} width="100%">
        <HStack hAlign="start">
          <Button
            label="All articles"
            href="/blog"
            variant="ghost"
            size="sm"
            icon={<Icon icon={ChevronLeft} />}
          />
        </HStack>

        <VStack gap={4}>
          <HStack gap={3} hAlign="between" vAlign="center" wrap="wrap">
            <HStack gap={2} vAlign="center" wrap="wrap">
              <Badge variant="neutral" label={blog.category} />
              <Text type="code" color="secondary" hasTabularNumbers>
                {blog.readTime} · {blog.publishedAt}
              </Text>
            </HStack>

            <HStack gap={2} vAlign="center">
              <Button
                label="Edit"
                variant="ghost"
                size="sm"
                icon={<Icon icon={Edit3} />}
                onClick={handleEditClick}
              />
              <Button
                label="Delete"
                variant="ghost"
                size="sm"
                icon={<Icon icon={Trash2} />}
                onClick={handleDeleteClick}
              />
              <Button
                label={copiedLink ? "Copied" : "Share"}
                variant="secondary"
                size="sm"
                icon={<Icon icon={Share2} />}
                onClick={handleShare}
              />
            </HStack>
          </HStack>

          <Heading level={1} type="display-2">
            {blog.title}
          </Heading>

          {blog.excerpt && (
            <Text type="large" color="secondary">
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

        <Divider />

        <BlogContentRenderer content={blog.content} />

        <Divider />

        <Card padding={5} elevation="none">
          <HStack gap={4} hAlign="between" vAlign="center" wrap="wrap">
            <VStack gap={1}>
              <Text type="label">{blog.author.name || "Harmanpreet Singh"}</Text>
              <Text type="supporting" color="secondary">
                {blog.author.role}
              </Text>
            </VStack>

            <HStack gap={3} vAlign="center">
              <HStack gap={1.5} vAlign="center">
                <Icon icon={Eye} size="sm" color="secondary" />
                <Text type="code" color="secondary" hasTabularNumbers>
                  {viewsCount.toLocaleString()}{" "}
                  {viewsCount === 1 ? "view" : "views"}
                </Text>
              </HStack>

              <Button
                label={hasLiked ? `Liked (${likesCount})` : `Like (${likesCount})`}
                variant={hasLiked ? "primary" : "secondary"}
                size="sm"
                icon={<Icon icon={Heart} />}
                onClick={handleToggleLike}
                isDisabled={isLiking}
              />
            </HStack>
          </HStack>
        </Card>
      </VStack>

      <AlertDialog
        isOpen={isDeleteModalOpen}
        onOpenChange={setIsDeleteModalOpen}
        title="Delete article"
        description={`Permanently delete "${blog.title}"? This action cannot be undone.`}
        actionLabel="Delete article"
        actionVariant="destructive"
        isActionLoading={isDeleting}
        onAction={() => executeDelete()}
      />

      <AuthorAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
        actionTitle={
          pendingAction === "edit"
            ? "Edit article access"
            : "Delete article access"
        }
      />
    </>
  );
}
