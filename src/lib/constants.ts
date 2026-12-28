export type ProjectLink = {
  label: string;
  href: string;
};

export type FeaturedProject = {
  id: string;
  kicker: string;
  title: string;
  stat: string;
  statLabel: string;
  blurb: string;
  image: string;
  imageAlt: string;
  tags: string[];
  links: ProjectLink[];
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "missing-view",
    kicker: "02 / Multimodal ML",
    title: "Missing-View Benchmark",
    stat: "71.4%",
    statLabel: "accuracy at 50% missing. Early fusion reached 61.3%.",
    blurb:
      "I split Fashion-MNIST into two views and compared early, late and intermediate fusion as one view disappeared. Each result is the mean of three seeds.",
    image: "/images/missing-view.png",
    imageAlt:
      "Line chart of accuracy against missing-view rate for early, late and intermediate fusion.",
    tags: ["PyTorch", "NumPy", "Fashion-MNIST"],
    links: [
      {
        label: "Code and results",
        href: "https://github.com/ryan7zoom/missing-modality-fusion",
      },
    ],
  },
  {
    id: "localblock",
    kicker: "03 / Android",
    title: "LocalBlock",
    stat: "30m to 5h",
    statLabel: "focus sessions, with a strict mode that locks the controls.",
    blurb:
      "An Android app blocker I built for myself. It blocks apps on a timer, silences their notifications and logs local usage. Everything stays on the phone.",
    image: "/images/localblock.png",
    imageAlt:
      "LocalBlock cover with the app icon, a strict mode timer and its duration choices.",
    tags: ["Kotlin", "Android", "Accessibility service"],
    links: [
      {
        label: "Code",
        href: "https://github.com/ryan7zoom/LocalBlock",
      },
    ],
  },
  {
    id: "oraclepitch",
    kicker: "04 / Football forecasting",
    title: "OraclePitch",
    stat: "12,000",
    statLabel: "simulated matches per fixture",
    blurb:
      "A daily prediction system for six leagues. It writes picks before kickoff, grades them afterwards and backtests against past seasons.",
    image: "/images/oraclepitch.png",
    imageAlt:
      "Screenshot of the OraclePitch dashboard with the update time, trends, parlays and a live record.",
    tags: ["Python", "Monte Carlo", "GitHub Actions"],
    links: [
      {
        label: "Live dashboard",
        href: "https://ryan7zoom.github.io/oraclepitchv2/",
      },
      {
        label: "Code",
        href: "https://github.com/ryan7zoom/oraclepitchv2",
      },
    ],
  },
];

export const MORE_PROJECTS = [
  {
    name: "NBA Props",
    note: "Player points, rebounds and assists probabilities.",
    href: "https://github.com/ryan7zoom/nbaprops",
  },
  {
    name: "Fluid Navigation Gestures",
    note: "Android 16 community revamp.",
    href: "https://github.com/ryan7zoom/fluid-navigation-gestures-revamp",
  },
  {
    name: "Posture Police",
    note: "A small Chrome reminder for posture and water.",
    href: "https://github.com/ryan7zoom/posture-police-chrome-extension",
  },
  {
    name: "WNBA Predictions",
    note: "A daily probability dashboard for WNBA props.",
    href: "https://github.com/ryan7zoom/wnba-predictions",
  },
];

export type ResearchPaper = {
  id: number;
  year: string;
  title: string;
  description: string;
  file: string;
  code: string;
};

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: 1,
    year: "2026",
    title: "Can a Small Open LLM Keep a Secret?",
    description:
      "The full write-up behind the experiment above: 24 prompts, four conditions, raw replies, figures and code.",
    file: "/papers/small-llm-secret-study.pdf",
    code: "https://github.com/ryan7zoom/small-llm-secret-study",
  },
  {
    id: 2,
    year: "2026",
    title: "The Invisible Fingerprint: An Observational Study on Bypassing Gemini's SynthID",
    description:
      "A black-box look at whether Google's SynthID image watermark survives common handling, from social-media recompression to a phone screenshot.",
    file: "/papers/synthid-verification.pdf",
    code: "https://github.com/ryan7zoom/synthid-watermark",
  },
  {
    id: 3,
    year: "2026",
    title: "The Life Cycle of a Character in a NumPy-Based Micro-Transformer",
    description:
      "A walk through a tiny GPT-style model in NumPy: character embeddings, self-attention, backpropagation and training.",
    file: "/papers/transformer-lifecycle.pdf",
    code: "https://github.com/ryan7zoom/micro-transformer",
  },
];

export const LINKS = {
  github: "https://github.com/ryan7zoom",
  linkedin: "https://www.linkedin.com/in/yeasin-ryan/",
  email: "yeasinryan008@gmail.com",
  cv: "/Yeasin_Mehadhi_CV.pdf",
};
