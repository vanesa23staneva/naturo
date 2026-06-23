import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Props {
  open: boolean;
  onClose: () => void;
  onLogin: () => void;
}

export function LoginModal({ open, onClose, onLogin }: Props) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [step, setStep] = useState<"main" | "email" | "phone">("main");

  const handleSocial = (provider: string) => {
    console.log("Login with", provider);
    onLogin();
    onClose();
  };

  const handleEmail = () => {
    if (email) { onLogin(); onClose(); }
  };

  const handleWallet = () => { onLogin(); onClose(); };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)", backdropFilter: "blur(4px)", zIndex: 2000 }}
          />

          {/* Centering wrapper */}
          <div style={{ position: "fixed", inset: 0, zIndex: 2001, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.93, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: -20 }}
            transition={{ type: "spring", damping: 24, stiffness: 300 }}
            style={{
              pointerEvents: "all",
              width: "min(400px, calc(100vw - 32px))",
              background: "#111118",
              borderRadius: 18,
              border: "1px solid rgba(255,255,255,0.09)",
              boxShadow: "0 32px 80px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.04)",
              padding: "28px 24px 24px",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 style={{ fontFamily: "var(--font-display,'Orbitron',sans-serif)", fontSize: 16, fontWeight: 700, color: "#fff", margin: 0, letterSpacing: "0.04em" }}>
                Sign in
              </h2>
              <motion.button
                onClick={onClose}
                whileHover={{ scale: 1.12, color: "rgba(255,255,255,0.7)" }}
                whileTap={{ scale: 0.9 }}
                style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.3)", fontSize: 18, lineHeight: 1, padding: 4 }}
              >✕</motion.button>
            </div>

            {/* Social buttons */}
            <div className="flex gap-3 mb-5">
              {[
                { label: "Google", icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                )},
                { label: "Apple", icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                )},
                { label: "Facebook", icon: (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                )},
              ].map(({ label, icon }) => (
                <motion.button
                  key={label}
                  onClick={() => handleSocial(label)}
                  whileHover={{ scale: 1.06, background: "rgba(255,255,255,0.1)" }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    flex: 1, height: 44, borderRadius: 10,
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "background 0.15s",
                  }}
                  title={label}
                >
                  {icon}
                </motion.button>
              ))}
            </div>

            {/* Email */}
            <div className="flex items-center mb-3" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "0 14px" }}>
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleEmail()}
                style={{
                  flex: 1, background: "none", border: "none", outline: "none",
                  color: "#fff", fontSize: 13, padding: "12px 0",
                  fontFamily: "var(--font-body,'Rajdhani',sans-serif)",
                  "::placeholder": { color: "rgba(255,255,255,0.3)" },
                } as React.CSSProperties}
              />
              <motion.button
                onClick={handleEmail}
                whileHover={{ scale: 1.1, color: "#fff" }}
                whileTap={{ scale: 0.9 }}
                style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.4)", fontSize: 16, padding: "0 0 0 8px" }}
              >→</motion.button>
            </div>

            {/* Phone */}
            <div className="flex items-center mb-3" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "0 14px" }}>
              <span style={{ color: "rgba(255,255,255,0.35)", fontSize: 15, marginRight: 8 }}>📱</span>
              <input
                type="tel"
                placeholder="Phone number"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                style={{
                  flex: 1, background: "none", border: "none", outline: "none",
                  color: "#fff", fontSize: 13, padding: "12px 0",
                  fontFamily: "var(--font-body,'Rajdhani',sans-serif)",
                } as React.CSSProperties}
              />
            </div>

            {/* Passkey */}
            <motion.button
              onClick={() => { onLogin(); onClose(); }}
              whileHover={{ background: "rgba(255,255,255,0.09)", borderColor: "rgba(255,255,255,0.2)" }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center gap-3 mb-4"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 10, padding: "12px 14px", cursor: "pointer",
                transition: "background 0.15s, border-color 0.15s",
              }}
            >
              <span style={{ fontSize: 15 }}>🔑</span>
              <span style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 13, color: "rgba(255,255,255,0.7)" }}>Passkey</span>
            </motion.button>

            {/* OR divider */}
            <div className="flex items-center gap-3 mb-4">
              <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.08)" }} />
              <span style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 11, color: "rgba(255,255,255,0.25)", letterSpacing: "0.08em" }}>OR</span>
              <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.08)" }} />
            </div>

            {/* Connect Wallet */}
            <motion.button
              onClick={handleWallet}
              whileHover={{ scale: 1.02, borderColor: "rgba(0,212,255,0.5)", boxShadow: "0 0 16px rgba(0,212,255,0.15)" }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center gap-3 mb-5"
              style={{
                background: "rgba(0,212,255,0.06)",
                border: "1px solid rgba(0,212,255,0.25)",
                borderRadius: 10, padding: "12px 14px", cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              <span style={{ fontSize: 16 }}>🔗</span>
              <span style={{ fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 13, color: "#00d4ff" }}>Connect a Wallet</span>
            </motion.button>

            {/* Footer */}
            <p style={{ textAlign: "center", fontFamily: "var(--font-body,'Rajdhani',sans-serif)", fontSize: 10, color: "rgba(255,255,255,0.2)", margin: 0 }}>
              Powered by <span style={{ color: "rgba(255,255,255,0.4)", fontWeight: 600 }}>NĀTURO</span> Waltonix
            </p>
          </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
