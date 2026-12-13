import { BlogListingClient } from "@/components/blog/blog-listing-client";
import { BlogRepository } from "@/server/repositories/blog-repository";

export const dynamic = "force-dynamic";

export default async function BlogListingPage() {
  const blogs = await BlogRepository.findAll();
  return <BlogListingClient initialBlogs={blogs} />;
}
