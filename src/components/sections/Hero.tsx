"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronRight, Database, FileText, Globe, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ServiceData, SiteConfigData } from "@/lib/types";

/**
 * NEW HERO — "Pipeline → Insight" (replaces the old 4-slide cinematic slider).
 * itsolutionindia.org-style font animation, upgraded:
 *   - eyebrow badge drops in (fadeInDown)
 *   - H1 reveals word-by-word with a clip-mask slide-up (show-up effect)
 *   - highlight line reveals in gradient, then a typewriter cycles services
 *   - right side: live "data pipeline → insight dashboard" scene
 *     (source chips → flowing dots along SVG paths → self-drawing chart)
 *     with floating KPI chips — pure SVG/CSS/framer-motion, no video.
 * All content sits below the fixed navbar via top padding.
 */

const EASE = [0.22, 1, 0.36, 1] as const;
const NAV_CLEAR = "pt-28 lg:pt-36"; // clears h-16 / lg:h-20 fixed navbar + breathing room

const FALLBACK_WORDS = [
  "SAP Data Migration",
  "Software Development",
  "Data Analytics",
  "Scalable Web Platforms",
];

/* ── clip-mask word-by-word reveal (the "show-up" font animation) ─────── */
function RevealWords({
  text,
  delay = 0,
  stagger = 0.09,
  wordClassName,
}: {
  text: string;
  delay?: number;
  stagger?: number;
  /** per-word classes — needed for gradient text (bg-clip-text breaks on a
   *  parent when its children are transformed during the reveal) */
  wordClassName?: string;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ").filter(Boolean);
  return (
    <span>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom"
        >
          <motion.span
            className={`inline-block will-change-transform ${wordClassName ?? ""}`}
            initial={reduce ? false : { y: "115%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.72, delay: delay + i * stagger, ease: EASE }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ── typewriter that cycles through service keywords ──────────────────── */
function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  const reduce = useReducedMotion();
  /* BUGFIX: `words` was a fresh array instance on every Hero re-render (the
     hook's own setText re-renders Hero), so this effect restarted every ~1s
     and the typed text never got past 2 chars ("SA"). Depend on the joined
     word list instead — restart only when the words truly change. */
  const listKey = JSON.stringify(words);
  const listRef = useRef(words);
  listRef.current = words;

  useEffect(() => {
    const list = listRef.current.length ? listRef.current : FALLBACK_WORDS;
    if (reduce) {
      setText(list[0]);
      return;
    }
    let w = 0;
    let i = 0;
    let deleting = false;
    let timer = 0;
    const typeMs = 55;
    const deleteMs = 28;
    const holdMs = 1700;

    const tick = () => {
      const word = list[w];
      if (!deleting) {
        i += 1;
        setText(word.slice(0, i));
        if (i >= word.length) {
          deleting = true;
          timer = window.setTimeout(tick, holdMs);
        } else {
          timer = window.setTimeout(tick, typeMs);
        }
      } else {
        i -= 1;
        setText(word.slice(0, i));
        if (i <= 0) {
          deleting = false;
          w = (w + 1) % list.length;
          timer = window.setTimeout(tick, 380);
        } else {
          timer = window.setTimeout(tick, deleteMs);
        }
      }
    };
    timer = window.setTimeout(tick, 1000);
    return () => window.clearTimeout(timer);
  }, [listKey, reduce]);

  return text;
}

/* ── right-side scene: pipeline → dashboard with self-drawing chart ───── */
function PipelineVisual({ siteConfig }: { siteConfig: SiteConfigData }) {
  const reduce = useReducedMotion();

  const BARS = [38, 62, 48, 78, 58, 92];
  const SOURCES = [
    { icon: Database, label: "ERP" },
    { icon: Globe, label: "APIs" },
    { icon: FileText, label: "Files" },
  ];

  return (
    <div className="relative w-full max-w-[520px] mx-auto lg:mx-0 [perspective:1200px]">
      {/* floating KPI chips */}
      <motion.div
        className="absolute -top-9 -left-4 sm:-left-12 z-20 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2.5 shadow-xl"
        animate={reduce ? undefined : { y: [0, -9, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <p className="text-[11px] uppercase tracking-[0.14em] text-cyan-300">Data Accuracy</p>
        <p className="text-white font-bold text-lg leading-tight">{siteConfig.stat2Value}</p>
      </motion.div>
      <motion.div
        className="absolute -bottom-5 -right-2 sm:-right-5 z-20 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2.5 shadow-xl"
        animate={reduce ? undefined : { y: [0, 9, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
      >
        <p className="text-[11px] uppercase tracking-[0.14em] text-teal-300">Projects Delivered</p>
        <p className="text-white font-bold text-lg leading-tight">{siteConfig.stat1Value}</p>
      </motion.div>

      {/* main glass panel */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 48, rotateX: 10, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        transition={{ duration: 1, delay: 0.5, ease: EASE }}
        className="relative rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-xl shadow-[0_32px_80px_rgba(2,10,26,0.6)] overflow-hidden"
      >
        {/* panel header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400" />
            <p className="text-white/90 text-sm font-semibold tracking-wide">Live Data Pipeline</p>
          </div>
          <p className="text-white/40 text-[11px] font-mono">pipeline → insight</p>
        </div>

        {/* source chips + flowing connectors */}
        <div className="px-5 pt-5 pb-2 grid grid-cols-3 gap-3">
          {SOURCES.map((s, i) => (
            <motion.div
              key={s.label}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + i * 0.18, duration: 0.55, ease: EASE }}
              className="rounded-xl border border-white/10 bg-white/[0.05] px-3 py-3 flex flex-col items-center gap-1.5"
            >
              <div className="w-9 h-9 rounded-lg bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center">
                <s.icon className="text-cyan-300" size={17} />
              </div>
              <p className="text-white/70 text-[11px] font-medium tracking-wide">{s.label}</p>
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400/80" />
            </motion.div>
          ))}
        </div>

        {/* connector paths with dots flowing into the chart */}
        <svg
          viewBox="0 0 440 52"
          className="w-full h-[52px] px-0"
          fill="none"
          aria-hidden="true"
        >
          {[70, 220, 370].map((x, i) => (
            <g key={x}>
              <path
                d={`M ${x} 0 C ${x} 30, 220 14, 220 50`}
                stroke="rgba(103,232,249,0.28)"
                strokeWidth="1.5"
                strokeDasharray="4 5"
              />
              {!reduce && (
                <circle r="3.5" fill="#22d3ee">
                  <animateMotion
                    dur={`${2.1 + i * 0.45}s`}
                    repeatCount="indefinite"
                    path={`M ${x} 0 C ${x} 30, 220 14, 220 50`}
                  />
                </circle>
              )}
            </g>
          ))}
        </svg>

        {/* insight dashboard: self-drawing line + growing bars */}
        <div className="px-5 pb-5">
          <div className="rounded-xl bg-[#04101f]/80 border border-white/10 p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-white/80 text-xs font-semibold tracking-[0.14em] uppercase">
                Insight Output
              </p>
              <p className="text-teal-300 text-[11px] font-mono inline-flex items-center gap-1">
                <TrendingUp size={11} /> real-time
              </p>
            </div>
            <div className="relative h-[120px]">
              <svg
                viewBox="0 0 340 110"
                className="absolute inset-x-4 top-1 w-[calc(100%-2rem)] h-[108px]"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="heroLine" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#2dd4bf" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M 0 96 C 34 88, 52 66, 84 70 S 132 52, 164 44 S 216 34, 248 30 S 300 20, 330 12"
                  stroke="url(#heroLine)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                  initial={reduce ? undefined : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.6, delay: 1.7, ease: "easeInOut" }}
                />
              </svg>
              <div className="absolute inset-x-4 bottom-0 top-6 flex items-end gap-2.5">
                {BARS.map((h, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 rounded-t-md bg-gradient-to-t from-cyan-500/25 to-cyan-400/70"
                    initial={reduce ? false : { height: "4%" }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.9, delay: 1.9 + i * 0.12, ease: EASE }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ── the hero section ─────────────────────────────────────────────────── */
export function Hero({
  siteConfig,
  services,
}: {
  siteConfig: SiteConfigData;
  services: ServiceData[];
}) {
  const reduce = useReducedMotion();

  const typewriterWords = useMemo(
    () =>
      services.length > 0
        ? services.slice(0, 5).map((s) => s.title)
        : FALLBACK_WORDS,
    [services]
  );
  const typed = useTypewriter(typewriterWords);

  const stats = [
    { value: siteConfig.stat1Value, label: siteConfig.stat1Label },
    { value: siteConfig.stat2Value, label: siteConfig.stat2Label },
    { value: siteConfig.stat3Value, label: siteConfig.stat3Label },
  ].filter((s) => s.label);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#06101f]"
    >
      {/* backdrop: config image (kept alive for admin) + gradient + dot grid + glows */}
      <div className="absolute inset-0">
        {siteConfig.heroBackground && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-[0.10]"
            style={{ backgroundImage: `url(${siteConfig.heroBackground})` }}
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(160deg, rgba(6,16,31,0.72) 0%, rgba(10,30,58,0.88) 45%, rgba(6,16,31,0.95) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(148,193,255,0.14) 1px, transparent 0)",
            backgroundSize: "30px 30px",
          }}
        />
        <div
          className="absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(34,211,238,0.16), transparent 65%)" }}
        />
        <div
          className="absolute bottom-0 right-0 w-[560px] h-[460px] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(45,212,191,0.14), transparent 65%)" }}
        />
      </div>

      <div
        className={`relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${NAV_CLEAR} pb-14 lg:pb-16 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-10 items-center`}
      >
        {/* ── left: font-animated copy ── */}
        <div className="text-center lg:text-left">
          {/* eyebrow badge — fadeInDown */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
            className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/80" />
            <span className="text-cyan-300 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em]">
              {siteConfig.heroBadge}
            </span>
          </motion.div>

          {/* H1 — word-by-word clip-mask reveal */}
          <h1 className="font-heading font-bold text-white leading-[1.12] tracking-[-0.02em] text-[32px] sm:text-[40px] lg:text-[48px]">
            <RevealWords text={siteConfig.heroTitle} delay={0.35} stagger={0.1} />
            <br />
            <RevealWords
              text={siteConfig.heroHighlight}
              delay={0.85}
              stagger={0.1}
              wordClassName="bg-gradient-to-r from-cyan-300 via-teal-300 to-cyan-400 bg-clip-text text-transparent"
            />
          </h1>

          {/* typewriter — cycles service keywords */}
          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.15 }}
            className="mt-5 font-mono text-sm sm:text-base text-cyan-200/90 h-6"
          >
            <span className="text-white/50 mr-2 inline-flex items-center">
              <ChevronRight size={14} />
            </span>
            {typed}
            <span className="inline-block w-[2px] h-[1.05em] ml-1 align-text-bottom bg-cyan-300/80" />
          </motion.p>

          {/* subtitle */}
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 1.3, ease: EASE }}
            className="mt-4 text-lg sm:text-xl text-gray-200 leading-relaxed max-w-xl mx-auto lg:mx-0"
          >
            {siteConfig.heroSubtitle}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 1.45, ease: EASE }}
            className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start"
          >
            <a href="#services">
              <Button
                size="lg"
                className="bg-cyan-600 hover:bg-cyan-500 text-white rounded-full px-8 text-base font-semibold shadow-[0_10px_30px_rgba(8,145,178,0.35)]"
              >
                Explore Services
                <ArrowRight className="ml-2" size={18} />
              </Button>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/5 backdrop-blur px-8 py-3 text-base font-semibold text-white hover:bg-white/10 hover:border-white/50 transition-colors"
            >
              Get in Touch
            </a>
          </motion.div>

          {/* stats — mono numerals (enterprise dashboard feel) */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 1.6, ease: EASE }}
            className="mt-10 flex flex-wrap gap-x-10 gap-y-4 justify-center lg:justify-start"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <div className="font-mono font-semibold text-2xl sm:text-3xl text-cyan-300">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-gray-400 mt-1 tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── right: pipeline → insight scene ── */}
        <PipelineVisual siteConfig={siteConfig} />
      </div>
    </section>
  );
}
