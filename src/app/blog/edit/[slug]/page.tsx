"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { EmptyState } from "@astryxdesign/core/EmptyState";
import { VStack } from "@astryxdesign/core/Layout";
import { Skeleton } from "@astryxdesign/core/Skeleton";
import { BlogEditor } from "@/components/blog/blog-editor";
import type { BlogEntity } from "@/server/repositories/blog-repository";

export default function EditBlogPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;

  const [blog, setBlog] = useState<BlogEntity | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchBlog() {
      if (!slug) return;
      try {
        const res = await fetch(`/api/blogs/${slug}`);
        const data = await res.json();
        if (data.success && data.blog) {
          setBlog(data.blog);
        } else {
          router.push("/blog");
        }
      } catch (err) {
        console.error("Failed to load blog for editing:", err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchBlog();
  }, [slug, router]);

  if (isLoading) {
    return (
      <VStack gap={3} paddingBlock={8} aria-busy="true" aria-label="Loading article">
        <Skeleton height={32} width="60%" index={0} />
        <Skeleton height={20} width="40%" index={1} />
        <Skeleton height={320} index={2} />
      </VStack>
    );
  }

  if (!blog) {
    return (
      <EmptyState
        title="Article not found"
        description="The requested article could not be loaded"
      />
    );
  }

  return <BlogEditor initialBlog={blog} isEditing={true} />;
}
