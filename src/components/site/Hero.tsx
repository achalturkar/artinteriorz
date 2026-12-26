import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, Star } from "lucide-react";
import { heroData } from "@/data/heroData";
import { Link } from "wouter";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const heroImage = heroData.slides[0];

  return (
    <section id="home" ref={ref} className="relative min-h-[100dvh] w-full overflow-hidden flex items-center">
      {/* Static hero background */}
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src={heroImage.src}
          alt={heroImage.alt}
          className="absolute inset-0 h-full w-full object-cover"
          width={1920}
          height={1280}
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/30 to-charcoal/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/60 via-charcoal/10 to-transparent" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-20 mx-auto flex w-full max-w-7xl flex-col px-5 pt-28 pb-24 sm:px-10 sm:pt-32 sm:pb-28 lg:px-16"
      >
        <motion.div
          initial={false}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0 }}
          className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mb-10"
        >
          <div className="flex items-center gap-2 text-warm-white/90">
            <span className="h-px w-8 bg-gold sm:w-12" />
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] sm:text-[11px] sm:tracking-[0.25em]">{heroData.eyebrow}</span>
          </div>
          <div className="flex items-center gap-1.5 border border-warm-white/20 bg-warm-white/10 px-3 py-1.5 backdrop-blur-sm">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star key={n} size={11} className="text-gold fill-gold" />
            ))}
            <span className="ml-1 text-warm-white/80 text-[11px]">600+ happy clients</span>
          </div>
        </motion.div>

        <motion.h1
          initial={false}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl font-display text-[clamp(2.75rem,5.8vw,5.5rem)] leading-[0.98] text-warm-white"
        >
          {heroData.title.line1}
          <br />
          <em className="italic font-light" style={{ color: "var(--gold-soft)" }}>
            {heroData.title.emphasis}
          </em>{" "}
          <span className="text-warm-white">{heroData.title.line2}</span>
        </motion.h1>

        <motion.p
          initial={false}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0 }}
          className="mt-6 max-w-xl text-base font-light leading-relaxed text-warm-white/90 sm:mt-8 sm:text-lg"
        >
          {heroData.subtitle}
        </motion.p>

        <motion.div
          initial={false}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0 }}
          className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 sm:mt-10"
        >
          <Link
            href={heroData.primaryCta.href}
            className="group inline-flex items-center gap-3 bg-warm-white px-7 py-3.5 text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal transition-all duration-400 hover:bg-gold hover:text-warm-white sm:px-9 sm:py-4 sm:text-[11px] sm:tracking-[0.28em]"
          >
            {heroData.primaryCta.label}
            <span className="h-px w-6 bg-current transition-all duration-300 group-hover:w-10" />
          </Link>
          <Link
            href={heroData.secondaryCta.href}
            className="group inline-flex items-center gap-3 border-b-2 border-warm-white/40 pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-warm-white transition-colors hover:border-gold hover:text-gold sm:text-[11px] sm:tracking-[0.28em]"
          >
            {heroData.secondaryCta.label}
            <span className="h-px w-4 bg-current group-hover:w-8 transition-all duration-300" />
          </Link>
        </motion.div>

        <motion.div
          initial={false}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0 }}
          className="mt-10 flex flex-wrap gap-x-8 gap-y-5 border-t border-warm-white/15 pt-6 sm:mt-12 sm:gap-10 sm:pt-8"
        >
          {[
            { value: "9+", label: "Years of craft" },
            { value: "650+", label: "Projects" },
            { value: "600+", label: "Happy clients" },
          ].map((s) => (
            <div key={s.label} className="flex items-baseline gap-2 sm:gap-3">
              <span className="font-display text-3xl leading-none text-warm-white sm:text-4xl">{s.value}</span>
              <span className="text-[9px] uppercase tracking-[0.16em] text-warm-white/60 sm:text-[10px] sm:tracking-luxury">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        initial={false}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ y: { repeat: Infinity, duration: 2.4 } }}
        className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-medium uppercase tracking-[0.25em] text-warm-white/80 sm:bottom-10 sm:text-[11px] sm:tracking-[0.3em]"
      >
        Scroll
        <ArrowDown size={16} />
      </motion.a>
    </section>
  );
}
