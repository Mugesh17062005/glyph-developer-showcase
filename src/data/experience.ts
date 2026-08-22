export type TimelineItem = {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  type: "Education" | "Learning" | "Project" | "Certification" | "Milestone";
};

/** Placeholder timeline — replace with your real education and milestones. */
export const timeline: TimelineItem[] = [
  {
    year: "2024",
    title: "Started Programming",
    subtitle: "YOUR INSTITUTION / SELF-TAUGHT",
    description: "Placeholder — describe how you started and what you learned first.",
    type: "Learning",
  },
  {
    year: "2025",
    title: "Full Stack Projects",
    subtitle: "YOUR PROGRAM / PLACEHOLDER",
    description: "Placeholder — describe the projects you built and the stack you used.",
    type: "Project",
  },
  {
    year: "2026",
    title: "Advanced Development",
    subtitle: "YOUR CURRENT FOCUS",
    description: "Placeholder — describe your current focus area and goals.",
    type: "Milestone",
  },
];
