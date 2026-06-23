import { useState, useId } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { InstagramCorner } from "./InstagramCorner";

export interface BuildingConfig {
  id: string;
  name: string;
  subtitle: string;
  color: string;
  icon: string;
  description: string;
  stats: { label: string; value: string; change: string; color: string }[];
  nftListings: { id: string; price: string; roiEur: string; roiPct: string; yield: string; available: string }[];
  nftPhases: { phase: number; price: string; minNFT: string; mintDate: string; color: string }[];
  proposals: { id: number; title: string; yes: number; no: number; status: string }[];
  chartData: { m: string; v: number }[];
}

const LEVEL_THRESHOLDS = [
  { name: "Traveler",  required: 10, nights: "2 Freinächte",    discount: "5%",   color: "#5baac8" },
  { name: "Adventure", required: 20, nights: "5 Freinächte",    discount: "10%",  color: "#10b981" },
  { name: "Voyager",   required: 30, nights: "7 Freinächte",    discount: "15%",  color: "#00d4ff" },
  { name: "Lifestyle", required: 50, nights: "10 Nächte/Jahr",  discount: "+10%", color: "#fbbf24" },
  { name: "Elite",     required: 70, nights: "10 Nächte für 2", discount: "+10%", color: "#f59e0b" },
];

const USER_NFTS = 23;
const TABS = ["Dashboard", "Marktplatz", "Governance", "Belohnungen"];

interface Props {
  config: BuildingConfig;
  onBack: () => void;
}

export function BuildingPage({ config, onBack }: Props) {
  const uid = useId().replace(/:/g, "");
  const [activeTab, setActiveTab] = useState("Marktplatz");
  const [hoveredPhase, setHoveredPhase] = useState<number | null>(null);
  const [votedOn, setVotedOn] = useState<number[]>([]);

  const nextLevel = LEVEL_THRESHOLDS.find((l) => USER_NFTS < l.required) || LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1];
  const progress = Math.min((USER_NFTS / nextLevel.required) * 100, 100);
  const userLevel = LEVEL_THRESHOLDS.filter((l) => USER_NFTS >= l.required).pop() || LEVEL_THRESHOLDS[0];

  const c = config.color;

  return (
    <div className="relative min-h-screen overflow-hidden" style={{ background: "#010608" }}>
      <div className="fixed inset-0" style={{ background: `radial-gradient(ellipse at 20% 50%, ${c}18 0%, rgba(3,11,24,0.9) 60%, #010608 100%)`, zIndex: 0 }} />
      <div className="fixed inset-0" style={{ backgroundImage: `linear-gradient(${c}08 1px, transparent 1px), linear-gradient(90deg, ${c}08 1px, transparent 1px)`, backgroundSize: "40px 40px", zIndex: 1 }} />

      <div className="relative" style={{ zIndex: 10 }}>
        {/* TOP NAV */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2" style={{ borderBottom: `1px solid ${c}25`, background: "rgba(3,11,24,0.95)" }}>
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <button onClick={onBack} className="flex items-center gap-1 transition-colors" style={{ fontSize: 11, fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)", color: c }}>
              ← Zurück
            </button>
            <div style={{ width: 22, height: 22, background: `radial-gradient(circle, ${c}, ${c}99)`, borderRadius: "50%", boxShadow: `0 0 10px ${c}80`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, flexShrink: 0 }}>
              {config.icon}
            </div>
            <div className="min-w-0">
              <span style={{ fontFamily: "var(--font-display, 'Orbitron', sans-serif)", fontWeight: 800, fontSize: 14, color: "#fff", letterSpacing: "0.1em", display: "block", overflow: "hidden", textOverflow: "ellipsis" }}>{config.name}</span>
              <span style={{ color: c, fontSize: 10, fontFamily: "var(--font-body, 'Rajdhani', sans-serif)", marginLeft: 0, display: "block", overflow: "hidden", textOverflow: "ellipsis" }}>{config.subtitle}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 justify-end">
            <div className="hidden sm:flex items-center gap-1 text-xs">
              <span style={{ color: "#5baac8", fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>NFT-Kapital:</span>
              <span style={{ color: c, fontFamily: "var(--font-display, 'Orbitron', sans-serif)", fontWeight: 700 }}>$2.458.300</span>
            </div>
            <div className="flex items-center gap-1 text-sm">
              <span>🎖️</span>
              <span>🔔</span>
              <span>⚙️</span>
            </div>
            <motion.button whileHover={{ scale: 1.05 }} className="px-2 sm:px-4 py-1 rounded text-xs" style={{ background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.4)", color: "#ef4444", fontSize: 10, fontFamily: "var(--font-display, 'Orbitron', sans-serif)" }}>
              Wallet trennen
            </motion.button>
          </div>
        </div>

        {/* MAIN LAYOUT */}
        <div className="flex flex-col md:flex-row" style={{ minHeight: "calc(100vh - 48px)" }}>
          {/* LEFT PANEL */}
          <div className="hidden md:flex md:flex-col gap-3 p-4" style={{ width: 200, borderRight: `1px solid ${c}20`, background: "rgba(3,11,24,0.6)", flexShrink: 0 }}>
            <div className="rounded-xl p-4" style={{ background: "rgba(0,20,45,0.7)", border: `1px solid ${c}35` }}>
              <motion.div className="flex items-center gap-2 mb-3" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, ease: "easeOut" }}>
                <motion.div
                  className="flex items-center justify-center rounded-full text-base"
                  animate={{ y: [0, -3, 0], boxShadow: [`0 0 0px ${c}00`, `0 0 10px ${c}60`, `0 0 0px ${c}00`] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  style={{ width: 36, height: 36, background: "linear-gradient(135deg, #0d9488, #0891b2)", border: `2px solid ${c}80` }}
                >👤</motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.4 }}>
                  <div style={{ color: "#e2f4ff", fontSize: 11, fontFamily: "var(--font-display, 'Orbitron', sans-serif)" }}>@User123</div>
                  <div className="flex items-center gap-1">
                    <span style={{ fontSize: 8 }}>🌐</span>
                    <span style={{ color: "#5baac8", fontSize: 9, fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>{USER_NFTS} NFT</span>
                  </div>
                </motion.div>
              </motion.div>

              <div className="flex flex-col items-center my-2">
                <div className="relative" style={{ width: 100, height: 100 }}>
                  <svg width="100" height="100" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke={`${c}20`} strokeWidth="8" />
                    <motion.circle cx="50" cy="50" r="40" fill="none" stroke={c} strokeWidth="8" strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 40}`} strokeDashoffset={`${2 * Math.PI * 40 * (1 - progress / 100)}`} transform="rotate(-90 50 50)" initial={{ strokeDashoffset: 2 * Math.PI * 40 }} animate={{ strokeDashoffset: 2 * Math.PI * 40 * (1 - progress / 100) }} transition={{ duration: 1.5, ease: "easeOut" }} style={{ filter: `drop-shadow(0 0 6px ${c}cc)` }} />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div style={{ fontFamily: "var(--font-display, 'Orbitron', sans-serif)", fontSize: 11, color: c, fontWeight: 700, textShadow: `0 0 10px ${c}cc` }}>{userLevel.name}</div>
                    <div style={{ color: c, fontSize: 16, fontWeight: 700 }}>{USER_NFTS}</div>
                    <div style={{ color: "#5baac8", fontSize: 8 }}>/{nextLevel.required}</div>
                  </div>
                </div>
                <div style={{ color: "#5baac8", fontSize: 10, marginTop: 4, fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>Sie besitzen {USER_NFTS} NFTs</div>
                <div style={{ color: "rgba(91,170,200,0.6)", fontSize: 9, fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>Nächstes: {nextLevel.name} ({nextLevel.required})</div>
              </div>

              <motion.button whileHover={{ scale: 1.03 }} className="w-full py-2 rounded flex items-center justify-center gap-1" style={{ background: `${c}18`, border: `1px solid ${c}50`, color: c, fontSize: 11, fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)", boxShadow: `0 0 10px ${c}25` }}>
                {">"} Freigeschaltet
              </motion.button>
            </div>

            <div className="rounded-xl p-3 flex items-center justify-center" style={{ background: "rgba(0,20,45,0.7)", border: `1px solid ${c}25`, height: 90 }}>
              <motion.div animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} style={{ fontSize: 48, filter: `drop-shadow(0 0 16px ${c}80)` }}>
                {config.icon}
              </motion.div>
            </div>

            <motion.button whileHover={{ scale: 1.03, boxShadow: `0 0 20px ${c}50` }} className="py-2 rounded flex items-center justify-center gap-1" style={{ background: `${c}14`, border: `1px solid ${c}40`, color: c, fontSize: 11, fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)" }}>
              {">"} Investieren _
            </motion.button>
          </div>

          {/* CENTER PANEL */}
          <div className="flex-1 flex flex-col overflow-hidden w-full md:min-w-0">
            <div className="flex gap-1 px-4 pt-3" style={{ borderBottom: `1px solid ${c}20` }}>
              {TABS.map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)} className="px-5 py-2 rounded-t-lg transition-all" style={{ background: activeTab === tab ? `${c}20` : "transparent", border: activeTab === tab ? `1px solid ${c}50` : "1px solid transparent", borderBottom: activeTab === tab ? `1px solid ${c}20` : "1px solid transparent", color: activeTab === tab ? c : "#5baac8", fontSize: 11, fontFamily: "var(--font-display, 'Orbitron', sans-serif)", letterSpacing: "0.05em", boxShadow: activeTab === tab ? `0 0 15px ${c}20` : "none" }}>
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-auto p-4">
              <AnimatePresence mode="wait">

                {activeTab === "Marktplatz" && (
                  <motion.div key="marketplace" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex gap-4">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <div style={{ color: "#e2f4ff", fontFamily: "var(--font-display, 'Orbitron', sans-serif)", fontSize: 14, fontWeight: 600 }}>{config.name}</div>
                          <div style={{ color: "#5baac8", fontSize: 10, fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>Bodenpreis 🏷</div>
                        </div>
                        <select className="px-3 py-1 rounded" style={{ background: "rgba(0,20,45,0.8)", border: `1px solid ${c}50`, color: c, fontSize: 10, outline: "none" }}>
                          <option>Phase 2</option><option>Phase 1</option><option>Phase 3</option>
                        </select>
                      </div>

                      <div className="relative rounded-xl mb-4 flex items-center justify-center overflow-hidden" style={{ height: 140, background: `radial-gradient(ellipse at center, ${c}18, rgba(3,11,24,0.9))`, border: `1px solid ${c}35` }}>
                        <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} style={{ fontSize: 50, filter: `drop-shadow(0 0 20px ${c}80)` }}>{config.icon}</motion.div>
                        <div className="absolute bottom-3 left-1/2 -translate-x-1/2" style={{ width: 120, height: 8, borderRadius: "50%", background: `${c}35`, boxShadow: `0 0 20px ${c}60` }} />
                      </div>

                      <div className="inline-block px-3 py-1 rounded mb-3" style={{ background: `${c}18`, border: `1px solid ${c}50`, color: c, fontSize: 12, fontFamily: "var(--font-display, 'Orbitron', sans-serif)" }}>Phase 2</div>

                      <div className="flex items-center gap-2 mb-3">
                        <select className="px-2 py-1 rounded" style={{ background: "rgba(0,20,45,0.8)", border: `1px solid ${c}35`, color: "#5baac8", fontSize: 10, outline: "none" }}><option>Filter</option></select>
                        <select className="px-2 py-1 rounded" style={{ background: "rgba(0,20,45,0.8)", border: `1px solid ${c}35`, color: "#5baac8", fontSize: 10, outline: "none" }}><option>Investition p.a.</option></select>
                      </div>

                      <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${c}25` }}>
                        <div className="grid" style={{ gridTemplateColumns: "auto 1fr 1fr 1fr 1fr 1fr", background: "rgba(0,20,50,0.7)", padding: "8px 12px", borderBottom: `1px solid ${c}18` }}>
                          {["NFTs", "Invest. p.a.", "Preis", "ROI p.a.", "ROI %", "Rendite"].map((h) => (
                            <div key={h} style={{ color: "#5baac8", fontSize: 9, fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)" }}>{h}</div>
                          ))}
                        </div>
                        {config.nftListings.map((nft, i) => (
                          <motion.div key={nft.id} className="grid items-center px-3 py-3" style={{ gridTemplateColumns: "auto 1fr 1fr 1fr 1fr 1fr", background: i % 2 === 0 ? "rgba(0,15,40,0.5)" : "rgba(0,10,30,0.3)", borderBottom: `1px solid ${c}10` }} whileHover={{ background: `${c}08` }}>
                            <div>
                              <div style={{ color: c, fontSize: 10, fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)" }}>{nft.id}</div>
                              <div style={{ fontSize: 8, color: "rgba(91,170,200,0.5)", fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>premium NFT</div>
                            </div>
                            <div style={{ color: "#fbbf24", fontFamily: "var(--font-display, 'Orbitron', sans-serif)", fontSize: 13, fontWeight: 700 }}>{nft.price}</div>
                            <div style={{ color: "#e2f4ff", fontSize: 10, fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>{nft.roiEur}</div>
                            <div style={{ color: "#10b981", fontSize: 10, fontWeight: 600, fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>{nft.roiPct}</div>
                            <div style={{ color: "#e2f4ff", fontSize: 10, fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>{nft.yield}</div>
                            <motion.button whileHover={{ scale: 1.05, boxShadow: `0 0 15px ${c}80` }} className="px-3 py-1 rounded" style={{ background: `${c}25`, border: `1px solid ${c}60`, color: c, fontSize: 9 }}>{nft.available}</motion.button>
                          </motion.div>
                        ))}
                      </div>

                      <div className="mt-5">
                        <div style={{ color: "#e2f4ff", fontSize: 13, fontFamily: "var(--font-display, 'Orbitron', sans-serif)", marginBottom: 12, textAlign: "center" }}>NFT-Phasen</div>
                        <div className="flex justify-around">
                          {config.nftPhases.map((ph, i) => (
                            <div key={i} className="flex flex-col items-center gap-2 cursor-pointer" onMouseEnter={() => setHoveredPhase(i)} onMouseLeave={() => setHoveredPhase(null)}>
                              <motion.div animate={hoveredPhase === i ? { scale: 1.25 } : { scale: [1, 1.04, 1] }} transition={hoveredPhase === i ? { duration: 0.2 } : { duration: 2 + i * 0.3, repeat: Infinity, delay: i * 0.4 }} style={{ width: 60, height: 60, borderRadius: "50%", background: `radial-gradient(circle at 35% 35%, ${ph.color}40, rgba(3,11,24,0.9))`, border: `1.5px solid ${ph.color}`, boxShadow: hoveredPhase === i ? `0 0 30px ${ph.color}, 0 0 60px ${ph.color}50` : `0 0 12px ${ph.color}60`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative" }}>
                                <div style={{ color: ph.color, fontFamily: "var(--font-display, 'Orbitron', sans-serif)", fontSize: 11, fontWeight: 700, textShadow: `0 0 10px ${ph.color}` }}>{ph.price}</div>
                              </motion.div>
                              <div style={{ color: "#5baac8", fontSize: 9, textAlign: "center", fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>{ph.minNFT}</div>
                              <div style={{ color: "rgba(91,170,200,0.5)", fontSize: 8, textAlign: "center", fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>{ph.mintDate}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "Governance" && (
                  <motion.div key="governance" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
                    <h2 style={{ fontFamily: "var(--font-display, 'Orbitron', sans-serif)", fontSize: 14, color: "#e2f4ff" }}>Community Governance</h2>
                    {config.proposals.map((p) => (
                      <div key={p.id} className="rounded-xl p-4" style={{ background: "rgba(0,20,45,0.7)", border: `1px solid ${c}35` }}>
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <div style={{ color: "#e2f4ff", fontSize: 12, fontFamily: "var(--font-display, 'Orbitron', sans-serif)" }}>{p.title}</div>
                            <div className="inline-block mt-1 px-2 py-0.5 rounded" style={{ background: p.status === "Angenommen" ? "rgba(16,185,129,0.1)" : `${c}18`, border: `1px solid ${p.status === "Angenommen" ? "#10b981" : c}40`, color: p.status === "Angenommen" ? "#10b981" : c, fontSize: 9, fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>
                              {p.status}
                            </div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          {[{ label: "JA", pct: p.yes, color: "#10b981" }, { label: "NEIN", pct: p.no, color: "#ef4444" }].map((vote) => (
                            <div key={vote.label} className="flex items-center gap-3">
                              <span style={{ color: vote.color, fontSize: 10, width: 32, fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>{vote.label}</span>
                              <div className="flex-1 rounded-full overflow-hidden" style={{ height: 6, background: "rgba(0,212,255,0.08)" }}>
                                <motion.div initial={{ width: 0 }} animate={{ width: `${vote.pct}%` }} transition={{ duration: 1, delay: 0.3 }} style={{ height: "100%", background: `linear-gradient(90deg, ${vote.color}80, ${vote.color})`, borderRadius: 3, boxShadow: `0 0 6px ${vote.color}60` }} />
                              </div>
                              <span style={{ color: vote.color, fontSize: 10, width: 28, fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>{vote.pct}%</span>
                            </div>
                          ))}
                        </div>
                        {p.status === "Aktiv" && !votedOn.includes(p.id) && (
                          <div className="flex gap-2 mt-3">
                            {["JA stimmen", "NEIN stimmen"].map((label) => (
                              <motion.button key={label} whileHover={{ scale: 1.05 }} onClick={() => setVotedOn((v) => [...v, p.id])} className="px-4 py-1.5 rounded" style={{ background: label === "JA stimmen" ? "rgba(16,185,129,0.15)" : "rgba(239,68,68,0.12)", border: `1px solid ${label === "JA stimmen" ? "#10b981" : "#ef4444"}50`, color: label === "JA stimmen" ? "#10b981" : "#ef4444", fontSize: 10, fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>
                                {label}
                              </motion.button>
                            ))}
                          </div>
                        )}
                        {votedOn.includes(p.id) && <div style={{ color: "#10b981", fontSize: 10, marginTop: 8, fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>✓ Stimme abgegeben</div>}
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === "Belohnungen" && (
                  <motion.div key="rewards" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-3">
                    <h2 style={{ fontFamily: "var(--font-display, 'Orbitron', sans-serif)", fontSize: 14, color: "#e2f4ff" }}>Belohnungsstufen</h2>
                    {LEVEL_THRESHOLDS.map((tier, i) => {
                      const unlocked = USER_NFTS >= tier.required;
                      return (
                        <motion.div key={tier.name} className="rounded-xl p-4" style={{ background: unlocked ? "rgba(0,20,45,0.8)" : "rgba(0,10,25,0.6)", border: `1px solid ${unlocked ? tier.color + "50" : c + "18"}`, boxShadow: unlocked ? `0 0 15px ${tier.color}15` : "none" }} whileHover={unlocked ? { scale: 1.01 } : {}}>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              {unlocked && <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }} transition={{ duration: 2, repeat: Infinity }} style={{ color: tier.color, fontSize: 16 }}>✓</motion.div>}
                              <div>
                                <div style={{ color: unlocked ? tier.color : "#5baac8", fontFamily: "var(--font-display, 'Orbitron', sans-serif)", fontSize: 12, fontWeight: 600 }}>{tier.name}</div>
                                <div style={{ color: "rgba(91,170,200,0.6)", fontSize: 9, fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>{tier.required} NFTs erforderlich</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div style={{ color: "#10b981", fontSize: 11, fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>{tier.nights}</div>
                              <div style={{ color: "#fbbf24", fontSize: 10, fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>Rabatt: {tier.discount}</div>
                            </div>
                          </div>
                          <div className="mt-3">
                            <div className="rounded-full overflow-hidden" style={{ height: 4, background: "rgba(0,212,255,0.08)" }}>
                              <motion.div initial={{ width: 0 }} animate={{ width: unlocked ? "100%" : `${Math.min((USER_NFTS / tier.required) * 100, 100)}%` }} transition={{ duration: 1.2, delay: i * 0.1 }} style={{ height: "100%", background: `linear-gradient(90deg, ${tier.color}60, ${tier.color})`, borderRadius: 2, boxShadow: unlocked ? `0 0 8px ${tier.color}80` : "none" }} />
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                )}

                {activeTab === "Dashboard" && (
                  <motion.div key="dashboard" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                      {config.stats.map((s) => (
                        <div key={s.label} className="rounded-xl p-4" style={{ background: "rgba(0,20,45,0.7)", border: `1px solid ${s.color}25` }}>
                          <div style={{ color: "#5baac8", fontSize: 10, fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>{s.label}</div>
                          <div style={{ color: s.color, fontFamily: "var(--font-display, 'Orbitron', sans-serif)", fontSize: 18, fontWeight: 700, marginTop: 4, textShadow: `0 0 12px ${s.color}60` }}>{s.value}</div>
                          <div style={{ color: "#10b981", fontSize: 10, marginTop: 2, fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>{s.change} diesen Monat</div>
                        </div>
                      ))}
                    </div>
                    <div className="rounded-xl p-4" style={{ background: "rgba(0,20,45,0.7)", border: `1px solid ${c}25` }}>
                      <div style={{ color: "#5baac8", fontSize: 11, marginBottom: 8, fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)" }}>Portfolio-Performance</div>
                      <ResponsiveContainer width="100%" height={160}>
                        <AreaChart data={config.chartData}>
                          <defs>
                            <linearGradient id={`grad-${uid}`} x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor={c} stopOpacity={0.3} />
                              <stop offset="95%" stopColor={c} stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <XAxis dataKey="m" tick={{ fill: "#5baac8", fontSize: 9 }} axisLine={false} />
                          <YAxis hide />
                          <Tooltip contentStyle={{ background: "#040f1f", border: `1px solid ${c}30`, fontSize: 10 }} />
                          <Area type="monotone" dataKey="v" stroke={c} fill={`url(#grad-${uid})`} strokeWidth={2} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="rounded-xl p-4" style={{ background: "rgba(0,20,45,0.7)", border: `1px solid ${c}25` }}>
                      <div style={{ color: "#5baac8", fontSize: 11, marginBottom: 8, fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)" }}>Über {config.name}</div>
                      <p style={{ color: "rgba(91,170,200,0.8)", fontSize: 11, lineHeight: "1.6", fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>{config.description}</p>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="flex flex-col gap-3 p-4" style={{ width: 200, borderLeft: `1px solid ${c}20`, background: "rgba(3,11,24,0.6)", flexShrink: 0 }}>
            <div style={{ color: "#e2f4ff", fontFamily: "var(--font-display, 'Orbitron', sans-serif)", fontSize: 12, letterSpacing: "0.05em" }}>Belohnungen</div>
            {LEVEL_THRESHOLDS.map((tier) => {
              const unlocked = USER_NFTS >= tier.required;
              const pct = Math.min(Math.round((USER_NFTS / tier.required) * 100), 100);
              return (
                <motion.div key={tier.name} className="rounded-lg px-3 py-2" style={{ background: unlocked ? "rgba(0,20,45,0.8)" : "rgba(0,10,25,0.5)", border: `1px solid ${unlocked ? tier.color + "40" : c + "18"}` }} whileHover={{ borderColor: tier.color + "60" }}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1">
                      {unlocked && <span style={{ color: tier.color, fontSize: 10 }}>✓</span>}
                      <span style={{ color: unlocked ? tier.color : "#5baac8", fontSize: 10, fontFamily: "var(--font-display, 'Orbitron', sans-serif)" }}>{tier.name}</span>
                    </div>
                    <span style={{ color: tier.color, fontSize: 9, fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)" }}>{pct}%</span>
                  </div>
                  <div style={{ color: "rgba(91,170,200,0.6)", fontSize: 8, fontFamily: "var(--font-body, 'Rajdhani', sans-serif)" }}>{tier.required} NFTs · {tier.nights}</div>
                </motion.div>
              );
            })}

            <InstagramCorner accentColor={c} />
          </div>
        </div>
      </div>
    </div>
  );
}
