// File : /TeamSamsara.Workflow/app/src/features/whats-new/ui/releaseLinks.test.ts
// Version : 1.2.0
// Latest commit: feature/1.2-patch-notes-page
// Author : Gerrah
// Purpose : Every release note's help article and picture exists, so What's
// new never links to nothing.

import { articlesOf, releases } from "@releases/index";
import { describe, expect, it } from "vitest";
import { DocGroups } from "@/features/onboarding";
import { releasePictures } from "./releasePictures";

const articleIds = new Set(
  DocGroups.flatMap((group) => group.articles.map((article) => article.id)),
);

// The screenshots in app/public, as Vite sees them.
const screenshots = Object.keys(
  import.meta.glob("/public/releases/**/*.webp", { query: "?url" }),
);

describe("release notes", () => {
  it.each(releases.flatMap((release) => release.changes))(
    "$title links to a real article, picture and screenshot",
    (change) => {
      for (const id of articlesOf(change)) expect(articleIds).toContain(id);
      if (change.picture) expect(releasePictures[change.picture]).toBeDefined();
      if (change.screenshot) {
        expect(change.screenshot.src).toMatch(/^\/releases\//);
        expect(screenshots).toContain("/public" + change.screenshot.src);
        expect(change.screenshot.alt.length).toBeGreaterThan(20);
      }
    },
  );
});
