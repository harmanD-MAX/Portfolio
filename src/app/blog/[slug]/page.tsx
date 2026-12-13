import { notFound } from "next/navigation";
import { Center } from "@astryxdesign/core/Center";
import { VStack } from "@astryxdesign/core/Layout";
import { BlogArticleView } from "@/components/blog/blog-renderer";
import { BlogRepository } from "@/server/repositories/blog-repository";

export const dynamic = "force-dynamic";
export const revalidate = 0;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const blog = await BlogRepository.findBySlugOrId(slug);

  if (!blog) {
    notFound();
  }

  return (
    <Center>
      <VStack maxWidth={780} width="100%">
        <BlogArticleView blog={blog} />
      </VStack>
    </Center>
  );
}
