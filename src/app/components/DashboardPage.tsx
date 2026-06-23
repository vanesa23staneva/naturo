import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar } from "recharts";
import { InstagramCorner } from "./InstagramCorner";

interface Props {
  buildingId: string;
  onBack: () => void;
}

const LEVEL_THRESHOLDS = [
  { name: "Traveler", required: 10, nights: "2 Nights Free", discount: "5%", color: "#5baac8" },
  { name: "Adventure", required: 20, nights: "5 Nights Free", discount: "10%", color: "#10b981" },
  { name: "Voyager", required: 30, nights: "7 Nights Free", discount: "15%", color: "#00d4ff" },
  { name: "Lifestyle", required: 50, nights: "10 Nights/Year", discount: "+10%", color: "#fbbf24" },
  { name: "Elite", required: 70, nights: "10 Nights for 2", discount: "+10%", color: "#f59e0b" },
];

const NFT_PHASES = [
  { phase: 1, price: "$200", minNFT: "Min. #806", mintDate: "$348 USD", color: "#00d4ff" },
  { phase: 2, price: "$250", minNFT: "Min. 100%", mintDate: "$-48 USD", color: "#10b981" },
  { phase: 3, price: "$350", minNFT: "Min. 236%", mintDate: "$-440 €", color: "#fbbf24" },
  { phase: 4, price: "$350", minNFT: "Min. 230%", mintDate: "$-250 €", color: "#8b5cf6" },
  { phase: 5, price: "$400", minNFT: "Min. 150%", mintDate: "$-400 ere", color: "#f43f5e" },
];

const NFT_LISTINGS = [
  { id: "#9321", price: "$370", roiEur: "44.40 €", roiPct: "+18%", yield: "590", available: "23/30" },
  { id: "#9231", price: "$370", roiEur: "44.40 €", roiPct: "+18%", yield: "—", available: "23/30" },
  { id: "#9456", price: "$370", roiEur: "44.40 €", roiPct: "+13%", yield: "11%", available: "30/30" },
];

const GOVERNANCE_PROPOSALS = [
  { id: 1, title: "Expand to Bali, Indonesia", yes: 67, no: 33, status: "Active" },
  { id: 2, title: "Launch Naturo Token ($NTR)", yes: 81, no: 19, status: "Passed" },
  { id: 3, title: "New Eco-Resort Partnership", yes: 54, no: 46, status: "Active" },
];

const TABS = ["Dashboard", "Marketplace", "Governance", "Rewards"];

const USER_NFTS = 23;
const NEXT_LEVEL_NFTS = 30;

export function DashboardPage({ buildingId, onBack }: Props) {
  const [activeTab, setActiveTab] = useState("Marketplace");
  const [hoveredPhase, setHoveredPhase] = useState<number | null>(null);
  const [votedOn, setVotedOn] = useState<number[]>([]);

  const userLevel = LEVEL_THRESHOLDS.find(
    (l) => USER_NFTS >= l.required
  ) || LEVEL_THRESHOLDS[0];
  const nextLevel = LEVEL_THRESHOLDS.find((l) => USER_NFTS < l.required) || LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1];
  const progress = Math.min((USER_NFTS / nextLevel.required) * 100, 100);

  return (
    <div className="relative min-h-screen overflow-hidden" style={{ background: "#030b18" }}>
      {/* Background */}
      <div
        className="fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, rgba(0,30,70,0.4) 0%, rgba(3,11,24,0.9) 60%, #030b18 100%)",
          zIndex: 0,
        }}
      />
      <div
        className="fixed inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,212,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.02) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          zIndex: 1,
        }}
      />

      <div className="relative" style={{ zIndex: 10 }}>
        {/* TOP NAV */}
        <div
          className="flex items-center justify-between px-4 py-2"
          style={{ borderBottom: "1px solid rgba(0,212,255,0.15)", background: "rgba(3,11,24,0.95)" }}
        >
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="flex items-center gap-1 text-cyan-400 hover:text-white transition-colors" style={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace" }}>
              ← Back
            </button>
            <div
              style={{
                width: 22,
                height: 22,
                background: "radial-gradient(circle, #fbbf24, #f59e0b)",
                borderRadius: "50%",
                boxShadow: "0 0 10px rgba(251,191,36,0.5)",
              }}
            />
            <span
              style={{
                fontFamily: "Orbitron, sans-serif",
                fontWeight: 800,
                fontSize: 14,
                color: "#fff",
                letterSpacing: "0.1em",
              }}
            >
              NÄTURO <span style={{ color: "#00d4ff" }}>WORLD</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            {[
              { label: "NFT Capital Raised:", value: "$2,458,300" },
              { label: "Wallet Balance:", value: "$4,200" },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-1">
                <span style={{ color: "#5baac8", fontSize: 10 }}>{s.label}</span>
                <span style={{ color: "#00d4ff", fontFamily: "Orbitron, sans-serif", fontSize: 12, fontWeight: 700 }}>
                  {s.value}
                </span>
              </div>
            ))}

            <div className="flex items-center gap-1">
              <span style={{ fontSize: 14 }}>🎖️</span>
              <span style={{ fontSize: 14 }}>🔔</span>
              <span style={{ fontSize: 14 }}>⚙️</span>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="px-4 py-1.5 rounded"
              style={{
                background: "rgba(239,68,68,0.12)",
                border: "1px solid rgba(239,68,68,0.4)",
                color: "#ef4444",
                fontSize: 10,
                fontFamily: "Orbitron, sans-serif",
              }}
            >
              Disconnect Wallet
            </motion.button>
          </div>
        </div>

        {/* MAIN LAYOUT */}
        <div className="flex" style={{ minHeight: "calc(100vh - 48px)" }}>
          {/* LEFT PANEL */}
          <div
            className="flex flex-col gap-3 p-4"
            style={{
              width: 200,
              borderRight: "1px solid rgba(0,212,255,0.12)",
              background: "rgba(3,11,24,0.6)",
              flexShrink: 0,
            }}
          >
            {/* User Profile */}
            <div
              className="rounded-xl p-4"
              style={{
                background: "rgba(0,20,45,0.7)",
                border: "1px solid rgba(0,212,255,0.2)",
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="flex items-center justify-center rounded-full text-base"
                  style={{
                    width: 36,
                    height: 36,
                    background: "linear-gradient(135deg, #0d9488, #0891b2)",
                    border: "2px solid rgba(0,212,255,0.5)",
                  }}
                >
                  👤
                </div>
                <div>
                  <div style={{ color: "#e2f4ff", fontSize: 11, fontFamily: "Orbitron, sans-serif" }}>
                    @User123
                  </div>
                  <div className="flex items-center gap-1">
                    <span style={{ fontSize: 8 }}>🌐</span>
                    <span style={{ color: "#5baac8", fontSize: 9 }}>{USER_NFTS} NFT</span>
                  </div>
                </div>
              </div>

              {/* Circular progress */}
              <div className="flex flex-col items-center my-2">
                <div className="relative" style={{ width: 100, height: 100 }}>
                  <svg width="100" height="100" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(0,212,255,0.1)" strokeWidth="8" />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#00d4ff"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 40}`}
                      strokeDashoffset={`${2 * Math.PI * 40 * (1 - progress / 100)}`}
                      transform="rotate(-90 50 50)"
                      initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
                      animate={{ strokeDashoffset: 2 * Math.PI * 40 * (1 - progress / 100) }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      style={{ filter: "drop-shadow(0 0 6px rgba(0,212,255,0.8))" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div
                      style={{
                        fontFamily: "Orbitron, sans-serif",
                        fontSize: 11,
                        color: "#10b981",
                        fontWeight: 700,
                        textShadow: "0 0 10px rgba(16,185,129,0.8)",
                      }}
                    >
                      {userLevel.name}
                    </div>
                    <div style={{ color: "#00d4ff", fontSize: 16, fontWeight: 700 }}>{USER_NFTS}</div>
                    <div style={{ color: "#5baac8", fontSize: 8 }}>/{nextLevel.required}</div>
                  </div>
                </div>
                <div style={{ color: "#5baac8", fontSize: 10, marginTop: 4 }}>You own {USER_NFTS} NFTs</div>
                <div style={{ color: "rgba(91,170,200,0.6)", fontSize: 9 }}>Next Level: {nextLevel.name} ({nextLevel.required} NFTs)</div>
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                className="w-full py-2 rounded flex items-center justify-center gap-1"
                style={{
                  background: "rgba(0,212,255,0.1)",
                  border: "1px solid rgba(0,212,255,0.3)",
                  color: "#00d4ff",
                  fontSize: 11,
                  fontFamily: "JetBrains Mono, monospace",
                  boxShadow: "0 0 10px rgba(0,212,255,0.15)",
                }}
              >
                {">"} Unlocked
              </motion.button>
            </div>

            {/* Mini globe */}
            <div
              className="rounded-xl p-3 flex items-center justify-center"
              style={{
                background: "rgba(0,20,45,0.7)",
                border: "1px solid rgba(0,212,255,0.15)",
                height: 90,
              }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: "50%",
                  background: "radial-gradient(circle at 35% 35%, rgba(0,150,200,0.6), rgba(0,30,80,0.8))",
                  border: "1px solid rgba(0,212,255,0.4)",
                  boxShadow: "0 0 20px rgba(0,212,255,0.3)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "30%",
                    left: "20%",
                    width: "60%",
                    height: "40%",
                    background: "rgba(0,180,120,0.3)",
                    borderRadius: "40% 60% 50% 70%",
                  }}
                />
              </motion.div>
            </div>

            {/* Invest button */}
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: "0 0 20px rgba(0,212,255,0.3)" }}
              className="py-2 rounded flex items-center justify-center gap-1"
              style={{
                background: "rgba(0,212,255,0.08)",
                border: "1px solid rgba(0,212,255,0.25)",
                color: "#00d4ff",
                fontSize: 11,
                fontFamily: "JetBrains Mono, monospace",
              }}
            >
              {">"} Invest new project _
            </motion.button>
          </div>

          {/* CENTER PANEL */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Tabs */}
            <div
              className="flex gap-1 px-4 pt-3"
              style={{ borderBottom: "1px solid rgba(0,212,255,0.12)" }}
            >
              {TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className="px-5 py-2 rounded-t-lg transition-all"
                  style={{
                    background: activeTab === tab ? "rgba(0,212,255,0.12)" : "transparent",
                    border: activeTab === tab ? "1px solid rgba(0,212,255,0.3)" : "1px solid transparent",
                    borderBottom: activeTab === tab ? "1px solid rgba(0,212,255,0.12)" : "1px solid transparent",
                    color: activeTab === tab ? "#00d4ff" : "#5baac8",
                    fontSize: 11,
                    fontFamily: "Orbitron, sans-serif",
                    letterSpacing: "0.05em",
                    boxShadow: activeTab === tab ? "0 0 15px rgba(0,212,255,0.1)" : "none",
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-auto p-4">
              <AnimatePresence mode="wait">
                {activeTab === "Marketplace" && (
                  <motion.div
                    key="marketplace"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex gap-4"
                  >
                    <div className="flex-1">
                      {/* Header */}
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <div style={{ color: "#e2f4ff", fontFamily: "Orbitron, sans-serif", fontSize: 14, fontWeight: 600 }}>Naturo</div>
                          <div style={{ color: "#5baac8", fontSize: 10 }}>Floor Price 🏷</div>
                        </div>
                        <select
                          className="px-3 py-1 rounded"
                          style={{
                            background: "rgba(0,20,45,0.8)",
                            border: "1px solid rgba(0,212,255,0.3)",
                            color: "#00d4ff",
                            fontSize: 10,
                            outline: "none",
                          }}
                        >
                          <option>Phase 2</option>
                          <option>Phase 1</option>
                          <option>Phase 3</option>
                        </select>
                      </div>

                      {/* Island preview */}
                      <div
                        className="relative rounded-xl mb-4 flex items-center justify-center overflow-hidden"
                        style={{
                          height: 140,
                          background: "radial-gradient(ellipse at center, rgba(0,60,100,0.4), rgba(3,11,24,0.9))",
                          border: "1px solid rgba(0,212,255,0.2)",
                        }}
                      >
                        <motion.div
                          animate={{ y: [0, -6, 0] }}
                          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                          style={{ fontSize: 50, filter: "drop-shadow(0 0 20px rgba(0,212,255,0.5))" }}
                        >
                          🏝️
                        </motion.div>
                        <div
                          className="absolute bottom-3 left-1/2 -translate-x-1/2"
                          style={{
                            width: 120,
                            height: 8,
                            borderRadius: "50%",
                            background: "rgba(0,212,255,0.2)",
                            boxShadow: "0 0 20px rgba(0,212,255,0.4)",
                          }}
                        />
                      </div>

                      {/* Phase 2 badge */}
                      <div
                        className="inline-block px-3 py-1 rounded mb-3"
                        style={{
                          background: "rgba(0,212,255,0.1)",
                          border: "1px solid rgba(0,212,255,0.3)",
                          color: "#00d4ff",
                          fontSize: 12,
                          fontFamily: "Orbitron, sans-serif",
                        }}
                      >
                        Phase 2
                      </div>

                      {/* Filter */}
                      <div className="flex items-center gap-2 mb-3">
                        <select
                          className="px-2 py-1 rounded"
                          style={{
                            background: "rgba(0,20,45,0.8)",
                            border: "1px solid rgba(0,212,255,0.2)",
                            color: "#5baac8",
                            fontSize: 10,
                            outline: "none",
                          }}
                        >
                          <option>Filter</option>
                        </select>
                        <select
                          className="px-2 py-1 rounded"
                          style={{
                            background: "rgba(0,20,45,0.8)",
                            border: "1px solid rgba(0,212,255,0.2)",
                            color: "#5baac8",
                            fontSize: 10,
                            outline: "none",
                          }}
                        >
                          <option>Investment Pa</option>
                        </select>
                      </div>

                      {/* NFT Table */}
                      <div
                        className="rounded-xl overflow-hidden"
                        style={{ border: "1px solid rgba(0,212,255,0.15)" }}
                      >
                        <div
                          className="grid"
                          style={{
                            gridTemplateColumns: "auto 1fr 1fr 1fr 1fr 1fr",
                            background: "rgba(0,20,50,0.7)",
                            padding: "8px 12px",
                            borderBottom: "1px solid rgba(0,212,255,0.1)",
                          }}
                        >
                          {["NFTs", "Investment Pa", "Price", "ROI, pA", "ROI pA", "Yiel. Pa"].map((h) => (
                            <div key={h} style={{ color: "#5baac8", fontSize: 9, fontFamily: "JetBrains Mono, monospace" }}>
                              {h}
                            </div>
                          ))}
                        </div>

                        {NFT_LISTINGS.map((nft, i) => (
                          <motion.div
                            key={nft.id}
                            className="grid items-center px-3 py-3"
                            style={{
                              gridTemplateColumns: "auto 1fr 1fr 1fr 1fr 1fr",
                              background: i % 2 === 0 ? "rgba(0,15,40,0.5)" : "rgba(0,10,30,0.3)",
                              borderBottom: "1px solid rgba(0,212,255,0.06)",
                            }}
                            whileHover={{ background: "rgba(0,212,255,0.04)" }}
                          >
                            <div>
                              <div style={{ color: "#00d4ff", fontSize: 10, fontFamily: "JetBrains Mono, monospace" }}>
                                {nft.id}
                              </div>
                              <div style={{ fontSize: 8, color: "rgba(91,170,200,0.5)" }}>lor desc...</div>
                            </div>
                            <div style={{ color: "#fbbf24", fontFamily: "Orbitron, sans-serif", fontSize: 13, fontWeight: 700 }}>
                              {nft.price}
                            </div>
                            <div style={{ color: "#e2f4ff", fontSize: 10 }}>{nft.roiEur}</div>
                            <div style={{ color: "#10b981", fontSize: 10, fontWeight: 600 }}>{nft.roiPct}</div>
                            <div style={{ color: "#e2f4ff", fontSize: 10 }}>{nft.yield}</div>
                            <motion.button
                              whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(0,212,255,0.5)" }}
                              className="px-3 py-1 rounded"
                              style={{
                                background: "rgba(0,212,255,0.15)",
                                border: "1px solid rgba(0,212,255,0.4)",
                                color: "#00d4ff",
                                fontSize: 9,
                              }}
                            >
                              {nft.available}
                            </motion.button>
                          </motion.div>
                        ))}
                      </div>

                      {/* NFT Phases */}
                      <div className="mt-5">
                        <div
                          style={{
                            color: "#e2f4ff",
                            fontSize: 13,
                            fontFamily: "Orbitron, sans-serif",
                            marginBottom: 12,
                            textAlign: "center",
                          }}
                        >
                          NFT Phases
                        </div>
                        <div className="flex justify-around">
                          {NFT_PHASES.map((ph, i) => (
                            <div
                              key={i}
                              className="flex flex-col items-center gap-2 cursor-pointer"
                              onMouseEnter={() => setHoveredPhase(i)}
                              onMouseLeave={() => setHoveredPhase(null)}
                            >
                              <motion.div
                                animate={
                                  hoveredPhase === i
                                    ? { scale: 1.25 }
                                    : { scale: [1, 1.04, 1] }
                                }
                                transition={
                                  hoveredPhase === i
                                    ? { duration: 0.2 }
                                    : { duration: 2 + i * 0.3, repeat: Infinity, delay: i * 0.4 }
                                }
                                style={{
                                  width: 60,
                                  height: 60,
                                  borderRadius: "50%",
                                  background: `radial-gradient(circle at 35% 35%, ${ph.color}40, rgba(3,11,24,0.9))`,
                                  border: `1.5px solid ${ph.color}`,
                                  boxShadow:
                                    hoveredPhase === i
                                      ? `0 0 30px ${ph.color}, 0 0 60px ${ph.color}50`
                                      : `0 0 12px ${ph.color}60`,
                                  display: "flex",
                                  flexDirection: "column",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  position: "relative",
                                }}
                              >
                                <AnimatePresence>
                                  {hoveredPhase === i && (
                                    <motion.div
                                      initial={{ scale: 0.8, opacity: 0 }}
                                      animate={{ scale: 1.5, opacity: 0 }}
                                      exit={{ opacity: 0 }}
                                      transition={{ duration: 0.8, repeat: Infinity }}
                                      style={{
                                        position: "absolute",
                                        inset: 0,
                                        borderRadius: "50%",
                                        border: `1px solid ${ph.color}`,
                                      }}
                                    />
                                  )}
                                </AnimatePresence>
                                <div
                                  style={{
                                    color: ph.color,
                                    fontFamily: "Orbitron, sans-serif",
                                    fontSize: 11,
                                    fontWeight: 700,
                                    textShadow: `0 0 10px ${ph.color}`,
                                  }}
                                >
                                  {ph.price}
                                </div>
                              </motion.div>
                              <div style={{ color: "#5baac8", fontSize: 9, textAlign: "center" }}>
                                {ph.minNFT}
                              </div>
                              <div style={{ color: "rgba(91,170,200,0.5)", fontSize: 8, textAlign: "center" }}>
                                {ph.mintDate}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "Governance" && (
                  <motion.div
                    key="governance"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4"
                  >
                    <h2 style={{ fontFamily: "Orbitron, sans-serif", fontSize: 14, color: "#e2f4ff" }}>
                      Community Governance
                    </h2>
                    {GOVERNANCE_PROPOSALS.map((p) => (
                      <div
                        key={p.id}
                        className="rounded-xl p-4"
                        style={{
                          background: "rgba(0,20,45,0.7)",
                          border: "1px solid rgba(0,212,255,0.2)",
                        }}
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <div style={{ color: "#e2f4ff", fontSize: 12, fontFamily: "Orbitron, sans-serif" }}>
                              {p.title}
                            </div>
                            <div
                              className="inline-block mt-1 px-2 py-0.5 rounded"
                              style={{
                                background: p.status === "Passed" ? "rgba(16,185,129,0.1)" : "rgba(0,212,255,0.1)",
                                border: `1px solid ${p.status === "Passed" ? "#10b981" : "#00d4ff"}40`,
                                color: p.status === "Passed" ? "#10b981" : "#00d4ff",
                                fontSize: 9,
                              }}
                            >
                              {p.status}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          {[
                            { label: "YES", pct: p.yes, color: "#10b981" },
                            { label: "NO", pct: p.no, color: "#ef4444" },
                          ].map((vote) => (
                            <div key={vote.label} className="flex items-center gap-3">
                              <span style={{ color: vote.color, fontSize: 10, width: 24 }}>{vote.label}</span>
                              <div
                                className="flex-1 rounded-full overflow-hidden"
                                style={{ height: 6, background: "rgba(0,212,255,0.08)" }}
                              >
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${vote.pct}%` }}
                                  transition={{ duration: 1, delay: 0.3 }}
                                  style={{
                                    height: "100%",
                                    background: `linear-gradient(90deg, ${vote.color}80, ${vote.color})`,
                                    borderRadius: 3,
                                    boxShadow: `0 0 6px ${vote.color}60`,
                                  }}
                                />
                              </div>
                              <span style={{ color: vote.color, fontSize: 10, width: 28 }}>{vote.pct}%</span>
                            </div>
                          ))}
                        </div>

                        {p.status === "Active" && !votedOn.includes(p.id) && (
                          <div className="flex gap-2 mt-3">
                            {["Vote YES", "Vote NO"].map((label) => (
                              <motion.button
                                key={label}
                                whileHover={{ scale: 1.05 }}
                                onClick={() => setVotedOn((v) => [...v, p.id])}
                                className="px-4 py-1.5 rounded"
                                style={{
                                  background: label === "Vote YES" ? "rgba(16,185,129,0.15)" : "rgba(239,68,68,0.12)",
                                  border: `1px solid ${label === "Vote YES" ? "#10b981" : "#ef4444"}50`,
                                  color: label === "Vote YES" ? "#10b981" : "#ef4444",
                                  fontSize: 10,
                                }}
                              >
                                {label}
                              </motion.button>
                            ))}
                          </div>
                        )}
                        {votedOn.includes(p.id) && (
                          <div style={{ color: "#10b981", fontSize: 10, marginTop: 8 }}>✓ Vote Cast</div>
                        )}
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === "Rewards" && (
                  <motion.div
                    key="rewards"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-3"
                  >
                    <h2 style={{ fontFamily: "Orbitron, sans-serif", fontSize: 14, color: "#e2f4ff" }}>
                      Reward Tiers
                    </h2>
                    {LEVEL_THRESHOLDS.map((tier, i) => {
                      const unlocked = USER_NFTS >= tier.required;
                      return (
                        <motion.div
                          key={tier.name}
                          className="rounded-xl p-4"
                          style={{
                            background: unlocked ? `rgba(0,20,45,0.8)` : "rgba(0,10,25,0.6)",
                            border: `1px solid ${unlocked ? tier.color + "50" : "rgba(0,212,255,0.1)"}`,
                            boxShadow: unlocked ? `0 0 15px ${tier.color}15` : "none",
                          }}
                          whileHover={unlocked ? { scale: 1.01 } : {}}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              {unlocked && (
                                <motion.div
                                  animate={{ scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }}
                                  transition={{ duration: 2, repeat: Infinity }}
                                  style={{ color: tier.color, fontSize: 16 }}
                                >
                                  ✓
                                </motion.div>
                              )}
                              <div>
                                <div
                                  style={{
                                    color: unlocked ? tier.color : "#5baac8",
                                    fontFamily: "Orbitron, sans-serif",
                                    fontSize: 12,
                                    fontWeight: 600,
                                  }}
                                >
                                  {tier.name}
                                </div>
                                <div style={{ color: "rgba(91,170,200,0.6)", fontSize: 9 }}>
                                  {tier.required} NFTs required
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div style={{ color: "#10b981", fontSize: 11 }}>{tier.nights}</div>
                              <div style={{ color: "#fbbf24", fontSize: 10 }}>Discount: {tier.discount}</div>
                            </div>
                          </div>
                          <div className="mt-3">
                            <div
                              className="rounded-full overflow-hidden"
                              style={{ height: 4, background: "rgba(0,212,255,0.08)" }}
                            >
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: unlocked ? "100%" : `${Math.min((USER_NFTS / tier.required) * 100, 100)}%` }}
                                transition={{ duration: 1.2, delay: i * 0.1 }}
                                style={{
                                  height: "100%",
                                  background: `linear-gradient(90deg, ${tier.color}60, ${tier.color})`,
                                  borderRadius: 2,
                                  boxShadow: unlocked ? `0 0 8px ${tier.color}80` : "none",
                                }}
                              />
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                )}

                {activeTab === "Dashboard" && (
                  <motion.div
                    key="dashboard"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { label: "Total Investment", value: "$8,510", change: "+12.4%", color: "#00d4ff" },
                        { label: "Monthly ROI", value: "€920", change: "+31%", color: "#10b981" },
                        { label: "Portfolio Value", value: "$12,840", change: "+18.2%", color: "#fbbf24" },
                      ].map((s) => (
                        <div
                          key={s.label}
                          className="rounded-xl p-4"
                          style={{
                            background: "rgba(0,20,45,0.7)",
                            border: `1px solid ${s.color}25`,
                          }}
                        >
                          <div style={{ color: "#5baac8", fontSize: 10 }}>{s.label}</div>
                          <div
                            style={{
                              color: s.color,
                              fontFamily: "Orbitron, sans-serif",
                              fontSize: 18,
                              fontWeight: 700,
                              marginTop: 4,
                              textShadow: `0 0 12px ${s.color}60`,
                            }}
                          >
                            {s.value}
                          </div>
                          <div style={{ color: "#10b981", fontSize: 10, marginTop: 2 }}>{s.change} this month</div>
                        </div>
                      ))}
                    </div>

                    <div
                      className="rounded-xl p-4"
                      style={{ background: "rgba(0,20,45,0.7)", border: "1px solid rgba(0,212,255,0.15)" }}
                    >
                      <div style={{ color: "#5baac8", fontSize: 11, marginBottom: 8, fontFamily: "JetBrains Mono, monospace" }}>
                        Portfolio Performance
                      </div>
                      <ResponsiveContainer width="100%" height={160}>
                        <AreaChart data={[
                          { m: "Jan", v: 8000 }, { m: "Feb", v: 8400 }, { m: "Mar", v: 9200 },
                          { m: "Apr", v: 10100 }, { m: "May", v: 11200 }, { m: "Jun", v: 12840 },
                        ]}>
                          <defs>
                            <linearGradient id="portGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <XAxis dataKey="m" tick={{ fill: "#5baac8", fontSize: 9 }} axisLine={false} />
                          <YAxis hide />
                          <Tooltip contentStyle={{ background: "#040f1f", border: "1px solid #00d4ff30", fontSize: 10 }} />
                          <Area type="monotone" dataKey="v" stroke="#00d4ff" fill="url(#portGrad)" strokeWidth={2} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div
            className="flex flex-col gap-3 p-4"
            style={{
              width: 200,
              borderLeft: "1px solid rgba(0,212,255,0.12)",
              background: "rgba(3,11,24,0.6)",
              flexShrink: 0,
            }}
          >
            <div style={{ color: "#e2f4ff", fontFamily: "Orbitron, sans-serif", fontSize: 12, letterSpacing: "0.05em" }}>
              Rewards .
            </div>

            {LEVEL_THRESHOLDS.map((tier) => {
              const unlocked = USER_NFTS >= tier.required;
              const pct = Math.min(Math.round((USER_NFTS / tier.required) * 100), 100);
              return (
                <motion.div
                  key={tier.name}
                  className="rounded-lg px-3 py-2"
                  style={{
                    background: unlocked ? `rgba(0,20,45,0.8)` : "rgba(0,10,25,0.5)",
                    border: `1px solid ${unlocked ? tier.color + "40" : "rgba(0,212,255,0.1)"}`,
                  }}
                  whileHover={{ borderColor: tier.color + "60" }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1">
                      {unlocked && <span style={{ color: tier.color, fontSize: 10 }}>✓</span>}
                      <span style={{ color: unlocked ? tier.color : "#5baac8", fontSize: 10, fontFamily: "Orbitron, sans-serif" }}>
                        {tier.name}
                      </span>
                    </div>
                    <span style={{ color: tier.color, fontSize: 9, fontFamily: "JetBrains Mono, monospace" }}>
                      {pct}%
                    </span>
                  </div>
                  <div style={{ color: "rgba(91,170,200,0.6)", fontSize: 8 }}>
                    {tier.required} NFTs · {tier.nights}
                  </div>
                </motion.div>
              );
            })}

            {/* Social */}
            <InstagramCorner accentColor="#00d4ff" />
          </div>
        </div>
      </div>
    </div>
  );
}
