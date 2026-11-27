import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { NoImageSave } from "@/components/site/no-image-save";

import "./globals.css";

const sans = Geist({ variable: "--xp-font-sans", subsets: ["latin"], display: "swap" });
const mono = Geist_Mono({ variable: "--xp-font-mono", subsets: ["latin"], display: "swap" });

const SITE_TITLE = "Harmanpreet Singh | Backend & Distributed Systems";
const SITE_DESCRIPTION =
  "Harmanpreet Singh: CS student at the University of Alberta. Backend engineering, distributed systems, Kubernetes, cloud infrastructure and applied generative AI.";

export const metadata: Metadata = {
  title: "Harman's Portfolio",
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: "website",
    locale: "en_CA",
    siteName: SITE_TITLE,
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  icons: {
    icon: "/assets/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-accent="luxe"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable} dark h-full scroll-smooth antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-dvh flex flex-col font-sans bg-background text-foreground"
      >
        <NoImageSave />
        {children}
      </body>
    </html>
  );
}
