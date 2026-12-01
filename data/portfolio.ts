export const portfolioData = {
  name: "Parmitha Vangapandu",
  shortName: "Parmitha V.",
  location: "Dharwad, India",
  email: "23bcs092@iiitdwd.ac.in",
  scholarUrl: "https://scholar.google.com/citations?user=NK3DsEUAAAAJ&hl=en",
  resume: {
    label: "View My Resume",
    // Replace with the direct Google Drive share link to Parmitha's CV when ready
    url: "https://drive.google.com/",
    isPlaceholder: true,
    note: "Temporary Google Drive link — replace with direct PDF URL",
  },
  education: {
    institution: "Indian Institute of Information Technology, Dharwad",
    shortInstitution: "IIIT Dharwad",
    degree: "B.Tech in Computer Science and Engineering",
    period: "2023 – 2027 (expected)",
    standing: "Fourth-year CS Undergraduate",
  },
  hero: {
    specialisation: "Responsible AI, Human-Centred AI & AI Safety Evaluation",
    specialisationDescription:
      "Exploring when an AI system truly deserves to be trusted, bridging the gap between benchmark performance and real-world reliability across AI safety, human-centred NLP, and long-horizon agentic memory.",
    coreBelief:
      "Guided by the Gita verse “उद्धरेदात्मनात्मानं नात्मानमवसादयेत्” ; knowledge and intelligence should strengthen the human ecosystem, supporting human judgement rather than undermining it.",
    aboutMe:
      "I am a fourth-year Computer Science undergraduate at IIIT Dharwad driven by a recurring question across my research: when does an AI system deserve to be trusted? My journey began with ocean forecasting at INCOIS alongside Dr. Santanu Bhattacharya (MIT Media Lab) and privacy-preserving federated learning with Télécom Paris (published at ACM FMSys ’25), where I learned that strong benchmark numbers can quietly dissolve when assumptions shift. That realization led me into human-centred NLP; building the psychiatry-grounded RSPC benchmark with Stanford (WNUT @ EMNLP 2026), studying explainable persuasion detection in BetXplain with the University of Birmingham (Findings of IJCNLP 2026), and investigating crypto-scam victimization. Alongside studying 1-bit speech forensics at IISc’s SPIRE Lab and temporal memory lifecycles in LLM agents at UC Davis, my perspective is shaped by NGO work in child mental health, NIAS’s Gifted & Talented programme, and years of Carnatic music and Kuchipudi; reminding me that meaning and reliability always depend on human context.",
    annotation: "Good humour (and research) is the way to life",
  },
  myCorner: {
    heading: "My Corner",
    intro:
      "Beyond papers, benchmarks, and experiments: a quiet space for poetry, late-night thoughts, and the artistic rhythms that shape how I see the world.",
    poem: {
      title: "In Ink & Soften Speech",
      lines: [
        "She swayed in perfection",
        "and dealt in maturity,",
        "spoke with spinal strong",
        "and moved you in soften speech,",
        "",
        "with my jaw in the air, slit slightly open",
        "eyes in tears and mind thinking nothing",
        "right,",
        "my pen moves in the ink of everything",
        "I wasn't & everything she was.",
      ],
      caption: "written in quiet ink",
    },
    instagram: {
      label: "instagram",
      handle: "@summer_and_her_nyts",
      url: "https://www.instagram.com/summer_and_her_nyts?knvt=MWRocXhtdWFyMmdudQ==",
    },
  },
  footer: {
    closingMessage: "Made with curiosity, creativity & a little bit of magic.",
    copyrightName: "Parmitha Vangapandu",
  },
} as const;
