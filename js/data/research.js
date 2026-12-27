// Four-layer research stack shown on research.html.
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.research = {
  intro: "MChecklab builds a unified verification stack from core algorithms to automated agents.",
  figure: {
    src: "assets/arch-lab-overview.svg",
    alt: "MChecklab four-layer research stack: Algorithms, SAT Solvers & Model Checkers, Verification Applications, and Agent",
    caption: "MChecklab four-layer research stack.",
    lineart: true
  },
  tiers: [
    {
      num: "01",
      label: "Foundation",
      title: "Algorithms",
      summary: "Core proof and bug-finding algorithms that power our solvers and checkers.",
      items: [
        { name: "IC3 / PDR", note: "Inductive generalization" },
        { name: "CAR", note: "Complementary approximate reachability" },
        { name: "Lemma Learning", note: "i-Good lemmas, Lemma Forest" },
        { name: "Temporal Logics", note: "LTL, LTLf, MLTL" }
      ],
      links: [{ label: "Publications", url: "publications.html", internal: true }]
    },
    {
      num: "02",
      label: "Engines",
      title: "SAT Solvers & Model Checkers",
      summary: "High-performance reasoning engines implementing our core algorithms.",
      items: [
        { name: "SAT Solvers", note: "CDCL, unsat cores & heuristics" },
        { name: "Carat", note: "formerly SimpleCAR / SuperCAR · HWMCC'24 & '25 #3" },
        { name: "Aalta / Aaltaf / MLTLsat", note: "Temporal logic satisfiability" }
      ],
      links: [
        { label: "Carat", url: "tools/carat.html", internal: true },
        { label: "Artifacts", url: "artifacts.html", internal: true }
      ]
    },
    {
      num: "03",
      label: "Applications",
      title: "Verification Applications",
      summary: "Applying model checking engines to real-world software, contracts, and hardware.",
      items: [
        { name: "C2Btor", note: "C verification · 🏆 SV-COMP 2027 #5" },
        { name: "SmartMC", note: "Smart contract verification" },
        { name: "C2Verilog", note: "C ↔ Verilog equivalence" }
      ],
      links: [
        { label: "C2Btor", url: "tools/c2btor.html", internal: true },
        { label: "SmartMC", url: "tools/smartmc.html", internal: true }
      ]
    },
    {
      num: "04",
      label: "Agent",
      title: "Automated Verification & Agent Safety",
      summary: "Bridging AI agents with formal tools for higher automation and verifiable safety.",
      items: [
        { name: "Automated Verification", note: "Spec synthesis & proof loops" },
        { name: "Agent Safety", note: "Safety checking & runtime guarding" }
      ],
      links: [
        { label: "Verification Agent", url: "tools/agent-verifier.html", internal: true }
      ]
    }
  ]
};
