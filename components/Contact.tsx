"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/lib/site-config";
import CallModal from "./CallModal";
import { MailIcon, PhoneIcon, LinkedinIcon } from "./icons";
import { Squiggle } from "./Doodles";

export default function Contact() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="contact" className="relative px-6 py-28 sm:px-10">
      <div className="mx-auto max-w-4xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="font-display text-4xl font-semibold sm:text-6xl"
        >
          Let&apos;s make{" "}
          <span className="squiggle-underline text-red">
            something
            <Squiggle className="text-red" />
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1 }}
          className="font-hand mx-auto mt-3 max-w-lg text-2xl text-ink-soft"
        >
          (or just talk about how deployments always break on Fridays)
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2 }}
          className="mt-12 grid gap-6 sm:grid-cols-3"
        >
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="paper-card group flex -rotate-1 flex-col items-center gap-3 p-8 transition hover:rotate-0 hover:-translate-y-1"
          >
            <motion.span
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 2.6, ease: "easeInOut" }}
              className="inline-block text-blue transition group-hover:scale-110"
            >
              <LinkedinIcon className="h-10 w-10" />
            </motion.span>
            <span className="font-display text-lg font-semibold text-ink">
              LinkedIn
            </span>
            <span className="text-sm text-ink-soft">Let&apos;s connect</span>
          </a>

          <a
            href={`mailto:${siteConfig.email}`}
            className="paper-card group flex rotate-1 flex-col items-center gap-3 p-8 transition hover:rotate-0 hover:-translate-y-1"
          >
            <motion.span
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 3, delay: 0.2, ease: "easeInOut" }}
              className="inline-block text-green transition group-hover:scale-110"
            >
              <MailIcon className="h-10 w-10" />
            </motion.span>
            <span className="font-display text-lg font-semibold text-ink">
              Email
            </span>
            <span className="break-all text-sm text-ink-soft">
              {siteConfig.email}
            </span>
          </a>

          <button
            onClick={() => setModalOpen(true)}
            className="paper-card group flex -rotate-1 flex-col items-center gap-3 p-8 transition hover:rotate-0 hover:-translate-y-1"
          >
            <motion.span
              animate={{ rotate: [0, -12, 12, 0] }}
              transition={{ repeat: Infinity, duration: 2.2, delay: 0.4, ease: "easeInOut" }}
              className="inline-block text-red transition group-hover:scale-110"
            >
              <PhoneIcon className="h-10 w-10" />
            </motion.span>
            <span className="font-display text-lg font-semibold text-ink">
              Call me
            </span>
            <span className="text-sm text-ink-soft">Book a slot instantly</span>
          </button>
        </motion.div>

        <CallModal open={modalOpen} onClose={() => setModalOpen(false)} />
      </div>
    </section>
  );
}
