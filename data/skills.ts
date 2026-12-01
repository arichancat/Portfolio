export interface SkillCategory {
  id: string;
  category: string;
  iconName: "shield" | "lock" | "brain" | "message" | "wrench";
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "ai-safety",
    category: "AI Safety",
    iconName: "shield",
    skills: [
      "AI Control",
      "Emergent Misalignment",
      "Agent Memory & Long-Horizon Trajectory Modeling",
      "Benchmark & Annotation Design",
      "Uncertainty Quantification",
    ],
  },
  {
    id: "privacy-ml",
    category: "Privacy-Preserving ML",
    iconName: "lock",
    skills: [
      "Federated Learning",
      "Differential Privacy",
      "Homomorphic Encryption",
      "SMPC",
    ],
  },
  {
    id: "ml",
    category: "Machine Learning",
    iconName: "brain",
    skills: [
      "Deep Learning",
      "Physics-Informed Neural Networks (PINNs)",
      "Graph Neural Networks (GNNs)",
    ],
  },
  {
    id: "nlp",
    category: "Natural Language Processing",
    iconName: "message",
    skills: [
      "Transformer Fine-Tuning",
      "LLM Prompting (GPT-4o)",
      "Clinical NLP",
      "Multi-label Classification",
    ],
  },
  {
    id: "tools",
    category: "Tools & Frameworks",
    iconName: "wrench",
    skills: [
      "Python",
      "PyTorch",
      "Keras",
      "Pandas",
      "OpenCV",
      "LaTeX",
      "MySQL",
    ],
  },
];
