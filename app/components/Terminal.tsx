"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/app/lib/site";
import { useCopy } from "@/app/lib/useCopy";

type Tab = "overview" | "install";

export function Terminal() {
  const [tab, setTab] = useState<Tab>("overview");
  const { copied, copy } = useCopy(site.installCommand, 1600);
  const tabRefs = useRef<Record<Tab, HTMLButtonElement | null>>({
    overview: null,
    install: null,
  });

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next: Tab = tab === "overview" ? "install" : "overview";
    setTab(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="terminal-widget">
      <div
        className="terminal-tabs"
        role="tablist"
        aria-label="TARS terminal preview"
        onKeyDown={handleKeyDown}
      >
        {(["overview", "install"] as const).map((key) => {
          const active = tab === key;
          return (
            <button
              key={key}
              ref={(node) => {
                tabRefs.current[key] = node;
              }}
              id={`terminal-tab-${key}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls="terminal-panel"
              tabIndex={active ? 0 : -1}
              className={`terminal-tab${active ? " is-active" : ""}`}
              onClick={() => setTab(key)}
            >
              {key}
              {active ? (
                <motion.span
                  layoutId="terminal-tab-indicator"
                  className="terminal-tab-line"
                  transition={{ type: "spring", bounce: 0, duration: 0.28 }}
                />
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="terminal">
        <div className="terminal-bar">
          <span className="terminal-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="terminal-title">TARS — Local Session</span>
          <span className="terminal-status">
            <i aria-hidden="true" />
            Online
          </span>
        </div>

        <div
          className="terminal-body"
          id="terminal-panel"
          role="tabpanel"
          aria-labelledby={`terminal-tab-${tab}`}
          aria-live="polite"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {tab === "overview" ? (
              <motion.div
                key="overview"
                className="terminal-panel"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{
                  opacity: 0,
                  y: -4,
                  transition: { duration: 0.14, ease: [0.23, 1, 0.32, 1] },
                }}
                transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              >
                <p>
                  <span className="t-prompt">aditya@studio</span>
                  <span className="t-dim">:</span>
                  <span className="t-path">~</span>
                  <span className="t-dim">$</span>{" "}
                  <span className="t-gold">tars</span>
                </p>
                <p className="t-dim">TARS // TERMINAL AGENT INITIALIZED</p>
                <p className="t-rule">────────────────────────────────</p>
                <p>
                  <span className="t-ok">OK</span> connected to your workspace
                </p>
                <p>
                  <span className="t-ok">OK</span> tools discovered: 12
                </p>
                <p>
                  <span className="t-ok">OK</span> model ready: local / remote
                </p>
                <p className="t-gap">Ask me to build, debug, or deploy.</p>
                <p>
                  <span className="t-gold">tars</span>{" "}
                  <span className="t-cursor">_</span>
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="install"
                className="terminal-panel"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{
                  opacity: 0,
                  y: -4,
                  transition: { duration: 0.14, ease: [0.23, 1, 0.32, 1] },
                }}
                transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              >
                <p className="t-dim">{"// INSTALL GLOBALLY"}</p>
                <div className="t-command-row">
                  <p>
                    <span className="t-gold">$</span> {site.installCommand}
                  </p>
                  <button
                    type="button"
                    className={`t-copy${copied ? " is-copied" : ""}`}
                    onClick={copy}
                    aria-live="polite"
                  >
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
                <p className="t-dim t-gap-sm">
                  {"// OR USE THE STANDALONE BINARY"}
                </p>
                <p>
                  <span className="t-gold">$</span> tars --help
                </p>
                <p className="t-gap">
                  <span className="t-ok">READY</span> your terminal, upgraded.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
