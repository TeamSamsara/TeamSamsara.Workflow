// File : /TeamSamsara.Workflow/app/src/views/whats-new/WhatsNewView.tsx
// Version : 1.0.0
// Latest commit: feature/1.2-patch-notes-page
// Author : Gerrah
// Purpose : What's new on its own page: the patch notes, apart from the
// Documentation. The patch notes say what changed; each change links to the
// Documentation article that says how it works.

import { WhatsNewPage } from "@/features/whats-new";
import styles from "./WhatsNewView.module.css";

export function WhatsNewView() {
  return (
    <div className={styles.page}>
      <WhatsNewPage />
    </div>
  );
}
