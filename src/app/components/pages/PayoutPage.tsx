import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { InstagramCorner } from "../InstagramCorner";

interface Props {
  onBack: () => void;
  onGoHome: () => void;
}

const HOW_IT_WORKS = [
  { step: 1, title: "Earn commissions",       desc: "Share your referral link. Earn 8% (L1), 4% (L2), 2% (L3) on every purchase." },
  { step: 2, title: "Admin publishes payout", desc: "Periodically, the admin builds a Merkle tree and publishes it on-chain." },
  { step: 3, title: "Claim your USDC",        desc: "Come to this page and claim. USDC goes directly to your wallet — no middleman." },
];

const LEVEL_THRESHOLDS = [
  { name: "Traveler",  required: 10, nights: "2 Freinächte",    pct: 100, color: "#5baac8",  unlocked: true  },
  { name: "Adventure", required: 20, nights: "5 Freinächte",    pct: 100, color: "#10b981",  unlocked: true  },
  { name: "Voyager",   required: 30, nights: "7 Freinächte",    pct: 77,  color: "#00d4ff",  unlocked: false },
  { name: "Lifestyle", required: 50, nights: "10 Nächte/Jahr",  pct: 46,  color: "#fbbf24",  unlocked: false },
  { name: "Elite",     required: 70, nights: "10 Nächte für 2", pct: 33,  color: "#f59e0b",  unlocked: false },
];

const C = "#10b981"; // primary green accent

export function PayoutPage({ onBack, onGoHome }: Props) {
  const [claiming, setClaiming] = useState(false);
  const [claimed,  setClaimed]  = useState(false);

  const handleClaim = () => {
    setClaiming(true);
    setTimeout(() => {
      setClaiming(false);
      setClaimed(true);
      setTimeout(() => setClaimed(false), 3000);
    }, 1800);
  };

  return (
    <div className="relative min-h-screen overflow-hidden" style={{ background: "#010608" }}>
      {/* Background */}
      <div className="fixed inset-0" style={{ backgroundImage: `linear-gradient(${C}08 1px,transparent 1px),linear-gradient(90deg,${C}08 1px,transparent 1px)`, backgroundSize: "40px 40px", zIndex: 0 }} />
      <div className="fixed inset-0" style={{ background: `radial-gradient(ellipse at 20% 50%, ${C}10 0%, rgba(1,6,8,0.9) 60%, #010608 100%)`, zIndex: 0 }} />

      <div className="relative" style={{ zIndex: 10 }}>
        {/* TOP NAV */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2" style={{ borderBottom: `1px solid ${C}22`, background: "rgba(3,11,24,0.95)" }}>
          <div className="flex items-center gap-3">
            <motion.button onClick={onGoHome} whileHover={{ x: -2 }} whileTap={{ scale: 0.95 }} style={{ fontFamily: "var(--font-mono,'Menlo',monospace)", fontSize: 11, color: C, background: "transparent", border: "none", cursor: "pointer" }}>
              ← Zurück
            </motion.button>
            <span style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontWeight: 800, fontSize: 14, color: "#fff", letterSpacing: "0.1em" }}>
              Naturo <span style={{ color: C }}>World</span>
            </span>
            {/* Tab menu */}
            <div className="flex items-center gap-1 ml-4">
              {[
                { label: "Dashboard",  active: false, action: onBack },
                { label: "Marktplatz", active: false, action: onBack },
                { label: "Payout",     active: true,  action: null  },
              ].map(tab => (
                <motion.button key={tab.label} onClick={() => tab.action && tab.action()} whileHover={tab.action ? { scale: 1.04 } : {}} whileTap={tab.action ? { scale: 0.96 } : {}} style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 10, letterSpacing: "0.055em", color: tab.active ? C : "#5baac8", background: tab.active ? `${C}20` : `${C}00`, border: tab.active ? `1px solid ${C}50` : `1px solid ${C}00`, borderRadius: 6, padding: "5px 14px", cursor: tab.action ? "pointer" : "default", boxShadow: tab.active ? `0 0 12px ${C}20` : "none" }}>
                  {tab.label}
                </motion.button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <span style={{ color: "#5baac8", fontSize: 10, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>NFT-Kapital gesammelt:</span>
              <span style={{ color: C, fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 12, fontWeight: 700 }}>$2.458.300</span>
            </div>
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} style={{ background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.4)", borderRadius: 4, color: "#ef4444", fontSize: 10, fontFamily: "var(--font-display,'Orbitron',sans-serif)", padding: "6px 15px", cursor: "pointer" }}>
              Wallet trennen
            </motion.button>
          </div>
        </div>

        {/* THREE-PANEL LAYOUT */}
        <div className="flex flex-col md:flex-row" style={{ minHeight: "calc(100vh - 41px)" }}>

          {/* LEFT PANEL */}
          <div className="hidden md:flex md:flex-col gap-3 p-4 shrink-0" style={{ width: 200, borderRight: `1px solid ${C}20`, background: "rgba(3,11,24,0.6)" }}>
            <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }} className="rounded-xl p-4" style={{ background: "rgba(0,20,45,0.7)", border: `1px solid ${C}35` }}>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center justify-center rounded-full text-base" style={{ width: 36, height: 36, background: "linear-gradient(135deg,#0d9488,#0891b2)", border: `2px solid ${C}80` }}>👤</div>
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
                      <filter id="payout-glow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
                        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                      </filter>
                    </defs>
                    <circle cx="65" cy="65" r="54" fill="none" stroke={`${C}20`} strokeWidth="8" />
                    <motion.circle cx="65" cy="65" r="54" fill="none" stroke={C} strokeWidth="2"
                      strokeDasharray={`${2 * Math.PI * 54}`}
                      strokeDashoffset={`${2 * Math.PI * 54 * (1 - 0.77)}`}
                      transform="rotate(-90 65 65)" filter="url(#payout-glow)"
                      animate={{ opacity: [0.4, 1, 0.4], strokeWidth: [2, 5, 2] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <circle cx="65" cy="65" r="54" fill="none" stroke={C} strokeWidth="8" strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 54}`}
                      strokeDashoffset={`${2 * Math.PI * 54 * (1 - 0.77)}`}
                      transform="rotate(-90 65 65)" filter="url(#payout-glow)"
                      style={{ transition: "stroke-dashoffset 1.5s cubic-bezier(0.33,1,0.68,1)" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 11, color: C, fontWeight: 700 }}>Adventure</div>
                    <div style={{ color: C, fontSize: 16, fontWeight: 700, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>23</div>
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
            <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="mb-6">
              <div style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 9, color: C, letterSpacing: "0.15em", marginBottom: 8, fontWeight: 600 }}>NATURO</div>
              <h1 style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 22, fontWeight: 700, color: "#e2f4ff", letterSpacing: "0.06em", marginBottom: 6 }}>
                Referral <span style={{ color: C }}>Payouts</span>
              </h1>
              <p style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 13, color: "#5baac8" }}>
                Claim your USDC earnings from the referral program
              </p>
            </motion.div>

            {/* Stat cards */}
            <div className="grid grid-cols-3 gap-3 mb-5">
              {[
                { label: "TOTAL EARNED", value: "$0.00" },
                { label: "PAID OUT",     value: "$0.00" },
                { label: "PENDING",      value: "$0.00" },
              ].map((s, i) => (
                <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} whileHover={{ scale: 1.03, boxShadow: `0 0 18px ${C}25` }} style={{ background: "rgba(0,20,45,0.7)", border: `1px solid ${C}25`, borderRadius: 10, padding: "16px 18px" }}>
                  <div style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 8, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", marginBottom: 10 }}>{s.label}</div>
                  <div style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 22, fontWeight: 700, color: C, textShadow: `0 0 12px ${C}60` }}>{s.value}</div>
                </motion.div>
              ))}
            </div>

            {/* Available to claim */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22 }} style={{ background: "rgba(0,20,45,0.7)", border: `1px solid ${C}25`, borderRadius: 12, padding: "20px 22px", marginBottom: 14 }}>
              <div style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 8, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", marginBottom: 14 }}>AVAILABLE TO CLAIM</div>
              <div className="flex items-center justify-between mb-5">
                <span style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 15, color: "#e2f4ff", fontWeight: 600 }}>USDC</span>
                <motion.span animate={{ boxShadow: [`0 0 6px ${C}50`, `0 0 16px ${C}90`, `0 0 6px ${C}50`] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} style={{ background: `${C}20`, border: `1px solid ${C}60`, borderRadius: 20, padding: "3px 12px", fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 9, color: C, fontWeight: 600 }}>
                  Ready
                </motion.span>
              </div>

              <motion.button
                onClick={handleClaim}
                whileHover={!claiming && !claimed ? { scale: 1.02, boxShadow: `0 0 28px ${C}60` } : {}}
                whileTap={!claiming && !claimed ? { scale: 0.98 } : {}}
                disabled={claiming || claimed}
                style={{ width: "100%", padding: "13px", background: claimed ? `${C}80` : C, border: "none", borderRadius: 10, fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 13, fontWeight: 700, color: "#fff", cursor: claiming || claimed ? "default" : "pointer", letterSpacing: "0.06em", boxShadow: `0 0 16px ${C}35`, transition: "background 0.3s" }}
              >
                <AnimatePresence mode="wait">
                  {claiming ? (
                    <motion.span key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center justify-center gap-2">
                      <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} style={{ display: "inline-block" }}>⟳</motion.span>
                      Processing…
                    </motion.span>
                  ) : claimed ? (
                    <motion.span key="done" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>✓ Claimed!</motion.span>
                  ) : (
                    <motion.span key="claim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>Claim USDC</motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              <p style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 11, color: "rgba(91,170,200,0.5)", marginTop: 12, lineHeight: 1.6 }}>
                This will send a transaction from your wallet to the Payout contract. You'll need to approve it in your wallet.
              </p>
            </motion.div>

            {/* How payouts work */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 }} style={{ background: "rgba(0,20,45,0.7)", border: `1px solid ${C}25`, borderRadius: 12, padding: "20px 22px" }}>
              <div style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 8, color: "rgba(255,255,255,0.35)", letterSpacing: "0.1em", marginBottom: 18 }}>HOW PAYOUTS WORK</div>
              <div className="flex flex-col gap-5">
                {HOW_IT_WORKS.map((item, i) => (
                  <motion.div key={item.step} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.38 + i * 0.08 }} whileHover={{ x: 4 }} className="flex items-start gap-4" style={{ cursor: "default" }}>
                    <motion.div whileHover={{ scale: 1.15, boxShadow: `0 0 16px ${C}60` }} style={{ width: 28, height: 28, borderRadius: "50%", background: `${C}20`, border: `1px solid ${C}50`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 11, fontWeight: 700, color: C }}>
                      {item.step}
                    </motion.div>
                    <div>
                      <div style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 11, fontWeight: 600, color: "#e2f4ff", marginBottom: 4, letterSpacing: "0.02em" }}>{item.title}</div>
                      <div style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 12, color: "#5baac8", lineHeight: 1.55 }}>{item.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT PANEL */}
          <div className="flex flex-col gap-3 p-4 shrink-0" style={{ width: 200, borderLeft: `1px solid ${C}20`, background: "rgba(3,11,24,0.6)" }}>
            <div style={{ color: "#e2f4ff", fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 12, letterSpacing: "0.05em" }}>Belohnungen</div>
            {LEVEL_THRESHOLDS.map((tier) => (
              <motion.div key={tier.name} whileHover={{ borderColor: tier.color + "60", scale: 1.02 }} whileTap={{ scale: 0.98 }} className="rounded-lg px-3 py-2" style={{ background: tier.unlocked ? "rgba(0,20,45,0.8)" : "rgba(0,10,25,0.5)", border: `1px solid ${tier.unlocked ? tier.color + "40" : C + "18"}`, cursor: "pointer", transition: "border-color 0.2s" }}>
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

            <div className="rounded-lg p-3 mt-1" style={{ background: "rgba(0,10,25,0.6)", border: `1px solid ${C}20` }}>
              <div className="flex items-center gap-2 mb-2">
                <span style={{ fontSize: 14 }}>📸</span>
                <span style={{ color: "#5baac8", fontSize: 9, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>naturo.world</span>
                <span className="ml-auto flex items-center gap-1">
                  <motion.span animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 2, repeat: Infinity }} style={{ fontSize: 8 }}>🟢</motion.span>
                  <span style={{ color: "#10b981", fontSize: 8, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>14,4k</span>
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1">
                {["🌴","🏖️","🌊","🌺","🏄","🌅"].map((e, i) => (
                  <motion.div key={i} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="rounded flex items-center justify-center" style={{ height: 36, background: "rgba(0,30,60,0.6)", border: `1px solid ${C}18`, fontSize: 16, cursor: "pointer" }}>{e}</motion.div>
                ))}
              </div>
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="w-full mt-2 py-1 rounded text-center" style={{ background: `${C}14`, border: `1px solid ${C}35`, color: C, fontSize: 9, fontFamily: "var(--font-body,'Rajdhani',sans-serif)", cursor: "pointer" }}>
                Instagram ansehen
              </motion.button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
