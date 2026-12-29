export const guestTopicSlug = "variables";
export const guestTopicHref = "/guest/variables";
export const previewScreens = [
  ["dashboard", "Personalized Dashboard", "Home"],
  ["courses", "Course Selection", "Learn"],
  ["course", "Course Page", "Learn"],
  ["topic", "Topic Page", "Learn"],
  ["game", "Interactive Game Screen", "Practice"],
  ["feedback", "Feedback Screen", "Practice"],
  ["completion", "Topic Completion", "Learn"],
  ["recall", "Quick Recall", "Practice"],
  ["notes", "Notes Page", "Notes"],
  ["progress", "Progress & Analytics", "Progress"],
  ["calendar", "Calendar View", "Calendar"],
  ["calculator", "Calculator / Tools", "Calculator"],
  ["settings", "Profile & Settings", "Settings"],
  ["admin", "Admin Dashboard", "Admin"],
  ["mobile", "Mobile View", "Home"],
] as const;
export type PreviewScreen = (typeof previewScreens)[number][0];
export const courseTopics = [
  ["Introduction", "What is Python, setup, first program", "introduction"],
  [
    "Variables and Data Types",
    "int, float, string, boolean, type conversion",
    "variables",
  ],
  ["Operators", "Arithmetic, comparison, logical", "operators"],
  ["Conditional Statements", "if, elif, else", "conditionals"],
  ["Loops", "for, while, break, continue", "for-loops"],
  ["Functions", "Defining and using functions", "functions"],
] as const;
export const navigation = [
  ["dashboard", "Home", "home"],
  ["courses", "Learn", "book"],
  ["games", "Games", "play"],
  ["practice", "Practice", "play"],
  ["notes", "Notes", "notes"],
  ["progress", "Progress", "chart"],
  ["calendar", "Calendar", "calendar"],
  ["calculator", "Calculator", "calculator"],
  ["settings", "Settings", "person"],
  ["admin", "Admin preview", "chip"],
  ["quick-test", "Quick Test", "bolt"],
  ["revision", "Revision notes", "book"],
  ["badges", "Badges", "trophy"],
] as const;
