// File : /TeamSamsara.Workflow/app/src/features/onboarding/docs/articles.ts
// Version : 1.13.0
// Latest commit: feature/1.2-feature-pages
// Author : Gerrah
// Purpose : The Documentation: one short article per feature, in groups. Each
// group (or article) is for the people with its permission, the same as the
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

export interface Article {
  id: string;
  title: string;
  /** One line, for search and the list. */
  summary: string;
  /** The feature in a few lines, shown first as TL;DR; the body is the in-depth look. */
  tldr?: readonly string[];
  body: readonly Block[];
}

export interface DocGroup {
  id: string;
  title: string;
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
        id: "your-week",
        title: "Your week",
        summary: "Available, Limited or At capacity, and why Claim can be off.",
        tldr: [
          "My tasks shows your week in one word: Available, Limited, At capacity or Over capacity.",
          "A bigger task (an approval, a long checklist, posting to several platforms) counts twice.",
          "Claim is off for a task that doesn't fit your week, with the reason beside it.",
        ],
        body: [
          facts(
            ["Where", "My tasks, in the Your week card"],
            ["Who", "Everyone who does tasks"],
            ["Set by", "Your usual week is set by Owners and Administrators"],
            [
              "Changes",
              "As soon as a task is given to you, moves, or is finished",
            ],
          ),
          h("Why it's there"),
          p(
            "Playbook spreads work so nobody gets buried. Everyone has a usual week: about how many tasks they take on. Your week compares what you already have with that number and says, in one word, how much room is left. Tasks handed out by Playbook go to whoever has the most room, so a full week protects you from getting more.",
          ),
          figure(
            "yourWeek",
            "Your week on My tasks, and the waiting list.",
            callout(
              "Your week",
              "This week in a word, and what's in it. The weeks after it are listed too, so you can see a busy week coming.",
            ),
            callout(
              "Claim",
              "Off for a task too big for your week, with the reason beside it. A quick task can still fit when a bigger one doesn't.",
            ),
            callout(
              "The four words",
              "Available, Limited, At capacity and Over capacity.",
            ),
          ),
          h("What the four words mean"),
          list(
            "Available: room for at least two more, so even a bigger task fits.",
            "Limited: room for one more quick task, not a bigger one.",
            "At capacity: no room. New tasks go to someone else, or wait for someone in the group.",
            "Over capacity: more than your usual week. Only an Owner or Administrator can do that, and they have to say why.",
          ),
          h("How a week is counted"),
          list(
            "Each open task due that week counts as one. A bigger task counts as two.",
            "A task is bigger when it needs approval, has a checklist of 3 or more items, or posts to 2 or more platforms.",
            "A task with no due time counts in every week, because it could land in any of them.",
            "Finished tasks don't count. Neither do tasks given to your whole group until someone takes them.",
            "Weeks start on Monday or Sunday, as your workspace is set.",
          ),
          tip(
            "Example: your usual week is 3. You have one quick task and one task that needs approval due this week: that's 1 + 2 = 3, so you're At capacity.",
          ),
          h("Claiming a waiting task"),
          steps(
            "Open My tasks. Tasks nobody had room for are listed under Waiting for someone in your group.",
            "Claim is on when the task fits your week: the week it's due in, not this week.",
            "When it doesn't fit, Claim is off and says why: Too big for your week, or No room in your week.",
          ),
          h("When someone gives you a task"),
          p(
            "Leads and people who reassign tasks can't pick you for a week you have no room in. An Owner or Administrator can still give it to you past your capacity. They have to write why, you get a notification with their reason, your leads are told, and Activity keeps a record. Your week then reads Over capacity.",
          ),
          qa(
            [
              "Why does it say At capacity when I only have two tasks?",
              "One of them is probably a bigger task, which counts as two. A task with no due time also counts in every week.",
            ],
            [
              "Can I change my usual week?",
              "No, only Owners and Administrators can. If it doesn't match what you can really take on, tell your lead.",
            ],
            [
              "Does anyone see my number?",
              "Other people see your week as a word, never the number. Owners and Administrators set and see the number.",
            ],
            [
              "I finished a task. When does my week update?",
              "Straight away. The task stops counting the moment it's done.",
            ],
          ),
          related("workload", "my-tasks", "waiting-on-others"),
        ],
      },
      {
        id: "waiting-on-others",
        title: "Tasks waiting on others",
        summary:
          "Why a task is locked, Start anyway, and what comes before and after.",
        tldr: [
          "Some tasks are locked until another task is done or approved. They're listed apart, under Waiting on others.",
          "You get a notification the moment one can start.",
          "If it really can't wait, whoever has it, or a lead of its group, can start it anyway and say why.",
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
            "Some work only makes sense once something else is ready: you can't post an announcement before its banner is approved. A workflow can say so with order rules, and the tasks made from it then wait for each other. A waiting task is locked: you can see it and read it, but you can't work on it until what it waits for is done.",
          ),
          figure(
            "waitingTask",
            "A task waiting for another one to be approved.",
            callout(
              "On My tasks",
              "Locked tasks are listed apart, with a lock and what each is waiting for.",
            ),
            callout(
              "Start anyway",
              "If it really can't wait, whoever has it, or a lead of its group, can start it anyway and say why.",
            ),
            callout(
              "Before and after",
              "The task page shows the tasks it comes after and the ones that come after it.",
            ),
          ),
          h("What a task can wait for"),
          list(
            "To be done: the task before it is finished.",
            "To be approved: it's finished and approved.",
            "To be sent for review: someone has sent it for review.",
            "Its live link: the link to what was published has been added.",
          ),
          p(
            "Some links are only the order: they keep tasks in sequence on the page without locking anything. On the task page, a solid line means something has to happen first and a dashed one means it's only the order.",
          ),
          h("When it waits on several tasks"),
          p(
            "A task can wait for all of the tasks before it, or for any one of them. The workflow decides; the task page says which.",
          ),
          h("When what it waits on is late"),
          p(
            "By default a task keeps waiting, however late the task before it is. A workflow can instead let it unlock at its own due time, so a late task doesn't hold everything up. The task page says Unlocked when that happens.",
          ),
          h("Starting a task anyway"),
          steps(
            "Open the locked task.",
            "In its Order card, pick Start anyway.",
            "Write why it can't wait, then confirm.",
          ),
          p(
            "Everyone who opens the task sees who started it and why. The tasks it waits on stay as they are, and nothing else is unlocked. Only whoever the task is given to, or a lead of its group, can do this, and only once.",
          ),
          qa(
            [
              "Why can't I change the status of my task?",
              "It's locked: look for the lock under its title. It unlocks by itself when what it waits for is done, or you can start it anyway.",
            ],
            [
              "Will I know when it unlocks?",
              "Yes. You get a notification as soon as it can start, and it moves out of Waiting on others.",
            ],
            [
              "Who decides what a task waits for?",
              "Whoever edits the workflow it came from, in the step's Order part.",
            ],
            [
              "Does starting anyway skip the approval of the task before?",
              "No. That task still needs its approval; only yours stops waiting.",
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
    id: "time",
    title: "Your time",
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
    requires: ["editWorkflows"],
    requiresLabel: "Edit workflows",
    chapter: "workflows",
    articles: [
      {
        id: "workflow",
        title: "What a workflow is",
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
        title: "The order of steps",
        summary: "Order rules: what has to happen before a step can start.",
        tldr: [
          "A step can come after another one and wait until it's done or approved, or only follow it.",
          "Choose what happens when a step waits on several others, or when the one before it is late.",
          "Checks beside the step catch loops and steps due out of order, some with a fix in one click.",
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
          h("Why order rules"),
          p(
            "A workflow lists steps by when they're due, but due times alone don't stop someone starting too early. Order rules say what has to happen before a step's task can start. Playbook then locks those tasks until it has, unlocks them on its own and tells the person.",
          ),
          figure(
            "orderRules",
            "The Order part of a step.",
            callout(
              "How it relates",
              "Comes after, Comes before (the same link, set from the other step), Starts with (they unlock together) or Due from (its due time counts from when the other one is done).",
            ),
            callout(
              "Which step",
              "Steps that can't work are greyed out with the reason: already in a rule, it would make a loop, or it isn't due before this one.",
            ),
            callout(
              "What has to happen",
              "Done, approved, sent for review, or its live link added. Nothing, only the order, keeps them in order without locking anything.",
            ),
            callout(
              "Several steps, or late ones",
              "Wait for all of them or any one. And when what it waits on is late: keep waiting, or unlock at its own due time.",
            ),
          ),
          h("Adding a rule"),
          steps(
            "Open the workflow and pick the step that has to wait.",
            "In 4 · Order, choose Add a rule.",
            "Pick how it relates (usually Comes after), which step, and what has to happen first.",
            "If it waits on several steps, choose Wait for all of them or Wait for any one.",
            "Choose what happens when the step before is late: Keep waiting, or Unlock at its own due time.",
            "Check Reads as and the checks beside the step, then save the workflow.",
          ),
          tip(
            "Example: Announcement post comes after Launch banner, and Launch banner has to be approved first. The post's task stays locked until the banner is approved, then its owner gets a notification.",
          ),
          h("Due from"),
          p(
            "Due from makes a step's due time count from when another step is done, instead of from the event. Use it for work that should follow closely, like a recap due two days after the photos are delivered.",
          ),
          h("Checking the order"),
          figure(
            "stepChecks",
            "Beside the step: how it reads, and the checks.",
            callout(
              "Reads as",
              "The step as one sentence, so you can check it says what you mean.",
            ),
            callout(
              "Checks",
              "Loops, a step due at the same time or before one it comes after, and conditions the other step can't meet. Some have a fix in one click.",
            ),
          ),
          list(
            "A loop: two steps that each wait for the other would never start, so it can't be saved.",
            "Out of order: a step due at the same moment as, or before, a step it comes after. Make it due later.",
            "A condition that can't happen: waiting for approval from a step that doesn't need approval, or for a live link from a step that doesn't ask for one.",
          ),
          h("Priority"),
          p(
            "In 5 · Priority and approval, a step is high, normal or low priority. Its tasks carry it: on My tasks, among tasks due at the same time, high priority comes first and has a flag.",
          ),
          qa(
            [
              "Do rules change tasks that already exist?",
              "Yes, for upcoming events: saving the workflow passes the new order to their open tasks. Due times are the exception: after saving, you choose which tasks to move.",
            ],
            [
              "What's the difference between Comes after and Only the order?",
              "Comes after with a condition locks the task. Nothing, only the order keeps the sequence on the page without locking anything.",
            ],
            [
              "Can someone start a locked task early?",
              "Whoever has it, or a lead of its group, can start it anyway with a reason everyone sees.",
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
        title: "The Flow view",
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
        title: "Preview on a date",
        summary: "The tasks a workflow would make for an event on a date.",
        tldr: [
          "Pick a date to see the tasks a workflow would make for an event then.",
          "Each shows when it's due, who gets it and how full their week already is.",
          "Late tasks and groups going over capacity are flagged. Nothing is created.",
        ],
        body: [
          facts(
            ["Where", "A workflow's editor › Preview on a date"],
            ["Who", "People who edit workflows"],
            ["Uses", "The workflow as it is in the editor, saved or not"],
            ["Creates", "Nothing"],
          ),
          h("Why preview"),
          p(
            "A workflow's due times are relative: 2 days before, the day after at 1 PM. Preview on a date turns them into real dates for an event you pick, with who would get each task and how busy they already are. It's the safest way to check a workflow before planning an event with it.",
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
            "Read the tasks as a flow: their dates, who gets them and the pill for how full that week already is.",
            "Fix anything flagged in the editor, then preview again. Nothing is saved until you save the workflow.",
          ),
          h("What it flags"),
          list(
            "Tasks that would already be late for that date.",
            "Groups the event would push over their usual week, the same warning New event shows.",
            "Tasks that would start locked, shown dashed because they wait on another task.",
          ),
          qa(
            [
              "Does it plan an event?",
              "No. It only shows what planning one would do. Close it and nothing has changed.",
            ],
            [
              "Who gets a task in the preview?",
              "The person the step names, or someone in its group. Who exactly depends on the group's hand-out when the event is really planned.",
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
        title: "Changing a workflow",
        summary:
          "Upcoming events follow your changes; due times move only when you say.",
        tldr: [
          "Saving a workflow updates the open tasks of upcoming events. Anything changed by hand stays.",
          "Due times never move on their own: after saving, you choose which tasks to move.",
          "The people whose tasks change are told once.",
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
            "Save a workflow and every upcoming event that uses it updates its open tasks in a moment: who they're given to, titles, notes, checklists, post text and their order. A step you add becomes a task on each of those events.",
          ),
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
            "Moving people's deadlines without warning breaks their plans, so saving never does it. After you save, the upcoming tasks whose due time now differs from their step are listed, with when each is due and when the step says.",
          ),
          figure(
            "afterSaving",
            "After saving: the tasks that differ from their step.",
            callout(
              "Due now, and what the step says",
              "Saving never moves anyone's tasks, so their due times stay until you choose.",
            ),
            callout("Move", "Moves that one task to its step's due time."),
            callout(
              "Move them all, or leave them",
              "The people whose tasks move are told. A task finished or moved since is left as it is.",
            ),
          ),
          steps(
            "Change a step's due time and save the workflow.",
            "Wait a moment for the list: it shows the tasks on upcoming events that now differ.",
            "Pick Move on the ones that should follow, Move all to move every one, or Leave them.",
          ),
          h("What stays as it is"),
          compare(
            "handEditBefore",
            "handEditAfter",
            "Anything someone changed by hand on a task stays as they left it. Finished tasks and past events don't change, and a due time never moves to one that has already passed.",
          ),
          h("Updating one event yourself"),
          figure(
            "updateFromWorkflows",
            "An event's ⋯ menu › Update tasks from workflows.",
            callout(
              "The event's ⋯ menu",
              "Update tasks from workflows lists its open tasks that differ from their steps, and what differs.",
            ),
            callout(
              "Due times too?",
              "Due times only move if you tick this. Ticks on checklist items always stay.",
            ),
          ),
          p("Steps with no task on the event can be added from the same list."),
          qa(
            [
              "I closed the list by mistake. Can I get it back?",
              "Not the list itself. Open an event's ⋯ menu › Update tasks from workflows to move its tasks.",
            ],
            [
              "A task in the list says its due time was changed by hand. Should I move it?",
              "Someone set that time on purpose. Move it only if the step's time should win.",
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
        summary: "See the app the way people with a role see it.",
        tldr: [
          "Settings › Roles › View as shows Playbook the way people with that role see it.",
          "A bar stays on every page until you stop viewing.",
          "Nothing you do while viewing is done as them.",
        ],
        body: [
          facts(
            ["Where", "Settings › Roles › a role › View as"],
            ["Who", "People who can manage roles, for roles below their own"],
            ["Lasts", "Until you pick Stop viewing, or close the tab"],
            ["Safe", "Nothing you do while viewing is done as them"],
          ),
          h("Why use it"),
          p(
            "Changing a role's permissions changes what everyone with it can see and do. View as lets you check the result before anyone asks why a page vanished: Playbook shows you exactly the menus, pages and buttons someone with only that role gets.",
          ),
          figure(
            "viewingAs",
            "Viewing as a role, from Settings › Roles.",
            callout(
              "The bar",
              "It stays on every page until you stop, and says which role you're viewing as.",
            ),
            callout("Stop viewing", "Back to what your own roles let you do."),
            callout(
              "View as",
              "In the role's editor. Save or reset changes to the role first.",
            ),
          ),
          h("Checking a role"),
          steps(
            "Open Settings › Roles and pick the role.",
            "Save or reset any changes you made to it.",
            "Pick View as. The bar appears at the top of every page.",
            "Go through the pages that role uses: My tasks, the calendar, planning, settings.",
            "Pick Stop viewing in the bar to get your own view back.",
          ),
          h("What it does and doesn't do"),
          list(
            "It hides what the role can't see and turns off what it can't do, the way it's hidden for them.",
            "It shows what someone with only that role, plus what everyone gets, would see. People who hold several roles see more.",
            "Nothing is done in their name: anything you change is still done by you, with your own permissions.",
            "It changes only your screen in this tab. Nobody else sees a difference.",
          ),
          tip(
            "To see what a role's help looks like, Help has its own View as menu, next to the search.",
          ),
          qa(
            [
              "Why can't I pick View as on some roles?",
              "You can only view as roles below your own, the same roles you can manage.",
            ],
            [
              "I opened a page by its link while viewing. Why did it still work?",
              "View as changes what Playbook shows you. The data itself still answers to your own account, so a direct link can open more than the role would.",
            ],
          ),
          related("roles", "invites"),
        ],
      },
      {
        id: "workload",
        title: "Workload and usual weeks",
        summary: "How much people and groups take on in a week.",
        tldr: [
          "Everyone, every group and the workspace has a usual week: about how many tasks they take on.",
          "Tasks go to whoever has the most room that week. People see their week as a word, never the number.",
          "Owners and Administrators can give a task past someone's capacity, with a reason Activity keeps.",
        ],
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
            "Everyone has a usual week: about how many tasks they take on in a week, from 1 to 40. Playbook counts each person's open tasks per week (a bigger task counts twice) and turns it into a word. Groups can have a usual week too, for all their tasks together. Nothing is blocked by a group's week; it's there to warn planners.",
          ),
          h("Setting usual weeks"),
          steps(
            "Everyone: Settings › General › Workload. It's where new members start; 3 tasks a week unless you change it.",
            "One person: open their member page and pick their own usual week, or leave it following the workspace.",
            "A group: open the group's page and pick its usual week, or None to have no planning warnings for it.",
          ),
          tip(
            "Start low and adjust. A usual week of 3 means three quick tasks, or one bigger task and one quick one.",
          ),
          h("Who gets a task"),
          list(
            "A step that names someone gives its task to them, when they have room that week.",
            "A group with Hand out tasks automatically gives each task to the least busy person with room who is free before it's due.",
            "When nobody has room, the task waits on My tasks for anyone in the group to claim, and goes to the first person who frees up.",
          ),
          h("Giving a task past someone's capacity"),
          figure(
            "givePast",
            "Reassigning to someone with no room.",
            callout(
              "Why it has to be them",
              "Required. They see it, the group's leads are told, and Activity keeps it. Their usual week doesn't change.",
            ),
            callout(
              "Give past capacity",
              "Only Owners and Administrators can. Everyone else can't pick people with no room.",
            ),
          ),
          h("A task meant for someone"),
          figure(
            "meantFor",
            "A task waiting with its group.",
            callout(
              "Meant for",
              "When a workflow names someone who has no room that week, the task waits with the group instead, and the leads are told.",
            ),
            callout(
              "Give to",
              "Works once they have room. The leads get a notification when they do.",
            ),
          ),
          h("Planning warnings"),
          figure(
            "planningWarning",
            "A warning on a new event, and a group's coming weeks.",
            callout(
              "The warning",
              "When an event (or every date it repeats on, or several planned at once) would push a group past its usual week. It never stops you creating it.",
            ),
            callout(
              "Coming weeks",
              "Each group's page shows its next four weeks, for groups with a usual week.",
            ),
          ),
          p(
            "The same warning shows in Preview on a date, in the workflow editor, so you can see it before an event is even planned.",
          ),
          qa(
            [
              "Someone says they're overloaded but shows Available. Why?",
              "Their usual week may be too high, or their work isn't in Playbook as tasks. Lower their usual week on their member page.",
            ],
            [
              "Does an override change someone's usual week?",
              "No. It adds one task past it, with the reason kept in Activity.",
            ],
            [
              "Where do I see who was given work past capacity?",
              "Settings › Activity, under Workload.",
            ],
          ),
          related("your-week", "groups", "new-event", "plan-several"),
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
  return DocGroups.filter((group) => allows(group.requires, permissions));
}

/** Groups and articles whose words match the search. */
export function searchDocs(
  groups: readonly DocGroup[],
  search: string,
): DocGroup[] {
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [...groups];
  const text = (article: Article) =>
    [article.title, article.summary, ...article.body.flatMap(blockWords)]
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
