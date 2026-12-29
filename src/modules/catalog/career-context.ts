export const workAreas = [
  "All areas",
  "Frontend",
  "Backend",
  "Database",
  "AI & Data",
  "Systems",
  "Mobile",
] as const;
export const courseAreas: Record<string, string[]> = {
  python: ["Backend", "AI & Data"],
  c: ["Systems"],
  cpp: ["Systems", "AI & Data"],
  java: ["Backend", "Mobile"],
  javascript: ["Frontend", "Backend"],
  nodejs: ["Backend"],
  expressjs: ["Backend"],
  sql: ["Database", "AI & Data"],
  rust: ["Systems", "Backend"],
  kotlin: ["Mobile", "Backend"],
  swift: ["Mobile"],
};
const github =
  "https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/";
const survey = "https://survey.stackoverflow.co/2025/technology";
export const courseSignals: Record<
  string,
  { title: string; detail: string; source: string; sourceTitle: string }
> = {
  python: {
    title: "Developer growth",
    detail:
      "GitHub Octoverse 2025: Python ranked second by contributors, with 48.78% contributor growth between August 2024 and August 2025.",
    source: github,
    sourceTitle: "GitHub Octoverse 2025",
  },
  javascript: {
    title: "Developer growth",
    detail:
      "GitHub Octoverse 2025: JavaScript ranked third by contributors, with 24.79% contributor growth between August 2024 and August 2025.",
    source: github,
    sourceTitle: "GitHub Octoverse 2025",
  },
  java: {
    title: "Developer growth",
    detail:
      "GitHub Octoverse 2025: Java ranked fourth by contributors, with 20.73% contributor growth between August 2024 and August 2025.",
    source: github,
    sourceTitle: "GitHub Octoverse 2025",
  },
  cpp: {
    title: "Repository growth",
    detail:
      "GitHub reported 11.82% growth for new C++ repositories, comparing January–August 2025 with the same period in 2024.",
    source: github,
    sourceTitle: "GitHub Octoverse 2025",
  },
  c: {
    title: "Career context",
    detail:
      "C supports systems and embedded programming. This snapshot does not assign C a hiring-demand score.",
    source:
      "https://www.gnu.org/software/c-intro-and-ref/manual/c-intro-and-ref.html",
    sourceTitle: "GNU C reference",
  },
  sql: {
    title: "Developer usage",
    detail:
      "SQL was used by about 59% of respondents in Stack Overflow’s 2025 developer survey.",
    source:
      "https://stackoverflow.co/company/press/archive/stack-overflow-2025-developer-survey/",
    sourceTitle: "Stack Overflow 2025 survey",
  },
  nodejs: {
    title: "Ecosystem context",
    detail:
      "Node.js is included in Stack Overflow’s 2025 web-technology survey. Its runtime supports the JavaScript backend path; no hiring-demand score is assigned here.",
    source: survey,
    sourceTitle: "Stack Overflow 2025 technology survey",
  },
  expressjs: {
    title: "Ecosystem context",
    detail:
      "Express is a Node.js web framework for APIs and applications. No live job-market ranking is connected to this card.",
    source: "https://expressjs.com/",
    sourceTitle: "Express documentation",
  },
};
