// File : /TeamSamsara.Workflow/app/src/features/whats-new/ui/ReleasePicture.tsx
// Version : 2.0.0
// Latest commit: feature/1.2-patch-notes-page
// Author : Gerrah
// Purpose : The image a release note shows: a screenshot of the app as it
// really is (the patch notes), or else a picture drawn for it (see
// releasePictures); a note with neither shows nothing.

import type { ReleaseChange } from "@releases/index";
import { hasPicture, releasePictures } from "./releasePictures";
import styles from "./WhatsNew.module.css";

export function ReleasePicture({ name }: { name: string | undefined }) {
  const Picture = name ? releasePictures[name] : undefined;
  return Picture ? <Picture /> : null;
}

/** A change's image, in the frame the page or the panel gives it. */
export function ChangeImage({
  change,
  className,
}: {
  change: ReleaseChange;
  className: string;
}) {
  if (change.screenshot)
    return (
      <div className={`${className} ${styles.shotFrame}`}>
        <img
          className={styles.shot}
          src={change.screenshot.src}
          alt={change.screenshot.alt}
          width={change.screenshot.width}
          height={change.screenshot.height}
          loading="lazy"
        />
      </div>
    );
  if (!hasPicture(change.picture)) return null;
  return (
    <div className={className} aria-hidden="true">
      <ReleasePicture name={change.picture} />
    </div>
  );
}
