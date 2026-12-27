// Lab news & announcements (prepend new items at the top).
// Supported tags: "Award", "Tool", "Paper".
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.news = [
  {
    date: "2026",
    tag: "Award",
    highlight: "award",
    text: "🏆 C2Btor ranked 5th in C.ReachSafety at SV-COMP 2027!",
    links: [
      { label: "Details", url: "tools/c2btor.html", internal: true },
      { label: "Results", url: "https://sv-comp.sosy-lab.org/2027/results/results-verified/" },
      { label: "GitHub", url: "https://github.com/westtide/C2Btor/tree/svcomp27" }
    ]
  },
  {
    date: "2026",
    tag: "Tool",
    text: "🛠️ Carat: bit- and word-level hardware model checker (formerly SimpleCAR / SuperCAR).",
    links: [
      { label: "Details", url: "tools/carat.html", internal: true },
      { label: "GitHub", url: "https://github.com/youyusama/Carat" }
    ]
  },
  {
    date: "2025",
    tag: "Award",
    highlight: "award",
    text: "🥉 SuperCAR (Carat lineage) won 3rd Place (Bronze Medal) at HWMCC'25 (Bit-Level Safety Track)!",
    links: [
      { label: "Details", url: "tools/carat.html", internal: true }
    ]
  },
  {
    date: "2025",
    tag: "Paper",
    text: "📄 Paper \"Diagnosing Performance Differences in Model Checkers\" accepted at ASE 2025.",
    links: [{ label: "DOI", url: "https://doi.org/10.1109/ASE63991.2025.00019" }]
  },
  {
    date: "2025",
    tag: "Paper",
    text: "📄 Paper \"Accelerating CAR-Based Model-Checking with Multiple Unsatisfiable Cores\" published at SPIN 2025.",
    links: [{ label: "DOI", url: "https://doi.org/10.1007/978-3-032-06847-7_5" }]
  },
  {
    date: "2025",
    tag: "Paper",
    text: "📄 Paper \"Revisiting Assumptions Ordering in CAR-Based Model Checking\" published in IEEE TCAD.",
    links: [
      { label: "PDF", url: "https://arxiv.org/pdf/2411.00026" },
      { label: "DOI", url: "https://doi.org/10.1109/TCAD.2025.3551658" }
    ]
  },
  {
    date: "2024",
    tag: "Award",
    highlight: "award",
    text: "🥉 SuperCAR (Carat lineage) won 3rd Place (Bronze Medal) at HWMCC'24 (Bit-Level Safety Track)!",
    links: [
      { label: "Details", url: "tools/carat.html", internal: true },
      { label: "GitHub", url: "https://github.com/lijwen2748/hwmcc24" }
    ]
  },
  {
    date: "2023",
    tag: "Paper",
    text: "📄 Paper \"Searching for i-Good Lemmas to Accelerate Safety Model Checking\" published at CAV 2023.",
    links: [{ label: "DOI", url: "https://doi.org/10.1007/978-3-031-37703-7_14" }]
  }
];
