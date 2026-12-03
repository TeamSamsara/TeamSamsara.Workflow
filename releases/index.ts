// File : /TeamSamsara.Workflow/releases/index.ts
// Version : 1.2.0
// Latest commit: feature/1.2-patch-notes-look
// Author : Gerrah
// Purpose : Every release of Playbook, newest first, as people read about it
// in What's new. The notes are written together before each release (see
// README.md). 1.2.0 is the approved patch notes, as written.

import type { Release } from "./types.js";

export type { ChangeKind, Release, ReleaseChange } from "./types.js";
export { ChangeKinds } from "./types.js";
export {
  compareVersions,
  highlightsOf,
  latestRelease,
  releaseForViewer,
  unseenRelease,
} from "./model.js";

export const releases: readonly Release[] = [
  {
    version: "1.2.0",
    date: "2026-11-27",
    summary:
      "Tasks can now depend on other tasks, weekly capacity is taken into account when assigning work, and administrators have more control over how they manage their workspace.",
    subject:
      "Playbook 1.2 is here: tasks that wait their turn, and weekly capacity",
    headline: "This update is all about working smarter, not harder.",
    intro: [
      "Playbook 1.2 introduces a more intelligent approach to task management, giving teams better visibility into their workload while making complex workflows easier to organize.",
      "Tasks can now depend on other tasks, weekly capacity is taken into account when assigning work, and administrators have more control over how they manage their workspace.",
      "We've also introduced dedicated calendar and team availability pages, alongside improvements to the workflow editor and notifications.",
    ],
    closing: {
      title: "Thanks for using Playbook.",
      text: "We're continuing to build a more structured, transparent, and efficient way for teams to work together. This update is another step toward that goal.",
    },
    changes: [
      {
        kind: "new",
        highlight: true,
        title: "Workload Management",
        tagline: "Your team's capacity now matters.",
        body: "Task assignment is getting smarter. Playbook now considers how much work someone can realistically handle throughout the week. Every person, group, and workspace can have a defined weekly capacity. When assigning tasks, Playbook prioritizes people with the most available room. We've also introduced four workload statuses:",
        items: [
          "Available: Plenty of room for additional work.",
          "Limited: Some capacity remains.",
          "At capacity: Weekly capacity has been reached.",
          "Over capacity: Assigned work exceeds the weekly limit.",
        ],
        after:
          "Administrators can still assign work beyond someone's capacity, but Playbook will ask for a reason and record it in the Activity feed.",
        article: "your-week",
        picture: "yourWeek",
      },
      {
        kind: "new",
        highlight: true,
        title: "Task Dependencies",
        tagline: "Some tasks need to wait their turn.",
        body: "Not every task can start immediately. With task dependencies, you can now define which tasks need to be completed before others become available. Tasks waiting on another task will appear under Waiting on others in My Tasks. Once the required task is completed or approved, the dependent task automatically unlocks and the assigned person receives a notification.",
        after:
          "Need to get something done anyway? You can override the dependency and provide a reason.",
        article: "waiting-on-others",
        picture: "waitingTask",
      },
      {
        kind: "new",
        highlight: true,
        title: "Workflow Sequencing",
        tagline:
          "Build workflows that follow the way your team actually works.",
        body: "Workflows can now define relationships between individual steps. You can configure whether a step:",
        items: [
          "Must wait until the previous step is completed.",
          "Must wait until the previous step is approved.",
          "Only needs to follow the previous step without waiting.",
        ],
        after:
          "You can also configure what happens when a previous step becomes overdue.",
        article: "step-order",
        picture: "orderRules",
      },
      {
        kind: "new",
        highlight: true,
        audience: "admins",
        title: "View as a Role",
        tagline: "See Playbook from someone else's perspective.",
        body: "Administrators can now preview the application as another workspace role. Available through Settings → Roles, this feature makes it easier to understand what different members can see and access.",
        after:
          "A persistent indicator appears while viewing another role, allowing administrators to return to their own account view at any time.",
        article: "view-as-role",
        picture: "viewingAs",
      },
      {
        kind: "new",
        title: "Task Priority",
        tagline: "Not every task deserves the same level of attention.",
        body: "Tasks can now be assigned a priority: High, Normal, or Low. When multiple tasks share the same due date, higher-priority tasks appear first, making it easier to identify what needs attention.",
        article: "step-order",
      },
      {
        kind: "new",
        audience: "admins",
        title: "Weekly Capacity",
        tagline: "A better way to distribute work across your organization.",
        body: "Owners and Administrators can now define a usual working capacity for the entire workspace, individual groups, and individual members. When distributing tasks, Playbook uses these capacity settings to prioritize members with the most room available that week.",
        article: "workload",
      },
      {
        kind: "new",
        audience: "admins",
        title: "Capacity Overrides",
        tagline: "Sometimes, the work can't wait.",
        body: "Administrators can still assign tasks to members who have already reached their weekly capacity. When doing so, Playbook requires a reason. The override is recorded in the Activity feed, and the assigned member receives a notification.",
        article: "workload",
      },
      {
        kind: "new",
        title: "Intended Assignees",
        tagline: "The right task, waiting for the right person.",
        body: "When a workflow assigns a task to someone who has no remaining capacity, the task can wait in their group instead. The task remains marked as intended for that person, allowing group leads to assign it once capacity becomes available.",
        article: "workload",
      },
      {
        kind: "new",
        title: "Workload Warnings",
        tagline: "Know when you're taking on too much.",
        body: "Creating an event that would push a group beyond its weekly capacity now triggers a warning before the event is created. The same warning appears when planning several events at once, for every date of a repeating event, and when previewing a workflow on a date. You can still proceed, but you'll have better visibility into the impact of your scheduling decisions.",
        after:
          "Group pages also provide an overview of the upcoming four weeks.",
        article: "workload",
      },
      {
        kind: "new",
        title: "Calendar Pages",
        tagline: "Everything scheduled, in one place.",
        body: "The new Calendars page provides an overview of every calendar in your workspace. Each calendar displays its activity count for the current week and its next scheduled event. Individual calendar pages can also be shared through direct links.",
        article: "calendar",
      },
      {
        kind: "new",
        title: "Team Availability",
        tagline: "Get a clearer picture of who's available.",
        body: "The new Team Availability page brings all workspace groups together in one place. Each group has its own dedicated page, making it easier to review team availability and weekly capacity.",
        article: "team-week",
      },
      {
        kind: "new",
        title: "Flow View",
        tagline: "See the order at a glance.",
        body: "Workflows and events can now be shown as a flow. Steps and tasks appear in time order, with the event's start marked and lines showing what has to happen first and what only comes in order. In the workflow editor, link two steps by dragging from one onto the other, and click a link to change or remove it.",
        article: "flow-view",
      },
      {
        kind: "new",
        title: "Preview on a Date",
        tagline: "See what a workflow will create before you use it.",
        body: "Pick a date and time in the workflow editor to see the tasks the workflow would create for an event then: when each is due, who gets it, and how full their week already is. Tasks that would already be late, and groups that would go over capacity, are flagged. Nothing is created.",
        article: "preview-on-a-date",
      },
      {
        kind: "improved",
        title: "Workflow Step Editor",
        body: "The workflow step editor has been completely redesigned. Steps are now organized into six sections:",
        items: [
          "What",
          "Who",
          "When",
          "Order",
          "Priority and Approval",
          "Extras",
        ],
        after:
          "Each section includes contextual information explaining what the step does. Built-in validation checks also identify potential configuration issues and suggest ways to resolve them.",
        article: "step-order",
      },
      {
        kind: "improved",
        title: "Saving Workflows",
        body: "Saving a workflow never moves anyone's tasks. After you save, Playbook lists the upcoming tasks whose due time no longer matches their step, so you can move them one at a time, move them all, or leave them as they are. People whose tasks are moved are notified.",
        article: "workflow-changes",
      },
      {
        kind: "improved",
        title: "Task Assignment",
        body: "Task assignment no longer relies on a daily limit. Instead, Playbook distributes work based on weekly capacity, prioritizing members with the most available room.",
        article: "workload",
      },
      {
        kind: "improved",
        title: "Notifications",
        body: "Notifications have been expanded to cover more of the day-to-day workflow. Members are now notified when:",
        items: [
          "A task dependency is completed and their task becomes available.",
          "Their weekly capacity becomes available again.",
          "They receive a task that exceeds their capacity.",
        ],
        after:
          "Group leads are also notified when a task is waiting for its intended assignee.",
        article: "notifications",
      },
      {
        kind: "improved",
        title: "Permissions",
        body: "The Plan Events permission has been renamed to Create Events. The updated terminology is now reflected in role settings and the Help Center.",
        article: "roles",
      },
      {
        kind: "improved",
        title: "Help Center",
        body: "New documentation and illustrations have been added to cover the features and changes introduced in Patch 1.2.",
      },
      {
        kind: "fixed",
        area: "Events and Workflows",
        title: "Events and Workflows",
        body: "Fixed an issue where saving changes to a workflow could add tasks to events that had already started.",
        article: "workflow-changes",
      },
    ],
  },
];
