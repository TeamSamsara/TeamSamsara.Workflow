// File : /TeamSamsara.Workflow/app/src/features/onboarding/docs/articles.ts
// Version : 1.14.0
// Latest commit: feature/1.2-help-areas
// Author : Gerrah
// Purpose : The Documentation, in groups by the area of the product (Workflows,
// Workload, Tasks…). Each article answers one question or covers one task, and
// its title says that, not the name of a button. A group (or one of its
// articles) is for the people with its permission, the same as the
// walkthrough's chapters, and "Show me in the app" plays that chapter.

import type { PermissionKey } from "@/core/access";
import type { ChapterId } from "../model/chapters";
import type { PictureName } from "./pictures";

/** One thing a picture's numbered mark points at. */
export interface Callout {
  title: string;
  text: string;
}

export type Block =
  | { kind: "p"; text: string }
  | { kind: "h"; text: string }
  | { kind: "steps"; items: readonly string[] }
  | { kind: "list"; items: readonly string[] }
  /** A picture, with what its numbered marks point at beside it. */
  | {
      kind: "figure";
      picture: PictureName;
      caption: string;
      callouts: readonly Callout[];
    }
  /** Steps side by side, each with its own small picture. */
  | {
      kind: "frames";
      items: readonly { picture: PictureName; text: string }[];
    }
  /** The same thing before and after. */
  | {
      kind: "compare";
      before: PictureName;
      after: PictureName;
      note: string;
      /** Instead of Before and After. */
      labels?: readonly [string, string];
    }
  | { kind: "tip"; text: string }
  /** The feature at a glance: where it is, who it's for, what it changes. */
  | { kind: "facts"; rows: readonly (readonly [string, string])[] }
  /** Questions people ask, each with its answer. */
  | { kind: "qa"; items: readonly { q: string; a: string }[] }
  /** Other articles worth reading next, by id. */
  | { kind: "related"; ids: readonly string[] };

/**
 * One Help article. One article answers one question, or covers one task; two
 * articles that share an idea link to each other instead of both explaining it.
 */
export interface Article {
  /** Its address; kept when the title changes, so links keep working. */
  id: string;
  /** What the reader will learn or do ("Setting step order"), not a button's name. */
  title: string;
  /** One line that tells it apart in search and the list. */
  summary: string;
  /** The practical takeaway in a few lines, shown first as TL;DR. */
  tldr?: readonly string[];
  /**
   * The problem and the thinking behind it, only as far as it's this article's:
   * context another article already gives is linked to, not told again.
   */
  overview?: readonly string[];
  /** Exactly how it works: the in-depth look. */
  body: readonly Block[];
  /** Who it's for, when not everyone its group is for (undefined: the group's). */
  requires?: readonly PermissionKey[] | null;
  /** Its "For" label, with requires. */
  requiresLabel?: string;
  /** The walkthrough chapter that shows it, when not its group's. */
  chapter?: ChapterId;
}

export interface DocGroup {
  id: string;
  /** The area of the product ("Workflows"). */
  title: string;
  /** What the area is for, in a few words, under its title in the list. */
  summary?: string;
  /** Shown to people with one of these; null is everyone. */
  requires: readonly PermissionKey[] | null;
  /** Its label in the list, e.g. "Create events". */
  requiresLabel?: string;
  /** The walkthrough chapter that shows it in the app. */
  chapter?: ChapterId;
  articles: readonly Article[];
}

const p = (text: string): Block => ({ kind: "p", text });
const h = (text: string): Block => ({ kind: "h", text });
const steps = (...items: string[]): Block => ({ kind: "steps", items });
const list = (...items: string[]): Block => ({ kind: "list", items });
const figure = (
  picture: PictureName,
  caption: string,
  ...callouts: Callout[]
): Block => ({ kind: "figure", picture, caption, callouts });
const callout = (title: string, text: string): Callout => ({ title, text });
const frames = (...items: [PictureName, string][]): Block => ({
  kind: "frames",
  items: items.map(([picture, text]) => ({ picture, text })),
});
const compare = (
  before: PictureName,
  after: PictureName,
  note: string,
  labels?: readonly [string, string],
): Block => ({ kind: "compare", before, after, note, labels });
const tip = (text: string): Block => ({ kind: "tip", text });
const facts = (...rows: [string, string][]): Block => ({ kind: "facts", rows });
const qa = (...items: [string, string][]): Block => ({
  kind: "qa",
  items: items.map(([q, a]) => ({ q, a })),
});
const related = (...ids: string[]): Block => ({ kind: "related", ids });

export const DocGroups: readonly DocGroup[] = [
  {
    id: "around",
    title: "Getting around",
    summary: "Find your way around Playbook",
    requires: null,
    chapter: "gettingAround",
    articles: [
      {
        id: "calendar",
        title: "The calendar",
        summary: "What shows on your calendar, and month, week or list.",
        tldr: [
          "Calendars lists every calendar you can open as cards, each on a page of its own you can link to.",
          "My calendar shows your events, events for everyone, the ones you made and your appointments.",
          "Switch between month, week and list, and turn on Show tasks to see tasks at their due time.",
        ],
        body: [
          p(
            "The calendar opens on My calendar: the events you're in, yourself or through your work groups, events for everyone, the events you made and your personal appointments.",
          ),
          figure(
            "calendarControls",
            "The calendar, on a week.",
            callout(
              "Which calendar",
              "Calendars lists every calendar you can open, as cards: My calendar, your work groups', and for people who can see everything, every group and Everything. Each opens on its own page.",
            ),
            callout(
              "Show tasks",
              "Off at first, so the calendar shows events. Turn it on to put your tasks and your groups' on it at their due time.",
            ),
            callout(
              "Month, week or list",
              "Month: one line per item, so a busy day still fits. Week: 8 AM to midnight, with anything earlier as a small marker at the top. List: everything in the month, day by day.",
            ),
            callout(
              "An event",
              "Outlined when you're in it yourself. 3/10 is how many of its tasks are done; open it to see them.",
            ),
          ),
          p(
            "The calendar remembers the view, the calendar and Show tasks you last used in this browser.",
          ),
        ],
      },
      {
        id: "events",
        title: "Events and their pages",
        summary: "Open an event to see who's in it, its details and its tasks.",
        body: [
          p("Click an event to open its page."),
          figure(
            "eventPage",
            "A workshop's page.",
            callout(
              "Who's in it",
              "People and work groups. Only they (and whoever made it, and people who see everything) can see it, unless it's for Everyone.",
            ),
            callout(
              "Its details",
              "What its workflows asked for, like the speaker. They fill in its title and its tasks' text.",
            ),
            callout(
              "Its tasks",
              "Every task it has, who has it and how far along it is.",
            ),
          ),
          p(
            "Events that are part of a set say so at the top, with a link to the set. Its ⋯ menu edits or deletes it (or, for a repeat, this one or the ones after it), and Update tasks from workflows brings its open tasks in line with its workflows.",
          ),
        ],
      },
      {
        id: "replying",
        title: "Replying: are you going?",
        summary: "Going, Maybe or Can't go, when an event asks.",
        body: [
          p(
            "Some events ask the people in them to reply. Answer on the event's page, or straight from the notification.",
          ),
          figure(
            "replyBox",
            "Replying on an event's page.",
            callout(
              "Your answer",
              "Going, Maybe or Can't go. Change it any time. The page says whether you're required or optional.",
            ),
            callout(
              "A note",
              'Optional, like "15 min late" or why you can\'t make it.',
            ),
            callout(
              "Everyone's answers",
              "How many are going, and who's still to answer.",
            ),
          ),
          h("On the calendar"),
          figure("replyMarks", "How your answer shows on an event."),
        ],
      },
      {
        id: "time-zones",
        title: "Times and your time zone",
        summary:
          "Times show in your own zone; things are planned in the workspace's.",
        body: [
          p(
            "Everything is planned in the workspace's time zone (set in Settings › General). You can see times in your own instead: pick your time zone, date format and clock on Your account.",
          ),
          compare(
            "timesOnForm",
            "timesOnEvent",
            "Someone in London planning a Toronto workshop: the form says which time it uses, and the event shows both.",
            ["Planning it", "On its page"],
          ),
        ],
      },
      {
        id: "groups-and-profiles",
        title: "Groups and profiles",
        summary: "Your teams, and who's in them.",
        body: [
          p(
            "Groups in the menu lists every work group, yours first, with your own groups under it.",
          ),
          figure(
            "groupPage",
            "A work group's page.",
            callout(
              "Its tabs",
              "Overview, then the group's own Calendar and Availability.",
            ),
            callout(
              "Its members",
              "Leads are marked. Filter them by people tag, and click a name to open their profile.",
            ),
            callout(
              "Its open tasks",
              "What the group still has to do, beside what it's about, its key links and what's coming up.",
            ),
          ),
          h("Someone's profile"),
          figure(
            "profile",
            "A member's profile.",
            callout("Their time", "What time it is for them right now."),
            callout(
              "Their usual week",
              "When they're usually free, in their time or yours.",
            ),
            callout(
              "Their tags",
              "People who can tag people click a tag to put it on or take it off.",
            ),
          ),
          p(
            "A profile also shows their groups, what's coming up for them and their tasks you can already see. Their name and photo are theirs to change, on Your account.",
          ),
        ],
      },
      {
        id: "notifications",
        title: "Notifications",
        summary: "The bell: what needs you, and reminders.",
        tldr: [
          "The bell counts what's new: tasks for you, reviews, approvals, events and reminders.",
          "New in 1.2: when a task you wait on is done, when you have room again, and when you're given a task past your capacity.",
          "Choose what you get, and by email, on Your account › Notifications.",
        ],
        body: [
          p("The bell at the top of the menu counts what's new:"),
          list(
            "A task given to you or your group, or sent to you to review.",
            "Yours approved, or sent back with changes.",
            "Events you're added to, moved or cancelled, and events asking you to reply.",
            "Reminders before a task is due and before an event starts.",
            "A task you were waiting on is done, so yours can start.",
            "You have room in your week again, or you were given a task past your capacity.",
            "For group leads: a task waiting in your group for the person it's meant for.",
          ),
          p("Nothing you do yourself notifies you."),
          figure(
            "notificationList",
            "The notifications list.",
            callout(
              "What's new",
              "Unread ones are tinted green. Open one to go to its task or event; All or Unread filters the list.",
            ),
            callout(
              "Answer right there",
              "An event asking you to reply has Going, Maybe and Can't go on it.",
            ),
            callout(
              "One for work done in bulk",
              "A planned set or repeat sends one summary, not one per task. So do tasks moved after a workflow is saved, saying how many of yours moved.",
            ),
          ),
          p(
            "Choose which kinds you get, by email too, and when you're reminded on Your account › Notifications, where a test email checks that email reaches you.",
          ),
        ],
      },
    ],
  },
  {
    id: "tasks",
    title: "Tasks",
    summary: "Do your tasks, and the ones that wait on others",
    requires: ["doAssignedTasks"],
    chapter: "myTasks",
    articles: [
      {
        id: "my-tasks",
        title: "My tasks",
        summary: "What's yours to do next, coming up, and done this week.",
        body: [
          p(
            "My tasks is what's yours to do. It opens on Mine: what's given to you by name.",
          ),
          figure(
            "myTasksPage",
            "My tasks, showing Mine in Focus.",
            callout(
              "Whose tasks",
              "Mine, My groups (adds what's given to your work groups) or Pick groups. Your choice is remembered.",
            ),
            callout(
              "How much",
              "Focus: late, today and the next 7 days. Planning: everything still to do. Done this week: what's finished, by day.",
            ),
            callout("Late first", "Anything late is always at the top."),
            callout(
              "Its event",
              "Under each task, the event it's for. Click it to open the event.",
            ),
          ),
          h("The order of your tasks"),
          p(
            "Tasks are listed by when they're due. Among tasks due at the same time, a high priority one comes first, with a flag, and a low priority one last.",
          ),
          figure("taskOrder", "One event's tasks, in due order."),
          p(
            "Tasks that can't start yet, because they wait on someone else's, are listed apart under Waiting on others.",
          ),
          p(
            "A task planned after its due time had already passed says Late from the start, so nobody's blamed for it. One whose event was deleted says Event deleted, with the event's name.",
          ),
          steps(
            "Open a task to see its notes, checklist, links and posts.",
            "Do it, then tick it, or move it to the right status.",
          ),
        ],
      },
      {
        id: "waiting-on-others",
        title: "Managing blocked tasks",
        summary:
          "Understand why a task is locked, when it becomes available, and when you can start it anyway.",
        tldr: [
          "Tasks can be locked until another task is completed, approved, sent for review, or published.",
          "Waiting tasks appear separately in My tasks, with a clear explanation of what's blocking them. You'll be notified as soon as they're ready.",
          "If work needs to move forward before a dependency is met, the assignee or a lead of their group can use Start anyway and provide a reason.",
        ],
        overview: [
          "**A blocked task is one that can't start yet because it depends on another task.** Playbook shows what it's waiting for, unlocks it the moment that happens, and tells you.",
          "Not every delay should hold the work up. Start anyway lets the task's assignee, or a lead of its group, move ahead with a reason, while what it depends on stays as it is. What a task waits for is set in its workflow, by the people who edit workflows.",
        ],
        body: [
          facts(
            [
              "Where",
              "My tasks, under Waiting on others, and on the task's page",
            ],
            ["Who", "Everyone who does tasks"],
            [
              "Comes from",
              "The order rules of the workflow step the task was made from",
            ],
            ["You're told", "With a notification the moment it can start"],
          ),
          h("Why tasks wait"),
          p(
            "Some work only makes sense once something else is ready. For example, you can't publish an announcement before its banner has been approved.",
          ),
          p(
            "A workflow can define these relationships through order rules. Tasks created from that workflow then inherit the dependencies automatically.",
          ),
          p(
            "A waiting task is locked. You can still open it and read its details, but you can't start working on it until its dependencies are satisfied.",
          ),
          figure(
            "waitingTask",
            "A task waiting for another one to be approved.",
            callout(
              "On My tasks",
              "Locked tasks appear separately under Waiting on others, with a lock icon and an explanation of what each task is waiting for.",
            ),
            callout(
              "Start anyway",
              "When work genuinely needs to move forward, the assignee or a lead of its group can override the lock and provide a reason.",
            ),
            callout(
              "Before and after",
              "The task page displays the tasks it depends on and the tasks that depend on it, making its place in the workflow easier to understand.",
            ),
          ),
          h("What a task can wait for"),
          p(
            "A task can depend on different milestones in another task's progress:",
          ),
          list(
            "**To be done:** The previous task must be completed.",
            "**To be approved:** The previous task must be completed and approved.",
            "**To be sent for review:** Someone must submit the previous task for review.",
            "**Its live link:** The published link must be added to the previous task.",
          ),
          p(
            "Not every relationship is a blocker. Some rules only define the order in which tasks should appear without preventing them from starting.",
          ),
          p(
            "On the task page, a solid line represents a dependency that must be satisfied before work can begin. A dashed line represents an ordering relationship without a lock.",
          ),
          h("When it waits on several tasks"),
          p(
            "A task can depend on multiple previous tasks. The workflow determines whether it needs **all** of them to reach their required milestones or whether **any one** of them is enough.",
          ),
          p(
            "The task page displays this condition so you can understand exactly what needs to happen before the task becomes available.",
          ),
          h("When what it waits on is late"),
          p(
            "By default, a task remains locked until its dependencies are satisfied, regardless of how late the previous tasks become.",
          ),
          p(
            "However, workflows can be configured to let a waiting task unlock automatically when its own due time arrives. This prevents a delayed task from holding up everything that follows it.",
          ),
          p(
            "When this happens, the task is marked **Unlocked** on its page, indicating that it became available through its due-time rule rather than because its dependencies were completed.",
          ),
          h("Starting a task anyway"),
          p(
            "Sometimes a task needs to move forward even when its dependencies aren't satisfied. Start anyway allows this, while keeping the decision visible and accountable.",
          ),
          steps(
            "Open the locked task.",
            "In its Order card, select **Start anyway**.",
            "Explain why the task needs to proceed, then confirm.",
          ),
          p(
            "Once confirmed, everyone who opens the task can see who started it and why.",
          ),
          p("A few things to keep in mind:"),
          list(
            "The dependencies themselves aren't changed or removed.",
            "Starting anyway only unlocks the selected task. It doesn't unlock other tasks waiting on the same dependencies.",
            "Only the task's assignee or a lead of its group can use this option.",
            "The override can only be used once per task.",
          ),
          qa(
            [
              "Why can't I change the status of my task?",
              "Your task is probably locked. Look for the lock icon beneath its title. It will unlock automatically once its dependencies are satisfied, unless someone with permission uses Start anyway.",
            ],
            [
              "Will I know when it unlocks?",
              "Yes. You'll receive a notification as soon as the task becomes available, and it will move out of Waiting on others.",
            ],
            [
              "Who decides what a task waits for?",
              "The person configuring the workflow defines this through the Order settings of each workflow step.",
            ],
            [
              "Does starting anyway skip the approval of the task before?",
              "No. The previous task still requires its approval. Start anyway only removes the lock on your task; it doesn't change the status or requirements of its dependencies.",
            ],
          ),
          related("step-order", "my-tasks", "flow-view"),
        ],
      },
      {
        id: "review",
        title: "Sending for review",
        summary: "Some tasks need a check before they're done.",
        body: [
          p(
            "A task that needs approval can't be ticked straight away. Send it for review instead.",
          ),
          frames(
            ["reviewSend", "Finish the work, then Send for review."],
            [
              "reviewDecide",
              "Someone who approves tasks checks it: Approve, or Ask for changes.",
            ],
            [
              "reviewBack",
              "Changes come back to you with their note. Fix them and send it again.",
            ],
          ),
          p("You're notified when it's approved or sent back."),
        ],
      },
      {
        id: "live-links",
        title: "Live links",
        summary: "Tasks that ask where the post went live.",
        body: [
          p(
            "Some tasks (a post, a video) ask for the link to what you published before they can be done.",
          ),
          figure("liveLink", "Finishing a post."),
          p(
            "Paste it in, then Mark as done. It's kept on the task, so everyone can find the post.",
          ),
        ],
      },
    ],
  },
  {
    id: "workload",
    title: "Workload",
    summary: "Understand capacity and distribute work",
    requires: null,
    articles: [
      {
        id: "your-week",
        title: "Understanding your weekly workload",
        summary:
          "See your weekly workload at a glance, understand your capacity, and know why a task can't be claimed.",
        tldr: [
          "Your week gives you a clear picture of your workload: Available, Limited, At capacity or Over capacity.",
          "Bigger tasks count twice, so your workload reflects the effort involved, not just the number of tasks.",
          "Claim is disabled when a task doesn't fit your available capacity, with an explanation of why.",
        ],
        overview: [
          "**Your week shows how much work is already on your plate, as one word.** It counts both the number and the complexity of your tasks, so a week with one task that needs approval can be as full as a week with two quick ones.",
          "It also explains what Playbook decides for you: why a waiting task can't be claimed, why a task went to someone else, and when someone has given you work past your usual week. Your usual week, the number it's measured against, is set by your Owners and Administrators.",
        ],
        requires: ["doAssignedTasks"],
        chapter: "myTasks",
        body: [
          facts(
            ["Where", "My tasks, in the Your week card"],
            ["Who", "Everyone who does tasks"],
            ["Set by", "Your usual week is set by Owners and Administrators"],
            [
              "Changes",
              "As soon as a task is assigned to you, moved, or completed",
            ],
          ),
          h("Your week at a glance"),
          p(
            "Your week brings your capacity information directly into My tasks, alongside the waiting list.",
          ),
          figure(
            "yourWeek",
            "",
            callout(
              "Your week",
              "See your current workload in one word, along with the tasks contributing to it. Upcoming weeks are also displayed so you can anticipate busy periods.",
            ),
            callout(
              "Claim",
              "When a waiting task doesn't fit your available capacity, Claim is disabled and the reason is displayed. A smaller task may still fit even when a bigger one doesn't.",
            ),
            callout(
              "The four statuses",
              "Available, Limited, At capacity and Over capacity give you an immediate understanding of your workload.",
            ),
          ),
          h("What the four statuses mean"),
          list(
            "**Available:** Room for at least two more workload points, so even a bigger task fits.",
            "**Limited:** Room for one more workload point. Quick tasks can still fit, but bigger ones cannot.",
            "**At capacity:** No remaining room. New tasks are assigned to someone else or remain waiting for someone in the group.",
            "**Over capacity:** Your workload exceeds your usual weekly capacity. Only an Owner or Administrator can authorize this, and they must provide a reason.",
          ),
          h("How a week is counted"),
          list(
            "Each open task due that week counts as one. A bigger task counts as two.",
            "A task is considered bigger when it requires approval, has a checklist of 3 or more items, or publishes to 2 or more platforms.",
            "Tasks without a due time count toward every week, since they could be scheduled in any of them.",
            "Completed tasks no longer count. Tasks assigned to an entire group don't count until someone claims them.",
            "Weeks start on Monday or Sunday, depending on your workspace settings.",
          ),
          tip(
            "For example, if your usual weekly capacity is 3, and you have one quick task and one task requiring approval, your workload is 1 + 2 = 3. You're At capacity.",
          ),
          h("Claiming a waiting task"),
          steps(
            "Open My tasks. Tasks that couldn't be assigned to anyone with available capacity appear under **Waiting for someone in your group**.",
            "Claim is enabled when the task fits your available capacity in the week it's due, not necessarily the current week.",
            "If it doesn't fit, Claim is disabled and displays one of two explanations: **Too big for your week** or **No room in your week**.",
          ),
          h("When someone gives you a task"),
          p(
            "Leads and people who reassign tasks can't assign work to someone who has no remaining capacity for that week.",
          ),
          p(
            "Owners and Administrators can override this limit when necessary. They must provide a reason, which is included in the notification you receive. Your leads are also notified, and the action is recorded in Activity.",
          ),
          p(
            "When this happens, your workload status changes to **Over capacity**.",
          ),
          qa(
            [
              "Why does it say At capacity when I only have two tasks?",
              "One of your tasks is probably considered bigger, meaning it counts as two workload points. Tasks without a due time also count toward every week.",
            ],
            [
              "Can I change my usual week?",
              "No. Only Owners and Administrators can configure usual weekly capacity. If yours doesn't reflect the amount of work you can realistically take on, speak with your lead.",
            ],
            [
              "Does anyone see my number?",
              "Other people see your workload status as a word, never the actual capacity number. Only Owners and Administrators can configure and see the number.",
            ],
            [
              "I finished a task. When does my week update?",
              "Immediately. Completed tasks stop counting toward your workload as soon as they're marked as done.",
            ],
          ),
          related("workload", "my-tasks", "waiting-on-others"),
        ],
      },
      {
        id: "planning-capacity",
        title: "Planning around capacity",
        summary:
          "Know before you plan whether an event would push a group past its usual week.",
        tldr: [
          "A group's usual week is used to warn you when planned work would push it past what it usually takes on.",
          "Warnings show when you plan an event, a repeating event or several events at once, and when you preview a workflow.",
          "A warning never stops you from planning. Each group's page shows its next four weeks.",
        ],
        overview: [
          "At the group level, usual weeks provide another layer of visibility. They help you identify when planned work could exceed a group's typical capacity, so you can anticipate bottlenecks before an event is created.",
        ],
        requires: ["planEvents"],
        requiresLabel: "Create events",
        chapter: "planning",
        body: [
          facts(
            [
              "Where",
              "Planning an event, planning several at once, previewing a workflow, and a group's page",
            ],
            ["Who", "People who create events"],
            ["Needs", "A usual week on the group"],
          ),
          h("What the warning tells you"),
          p(
            "Individual capacity helps Playbook distribute existing work. Group capacity helps you see the impact of upcoming work before it is created.",
          ),
          figure(
            "planningWarning",
            "A warning on a new event, and a group's coming weeks.",
            callout(
              "The warning",
              "Playbook warns when an event, a recurring event or several planned events together would push a group beyond its usual weekly capacity. The warning is informational and never prevents you from creating the event.",
            ),
            callout(
              "Coming weeks",
              "Each group's page displays its workload over the next four weeks, provided a usual week has been configured.",
            ),
          ),
          p(
            "The same warnings also appear in **Preview on a date** within the workflow editor, allowing you to evaluate the expected workload before an event is even planned.",
          ),
          qa([
            "Why don't I see warnings for a group?",
            "Its usual week is set to None. An Owner or Administrator can set one on the group's page.",
          ]),
          related("workload", "new-event", "plan-several", "preview-on-a-date"),
        ],
      },
      {
        id: "workload",
        title: "Setting workload capacity",
        summary:
          "Configure weekly capacity for people and groups, understand how tasks are distributed, and anticipate workload before planning.",
        tldr: [
          "Everyone, every group and the workspace can have a usual week, representing how many tasks they typically take on.",
          "Playbook uses individual capacity to distribute work to people with the most room. Group capacity helps identify potential overload when planning.",
          "Owners and Administrators can override someone's capacity when necessary, provided they give a reason that's recorded in Activity.",
        ],
        overview: [
          "Distributing work fairly across a team is about more than assigning tasks to whoever is available. Without a clear understanding of everyone's workload, some people can end up taking on too much while others still have room. The same problem can happen at the group level when planning several projects or events at once.",
          "We wanted Playbook to account for capacity as part of how work is assigned and planned, rather than leaving administrators and team leads to coordinate everything manually.",
          "**Usual weeks introduce a capacity model for individuals, groups and the workspace.** Administrators can define how much work each person or group typically takes on in a week, and Playbook uses that information to understand how busy everyone is.",
          "For individuals, this directly influences task distribution. When work is handed out automatically, Playbook prioritizes people with the most available capacity instead of simply distributing tasks without considering what they already have. Members can also see their own workload through a simple status, without exposing their actual capacity numbers to everyone else.",
          "We also wanted capacity to remain flexible. Real workloads aren't always predictable, and sometimes a task needs to go to a specific person even when they're already full. That's why Owners and Administrators can override individual capacity when necessary, with a required reason and an activity record to keep those decisions transparent.",
          "The goal is to make workload distribution more predictable without turning capacity into a rigid limit that prevents teams from getting work done.",
        ],
        requires: [
          "administrator",
          "manageSettings",
          "manageMembers",
          "manageRoles",
          "manageWorkGroups",
        ],
        requiresLabel: "Admins",
        chapter: "settings",
        body: [
          facts(
            [
              "Where",
              "Settings › General (everyone), a member's page (one person), a group's page (the group)",
            ],
            ["Who", "Owners and Administrators set usual weeks"],
            [
              "People see",
              "Available, Limited, At capacity or Over capacity, never the number",
            ],
            [
              "Used by",
              "The hand-out, Claim, Reassign and the planning warnings",
            ],
          ),
          h("How workload works"),
          p(
            "Everyone has a usual week: a number representing approximately how many tasks they typically take on, from 1 to 40.",
          ),
          p(
            "Playbook compares that capacity against each person's open tasks for a given week. Each task counts as one workload point, while bigger tasks count as two. The result is translated into a status: Available, Limited, At capacity or Over capacity.",
          ),
          p(
            "Groups can also have their own usual week, representing the combined workload they typically handle. Unlike individual capacity, group capacity doesn't prevent tasks from being assigned. It's used to warn planners when upcoming work could exceed what the group usually takes on.",
          ),
          p(
            "The workspace has a default usual week that applies to everyone unless a different capacity is configured for an individual member.",
          ),
          h("Setting usual weeks"),
          p("Usual weeks can be configured at three levels:"),
          steps(
            "**Everyone:** Go to Settings › General › Workload. This is the default capacity for new members, set to 3 tasks per week unless changed.",
            "**One person:** Open their member page and configure their individual usual week, or leave it following the workspace default.",
            "**A group:** Open the group's page and configure its usual week, or select None to disable workload warnings for that group.",
          ),
          tip(
            "Start with a realistic baseline and adjust as you learn how your team works. A usual week of 3 means three quick tasks, or one bigger task and one quick one.",
          ),
          h("Who gets a task"),
          p(
            "Playbook uses individual capacity when deciding who should receive work.",
          ),
          list(
            "**A step that names someone:** The task is assigned to that person when they have available capacity for the week it's due.",
            "**A group with automatic hand-out enabled:** Playbook assigns each task to the least busy eligible person with available capacity who is free before the task's due time.",
            "**Nobody has room:** The task stays on My tasks under the group's waiting list, where someone can claim it when capacity becomes available.",
          ),
          p(
            "When someone becomes eligible to take on a waiting task, they can claim it rather than having to wait for a lead to manually redistribute the work.",
          ),
          h("Giving a task past someone's capacity"),
          p(
            "Sometimes a task needs to go to a specific person even when they have no remaining capacity. Owners and Administrators can override the usual workload restrictions when necessary.",
          ),
          figure(
            "givePast",
            "Reassigning to someone with no room.",
            callout(
              "Why it has to be them",
              "A reason is required. The assigned person receives it, the group's leads are notified, and the decision is recorded in Activity. Their usual week doesn't change.",
            ),
            callout(
              "Give past capacity",
              "Only Owners and Administrators can use this option. Other users cannot assign work to someone who has no room.",
            ),
          ),
          h("A task meant for someone"),
          p(
            "Sometimes a workflow specifies a particular person for a task, but that person doesn't have enough capacity when the task is created.",
          ),
          p(
            "Rather than forcing an assignment that exceeds their usual week, Playbook keeps the task with its group until the intended person has room.",
          ),
          figure(
            "meantFor",
            "A task waiting with its group.",
            callout(
              "Meant for",
              "When a workflow names someone who has no room that week, the task waits with the group instead. The group's leads are notified.",
            ),
            callout(
              "Give to",
              "Once the intended person has available capacity, the task can be assigned to them. The leads receive a notification when they become eligible.",
            ),
          ),
          h("Group usual weeks"),
          p(
            "A group's usual week doesn't decide who gets a task. It warns the people planning events when new work would push the group past what it usually takes on: see Planning around capacity.",
          ),
          qa(
            [
              "Someone says they're overloaded but shows Available. Why?",
              "Their usual week may be configured too high, or some of their work might not be represented as tasks in Playbook. You can adjust their individual usual week from their member page.",
            ],
            [
              "Does an override change someone's usual week?",
              "No. An override allows one task to exceed their configured capacity. Their usual week stays the same, and the reason for the override is recorded in Activity.",
            ],
            [
              "Where do I see who was given work past capacity?",
              "Go to Settings › Activity and look under Workload.",
            ],
          ),
          related("your-week", "planning-capacity", "groups"),
        ],
      },
    ],
  },
  {
    id: "time",
    title: "Your time",
    summary: "Tell Playbook when you're free",
    requires: null,
    chapter: "yourTime",
    articles: [
      {
        id: "usual-week",
        title: "Your usual week",
        summary: "Paint the hours you're usually not free.",
        body: [
          figure(
            "usualWeek",
            "Calendar › Availability: evenings blocked for work.",
          ),
          steps(
            "Open Calendar › Availability.",
            "Click or drag over the hours you're usually not free, like school or work.",
            "Press Save.",
          ),
          p(
            "Your hours are in your own time zone, and repeat every week. People planning an event see who can make it from them.",
          ),
        ],
      },
      {
        id: "exceptions",
        title: "Exceptions",
        summary: "Dates that aren't like your usual week.",
        body: [
          figure("exception", "A weekend away for a conference."),
          p(
            "Away for a conference, an exam or a trip? On My availability, add an exception: a whole day or between two times, unavailable or available. Exceptions override your usual week on those dates.",
          ),
        ],
      },
      {
        id: "personal",
        title: "Personal appointments",
        summary: "A dentist visit or a class, on your own calendar.",
        body: [
          compare(
            "personalYours",
            "personalOthers",
            "You see what it is, with a lock. Everyone else sees Busy on those hours, unless you share it with your group leads.",
            ["You see", "Everyone else sees"],
          ),
          p(
            "Add one from New event › Personal appointment. Tick Share with my group leads when they should know what it is, like a class that clashes with practice.",
          ),
        ],
      },
    ],
  },
  {
    id: "planning",
    title: "Planning events",
    summary: "Plan an event and get people there",
    requires: ["planEvents"],
    requiresLabel: "Create events",
    chapter: "planning",
    articles: [
      {
        id: "new-event",
        title: "Planning an event",
        summary: "Title, time, who's in it and its workflows.",
        body: [
          figure(
            "newEventForm",
            "New event › Event: a workshop with Lee Park.",
            callout(
              "Its title",
              "Words in {curly brackets} (like Workshop: {speaker}) are asked for beside it and filled in, in the title and in the tasks.",
            ),
            callout(
              "Who's in it",
              "People, work groups or Everyone. They see it on their calendar.",
            ),
            callout(
              "Its workflows",
              "Tick the ones whose tasks it needs. Workflows suggested for its type are ticked for you.",
            ),
            callout("Create", "The event and all its tasks are made together."),
          ),
          h("Tasks that would already be late"),
          figure(
            "lateWarning",
            "Planning a Friday workshop on Thursday night.",
          ),
          p(
            "If some tasks would already be due, a warning lists them. Create them anyway (they're marked Late from the start, so nobody's blamed for it) or leave them out.",
          ),
        ],
      },
      {
        id: "who-can-make-it",
        title: "Who can make it",
        summary: "Everyone's availability, while you plan.",
        body: [
          p(
            "Once people are in an event, Playbook checks their usual week, exceptions and personal appointments while you plan.",
          ),
          figure(
            "whoCanMake",
            "Who can make it, beside the event's form.",
            callout(
              "How many",
              "How many of the people who have to be there can make it.",
            ),
            callout(
              "Why someone can't",
              "Away, busy, or outside their usual week. Personal appointments only ever show as Busy.",
            ),
            callout(
              "Required or Optional",
              "Click the chip by each name. Only required people count, so an optional guest being away doesn't hide a time that works for everyone else.",
            ),
            callout(
              "Times that work",
              "Nearby times when everyone required is free. Click one to move the event there.",
            ),
          ),
        ],
      },
      {
        id: "attendance",
        title: "Asking people to reply",
        summary: "Who's coming, and who's required.",
        body: [
          frames(
            ["askReplyOn", "In the event's form, turn on Ask people to reply."],
            ["askReplyNotice", "Everyone in it gets a notification to answer."],
            [
              "askReplyCounts",
              "The event's page counts the answers. Remind nudges who hasn't replied.",
            ],
          ),
          p(
            "Everyone starts as Required: set the ones who don't have to come to Optional, or use All required and All optional. Tick Tell me about every reply to hear each answer; otherwise you're told only when someone required can't go.",
          ),
          p(
            "Remind sends another notification at most once an hour. People added later are asked too, as optional until you change it. Each date of a repeating event gets its own replies.",
          ),
        ],
      },
      {
        id: "repeats",
        title: "Repeating events",
        summary: "A weekly check-in or a Monday meeting.",
        body: [
          figure(
            "repeatPicker",
            "New event › Repeat…: a check-in every Tuesday and Thursday.",
          ),
          p(
            "Pick the days and when it ends: never, on a date, or after a number of events. The coming weeks are made for you, each with its own tasks.",
          ),
          p(
            "From an event's ⋯ menu you can change just that one, change the ones coming up, skip a date, or end the repeat.",
          ),
          h("Deleting"),
          figure("deleteRepeat", "Delete… on a repeating event."),
          p(
            "Choose just this one, this and every later one, or the whole series. It counts the events and tasks first. Finished tasks are kept as history unless you untick it: they stay in people's done lists, marked Event deleted.",
          ),
        ],
      },
    ],
  },
  {
    id: "several",
    title: "Several events and sets",
    summary: "Plan many events at once",
    requires: ["planEvents"],
    requiresLabel: "Create events",
    chapter: "several",
    articles: [
      {
        id: "plan-several",
        title: "Planning several events at once",
        summary: "A series or a month of content, one row per event.",
        body: [
          frames(
            [
              "severalShared",
              "New event › Several events. Set what they share, with a title like Workshop: {speaker}.",
            ],
            [
              "severalRows",
              "Fill the rows: dates on a pattern, pasted from a spreadsheet, or one by one.",
            ],
            [
              "severalMade",
              "Create: each row becomes an event with its own tasks, kept together as a set.",
            ],
          ),
          tip(
            "Don't know every speaker yet? Leave it TBD. Fill it in later from the set's page, and the title and tasks follow.",
          ),
          p(
            "If the events would push a group past its usual week, a warning says which group and which week. It never stops you creating them.",
          ),
        ],
      },
      {
        id: "sets",
        title: "Sets",
        summary: "Events planned together, managed together.",
        body: [
          p(
            "Calendar › Sets lists the events you planned together. A set's page shows how many have happened, how many tasks are done, what's next and what's still TBD.",
          ),
          figure(
            "setPage",
            "A set's page, with two speakers still to come.",
            callout(
              "A field to fill in",
              "TBD means that event doesn't have it yet. Click it to fill it in.",
            ),
            callout(
              "The set's ⋯ menu",
              "Edit set fills a field for every event at once, renames the set, or changes how its titles read.",
            ),
            callout(
              "A title waiting for it",
              "A title still showing {speaker} fills in as soon as the speaker is known.",
            ),
          ),
          h("Fill in one event"),
          frames(
            ["fillClick", "Click the TBD in that event's row."],
            ["fillType", "Type it, or pick a person, and save."],
            ["fillDone", "The title and the tasks' text fill in."],
          ),
          compare(
            "taskBeforeFill",
            "taskAfterFill",
            "Text that came from the workflow fills in. Text someone wrote themselves stays as it is, and finished tasks don't change.",
          ),
          tip(
            "Same value for every event? Use Edit set in the ⋯ menu. A field that's different on each event stays as it is unless you type a value.",
          ),
          p(
            "Tick events to move several at once (their tasks move too) or delete them. Add events adds more the same way.",
          ),
        ],
      },
    ],
  },
  {
    id: "team",
    title: "Team availability",
    summary: "See when your group is free",
    requires: ["viewAvailability"],
    requiresLabel: "See everyone's availability",
    chapter: "teamAvailability",
    articles: [
      {
        id: "team-week",
        title: "A group's week",
        summary: "Who's free when, for a work group.",
        tldr: [
          "Team availability lists your work groups, each on a page of its own.",
          "Each hour is shaded by how many people are free, so the best time stands out.",
          "Click an hour to see who's free and create an event then.",
        ],
        body: [
          p(
            "Calendar › Availability › Team availability lists your work groups as cards. Open one to see its week and find a time that works.",
          ),
          figure(
            "teamAvailability",
            "Team availability for the Events group.",
            callout(
              "Who to compare",
              "Grouped by people tag. Tick a tag or a name to show or hide them, and drag names to reorder. It's saved for you only.",
            ),
            callout(
              "When they're free",
              "Each hour is shaded by how many of the people shown are free: bright when all of them are. Click one to see who's free and create an event at that time.",
            ),
            callout(
              "Whose time",
              "Switch between the team's time zone and yours; the hours move together.",
            ),
          ),
          p(
            "People shows one row per person instead. Someone with a personal appointment shows as Busy, or by name when they shared it with you as their group lead. People who haven't filled in their availability aren't counted.",
          ),
        ],
      },
      {
        id: "people-tags",
        title: "People tags",
        summary: "Full-time, part-time, volunteer: who to compare.",
        body: [
          p(
            "People tags are labels like Full-time, Part-time or Volunteer, to pick who to compare on Team availability. They don't give anyone permissions.",
          ),
          compare(
            "tagsSettings",
            "tagsOnPerson",
            "Each team makes its own in Settings › Members › People tags, then puts them on people.",
            ["Make them", "Put them on people"],
          ),
          p(
            "People with the Tag people permission (or Manage members) put tags on someone from their profile, their member settings, or Edit tags on Team availability. Everyone sees the tags.",
          ),
        ],
      },
    ],
  },
  {
    id: "workflows",
    title: "Workflows",
    summary: "Create, configure and maintain workflows",
    requires: ["editWorkflows"],
    requiresLabel: "Edit workflows",
    chapter: "workflows",
    articles: [
      {
        id: "workflow",
        title: "Building a workflow",
        summary: "A reusable list of tasks for a kind of event.",
        body: [
          p(
            "A workflow lists what happens before, during and after a kind of event (a workshop, a launch): each task, who does it and when it's due.",
          ),
          figure(
            "workflowTasks",
            "A workflow for workshops.",
            callout(
              "A step",
              "Each step becomes a task on every event. It has the same six parts: what, who, when, its order, priority and approval, and extras like a checklist, post text, reference links or a live link.",
            ),
            callout(
              "Needs approval",
              "Someone who approves tasks checks it before it counts as done.",
            ),
            callout(
              "Suggested for",
              "Planning an event of this type ticks this workflow for you.",
            ),
            callout(
              "Its fields",
              "Details like {speaker} that its tasks use, asked for when an event is planned.",
            ),
          ),
          h("When tasks are due"),
          p(
            "Due times are counted from when the event starts, so the same workflow fits any date.",
          ),
          figure("dueTimeline", "A Monday 7 PM workshop."),
          p(
            "Picked when planning an event, its tasks are made for that event with the right dates. Change the workflow later and upcoming events follow.",
          ),
        ],
      },
      {
        id: "step-order",
        title: "Setting step order",
        summary:
          "Define what needs to happen before a step can start, configure dependencies and keep your workflows in the right order.",
        tldr: [
          "Define what needs to happen before a step can start, whether that's another step being completed, approved or simply coming first.",
          "Configure how multiple dependencies are handled and what happens when a previous step is late.",
          "Built-in checks catch circular dependencies, steps due out of order and conditions that can't be met, with one-click fixes where available.",
        ],
        overview: [
          "A workflow isn't just a list of tasks. It's a sequence of activities that often depend on one another. An announcement might need an approved banner, a campaign might need its assets delivered, and a recap might only make sense once an event has finished.",
          "Previously, defining the order of steps wasn't necessarily enough to guarantee that work happened in the right sequence. Due dates could indicate when something should happen, but they didn't prevent someone from starting a task before its prerequisites were met.",
          "We wanted workflow editors to have more control over these relationships, while letting Playbook handle the coordination automatically.",
          "**Order rules let you define how steps relate to one another and what conditions must be met before their tasks become available.** Instead of relying on people to remember what needs to happen first, Playbook can enforce those dependencies, automatically unlock tasks when they're ready and notify the people responsible for them.",
          "We also wanted to make these rules flexible enough for real-world workflows. Not every relationship needs to block work, some steps can depend on several others, and delays shouldn't necessarily bring an entire workflow to a halt. That's why order rules support different relationship types, completion conditions and late-task behavior.",
          "To make configuration safer, we also introduced checks that help identify problematic relationships before a workflow is saved. These catch circular dependencies, impossible conditions and steps scheduled out of sequence, helping editors build workflows that actually work as intended.",
        ],
        body: [
          facts(
            ["Where", "Workflows › a workflow › a step › 4 · Order"],
            ["Who", "People who edit workflows"],
            [
              "Affects",
              "Every task made from the step, on every upcoming event",
            ],
            ["Also", "Priority, in 5 · Priority and approval"],
          ),
          h("Understanding order rules"),
          p(
            "Order rules define how one workflow step relates to another and whether a task needs to wait before it can start.",
          ),
          p(
            "A step can come after another, come before it, start alongside it, or have its due date calculated from when another step is completed.",
          ),
          figure(
            "orderRules",
            "The Order part of a step.",
            callout(
              "How it relates",
              "Comes after, Comes before (the same relationship configured from the other step), Starts with (both steps unlock together), or Due from (its due time is calculated from when the other step is completed).",
            ),
            callout(
              "Which step",
              "Select the step this rule relates to. Steps that aren't eligible are greyed out, with an explanation of why.",
            ),
            callout(
              "What has to happen",
              "Choose whether the other step needs to be done, approved, sent for review, or have its live link added. Selecting Nothing keeps the sequence without creating a dependency.",
            ),
            callout(
              "Several steps, or late ones",
              "Decide whether to wait for all dependencies or any one of them, and what happens when a previous step is late.",
            ),
          ),
          h("Adding a rule"),
          steps(
            "Open the workflow and select the step that needs an order rule.",
            "In **4 · Order**, choose Add a rule.",
            "Select how the steps relate (usually Comes after), which step the rule applies to, and what needs to happen first.",
            "If the step depends on multiple others, choose **Wait for all of them** or **Wait for any one**.",
            "Choose what happens when a previous step is late: **Keep waiting** or **Unlock at its own due time**.",
            "Review Reads as and the checks beside the step, then save the workflow.",
          ),
          tip(
            "For example, Announcement post comes after Launch banner, with the banner requiring approval first. The announcement task stays locked until the banner is approved. Once that happens, the task becomes available and its owner receives a notification.",
          ),
          h("Due from"),
          p(
            "Due from lets you calculate a step's due time based on when another step is completed, rather than calculating it directly from the event date.",
          ),
          p(
            "This is useful for work that should happen relative to another deliverable. For example, a recap might be due two days after the photos are delivered, regardless of when the original event took place.",
          ),
          h("Checking the order"),
          p(
            "Order rules can become complicated as workflows grow, especially when several steps depend on one another. Playbook includes checks to help identify problems before they affect the tasks generated from your workflow.",
          ),
          figure(
            "stepChecks",
            "Beside the step: how it reads, and the checks.",
            callout(
              "Reads as",
              "A plain-language sentence describing the relationship, making it easier to verify that the rule says what you intended.",
            ),
            callout(
              "Checks",
              "Identifies loops, steps scheduled out of order and conditions the related step can't satisfy. Some issues include a one-click fix.",
            ),
          ),
          p("The checks cover three main types of problems:"),
          list(
            "**Circular dependencies:** Two steps that each wait for the other would never become available. These relationships are blocked from being saved.",
            "**Out-of-order due dates:** A step is due at the same time as, or before, a step it depends on. The due date needs to be moved later.",
            "**Impossible conditions:** A rule might require approval from a step that doesn't require approval, or a live link from a step that doesn't ask for one. These conditions need to be corrected.",
          ),
          h("Priority"),
          p(
            "Priority is configured separately in **5 · Priority and approval**.",
          ),
          p(
            "Each step can be assigned High, Normal or Low priority. Tasks generated from that step inherit its priority.",
          ),
          p(
            "On My tasks, when multiple tasks have the same due time, higher-priority tasks appear first and are marked with a flag.",
          ),
          qa(
            [
              "Do rules change tasks that already exist?",
              "Yes. When you save a workflow, updated order rules are passed to open tasks belonging to upcoming events. Due times are handled separately: after saving, you can choose which tasks should have their due dates updated.",
            ],
            [
              "What's the difference between Comes after and Only the order?",
              "Comes after with a condition creates a dependency. The task stays locked until that condition is met.\n\nSelecting Nothing establishes the sequence without locking the task. It affects the ordering of steps, not whether someone can start working.",
            ],
            [
              "Can someone start a locked task early?",
              "Yes. The task's assignee or a lead of its group can use Start anyway, provided they explain why. The decision is recorded and visible to everyone who opens the task.",
            ],
          ),
          related(
            "flow-view",
            "preview-on-a-date",
            "waiting-on-others",
            "workflow-changes",
          ),
        ],
      },
      {
        id: "flow-view",
        title: "Visualizing a workflow",
        summary:
          "A workflow's steps, or an event's tasks, in time order with what waits for what.",
        tldr: [
          "Switch a workflow or an event from List to Flow to see its steps or tasks in time order.",
          "Solid lines: something has to happen first. Dashed: only the order.",
          "In a workflow, drag from one step onto another to link them, and click a link to change it.",
        ],
        body: [
          facts(
            [
              "Where",
              "A workflow's editor, and an event's page: the List | Flow switch",
            ],
            [
              "Who",
              "People who edit workflows; everyone who can open the event",
            ],
            [
              "Shows",
              "Steps or tasks in time order, linked by what waits for what",
            ],
            [
              "Changes",
              "In a workflow, linking and editing order right on the flow",
            ],
          ),
          h("Why a flow"),
          p(
            "A list shows what's due when. A flow also shows how steps depend on each other: what has to happen first, what only comes in order, and what happens after the event starts. It's the quickest way to spot a step due too early or a chain that's too tight.",
          ),
          figure(
            "flowView",
            "A workflow's steps as a flow.",
            callout(
              "List or Flow",
              "Above the steps. Preview on a date is beside it.",
            ),
            callout(
              "Event starts",
              "The dashed line between the steps due before the event and those due after it.",
            ),
            callout(
              "Links",
              "Solid: something has to happen first. Dashed: only the order. Red: a step comes after one due at the same time or later.",
            ),
            callout(
              "Pick a step",
              "Change when it's due, its order rules and its priority beside the flow, or open the whole step.",
            ),
          ),
          h("Reading the flow"),
          list(
            "Each column is a due time; steps due at the same moment share a column.",
            "The Event starts line splits the work before the event from the work after it.",
            "A flag marks a high priority step.",
            "Steps with a problem are outlined in red, and the Checks card lists each problem; pick one to jump to its step.",
          ),
          h("Linking steps"),
          steps(
            "Switch the workflow to Flow.",
            "Drag from the dot on a step's edge onto the step that should come after it. The new link means Has to be done first.",
            "Click a link to make it Only the order, or to remove it.",
            "Save the workflow.",
          ),
          tip(
            "Linking is refused when the two steps are already linked, or when it would make a loop.",
          ),
          h("On an event"),
          p(
            "An event's page has the same switch above its tasks. The flow shows them by date and time, with who has each one, or that it's waiting for someone in its group, and Waiting while it waits on others. Pick a task to open it.",
          ),
          qa(
            [
              "Can I change due times on the flow?",
              "Yes: pick a step and change When it's due beside the flow. The step moves to its new column.",
            ],
            [
              "Why is a link red?",
              "The step comes after another one due at the same time or later. Make it due later, or remove the link.",
            ],
          ),
          related("step-order", "preview-on-a-date", "waiting-on-others"),
        ],
      },
      {
        id: "preview-on-a-date",
        title: "Previewing a workflow",
        summary:
          "See the tasks a workflow would create for an event on a date, before planning it.",
        tldr: [
          "Pick a date and time to see when a workflow's tasks would be due.",
          "See who would get each task and how full their week already is.",
          "Late tasks, groups over capacity and locked steps are flagged. Nothing is created.",
        ],
        overview: [
          "Workflow due dates are relative to the event: a task might be due two days before it starts, or the day after at 1 PM. That makes it difficult to know exactly when tasks would land until you have an event date in mind.",
          "Preview on a date turns those relative due times into actual dates. It also shows who would receive each task and how much capacity they have left that week, so you can spot scheduling or workload problems before planning the event.",
          "The preview uses the workflow as it currently appears in the editor, including changes you haven't saved yet. You can adjust the workflow, preview it again and compare the results without creating an event or assigning any tasks.",
        ],
        body: [
          facts(
            ["Where", "A workflow's editor › Preview on a date"],
            ["Who", "People who edit workflows"],
            ["Uses", "The workflow as it is in the editor, saved or not"],
            ["Creates", "Nothing"],
          ),
          figure(
            "previewOnDate",
            "Preview on a date, beside List | Flow.",
            callout("When", "The day and time the event would start."),
            callout(
              "Already late",
              "Tasks that would be due before now. Pick a later date, or make them due later.",
            ),
            callout(
              "How full their week is",
              "Each task shows who gets it and how full that person's or group's week already is. Groups the event would push over their usual week get a warning.",
            ),
          ),
          h("Previewing a workflow"),
          steps(
            "Open the workflow and pick Preview on a date, beside List | Flow.",
            "Pick the day and time the event would start.",
            "Read the tasks as a flow: their dates, who gets them and the pill showing how full that week already is.",
            "Fix anything flagged in the editor, then preview again. Nothing is saved until you save the workflow.",
          ),
          h("What it flags"),
          list(
            "Tasks that would already be late for that date.",
            "Groups the event would push over their usual week, using the same warning shown when creating a new event.",
            "Tasks that would start locked because they depend on another task, shown with a dashed outline.",
          ),
          qa(
            [
              "Does it plan an event?",
              "No. It only shows what planning an event would do. Close the preview and nothing has changed.",
            ],
            [
              "Who gets a task in the preview?",
              "The person named in the step, or someone in its group. The exact person depends on the group's hand-out when the event is actually planned.",
            ],
          ),
          related("flow-view", "workload", "new-event"),
        ],
      },
      {
        id: "fields",
        title: "Fields like {speaker}",
        summary: "Details filled in from each event.",
        body: [
          p(
            "A field is a detail an event can have: a speaker, a room, a host. Write {speaker} in a task's title, notes, checklist or post, or in an event's title, and planning the event asks for it.",
          ),
          compare(
            "fieldInWorkflow",
            "fieldFilled",
            "Planned with Dana Reyes, the event's tasks say so.",
            ["In the workflow", "In the event's tasks"],
          ),
          h("Kinds of field"),
          p(
            "Set them up in Settings › Fields. Each has a kind, so planning asks with the right input.",
          ),
          figure("fieldTypes", "One field of each kind."),
          tip(
            "{title}, {date}, {time}, {end_time}, {link} and {event_type} fill themselves.",
          ),
          p(
            "Left empty, a field shows as its name in brackets, like [Sign-up link]. Change a value later and the event's unfinished tasks follow, except text someone edited by hand.",
          ),
        ],
      },
      {
        id: "workflow-changes",
        title: "Updating events from a workflow",
        summary:
          "Upcoming events follow your workflow changes; due times move only when you choose.",
        tldr: [
          "Saving a workflow updates the open tasks of upcoming events that use it. Changes made directly to a task stay.",
          "Due times never move automatically. After saving, you choose which tasks should follow their step's new due time.",
          "People whose tasks change are notified once.",
        ],
        overview: [
          "A workflow is often used by several upcoming events at once. When you improve a step, those changes should carry forward to the events that use it, rather than leaving each event with an outdated version of the task.",
          "But updating tasks automatically can also cause problems. Someone may have edited a task for a specific event, or already planned around a deadline. Overwriting those changes or moving due times without warning would disrupt work that is already underway.",
          "Saving a workflow updates the open tasks on upcoming events, while preserving changes made directly to those tasks. Due times are handled separately: after saving, you can review the tasks whose deadlines differ from the updated workflow and choose which ones to move. That way, workflow changes stay consistent without taking control away from the people doing the work.",
        ],
        body: [
          facts(
            ["Where", "Saving a workflow"],
            ["Who", "People who edit workflows"],
            ["Updates", "Open tasks of upcoming events that use the workflow"],
            ["Never", "Moves a due time without asking you"],
          ),
          h("What saving does"),
          p(
            "Save a workflow and every upcoming event that uses it updates its open tasks. This includes who they're given to, titles, notes, checklists, post text and their order. A step you add becomes a task on each of those events.",
          ),
          p("Changes made directly to an event's task are preserved."),
          frames(
            ["stepChanged", "Change a step and save the workflow."],
            ["eventsFollow", "Every upcoming event's task follows."],
            [
              "notified",
              "The people whose tasks changed get one notification.",
            ],
          ),
          h("Due times never move by themselves"),
          p(
            "Moving people's deadlines without warning can disrupt their plans, so saving a workflow never changes task due times automatically.",
          ),
          p(
            "After you save, you'll see the upcoming tasks whose due times now differ from their steps, including when each task is currently due and when its step says it should be due.",
          ),
          figure(
            "afterSaving",
            "After saving: the tasks that differ from their step.",
            callout(
              "Due now, and what the step says",
              "The task's current due time and the step's updated due time. Saving leaves the task's deadline unchanged until you choose.",
            ),
            callout("Move", "Moves that one task to its step's due time."),
            callout(
              "Move them all, or leave them",
              "Choose Move all to update every listed task, or leave them as they are. People whose task due times move are notified. A task that has been finished or moved since is left as it is.",
            ),
          ),
          steps(
            "Change a step's due time and save the workflow.",
            "Wait a moment for the list. It shows tasks on upcoming events whose due times now differ from their steps.",
            "Choose Move on individual tasks, Move all to update every listed task, or Leave them.",
          ),
          h("What stays as it is"),
          compare(
            "handEditBefore",
            "handEditAfter",
            "Changes someone made directly to an event's task stay as they left them. Finished tasks and past events don't change, and a due time is never moved to a time that has already passed.",
          ),
          h("Updating one event yourself"),
          figure(
            "updateFromWorkflows",
            "An event's ⋯ menu › Update tasks from workflows.",
            callout(
              "The event's ⋯ menu",
              "Update tasks from workflows lists the event's open tasks that differ from their workflow steps, and shows what differs.",
            ),
            callout(
              "Due times too?",
              "Due times only move if you tick this option. Ticks on checklist items always stay.",
            ),
          ),
          p(
            "Steps that don't yet have a task on the event can be added from the same list.",
          ),
          qa(
            [
              "I closed the list by mistake. Can I get it back?",
              "Not the list itself. Open an event's ⋯ menu › Update tasks from workflows to review and update its tasks.",
            ],
            [
              "A task in the list says its due time was changed by hand. Should I move it?",
              "Someone set that time on purpose. Move it only if the step's due time should take priority.",
            ],
            [
              "How many tasks does the list show?",
              "Up to 100, earliest first. If there are more, it says how many aren't listed.",
            ],
          ),
          related("step-order", "workflow", "notifications"),
        ],
      },
    ],
  },
  {
    id: "approving",
    title: "Approving",
    summary: "Check work before it counts as done",
    requires: ["approveTasks"],
    requiresLabel: "Approve tasks",
    chapter: "approving",
    articles: [
      {
        id: "approvals",
        title: "Reviews",
        summary: "Approve tasks or ask for changes.",
        body: [
          p(
            "Tasks sent for review wait on My tasks, beside your own. Open one and look at the work.",
          ),
          figure("reviewDecide", "A task waiting for you."),
          p(
            "Approve it and it's done. Or ask for changes, with a note saying what: it goes back to whoever sent it.",
          ),
          figure("askChanges", "Asking for changes."),
        ],
      },
    ],
  },
  {
    id: "settings",
    title: "Settings",
    summary: "Run the workspace",
    requires: [
      "administrator",
      "manageSettings",
      "manageMembers",
      "manageRoles",
      "manageWorkGroups",
    ],
    requiresLabel: "Admins",
    chapter: "settings",
    articles: [
      {
        id: "invites",
        title: "Members and invites",
        summary: "Invite people with their roles and groups.",
        body: [
          figure(
            "inviteDialog",
            "Settings › Members › Invite people.",
            callout("Their emails", "As many as you like at once."),
            callout(
              "Their roles and work groups",
              "What they can do, and which teams they're in from the start.",
            ),
            callout(
              "Their walkthrough",
              "The dialog shows the walkthrough they'll get the first time they sign in, which follows what their roles allow.",
            ),
          ),
          p(
            "They get an email to choose a password. Invite links work for 1 hour; if one runs out, resend it.",
          ),
          h("A member's page"),
          figure("memberAccess", "Someone who hasn't signed in yet."),
          p(
            "Change their name, roles and groups there, resend their invite, turn their access off (and back on), or remove them.",
          ),
        ],
      },
      {
        id: "roles",
        title: "Roles and permissions",
        summary: "What people can do.",
        tldr: [
          "A role is a set of permissions. Someone with several roles can do what any of them allows.",
          "You manage only roles below your own, and give only permissions you hold.",
          "Create events (it was Plan events) lets people create events.",
        ],
        body: [
          figure(
            "rolesList",
            "Settings › Roles.",
            callout(
              "Highest first",
              "Drag to reorder. You only manage roles below your own. Everyone is at the bottom, and everyone has it.",
            ),
            callout(
              "Its permissions",
              "Tick what the role can do. You can only give permissions you hold yourself.",
            ),
          ),
          p(
            "Someone with several roles can do what any of them allows. Each role has a colour, shown next to names and on role chips.",
          ),
        ],
      },
      {
        id: "view-as-role",
        title: "Viewing as a role",
        summary:
          "Preview Playbook from another role's perspective and verify what its members can see and do.",
        tldr: [
          "Settings › Roles › View as lets you see Playbook as someone with a specific role would.",
          "A persistent bar identifies the role you're viewing as and lets you return to your own view at any time.",
          "This is a preview, not impersonation. Anything you do remains under your own account and permissions.",
        ],
        overview: [
          "Managing roles and permissions isn't always straightforward. You can configure exactly which pages, features and actions a role should have access to, but it's not always easy to know what that configuration actually looks like from the perspective of someone assigned to it.",
          "We wanted administrators to have a way to verify their permission settings without having to create test accounts, ask another member to check their access, or repeatedly switch between different accounts.",
          "**View as lets you preview Playbook through the permissions of another role, directly from the role editor.** It adjusts the interface to reflect what someone with that role can see and access, including menus, pages and available actions.",
          "This makes it easier to validate permission changes, troubleshoot access issues and understand how different roles experience the same workspace.",
          "We also wanted to make sure this could be done safely. Viewing as a role doesn't mean becoming that user or taking over their account. Your identity, permissions and actions remain unchanged. The preview only affects what Playbook displays to you in the current tab.",
        ],
        body: [
          facts(
            ["Where", "Settings › Roles › a role › View as"],
            ["Who", "People who can manage roles, for roles below their own"],
            ["Lasts", "Until you pick Stop viewing, or close the tab"],
            ["Safe", "Nothing you do while viewing is done as them"],
          ),
          h("How View as works"),
          p(
            "View as temporarily changes your interface to reflect the permissions associated with a selected role.",
          ),
          figure(
            "viewingAs",
            "Viewing as a role, from Settings › Roles.",
            callout(
              "The bar",
              "A persistent bar appears at the top of every page while you're viewing as a role. It identifies which role you're previewing.",
            ),
            callout(
              "Stop viewing",
              "Return to your normal Playbook experience, based on your own roles and permissions.",
            ),
            callout(
              "View as",
              "Available directly from the role editor. Any pending changes to the role must be saved or reset before starting the preview.",
            ),
          ),
          h("Checking a role"),
          steps(
            "Open **Settings › Roles** and select the role you want to check.",
            "Save or reset any pending changes you've made to the role.",
            "Select **View as**. The preview bar appears at the top of the page.",
            "Navigate through the areas relevant to that role, such as My tasks, the calendar, planning and settings.",
            "When you're finished, select **Stop viewing** in the bar to return to your normal view.",
          ),
          h("What it does and doesn't do"),
          p(
            "View as changes the interface you see, not your actual account or identity.",
          ),
          list(
            "**Visibility:** Pages, menus and actions unavailable to the selected role are hidden or disabled, reflecting that role's permissions.",
            "**Combined access:** The preview reflects what someone with the selected role, together with permissions available to everyone, would see. Members with multiple roles may have access to more.",
            "**Your identity stays the same:** Any changes you make are still performed under your own account and permissions. Nothing is recorded as an action taken by the role you're previewing.",
            "**Personal preview:** Only your interface in the current tab is affected. Other members continue using Playbook normally.",
          ),
          tip(
            "Help follows the preview too: while you're viewing as a role, Help lists only the articles that role sees.",
          ),
          qa(
            [
              "Why can't I pick View as on some roles?",
              "You can only preview roles below your own permission level: the same roles you're allowed to manage.",
            ],
            [
              "I opened a page by its link while viewing. Why did it still work?",
              "View as changes the interface Playbook displays, but it doesn't change your underlying account permissions or access to data. A direct link may therefore open something that someone with the selected role wouldn't normally be able to access.\n\nFor this reason, View as is intended to preview the interface, not to perform a complete security or access-control test.",
            ],
          ),
          related("roles", "invites"),
        ],
      },
      {
        id: "groups",
        title: "Work groups",
        summary: "Teams, like Bloom or Design.",
        body: [
          p(
            "Work groups act as teams: tasks can be given to a group, events can be for a group, and each person sees their groups' calendars.",
          ),
          figure("workGroupsList", "Settings › Work groups."),
          p(
            "Open one to name it, give it a colour for its badge and its dot in the menu, add or remove members and mark its leads. Tasks given to a work group show up in every member's My tasks.",
          ),
        ],
      },
      {
        id: "workspace",
        title: "The workspace",
        summary: "Its name, time zone, formats and event types.",
        body: [
          figure(
            "generalSettings",
            "Settings › General.",
            callout(
              "Workspace time zone",
              "What everything is planned in. People can still see times in their own.",
            ),
            callout(
              "Formats",
              "When the week starts, and how dates and times are written.",
            ),
            callout(
              "Default theme",
              "For new members. Each person can still pick their own.",
            ),
          ),
          p(
            "Settings › Tasks and events sets the statuses, tags and event types. Administrators also choose the sign-in page's pictures on General: up to 8, in order, taking turns behind the welcome. Anyone with the link can see them.",
          ),
          h("Platform updates"),
          p(
            "Some new versions of Playbook come with a one-time update to the data already stored. They run by themselves shortly after a release.",
          ),
          figure("platformUpdates", "One update, applied."),
          p(
            "Each is listed with when it ran and what it changed. Check shows what a pending one would change; Apply now runs it straight away.",
          ),
          h("Database maintenance"),
          p(
            "Every Sunday a check-up looks for data pointing at deleted things (a task whose event is gone, a group that no longer exists) and photos nothing uses, and saves a report.",
          ),
          figure("maintenance", "Reporting only, until it's turned on."),
          p(
            "It only reports until an Administrator turns on Apply the fixes; Run now runs it straight away. It never deletes real work: finished tasks stay as history.",
          ),
        ],
      },
    ],
  },
  {
    id: "account",
    title: "Your account",
    summary: "Your own sign-in and preferences",
    requires: null,
    chapter: "yours",
    articles: [
      {
        id: "account",
        title: "Your account",
        summary: "Your photo, names, time zone, password.",
        body: [
          p("Click your name at the bottom of the menu."),
          figure(
            "accountPage",
            "Your account.",
            callout("Your photo", "Drag and zoom to frame it."),
            callout(
              "Your names",
              "Your in-game name is shown first wherever you appear.",
            ),
            callout(
              "Your time and formats",
              "Times show in your time zone, with your date format and clock. Your theme is here too.",
            ),
            callout(
              "Notifications and password",
              "Choose what you're notified about, and change your password.",
            ),
          ),
          p(
            'Forgot your password? "Email me a reset link" on Your account, or "Forgot password?" on the sign-in page.',
          ),
        ],
      },
    ],
  },
];

const allows = (
  requires: readonly PermissionKey[] | null,
  permissions: ReadonlySet<PermissionKey>,
) => !requires || requires.some((key) => permissions.has(key));

/** The groups someone with these permissions sees. */
export function docsFor(permissions: ReadonlySet<PermissionKey>): DocGroup[] {
  return DocGroups.filter((group) => allows(group.requires, permissions))
    .map((group) => ({
      ...group,
      articles: group.articles.filter(
        (article) =>
          article.requires === undefined ||
          allows(article.requires, permissions),
      ),
    }))
    .filter((group) => group.articles.length > 0);
}

/** An article's title by its id, for links from elsewhere. */
export function articleTitle(id: string): string | undefined {
  for (const group of DocGroups)
    for (const article of group.articles)
      if (article.id === id) return article.title;
  return undefined;
}

/** Who an article is for: its own label, or its group's. */
export function articleFor(group: DocGroup, article: Article): string | null {
  if (article.requires !== undefined) return article.requiresLabel ?? null;
  return group.requiresLabel ?? null;
}

/** Groups and articles whose words match the search. */
export function searchDocs(
  groups: readonly DocGroup[],
  search: string,
): DocGroup[] {
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [...groups];
  const text = (article: Article) =>
    [
      article.title,
      article.summary,
      ...(article.tldr ?? []),
      ...(article.overview ?? []),
      ...article.body.flatMap(blockWords),
    ]
      .join(" ")
      .toLowerCase();
  return groups
    .map((group) => ({
      ...group,
      articles: group.articles.filter((article) =>
        words.every((word) => text(article).includes(word)),
      ),
    }))
    .filter((group) => group.articles.length > 0);
}

/** The words in a block, for search: pictures count by what's said about them. */
function blockWords(block: Block): string[] {
  switch (block.kind) {
    case "p":
    case "h":
    case "tip":
      return [block.text];
    case "steps":
    case "list":
      return [...block.items];
    case "figure":
      return [
        block.caption,
        ...block.callouts.flatMap((entry) => [entry.title, entry.text]),
      ];
    case "frames":
      return block.items.map((item) => item.text);
    case "compare":
      return [block.note];
    case "facts":
      return block.rows.flatMap((row) => [...row]);
    case "qa":
      return block.items.flatMap((item) => [item.q, item.a]);
    case "related":
      return [];
  }
}
