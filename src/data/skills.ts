export type Skill = {
  name: string;
  description: string;
  level?: string;
};

export type SkillCategory = {
  category: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    skills: [
      { name: "HTML", description: "Semantic, accessible markup" },
      { name: "CSS", description: "Responsive layouts & motion" },
      { name: "JavaScript", description: "Modern ES features" },
      { name: "React.js", description: "Component-driven interfaces" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Java", description: "OOP and core language" },
      { name: "Spring Boot", description: "REST services & DI" },
      { name: "Python", description: "Scripting & automation" },
      { name: "Flask", description: "Lightweight web APIs" },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "MySQL", description: "Relational modelling & SQL" },
      { name: "MongoDB", description: "Document data stores" },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", description: "Version control workflows" },
      { name: "GitHub", description: "Collaboration & CI" },
      { name: "VS Code", description: "Daily driver editor" },
      { name: "Postman", description: "API testing" },
    ],
  },
  {
    category: "Concepts",
    skills: [
      { name: "DSA", description: "Data structures & algorithms" },
      { name: "OOP", description: "Object oriented design" },
      { name: "REST APIs", description: "API design principles" },
      { name: "DBMS", description: "Database management" },
      { name: "Problem Solving", description: "Breaking down complexity" },
    ],
  },
];

/** Technology labels floating around the 3D hero object. */
export const heroTechIcons = [
  "Java",
  "JavaScript",
  "React",
  "Python",
  "Spring",
  "MySQL",
  "Git",
  "GitHub",
];
