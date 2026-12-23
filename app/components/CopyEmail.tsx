"use client";

import { AnimatePresence, motion } from "motion/react";
import { CheckIcon, CopyIcon } from "./icons";
import { useCopy } from "@/app/lib/useCopy";
import { site } from "@/app/lib/site";

export function CopyEmail({
  variant = "gold",
  toast = false,
  className = "",
}: {
  variant?: "gold" | "ghost";
  toast?: boolean;
  className?: string;
}) {
  const { copied, copy } = useCopy(site.email, 2200);

  return (
    <>
      <button
        type="button"
        className={`button ${
          variant === "gold" ? "button-gold" : "button-ghost"
        } ${className}`}
        onClick={copy}
        aria-live="polite"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? "copied" : "copy"}
            className="copy-email-label"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.15, ease: [0.23, 1, 0.32, 1] }}
          >
            {copied ? "Email copied" : "Copy email"}
          </motion.span>
        </AnimatePresence>
        <span className="copy-icon" aria-hidden="true">
          {copied ? <CheckIcon /> : <CopyIcon />}
        </span>
      </button>

      {toast ? (
        <AnimatePresence>
          {copied ? (
            <div className="copy-toast-wrap">
              <motion.div
                className="copy-toast"
                role="status"
                initial={{ opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              >
                <span className="copy-toast-dot" aria-hidden="true" />
                Email copied to clipboard
              </motion.div>
            </div>
          ) : null}
        </AnimatePresence>
      ) : null}
    </>
  );
}
