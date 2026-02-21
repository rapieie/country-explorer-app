"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type EmptyStateProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export default function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-600 dark:bg-slate-900"
    >
      <div className="mx-auto mb-5 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-cyan-100 via-sky-100 to-indigo-100 dark:from-cyan-400/15 dark:via-sky-400/15 dark:to-indigo-400/15">
        <svg
          viewBox="0 0 120 120"
          className="h-16 w-16 text-slate-500 dark:text-slate-300"
          aria-hidden="true"
        >
          <path
            d="M20 78c0-20 16-36 36-36 7 0 14 2 20 6a28 28 0 0 1 44 24c0 16-13 28-29 28H41c-12 0-21-10-21-22z"
            fill="currentColor"
            opacity="0.25"
          />
          <circle cx="50" cy="62" r="8" fill="currentColor" />
          <path d="M59 77h26" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
          <path d="M84 77l10 10" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
        </svg>
      </div>
      <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300">
        {description}
      </p>
      {action ? <div className="mt-5">{action}</div> : null}
    </motion.div>
  );
}
