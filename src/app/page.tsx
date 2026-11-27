import "@/components/expo/expo.css";
import { XP_STORAGE_KEY } from "@/components/expo/expo-data";
import { type XpArticle, XpContent } from "@/components/expo/expo-sections";
import { ExpoShell } from "@/components/expo/expo-shell";
import { BlogRepository } from "@/server/repositories/blog-repository";

export const revalidate = 600;

/* Runs before first paint. Expo mode is the default on desktops; phones and
   small screens always get flat mode, and touch devices (tablets) default to
   flat unless the visitor switched to expo themselves. */
const MODE_SCRIPT = `(function(){try{var m=localStorage.getItem(${JSON.stringify(
  XP_STORAGE_KEY,
)});var small=window.matchMedia('(max-width: 1023px)').matches;var touch=window.matchMedia('(pointer: coarse)').matches;if(small)m='flat';else if(m!=='flat'&&m!=='expo')m=touch?'flat':'expo';document.documentElement.dataset.xp=m}catch(e){document.documentElement.dataset.xp='flat'}})();`;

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
