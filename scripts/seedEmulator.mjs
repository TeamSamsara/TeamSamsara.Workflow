// File : /TeamSamsara.Workflow/scripts/seedEmulator.mjs
// Version : 1.20.0
// Latest commit: feature/1.2-patch-notes-page
// Author : Gerrah
// Purpose : Fills the local emulators with a ready-made workspace and test
// accounts, so the app can be tried without touching the real project. It wipes
// the emulators first. Run it while `npm run emulators` is running: npm run seed
// It includes what 1.2 brings (usual weeks, tasks that wait on each other, a
// task meant for someone, tasks to claim, a workflow with order rules) and an
// account that used Playbook before 1.2, so What's new shows.

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { initializeTestEnvironment } from "@firebase/rules-unit-testing";
// Node strips the types from this file as it loads it, so the seed starts from
// the same roles as a real first-time setup.
import {
  defaultRoles,
  OwnerRoleId,
} from "../app/src/core/workspace/seed/defaultRoles.ts";
import { defaultStatuses } from "../app/src/core/workspace/seed/defaultStatuses.ts";

// #region Settings
const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const firebaseConfig = JSON.parse(
  readFileSync(path.join(repoRoot, "firebase.json"), "utf8"),
);
const firebaseProjects = JSON.parse(
  readFileSync(path.join(repoRoot, ".firebaserc"), "utf8"),
);

// `firebase emulators:exec` sets GCLOUD_PROJECT; otherwise use the project the app points at.
const projectId =
  process.env.GCLOUD_PROJECT ?? firebaseProjects.projects.default;
const authEmulator = `http://${firebaseConfig.emulators.auth.host}:${firebaseConfig.emulators.auth.port}`;
const firestoreEmulator = firebaseConfig.emulators.firestore;

/** Every seeded account uses this password. Emulator only: never a real one. */
const devPassword = "Workflow-dev-1";
// #endregion

// #region Seed data
/** Admin moves up two places, so the extra roles below sit between it and Everyone. */
const startingRoles = defaultRoles.map((role) =>
  role.id === "admin" ? { ...role, position: role.position + 2 } : role,
);

/** A role with only some workspace settings, to try a partial Settings area. */
const peopleManagerRole = {
  id: "peopleManager",
  name: "People manager",
  color: "#3E8ED0",
  description: "Invites members and arranges work groups.",
  position: 1,
  permissions: ["manageMembers", "manageWorkGroups"],
};

/** A team manager: plans the team's events and sees everyone's availability. */
const teamManagerRole = {
  id: "teamManager",
  name: "Team manager",
  color: "#6F9954",
  description: "Plans the team's events and sees everyone's availability.",
  position: 2,
  permissions: ["planEvents", "viewAvailability"],
};

/** Two work groups, so group pickers and cards have something to show. */
const workGroups = [
  {
    id: "design",
    name: "Design",
    description: "Graphics, overlays and brand assets.",
    usualWeek: 8,
  },
  {
    id: "video",
    name: "Video",
    description: "Edits highlights and clips.",
    usualWeek: 6,
  },
  {
    id: "bloom",
    name: "Bloom",
    description: "Team Samsara Bloom: players and coach.",
  },
];

/** Sam's usual week: school on weekday mornings, so the availability pages have something to show. */
const samAvailability = {
  weekly: Object.fromEntries(
    [1, 2, 3, 4, 5].map((day) => [String(day), [8, 9, 10, 11, 12, 13, 14]]),
  ),
  exceptions: [],
};

const due = (direction, days, hours, time = null) => ({
  direction,
  days,
  hours,
  minutes: 0,
  time,
});
const step = (id, fields) => ({
  id,
  title: "",
  notes: "",
  workGroupId: null,
  memberId: null,
  due: due("before", 1, 0),
  needsApproval: false,
  tagIds: [],
  posts: null,
  checklist: null,
  links: null,
  asksForLiveLink: false,
  ...fields,
});

/** One workflow with a task of each kind, to try the editor on. */
/** One event type, so the calendar has a colour to show (real workspaces start with none). */
const seedTimeZone = "America/Toronto";
const matchType = { name: "Match", color: "#E5484D", position: 0 };
const meetingType = { name: "Meeting", color: "#3E8EF7", position: 1 };

/**
 * A weekly meeting every Monday and Thursday. Only the repeat is written: the
 * calendar makes its events the first time a planner opens it.
 */
function sampleRepeat(now, uidOf, timeZone) {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone }).format(now);
  return {
    title: "Weekly content meeting",
    eventTypeId: "meeting",
    weekdays: [1, 4],
    time: "10:00",
    minutes: 60,
    startDate: today,
    endKind: "never",
    endDate: null,
    endCount: null,
    skipDates: [],
    link: null,
    details: {},
    notes: "Plan the week's posts and clips.",
    workflowIds: [],
    everyone: true,
    groupIds: [],
    memberIds: [],
    createdBy: uidOf("alex"),
    createdAt: now,
    updatedAt: now,
  };
}

const sampleWorkflow = {
  name: "Match day",
  description: "Graphics, posts and clips around each match.",
  eventTypeId: "match",
  archived: false,
  steps: [
    step("graphic", {
      title: "Matchday graphic",
      notes: "Both team logos, the match time and where to watch.",
      workGroupId: "design",
      due: due("before", 2, 0, "19:00"),
      needsApproval: true,
      checklist: [
        { id: "c1", text: "Both team logos" },
        { id: "c2", text: "Match time in our time zone" },
      ],
      links: [{ label: "Brand kit", url: "https://example.com/brand" }],
    }),
    step("announce", {
      title: "Announcement post",
      notes: "Post with the graphic once it's approved.",
      due: due("before", 1, 0),
      posts: [
        {
          platformId: "x",
          formatId: null,
          texts: {
            post: "{league} matchday! {title} vs {opponent} at {time}. Watch: {link}",
          },
        },
      ],
      asksForLiveLink: true,
    }),
    step("clip", {
      title: "Highlights clip",
      workGroupId: "video",
      due: due("after", 1, 0),
    }),
  ],
};

const hour = 60 * 60 * 1000;

/** A few standalone tasks, so My tasks has something in each group. */
function sampleTasks(now, uidOf) {
  const task = (fields) => ({
    title: "",
    notes: "",
    workGroupId: null,
    memberId: null,
    dueAt: null,
    statusId: "status1",
    needsApproval: false,
    tagIds: [],
    posts: null,
    checklist: null,
    links: null,
    asksForLiveLink: false,
    liveLink: null,
    eventId: null,
    workflowId: null,
    stepId: null,
    sentForReviewBy: null,
    sentForReviewAt: null,
    approvedBy: null,
    approvedAt: null,
    changesRequested: null,
    createdBy: uidOf("alex"),
    createdAt: now,
    updatedAt: now,
    doneAt: null,
    ...fields,
  });
  const inHours = (hours) => new Date(now.getTime() + hours * hour);
  return {
    recap: task({
      title: "Weekly recap post",
      memberId: uidOf("alex"),
      dueAt: inHours(-3),
    }),
    graphic: task({
      title: "Matchday graphic",
      notes: "Both team logos, the match time and where to watch.",
      workGroupId: "design",
      dueAt: inHours(4),
      needsApproval: true,
      checklist: [
        { id: "c1", text: "Both team logos", done: true },
        { id: "c2", text: "Match time in our time zone", done: false },
      ],
      links: [{ label: "Brand kit", url: "https://example.com/brand" }],
    }),
    sponsor: task({
      title: "Sponsor post",
      notes: "Use the sponsor's approved wording and tag their account.",
      memberId: uidOf("sam"),
      dueAt: inHours(48),
      needsApproval: true,
      asksForLiveLink: true,
      statusId: "status2",
      sentForReviewBy: uidOf("sam"),
      sentForReviewAt: inHours(-1),
      posts: [
        {
          platformId: "x",
          formatId: null,
          texts: {
            post: "Big news: we're partnering with Nova Energy for the rest of the season.",
          },
        },
      ],
    }),
    clip: task({
      title: "Highlights clip",
      workGroupId: "video",
      dueAt: inHours(24 * 5),
    }),
    notes: task({
      title: "Team meeting notes",
      memberId: uidOf("alex"),
    }),
    done: task({
      title: "Update the brand kit",
      workGroupId: "design",
      dueAt: inHours(-48),
      statusId: "status4",
      doneAt: inHours(-50),
    }),
  };
}

/** A match in three days with two of its tasks, as if planned with Match day. */
function sampleEvent(now, uidOf) {
  const startsAt = new Date(
    Math.ceil((now.getTime() + 72 * hour) / hour) * hour,
  );
  const event = {
    title: "vs. Team Nova",
    eventTypeId: "match",
    startsAt,
    link: "https://twitch.tv/teamsamsara",
    details: { opponent: "Team Nova" },
    workflowIds: ["match-day"],
    notes: "",
    repeatId: null,
    endsAt: new Date(startsAt.getTime() + 2 * hour),
    everyone: true,
    groupIds: [],
    memberIds: [],
    createdBy: uidOf("alex"),
    createdAt: now,
    updatedAt: now,
  };
  const eventTask = (stepId, fields) => ({
    ...sampleTasks(now, uidOf).recap,
    memberId: null,
    eventId: "nova",
    workflowId: "match-day",
    stepId,
    ...fields,
  });
  return {
    event,
    tasks: {
      novaGraphic: eventTask("graphic", {
        title: "Matchday graphic",
        workGroupId: "design",
        dueAt: new Date(startsAt.getTime() - 48 * hour),
        needsApproval: true,
      }),
      novaAnnounce: eventTask("announce", {
        title: "Announcement post",
        dueAt: new Date(startsAt.getTime() - 24 * hour),
        posts: [
          {
            platformId: "x",
            formatId: null,
            texts: {
              post: "Matchday! We play Team Nova tonight. Watch: https://twitch.tv/teamsamsara",
            },
          },
        ],
        asksForLiveLink: true,
      }),
    },
  };
}

/** A date's parts as the wall clock reads them in a time zone. */
function wallParts(date, timeZone) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone,
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      hourCycle: "h23",
    })
      .formatToParts(date)
      .map((part) => [part.type, Number(part.value)]),
  );
  return parts;
}

/** The moment a wall-clock time happens in a time zone (days may overflow). */
function atWall(year, month, day, hourOfDay, minute, timeZone) {
  const wanted = Date.UTC(year, month - 1, day, hourOfDay, minute);
  let at = wanted;
  for (let pass = 0; pass < 3; pass += 1) {
    const read = wallParts(new Date(at), timeZone);
    at -=
      Date.UTC(read.year, read.month - 1, read.day, read.hour, read.minute) -
      wanted;
  }
  return new Date(at);
}

/** Next week (Monday start), as dates in the seed's time zone and its key ("2026-11-30"). */
function nextWeek(now, timeZone) {
  const today = wallParts(now, timeZone);
  const weekday = new Date(
    Date.UTC(today.year, today.month - 1, today.day),
  ).getUTCDay();
  const monday = today.day - ((weekday + 6) % 7) + 7;
  const at = (dayOffset, hourOfDay, minute = 0) =>
    atWall(
      today.year,
      today.month,
      monday + dayOffset,
      hourOfDay,
      minute,
      timeZone,
    );
  const key = new Date(Date.UTC(today.year, today.month - 1, monday))
    .toISOString()
    .slice(0, 10);
  return { at, key };
}

/**
 * What 1.2 brings, to try: a workflow whose steps wait on each other, a launch
 * next week planned with it (one task locked until another is approved),
 * Design tasks to claim (a quick one Sam has room for, a bigger one Sam
 * doesn't), and a task meant for Sam waiting in Design. Sam's usual week is 3
 * and next week already has 2 (Limited); the server works the weeks out
 * again as soon as these are written.
 */
function release12(now, uidOf, timeZone) {
  const week = nextWeek(now, timeZone);
  const rule = (id, stepId, condition) => ({
    id,
    relation: "after",
    stepId,
    condition,
  });
  const ordered = (id, fields) =>
    step(id, {
      order: [],
      waitFor: "all",
      whenLate: "wait",
      priority: "normal",
      ...fields,
    });
  const workflow = {
    name: "Product launch",
    description: "Flyers, a banner and the posts around a launch.",
    eventTypeId: null,
    archived: false,
    steps: [
      ordered("flyers", {
        title: "Print the flyers",
        workGroupId: "design",
        due: due("before", 2, 0, "15:00"),
        needsApproval: true,
      }),
      ordered("banner", {
        title: "Launch banner",
        workGroupId: "design",
        due: due("before", 1, 0, "15:00"),
        priority: "high",
        order: [rule("r1", "flyers", "approved")],
      }),
      ordered("announce", {
        title: "Announcement post",
        workGroupId: "video",
        due: due("before", 0, 2),
        order: [rule("r2", "banner", "done")],
      }),
      ordered("recap", {
        title: "Share the recap",
        memberId: uidOf("sam"),
        due: due("after", 1, 0, "13:00"),
        order: [rule("r3", "announce", "order")],
      }),
    ],
    createdAt: now,
    updatedAt: now,
  };
  const startsAt = week.at(3, 19);
  const event = {
    title: "Product launch",
    eventTypeId: null,
    startsAt,
    endsAt: new Date(startsAt.getTime() + 2 * hour),
    link: null,
    details: {},
    workflowIds: ["product-launch"],
    notes: "",
    repeatId: null,
    everyone: true,
    groupIds: [],
    memberIds: [],
    createdBy: uidOf("alex"),
    createdAt: now,
    updatedAt: now,
  };
  const base = sampleTasks(now, uidOf).recap;
  const task = (fields) => ({
    ...base,
    memberId: null,
    weekKey: week.key,
    priority: "normal",
    waitsOn: [],
    waitFor: "all",
    whenLate: "wait",
    dueFromOffset: null,
    waitingOn: [],
    ...fields,
  });
  const fromLaunch = (stepId, fields) =>
    task({
      eventId: "launch",
      workflowId: "product-launch",
      stepId,
      ...fields,
    });
  const tasks = {
    launchFlyers: fromLaunch("flyers", {
      title: "Print the flyers",
      workGroupId: "design",
      dueAt: week.at(1, 15),
      needsApproval: true,
    }),
    launchBanner: fromLaunch("banner", {
      title: "Launch banner",
      notes:
        "The banner for the launch page and the socials, 1600 × 900. Use the photos from the shoot and the new logo.",
      workGroupId: "design",
      memberId: uidOf("sam"),
      dueAt: week.at(2, 15),
      priority: "high",
      waitsOn: [{ stepId: "flyers", condition: "approved", dueFrom: false }],
      waitingOn: [
        {
          taskId: "launchFlyers",
          stepId: "flyers",
          title: "Print the flyers",
          condition: "approved",
        },
      ],
    }),
    launchAnnounce: fromLaunch("announce", {
      title: "Announcement post",
      workGroupId: "video",
      dueAt: week.at(3, 17),
      waitsOn: [{ stepId: "banner", condition: "done", dueFrom: false }],
      waitingOn: [
        {
          taskId: "launchBanner",
          stepId: "banner",
          title: "Launch banner",
          condition: "done",
        },
      ],
    }),
    launchRecap: fromLaunch("recap", {
      title: "Share the recap",
      memberId: uidOf("sam"),
      dueAt: week.at(4, 13),
      waitsOn: [{ stepId: "announce", condition: "order", dueFrom: false }],
    }),
    resizeLogo: task({
      title: "Resize the logo for the store",
      workGroupId: "design",
      dueAt: week.at(1, 12),
    }),
    productPhotos: task({
      title: "Product photos",
      notes: "Sam took the prototype photos, so this is meant for Sam.",
      workGroupId: "design",
      dueAt: week.at(2, 12),
      needsApproval: true,
      meantFor: uidOf("sam"),
    }),
  };
  return {
    workflow,
    event,
    tasks,
    samWeeks: { states: { [week.key]: "limited" }, empty: "available" },
  };
}

/** status null = an account with no member record (never invited). */
const accounts = [
  {
    key: "alex",
    name: "Alex Moreau",
    status: "active",
    roleIds: [OwnerRoleId],
    workGroupIds: ["design"],
    leadOf: ["design"],
    note: "Owner, leads Design",
  },
  {
    key: "jordan",
    name: "Jordan Blake",
    status: "active",
    roleIds: ["peopleManager", "teamManager"],
    workGroupIds: ["video", "bloom"],
    note: "People and team manager: Members and Work groups settings, plans events, sees availability",
  },
  {
    key: "sam",
    name: "Sam Rivera",
    gameName: "Rivi",
    status: "active",
    roleIds: [],
    workGroupIds: ["design", "video", "bloom"],
    usualWeek: 3,
    note: "Member, Everyone role only. Next week is Limited: can claim a quick task, not a bigger one",
  },
  {
    key: "riley",
    name: "Riley Chen",
    status: "active",
    roleIds: [],
    workGroupIds: ["video"],
    joinedDaysAgo: 60,
    lastSeenRelease: "1.1.0",
    note: "Used Playbook before 1.2: What's new opens on sign-in",
  },
  {
    key: "mika",
    name: "Mika Tanaka",
    status: "invited",
    roleIds: [],
    note: "Invited, becomes active on first sign-in",
  },
  {
    key: "chris",
    name: "Chris Novak",
    status: "disabled",
    roleIds: [],
    note: "Access turned off",
  },
  {
    key: "stranger",
    name: "Stranger",
    status: null,
    roleIds: [],
    note: "Signed up without an invite",
  },
];
// #endregion

// #region Helpers
function emailFor(key) {
  return `${key}@example.test`;
}

/** Same index the app builds: permission key -> ids of the roles that grant it. */
function buildPermissionGrants(roles) {
  const grants = {};
  for (const role of [...roles].sort((a, b) => a.id.localeCompare(b.id))) {
    for (const permission of new Set(role.permissions)) {
      (grants[permission] ??= []).push(role.id);
    }
  }
  return grants;
}

async function authRequest(method, route, body) {
  const response = await fetch(`${authEmulator}${route}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer owner",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) {
    throw new Error(
      `Auth emulator ${method} ${route} failed: ${response.status} ${await response.text()}`,
    );
  }
  return response.json();
}

function createAccount(account) {
  return authRequest(
    "POST",
    "/identitytoolkit.googleapis.com/v1/accounts:signUp?key=emulator",
    {
      email: emailFor(account.key),
      password: devPassword,
      displayName: account.name,
    },
  );
}
// #endregion

async function main() {
  console.log(`Seeding the emulators for project "${projectId}"...`);

  await authRequest("DELETE", `/emulator/v1/projects/${projectId}/accounts`);
  const created = [];
  for (const account of accounts) {
    const { localId } = await createAccount(account);
    created.push({ ...account, uid: localId });
  }

  const env = await initializeTestEnvironment({
    projectId,
    firestore: { host: firestoreEmulator.host, port: firestoreEmulator.port },
  });
  await env.clearFirestore();

  const now = new Date();
  await env.withSecurityRulesDisabled(async (context) => {
    const db = context.firestore();
    const roles = [...startingRoles, peopleManagerRole, teamManagerRole];
    const uidOf = (key) => created.find((account) => account.key === key).uid;
    const writes = [
      // The same starting statuses as a real setup; tags start empty.
      ...defaultStatuses.map((status, index) =>
        db.doc(`statuses/status${index + 1}`).set(status),
      ),
      db.doc("workflows/match-day").set({
        ...sampleWorkflow,
        createdAt: now,
        updatedAt: now,
      }),
      ...workGroups.map(({ id, ...group }) =>
        db.doc(`workGroups/${id}`).set({
          ...group,
          leadIds: id === "design" ? [uidOf("alex")] : [],
          usualWeek: group.usualWeek ?? null,
          // Design hands out its tasks, so what no one had room for waits
          // with Claim on My tasks (Alex leads it and is left out).
          assign: {
            on: id === "design",
            headsUpHours: 24,
            skip: id === "design" ? [uidOf("alex")] : [],
          },
          createdAt: now,
        }),
      ),
      db.doc("config/workspace").set({
        name: "Team Samsara (dev)",
        timeZone: seedTimeZone,
        weekStartsOn: "monday",
        dateFormat: "weekdayMonthDay",
        timeFormat: "12h",
        usualWeek: 3,
        defaultTheme: "device",
        enabledPlatformIds: ["x", "instagram", "youtube", "tiktok", "twitch"],
        upgradedPlatformIds: [],
        createdAt: now,
      }),
      db.doc("config/roles").set({
        roles: Object.fromEntries(roles.map(({ id, ...role }) => [id, role])),
        grants: buildPermissionGrants(roles),
      }),
    ];
    for (const [id, task] of Object.entries(sampleTasks(now, uidOf))) {
      writes.push(db.doc(`tasks/${id}`).set(task));
    }
    const nova = sampleEvent(now, uidOf);
    writes.push(db.doc("eventTypes/match").set(matchType));
    writes.push(db.doc("eventTypes/meeting").set(meetingType));
    writes.push(
      db
        .doc(`availability/${uidOf("sam")}`)
        .set({ ...samAvailability, updatedAt: now }),
    );
    // A Bloom-only event: Bloom and View all see it, others don't. It asks
    // Bloom (and Alex) to reply: Sam already said maybe, Alex is waited on.
    const scrimStart = new Date(
      Math.ceil((now.getTime() + 48 * hour) / (24 * hour)) * 24 * hour + hour,
    );
    writes.push(
      db.doc("events/bloom-scrims").set({
        title: "Bloom scrims",
        eventTypeId: null,
        startsAt: scrimStart,
        endsAt: new Date(scrimStart.getTime() + 3 * hour),
        link: null,
        details: {},
        workflowIds: [],
        notes: "",
        repeatId: null,
        everyone: false,
        groupIds: ["bloom"],
        memberIds: [uidOf("alex")],
        asksReply: true,
        requiredIds: [uidOf("jordan"), uidOf("sam")],
        tellEveryReply: false,
        replies: {
          [uidOf("sam")]: {
            answer: "maybe",
            note: "Depends on my exam",
            at: now,
          },
        },
        createdBy: uidOf("jordan"),
        createdAt: now,
        updatedAt: now,
      }),
    );
    // Sam's dentist visit: Sam and managers see what it is; others see Busy.
    const dentistStart = new Date(scrimStart.getTime() - 5 * hour);
    const dentist = {
      startsAt: dentistStart,
      endsAt: new Date(dentistStart.getTime() + hour),
    };
    writes.push(
      db.doc("personal/sam-dentist").set({
        memberId: uidOf("sam"),
        title: "Dentist",
        notes: "",
        ...dentist,
        createdAt: now,
        updatedAt: now,
      }),
      db.doc("busy/sam-dentist").set({ memberId: uidOf("sam"), ...dentist }),
    );
    writes.push(
      db
        .doc("repeats/weekly-meeting")
        .set(sampleRepeat(now, uidOf, seedTimeZone)),
    );
    // Fields: the details events can have, keyed by how text writes them.
    const field = (name, type, extra = {}) => ({
      name,
      type,
      choices: [],
      help: "",
      createdBy: uidOf("alex"),
      createdAt: now,
      updatedAt: now,
      ...extra,
    });
    writes.push(
      db
        .doc("fields/opponent")
        .set(field("Opponent", "text", { help: "Who we play." })),
      db.doc("fields/league").set(
        field("League", "choice", {
          choices: ["NACL", "Challengers", "Scrims"],
        }),
      ),
      db
        .doc("fields/match_link")
        .set(
          field("Match link", "link", { help: "The stream or bracket page." }),
        ),
      db.doc("fields/co_streamer").set(field("Co-streamer", "person")),
    );

    // A set: four Bloom matches on Saturdays, the last opponent still TBD.
    const firstMatch = new Date(now);
    firstMatch.setUTCDate(
      firstMatch.getUTCDate() + ((6 - firstMatch.getUTCDay() + 7) % 7 || 7),
    );
    firstMatch.setUTCHours(22, 0, 0, 0);
    writes.push(
      db.doc("eventSets/fall-split").set({
        name: "Fall Split",
        eventTypeId: "match",
        titlePattern: "vs. {opponent}",
        minutes: 120,
        workflowIds: [],
        everyone: false,
        groupIds: ["bloom"],
        memberIds: [uidOf("alex")],
        asksReply: true,
        requiredIds: [uidOf("jordan"), uidOf("sam")],
        tellEveryReply: false,
        replies: {
          [uidOf("sam")]: {
            answer: "maybe",
            note: "Depends on my exam",
            at: now,
          },
        },
        createdBy: uidOf("jordan"),
        createdAt: now,
        updatedAt: now,
      }),
    );
    ["Kitsune", "Ironclad", "Polar Fox", ""].forEach((opponent, week) => {
      const startsAt = new Date(firstMatch.getTime() + week * 7 * 24 * hour);
      writes.push(
        db.doc(`events/fall-split-${week + 1}`).set({
          title: opponent ? `vs. ${opponent}` : "vs. {opponent}",
          eventTypeId: "match",
          startsAt,
          endsAt: new Date(startsAt.getTime() + 2 * hour),
          link: null,
          details: opponent ? { opponent } : {},
          workflowIds: [],
          notes: "",
          repeatId: null,
          setId: "fall-split",
          everyone: false,
          groupIds: ["bloom"],
          memberIds: [],
          createdBy: uidOf("jordan"),
          createdAt: now,
          updatedAt: now,
        }),
      );
    });
    writes.push(db.doc("events/nova").set(nova.event));
    const launch = release12(now, uidOf, seedTimeZone);
    writes.push(db.doc("workflows/product-launch").set(launch.workflow));
    writes.push(db.doc("events/launch").set(launch.event));
    for (const [id, task] of Object.entries(launch.tasks)) {
      writes.push(db.doc(`tasks/${id}`).set(task));
    }
    // Worked out again by the server as the tasks land; written here so the
    // weeks show even before it does.
    writes.push(
      db.doc(`memberWeeks/${uidOf("sam")}`).set({
        ...launch.samWeeks,
        weekStartsOn: "monday",
        updatedAt: now,
      }),
    );
    for (const [id, task] of Object.entries(nova.tasks)) {
      writes.push(db.doc(`tasks/${id}`).set(task));
    }
    for (const account of created) {
      if (account.status === null) continue;
      writes.push(
        db.doc(`members/${account.uid}`).set({
          displayName: account.name,
          email: emailFor(account.key),
          status: account.status,
          roleIds: account.roleIds,
          workGroupIds: account.workGroupIds ?? [],
          gameName: account.gameName ?? null,
          timeZone: null,
          invitedBy: null,
          invitedAt: now,
          joinedAt:
            account.status === "active"
              ? new Date(
                  now.getTime() - (account.joinedDaysAgo ?? 0) * 24 * hour,
                )
              : null,
          lastActiveAt: null,
          leadOf: account.leadOf ?? [],
          usualWeek: account.usualWeek ?? null,
          ...(account.lastSeenRelease
            ? { prefs: { lastSeenRelease: account.lastSeenRelease } }
            : {}),
        }),
      );
    }
    await Promise.all(writes);
  });
  await env.cleanup();

  console.log(`\nDone. Every account's password is ${devPassword}\n`);
  console.table(
    created.map((account) => ({
      email: emailFor(account.key),
      what: account.note,
    })),
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
