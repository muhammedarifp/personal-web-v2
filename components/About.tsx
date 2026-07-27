"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { DiceIcon, TargetIcon, MoonIcon, GhostFaceIcon } from "./icons";
import { CircleScribble } from "./Doodles";

const STATS = [
  { label: "Coffee Dependency", value: 97, accent: "var(--red)" },
  { label: "Debugging Powers", value: 88, accent: "var(--blue)" },
  { label: "Google-Fu", value: 95, accent: "var(--green)" },
  { label: "Sleep Schedule", value: 14, accent: "var(--yellow)" },
  { label: "Centering a Div", value: 100, accent: "var(--red)" },
  { label: "Patience for Merge Conflicts", value: 22, accent: "var(--blue)" },
];

const FUN_FACTS = [
  "I've said “it works on my machine” 400+ times and I stand by every single one.",
  "My code comments have better jokes than my actual jokes.",
  "I once fixed a bug by adding a console.log — and it fixed itself out of fear.",
  "My browser has 47 tabs open. One is a Stack Overflow answer from 2019. I need it.",
  "I name my variables like I'm naming pets — with way too much emotional attachment.",
  "I've restarted my computer to fix problems that had nothing to do with my computer.",
  "Semicolons and I have a complicated relationship.",
  "I speak fluent English, and passable JavaScript.",
];

export default function About() {
  const [factIndex, setFactIndex] = useState(0);

  return (
    <section id="about" className="relative px-6 py-28 sm:px-10">
      <div className="mx-auto max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="font-display mb-6 text-4xl font-semibold sm:text-6xl"
        >
          About me{" "}
          <motion.span
            animate={{ rotate: [0, -2, 2, 0] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
            className="inline-block"
          >
            <CircleScribble className="font-hand text-red">
              (allegedly)
            </CircleScribble>
          </motion.span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1 }}
          className="max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl"
        >
          Somewhere between a Computer Science degree and a lifetime supply of
          caffeine, I became a software engineer. I build things, I break
          things, and roughly 60% of the time I know why. The other 40% is
          what Stack Overflow is for.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2 }}
          className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl"
        >
          When I&apos;m not writing code, I&apos;m probably explaining to
          non-developers why &ldquo;just add a button that does it
          automatically&rdquo; is not, in fact, a five-minute job.
        </motion.p>

        {/* Fake RPG stat sheet */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.25 }}
          className="paper-card mt-12 -rotate-1 p-6 sm:p-8"
        >
          <p className="font-hand mb-6 flex items-start gap-2 text-xl text-ink sm:items-center sm:text-2xl">
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
              className="mt-1 inline-block shrink-0 text-red sm:mt-0"
            >
              <TargetIcon className="h-6 w-6" />
            </motion.span>
            <span className="min-w-0">
              Character stat sheet — Level: Perpetually Debugging
            </span>
          </p>
          <div className="grid gap-5 sm:grid-cols-2">
            {STATS.map((stat, i) => (
              <div key={stat.label}>
                <div className="mb-1.5 flex items-center justify-between text-sm font-semibold text-ink-soft">
                  <span>{stat.label}</span>
                  <span className="font-hand text-lg" style={{ color: stat.accent }}>
                    {stat.value}%
                  </span>
                </div>
                <div className="h-3.5 w-full border-2 border-ink bg-paper-dark/50">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${stat.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.1 * i, ease: "easeOut" }}
                    className="h-full"
                    style={{
                      backgroundImage: `repeating-linear-gradient(45deg, var(--ink) 0 6px, ${stat.accent} 6px 12px)`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Random fun fact generator */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex flex-col items-start gap-4 border-2 border-dashed border-ink/50 p-6 sm:p-8"
        >
          <p className="flex items-start gap-2 font-semibold text-ink sm:items-center">
            <motion.span
              animate={{ rotate: [0, -8, 8, 0] }}
              transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
              className="mt-0.5 inline-block shrink-0 text-blue sm:mt-0"
            >
              <GhostFaceIcon className="h-6 w-6" />
            </motion.span>
            <span className="min-w-0">
              Press the button. Learn a fact. Regret nothing.
            </span>
          </p>
          <motion.p
            key={factIndex}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-hand min-h-[3rem] text-xl text-ink-soft sm:text-2xl"
          >
            {FUN_FACTS[factIndex]}
          </motion.p>
          <motion.button
            animate={{ y: [0, -3, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            onClick={() =>
              setFactIndex(
                (i) =>
                  (i + 1 + Math.floor(Math.random() * (FUN_FACTS.length - 1))) %
                  FUN_FACTS.length
              )
            }
            className="hover-wiggle flex items-center gap-2 border-2 border-ink bg-yellow px-6 py-2.5 font-semibold text-ink shadow-[3px_3px_0_var(--ink)] transition hover:-translate-y-0.5"
          >
            <DiceIcon className="h-5 w-5" />
            Give me another
          </motion.button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="font-hand mt-6 flex items-start gap-2 text-lg text-ink-soft/70 sm:items-center"
        >
          <motion.span
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
            className="mt-1 inline-block shrink-0 sm:mt-0"
          >
            <MoonIcon className="h-5 w-5" />
          </motion.span>
          <span className="min-w-0">written at 1am, unedited, as intended</span>
        </motion.p>
      </div>
    </section>
  );
}
