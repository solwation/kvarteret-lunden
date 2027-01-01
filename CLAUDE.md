# Development workflow — Kvarteret Lunden

Read [AGENTS.md](AGENTS.md) for public-content, storage and service boundaries. Reply in Swedish.

## Issues are required

- **All public issues have low priority (user, 2026-11-04).** Every issue in
  `solwation/kvarteret-lunden` has exactly `priority: low`, unless the user gives a later explicit
  exception. This covers ports, independent public work, bugs, maintenance, parents, children, tests,
  support and coordination issues. The original issue's priority never raises a public issue's priority.
  Apply this rule at creation and before every queue selection or idle check: lower higher-priority public
  issues and assign low when missing, preserving ownership, work labels and dependencies; then enforce
  the full ancestor ceiling. Continue reviewing both queues and transferring applicable improvements.
- **Startable original issues always come first (user, 2026-11-02; clarified 2026-11-04).**
  Select every startable `solwation/lunden-3d-apartment` issue before any
  `solwation/kvarteret-lunden` issue, even if a later explicit exception gives a public issue higher priority.
  Within the original, use ordinary high → medium → low priority, oldest first within each priority.
  Public issues normally all have low priority and are selected oldest first; an explicit later exception
  changes only their internal public ordering. Already active work may finish; apply this ordering at
  the next selection without interrupting it.
- Every implementation task for this project has an issue in **solwation/kvarteret-lunden**, as explicitly requested by the user on 2026-10-16. This replaces the previous central original-repository queue. Name affected files and acceptance criteria. Original-only work belongs in the original repository. Search before creating to avoid duplicates.
- Follow [Issueflow](.orchestra/shared/ISSUE-WORKFLOW.md), the public Issue workflow
  instructions from github-dashboard, for issue labels, status and closure (user, 2026-10-23).
  Add `Lapp: <2–6 everyday Swedish words>`, exactly one canonical priority and a short
  rationale. All public issues use low under the explicit rule above; assess original
  priorities by impact/urgency.
  Preserve explicit/existing priorities except automatic public-priority corrections above
  and ancestor ceilings below.
  A finished, checked handoff replaces `in-progress` with `integration-ready` and retains
  its documented owner; waiting consumes no active slot. Active integration switches back
  to `in-progress`; never carry both. Pause/backlog return, user question, closure and
  reopening remove all recognized work labels and the own claim. Owner labels are separate metadata.
- **Child priorities never exceed their parents (user, 2026-10-20).** New public child stories use low
  under the rule above. Original children normally inherit their parent's priority; an existing
  lower child priority is preserved. This applies to every child, including bugs,
  regressions, test/support stories and further subdivisions, and also constrains the impact-based priority of bugs.
  Use the lowest priority in the complete ancestor chain as the ceiling, including closed parents and explicit
  cross-repository parentage; a missing original priority counts as medium and public priorities
  follow the rule above. Read GitHub parent/sub-issue links and explicit
  parentage in titles, bodies and comments (`Del av #N`); an ordinary reference, dependency, transfer link or a bug
  discovered while working on another issue does not by itself establish parentage. Do not reclassify a genuine
  child as independent to bypass the ceiling, or raise a parent to preserve a child's higher priority.
  At creation, when linking/reparenting, after a parent's priority changes and before each queue selection/idle check,
  automatically lower any child label that exceeds the ceiling, recursively through all open descendants. No further
  user approval is required for these corrections; keep exactly one priority label, record the parent and reason,
  and preserve ownership, active labels, dependencies and already lower priorities. Raising a parent does not
  automatically raise existing children. Fetch missing parents before deciding; do not guess at unresolved links.
- Questions for the user go on the issue as a comment with the `user-question` label, never in chat; the issue is blocked until answered (user, 2026-10-17). Decide reversible matters yourself instead of asking.
- Read the current issue, all comments and labels before claiming it. Each working agent may claim one active issue across both repositories, with zero advance reservations.
  Check the actual worker, documented handoff or specific blocker before reporting an empty queue under the
  [host claim policy](.orchestra/project.md#active-claims-across-both-repositories). Respect another agent's active work
  and documented `integration-ready` handoffs, including those missing an owner label. Only its owner/integrator resumes it.
- Set `in-progress` **in this repository** when work actually starts. Keep it only while actively working. Finished handoffs use
  `integration-ready` with owner/checkout/revision/evidence/next action, retaining the session owner
  even on session stop; pause/backlog return, release or reopening clears work labels and claim.
- Verify the implementation, commit and publish. Link the commit and validation in this repository's issue, close it when the requested result is complete, and remove all recognized work labels and the own owner label. Use `Fixes #N` only for this repository's issues; cross-repository work needs explicit links and verification in each affected issue.
- New issues discovered outside the task get their own issue; do not expand the task silently.

## Working and publishing

- **Work autonomously; push rather than stop with a question (user, 2026-12-31).** The user would rather have something
  the orchestra believes is good pushed, and get a bug, than have the run stop with a question and do nothing more.
  Push reviewed work with passing checks to `main` and say afterwards what was done; never end a message by asking
  whether to push, integrate, close or continue. A bug found later becomes a `Bugg:` issue and is fixed. Details and
  the few exceptions: [decide and keep moving](.orchestra/project.md#decide-and-keep-moving).
- No branches or PRs: commit and push to `main`, also from cloud sessions that were assigned a branch. Only unfinished work is saved on `orkester/issue-<N>` until it is delivered ([policy](.orchestra/project.md)). Before each task fetch/rebase the current `origin/main`, inspect status and preserve other people's work. Use an isolated ext4 checkout/worktree if the directory is shared.
- **Risk-based verification (user, 2026-10-21):** choose 2–3 sufficient checks and stop when they pass. Docs-only
  changes need diff/link/contradiction review, no browser or triangle counts. Local app changes need the affected
  component and real route/view; wider profiles need concrete global risk. Reuse source/input/quality-bound green
  evidence across unrelated rebases; the conductor reviews rather than automatically reruns it. Reassess verification
  cost near 10 minutes. Follow the [orchestra policy](.orchestra/shared/ORCHESTRA.md#verification)
  and [verification guide](docs/verification.md#verifieringspolicy). Run the existing fast `npm test`, `npm run test:node` (Pages gates on it, #357) and `npm run build`;
  keep README and affected documentation current. User requirements, hard contracts and public isolation remain in force.
- Every push to this repository's `main` triggers `.github/workflows/pages.yml`: tests, build, then GitHub Pages deployment. Verify the run; check changed app behaviour live when the scoped plan requires it. Docs-only changes do not require a new browser check of the unchanged app.
- Original improvements are reviewed imports, never an automatic merge. Follow [docs/upstream.md](docs/upstream.md). A downstream-only change does not require an unrelated change in the original app's changelog.

## Chat requests and agent-added issues

Create or reuse one issue per independently reviewable requested change. When the
agent creates/adds a work issue, start the same queue session as `/orkester` if no
orchestra is active, including before the first run or after its idle watch ends;
otherwise reuse the active conductor, claims and preserved work. Issue registration
alone is not completion; "create an issue" alone is not deferral. Explicit scope,
a single scoped task/bounded pass, registration-only with no execution, discussion,
deferral or stop takes precedence. Retain ordinary original/public ordering and the
host's configured polling, idle watch, heartbeat and ownership rules. This acts within
an active agent session and installs no external daemon that starts agents from events.
Read [chat intake](.orchestra/shared/ORCHESTRA.md#turn-chat-requests-into-work) and the
[local intake mode](.orchestra/project.md#scope-queue-and-ownership).

## /orkester

Read [.orchestra/project.md](.orchestra/project.md) and its versioned, model-independent
core/coordination files. An explicit `/orkester` starts or resumes the applicable run
on this computer even while other computers have active conductors. It selects
eligible unclaimed work using local capacity and preserves other owners' claims
and handoffs. Automatic chat intake reuses an active conductor.
[.claude/commands/orkester.md](.claude/commands/orkester.md) is a
thin adapter; other agent tools read the same files directly. The policy retains both
queues, global ordering, ownership, [autonomous load-based capacity](.orchestra/project.md#dynamic-active-capacity),
300-second polling, 60-minute idle watch, heartbeats, original-only intake and public-content boundaries.
Count the active conductor, workers, helpers and reviewers within actual runtime slots;
reassess CPU/memory/swap, API pressure and browser/integration queues, and scale up or down
without a routine user question. Finished integration-ready waits and parent summaries
use no slot. Use a short scope/risk plan, useful parallelism, one delivery for small issues and existing focused
verification. Keep local policy outside the imported subtree; improve shared behavior
in its own repository and explicitly adopt a reviewed release here. Preserve subtree
merge ancestry with `git rebase --rebase-merges` for unpublished subtree imports.
