// ============================================================
// BUILTATHON 2026 — Centralized Event Data (E-CELL BIET)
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
  paymentUpiId: "tanmaych1105@oksbi", // confirmed
  maxTeamSize: 4,
};

export const hero = {
  eyebrow: "E-CELL BIET",
  title: "BUILTATHON",
  year: "2026",
  tagline: "BUILD. CONNECT. IMPACT.",
  primaryCTA: "REGISTER YOUR TEAM",
  secondaryCTA: "EXPLORE THE MISSION",
};

export const navigation = {
  items: [
    { label: "MISSION", href: "#mission" },
    { label: "TRACKS", href: "#powers" },
    { label: "TEAM", href: "#earth001" },
    { label: "TIMELINE", href: "#timeline" },
    { label: "JUDGES", href: "#judges" },
    { label: "PRIZES", href: "#prizes" },
  ],
  login: { label: "LOGIN", href: "#login" },
  primaryCTA: { label: "REGISTER", href: "/register" },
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

// ---- TRACKS (8 tracks per specification) ----
export const tracks = [
  {
    id: "mind",
    title: "MIND",
    category: "AI/ML",
    description:
      "Build intelligent solutions using machine learning, deep learning, and AI to solve real-world problems.",
    icon: "🧠",
    accent: "#E31B23",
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

// ---- TIMELINE (7 milestones per specification #10) ----
export const timeline = [
  {
    id: "registration",
    label: "REGISTRATION",
    sublabel: "Open to all student & innovator teams",
    status: "active",
  },
  {
    id: "team_formation",
    label: "TEAM FORMATION",
    sublabel: "Assemble your squad & cross-domain talent",
    status: "upcoming",
  },
  {
    id: "build",
    label: "BUILD",
    sublabel: "48 continuous hours of creation",
    status: "upcoming",
  },
  {
    id: "submission",
    label: "SUBMISSION",
    sublabel: "Code & project artifact submission window",
    status: "upcoming",
  },
  {
    id: "pitch",
    label: "PITCH",
    sublabel: "Live demo & deck presentation",
    status: "upcoming",
  },
  {
    id: "judging",
    label: "JUDGING",
    sublabel: "Expert panel evaluation & scoring",
    status: "upcoming",
  },
  {
    id: "results",
    label: "RESULTS",
    sublabel: "Winner ceremony & bounty rewards",
    status: "upcoming",
  },
];

// ---- JUDGES (real data only — empty array uses ANNOUNCING SOON per spec) ----
export const judges = [];

// ---- TEAM ROLES (for Earth-001 / Assemble Team section) ----
export const teamRoles = [
  { id: "ai", label: "AI", sublabel: "ML / Data Engineer", icon: "🧠" },
  { id: "code", label: "CODE", sublabel: "Full-Stack Developer", icon: "💻" },
  { id: "product", label: "PRODUCT", sublabel: "Product Manager", icon: "📋" },
  { id: "design", label: "DESIGN", sublabel: "UI/UX Specialist", icon: "🎨" },
  { id: "vision", label: "VISION", sublabel: "Entrepreneur / FinTech", icon: "👁" },
];
