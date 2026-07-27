"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GhostFaceIcon } from "./icons";

const FAQS = [
  {
    q: "Beta, when are you getting married?",
    a: "Same time my code passes all tests on the first try — so, tentatively, never. Ask again at the next family function.",
  },
  {
    q: "How much do you earn?",
    a: "Enough to buy premium tools and still emotionally spiral over the cloud bill. Somewhere between 'comfortable' and 'why is this instance still running'.",
  },
  {
    q: "Why do you still sit in front of a screen all day, don't you get bored?",
    a: "I get bored everywhere else too. At least here the errors eventually make sense, unlike most group chats.",
  },
  {
    q: "Are you single?",
    a: "My relationship status is 'committed' — to fixing one more bug before bed. It's been a long, stable relationship.",
  },
  {
    q: "What's the plan for life?",
    a: "Step 1: ship the feature. Step 2: there is no step 2. I live in agile sprints, not five-year plans.",
  },
  {
    q: "When are you buying a house / car?",
    a: "Right after Stack Overflow answers 'how to get rich quick with side projects'. So, working on it. Slowly. Very slowly.",
  },
  {
    q: "Beta you look tired, sleep on time na?",
    a: "Sleep is just a system I haven't optimized yet. It's on the roadmap, somewhere below 'learn to say no to scope creep'.",
  },
  {
    q: "Isn't coding easy, you just type some things?",
    a: "Yes, exactly like how cooking is just 'heating some things'. Please come debug production with me sometime.",
  },
  {
    q: "You trade options? So you're rich now?",
    a: "I'm disciplined, not rich — there's a difference, and my risk management is the only reason I'm still solvent. Ask me about theta decay, not my net worth.",
  },
  {
    q: "Can you give me a stock tip?",
    a: "I can give you a position-sizing rule and a risk plan. The tip is: I'm not your financial advisor, and neither is anyone else's cousin.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative px-6 py-28 [content-visibility:auto] [contain-intrinsic-size:auto_1200px] sm:px-10"
    >
      <div className="mx-auto max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="font-display mb-3 flex items-start gap-3 text-3xl font-semibold sm:items-center sm:text-6xl"
        >
          <GhostFaceIcon className="mt-1 h-8 w-8 shrink-0 text-blue sm:mt-0 sm:h-11 sm:w-11" />
          <span className="min-w-0">Frequently Asked (Personal) Questions</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1 }}
          className="font-hand mb-12 max-w-xl text-2xl text-ink-soft"
        >
          the questions relatives and recruiters keep asking, answered as
          honestly and unhelpfully as possible
        </motion.p>

        <div className="flex flex-col gap-4">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: i * 0.05 }}
                className="paper-card overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-semibold text-ink sm:text-lg">
                    {faq.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    className="font-display shrink-0 text-2xl text-red"
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <p className="font-hand border-t-2 border-dashed border-ink/30 px-5 pb-5 pt-3 text-xl text-ink-soft sm:text-2xl">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
