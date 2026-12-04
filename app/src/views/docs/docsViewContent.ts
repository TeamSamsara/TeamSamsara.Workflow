// File : /TeamSamsara.Workflow/app/src/views/docs/docsViewContent.ts
// Version : 1.3.0
// Latest commit: feature/1.2-help-areas
// Author : Gerrah
// Purpose : The words on the Documentation page.

export const DocsViewText = {
  title: "Documentation",
  description:
    "How every part of Playbook works. You see the articles for what your roles let you do.",
  replay: "Replay the walkthrough",
  search: "Search the documentation",
  searchPlaceholder: "Search: availability, approve, repeat, roles…",
  articles: "Articles",
  noResults: "Nothing matches that. Try other words.",
  everyone: "Everyone",
  shownTo: (who: string) => `For: ${who}`,
  shownToAll: "Shown to everyone",
  showMe: "Show me in the app",
  next: (title: string) => `Next: ${title}`,
  notFound: "That article doesn't exist, or isn't for your roles.",
  tldr: "TL;DR",
  overview: "Overview",
  inDepth: "In depth",
  questions: "Common questions",
  readNext: "Read next",
  newIn: (version: string) => `New in Playbook ${version.replace(/\.0$/, "")}`,
  backToRelease: (version: string) =>
    `Back to the ${version.replace(/\.0$/, "")} patch notes`,
} as const;
