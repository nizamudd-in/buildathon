// ============================================================
// BUILTATHON 2026 — Centralized Event Data
// All sections import from this single source of truth.
// DO NOT hardcode values in individual components.
// ============================================================

export const event = {
  name: "BUILTATHON",
  year: "2026",
  organization: "E-CELL BIET",
  tagline: "BUILD. CONNECT. IMPACT.",
  registrationFee: 100, // ₹ per team — confirmed
  currency: "INR",
  paymentMethod: "UPI",
  paymentUpiId: "tanmaych1105@oksbi", // confirmed — do not change from the frontend
  maxTeamSize: 4, // leader + up to 3 additional members — no official limit confirmed elsewhere, adjust here if one is set
};

export const hero = {
  eyebrow: "E-CELL BIET",
  title: "BUILTATHON",
  year: "2026",
  tagline: "BUILD. CONNECT. IMPACT.",
  primaryCTA: "REGISTER",
};

export const navigation = {
  items: [
    { label: "MISSION", href: "#mission" },
    { label: "TRACKS", href: "#powers" },
    { label: "PRIZES", href: "#prizes" },
    { label: "ABOUT", href: "#about" },
  ],
  login: { label: "LOGIN", href: "#login" },
  primaryCTA: { label: "REGISTER", href: "#register" },
};

// ---- PRIZES (confirmed, do not modify) ----
export const prizes = [
  { position: "1ST", rank: 1, amount: 3000, label: "FIRST PLACE" },
  { position: "2ND", rank: 2, amount: 2000, label: "SECOND PLACE" },
  { position: "3RD", rank: 3, amount: 1000, label: "THIRD PLACE" },
];

/** Format prize amount as ₹X,XXX */
export function formatPrize(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

// ---- TRACKS (use TBD where reference is unclear) ----
export const tracks = [
  {
    id: "mind",
    title: "MIND",
    category: "AI/ML",
    description:
      "Build intelligent solutions using machine learning, deep learning, and AI to solve real-world problems.",
    icon: "🧠",
    accent: "#d71920",
  },
  {
    id: "energy",
    title: "ENERGY",
    category: "Climate",
    description:
      "Tackle climate change and energy challenges with innovative sustainable technology solutions.",
    icon: "⚡",
    accent: "#f5a623",
  },
  {
    id: "tech",
    title: "TECH",
    category: "Software",
    description:
      "Create powerful software applications that push the boundaries of what technology can do.",
    icon: "💻",
    accent: "#4fc3f7",
  },
  {
    id: "innovation",
    title: "INNOVATION",
    category: "Open Track",
    description:
      "No constraints, just solutions. Build anything that creates meaningful impact.",
    icon: "⚙️",
    accent: "#9e9e9e",
  },
  {
    id: "health",
    title: "HEALTH",
    category: "MedTech",
    description:
      "Revolutionize healthcare with digital solutions, diagnostics, and patient-centered technology.",
    icon: "🧬",
    accent: "#66bb6a",
  },
  {
    id: "connect",
    title: "CONNECT",
    category: "Social Impact",
    description:
      "Bridge gaps in society through platforms that improve communication, access, and opportunity.",
    icon: "🌐",
    accent: "#ab47bc",
  },
  {
    id: "fintech",
    title: "FINTECH",
    category: "Finance",
    description:
      "Disrupt traditional finance with accessible, transparent, and intelligent financial tools.",
    icon: "💳",
    accent: "#26a69a",
  },
  {
    id: "edu",
    title: "EDUTECH",
    category: "Education",
    description:
      "Transform how people learn with adaptive, engaging, and inclusive educational platforms.",
    icon: "📚",
    accent: "#ef5350",
  },
];

// ---- TIMELINE ----
export const timeline = [
  {
    id: "registration",
    label: "REGISTRATION",
    sublabel: "Open to all teams",
    status: "active",
  },
  {
    id: "build",
    label: "BUILD",
    sublabel: "48 hours of creation",
    status: "upcoming",
  },
  {
    id: "pitch",
    label: "PITCH",
    sublabel: "Present to judges",
    status: "upcoming",
  },
];

// ---- JUDGES (real data only — none confirmed yet) ----
export const judges = [];

// ---- TEAM ROLES (for Earth-001 section) ----
export const teamRoles = [
  { id: "ai", label: "AI", sublabel: "ML/ML Engineer", icon: "🧠" },
  { id: "code", label: "CODE", sublabel: "Developer", icon: "💻" },
  { id: "product", label: "PRODUCT", sublabel: "Manager", icon: "📋" },
  { id: "design", label: "DESIGN", sublabel: "UI/UX", icon: "🎨" },
  { id: "vision", label: "VISION", sublabel: "FinTech", icon: "👁" },
];
