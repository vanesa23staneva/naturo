import { BuildingPage, BuildingConfig } from "../BuildingPage";

const config: BuildingConfig = {
  id: "cafe",
  name: "NATURO CAFÉ",
  subtitle: "Premium-Strandcafé",
  color: "#f97316",
  icon: "☕",
  description:
    "NATURO CAFÉ ist ein Premium-Café direkt am Ozean, wo jeder Morgen mit aromatischem Single-Origin-Kaffee und frischer Bäckerei beginnt. Raumhohe Panoramafenster geben das Gefühl, vollständig mit dem Meer zu verschmelzen.",
  stats: [
    { label: "Gesamtinvestition", value: "$6.900", change: "+9,8%",  color: "#f97316" },
    { label: "Monatl. ROI",       value: "€740",   change: "+25%",   color: "#10b981" },
    { label: "Portfoliowert",     value: "$9.800",  change: "+14,1%", color: "#00d4ff" },
  ],
  nftListings: [
    { id: "#5501", price: "$280", roiEur: "33,60 €", roiPct: "+15%", yield: "560",  available: "20/30" },
    { id: "#5502", price: "$280", roiEur: "33,60 €", roiPct: "+15%", yield: "—",    available: "25/30" },
    { id: "#5503", price: "$280", roiEur: "33,60 €", roiPct: "+11%", yield: "9%",   available: "30/30" },
  ],
  nftPhases: [
    { phase: 1, price: "$160", minNFT: "Min. #500", mintDate: "$270 USD", color: "#f97316" },
    { phase: 2, price: "$205", minNFT: "Min. 80%",  mintDate: "$-30 USD", color: "#10b981" },
    { phase: 3, price: "$285", minNFT: "Min. 180%", mintDate: "$-340 €",  color: "#fbbf24" },
    { phase: 4, price: "$285", minNFT: "Min. 172%", mintDate: "$-190 €",  color: "$8b5cf6" },
    { phase: 5, price: "$340", minNFT: "Min. 120%", mintDate: "$-320 €",  color: "#f43f5e" },
  ],
  proposals: [
    { id: 1, title: "Saisonale Karte – Sommer 2026", yes: 74, no: 26, status: "Aktiv"      },
    { id: 2, title: "Kaffee-Workshops einführen",     yes: 82, no: 18, status: "Angenommen" },
    { id: 3, title: "Lieferservice am Strand",        yes: 63, no: 37, status: "Aktiv"      },
  ],
  chartData: [
    { m: "Jan", v: 5900 }, { m: "Feb", v: 6400 }, { m: "Mär", v: 7000 },
    { m: "Apr", v: 7800 }, { m: "Mai", v: 8700 }, { m: "Jun", v: 9800 },
  ],
};

interface Props { onBack: () => void }

export function CafePage({ onBack }: Props) {
  return <BuildingPage config={config} onBack={onBack} />;
}
