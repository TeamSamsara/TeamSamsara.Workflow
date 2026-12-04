// File : /TeamSamsara.Workflow/app/src/features/onboarding/docs/articles.test.ts
// Version : 1.1.0
// Latest commit: feature/1.2-help-areas
// Author : Gerrah
// Purpose : The help hangs together: article ids are unique, every Read next
// points at a real article, and the 1.2 guides have their TL;DR, facts and
// common questions. An area can hold articles for different people: each
// sees only the ones meant for them.

import { describe, expect, it } from "vitest";
import type { PermissionKey } from "@/core/access";
import { articleFor, DocGroups, docsFor } from "./articles";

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

  it("show an area's articles only to the people they're for", () => {
    const member = new Set<PermissionKey>(["doAssignedTasks"]);
    const workload = docsFor(member).find((group) => group.id === "workload");
    expect(workload?.articles.map((article) => article.id)).toEqual([
      "your-week",
    ]);
    const planner = new Set<PermissionKey>(["doAssignedTasks", "planEvents"]);
    expect(
      docsFor(planner)
        .find((group) => group.id === "workload")
        ?.articles.map((article) => article.id),
    ).toEqual(["your-week", "planning-capacity"]);
  });

  it("label an article for its own people when they differ from its area's", () => {
    const group = DocGroups.find((entry) => entry.id === "workload");
    const label = (id: string) => {
      const article = group?.articles.find((entry) => entry.id === id);
      return group && article ? articleFor(group, article) : "missing";
    };
    expect(label("your-week")).toBeNull();
    expect(label("planning-capacity")).toBe("Create events");
    expect(label("workload")).toBe("Admins");
  });
});
