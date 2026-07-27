"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MailIcon } from "./icons";

// NOTE: purely front-end for now — there's no backend/DB/email service wired
// up yet, so this intentionally does not pretend to store the email anywhere.
// Once that exists, swap the onSubmit handler for a real API call.
export default function Subscribe() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="paper-card -rotate-1 p-6 sm:p-8">
      <p className="flex items-start gap-2 font-semibold text-ink sm:items-center">
        <MailIcon className="mt-1 h-6 w-6 shrink-0 text-blue sm:mt-0" />
        <span className="min-w-0">Get new posts as a 30-second summary</span>
      </p>
      <p className="font-hand mt-2 text-lg text-ink-soft">
        no spam, no schedule, just a short cheatsheet-style recap with a link
        to the full post whenever I actually publish something
      </p>

      {submitted ? (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-hand mt-4 text-xl text-green"
        >
          Noted — though full honesty: this form isn&apos;t hooked up to
          anything yet. Bookmark the blog for now, subscriptions are coming
          once the backend exists.
        </motion.p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="mt-4 flex flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full min-w-0 border-2 border-ink bg-paper px-4 py-2.5 text-ink placeholder:text-ink-soft/50 focus:outline-none"
          />
          <button
            type="submit"
            className="hover-wiggle shrink-0 border-2 border-ink bg-yellow px-6 py-2.5 font-semibold text-ink shadow-[3px_3px_0_var(--ink)] transition hover:-translate-y-0.5"
          >
            Notify me
          </button>
        </form>
      )}
    </div>
  );
}
