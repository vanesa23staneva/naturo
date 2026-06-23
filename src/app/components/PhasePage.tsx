import { useState } from "react";
import { motion } from "motion/react";

interface Props {
  onBack: () => void;
  onNavigate: (page: string) => void;
}

const NFT_PHASES = [
  { label: "PHASE 1", price: 5, status: "ACTIVE", left: 2.392, total: 2.400, progress: 0.05 },
  { label: "PHASE 2", price: 5, status: "SOON",   left: 2.400, total: 2.400, progress: 0 },
  { label: "PHASE 3", price: 5, status: "SOON",   left: 2.400, total: 2.400, progress: 0 },
  { label: "PHASE 4", price: 5, status: "SOON",   left: 2.400, total: 2.400, progress: 0 },
  { label: "PHASE 5", price: 5, status: "SOON",   left: 2.400, total: 2.400, progress: 0 },
];

export function PhasePage({ onBack, onNavigate }: Props) {
  const [qty, setQty] = useState(1);
  const [selected, setSelected] = useState(0);
  const phase = NFT_PHASES[selected];

  return (
    <div className="relative min-h-screen overflow-hidden" style={{ background: "#010608" }}>
      {/* Background grid */}
      <div className="fixed inset-0" style={{ backgroundImage: "linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)", backgroundSize: "40px 40px", zIndex: 0 }} />
      {/* Background glow */}
      <div className="fixed inset-0" style={{ background: "radial-gradient(ellipse at 50% 30%, rgba(0,212,255,0.07) 0%, transparent 70%)", zIndex: 0 }} />

      {/* ── TOP NAV ── */}
      <div className="relative flex flex-wrap items-center justify-between gap-3 px-4 py-3" style={{ zIndex: 20, borderBottom: "1px solid rgba(245,158,11,0.14)", background: "rgba(3,11,24,0.95)" }}>
        <div className="flex flex-wrap items-center gap-3 min-w-0">
          <button onClick={onBack} style={{ fontFamily: "var(--font-mono,'Menlo',monospace)", fontSize: 11, color: "#f59e0b", background: "transparent", border: "none", cursor: "pointer" }}>← Zurück</button>
          <span style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontWeight: 800, fontSize: 14, color: "#fff", letterSpacing: "0.1em" }}>Naturo <span style={{ color: "#f59e0b" }}>World</span></span>
          {/* Tab menu */}
          <div className="flex flex-wrap items-center gap-1 ml-0 sm:ml-4">
            {[
              { label: "Dashboard",  route: "dashboard-nft" },
              { label: "Marktplatz", route: null             },
              { label: "Payout",     route: "payout"         },
            ].map(tab => {
              const isActive = tab.route === null;
              return (
                <motion.button
                  key={tab.label}
                  onClick={() => tab.route && onNavigate(tab.route)}
                  whileHover={tab.route ? { scale: 1.04 } : {}}
                  whileTap={tab.route ? { scale: 0.96 } : {}}
                  style={{
                    fontFamily: "var(--font-display,'Orbitron',sans-serif)",
                    fontSize: 10,
                    letterSpacing: "0.055em",
                    color: isActive ? "#f59e0b" : "#5baac8",
                    background: isActive ? "rgba(245,158,11,0.13)" : "rgba(245,158,11,0)",
                    border: isActive ? "1px solid rgba(245,158,11,0.31)" : "1px solid rgba(245,158,11,0)",
                    borderRadius: 6,
                    padding: "5px 14px",
                    cursor: tab.route ? "pointer" : "default",
                    boxShadow: isActive ? "0 0 12px rgba(245,158,11,0.12)" : "none",
                  }}
                >
                  {tab.label}
                </motion.button>
              );
            })}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4 justify-end min-w-0">
          <div className="flex flex-wrap items-center gap-1 min-w-0">
            <span style={{ color: "#5baac8", fontSize: 10, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>NFT-Kapital gesammelt:</span>
            <span style={{ color: "#f59e0b", fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 12, fontWeight: 700 }}>$2.458.300</span>
          </div>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} style={{ background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.4)", borderRadius: 4, color: "#ef4444", fontSize: 10, fontFamily: "var(--font-display,'Orbitron',sans-serif)", padding: "6px 15px", cursor: "pointer" }}>
            Wallet trennen
          </motion.button>
        </div>
      </div>

      {/* ── THREE-PANEL LAYOUT ── */}
      <div className="flex relative flex-col lg:flex-row" style={{ zIndex: 10, minHeight: "calc(100vh - 41px)" }}>

        {/* LEFT PANEL */}
        <div className="flex flex-col gap-3 p-4 shrink-0 w-full lg:w-[200px] border-t border-l-0 lg:border-t-0 lg:border-r" style={{ borderColor: "rgba(245,158,11,0.13)", background: "rgba(3,11,24,0.6)" }}>
          <div className="rounded-xl p-4" style={{ background: "rgba(0,20,45,0.7)", border: "1px solid rgba(245,158,11,0.21)" }}>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center justify-center rounded-full text-base" style={{ width: 36, height: 36, background: "linear-gradient(135deg,#0d9488,#0891b2)", border: "2px solid rgba(245,158,11,0.5)" }}>👤</div>
              <div>
                <div style={{ color: "#e2f4ff", fontSize: 11, fontFamily: "var(--font-display,'Orbitron',sans-serif)" }}>@User123</div>
                <div className="flex items-center gap-1"><span style={{ fontSize: 8 }}>🌐</span><span style={{ color: "#5baac8", fontSize: 9, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>23 NFT</span></div>
              </div>
            </div>
            {/* Circular progress */}
            <div className="flex flex-col items-center my-2">
              <div className="relative" style={{ width: 130, height: 130 }}>
                <svg width="130" height="130" viewBox="0 0 130 130" overflow="visible">
                  <defs>
                    <filter id="phase-glow" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
                      <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                    </filter>
                  </defs>
                  {/* Track */}
                  <circle cx="65" cy="65" r="54" fill="none" stroke="rgba(245,158,11,0.12)" strokeWidth="8" />
                  {/* Pulsing outer glow ring */}
                  <motion.circle
                    cx="65" cy="65" r="54" fill="none" stroke="#f59e0b" strokeWidth="2"
                    strokeDasharray={`${2 * Math.PI * 54}`}
                    strokeDashoffset={`${2 * Math.PI * 54 * (1 - 0.77)}`}
                    transform="rotate(-90 65 65)"
                    filter="url(#phase-glow)"
                    animate={{ opacity: [0.4, 1, 0.4], strokeWidth: [2, 5, 2] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />
                  {/* Main progress arc — draw-on animation via CSS */}
                  <circle
                    cx="65" cy="65" r="54" fill="none" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 54}`}
                    strokeDashoffset={`${2 * Math.PI * 54 * (1 - 0.77)}`}
                    transform="rotate(-90 65 65)"
                    filter="url(#phase-glow)"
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
          </div>
        </div>

        {/* CENTER PANEL */}
        <div className="flex-1 flex flex-col overflow-hidden">

          {/* Phase purchase content */}
          <div className="flex-1 overflow-auto p-5" style={{ minWidth: 0, width: "100%" }}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ background: "#172235", borderRadius: 25, padding: "20px 18px", display: "flex", flexDirection: "column", gap: 14, marginTop: 60, marginLeft: "auto", marginRight: "auto", width: "100%" }}
            >
              {/* Title */}
              <div style={{ textAlign: "center", marginBottom: 4 }}>
                <h2 style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 20, fontWeight: 700, color: "#e2f4ff", letterSpacing: "0.12em", margin: 0 }}>
                  SELECT YOUR <span style={{ color: "#00d4ff" }}>PHASE</span>
                </h2>
              </div>

              {/* Phase cards */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 10 }}>
                {NFT_PHASES.map((ph, i) => (
                  <motion.div
                    key={ph.label}
                    onClick={() => { if (ph.status === "ACTIVE") setSelected(i); }}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{
                      opacity: 1, y: 0,
                      borderColor: ph.status === "ACTIVE" ? (selected === i ? "rgba(43,255,0,0.8)" : "rgba(43,255,0,0.37)") : "rgba(234,159,55,0.45)",
                      boxShadow: selected === i ? "0 0 18px rgba(43,255,0,0.35), 0 0 4px rgba(43,255,0,0.15) inset" : "none",
                    }}
                    transition={{ duration: 0.35, delay: i * 0.07, ease: "easeOut" }}
                    whileHover={ph.status === "ACTIVE" ? { scale: 1.04, boxShadow: "0 0 22px rgba(43,255,0,0.4)" } : { scale: 1.03, boxShadow: "0 0 20px rgba(255,140,0,0.35)", borderColor: "rgba(255,140,0,0.7)" }}
                    whileTap={{ scale: 0.96 }}
                    style={{ background: "#07182f", border: `1px solid ${ph.status === "ACTIVE" ? "rgba(43,255,0,0.37)" : "rgba(234,159,55,0.45)"}`, borderRadius: 11, padding: "10px 12px 8px", cursor: "pointer", position: "relative", overflow: "hidden" }}
                  >
                    {ph.status === "ACTIVE" && selected === i && (
                      <motion.div key={`rpl-${i}`} initial={{ scale: 0, opacity: 0.5 }} animate={{ scale: 3, opacity: 0 }} transition={{ duration: 0.55, ease: "easeOut" }} style={{ position: "absolute", inset: 0, borderRadius: 11, background: "radial-gradient(circle, rgba(43,255,0,0.25), transparent)", pointerEvents: "none" }} />
                    )}
                    {ph.status === "SOON" && (
                      <motion.div animate={{ opacity: [0.06, 0.15, 0.06] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }} style={{ position: "absolute", inset: 0, borderRadius: 11, pointerEvents: "none", background: "radial-gradient(ellipse at 50% 0%, rgba(255,140,0,0.14), transparent 70%)" }} />
                    )}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                      <span style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 8, color: "#fff", fontWeight: 500 }}>{ph.label}</span>
                      {ph.status === "ACTIVE" ? (
                        <motion.span animate={{ boxShadow: ["0 0 4px #2bff00,0 0 10px #2bff0066", "0 0 10px #2bff00,0 0 22px #2bff0099", "0 0 4px #2bff00,0 0 10px #2bff0066"] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 9, fontWeight: 500, padding: "2px 7px", borderRadius: 20, background: "#2d5537", border: "1px solid #2bff00", color: "#2bff00", display: "inline-block" }}>ACTIVE</motion.span>
                      ) : (
                        <motion.span animate={{ boxShadow: ["0 0 4px #ff8c00,0 0 8px rgba(255,140,0,0.4)", "0 0 10px #ff8c00,0 0 20px rgba(255,140,0,0.65)", "0 0 4px #ff8c00,0 0 8px rgba(255,140,0,0.4)"], color: ["#ea9f37", "#ffb347", "#ea9f37"] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: i * 0.25 }} style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 9, fontWeight: 500, padding: "2px 7px", borderRadius: 20, background: "#2b2419", border: "1px solid #ea9f37", display: "inline-block" }}>SOON</motion.span>
                      )}
                    </div>
                    <motion.div animate={selected === i ? { color: "#2bff00" } : { color: "#00d4ff" }} transition={{ duration: 0.3 }} style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 32, fontWeight: 700, lineHeight: 1 }}>{ph.price}</motion.div>
                    <div style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 8, color: "#fff", marginTop: 4, marginBottom: 10 }}>USDC/NFT</div>
                    <div style={{ position: "relative", height: 4, borderRadius: 7, background: "rgba(235,229,229,0.5)", marginBottom: 4 }}>
                      <motion.div initial={{ width: 0 }} animate={{ width: `${ph.progress * 100}%` }} transition={{ duration: 0.8, delay: i * 0.07 + 0.2, ease: "easeOut" }} style={{ position: "absolute", left: 0, top: 0, height: 4, borderRadius: 7, background: "#2bff00", boxShadow: "0 0 6px #2bff00" }} />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 6, color: "#fff" }}>LEFT</span>
                      <span style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 6, color: "#fff" }}>{ph.left.toLocaleString("de-DE", { minimumFractionDigits: 3 })}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Purchase row */}
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.38 }} style={{ background: "#07182f", border: "1px solid rgba(43,255,0,0.37)", borderRadius: 11, padding: "14px 20px", display: "flex", alignItems: "center", gap: 32, flexWrap: "wrap" }}>
                <div>
                  <div style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 8, color: "#fff", marginBottom: 6 }}>QUANTITY</div>
                  <div style={{ display: "flex", alignItems: "center", background: "#07182f", border: "1px solid rgba(43,255,0,0.37)", borderRadius: 11, overflow: "hidden" }}>
                    <motion.button whileHover={{ background: "rgba(43,255,0,0.08)" }} whileTap={{ scale: 0.9 }} onClick={() => setQty(q => Math.max(1, q - 1))} style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 24, color: "#fff", background: "rgba(43,255,0,0)", border: "none", padding: "0 14px", cursor: "pointer", lineHeight: "38px" }}>−</motion.button>
                    <span style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 24, fontWeight: 700, color: "#00d4ff", minWidth: 32, textAlign: "center" }}>{qty}</span>
                    <motion.button whileHover={{ background: "rgba(43,255,0,0.08)" }} whileTap={{ scale: 0.9 }} onClick={() => setQty(q => q + 1)} style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 24, color: "#fff", background: "rgba(43,255,0,0)", border: "none", padding: "0 14px", cursor: "pointer", lineHeight: "38px" }}>+</motion.button>
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 8, color: "#fff", marginBottom: 6 }}>TOTAL</div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                    <motion.span key={qty * phase.price} initial={{ scale: 1.2, color: "#2bff00" }} animate={{ scale: 1, color: "#00d4ff" }} transition={{ duration: 0.3 }} style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 32, fontWeight: 700, display: "inline-block" }}>{qty * phase.price}</motion.span>
                    <span style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 8, color: "#fff" }}>USDC</span>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.04, boxShadow: "0 0 28px rgba(43,255,0,0.45)" }}
                  whileTap={{ scale: 0.96 }}
                  style={{ marginLeft: "auto", background: "#57b865", border: "1px solid rgba(43,255,0,0.48)", borderRadius: 11, padding: "14px 28px", fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 16, fontWeight: 500, color: "#fff", cursor: "pointer", letterSpacing: "0.05em", boxShadow: "0 0 16px rgba(43,255,0,0.2)", minWidth: 0 }}
                >
                  PROCEED TO PAYMENT
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex flex-col gap-3 p-4 shrink-0 w-full lg:w-[200px] border-t border-l-0 lg:border-t-0 lg:border-l" style={{ borderColor: "rgba(245,158,11,0.13)", background: "rgba(3,11,24,0.6)" }}>
          <div style={{ color: "#e2f4ff", fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 12, letterSpacing: "0.05em" }}>Belohnungen</div>
          {[
            { name: "Traveler",  req: 10, nights: "2 Freinächte",    pct: 100, color: "#5baac8",  unlocked: true },
            { name: "Adventure", req: 20, nights: "5 Freinächte",    pct: 100, color: "#10b981",  unlocked: true },
            { name: "Voyager",   req: 30, nights: "7 Freinächte",    pct: 77,  color: "#00d4ff",  unlocked: false },
            { name: "Lifestyle", req: 50, nights: "10 Nächte/Jahr",  pct: 46,  color: "#fbbf24",  unlocked: false },
            { name: "Elite",     req: 70, nights: "10 Nächte für 2", pct: 33,  color: "#f59e0b",  unlocked: false },
          ].map(tier => (
            <div key={tier.name} className="rounded-lg px-3 py-2" style={{ background: tier.unlocked ? "rgba(0,20,45,0.8)" : "rgba(0,10,25,0.5)", border: `1px solid ${tier.unlocked ? tier.color + "28" : "rgba(245,158,11,0.09)"}` }}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1">
                  {tier.unlocked && <span style={{ color: tier.color, fontSize: 10, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>✓</span>}
                  <span style={{ color: tier.unlocked ? tier.color : "#5baac8", fontSize: 10, fontFamily: "var(--font-display,'Orbitron',sans-serif)" }}>{tier.name}</span>
                </div>
                <span style={{ color: tier.color, fontSize: 9, fontFamily: "var(--font-mono,'Menlo',monospace)" }}>{tier.pct}%</span>
              </div>
              <div style={{ color: "rgba(91,170,200,0.6)", fontSize: 8, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>{tier.req} NFTs · {tier.nights}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
