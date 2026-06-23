import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { InstagramCorner } from "../InstagramCorner";

interface Props {
  onBack: () => void;
  onGoHome: () => void;
}

const ACTIVE_ORDERS = [
  { id: "#13", label: "Phase 1 × 1", price: "$5 USDC", status: "INVOICE CREATED" },
  { id: "#12", label: "Phase 1 × 1", price: "$5 USDC", status: "INVOICE CREATED" },
];

const ORDER_HISTORY = [
  { num: 13, phase: "Phase 1", qty: 1, amount: "$5", status: "INVOICE CREATED", date: "16.6.2026" },
  { num: 12, phase: "Phase 1", qty: 1, amount: "$5", status: "INVOICE CREATED", date: "16.6.2026" },
];

const STATS = [
  { label: "NFTS OWNED",       value: "0",  color: "#f59e0b" },
  { label: "TOTAL SPENT",      value: "$0", color: "#00d4ff" },
  { label: "PHASES COLLECTED", value: "0",  color: "#8b5cf6" },
  { label: "TOTAL ORDERS",     value: "2",  color: "#10b981" },
];

const LEVEL_THRESHOLDS = [
  { name: "Traveler",  required: 10, nights: "2 Freinächte",    pct: 100, color: "#5baac8",  unlocked: true  },
  { name: "Adventure", required: 20, nights: "5 Freinächte",    pct: 100, color: "#10b981",  unlocked: true  },
  { name: "Voyager",   required: 30, nights: "7 Freinächte",    pct: 77,  color: "#00d4ff",  unlocked: false },
  { name: "Lifestyle", required: 50, nights: "10 Nächte/Jahr",  pct: 46,  color: "#fbbf24",  unlocked: false },
  { name: "Elite",     required: 70, nights: "10 Nächte für 2", pct: 33,  color: "#f59e0b",  unlocked: false },
];

export function DashboardNFTPage({ onBack, onGoHome }: Props) {
  const [copied, setCopied] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const referralLink = "https://naturo.digital-ecosystem.management?ref=NAT-9A57A1";

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleSection = (section: string) =>
    setExpandedSection(prev => (prev === section ? null : section));

  return (
    <div className="relative min-h-screen overflow-hidden" style={{ background: "#010608" }}>
      {/* Background effects */}
      <div className="fixed inset-0" style={{ backgroundImage: "linear-gradient(rgba(245,158,11,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(245,158,11,0.03) 1px,transparent 1px)", backgroundSize: "40px 40px", zIndex: 0 }} />
      <div className="fixed inset-0" style={{ background: "radial-gradient(ellipse at 20% 50%, rgba(245,158,11,0.07) 0%, rgba(1,6,8,0.9) 60%, #010608 100%)", zIndex: 0 }} />

      <div className="relative" style={{ zIndex: 10 }}>
        {/* TOP NAV */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2" style={{ borderBottom: "1px solid rgba(245,158,11,0.14)", background: "rgba(3,11,24,0.95)" }}>
          <div className="flex items-center gap-3">
            <motion.button onClick={onGoHome} whileHover={{ x: -2 }} whileTap={{ scale: 0.95 }} style={{ fontFamily: "var(--font-mono,'Menlo',monospace)", fontSize: 11, color: "#f59e0b", background: "transparent", border: "none", cursor: "pointer" }}>
              ← Zurück
            </motion.button>
            <span style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontWeight: 800, fontSize: 14, color: "#fff", letterSpacing: "0.1em" }}>
              Naturo <span style={{ color: "#f59e0b" }}>World</span>
            </span>
            {/* Tab menu */}
            <div className="flex items-center gap-1 ml-4">
              {[
                { label: "Dashboard",  active: true,  action: null    },
                { label: "Marktplatz", active: false, action: onBack  },
                { label: "Payout",     active: false, action: onBack  },
              ].map(tab => (
                <motion.button
                  key={tab.label}
                  onClick={() => tab.action && tab.action()}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  style={{
                    fontFamily: "var(--font-display,'Orbitron',sans-serif)",
                    fontSize: 10,
                    letterSpacing: "0.055em",
                    color: tab.active ? "#f59e0b" : "#5baac8",
                    background: tab.active ? "rgba(245,158,11,0.13)" : "rgba(245,158,11,0)",
                    border: tab.active ? "1px solid rgba(245,158,11,0.31)" : "1px solid rgba(245,158,11,0)",
                    borderRadius: 6,
                    padding: "5px 14px",
                    cursor: tab.action ? "pointer" : "default",
                    boxShadow: tab.active ? "0 0 12px rgba(245,158,11,0.12)" : "none",
                    transition: "background 0.15s, color 0.15s",
                  }}
                >
                  {tab.label}
                </motion.button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <span style={{ color: "#5baac8", fontSize: 10, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>NFT-Kapital gesammelt:</span>
              <span style={{ color: "#f59e0b", fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 12, fontWeight: 700 }}>$2.458.300</span>
            </div>
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} style={{ background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.4)", borderRadius: 4, color: "#ef4444", fontSize: 10, fontFamily: "var(--font-display,'Orbitron',sans-serif)", padding: "6px 15px", cursor: "pointer" }}>
              Disconnect
            </motion.button>
          </div>
        </div>

        {/* THREE-PANEL LAYOUT */}
        <div className="flex flex-col md:flex-row" style={{ minHeight: "calc(100vh - 41px)" }}>

          {/* LEFT PANEL */}
          <div className="hidden md:flex md:flex-col gap-3 p-4 shrink-0" style={{ width: 200, borderRight: `1px solid #f59e0b20`, background: "rgba(3,11,24,0.6)" }}>
            <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }} className="rounded-xl p-4" style={{ background: "rgba(0,20,45,0.7)", border: "1px solid rgba(245,158,11,0.21)" }}>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center justify-center rounded-full text-base" style={{ width: 36, height: 36, background: "linear-gradient(135deg,#0d9488,#0891b2)", border: "2px solid rgba(245,158,11,0.5)" }}>👤</div>
                <div>
                  <div style={{ color: "#e2f4ff", fontSize: 11, fontFamily: "var(--font-display,'Orbitron',sans-serif)" }}>@User123</div>
                  <div className="flex items-center gap-1">
                    <span style={{ fontSize: 8 }}>🌐</span>
                    <span style={{ color: "#5baac8", fontSize: 9, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>23 NFT</span>
                  </div>
                </div>
              </div>

              {/* Circular progress */}
              <div className="flex flex-col items-center my-2">
                <div className="relative" style={{ width: 130, height: 130 }}>
                  <svg width="130" height="130" viewBox="0 0 130 130" overflow="visible">
                    <defs>
                      <filter id="dash-glow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
                        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                      </filter>
                    </defs>
                    <circle cx="65" cy="65" r="54" fill="none" stroke="rgba(245,158,11,0.12)" strokeWidth="8" />
                    <motion.circle cx="65" cy="65" r="54" fill="none" stroke="#f59e0b" strokeWidth="2"
                      strokeDasharray={`${2 * Math.PI * 54}`}
                      strokeDashoffset={`${2 * Math.PI * 54 * (1 - 0.77)}`}
                      transform="rotate(-90 65 65)"
                      filter="url(#dash-glow)"
                      animate={{ opacity: [0.4, 1, 0.4], strokeWidth: [2, 5, 2] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <circle cx="65" cy="65" r="54" fill="none" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 54}`}
                      strokeDashoffset={`${2 * Math.PI * 54 * (1 - 0.77)}`}
                      transform="rotate(-90 65 65)"
                      filter="url(#dash-glow)"
                      style={{ transition: "stroke-dashoffset 1.5s cubic-bezier(0.33,1,0.68,1)" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 11, color: "#f59e0b", fontWeight: 700 }}>Adventure</div>
                    <div style={{ color: "#f59e0b", fontSize: 16, fontWeight: 700, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>23</div>
                    <div style={{ color: "#5baac8", fontSize: 8, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>/30</div>
                  </div>
                </div>
                <div style={{ color: "#5baac8", fontSize: 10, marginTop: 4, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>Sie besitzen 23 NFTs</div>
                <div style={{ color: "rgba(91,170,200,0.6)", fontSize: 9, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>Nächstes: Voyager (30)</div>
              </div>
            </motion.div>

          </div>

          {/* CENTER CONTENT */}
          <div className="flex-1 overflow-auto p-6">
            {/* Heading */}
            <motion.h1 initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 22, fontWeight: 700, color: "#e2f4ff", letterSpacing: "0.08em", marginBottom: 20 }}>
              MY <span style={{ color: "#f59e0b" }}>DASHBOARD</span>
            </motion.h1>

            {/* Stat cards */}
            <div className="grid grid-cols-4 gap-3 mb-6">
              {STATS.map((s, i) => (
                <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} whileHover={{ scale: 1.03, boxShadow: `0 0 18px ${s.color}25` }} whileTap={{ scale: 0.97 }} className="rounded-xl p-4" style={{ background: "rgba(0,20,45,0.7)", border: `1px solid ${s.color}25`, cursor: "default" }}>
                  <div style={{ fontSize: 8, color: "rgba(255,255,255,0.35)", fontFamily: "var(--font-display,'Orbitron',sans-serif)", letterSpacing: "0.08em", marginBottom: 8 }}>{s.label}</div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: s.color, fontFamily: "var(--font-display,'Orbitron',sans-serif)", textShadow: `0 0 12px ${s.color}60` }}>{s.value}</div>
                </motion.div>
              ))}
            </div>

            {/* Membership */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 }} className="mb-5">
              <motion.button onClick={() => toggleSection("membership")} whileHover={{ color: "#f59e0b" }} className="flex items-center gap-2 mb-3 w-full text-left" style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                <h2 style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 13, fontWeight: 600, color: "#e2f4ff", letterSpacing: "0.06em" }}>Membership</h2>
                <motion.span animate={{ rotate: expandedSection === "membership" ? 90 : 0 }} style={{ color: "#5baac8", fontSize: 10 }}>▶</motion.span>
              </motion.button>
              <AnimatePresence>
                {expandedSection !== "membership" && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }}>
                    <div style={{ background: "rgba(0,20,45,0.5)", border: "1px solid rgba(245,158,11,0.12)", borderRadius: 12, padding: "36px 24px", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                      <motion.div animate={{ opacity: [0.2, 0.5, 0.2], scale: [1, 1.1, 1] }} transition={{ duration: 3, repeat: Infinity }} style={{ fontSize: 26 }}>✦</motion.div>
                      <div style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 13, color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>No membership yet</div>
                      <div style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 11, color: "rgba(255,255,255,0.28)" }}>Hold at least 1 Naturo NFT to become a member</div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* My NFTs */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 }} className="mb-5">
              <motion.button onClick={() => toggleSection("nfts")} whileHover={{ color: "#f59e0b" }} className="flex items-center gap-2 mb-3 w-full text-left" style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                <h2 style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 13, fontWeight: 600, color: "#e2f4ff", letterSpacing: "0.06em" }}>My NFTs</h2>
                <motion.span animate={{ rotate: expandedSection === "nfts" ? 90 : 0 }} style={{ color: "#5baac8", fontSize: 10 }}>▶</motion.span>
              </motion.button>
              <AnimatePresence>
                {expandedSection !== "nfts" && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }}>
                    <div style={{ background: "rgba(0,20,45,0.5)", border: "1px solid rgba(245,158,11,0.12)", borderRadius: 12, padding: "36px 24px", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                      <motion.div animate={{ opacity: [0.2, 0.5, 0.2], rotate: [0, 45, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} style={{ fontSize: 26 }}>◈</motion.div>
                      <div style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 13, color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>No NFTs minted yet</div>
                      <div style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 11, color: "rgba(255,255,255,0.28)" }}>Complete a purchase to see your NFTs here</div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Active Orders */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.36 }} className="mb-5">
              <div className="flex items-center gap-2 mb-3">
                <h2 style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 13, fontWeight: 600, color: "#e2f4ff", letterSpacing: "0.06em" }}>Active Orders</h2>
                <motion.span whileHover={{ scale: 1.15 }} style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.35)", borderRadius: 20, padding: "1px 8px", fontSize: 10, color: "#f59e0b", fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontWeight: 700, cursor: "default" }}>
                  {ACTIVE_ORDERS.length}
                </motion.span>
              </div>
              <div className="flex flex-col gap-2">
                {ACTIVE_ORDERS.map((order, i) => (
                  <motion.div key={order.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.38 + i * 0.07 }} whileHover={{ scale: 1.015, boxShadow: "0 0 16px rgba(245,158,11,0.12)" }} whileTap={{ scale: 0.985 }} className="flex items-center justify-between" style={{ background: "rgba(0,20,45,0.5)", border: "1px solid rgba(245,158,11,0.12)", borderRadius: 10, padding: "12px 16px", cursor: "pointer" }}>
                    <div className="flex items-center gap-3">
                      <span style={{ fontFamily: "var(--font-mono,'JetBrains Mono',monospace)", fontSize: 10, color: "#5baac8" }}>{order.id}</span>
                      <div>
                        <div style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 13, color: "#e2f4ff", fontWeight: 600 }}>{order.label}</div>
                        <div style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 10, color: "rgba(255,255,255,0.35)" }}>{order.price}</div>
                      </div>
                    </div>
                    <motion.span whileHover={{ boxShadow: "0 0 12px rgba(245,158,11,0.4)" }} style={{ background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.35)", borderRadius: 6, padding: "3px 9px", fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 8, color: "#f59e0b", letterSpacing: "0.06em", fontWeight: 600 }}>
                      {order.status}
                    </motion.span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Order History */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.42 }} className="mb-5">
              <div className="flex items-center gap-2 mb-3">
                <h2 style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 13, fontWeight: 600, color: "#e2f4ff", letterSpacing: "0.06em" }}>Order History</h2>
                <motion.span whileHover={{ scale: 1.15 }} style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.35)", borderRadius: 20, padding: "1px 8px", fontSize: 10, color: "#f59e0b", fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontWeight: 700 }}>
                  {ORDER_HISTORY.length}
                </motion.span>
              </div>
              <div style={{ background: "rgba(0,20,45,0.5)", border: "1px solid rgba(245,158,11,0.12)", borderRadius: 12, overflow: "hidden" }}>
                <div className="grid px-4 py-2" style={{ gridTemplateColumns: "50px 1fr 50px 70px 1fr 80px", background: "rgba(0,20,50,0.6)", borderBottom: "1px solid rgba(245,158,11,0.1)" }}>
                  {["#", "PHASE", "QTY", "AMOUNT", "STATUS", "DATE"].map(h => (
                    <div key={h} style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 7, color: "rgba(255,255,255,0.3)", letterSpacing: "0.08em" }}>{h}</div>
                  ))}
                </div>
                {ORDER_HISTORY.map((row, i) => (
                  <motion.div key={row.num} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.44 + i * 0.05 }} whileHover={{ background: "rgba(245,158,11,0.04)" }} className="grid items-center px-4 py-3" style={{ gridTemplateColumns: "50px 1fr 50px 70px 1fr 80px", borderBottom: i < ORDER_HISTORY.length - 1 ? "1px solid rgba(245,158,11,0.06)" : "none", cursor: "pointer", transition: "background 0.15s" }}>
                    <span style={{ fontFamily: "var(--font-mono,'JetBrains Mono',monospace)", fontSize: 10, color: "#5baac8" }}>{row.num}</span>
                    <span style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 12, color: "#e2f4ff", fontWeight: 600 }}>{row.phase}</span>
                    <span style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 12, color: "rgba(255,255,255,0.5)" }}>{row.qty}</span>
                    <span style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 11, color: "#f59e0b", fontWeight: 700 }}>{row.amount}</span>
                    <span style={{ background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: 5, padding: "2px 8px", fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 7, color: "#f59e0b", letterSpacing: "0.06em", display: "inline-block" }}>
                      {row.status}
                    </span>
                    <span style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 11, color: "rgba(255,255,255,0.3)" }}>{row.date}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Referral Program */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.48 }}>
              <h2 style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 13, fontWeight: 600, color: "#e2f4ff", letterSpacing: "0.06em", marginBottom: 12 }}>Referral Program</h2>
              <div style={{ background: "rgba(0,20,45,0.5)", border: "1px solid rgba(245,158,11,0.12)", borderRadius: 12, padding: "18px" }}>
                <div style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 7, color: "rgba(255,255,255,0.3)", letterSpacing: "0.1em", marginBottom: 8 }}>YOUR REFERRAL LINK</div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex-1" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(245,158,11,0.15)", borderRadius: 8, padding: "9px 12px" }}>
                    <span style={{ fontFamily: "var(--font-mono,'JetBrains Mono',monospace)", fontSize: 10, color: "rgba(255,255,255,0.6)" }}>{referralLink}</span>
                  </div>
                  <motion.button
                    onClick={handleCopy}
                    whileHover={{ scale: 1.05, boxShadow: "0 0 18px rgba(16,185,129,0.4)" }}
                    whileTap={{ scale: 0.95 }}
                    style={{ background: "#10b981", border: "none", borderRadius: 8, padding: "9px 18px", fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 10, fontWeight: 700, color: "#fff", cursor: "pointer", minWidth: 64 }}
                  >
                    <AnimatePresence mode="wait">
                      {copied
                        ? <motion.span key="done" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}>✓ Done</motion.span>
                        : <motion.span key="copy" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}>Copy</motion.span>
                      }
                    </AnimatePresence>
                  </motion.button>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "EARNED",      value: "$0.00", color: "#f59e0b" },
                    { label: "PENDING",     value: "$0.00", color: "#00d4ff" },
                    { label: "REFERRED BY", value: "—",     color: "#5baac8" },
                  ].map((s) => (
                    <motion.div key={s.label} whileHover={{ scale: 1.03, borderColor: `${s.color}40` }} style={{ background: "rgba(0,15,35,0.6)", border: "1px solid rgba(245,158,11,0.1)", borderRadius: 8, padding: "10px 12px", transition: "border-color 0.2s" }}>
                      <div style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 7, color: "rgba(255,255,255,0.3)", letterSpacing: "0.08em", marginBottom: 6 }}>{s.label}</div>
                      <div style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 16, fontWeight: 700, color: s.color }}>{s.value}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT PANEL */}
          <div className="flex flex-col gap-3 p-4 shrink-0" style={{ width: 200, borderLeft: "1px solid rgba(245,158,11,0.13)", background: "rgba(3,11,24,0.6)" }}>
            <div style={{ color: "#e2f4ff", fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 12, letterSpacing: "0.05em" }}>Belohnungen</div>
            {LEVEL_THRESHOLDS.map((tier) => (
              <motion.div key={tier.name} whileHover={{ borderColor: tier.color + "60", scale: 1.02 }} whileTap={{ scale: 0.98 }} className="rounded-lg px-3 py-2" style={{ background: tier.unlocked ? "rgba(0,20,45,0.8)" : "rgba(0,10,25,0.5)", border: `1px solid ${tier.unlocked ? tier.color + "40" : "rgba(245,158,11,0.09)"}`, cursor: "pointer", transition: "border-color 0.2s" }}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1">
                    {tier.unlocked && <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} style={{ color: tier.color, fontSize: 10 }}>✓</motion.span>}
                    <span style={{ color: tier.unlocked ? tier.color : "#5baac8", fontSize: 10, fontFamily: "var(--font-display,'Orbitron',sans-serif)" }}>{tier.name}</span>
                  </div>
                  <span style={{ color: tier.color, fontSize: 9, fontFamily: "var(--font-mono,'JetBrains Mono',monospace)" }}>{tier.pct}%</span>
                </div>
                <div style={{ color: "rgba(91,170,200,0.6)", fontSize: 8, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>{tier.required} NFTs · {tier.nights}</div>
                <div className="mt-1 rounded-full overflow-hidden" style={{ height: 3, background: "rgba(0,212,255,0.08)" }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: `${tier.pct}%` }} transition={{ duration: 1.2, ease: "easeOut" }} style={{ height: "100%", background: `linear-gradient(90deg,${tier.color}60,${tier.color})`, borderRadius: 2, boxShadow: tier.unlocked ? `0 0 6px ${tier.color}80` : "none" }} />
                </div>
              </motion.div>
            ))}

            <InstagramCorner accentColor="#f59e0b" />
          </div>
        </div>
      </div>
    </div>
  );
}
