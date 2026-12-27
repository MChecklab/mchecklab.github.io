// Site-wide metadata, navigation, homepage overview, and Others page content.
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.meta = {
  brand: "MChecklab",
  wordmark: "assets/mchecklab.svg",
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
    "We are a formal verification group at {university}’s School of Software Engineering, led by Professors Geguang Pu and Jianwen Li.",
    "Our first goal is to **make formal verification as routine as compilation**. After each change to a program or circuit, engineers should get a proof that the design meets its specification or a counterexample they can replay. Our second goal is to **make AI agents provably safe**. We want to guarantee that agents stay within their permissions even when they change plans or combine tools in unexpected ways.",
    "To pursue these goals, we study model checking algorithms such as IC3/PDR and build SAT solvers and automated verifiers to check larger systems in less time."
  ],
  recruitmentCallout:
    "Open positions are TBD; we welcome research and industrial collaborations",
  recruitmentLinkText: "(more info)",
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
