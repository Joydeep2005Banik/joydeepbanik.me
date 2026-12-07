"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BookOpen, X } from "lucide-react";

const STORAGE_KEY = "notesbyjoydeep_popup_dismissed";
const STORE_URL = "https://notes-by-joydeep.vercel.app";

export default function NotesStorePopup() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }

    const timer = window.setTimeout(() => {
      setVisible(true);
    }, 1800);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [visible]);

  function dismiss() {
    setVisible(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="dialog"
          aria-label="Visit NotesByJoydeep Store"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 280, damping: 24 }}
          className="fixed bottom-24 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-40 sm:w-[320px] rounded-2xl border p-4 backdrop-blur-xl"
          style={{
            backgroundColor: "color-mix(in srgb, var(--bg-card) 88%, transparent)",
            borderColor: "var(--border)",
            boxShadow: "var(--shadow-lg)",
          }}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <span
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderColor: "var(--border)",
                  color: "var(--text)",
                }}
              >
                <BookOpen className="h-3.5 w-3.5" />
              </span>
              <div className="flex items-center gap-1.5">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: "var(--green-muted)" }}
                />
                <span
                  className="text-[11px] font-medium uppercase tracking-wider"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  NotesByJoydeep
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={dismiss}
              aria-label="Dismiss notes store popup"
              className="rounded-lg p-1 transition-colors hover:opacity-80 cursor-pointer"
              style={{ color: "var(--text-tertiary)" }}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <h3 className="mt-2.5 text-sm font-display font-semibold tracking-tight text-primary">
            Handwritten CS &amp; ECE Notes
          </h3>
          <p
            className="mt-1 text-xs leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            Clean, digitized revision PDFs for quick exam prep — free samples &amp;
            complete packs available.
          </p>

          <div className="mt-3.5 flex items-center gap-2">
            <a
              href={STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={dismiss}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
              style={{
                backgroundColor: "var(--text)",
                color: "var(--bg)",
              }}
            >
              <span>Visit Notes Store</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={dismiss}
              className="rounded-xl border px-3 py-2 text-xs font-medium transition-colors hover:brightness-110 cursor-pointer"
              style={{
                borderColor: "var(--border)",
                color: "var(--text-secondary)",
                backgroundColor: "var(--bg-elevated)",
              }}
            >
              Later
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
