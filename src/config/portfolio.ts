/**
 * Central configuration — edit this file to personalise the portfolio.
 * No component should hardcode personal information.
 */
export const portfolioConfig = {
  name: "YOUR NAME",
  initials: "YN",
  role: "Full Stack Developer",
  tagline: "Building modern, scalable and interactive digital experiences.",
  intro: "HELLO, I'M",
  location: "YOUR LOCATION",
  email: "YOUR_EMAIL@example.com",
  resume: "/resume.pdf",
  description:
    "I design and build performant web applications with a focus on clean architecture, thoughtful interaction design and measurable results.",
  seo: {
    title: "YOUR NAME | Full Stack Developer Portfolio",
    description:
      "Portfolio of YOUR NAME — Full Stack Developer building modern web applications and interactive digital experiences.",
  },
} as const;

export const socialLinks = {
  github: "YOUR_GITHUB_URL",
  linkedin: "YOUR_LINKEDIN_URL",
  instagram: "YOUR_INSTAGRAM_URL",
  twitter: "YOUR_TWITTER_URL",
  email: portfolioConfig.email,
};

/** Stats shown in the About section — update with your real numbers. */
export const stats = [
  { label: "Projects Completed", value: 24, suffix: "+" },
  { label: "Technologies", value: 18, suffix: "+" },
  { label: "Years Coding", value: 4, suffix: "" },
  { label: "Certifications", value: 6, suffix: "" },
];

export const aboutContent = {
  status: "Currently: YOUR CURRENT ROLE / STATUS",
  education: "YOUR EDUCATION",
  interests: "YOUR CAREER INTERESTS",
  philosophy:
    "Write code that is simple to read, easy to change and honest about its trade-offs. Ship, measure, refine.",
  personal:
    "Outside of building software, I spend time reading about systems design, contributing to side projects and learning new tooling.",
};

export const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Articles", id: "articles" },
  { label: "Contact", id: "contact" },
];
