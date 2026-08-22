export type Project = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  github: string;
  demo: string;
  category: "Full Stack" | "AI/ML" | "Web Development" | "Java" | "Python";
  year: string;
  details: {
    overview: string;
    problem: string;
    solution: string;
    features: string[];
    architecture: string;
    challenges: string;
    results: string;
  };
};

export const projectCategories = [
  "All",
  "Full Stack",
  "AI/ML",
  "Web Development",
  "Java",
  "Python",
] as const;

/**
 * Replace these placeholder entries with your real projects.
 * Links use placeholders on purpose — no fabricated repositories.
 */
export const projects: Project[] = [
  {
    id: "project-one",
    title: "PROJECT ONE",
    description: "Short description of your first featured project.",
    image: "/projects/project-1.jpg",
    imageAlt: "Abstract visual representing project one",
    technologies: ["React.js", "Spring Boot", "MySQL"],
    github: "YOUR_PROJECT_GITHUB_URL",
    demo: "YOUR_PROJECT_DEMO_URL",
    category: "Full Stack",
    year: "2026",
    details: {
      overview: "Describe what this project does and who it is for.",
      problem: "Describe the problem this project addresses.",
      solution: "Describe your approach and what you built.",
      features: ["Feature one", "Feature two", "Feature three"],
      architecture: "Describe the high-level architecture.",
      challenges: "Describe the hardest part and how you solved it.",
      results: "Describe the measurable outcome once available.",
    },
  },
  {
    id: "project-two",
    title: "PROJECT TWO",
    description: "Short description of your machine learning project.",
    image: "/projects/project-2.jpg",
    imageAlt: "Abstract visual representing project two",
    technologies: ["Python", "Flask", "MongoDB"],
    github: "YOUR_PROJECT_GITHUB_URL",
    demo: "YOUR_PROJECT_DEMO_URL",
    category: "AI/ML",
    year: "2026",
    details: {
      overview: "Describe what this project does and who it is for.",
      problem: "Describe the problem this project addresses.",
      solution: "Describe your approach and what you built.",
      features: ["Feature one", "Feature two", "Feature three"],
      architecture: "Describe the high-level architecture.",
      challenges: "Describe the hardest part and how you solved it.",
      results: "Describe the measurable outcome once available.",
    },
  },
  {
    id: "project-three",
    title: "PROJECT THREE",
    description: "Short description of your web development project.",
    image: "/projects/project-3.jpg",
    imageAlt: "Abstract visual representing project three",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "YOUR_PROJECT_GITHUB_URL",
    demo: "YOUR_PROJECT_DEMO_URL",
    category: "Web Development",
    year: "2025",
    details: {
      overview: "Describe what this project does and who it is for.",
      problem: "Describe the problem this project addresses.",
      solution: "Describe your approach and what you built.",
      features: ["Feature one", "Feature two", "Feature three"],
      architecture: "Describe the high-level architecture.",
      challenges: "Describe the hardest part and how you solved it.",
      results: "Describe the measurable outcome once available.",
    },
  },
  {
    id: "project-four",
    title: "PROJECT FOUR",
    description: "Short description of your Java project.",
    image: "/projects/project-4.jpg",
    imageAlt: "Abstract visual representing project four",
    technologies: ["Java", "Spring Boot", "MySQL"],
    github: "YOUR_PROJECT_GITHUB_URL",
    demo: "YOUR_PROJECT_DEMO_URL",
    category: "Java",
    year: "2025",
    details: {
      overview: "Describe what this project does and who it is for.",
      problem: "Describe the problem this project addresses.",
      solution: "Describe your approach and what you built.",
      features: ["Feature one", "Feature two", "Feature three"],
      architecture: "Describe the high-level architecture.",
      challenges: "Describe the hardest part and how you solved it.",
      results: "Describe the measurable outcome once available.",
    },
  },
  {
    id: "project-five",
    title: "PROJECT FIVE",
    description: "Short description of your Python project.",
    image: "/projects/project-5.jpg",
    imageAlt: "Abstract visual representing project five",
    technologies: ["Python", "Flask"],
    github: "YOUR_PROJECT_GITHUB_URL",
    demo: "YOUR_PROJECT_DEMO_URL",
    category: "Python",
    year: "2025",
    details: {
      overview: "Describe what this project does and who it is for.",
      problem: "Describe the problem this project addresses.",
      solution: "Describe your approach and what you built.",
      features: ["Feature one", "Feature two", "Feature three"],
      architecture: "Describe the high-level architecture.",
      challenges: "Describe the hardest part and how you solved it.",
      results: "Describe the measurable outcome once available.",
    },
  },
  {
    id: "project-six",
    title: "PROJECT SIX",
    description: "Short description of another full stack project.",
    image: "/projects/project-6.jpg",
    imageAlt: "Abstract visual representing project six",
    technologies: ["React.js", "Python", "MongoDB"],
    github: "YOUR_PROJECT_GITHUB_URL",
    demo: "YOUR_PROJECT_DEMO_URL",
    category: "Full Stack",
    year: "2026",
    details: {
      overview: "Describe what this project does and who it is for.",
      problem: "Describe the problem this project addresses.",
      solution: "Describe your approach and what you built.",
      features: ["Feature one", "Feature two", "Feature three"],
      architecture: "Describe the high-level architecture.",
      challenges: "Describe the hardest part and how you solved it.",
      results: "Describe the measurable outcome once available.",
    },
  },
];
