export type Article = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  category: "React" | "Java" | "DSA" | "AI" | "Web Development" | "Career";
  date: string;
  readingTime: string;
  url: string;
};

/** Replace with links to your real published articles. */
export const articles: Article[] = [
  {
    id: "article-one",
    title: "ARTICLE TITLE ONE",
    description: "A short summary of what this article covers.",
    image: "/articles/article-1.jpg",
    imageAlt: "Abstract cover for article one",
    category: "React",
    date: "2026",
    readingTime: "6 min read",
    url: "YOUR_ARTICLE_URL",
  },
  {
    id: "article-two",
    title: "ARTICLE TITLE TWO",
    description: "A short summary of what this article covers.",
    image: "/articles/article-2.jpg",
    imageAlt: "Abstract cover for article two",
    category: "Java",
    date: "2026",
    readingTime: "8 min read",
    url: "YOUR_ARTICLE_URL",
  },
  {
    id: "article-three",
    title: "ARTICLE TITLE THREE",
    description: "A short summary of what this article covers.",
    image: "/articles/article-3.jpg",
    imageAlt: "Abstract cover for article three",
    category: "DSA",
    date: "2025",
    readingTime: "5 min read",
    url: "YOUR_ARTICLE_URL",
  },
];

export const allArticlesUrl = "YOUR_BLOG_URL";
