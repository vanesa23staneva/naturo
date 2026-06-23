import image_Gemini_Generated_Image_7wkllz7wkllz7wkl_2 from '@/imports/Gemini_Generated_Image_7wkllz7wkllz7wkl-2.png'
import image_Gemini_Generated_Image_ujjwsoujjwsoujjw_2 from '@/imports/Gemini_Generated_Image_ujjwsoujjwsoujjw-2.png'
import image_image_2_8_1 from '@/imports/image-2_8-1.png'
import { useState, useEffect, useRef, useId } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

// Figma import assets from MacBookAir35-1
import imgBackground from "../../imports/MacBookAir35-1/d38f0f5751183449d5ac7c7471cb1a6c61f59ea4.png";
import imgIsland from "../../imports/MacBookAir35-1/d3a7d273053b9f22c87370dab48716ac24ec16ce.png";
import imgBuilding1 from "../../imports/MacBookAir35-1/2f9bb59a21cf14b06df8f09c2607ffaf15935683.png";
import imgBuilding2 from "../../imports/MacBookAir35-1/bcdfa8e832e571ba06d5cbc6f12b66680ec22c1a.png";
import imgLogo from "../../imports/MacBookAir35-1/1ca1aaf760b32f795403210442be246f36763197.png";
import imgLogoText from "../../imports/MacBookAir35-1/5651df117c28e406ba60bd712dd4f23f74622e68.png";

interface Props {
  onEnterBuilding: (id: string) => void;
  onConnectWallet: () => void;
  walletConnected: boolean;
  onSelectPhase: () => void;
}

function useCountUp(target: number, duration = 2500) {
  const [value, setValue] = useState(0);
  const startRef = useRef<number | null>(null);
  useEffect(() => {
    startRef.current = null;
    const tick = (ts: number) => {
      if (!startRef.current) startRef.current = ts;
      const p = Math.min((ts - startRef.current) / duration, 1);
      setValue(Math.floor((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, duration]);
  return value;
}

const ROI_DATA = [
  { month: "Jan", roi: 12, earnings: 420 },
  { month: "Feb", roi: 18, earnings: 580 },
  { month: "Mar", roi: 15, earnings: 510 },
  { month: "Apr", roi: 24, earnings: 740 },
  { month: "May", roi: 22, earnings: 690 },
  { month: "Jun", roi: 31, earnings: 920 },
  { month: "Jul", roi: 28, earnings: 860 },
  { month: "Aug", roi: 35, earnings: 1040 },
];

// Each chart is a named top-level component so recharts generates a separate
// internal SVG clip-path ID namespace per instance — two inline AreaCharts in
// the same render pass collide on those auto-generated keys.
function RoiChart() {
  const id = useId().replace(/:/g, "");
  const gradId = `roi-grad-${id}`;
  return (
    <ResponsiveContainer width="100%" height={110}>
      <AreaChart data={ROI_DATA}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="month" tick={{ fill: "#5baac8", fontSize: 9 }} axisLine={false} tickLine={false} />
        <YAxis hide />
        <Tooltip contentStyle={{ background: "#040f1f", border: "1px solid rgba(0,212,255,0.2)", fontSize: 10, borderRadius: 6 }} />
        <Area type="monotone" dataKey="roi" stroke="#00d4ff" fill={`url(#${gradId})`} strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function EarningsChart() {
  const id = useId().replace(/:/g, "");
  const gradId = `earn-grad-${id}`;
  return (
    <ResponsiveContainer width="100%" height={110}>
      <AreaChart data={ROI_DATA}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="month" tick={{ fill: "#5baac8", fontSize: 9 }} axisLine={false} tickLine={false} />
        <YAxis hide />
        <Tooltip contentStyle={{ background: "#040f1f", border: "1px solid rgba(16,185,129,0.2)", fontSize: 10, borderRadius: 6 }} />
        <Area type="monotone" dataKey="earnings" stroke="#10b981" fill={`url(#${gradId})`} strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

const NFT_PHASES = [
  { label: "PHASE 1", price: 5, status: "ACTIVE", left: 2.392, total: 2.400, progress: 0.05 },
  { label: "PHASE 2", price: 5, status: "SOON",   left: 2.400, total: 2.400, progress: 0 },
  { label: "PHASE 3", price: 5, status: "SOON",   left: 2.400, total: 2.400, progress: 0 },
  { label: "PHASE 4", price: 5, status: "SOON",   left: 2.400, total: 2.400, progress: 0 },
  { label: "PHASE 5", price: 5, status: "SOON",   left: 2.400, total: 2.400, progress: 0 },
];

function NFTPurchasePanel() {
  const [qty, setQty] = useState(1);
  const [selected, setSelected] = useState(0);
  const phase = NFT_PHASES[selected];

  return (
    <div style={{ background: "#172235", borderRadius: 25, padding: "20px 18px", display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Phase cards row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))", gap: 10 }}>
        {NFT_PHASES.map((ph, i) => (
          <motion.div
            key={ph.label}
            onClick={() => {
              if (ph.status === "ACTIVE") setSelected(i);
            }}
            initial={{ opacity: 0, y: 16 }}
            animate={{
              opacity: 1,
              y: 0,
              borderColor: ph.status === "ACTIVE"
                ? selected === i ? "rgba(43,255,0,0.8)" : "rgba(43,255,0,0.37)"
                : "rgba(234,159,55,0.45)",
              boxShadow: selected === i
                ? "0 0 18px rgba(43,255,0,0.35), 0 0 4px rgba(43,255,0,0.15) inset"
                : "none",
            }}
            transition={{ duration: 0.35, delay: i * 0.07, ease: "easeOut" }}
            whileHover={
              ph.status === "ACTIVE"
                ? { scale: 1.04, boxShadow: "0 0 22px rgba(43,255,0,0.4)" }
                : { scale: 1.03, boxShadow: "0 0 20px rgba(255,140,0,0.35)", borderColor: "rgba(255,140,0,0.7)" }
            }
            whileTap={
              ph.status === "ACTIVE"
                ? { scale: 0.96 }
                : { scale: 0.95 }
            }
            style={{
              background: "#07182f",
              border: `1px solid ${ph.status === "ACTIVE" ? "rgba(43,255,0,0.37)" : "rgba(234,159,55,0.45)"}`,
              borderRadius: 11,
              padding: "10px 12px 8px",
              cursor: "pointer",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* ACTIVE click ripple — green */}
            {ph.status === "ACTIVE" && selected === i && (
              <motion.div
                key={`ripple-active-${i}`}
                initial={{ scale: 0, opacity: 0.5 }}
                animate={{ scale: 3, opacity: 0 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 11,
                  background: "radial-gradient(circle, rgba(43,255,0,0.25), transparent)",
                  pointerEvents: "none",
                }}
              />
            )}

            {/* SOON click ripple — neon orange */}
            {ph.status === "SOON" && (
              <motion.div
                key={`soon-glow-${i}`}
                animate={{
                  opacity: [0.06, 0.14, 0.06],
                  boxShadow: [
                    "inset 0 0 10px rgba(255,140,0,0.1)",
                    "inset 0 0 22px rgba(255,140,0,0.22)",
                    "inset 0 0 10px rgba(255,140,0,0.1)",
                  ],
                }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 11,
                  pointerEvents: "none",
                  background: "radial-gradient(ellipse at 50% 0%, rgba(255,140,0,0.12), transparent 70%)",
                }}
              />
            )}

            {/* Header row */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 8, color: "#fff", fontWeight: 500 }}>
                {ph.label}
              </span>
              {ph.status === "ACTIVE" ? (
                <motion.span
                  animate={{
                    boxShadow: [
                      "0 0 4px #2bff00, 0 0 10px #2bff0066",
                      "0 0 10px #2bff00, 0 0 22px #2bff0099",
                      "0 0 4px #2bff00, 0 0 10px #2bff0066",
                    ],
                  }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  style={{
                    fontFamily: "var(--font-display,'Orbitron',sans-serif)",
                    fontSize: 9,
                    fontWeight: 500,
                    padding: "2px 7px",
                    borderRadius: 20,
                    background: "#2d5537",
                    border: "1px solid #2bff00",
                    color: "#2bff00",
                    display: "inline-block",
                  }}
                >
                  ACTIVE
                </motion.span>
              ) : (
                <motion.span
                  animate={{
                    boxShadow: [
                      "0 0 4px #ff8c00, 0 0 8px rgba(255,140,0,0.4)",
                      "0 0 10px #ff8c00, 0 0 20px rgba(255,140,0,0.65)",
                      "0 0 4px #ff8c00, 0 0 8px rgba(255,140,0,0.4)",
                    ],
                    color: ["#ea9f37", "#ffb347", "#ea9f37"],
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: i * 0.25 }}
                  style={{
                    fontFamily: "var(--font-display,'Orbitron',sans-serif)",
                    fontSize: 9,
                    fontWeight: 500,
                    padding: "2px 7px",
                    borderRadius: 20,
                    background: "#2b2419",
                    border: "1px solid #ea9f37",
                    display: "inline-block",
                  }}
                >
                  SOON
                </motion.span>
              )}
            </div>

            {/* Price */}
            <motion.div
              animate={selected === i ? { color: "#2bff00" } : { color: "#00d4ff" }}
              transition={{ duration: 0.3 }}
              style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 32, fontWeight: 700, lineHeight: 1 }}
            >
              {ph.price}
            </motion.div>
            <div style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 8, color: "#fff", marginTop: 4, marginBottom: 10 }}>
              USDC/NFT
            </div>

            {/* Progress bar */}
            <div style={{ position: "relative", height: 4, borderRadius: 7, background: "rgba(235,229,229,0.5)", marginBottom: 4 }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${ph.progress * 100}%` }}
                transition={{ duration: 0.8, delay: i * 0.07 + 0.2, ease: "easeOut" }}
                style={{ position: "absolute", left: 0, top: 0, height: 4, borderRadius: 7, background: "#2bff00", boxShadow: "0 0 6px #2bff00" }}
              />
            </div>

            {/* Left / total */}
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 6, color: "#fff" }}>LEFT</span>
              <span style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 6, color: "#fff" }}>{ph.left.toLocaleString("de-DE", { minimumFractionDigits: 3 })}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom row */}
      <div style={{
        background: "#07182f",
        border: "1px solid rgba(43,255,0,0.37)",
        borderRadius: 11,
        padding: "14px 20px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 16,
      }}>
        {/* Quantity */}
        <div style={{ minWidth: 120 }}>
          <div style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 8, color: "#fff", marginBottom: 6 }}>QUANTITY</div>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 0,
            background: "#07182f",
            border: "1px solid rgba(43,255,0,0.37)",
            borderRadius: 11,
            overflow: "hidden",
          }}>
            <button
              onClick={() => setQty(q => Math.max(1, q - 1))}
              style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 24, color: "#fff", background: "transparent", border: "none", padding: "0 14px", cursor: "pointer", lineHeight: "38px" }}
            >−</button>
            <span style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 24, fontWeight: 700, color: "#00d4ff", minWidth: 32, textAlign: "center" }}>{qty}</span>
            <button
              onClick={() => setQty(q => q + 1)}
              style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 24, color: "#fff", background: "transparent", border: "none", padding: "0 14px", cursor: "pointer", lineHeight: "38px" }}
            >+</button>
          </div>
        </div>

        {/* Total */}
        <div>
          <div style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 8, color: "#fff", marginBottom: 6 }}>TOTAL</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
            <span style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 32, fontWeight: 700, color: "#00d4ff" }}>{qty * phase.price}</span>
            <span style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 8, color: "#fff" }}>USDC</span>
          </div>
        </div>

        {/* Proceed button */}
        <motion.button
          whileHover={{ scale: 1.03, boxShadow: "0 0 24px rgba(43,255,0,0.4)" }}
          whileTap={{ scale: 0.97 }}
          style={{
            marginLeft: "auto",
            background: "#57b865",
            border: "1px solid rgba(43,255,0,0.48)",
            borderRadius: 11,
            padding: "14px 28px",
            fontFamily: "var(--font-display,'Orbitron',sans-serif)",
            fontSize: 16,
            fontWeight: 500,
            color: "#fff",
            cursor: "pointer",
            letterSpacing: "0.05em",
          }}
        >
          PROCEED TO PAYMENT
        </motion.button>
      </div>
    </div>
  );
}

// Building markers — positions are % of island image width/height
const BUILDINGS = [
  { id: "ecoresort",  name: "Naturo EcoResort",     subtitle: "Luxuriöse Öko-Villen",       leftPct: 23.7, topPct: 46.2, color: "#10b981", glow: "rgba(16,185,129,0.7)",  icon: "🌿" },
  { id: "lifestyle",  name: "Naturo Lifestyle",      subtitle: "Strandrestaurant",          leftPct: 48.7, topPct: 40.8, color: "#f59e0b", glow: "rgba(245,158,11,0.7)", icon: "🍽️" },
  { id: "lounge",     name: "Naturo Lounge",         subtitle: "Luxuriöse Tropical Lounge", leftPct: 55.2, topPct: 24.5, color: "#8b5cf6", glow: "rgba(139,92,246,0.7)", icon: "🍹" },
  { id: "orutan",     name: "ORUTAN",                subtitle: "Futuristischer Beach Club", leftPct: 32.4, topPct: 32.0, color: "#00d4ff", glow: "rgba(0,212,255,0.7)",  icon: "✨" },
  { id: "cafe",       name: "NATURO CAFÉ",           subtitle: "Premium-Strandcafé",        leftPct: 68.9, topPct: 44.7, color: "#f97316", glow: "rgba(249,115,22,0.7)", icon: "☕" },
];

export function LandingPage({ onEnterBuilding, onConnectWallet, walletConnected, onSelectPhase }: Props) {
  const [showROI, setShowROI] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [clicked, setClicked] = useState<string | null>(null);
  const [notifVisible, setNotifVisible] = useState(true);
  const capital = useCountUp(2458300);

  useEffect(() => {
    const t = setInterval(() => setNotifVisible(v => !v), 5000);
    return () => clearInterval(t);
  }, []);

  const handleClick = (id: string) => {
    setClicked(id);
    setTimeout(() => onEnterBuilding(id), 750);
  };

  return (
    <div
      className="relative overflow-hidden"
      style={{ background: "#010608", minHeight: "100vh", minWidth: 320 }}
    >
      {/* ── BACKGROUND IMAGE ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
        <img
          alt=""
          src={imgBackground}
          className="absolute max-w-none"
          style={{ width: "111.75%", height: "113.45%", left: 0, top: "-6.73%" }}
        />
      </div>

      {/* ── TOP BAR ── */}
      <div
        className="relative mx-auto flex flex-wrap items-center justify-between gap-3 px-4 py-4"
        style={{ zIndex: 20, width: "100%", maxWidth: 1180, minWidth: 0 }}
      >
        <div className="flex flex-wrap items-center gap-3 min-w-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="overflow-hidden rounded-[12px] w-14 h-12 flex-shrink-0">
              <img
                alt="Naturo World logo icon"
                src={image_Gemini_Generated_Image_7wkllz7wkllz7wkl_2}
                className="w-full h-full object-cover"
              />
            </div>
            <img
              alt="Naturo World"
              src={image_image_2_8_1}
              className="h-3 object-contain"
            />
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            style={{
              background: "rgba(0,30,60,0.8)",
              border: "1px solid rgba(0,212,255,0.3)",
              borderRadius: 18,
              padding: "8px 12px",
            }}
          >
            <span style={{ color: "#5baac8", fontSize: 11, fontFamily: "var(--font-mono,'JetBrains Mono',monospace)", whiteSpace: "nowrap" }}>
              NFT-Kapital gesammelt:
            </span>
            <span style={{ color: "#00d4ff", fontSize: 12, fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontWeight: 700, textShadow: "0 0 10px rgba(0,212,255,0.8)" }}>
              ${capital.toLocaleString()}
            </span>
          </div>

          <AnimatePresence>
            {notifVisible && (
              <motion.div
                key="notif"
                initial={{ x: -16, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -16, opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="flex flex-wrap items-center gap-2"
                style={{
                  background: "rgba(0,30,60,0.7)",
                  border: "1px solid rgba(0,212,255,0.2)",
                  borderRadius: 18,
                  padding: "6px 12px",
                }}
              >
                <span style={{ fontSize: 11 }}>🇩🇪</span>
                <span style={{ color: "#5baac8", fontSize: 10, fontFamily: "var(--font-body,'Rajdhani',sans-serif)", whiteSpace: "nowrap" }}>
                  Letzter Kauf: <span style={{ color: "#00d4ff" }}>Deutschland — 3 NFT</span>
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.button
          className="w-full sm:w-auto"
          onClick={onConnectWallet}
          whileHover={{ scale: 1.04, boxShadow: "0 0 25px rgba(0,212,255,0.5)" }}
          whileTap={{ scale: 0.97 }}
          style={{
            backgroundImage: "linear-gradient(166.551deg, rgba(0,212,255,0.15) 0%, rgba(0,150,200,0.08) 100%)",
            border: `1px solid ${walletConnected ? "#10b981" : "#00d4ff"}`,
            borderRadius: 7,
            boxShadow: "0 0 15px rgba(0,212,255,0.3)",
            color: walletConnected ? "#10b981" : "#00d4ff",
            fontFamily: "var(--font-display,'Orbitron',sans-serif)",
            fontWeight: 600,
            fontSize: 11,
            letterSpacing: "0.55px",
            padding: "8px 18.5px",
            lineHeight: "16.5px",
            whiteSpace: "nowrap",
          }}
        >
          {walletConnected ? "✓ Verbunden" : "Wallet verbinden"}
        </motion.button>
      </div>

      {/* ── ISLAND + BUILDINGS ── */}
      <div className="relative flex justify-center" style={{ zIndex: 10, marginTop: -10 }}>
        <motion.div
          className="relative"
          style={{ width: "min(92vw, 782px)", aspectRatio: "782 / 521", flexShrink: 0 }}
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Island image — matches Figma shadow exactly */}
          <img
            alt="Naturo World floating island"
            src={image_Gemini_Generated_Image_ujjwsoujjwsoujjw_2}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />

          {/* Building overlay img 1 — left:469, top:195, w:45, h:44 */}
          <div
            className="absolute overflow-hidden pointer-events-none"
            style={{ left: 469, top: 195, width: 45, height: 44 }}
          >
            
          </div>

          {/* Building overlay img 2 — left:693, top:234, w:45, h:38 */}
          <div
            className="absolute overflow-hidden pointer-events-none"
            style={{ left: 693, top: 234, width: 45, height: 38 }}
          >
            
          </div>

          {/* ── INTERACTIVE BUILDING MARKERS ── */}
          {BUILDINGS.map((b) => (
            <div
              key={b.id}
              className="absolute cursor-pointer select-none"
              style={{
                left: `${b.leftPct}%`,
                top: `${b.topPct}%`,
                transform: "translate(-50%, -50%)",
                zIndex: 15,
              }}
              onMouseEnter={() => setHovered(b.id)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => handleClick(b.id)}
            >
              {/* Static name label (hidden on hover) */}
              {hovered !== b.id && (
                <div
                  className="absolute whitespace-nowrap pointer-events-none"
                  style={{
                    bottom: "calc(100% + 4px)",
                    left: "50%",
                    transform: "translateX(-50%)",
                    fontSize: 9,
                    lineHeight: "13.5px",
                    color: "rgba(200,240,255,0.7)",
                    fontFamily: "var(--font-body,'Rajdhani',sans-serif)",
                    textShadow: `0 0 8px ${b.color}`,
                  }}
                >
                  {b.id === "lounge" ? "NATURO BEACH RADIO" : b.name}
                </div>
              )}

              {/* Icon box */}
              <motion.div
                animate={
                  clicked === b.id
                    ? { scale: [1, 1.4, 0], opacity: [1, 1, 0] }
                    : hovered === b.id
                    ? { scale: 1.18 }
                    : { scale: 1 }
                }
                transition={{ duration: clicked === b.id ? 0.7 : 0.18 }}
                style={{ position: "relative" }}
              >
                {/* Glow ring */}
                <AnimatePresence>
                  {hovered === b.id && (
                    <motion.div
                      key="ring"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1.2, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      style={{
                        position: "absolute",
                        inset: -4,
                        borderRadius: "50%",
                        border: `1px solid ${b.color}`,
                        boxShadow: `0 0 30px ${b.glow}, 0 0 60px ${b.glow}`,
                      }}
                    />
                  )}
                </AnimatePresence>

                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 7,
                    backgroundImage: "linear-gradient(135deg, rgba(5,20,40,0.9) 0%, rgba(10,30,60,0.9) 100%)",
                    border: `1.5px solid ${b.color}`,
                    boxShadow: hovered === b.id
                      ? `0 0 20px ${b.glow}, 0 0 40px ${b.glow}`
                      : `0 0 8px ${b.glow}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 18,
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {b.icon}
                  <motion.div
                    style={{ position: "absolute", inset: 0, borderRadius: 7, background: b.color, opacity: 0 }}
                    animate={{ opacity: [0, 0.1, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: BUILDINGS.indexOf(b) * 0.4 }}
                  />
                </div>

                {/* Click pulse */}
                {clicked === b.id && (
                  <motion.div
                    initial={{ scale: 1, opacity: 0.9 }}
                    animate={{ scale: 5, opacity: 0 }}
                    transition={{ duration: 0.7 }}
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: "50%",
                      background: `radial-gradient(circle, ${b.color}, transparent)`,
                    }}
                  />
                )}
              </motion.div>

              {/* Hover expanded label */}
              <AnimatePresence>
                {hovered === b.id && (
                  <motion.div
                    key="label"
                    initial={{ opacity: 0, y: 5, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 5, scale: 0.92 }}
                    transition={{ duration: 0.15 }}
                    style={{
                      position: "absolute",
                      top: "calc(100% + 8px)",
                      left: "50%",
                      transform: "translateX(-50%)",
                      background: "rgba(3,15,30,0.95)",
                      border: `1px solid ${b.color}`,
                      borderRadius: 8,
                      padding: "6px 12px",
                      boxShadow: `0 0 20px ${b.glow}`,
                      zIndex: 30,
                      whiteSpace: "nowrap",
                    }}
                  >
                    <div style={{ color: "#fff", fontSize: 11, fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontWeight: 600 }}>
                      {b.name}
                    </div>
                    <div style={{ fontSize: 9, color: b.color }}>{b.subtitle}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}

          {/* Holographic base ring */}
          <motion.div
            style={{
              position: "absolute",
              bottom: "6%",
              left: "12%",
              right: "12%",
              height: 14,
              borderRadius: "50%",
              border: "1px solid rgba(0,212,255,0.4)",
              boxShadow: "0 0 30px rgba(0,212,255,0.3), 0 0 60px rgba(0,212,255,0.15)",
              pointerEvents: "none",
            }}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
        </motion.div>
      </div>

      {/* ── ROI BUTTON + PIPELINE — matches Figma Container5 at top:664px ── */}
      <div
        style={{
          position: "relative",
          zIndex: 20,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          paddingBottom: 28,
          marginTop: -40,
        }}
      >
        {/* Show My ROI button — matches Figma Button1 */}
        <motion.button
          onClick={onSelectPhase}
          whileHover={{ scale: 1.03, boxShadow: "0 0 28px rgba(0,212,255,0.45)" }}
          whileTap={{ scale: 0.97 }}
          style={{
            background: "rgba(0,15,35,0.85)",
            border: "1px solid rgba(0,212,255,0.4)",
            borderRadius: 7,
            boxShadow: showROI
              ? "0 0 30px rgba(0,212,255,0.4), 0 0 60px rgba(0,212,255,0.2)"
              : "0 0 15px rgba(0,212,255,0.2)",
            color: "#00d4ff",
            fontFamily: "var(--font-mono,'JetBrains Mono',monospace)",
            fontSize: 13,
            letterSpacing: "0.65px",
            padding: "11.5px 29px",
            display: "flex",
            alignItems: "center",
            gap: 10.5,
          }}
        >
          <motion.span
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            style={{ fontSize: 14, lineHeight: "21px" }}
          >
            {">"}
          </motion.span>
          Select Your Phase
          <span style={{ color: "rgba(0,212,255,0.5)", fontSize: 13 }}>_</span>
        </motion.button>

        {/* ROI Expanded Dashboard */}
        <AnimatePresence>
          {showROI && (
            <motion.div
              key="roi-panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4 }}
              style={{ overflow: "hidden", width: "100%", maxWidth: 784 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 32, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.97 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <NFTPurchasePanel />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── PROJECTS IN THE PIPELINE — matches Figma Container6 ── */}
        <div style={{ width: "100%", maxWidth: 784, padding: "0 21px" }}>
          {/* Heading */}
          <p
            style={{
              fontFamily: "var(--font-display,'Orbitron',sans-serif)",
              fontWeight: 600,
              fontSize: 20,
              color: "#e2f4ff",
              textAlign: "center",
              letterSpacing: "1.6px",
              lineHeight: "22.4px",
              whiteSpace: "nowrap",
            }}
          >
            Projekte in der Pipeline
          </p>

          {/* Cards — matches Figma absolute positions scaled to flex */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginTop: 14 }}>
            {/* Card 1 — Airbnb Apartments */}
            <motion.div
              style={{ width: "100%", minHeight: 169, position: "relative" }}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.05 }}
              whileHover={{ y: -5, boxShadow: "0 12px 36px rgba(249,115,22,0.15)" }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(3,15,35,0.85)",
                  border: "1px solid rgba(249,115,22,0.19)",
                  borderRadius: 11,
                  padding: 18.5,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                }}
              >
                <div style={{ display: "flex", gap: 10.5, alignItems: "center", width: "100%" }}>
                  <div style={{ height: 42, width: 28, flexShrink: 0 }}>
                    <span style={{ fontSize: 28, lineHeight: "42px", fontFamily: "var(--font-body,'Rajdhani',sans-serif)", display: "block", transform: "rotate(-1.59deg)" }}>🏠</span>
                  </div>
                  <div>
                    <p style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontWeight: 600, fontSize: 12, color: "#f97316", lineHeight: "18px", whiteSpace: "nowrap" }}>Airbnb Apartments</p>
                    <div style={{ marginTop: 3.5 }}>
                      <div style={{ background: "rgba(249,115,22,0.08)", border: "1px solid rgba(249,115,22,0.25)", borderRadius: 3.5, height: 19, width: 60, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                        <span style={{ color: "#f97316", fontSize: 9, fontFamily: "var(--font-body,'Rajdhani',sans-serif)", lineHeight: "13.5px" }}>SOON</span>
                      </div>
                    </div>
                  </div>
                </div>
                <p style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 11, color: "#5baac8", lineHeight: "16.5px", marginTop: 10.5, width: "100%", maxWidth: 201 }}>
                  Premium-Kurzzeitvermietung in Top-Destinationen weltweit
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", maxWidth: 201, marginTop: 10.5 }}>
                  <span style={{ color: "rgba(91,170,200,0.6)", fontSize: 10, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>Erwartete APY</span>
                  
                </div>
              </div>
            </motion.div>

            {/* Card 2 — New Eco Locations */}
            <motion.div
              style={{ width: "100%", minHeight: 169, position: "relative" }}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.12 }}
              whileHover={{ y: -5, boxShadow: "0 12px 36px rgba(16,185,129,0.15)" }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(3,15,35,0.85)",
                  border: "1px solid rgba(16,185,129,0.19)",
                  borderRadius: 11,
                  padding: 18.5,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                }}
              >
                <div style={{ display: "flex", gap: 10.5, alignItems: "center", width: "100%" }}>
                  <div style={{ height: 42, width: 28, flexShrink: 0 }}>
                    <span style={{ fontSize: 28, lineHeight: "42px", fontFamily: "var(--font-body,'Rajdhani',sans-serif)", display: "block", transform: "rotate(-5deg)" }}>🌍</span>
                  </div>
                  <div>
                    <p style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontWeight: 600, fontSize: 12, color: "#10b981", lineHeight: "18px", whiteSpace: "nowrap" }}>New Eco Locations</p>
                    <div style={{ marginTop: 3.5 }}>
                      <div style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.25)", borderRadius: 3.5, height: 19, width: 64, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                        <span style={{ color: "#10b981", fontSize: 9, fontFamily: "var(--font-body,'Rajdhani',sans-serif)", lineHeight: "13.5px" }}>SOON</span>
                      </div>
                    </div>
                  </div>
                </div>
                <p style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 11, color: "#5baac8", lineHeight: "16.5px", marginTop: 10.5, width: "100%", maxWidth: 201 }}>
                  Nachhaltige Öko-Tourismusprojekte in Südostasien
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", maxWidth: 201, marginTop: 10.5 }}>
                  <span style={{ color: "rgba(91,170,200,0.6)", fontSize: 10, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>Erwartete APY</span>
                  
                </div>
              </div>
            </motion.div>

            {/* Card 3 — Naturo Retreat Concepts */}
            <motion.div
              style={{ width: "100%", minHeight: 169, position: "relative" }}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.19 }}
              whileHover={{ y: -5, boxShadow: "0 12px 36px rgba(139,92,246,0.15)" }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(3,15,35,0.85)",
                  border: "1px solid rgba(139,92,246,0.19)",
                  borderRadius: 11,
                  padding: 18.5,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                }}
              >
                <div style={{ display: "flex", gap: 10.5, alignItems: "center", width: "100%" }}>
                  <div style={{ height: 42, width: 28, flexShrink: 0 }}>
                    <span style={{ fontSize: 28, lineHeight: "42px", fontFamily: "var(--font-body,'Rajdhani',sans-serif)", display: "block", transform: "rotate(-1.83deg)" }}>🌺</span>
                  </div>
                  <div>
                    <p style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontWeight: 600, fontSize: 12, color: "#8b5cf6", lineHeight: "18px", width: "100%", maxWidth: 163 }}>Naturo Retreat Concepts</p>
                    <div style={{ marginTop: 3.5 }}>
                      <div style={{ background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.25)", borderRadius: 3.5, height: 19, width: 53, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                        <span style={{ color: "#8b5cf6", fontSize: 9, fontFamily: "var(--font-body,'Rajdhani',sans-serif)", lineHeight: "13.5px" }}>SOON</span>
                      </div>
                    </div>
                  </div>
                </div>
                <p style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 11, color: "#5baac8", lineHeight: "16.5px", marginTop: 10.5, width: "100%", maxWidth: 201 }}>
                  Luxuriöse Wellness-Retreats und Meditationszentren
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", maxWidth: 201, marginTop: 10.5 }}>
                  <span style={{ color: "rgba(91,170,200,0.6)", fontSize: 10, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>Erwartete APY</span>
                  
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
