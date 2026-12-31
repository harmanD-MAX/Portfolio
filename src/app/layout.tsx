import type { Metadata, Viewport } from "next";
import {
  Fredericka_the_Great,
  JetBrains_Mono,
  Patrick_Hand,
} from "next/font/google";

import "./globals.css";

import { AstryxProvider } from "@/components/providers/astryx-provider";
import { NoImageSave } from "@/components/site/no-image-save";

const chalkDisplay = Fredericka_the_Great({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-chalk-display",
  display: "swap",
});

const chalkBody = Patrick_Hand({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-chalk-body",
  display: "swap",
});

const chalkCode = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-chalk-code",
  display: "swap",
});

const SITE_TITLE = "Harman | Backend & Distributed Systems";
const SITE_DESCRIPTION =
  "Computer Science student at the University of Alberta focused on backend engineering, distributed systems, Kubernetes, cloud infrastructure, and applied AI.";

export const metadata: Metadata = {
  title: "Harman",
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
    icon: "/assets/flight.svg",
    apple: "/assets/flight-180.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      className={`${chalkDisplay.variable} ${chalkBody.variable} ${chalkCode.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <AstryxProvider>
          <NoImageSave />
          {children}
        </AstryxProvider>
      </body>
    </html>
  );
}
