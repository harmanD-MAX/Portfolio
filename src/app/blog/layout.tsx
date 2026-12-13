import { PortfolioShell } from "@/components/site/portfolio-shell";

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PortfolioShell activeNav="writing">{children}</PortfolioShell>;
}
