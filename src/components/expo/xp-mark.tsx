/** Brand mark: a road running to the horizon inside an "edition" tile. */
export function XpMark() {
  return (
    <svg className="xp-mark" viewBox="0 0 32 32" aria-hidden fill="none" stroke="currentColor">
      <rect x="1" y="1" width="30" height="30" rx="8" strokeWidth="1.5" />
      <path d="M6 11.5 H26" strokeWidth="1.2" opacity=".55" />
      <path d="M7 26 L14.2 11.5 M25 26 L17.8 11.5" strokeWidth="2" strokeLinecap="round" />
      <path d="M16 24.5 V22 M16 19.2 V17.4 M16 15.2 V14" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/** Brand lockup used by every top bar. */
export function XpBrand() {
  return (
    <>
      <XpMark />
      <span className="xp-brand-word">Portfolio</span>
      <span className="xp-brand-season">Edition &apos;26</span>
    </>
  );
}
