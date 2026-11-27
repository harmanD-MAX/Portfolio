import Link from "next/link";
import { Github } from "lucide-react";

import { profile } from "@/lib/site-data";

/** Top bar for pages outside the home page (blog), matching the home page's. */
export function SiteTopBar() {
  return (
    <header className="xp-top xp-top-solid">
      <Link href="/" className="xp-brand" aria-label="Portfolio home">
        <span className="xp-brand-mark">h_</span>
        <span className="xp-brand-season">Portfolio &apos;26</span>
      </Link>
      <nav className="xp-top-links" aria-label="Primary">
        <Link href="/">Index</Link>
        <Link href="/#writing">Writing</Link>
      </nav>
      <div className="xp-top-right">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="xp-hide-sm" aria-label="GitHub">
          <Github size={18} aria-hidden />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="xp-hide-sm">
          LinkedIn
        </a>
        <a href={`mailto:${profile.email}`} className="xp-pill-white">
          Say hello
        </a>
      </div>
    </header>
  );
}
