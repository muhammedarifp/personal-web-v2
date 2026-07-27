"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";
import { ArrowSquiggleIcon, StarDoodle } from "./icons";
import { Tape, PushPin, Squiggle } from "./Doodles";
import CVButton from "./CVButton";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto grid max-w-6xl gap-16 px-6 pb-20 pt-36 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:pt-40"
    >
      <div>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="font-hand mb-2 flex items-start gap-2 text-xl text-ink-soft sm:items-center"
        >
          <StarDoodle className="mt-1 h-5 w-5 shrink-0 text-yellow sm:mt-0" />
          <span className="min-w-0">hey, you found my corner of the internet</span>
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, type: "spring", bounce: 0.3 }}
          className="font-display text-6xl font-semibold leading-[1.05] tracking-tight sm:text-7xl"
        >
          I&apos;m{" "}
          <span className="squiggle-underline text-red">
            {siteConfig.shortName}
            <Squiggle className="text-red" />
          </span>
          .
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-5 max-w-lg text-xl leading-relaxed text-ink-soft sm:text-2xl"
        >
          <span className="text-ink/40 line-through decoration-2">
            Software Engineer
          </span>{" "}
          <span className="font-hand text-2xl text-red sm:text-3xl">
            Professional Bug Creator
          </span>{" "}
          who occasionally fixes them too. Also an{" "}
          <span className="font-hand text-2xl text-blue sm:text-3xl">
            Options Trader
          </span>{" "}
          who reads candlesticks better than commit messages.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-4 max-w-md text-base text-ink-soft/80"
        >
          {siteConfig.taglines[0]}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="relative mt-10 flex flex-wrap items-center gap-5"
        >
          <a
            href="#contact"
            className="border-2 border-ink bg-red px-7 py-3 font-semibold text-paper shadow-[4px_4px_0_var(--ink)] transition hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--ink)]"
          >
            Poke me
          </a>
          <a
            href="#about"
            className="border-2 border-ink bg-paper px-7 py-3 font-semibold text-ink transition hover:-translate-y-0.5"
          >
            Who even is this guy?
          </a>
          <CVButton />
          <ArrowSquiggleIcon className="hidden h-10 w-20 -rotate-12 text-ink-soft sm:block" />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
        animate={{ opacity: 1, scale: 1, rotate: 2 }}
        transition={{ delay: 0.25, type: "spring", bounce: 0.35 }}
        className="relative mx-auto aspect-square w-full max-w-md overflow-hidden border-[3px] border-ink bg-ink shadow-[8px_8px_0_var(--ink)]"
      >
        <Tape className="left-4 -top-3" rotate={-8} />
        <Tape className="right-6 -top-3" rotate={6} />
        <PushPin className="-left-2 -top-2" />
        <HeroScene />
        <p className="font-hand absolute -bottom-7 right-2 rotate-[-2deg] text-lg text-ink-soft">
          (books, atoms, candles, and bad ideas, orbiting — poke the bulb)
        </p>
      </motion.div>
    </section>
  );
}
