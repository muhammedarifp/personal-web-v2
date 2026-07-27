"use client";

import { motion } from "framer-motion";
import type { SVGProps } from "react";
import {
  CoffeeIcon,
  BugIcon,
  DuckIcon,
  MoonIcon,
  TargetIcon,
  DiceIcon,
  GhostFaceIcon,
  StarDoodle,
  CandlestickIcon,
} from "./icons";

type Skill = {
  name: string;
  note: string;
  icon?: (props: SVGProps<SVGSVGElement>) => React.JSX.Element;
};

const SKILLS: Skill[] = [
  { name: "Golang", note: "gopher approved" },
  { name: "Python", note: "readable, allegedly" },
  { name: "Java", note: "verbose but loyal" },
  { name: "System Design", note: "whiteboard warrior" },
  { name: "Microservices", note: "distributed chaos, organized" },
  { name: "ELK Stack", note: "logs don't lie" },
  { name: "Data Structures & Algorithms", note: "LeetCode survivor" },
  { name: "Backend Development", note: "APIs that don't 500 (usually)" },
  { name: "Docker & Kubernetes", note: "it's containers all the way down" },
  { name: "SQL & Databases", note: "JOINs without crying" },
  { name: "Git (mostly force push)", note: "sorry, team" },
  { name: "Debugging in Production", note: "elite, terrifying" },
  { name: "Options Trading", note: "premium seller at heart", icon: CandlestickIcon },
  { name: "Technical Analysis", note: "charts don't lie, traders do", icon: CandlestickIcon },
  { name: "Forex", note: "pips on the side", icon: CandlestickIcon },
];

const ICONS = [
  CoffeeIcon,
  BugIcon,
  DuckIcon,
  MoonIcon,
  TargetIcon,
  DiceIcon,
  GhostFaceIcon,
  StarDoodle,
];
const TILTS = [-2, 1.5, -1, 2, -1.5, 1, -2, 1.5, -1.5, 1, -2, 2, -1.5, 1, -2];
const ACCENTS = ["text-red", "text-blue", "text-green", "text-yellow"];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07 },
  },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0 },
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative px-6 py-28 [content-visibility:auto] [contain-intrinsic-size:auto_900px] sm:px-10"
    >
      <div className="mx-auto max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="font-display mb-3 text-4xl font-semibold sm:text-6xl"
        >
          Things I&apos;m dangerous with
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1 }}
          className="font-hand mb-12 max-w-xl text-2xl text-ink-soft"
        >
          hover at your own risk, these cards have zero chill
        </motion.p>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4"
        >
          {SKILLS.map((skill, i) => {
            const Icon = skill.icon ?? ICONS[i % ICONS.length];
            const tilt = TILTS[i % TILTS.length];
            const accent = ACCENTS[i % ACCENTS.length];
            return (
              <motion.div
                key={skill.name}
                variants={item}
                whileHover={{
                  rotate: [tilt, -tilt, 0],
                  y: -6,
                  scale: 1.04,
                  transition: { duration: 0.4 },
                }}
                style={{ rotate: tilt }}
                className="paper-card flex flex-col items-center gap-3 p-5 text-center"
              >
                <span
                  style={
                    {
                      "--dur": `${2.6 + (i % 3) * 0.4}s`,
                      "--delay": `${i * 0.12}s`,
                      "--amt": "-5px",
                    } as React.CSSProperties
                  }
                  className={`animate-bob-loop inline-block ${accent}`}
                >
                  <Icon className="h-9 w-9" />
                </span>
                <span className="text-sm font-semibold text-ink">
                  {skill.name}
                </span>
                <span className="font-hand text-base text-ink-soft">
                  {skill.note}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
