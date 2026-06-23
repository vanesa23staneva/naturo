import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import logoSvg from "../../imports/mask.png";

type OrbState = "idle" | "listening" | "thinking" | "speaking" | "muted" | "error";

const STATE_LABELS: Record<OrbState, string> = {
  idle:      "Push to talk",
  listening: "Listening...",
  thinking:  "Thinking...",
  speaking:  "Speaking...",
  muted:     "Muted",
  error:     "Error — try again",
};

function PurpleOrb({ state, onClick }: { state: OrbState; onClick: () => void }) {
  const isActive = state === "listening" || state === "speaking";

  return (
    <motion.div
      onClick={onClick}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.93 }}
      style={{ cursor: "pointer", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      {/* Pulsing glow ring when active */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            key="ring"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: [1, 1.35, 1], opacity: [0.5, 0.15, 0.5] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            style={{
              position: "absolute",
              inset: -14,
              borderRadius: "50%",
              border: "2px solid rgba(139,92,246,0.55)",
              boxShadow: "0 0 24px rgba(139,92,246,0.45)",
              pointerEvents: "none",
            }}
          />
        )}
      </AnimatePresence>

      {/* Real logo with state-driven animation */}
      <motion.img
        src={logoSvg}
        alt="NATURO AI"
        animate={
          state === "idle"
            ? { y: [0, -6, 0], filter: ["drop-shadow(0 0 14px rgba(139,92,246,0.6))", "drop-shadow(0 0 22px rgba(139,92,246,0.9))", "drop-shadow(0 0 14px rgba(139,92,246,0.6))"] }
            : state === "listening"
            ? { scale: [1, 1.07, 1], y: [0, -4, 0], filter: ["drop-shadow(0 0 18px rgba(139,92,246,0.8))", "drop-shadow(0 0 30px rgba(139,92,246,1))", "drop-shadow(0 0 18px rgba(139,92,246,0.8))"] }
            : state === "speaking"
            ? { scale: [1, 1.1, 0.97, 1.08, 1], rotate: [-1.5, 1.5, -1, 1, 0], filter: ["drop-shadow(0 0 20px rgba(139,92,246,0.9))", "drop-shadow(0 0 36px rgba(168,139,250,1))", "drop-shadow(0 0 20px rgba(139,92,246,0.9))"] }
            : { y: [0, -4, 0], filter: ["drop-shadow(0 0 10px rgba(139,92,246,0.4))", "drop-shadow(0 0 16px rgba(139,92,246,0.6))", "drop-shadow(0 0 10px rgba(139,92,246,0.4))"] }
        }
        transition={
          state === "idle"      ? { duration: 3, repeat: Infinity, ease: "easeInOut" }
          : state === "listening" ? { duration: 1.2, repeat: Infinity, ease: "easeInOut" }
          : state === "speaking"  ? { duration: 0.55, repeat: Infinity, ease: "easeInOut" }
          : { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
        }
        style={{ width: 100, height: 100, objectFit: "contain" }}
      />
    </motion.div>
  );
}

export function AIVoiceWidget() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<OrbState>("idle");
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const startMic = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const ctx = new AudioContext();
      audioCtxRef.current = ctx;
      setState("listening");
    } catch {
      setState("error");
    }
  }, []);

  const stopMic = useCallback(() => {
    streamRef.current?.getTracks().forEach(t => t.stop());
    streamRef.current = null;
    audioCtxRef.current?.close().catch(() => {});
    setState("idle");
  }, []);

  const handleOrb = () => {
    if (state === "idle" || state === "error") startMic();
    else stopMic();
  };

  const handleStart = () => {
    if (state === "idle" || state === "error") startMic();
    else stopMic();
  };

  // Collapsed button — purple orb in corner
  if (!open) {
    return (
      <motion.button
        onClick={() => setOpen(true)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", damping: 18, stiffness: 200, delay: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        style={{
          position: "fixed", bottom: 20, right: 20, zIndex: 1000,
          width: 60, height: 60, borderRadius: "50%",
          background: "rgba(10,5,20,0.85)",
          border: "1.5px solid rgba(139,92,246,0.5)",
          boxShadow: "0 0 24px rgba(139,92,246,0.4), 0 8px 32px rgba(0,0,0,0.5)",
          backdropFilter: "blur(12px)",
          cursor: "pointer", padding: 0, overflow: "hidden",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
      >
        <motion.img
          src={logoSvg}
          alt="NATURO AI"
          animate={{ y: [0, -3, 0], filter: ["drop-shadow(0 0 8px rgba(139,92,246,0.7))", "drop-shadow(0 0 16px rgba(139,92,246,1))", "drop-shadow(0 0 8px rgba(139,92,246,0.7))"] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ width: 48, height: 48, objectFit: "contain" }}
        />
      </motion.button>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 40, opacity: 0, scale: 0.92 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.92 }}
        transition={{ type: "spring", damping: 22, stiffness: 280 }}
        style={{
          position: "fixed",
          bottom: 20,
          right: 20,
          zIndex: 1000,
          width: 300,
          background: "#111118",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 24,
          boxShadow: "0 24px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04)",
          padding: "24px 20px 16px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
        }}
      >
        {/* Close */}
        <motion.button
          onClick={() => { setOpen(false); stopMic(); }}
          whileHover={{ scale: 1.15, color: "rgba(255,255,255,0.7)" }}
          whileTap={{ scale: 0.9 }}
          style={{ position: "absolute", top: 14, right: 16, background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.25)", fontSize: 18, lineHeight: 1, padding: 4 }}
        >✕</motion.button>

        {/* Orb */}
        <PurpleOrb state={state} onClick={handleOrb} />

        {/* State label */}
        <AnimatePresence mode="wait">
          <motion.p
            key={state}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            style={{
              fontFamily: "var(--font-body,'Rajdhani',sans-serif)",
              fontSize: 14,
              color: "rgba(255,255,255,0.55)",
              margin: 0,
              letterSpacing: "0.02em",
            }}
          >
            {STATE_LABELS[state]}
          </motion.p>
        </AnimatePresence>

        {/* Start button + mic */}
        <div style={{ display: "flex", gap: 10, width: "100%", alignItems: "center" }}>
          <motion.button
            onClick={handleStart}
            whileHover={{ scale: 1.03, boxShadow: state === "idle" || state === "error" ? "0 0 24px rgba(34,197,94,0.5)" : "0 0 16px rgba(239,68,68,0.4)" }}
            whileTap={{ scale: 0.97 }}
            style={{
              flex: 1,
              padding: "13px 0",
              background: state === "idle" || state === "error" ? "#22c55e" : "rgba(239,68,68,0.18)",
              border: `1.5px solid ${state === "idle" || state === "error" ? "#22c55e" : "rgba(239,68,68,0.5)"}`,
              borderRadius: 14,
              fontFamily: "var(--font-display,'Orbitron',sans-serif)",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.04em",
              color: state === "idle" || state === "error" ? "#fff" : "#ef4444",
              cursor: "pointer",
              transition: "all 0.3s",
              boxShadow: state === "idle" || state === "error" ? "0 4px 20px rgba(34,197,94,0.3)" : "none",
            }}
          >
            {state === "idle" || state === "error" ? "Start Conversation" : "Stop"}
          </motion.button>

          <motion.button
            onClick={() => setState(s => s === "muted" ? "listening" : "muted")}
            whileHover={{ scale: 1.1, boxShadow: "0 0 14px rgba(255,255,255,0.1)" }}
            whileTap={{ scale: 0.9 }}
            style={{
              width: 48, height: 48, borderRadius: "50%", flexShrink: 0,
              background: "rgba(255,255,255,0.06)",
              border: "1.5px solid rgba(255,255,255,0.12)",
              cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18,
            }}
          >
            {state === "muted" ? "🔇" : "🎙️"}
          </motion.button>
        </div>

        {/* Open full view */}
        <motion.button
          whileHover={{ color: "rgba(255,255,255,0.6)" }}
          whileTap={{ scale: 0.97 }}
          style={{
            background: "none", border: "none", cursor: "pointer",
            fontFamily: "var(--font-body,'Rajdhani',sans-serif)",
            fontSize: 13,
            color: "rgba(255,255,255,0.28)",
            letterSpacing: "0.04em",
            padding: "4px 0",
            transition: "color 0.2s",
          }}
        >
          Open Full View →
        </motion.button>
      </motion.div>
    </AnimatePresence>
  );
}
