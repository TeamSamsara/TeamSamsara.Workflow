// File : /TeamSamsara.Workflow/app/src/features/whats-new/ui/WhatsNewPage.tsx
// Version : 2.1.0
// Latest commit: feature/1.2-feature-pages
// Author : Gerrah
// Purpose : Help › What's new: a release's full patch notes. Its header (the
// version, its date, the intro and how many changes of each kind), a version
// picker and a filter, then Highlights (each with its picture), New
// features, Improvements and Bug fixes, each change with its tagline, text,
// list and a link to the help that explains it, and the closing words.
// Administrators also see the changes only for them.

import {
  compareVersions,
  releaseForViewer,
  releases,
  type ChangeKind,
  type ReleaseChange,
} from "@releases/index";
import { useState } from "react";
import { Link } from "react-router-dom";
import { usePermissions } from "@/core/access";
import { useDisplayTime } from "@/core/workspace";
import { Select } from "@/shared/components/Fields/Select/Select";
import { SegmentedControl } from "@/shared/components/SegmentedControl/SegmentedControl";
import { docsPath } from "@/shared/constants/routePaths";
import { ReleasePicture } from "./ReleasePicture";
import { hasPicture } from "./releasePictures";
import { releaseDay, WhatsNewText as Text } from "./whatsNewContent";
import styles from "./WhatsNew.module.css";

type Filter = "all" | ChangeKind;

function ChangeText({
  change,
  version,
}: {
  change: ReleaseChange;
  version: string;
}) {
  return (
    <>
      {change.tagline ? (
        <p className={styles.tagline}>{change.tagline}</p>
      ) : null}
      <p className={styles.text}>{change.body}</p>
      {change.items?.length ? (
        <ul className={styles.list}>
          {change.items.map((item) => {
            const [lead, ...rest] = item.split(": ");
            return (
              <li key={item}>
                {rest.length ? (
                  <>
                    <b>{lead}:</b> {rest.join(": ")}
                  </>
                ) : (
                  item
                )}
              </li>
            );
          })}
        </ul>
      ) : null}
      {change.after ? <p className={styles.text}>{change.after}</p> : null}
      {change.article ? (
        <Link
          to={docsPath(change.article)}
          state={{ fromRelease: version }}
          className={styles.howItWorks}
        >
          {Text.howItWorks} →
        </Link>
      ) : null}
    </>
  );
}

function ChangeTitle({ change, level }: { change: ReleaseChange; level: 3 }) {
  const Heading = `h${level}` as const;
  return (
    <Heading className={styles.changeHeading}>
      {change.title}
      {change.audience === "admins" ? (
        <span className={styles.admins}>{Text.admins}</span>
      ) : null}
    </Heading>
  );
}

export function WhatsNewPage() {
  const access = usePermissions();
  const time = useDisplayTime();
  const isAdmin = access.can("administrator");
  const ordered = [...releases].sort((a, b) =>
    compareVersions(b.version, a.version),
  );
  const [version, setVersion] = useState(ordered[0]?.version ?? "");
  const [filter, setFilter] = useState<Filter>("all");
  const picked = ordered.find((entry) => entry.version === version);
  if (!picked) {
    return (
      <div className={styles.page}>
        <h1 className={styles.pageTitle}>{Text.pageTitle}</h1>
        <p className={styles.muted}>{Text.none}</p>
      </div>
    );
  }
  const release = releaseForViewer(picked, isAdmin);
  const isLatest = release.version === ordered[0].version;
  const highlights = release.changes.filter((change) => change.highlight);
  const of = (kind: ChangeKind) =>
    release.changes.filter(
      (change) => change.kind === kind && !change.highlight,
    );
  const shows = (kind: ChangeKind) => filter === "all" || filter === kind;
  const sections = [
    { id: "highlights", title: Text.sections.highlights, show: shows("new") },
    {
      id: "new",
      title: Text.sections.new,
      show: shows("new") && of("new").length > 0,
    },
    {
      id: "improved",
      title: Text.sections.improved,
      show: shows("improved") && of("improved").length > 0,
    },
    {
      id: "fixed",
      title: Text.sections.fixed,
      show: shows("fixed") && of("fixed").length > 0,
    },
  ].filter((section) => section.id !== "highlights" || highlights.length > 0);
  const areas = [...new Set(of("fixed").map((change) => change.area ?? ""))];
  const counts = [
    {
      label: Text.counts.highlights(highlights.length),
      value: highlights.length,
    },
    { label: Text.counts.new(of("new").length), value: of("new").length },
    {
      label: Text.counts.improved(of("improved").length),
      value: of("improved").length,
    },
    { label: Text.counts.fixed(of("fixed").length), value: of("fixed").length },
  ].filter((count) => count.value > 0);

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroMeta}>
          {isLatest ? (
            <span className={styles.latest}>{Text.latest}</span>
          ) : null}
          <span>
            {Text.releasedOn(
              releaseDay(release.date, time.dateFormat),
              release.version,
            )}
          </span>
        </div>
        <h1 className={styles.heroTitle}>
          {Text.version(release.version)}{" "}
          <span className={styles.heroAccent}>{Text.patchNotes}</span>
        </h1>
        {release.headline ? (
          <p className={styles.heroLead}>{release.headline}</p>
        ) : null}
        {(release.intro ?? [release.summary]).map((paragraph) => (
          <p key={paragraph} className={styles.heroText}>
            {paragraph}
          </p>
        ))}
        <ul className={styles.counts} aria-label={Text.inThisRelease}>
          {counts.map((count) => (
            <li key={count.label} className={styles.count}>
              <b>{count.value}</b>
              <span>{count.label}</span>
            </li>
          ))}
        </ul>
      </header>

      <div className={styles.toolbar}>
        {ordered.length > 1 ? (
          <Select
            label={Text.versionLabel}
            value={version}
            onChange={(event) => setVersion(event.target.value)}
            options={ordered.map((entry) => ({
              value: entry.version,
              label: Text.version(entry.version),
            }))}
          />
        ) : null}
        <nav aria-label={Text.onThisPage} className={styles.jump}>
          {sections
            .filter((section) => section.show)
            .map((section) => (
              <a key={section.id} href={`#notes-${section.id}`}>
                {section.title}
              </a>
            ))}
        </nav>
        <SegmentedControl<Filter>
          label={Text.filterLabel}
          options={(["all", "new", "improved", "fixed"] as const).map(
            (value) => ({
              value,
              label: value === "all" ? Text.all : Text.kinds[value],
            }),
          )}
          value={filter}
          onChange={setFilter}
        />
      </div>

      {shows("new") && highlights.length > 0 ? (
        <section
          id="notes-highlights"
          className={styles.section}
          aria-labelledby="notes-highlights-title"
        >
          <h2 id="notes-highlights-title" className={styles.sectionTitle}>
            {Text.sections.highlights}
          </h2>
          {highlights.map((change) => (
            <article key={change.title} className={styles.highlight}>
              {hasPicture(change.picture) ? (
                <div className={styles.highlightPicture} aria-hidden="true">
                  <ReleasePicture name={change.picture} />
                </div>
              ) : null}
              <div className={styles.highlightText}>
                <ChangeTitle change={change} level={3} />
                <ChangeText change={change} version={release.version} />
              </div>
            </article>
          ))}
        </section>
      ) : null}

      {(["new", "improved"] as const).map((kind) =>
        shows(kind) && of(kind).length > 0 ? (
          <section
            key={kind}
            id={`notes-${kind}`}
            className={styles.section}
            aria-labelledby={`notes-${kind}-title`}
          >
            <h2 id={`notes-${kind}-title`} className={styles.sectionTitle}>
              {Text.sections[kind]}
            </h2>
            <ul className={styles.changes}>
              {of(kind).map((change) => (
                <li key={change.title} className={styles.change}>
                  <ChangeTitle change={change} level={3} />
                  <ChangeText change={change} version={release.version} />
                </li>
              ))}
            </ul>
          </section>
        ) : null,
      )}

      {shows("fixed") && of("fixed").length > 0 ? (
        <section
          id="notes-fixed"
          className={styles.section}
          aria-labelledby="notes-fixed-title"
        >
          <h2 id="notes-fixed-title" className={styles.sectionTitle}>
            {Text.sections.fixed}
          </h2>
          {areas.map((area) => (
            <div key={area} className={styles.changes}>
              <div className={styles.change}>
                {area ? <h3 className={styles.area}>{area}</h3> : null}
                <ul className={styles.list}>
                  {of("fixed")
                    .filter((change) => (change.area ?? "") === area)
                    .map((change) => (
                      <li key={change.title}>{change.body}</li>
                    ))}
                </ul>
              </div>
            </div>
          ))}
        </section>
      ) : null}

      {release.closing && filter === "all" ? (
        <footer className={styles.closing}>
          <b>{release.closing.title}</b>
          <p className={styles.text}>{release.closing.text}</p>
        </footer>
      ) : null}
    </div>
  );
}
