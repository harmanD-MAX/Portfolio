import "@/components/expo/expo.css";
import { SiteTopBar } from "@/components/expo/site-topbar";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="xp xp-plain">
      <SiteTopBar />
      <div className="xp-plain-main">{children}</div>
    </div>
  );
}
