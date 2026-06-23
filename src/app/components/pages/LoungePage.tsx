import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Props {
  onBack: () => void;
}

const C = "#8b5cf6"; // purple accent

const PHOTOS = {
  hero:    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
  palm:    "https://images.unsplash.com/photo-1672841828482-45faa4c70e50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
  sunset:  "https://images.unsplash.com/photo-1654696409489-218a445bb7d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
  dj:      "https://images.unsplash.com/photo-1648738673511-16dd92b30d3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
  vinyl:   "https://images.unsplash.com/photo-1543940610-e7e6c111ea10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
  concert: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
};
const PHOTO2 = {
  microphone: "/PHOTO2/microphone.jpg",
  podcast : "/PHOTO2/podcast.jpg",
  talks: "/PHOTO2/talks.jpg",
  cok: "/PHOTO2/cok.jpg",
};
const TABS = [
  {
    key: "day",
    label: "Tagsüber",
    img: PHOTOS.hero,
    tags: ["Chill", "Reggae", "Afro", "Lounge", "Deep House", "Tropical Vibes"],
    desc: "Entspannte Musik für Sonne, Meer und Lifestyle. Der Sound begleitet Menschen überall hin — ob am Strand, im Auto oder auf Reisen.",
  },
  {
    key: "night",
    label: "Nachts",
    img: PHOTOS.concert,
    tags: ["Live DJ Sets", "ORUTAN Sessions", "House", "Techno", "Afro House"],
    desc: "Die Energie von ORUTAN wird weltweit hörbar. Artist Specials, Live Sessions und Community-Momente schaffen eine globale Verbindung.",
  },
  {
    key: "artists",
    label: "Künstler",
    img: PHOTOS.dj,
    tags: ["Interviews", "Live Sessions", "Community", "Events"],
    desc: "Internationale und lokale Künstler bekommen eine Plattform. Musik verbindet Kulturen, Menschen und Orte in der NĀTURO WORLD.",
  },
];

const LEVEL_THRESHOLDS = [
  { name: "Traveler",  required: 10, nights: "2 Freinächte",    pct: 100, color: "#5baac8", unlocked: true  },
  { name: "Adventure", required: 20, nights: "5 Freinächte",    pct: 100, color: "#10b981", unlocked: true  },
  { name: "Voyager",   required: 30, nights: "7 Freinächte",    pct: 77,  color: "#00d4ff", unlocked: false },
  { name: "Lifestyle", required: 50, nights: "10 Nächte/Jahr",  pct: 46,  color: "#fbbf24", unlocked: false },
  { name: "Elite",     required: 70, nights: "10 Nächte für 2", pct: 33,  color: "#f59e0b", unlocked: false },
];

const USER_NFTS = 23;

// Animated sound bar component
function SoundBars() {
  return (
    <div className="flex items-end gap-1" style={{ height: 20 }}>
      {[1, 0.5, 0.8, 0.3, 0.9, 0.6, 1, 0.4, 0.7].map((h, i) => (
        <motion.div
          key={i}
          animate={{ scaleY: [h, h * 0.3, h * 0.8, h * 0.1, h] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.1, ease: "easeInOut" }}
          style={{ width: 3, height: 20 * h, background: C, borderRadius: 2, transformOrigin: "bottom", boxShadow: `0 0 4px ${C}60` }}
        />
      ))}
    </div>
  );
}

export function LoungePage({ onBack }: Props) {
  const [activeTab, setActiveTab] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const nextLevel = LEVEL_THRESHOLDS.find(l => USER_NFTS < l.required) || LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1];
  const progress = Math.min((USER_NFTS / nextLevel.required) * 100, 100);
  const userLevel = LEVEL_THRESHOLDS.filter(l => USER_NFTS >= l.required).pop() || LEVEL_THRESHOLDS[0];

  return (
    <div className="relative min-h-screen overflow-hidden" style={{ background: "#010608" }}>
      <div className="fixed inset-0" style={{ backgroundImage: `linear-gradient(${C}06 1px,transparent 1px),linear-gradient(90deg,${C}06 1px,transparent 1px)`, backgroundSize: "40px 40px", zIndex: 0 }} />
      <div className="fixed inset-0" style={{ background: `radial-gradient(ellipse at 20% 50%, ${C}14 0%, rgba(1,6,8,0.9) 60%, #010608 100%)`, zIndex: 0 }} />

      <div className="relative" style={{ zIndex: 10 }}>

        {/* TOP NAV */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2" style={{ borderBottom: `1px solid ${C}22`, background: "rgba(3,11,24,0.95)" }}>
          <div className="flex items-center gap-3">
            <motion.button onClick={onBack} whileHover={{ x: -2 }} whileTap={{ scale: 0.95 }} style={{ fontFamily: "var(--font-mono,'Menlo',monospace)", fontSize: 11, color: C, background: "transparent", border: "none", cursor: "pointer" }}>
              ← Zurück
            </motion.button>
            <span style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontWeight: 800, fontSize: 14, color: "#fff", letterSpacing: "0.1em" }}>
              NATURO <span style={{ color: C }}>BEACH RADIO</span>
            </span>
            <div className="flex items-center gap-2 ml-2">
              <motion.div
                animate={{ opacity: isPlaying ? [1, 0.3, 1] : 0.3 }}
                transition={{ duration: 1, repeat: Infinity }}
                style={{ width: 6, height: 6, borderRadius: "50%", background: C, boxShadow: `0 0 8px ${C}` }}
              />
              <span style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 9, color: `${C}80` }}>LIVE · 24/7</span>
            </div>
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

        {/* THREE-PANEL */}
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
              <div className="flex flex-col items-center my-2">
                <div className="relative" style={{ width: 130, height: 130 }}>
                  <svg width="130" height="130" viewBox="0 0 130 130" overflow="visible">
                    <defs>
                      <filter id="radio-glow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
                        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                      </filter>
                    </defs>
                    <circle cx="65" cy="65" r="54" fill="none" stroke={`${C}20`} strokeWidth="8" />
                    <motion.circle cx="65" cy="65" r="54" fill="none" stroke={C} strokeWidth="2"
                      strokeDasharray={`${2 * Math.PI * 54}`}
                      strokeDashoffset={`${2 * Math.PI * 54 * (1 - progress / 100)}`}
                      transform="rotate(-90 65 65)" filter="url(#radio-glow)"
                      animate={{ opacity: [0.4, 1, 0.4], strokeWidth: [2, 5, 2] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <circle cx="65" cy="65" r="54" fill="none" stroke={C} strokeWidth="8" strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 54}`}
                      strokeDashoffset={`${2 * Math.PI * 54 * (1 - progress / 100)}`}
                      transform="rotate(-90 65 65)" filter="url(#radio-glow)"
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

            {/* Mini player */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="rounded-xl p-3" style={{ background: "rgba(0,20,45,0.7)", border: `1px solid ${C}35` }}>
              <p style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 7, letterSpacing: "0.2em", color: `${C}80`, marginBottom: 6 }}>NOW PLAYING</p>
              <p style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 11, color: "#e2f4ff", marginBottom: 8 }}>Naturo Beach Vibes · Live</p>
              <div className="flex items-center justify-between">
                <SoundBars />
                <motion.button
                  onClick={() => setIsPlaying(p => !p)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  style={{ width: 28, height: 28, borderRadius: "50%", background: C, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#fff", boxShadow: `0 0 10px ${C}60` }}
                >
                  {isPlaying ? "⏸" : "▶"}
                </motion.button>
              </div>
            </motion.div>

            <motion.button whileHover={{ scale: 1.03, boxShadow: `0 0 20px ${C}40` }} whileTap={{ scale: 0.97 }} style={{ background: C, border: "none", borderRadius: 8, padding: "10px", fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 10, fontWeight: 700, color: "#fff", cursor: "pointer", letterSpacing: "0.08em" }}>
              NFT KAUFEN
            </motion.button>
          </div>

          {/* CENTER */}
          <div className="flex-1 overflow-auto">

            {/* Hero */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="relative overflow-hidden" style={{ height: 220 }}>
              <img src={PHOTO2.podcast} alt="Naturo Beach Radio" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 60%" }} />
              <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, rgba(1,6,8,0.05), rgba(1,6,8,0.82))` }} />
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 7, letterSpacing: "0.32em", color: `${C}cc`, marginBottom: 8 }}>
                  📻 NATURO BEACH RADIO · DER SOUND UNSERER WELT
                </motion.p>
                <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 26, fontWeight: 700, color: "#f5ede0", letterSpacing: "0.04em", lineHeight: 1.2 }}>
                  Musik. Lifestyle.<br /><span style={{ color: C }}>Echte Momente. 24/7.</span>
                </motion.h1>
              </div>
            </motion.div>

            {/* Intro */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="px-6 py-4" style={{ borderBottom: `1px solid ${C}15` }}>
              <p style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 14, color: "#e2f4ff", lineHeight: 1.6, marginBottom: 10 }}>
                Naturo Beach Radio — die digitale Erweiterung der <span style={{ color: C, fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 11 }}>NĀTURO WORLD</span>.<br />
                <span style={{ color: "#5baac8", fontSize: 13 }}>Musik · Künstler · Energie · Community · Weltweit.</span>
              </p>
              <div className="flex gap-2 flex-wrap">
                {["24 Stunden", "Weltweit", "Community", "Live Sets"].map((tag, i) => (
                  <motion.span key={tag} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 + i * 0.07 }} whileHover={{ scale: 1.06 }} style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 7, letterSpacing: "0.1em", color: C, border: `1px solid ${C}35`, borderRadius: 20, padding: "3px 9px", cursor: "default" }}>
                    {tag}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            <div className="px-6 mt-4 space-y-3">

              {/* Tabs */}
              <div className="flex gap-2">
                {TABS.map((t, i) => (
                  <motion.button key={t.key} onClick={() => setActiveTab(i)} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} style={{ background: activeTab === i ? C : `${C}00`, border: `1px solid ${activeTab === i ? C : `${C}35`}`, borderRadius: 6, padding: "5px 12px", fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 8, fontWeight: 600, color: activeTab === i ? "#fff" : C, cursor: "pointer", letterSpacing: "0.06em", transition: "background 0.2s" }}>
                    {t.label}
                  </motion.button>
                ))}
              </div>

              {/* Tab card */}
              <AnimatePresence mode="wait">
                <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28 }} className="rounded-xl overflow-hidden" style={{ border: `1px solid ${C}25` }}>
                  <div className="relative overflow-hidden" style={{ height: 160 }}>
                    <img src={TABS[activeTab].img} alt={TABS[activeTab].label} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, transparent 25%, rgba(1,6,8,0.88))` }} />
                    <div className="absolute bottom-0 left-0 p-4 w-full">
                      <div className="flex items-center gap-3 mb-2">
                        {activeTab === 0 && <SoundBars />}
                        <div className="flex flex-wrap gap-2">
                          {TABS[activeTab].tags.map(tag => (
                            <span key={tag} style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 9, color: C, background: `${C}18`, border: `1px solid ${C}30`, borderRadius: 4, padding: "1px 7px" }}>{tag}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="px-4 py-3" style={{ background: "rgba(0,20,45,0.6)" }}>
                    <p style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 13, color: "#5baac8", lineHeight: 1.65 }}>{TABS[activeTab].desc}</p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Photo grid */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { src: PHOTOS.palm,    label: "Der Spirit",   sub: "Sonnenuntergänge · Strandtage · Freiheit" },
                  { src: PHOTOS.vinyl,   label: "Die Musik",    sub: "Vinyl · Beats · Echte Atmosphäre" },
                  { src: PHOTO2.microphone,  label: "Die Community", sub: "International · Verbunden · Lebendig" },
                ].map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.09 }} whileHover={{ scale: 1.03, boxShadow: `0 0 18px ${C}20` }} className="rounded-xl overflow-hidden" style={{ height: 130, border: `1px solid ${C}20`, cursor: "pointer" }}>
                    <div className="relative h-full">
                      <img src={item.src} alt={item.label} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 35%, rgba(1,6,8,0.82))" }} />
                      <div className="absolute bottom-0 left-0 p-2">
                        <p style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 8, fontWeight: 700, color: C, marginBottom: 2 }}>{item.label}</p>
                        <p style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 9, color: "rgba(180,150,255,0.7)" }}>{item.sub}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              
              {/* Closing */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="rounded-xl flex items-center gap-5 mb-5" style={{ border: `1px solid ${C}25`, background: "rgba(0,10,25,0.6)", padding: "14px 16px" }}>
                <div className="flex-1">
                  <p style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 7, letterSpacing: "0.25em", color: `${C}80`, marginBottom: 6 }}>EINE GLOBALE VERBINDUNG</p>
                  <div className="flex gap-2 flex-wrap">
                    {["Musik", "Community", "Freiheit", "Weltweit", "Echt"].map(t => (
                      <span key={t} style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 7, color: C, border: `1px solid ${C}35`, borderRadius: 20, padding: "2px 8px" }}>{t}</span>
                    ))}
                  </div>
                  <p style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 12, color: "#5baac8", marginTop: 8, fontStyle: "italic" }}>
                    Überall dort, wo Menschen den Spirit von NĀTURO fühlen.
                  </p>
                </div>
                <motion.button whileHover={{ scale: 1.05, boxShadow: `0 0 22px ${C}50` }} whileTap={{ scale: 0.96 }} style={{ background: C, border: "none", borderRadius: 8, padding: "10px 22px", fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 9, fontWeight: 700, color: "#fff", cursor: "pointer", letterSpacing: "0.08em", flexShrink: 0 }}>
                  NFT KAUFEN
                </motion.button>
              </motion.div>

            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="flex flex-col gap-3 p-4 shrink-0" style={{ width: 200, borderLeft: `1px solid ${C}20`, background: "rgba(3,11,24,0.6)" }}>
            <div style={{ color: "#e2f4ff", fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 12, letterSpacing: "0.05em" }}>Belohnungen</div>
            {LEVEL_THRESHOLDS.map(tier => {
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
            <div className="rounded-lg p-3 mt-1" style={{ background: "rgba(0,10,25,0.6)", border: `1px solid ${C}20` }}>
              <div className="flex items-center gap-2 mb-2">
                <span style={{ fontSize: 14 }}>📻</span>
                <span style={{ color: "#5baac8", fontSize: 9, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>naturo.world</span>
                <span className="ml-auto flex items-center gap-1">
                  <motion.span animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 1.5, repeat: Infinity }} style={{ fontSize: 8 }}>🟣</motion.span>
                  <span style={{ color: C, fontSize: 8, fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>LIVE</span>
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1">
                {[PHOTOS.hero, PHOTOS.palm, PHOTOS.sunset, PHOTOS.dj, PHOTOS.vinyl, PHOTOS.concert].map((src, i) => (
                  <motion.div key={i} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="rounded overflow-hidden" style={{ height: 36, border: `1px solid ${C}18`, cursor: "pointer" }}>
                    <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </motion.div>
                ))}
              </div>
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="w-full mt-2 py-1 rounded text-center" style={{ background: `${C}14`, border: `1px solid ${C}35`, color: C, fontSize: 9, fontFamily: "var(--font-body,'Rajdhani',sans-serif)", cursor: "pointer" }}>
                Jetzt reinhören
              </motion.button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
