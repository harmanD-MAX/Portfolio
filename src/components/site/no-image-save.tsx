"use client";

import { useEffect } from "react";

/**
 * Discourages copying images: blocks the right-click menu and drag-and-drop
 * on images. (Nothing on the web can fully stop a determined copy, e.g. a
 * screenshot, but this removes the easy "Save image as…" path.)
 */
export function NoImageSave() {
  useEffect(() => {
    const block = (e: Event) => {
      const t = e.target as Element | null;
      if (t?.closest("img, picture, svg, .xp-feature-media")) e.preventDefault();
    };
    document.addEventListener("contextmenu", block);
    document.addEventListener("dragstart", block);
    return () => {
      document.removeEventListener("contextmenu", block);
      document.removeEventListener("dragstart", block);
    };
  }, []);
  return null;
}
