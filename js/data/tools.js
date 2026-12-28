// Flagship tools (each gets a dedicated page at tools/<id>.html) and other tools.
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.flagshipTools = [
  {
    id: "carat",
    page: "tools/carat.html",
    icon: "assets/icons/master-ball.svg",
    name: "Carat",
    category: "Model Checker",
    tagline: "Bit- and word-level hardware model checker (formerly SimpleCAR / SuperCAR).",
    summary: "Bit- and word-level hardware model checker with native BTOR2 arrays, IC3/PDR, CAR, and WLBMC.",
    shortAwards: [
      "🥉 HWMCC'25 #3 (Bronze Medal)",
      "🥉 HWMCC'24 #3 (Bronze Medal)"
    ],
    paperLinks: [
      { label: "TCAD 2026", url: "https://github.com/youyusama/Carat" },
      { label: "CAV 2024", url: "https://doi.org/10.1007/978-3-031-65627-9_12" },
      { label: "TCAD 2023", url: "https://doi.org/10.1109/TCAD.2023.3236272" },
      { label: "CAV 2023", url: "https://doi.org/10.1007/978-3-031-37703-7_14" },
      { label: "CAV 2018", url: "https://doi.org/10.1007/978-3-319-96142-2_5" },
      { label: "ICCAD 2017", url: "https://arxiv.org/pdf/1611.04946" }
    ],
    links: [
      { label: "GitHub", url: "https://github.com/youyusama/Carat" },
      { label: "SuperCAR (HWMCC'24)", url: "https://github.com/lijwen2748/hwmcc24" },
      { label: "SimpleCAR (legacy)", url: "https://github.com/lijwen2748/simplecar" }
    ],
    awards: [
      {
        isAward: true,
        text: "🥉 HWMCC'25: 3rd Place (Bronze Medal), Bit-Level Safety Track (SuperCAR, certified results)."
      },
      {
        isAward: true,
        text: "🥉 HWMCC'24: 3rd Place (Bronze Medal), Bit-Level Safety Track (SuperCAR)."
      }
    ],
    overview:
      "Carat is a bit- and word-level hardware model checker built on the SimpleCAR and SuperCAR lineage, maintained by Yechuan Xia at MChecklab. With native BTOR2 array support, it preserves symbolic array accesses as read and write operations and combines optimized IC3/PDR, Complementary Approximate Reachability (CAR), and word-level bounded model checking (WLBMC).",
    architecture: {
      description:
        "Carat integrates multiple word-level and bit-level model checking engines behind a unified transition-system interface.",
      figure: null,
      components: [
        "Native Array Support — keeps symbolic array reads/writes at word level without eager blasting.",
        "IC3 / PDR Engines — incorporates i-good lemma search (CAV 2023) and Lemma Forest active learning (IEEE TCAD 2026).",
        "CAR Engine — complementary over- and under-approximate reachability for simultaneous proof and bug finding.",
        "Word-Level BMC (WLBMC) — complements IC3 on deep violation tasks."
      ]
    },
    updates: [
      {
        date: "2026",
        text: "📄 Lemma Forest: Active Learning for IC3 published in IEEE TCAD (2026).",
        links: [{ label: "GitHub", url: "https://github.com/youyusama/Carat" }]
      },
      {
        date: "2025",
        text: "🥉 SuperCAR won 3rd Place (Bronze Medal) in the HWMCC'25 Bit-Level Safety Track (255 certified benchmarks solved)."
      },
      {
        date: "2024",
        text: "🥉 SuperCAR won 3rd Place (Bronze Medal) in the HWMCC'24 Bit-Level Safety Track.",
        links: [{ label: "GitHub", url: "https://github.com/lijwen2748/hwmcc24" }]
      }
    ],
    relatedPapers: [
      {
        title: "Lemma Forest: Active Learning for IC3",
        meta: "H. Zhu, R. Fang, Y. Xia, J. Xu, M. Chen, J. Li, G. Pu — IEEE TCAD 2026",
        links: [{ label: "Artifact", url: "https://github.com/youyusama/Carat" }]
      },
      {
        title: "Avoiding the Shoals – A New Approach to Liveness Checking",
        meta: "Y. Xia, A. Cimatti, A. Griggio, J. Li — CAV 2024",
        links: [
          { label: "DOI", url: "https://doi.org/10.1007/978-3-031-65627-9_12" },
          { label: "Artifact", url: "https://zenodo.org/records/10949826" }
        ]
      },
      {
        title: "Accelerate Safety Model Checking Based on Complementary Approximate Reachability",
        meta: "X. Zhang, S. Xiao, Y. Xia, J. Li, M. Chen, G. Pu — IEEE TCAD 2023",
        links: [{ label: "DOI", url: "https://doi.org/10.1109/TCAD.2023.3236272" }]
      },
      {
        title: "Searching for i-Good Lemmas to Accelerate Safety Model Checking",
        meta: "Y. Xia, A. Becchi, A. Cimatti, A. Griggio, J. Li, G. Pu — CAV 2023",
        links: [{ label: "DOI", url: "https://doi.org/10.1007/978-3-031-37703-7_14" }]
      },
      {
        title: "SimpleCAR: An Efficient Bug-Finding Tool Based on Approximate Reachability",
        meta: "J. Li, R. Dureja, G. Pu, K. Y. Rozier, M. Y. Vardi — CAV 2018",
        links: [
          { label: "DOI", url: "https://doi.org/10.1007/978-3-319-96142-2_5" },
          { label: "Artifact", url: "https://github.com/lijwen2748/simplecar" }
        ]
      },
      {
        title: "Safety Model Checking with Complementary Approximations",
        meta: "J. Li, S. Zhu, Y. Zhang, G. Pu, M. Y. Vardi — ICCAD 2017",
        links: [
          { label: "PDF", url: "https://arxiv.org/pdf/1611.04946" },
          { label: "arXiv", url: "https://arxiv.org/abs/1611.04946" },
          { label: "DOI", url: "https://doi.org/10.1109/ICCAD.2017.8203765" },
          { label: "Artifact", url: "https://github.com/lijwen2748/CARchecker" }
        ]
      }
    ]
  },
  {
    id: "c2btor",
    page: "tools/c2btor.html",
    icon: "assets/icons/ultra-ball.svg",
    name: "C2Btor",
    category: "Program Verification",
    tagline: "Verifying C programs via hardware model checking.",
    summary: "Verifies C program safety assertions via word-level BTOR2 hardware model checking and witness validation.",
    shortAwards: [
      "🏆 SV-COMP 2027 #5 (C.ReachSafety)"
    ],
    paperLinks: [
      { label: "SV-COMP 2027", url: "https://sv-comp.sosy-lab.org/2027/results/results-verified/" },
      { label: "arXiv 2026", url: "https://arxiv.org/pdf/2607.17622" }
    ],
    links: [
      { label: "GitHub", url: "https://github.com/westtide/C2Btor/tree/svcomp27" },
      { label: "SV-COMP 2027 Results", url: "https://sv-comp.sosy-lab.org/2027/results/results-verified/" },
      { label: "arXiv", url: "https://arxiv.org/abs/2607.17622" },
      { label: "Zenodo", url: "https://zenodo.org/records/24309220" }
    ],
    awards: [
      {
        isAward: true,
        text: "🏆 SV-COMP 2027: Ranked 5th in C.ReachSafety."
      },
      {
        text: "✨ Handles real-world C features including floating-point arithmetic and non-local control flow (longjmp)."
      }
    ],
    overview:
      "C2Btor is an open-source C program verifier that brings hardware model checking to software safety verification. Given a C program with assertions, it builds a word-level BTOR2 model and leverages hardware model checkers to prove safety or find counterexamples, with independent witness validation for bugs.",
    overviewFigure: {
      src: "assets/arch-c2btor.svg",
      alt: "C2Btor verification workflow from C program through GOTO-IR and BTOR2 model to hardware model checkers, violation witness replay, and independent validation",
      caption: "Fig. 1. C2Btor workflow (from the SV-COMP 2027 paper).",
      lineart: true
    },
    architecture: {
      description: "Key capabilities of C2Btor:",
      figure: null,
      components: [
        "End-to-End C Verification — checks assertion-based reachability safety properties in C programs.",
        "Broad Language Coverage — supports scalar/aggregate types, pointers, floating-point arithmetic, and non-local control flow (longjmp).",
        "Flexible Backends — uses Carat (IC3, WLBMC, IC3-all) by default, and also works with Pono, AVR, SimpleCAR, ABC, and rIC3.",
        "Checkable Witnesses — replays counterexamples to produce violation witnesses (v2.1) for independent validators."
      ]
    },
    resultsTable: {
      caption: "Table 1. Summary of C2Btor's correct results in SV-COMP 2027 (C.ReachSafety).",
      headers: ["Expected verdict", "#tasks", "#solved", "IC3 (200 s)", "WLBMC (100 s)", "IC3-all (600 s)"],
      rows: [
        ["true", "11,606", "7,648", "7,453", "0", "195"],
        ["false", "3,362", "1,467", "1,230", "98", "139"],
        ["Total", "14,968", "9,115", "8,683", "98", "334"]
      ],
      note: "Source: C2Btor SV-COMP 2027 paper and official results."
    },
    updates: [
      {
        date: "2026",
        text: "🏆 SV-COMP 2027: Ranked 5th in C.ReachSafety. Artifact archive published on Zenodo.",
        links: [
          { label: "Results", url: "https://sv-comp.sosy-lab.org/2027/results/results-verified/" },
          { label: "Zenodo", url: "https://zenodo.org/records/24309220" }
        ]
      },
      {
        date: "2026",
        text: "📄 Preprint released: \"BTOR2-Based C Program Verification via Hardware Model Checking\" (arXiv:2607.17622).",
        links: [{ label: "arXiv", url: "https://arxiv.org/abs/2607.17622" }]
      }
    ],
    relatedPapers: [
      {
        title: "C2Btor: Verifying C Programs via Hardware Model Checking",
        meta: "X. Zhang, R. Fang, Z. Bao, Y. Xia, J. Li, G. Pu — SV-COMP 2027 Competition Contribution",
        links: [
          { label: "Results", url: "https://sv-comp.sosy-lab.org/2027/results/results-verified/" },
          { label: "Artifact", url: "https://zenodo.org/records/24309220" },
          { label: "Code", url: "https://github.com/westtide/C2Btor/tree/svcomp27" }
        ]
      },
      {
        title: "BTOR2-Based C Program Verification via Hardware Model Checking",
        meta: "X. Zhang, R. Fang, Z. Bao, Y. Xia, J. Li, G. Pu — arXiv:2607.17622, 2026",
        links: [
          { label: "PDF", url: "https://arxiv.org/pdf/2607.17622" },
          { label: "arXiv", url: "https://arxiv.org/abs/2607.17622" },
          { label: "Artifact", url: "https://zenodo.org/records/24309220" },
          { label: "Code", url: "https://github.com/westtide/C2Btor/tree/svcomp27" }
        ]
      }
    ]
  },
  {
    id: "smartmc",
    page: "tools/smartmc.html",
    icon: "assets/icons/great-ball.svg",
    name: "SmartMC",
    category: "Smart Contract Verification",
    tagline: "Model checking for Solidity contracts",
    summary: "Checks whether assertions in Solidity contracts hold across transaction sequences of any length.",
    shortAwards: [],
    paperLinks: [],
    links: [
      { label: "GitHub", url: "https://github.com/ppdd12/SmartMC" },
      { label: "Download Core (Linux x86_64)", url: "https://github.com/ppdd12/SmartMC/raw/refs/heads/main/SmartMC-linux-x86_64.zip" }
    ],
    awards: [],
    overview:
      "SmartMC verifies safety properties of smart contracts written in a subset of Solidity. For example, can repeated calls to a token contract push the total supply above its cap? Starting at deployment, SmartMC tracks how each transaction changes the contract’s state. It can prove that an assertion holds in the model without setting a limit on the number of transactions.",
    overviewFigure: {
      src: "assets/arch-smartmc.png",
      alt: "A Solidity contract is translated into a GOTO program and then a BTOR2 model. Each property gets a reduced model and its own verification result.",
      caption: "SmartMC builds one transition system for the contract, then reduces it separately for each property.",
      fullSize: true
    },
    architecture: {
      description: "SmartMC checks each property in three stages.",
      components: [
        "The frontend combines the contract with a driver that runs the constructor once and models subsequent transactions.",
        "The backend encodes the contract in BTOR2 and uses abstraction, slicing and simplification to reduce the model for each property.",
        "SmartMC runs rIC3, Pono and SimpleCAR on the reduced models. It checks candidate counterexamples before reporting a violation."
      ]
    },
    verdicts: [
      { label: "SAFE", text: "SmartMC has proved the property in the model. For an assertion, it also confirms that execution can reach it." },
      { label: "UNSAFE", text: "SmartMC has confirmed a counterexample that violates the property." },
      { label: "UNKNOWN", text: "SmartMC could neither establish the property nor confirm a counterexample." }
    ],
    updates: [],
    relatedPapers: []
  },
  {
    id: "agent-verifier",
    page: "tools/agent-verifier.html",
    icon: "assets/icons/poke-ball.svg",
    name: "Formal Verification Agent",
    category: "Agent & Formal Verification",
    tagline: "Combining LLM-based agents with formal verification engines.",
    summary: "Combines autonomous/LLM agents with model checkers and solvers for automated verification and safety.",
    shortAwards: [],
    paperLinks: [],
    links: [],
    awards: [
      {
        text: "Awards and benchmark highlights to be added (edit js/data/tools.js).",
        isPlaceholder: true
      }
    ],
    overview:
      "Our Formal Verification Agent line explores integrating autonomous/LLM-based agents with formal verification tools (such as model checkers and SAT/SMT solvers) to improve automation, proof decomposition, and verifiable safety guarantees.",
    architecture: {
      description:
        "Describe the agent–checker loop here: how the agent interprets verification goals or proof bottlenecks, synthesizes helper invariants/sub-goals, calls backend verifiers, and validates outcomes rigorously.",
      figure: null,
      components: [
        "Task & Specification Interface — to be updated.",
        "Agent Planning & Decomposition Loop — to be updated.",
        "Verifier / Solver Tooling Layer — to be updated.",
        "Safety Guard & Soundness Check — to be updated."
      ]
    },
    updates: [
      {
        date: "2026",
        text: "Tool page created. Add releases, case studies, and evaluation results here.",
        isPlaceholder: true
      }
    ],
    relatedPapers: []
  }
];

window.SITE_DATA.otherTools = [
  {
    name: "C2Verilog",
    desc: "Equivalence verification tool between C programs and Verilog hardware designs.",
    url: ""
  },
  {
    name: "SuperCAR",
    desc: "Parallel hardware safety model checker — HWMCC'24 & HWMCC'25 Bronze Medal (3rd place, Bit-Level Safety Track).",
    url: "https://github.com/lijwen2748/hwmcc24"
  },
  {
    name: "CARchecker",
    desc: "Hardware safety model checker implementing the Complementary Approximate Reachability (CAR) algorithm. (ICCAD 2017)",
    url: "https://github.com/lijwen2748/CARchecker"
  },
  {
    name: "SimpleCAR",
    desc: "Predecessor of Carat — lightweight bug-finding and safety checking tool based on approximate reachability. (CAV 2018)",
    url: "https://github.com/lijwen2748/simplecar"
  },
  {
    name: "Aalta",
    desc: "SAT-based LTL satisfiability checker and LTL-to-Büchi translation tool.",
    url: "https://github.com/lijwen2748/aalta"
  },
  {
    name: "Aaltaf",
    desc: "SAT-based satisfiability checker for Linear Temporal Logic on finite traces (LTLf).",
    url: "https://github.com/lijwen2748/aaltaf"
  },
  {
    name: "MLTLsat",
    desc: "Satisfiability checking artifact for Mission-Time LTL (MLTL).",
    url: "https://github.com/lijwen2748/mltlsat"
  }
];
