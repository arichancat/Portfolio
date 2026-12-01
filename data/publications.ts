export interface PublicationEntry {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: string;
  description: string;
  keywords: string[];
  linkLabel: string;
  url: string | null;
  isPlaceholder: boolean;
}

export const publicationsData: PublicationEntry[] = [
  {
    id: "rspc-emnlp-2026",
    title: "RSPC: Relational Stress and Psychiatry Corpus",
    authors: "P. Vangapandu, et al.",
    venue: "Accepted, WNUT Workshop @ EMNLP 2026",
    year: "2026",
    description:
      "A clinically grounded NLP benchmark of 1,799 multi-annotated social media posts linking DSM-5-TR/ICD-11 psychiatric disorders to relational stressors and episode temporal phases.",
    keywords: [
      "Clinical NLP",
      "Computational Psychiatry",
      "Benchmark",
      "Multi-label Classification",
    ],
    linkLabel: "View Publication",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=NK3DsEUAAAAJ&citation_for_view=NK3DsEUAAAAJ:d1gkVwhDpl0C",
    isPlaceholder: false,
  },
  {
    id: "betxplain-ijcnlp-2026",
    title: "BetXplain: Betting Promotion Detection in Social Media",
    authors: "P. Vangapandu, et al.",
    venue: "Accepted, Findings of IJCNLP 2026",
    year: "2026",
    description:
      "An explainable NLP pipeline for detecting betting-promotion language on social media, benchmarking fine-tuned transformers (ELECTRA) and GPT-4o chain-of-thought prompting.",
    keywords: [
      "Explainable NLP",
      "Transformers",
      "Chain-of-Thought",
      "Social Media",
    ],
    linkLabel: "View Publication",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=NK3DsEUAAAAJ&citation_for_view=NK3DsEUAAAAJ:9yKSN-GCB0IC",
    isPlaceholder: false,
  },
  {
    id: "fl-dabe-bc-fmsys-2025",
    title:
      "FL-DABE-BC: A Privacy-Enhanced Decentralized Authentication and Secure Communication Framework for FL in IoT-Enabled Smart Cities",
    authors: "S. Narkedimilli, P. P, A. V. Sriram, S. Raghav, P. Vangapandu",
    venue: "ACM FMSys ’25 (co-located with MobiSys)",
    year: "2025",
    description:
      "A privacy-enhanced decentralized authentication and secure communication framework tailored for federated learning deployments in IoT-enabled smart city environments.",
    keywords: [
      "Federated Learning",
      "Privacy-Preserving ML",
      "Decentralized Auth",
      "IoT",
    ],
    linkLabel: "View Publication",
    url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=NK3DsEUAAAAJ&citation_for_view=NK3DsEUAAAAJ:u5HHmVD_uO8C",
    isPlaceholder: false,
  },
];
