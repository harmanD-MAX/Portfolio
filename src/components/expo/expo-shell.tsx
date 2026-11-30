"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { ChevronDown, Github } from "lucide-react";

import { profile } from "@/lib/site-data";

import { XpBrand } from "./xp-mark";

import { XP_SECTIONS, XP_STORAGE_KEY, type XpMode } from "./expo-data";

/* ───────────── mode store (html[data-xp] is the source of truth) ───────────── */

const listeners = new Set<() => void>();
function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}
function readMode(): XpMode {
  return document.documentElement.dataset.xp === "expo" ? "expo" : "flat";
}
function writeMode(mode: XpMode) {
  document.documentElement.dataset.xp = mode;
  // Once someone has tried expo mode, stop showing the "Try Expo mode" hint.
  if (mode === "expo") document.documentElement.dataset.xpTried = "1";
  try {
    window.localStorage.setItem(XP_STORAGE_KEY, mode);
  } catch {
    // storage blocked — mode still applies for this visit
  }
  listeners.forEach((l) => l());
}

type XpContextValue = { scrollToSection: (id: string) => void };
const XpContext = createContext<XpContextValue>({ scrollToSection: () => {} });
export const useXp = () => useContext(XpContext);

/* ───────────── ribbon geometry ─────────────
   Content is laid out as a normal column. In expo mode every block is moved
   onto a curve: near the bottom of the screen it faces the viewer, above the
   bend it tilts back like a floor, then rises again into a far wall. */

/* Ribbon profile (concave, like a quarter-pipe seen from above):
   near the bottom of the screen it is a floor tilted away from the viewer;
   past the bend it curves up smoothly into an upright wall in the distance. */
const FLOOR_TILT = (64 * Math.PI) / 180;
const FLOOR_COS = Math.cos(FLOOR_TILT);
const FLOOR_SIN = Math.sin(FLOOR_TILT);

type Curve = {
  vh: number;
  bend: number; // screen y where the floor starts curving up
  camera: number; // screen y of the vanishing point
  persp: number;
  step: number;
  y: Float32Array;
  z: Float32Array;
  a: Float32Array;
};

function buildCurve(vh: number): Curve {
  const bend = vh * 0.6;
  const camera = vh * 0.2;
  const persp = 950;
  const L = vh * 0.42; // length of the curve from floor to wall
  const ease = (t: number) => t * t * (3 - 2 * t);
  const alpha = (s: number) => (s <= 0 ? FLOOR_TILT : s < L ? FLOOR_TILT * (1 - ease(s / L)) : 0);
  const step = 4;
  const n = Math.ceil((L + vh * 3) / step);
  const y = new Float32Array(n + 1);
  const z = new Float32Array(n + 1);
  const a = new Float32Array(n + 1);
  y[0] = bend;
  a[0] = FLOOR_TILT;
  for (let i = 1; i <= n; i++) {
    const am = alpha((i - 0.5) * step);
    y[i] = y[i - 1] - Math.cos(am) * step;
    z[i] = z[i - 1] - Math.sin(am) * step;
    a[i] = alpha(i * step);
  }
  return { vh, bend, camera, persp, step, y, z, a };
}

function sample(c: Curve, s: number) {
  // Below the bend: the floor comes toward the viewer.
  if (s <= 0) return { y: c.bend - s * FLOOR_COS, z: -s * FLOOR_SIN, a: FLOOR_TILT };
  const f = s / c.step;
  const n = c.y.length - 1;
  if (f >= n) return { y: c.y[n] - (s - n * c.step), z: c.z[n], a: 0 };
  const i = Math.floor(f);
  const t = f - i;
  return {
    y: c.y[i] + (c.y[i + 1] - c.y[i]) * t,
    z: c.z[i] + (c.z[i + 1] - c.z[i]) * t,
    a: c.a[i] + (c.a[i + 1] - c.a[i]) * t,
  };
}

type Item = {
  el: HTMLElement;
  T: number;
  h: number;
  hidden: boolean;
  section: string;
  callout?: string;
  idx: number;
  stand?: boolean;
  ox?: number; // transform-origin x (the ribbon centre, relative to the element)
  left?: number; // x within the ribbon
  w?: number;
  r?: { top: number; left: number; right: number }; // projected box, updated each frame
};
type Strip = { top: number; h: number; color: string; label?: string };

function leftWithin(el: HTMLElement, root: HTMLElement) {
  let x = 0;
  let n: HTMLElement | null = el;
  while (n && n !== root) {
    x += n.offsetLeft;
    n = n.offsetParent as HTMLElement | null;
  }
  return x;
}

/** Height of each horizontal slice a card is cut into so it can bend. */
const SLICE_H = 72;

function offsetWithin(el: HTMLElement, root: HTMLElement) {
  let y = 0;
  let n: HTMLElement | null = el;
  while (n && n !== root) {
    y += n.offsetTop;
    n = n.offsetParent as HTMLElement | null;
  }
  return y;
}

const STRIP_H = 64;
const CALLOUTS = 1;

/* ───────────── shell ───────────── */

export function ExpoShell({ children }: { children: React.ReactNode }) {
  const mode = useSyncExternalStore(subscribe, readMode, () => "flat" as XpMode);
  const [active, setActive] = useState<string>(XP_SECTIONS[0].id);
  const [menuOpen, setMenuOpen] = useState(false);
  const [strips, setStrips] = useState<Strip[]>([]);

  const rootRef = useRef<HTMLDivElement>(null);
  const ribbonRef = useRef<HTMLDivElement>(null);
  const slicesRef = useRef<HTMLDivElement>(null);
  const stripsRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<SVGSVGElement>(null);
  const calloutRefs = useRef<(HTMLDivElement | null)[]>([]);
  const indexRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);
  const curveRef = useRef<Curve | null>(null);
  const sectionTops = useRef<{ id: string; top: number; h: number }[]>([]);

  // Leave the document clean when navigating away (e.g. to /blog).
  useEffect(() => {
    const html = document.documentElement;
    return () => {
      delete html.dataset.xp;
    };
  }, []);

  // If the window becomes phone/tablet-portrait sized, fall back to flat mode
  // (without saving it as the visitor's preference).
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const onChange = () => {
      if (mq.matches && readMode() === "expo") {
        document.documentElement.dataset.xp = "flat";
        listeners.forEach((l) => l());
      }
    };
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const readingLine = useCallback(() => {
    if (readMode() === "expo") return (curveRef.current?.bend ?? window.innerHeight * 0.6) - 40;
    return window.innerHeight * 0.35;
  }, []);

  const scrollToSection = useCallback(
    (id: string) => {
      const ribbon = ribbonRef.current;
      const el = document.getElementById(id);
      if (!ribbon || !el) return;
      const top =
        readMode() === "expo"
          ? offsetWithin(el, ribbon) - readingLine() + 60
          : el.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      setMenuOpen(false);
    },
    [readingLine],
  );

  /** Switch mode, keeping the reader on the same section. */
  const toggleMode = useCallback(() => {
    const ribbon = ribbonRef.current;
    const next: XpMode = readMode() === "expo" ? "flat" : "expo";
    const id = activeRef.current;
    const el = document.getElementById(id);
    let frac = 0;
    if (el && ribbon) {
      const line = window.scrollY + readingLine();
      const top = readMode() === "expo" ? offsetWithin(el, ribbon) : el.getBoundingClientRect().top + window.scrollY;
      frac = Math.min(1, Math.max(0, (line - top) / Math.max(1, el.offsetHeight)));
    }
    writeMode(next);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (!target || !ribbonRef.current) return;
        const top =
          next === "expo"
            ? offsetWithin(target, ribbonRef.current)
            : target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: Math.max(0, top + frac * target.offsetHeight - readingLine()), behavior: "instant" });
      }),
    );
  }, [readingLine]);

  /* Active section tracking + flat-mode reveal (both modes). */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const onScroll = () => {
      const ribbon = ribbonRef.current;
      if (!ribbon) return;
      const line = window.scrollY + readingLine();
      let current: string = XP_SECTIONS[0].id;
      const cached = readMode() === "expo" ? sectionTops.current : [];
      if (cached.length) {
        // Expo: positions are cached by the engine, so no layout reads per scroll.
        for (const s of cached) if (s.top <= line) current = s.id;
      } else {
        for (const s of XP_SECTIONS) {
          const el = document.getElementById(s.id);
          if (!el) continue;
          const top = readMode() === "expo" ? offsetWithin(el, ribbon) : el.getBoundingClientRect().top + window.scrollY;
          if (top <= line) current = s.id;
        }
      }
      if (current !== activeRef.current) {
        activeRef.current = current;
        setActive(current);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.08 },
    );
    root.querySelectorAll(".xp-reveal").forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      io.disconnect();
    };
  }, [readingLine, mode]);

  /* Expo engine. */
  useEffect(() => {
    if (mode !== "expo") return;
    const ribbon = ribbonRef.current;
    const spacer = spacerRef.current;
    if (!ribbon || !spacer) return;

    let items: Item[] = [];
    let stripItems: Item[] = [];
    let sliceItems: Item[] = [];
    // Visual copies of each card, cut into slices that follow the curve.
    // The real card stays in place (invisible) so links and inputs still work.
    const slicesByBlock = new Map<HTMLElement, { wraps: HTMLElement[]; items: Item[] }>();
    const wrapOwner = new WeakMap<HTMLElement, HTMLElement>();

    const sliceBlock = (it: Item) => {
      const layer = slicesRef.current;
      if (!layer) return;
      slicesByBlock.get(it.el)?.wraps.forEach((w) => w.remove());
      slicesByBlock.delete(it.el);
      // Standing titles and animated figures stay whole (copies would be static).
      if (it.stand || it.el.dataset.xpNoslice !== undefined || it.h < SLICE_H * 1.5) {
        it.el.classList.remove("xp-sliced");
        return;
      }
      const el = it.el;
      const left = leftWithin(el, ribbon);
      const w = el.offsetWidth;
      const half = ribbon.offsetWidth / 2;
      const liveInputs = [...el.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input,textarea")];
      const wraps: HTMLElement[] = [];
      const its: Item[] = [];
      for (let top = 0; top < it.h; top += SLICE_H) {
        const h = Math.min(SLICE_H, it.h - top) + 1;
        const wrap = document.createElement("div");
        wrap.className = "xp-slice";
        wrap.style.cssText = `top:${it.T + top}px;left:${left}px;width:${w}px;height:${h}px`;
        const clone = el.cloneNode(true) as HTMLElement;
        clone.removeAttribute("data-xp-block");
        clone.removeAttribute("id");
        clone.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
        clone.classList.remove("xp-sliced");
        clone.style.cssText = `position:absolute;left:0;top:${-top}px;width:${w}px;margin:0;transform:none`;
        clone.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input,textarea").forEach((c, i) => {
          if (liveInputs[i]) c.value = liveInputs[i].value;
        });
        // Copies are visual only: keep them out of the tab order.
        clone.querySelectorAll<HTMLElement>("a,button,input,textarea,select,[tabindex]").forEach((f) => f.setAttribute("tabindex", "-1"));
        wrapOwner.set(wrap, el);
        wrap.appendChild(clone);
        layer.appendChild(wrap);
        wraps.push(wrap);
        its.push({ el: wrap, T: it.T + top, h, hidden: false, section: "", idx: -1, ox: half - left });
      }
      el.classList.add("xp-sliced");
      slicesByBlock.set(el, { wraps, items: its });
    };
    const collectSlices = () => {
      sliceItems = [...slicesByBlock.values()].flatMap((v) => v.items);
      dirty = true;
    };
    let dirty = true;
    let ribbonW = 0;
    const labelHeights = new Map<string, number>();
    let raf = 0;
    let lastStripsKey = "";

    const measure = () => {
      const vh = window.innerHeight;
      curveRef.current = buildCurve(vh);
      items = [...ribbon.querySelectorAll<HTMLElement>("[data-xp-block]")].map((el, idx) => ({
        el,
        T: offsetWithin(el, ribbon),
        h: el.offsetHeight,
        hidden: false,
        section: el.closest<HTMLElement>("[data-xp-section]")?.id ?? "",
        callout: el.dataset.xpCallout,
        idx,
        stand: el.dataset.xpStand !== undefined,
        left: leftWithin(el, ribbon),
        w: el.offsetWidth,
      }));
      ribbonW = ribbon.offsetWidth;
      const secs = [...ribbon.querySelectorAll<HTMLElement>("[data-xp-section]")].map((el) => ({
        id: el.id,
        top: offsetWithin(el, ribbon),
        h: el.offsetHeight,
        color: el.dataset.xpColor ?? "#222",
        label: el.dataset.xpLabel ?? "",
      }));
      sectionTops.current = secs;
      const next: Strip[] = [];
      for (const s of secs) {
        for (let y = s.top; y < s.top + s.h; y += STRIP_H) {
          const h = Math.min(STRIP_H, s.top + s.h - y) + 1;
          next.push({
            top: y,
            h,
            color: s.color,
            label: y === s.top && s.label !== "Index" ? s.label : undefined,
          });
        }
      }
      const key = next.length + ":" + (next[next.length - 1]?.top ?? 0);
      if (key !== lastStripsKey) {
        lastStripsKey = key;
        setStrips(next);
      }
      // Stop scrolling when the end of the road reaches the bottom of the screen
      // (instead of scrolling on into empty space). Find, by bisection, the curve
      // position whose projection lands exactly on the bottom edge.
      const c = curveRef.current;
      const end = ribbon.offsetHeight;
      const projY = (sv: number) => {
        const q = sample(c, sv);
        return c.camera + ((q.y - c.camera) * c.persp) / (c.persp - q.z);
      };
      let lo = -(c.persp * 0.85) / FLOOR_SIN; // stay in front of the camera
      let hi = 0;
      for (let i = 0; i < 40; i++) {
        const mid = (lo + hi) / 2;
        if (projY(mid) > vh) lo = mid;
        else hi = mid;
      }
      const maxScroll = Math.max(0, end - c.bend + hi);
      spacer.style.height = `${maxScroll + vh}px`;
      for (const it of items) sliceBlock(it);
      collectSlices();
      dirty = true;
    };

    const collectStrips = () => {
      const layer = stripsRef.current;
      if (!layer) return;
      const half = layer.offsetWidth / 2;
      stripItems = [...layer.children].map((n, idx) => {
        const el = n as HTMLElement;
        return {
          el,
          T: Number(el.dataset.top),
          h: Number(el.dataset.h),
          hidden: false,
          section: "",
          idx,
          stand: el.dataset.stand !== undefined,
          ox: half - el.offsetLeft,
        };
      });
      dirty = true;
    };

    const place = (it: Item, c: Curve, sy: number) => {
      const uBot = it.T + it.h - sy;
      const sB = c.bend - uBot;
      const p = sample(c, sB);
      // Titles stand upright on the floor; everything else lies on the ribbon.
      const a = it.stand ? 0 : sample(c, sB + it.h / 2).a;
      const proj = (y: number, z: number) => c.camera + ((y - c.camera) * c.persp) / (c.persp - z);
      const yBot = proj(p.y, p.z);
      const yTop = proj(p.y - it.h * Math.cos(a), p.z - it.h * Math.sin(a));
      const off = p.z > c.persp * 0.72 || Math.min(yTop, yBot) > c.vh + 40 || Math.max(yTop, yBot) < -60;
      if (off) {
        if (!it.hidden) {
          it.el.style.visibility = "hidden";
          it.hidden = true;
        }
        return;
      }
      if (it.hidden) {
        it.el.style.visibility = "";
        it.hidden = false;
      }
      if (it.callout && it.left !== undefined && it.w !== undefined) {
        const zTop = p.z - it.h * Math.sin(a);
        const k = c.persp / (c.persp - zTop);
        const x0 = window.innerWidth / 2;
        it.r = { top: yTop, left: x0 + (it.left - ribbonW / 2) * k, right: x0 + (it.left + it.w - ribbonW / 2) * k };
      }
      it.el.style.transformOrigin = `${it.ox === undefined ? "50%" : `${it.ox}px`} ${c.camera - it.T}px`;
      it.el.style.transform = `perspective(${c.persp}px) translate3d(0, ${(p.y - c.camera).toFixed(2)}px, ${p.z.toFixed(
        2,
      )}px) rotateX(${a.toFixed(4)}rad) translateY(${(c.camera - it.T - it.h).toFixed(2)}px)`;
    };

    /** One label at a time, always on the right, for the card in focus. */
    let focused: Item | null = null;
    const drawOverlay = () => {
      const svg = overlayRef.current;
      const label = calloutRefs.current[0];
      if (!svg || !label) return;
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const focusLine = vh * 0.42;
      let best: Item | null = null;
      let bestDist = Infinity;
      for (const it of items) {
        if (!it.callout || it.hidden || !it.r) continue;
        const top = it.r.top;
        // "In focus": the card's top edge is in the middle band of the screen.
        if (top < vh * 0.16 || top > vh * 0.66) continue;
        const dist = Math.abs(top - focusLine);
        if (dist < bestDist) {
          best = it;
          bestDist = dist;
        }
      }
      const path = svg.firstElementChild as SVGPathElement | null;
      if (!best || !best.r) {
        label.style.opacity = "0";
        if (path) path.setAttribute("d", "");
        focused = null;
        return;
      }
      if (best !== focused) {
        focused = best;
        label.textContent = best.callout ?? "";
      }
      const w = Math.min(280, Math.max(180, vw * 0.18));
      label.style.width = `${w}px`;
      const key = `${best.callout}|${Math.round(w / 20)}`;
      let lh = labelHeights.get(key);
      if (lh === undefined) {
        lh = label.offsetHeight;
        labelHeights.set(key, lh);
      }
      const anchorX = Math.min(best.r.right, vw - 12);
      const anchorY = best.r.top + 10;
      const lx = vw - 28 - w;
      const ly = Math.min(vh - 140, Math.max(84, anchorY - lh - 34));
      label.style.transform = `translate(${lx}px, ${ly}px)`;
      label.style.textAlign = "left";
      label.style.opacity = "1";
      const fromY = ly + lh;
      const elbowX = Math.min(lx, anchorX + 30);
      if (path) {
        path.setAttribute(
          "d",
          `M${lx + w},${fromY} L${lx},${fromY} L${elbowX},${fromY} L${anchorX},${anchorY} ` +
            `M${anchorX - 3},${anchorY} a3,3 0 1,0 6,0 a3,3 0 1,0 -6,0`,
        );
      }
    };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!dirty) return;
      dirty = false;
      const c = curveRef.current;
      if (!c) return;
      const sy = window.scrollY;
      for (const it of stripItems) place(it, c, sy);
      for (const it of items) place(it, c, sy);
      for (const it of sliceItems) place(it, c, sy);
      drawOverlay();
    };

    const onScroll = () => {
      dirty = true;
    };
    const ro = new ResizeObserver(() => {
      measure();
    });
    ro.observe(ribbon);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);

    // Strip elements re-render after measure(); pick them up when they change.
    const mo = new MutationObserver(collectStrips);
    if (stripsRef.current) mo.observe(stripsRef.current, { childList: true });

    // Re-slice a card when its content changes (data loading, typing, toggles).
    const pending = new Set<HTMLElement>();
    let resliceTimer = 0;
    const queueReslice = (node: Node | null) => {
      const block = (node instanceof HTMLElement ? node : node?.parentElement)?.closest<HTMLElement>("[data-xp-block]");
      if (!block) return;
      pending.add(block);
      window.clearTimeout(resliceTimer);
      resliceTimer = window.setTimeout(() => {
        for (const b of pending) {
          const it = items.find((x) => x.el === b);
          if (it) {
            it.h = b.offsetHeight;
            sliceBlock(it);
          }
        }
        pending.clear();
        collectSlices();
      }, 120);
    };
    const contentMo = new MutationObserver((recs) =>
      recs.forEach((r) => {
        // Ignore the transforms/classes this engine writes on the blocks themselves;
        // react to everything inside them (incl. JS-driven style animations).
        if (r.type === "attributes" && (r.target as HTMLElement).dataset?.xpBlock !== undefined) return;
        queueReslice(r.target);
      }),
    );
    contentMo.observe(ribbon, {
      childList: true,
      characterData: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["style", "class"],
    });
    const onInput = (e: Event) => queueReslice(e.target as Node);
    ribbon.addEventListener("input", onInput);

    // Clicks on a bent copy are forwarded to the same element in the real card.
    const sliceLayer = slicesRef.current;
    const onSliceClick = (e: MouseEvent) => {
      const wrap = (e.target as Element).closest<HTMLElement>(".xp-slice");
      const owner = wrap && wrapOwner.get(wrap);
      const root = wrap?.firstElementChild;
      if (!owner || !root) return;
      const path: number[] = [];
      let n = e.target as Element;
      while (n && n !== root) {
        const parent = n.parentElement;
        if (!parent) return;
        path.unshift([...parent.children].indexOf(n));
        n = parent;
      }
      let t: Element | undefined = owner;
      for (const i of path) {
        t = t?.children[i];
        if (!t) return;
      }
      e.preventDefault();
      e.stopPropagation();
      const field = t.closest<HTMLElement>("input,textarea,select");
      if (field) {
        field.focus({ preventScroll: true });
        return;
      }
      const control = t.closest<HTMLElement>("a,button");
      if (control) control.click();
      else t.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    };
    sliceLayer?.addEventListener("click", onSliceClick);
    // Pressing on a copy must not move focus onto it (focus belongs to the real card).
    const onSliceDown = (e: MouseEvent) => e.preventDefault();
    sliceLayer?.addEventListener("mousedown", onSliceDown);

    // Keyboard users: bring a focused block to the reading line.
    const onFocus = (e: FocusEvent) => {
      const block = (e.target as HTMLElement).closest<HTMLElement>("[data-xp-block]");
      const c = curveRef.current;
      if (!block || !c) return;
      const T = offsetWithin(block, ribbon);
      const want = T - c.bend + 120;
      if (Math.abs(window.scrollY - want) > 200) window.scrollTo({ top: Math.max(0, want) });
    };
    ribbon.addEventListener("focusin", onFocus);

    raf = requestAnimationFrame(() => {
      measure();
      collectStrips();
      frame();
    });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      contentMo.disconnect();
      window.clearTimeout(resliceTimer);
      ribbon.removeEventListener("input", onInput);
      sliceLayer?.removeEventListener("click", onSliceClick);
      sliceLayer?.removeEventListener("mousedown", onSliceDown);
      slicesByBlock.forEach((v, el) => {
        v.wraps.forEach((w) => w.remove());
        el.classList.remove("xp-sliced");
      });
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      ribbon.removeEventListener("focusin", onFocus);
      // Back to a normal document flow.
      for (const it of [...items, ...stripItems]) {
        it.el.style.transform = "";
        it.el.style.transformOrigin = "";
        it.el.style.visibility = "";
      }
      spacer.style.height = "";
    };
  }, [mode]);

  const activeColor = XP_SECTIONS.find((s) => s.id === active)?.color ?? XP_SECTIONS[0].color;

  return (
    <XpContext.Provider value={{ scrollToSection }}>
      <div ref={rootRef} className="xp" style={{ ["--xp-top-bg" as string]: activeColor }}>
        {/* Expo backdrop: a faint drafting grid */}
        <div className="xp-backdrop" aria-hidden />

        {/* Top bar */}
        <header className="xp-top">
          <Link href="/" className="xp-brand" aria-label="Portfolio home">
            <XpBrand />
          </Link>
          <nav className="xp-top-links" aria-label="Primary">
            <div style={{ position: "relative" }} className="xp-hide-sm">
              <button type="button" aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)}>
                Index <ChevronDown size={16} aria-hidden />
              </button>
              {menuOpen && (
                <div className="xp-menu xp-mono" role="menu">
                  {XP_SECTIONS.map((s, i) => (
                    <button key={s.id} type="button" role="menuitem" onClick={() => scrollToSection(s.id)}>
                      <span>{s.label}</span>
                      <span style={{ opacity: 0.5 }}>{String(i).padStart(2, "0")}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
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

        {/* Left index */}
        <div ref={indexRef} className="xp-index xp-mono" aria-label="Sections">
          {XP_SECTIONS.map((s) => (
            <button key={s.id} type="button" aria-current={active === s.id} onClick={() => scrollToSection(s.id)}>
              <span>{s.label}</span>
              <span className="xp-index-dot" aria-hidden />
            </button>
          ))}
        </div>

        {/* Content: a normal column in flat mode, a 3D ribbon in expo mode */}
        <div className="xp-stage">
          <div ref={stripsRef} className="xp-strips" aria-hidden>
            {mode === "expo" &&
              strips.map((s) => (
                <div
                  key={s.top}
                  className="xp-strip"
                  data-top={s.top}
                  data-h={s.h}
                  style={{ top: s.top, height: s.h, backgroundColor: s.color }}
                >
                  {s.label && (
                    <>
                      <span className="xp-roadsign xp-tick-l">{s.label}</span>
                      <span className="xp-roadsign xp-tick-r">{s.label}</span>
                    </>
                  )}
                </div>
              ))}
          </div>
          <div ref={ribbonRef} className="xp-ribbon">
            {children}
          </div>
          <div ref={slicesRef} className="xp-slices" aria-hidden />
        </div>
        <div ref={spacerRef} className="xp-spacer" aria-hidden />

        {/* Callouts and leader lines (expo) */}
        <div className="xp-overlay" aria-hidden>
          <svg ref={overlayRef}>
            <path d="" />
          </svg>
          {Array.from({ length: CALLOUTS }, (_, i) => (
            <div
              key={i}
              className="xp-callout"
              ref={(el) => {
                calloutRefs.current[i] = el;
              }}
            />
          ))}
        </div>

        {/* "Try Expo mode" hint (flat mode, until expo has been tried) */}
        <div className="xp-hint" aria-hidden>
          <span className="xp-hint-label">
            Try <b>Expo mode</b> — a 3D drive through my work
          </span>
          <svg className="xp-hint-arrow" viewBox="0 0 60 70" fill="none">
            <path d="M44 4 C 46 30, 30 46, 12 58" />
            <path d="M10 46 L 12 58 L 24 56" />
          </svg>
        </div>

        {/* Mode toggle */}
        <button
          type="button"
          className="xp-toggle xp-mono"
          onClick={toggleMode}
          aria-label={mode === "expo" ? "Switch to flat reading mode" : "Switch to expo mode"}
        >
          <svg viewBox="0 0 28 28" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M14 3 L24 8.5 L24 19.5 L14 25 L4 19.5 L4 8.5 Z" />
            <path d="M4 8.5 L14 14 L24 8.5 M14 14 L14 25" />
          </svg>
          <span>{mode === "expo" ? "Flat mode" : "Expo mode"}</span>
        </button>
      </div>
    </XpContext.Provider>
  );
}
