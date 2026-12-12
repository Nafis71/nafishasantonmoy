# Portfolio Redesign — Implementation Spec (for OpenCode)

> **How to use this file:** put it at `docs/PORTFOLIO_REDESIGN.md` in the repo and put the reference mockup at `docs/reference/portfolio-reference.html`. Then run OpenCode with the kickoff prompt in [Section 18](#18-kickoff-prompt). Optionally copy Sections 1–3 and 15–16 into the repo-root `AGENTS.md` so every session inherits the rules.

---

## 1. Instructions to the agent (read first)

1. **Inspect the repo before writing anything.** Detect: Next.js version, App Router (`app/`) vs Pages Router (`pages/`), TypeScript vs JS, Tailwind vs CSS Modules vs plain CSS, package manager (`pnpm-lock.yaml` / `yarn.lock` / `package-lock.json`), existing components and where content currently lives. **Adapt this spec to what exists.** Do not assume.
2. **This is a visual redesign, not a rewrite of content.** Preserve all existing copy, links, routes, SEO metadata, the resume PDF, and the Vercel deployment setup unless this spec says otherwise.
3. **Work in phases** (Section 15). After each phase: run lint + typecheck + build, fix errors, summarize what changed. Do not start the next phase while the build is red.
4. **Prefer zero new runtime dependencies.** Everything here is achievable with React, CSS, `<canvas>`, and `IntersectionObserver`. If you think a dependency is justified, stop and ask first.
5. **The reference mockup is the visual source of truth.** `docs/reference/portfolio-reference.html` is a single-file working prototype (HTML + CSS + vanilla JS). Port its look and behavior; do **not** copy its structure verbatim — convert to idiomatic React components.
6. **Never invent facts** about the owner (metrics, projects, employers). Anything marked `TODO(owner)` stays a clearly-marked placeholder.
7. **Accessibility and reduced motion are requirements, not polish** (Section 13).
8. Keep commits small and conventional (`feat:`, `refactor:`, `style:`, `chore:`).

---

## 2. Project context

| Item | Value |
|---|---|
| Owner | Nafis Hasan Tonmoy |
| Role | Mid-level Flutter developer (Dart, Firebase, GetX, Provider) — Dhaka, Bangladesh |
| Employer | SaraTech Ltd. |
| Live site | https://nafishasantonmoy.vercel.app/ |
| Hosting | Vercel |
| Framework | Next.js / React (owner confirmed) |
| Contact | nhtonmoy2@gmail.com · +880 1304-951029 · linkedin.com/in/nafishasantonmoy · github.com/Nafis71 |
| Purpose | Personal portfolio to land freelance work and mid/senior mobile roles |

**Current site structure** (keep these anchors): Home → About (`#about`) → Experience (`#experience`) → Projects (`#projects`) → Contact (`#contact`), plus a "Hire Me" CTA and a resume link.

**Known issues in the current site to fix during the redesign:**
- Resume link points at a filename containing spaces: `/md nafis hasan tonmoy_resume.pdf`. Rename the file to `public/resume.pdf` (ASCII, no spaces) and update every reference. Add a redirect from the old URL in `next.config` so existing links keep working.
- The skills strip renders the same list twice (marquee duplication). Keep the duplication *only* inside the marquee component; the About section should use grouped categories instead.
- A text-only "Initializing experience..." state is shown while loading. Replace with the new boot loader (Section 8.2).
- Stats counters showed `0` on first paint. Counters must animate from 0 → target when scrolled into view and must render the **final value** if JS is disabled or reduced-motion is on.

---

## 3. Goals and non-goals

**Goals**
- A modern, futuristic, "cyber" visual identity with high polish and immersive motion.
- **Light mode by default**, with a toggle to dark mode. Both must look intentional (not an inverted afterthought).
- Three switchable neon accent themes: `cyber`, `matrix`, `sunset`.
- Immersive first-load sequence (boot screen → iris reveal → choreographed hero entrance), shown once per session.
- Fast: LCP < 2.5 s on mid-range mobile, no layout shift from the animations, 60 fps scrolling.
- Fully responsive (360 px → 1440 px+).

**Non-goals**
- No CMS, backend, or database. No blog. No i18n (for now).
- No heavy 3D libraries (three.js, etc.). The "3D" feel is CSS transforms only.
- No changes to the owner's text content beyond what is listed in Section 12.

---

## 4. Design direction

**Mood:** a sci-fi developer HUD — glass panels, glowing gradients, terminal flavor — but clean and readable, never noisy.

**Principles**
1. **One accent family at a time.** Each theme defines `--c1/--c2/--c3`; gradients and glows are derived from them.
2. **Glass over gradient.** Cards are translucent with a blurred backdrop and a 1 px hairline border.
3. **Motion has a purpose.** Entrance = orientation, hover = affordance, ambient = atmosphere. Ambient motion must be subtle and pausable.
4. **Contrast first.** Body text must meet WCAG AA in both modes. Gradient text is for display headings only.

**Reference screens in the mockup:** boot loader, hero with floating phone, marquee, About bento grid, Selected Work card, Contact CTA, footer.

---

## 5. Design tokens

Implement on `<html>` via two data attributes: `data-mode="light|dark"` and `data-theme="cyber|matrix|sunset"`. Default is `light` + `cyber`.

```css
/* app/globals.css  (or styles/tokens.css) */

/* ---------- Accent themes (dark defaults) ---------- */
:root, [data-theme="cyber"]  { --c1:#00e5ff; --c2:#8b5cf6; --c3:#ff3dcb; --bg:#04050c; --rgb:0,229,255; }
[data-theme="matrix"]        { --c1:#39ff88; --c2:#00c2a8; --c3:#c6ff3d; --bg:#030a06; --rgb:57,255,136; }
[data-theme="sunset"]        { --c1:#ff7a3d; --c2:#ff2e7e; --c3:#ffd23d; --bg:#0b0508; --rgb:255,122,61; }

/* ---------- Neutral tokens (dark) ---------- */
:root {
  --glass: rgba(255,255,255,.04);
  --glass-b: rgba(255,255,255,.11);
  --text: #eaf0ff;
  --muted: #7f8aa8;
  --navbg: rgba(8,10,20,.55);
  --onacc: #050810;               /* text on gradient buttons */
  --ringline: rgba(255,255,255,.07);
  --glass2: rgba(255,255,255,.02);
  --pillbg: rgba(255,255,255,.03);
  --projbg: rgba(10,12,24,.7);
  --trackbg: rgba(255,255,255,.08);
  --scanline: rgba(255,255,255,.025);
  color-scheme: dark;
}

/* ---------- Light mode (DEFAULT) ---------- */
html[data-mode="light"] {
  color-scheme: light;
  --c1:#00a0c2; --c2:#6d3df0; --c3:#e0149c; --bg:#f3f6fc; --rgb:0,160,194;
  --glass: rgba(255,255,255,.68);
  --glass-b: rgba(24,36,80,.13);
  --text: #0a1022;
  --muted: #56608a;
  --navbg: rgba(255,255,255,.75);
  --onacc: #ffffff;
  --ringline: rgba(24,36,80,.10);
  --glass2: rgba(255,255,255,.55);
  --pillbg: rgba(255,255,255,.75);
  --projbg: rgba(255,255,255,.82);
  --trackbg: rgba(24,36,80,.10);
  --scanline: rgba(24,36,80,.035);
}
html[data-mode="light"][data-theme="matrix"] { --c1:#00a35a; --c2:#00897b; --c3:#6aa800; --bg:#f1faf5; --rgb:0,163,90; }
html[data-mode="light"][data-theme="sunset"] { --c1:#f2560d; --c2:#e01f6a; --c3:#d9a000; --bg:#fff6f1; --rgb:242,86,13; }

/* Light-mode page wash */
html[data-mode="light"] body {
  background:
    radial-gradient(circle at 12% 8%,  rgba(var(--rgb),.16), transparent 42%),
    radial-gradient(circle at 88% 28%, rgba(139,92,246,.14), transparent 42%),
    radial-gradient(circle at 50% 98%, rgba(255,61,203,.11), transparent 45%),
    var(--bg);
  background-attachment: fixed;
}
```

**Specificity note:** the light-mode block must use `html[data-mode="light"]` (higher specificity than the bare `[data-theme]` selectors) and the per-theme light overrides must use the combined `html[data-mode="light"][data-theme="…"]` selector. Do not reorder these.

**If the repo uses Tailwind:** expose the tokens as theme colors (`colors: { c1: "var(--c1)", … }`) and keep the CSS variables above in `globals.css`. Do not hardcode hex values in components.

---

## 6. Typography

| Role | Font | Weights |
|---|---|---|
| Display + body | **Space Grotesk** | 400, 500, 700 |
| Mono (labels, terminal, eyebrows, stats labels) | **JetBrains Mono** | 400, 500 |

Load with `next/font/google` (no `<link>` tags, no layout shift):

```tsx
// app/layout.tsx
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";

const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400","500","700"], variable: "--font-grotesk", display: "swap" });
const mono    = JetBrains_Mono({ subsets: ["latin"], weight: ["400","500"], variable: "--font-mono", display: "swap" });
```

```css
body { font-family: var(--font-grotesk), system-ui, sans-serif; }
.mono { font-family: var(--font-mono), ui-monospace, monospace; }
```

Scale: `h1 clamp(2.6rem, 7vw, 5.3rem)` / letter-spacing `-2px` / line-height `1`; `h2 clamp(1.8rem, 4vw, 2.8rem)` / `-1px`; body 16–18 px; eyebrows 12 px, uppercase, `letter-spacing: 3px`.

---

## 7. Page architecture and file structure

Adapt paths to App Router vs Pages Router. Assumed App Router + TypeScript:

```
app/
  layout.tsx                 # fonts, no-flash theme script, metadata, <BootLoader/>, <Background/>
  page.tsx                   # composes sections
  globals.css                # tokens + base + shared utilities + keyframes
components/
  background/
    ParticleNetwork.tsx      # canvas network (client)
    CursorGlow.tsx           # radial light following the pointer (client)
    ScanlineOverlay.tsx      # CRT scanline + sweep (server-safe, CSS only)
  boot/
    BootLoader.tsx           # intro sequence (client)
  layout/
    Navbar.tsx               # glass nav + ThemeControls (client)
    Footer.tsx
  controls/
    ThemeControls.tsx        # mode toggle + 3 theme swatches (client)
  sections/
    Hero.tsx
    Marquee.tsx
    About.tsx                # stat tiles + grouped skills (bento)
    Experience.tsx           # timeline  (NEW vs mockup — see 9.5)
    Education.tsx            # (NEW vs mockup — see 9.5)
    Projects.tsx
    Contact.tsx
  ui/
    GlassTile.tsx            # tilt + HUD corners
    Pill.tsx
    Button.tsx               # variants: primary | ghost
    Reveal.tsx               # IntersectionObserver reveal wrapper
    CountUp.tsx
    ScrambleText.tsx
    TypedLines.tsx
    PhoneMock.tsx            # CSS phone with animated screen
hooks/
  useInView.ts
  useTilt.ts
  usePrefersReducedMotion.ts
data/
  site.ts                    # name, role, contact, nav links
  skills.ts                  # grouped skills + marquee list
  experience.ts
  education.ts
  projects.ts
public/
  resume.pdf                 # renamed (see Section 2)
  projects/ginza-xiaoma/     # real screenshots (owner provides)
docs/
  PORTFOLIO_REDESIGN.md
  reference/portfolio-reference.html
```

Server components by default; mark only interactive/animated pieces `"use client"`.

---

## 8. Core systems

### 8.1 No-flash theme + mode (REQUIRED)

Mode and theme live in `localStorage` (`mode`, `theme`) and are applied by an **inline script in `<head>` before first paint**, so there is no flash of the wrong mode. The same script marks the session as already booted so the loader is skipped on repeat visits.

```tsx
// app/layout.tsx
const initScript = `(function(){try{
  var d=document.documentElement;
  d.dataset.mode  = localStorage.getItem('mode')  || 'light';
  d.dataset.theme = localStorage.getItem('theme') || 'cyber';
  if (sessionStorage.getItem('booted')) d.dataset.ready = 'true';
}catch(e){document.documentElement.dataset.mode='light';document.documentElement.dataset.theme='cyber';document.documentElement.dataset.ready='true';}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${grotesk.variable} ${mono.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: initScript }} /></head>
      <body>
        <noscript><style>{`html:not([data-ready]) .enter{opacity:1!important;transform:none!important} #boot{display:none!important}`}</style></noscript>
        <BootLoader />
        <ScanlineOverlay />
        <ParticleNetwork />
        <CursorGlow />
        {children}
      </body>
    </html>
  );
}
```

```tsx
// components/controls/ThemeControls.tsx
"use client";
import { useEffect, useState } from "react";

const THEMES = ["cyber", "matrix", "sunset"] as const;
type Theme = (typeof THEMES)[number];

export default function ThemeControls() {
  const [mode, setMode] = useState<"light" | "dark">("light");
  const [theme, setTheme] = useState<Theme>("cyber");

  useEffect(() => {
    const d = document.documentElement;
    setMode((d.dataset.mode as "light" | "dark") ?? "light");
    setTheme((d.dataset.theme as Theme) ?? "cyber");
  }, []);

  const applyMode = (m: "light" | "dark") => {
    document.documentElement.dataset.mode = m;
    localStorage.setItem("mode", m);
    setMode(m);
  };
  const applyTheme = (t: Theme) => {
    document.documentElement.dataset.theme = t;
    localStorage.setItem("theme", t);
    setTheme(t);
  };

  return (
    <div className="flex items-center gap-3">
      <button
        className="mode" aria-label={`Switch to ${mode === "light" ? "dark" : "light"} mode`}
        onClick={() => applyMode(mode === "light" ? "dark" : "light")}
      >{mode === "light" ? "☾" : "☀"}</button>
      <div className="themes" role="radiogroup" aria-label="Accent theme">
        {THEMES.map((t) => (
          <button key={t} role="radio" aria-checked={theme === t} aria-label={`${t} theme`}
            className={`sw ${theme === t ? "on" : ""}`} data-t={t} onClick={() => applyTheme(t)} />
        ))}
      </div>
    </div>
  );
}
```

Swatch gradients: cyber `#00e5ff→#8b5cf6`, matrix `#39ff88→#00c2a8`, sunset `#ff7a3d→#ff2e7e`. Active swatch gets a 2 px ring in `var(--text)`.

### 8.2 Boot loader (immersive intro)

**Behavior**
1. Full-screen overlay (`#boot`, `z-index: 100`). Background: dark → radial `#0a1020 → var(--bg)`; light → radial `#fff → var(--bg)`.
2. Center: three concentric rings spinning at different speeds/directions (cyan, magenta, violet) around a flickering gradient **"NHT"** mark.
3. Under it: label `BOOTING PORTFOLIO.EXE`, a large 0–100 counter, a gradient progress bar, and a terminal log that appends `[ OK ] …` lines at progress thresholds:
   `initializing flutter engine` → `loading dart runtime` → `compiling widgets` → `connecting firebase` → `optimizing 60fps render` → `launching interface`.
4. Total duration ≈ **2.2–2.8 s**. Progress increments randomly (`+2…+8` every 85 ms).
5. At 100 %: after 250 ms add `.out` → the overlay **iris-closes** via `clip-path: circle(150% at 50% 50%) → circle(0% at 50% 50%)` over 1.1 s while the core/meta scale up to 1.6× and fade.
6. At ~750 ms set `document.documentElement.dataset.ready = "true"` → triggers the hero entrance choreography (8.3). Remove the overlay from the DOM at ~1.5 s.
7. **Skip:** clicking anywhere (or pressing `Enter`/`Escape`) finishes immediately. Show a faint `CLICK TO SKIP` hint.
8. **Once per session:** on finish, `sessionStorage.setItem("booted","1")`. If already booted (the init script set `data-ready`) or `prefers-reduced-motion: reduce`, render nothing.
9. While not ready, lock scroll: `html:not([data-ready]) body { overflow: hidden; }`.

```tsx
// components/boot/BootLoader.tsx
"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const MSGS = [
  "initializing flutter engine", "loading dart runtime", "compiling widgets",
  "connecting firebase", "optimizing 60fps render", "launching interface",
];

export default function BootLoader() {
  const [mounted, setMounted] = useState(true);
  const [out, setOut] = useState(false);
  const [pct, setPct] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const ivRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const doneRef = useRef(false);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    if (ivRef.current) clearInterval(ivRef.current);
    setPct(100);
    setTimeout(() => setOut(true), 250);
    setTimeout(() => {
      document.documentElement.dataset.ready = "true";
      try { sessionStorage.setItem("booted", "1"); } catch {}
    }, 750);
    setTimeout(() => setMounted(false), 1500);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (root.dataset.ready === "true" || reduce) {
      root.dataset.ready = "true";
      setMounted(false);
      return;
    }
    let p = 0, shown = 0;
    ivRef.current = setInterval(() => {
      p = Math.min(100, p + Math.random() * 6 + 2);
      setPct(Math.floor(p));
      while (shown < MSGS.length && p >= (shown + 1) * (100 / (MSGS.length + 0.4))) {
        const m = MSGS[shown++];
        setLogs((l) => [...l, m]);
      }
      if (p >= 100) finish();
    }, 85);
    const onKey = (e: KeyboardEvent) => (e.key === "Enter" || e.key === "Escape") && finish();
    window.addEventListener("keydown", onKey);
    return () => { if (ivRef.current) clearInterval(ivRef.current); window.removeEventListener("keydown", onKey); };
  }, [finish]);

  if (!mounted) return null;
  return (
    <div id="boot" className={out ? "out" : ""} onClick={finish} role="status" aria-live="polite" aria-label="Loading portfolio">
      <div className="core"><i /><i /><i /><b className="mono grad">NHT</b></div>
      <div className="meta mono">
        <div className="pcrow"><span>BOOTING PORTFOLIO.EXE</span><strong>{pct}</strong></div>
        <div className="track2"><div id="bbar" style={{ width: `${pct}%` }} /></div>
        <div id="blog">{logs.map((l) => <div key={l}>{l}</div>)}</div>
      </div>
      <div className="skip mono">CLICK TO SKIP</div>
    </div>
  );
}
```

Port the loader CSS (`#boot`, `.core`, rings, `flick`, `.pcrow`, `.track2`, `#bbar`, `#blog`, `.skip`, `.out`) from the reference mockup.

### 8.3 Entrance choreography

Elements that animate in after the loader get the class `enter` plus a delay class. Hidden state applies only while `html:not([data-ready])`.

```css
.enter { transition: opacity .9s cubic-bezier(.2,.7,.2,1), transform .9s cubic-bezier(.2,.7,.2,1); }
html:not([data-ready]) .enter-up    { opacity: 0; transform: translateY(36px); }
html:not([data-ready]) .enter-stage { opacity: 0; transform: scale(.7) rotate(-8deg); }
html:not([data-ready]) .enter-nav   { opacity: 0; transform: translateY(-34px); }
.d1{transition-delay:.15s} .d2{transition-delay:.3s} .d3{transition-delay:.45s} .d4{transition-delay:.6s}
```

Order: navbar drops in → hero badge → h1 → subtitle → typed line → buttons (stagger 150 ms) while the phone spins/scales in with a 250 ms delay.

### 8.4 Ambient background

- **ParticleNetwork** (`<canvas>`, `position: fixed; inset: 0; z-index: -3`): up to 90 nodes (`min(90, W*H/18000)`), velocity ±0.2, bounce off edges. Draw lines between nodes closer than 130 px with alpha `0.22 × (1 − d/130)`. Nodes within 140 px of the pointer are repelled; nodes within 180 px draw a line to the pointer. Colors read from `--rgb`. **Light mode multiplies line alpha by 1.8** for visibility.
- **CursorGlow:** 520 px radial gradient `rgba(var(--rgb), .16) → transparent 65%`, `position: fixed`, follows the pointer. Hidden on touch devices/mobile.
- **ScanlineOverlay:** `repeating-linear-gradient` 1 px lines every 3 px at `opacity .5`, plus a 120 px soft band sweeping top→bottom every 7 s. `pointer-events: none`, `z-index: 50`.

```tsx
// components/background/ParticleNetwork.tsx
"use client";
import { useEffect, useRef } from "react";

type P = { x: number; y: number; vx: number; vy: number };

export default function ParticleNetwork() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const cx = cv.getContext("2d")!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let W = 0, H = 0, raf = 0, mx = -9999, my = -9999;
    let pts: P[] = [];
    const root = document.documentElement;
    let rgb = "0,229,255", k = 1;
    const readTheme = () => {
      rgb = getComputedStyle(root).getPropertyValue("--rgb").trim() || rgb;
      k = root.dataset.mode === "light" ? 1.8 : 1;
    };
    readTheme();
    const mo = new MutationObserver(readTheme);
    mo.observe(root, { attributes: true, attributeFilter: ["data-mode", "data-theme"] });

    const resize = () => {
      W = cv.width = window.innerWidth; H = cv.height = window.innerHeight;
      const n = Math.min(90, Math.floor((W * H) / 18000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4 }));
    };
    const onMove = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);

    const tick = () => {
      cx.clearRect(0, 0, W, H);
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > W) a.vx *= -1;
        if (a.y < 0 || a.y > H) a.vy *= -1;
        const dm = Math.hypot(a.x - mx, a.y - my);
        if (dm < 140) { a.x += ((a.x - mx) / dm) * 1.2; a.y += ((a.y - my) / dm) * 1.2; }
        cx.fillStyle = `rgba(${rgb},.8)`; cx.beginPath(); cx.arc(a.x, a.y, 1.6, 0, 6.3); cx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) { cx.strokeStyle = `rgba(${rgb},${0.22 * k * (1 - d / 130)})`; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); }
        }
        if (dm < 180) { cx.strokeStyle = `rgba(${rgb},${0.35 * k * (1 - dm / 180)})`; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(mx, my); cx.stroke(); }
      }
      raf = requestAnimationFrame(tick);
    };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(tick); };
    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf); mo.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} id="net" aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: -3, width: "100%", height: "100%" }} />;
}
```

### 8.5 Reusable hooks / primitives

```ts
// hooks/useInView.ts
"use client";
import { useEffect, useRef, useState } from "react";
export function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}
```

```ts
// hooks/useTilt.ts — 3D hover tilt (pointer devices only)
"use client";
import { useEffect, useRef } from "react";
export function useTilt<T extends HTMLElement>(max = 12) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(hover: none)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(700px) rotateX(${-y * max}deg) rotateY(${x * max}deg) translateZ(6px)`;
    };
    const leave = () => { el.style.transform = ""; };
    el.addEventListener("mousemove", move); el.addEventListener("mouseleave", leave);
    return () => { el.removeEventListener("mousemove", move); el.removeEventListener("mouseleave", leave); };
  }, [max]);
  return ref;
}
```

```tsx
// components/ui/ScrambleText.tsx — decodes text when scrolled into view
"use client";
import { useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";
const CH = "01<>/\\{}#$%&";
export default function ScrambleText({ text, as: Tag = "h2" }: { text: string; as?: React.ElementType }) {
  const { ref, inView } = useInView<HTMLElement>(0.4);
  const [out, setOut] = useState(text); // SSR + no-JS shows final text
  useEffect(() => {
    if (!inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let f = 0;
    const iv = setInterval(() => {
      setOut(text.split("").map((c, i) => (c === " " ? " " : i < f ? c : CH[Math.floor(Math.random() * CH.length)])).join(""));
      f += 0.7;
      if (f > text.length) { setOut(text); clearInterval(iv); }
    }, 35);
    return () => clearInterval(iv);
  }, [inView, text]);
  return <Tag ref={ref as never} aria-label={text}>{out}</Tag>;
}
```

```tsx
// components/ui/CountUp.tsx
"use client";
import { useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";
export default function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [n, setN] = useState(to); // final value by default (no-JS / reduced motion)
  useEffect(() => {
    if (!inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    const step = Math.max(1, Math.ceil(to / 40));
    const iv = setInterval(() => setN((c) => { const v = Math.min(to, c + step); if (v >= to) clearInterval(iv); return v; }), 30);
    return () => clearInterval(iv);
  }, [inView, to]);
  return <div ref={ref} className="num grad">{n}{suffix}</div>;
}
```

`Reveal.tsx`: wraps children, adds class `rv` then `in` when `useInView` fires (opacity 0 + `translateY(34px)` → none, 0.9 s). Must render visible when reduced-motion is on.

`TypedLines.tsx`: cycles `["> flutter build ipa --release", "> shipping pixel-perfect UI", "> crash-free since day one"]` — type 60 ms/char, hold 1.4 s, delete 28 ms/char, blinking `▍` cursor via `::after`. Respect reduced motion (show the first line statically).

---

## 9. Section specifications

### 9.1 Navbar
- Sticky, `top: 12px`, centered pill `width: min(940px, 92%)`, glass (`--navbg`, `backdrop-filter: blur(16px)`, 1 px `--glass-b` border, `border-radius: 100px`).
- Left: `<NHT/>` mono wordmark. Right: About · Work · Contact links (muted → `--c1` on hover), mode toggle button (34 px circle), three theme swatches, and **Hire Me** gradient pill (`--c1 → --c2`, text `--onacc`).
- Mobile (<760 px): hide text links, keep logo, toggle, swatches, CTA.
- Add active-section highlighting via `IntersectionObserver` (underline in `--c1`).

### 9.2 Hero
- Two columns (`1.2fr 1fr`, gap 40 px, min-height 84 vh); stacks on mobile with the phone first.
- Left: pulsing-dot badge `SYSTEM ONLINE · open to work` → h1 → subtitle → typed terminal line → two buttons (**Explore Projects** primary, **Download Resume ↓** ghost → `/resume.pdf`).
- h1 copy (proposed; **owner may override**): `I build <glitch+gradient>next-gen</glitch> mobile experiences.` Subtitle: `Nafis Hasan — Flutter engineer crafting fast, scalable cross-platform apps with clean architecture and 100% crash-free releases.`
- The word **next-gen** has an animated gradient (`background-size: 250%`, 5 s linear loop) and an RGB-split glitch (two pseudo-elements, `steps(1)` keyframes, fires ~every 3.2 s for ~300 ms).
- Right: `<PhoneMock/>` — 230×470 px device (38 px radius) rotated `rotateY(-18deg) rotateX(6deg)`, bobbing every 6 s, with two orbiting dashed rings (18 s and 28 s, opposite directions) carrying glowing dots. Screen: notch, "Dashboard / LIVE" title, gradient card, six animated equalizer bars, three skeleton lines, and a scanning highlight band every 3 s. **The device screen stays dark in both modes**; in light mode the bezel is a dark glass gradient (`#2b3358 → #0c1126`).
- **TODO(owner):** replace the phone's placeholder screen with a real app screenshot (optional, behind a prop).

### 9.3 Marquee
- Full-width strip with top/bottom hairlines, edges masked (`mask-image` fade 12 %). Items prefixed with `◆` in `--c2`. Duplicate the list twice and translate `-50%` over 26 s, linear, infinite. Pause on hover.
- Items: Flutter, Dart, GetX, Provider, Firebase, REST API, WebSockets, Clean Architecture, Isolates, Google Maps API, AdMob, Crashlytics, SQLite, Hive.

### 9.4 About (bento grid)
- Eyebrow `// 01 about` + `ScrambleText` h2 `Engineering that feels effortless.`
- 4-column grid (2 columns on mobile): four **stat tiles** + two double-width **skill tiles**.
- Stat tiles (CountUp, gradient numerals, 3rem): **2+** Years experience · **5+** Production apps *(TODO(owner): confirm)* · **100%** Crash-free stability · **2** Stores shipped. *(The legacy site also had a "Performance Improvement" stat — TODO(owner): provide the real value or drop it.)*
- Skill tiles (mono label + pills): **State & Architecture** — GetX, Provider, Clean Architecture, Repository Pattern, Isolates · **Backend & Services** — Firebase, REST API, WebSockets, Google Maps, AdMob, In-App Purchases. Add a third group **Tools & Storage** — Git, Postman, Google Cloud, SQLite, Hive, WorkManager, Crashlytics.
- Keep the owner's existing "About me" paragraphs (see 12.1). Render them above the bento grid in `--muted`, max-width 70 ch.
- `GlassTile`: glass bg, 20 px radius, hairline border, **3D tilt on hover** (`useTilt(12)`), **HUD corner brackets** (14 px, 2 px `--c1`) at top-left and bottom-right that expand to 26 px on hover, border → `rgba(var(--rgb), .6)` + glow shadow on hover. Light mode adds `0 10px 30px rgba(24,36,80,.07)` and a `--rgb` glow on hover.

### 9.5 Experience + Education (not in the mockup — build these)
- Vertical timeline, left rail line in `--glass-b` with a gradient "progress" segment that fills as you scroll (`scaleY` driven by `IntersectionObserver` or scroll progress).
- Each entry is a glass card with: role (h3), company link, date range (mono, `--c1`), description. Nodes on the rail are glowing dots; the current role (`Present`) pulses.
- Cards reveal with `Reveal`, alternating slide-in from left/right on desktop; single column on mobile.
- Education sits under it as two compact tiles with date, title, institution (linked).

### 9.6 Projects
- Eyebrow `// 02 work`, h2 `Shipped. Live. Used.`
- **Project card** (one now, but build as a list so more can be added via `data/projects.ts`):
  - 2 columns: left = tech pill, title, description, store/link pills; right = up to 3 phone screenshots with a staggered float (`translateY(-16px)` loop, 5 s, delays `0 / -1.6 / -3.2 s`).
  - **Border = rotating conic-gradient ring, NOT a filled background.** Implement with a masked pseudo-element so only a ~2 px ring shows:

```css
@property --a { syntax: "<angle>"; initial-value: 0deg; inherits: false; }
.proj { position: relative; border-radius: 28px; padding: 36px; background: var(--projbg);
        border: 1px solid var(--glass-b); backdrop-filter: blur(10px); }
.proj::before {
  content: ""; position: absolute; inset: -1px; border-radius: 28px; padding: 2px; pointer-events: none;
  background: conic-gradient(from var(--a), var(--c1), transparent 28%, var(--c3) 55%, transparent 78%, var(--c1));
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor; mask-composite: exclude;
  animation: rot 5s linear infinite;
}
@keyframes rot { to { --a: 360deg; } }
```

  > ⚠️ **Regression guard:** an earlier iteration used `z-index:-1` on a full-size conic pseudo-element, which flooded the whole card with the gradient and made text unreadable. The masked-ring approach above is mandatory. Verify the card interior is a calm glass surface in both modes.
  - Use real screenshots with `next/image` (`width/height` set, `sizes`, `priority={false}`), served from `/public/projects/ginza-xiaoma/`. Fallback to the gradient placeholder if an image is missing.
- Fallback for browsers without `@property`: static gradient ring (no animation).

### 9.7 Contact
- Eyebrow `// 03 contact`, h2 `Let's build something <gradient>extraordinary.</gradient>`, short availability line (keep the existing "Currently available for new opportunities…" text).
- Buttons: **Say Hello** (mailto, primary), **LinkedIn**, **GitHub** (ghost, open in new tab with `rel="noopener noreferrer"`). Also show email and phone as selectable text.
- Optional: copy-to-clipboard on email with a small "Copied" toast.

### 9.8 Footer
- Hairline top border, centered mono text: `© {year} Nafis Hasan Tonmoy`. Keep a short secondary line if desired. Compute `year` at build time.

---

## 10. Interaction & motion catalog

| Effect | Where | Spec |
|---|---|---|
| Boot loader + iris | first visit/session | 8.2 |
| Entrance choreography | hero, nav | 8.3 |
| Particle network | global background | 8.4, pointer-reactive |
| Cursor glow | global | 520 px radial, hidden on touch |
| Scanline sweep | global | 7 s loop, `pointer-events:none` |
| Gradient shimmer text | `.grad` | 5 s linear loop |
| Glitch | "next-gen" | steps(1), 3.2 s cycle |
| Typed terminal | hero | 8.5 |
| Phone float + ring orbit | hero | 6 s bob, rings 18 s / 28 s |
| Equalizer bars | phone screen | `scaleY(.55)` loop 2.4 s, staggered 0.2 s |
| Marquee | below hero | 26 s linear |
| Scramble headings | section h2s | on first view |
| CountUp | stat tiles | 0 → n, ≈1.2 s, on first view |
| Tilt + HUD corners | tiles | 12° max, pointer devices |
| Rotating conic ring | project card | 5 s linear |
| Scroll reveal | sections | `translateY(34px)` → 0, 0.9 s |
| Button hover | CTAs | `translateY(-3px) scale(1.03)`, glow intensifies |
| Pill hover | pills | border + text → `--c1`, soft glow |

**Easing:** `cubic-bezier(.2,.7,.2,1)` for entrances, `cubic-bezier(.77,0,.18,1)` for the iris.

---

## 11. Responsive rules

| Breakpoint | Changes |
|---|---|
| ≤ 1100 px | Reduce horizontal padding; bento stays 4-col |
| ≤ 760 px | Hero & project card → 1 column; phone first (`order:-1`), no tilt/bob (static, 190×380); bento → 2 columns; hide nav text links; hide second ring and **cursor glow**; reduce particle count (≤ 45) |
| ≤ 400 px | h1 min size holds; buttons stack full-width; hide marquee mask if it clips |

Touch devices: disable tilt and cursor glow; keep ambient motion light.

---

## 12. Content (source of truth)

Store in `data/*.ts`. **Preserve existing wording**; this is the text currently live on the site.

### 12.1 About (existing copy — keep)

> A Mid-Level Flutter Developer passionate about building high-performance, scalable, and beautifully designed mobile applications.
>
> With over 2 years of professional experience, I specialize in developing robust cross-platform apps using Flutter and Dart, with a strong focus on maintainable architecture, performance optimization, and smooth user experiences. I enjoy transforming complex product ideas into pixel-perfect interfaces and reliable production systems.
>
> In my work, I focus on writing clean and scalable code using Layered Architecture, Repository Patterns, and modern state management solutions like GetX and Provider. I also have experience integrating REST APIs, Firebase services, real-time systems, and background processing to build apps that perform efficiently even under heavy workloads.
>
> Throughout my career, I have contributed to multiple production apps including marketplaces, AI-powered platforms, productivity tools, and pet care ecosystems, managing everything from feature development and architecture design to Play Store and App Store releases.
>
> Beyond coding, I enjoy continuously improving my craft, learning new technologies, and building products that solve real problems. My goal is to grow into a senior mobile engineer who builds scalable products used by millions of people.

### 12.2 Data files

```ts
// data/site.ts
export const site = {
  name: "Nafis Hasan Tonmoy",
  shortName: "Nafis Hasan",
  title: "Flutter Developer",
  location: "Dhaka, Bangladesh",
  email: "nhtonmoy2@gmail.com",
  phone: "+880 1304-951029",
  linkedin: "https://linkedin.com/in/nafishasantonmoy",
  github: "https://github.com/Nafis71",
  resume: "/resume.pdf",
  url: "https://nafishasantonmoy.vercel.app",
};
export const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
```

```ts
// data/experience.ts
export const experience = [
  {
    role: "Flutter Developer (Mid-Level)", company: "SaraTech Ltd.", url: "https://saratech.com.bd",
    start: "Oct 2025", end: "Present",
    summary: "Led development of cross-platform Flutter apps for Android and iOS, implementing advanced features and integrating REST APIs, Firebase, and third-party services. Optimized performance for 100% crash-free stability and maintained scalable codebases.",
  },
  {
    role: "Junior Flutter Developer", company: "SaraTech Ltd.", url: "https://saratech.com.bd",
    start: "Mar 2024", end: "Oct 2025",
    summary: "Assisted in developing cross-platform apps, implementing core features and integrating REST APIs. Converted Figma designs into pixel-perfect UI and collaborated with the team to deliver features on schedule.",
  },
];
```

```ts
// data/education.ts
export const education = [
  { title: "BSc in Computer Science & Engineering", org: "Bangladesh University of Business and Technology", url: "https://www.bubt.edu.bd/", place: "Dhaka, Bangladesh", start: "Jan 2020", end: "Mar 2024" },
  { title: "App Development with Flutter", org: "Ostad", url: "https://ostad.app/", place: "Coursework", start: "Mar 2023", end: "Sep 2023" },
];
```

```ts
// data/skills.ts
export const marquee = ["Flutter","Dart","GetX","Provider","Firebase","REST API","WebSockets","Clean Architecture","Isolates","Google Maps API","AdMob","Crashlytics","SQLite","Hive"];
export const skillGroups = [
  { label: "State & Architecture", items: ["GetX","Provider","Clean Architecture","Repository Pattern","Isolates"] },
  { label: "Backend & Services",   items: ["Firebase","REST API","WebSockets","Google Maps","AdMob","In-App Purchases"] },
  { label: "Tools & Storage",      items: ["Git","Postman","Google Cloud","SQLite","Hive","WorkManager","Crashlytics"] },
];
export const stats = [
  { to: 2,   suffix: "+", label: "Years experience" },
  { to: 5,   suffix: "+", label: "Production apps" },   // TODO(owner): confirm real number
  { to: 100, suffix: "%", label: "Crash-free stability" },
  { to: 2,   suffix: "",  label: "Stores shipped" },
];
```

```ts
// data/projects.ts
export const projects = [
  {
    title: "GINZA XIAOMA",
    stack: ["Flutter", "Dart", "REST API", "Firebase", "GetX"],
    description: "A luxury resale app for Hermès products, enabling users to buy, sell, and consign premium items across Japan and Hong Kong. Successfully published on App Store & Play Store.",
    badges: ["App Store", "Play Store", "REST API"],
    images: [
      "/projects/ginza-xiaoma/1.png",  // TODO(owner): copy from current site /mobilepictures/ginxaxioma/*
      "/projects/ginza-xiaoma/2.png",
      "/projects/ginza-xiaoma/3.png",
    ],
    links: {}, // TODO(owner): store URLs
  },
];
```

---

## 13. Accessibility, performance, SEO

**Accessibility**
- All text ≥ WCAG AA in **both** modes (check `--muted` on `--bg`, gradient CTA text, pills). Fix tokens, not individual components.
- `@media (prefers-reduced-motion: reduce)`: disable particle canvas, scanline sweep, glitch, orbiting rings, marquee scroll, tilt, typed animation, and the loader; show final states immediately.
- Keyboard: skip link to `#main`; visible `:focus-visible` rings (`2px solid var(--c1)` + offset); theme swatches are a `radiogroup`; boot loader is skippable by key.
- Decorative layers (`canvas`, scanlines, rings, glow) are `aria-hidden="true"` and `pointer-events: none`.
- Headings in order (one `h1`). Scramble text keeps the real text in `aria-label`.
- Buttons are real `<button>`; links are real `<a>`. Min tap target 40 px.

**Performance**
- Fonts via `next/font` only. Images via `next/image`.
- Particle loop pauses on `document.hidden` and when reduced-motion is on; cap at 90 nodes (45 on mobile).
- `backdrop-filter` only on nav, tiles, project card; avoid stacking many blurred layers.
- Animate only `transform` and `opacity` (plus `clip-path` for the iris). Add `will-change: transform` to tilt tiles only.
- No layout shift: reserve phone/image dimensions; entrance transforms don't affect layout.
- Targets (Lighthouse mobile): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.

**SEO / metadata** — keep existing and extend:

```ts
export const metadata = {
  metadataBase: new URL("https://nafishasantonmoy.vercel.app"),
  title: "Nafis Hasan Tonmoy — Flutter Developer",
  description: "Nafis Hasan Tonmoy — Flutter developer building cross-platform mobile apps in Dhaka, Bangladesh.",
  alternates: { canonical: "/" },
  openGraph: { title: "Nafis Hasan Tonmoy — Flutter Developer", description: "Cross-platform mobile apps with Flutter, Dart & Firebase.", url: "/", type: "website", images: ["/og.png"] },
  twitter: { card: "summary_large_image" },
};
```
- Add `public/og.png` (1200×630) — TODO(owner) or generate with `app/opengraph-image.tsx`.
- Add JSON-LD `Person` (name, jobTitle, url, sameAs: LinkedIn + GitHub, address Dhaka/BD).
- Add `app/sitemap.ts` and `app/robots.ts` if missing.

**next.config redirect for the old resume URL:**

```js
async redirects() {
  return [{ source: "/md%20nafis%20hasan%20tonmoy_resume.pdf", destination: "/resume.pdf", permanent: true }];
}
```

---

## 14. Light / dark QA notes (common pitfalls)

- **Never hardcode** `#fff`, `#000`, or `rgba(255,255,255,…)` in components — use tokens (`--glass`, `--text`, `--pillbg`, …).
- The phone screen is intentionally dark in light mode; its text uses a fixed `#eaf0ff`, not `var(--text)`.
- Button/CTA label color is `--onacc` (dark in dark mode, **white** in light mode).
- Particle line alpha is boosted ×1.8 in light mode; verify visibility on `#f3f6fc`.
- `color-scheme` must flip with the mode so native scrollbars/inputs match.
- The scanline overlay uses `--scanline` (white lines in dark, navy lines in light).
- Check the sunset light theme's yellow (`--c3:#d9a000`) in gradient text for legibility on cream `#fff6f1`.

---

## 15. Implementation plan (do in order)

**Phase 0 — Recon**
- [ ] Inspect the repo (router, TS, styling system, package manager). Write a 5-line summary of findings.
- [ ] Run install, lint, typecheck, build to establish a green baseline.
- [ ] Copy `docs/reference/portfolio-reference.html` locally and open it as the visual target.

**Phase 1 — Foundation**
- [ ] Add fonts via `next/font`; add tokens (Section 5) and base styles to `globals.css`.
- [ ] Add the no-flash init script and `ThemeControls` (Section 8.1). Verify: reload keeps mode/theme with no flash.
- [ ] Rename resume → `public/resume.pdf`; add redirect; update links.
- [ ] Create `data/*.ts` from Section 12 and wire existing sections to read from them.

**Phase 2 — Background & chrome**
- [ ] `ParticleNetwork`, `CursorGlow`, `ScanlineOverlay`.
- [ ] `Navbar` (glass pill, active-section highlight), `Footer`.

**Phase 3 — Hero + intro**
- [ ] `BootLoader` + entrance choreography classes (8.2, 8.3).
- [ ] `Hero`, `PhoneMock`, `TypedLines`, glitch/gradient headline.
- [ ] `Marquee`.

**Phase 4 — Content sections**
- [ ] `About` (copy + `CountUp` stat tiles + grouped skills in `GlassTile`s).
- [ ] `Experience` timeline + `Education`.
- [ ] `Projects` with the masked conic ring (9.6) and screenshots.
- [ ] `Contact`.

**Phase 5 — Polish & hardening**
- [ ] `ScrambleText` on section headings; `Reveal` wrappers.
- [ ] Reduced-motion pass; touch-device pass; mobile breakpoints (Section 11).
- [ ] SEO metadata, JSON-LD, OG image, sitemap/robots.
- [ ] Lighthouse + manual QA (Section 16). Fix findings.

---

## 16. Acceptance criteria (definition of done)

**Visual**
- [ ] Opens in **light mode** by default; ☾/☀ toggle switches to dark and the choice persists across reloads **without a flash**.
- [ ] All three themes work in both modes; particles, glows, borders, gradients all recolor live.
- [ ] Project card shows a thin rotating gradient **ring** only; the interior is clean glass with readable text in both modes.
- [ ] Phone mock floats, rings orbit, equalizer animates; device screen stays dark in light mode.
- [ ] Matches the reference mockup's look within reason (spacing, radii, glow, typography).

**Motion**
- [ ] First visit in a session: boot loader plays (~2.5 s), iris-closes, then nav drops in and hero staggers up. Click/Enter/Escape skips it.
- [ ] Second load in the same session: **no loader**, content is immediately visible.
- [ ] Headings scramble once on first view; stat counters count up once; tiles tilt on hover (desktop only).
- [ ] `prefers-reduced-motion: reduce` → no loader, no canvas, no ambient motion, all content immediately visible and final.

**Functional**
- [ ] All nav anchors scroll to the correct sections; active link highlights while scrolling.
- [ ] Resume downloads from `/resume.pdf`; old URL redirects (301).
- [ ] Email/phone/LinkedIn/GitHub links work; external links use `rel="noopener noreferrer"`.
- [ ] No hydration warnings in the console; no layout shift from animations.

**Quality**
- [ ] `lint`, `typecheck`, and `build` pass with zero errors.
- [ ] Lighthouse mobile: Perf ≥ 90, A11y ≥ 95, BP ≥ 95, SEO ≥ 95.
- [ ] Tested at 360, 390, 768, 1024, 1440 px; Chrome, Safari (iOS), Firefox.
- [ ] No new runtime dependencies (or each one justified in the PR description).

---

## 17. Open items for the owner (agent: leave as marked TODOs, don't guess)

1. Confirm the **production apps** count and whether to keep a "Performance Improvement" stat.
2. Provide **real project screenshots** (or copy them from the current site's `/mobilepictures/ginxaxioma/`), plus App Store / Play Store URLs.
3. Provide **more projects** if desired (the data model already supports a list).
4. Approve or replace the **hero headline** (`I build next-gen mobile experiences.`; legacy was "Hello / I'm Nafis Hasan / Software Engineer").
5. Provide an **OG image** (1200×630) or approve auto-generation.
6. Decide whether to keep all three accent themes or ship only `cyber`.

---

## 18. Kickoff prompt

Paste this into OpenCode from the repo root:

```text
Read docs/PORTFOLIO_REDESIGN.md fully, and open docs/reference/portfolio-reference.html as the visual source of truth.

First do Phase 0 (recon): inspect the repo and tell me the router type, TypeScript/JS, styling system, and package manager, then confirm a green baseline (install, lint, typecheck, build). Adapt the spec to what actually exists.

Then implement Phases 1 and 2 only. After each phase run lint, typecheck, and build, fix any errors, and give me a short summary plus anything marked TODO(owner). Do not start the next phase until I say "continue". Do not add runtime dependencies without asking. Preserve all existing content and routes.
```

Follow-ups, one at a time: `continue` → Phase 3, then 4, then 5. After Phase 5: `Run the Section 16 acceptance checklist and report pass/fail per item.`
