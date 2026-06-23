import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Building {
  id: string;
  name: string;
  subtitle: string;
  x: string;
  y: string;
  color: string;
  glowColor: string;
  icon: string;
}

const BUILDINGS: Building[] = [
  {
    id: "ecoresort",
    name: "Naturo EcoResort",
    subtitle: "Luxury Eco Villas",
    x: "12%",
    y: "28%",
    color: "#10b981",
    glowColor: "rgba(16, 185, 129, 0.6)",
    icon: "🌿",
  },
  {
    id: "lifestyle",
    name: "Naturo Lifestyle",
    subtitle: "Beach Restaurant",
    x: "38%",
    y: "18%",
    color: "#f59e0b",
    glowColor: "rgba(245, 158, 11, 0.6)",
    icon: "🍽️",
  },
  {
    id: "lounge",
    name: "Naturo Lounge",
    subtitle: "Luxury Tropical Lounge",
    x: "65%",
    y: "26%",
    color: "#8b5cf6",
    glowColor: "rgba(139, 92, 246, 0.6)",
    icon: "🍹",
  },
  {
    id: "orutan",
    name: "ORUTAN",
    subtitle: "Futuristic Beach Club",
    x: "80%",
    y: "40%",
    color: "#00d4ff",
    glowColor: "rgba(0, 212, 255, 0.6)",
    icon: "✨",
  },
  {
    id: "cafe",
    name: "NATURO CAFÉ",
    subtitle: "Premium Beachfront Café",
    x: "22%",
    y: "52%",
    color: "#f97316",
    glowColor: "rgba(249, 115, 22, 0.6)",
    icon: "☕",
  },
];

interface Props {
  onBuildingClick: (id: string) => void;
}

export function FloatingIsland({ onBuildingClick }: Props) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [clicked, setClicked] = useState<string | null>(null);

  const handleClick = (id: string) => {
    setClicked(id);
    setTimeout(() => {
      onBuildingClick(id);
    }, 800);
  };

  return (
    <motion.div
      className="relative"
      style={{ width: 640, height: 380 }}
      animate={{ y: [0, -14, 0], rotateY: [0, 1.5, 0, -1.5, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* Island base platform */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2" style={{ width: 560, height: 60 }}>
        
        {/* Reflection */}
        <div
          className="absolute top-full left-0 right-0 rounded-full"
          style={{
            height: 30,
            background: "linear-gradient(180deg, rgba(0,212,255,0.1) 0%, transparent 100%)",
            filter: "blur(4px)",
            transform: "scaleY(-1)",
            opacity: 0.4,
          }}
        />
      </div>

      {/* Ocean surface */}
      

      {/* Island land mass */}
      

      {/* Buildings */}
      {BUILDINGS.map((b) => (
        <div
          key={b.id}
          className="absolute cursor-pointer select-none"
          style={{ left: b.x, top: b.y, transform: "translate(-50%, -50%)" }}
          onMouseEnter={() => setHovered(b.id)}
          onMouseLeave={() => setHovered(null)}
          onClick={() => handleClick(b.id)}
        >
          {/* Building structure */}
          <motion.div
            animate={
              clicked === b.id
                ? { scale: [1, 1.3, 1.1], opacity: [1, 1, 0] }
                : hovered === b.id
                ? { scale: 1.15 }
                : { scale: 1 }
            }
            transition={{ duration: clicked === b.id ? 0.8 : 0.2 }}
            style={{ position: "relative" }}
          >
            {/* Glow ring on hover */}
            <AnimatePresence>
              {hovered === b.id && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1.2, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  className="absolute inset-0 rounded-full"
                  style={{
                    boxShadow: `0 0 30px ${b.glowColor}, 0 0 60px ${b.glowColor}`,
                    border: `1px solid ${b.color}`,
                    borderRadius: "50%",
                    width: 48,
                    height: 48,
                    top: -4,
                    left: -4,
                  }}
                />
              )}
            </AnimatePresence>

            {/* Building icon */}
            <div
              className="relative flex items-center justify-center rounded-lg"
              style={{
                width: 40,
                height: 40,
                background: `linear-gradient(135deg, rgba(5,20,40,0.9) 0%, rgba(10,30,60,0.9) 100%)`,
                border: `1.5px solid ${b.color}`,
                boxShadow: hovered === b.id
                  ? `0 0 20px ${b.glowColor}, 0 0 40px ${b.glowColor}`
                  : `0 0 8px ${b.glowColor}`,
              }}
            >
              <span style={{ fontSize: 18 }}>{b.icon}</span>

              {/* Window pulse */}
              <motion.div
                className="absolute inset-0 rounded-lg"
                style={{ background: b.color, opacity: 0 }}
                animate={{ opacity: [0, 0.08, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: Math.random() * 2 }}
              />
            </div>

            {/* Energy pulse on click */}
            {clicked === b.id && (
              <motion.div
                className="absolute inset-0 rounded-full"
                initial={{ scale: 1, opacity: 0.8 }}
                animate={{ scale: 4, opacity: 0 }}
                transition={{ duration: 0.8 }}
                style={{
                  background: `radial-gradient(circle, ${b.color}, transparent)`,
                  width: 40,
                  height: 40,
                }}
              />
            )}
          </motion.div>

          {/* Label */}
          <AnimatePresence>
            {hovered === b.id && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className="absolute whitespace-nowrap"
                style={{
                  top: "calc(100% + 8px)",
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: "rgba(3, 15, 30, 0.92)",
                  border: `1px solid ${b.color}`,
                  borderRadius: 8,
                  padding: "6px 12px",
                  boxShadow: `0 0 20px ${b.glowColor}`,
                  zIndex: 20,
                }}
              >
                <div className="text-white font-semibold" style={{ fontSize: 11, fontFamily: "Orbitron, sans-serif" }}>
                  {b.name}
                </div>
                <div style={{ fontSize: 9, color: b.color }}>{b.subtitle}</div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Floating compact label (always visible) */}
          {hovered !== b.id && (
            <div
              className="absolute whitespace-nowrap text-center"
              style={{
                top: -28,
                left: "50%",
                transform: "translateX(-50%)",
                fontSize: 9,
                color: "rgba(200,240,255,0.7)",
                fontFamily: "Rajdhani, sans-serif",
                textShadow: `0 0 8px ${b.color}`,
              }}
            >
              {b.name}
            </div>
          )}
        </div>
      ))}

      {/* Holographic base ring */}
      
    </motion.div>
  );
}
