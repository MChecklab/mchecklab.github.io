// Publications list (prepend new papers at the top).
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.publicationCategories = [
  { id: "all", label: "All" },
  { id: "model-checking", label: "Model Checking" },
  { id: "program-verification", label: "Program Verification" },
  { id: "ltl", label: "LTL & Synthesis" },
  { id: "agent-safety", label: "Agent Safety" }
];

window.SITE_DATA.publications = [
  {
    year: 2026,
    title: "BTOR2-Based C Program Verification via Hardware Model Checking",
    authors: "Xinyu Zhang, Runxuan Fang, Ziqun Bao, Yechuan Xia, Jianwen Li, Geguang Pu",
    venue: "arXiv preprint arXiv:2607.17622, 2026",
    category: "program-verification",
    links: [
      { label: "PDF", url: "https://arxiv.org/pdf/2607.17622" },
      { label: "arXiv", url: "https://arxiv.org/abs/2607.17622" },
      { label: "Artifact", url: "https://zenodo.org/records/24309220" },
      { label: "Code", url: "https://github.com/westtide/C2Btor/tree/svcomp27" }
    ],
    bibtex: `@article{zhang2026c2btor,
  title   = {BTOR2-Based C Program Verification via Hardware Model Checking},
  author  = {Zhang, Xinyu and Fang, Runxuan and Bao, Ziqun and Xia, Yechuan and Li, Jianwen and Pu, Geguang},
  journal = {arXiv preprint arXiv:2607.17622},
  year    = {2026}
}`
  },
  {
    year: 2026,
    title: "Lemma Forest: Active Learning for IC3",
    authors: "Hongtai Zhu, Runxuan Fang, Yechuan Xia, Jianshou Xu, Mingsong Chen, Jianwen Li, Geguang Pu",
    venue: "IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems (TCAD), 2026",
    category: "model-checking",
    links: [
      { label: "Artifact", url: "https://github.com/youyusama/Carat" }
    ],
    bibtex: `@article{zhu2026lemmaforest,
  title   = {Lemma Forest: Active Learning for IC3},
  author  = {Zhu, Hongtai and Fang, Runxuan and Xia, Yechuan and Xu, Jianshou and Chen, Mingsong and Li, Jianwen and Pu, Geguang},
  journal = {IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems},
  year    = {2026}
}`
  },
  {
    year: 2025,
    title: "Diagnosing Performance Differences in Model Checkers via Runtime-Guided Problem Generation",
    authors: "Yibo Dong, Yicong Xu, Wenjing Deng, Yu Chen, Xiaoyu Zhang, Jianwen Li, Chengyu Zhang, Geguang Pu",
    venue: "ASE 2025",
    category: "model-checking",
    links: [
      { label: "PDF", url: "https://yibodong.tech/assets/pdf/ASE25.pdf" },
      { label: "Artifact", url: "https://zenodo.org/records/16948503" },
      { label: "DOI", url: "https://doi.org/10.1109/ASE63991.2025.00019" }
    ],
    bibtex: `@inproceedings{dong2025diagnosing,
  title     = {Diagnosing Performance Differences in Model Checkers via Runtime-Guided Problem Generation},
  author    = {Dong, Yibo and Xu, Yicong and Deng, Wenjing and Chen, Yu and Zhang, Xiaoyu and Li, Jianwen and Zhang, Chengyu and Pu, Geguang},
  booktitle = {ASE},
  year      = {2025},
  doi       = {10.1109/ASE63991.2025.00019}
}`
  },
  {
    year: 2025,
    title: "Unleash the Hidden Power of CAR-Based Model Checking Through Dynamic Traversal",
    authors: "Yibo Dong, Yu Chen, Jianwen Li, Geguang Pu",
    venue: "TASE 2025",
    category: "model-checking",
    links: [
      { label: "PDF", url: "https://yibodong.tech/assets/pdf/TASE25.pdf" },
      { label: "Artifact", url: "https://doi.org/10.5281/zenodo.15165732" },
      { label: "DOI", url: "https://doi.org/10.1007/978-3-031-98208-8_22" }
    ],
    bibtex: `@inproceedings{dong2025unleash,
  title     = {Unleash the Hidden Power of CAR-Based Model Checking Through Dynamic Traversal},
  author    = {Dong, Yibo and Chen, Yu and Li, Jianwen and Pu, Geguang},
  booktitle = {TASE},
  year      = {2025},
  doi       = {10.1007/978-3-031-98208-8_22}
}`
  },
  {
    year: 2025,
    title: "Accelerating CAR-Based Model-Checking with Multiple Unsatisfiable Cores",
    authors: "Yibo Dong, Xiwei Wu, Jianwen Li, Geguang Pu, Ofer Strichman",
    venue: "SPIN 2025, pp. 88–105",
    category: "model-checking",
    links: [
      { label: "PDF", url: "https://yibodong.tech/assets/pdf/SPIN25.pdf" },
      { label: "Artifact", url: "https://zenodo.org/records/15227232" },
      { label: "DOI", url: "https://doi.org/10.1007/978-3-032-06847-7_5" }
    ],
    bibtex: `@inproceedings{dong2025accelerating,
  title     = {Accelerating CAR-Based Model-Checking with Multiple Unsatisfiable Cores},
  author    = {Dong, Yibo and Wu, Xiwei and Li, Jianwen and Pu, Geguang and Strichman, Ofer},
  booktitle = {SPIN},
  pages     = {88--105},
  year      = {2025},
  doi       = {10.1007/978-3-032-06847-7_5}
}`
  },
  {
    year: 2025,
    title: "Revisiting Assumptions Ordering in CAR-Based Model Checking",
    authors: "Yibo Dong, Yu Chen, Jianwen Li, Geguang Pu, Ofer Strichman",
    venue: "IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems (TCAD), 2025",
    category: "model-checking",
    links: [
      { label: "PDF", url: "https://arxiv.org/pdf/2411.00026" },
      { label: "arXiv", url: "https://arxiv.org/abs/2411.00026" },
      { label: "DOI", url: "https://doi.org/10.1109/TCAD.2025.3551658" }
    ],
    bibtex: `@article{dong2025revisiting,
  title   = {Revisiting Assumptions Ordering in CAR-Based Model Checking},
  author  = {Dong, Yibo and Chen, Yu and Li, Jianwen and Pu, Geguang and Strichman, Ofer},
  journal = {IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems},
  year    = {2025},
  doi     = {10.1109/TCAD.2025.3551658}
}`
  },
  {
    year: 2024,
    title: "Avoiding the Shoals – A New Approach to Liveness Checking",
    authors: "Yechuan Xia, Alessandro Cimatti, Alberto Griggio, Jianwen Li",
    venue: "CAV 2024, pp. 234–254",
    category: "model-checking",
    links: [
      { label: "DOI", url: "https://doi.org/10.1007/978-3-031-65627-9_12" },
      { label: "Artifact", url: "https://zenodo.org/records/10949826" }
    ],
    bibtex: `@inproceedings{xia2024avoiding,
  title     = {Avoiding the Shoals -- A New Approach to Liveness Checking},
  author    = {Xia, Yechuan and Cimatti, Alessandro and Griggio, Alberto and Li, Jianwen},
  booktitle = {CAV},
  pages     = {234--254},
  year      = {2024},
  doi       = {10.1007/978-3-031-65627-9_12}
}`
  },
  {
    year: 2023,
    title: "LightF3: A Lightweight Fully-Process Formal Framework for Automated Verifying Railway Interlocking Systems",
    authors: "Yibo Dong, Xiaoyu Zhang, Yicong Xu, Chang Cai, Yu Chen, Weikai Miao, Jianwen Li, Geguang Pu",
    venue: "ESEC/FSE 2023, pp. 1914–1925",
    category: "model-checking",
    links: [
      { label: "PDF", url: "https://yibodong.tech/assets/pdf/FSE23.pdf" },
      { label: "DOI", url: "https://doi.org/10.1145/3611643.3613874" }
    ],
    bibtex: `@inproceedings{dong2023lightf3,
  title     = {LightF3: A Lightweight Fully-Process Formal Framework for Automated Verifying Railway Interlocking Systems},
  author    = {Dong, Yibo and Zhang, Xiaoyu and Xu, Yicong and Cai, Chang and Chen, Yu and Miao, Weikai and Li, Jianwen and Pu, Geguang},
  booktitle = {ESEC/FSE},
  pages     = {1914--1925},
  year      = {2023},
  doi       = {10.1145/3611643.3613874}
}`
  },
  {
    year: 2023,
    title: "Accelerate Safety Model Checking Based on Complementary Approximate Reachability",
    authors: "Xiaoyu Zhang, Shengping Xiao, Yechuan Xia, Jianwen Li, Mingsong Chen, Geguang Pu",
    venue: "IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems (TCAD), 42(9): 3105–3117, 2023",
    category: "model-checking",
    links: [
      { label: "DOI", url: "https://doi.org/10.1109/TCAD.2023.3236272" }
    ],
    bibtex: `@article{zhang2023accelerate,
  title   = {Accelerate Safety Model Checking Based on Complementary Approximate Reachability},
  author  = {Zhang, Xiaoyu and Xiao, Shengping and Xia, Yechuan and Li, Jianwen and Chen, Mingsong and Pu, Geguang},
  journal = {IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems},
  volume  = {42},
  number  = {9},
  pages   = {3105--3117},
  year    = {2023},
  doi     = {10.1109/TCAD.2023.3236272}
}`
  },
  {
    year: 2023,
    title: "Searching for i-Good Lemmas to Accelerate Safety Model Checking",
    authors: "Yechuan Xia, Anna Becchi, Alessandro Cimatti, Alberto Griggio, Jianwen Li, Geguang Pu",
    venue: "CAV 2023",
    category: "model-checking",
    links: [
      { label: "DOI", url: "https://doi.org/10.1007/978-3-031-37703-7_14" }
    ],
    bibtex: `@inproceedings{xia2023searching,
  title     = {Searching for i-Good Lemmas to Accelerate Safety Model Checking},
  author    = {Xia, Yechuan and Becchi, Anna and Cimatti, Alessandro and Griggio, Alberto and Li, Jianwen and Pu, Geguang},
  booktitle = {CAV},
  year      = {2023},
  doi       = {10.1007/978-3-031-37703-7_14}
}`
  },
  {
    year: 2018,
    title: "SimpleCAR: An Efficient Bug-Finding Tool Based on Approximate Reachability",
    authors: "Jianwen Li, Rohit Dureja, Geguang Pu, Kristin Yvonne Rozier, Moshe Y. Vardi",
    venue: "CAV 2018, pp. 37–44",
    category: "model-checking",
    links: [
      { label: "DOI", url: "https://doi.org/10.1007/978-3-319-96142-2_5" },
      { label: "Artifact", url: "https://github.com/lijwen2748/simplecar" }
    ],
    bibtex: `@inproceedings{li2018simplecar,
  title     = {SimpleCAR: An Efficient Bug-Finding Tool Based on Approximate Reachability},
  author    = {Li, Jianwen and Dureja, Rohit and Pu, Geguang and Rozier, Kristin Yvonne and Vardi, Moshe Y.},
  booktitle = {CAV},
  pages     = {37--44},
  year      = {2018},
  doi       = {10.1007/978-3-319-96142-2_5}
}`
  },
  {
    year: 2018,
    title: "Accelerating LTL Satisfiability Checking by SAT Solvers",
    authors: "Jianwen Li, Geguang Pu, Lijun Zhang, Moshe Y. Vardi, Jifeng He",
    venue: "Journal of Logic and Computation, 28(6): 1011–1030, 2018",
    category: "ltl",
    links: [
      { label: "DOI", url: "https://doi.org/10.1093/logcom/exy013" },
      { label: "Artifact", url: "https://github.com/lijwen2748/aalta" }
    ],
    bibtex: `@article{li2018accelerating,
  title   = {Accelerating LTL Satisfiability Checking by SAT Solvers},
  author  = {Li, Jianwen and Pu, Geguang and Zhang, Lijun and Vardi, Moshe Y. and He, Jifeng},
  journal = {Journal of Logic and Computation},
  volume  = {28},
  number  = {6},
  pages   = {1011--1030},
  year    = {2018},
  doi     = {10.1093/logcom/exy013}
}`
  },
  {
    year: 2017,
    title: "Safety Model Checking with Complementary Approximations",
    authors: "Jianwen Li, Shufang Zhu, Yueling Zhang, Geguang Pu, Moshe Y. Vardi",
    venue: "ICCAD 2017",
    category: "model-checking",
    links: [
      { label: "PDF", url: "https://arxiv.org/pdf/1611.04946" },
      { label: "arXiv", url: "https://arxiv.org/abs/1611.04946" },
      { label: "DOI", url: "https://doi.org/10.1109/ICCAD.2017.8203765" },
      { label: "Artifact", url: "https://github.com/lijwen2748/CARchecker" }
    ],
    bibtex: `@inproceedings{li2017safety,
  title     = {Safety Model Checking with Complementary Approximations},
  author    = {Li, Jianwen and Zhu, Shufang and Zhang, Yueling and Pu, Geguang and Vardi, Moshe Y.},
  booktitle = {ICCAD},
  year      = {2017},
  doi       = {10.1109/ICCAD.2017.8203765}
}`
  },
  {
    year: 2017,
    title: "Symbolic LTLf Synthesis",
    authors: "Shufang Zhu, Lucas M. Tabajara, Jianwen Li, Geguang Pu, Moshe Y. Vardi",
    venue: "IJCAI 2017",
    category: "ltl",
    links: [
      { label: "PDF", url: "https://arxiv.org/pdf/1705.08426" },
      { label: "arXiv", url: "https://arxiv.org/abs/1705.08426" },
      { label: "DOI", url: "https://doi.org/10.24963/ijcai.2017/189" }
    ],
    bibtex: `@inproceedings{zhu2017symbolic,
  title     = {Symbolic LTLf Synthesis},
  author    = {Zhu, Shufang and Tabajara, Lucas M. and Li, Jianwen and Pu, Geguang and Vardi, Moshe Y.},
  booktitle = {IJCAI},
  year      = {2017},
  doi       = {10.24963/ijcai.2017/189}
}`
  }
];
