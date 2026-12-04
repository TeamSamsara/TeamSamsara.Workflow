// File : /TeamSamsara.Workflow/releases/types.ts
// Version : 1.3.0
// Latest commit: feature/1.2-patch-notes-page
// Author : Gerrah
// Purpose : What a release note holds (see README.md): its version and date,
// a summary for the announcement, its intro and closing for the patch notes
// page, and its changes, each new, improved or fixed, for everyone or for
// Administrators only, with an optional tagline and list.

export const ChangeKinds = ["new", "improved", "fixed"] as const;
export type ChangeKind = (typeof ChangeKinds)[number];

export interface ReleaseChange {
  kind: ChangeKind;
  title: string;
  /** One bold line under the title ("Your team's capacity now matters."). */
  tagline?: string;
  body: string;
  /** A list after the body (the four workload statuses, the six sections). */
  items?: string[];
  /** A paragraph after the list. */
  after?: string;
  /** For fixes: the area it's in ("Events and Workflows"). */
  area?: string;
  /** Shown in the What's new panel, one at a time. */
  highlight?: boolean;
  /** Who sees it; everyone unless it says "admins". */
  audience?: "everyone" | "admins";
  /** The help article that explains it. */
  article?: string;
  /**
   * Other help articles about it, when it touches more than one job (doing
   * the tasks, and setting them up). The patch note says what changed; each
   * article says how one part of it works.
   */
  moreArticles?: string[];
  /** The name of a picture drawn for it in the app. */
  picture?: string;
  /**
   * A screenshot of the app with the test data, from app/public (like
   * "/releases/1.2/workload.webp"); shown instead of the picture. The patch
   * notes show the real thing; Help keeps its drawn, labelled pictures.
   */
  screenshot?: ReleaseScreenshot;
}

export interface ReleaseScreenshot {
  src: string;
  /** What it shows, for people who can't see it. */
  alt: string;
  width: number;
  height: number;
}

export interface Release {
  /** "1.2.0". */
  version: string;
  /** "2026-11-12": the day it goes live. */
  date: string;
  /** One or two sentences, for the notification and the email. */
  summary: string;
  /** The email's subject; "Playbook 1.2 is here" when left out. */
  subject?: string;
  /** The patch notes page: a bold first line, then paragraphs. */
  headline?: string;
  intro?: string[];
  /** The last words on the patch notes page. */
  closing?: { title: string; text: string };
  changes: ReleaseChange[];
}
