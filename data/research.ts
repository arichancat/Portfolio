export interface ResearchEntry {
  id: string;
  title: string;
  role: string;
  institution: string;
  supervisor?: string;
  period: string;
  researchArea: string;
  summary: string;
  contributions: string[];
  tools: string[];
  accentType: "flower" | "star";
}

export const researchEntries: ResearchEntry[] = [
  {
    id: "uc-davis-agentic-memory",
    title: "Memory Architectures in Agentic Systems",
    role: "Research Intern",
    institution: "University of California, Davis",
    supervisor: "Supervised by Dr. Setareh Rafatirad",
    period: "Aug 2026 – Present",
    researchArea: "AI Safety & Agentic Memory",
    summary:
      "Forecasting long-horizon memory trajectories in autonomous LLM agents through a four-state lifecycle model.",
    contributions: [
      "Surveyed autonomous agent memory architectures and authored a research proposal modeling memory evolution across four states (NEW, ACTIVE, CONFLICTED, EXPIRED) using a supervised discrete-time transition model.",
      "Designed a controlled evaluation comparing lifecycle-trajectory modeling against static write-time scoring and direct future-utility prediction across stable, expiring, contradicted, and resurgent memories.",
      "Building a LoCoMo-derived labeling pipeline where LLM weak labels are validated against blinded human annotations to measure label reliability.",
    ],
    tools: ["LLM Agents", "LoCoMo", "Trajectory Modeling", "Human Annotation"],
    accentType: "flower",
  },
  {
    id: "birmingham-crypto-scam-reddit",
    title: "Crypto-Scam Victimization & Mental Health Signal Detection",
    role: "Research Intern",
    institution: "University of Birmingham",
    supervisor: "Supervised by Dr. Mark Lee",
    period: "Aug 2026 – Present",
    researchArea: "Clinical & Behavioral NLP",
    summary:
      "Designing a Reddit-sourced benchmark corpus linking crypto-scam victimization narratives to post-level mental health signals.",
    contributions: [
      "Developing a research proposal for a benchmark corpus connecting financial scam victimization narratives with post-level mental health indicators.",
      "Created a lightweight behavioral (non-diagnostic) annotation schema covering content type, distress level, and binary flags including self-blame and suicidal ideation.",
    ],
    tools: ["Corpus Design", "Behavioral Annotation", "Clinical NLP"],
    accentType: "star",
  },
  {
    id: "iisc-deepfake-speech",
    title: "1-Bit Deepfake Speech Detection",
    role: "IAS–INSA Summer Research Fellow (SRFP)",
    institution: "SPIRE Lab, Indian Institute of Science (IISc)",
    supervisor: "Supervised by Dr. Prasanta Kumar Ghosh",
    period: "Jun 2026 – Aug 2026",
    researchArea: "Speech Forensics & Signal Processing",
    summary:
      "Investigated whether deepfake speech artifacts survive 1-bit quantization (infinite clipping) across classical and deep-learning systems.",
    contributions: [
      "Evaluated handcrafted features (sign-statistics, LFCC) and end-to-end models (1D-CNN, TDNN, ResNet1D, wav2vec 2.0, HuBERT, WavLM) on ASVspoof 2019 LA and 2021 DF.",
      "Conducted a six-way bit-depth ablation (1/2/4/8/16/32-bit) and cross-bit-depth transfer study, uncovering a consistent 4-to-8-bit knee where upward transfer succeeds from ≥4-bit training.",
      "Achieved 0.71% dev EER at full precision with TDNN + warmup-cosine LR schedule (independently verified), and 29.66% / 16.68% dev EER using combined sign-statistics + LFCC at 1-bit and full precision.",
      "Diagnosed and resolved a systemic FLAC data-corruption issue affecting 42% of files in ASVspoof 2021 DF, hardening the training and evaluation pipeline.",
    ],
    tools: ["PyTorch", "TDNN", "wav2vec 2.0", "HuBERT", "WavLM", "LFCC"],
    accentType: "flower",
  },
  {
    id: "birmingham-betxplain",
    title: "BetXplain: Betting Promotion Detection in Social Media",
    role: "Lead Researcher",
    institution: "University of Birmingham",
    supervisor: "Supervised by Prof. Mark Lee",
    period: "Jan 2026 – May 2026",
    researchArea: "Explainable NLP",
    summary:
      "Built an explainable NLP pipeline to detect betting-promotion language on social media; accepted to Findings of IJCNLP 2026.",
    contributions: [
      "Benchmarked fine-tuned transformer architectures alongside GPT-4o chain-of-thought prompting for interpretable promotion detection.",
      "Achieved best fine-tuned performance with ELECTRA (Macro-F1: 0.742) and strongest API performance with GPT-4o CoT.",
    ],
    tools: ["ELECTRA", "Transformers", "GPT-4o CoT", "Explainable NLP"],
    accentType: "star",
  },
  {
    id: "stanford-rspc",
    title: "RSPC: Relational Stress and Psychiatry Corpus",
    role: "Lead Researcher",
    institution: "Stanford University",
    supervisor: "Supervised by Prof. Johannes Eichstaedt",
    period: "Sep 2025 – May 2026",
    researchArea: "Clinical NLP & Computational Psychiatry",
    summary:
      "Developed a clinically grounded NLP benchmark linking DSM-5-TR/ICD-11 disorders to relational stressors; accepted to WNUT Workshop @ EMNLP 2026.",
    contributions: [
      "Curated 1,799 multi-annotated social media posts with multi-label annotations and temporal phase modeling across psychiatric episode timelines.",
      "Benchmarked seven transformer architectures and GPT-4o across disorder classification (BigBird Macro-F1: 0.505), trigger detection (GPT-4o few-shot Micro-F1: 0.519), and temporal phase prediction (70.4% accuracy).",
    ],
    tools: ["BigBird", "GPT-4o", "DSM-5-TR / ICD-11", "Multi-label NLP"],
    accentType: "flower",
  },
  {
    id: "telecom-paris-fl",
    title: "Federated Learning for the Internet of Everything",
    role: "Research Collaborator",
    institution: "Telecom Paris",
    period: "May 2025 – Jul 2025",
    researchArea: "Privacy-Preserving Machine Learning",
    summary:
      "Co-authoring a large-scale survey establishing a taxonomy for federated learning in resource-constrained, heterogeneous IoE environments.",
    contributions: [
      "Synthesized methods across secure aggregation, trust modeling, formal privacy guarantees, and adversarial robustness.",
    ],
    tools: ["Federated Learning", "Secure Aggregation", "Adversarial Robustness"],
    accentType: "star",
  },
  {
    id: "incois-mit-pinn",
    title: "Physics-Informed Neural Networks for Probabilistic SST Forecasting",
    role: "Research Team Lead",
    institution: "INCOIS",
    supervisor: "In collaboration with Dr. Santanu Bhattacharya, MIT Media Lab",
    period: "Jan 2025 – Present",
    researchArea: "AI for Science & Climate Modeling",
    summary:
      "Developed a multi-scale Graph Augmented ConvLSTM with advection-diffusion constraints for probabilistic sea surface temperature forecasting.",
    contributions: [
      "Achieved an 81% improvement in CRPS and 65.8% better uncertainty calibration compared to unconstrained baselines.",
      "Reduced 15-day forecast error by 5.6%; manuscript currently in preparation.",
    ],
    tools: ["PINNs", "Graph ConvLSTM", "PyTorch", "Uncertainty Quantification"],
    accentType: "flower",
  },
  {
    id: "iith-protein-allostery",
    title: "Protein Allostery Prediction",
    role: "Research Intern",
    institution: "IIT Hyderabad",
    supervisor: "Supervised by Dr. Rajakumara Errappa & Dr. Sumohana Channappayya",
    period: "Nov – Dec 2024",
    researchArea: "AI for Science & Structural Biology",
    summary:
      "Explored physics-based machine learning approaches for predicting allosteric sites in proteins.",
    contributions: [
      "Investigated structural and physics-informed representations to identify allosteric binding sites.",
    ],
    tools: ["Physics-based ML", "Python"],
    accentType: "star",
  },
  {
    id: "incois-climate-baselines",
    title: "Climate Analytics and Spatiotemporal Forecasting",
    role: "Research Intern",
    institution: "INCOIS",
    period: "May – Jul 2024",
    researchArea: "Spatiotemporal Forecasting",
    summary:
      "Built LSTM and ARIMA baselines for sea surface temperature prediction, laying the foundation for the subsequent PINN research.",
    contributions: [
      "Implemented and evaluated classical statistical (ARIMA) and recurrent neural (LSTM) baselines on spatiotemporal oceanographic data.",
    ],
    tools: ["LSTM", "ARIMA", "Python", "Time-Series Analysis"],
    accentType: "flower",
  },
];
