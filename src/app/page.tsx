"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { generateRoomCode } from "@/lib/utils";
import { ROOM_CODE_LENGTH } from "@/lib/constants";
import { D } from "@/lib/theme";
import { shades, shadows, surfaces } from "@/lib/tokens";

export default function HomePage() {
  const router = useRouter();
  const [joinCode, setJoinCode] = useState<string[]>(() =>
    Array(ROOM_CODE_LENGTH).fill("")
  );
  const [joinError, setJoinError] = useState("");
  const inputRefs = useRef<HTMLInputElement[]>([]);

  function handleCreateGame() {
    const code = generateRoomCode();
    router.push(`/room/${code}`);
  }

  function handleJoinGame() {
    const code = joinCode.join("").trim().toUpperCase();
    if (code.length !== ROOM_CODE_LENGTH) {
      setJoinError(`Enter all ${ROOM_CODE_LENGTH} characters`);
      return;
    }
    router.push(`/room/${code}`);
  }

  function applyCodeString(raw: string, focusIndex?: number) {
    const cleaned = raw
      .replace(/^.*\/room\//i, "")
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, ROOM_CODE_LENGTH);
    if (!cleaned) return;
    const next = Array.from({ length: ROOM_CODE_LENGTH }, (_, idx) => cleaned[idx] ?? "");
    setJoinCode(next);
    setJoinError("");
    const targetIdx = focusIndex ?? Math.min(cleaned.length, ROOM_CODE_LENGTH - 1);
    inputRefs.current[targetIdx]?.focus();
  }

  function handleCharInput(i: number, val: string) {
    const cleaned = val.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (cleaned.length > 1) {
      applyCodeString(cleaned);
      return;
    }
    const ch = cleaned.slice(-1);
    const next = [...joinCode];
    next[i] = ch;
    setJoinCode(next);
    setJoinError("");
    if (ch && i < ROOM_CODE_LENGTH - 1) inputRefs.current[i + 1]?.focus();
  }

  function handleCharPaste(e: React.ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    applyCodeString(e.clipboardData.getData("text"));
  }

  function handleCharKeyDown(i: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !joinCode[i] && i > 0) {
      inputRefs.current[i - 1]?.focus();
    }
    if (e.key === "Enter") handleJoinGame();
  }

  const isCodeComplete = joinCode.every((c) => c.length === 1);

  return (
    <div
      className="min-h-[100dvh] flex items-center justify-center relative overflow-hidden pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]"
      style={{
        backgroundImage: "url('/felt.webp'), radial-gradient(ellipse at 50% 30%, transparent 30%, rgba(0,0,0,0.7) 100%)",
        backgroundRepeat: "repeat",
        backgroundSize: "256px 256px",
        backgroundColor: D.feltLight,
      }}
    >
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse at 50% 30%, transparent 30%, rgba(0,0,0,0.65) 100%)",
      }} />

      <div className="relative z-10 w-full max-w-2xl px-4 flex flex-col items-center gap-6 sm:gap-7">
        <div className="text-center">
          <h1
            className="font-serif leading-none"
            style={{
              fontSize: "clamp(68px, 16vw, 116px)",
              fontWeight: 900,
              color: D.goldBright,
              textShadow: `0 3px 0 #7a5012, 0 6px 30px ${shades.shadowMedium}`,
              letterSpacing: "-0.02em",
            }}
          >
            Ding
          </h1>
          <p className="mt-2 text-[11px] font-bold tracking-[0.22em] sm:tracking-[0.42em] uppercase" style={{ color: D.sub }}>
            rank every hand · trust your read
          </p>
        </div>

        <div className="flex items-center gap-3 w-full max-w-xs">
          <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, transparent, #c9a54a88)" }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: D.gold, boxShadow: "0 0 12px #c9a54a99" }} />
          <div className="flex-1 h-px" style={{ background: "linear-gradient(to left, transparent, #c9a54a88)" }} />
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div
            className="rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4"
            style={{
              background: D.panel,
              border: `1px solid ${D.panelBorder}`,
              boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
            }}
          >
            <div>
              <p className="text-[10px] font-black tracking-[0.25em] uppercase mb-1" style={{ color: D.sub }}>New Table</p>
              <h2 className="font-serif text-2xl font-bold" style={{ color: D.goldBright }}>Host a game</h2>
              <p className="text-sm mt-1" style={{ color: D.sub }}>Instant room with a {ROOM_CODE_LENGTH}-letter code.</p>
            </div>
            <GoldButton onClick={handleCreateGame}>Deal me in →</GoldButton>
          </div>

          <div
            className="rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4"
            style={{
              background: "rgba(8,26,16,0.85)",
              border: `1px solid ${surfaces.dividerLine}`,
            }}
          >
            <div>
              <p className="text-[10px] font-black tracking-[0.25em] uppercase mb-3" style={{ color: D.sub }}>Join a Table</p>
              <div className="flex gap-2">
                {Array.from({ length: ROOM_CODE_LENGTH }, (_, i) => (
                  <input
                    key={i}
                    ref={(el) => {
                      if (el) inputRefs.current[i] = el;
                    }}
                    type="text"
                    inputMode="text"
                    autoCapitalize="characters"
                    autoComplete="off"
                    spellCheck={false}
                    value={joinCode[i]}
                    onChange={(e) => handleCharInput(i, e.target.value)}
                    onPaste={handleCharPaste}
                    onKeyDown={(e) => handleCharKeyDown(i, e)}
                    maxLength={ROOM_CODE_LENGTH}
                    className="flex-1 min-w-0 min-h-[52px] text-center font-serif font-black rounded-xl outline-none transition-all focus-visible:ring-2 focus-visible:ring-[#c9a54a]"
                    style={{
                      aspectRatio: "1",
                      background: "rgba(0,0,0,0.4)",
                      border: `1.5px solid ${joinCode[i] ? D.gold : "rgba(201,165,74,0.35)"}`,
                      color: D.goldBright,
                      fontSize: "clamp(20px, 5vw, 32px)",
                    }}
                    aria-label={`Room code character ${i + 1}`}
                  />
                ))}
              </div>
              {joinError && <p className="text-red-400 text-xs mt-2 font-semibold">{joinError}</p>}
            </div>
            <button
              type="button"
              onClick={handleJoinGame}
              className="w-full min-h-[48px] py-3 rounded-xl font-black text-sm tracking-wide transition-all active:scale-95"
              style={
                isCodeComplete
                  ? {
                      background: D.goldButton,
                      color: "#2a1a08",
                      boxShadow: shadows.goldButton,
                      border: "none",
                    }
                  : {
                      background: surfaces.tagBg,
                      color: D.goldBright,
                      border: "1px solid rgba(201,165,74,0.35)",
                    }
              }
            >
              Pull up a chair
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function GoldButton({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full min-h-[48px] py-3 rounded-xl font-black text-sm tracking-wide transition-all active:scale-95"
      style={{
        background: D.goldButton,
        color: "#2a1a08",
        boxShadow: shadows.goldButton,
        border: "none",
      }}
    >
      {children}
    </button>
  );
}
