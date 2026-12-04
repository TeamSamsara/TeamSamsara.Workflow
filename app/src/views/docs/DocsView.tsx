// File : /TeamSamsara.Workflow/app/src/views/docs/DocsView.tsx
// Version : 1.4.0
// Latest commit: feature/1.2-help-areas
// Author : Gerrah
// Purpose : Documentation: the articles for what your roles let you do, in
// groups, with a search; one article open beside the list, with "Show me in
// the app" to play its walkthrough chapter. An article opens with its TL;DR,
// then the in-depth look; one about something new in the latest release says
// so, and opened from the patch notes, it links back to them. People who
// manage the workspace can view it as any role sees it.

import { latestRelease, releases } from "@releases/index";
import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ManagePermissions,
  resolvePermissions,
  usePermissions,
} from "@/core/access";
import {
  articleFor,
  DocPicture,
  docsFor,
  searchDocs,
  useWalkthrough,
  type Article,
  type Block,
  type DocGroup,
} from "@/features/onboarding";
import { WhatsNewPage, WhatsNewText } from "@/features/whats-new";
import { Banner } from "@/shared/components/Banner/Banner";
import { Button } from "@/shared/components/Button/Button";
import { Select } from "@/shared/components/Fields/Select/Select";
import { TextField } from "@/shared/components/Fields/TextField/TextField";
import { PageHeader } from "@/shared/components/PageHeader/PageHeader";
import { docsPath, WhatsNewArticle } from "@/shared/constants/routePaths";
import { DocsViewText as Text } from "./docsViewContent";
import styles from "./DocsView.module.css";

/** Words between ** and ** in bold, the rest as written. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? <b key={index}>{part}</b> : part,
      )}
    </>
  );
}

/** "Available: room for two more" → the words before the colon in bold. */
function ListItem({ text }: { text: string }) {
  if (text.includes("**"))
    return (
      <li>
        <Rich text={text} />
      </li>
    );
  const at = text.indexOf(": ");
  if (at <= 0 || at > 48) return <li>{text}</li>;
  return (
    <li>
      <b>{text.slice(0, at)}:</b> {text.slice(at + 2)}
    </li>
  );
}

function BlockView({
  block,
  titles,
}: {
  block: Block;
  /** The articles this person can open, by id, for Read next. */
  titles: ReadonlyMap<string, string>;
}) {
  switch (block.kind) {
    case "h":
      return <h3 className={styles.subheading}>{block.text}</h3>;
    case "p":
      return (
        <p className={styles.text}>
          <Rich text={block.text} />
        </p>
      );
    case "steps":
      return (
        <ol className={styles.items}>
          {block.items.map((item) => (
            <li key={item}>
              <Rich text={item} />
            </li>
          ))}
        </ol>
      );
    case "list":
      return (
        <ul className={styles.items}>
          {block.items.map((item) => (
            <ListItem key={item} text={item} />
          ))}
        </ul>
      );
    case "facts":
      return (
        <dl className={styles.facts}>
          {block.rows.map(([label, value]) => (
            <div key={label} className={styles.fact}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      );
    case "qa":
      return (
        <section className={styles.qa} aria-label={Text.questions}>
          <h3 className={styles.subheading}>{Text.questions}</h3>
          {block.items.map((item) => (
            <div key={item.q} className={styles.question}>
              <p className={styles.q}>{item.q}</p>
              {item.a.split("\n\n").map((answer) => (
                <p key={answer} className={styles.text}>
                  <Rich text={answer} />
                </p>
              ))}
            </div>
          ))}
        </section>
      );
    case "related": {
      const shown = block.ids.filter((id) => titles.has(id));
      if (shown.length === 0) return null;
      return (
        <nav className={styles.related} aria-label={Text.readNext}>
          <span className={styles.relatedLabel}>{Text.readNext}</span>
          {shown.map((id) => (
            <Link key={id} to={docsPath(id)} className={styles.relatedLink}>
              {titles.get(id)} →
            </Link>
          ))}
        </nav>
      );
    }
    default:
      return <DocPicture block={block} />;
  }
}

export function DocsView() {
  const access = usePermissions();
  const walkthrough = useWalkthrough();
  const navigate = useNavigate();
  const { articleId } = useParams();
  const [search, setSearch] = useState("");
  const [viewAs, setViewAs] = useState("");

  const canViewAs = access.canAny(ManagePermissions);
  const roles = access.roles?.roles ?? [];
  const viewedRole = roles.find((role) => role.id === viewAs);
  const permissions =
    viewedRole && access.roles
      ? resolvePermissions([viewedRole.id], access.roles)
      : access.permissions;
  const groups = docsFor(permissions);
  const titles = new Map(
    groups.flatMap((group) =>
      group.articles.map((article) => [article.id, article.title] as const),
    ),
  );
  const shown = searchDocs(groups, search);
  const all = groups.flatMap((group) =>
    group.articles.map((article) => ({ group, article })),
  );
  const isWhatsNew = articleId === WhatsNewArticle;
  const open = isWhatsNew
    ? undefined
    : articleId
      ? all.find((entry) => entry.article.id === articleId)
      : all[0];
  const nextEntry = open ? all[all.indexOf(open) + 1] : undefined;
  const chapter = open
    ? (open.article.chapter ?? open.group.chapter)
    : undefined;
  const myChapters = new Set(walkthrough.chapters.map((chapter) => chapter.id));

  return (
    <div className={styles.page}>
      <PageHeader
        title={Text.title}
        description={Text.description}
        actions={
          <Button iconStart="repeat" onClick={walkthrough.replay}>
            {Text.replay}
          </Button>
        }
      />
      <div className={styles.tools}>
        <TextField
          label={Text.search}
          hideLabel
          type="search"
          leadingIcon="search"
          placeholder={Text.searchPlaceholder}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className={styles.search}
        />
        {canViewAs ? (
          <Select
            label={Text.viewAs}
            options={[
              { value: "", label: Text.me },
              ...roles.map((role) => ({ value: role.id, label: role.name })),
            ]}
            value={viewAs}
            onChange={(event) => setViewAs(event.target.value)}
            className={styles.viewAs}
          />
        ) : null}
      </div>
      {viewedRole ? (
        <Banner tone="info">{Text.viewAsNote(viewedRole.name)}</Banner>
      ) : null}

      <div className={styles.columns}>
        <nav aria-label={Text.articles} className={styles.list}>
          <Link
            to={docsPath(WhatsNewArticle)}
            className={styles.link}
            aria-current={isWhatsNew ? "page" : undefined}
          >
            {WhatsNewText.pageTitle}
          </Link>
          {shown.length === 0 ? (
            <p className={styles.muted}>{Text.noResults}</p>
          ) : null}
          {shown.map((group) => (
            <div key={group.id} className={styles.group}>
              <div className={styles.groupHead}>
                <h2 className={styles.groupTitle}>{group.title}</h2>
                {group.summary ? (
                  <p className={styles.groupSummary}>{group.summary}</p>
                ) : null}
              </div>
              <ul className={styles.links}>
                {group.articles.map((article) => (
                  <li key={article.id}>
                    <Link
                      to={docsPath(article.id)}
                      className={styles.link}
                      aria-current={
                        open?.article.id === article.id ? "page" : undefined
                      }
                    >
                      {article.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <article className={styles.article}>
          {isWhatsNew ? (
            <WhatsNewPage />
          ) : open ? (
            <ArticleView
              titles={titles}
              group={open.group}
              article={open.article}
              canShow={
                !viewedRole &&
                Boolean(chapter) &&
                myChapters.has(chapter ?? "yours")
              }
              onShow={() => chapter && walkthrough.start([chapter])}
              next={nextEntry?.article}
              onNext={() =>
                nextEntry && navigate(docsPath(nextEntry.article.id))
              }
            />
          ) : (
            <p className={styles.muted}>{Text.notFound}</p>
          )}
        </article>
      </div>
    </div>
  );
}

function ArticleView({
  titles,
  group,
  article,
  canShow,
  onShow,
  next,
  onNext,
}: {
  titles: ReadonlyMap<string, string>;
  group: DocGroup;
  article: Article;
  canShow: boolean;
  onShow: () => void;
  next: Article | undefined;
  onNext: () => void;
}) {
  const location = useLocation();
  // Opened from the patch notes (or the What's new panel): a way back.
  const cameFromRelease =
    (location.state as { fromRelease?: string } | null)?.fromRelease ?? null;
  const latest = latestRelease(releases);
  const newIn = latest?.changes.some((change) => change.article === article.id)
    ? latest.version
    : null;
  return (
    <>
      {cameFromRelease ? (
        <Link to={docsPath(WhatsNewArticle)} className={styles.back}>
          ← {Text.backToRelease(cameFromRelease)}
        </Link>
      ) : null}
      <span className={styles.crumb}>{group.title}</span>
      <h2 className={styles.title}>{article.title}</h2>
      <span className={styles.who}>
        {newIn ? (
          <Link to={docsPath(WhatsNewArticle)} className={styles.newIn}>
            {Text.newIn(newIn)}
          </Link>
        ) : null}
        {articleFor(group, article)
          ? Text.shownTo(articleFor(group, article) ?? "")
          : Text.shownToAll}
      </span>
      {article.tldr?.length ? (
        <section className={styles.tldr} aria-label={Text.tldr}>
          <span className={styles.tldrLabel}>{Text.tldr}</span>
          <ul className={styles.tldrList}>
            {article.tldr.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      ) : null}
      {article.overview?.length ? (
        <section className={styles.overview} aria-label={Text.overview}>
          <h3 className={styles.inDepth}>{Text.overview}</h3>
          {article.overview.map((paragraph) => (
            <p key={paragraph} className={styles.text}>
              <Rich text={paragraph} />
            </p>
          ))}
        </section>
      ) : null}
      {article.tldr?.length || article.overview?.length ? (
        <h3 className={styles.inDepth}>{Text.inDepth}</h3>
      ) : null}
      {article.body.map((block, index) => (
        <BlockView key={index} block={block} titles={titles} />
      ))}
      <div className={styles.actions}>
        {canShow ? (
          <Button variant="primary" iconStart="next" onClick={onShow}>
            {Text.showMe}
          </Button>
        ) : null}
        {next ? (
          <Button variant="ghost" onClick={onNext}>
            {Text.next(next.title)}
          </Button>
        ) : null}
      </div>
    </>
  );
}
