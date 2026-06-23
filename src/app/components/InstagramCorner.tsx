import { motion } from "motion/react";

interface Props {
  accentColor?: string;
}

// Instagram-style photos grid
const INSTA_PHOTOS = [
  "https://images.unsplash.com/photo-1511379938547-c1f69b13d835?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&w=150&h=150",
  "https://images.unsplash.com/photo-1519046904884-53103b34b206?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&w=150&h=150",
  "https://images.unsplash.com/photo-1551632786-de41ec16a41d?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&w=150&h=150",
  "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&w=150&h=150",
  "https://images.unsplash.com/photo-1517457373614-b7152f800fd1?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&w=150&h=150",
  "https://images.unsplash.com/photo-1515217269340-fc7ee4dd5d59?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&w=150&h=150",
];

export function InstagramCorner({ accentColor = "#f59e0b" }: Props) {
  return (
    <div className="mt-4">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-lg p-3"
        style={{
          background: "rgba(0,10,25,0.7)",
          border: `2px solid ${accentColor}`,
          boxShadow: `0 0 16px ${accentColor}20, inset 0 0 12px ${accentColor}08`,
        }}
      >
        {/* Header */}
        <motion.a
          href="https://instagram.com/naturo.world"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.02 }}
          className="flex items-center gap-2 mb-3"
          style={{
            textDecoration: "none",
            cursor: "pointer",
          }}
        >
          <div
            style={{
              width: 20,
              height: 20,
              background: `linear-gradient(135deg, #f59e0b, #ff6b6b, #ee5a6f)`,
              borderRadius: "4px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 11,
              color: "white",
              fontWeight: "bold",
            }}
          >
            📷
          </div>
          <span
            style={{
              fontSize: 11,
              fontFamily: "var(--font-display,'Orbitron',sans-serif)",
              color: "#e2f4ff",
              fontWeight: 700,
              letterSpacing: "0.05em",
            }}
          >
            naturo.world
          </span>
          <span
            className="ml-auto flex items-center gap-1"
            style={{
              fontSize: 9,
            }}
          >
            <motion.span
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ fontSize: 10 }}
            >
              🟢
            </motion.span>
            <span style={{ color: "#10b981", fontFamily: "var(--font-body,'Rajdhani',sans-serif)" }}>14.4k</span>
          </span>
        </motion.a>

        {/* Photos Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "6px",
            marginBottom: "12px",
          }}
        >
          {INSTA_PHOTOS.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.08, zIndex: 10 }}
              className="relative rounded-md cursor-pointer overflow-hidden"
              style={{
                aspectRatio: "1",
                background: "rgba(0,212,255,0.1)",
                border: `1px solid ${accentColor}40`,
              }}
            >
              <img
                src={photo}
                alt={`Instagram ${i + 1}`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: 0.9,
                }}
                onMouseOver={(e) => {
                  (e.target as HTMLImageElement).style.opacity = "1";
                }}
                onMouseOut={(e) => {
                  (e.target as HTMLImageElement).style.opacity = "0.9";
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `linear-gradient(135deg, ${accentColor}20, transparent)`,
                  pointerEvents: "none",
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Follow Button */}
        <motion.button
          whileHover={{ scale: 1.03, boxShadow: `0 0 16px ${accentColor}50` }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-2 rounded text-center"
          style={{
            background: `${accentColor}20`,
            border: `1.5px solid ${accentColor}`,
            color: accentColor,
            fontSize: 9,
            fontFamily: "var(--font-body,'Rajdhani',sans-serif)",
            cursor: "pointer",
            fontWeight: 700,
            letterSpacing: "0.08em",
          }}
        >
          INSTAGRAM ANSEHEN
        </motion.button>
      </motion.div>
    </div>
  );
}
