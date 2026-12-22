/* ==========================================================================
   Dr. Samuel R. Neaves — Interactive Portfolio Engine
   Zero-dependency vanilla ES6 · Progressive enhancement · Accessible
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Structured Data (Repositories, Publications, Rules, Walrus Dispatches)
     ------------------------------------------------------------------------ */
  const REPOSITORIES = [
    {
      name: "haplokernel",
      owner: "samwalrus",
      url: "https://github.com/samwalrus/haplokernel",
      live: "https://samwalrus.github.io/haplokernel/",
      lang: "Python",
      langColor: "#3572A5",
      stars: 0,
      year: "2026",
      cats: ["genomics"],
      desc: "Structured Haplotype Spectrum Kernels as tunable coalescent-timescale filters for fine-scale population structure in GWAS and MR."
    },
    {
      name: "simpson-emm",
      owner: "samwalrus",
      url: "https://github.com/samwalrus/simpson-emm",
      live: "https://samwalrus.github.io/simpson-emm/",
      lang: "Python",
      langColor: "#3572A5",
      stars: 0,
      year: "2026",
      cats: ["genomics", "neurosymbolic"],
      desc: "Calibrated Exceptional Model Mining diagnostic, CLI, and browser web app for Simpson’s Paradox and Good–Mittal amalgamation distortions."
    },
    {
      name: "soft-bias-sd",
      owner: "samwalrus",
      url: "https://github.com/samwalrus/soft-bias-sd",
      live: "https://samwalrus.github.io/soft-bias-sd/",
      lang: "Python",
      langColor: "#3572A5",
      stars: 0,
      year: "2026",
      cats: ["neurosymbolic", "genomics"],
      desc: "Feasible and actionable relational subgroup discovery via Soft Scientific Language Bias and FACE upstream drug-target paths."
    },
    {
      name: "gocam-sd",
      owner: "samwalrus",
      url: "https://github.com/samwalrus/gocam-sd",
      live: "https://samwalrus.github.io/gocam-sd/",
      lang: "Python",
      langColor: "#3572A5",
      stars: 0,
      year: "2026",
      cats: ["neurosymbolic", "genomics"],
      desc: "Calibrated 7-table GO-CAM relational subgroup discovery and within-pathway causal refinement emitting Prolog & Logical English."
    },
    {
      name: "transformer_propositionalization",
      owner: "samwalrus",
      url: "https://github.com/samwalrus/transformer_propositionalization",
      live: "https://samwalrus.github.io/transformer_propositionalization/",
      lang: "Python",
      langColor: "#3572A5",
      stars: 0,
      year: "2026",
      cats: ["neurosymbolic"],
      desc: "RelSQ: Schema-masked Transformers & R-GCNs over entity-indexed atomic witems for executable Prolog rule extraction."
    },
    {
      name: "UKDRI/sc_pd_ras_dop",
      owner: "UKDRI",
      url: "https://github.com/UKDRI/sc_pd_ras_dop",
      live: "https://ukdri.github.io/sc_pd_ras_dop/overview.html",
      lang: "Org / Nextflow",
      langColor: "#0d5c63",
      stars: 0,
      year: "2024",
      cats: ["dri", "genomics", "neurosymbolic"],
      desc: "ParkinsonPathAI: Symbolic AI analysis of RAS & dopamine pathways across 23,885 single nuclei from ventral substantia nigra."
    },
    {
      name: "UKDRI/drug_mr",
      owner: "UKDRI",
      url: "https://github.com/UKDRI/drug_mr",
      privateRepo: true,
      lang: "Nextflow / R",
      langColor: "#198CE7",
      stars: 0,
      year: "2025",
      cats: ["dri", "genomics"],
      desc: "CNS cell-type eQTL Mendelian randomisation, colocalisation (coloc), and Steiger directionality pipeline for Alzheimer’s drug-target triangulation."
    },
    {
      name: "UKDRI/prj25116-crispri-analysis",
      owner: "UKDRI",
      url: "https://github.com/UKDRI/prj25116-crispri-analysis",
      privateRepo: true,
      lang: "R / Org-mode",
      langColor: "#198CE7",
      stars: 0,
      year: "2025",
      cats: ["dri", "genomics"],
      desc: "Reproducible dual-sgRNA CRISPRi perturbation analysis workflow with MAGeCK scoring, QC, Conda lockfiles, and provenance manifests."
    },
    {
      name: "plp_infections",
      owner: "samwalrus",
      url: "https://github.com/samwalrus/plp_infections",
      lang: "Probabilistic Logic",
      langColor: "#74283c",
      stars: 1,
      year: "2026",
      cats: ["neurosymbolic", "prolog"],
      desc: "Exploring probabilistic logic programming for transparent infectious disease and epidemiological modelling."
    },
    {
      name: "mr_logic",
      owner: "samwalrus",
      url: "https://github.com/samwalrus/mr_logic",
      lang: "Prolog",
      langColor: "#74283c",
      stars: 2,
      year: "2025",
      cats: ["neurosymbolic", "genomics", "prolog"],
      desc: "Formalizing causal inference and Mendelian randomisation assumptions using deductive, abductive, and probabilistic logic programming."
    },
    {
      name: "reactome-pengine",
      owner: "samwalrus",
      url: "https://github.com/samwalrus/reactome-pengine",
      lang: "Prolog",
      langColor: "#74283c",
      stars: 5,
      year: "2018",
      cats: ["neurosymbolic", "genomics", "prolog"],
      desc: "Web-logic API to the Homo sapiens Reactome (Bioinformatics 2018) enabling code-to-data Prolog queries over biological pathways."
    },
    {
      name: "reactome_project",
      owner: "samwalrus",
      url: "https://github.com/samwalrus/reactome_project",
      lang: "Prolog",
      langColor: "#74283c",
      stars: 2,
      year: "2015",
      cats: ["neurosymbolic", "prolog"],
      desc: "Inductive Logic Programming framework identifying pathway activation patterns to classify lung cancer samples (ILP 2015)."
    },
    {
      name: "machine_learning",
      owner: "samwalrus",
      url: "https://github.com/samwalrus/machine_learning",
      lang: "Prolog",
      langColor: "#74283c",
      stars: 4,
      year: "2018",
      cats: ["prolog", "neurosymbolic"],
      desc: "Clean implementations of foundational machine learning algorithms written from scratch in SWI-Prolog."
    },
    {
      name: "scasp_tests",
      owner: "samwalrus",
      url: "https://github.com/samwalrus/scasp_tests",
      lang: "Prolog",
      langColor: "#74283c",
      stars: 3,
      year: "2021",
      cats: ["prolog", "neurosymbolic"],
      desc: "Experiments in goal-directed answer set programming with s(CASP), companion to scasp_haplotype for abductive haplotype reasoning."
    },
    {
      name: "twitter_pack",
      owner: "samwalrus",
      url: "https://github.com/samwalrus/twitter_pack",
      lang: "Prolog",
      langColor: "#74283c",
      stars: 7,
      year: "2021",
      cats: ["prolog"],
      desc: "SWI-Prolog add-on pack for authenticating and querying the Twitter API directly from Prolog."
    },
    {
      name: "gwas_scar",
      owner: "samwalrus",
      url: "https://github.com/samwalrus/gwas_scar",
      lang: "R",
      langColor: "#198CE7",
      stars: 0,
      year: "2022",
      cats: ["genomics"],
      desc: "Genome-wide association study workflow analysing scar size phenotypes within the ALSPAC birth cohort."
    }
  ];

  const PUBLICATIONS = [
    {
      year: "2026",
      type: "preprint",
      firstAuthor: true,
      badge: "Working Paper · First Author",
      badgeClass: "first",
      title: "Structured Haplotype Spectrum Kernels as Tunable Timescale Filters for Fine-Scale Population Structure and Confounding Control in GWAS and Mendelian Randomization",
      authors: "<strong>Neaves SR</strong>",
      venue: "Open Monograph & Reference Implementation (2026)",
      note: "Recovers 97.7% of the time-truncated true ARG oracle without WGS rare variants; near-linear O(N^1.04) biobank scaling.",
      links: [
        { label: "Interactive Explorer ↗", url: "https://samwalrus.github.io/haplokernel/" },
        { label: "Manuscript PDF ↗", url: "https://samwalrus.github.io/haplokernel/manuscript.pdf" },
        { label: "GitHub", url: "https://github.com/samwalrus/haplokernel" }
      ],
      bibtex: `@misc{neaves2026haplokernel,\n  author = {Neaves, Samuel R.},\n  title  = {Structured Haplotype Spectrum Kernels as Tunable Timescale Filters for Fine-Scale Population Structure and Confounding Control in GWAS and Mendelian Randomization},\n  year   = {2026},\n  url    = {https://samwalrus.github.io/haplokernel/}\n}`
    },
    {
      year: "2026",
      type: "preprint",
      firstAuthor: true,
      badge: "Working Paper · First Author",
      badgeClass: "first",
      title: "When the Whole Disagrees with Its Parts: Exceptional Model Mining as a Diagnostic for Simpson’s Paradox",
      authors: "<strong>Neaves SR</strong>",
      venue: "Open Manuscript & Browser Diagnostic App (2026)",
      note: "Paired Wald distortion statistic (Q_Shift) with simultaneous Rademacher multiplier bootstrap calibration across multi-level & symbolic partitions.",
      links: [
        { label: "Live Browser App ↗", url: "https://samwalrus.github.io/simpson-emm/" },
        { label: "GitHub & Paper", url: "https://github.com/samwalrus/simpson-emm" }
      ],
      bibtex: `@misc{neaves2026simpsonemm,\n  author = {Neaves, Samuel R.},\n  title  = {When the Whole Disagrees with Its Parts: Exceptional Model Mining as a Diagnostic for Simpson's Paradox},\n  year   = {2026},\n  url    = {https://samwalrus.github.io/simpson-emm/}\n}`
    },
    {
      year: "2026",
      type: "preprint",
      firstAuthor: true,
      badge: "Working Papers · First Author",
      badgeClass: "first",
      title: "Neurosymbolic Relational Subgroup Discovery Trilogy: RelSQ, Calibrated GO-CAM Refinement (gocam-sd) & Soft Scientific Language Bias (soft-bias-sd)",
      authors: "<strong>Neaves SR</strong>",
      venue: "Companion Monographs & Pure-Python / PyTorch Suites (2026)",
      note: "Bridging schema-masked Transformers/R-GCNs, 7-table human GO-CAM causal refinement, FACE druggable paths, and deterministic Prolog-to-Logical-English compilation.",
      links: [
        { label: "soft-bias-sd ↗", url: "https://samwalrus.github.io/soft-bias-sd/" },
        { label: "gocam-sd ↗", url: "https://samwalrus.github.io/gocam-sd/" },
        { label: "RelSQ ↗", url: "https://samwalrus.github.io/transformer_propositionalization/" }
      ],
      bibtex: `@misc{neaves2026softbiassd,\n  author = {Neaves, Samuel R.},\n  title  = {Feasible and Actionable Relational Subgroup Discovery via Soft Scientific Language Bias},\n  year   = {2026},\n  url    = {https://samwalrus.github.io/soft-bias-sd/}\n}`
    },
    {
      year: "2024",
      type: "peer",
      firstAuthor: false,
      badge: "Peer-Reviewed",
      badgeClass: "teal",
      title: "High-resolution African HLA resource uncovers HLA-DRB1 expression effects underlying vaccine response",
      authors: "Mentzer AJ, Dilthey AT, Pollard M, Gurdasani D, Karakoc E, Carstensen T, <strong>Neaves S</strong>, et al.",
      venue: "Nature Medicine (2024)",
      note: "Large-scale immunogenetics and HLA imputation resource uncovering expression mechanisms behind vaccine response.",
      links: [
        { label: "DOI 10.1038/s41591-024-02944-5 ↗", url: "https://doi.org/10.1038/s41591-024-02944-5" }
      ],
      bibtex: `@article{mentzer2024africanhla,\n  author  = {Mentzer, Alexander J. and Dilthey, Alexander T. and others and Neaves, Samuel},\n  title   = {High-resolution African HLA resource uncovers HLA-DRB1 expression effects underlying vaccine response},\n  journal = {Nature Medicine},\n  year    = {2024},\n  doi     = {10.1038/s41591-024-02944-5}\n}`
    },
    {
      year: "2024",
      type: "peer",
      firstAuthor: false,
      badge: "Peer-Reviewed",
      badgeClass: "teal",
      title: "Exome sequencing of 20,979 individuals with epilepsy reveals shared and distinct ultra-rare genetic risk across disorder subtypes",
      authors: "Epi25 Collaborative (incl. <strong>Neaves S</strong>)",
      venue: "Nature Neuroscience, 27, 1864–1879 (2024)",
      note: "Multi-centre consortium whole-exome sequencing analysis delineating ultra-rare variant architecture across epilepsy subtypes.",
      links: [
        { label: "DOI 10.1038/s41593-024-01747-8 ↗", url: "https://doi.org/10.1038/s41593-024-01747-8" }
      ],
      bibtex: `@article{epi252024exome,\n  author  = {{Epi25 Collaborative}},\n  title   = {Exome sequencing of 20,979 individuals with epilepsy reveals shared and distinct ultra-rare genetic risk across disorder subtypes},\n  journal = {Nature Neuroscience},\n  volume  = {27},\n  pages   = {1864--1879},\n  year    = {2024},\n  doi     = {10.1038/s41593-024-01747-8}\n}`
    },
    {
      year: "2023",
      type: "peer",
      firstAuthor: false,
      badge: "Peer-Reviewed",
      badgeClass: "teal",
      title: "Collecting Food and Drink Intake Data With Voice Input (“Alexa, I just ate a donut”): Development, Usability, and Acceptability Study",
      authors: "Millard LAC, Johnson L, <strong>Neaves SR</strong>, Flach PA, Tilling K, Lawlor DA",
      venue: "JMIR mHealth and uHealth (2023) · medRxiv (2022)",
      note: "Voice-driven dietary epidemiology platform built to capture real-time nutritional intake via conversational AI.",
      links: [
        { label: "JMIR DOI 10.2196/41029 ↗", url: "https://doi.org/10.2196/41029" },
        { label: "medRxiv Preprint ↗", url: "https://doi.org/10.1101/2022.06.28.22276999" }
      ],
      bibtex: `@article{millard2023voice,\n  author  = {Millard, Louise A. C. and Johnson, Laura and Neaves, Samuel R. and Flach, Peter A. and Tilling, Kate and Lawlor, Deborah A.},\n  title   = {Collecting Food and Drink Intake Data With Voice Input: Development, Usability, and Acceptability Study},\n  journal = {JMIR mHealth and uHealth},\n  year    = {2023},\n  doi     = {10.2196/41029}\n}`
    },
    {
      year: "2022",
      type: "peer",
      firstAuthor: false,
      badge: "Peer-Reviewed",
      badgeClass: "teal",
      title: "Polygenic risks for joint developmental trajectories of internalizing and externalizing problems: findings from the ALSPAC cohort",
      authors: "Speyer LG, <strong>Neaves S</strong>, Hall HA, Hemani G, Lombardo MV, Murray AL, Auyeung B, Luciano M",
      venue: "Journal of Child Psychology and Psychiatry (2022)",
      note: "Longitudinal polygenic risk score analysis across developmental mental health trajectories in ALSPAC.",
      links: [
        { label: "DOI 10.1111/jcpp.13549 ↗", url: "https://doi.org/10.1111/jcpp.13549" }
      ],
      bibtex: `@article{speyer2022polygenic,\n  author  = {Speyer, Lydia Gabriela and Neaves, Samuel and Hall, Hildigunnur Anna and others},\n  title   = {Polygenic risks for joint developmental trajectories of internalizing and externalizing problems: findings from the ALSPAC cohort},\n  journal = {Journal of Child Psychology and Psychiatry},\n  year    = {2022},\n  doi     = {10.1111/jcpp.13549}\n}`
    },
    {
      year: "2021",
      type: "peer",
      firstAuthor: false,
      badge: "Peer-Reviewed",
      badgeClass: "teal",
      title: "Loss-of-function mutations in the melanocortin 4 receptor in a UK birth cohort",
      authors: "Wade KH, Lam BYH, Melvin A, Pan W, Corbin LJ, Hughes DA, Rainbow K, <strong>Neaves S</strong>, et al.",
      venue: "Nature Medicine (2021)",
      note: "Characterising the frequency and lifelong adiposity impact of MC4R loss-of-function variants in ALSPAC.",
      links: [
        { label: "DOI 10.1038/s41591-021-01349-y ↗", url: "https://doi.org/10.1038/s41591-021-01349-y" }
      ],
      bibtex: `@article{wade2021mc4r,\n  author  = {Wade, Kaitlin H. and Lam, Brian Y. H. and others and Neaves, Samuel},\n  title   = {Loss-of-function mutations in the melanocortin 4 receptor in a UK birth cohort},\n  journal = {Nature Medicine},\n  year    = {2021},\n  doi     = {10.1038/s41591-021-01349-y}\n}`
    },
    {
      year: "2021",
      type: "peer",
      firstAuthor: false,
      badge: "Peer-Reviewed",
      badgeClass: "teal",
      title: "Collection of genetic data at scale for a nationally representative population: the UK Millennium Cohort Study",
      authors: "Fitzsimons E, Moulton V, Hughes DA, <strong>Neaves S</strong>, Ho K, Hemani G, Timpson N, Calderwood L, Gilbert E, Ring S",
      venue: "Longitudinal and Life Course Studies (2021)",
      note: "Cohort genomic collection, QC, and data-infrastructure resource for the UK Millennium Cohort Study.",
      links: [
        { label: "DOI 10.1332/175795921X16223668101602 ↗", url: "https://doi.org/10.1332/175795921X16223668101602" }
      ],
      bibtex: `@article{fitzsimons2021mcs,\n  author  = {Fitzsimons, Emla and Moulton, Vanessa and Hughes, David A. and Neaves, Samuel and others},\n  title   = {Collection of genetic data at scale for a nationally representative population: the UK Millennium Cohort Study},\n  journal = {Longitudinal and Life Course Studies},\n  year    = {2021},\n  doi     = {10.1332/175795921X16223668101602}\n}`
    },
    {
      year: "2018",
      type: "peer",
      firstAuthor: true,
      badge: "First Author · Peer-Reviewed",
      badgeClass: "first",
      title: "Reactome Pengine: a web-logic API to the Homo sapiens Reactome",
      authors: "<strong>Neaves SR</strong>, Tsoka S, Millard LAC",
      venue: "Bioinformatics (2018)",
      note: "Conceived, designed, implemented, and led manuscript preparation for a code-to-data Prolog API over human biological pathways.",
      links: [
        { label: "DOI 10.1093/bioinformatics/bty181 ↗", url: "https://doi.org/10.1093/bioinformatics/bty181" },
        { label: "GitHub Repo", url: "https://github.com/samwalrus/reactome-pengine" }
      ],
      bibtex: `@article{neaves2018reactome,\n  author  = {Neaves, Samuel R. and Tsoka, Sophia and Millard, Louise A. C.},\n  title   = {Reactome Pengine: a web-logic API to the Homo sapiens Reactome},\n  journal = {Bioinformatics},\n  year    = {2018},\n  doi     = {10.1093/bioinformatics/bty181}\n}`
    },
    {
      year: "2015",
      type: "peer",
      firstAuthor: true,
      badge: "First Author · Peer-Reviewed",
      badgeClass: "first",
      title: "Using Inductive Logic Programming to Identify Pathway Activation Patterns in Systems Biology",
      authors: "<strong>Neaves SR</strong>, Millard LAC, Tsoka S",
      venue: "25th International Conference on Inductive Logic Programming (ILP 2015), Springer LNCS 9575, pp. 137–151",
      note: "Developed the pathway-informed ILP pipeline and evaluation framework for transparent biological rule discovery.",
      links: [
        { label: "Springer DOI 10.1007/978-3-319-40566-7_10 ↗", url: "https://doi.org/10.1007/978-3-319-40566-7_10" },
        { label: "GitHub Repo", url: "https://github.com/samwalrus/reactome_project" }
      ],
      bibtex: `@inproceedings{neaves2015ilp,\n  author    = {Neaves, Samuel R. and Millard, Louise A. C. and Tsoka, Sophia},\n  title     = {Using ILP to Identify Pathway Activation Patterns in Systems Biology},\n  booktitle = {Inductive Logic Programming (ILP 2015)},\n  series    = {Lecture Notes in Computer Science},\n  volume    = {9575},\n  pages     = {137--151},\n  publisher = {Springer},\n  year      = {2016},\n  doi       = {10.1007/978-3-319-40566-7_10}\n}`
    }
  ];

  const COMPILER_RULES = {
    gocam: {
      source: "gocam-sd · immune response",
      metric: "Unseen-donor OR = 4.27",
      link: "https://samwalrus.github.io/gocam-sd/",
      prolog: [
        { id: "head", text: "refined_subgroup(Gene) :-" },
        { id: "c1", text: "\n    in_pathway(Gene, 'GO:0006955_immune_response')," },
        { id: "c2", text: "\n    enabled_by_complex(Activity, Gene, _Complex)," },
        { id: "c3", text: "\n    has_protein_substrate(Activity, _Target)." }
      ],
      english: [
        { id: "head", text: "A gene belongs to the mechanistic sub-cohort if " },
        { id: "c1", text: "it participates in the immune response pathway (GO:0006955), " },
        { id: "c2", text: "its molecular activity is enabled through a multi-protein complex, " },
        { id: "c3", text: "and that activity directly acts on a curated protein substrate." }
      ]
    },
    softbias: {
      source: "soft-bias-sd · Alzheimer’s lens",
      metric: "81% FACE Druggable (OR = 1.47)",
      link: "https://samwalrus.github.io/soft-bias-sd/",
      prolog: [
        { id: "head", text: "actionable_target(Gene) :-" },
        { id: "c1", text: "\n    annotated_term(Gene, 'GO:0045202_synapse')," },
        { id: "c2", text: "\n    upstream_causal_path(DrugTarget, Gene, Cost)," },
        { id: "c3", text: "\n    fda_approved_target(DrugTarget), Cost =< 0.30." }
      ],
      english: [
        { id: "head", text: "A downregulated Alzheimer’s gene is prioritized as actionable when " },
        { id: "c1", text: "it localizes to the synapse (GO:0045202) " },
        { id: "c2", text: "and sits along a short directed GO-CAM causal cascade (e.g. AKT1 → RNF167 → ARL8B) " },
        { id: "c3", text: "reachable from an FDA-approved DGIdb v5 drug target at low path cost." }
      ]
    },
    reactome: {
      source: "reactome-pengine · Bioinformatics 2018",
      metric: "Code-to-data Prolog API",
      link: "https://github.com/samwalrus/reactome-pengine",
      prolog: [
        { id: "head", text: "pathway_bridge(GeneA, GeneB, Pathway) :-" },
        { id: "c1", text: "\n    reactome_reaction(Rxn, Pathway)," },
        { id: "c2", text: "\n    input_participant(Rxn, GeneA)," },
        { id: "c3", text: "\n    catalyst_or_output(Rxn, GeneB)." }
      ],
      english: [
        { id: "head", text: "Send this tiny Prolog program directly to the remote Reactome server to find every pathway where " },
        { id: "c1", text: "a curated human reaction inside that pathway " },
        { id: "c2", text: "consumes GeneA as an input participant " },
        { id: "c3", text: "and links to GeneB as a catalyst or reaction output — without downloading the whole database." }
      ]
    }
  };

  const WALRUS_DISPATCHES = [
    "My 2020 Org-mode site had a live Round Island walrus cam — since that stream retired, this scholarly walrus carries the torch.",
    "Fun fact: Walruses have 400–700 hypersensitive vibrissae (whiskers) capable of distinguishing objects the size of a grain of rice in pitch-black water — nature’s original fine-mapping tool.",
    "Prolog wisdom: ?- likes(sam, X).  X = walruses ;  X = gaston_the_basset_hound ;  X = interpretable_science ;  X = hiking_in_ireland.",
    "Why send gigabytes of data to a tiny script when you can send a tiny Prolog program to the data? (See: Reactome Pengine, Bioinformatics 2018.)",
    "Walruses can slow their heartbeat to dive for 30 minutes straight — slightly calmer than waiting for a Slurm HPC job array to clear the queue.",
    "Always happy to grab a coffee or beer and talk causal genomics, subgroup discovery, Emacs Org-mode, or Gaston."
  ];

  /* ------------------------------------------------------------------------
     2. Utility: Toast & Clipboard
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2500);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(label || "Copied to clipboard"),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(label || "Copied to clipboard");
    } catch (_) {
      showToast("Copy failed — please copy manually");
    }
    document.body.removeChild(ta);
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-copy");
      copyText(val, `Copied ${val}`);
    });
  });

  /* ------------------------------------------------------------------------
     3. Theme Switcher (Archival Light <-> Midnight Dark)
     ------------------------------------------------------------------------ */
  const rootEl = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const themeLabel = document.getElementById("theme-label");

  function applyTheme(theme) {
    if (theme === "dark") {
      rootEl.setAttribute("data-theme", "dark");
      if (themeIcon) themeIcon.textContent = "☀";
      if (themeLabel) themeLabel.textContent = "Paper";
    } else {
      rootEl.removeAttribute("data-theme");
      if (themeIcon) themeIcon.textContent = "☾";
      if (themeLabel) themeLabel.textContent = "Night";
    }
  }

  const savedTheme = localStorage.getItem("samwalrus-theme");
  if (savedTheme) {
    applyTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    applyTheme("dark");
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("samwalrus-theme", next);
      showToast(next === "dark" ? "Switched to Midnight Folio" : "Switched to Archival Folio");
    });
  }

  /* ------------------------------------------------------------------------
     4. Mobile Navigation Drawer & Scroll-Spy
     ------------------------------------------------------------------------ */
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });
    mobileDrawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  /* ------------------------------------------------------------------------
     5. Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ------------------------------------------------------------------------
     6. Hero Interactive "Neurosymbolic Bio-Lab"
     ------------------------------------------------------------------------ */
  const labTabs = document.querySelectorAll("[data-lab-tab]");
  const labPanels = {
    mr: document.getElementById("lab-mr"),
    prolog: document.getElementById("lab-prolog"),
    simpson: document.getElementById("lab-simpson")
  };

  labTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-lab-tab");
      labTabs.forEach((t) => {
        const active = t === btn;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      Object.entries(labPanels).forEach(([k, panel]) => {
        if (panel) panel.classList.toggle("active", k === target);
      });
    });
  });

  // --- Lab Tab 1: Interactive MR Causal DAG ---
  const mrState = { rel: true, pleio: false, pop: false };
  const btnRel = document.getElementById("mr-toggle-rel");
  const btnPleio = document.getElementById("mr-toggle-pleio");
  const btnPop = document.getElementById("mr-toggle-pop");
  const edgeGx = document.getElementById("edge-gx");
  const edgePleio = document.getElementById("edge-pleio");
  const edgePopG = document.getElementById("edge-pop-g");
  const edgePopY = document.getElementById("edge-pop-y");
  const nodePop = document.getElementById("node-pop");
  const mrProlog = document.getElementById("mr-prolog");
  const mrBadge = document.getElementById("mr-badge");
  const mrRem = document.getElementById("mr-remediation");

  function renderMR() {
    if (!mrProlog) return;

    btnRel.classList.toggle("is-good", mrState.rel);
    btnRel.classList.toggle("is-on", !mrState.rel);
    btnRel.setAttribute("aria-pressed", String(mrState.rel));

    btnPleio.classList.toggle("is-on", mrState.pleio);
    btnPleio.setAttribute("aria-pressed", String(mrState.pleio));

    btnPop.classList.toggle("is-on", mrState.pop);
    btnPop.setAttribute("aria-pressed", String(mrState.pop));

    edgeGx.classList.toggle("dim", !mrState.rel);
    edgePleio.classList.toggle("dim", !mrState.pleio);
    edgePopG.classList.toggle("dim", !mrState.pop);
    edgePopY.classList.toggle("dim", !mrState.pop);
    nodePop.classList.toggle("dim", !mrState.pop);

    const ok = mrState.rel && !mrState.pleio && !mrState.pop;

    const line1 = mrState.rel
      ? `<span class="pl-ok">relevant(g, x)</span>,        <span class="pl-comment">% IV1 satisfied (F &gt; 10)</span>`
      : `<span class="pl-warn">weak_instrument(g, x)</span>, <span class="pl-comment">% IV1 violated!</span>`;
    const line2 = !mrState.pop
      ? `<span class="pl-ok">independent(g, u)</span>,     <span class="pl-comment">% IV2 exchangeability</span>`
      : `<span class="pl-warn">stratified(pop, g, y)</span>, <span class="pl-comment">% IV2 violated by fine ancestry!</span>`;
    const line3 = !mrState.pleio
      ? `<span class="pl-ok">no_direct_path(g, y)</span>.  <span class="pl-comment">% IV3 exclusion restriction</span>`
      : `<span class="pl-warn">pleiotropy(g, y)</span>.      <span class="pl-comment">% IV3 horizontal pleiotropy!</span>`;

    mrProlog.innerHTML = `<span class="pl-kw">mr_valid(g, x, y)</span> :-\n    ${line1}\n    ${line2}\n    ${line3}`;

    if (ok) {
      mrBadge.textContent = "IDENTIFIABLE";
      mrBadge.className = "verdict-badge ok";
      mrRem.textContent = "IVW + coloc PP4 + Steiger directionality aligned.";
    } else {
      const issues = [];
      if (!mrState.rel) issues.push("select stronger cis-eQTL / F-stat > 10");
      if (mrState.pleio) issues.push("audit with MR-Egger, weighted median & coloc");
      if (mrState.pop) issues.push("adjust with haplokernel HSK-0.20cM PCs");
      mrBadge.textContent = "ASSUMPTION VIOLATED";
      mrBadge.className = "verdict-badge warn";
      mrRem.textContent = "Remedy: " + issues.join("; ") + ".";
    }
  }

  if (btnRel) {
    btnRel.addEventListener("click", () => { mrState.rel = !mrState.rel; renderMR(); });
    btnPleio.addEventListener("click", () => { mrState.pleio = !mrState.pleio; renderMR(); });
    btnPop.addEventListener("click", () => { mrState.pop = !mrState.pop; renderMR(); });
    renderMR();
  }

  // --- Lab Tab 2: Prolog <-> Logical English AST Compiler ---
  const prologSlot = document.getElementById("prolog-code-slot");
  const englishSlot = document.getElementById("english-text-slot");
  const ruleSourceTag = document.getElementById("rule-source-tag");
  const ruleMetric = document.getElementById("rule-metric");
  const ruleLink = document.getElementById("rule-link");
  const ruleBtns = document.querySelectorAll("[data-rule]");

  function renderCompilerRule(key) {
    const r = COMPILER_RULES[key];
    if (!r || !prologSlot || !englishSlot) return;

    ruleSourceTag.textContent = r.source;
    ruleMetric.textContent = r.metric;
    ruleLink.href = r.link;

    prologSlot.innerHTML = r.prolog
      .map((c) => `<span class="ast-clause" data-ast="${c.id}">${c.text.replace(/\n/g, "<br>")}</span>`)
      .join("");
    englishSlot.innerHTML = r.english
      .map((c) => `<span class="ast-clause" data-ast="${c.id}">${c.text}</span>`)
      .join("");

    const allClauses = document.querySelectorAll("#lab-prolog .ast-clause");
    allClauses.forEach((span) => {
      const id = span.getAttribute("data-ast");
      const setHl = (on) => {
        allClauses.forEach((s) => {
          if (s.getAttribute("data-ast") === id) s.classList.toggle("hl", on);
        });
      };
      span.addEventListener("mouseenter", () => setHl(true));
      span.addEventListener("mouseleave", () => setHl(false));
      span.addEventListener("click", () => {
        const isOn = span.classList.contains("hl");
        allClauses.forEach((s) => s.classList.remove("hl"));
        if (!isOn) setHl(true);
      });
    });
  }

  ruleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      ruleBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCompilerRule(btn.getAttribute("data-rule"));
    });
  });
  renderCompilerRule("gocam");

  // --- Lab Tab 3: Live Simpson's Paradox Scatter Flip ---
  const simpDotsLayer = document.getElementById("simp-dots-layer");
  const simpPooledBtn = document.getElementById("simp-pooled");
  const simpStratBtn = document.getElementById("simp-strat");
  const simpLinePooled = document.getElementById("simp-line-pooled");
  const simpLinesStrat = document.getElementById("simp-lines-strat");
  const simpBadge = document.getElementById("simp-badge");
  const simpCaption = document.getElementById("simp-caption");

  const SIMP_POINTS = [
    // Cluster 1 (upper left, positive within-slope)
    { x: 70, y: 66, c: "#0d5c63" }, { x: 84, y: 55, c: "#0d5c63" }, { x: 96, y: 54, c: "#0d5c63" },
    { x: 108, y: 44, c: "#0d5c63" }, { x: 120, y: 42, c: "#0d5c63" }, { x: 134, y: 34, c: "#0d5c63" },
    // Cluster 2 (mid, positive within-slope)
    { x: 162, y: 108, c: "#c8523a" }, { x: 176, y: 98, c: "#c8523a" }, { x: 192, y: 95, c: "#c8523a" },
    { x: 205, y: 83, c: "#c8523a" }, { x: 220, y: 80, c: "#c8523a" }, { x: 236, y: 70, c: "#c8523a" },
    // Cluster 3 (lower right, positive within-slope)
    { x: 260, y: 138, c: "#a8761f" }, { x: 274, y: 129, c: "#a8761f" }, { x: 290, y: 124, c: "#a8761f" },
    { x: 304, y: 112, c: "#a8761f" }, { x: 320, y: 108, c: "#a8761f" }, { x: 334, y: 99, c: "#a8761f" }
  ];

  function renderSimpson(mode) {
    if (!simpDotsLayer) return;
    const isStrat = mode === "strat";
    simpDotsLayer.innerHTML = SIMP_POINTS.map(
      (p) =>
        `<circle cx="${p.x}" cy="${p.y}" r="4.3" fill="${isStrat ? p.c : "var(--ink-secondary)"}" opacity="${isStrat ? 0.92 : 0.62}" style="transition:fill 0.3s ease, opacity 0.3s ease"/>`
    ).join("");

    simpLinePooled.style.opacity = isStrat ? "0.18" : "1";
    simpLinesStrat.style.opacity = isStrat ? "1" : "0.08";

    simpPooledBtn.classList.toggle("active", !isStrat);
    simpStratBtn.classList.toggle("active", isStrat);

    if (isStrat) {
      simpBadge.textContent = "SIMPSON_REVERSAL_ALERT · β_within = +0.070";
      simpBadge.className = "verdict-badge ok";
      simpCaption.textContent = "Every stratum slopes positively (+0.04 to +0.24) — opposite the pooled OLS slope!";
    } else {
      simpBadge.textContent = "Pooled β = −0.082";
      simpBadge.className = "verdict-badge warn";
      simpCaption.textContent = "Pooled OLS reports a misleading negative trend across hidden strata.";
    }
  }

  if (simpPooledBtn && simpStratBtn) {
    simpPooledBtn.addEventListener("click", () => renderSimpson("pooled"));
    simpStratBtn.addEventListener("click", () => renderSimpson("strat"));
    renderSimpson("pooled");
  }

  /* ------------------------------------------------------------------------
     7. Filterable & Searchable GitHub Repositories
     ------------------------------------------------------------------------ */
  const repoGrid = document.getElementById("repo-grid");
  const repoSearch = document.getElementById("repo-search");
  const repoFilterBtns = document.querySelectorAll("#repo-filters .filter-pill");
  const repoCountLabel = document.getElementById("repo-count-label");
  let activeRepoFilter = "all";

  function renderRepos() {
    if (!repoGrid) return;
    const q = (repoSearch ? repoSearch.value : "").trim().toLowerCase();

    const filtered = REPOSITORIES.filter((r) => {
      const catOk = activeRepoFilter === "all" || r.cats.includes(activeRepoFilter);
      if (!catOk) return false;
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.desc.toLowerCase().includes(q) ||
        r.lang.toLowerCase().includes(q)
      );
    });

    if (repoCountLabel) {
      repoCountLabel.textContent = `Showing ${filtered.length} of ${REPOSITORIES.length} curated repositories`;
    }

    if (!filtered.length) {
      repoGrid.innerHTML = `<div style="grid-column:1/-1; padding:28px; text-align:center; color:var(--ink-muted); border:1px dashed var(--rule-strong); border-radius:var(--radius-md);">No repositories matched "${q.replace(/</g, "&lt;")}". Try clearing the search filter.</div>`;
      return;
    }

    repoGrid.innerHTML = filtered
      .map((r) => {
        const badge = r.live
          ? `<a class="pill-badge live" href="${r.live}" target="_blank" rel="noopener">Live ↗</a>`
          : r.privateRepo
            ? `<span class="pill-badge private">Private</span>`
            : `<span class="pill-badge">${r.year}</span>`;

        const starStr = r.stars > 0 ? `<span>★ ${r.stars}</span>` : `<span>${r.year}</span>`;
        const formattedName = r.name.replace(/([_/])/g, "$1<wbr>");

        return `
          <article class="repo-card">
            <div>
              <div class="repo-head">
                <a class="repo-name" href="${r.url}" target="_blank" rel="noopener">${formattedName}</a>
                ${badge}
              </div>
              <p class="repo-desc" style="margin-top:8px;">${r.desc}</p>
            </div>
            <div class="repo-meta">
              <span class="lang-dot" style="--lang-color:${r.langColor}">${r.lang}</span>
              <div style="display:flex; gap:12px; align-items:center;">
                ${starStr}
                <a href="${r.url}" target="_blank" rel="noopener">Code ↗</a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  repoFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      repoFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeRepoFilter = btn.getAttribute("data-filter");
      renderRepos();
    });
  });

  if (repoSearch) {
    repoSearch.addEventListener("input", renderRepos);
  }
  renderRepos();

  // Optional non-blocking progressive refresh of live GitHub star counts
  if (typeof fetch === "function") {
    fetch("https://api.github.com/users/samwalrus/repos?per_page=100", {
      headers: { Accept: "application/vnd.github+json" }
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!Array.isArray(data)) return;
        const map = new Map(data.map((item) => [item.name, item]));
        let changed = false;
        REPOSITORIES.forEach((r) => {
          if (r.owner === "samwalrus" && map.has(r.name)) {
            const liveStars = map.get(r.name).stargazers_count || 0;
            if (liveStars !== r.stars) {
              r.stars = liveStars;
              changed = true;
            }
          }
        });
        if (changed) renderRepos();
      })
      .catch(() => {
        /* Gracefully retain pre-populated verified metadata offline */
      });
  }

  /* ------------------------------------------------------------------------
     8. Filterable Publications & One-Click BibTeX
     ------------------------------------------------------------------------ */
  const pubList = document.getElementById("pub-list");
  const pubFilterBtns = document.querySelectorAll("#pub-filters .filter-pill");
  let activePubFilter = "all";

  function renderPubs() {
    if (!pubList) return;
    const filtered = PUBLICATIONS.filter((p) => {
      if (activePubFilter === "all") return true;
      if (activePubFilter === "first") return p.firstAuthor;
      return p.type === activePubFilter;
    });

    pubList.innerHTML = filtered
      .map((p, idx) => {
        const linksHtml = p.links
          .map(
            (l) =>
              `<a class="pub-btn" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`
          )
          .join("");

        return `
          <article class="pub-item">
            <div class="pub-year-col">
              <span class="pub-year">${p.year}</span>
            </div>
            <div>
              <div style="margin-bottom:8px;">
                <span class="pill-badge ${p.badgeClass}">${p.badge}</span>
              </div>
              <h3 class="pub-title">${p.title}</h3>
              <p class="pub-authors">${p.authors}</p>
              <div class="pub-venue">${p.venue}</div>
              <p class="pub-note">${p.note}</p>
              <div class="pub-actions">
                ${linksHtml}
                <button class="pub-btn" type="button" data-bib-toggle="${idx}">{ } BibTeX</button>
              </div>
              <div class="bibtex-drawer" id="bib-drawer-${idx}">
                <button class="copy-bib-btn" type="button" data-bib-copy="${idx}">Copy</button>
                <pre>${p.bibtex.replace(/</g, "&lt;")}</pre>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    pubList.querySelectorAll("[data-bib-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-bib-toggle");
        const drawer = document.getElementById(`bib-drawer-${id}`);
        if (drawer) drawer.classList.toggle("open");
      });
    });

    pubList.querySelectorAll("[data-bib-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-bib-copy"));
        if (filtered[idx]) copyText(filtered[idx].bibtex, "BibTeX copied to clipboard");
      });
    });
  }

  pubFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      pubFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activePubFilter = btn.getAttribute("data-pub-filter");
      renderPubs();
    });
  });
  renderPubs();

  /* ------------------------------------------------------------------------
     9. Career, Teaching & Education Tabs
     ------------------------------------------------------------------------ */
  const careerTabs = document.querySelectorAll("[data-career-tab]");
  const careerPanes = {
    exp: document.getElementById("career-exp"),
    teach: document.getElementById("career-teach"),
    edu: document.getElementById("career-edu")
  };

  careerTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-career-tab");
      careerTabs.forEach((t) => {
        const active = t === btn;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      Object.entries(careerPanes).forEach(([k, pane]) => {
        if (pane) pane.classList.toggle("active", k === target);
      });
    });
  });

  /* ------------------------------------------------------------------------
     10. Featured Personal Video ("Ireland September 2026") Click-to-Play
     ------------------------------------------------------------------------ */
  const posterImg = document.getElementById("ireland-poster");
  if (posterImg) {
    posterImg.addEventListener("error", () => {
      if (!posterImg.dataset.fallback) {
        posterImg.dataset.fallback = "1";
        posterImg.src = "https://i.ytimg.com/vi/JM964iJjy_A/hqdefault.jpg";
      }
    });
  }

  const playBtn = document.getElementById("ireland-play-btn");
  const vidContainer = document.getElementById("ireland-video-container");
  if (playBtn && vidContainer) {
    playBtn.addEventListener("click", () => {
      vidContainer.innerHTML = `
        <iframe
          src="https://www.youtube-nocookie.com/embed/JM964iJjy_A?autoplay=1&rel=0"
          title="Ireland September 2026 — Sam Neaves"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      `;
    });
  }

  /* ------------------------------------------------------------------------
     11. Interactive Walrus Mascot Easter Egg
     ------------------------------------------------------------------------ */
  const walrusBtn = document.getElementById("walrus-mascot");
  const walrusBubble = document.getElementById("walrus-bubble");
  const walrusCounter = document.getElementById("walrus-counter");
  let walrusIdx = 0;
  let boops = 0;

  if (walrusBtn && walrusBubble) {
    walrusBtn.addEventListener("click", () => {
      boops += 1;
      walrusIdx = (walrusIdx + 1) % WALRUS_DISPATCHES.length;
      walrusBtn.classList.remove("boing");
      void walrusBtn.offsetWidth;
      walrusBtn.classList.add("boing");
      walrusBubble.innerHTML = `<strong>The Walrus Dispatch #${walrusIdx + 1}</strong>${WALRUS_DISPATCHES[walrusIdx]}`;
      if (walrusCounter) {
        walrusCounter.textContent = `${boops} ${boops === 1 ? "boop" : "boops"}`;
      }
    });
  }

  /* ------------------------------------------------------------------------
     12. Quick-Jump Command Palette (⌘K / Ctrl+K / '/')
     ------------------------------------------------------------------------ */
  const cmdBackdrop = document.getElementById("cmd-backdrop");
  const cmdInput = document.getElementById("cmd-input");
  const cmdList = document.getElementById("cmd-list");
  const openCmdBtn = document.getElementById("open-cmd");
  const closeCmdBtn = document.getElementById("cmd-close");

  const CMD_ITEMS = [
    { label: "01 · Interactive Research Apps", cat: "Section", run: () => jumpTo("#demos") },
    { label: "02 · UK DRI Contributions", cat: "Section", run: () => jumpTo("#ukdri") },
    { label: "03 · Open-Source GitHub Archive", cat: "Section", run: () => jumpTo("#repositories") },
    { label: "04 · Published Research & BibTeX", cat: "Section", run: () => jumpTo("#publications") },
    { label: "05 · Career, Teaching & Prolog", cat: "Section", run: () => jumpTo("#career") },
    { label: "06 · Beyond the Lab & Ireland Video", cat: "Section", run: () => jumpTo("#personal") },
    { label: "Launch haplokernel Explorer", cat: "Live App", run: () => window.open("https://samwalrus.github.io/haplokernel/", "_blank", "noopener") },
    { label: "Launch simpson-emm Diagnostic", cat: "Live App", run: () => window.open("https://samwalrus.github.io/simpson-emm/", "_blank", "noopener") },
    { label: "Launch soft-bias-sd Lens Switcher", cat: "Live App", run: () => window.open("https://samwalrus.github.io/soft-bias-sd/", "_blank", "noopener") },
    { label: "Launch gocam-sd Explorer", cat: "Live App", run: () => window.open("https://samwalrus.github.io/gocam-sd/", "_blank", "noopener") },
    { label: "Launch RelSQ Interactive Lab", cat: "Live App", run: () => window.open("https://samwalrus.github.io/transformer_propositionalization/", "_blank", "noopener") },
    { label: "Open Google Scholar", cat: "External", run: () => window.open("https://scholar.google.com/citations?user=gHcC7dQAAAAJ&hl=en", "_blank", "noopener") },
    { label: "Watch Playing With Prolog (YouTube)", cat: "External", run: () => window.open("https://www.youtube.com/c/PlayingWithProlog", "_blank", "noopener") },
    { label: "Watch Ireland September 2026 (YouTube)", cat: "Personal", run: () => window.open("https://www.youtube.com/watch?v=JM964iJjy_A", "_blank", "noopener") },
    { label: "Visit @tulip_walrus (Instagram)", cat: "Personal", run: () => window.open("https://www.instagram.com/tulip_walrus/", "_blank", "noopener") },
    { label: "Copy Email (sam.neaves@gmail.com)", cat: "Action", run: () => copyText("sam.neaves@gmail.com", "Copied sam.neaves@gmail.com") },
    { label: "Toggle Archival Light / Midnight Dark", cat: "Theme", run: () => themeBtn && themeBtn.click() }
  ];

  let cmdSelected = 0;
  let cmdFiltered = CMD_ITEMS.slice();

  function jumpTo(selector) {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  function renderCmdList() {
    if (!cmdList) return;
    const q = (cmdInput ? cmdInput.value : "").trim().toLowerCase();
    cmdFiltered = CMD_ITEMS.filter(
      (it) => it.label.toLowerCase().includes(q) || it.cat.toLowerCase().includes(q)
    );
    if (cmdSelected >= cmdFiltered.length) cmdSelected = 0;

    cmdList.innerHTML = cmdFiltered
      .map(
        (it, i) => `
          <button class="cmd-item ${i === cmdSelected ? "selected" : ""}" type="button" data-cmd-idx="${i}">
            <span>${it.label}</span>
            <span class="cmd-cat">${it.cat}</span>
          </button>
        `
      )
      .join("");

    cmdList.querySelectorAll("[data-cmd-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-cmd-idx"));
        closeCmd();
        if (cmdFiltered[idx]) cmdFiltered[idx].run();
      });
    });
  }

  function openCmd() {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.add("open");
    if (cmdInput) {
      cmdInput.value = "";
      cmdInput.focus();
    }
    cmdSelected = 0;
    renderCmdList();
  }

  function closeCmd() {
    if (cmdBackdrop) cmdBackdrop.classList.remove("open");
  }

  if (openCmdBtn) openCmdBtn.addEventListener("click", openCmd);
  if (closeCmdBtn) closeCmdBtn.addEventListener("click", closeCmd);
  if (cmdBackdrop) {
    cmdBackdrop.addEventListener("click", (e) => {
      if (e.target === cmdBackdrop) closeCmd();
    });
  }
  if (cmdInput) {
    cmdInput.addEventListener("input", () => {
      cmdSelected = 0;
      renderCmdList();
    });
    cmdInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        cmdSelected = (cmdSelected + 1) % Math.max(cmdFiltered.length, 1);
        renderCmdList();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        cmdSelected = (cmdSelected - 1 + Math.max(cmdFiltered.length, 1)) % Math.max(cmdFiltered.length, 1);
        renderCmdList();
      } else if (e.key === "Enter" && cmdFiltered[cmdSelected]) {
        e.preventDefault();
        const item = cmdFiltered[cmdSelected];
        closeCmd();
        item.run();
      }
    });
  }

  /* ------------------------------------------------------------------------
     12b. Portrait Lightbox Modal
     ------------------------------------------------------------------------ */
  const lbBackdrop = document.getElementById("lightbox-backdrop");
  const lbClose = document.getElementById("lightbox-close");

  function openLightbox() {
    if (lbBackdrop) lbBackdrop.classList.add("open");
  }
  function closeLightbox() {
    if (lbBackdrop) lbBackdrop.classList.remove("open");
  }

  document.querySelectorAll("[data-open-lightbox]").forEach((btn) => {
    btn.addEventListener("click", openLightbox);
  });
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbBackdrop) {
    lbBackdrop.addEventListener("click", (e) => {
      if (e.target === lbBackdrop) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdBackdrop && cmdBackdrop.classList.contains("open")) closeCmd();
      else openCmd();
    } else if (e.key === "Escape") {
      if (cmdBackdrop && cmdBackdrop.classList.contains("open")) closeCmd();
      if (lbBackdrop && lbBackdrop.classList.contains("open")) closeLightbox();
    }
  });

  /* Dynamic Year */
  const yr = document.getElementById("year-now");
  if (yr) yr.textContent = String(new Date().getFullYear());
})();
