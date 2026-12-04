// File : /TeamSamsara.Workflow/app/src/features/whats-new/ui/WhatsNewDialog.tsx
// Version : 2.1.0
// Latest commit: feature/1.2-feature-pages
// Author : Gerrah
// Purpose : What's new, the first time someone opens Playbook after a
// release: a header with the version, its date and how many changes, a bar
// for how far along, then its highlights one at a time (its picture across
// the panel, its tagline and text, a link to how it works), and See all,
// Skip and Next. Closing it in any way marks the release as seen. Nothing
// shows while there are no release notes.

import { highlightsOf } from "@releases/index";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useDisplayTime } from "@/core/workspace";
import { Button } from "@/shared/components/Button/Button";
import { Modal } from "@/shared/components/Modal/Modal";
import { docsPath, WhatsNewArticle } from "@/shared/constants/routePaths";
import { useWhatsNew } from "../hooks/useWhatsNew";
import { ReleasePicture } from "./ReleasePicture";
import { hasPicture } from "./releasePictures";
import {
  releaseDay,
  shortVersion,
  WhatsNewText as Text,
} from "./whatsNewContent";
import styles from "./WhatsNew.module.css";

export function WhatsNewDialog() {
  const { release, dismiss } = useWhatsNew();
  const time = useDisplayTime();
  const [at, setAt] = useState(0);
  if (!release) return null;
  const changes = highlightsOf(release);
  if (changes.length === 0) return null;
  const index = Math.min(at, changes.length - 1);
  const change = changes[index];
  const last = index === changes.length - 1;

  return (
    <Modal
      className={styles.dialog}
      title={
        <span className={styles.dialogTitle}>
          <span className={styles.eyebrow}>{Text.panelEyebrow}</span>
          <span>
            Playbook {shortVersion(release.version)}{" "}
            <span className={styles.accent}>{Text.isHere}</span>
          </span>
        </span>
      }
      description={Text.releasedCount(
        releaseDay(release.date, time.dateFormat),
        release.changes.length,
      )}
      size="wide"
      onClose={dismiss}
      footer={
        <div className={styles.footer}>
          <Link
            to={docsPath(WhatsNewArticle)}
            className={styles.everything}
            onClick={dismiss}
          >
            {Text.seeAll(release.changes.length, release.version)}
          </Link>
          <span className={styles.buttons}>
            {last ? null : (
              <Button variant="ghost" onClick={dismiss}>
                {Text.skip}
              </Button>
            )}
            <Button
              variant="primary"
              onClick={() => (last ? dismiss() : setAt(index + 1))}
            >
              {last ? Text.gotIt : Text.next}
            </Button>
          </span>
        </div>
      }
    >
      <div className={styles.panel}>
        <div
          className={styles.progress}
          role="tablist"
          aria-label={Text.position(index + 1, changes.length)}
        >
          {changes.map((entry, i) => (
            <button
              key={entry.title}
              type="button"
              role="tab"
              className={styles.step}
              aria-label={Text.show(i + 1, changes.length)}
              aria-selected={i === index}
              data-done={i <= index || undefined}
              onClick={() => setAt(i)}
            />
          ))}
        </div>
        {hasPicture(change.picture) ? (
          <div className={styles.picture} aria-hidden="true">
            <ReleasePicture name={change.picture} />
          </div>
        ) : null}
        <div className={styles.change}>
          <span className={styles.changeMeta}>
            <span className={styles.kind} data-kind={change.kind}>
              {Text.kinds[change.kind]}
            </span>
            {Text.highlightOf(index + 1, changes.length)}
          </span>
          <h3 className={styles.changeTitle}>{change.title}</h3>
          {change.tagline ? (
            <p className={styles.tagline}>{change.tagline}</p>
          ) : null}
          <p className={styles.body}>{change.body}</p>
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
          {change.article ? (
            <Link
              to={docsPath(change.article)}
              state={{ fromRelease: release.version }}
              className={styles.more}
              onClick={dismiss}
            >
              {Text.howItWorks} →
            </Link>
          ) : null}
        </div>
      </div>
    </Modal>
  );
}
