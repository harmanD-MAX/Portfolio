"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { LinkProvider } from "@astryxdesign/core/Link";
import { Theme } from "@astryxdesign/core/theme";
import { defaultThemeSlug, themeModes, themes } from "@/astryx-themes";

type AdapterProps = ComponentProps<typeof NextLink> & {
  href?: string;
  target?: string;
};

function NextLinkAdapter({ href = "", target, ...rest }: AdapterProps) {
  const isExternal =
    target === "_blank" ||
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:");

  if (isExternal) {
    return <a href={href} target={target} {...rest} />;
  }

  return <NextLink href={href} target={target} {...rest} />;
}

export function AstryxProvider({ children }: { children: React.ReactNode }) {
  return (
    <Theme
      theme={themes[defaultThemeSlug]}
      mode={themeModes[defaultThemeSlug] ?? "dark"}
    >
      <LinkProvider component={NextLinkAdapter as never}>
        {children}
      </LinkProvider>
    </Theme>
  );
}
