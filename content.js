/* ============================================================================
 *  content.js — 这是你唯一需要修改的文件
 * ----------------------------------------------------------------------------
 *  规则：
 *  1. 只改引号 " " 里面的文字，不要删掉引号、逗号、花括号。
 *  2. 文字里如果要用双引号，写成 \"  （前面加一个反斜杠）。
 *  3. 改完保存 → 在 GitHub 上 Commit → 约 30 秒后网站自动更新。
 *  4. 网页标题和分享描述不在这里，在 index.html 最上面（有中文注释标出）。
 * ========================================================================== */

const CONTENT = {

  /* ---------------------------------------------------------------- 首屏 --- */
  /* ------------------------------------------- 开场屏（最上面那一屏） --- */
  intro: {
    // 想整个去掉开场屏、让网站直接从现在的首屏开始 → 把 true 改成 false
    show: true,

    // 名字。\n 表示换行；括号里的部分会自动变成淡色斜体
    name: "Jiarui (Julie)\nLiu",

    // 名字下面那两行小字（\n 同样是换行）
    meta: "Bioengineering PhD student\nHarvard SEAS",

    // 右下角的滚动提示
    cue: "Scroll \u2193"
  },

  hero: {
    name: "Jiarui (Julie) Liu",

    // 一句话定位。\n 表示「这里换行」；屏幕太窄放不下时会自动再折行，不用担心。
    tagline: "How human cells acquire, maintain,\nand change their identity.",

    affiliation: "PhD student in Bioengineering, Harvard SEAS",
    previously: "Previously Peking University · MIT Koch Institute",

    // 当前状态（想暂时隐藏就写成空字符串 ""）
    status: "Currently rotating in the Bioengineering PhD program at Harvard SEAS.",

    ctaLabel: "Say hello",

    // 头像：小尺寸圆形，显示在名字旁边。
    //   想隐藏   → 改成 ""
    //   想换一张 → 把新照片覆盖成 assets/profile.jpg，这一行不用动
    photo: "assets/profile.jpg",
    photoAlt: "Portrait of Jiarui (Julie) Liu"
  },

  /* ----------------------------------------------------------------- 关于 --- */
  about: {
    heading: "About",

    paragraphs: [
      "I am drawn to questions at the intersection of fundamental biology and human health—particularly how understanding and directing the behavior of human cells, especially pluripotent stem cells, can open new possibilities for treating disease.",
      "At Peking University, where I earned my undergraduate degree in Medicine, I conducted laboratory research at the Peking University Health Science Center and completed my clinical training at Peking University First Hospital. Working across these settings sparked my interest in translational medicine and in how insights from fundamental biology can be translated into new ways of understanding and treating disease.",
      "I am now a first-year Ph.D. student in Bioengineering at the Harvard John A. Paulson School of Engineering and Applied Sciences, where I hope to continue exploring the logic of cell identity—and its implications for human health and disease."
    ],

    education: [
      {
        school: "Harvard University",
        // 校徽。留空 "" 就不显示这一个
        logo: "assets/logos/harvard.svg",
        logoAlt: "Harvard University shield",
        detail: "John A. Paulson School of Engineering and Applied Sciences",
        degree: "PhD, Bioengineering",
        dates: "Sep 2026 – Jun 2031 (expected)"
      },
      {
        school: "Massachusetts Institute of Technology",
        // 校徽。留空 "" 就不显示这一个
        logo: "assets/logos/mit.svg",
        logoAlt: "MIT logo",
        detail: "Koch Institute for Integrative Cancer Research",
        degree: "Visiting Student",
        dates: "Mar 2025 – Sep 2025"
      },
      {
        school: "Peking University",
        // 校徽。留空 "" 就不显示这一个
        logo: "assets/logos/pku.svg",
        logoAlt: "Peking University seal",
        detail: "Health Science Center",
        degree: "BMedSc / BSc (five-year program), Basic Medical Sciences",
        dates: "Sep 2021 – Jun 2026"
      }
    ]
  },

  /* ------------------------------------------------- 核心问题 + 四个角度 --- */
  interests: {
    heading: "Research Interest",

    // 首屏之后最重要的一句话，会以大字引用的形式出现。
    question: "I study how human cells acquire, maintain, and change their identity, using human pluripotent stem cell–derived models and bioengineering tools.",

    intro: "Four parts to that work:",

    cards: [
      {
        title: "Reconstruct",
        detail: "Build human stem cell–based systems that recreate the tissue contexts in which cell identity emerges and changes."
      },
      {
        title: "Interrogate",
        detail: "Make cell-state transitions observable, perturbable, and quantitatively interpretable."
      },
      {
        title: "Decode",
        detail: "Map the regulatory logic of cell-state transitions, linking transcriptional programs, chromatin states, and environmental signals to cell fate and tissue function."
      },
      {
        title: "Build",
        detail: "Translate these principles into functional tissue platforms for generating clinically relevant cell types, modeling disease, enabling drug discovery, and advancing regenerative medicine."
      }
    ]
  },

  /* ------------------------------------------------------- 研究（项目卡片） --- */
  /* 每个项目一张卡片。卡片正面是 year 和 title，
     点开之后只显示 institution / advisor / dates / location —— 很短。
     名词解释放在 terms 里：鼠标移到标题里那个词上（手机上点一下）才弹出来。

     ⚠️ terms 里的 term 必须和 title 里的写法**一模一样**（大小写、单复数都要对），
        否则那个词不会被标出来，解释也就不会出现。改标题的时候记得一起改。 */
  research: {
    heading: "Projects",

    // 这一节不放引言。以后想加一句话，填进下面的引号里就会自动出现。
    intro: "",

    projects: [
      {
        year: "2025",
        title: "Multi-Omic Dissection of MEN1 Frameshift Mutants in Colorectal Cancer using AKP organoids",
        institution: "MIT Koch Institute",
        advisor: "Dr. Yadira Soto-Feliciano",
        location: "Cambridge, Massachusetts",
        dates: "Mar – Sep 2025",
        terms: [
          { term: "Multi-Omic",
            def: "Reading several layers of the same system side by side: which genes are expressed, where proteins sit on chromatin, and which proteins bind each other." },
          { term: "MEN1",
            def: "The gene behind multiple endocrine neoplasia type 1, also mutated in colorectal cancer. It encodes menin, a protein with no enzymatic activity of its own that works as a scaffold, holding chromatin-modifying complexes at particular places on the genome." },
          { term: "Frameshift Mutants",
            def: "Mutations that insert or delete a number of bases not divisible by three. The reading frame shifts, so everything downstream is translated as a different sequence and the protein ends early with a novel tail." },
          { term: "AKP organoids",
            def: "Mouse colon organoids carrying three of the alterations found in most colorectal cancers — in Apc, Kras and Trp53, hence A-K-P. A standard background for asking what a fourth mutation adds." }
        ]
      },
      {
        year: "2024 – 2026",
        title: "Lineage Specification in iPSC-derived Human Vascular Organoids",
        institution: "Peking University",
        advisor: "Dr. Kai Wang",
        location: "Beijing, China",
        dates: "Aug 2024 – Jul 2026",
        terms: [
          { term: "Lineage Specification",
            def: "The step at which a cell commits to one identity rather than another — here, whether a blood-vessel cell becomes arterial, venous or lymphatic." },
          { term: "iPSC",
            def: "Induced pluripotent stem cell: an ordinary adult cell reprogrammed back to an embryonic-like state, from which almost any human cell type can be made." },
          { term: "Vascular Organoids",
            def: "Millimetre-scale three-dimensional tissues grown from stem cells that self-organise into blood vessels — endothelial cells forming the lumen, mural cells wrapped around them." }
        ]
      },
      {
        year: "2024 – 2025",
        title: "Generation of Vascular Organoids from human iPSCs via Orthogonal Transcription Factor Induction",
        institution: "Peking University",
        advisor: "Dr. Kai Wang",
        location: "Beijing, China",
        dates: "Aug 2024 – Jan 2025",
        terms: [
          { term: "Vascular Organoids",
            def: "Millimetre-scale three-dimensional tissues grown from stem cells that self-organise into blood vessels — endothelial cells forming the lumen, mural cells wrapped around them." },
          { term: "Orthogonal",
            def: "Two switches that do not interfere: either can be turned on, off or part-way without moving the other, so two cell types can be dialled independently in the same culture." },
          { term: "Transcription Factor Induction",
            def: "Switching on a DNA-binding protein that controls whole sets of genes — usually with a drug added to the medium — to push stem cells down a chosen lineage at a time of your choosing." }
        ]
      },
      {
        year: "2024",
        title: "Optimized Cerebral Organoid Culture and CRISPR-Mediated Fluorescent Tagging for oRG Cell",
        institution: "Westlake University",
        advisor: "Dr. Hongtao Yu",
        location: "Hangzhou, China",
        dates: "Jul – Aug 2024",
        terms: [
          { term: "Cerebral Organoid",
            def: "A three-dimensional tissue grown from stem cells that reproduces some of the layered organisation of the developing human cortex." },
          { term: "CRISPR-Mediated Fluorescent Tagging",
            def: "Using CRISPR to cut the genome at a chosen gene and insert the code for a fluorescent protein there, so any cell switching that gene on lights up and can be watched while it is still alive." },
          { term: "oRG Cell",
            def: "Outer radial glia: a progenitor abundant in the developing human cortex and scarce in mice, and part of why the human brain grows as large and as folded as it does." }
        ]
      },
      {
        year: "2023 – 2024",
        title: "A Novel Quantitative Angiogenesis Assay Based on Visualized Vascular Organoid for Drug Screening",
        institution: "Peking University",
        advisor: "Dr. Kai Wang",
        location: "Beijing, China",
        dates: "Jun 2023 – Jun 2024",
        terms: [
          { term: "Quantitative Angiogenesis Assay",
            def: "Angiogenesis is the growth of new blood vessels out of existing ones. A quantitative assay turns that response into a number that can be compared between conditions, rather than an image someone has to judge by eye." },
          { term: "Visualized Vascular Organoid",
            def: "An organoid whose cell types carry fluorescent markers, so endothelial and mural cells can be told apart under a microscope without staining." }
        ]
      }
    ]
  },

  /* --------------------------------------------------------------- 发表 --- */
  publications: {
    heading: "Publications",
    // 作者里你的名字写成 **Liu J.** （前后两个星号），网页上会自动加粗
    items: [
      {
        authors: "**Liu J.**, ..., Wang K.",
        title: "Evolving from organoid to assembloid with enhanced cellular interactions.",
        venue: "Cell Organoid",
        year: "2025",
        note: "Published online.",
        link: "https://doi.org/10.26599/CO.2025.9410010"
      },
      {
        authors: "Hong Y., **Liu J.**, ..., Wang K.",
        title: "Pluripotent stem cell-derived cardiomyocyte transplantation: marching from bench to bedside.",
        venue: "Science China Life Sciences",
        year: "2025",
        note: "68(9): 2568–2590.",
        link: "https://doi.org/10.1007/s11427-024-2801-x"
      },
      {
        authors: "Pan Z., ..., **Liu J.**, ..., Wang K.",
        title: "Generation of iPSC-derived human venous endothelial cells for the modeling of vascular malformations and drug discovery.",
        venue: "Cell Stem Cell",
        year: "2025",
        note: "32(2): 227–245.e9.",
        link: "https://doi.org/10.1016/j.stem.2024.10.015"
      }
    ]
  },

  /* --------------------------------------------------------------- 技能 --- */
  skills: {
    heading: "Skills",
    groups: [
      {
        name: "Organoid Differentiation",
        detail: "Human ESC/iPSC organoids across endoderm, mesoderm, and ectoderm: intestinal, vascular, and brain."
      },
      {
        name: "Molecular Biology",
        detail: "CRISPR toolkits, molecular cloning, RT-qPCR, Western blot, RNA-seq libraries, and ChIP-seq/CUT&RUN preparation."
      },
      {
        name: "Cell Biology",
        detail: "Directed differentiation, lentiviral production and transduction, electroporation, and flow cytometry."
      },
      {
        name: "Imaging & Microscopy",
        detail: "Cryosectioning, immunofluorescence, confocal and light-sheet microscopy, in vivo imaging, and quantitative image analysis."
      },
      {
        name: "Bioinformatics",
        detail: "Transcriptomic, epigenomic, and proteomic analysis; R, Linux, and high-performance computing."
      }
    ]
  },

  /* ----------------------------------------------------------- 荣誉奖项 --- */
  honors: {
    heading: "Honors & awards",
    groups: [
      {
        name: "Awards",
        items: [
          "Outstanding Graduate of Peking University (2026)",
          "Research Excellence Award (2025)",
          "Academic Excellence Award (2024)",
          "Merit Student of Peking University (2022 & 2023)"
        ]
      },
      {
        name: "Scholarships",
        items: [
          "Daiichi Sankyo Pharmaceutical Scholarship (2024)",
          "Outstanding Medical Student Scholarship (2023)",
          "Peking University Scholarship (2022)"
        ]
      }
    ]
  },

  /* --------------------------------------------------------------- 联系 --- */
  contact: {
    heading: "Connect",
    // [文字](网址) 会自动变成链接。想加链接就照这个格式写。
    blurb: "Open to (coffee) chats. [Email](mailto:julieliu@g.harvard.edu) and [LinkedIn](https://www.linkedin.com/in/julie-jiarui-liu-profile) are the best ways to reach me — happy to connect.",

    // 邮箱：留空 "" 就整行不显示。想重新放出来，填回邮箱地址即可。
    email: "",
    links: [
      { label: "LinkedIn",       url: "https://www.linkedin.com/in/julie-jiarui-liu-profile" },
      { label: "Google Scholar", url: "https://scholar.google.com/citations?user=6UZEiQoAAAAJ" },
      { label: "ORCID",          url: "https://orcid.org/0009-0002-5379-0045" },
      { label: "ResearchGate",   url: "https://www.researchgate.net/profile/Jiarui-Julie-Liu" }
    ]
  },

  /* --------------------------------------------------------------- 页脚 --- */
  footer: {
    // 每次大改之后把这个日期改一下
    updated: "December 2026"
  },

  /* ------------------------------------------------------- 导航栏文字 --- */
  // 每一节都在导航栏里；label 是导航栏上的字，target 是那一节的 id
  nav: [
    { label: "About",        target: "about" },
    { label: "Research Interest", target: "interests" },
    { label: "Projects",     target: "research" },
    { label: "Publications", target: "publications" },
    { label: "Skills",       target: "skills" },
    { label: "Honors",       target: "honors" },
    { label: "Connect",      target: "contact" }
  ]
};
