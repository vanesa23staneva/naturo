import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { StarField } from "./components/StarField";
import { AIVoiceWidget } from "./components/AIVoiceWidget";
import { LoginModal } from "./components/LoginModal";
import { LandingPage } from "./components/LandingPage";
import { PhasePage } from "./components/PhasePage";
import { DashboardNFTPage } from "./components/pages/DashboardNFTPage";
import { PayoutPage } from "./components/pages/PayoutPage";
import { EcoResortPage } from "./components/pages/EcoResortPage";
import { LifestylePage } from "./components/pages/LifestylePage";
import { LoungePage } from "./components/pages/LoungePage";
import { OrutanPage } from "./components/pages/OrutanPage";
import { CafeNaturoPurePage } from "./components/pages/CafeNaturoPurePage";

type Page = "landing" | "phase" | "dashboard-nft" | "payout" | "ecoresort" | "lifestyle" | "lounge" | "orutan" | "cafe";

export default function App() {
  const [page, setPage] = useState<Page>("landing");
  const [walletConnected, setWalletConnected] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  const handleEnterBuilding = (id: string) => setPage(id as Page);
  const handleBack = () => setPage("landing");
  const handleBackToPhase = () => setPage("phase");

  const slide = {
    initial: { opacity: 0, scale: 0.96, filter: "blur(8px)" },
    animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
    exit:    { opacity: 0, scale: 1.04, filter: "blur(4px)" },
    transition: { duration: 0.7, ease: "easeOut" },
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden" style={{ background: "#010608" }}>
      <StarField />
    

      <AIVoiceWidget />
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} onLogin={() => setWalletConnected(true)} />

      <AnimatePresence mode="wait">
        {page === "landing" && (
          <motion.div key="landing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.04, filter: "blur(4px)" }} transition={{ duration: 0.6 }} className="relative" style={{ zIndex: 5 }}>
            <LandingPage
              onEnterBuilding={handleEnterBuilding}
              onConnectWallet={() => walletConnected ? setWalletConnected(false) : setLoginOpen(true)}
              walletConnected={walletConnected}
              onSelectPhase={() => setPage("phase")}
            />
          </motion.div>
        )}

        {page === "phase" && (
          <motion.div key="phase" {...slide} className="relative" style={{ zIndex: 5 }}>
            <PhasePage
              onBack={handleBack}
              onNavigate={(p) => setPage(p as Page)}
            />
          </motion.div>
        )}

        {page === "dashboard-nft" && (
          <motion.div key="dashboard-nft" {...slide} className="relative" style={{ zIndex: 5 }}>
            <DashboardNFTPage onBack={handleBackToPhase} onGoHome={handleBack} />
          </motion.div>
        )}

        {page === "payout" && (
          <motion.div key="payout" {...slide} className="relative" style={{ zIndex: 5 }}>
            <PayoutPage onBack={handleBackToPhase} onGoHome={handleBack} />
          </motion.div>
        )}

        {page === "ecoresort" && (
          <motion.div key="ecoresort" {...slide} className="relative" style={{ zIndex: 5 }}>
            <EcoResortPage onBack={handleBack} />
          </motion.div>
        )}

        {page === "lifestyle" && (
          <motion.div key="lifestyle" {...slide} className="relative" style={{ zIndex: 5 }}>
            <LifestylePage onBack={handleBack} />
          </motion.div>
        )}

        {page === "lounge" && (
          <motion.div key="lounge" {...slide} className="relative" style={{ zIndex: 5 }}>
            <LoungePage onBack={handleBack} />
          </motion.div>
        )}

        {page === "orutan" && (
          <motion.div key="orutan" {...slide} className="relative" style={{ zIndex: 5 }}>
            <OrutanPage onBack={handleBack} />
          </motion.div>
        )}

        {page === "cafe" && (
          <motion.div key="cafe" {...slide} className="relative" style={{ zIndex: 5 }}>
            <CafeNaturoPurePage onBack={handleBack} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
