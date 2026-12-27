// The homepage carousel, direction links and Research page follow this order.
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.research = [
  {
    id: "ic3-pdr",
    title: "Model Checking Algorithms",
    caption: "Model Checking Algorithms (IC3/PDR, CAR)",
    summary: "We improve IC3/PDR and CAR to prove safety and find counterexamples faster.",
    image: "assets/research/ic3-pdr.webp",
    alt: "A compass draws a boundary around reachable states, leaving the error state outside.",
    items: [
      { name: "IC3/PDR", note: "Inductive generalization" },
      { name: "CAR", note: "Complementary approximate reachability" },
      { name: "Lemma Learning", note: "i-Good lemmas, Lemma Forest" },
      { name: "Carat", note: "formerly SimpleCAR / SuperCAR · HWMCC'24 & '25 #3" }
    ],
    links: [
      { label: "Carat", url: "tools/carat.html", internal: true },
      { label: "Publications", url: "publications.html", internal: true }
    ]
  },
  {
    id: "applications",
    title: "Model Checking Applications",
    summary: "We verify C programs and smart contracts, and check whether C and Verilog designs are equivalent.",
    image: "assets/research/applications.webp",
    alt: "A magnifying glass reveals a bug on a path from source code to a chip.",
    items: [
      { name: "C2Btor", note: "C program verification · SV-COMP 2027 #5" },
      { name: "SmartMC", note: "Smart contract verification" },
      { name: "C2Verilog", note: "C ↔ Verilog equivalence" }
    ],
    links: [
      { label: "C2Btor", url: "tools/c2btor.html", internal: true },
      { label: "SmartMC", url: "tools/smartmc.html", internal: true },
      { label: "Artifacts", url: "artifacts.html", internal: true }
    ]
  },
  {
    id: "sat-solvers",
    title: "SAT Solvers",
    summary: "We study how SAT solvers choose variables and learn from conflicts to narrow the search.",
    image: "assets/research/sat-solvers.webp",
    alt: "A red path through a branching search tree leads to a satisfying assignment.",
    items: [
      { name: "CDCL", note: "Conflict-driven clause learning" },
      { name: "Search", note: "Branching heuristics and unsatisfiable cores" },
      { name: "Aalta / Aaltaf / MLTLsat", note: "Satisfiability of LTL, LTLf and MLTL formulas" }
    ],
    links: [
      { label: "Publications", url: "publications.html", internal: true },
      { label: "Artifacts", url: "artifacts.html", internal: true }
    ]
  },
  {
    id: "agent-safety",
    title: "Agent Safety",
    summary: "We check agents’ plans and tool calls against safety rules before and during execution.",
    image: "assets/research/agent-safety.webp",
    alt: "A robot submits actions to a safety gate. A mechanical arm removes the rejected action.",
    items: [
      { name: "Planning", note: "Checking proposed actions against formal specifications" },
      { name: "Tool use", note: "Runtime monitoring and enforcement of safety rules" },
      { name: "Automated Verification", note: "Specification synthesis and proof search" }
    ],
    links: [
      { label: "Verification Agent", url: "tools/agent-verifier.html", internal: true }
    ]
  }
];
