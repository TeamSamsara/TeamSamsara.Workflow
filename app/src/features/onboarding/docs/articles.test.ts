// File : /TeamSamsara.Workflow/app/src/features/onboarding/docs/articles.test.ts
// Version : 1.0.0
// Latest commit: feature/1.2-feature-pages
// Author : Gerrah
// Purpose : The help hangs together: article ids are unique, every Read next
// points at a real article, and the 1.2 guides have their TL;DR, facts and
// common questions.

import { describe, expect, it } from "vitest";
import { DocGroups } from "./articles";

const articles = DocGroups.flatMap((group) => group.articles);
const ids = new Set(articles.map((article) => article.id));

describe("the help articles", () => {
  it("have unique ids", () => {
    expect(ids.size).toBe(articles.length);
  });

  it.each(articles)("$id: Read next points at real articles", (article) => {
    for (const block of article.body)
      if (block.kind === "related")
        for (const id of block.ids) {
          expect(ids).toContain(id);
          expect(id).not.toBe(article.id);
        }
  });

  it.each([
    "your-week",
    "waiting-on-others",
    "step-order",
    "view-as-role",
    "workload",
    "flow-view",
    "preview-on-a-date",
    "workflow-changes",
  ])("%s is a full guide", (id) => {
    const article = articles.find((entry) => entry.id === id);
    expect(article?.tldr?.length).toBeGreaterThan(0);
    const kinds = new Set(article?.body.map((block) => block.kind));
    for (const kind of ["facts", "steps", "qa", "related"])
      expect(kinds).toContain(kind);
  });
});
