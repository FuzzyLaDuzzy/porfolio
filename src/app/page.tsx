"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  animate,
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { asset, education, links, projects, skills, text, type Flow, type Lang, type ProjectText } from "./content";

/* ---------- animation presets ---------- */

// Short and early: a section that takes long to show reads as a slow site
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04 } },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

// Start showing a block a little before its top reaches the screen (10% of the screen's height below it),
// so it's already coming in when it appears. A share of its height ("amount") grows with the block: the
// tall Projects section needed most of a phone screen of it in view before showing.
const reveal = { once: true, margin: "0px 0px 10% 0px" } as const;

/* ---------- shared styles ---------- */

// A white icon inside a pillButton (with `group`): the button's background flips under the mouse, and with the theme
const whiteIcon = "group-hover:invert group-active:invert light:invert light:group-hover:invert-0 light:group-active:invert-0";

const pillButton =
  "inline-flex items-center justify-center gap-2 bg-paper/70 text-ink border border-ink/30 rounded-full backdrop-blur-sm transition-colors duration-300 hover:bg-ink hover:text-paper active:bg-ink active:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

const solidButton =
  "inline-flex items-center justify-center gap-2 bg-ink text-paper border border-ink rounded-full transition-colors duration-300 hover:bg-ink/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

// spotlight: the light that follows the mouse (globals.css)
const cardClass =
  "spotlight relative border border-ink/10 p-5 sm:p-6 rounded-xl bg-paper/70 backdrop-blur-sm text-ink shadow-lg transition-all duration-300 hover:border-ink/30 hover:shadow-2xl hover:shadow-black/40 light:hover:shadow-black/10";

// The smaller course projects go in a compact list under the cards
const mainProjects = projects.filter((project) => !project.academic);
const academicProjects = projects.filter((project) => project.academic);

// Projects with a demo take a whole row, the others go two to a row. One left alone in its row (the next
// project has a demo, or there is none) takes the whole row too, so there's no empty space beside it
const aloneInRow = new Set<string>();
{
  let besidePrevious = false;
  mainProjects.forEach((project, i) => {
    if (project.video) {
      besidePrevious = false;
      return;
    }
    const next = mainProjects[i + 1];
    if (!besidePrevious && (!next || next.video)) aloneInRow.add(project.key);
    besidePrevious = !besidePrevious;
  });
}

// The Projects filter: the languages and frameworks from Skills that some project lists in its tags
const projectTechs = [...skills.languages, ...skills.frameworks]
  .map((skill) => skill.name)
  .filter((name) => projects.some((project) => project.tags.includes(name)));

const SECTION_IDS = ["about", "skills", "projects", "education", "contacts"] as const;
type SectionId = (typeof SECTION_IDS)[number];

/* ---------- small components ---------- */

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center mb-6">
      <h2 className="text-2xl sm:text-3xl font-semibold text-ink">{title}</h2>
      <motion.span
        initial={{ width: "0rem" }}
        whileInView={{ width: "3rem" }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, delay: 0.05, ease: "easeOut" }}
        className="h-0.5 bg-accent mt-2 rounded-full"
      />
    </div>
  );
}

function Section({
  id,
  title,
  wide,
  children,
}: {
  id: SectionId;
  title: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={reveal}
      variants={fadeInUp}
      className={`w-full z-10 scroll-mt-24 ${wide ? "max-w-5xl" : "max-w-4xl"}`}
    >
      <SectionHeading title={title} />
      {children}
    </motion.section>
  );
}

// Copies a text and says so for a moment
function useCopy() {
  const [done, setDone] = useState(false);
  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch {
      /* clipboard unavailable — ignore */
    }
  };
  return [done, copy] as const;
}

function CopyButton({
  value,
  label,
  doneLabel,
  className = "px-3 py-1 text-xs",
}: {
  value: string;
  label: string;
  doneLabel: string;
  className?: string;
}) {
  const [done, copy] = useCopy();
  return (
    <button type="button" onClick={() => copy(value)} className={`${pillButton} ${className} shrink-0`} aria-live="polite">
      {done ? doneLabel : label}
    </button>
  );
}

// Copies the address of one project (…/#dqvouch), to send someone straight to it. It's a real link, so the
// browser's own ways (new tab, right-click, no clipboard) work too
function ProjectLink({ id, label, doneLabel }: { id: string; label: string; doneLabel: string }) {
  const [done, copy] = useCopy();
  return (
    <a
      href={`#${id}`}
      aria-label={label}
      title={done ? doneLabel : label}
      onClick={(e) => {
        if (!navigator.clipboard || e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        copy(e.currentTarget.href);
      }}
      className={`ml-auto self-start shrink-0 grid place-items-center w-7 h-7 rounded-full transition-colors hover:bg-ink/10 focus-visible:outline-2 focus-visible:outline-ink ${done ? "text-accent" : "text-gray-400 hover:text-ink"}`}
    >
      <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d={done ? "m5 12 5 5 9-10" : "M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.5-1.5"} />
      </svg>
      <span role="status" className="sr-only">{done ? doneLabel : ""}</span>
    </a>
  );
}

/* ---------- a number that counts up the first time it's on screen ---------- */

// The real number is in the page's HTML (search engines, screen readers, link previews, no JavaScript). Once
// the page runs, a number still below the screen drops to 0, out of sight, and counts up when it's reached
function CountUp({ value, suffix = "", reduceMotion }: { value: number; suffix?: string; reduceMotion: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [shown, setShown] = useState(value);
  const counting = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (reduceMotion || !el || el.getBoundingClientRect().top < window.innerHeight) return;
    counting.current = true;
    setShown(0);
  }, [reduceMotion]);

  useEffect(() => {
    if (!inView || !counting.current) return;
    const controls = animate(0, value, { duration: 1.4, ease: "easeOut", onUpdate: (v) => setShown(Math.round(v)) });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {shown}
      {suffix}
    </span>
  );
}

/* ---------- a project's demo: plays only while it's on screen ---------- */

type ProjectVideoProps = {
  src: string;
  poster: string;
  label: string;
  enlargeLabel: string;
  closeLabel: string;
  reduceMotion: boolean;
  className: string;
};

// Two arrows out (enlarge) or in (back to the card)
function ExpandIcon({ inward = false }: { inward?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {inward ? (
        <path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7" />
      ) : (
        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
      )}
    </svg>
  );
}

// Where the enlarged video goes: centred, as big as the screen allows at the video's own shape
type Enlarged = { from: DOMRect; left: number; top: number; w: number; h: number };

function ProjectVideo({ src, poster, label, enlargeLabel, closeLabel, reduceMotion, className }: ProjectVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const expandRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const [big, setBig] = useState<Enlarged | null>(null);
  const [mounted, setMounted] = useState(false); // the enlarged video goes in <body>, which exists only in the browser

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduceMotion) return;
    if (inView) video.play().catch(() => {});
    else video.pause();
  }, [inView, reduceMotion]);

  // the video grows out of its card to the middle of the screen, over the dimmed page; the page doesn't scroll
  // under it, and Esc, a click or the button take it back
  const enlarge = () => {
    const video = ref.current;
    if (!video) return;
    const from = video.getBoundingClientRect();
    const ratio = video.videoWidth && video.videoHeight ? video.videoWidth / video.videoHeight : from.width / from.height;
    const w = Math.min(window.innerWidth * 0.92, window.innerHeight * 0.86 * ratio);
    const h = w / ratio;
    setBig({ from, left: (window.innerWidth - w) / 2, top: (window.innerHeight - h) / 2, w, h });
  };

  const close = () => {
    setBig(null);
    expandRef.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (!big) return;
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [big]);

  // the enlarged video starts exactly over the small one: same place, same size
  const start = big && {
    x: big.from.left - big.left,
    y: big.from.top - big.top,
    scaleX: big.from.width / big.w,
    scaleY: big.from.height / big.h,
  };

  return (
    <>
      <video
        ref={ref}
        className={`border border-ink/10 bg-black cursor-zoom-in ${className}`}
        src={asset(src)}
        poster={asset(poster)}
        muted
        loop
        playsInline
        preload="metadata"
        controls={reduceMotion}
        aria-label={label}
        onClick={enlarge}
      />
      <button
        ref={expandRef}
        type="button"
        onClick={enlarge}
        aria-label={enlargeLabel}
        title={enlargeLabel}
        className="absolute right-2 bottom-2 grid place-items-center w-8 h-8 rounded-full border border-white/30 bg-black/75 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-white"
      >
        <ExpandIcon />
      </button>
      {mounted &&
        createPortal(
          <AnimatePresence>
            {big && start && (
              <motion.div
                key="enlarged"
                role="dialog"
                aria-modal="true"
                aria-label={label}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.25 }}
                onClick={close}
                className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm cursor-zoom-out"
              >
                <motion.video
                  src={asset(src)}
                  poster={asset(poster)}
                  muted
                  loop
                  playsInline
                  autoPlay={!reduceMotion}
                  controls={reduceMotion}
                  onLoadedMetadata={(e) => {
                    e.currentTarget.currentTime = ref.current?.currentTime ?? 0; // carries on where the small one was
                  }}
                  style={{ position: "fixed", left: big.left, top: big.top, width: big.w, height: big.h, originX: 0, originY: 0 }}
                  initial={start}
                  animate={{ x: 0, y: 0, scaleX: 1, scaleY: 1 }}
                  exit={start}
                  transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 30 }}
                  className="rounded-xl border border-white/15 bg-black object-contain shadow-2xl shadow-black/60"
                />
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label={closeLabel}
                  title={closeLabel}
                  className="fixed right-4 top-4 grid place-items-center w-10 h-10 rounded-full border border-white/30 bg-black/75 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-white"
                >
                  <ExpandIcon inward />
                </button>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}

/* ---------- the first screen's entrance, in CSS (.hero-in in globals.css) ---------- */

// When an element comes in (seconds after the page is drawn) and from where: lower (y), smaller, blurred
function enter(delay: number, from: { y?: string; scale?: number; blur?: string; duration?: number } = {}) {
  return {
    "--delay": `${delay}s`,
    "--from-y": from.y,
    "--from-scale": from.scale,
    "--from-blur": from.blur,
    "--duration": from.duration && `${from.duration}s`,
  } as React.CSSProperties;
}

/* ---------- the name comes in letter by letter, out of a blur ---------- */

function RevealName({ name }: { name: string }) {
  let order = 0; // position of the letter in the whole name, for its delay
  return (
    <span aria-hidden>
      {name.split(" ").map((word, w) => (
        // words don't break inside; the space between them is outside, where a line may break
        <span key={w}>
          {w > 0 && " "}
          <span className="inline-block whitespace-nowrap">
            {[...word].map((letter, l) => (
              <span key={l} className="inline-block hero-in" style={enter(0.1 + order++ * 0.035, { y: "0.35em", blur: "8px" })}>
                {letter}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

/* ---------- moves a little slower than the page as it scrolls by, for depth ---------- */

function Parallax({ reduceMotion, className, children }: { reduceMotion: boolean; className: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [14, -14]);
  return (
    <motion.div ref={ref} style={reduceMotion ? undefined : { y }} className={className}>
      {children}
    </motion.div>
  );
}

/* ---------- dqvouch's seven stages: one lane per actor, and a line that passes the work between them ---------- */

// the model, the code and the person, with the colors (globals.css) and icons dqvouch itself uses for them
const flowActors = [
  { lane: 14, color: "var(--flow-model)", icon: "M12 3c.9 4.4 3.6 7.1 8 8-4.4.9-7.1 3.6-8 8-.9-4.4-3.6-7.1-8-8 4.4-.9 7.1-3.6 8-8z" },
  { lane: 42, color: "var(--flow-code)", icon: "M8 7 3 12l5 5M16 7l5 5-5 5M13.5 5l-3 14" },
  { lane: 70, color: "var(--flow-person)", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" },
];
// the line's stops, as [actor, stage]. In the fifth stage the model proposes and the code checks
const flowStops = [[1, 0], [0, 1], [1, 2], [0, 3], [0, 4], [1, 4], [2, 5], [1, 6]];

// Runs down the text column, or, when `wide`, across the whole card
function DqvouchFlow({ flow, wide = false }: { flow: Flow; wide?: boolean }) {
  const step = wide ? 140 : 60; // from one stage to the next. Down the column it's also the height of the text rows
  const length = flow.stages.length * step;
  const points = flowStops.map(([actor, stage]) => {
    const { lane } = flowActors[actor];
    return wide ? [stage * step + 12, lane] : [lane, stage * step + 14];
  });
  const line = points
    .map(([x, y], i) => {
      if (i === 0) return `M${x} ${y}`;
      if (flowStops[i][1] === flowStops[i - 1][1]) return `L${x} ${y}`;
      const [px, py] = points[i - 1];
      return wide ? `C${x - step / 2} ${py} ${x - step / 2} ${y} ${x} ${y}` : `C${px} ${y - step / 2} ${x} ${y - step / 2} ${x} ${y}`;
    })
    .join("");
  return (
    <div>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 mb-4 text-xs text-gray-300">
        {flow.who.map(([name, does], i) => (
          <li key={name} className="flex items-center gap-1.5">
            <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke={flowActors[i].color} strokeWidth={2.25} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
              <path d={flowActors[i].icon} />
            </svg>
            <span>
              <span className="font-semibold text-ink">{name}</span> {does}
            </span>
          </li>
        ))}
      </ul>
      <div className={wide ? "" : "flex gap-3"}>
        <svg
          aria-hidden
          viewBox={wide ? `0 0 ${length} 84` : `0 0 84 ${length}`}
          fill="none"
          className={wide ? "w-full" : "w-[5.25rem] h-[26.25rem] shrink-0"}
        >
          <path d={line} stroke="var(--ink)" strokeOpacity={0.12} strokeWidth={1.5} />
          <path d={line} pathLength={1} strokeDasharray={1} stroke="var(--ink)" strokeOpacity={0.55} strokeWidth={1.5} className="flow-line" />
          {flowStops.map(([actor], i) => (
            <g key={i} transform={`translate(${points[i][0]} ${points[i][1]})`}>
              <circle r={11} fill="var(--background)" />
              <g className="flow-stop" style={{ "--stop": i } as React.CSSProperties}>
                <circle r={11} fill={flowActors[actor].color} fillOpacity={0.15} stroke={flowActors[actor].color} strokeWidth={1.25} />
                <path d={flowActors[actor].icon} transform="translate(-6 -6) scale(0.5)" stroke={flowActors[actor].color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>
          ))}
        </svg>
        <ol className={wide ? "grid grid-cols-7 mt-2" : "min-w-0"}>
          {flow.stages.map(([name, what], stage) => (
            <li
              key={name}
              className={`flow-stop pt-1 ${wide ? "pr-4" : "h-[3.75rem]"}`}
              style={{ "--stop": flowStops.findIndex((stop) => stop[1] === stage) } as React.CSSProperties}
            >
              <p className="text-sm leading-5 font-semibold text-ink">
                {name}
                <span className="sr-only"> ({flowStops.filter((stop) => stop[1] === stage).map((stop) => flow.who[stop[0]][0]).join(" + ")})</span>
              </p>
              <p className="text-xs leading-4 text-gray-400">{what}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ---------- typing title ---------- */

function useTypewriter(words: readonly string[], disabled: boolean) {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState("");

  useEffect(() => {
    setIndex(0);
  }, [words]);

  useEffect(() => {
    const word = words[index % words.length];
    if (disabled) {
      setShown(word);
      return;
    }
    let char = 0;
    let pause: ReturnType<typeof setTimeout> | undefined;
    const typing = setInterval(() => {
      char++;
      setShown(word.slice(0, char));
      if (char >= word.length) {
        clearInterval(typing);
        pause = setTimeout(() => setIndex((i) => (i + 1) % words.length), 3500);
      }
    }, 90);
    return () => {
      clearInterval(typing);
      if (pause) clearTimeout(pause);
    };
  }, [index, words, disabled]);

  return shown;
}

/* ---------- page ---------- */

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<SectionId | null>(null);
  const navClicked = useRef(false); // after a nav click, keep that link lit until the user scrolls by hand
  // The built HTML is the full-motion page (the build can't know the visitor's setting): switching to the
  // reduced one only after the first render keeps that render the same as the HTML, which React requires
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const reduceMotion = mounted && prefersReducedMotion;

  // the moving background: after the page's load event, unless motion is reduced or the connection is slow
  const [backgroundVideo, setBackgroundVideo] = useState(false);
  const [backgroundPlaying, setBackgroundPlaying] = useState(false);
  useEffect(() => {
    if (!mounted || prefersReducedMotion) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (connection?.saveData || ["slow-2g", "2g", "3g"].includes(connection?.effectiveType ?? "")) return;
    const start = () => setBackgroundVideo(true);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, [mounted, prefersReducedMotion]);

  const t = text[lang];
  const typed = useTypewriter(t.titles, reduceMotion);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  // Scrolling away from the hero, it sinks a little slower than the page and fades out
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScrolled } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroOpacity = useTransform(heroScrolled, [0, 0.75], [1, 0]);
  const heroScale = useTransform(heroScrolled, [0, 1], [1, 0.9]);
  const heroY = useTransform(heroScrolled, [0, 1], [0, 120]);

  // Education's timeline line draws itself down as its entries scroll up the screen
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: timelineScrolled } = useScroll({ target: timelineRef, offset: ["start 85%", "end 55%"] });
  const timelineLine = useSpring(timelineScrolled, { stiffness: 120, damping: 30 });

  // Projects: the technology picked in the filter, null for all
  const [tech, setTech] = useState<string | null>(null);

  // Language: the link's (?lang=pt), else the remembered choice, else the browser's (pt-PT / pt-BR → PT)
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get("lang");
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("lang");
    } catch {}
    if (asked === "en" || asked === "pt") setLang(asked);
    else if (saved === "en" || saved === "pt") setLang(saved);
    else if (navigator.language?.toLowerCase().startsWith("pt")) setLang("pt");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-PT" : "en";
    try {
      localStorage.setItem("lang", lang);
    } catch {}
  }, [lang]);

  const toggleLanguage = () => {
    const next = lang === "en" ? "pt" : "en";
    setLang(next);
    // a ?lang= in the address follows the switch: left as it was, a reload would undo it
    const url = new URL(window.location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", next);
      window.history.replaceState(null, "", url);
    }
  };

  // A link to one project (…/#dqvouch): the browser sets off for the card before the page is in the visitor's
  // language, and while the card is still coming in, so it would stop a little off. This goes to the card's own
  // place (offsetTop leaves the entrance's movement out). Not on a reload or going back: those keep their place
  useEffect(() => {
    if (!mounted) return; // set together with the language: from here on the texts are the final ones
    const card = document.getElementById(window.location.hash.slice(1));
    const visit = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (!card || visit?.type !== "navigate") return;
    let top = -parseFloat(getComputedStyle(card).scrollMarginTop);
    for (let el: HTMLElement | null = card; el; el = el.offsetParent as HTMLElement | null) top += el.offsetTop;
    window.scrollTo(0, top);
  }, [mounted]);

  // The theme is <html data-theme> (globals.css). layout.tsx puts the remembered one there before the page is
  // drawn, so React keeps no copy of it; a phone's browser bar takes the page's color
  const paintBrowserBar = () => {
    const color = getComputedStyle(document.documentElement).getPropertyValue("--background");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
  };
  useEffect(paintBrowserBar, []);

  const toggleTheme = () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    paintBrowserBar();
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  // Nav background on scroll + highlight the section in view: the last one whose top has
  // passed a line just under the bar. Near the end of the page the line slides down to the
  // bottom of the screen, so the last short sections, which can't scroll up to the bar,
  // still get their turn (a fixed line in the middle of a tall screen skipped them)
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (navClicked.current) return;
      const toBottom = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      // lower than where a nav click leaves a section's top (scroll-mt-24: 96px, 120px on a big screen)
      const underBar = 150;
      const line = underBar + Math.max(0, window.innerHeight - underBar - toBottom);
      let current: SectionId | null = null;
      for (const id of SECTION_IDS) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line) current = id;
      }
      setActive(current);
    };
    // the person scrolls by themselves: the highlight follows the page again. Pressing a button or a link
    // isn't that: between a nav button's press and its click, the smooth scroll of the previous click
    // still runs, and the highlight jumped to the section it was passing, the wrong way, before the click
    const byHand = (e: Event) => {
      if (e.type === "pointerdown" && (e.target as Element | null)?.closest?.("button, a")) return;
      if (e instanceof KeyboardEvent && ["Enter", " ", "Tab"].includes(e.key)) return;
      navClicked.current = false;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const handEvents = ["wheel", "touchmove", "pointerdown", "keydown"] as const;
    handEvents.forEach((e) => window.addEventListener(e, byHand, { passive: true }));

    return () => {
      window.removeEventListener("scroll", onScroll);
      handEvents.forEach((e) => window.removeEventListener(e, byHand));
    };
  }, []);

  // The card under the mouse learns where the mouse is, for its spotlight (globals.css)
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest<HTMLElement>(".spotlight");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${e.clientX - box.left}px`);
      card.style.setProperty("--spot-y", `${e.clientY - box.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Close mobile menu with Escape and lock page scroll while it is open
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const scrollTo = (id: SectionId) => {
    setMenuOpen(false);
    navClicked.current = true;
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  const navItems = SECTION_IDS.map((id) => ({ id, label: t.nav[id] }));

  const socials = [
    { href: links.github, icon: "/github.png", label: "GitHub", tint: "invert light:invert-0" },
    { href: links.linkedin, icon: "/linkedin2.png", label: "LinkedIn", tint: "light:invert light:mix-blend-screen" },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center px-4 sm:px-8 pb-10 gap-20 sm:gap-24 font-sans relative isolate overflow-x-hidden">
      {/* Skip link for keyboard users */}
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-ink focus:text-paper focus:px-4 focus:py-2 focus:rounded-md"
      >
        Skip to content
      </a>

      {/* Scroll progress bar */}
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed top-0 left-0 right-0 h-0.5 bg-accent origin-left z-[55]"
      />

      {/* Background: the still image at once; the moving one (a 3.8 MB video) only once the page has loaded,
          so it never competes with the page's own files, and never on a slow connection or in data saver mode */}
      <div className="fixed inset-0 -z-10 overflow-hidden opacity-30 light:invert" aria-hidden>
        <Image src={asset("/wavy-poster.jpg")} alt="" fill className="object-cover" />
        {backgroundVideo && (
          <video
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${backgroundPlaying ? "opacity-100" : "opacity-0"}`}
            autoPlay
            loop
            muted
            playsInline
            src={asset("/wavy-bg.mp4")}
            onPlaying={() => setBackgroundPlaying(true)}
          />
        )}
      </div>
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-paper/10 via-paper/30 to-paper/60" aria-hidden />

      {/* ---------- Top navigation ---------- */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-paper/60 backdrop-blur-md border-b border-ink/10" : "bg-transparent"
        }`}
      >
        <nav className="max-w-5xl mx-auto flex items-center justify-between px-4 sm:px-8 h-16" aria-label="Main">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })}
            className="font-semibold tracking-tight text-ink text-lg"
          >
            FS<span className="text-accent">.</span>
          </button>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-7">
            {navItems.map((item) => (
              <li key={item.id} className="relative">
                <button
                  onClick={() => scrollTo(item.id)}
                  className={`text-sm transition-colors ${
                    active === item.id ? "text-ink" : "text-gray-400 hover:text-ink"
                  }`}
                >
                  {item.label}
                </button>
                {active === item.id && (
                  <motion.span
                    layoutId="nav-underline"
                    // a quick spring: it gets there in about a quarter of a second, and a new click mid-way
                    // carries on from where it is
                    transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 550, damping: 40 }}
                    className="absolute left-0 right-0 -bottom-1.5 h-0.5 bg-accent rounded-full"
                  />
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label={t.switchTheme}
              title={t.switchTheme}
              className={`${pillButton} w-9 h-9`}
            >
              {/* the theme it switches to: the sun while it's dark, the moon while it's light */}
              <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <g className="light:hidden">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </g>
                <path className="hidden light:inline" d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" />
              </svg>
            </button>
            <button
              onClick={toggleLanguage}
              aria-label={t.switchLangLabel}
              title={t.switchLangLabel}
              className={`${pillButton} px-4 py-1.5 text-sm font-medium`}
            >
              {t.switchLang}
            </button>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? t.closeMenu : t.menu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className={`md:hidden ${pillButton} w-10 h-10 text-lg`}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden fixed inset-0 top-16 bg-paper/95 backdrop-blur-md text-ink flex flex-col items-center justify-center z-40"
          >
            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-7 text-center"
            >
              {navItems.map((item) => (
                <motion.li key={item.id} variants={staggerItem}>
                  <button onClick={() => scrollTo(item.id)} className="text-2xl">
                    {item.label}
                  </button>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------- Hero ---------- */}
      <section ref={heroRef} className="min-h-[100svh] w-full flex flex-col items-center justify-center pt-20 z-10 text-center">
        <motion.div
          style={reduceMotion ? undefined : { opacity: heroOpacity, scale: heroScale, y: heroY }}
          className="flex flex-col items-center gap-5"
        >
          {/* the circle grows in, then floats: two boxes, since both move it (transform) */}
          <div className="hero-in" style={enter(0, { scale: 0.85, duration: 0.8 })}>
            <div
              // a true circle (same width and height), in the accent green
              className="float w-56 h-56 sm:w-72 sm:h-72 overflow-hidden relative rounded-full ring-2 ring-accent/50 hover:ring-accent/80 transition-[box-shadow] duration-300 shadow-[0_0_40px_color-mix(in_oklab,var(--accent)_20%,transparent)]"
            >
              {/* a square crop of profile4.jpg on the head and shoulders: a CSS zoom inside the floating circle
                  drew the face outside the ring on phones */}
              <Image
                src={asset("/profile4-square.jpg")}
                alt={`Photo of ${t.name}`}
                width={650}
                height={650}
                sizes="(min-width: 640px) 288px, 224px"
                className="object-cover w-full h-full"
                priority
              />
            </div>
          </div>

          <span
            className="hero-in inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs sm:text-sm text-accent-soft"
            style={enter(0.15, { y: "10px" })}
          >
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-accent opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-accent" />
            </span>
            {t.openToWork}
          </span>

          <h1 aria-label={t.name} className="text-4xl sm:text-6xl font-bold text-ink tracking-tight">
            <RevealName name={t.name} />
          </h1>

          <p className="text-lg sm:text-xl text-gray-200 min-h-[1.75rem]" aria-label={t.titles.join(", ")}>
            <span aria-hidden>{typed}</span>
            <span aria-hidden className="blink inline-block w-[2px] h-5 bg-accent ml-1 align-middle" />
          </p>

          <p className="hero-in max-w-xl text-gray-300 text-sm sm:text-base leading-relaxed" style={enter(0.3)}>
            {t.tagline}
          </p>

          <div className="hero-in flex flex-wrap items-center justify-center gap-3 mt-1" style={enter(0.4, { y: "20px" })}>
            <motion.a
              href={links.cv}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className={`${solidButton} px-6 py-3 font-medium`}
            >
              {t.downloadResume}
            </motion.a>
            <motion.button
              onClick={() => scrollTo("contacts")}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className={`${pillButton} px-6 py-3 font-medium`}
            >
              {t.contactMe}
            </motion.button>
          </div>

          <div className="hero-in flex gap-3" style={enter(0.5, { y: "20px" })}>
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                title={s.label}
                whileHover={{ scale: 1.12, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-ink/90 hover:bg-ink transition-colors"
              >
                <Image src={asset(s.icon)} alt="" width={22} height={22} className={`w-[1.375rem] h-[1.375rem] ${s.tint}`} />
              </motion.a>
            ))}
          </div>

          <button
            onClick={() => scrollTo("about")}
            aria-label={t.nav.about}
            className="hero-in mt-6 text-ink/50 hover:text-ink transition-colors"
            style={enter(1)}
          >
            <svg className="nudge w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </motion.div>
      </section>

      {/* ---------- About ---------- */}
      <Section id="about" title={t.aboutTitle}>
        <div className={`${cardClass} space-y-3`}>
          {t.aboutMe.map((p, i) => (
            <p key={i} className="text-gray-300 leading-relaxed">
              {p}
            </p>
          ))}
        </div>
      </Section>

      {/* ---------- Skills ---------- */}
      <Section id="skills" title={t.skillsTitle}>
        <div className="grid gap-4 md:grid-cols-3">
          {(Object.keys(skills) as (keyof typeof skills)[]).map((group) => (
            <div key={group} className={cardClass}>
              <h3 className="text-sm uppercase tracking-wider text-gray-400 mb-4">{t.skillGroups[group]}</h3>
              <motion.ul
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={reveal}
                className="flex flex-wrap gap-2"
              >
                {skills[group].map((skill) => (
                  <motion.li key={skill.name} variants={staggerItem}>
                    <motion.a
                      href={skill.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2 }}
                      className={`${pillButton} group px-3 py-1.5 text-sm`}
                    >
                      {skill.icon ? (
                        <span className="flex gap-1">
                          {[skill.icon].flat().map((icon) => (
                            <Image
                              key={icon}
                              src={asset(icon)}
                              alt=""
                              width={16}
                              height={16}
                              className={`w-4 h-4 object-contain ${skill.mono ? whiteIcon : ""}`}
                            />
                          ))}
                        </span>
                      ) : (
                        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
                      )}
                      {skill.name}
                    </motion.a>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------- Projects ---------- */}
      <Section id="projects" title={t.projectsTitle} wide>
        {/* Pick a technology to light up the projects that use it; the others fade back */}
        <div role="group" aria-label={t.filterLabel} className="flex flex-wrap justify-center gap-2 mb-6">
          {[null, ...projectTechs].map((name) => {
            const on = tech === name;
            return (
              <button
                key={name ?? "all"}
                type="button"
                aria-pressed={on}
                onClick={() => setTech(name)}
                className={`relative rounded-full border px-3 py-1 text-xs transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                  on ? "border-accent text-paper" : "border-ink/20 bg-paper/50 text-gray-300 hover:border-ink/50 hover:text-ink"
                }`}
              >
                {/* the white background slides over to the picked chip */}
                {on && (
                  <motion.span
                    layoutId="tech-filter"
                    transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-accent"
                  />
                )}
                <span className="relative">{name ?? t.allProjects}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={reveal}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
        >
          {mainProjects.map((project, index) => {
            const p: ProjectText = t.projects[project.key];
            const { video } = project;
            const faded = tech !== null && !project.tags.includes(tech);
            const fade = `transition-opacity duration-500 ${faded ? "opacity-25" : ""}`;
            // a wide video is short next to a long text: on wider screens the numbers and buttons go under it
            const split = video?.shape === "wide" && !!project.stats;
            return (
              <motion.article
                key={project.key}
                id={project.key}
                variants={staggerItem}
                whileHover={{ y: -6 }}
                className={`${cardClass} scroll-mt-24 target:border-accent/60 flex flex-col justify-between ${tech !== null && !faded ? "border-accent/60!" : ""} ${
                  !video ? (aloneInRow.has(project.key) ? "md:col-span-2" : "") : `md:col-span-2 md:grid md:gap-6 ${video.shape === "phone" ? "md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" : "md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"} ${split ? "md:grid-rows-[auto_1fr]" : ""}`
                }`}
              >
                {video && (
                  // a phone app shows as a phone screen, on a soft backdrop. The others keep the video's own
                  // height (self-start): stretched to a taller text column, the Enlarge button fell below the video
                  <Parallax
                    reduceMotion={reduceMotion}
                    className={`relative mb-5 md:mb-0 ${fade} ${split ? "md:col-start-1 md:row-start-1" : ""} ${
                      video.shape === "phone"
                        ? "aspect-[4/5] min-h-0 overflow-hidden flex justify-center rounded-lg border border-ink/10 bg-gradient-to-b from-accent/15 via-ink/5 to-transparent py-3"
                        : "md:self-start"
                    }`}
                  >
                    <ProjectVideo
                      src={video.src}
                      poster={video.poster}
                      label={p.title}
                      enlargeLabel={t.enlarge}
                      closeLabel={t.closeVideo}
                      reduceMotion={reduceMotion}
                      className={
                        video.shape === "phone"
                          ? "h-full w-auto rounded-2xl shadow-2xl shadow-black/60"
                          : `w-full object-cover rounded-lg ${video.shape === "wide" ? "aspect-[16/10]" : "aspect-square"}`
                      }
                    />
                  </Parallax>
                )}
                {/* with `split`, this box steps aside (md:contents) and its two parts take their own places in
                    the card's grid: the text on the right, the numbers and buttons under the video. The fade goes
                    on each part, since a `contents` box has no opacity of its own */}
                <div className={`flex flex-1 flex-col justify-between ${split ? "md:contents" : ""}`}>
                <div className={`${fade} ${split ? "md:col-start-2 md:row-start-1 md:row-span-2" : ""}`}>
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-xs font-mono text-ink/40 light:text-ink/60">{String(index + 1).padStart(2, "0")}</span>
                    <h3 className="font-semibold text-lg leading-snug">{p.title}</h3>
                    <ProjectLink id={project.key} label={`${t.copyLink}: ${p.title}`} doneLabel={t.copied} />
                  </div>
                  <ul className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="text-[0.6875rem] uppercase tracking-wide bg-ink/5 border border-ink/15 text-gray-300 px-2 py-0.5 rounded-full"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <div className="w-full h-px bg-ink/10 mb-4" />
                  <p className="text-gray-100 leading-relaxed mb-3">{p.summary}</p>
                  <ul className="text-gray-300 text-sm leading-relaxed space-y-2 list-disc pl-4 marker:text-ink/30">
                    {p.points.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                  {p.desc && (
                    <details className="more group/more mt-3">
                      <summary className="inline-flex items-center gap-1.5 py-1 text-sm text-accent-soft cursor-pointer list-none [&::-webkit-details-marker]:hidden rounded hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink">
                        <span className="group-open/more:hidden">{t.readMore}</span>
                        <span className="hidden group-open/more:inline">{t.readLess}</span>
                        <span className="sr-only">: {p.title}</span>
                        <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 transition-transform duration-300 group-open/more:rotate-180"><path d="m6 9 6 6 6-6" /></svg>
                      </summary>
                      <div className="text-gray-300 text-sm leading-relaxed space-y-3 pt-2">
                        {p.flow && (
                          <div className="lg:hidden pt-1 pb-2">
                            <DqvouchFlow flow={p.flow} />
                          </div>
                        )}
                        {p.desc.map((line, i) => (
                          <p key={i}>{line}</p>
                        ))}
                      </div>
                    </details>
                  )}
                </div>
                <div className={`${fade} ${split ? "md:col-start-1 md:row-start-2 md:self-start" : ""}`}>
                  {project.stats && (
                    <dl className={`grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 ${split ? "md:mt-0" : ""}`}>
                      {project.stats.map((stat) => (
                        <div key={stat.label} className="rounded-lg border border-ink/10 bg-ink/5 px-3 py-2">
                          <dt className="sr-only">{t.stats[stat.label]}</dt>
                          <dd className="text-2xl font-semibold text-ink">
                            <CountUp value={stat.value} suffix={stat.suffix} reduceMotion={reduceMotion} />
                          </dd>
                          <dd aria-hidden className="text-[0.6875rem] uppercase tracking-wide text-gray-400">{t.stats[stat.label]}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${pillButton} px-4 py-2 text-sm w-full sm:w-auto group`}
                    >
                      <Image src={asset("/github.png")} alt="" width={14} height={14} className={`w-3.5 h-3.5 ${whiteIcon}`} />
                      {t.seeCode}
                      <span className="transition-transform group-hover:translate-x-0.5">→</span>
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={lang === "pt" ? `${project.demo}?lang=pt` : project.demo}
                      target="_blank"
                      rel="noopener"
                      className={`${solidButton} px-4 py-2 text-sm w-full sm:w-auto group`}
                    >
                      ▶ {t.tryDemo}
                      <span className="transition-transform group-hover:translate-x-0.5">→</span>
                    </a>
                  )}
                  {project.install && (
                    <a
                      href={project.install}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${project.demo ? pillButton : solidButton} px-4 py-2 text-sm w-full sm:w-auto group`}
                    >
                      ⬇ {t.install}
                      <span className="transition-transform group-hover:translate-x-0.5">→</span>
                    </a>
                  )}
                  {project.inProgress && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1.5 text-sm text-amber-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
                      {t.inProgress}
                    </span>
                  )}
                </div>
                </div>
                </div>
                {/* on wide screens the diagram takes a row of its own, shown while "Read more" is open (globals.css) */}
                {p.flow && (
                  <div className="flow-wide col-span-2">
                    <div className={`border-t border-ink/10 pt-6 ${fade}`}>
                      <DqvouchFlow flow={p.flow} wide />
                    </div>
                  </div>
                )}
              </motion.article>
            );
          })}
        </motion.div>

        {/* the smaller course projects: one line each, so the cards above carry the page */}
        {academicProjects.length > 0 && (
          <div className={`${cardClass} mt-6`}>
            <h3 className="text-xs font-mono uppercase tracking-wide text-gray-400 mb-4">{t.moreProjects}</h3>
            <ul className="divide-y divide-ink/10">
              {academicProjects.map((project) => {
                const p = t.projects[project.key];
                const faded = tech !== null && !project.tags.includes(tech);
                return (
                  <li
                    key={project.key}
                    id={project.key}
                    className={`scroll-mt-24 py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 transition-opacity duration-500 ${faded ? "opacity-25" : ""}`}
                  >
                    <div>
                      <h4 className="font-semibold">{p.title}</h4>
                      <p className="text-gray-300 text-sm leading-relaxed mt-1">{p.summary}</p>
                      <ul className="flex flex-wrap gap-1.5 mt-2">
                        {project.tags.map((tag) => (
                          <li
                            key={tag}
                            className="text-[0.6875rem] uppercase tracking-wide bg-ink/5 border border-ink/15 text-gray-300 px-2 py-0.5 rounded-full"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${pillButton} px-4 py-2 text-sm w-full sm:w-auto shrink-0 group`}
                      >
                        <Image src={asset("/github.png")} alt="" width={14} height={14} className={`w-3.5 h-3.5 ${whiteIcon}`} />
                        {t.seeCode}
                        <span className="transition-transform group-hover:translate-x-0.5">→</span>
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </Section>

      {/* ---------- Education ---------- */}
      <Section id="education" title={t.educationTitle}>
        {/* A timeline: a faint line, the bright one drawing itself over it as the page scrolls, and a dot
            per degree — green and pulsing for the one in progress */}
        <div ref={timelineRef} className="relative pl-8">
          <span aria-hidden className="absolute left-3 top-0 bottom-0 w-px bg-ink/10" />
          <motion.span
            aria-hidden
            style={{ scaleY: reduceMotion ? 1 : timelineLine }}
            className="absolute left-3 top-0 bottom-0 w-px origin-top bg-gradient-to-b from-accent to-accent/20"
          />
          <motion.ol
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={reveal}
            className="flex flex-col gap-4"
          >
            {education.map((e) => (
              <motion.li key={e.key} variants={staggerItem} className="relative">
                <span aria-hidden className="absolute -left-5 top-1/2 flex w-3 h-3 -translate-x-1/2 -translate-y-1/2">
                  {!e.to && !reduceMotion && (
                    <span className="absolute inline-flex w-full h-full rounded-full bg-accent opacity-75 animate-ping" />
                  )}
                  <span className={`relative inline-flex w-3 h-3 rounded-full ring-4 ring-paper ${e.to ? "bg-ink/70" : "bg-accent"}`} />
                </span>
                <motion.div
                  whileHover={{ y: -4 }}
                  className={`${cardClass} flex flex-wrap items-center justify-between gap-2`}
                >
                  <div>
                    <h3 className="font-semibold">{t[e.key]}</h3>
                    <p className="text-gray-400 text-sm">{lang === "pt" ? "Universidade do Minho" : "University of Minho"}</p>
                  </div>
                  <span className="text-sm font-mono text-gray-300">
                    {e.from} – {e.to ?? t.present}
                  </span>
                </motion.div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </Section>

      {/* ---------- Contact ---------- */}
      <Section id="contacts" title={t.contactsTitle}>
        {/* The page ends on a big invitation, with the email as its main button */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={reveal}
          className="flex flex-col items-center text-center"
        >
          <motion.p variants={staggerItem} className="text-4xl sm:text-6xl font-bold tracking-tight text-ink">
            {t.contactHeadline}
            <span className="text-accent">.</span>
          </motion.p>
          <motion.p variants={staggerItem} className="mt-4 max-w-xl text-gray-300">
            {t.contactIntro}
          </motion.p>
          <motion.div variants={staggerItem} className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <motion.a
              href={`mailto:${links.email}`}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 rounded-full bg-accent px-6 py-4 sm:px-8 sm:py-5 text-base sm:text-xl font-semibold text-paper shadow-[0_0_48px_-12px_var(--accent)] transition-colors hover:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <svg aria-hidden className="w-[1.375rem] h-[1.375rem]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              {links.email}
            </motion.a>
            <CopyButton value={links.email} label={t.copy} doneLabel={t.copied} className="px-5 py-3 text-sm" />
          </motion.div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={reveal}
          className="mt-12 grid gap-4 sm:grid-cols-2"
        >
          <motion.a
            variants={staggerItem}
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={`${cardClass} flex items-center gap-4`}
          >
            <span className="w-10 h-10 shrink-0 rounded-full bg-ink flex items-center justify-center">
              <Image src={asset("/linkedin2.png")} alt="" width={20} height={20} className="w-5 h-5 light:invert light:mix-blend-screen" />
            </span>
            <div>
              <h3 className="font-semibold">LinkedIn</h3>
              <p className="text-accent">{t.name}</p>
            </div>
          </motion.a>

          <motion.a
            variants={staggerItem}
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`${cardClass} flex items-center gap-4`}
          >
            <span className="w-10 h-10 shrink-0 rounded-full bg-ink flex items-center justify-center">
              <Image src={asset("/github.png")} alt="" width={20} height={20} className="w-5 h-5 invert light:invert-0" />
            </span>
            <div>
              <h3 className="font-semibold">GitHub</h3>
              <p className="text-accent">{links.githubUsername}</p>
            </div>
          </motion.a>

        </motion.div>
      </Section>

      {/* ---------- Footer ---------- */}
      <footer className="w-full max-w-4xl z-10 border-t border-ink/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-400">
        <p>
          © {new Date().getFullYear()} {t.name}. {t.rights}
        </p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })}
          className="hover:text-ink transition-colors"
        >
          ↑ {t.backToTop}
        </button>
      </footer>
    </div>
  );
}
