import {
  PortfolioHome,
  type PortfolioArticle,
} from "@/components/site/portfolio-home";
import { BlogRepository } from "@/server/repositories/blog-repository";

export const revalidate = 600;

async function latestArticles(): Promise<PortfolioArticle[]> {
  try {
    const blogs = await BlogRepository.findAll();
    return blogs.slice(0, 3).map((b) => ({
      slug: b.slug,
      title: b.title,
      excerpt: b.excerpt,
      category: b.category,
      readTime: b.readTime,
      publishedAt: b.publishedAt,
    }));
  } catch {
    return [];
  }
}

export default async function Home() {
  const articles = await latestArticles();
  return <PortfolioHome articles={articles} />;
}
