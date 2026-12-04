// File : /TeamSamsara.Workflow/app/src/features/whats-new/ui/ChangeLinks.tsx
// Version : 1.0.0
// Latest commit: feature/1.2-help-areas
// Author : Gerrah
// Purpose : Where a change is explained in Help. One article: "How it works".
// A change that touches more than one job (doing the tasks, setting them up)
// links each article by its title. Only articles the reader can open are
// linked: a member isn't sent to the admins' article.

import { articlesOf, type ReleaseChange } from "@releases/index";
import { Link } from "react-router-dom";
import { usePermissions } from "@/core/access";
import { articleTitle, docsFor } from "@/features/onboarding";
import { docsPath } from "@/shared/constants/routePaths";
import { WhatsNewText as Text } from "./whatsNewContent";
import styles from "./WhatsNew.module.css";

export function ChangeLinks({
  change,
  version,
  className,
  onClick,
}: {
  change: ReleaseChange;
  version: string;
  className: string;
  onClick?: () => void;
}) {
  const access = usePermissions();
  const readable = new Set(
    docsFor(access.permissions).flatMap((group) =>
      group.articles.map((article) => article.id),
    ),
  );
  const ids = articlesOf(change).filter((id) => readable.has(id));
  if (ids.length === 0) return null;
  const link = (id: string, label: string) => (
    <Link
      key={id}
      to={docsPath(id)}
      state={{ fromRelease: version }}
      className={className}
      onClick={onClick}
    >
      {label} →
    </Link>
  );
  if (ids.length === 1) return link(ids[0], Text.howItWorks);
  return (
    <div className={styles.links}>
      <span className={styles.linksLabel}>{Text.howItWorks}</span>
      {ids.map((id) => link(id, articleTitle(id) ?? Text.howItWorks))}
    </div>
  );
}
