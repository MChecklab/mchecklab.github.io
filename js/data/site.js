// Site-wide metadata, navigation, homepage overview, and Others page content.
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.meta = {
  brand: "MChecklab",
  labName: "Model Checking & Verification Lab",
  welcomeTitle: "Welcome to MChecklab",
  affiliation: "School of Software Engineering, East China Normal University",
  universityLogo: {
    src: "assets/ecnu-logo.svg",
    alt: "East China Normal University",
    url: "https://www.ecnu.edu.cn/"
  },
  copyrightYear: "2026",
  introParagraphs: [
    "School of Software Engineering, East China Normal University — led by Prof. Geguang Pu and Prof. Jianwen Li."
  ],
  recruitmentCallout:
    "Open positions are TBD; we welcome research and industrial collaborations",
  recruitmentLinkText: "(more info)",
  slides: [
    {
      src: "assets/arch-lab-overview.svg",
      alt: "MChecklab four-layer research stack: Algorithms, SAT Solvers & Model Checkers, Verification Applications, and Agent",
      caption: "MChecklab Research Architecture — Foundations, Core Engines & Applications",
      lineart: true
    },
    {
      src: "assets/slide-model-checking.jpg",
      alt: "Model checking illustration with INIT, opposing approximation gates, SAFE, and BUG",
      caption: "Model Checking — IC3/PDR & Complementary Approximate Reachability (CAR)",
      lineart: true
    },
    {
      src: "assets/slide-agent-safety.jpg",
      alt: "Agent safety illustration with an automaton passing actions through a G(safe) verifier arch",
      caption: "Agent Safety — Formal Checking & Runtime Guarding for Autonomous Agents",
      lineart: true
    }
  ],
  homeDirections: [
    {
      title: "Model Checking Algorithms",
      summary: "IC3/PDR, CAR (Complementary Approximate Reachability), SAT solvers, and model checking tools.",
      href: "research.html"
    },
    {
      title: "Model Checking Applications",
      summary: "C2Btor (C verification), SmartMC (smart contracts), and C2Verilog (C ↔ Verilog equivalence).",
      href: "artifacts.html"
    },
    {
      title: "Agent",
      summary: "Automated verification and agent safety.",
      href: "tools/agent-verifier.html"
    }
  ],
  homeHighlights: [
    {
      icon: "🏆",
      label: "Competition Awards",
      text: "C2Btor: SV-COMP 2027 #5 · SuperCAR: HWMCC'24 & '25 #3",
      href: "artifacts.html",
      isAward: true
    },
    {
      icon: "🛠️",
      label: "Core Tools",
      text: "Carat · C2Btor · SmartMC · C2Verilog · Verification Agent",
      href: "artifacts.html"
    },
    {
      icon: "📄",
      label: "Top-Venue Papers",
      text: "IEEE TCAD, ASE, SPIN, CAV, ICCAD, IJCAI",
      href: "publications.html"
    }
  ],
  logos: []
};

window.SITE_DATA.nav = [
  { id: "home", href: "index.html", label: "Homepage" },
  { id: "people", href: "people.html", label: "People" },
  { id: "research", href: "research.html", label: "Research" },
  { id: "artifacts", href: "artifacts.html", label: "Artifacts" },
  { id: "publications", href: "publications.html", label: "Publications" },
  { id: "others", href: "others.html", label: "Others" }
];

window.SITE_DATA.others = {
  collaboration: {
    title: "Collaboration & Open Positions",
    text: "Open positions are currently TBD. We welcome academic and industrial collaborations on model checking, formal verification, program and smart contract verification, and agent safety—feel free to reach out to Prof. Geguang Pu or Prof. Jianwen Li."
  },
  teaching: {
    title: "Teaching & Seminars",
    items: ["Course and seminar schedule to be updated."]
  }
};
