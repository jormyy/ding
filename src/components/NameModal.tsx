"use client";

import { useEffect, useRef, useState } from "react";
import { D } from "@/lib/theme";
import { shades, shadows, surfaces } from "@/lib/tokens";

interface NameModalProps {
  onSubmit: (name: string) => void;
}

export default function NameModal({ onSubmit }: NameModalProps) {
  const [name, setName] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function handleSubmit() {
    const trimmed = name.trim();
    if (!trimmed) return;
    onSubmit(trimmed.slice(0, 20));
  }

  function trapTab(e: React.KeyboardEvent) {
    if (e.key !== "Tab") return;
    const target = e.target as HTMLElement;
    const first = inputRef.current;
    const last = submitRef.current;
    if (!first || !last) return;
    if (e.shiftKey && target === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && target === last) {
      e.preventDefault();
      first.focus();
    }
  }

  const canSubmit = name.trim().length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="name-modal-title"
      onKeyDown={trapTab}
      className="min-h-[100dvh] flex items-center justify-center relative overflow-hidden px-4 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]"
      style={{
        backgroundImage: "url('/felt.webp')",
        backgroundRepeat: "repeat",
        backgroundSize: "256px 256px",
        backgroundColor: D.feltLight,
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 50% 35%, transparent 25%, ${shades.shadowMedium} 100%)` }}
      />
      <div
        className="relative z-10 rounded-2xl p-6 sm:p-8 w-full max-w-sm shadow-2xl"
        style={{
          background: D.panel,
          border: `1px solid ${D.panelBorder}`,
          boxShadow: `0 16px 48px ${shades.shadowMedium}`,
        }}
      >
        <div className="text-center mb-6">
          <h1
            id="name-modal-title"
            className="font-serif text-4xl font-black leading-none mb-2"
            style={{ color: D.goldBright, letterSpacing: "-0.02em" }}
          >
            Ding
          </h1>
          <p className="text-sm font-medium" style={{ color: D.sub }}>
            Pick your table name
          </p>
        </div>

        <div className="space-y-4">
          <label className="block">
            <span className="sr-only">Your name</span>
            <input
              ref={inputRef}
              type="text"
              autoComplete="nickname"
              value={name}
              onChange={(e) => setName(e.target.value.slice(0, 20))}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSubmit();
              }}
              placeholder="Your name"
              maxLength={20}
              aria-label="Your name"
              className="w-full min-h-[48px] rounded-xl px-4 py-3 text-base text-center font-bold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#c9a54a]"
              style={{
                background: "rgba(0,0,0,0.4)",
                border: `1.5px solid ${canSubmit ? D.gold : surfaces.dividerLine}`,
                color: D.goldBright,
              }}
            />
          </label>
          <button
            ref={submitRef}
            type="button"
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="w-full min-h-[48px] font-black text-sm tracking-wide py-3 px-6 rounded-xl transition-all duration-150 active:scale-95 disabled:opacity-45 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a54a]"
            style={
              canSubmit
                ? {
                    background: D.goldButton,
                    color: D.ink,
                    boxShadow: shadows.goldButton,
                  }
                : {
                    background: surfaces.neutralFaint,
                    color: D.muted,
                    border: `1px solid ${surfaces.subtleBorder}`,
                  }
            }
          >
            Take a seat
          </button>
        </div>
      </div>
    </div>
  );
}
