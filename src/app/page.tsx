import { Geist, Geist_Mono } from "next/font/google";

import "@/components/expo/expo.css";
import { XP_STORAGE_KEY } from "@/components/expo/expo-data";
import { type XpArticle, XpContent } from "@/components/expo/expo-sections";
import { ExpoShell } from "@/components/expo/expo-shell";
import { BlogRepository } from "@/server/repositories/blog-repository";

const sans = Geist({ variable: "--xp-font-sans", subsets: ["latin"], display: "swap" });
const mono = Geist_Mono({ variable: "--xp-font-mono", subsets: ["latin"], display: "swap" });

export const revalidate = 600;

/* Runs before first paint: expo mode by default on desktop, flat on small
   screens, and whatever the visitor last chose otherwise. */
const MODE_SCRIPT = `(function(){try{var m=localStorage.getItem(${JSON.stringify(
  XP_STORAGE_KEY,
)});if(window.matchMedia('(max-width: 1023px)').matches)m='flat';else if(m!=='flat')m='expo';document.documentElement.dataset.xp=m}catch(e){document.documentElement.dataset.xp='flat'}})();`;

async function latestArticles(): Promise<XpArticle[]> {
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
  return (
    <div className={`${sans.variable} ${mono.variable}`}>
      <script dangerouslySetInnerHTML={{ __html: MODE_SCRIPT }} />
      <ExpoShell>
        <XpContent articles={articles} />
      </ExpoShell>
    </div>
  );
}
