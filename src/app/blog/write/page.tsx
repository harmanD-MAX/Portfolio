"use client";

import { BlogEditor } from "@/components/blog/blog-editor";

export default function WriteBlogPage() {
  return (
    <>

      <main className="relative z-10 flex min-h-[calc(100dvh-64px)] flex-col">
        <div className="page-wrap py-10 md:py-16">
          <BlogEditor isEditing={false} />
        </div>
      </main>
    </>
  );
}
