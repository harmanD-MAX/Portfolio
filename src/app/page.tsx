import "@/components/expo/expo.css";
import { XP_STORAGE_KEY } from "@/components/expo/expo-data";
import { type XpArticle, XpContent } from "@/components/expo/expo-sections";
import { ExpoShell } from "@/components/expo/expo-shell";
import { BlogRepository } from "@/server/repositories/blog-repository";

export const revalidate = 600;

/* Runs before first paint. Flat mode is the default everywhere; expo mode
   only when the visitor has switched to it (remembered), and never on phones
   or small screens. */
const MODE_SCRIPT = `(function(){try{var m=localStorage.getItem(${JSON.stringify(
  XP_STORAGE_KEY,
)});var small=window.matchMedia('(max-width: 1023px)').matches;document.documentElement.dataset.xp=(!small&&m==='expo')?'expo':'flat';if(m)document.documentElement.dataset.xpTried='1'}catch(e){document.documentElement.dataset.xp='flat'}})();`;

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
    <div>
      <script dangerouslySetInnerHTML={{ __html: MODE_SCRIPT }} />
      <ExpoShell>
        <XpContent articles={articles} />
      </ExpoShell>
    </div>
  );
}
