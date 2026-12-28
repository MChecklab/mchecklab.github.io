// Optional Chinese translation layer (English in js/data.js remains the source of truth).
// Any text not listed here gracefully falls back to English.

window.ZH_I18N = {
  nav: {
    home: "主页",
    people: "成员",
    research: "研究方向",
    artifacts: "工具",
    publications: "论文",
    others: "其他"
  },

  meta: {
    labName: "模型检测与验证实验室",
    welcomeTitle: "欢迎来到 MChecklab",
    affiliation: "华东师范大学 · 软件工程学院",
    universityAlt: "华东师范大学",
    introParagraphs: [
      "我们是{university}软件工程学院的形式化验证研究团队，由蒲戈光教授和李建文教授共同带领。",
      "我们的第一个目标是**让形式化验证像编译一样普及**。每次修改程序或电路后，工程师都应能得到一份系统满足规约的证明，或一个可复现的反例。第二个目标是**为自主智能体提供可证明的安全保障**。即使智能体改变计划，或以设计者未曾预料的方式组合使用多种工具，我们也希望能证明它不会越权。",
      "为此，我们研究 IC3/PDR 等模型检查算法，开发 SAT 求解器和自动化验证工具，让验证器能在更短的时间内处理更大规模的系统。"
    ],
    recruitmentCallout: "目前招生/招聘信息为 TBD，欢迎学术与产业合作",
    recruitmentLinkText: "（查看详情）"
  },

  ui: {
    News: "动态",
    "... see all News": "… 查看全部动态",
    Research: "研究方向",
    People: "成员",
    Faculty: "教师",
    Postdocs: "博士后",
    "Ph.D. Students": "博士研究生",
    "Master Students": "硕士研究生",
    "Note: Edit js/data.js to update member entries and photos.":
      "提示：直接编辑 js/data.js 即可更新成员信息与头像。",
    Artifacts: "工具",
    "Explore the verification tools and model checkers developed at MChecklab.":
      "这里汇集了 MChecklab 开发的验证工具与模型检测器。",
    "Flagship Tools": "核心工具",
    "Research Directions": "研究方向",
    "Fig.": "图",
    "Previous illustration": "上一张插图",
    "Next illustration": "下一张插图",
    "Core Tools": "核心工具",
    "Carat · C2Btor · SmartMC · C2Verilog · Verification Agent":
      "Carat · C2Btor · SmartMC · C2Verilog · 验证智能体",
    "Equivalence verification tool between C programs and Verilog hardware designs.":
      "C 和 Verilog 的等价性验证工具。",
    "IC3/PDR, CAR, LTL/LTLf reasoning, diagnostics & hardware/software applications.":
      "IC3/PDR、CAR、LTL/LTLf 推理、性能诊断与软硬件应用。",
    "Program & Smart Contract Verification": "程序与智能合约验证",
    "C2Btor (C-to-BTOR2 verification) and SmartMC for smart contract safety.":
      "C2Btor（C 程序转 BTOR2 验证）与 SmartMC 智能合约验证。",
    "Formal specifications, verification agents, and runtime guarding.":
      "形式化规约、验证智能体与运行时安全防护。",
    "SV-COMP 2027 · 5th Place": "SV-COMP 2027 · 第 5 名",
    "C2Btor ranked 5th in C.ReachSafety, powered by Carat.":
      "C2Btor 获 C.ReachSafety 第 5 名（Carat 驱动）。",
    "Carat · C2Btor · SmartMC · Formal Verification Agent":
      "Carat · C2Btor · SmartMC · 形式化验证智能体",
    "Top-Venue Papers": "代表性发表",
    "Other Tools": "其他工具",
    "← Artifacts": "← 返回工具列表",
    "Highlights & Awards": "成果与获奖",
    Overview: "简介",
    Architecture: "系统架构",
    Results: "实验结果",
    "Updates & Results": "动态与进展",
    "Related Publications": "相关论文",
    "Architecture diagram placeholder — add an image to assets/ and set flagshipTools[].architecture.figure in js/data.js.":
      "架构图占位 — 将图片放入 assets/ 并在 js/data.js 的 flagshipTools[].architecture.figure 中配置即可显示。",
    Publications: "论文",
    "Publications intro":
      "部分代表性论文。完整论文列表请参阅成员页中的教师个人主页。",
    "No entries in this category yet.": "该分类下暂无条目。",
    Copy: "复制",
    Copied: "已复制",
    Others: "其他",
    "Collaboration & Open Positions": "合作交流与招生",
    "Collab text":
      "目前暂无公开招生/招聘信息（TBD）。非常欢迎学术界与产业界就模型检测、形式化验证、程序与智能合约验证以及智能体安全等方向开展合作，欢迎联系蒲戈光教授或李建文教授。",
    "Teaching & Seminars": "课程与讨论班",
    "Course and seminar schedule to be updated.": "课程与讨论班安排待补充。",
    Links: "相关链接",
    "Prof. Geguang Pu's Homepage": "蒲戈光教授个人主页",
    "Prof. Jianwen Li's Homepage": "李建文教授个人主页",
    "FMV Lab GitHub Organization (MChecklab)": "FMV Lab GitHub 组织（MChecklab）",
    "Legacy (SimpleCAR)": "旧版仓库（SimpleCAR）",
    "Toggle color theme": "切换明暗主题",
    "Toggle menu": "切换菜单",
    "Static template inspired by": "静态模板布局参考自",
    "Details →": "详情 →",
    Details: "详情",
    ResultsLink: "成绩"
  },

  strings: {
    "Model Checking Algorithms": "模型检查算法",
    "Model Checking Algorithms (IC3/PDR, CAR)": "IC3/PDR、CAR 等模型检查算法",
    "We improve IC3/PDR and CAR to prove safety and find counterexamples faster.":
      "改进 IC3/PDR 和 CAR 算法，加快安全性证明和反例查找。",
    "A compass draws a boundary around reachable states, leaving the error state outside.":
      "圆规画出的红线将可达状态圈在里面，将错误状态留在外面。",
    "Inductive generalization": "归纳泛化",
    "Complementary approximate reachability": "互补近似可达性",
    "Lemma Learning": "引理学习",
    "i-Good lemmas, Lemma Forest": "i-Good 引理、Lemma Forest",

    "Model Checking Applications": "模型检查应用",
    "We verify C programs and smart contracts, and check whether C and Verilog designs are equivalent.":
      "验证 C 程序和智能合约的安全性，检查 C 程序与 Verilog 设计是否等价。",
    "A magnifying glass reveals a bug on a path from source code to a chip.":
      "一条红线从源代码延伸到芯片，放大镜下的甲虫代表程序缺陷。",
    "C program verification · SV-COMP 2027 #5": "C 程序验证 · SV-COMP 2027 第 5 名",
    "Smart contract verification": "智能合约验证",
    "C ↔ Verilog equivalence": "C 与 Verilog 等价性验证",

    "SAT Solvers": "SAT 求解器",
    "We study how SAT solvers choose variables and learn from conflicts to narrow the search.":
      "研究 SAT 求解器如何选择分支变量、从冲突中学习子句，缩小搜索范围。",
    "A red path through a branching search tree leads to a satisfying assignment.":
      "红线沿搜索树的一条分支到达满足公式的赋值。",
    "Conflict-driven clause learning": "冲突驱动的子句学习",
    Search: "搜索",
    "Branching heuristics and unsatisfiable cores": "分支启发式与不可满足核",
    "Satisfiability of LTL, LTLf and MLTL formulas": "LTL、LTLf 与 MLTL 公式的可满足性检查",

    "Agent Safety": "智能体安全（Agent Safety）",
    "A robot submits actions to a safety gate. A mechanical arm removes the rejected action.":
      "机器人将动作卡片送入安全检查门，机械臂挑出不符合安全规则的动作。",
    "We check agents’ plans and tool calls against safety rules before and during execution.":
      "在执行前检查智能体的计划，在执行时检查工具调用是否符合安全规则。",
    Planning: "规划",
    "Checking proposed actions against formal specifications": "检查拟执行的动作是否符合形式化规约",
    "Tool use": "工具调用",
    "Runtime monitoring and enforcement of safety rules": "运行时监控与安全规则执行",
    "Automated Verification": "自动验证",
    "Specification synthesis and proof search": "规约综合与证明搜索",
    "Verification Agent": "验证智能体",

    // Research page
    "Our goal is to design scalable automated verification algorithms and apply formal methods to both classical systems and modern AI agents.":
      "我们的目标是设计可扩展的自动化验证算法，并将形式化方法应用于传统软硬件系统与现代 AI 智能体。",
    "Here are the main themes we work on:": "以下是我们的主要研究主题：",
    "Model Checking (Algorithms)": "模型检测（算法）",
    "We investigate SAT-based safety model checking algorithms, with a focus on IC3/PDR and Complementary Approximate Reachability (CAR). Topics include inductive generalization, i-good lemma search, multiple unsatisfiable cores, and assumption ordering heuristics that accelerate both proof construction and bug finding.":
      "我们研究基于 SAT 的安全性模型检测算法，重点围绕 IC3/PDR 与互补近似可达性（CAR）算法展开，涵盖归纳泛化、i-good 引理搜索、多不可满足核以及假设排序启发式，用于同时加速安全性证明与反例查找。",
    "Temporal Logic & Synthesis": "时序逻辑与综合",
    "We develop satisfiability checking, automata translation, and reactive synthesis algorithms for Linear Temporal Logic (LTL), LTL on finite traces (LTLf), and Mission-Time LTL (MLTL), forming the backend of tools such as Aalta, Aaltaf, and MLTLsat.":
      "我们研究线性时序逻辑（LTL）、有限迹线性时序逻辑（LTLf）以及任务时间线性时序逻辑（MLTL）的可满足性检查、自动机转换与综合算法，支撑 Aalta、Aaltaf 与 MLTLsat 等工具。",
    "Model Checking (Applications & Diagnostics)": "模型检测（应用与诊断）",
    "We study runtime-guided problem generation to diagnose performance differences across model checkers, and apply formal verification to hardware designs, safety-critical control systems, C programs, and smart contracts.":
      "我们研究基于运行时引导的问题生成方法以诊断不同模型检测器之间的性能差异，并将形式化验证应用于硬件设计、安全关键控制系统、C 程序以及智能合约。",
    "We explore formal specifications, static checks, and runtime monitoring for autonomous and LLM-based agents. The aim is to detect unsafe plans, constrain tool use, and provide verifiable safety guarantees during execution.":
      "我们探索面向自主智能体与大模型智能体的形式化规约、静态检查与运行时监控方法，目标是在规划、工具调用与执行过程中发现不安全行为并提供可验证的安全保障。",
    "… and more.": "……以及更多方向。",

    "Competition Awards": "竞赛获奖",
    "C2Btor: SV-COMP 2027 #5 · SuperCAR: HWMCC'24 & '25 #3":
      "C2Btor：SV-COMP 2027 第 5 名 · SuperCAR：HWMCC'24 与 '25 第 3 名",
    "formerly SimpleCAR / SuperCAR · HWMCC'24 & '25 #3":
      "原 SimpleCAR / SuperCAR · HWMCC'24 与 '25 第 3 名",
    "SuperCAR (HWMCC'24)": "SuperCAR (HWMCC'24)",
    "SimpleCAR (legacy)": "SimpleCAR（旧版仓库）",
    "Bit- and word-level hardware model checker (formerly SimpleCAR / SuperCAR).":
      "位级与字级硬件模型检测器（原 SimpleCAR / SuperCAR）。",
    "An open-source bit- and word-level hardware model checker developed by MChecklab, evolving from SimpleCAR and the HWMCC medal-winning SuperCAR. Supports native BTOR2 arrays, optimized IC3/PDR, CAR, and word-level BMC.":
      "由 MChecklab 开发的开源位级与字级硬件模型检测器，由 SimpleCAR 及在 HWMCC 屡获铜牌的 SuperCAR 演进而来，支持原生 BTOR2 数组、优化的 IC3/PDR、CAR 与字级 BMC。",
    "🥉 HWMCC'25: 3rd Place (Bronze Medal), Bit-Level Safety Track (SuperCAR, certified results).":
      "🥉 HWMCC'25：位级安全赛道第 3 名（铜牌，SuperCAR，认证成绩）。",
    "🥉 HWMCC'24: 3rd Place (Bronze Medal), Bit-Level Safety Track (SuperCAR).":
      "🥉 HWMCC'24：位级安全赛道第 3 名（铜牌，SuperCAR）。",
    "Carat is a bit- and word-level hardware model checker built on the SimpleCAR and SuperCAR lineage, maintained by Yechuan Xia at MChecklab. With native BTOR2 array support, it preserves symbolic array accesses as read and write operations and combines optimized IC3/PDR, Complementary Approximate Reachability (CAR), and word-level bounded model checking (WLBMC).":
      "Carat 是基于 SimpleCAR 与 SuperCAR 演进的位级与字级硬件模型检测器，由 MChecklab 的 Yechuan Xia 维护。它具备原生 BTOR2 数组支持，可将符号数组访问保留为读写操作，并集成了优化的 IC3/PDR、互补近似可达性（CAR）和字级有界模型检测（WLBMC）。",
    "Carat integrates multiple word-level and bit-level model checking engines behind a unified transition-system interface.":
      "Carat 在统一的迁移系统接口下集成多种字级与位级模型检测引擎。",
    "Works on hardware model checking, IC3/PDR, lemma generation (i-good lemmas, Lemma Forest), and liveness checking. Maintainer of the Carat model checker.":
      "从事硬件模型检测、IC3/PDR、引理生成（i-good 引理、Lemma Forest）与活性检测研究；Carat 模型检测器维护者。",
    "Automatically translates C safety verification tasks into hardware models, checks them with model checkers such as Carat, and produces verifiable violation witnesses.":
      "自动将 C 程序安全性验证任务转换为硬件模型，调用 Carat 等模型检测器求解，并生成可独立校验的 violation witness。",
    "C2Btor is an open-source C program verifier that brings hardware model checking to software safety verification. Given a C program with assertions, it builds a word-level BTOR2 model and leverages hardware model checkers to prove safety or find counterexamples, with independent witness validation for bugs.":
      "C2Btor 是一款开源的 C 程序验证工具，将硬件模型检测引入软件安全性验证。给定带断言的 C 程序，它会自动构建字级 BTOR2 模型并调用硬件模型检测器完成安全性证明或反例查找，并支持对反例进行独立校验。",
    "Parallel hardware safety model checker — HWMCC'24 & HWMCC'25 Bronze Medal (3rd place, Bit-Level Safety Track).":
      "并行硬件安全性模型检测器 — HWMCC'24 与 HWMCC'25 位级安全赛道铜牌（第 3 名）。",
    "🛠️ Carat: bit- and word-level hardware model checker (formerly SimpleCAR / SuperCAR).":
      "🛠️ Carat：位级与字级硬件模型检测器（原 SimpleCAR / SuperCAR）。",
    "🥉 SuperCAR (Carat lineage) won 3rd Place (Bronze Medal) at HWMCC'25 (Bit-Level Safety Track)!":
      "🥉 SuperCAR（Carat 系列）获 HWMCC'25 位级安全赛道第 3 名（铜牌）！",
    "🥉 SuperCAR (Carat lineage) won 3rd Place (Bronze Medal) at HWMCC'24 (Bit-Level Safety Track)!":
      "🥉 SuperCAR（Carat 系列）获 HWMCC'24 位级安全赛道第 3 名（铜牌）！",
    "📄 Paper \"Diagnosing Performance Differences in Model Checkers\" accepted at ASE 2025.":
      "📄 论文《Diagnosing Performance Differences in Model Checkers》被 ASE 2025 录用。",
    "📄 Paper \"Accelerating CAR-Based Model-Checking with Multiple Unsatisfiable Cores\" published at SPIN 2025.":
      "📄 论文《Accelerating CAR-Based Model-Checking with Multiple Unsatisfiable Cores》发表于 SPIN 2025。",
    "📄 Paper \"Revisiting Assumptions Ordering in CAR-Based Model Checking\" published in IEEE TCAD.":
      "📄 论文《Revisiting Assumptions Ordering in CAR-Based Model Checking》发表于 IEEE TCAD。",
    "📄 Paper \"Searching for i-Good Lemmas to Accelerate Safety Model Checking\" published at CAV 2023.":
      "📄 论文《Searching for i-Good Lemmas to Accelerate Safety Model Checking》发表于 CAV 2023。",
    "📄 Lemma Forest: Active Learning for IC3 published in IEEE TCAD (2026).":
      "📄 论文《Lemma Forest: Active Learning for IC3》发表于 IEEE TCAD（2026）。",
    "🥉 SuperCAR won 3rd Place (Bronze Medal) in the HWMCC'25 Bit-Level Safety Track (255 certified benchmarks solved).":
      "🥉 SuperCAR 获 HWMCC'25 位级安全赛道第 3 名（铜牌，255 个认证用例）。",
    "🥉 SuperCAR won 3rd Place (Bronze Medal) in the HWMCC'24 Bit-Level Safety Track.":
      "🥉 SuperCAR 获 HWMCC'24 位级安全赛道第 3 名（铜牌）。",
    "📄 Preprint released: \"BTOR2-Based C Program Verification via Hardware Model Checking\" (arXiv:2607.17622).":
      "📄 预印本发布：《BTOR2-Based C Program Verification via Hardware Model Checking》（arXiv:2607.17622）。",
    "Awards and benchmark highlights to be added (edit js/data/tools.js).":
      "获奖与评测亮点待补充（编辑 js/data/tools.js）。",
    "Architecture diagram placeholder — add an image to assets/ and set flagshipTools[].architecture.figure in js/data/tools.js.":
      "架构图占位 — 将图片放入 assets/ 并在 js/data/tools.js 的 flagshipTools[].architecture.figure 中配置即可显示。",
    // News
    "🏆 C2Btor ranked 5th in C.ReachSafety at SV-COMP 2027!":
      "🏆 C2Btor 在 SV-COMP 2027 C.ReachSafety 赛道获得第 5 名！",
    "🏆 Powered C2Btor's 5th-place finish in C.ReachSafety at SV-COMP 2027.":
      "🏆 作为核心后端支撑 C2Btor 获得 SV-COMP 2027 C.ReachSafety 第 5 名。",
    "Verifying C programs via hardware model checking.":
      "通过硬件模型检测验证 C 程序。",
    "Automatically translates C safety verification tasks into hardware models, checks them with Carat and other model checkers, and produces verifiable violation witnesses.":
      "自动将 C 程序安全性验证任务转换为硬件模型，调用 Carat 等模型检测器求解，并生成可独立校验的 violation witness。",
    "🏆 SV-COMP 2027: Ranked 5th in C.ReachSafety.":
      "🏆 SV-COMP 2027：C.ReachSafety 赛道第 5 名。",
    "✨ Handles real-world C features including floating-point arithmetic and non-local control flow (longjmp).":
      "✨ 支持浮点运算与非局部控制流（longjmp）等实际 C 语言特性。",
    "C2Btor is an open-source C program verifier that brings hardware model checking to software safety verification. Given a C program with assertions, it builds a word-level BTOR2 model and leverages hardware model checkers—primarily Carat—to prove safety or find counterexamples, with independent witness validation for bugs.":
      "C2Btor 是一款开源的 C 程序验证工具，将硬件模型检测引入软件安全性验证。给定带断言的 C 程序，它会自动构建字级 BTOR2 模型并调用以 Carat 为主的硬件模型检测器完成安全性证明或反例查找，并支持对反例进行独立校验。",
    "Fig. 1. C2Btor workflow (from the SV-COMP 2027 paper).":
      "图 1. C2Btor 工作流程（整理自 SV-COMP 2027 论文）。",
    "Key capabilities of C2Btor:": "C2Btor 的核心能力：",
    "End-to-End C Verification — checks assertion-based reachability safety properties in C programs.":
      "端到端 C 程序验证 — 自动检查基于断言的可达安全性属性。",
    "Broad Language Coverage — supports scalar/aggregate types, pointers, floating-point arithmetic, and non-local control flow (longjmp).":
      "丰富的语言特性支持 — 支持标量/聚合类型、指针、浮点运算以及非局部控制流（longjmp）。",
    "Flexible Backends — uses Carat (IC3, WLBMC, IC3-all) by default, and also works with Pono, AVR, SimpleCAR, ABC, and rIC3.":
      "多后端兼容 — 默认使用 Carat（IC3、WLBMC、IC3-all），同时支持 Pono、AVR、SimpleCAR、ABC 与 rIC3。",
    "Checkable Witnesses — replays counterexamples to produce violation witnesses (v2.1) for independent validators.":
      "可校验的反例输出 — 回放反例生成 violation witness（v2.1），支持第三方验证器复核。",
    "Source: C2Btor SV-COMP 2027 paper and official results.":
      "来源：C2Btor SV-COMP 2027 论文与官方成绩页。",
    "🏆 SV-COMP 2027: Ranked 5th in C.ReachSafety. Artifact archive published on Zenodo.":
      "🏆 SV-COMP 2027：C.ReachSafety 第 5 名，工具归档已发布至 Zenodo。",
    "Capabilities": "核心功能",
    Award: "获奖",
    Tool: "工具",
    Paper: "论文",
    "SmartMC smart contract verification tool page is now live.":
      "SmartMC 智能合约验证工具专题页已上线。",
    "Carat bit- and word-level hardware model checker (primary backend for C2Btor at SV-COMP 2027).":
      "Carat 位级与字级硬件模型检测器（C2Btor 在 SV-COMP 2027 的核心后端）。",
    "Paper \"Diagnosing Performance Differences in Model Checkers\" accepted at ASE 2025.":
      "论文《Diagnosing Performance Differences in Model Checkers》被 ASE 2025 录用。",
    "Paper \"Accelerating CAR-Based Model-Checking with Multiple Unsatisfiable Cores\" published at SPIN 2025.":
      "论文《Accelerating CAR-Based Model-Checking with Multiple Unsatisfiable Cores》发表于 SPIN 2025。",
    "Paper \"Revisiting Assumptions Ordering in CAR-Based Model Checking\" published in IEEE TCAD.":
      "论文《Revisiting Assumptions Ordering in CAR-Based Model Checking》发表于 IEEE TCAD。",
    "Paper \"Searching for i-Good Lemmas to Accelerate Safety Model Checking\" published at CAV 2023.":
      "论文《Searching for i-Good Lemmas to Accelerate Safety Model Checking》发表于 CAV 2023。",

    // People
    "Geguang Pu": "蒲戈光（Geguang Pu）",
    "Jianwen Li": "李建文（Jianwen Li）",
    "Professor & Executive Dean": "教授、执行院长",
    Professor: "教授",
    Alumni: "过往成员",
    "Ph.D. Graduates": "博士毕业生",
    "Master Graduates": "硕士毕业生",
    "Undergraduates": "本科生",
    "Professor, ECNU": "教授，华东师范大学",
    "Professor and Executive Dean, School of Software Engineering, East China Normal University":
      "教授、执行院长，华东师范大学软件工程学院",
    "Professor, School of Software Engineering, East China Normal University":
      "教授，华东师范大学软件工程学院",
    "Postdoctoral Researcher, School of Software Engineering, ECNU":
      "博士后，华东师范大学软件工程学院",
    "Ph.D. Student, School of Software Engineering, ECNU":
      "博士研究生，华东师范大学软件工程学院",
    "Formal methods, model checking, automated software testing, software modeling, requirement engineering, and trustworthy AI.":
      "形式化方法、模型检测、自动化软件测试、软件建模、需求工程与可信人工智能。",
    "He received his B.S. in Mathematics from Wuhan University (2000) and his Ph.D. in Mathematics from Peking University (2005). He serves as Co-Editor-in-Chief of Software Engineering Nexus and actively collaborates with industry on formal verification and testing toolchains.":
      "2000 年获武汉大学数学学士学位，2005 年获北京大学数学博士学位。担任《Software Engineering Nexus》共同主编，并与产业界在形式化验证与测试工具链上保持紧密合作。",
    "Automatic formal verification, model checking, temporal logics, and automata theory (notably IC3/PDR, CAR, LTL/LTLf satisfiability and synthesis).":
      "自动化形式化验证、模型检测、时序逻辑与自动机理论（尤其是 IC3/PDR、CAR、LTL/LTLf 可满足性检查与综合）。",
    "Prior to joining ECNU, he was a postdoctoral researcher at Rice University and Iowa State University.":
      "加入华东师范大学前，曾任莱斯大学与爱荷华州立大学博士后研究员。",
    "Hardware model checking, IC3/PDR, lemma generation (i-good lemmas, Lemma Forest), and liveness checking.":
      "硬件模型检测、IC3/PDR、引理生成（i-good 引理、Lemma Forest）与活性检测。",
    "Maintainer of the Carat model checker.":
      "Carat 模型检测器维护者。",
    "Research interests include formal methods, model checking, automated software testing, software modeling, requirement engineering, and trustworthy AI. He received his B.S. in Mathematics from Wuhan University (2000) and his Ph.D. in Mathematics from Peking University (2005). He serves as Co-Editor-in-Chief of Software Engineering Nexus and actively collaborates with industry on formal verification and testing toolchains.":
      "研究方向包括形式化方法、模型检测、自动化软件测试、软件建模、需求工程与可信人工智能。2000 年获武汉大学数学学士学位，2005 年获北京大学数学博士学位。担任《Software Engineering Nexus》共同主编，并与产业界在形式化验证与测试工具链上保持紧密合作。",
    "Research interests include automatic formal verification, model checking, temporal logics, and automata theory (notably IC3/PDR, CAR, LTL/LTLf satisfiability and synthesis). Prior to joining ECNU, he was a postdoctoral researcher at Rice University and Iowa State University.":
      "研究方向包括自动化形式化验证、模型检测、时序逻辑与自动机理论（尤其是 IC3/PDR、CAR、LTL/LTLf 可满足性检查与综合）。加入华东师范大学前，曾任莱斯大学与爱荷华州立大学博士后研究员。",
    "Works on hardware model checking, IC3/PDR, lemma generation (i-good lemmas, Lemma Forest), and liveness checking. Maintainer of the Carat model checker (primary backend for C2Btor at SV-COMP 2027).":
      "从事硬件模型检测、IC3/PDR、引理生成（i-good 引理、Lemma Forest）与活性检测研究；Carat 模型检测器维护者（C2Btor 在 SV-COMP 2027 的核心后端）。",
    "Co-author of Lemma Forest: Active Learning for IC3 (IEEE TCAD 2026). Profile details to be updated.":
      "《Lemma Forest: Active Learning for IC3》（IEEE TCAD 2026）合作作者，更多个人介绍待补充。",
    "Co-author of C2Btor (SV-COMP 2027) and Lemma Forest (IEEE TCAD 2026). Profile details to be updated.":
      "C2Btor（SV-COMP 2027）与《Lemma Forest》（IEEE TCAD 2026）合作作者，更多个人介绍待补充。",
    "Model checking techniques (program verification), Agent Safety.":
      "模型检查技术（程序验证）、Agent Safety。",
    "Profile details to be updated.": "更多个人介绍待补充。",
    "Click a photo or name to view details. Edit js/data.js to update member entries.":
      "点击头像或姓名查看详细介绍；编辑 js/data.js 可更新成员信息。",
    Close: "关闭",
    Name: "姓名",
    Role: "身份",
    "E-mail": "邮箱",
    "Research Area": "研究方向",
    Bio: "简介",
    "Professor and Executive Dean, School of Software Engineering, ECNU": "教授、执行院长，华东师范大学软件工程学院",
    "Research interests: formal methods, model checking, automated software testing, software modeling, requirement engineering, and trustworthy AI. Received his Ph.D. from Peking University (2005).":
      "研究方向：形式化方法、模型检测、自动化软件测试、软件建模、需求工程与可信人工智能。2005 年获北京大学博士学位。",
    "Research interests: automatic formal verification, model checking, logics, and automata theory. Formerly a postdoctoral researcher at Rice University and Iowa State University.":
      "研究方向：自动化形式化验证、模型检测、逻辑与自动机理论。曾任莱斯大学与爱荷华州立大学博士后研究员。",
    "To be updated": "待补充",
    "Postdoctoral Researcher": "博士后",
    "Ph.D. Student": "博士研究生",
    "Master Student": "硕士研究生",
    "Model Checking / Formal Verification": "模型检测 / 形式化验证",
    "IC3/PDR, CAR, Program Verification, Agent Safety": "IC3/PDR、CAR、程序验证、智能体安全",
    "Model Checkers, Smart Contract Verification, Agent Safety": "模型检测器、智能合约验证、智能体安全",

    // Categories
    All: "全部",
    "Model Checking": "模型检测",
    "Model Checker": "模型检测器",
    "Program Verification": "程序验证",
    "Smart Contract Verification": "智能合约验证",
    "Agent & Formal Verification": "智能体与形式化验证",
    "LTL & Synthesis": "LTL 与综合",

    "Bit- and word-level hardware model checker with native BTOR2 arrays, IC3/PDR, CAR, and WLBMC.":
      "支持原生 BTOR2 数组、IC3/PDR、CAR 与字级 BMC 的位级/字级硬件模型检测器。",
    "Verifies C program safety assertions via word-level BTOR2 hardware model checking and witness validation.":
      "通过字级 BTOR2 硬件模型检测与 witness 校验完成 C 程序安全性断言验证。",
    "Checks whether assertions in Solidity contracts hold across transaction sequences of any length.":
      "检查 Solidity 合约中的断言在任意长度的交易序列中是否始终成立。",
    "Combines autonomous/LLM agents with model checkers and solvers for automated verification and safety.":
      "结合自主/大模型智能体与模型检测器及求解器，实现自动验证与安全保障。",
    "🥉 HWMCC'25 #3 (Bronze Medal)": "🥉 HWMCC'25 第 3 名（铜牌）",
    "🥉 HWMCC'24 #3 (Bronze Medal)": "🥉 HWMCC'24 第 3 名（铜牌）",
    "🏆 SV-COMP 2027 #5 (C.ReachSafety)": "🏆 SV-COMP 2027 第 5 名（C.ReachSafety）",
    // Flagship tools
    "Formal Verification Agent": "形式化验证智能体",
    "Bit- and word-level hardware model checker with native array support.":
      "支持原生数组的位级与字级硬件模型检测器。",
    "Bit- and word-level hardware model checker (formerly SimpleCAR).":
      "位级与字级硬件模型检测器（原 SimpleCAR）。",
    "Successor to SimpleCAR, developed and maintained by Yechuan Xia at ECNU. Supports native BTOR2 arrays, optimized IC3/PDR, WLBMC, and CAR algorithms, and serves as the primary verification backend for C2Btor.":
      "由 SimpleCAR 演进而来，由华东师范大学 Yechuan Xia 开发与维护。支持原生 BTOR2 数组、优化的 IC3/PDR、WLBMC 与 CAR 算法，并作为 C2Btor 的核心验证后端。",
    "Additional Carat / SimpleCAR competition awards to be added here.":
      "Carat / SimpleCAR 其他竞赛获奖信息待补充。",
    "Carat (formerly SimpleCAR) is a bit- and word-level hardware model checker developed by FMV Lab and maintained by Yechuan Xia. With native BTOR2 array support, it preserves symbolic array accesses as read and write operations and implements optimized variants of IC3/PDR, word-level bounded model checking (WLBMC), and Complementary Approximate Reachability (CAR).":
      "Carat（原 SimpleCAR）是 FMV Lab 开发的位级与字级硬件模型检测器（由 Yechuan Xia 维护）。它具备原生 BTOR2 数组支持，可将符号数组访问保留为读写操作，并集成了优化的 IC3/PDR、字级有界模型检测（WLBMC）和互补近似可达性（CAR）算法。",
    "Predecessor of Carat — lightweight bug-finding and safety checking tool based on approximate reachability. (CAV 2018)":
      "Carat 的前身 — 基于近似可达性的轻量级漏洞查找与安全性检测工具。（CAV 2018）",
    "Developed and maintained by Yechuan Xia at ECNU, Carat supports optimized IC3/PDR, word-level BMC, and CAR algorithms, and serves as the primary verification backend for C2Btor.":
      "由华东师范大学 Yechuan Xia 开发与维护，支持优化的 IC3/PDR、字级 BMC 与 CAR 算法，并作为 C2Btor 的核心验证后端。",
    "Model Checking, IC3/PDR, Liveness Checking; maintainer of Carat.":
      "模型检测、IC3/PDR、活性检测；Carat 维护者。",
    "🏆 Powered C2Btor's 5th-place finish in C.ReachSafety at SV-COMP 2027 (solving 9,115 / 14,968 tasks as the primary backend).":
      "🏆 作为核心后端支撑 C2Btor 获得 SV-COMP 2027 C.ReachSafety 第 5 名（求解 9,115 / 14,968 个任务）。",
    "Additional Carat competition awards to be added here.": "Carat 其他竞赛获奖信息待补充。",
    "Carat is a bit- and word-level hardware model checker developed by FMV Lab (maintained by Yechuan Xia). With native BTOR2 array support, it preserves symbolic array accesses as read and write operations and implements optimized variants of IC3/PDR, word-level bounded model checking (WLBMC), and Complementary Approximate Reachability (CAR).":
      "Carat 是 FMV Lab 开发的位级与字级硬件模型检测器（由 Yechuan Xia 维护）。它具备原生 BTOR2 数组支持，可将符号数组访问保留为读写操作，并集成了优化的 IC3/PDR、字级有界模型检测（WLBMC）和互补近似可达性（CAR）算法。",
    "Carat integrates multiple word-level and bit-level engines behind a unified transition-system frontend. In C2Btor's SV-COMP 2027 portfolio, Carat runs IC3 (200 s), WLBMC (100 s), and IC3-all (600 s) sequentially, stopping at the first conclusive result.":
      "Carat 在统一的迁移系统前端下集成多种字级与位级求解引擎。在 C2Btor 的 SV-COMP 2027 组合配置中，Carat 依次运行 IC3（200 s）、WLBMC（100 s）与 IC3-all（600 s），获得首个确定结果即停止。",
    "Native Array Support — keeps symbolic array reads/writes at word level without eager blasting.":
      "原生数组支持 — 在字级保留符号数组读写，无需提前位爆破。",
    "IC3 / PDR Engines — incorporates i-good lemma search (CAV 2023) and Lemma Forest active learning (IEEE TCAD 2026).":
      "IC3 / PDR 引擎 — 融合 i-good 引理搜索（CAV 2023）与 Lemma Forest 主动学习方法（IEEE TCAD 2026）。",
    "CAR Engine — complementary over- and under-approximate reachability for simultaneous proof and bug finding.":
      "CAR 引擎 — 结合过近似与欠近似可达性分析，兼顾安全性证明与反例查找。",
    "Word-Level BMC (WLBMC) — complements IC3 on deep violation tasks.":
      "字级有界模型检测（WLBMC）— 在深层反例查找任务上与 IC3 互补。",
    "Served as the primary model-checking backend for C2Btor at SV-COMP 2027, solving 8,683 tasks via IC3, 98 via WLBMC, and 334 via IC3-all.":
      "作为 C2Btor 在 SV-COMP 2027 的核心后端，IC3 求解 8,683 个任务、WLBMC 求解 98 个、IC3-all 求解 334 个。",
    "Lemma Forest: Active learning for IC3 published in IEEE TCAD (2026).":
      "论文《Lemma Forest: Active learning for IC3》发表于 IEEE TCAD（2026）。",

    "Verifying C programs via word-level BTOR2 hardware model checking.":
      "基于字级 BTOR2 硬件模型检测的 C 程序验证工具。",
    "Translates CBMC GOTO-IR into word-level BTOR2 transition systems with native arrays and large-block encoding, runs Carat as its backend, and replays counterexamples to produce violation witnesses (v2.1).":
      "将 CBMC GOTO-IR 翻译为带原生数组与大块编码（LBE）的字级 BTOR2 迁移系统，以 Carat 为后端求解，并回放反例生成 violation witness（v2.1）。",
    "🏆 SV-COMP 2027: Ranked 5th in C.ReachSafety by normalized score (excluding VeriPick), outperforming CPV and contributing 7 unique solutions.":
      "🏆 SV-COMP 2027：在 C.ReachSafety 赛道获得第 5 名（按归一化得分，排除 VeriPick），超越 CPV 并贡献 7 个唯一解。",
    "✨ Solved 9,115 / 14,968 C.ReachSafety tasks (7,648 true, 1,467 false), including 33 longjmp tasks and 181 floating-point tasks that prior circuit-based work failed to translate.":
      "✨ 正确求解 9,115 / 14,968 个任务（true: 7,648，false: 1,467），包括此前基于电路的方法无法翻译的 33 个 longjmp 任务和 181 个浮点任务。",
    "C2Btor is an open-source C program verifier (C++17 core with Python driver, BSD-4-Clause license) developed by Xinyu Zhang, Runxuan Fang, Ziqun Bao, Yechuan Xia, Jianwen Li, and Geguang Pu at ECNU. It translates sequential C reachability-safety tasks into word-level BTOR2 transition systems, enabling hardware model checkers—primarily Carat—to prove safety properties or uncover counterexamples. It also supports Pono, AVR, SimpleCAR, and AIGER export for ABC and rIC3.":
      "C2Btor 是由华东师范大学 Xinyu Zhang、Runxuan Fang、Ziqun Bao、Yechuan Xia、Jianwen Li 和 Geguang Pu 开发的开源 C 程序验证器（C++17 核心 + Python 驱动，BSD-4-Clause 协议）。它将顺序 C 程序的 ReachSafety 任务编码为字级 BTOR2 迁移系统，调用以 Carat 为主的硬件模型检测器完成证明或反例查找，同时也支持 Pono、AVR、SimpleCAR 以及导出 AIGER 调用 ABC 和 rIC3。",
    "C2Btor follows a four-step encoding pipeline paired with a sequential Carat portfolio and witness reconstruction:":
      "C2Btor 采用四步编码流水线，结合顺序 Carat 组合策略与反例 witness 重建：",
    "Fig. 1. C2Btor architecture (adapted from the SV-COMP 2027 competition contribution).":
      "图 1. C2Btor 系统架构（整理自 SV-COMP 2027 竞赛论文）。",
    "Preprocessing — reuses CBMC's front end to expand macros, lower C programs to GOTO-IR, preserve explicit types, and inline direct calls.":
      "预处理 — 复用 CBMC 前端展开宏、将 C 程序降至 GOTO-IR，保留显式类型信息并内联直接调用。",
    "Data & Memory Encoding — encodes scalars and IEEE 754 floating-point arithmetic as bit-vectors and aggregates as native BTOR2 arrays (element-level for scalar arrays, byte-level for structs), with an object-based memory model mapping pointers to (object ID, byte offset).":
      "数据与内存编码 — 标量与 IEEE 754 浮点运算编码为位向量，数组/结构体编码为原生 BTOR2 数组（标量数组按元素、结构体按字节），采用基于对象的内存模型将指针表示为 (object ID, byte offset)。",
    "Control-Flow Encoding & Simplification — uses an explicit pc state variable with ite updates, applies constant propagation/folding, dead-code elimination, property slicing, and large-block encoding (LBE) to shorten transition depth.":
      "控制流编码与简化 — 引入显式 pc 状态变量与 ite 更新，结合常量传播/折叠、死代码消除、属性切片与大块编码（LBE）降低迁移深度。",
    "Property Encoding & Portfolio — encodes assume(c) as constraint (g_l => c) and assert(P) as bad (g_l && !P); SV-COMP 2027 runs Carat sequentially with IC3 (200 s), WLBMC (100 s), and IC3-all (600 s).":
      "属性编码与组合策略 — 将 assume(c) 编码为 constraint (g_l => c)、assert(P) 编码为 bad (g_l && !P)；SV-COMP 2027 中依次调用 Carat 的 IC3（200 s）、WLBMC（100 s）与 IC3-all（600 s）。",
    "Witness Generation — replays BTOR2 counterexamples via BtorSim using recorded instruction guards and source mappings to emit violation witnesses (version 2.1).":
      "Witness 生成 — 基于指令守卫与源码映射，利用 BtorSim 回放 BTOR2 反例并重构 violation witness（v2.1）。",
    "Table 1. Summary of C2Btor's correct results in SV-COMP 2027 (C.ReachSafety).":
      "表 1. C2Btor 在 SV-COMP 2027（C.ReachSafety）的正确求解结果汇总。",
    "Source: C2Btor SV-COMP 2027 competition contribution paper and official results. WLBMC and IC3-all contributed 4.7% of correct results overall, yet accounted for all 3 violation tasks solved exclusively by C2Btor.":
      "来源：C2Btor SV-COMP 2027 竞赛论文与官方成绩页。WLBMC 与 IC3-all 共贡献 4.7% 的正确结果，并包揽了全部 3 个由 C2Btor 独占求解的 violation 任务。",
    "🏆 SV-COMP 2027 (commit 56a81a9): Ranked 5th in C.ReachSafety (excluding VeriPick), 9,115 / 14,968 solved, 7 unique solutions. Precompiled archive published on Zenodo.":
      "🏆 SV-COMP 2027（commit 56a81a9）：C.ReachSafety 第 5 名（排除 VeriPick），求解 9,115 / 14,968，贡献 7 个唯一解，预编译版本已发布至 Zenodo。",
    "Preprint released: \"BTOR2-Based C Program Verification via Hardware Model Checking\" (arXiv:2607.17622).":
      "预印本发布：《BTOR2-Based C Program Verification via Hardware Model Checking》（arXiv:2607.17622）。",

    "Model checking for Solidity contracts":
      "面向 Solidity 合约的模型检查",
    "SmartMC verifies safety properties of smart contracts written in a subset of Solidity. For example, can repeated calls to a token contract push the total supply above its cap? Starting at deployment, SmartMC tracks how each transaction changes the contract’s state. It can prove that an assertion holds in the model without setting a limit on the number of transactions.":
      "SmartMC 用模型检查验证智能合约的安全性质，目前支持 Solidity 的一个子集。例如，反复调用代币合约，是否可能让代币总量超过发行上限？SmartMC 从合约部署开始，跟踪每笔交易如何改变合约状态。它可以在模型中证明一条断言始终成立，无需预先限定交易笔数。",
    "A Solidity contract is translated into a GOTO program and then a BTOR2 model. Each property gets a reduced model and its own verification result.":
      "Solidity 合约先转换为 GOTO 程序，再编码为 BTOR2 模型。每条性质分别对应一个约简后的模型和一项验证结果。",
    "SmartMC builds one transition system for the contract, then reduces it separately for each property.":
      "SmartMC 为合约构建一个状态迁移系统，再针对每条性质分别约简。",
    "Download Core (Linux x86_64)": "下载核心程序（Linux x86_64）",
    "View full-size diagram":
      "查看原图",
    "SmartMC checks each property in three stages.":
      "SmartMC 分三个阶段验证每条性质。",
    "The frontend combines the contract with a driver that runs the constructor once and models subsequent transactions.":
      "前端为合约加入验证驱动程序，执行一次构造函数，再模拟后续交易。",
    "The backend encodes the contract in BTOR2 and uses abstraction, slicing and simplification to reduce the model for each property.":
      "后端将合约编码为 BTOR2 模型，并针对每条性质进行抽象、切片和化简。",
    "SmartMC runs rIC3, Pono and SimpleCAR on the reduced models. It checks candidate counterexamples before reporting a violation.":
      "SmartMC 调用 rIC3、Pono 和 SimpleCAR 检查约简后的模型。只有确认反例有效后，才会报告相应性质不成立。",
    "How to read the results":
      "如何理解验证结果",
    "SmartMC has proved the property in the model. For an assertion, it also confirms that execution can reach it.":
      "已证明该性质在模型中成立。对于断言，SmartMC 还会确认至少有一条执行路径能到达这条断言。",
    "SmartMC has confirmed a counterexample that violates the property.":
      "已确认存在违反该性质的反例。",
    "SmartMC could neither establish the property nor confirm a counterexample.":
      "尚未证明该性质成立，也未确认反例。",

    "Combining LLM-based agents with formal verification engines.":
      "结合大模型智能体与形式化验证引擎。",
    "Dedicated page for our formal verification agent framework—covering how agents interact with model checkers and solvers to automate specification, decomposition, and verification.":
      "形式化验证智能体专题页，展示智能体如何与模型检测器及求解器交互，自动完成规约、任务分解与验证。",
    "Awards and benchmark highlights to be added (edit flagshipTools in js/data.js).":
      "获奖与评测亮点待补充（编辑 js/data.js 中的 flagshipTools）。",
    "Our Formal Verification Agent line explores integrating autonomous/LLM-based agents with formal verification tools (such as model checkers and SAT/SMT solvers) to improve automation, proof decomposition, and verifiable safety guarantees.":
      "形式化验证智能体方向探索将自主/大模型智能体与形式化验证工具（如模型检测器、SAT/SMT 求解器）结合，提升自动化程度、证明分解能力与可验证安全性。",
    "Describe the agent–checker loop here: how the agent interprets verification goals or proof bottlenecks, synthesizes helper invariants/sub-goals, calls backend verifiers, and validates outcomes rigorously.":
      "可在此描述智能体与验证器的闭环流程：智能体如何理解验证目标或证明瓶颈、生成辅助不变量/子目标、调用后端验证器并严格校验结果。",
    "Tool page created. Add releases, case studies, and evaluation results here.":
      "工具页面已创建，可在此定期补充版本更新、案例与评测结果。",

    // Other tools
    "Hardware safety model checker implementing the Complementary Approximate Reachability (CAR) algorithm. (ICCAD 2017)":
      "实现互补近似可达性（CAR）算法的硬件安全性模型检测器。（ICCAD 2017）",
    "Lightweight bug-finding and safety checking tool based on approximate reachability. (CAV 2018)":
      "基于近似可达性的轻量级漏洞查找与安全性检测工具。（CAV 2018）",
    "SAT-based LTL satisfiability checker and LTL-to-Büchi translation tool.":
      "基于 SAT 的 LTL 可满足性检查与 Büchi 自动机转换工具。",
    "SAT-based satisfiability checker for Linear Temporal Logic on finite traces (LTLf).":
      "面向有限迹线性时序逻辑（LTLf）的 SAT 可满足性检查工具。",
    "Satisfiability checking artifact for Mission-Time LTL (MLTL).":
      "面向任务时间线性时序逻辑（MLTL）的可满足性检查工具与实验材料。"
  }
};
