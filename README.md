> [!TIP]
> **January 2027 only:** write a [Marketplace review][reviews] of the plugin and send the link to it to
> [info@moransoftware.ca](mailto:info@moransoftware.ca), and you'll get a **free license for 10 months**.

<h1 align="center">GitHub Actions Manager for JetBrains IDEs</h1>

<p align="center">
  <b>Your CI, one tool window away.</b><br/>
  Watch runs, read logs, re-run, dispatch, approve deployments and manage Actions secrets —
  in IntelliJ IDEA, PyCharm, WebStorm, GoLand, Rider and the other JetBrains IDEs.
</p>

<p align="center">
  <a href="https://plugins.jetbrains.com/plugin/19347-github-actions-manager"><img src="https://img.shields.io/jetbrains/plugin/v/com.dsoftware.ghtoolbar.svg?label=marketplace" alt="Version"/></a>
  <a href="https://plugins.jetbrains.com/plugin/19347-github-actions-manager"><img src="https://img.shields.io/jetbrains/plugin/d/com.dsoftware.ghtoolbar.svg" alt="Downloads"/></a>
  <a href="https://plugins.jetbrains.com/plugin/19347-github-actions-manager/reviews"><img src="https://img.shields.io/jetbrains/plugin/r/rating/com.dsoftware.ghtoolbar.svg" alt="Rating"/></a>
</p>

<p align="center">
  <a href="https://plugins.jetbrains.com/plugin/19347-github-actions-manager"><b>Install from the Marketplace</b></a>
  &nbsp;·&nbsp;
  <a href="https://youtu.be/nFrs8W2gSC8">Watch the demo</a>
  &nbsp;·&nbsp;
  <a href="CHANGELOG.md">What's new</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/dsoftwareinc/ghactions-manager/issues">Report an issue</a>
</p>

<p align="center">
  <img src="docs/ghactions-mgr.gif" alt="Browsing workflow runs, jobs and step-by-step logs in the GitHub Actions tool window" width="820"/>
</p>

## Why you'll want it

- **Stop tab-juggling.** The run your push just triggered is already in the IDE — and, with a license, filtered to the
  branch you're on.
- **Read logs like code.** One job, split step by step, foldable, searchable with <kbd>⌘F</kbd> / <kbd>Ctrl+F</kbd> —
  not one endless web page.
- **Fix it where it broke.** Click a failed check's annotation to land on the file and line, fix, push, and watch the
  re-run from the same window.
- **Works where the browser is a chore.** GitHub Enterprise Server behind a VPN, an HTTP proxy, a corporate
  certificate — the plugin uses the IDE's own network settings.

Viewing runs, jobs and logs is **free, forever**. Filtering them (by branch and more) and acting on
them (re-run, dispatch, approve, artifacts, repository settings) comes with a license:
**[start a free 30-day trial][marketplace]**.

<!-- Plugin description -->
**The missing GitHub Actions UI for JetBrains IDEs.** GitHub ships an official Actions extension for VS Code — JetBrains
users get this plugin instead: watch workflow runs live, read step-by-step logs, re-run and dispatch workflows, approve
deployments, and manage Actions secrets and variables, all without leaving the IDE.

Works with GitHub.com **and GitHub Enterprise Server**, through the IDE's proxy and certificate settings — if your
server lives behind a VPN, this is the fastest way to follow a run or approve a deployment.

**Why an IDE plugin instead of the browser or the `gh` CLI?**

- No tab-juggling: the run triggered by your push is one tool window away — and, with a license, filtered to your
  current branch.
- Logs are split per step and rendered in the IDE, instead of one giant scrolling page.
- A failed run is fixable on the spot — jump to the workflow file or the annotated line, fix, push, watch the re-run.

Viewing runs, jobs, and logs is **free, forever**. Advanced features (filtering by branch and more, dispatch,
re-run/cancel, deployment approval, artifacts, repository settings) come with a license —
[start a free 30-day trial on the JetBrains Marketplace](https://plugins.jetbrains.com/plugin/19347-github-actions-manager),
or
fill [this form](https://docs.google.com/forms/d/e/1FAIpQLSe7Nmpz8UcjQh493pwMnuKCdM17uOqIdCOhwEjWUc77wzwrHg/viewform?usp=header)
to receive a discount code.

### Watch your workflows (free)

- **Live runs list** that refreshes on its own (every 30 seconds by default), with one tab per repository in
  multi-repository projects.
- **Filters** (license required) by branch, actor, event, status and workflow — alone or combined — plus a *current
  branch* filter that follows you when you switch branches.
- **Jobs as a tree**: matrix and reusable-workflow jobs are grouped under their parent, each group showing a combined
  status.
- **Step-by-step logs** in a real editor console: fold steps, search with <kbd>⌘F</kbd> / <kbd>Ctrl+F</kbd>, soft-wrap.
  Errors and warnings are coloured, <kbd>F2</kbd> jumps to the next error, timestamps are a toggle away, and the
  full log can be copied or saved to a file. A running job shows its steps as they progress.
- **Details on hover**: what triggered a run, its attempt and duration; a job's runner, labels, branch, commit and
  timing.
- **From wherever you are** (license required): *Show in GitHub Actions* on a commit in the Git log, *Show Runs* in the
  toolbar above a workflow file, and opening a workflow file filters the list to that workflow.
- **Told when it matters**: a notification when a run of your branch fails — one click to the failed step of the
  failed job — and one when all the runs of a push have passed.

### Act on them (license required)

- **Your branch's CI in the status bar**: passed, failed or still running at a glance — a click opens the failed job.
- **Re-run** a whole run, **only its failed jobs**, or a single job — with **debug logging** when you need to see
  what the runner is doing. **Cancel** a run, or **every unfinished run of a branch** at once.
- **Dispatch** any `workflow_dispatch` workflow from the tool window, the workflow file's toolbar or its gutter icon,
  **on the branch or tag you choose**, with a form for every
  [input type](https://docs.github.com/en/actions/using-workflows/workflow-syntax-for-github-actions#onworkflow_dispatchinputs):
  string, number, boolean, choice and environment. The form remembers what you sent last time.
- **Housekeeping**: disable a workflow and enable it again, delete a run with its logs and artifacts.
- **Approve or reject deployments** that are waiting for review.
- **Annotations**: a job's failures, warnings and notices in a banner above its log — click one to open the file at the
  offending line.
- **Artifacts**: list a run's artifacts and download them, with progress and cancel.
- **Pull requests**: open the pull request behind a run in the IDE or the browser, and jump from a pull request to its
  runs.
- **Links**: open the workflow file of a run, and create a GitHub link to the selected lines of any file.

### Across repositories (license required)

- **Repositories that are not in the project**: right-click a tab of the tool window → **View GitHub Actions
  for a Repository That Is Not in Project**, paste a link to the repository (or enter its server, owner and name)
  and pick the account to view it with. It gets a tab next to the project's own, and is remembered for the project.
  Workflow files and annotations open on GitHub, since there is no local copy, and workflows can't be dispatched from
  there.
- **Actions dashboard** for the organization (or user) that owns the repository: which of its recently pushed
  repositories have a failing default branch (or any other branch you choose), where runs are in progress or waiting for
  a runner, and whether the self-hosted runners are online, busy or offline. Double-click a repository to list the runs
  it has in progress and queued, and the workflows that failed on a failing branch. Refreshed every 30 seconds.

### Repository settings (license required)

A settings dialog for a repository's GitHub Actions configuration:

- **Variables and secrets** — repository and organization level: list, add, edit, delete. Secret values are encrypted
  on your machine with the repository's public key (libsodium sealed box) before upload, and are write-only: they can
  be replaced but never read back. You choose the visibility of new organization secrets and variables.
- **Environments** — create and delete environments; edit their variables; review their secrets and protection rules;
  manage which branches and tags may deploy.
- **Deployments** — what is live in each environment right now, and each environment's deployment history.
- **Actions caches** — browse by branch with sizes and total usage, and delete stale entries.
- **Concurrency groups** — see which runs hold or wait for each group.
- **Runners** — the organization's GitHub-hosted and self-hosted runners (organization-owned repositories).
- **Collaborators** — view, add and remove.

### Write better workflow files

- **With a license, outdated and unknown actions** are highlighted, with a quick-fix that bumps `uses:` to the latest
  version — at the precision you wrote it with: `@v4` follows the v4 line, `@v4.1.0` is updated for every patch release.
- **With a license, pin an action to its commit SHA** with <kbd>Alt+Enter</kbd>, or update every outdated action in a
  file or the whole project in one undoable step.
- **Undefined secrets and variables** are flagged too (with a license): `${{ secrets.DEPLOY_KEX }}` gets a warning
  when no secret of that name exists for the repository, its organization or its environments.
- **Navigate** from a `uses:` line to the action's repository, or to the file of a local action or reusable workflow.
- A **toolbar above every workflow file**: Open on GitHub; Show Runs and Run Workflow require a license.

<!-- Plugin description end -->

## Free vs. licensed at a glance

|                                                                            | Free | Licensed |
|----------------------------------------------------------------------------|:----:|:--------:|
| Runs, jobs tree and step-by-step logs, with auto-refresh                   |  ✅  |    ✅    |
| Filter runs (branch, actor, event, status, workflow, search) and defaults  |      |    ✅    |
| Filter a run's jobs by status                                              |      |    ✅    |
| Hover details                                                              |  ✅  |    ✅    |
| Runs filtered to a commit or a workflow file                               |      |    ✅    |
| Notifications for your branch's runs                                       |  ✅  |    ✅    |
| Workflow-file checks: outdated / unknown actions, quick-fix                |      |    ✅    |
| Pin actions to a commit SHA, update all actions in a file or the project   |      |    ✅    |
| Navigate from a `uses:` line to its action                                 |  ✅  |    ✅    |
| GitHub Enterprise Server, HTTP proxy, custom token, account per repository |  ✅  |    ✅    |
| CI status of your branch in the status bar                                 |      |    ✅    |
| Re-run (run / failed jobs / single job, with debug logging) and cancel     |      |    ✅    |
| Cancel a branch's runs, delete a run, disable / enable a workflow          |      |    ✅    |
| Dispatch workflows with inputs, on any branch or tag                       |      |    ✅    |
| Warnings for secrets and variables that are not defined                    |      |    ✅    |
| Approve or reject pending deployments                                      |      |    ✅    |
| Job annotations with jump-to-source                                        |      |    ✅    |
| Download artifacts                                                         |      |    ✅    |
| Pull-request integration, link to file lines on GitHub                     |      |    ✅    |
| View repositories that are not in the project                              |      |    ✅    |
| Organization Actions dashboard                                             |      |    ✅    |
| Repository settings: secrets, variables, environments, caches, runners, …  |      |    ✅    |

The license is a JetBrains Marketplace subscription with a **30-day free trial** — [get it here][marketplace].

## Get started in a minute

1. **Install**: <kbd>Settings</kbd> → <kbd>Plugins</kbd> → <kbd>Marketplace</kbd> → search for **GitHub Actions
   Manager** → <kbd>Install</kbd>. Or use the [Marketplace page][marketplace].
2. **Sign in**: if your GitHub account is already set up in <kbd>Settings</kbd> → <kbd>Version Control</kbd> →
   <kbd>GitHub</kbd>, there is nothing to do. Otherwise add it there, or paste a token in <kbd>Settings</kbd> →
   <kbd>Tools</kbd> → <kbd>GitHub Actions Manager</kbd>.
3. **Open a project** cloned from GitHub. The plugin finds the repository from your git remotes.
4. **Open the *GitHub Actions* tool window** (<kbd>Ctrl+Alt+G</kbd>) and pick a run.

### Where to find things

| You want to…                                | Do this                                                                                                                    |
|---------------------------------------------|----------------------------------------------------------------------------------------------------------------------------|
| See all workflow runs                       | Open the tool window; filtering to your branch requires a license                                                          |
| See the runs of one workflow                | With a license, open its file in `.github/workflows/`, or click **Show Runs** in its toolbar                               |
| See the runs of a commit or pull request    | With a license, right-click it in the Git log or pull-request list → **Show in GitHub Actions**                            |
| Re-run, cancel, delete, open in the browser | Right-click a run or a job                                                                                                 |
| See the runs of any other repository        | With a license, right-click a tab of the tool window → **View GitHub Actions for a Repository That Is Not in Project**     |
| Know when your push is done                 | Nothing: a notification tells you, and with a license the status bar shows your branch's CI                                |
| Pin or update the actions of a workflow     | With a license, <kbd>Alt+Enter</kbd> on a `uses:` line or **Tools → Update Outdated GitHub Actions in Project**            |
| Run a workflow by hand                      | **Run Workflow** in the file's toolbar, the gutter icon on `workflow_dispatch`, or the workflows button in the tool window |
| Approve a deployment                        | Right-click a *waiting* run → **Review Pending Deployments**                                                               |
| Download an artifact                        | Select a run, then the artifacts button next to the jobs                                                                   |
| Edit secrets, variables, environments…      | The repository-settings button in the tool window                                                                          |
| Share a link to some lines of code          | Right-click the editor gutter → **Create Link to GitHub Code**                                                             |

## A tour

### Runs, jobs and step-by-step logs

Select a run to see its jobs, a job to see its log, and click a step to unfold it — in a dark theme or a light one:

<img src="docs/runs-jobs-logs.gif" alt="Selecting a workflow run, one of its jobs and a step of the log, then switching the IDE from the dark to the light theme" width="820"/>

Prefer a sidebar? Dock the tool window to the side, and turn on **Show runs above jobs?** in
<kbd>Settings</kbd> → <kbd>Tools</kbd> → <kbd>GitHub Actions Manager</kbd> to stack the three panels:

<img src="docs/vertical-layout.gif" alt="The tool window docked to the side, with the runs above the jobs and the jobs above the log" width="400"/>

### When your branch's CI fails

The status bar shows the CI of the selected repository's branch. When it is red, one click opens the failed job at its
failed step, with its annotations above the log:

<img src="docs/failed-run.gif" alt="The status-bar CI widget turning red on a branch with a failed workflow, and a click on it opening the failed job at its failed step" width="820"/>

### Dispatch a workflow with inputs

Declare the inputs under `workflow_dispatch` as usual. The dialog gives each input the right control — a checkbox for a
boolean, a dropdown for a choice or an environment — runs the workflow on the branch or tag you choose, and starts from
the values you sent last time:

<img src="docs/dispatch-inputs.gif" alt="Clicking the gutter icon on workflow_dispatch and filling in the Dispatch Workflow dialog: a server image from a dropdown, and a checkbox for coverage" width="820"/>

From the gutter icon on `workflow_dispatch` to the new run in the list:

<img src="docs/dispatch-workflow.gif" alt="Clicking the gutter icon on workflow_dispatch, dispatching the workflow on main, and the new run appearing at the top of the runs list" width="820"/>

### Approve deployments

<img src="docs/approve-deployment.gif" alt="Approving a workflow-run deployment from the tool window"/>

### Repository settings

Secrets, variables, environments, deployments and caches without opening the browser:

<img src="docs/repository-settings.gif" alt="The repository settings dialog: the caches with their sizes, an environment with its protection rules and deployment branches, what is deployed to each environment, and the repository's secrets" width="820"/>

### Actions dashboard

The owner's most recently pushed repositories at a glance — branch status, runs in progress and queued, and the
organization's self-hosted runners. Double-click a repository to list its runs in progress and queued below, and what
failed on a failing branch; pick another branch to see its status instead:

<img src="docs/dashboard.gif" alt="Opening the Actions dashboard of an organization, double-clicking a repository to list its queued run, and choosing a branch of another one" width="820"/>

### Repositories that are not in the project

Paste a link to any repository your account can see, and its runs, jobs and logs get a tab next to the project's own. A
run with hundreds of jobs loads them as you scroll:

<img src="docs/view-other-repository.gif" alt="Right-clicking a tab of the tool window, pasting the link of Vampire/setup-wsl in the dialog, testing and adding it, and scrolling to the bottom of a run's jobs in its new tab, which loads the next 100" width="820"/>

### Workflow file checks

An outdated action is highlighted, and <kbd>Alt+Enter</kbd> bumps it — a SHA-pinned action is re-pinned to the new
version's commit — or pins it to its commit SHA:

<img src="docs/action-version-fixes.gif" alt="Updating actions/checkout from v6 to v7, re-pinning a SHA-pinned action to its latest release, and pinning an action to its commit SHA from the Alt+Enter menu" width="820"/>

### Link to file lines on GitHub

<img src="docs/link-to-lines.gif" alt="Selecting lines in the editor, choosing Create Link to GitHub Code from the gutter's menu, and the link to those lines on the branch" width="820"/>

### Make it yours

Use a custom token, choose the layout and the refresh interval, and pick the GitHub account (or hide the tab) for each
repository:

<img src="docs/plugin-settings.gif" alt="The plugin's settings: notifications, the default filter, the layout, and the GitHub account and tab of each repository" width="820"/>

## Built for GitHub Enterprise and corporate networks

- **GitHub Enterprise Server** is supported next to GitHub.com, with a GitHub account per repository when a project
  mixes both.
- **Your network settings are honored**: the IDE's HTTP proxy (including authenticating proxies), its trusted server
  certificates, and the connection timeout of its GitHub settings.
- **Your token stays with GitHub.** It is sent to your GitHub server only. Logs and artifacts are served from a storage
  host, and the plugin follows that redirect without the token.
- **Secrets are sealed locally.** A secret's value is encrypted on your machine with the repository's (or
  organization's) public key before it is uploaded, exactly as GitHub's API prescribes.
- **Polite to the API.** Finished runs and jobs are not polled again, a rate limit pauses the refresh until it resets,
  and the refresh interval is yours to set.
- **No tracking.** No analytics and no third-party services: the plugin only talks to GitHub. An error report opens a
  pre-filled GitHub issue in your browser — you read it before you send it.

## Requirements

- A JetBrains IDE, version **2026.3** or later (IntelliJ IDEA, PyCharm, WebStorm, GoLand, PhpStorm, RubyMine, CLion,
  Rider, …). Older IDEs keep receiving the last compatible version from the Marketplace.
- A GitHub account configured in the IDE, or a personal access token. A token needs access to the repository (`repo`
  scope for a classic token); organization-level secrets, variables and runners need matching organization
  permissions.

## FAQ

**Is it really free?** Yes — watching runs, jobs and logs needs no license and has no time limit. The license covers
filtering runs (by branch or anything else), the workflow-file checks, and the features that act on GitHub or go beyond
viewing.

**Nothing shows up in the tool window.** The project needs a git remote that points at GitHub, and a GitHub account (or
token) the plugin can use. The tool window links to both settings pages when one is missing.

**A repository uses another account than my default.** Assign an account per repository in <kbd>Settings</kbd> →
<kbd>Tools</kbd> → <kbd>GitHub Actions Manager</kbd>.

**I'm hitting the API rate limit.** Raise the refresh interval in the plugin settings. Only the selected repository
tab is refreshed, and only runs and jobs that can still change.

## Actions Manager, in your terminal and in your IDE

The plugin has a free, open-source companion for the terminal:
[gh actions-manager](https://github.com/dsoftwareinc/gh-actions-manager), a GitHub CLI extension. A failed run opens on
its error, logs are split by step, and it approves deployments, downloads artifacts and updates outdated actions across
repositories, for when you're on a server, in an SSH session or away from the IDE.

```shell
gh extension install dsoftwareinc/gh-actions-manager
```

## Support

- 🐛 Found a bug or have an idea? [Open an issue][issues].
- 🔒 Security concern? See [SECURITY.md](SECURITY.md).
- 📋 Release history: [CHANGELOG.md](CHANGELOG.md).
- ⭐ If the plugin saves you time, a [Marketplace review][reviews] helps other developers find it.

[marketplace]: https://plugins.jetbrains.com/plugin/19347-github-actions-manager

[reviews]: https://plugins.jetbrains.com/plugin/19347-github-actions-manager/reviews

[issues]: https://github.com/dsoftwareinc/ghactions-manager/issues
