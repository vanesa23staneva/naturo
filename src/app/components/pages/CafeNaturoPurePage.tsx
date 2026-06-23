import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Props {
  onBack: () => void;
}

const C = "#f97316"; // orange accent

const PHOTOS = {
  hero:    "https://images.unsplash.com/photo-1641124962413-4eee4dff807e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
  latte:   "https://images.unsplash.com/photo-1742549626436-bf3c11dab212?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
  barista: "https://images.unsplash.com/photo-1579265898841-79c7890d69cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
  bread:   "https://images.unsplash.com/photo-1568254183919-78a4f43a2877?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
  cafe:    "https://images.unsplash.com/photo-1521017432531-fbd92d768814?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
  machine: "https://images.unsplash.com/photo-1608552265293-2f1fe3893ef4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",

};

const PHOTO2 = {
  hotel: "/PHOTO2/hotel.jpg",
  caffe: "/PHOTO2/caffe.jpg",
  cai: "/PHOTO2/cai.jpg",
  cok: "/PHOTO2/cok.jpg",
};

const OFFERINGS = [
  { key: "coffee", label: "Specialty Coffee", sublabel: "Single-Origin · Präzise geröstet", img: PHOTOS.latte, desc: "Von der Ernte bis zum letzten Schluck — jede Tasse ist ein bewusster Moment mit Geschichte und Gewissen." },
  { key: "bread",  label: "Frische Backwaren", sublabel: "Sauerteig · Croissants · Körnerbrote", img: PHOTOS.bread, desc: "Täglich frisch gebacken, handwerklich und ohne Kompromisse. Natürliche Zutaten, ehrliche Qualität." },
  { key: "food",   label: "Gesunde Küche", sublabel: "Saisonal · Regional · Ehrlich", img: PHOTO2.cai, desc: "Unsere Küche nährt nicht nur den Körper, sondern auch den Geist — frisch, bewusst, naturnah." },
];

const LEVEL_THRESHOLDS = [
  { name: "Traveler",  required: 10, nights: "2 Freinächte",    pct: 100, color: "#5baac8",  unlocked: true  },
  { name: "Adventure", required: 20, nights: "5 Freinächte",    pct: 100, color: "#10b981",  unlocked: true  },
  { name: "Voyager",   required: 30, nights: "7 Freinächte",    pct: 77,  color: "#00d4ff",  unlocked: false },
  { name: "Lifestyle", required: 50, nights: "10 Nächte/Jahr",  pct: 46,  color: "#fbbf24",  unlocked: false },
  { name: "Elite",     required: 70, nights: "10 Nächte für 2", pct: 33,  color: "#f59e0b",  unlocked: false },
];

const USER_NFTS = 23;

export function CafeNaturoPurePage({ onBack }: Props) {
  const [activeOffering, setActiveOffering] = useState(0);

  const nextLevel = LEVEL_THRESHOLDS.find(l => USER_NFTS < l.required) || LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1];
  const progress = Math.min((USER_NFTS / nextLevel.required) * 100, 100);
  const userLevel = LEVEL_THRESHOLDS.filter(l => USER_NFTS >= l.required).pop() || LEVEL_THRESHOLDS[0];

  return (
    <div className="relative min-h-screen overflow-hidden" style={{ background: "#010608" }}>
      {/* Background */}
      <div className="fixed inset-0" style={{ backgroundImage: `linear-gradient(${C}06 1px,transparent 1px),linear-gradient(90deg,${C}06 1px,transparent 1px)`, backgroundSize: "40px 40px", zIndex: 0 }} />
      <div className="fixed inset-0" style={{ background: `radial-gradient(ellipse at 20% 50%, ${C}12 0%, rgba(1,6,8,0.9) 60%, #010608 100%)`, zIndex: 0 }} />

      <div className="relative" style={{ zIndex: 10 }}>
        {/* TOP NAV */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2" style={{ borderBottom: `1px solid ${C}22`, background: "rgba(3,11,24,0.95)" }}>
          <div className="flex items-center gap-3">
            <motion.button onClick={onBack} whileHover={{ x: -2 }} whileTap={{ scale: 0.95 }} style={{ fontFamily: "var(--font-mono,'Menlo',monospace)", fontSize: 11, color: C, background: "transparent", border: "none", cursor: "pointer" }}>
              ← Zurück
            </motion.button>
            <span style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontWeight: 800, fontSize: 14, color: "#fff", letterSpacing: "0.1em" }}>
              NATURO <span style={{ color: C }}>PURE</span>
            </span>
            <span style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 10, color: `${C}80`, marginLeft: 4 }}>Premium Beachfront Café</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <span style={{ color: "#5baac8", fontSize: 10, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>NFT-Kapital gesammelt:</span>
              <span style={{ color: C, fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 12, fontWeight: 700 }}>$2.458.300</span>
            </div>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} style={{ background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.4)", borderRadius: 4, color: "#ef4444", fontSize: 10, fontFamily: "var(--font-display,'Orbitron',sans-serif)", padding: "6px 15px", cursor: "pointer" }}>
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
                    <span style={{ color: "#5baac8", fontSize: 9, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>{USER_NFTS} NFT</span>
                  </div>
                </div>
              </div>

              {/* Circular progress */}
              <div className="flex flex-col items-center my-2">
                <div className="relative" style={{ width: 130, height: 130 }}>
                  <svg width="130" height="130" viewBox="0 0 130 130" overflow="visible">
                    <defs>
                      <filter id="cafe-glow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
                        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                      </filter>
                    </defs>
                    <circle cx="65" cy="65" r="54" fill="none" stroke={`${C}20`} strokeWidth="8" />
                    <motion.circle cx="65" cy="65" r="54" fill="none" stroke={C} strokeWidth="2"
                      strokeDasharray={`${2 * Math.PI * 54}`}
                      strokeDashoffset={`${2 * Math.PI * 54 * (1 - progress / 100)}`}
                      transform="rotate(-90 65 65)" filter="url(#cafe-glow)"
                      animate={{ opacity: [0.4, 1, 0.4], strokeWidth: [2, 5, 2] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <circle cx="65" cy="65" r="54" fill="none" stroke={C} strokeWidth="8" strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 54}`}
                      strokeDashoffset={`${2 * Math.PI * 54 * (1 - progress / 100)}`}
                      transform="rotate(-90 65 65)" filter="url(#cafe-glow)"
                      style={{ transition: "stroke-dashoffset 1.5s cubic-bezier(0.33,1,0.68,1)" }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 11, color: C, fontWeight: 700 }}>{userLevel.name}</div>
                    <div style={{ color: C, fontSize: 16, fontWeight: 700, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>{USER_NFTS}</div>
                    <div style={{ color: "#5baac8", fontSize: 8, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>/{nextLevel.required}</div>
                  </div>
                </div>
                <div style={{ color: "#5baac8", fontSize: 10, marginTop: 4, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>Sie besitzen {USER_NFTS} NFTs</div>
                <div style={{ color: "rgba(91,170,200,0.6)", fontSize: 9, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>Nächstes: {nextLevel.name} ({nextLevel.required})</div>
              </div>
            </motion.div>

            {/* NFT CTA */}
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: `0 0 20px ${C}40` }}
              whileTap={{ scale: 0.97 }}
              style={{ background: C, border: "none", borderRadius: 8, padding: "10px", fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 10, fontWeight: 700, color: "#fff", cursor: "pointer", letterSpacing: "0.08em", boxShadow: `0 0 12px ${C}30` }}
            >
              NFT KAUFEN
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{ background: `${C}14`, border: `1px solid ${C}40`, borderRadius: 8, padding: "10px", fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 10, fontWeight: 600, color: C, cursor: "pointer", letterSpacing: "0.08em" }}
            >
              MEHR ERFAHREN
            </motion.button>
          </div>

          {/* CENTER CONTENT */}
          <div className="flex-1 overflow-auto">
            {/* ── HERO ── */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="relative overflow-hidden" style={{ height: 220 }}>
              <img src={PHOTO2.hotel} alt="Naturo Pure" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 60%" }} />
              <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, rgba(1,6,8,0.1), rgba(1,6,8,0.8))` }} />
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 7, letterSpacing: "0.32em", color: `${C}cc`, marginBottom: 8 }}>NATURO PURE · PREMIUM BEACHFRONT CAFÉ</motion.p>
                <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 26, fontWeight: 700, color: "#f5ede0", letterSpacing: "0.04em", lineHeight: 1.2 }}>
                  Ruhe. <span style={{ color: C }}>Qualität.</span><br />Bewusster Lifestyle.
                </motion.h1>
              </div>
            </motion.div>

            {/* ── INTRO ── */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="px-6 py-4" style={{ borderBottom: `1px solid ${C}15` }}>
              <p style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 14, color: "#e2f4ff", lineHeight: 1.6, marginBottom: 10 }}>
                Naturo Pure — die ruhige Seite der <span style={{ color: C, fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 11 }}>NĀTURO WORLD</span>.<br />
                <span style={{ color: "#5baac8", fontSize: 13 }}>Specialty Coffee · Bakery · Healthy Food · Echte Begegnungen.</span>
              </p>
              <div className="flex gap-2">
                {["Ankommen", "Arbeiten", "Durchatmen", "Genießen"].map((tag, i) => (
                  <motion.span key={tag} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + i * 0.07 }} whileHover={{ scale: 1.06, borderColor: C }} style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 7, letterSpacing: "0.1em", color: C, border: `1px solid ${C}35`, borderRadius: 20, padding: "3px 9px", cursor: "default", transition: "border-color 0.2s" }}>
                    {tag}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* ── PHOTO + CONCEPT GRID ── */}
            <div className="px-6 mt-4 space-y-3">

              {/* Row 1: latte photo + concept tags */}
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex rounded-xl overflow-hidden" style={{ border: `1px solid ${C}25`, height: 130 }}>
                <div className="relative overflow-hidden" style={{ width: 180, flexShrink: 0 }}>
                  <img src={PHOTO2.cai} alt="Coffee" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to right, transparent, rgba(1,6,8,0.5))` }} />
                </div>
                <div className="flex-1 px-5 py-4" style={{ background: "rgba(0,20,45,0.6)" }}>
                  <p style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 7, letterSpacing: "0.25em", color: `${C}80`, marginBottom: 8 }}>DAS KONZEPT</p>
                  <div className="flex flex-wrap gap-2">
                    {["Specialty Coffee", "Sauerteig", "Healthy Food", "Bowls", "Frühstück", "Natürliche Zutaten"].map(tag => (
                      <motion.span key={tag} whileHover={{ scale: 1.06 }} style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 10, color: C, background: `${C}12`, border: `1px solid ${C}28`, borderRadius: 4, padding: "2px 7px", cursor: "default", transition: "background 0.2s" }}>{tag}</motion.span>
                    ))}
                  </div>
                  <p style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 11, color: "#5baac8", marginTop: 8 }}>Nicht schnell. Nicht laut. Hochwertig, bewusst, mit Liebe.</p>
                </div>
              </motion.div>

              {/* Row 2: bread + atmosphere */}
              <div className="grid grid-cols-2 gap-3">
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.36 }} className="rounded-xl overflow-hidden" style={{ border: `1px solid ${C}25`, height: 140 }}>
                  <div className="relative" style={{ height: 90 }}>
                    <img src={PHOTOS.bread} alt="Bakery" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 40%, rgba(1,6,8,0.7))" }} />
                    <p className="absolute bottom-2 left-3" style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 8, fontWeight: 700, color: "#f5ede0" }}>Bakery & Qualität</p>
                  </div>
                  <div className="px-3 py-2" style={{ background: "rgba(0,15,35,0.7)" }}>
                    <p style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 11, color: "#5baac8" }}>Eigene Sauerteig-Rezepturen. Täglich frisch.</p>
                  </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.42 }} className="rounded-xl overflow-hidden" style={{ border: `1px solid ${C}25`, height: 140 }}>
                  <div className="relative" style={{ height: 90 }}>
                    <img src={PHOTO2.caffe} alt="Community" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 40%, rgba(1,6,8,0.7))" }} />
                    <p className="absolute bottom-2 left-3" style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 8, fontWeight: 700, color: "#f5ede0" }}>Community</p>
                  </div>
                  <div className="px-3 py-2" style={{ background: "rgba(0,15,35,0.7)" }}>
                    <p style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 11, color: "#5baac8" }}>Gespräche · Ideen · Fokus · Inspiration</p>
                  </div>
                </motion.div>
              </div>

              

              

              {/* Offering tabs */}
              <div className="mt-1">
                <div className="flex gap-2 mb-3">
                  {OFFERINGS.map((o, i) => (
                    <motion.button key={o.key} onClick={() => setActiveOffering(i)} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} style={{ background: activeOffering === i ? C : `${C}00`, border: `1px solid ${activeOffering === i ? C : `${C}35`}`, borderRadius: 6, padding: "5px 12px", fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 8, fontWeight: 600, color: activeOffering === i ? "#fff" : C, cursor: "pointer", letterSpacing: "0.06em", transition: "background 0.2s" }}>
                      {o.label}
                    </motion.button>
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div key={activeOffering} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }} className="rounded-xl overflow-hidden mb-4" style={{ border: `1px solid ${C}25` }}>
                    <div className="relative overflow-hidden" style={{ height: 140 }}>
                      <img src={OFFERINGS[activeOffering].img} alt={OFFERINGS[activeOffering].label} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, transparent 30%, rgba(1,6,8,0.85))` }} />
                      <div className="absolute bottom-0 left-0 p-3">
                        <p style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 7, letterSpacing: "0.2em", color: `${C}cc`, marginBottom: 2 }}>{OFFERINGS[activeOffering].sublabel}</p>
                        <h3 style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 14, fontWeight: 700, color: "#f5ede0" }}>{OFFERINGS[activeOffering].label}</h3>
                      </div>
                    </div>
                    <div className="px-4 py-3" style={{ background: "rgba(0,20,45,0.6)" }}>
                      <p style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 12, color: "#5baac8", lineHeight: 1.65 }}>{OFFERINGS[activeOffering].desc}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Closing */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="text-center pb-8">
                <div style={{ width: 40, height: 1, background: C, margin: "0 auto 14px" }} />
                <p style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 13, color: `${C}80`, fontStyle: "italic", letterSpacing: "0.04em" }}>
                  Naturo Pure ist der ruhige Herzschlag unserer Welt.
                </p>
              </motion.div>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="flex flex-col gap-3 p-4 shrink-0" style={{ width: 200, borderLeft: `1px solid ${C}20`, background: "rgba(3,11,24,0.6)" }}>
            <div style={{ color: "#e2f4ff", fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 12, letterSpacing: "0.05em" }}>Belohnungen</div>

            {LEVEL_THRESHOLDS.map((tier) => {
              const unlocked = USER_NFTS >= tier.required;
              const pct = Math.min(Math.round((USER_NFTS / tier.required) * 100), 100);
              return (
                <motion.div key={tier.name} whileHover={{ borderColor: tier.color + "60", scale: 1.02 }} whileTap={{ scale: 0.98 }} className="rounded-lg px-3 py-2" style={{ background: unlocked ? "rgba(0,20,45,0.8)" : "rgba(0,10,25,0.5)", border: `1px solid ${unlocked ? tier.color + "40" : C + "18"}`, cursor: "pointer", transition: "border-color 0.2s" }}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1">
                      {unlocked && <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} style={{ color: tier.color, fontSize: 10 }}>✓</motion.span>}
                      <span style={{ color: unlocked ? tier.color : "#5baac8", fontSize: 10, fontFamily: "var(--font-display,'Orbitron',sans-serif)" }}>{tier.name}</span>
                    </div>
                    <span style={{ color: tier.color, fontSize: 9, fontFamily: "var(--font-mono,'JetBrains Mono',monospace)" }}>{pct}%</span>
                  </div>
                  <div style={{ color: "rgba(91,170,200,0.6)", fontSize: 8, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>{tier.required} NFTs · {tier.nights}</div>
                  <div className="mt-1 rounded-full overflow-hidden" style={{ height: 3, background: "rgba(0,212,255,0.08)" }}>
                    <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1.2, ease: "easeOut" }} style={{ height: "100%", background: `linear-gradient(90deg,${tier.color}60,${tier.color})`, borderRadius: 2, boxShadow: unlocked ? `0 0 6px ${tier.color}80` : "none" }} />
                  </div>
                </motion.div>
              );
            })}

            {/* Instagram */}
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
                {[PHOTOS.latte, PHOTOS.bread, PHOTOS.barista, PHOTOS.cafe, PHOTOS.machine, PHOTOS.hero].map((src, i) => (
                  <motion.div key={i} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="rounded overflow-hidden" style={{ height: 36, border: `1px solid ${C}18`, cursor: "pointer" }}>
                    <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </motion.div>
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
