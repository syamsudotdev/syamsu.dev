+++
date = 2026-12-04T09:00:00
description = "How I run OpenCode AI coding agents in one locked-down Docker container, with OpenChamber lead sessions and the oh-my-opencode-slim (OMO-Slim) plugin."
draft = false
slug = "isolated-openchamber-in-two-diagrams"
tags = ["ai", "agentic-coding", "opencode", "openchamber", "docker", "workflow"]
title = "How I Run OpenCode Agents in Docker with OpenChamber and OMO-Slim"
layout = "layouts/blog.tsx"
+++

*Reading time: about 15 minutes.*

My AI coding agents run in one locked-down Docker container. My setup is heavily influenced by [oh-my-opencode-slim](https://github.com/alvinunreal/oh-my-opencode-slim) (OMO-Slim), a plugin for OpenCode. A lead session is the only agent I talk to, and it works across many repos. Lead sessions are an OpenChamber feature, not an OpenCode feature.

## TL;DR

- **Where it runs:** one Docker container runs OpenChamber (the web UI) and OpenCode (the agent engine). Its root file system is read-only, and it has no Linux capabilities. Its default limits are 12 CPUs, 20 GB of RAM, and 1,024 processes.
- **How I reach it:** I host this container on my home PC. My laptop (in a browser) and my smartphone connect to it over a VPN.
- **Where the parts come from:** the [OMO-Slim plugin](https://github.com/alvinunreal/oh-my-opencode-slim) adds its orchestrator, specialist subagents, and model presets. OpenChamber adds lead sessions. OpenCode runs sessions, subagents, skills, and MCP services.
- **How work flows:** a lead session is an agent that plans and checks my work. It hands off outcomes to child sessions, which are separate agent chats. Each child session uses subagents (5 specialist agents: 4 from OMO-Slim and 1 of my own), skills (74 instruction packs), and my image's toolchain.
- **Without OMO-Slim:** a lead session keeps its brief and digest. Agents change to OpenCode's built-in ones, and presets go away.
- **Project groups:** my only split is two project groups: full-time office projects and personal projects. Each lead session that I start runs in one group's folder and works across many repos and folders there.
- **One rule holds it together:** every result comes back with proof: what ran, and what it showed.
- **Code:** [openchamber-isolated on GitHub](https://github.com/syamsudotdev/openchamber-isolated).

## Two diagrams, two questions

**Each diagram answers one question.** You can read them in any order.

1. **Diagram 1, the runtime:** what connects to what?
2. **Diagram 2, the workflow:** who decides, who does each task, and what changes without OMO-Slim?

## Diagram 1: how the running software connects

**All agent work happens inside one container. Everything that must survive a rebuild lives outside its image.**

[![Runtime diagram. Client devices, a laptop browser and a smartphone, connect over a VPN to OpenChamber. OpenChamber runs in a locked-down Docker container on my home PC. Inside, OpenChamber connects to OpenCode, which runs agents and their toolchain; outside are AI models, work services, test phones on the host USB, and storage.](/images/openchamber-isolated-runtime.svg)](/images/openchamber-isolated-runtime.svg)

*Tap a diagram to open it at full size.*

### One request, step by step

**A message goes from a client device to my agents, and finished work comes back to folders on the host.**

1. I host this container on my home PC (the host). My client devices, a laptop with a browser and a smartphone, reach OpenChamber on port 3000 over a VPN. OpenChamber asks for a password.
2. OpenChamber is configured to reach OpenCode at `127.0.0.1`, inside that same container.
3. OpenCode runs agents, which call AI models outside this container. My repository's default OMO-Slim preset uses Claude through the Claude Agent provider, plus OpenCode Go.
4. Agents use my image's toolchain: Android SDK and CLI, Java 25, Chromium with Playwright, Maestro, `gh`, and `uv`.
5. For Android test phones on the host USB, agents use the host's ADB (Android Debug Bridge) server.
6. For iPhones, agents use a usbmuxd relay socket from the host. usbmuxd is the iPhone USB connection service.
7. Work lands in folders on the host: `workspace`, `config`, `data`, and `cache`.

### Four design rules

**My container limits what agents can touch, and its image stays replaceable.**

| Rule | What it does | Numbers |
| --- | --- | --- |
| Isolation | Read-only root file system. All Linux capabilities dropped. No privilege escalation. | 0 capabilities |
| Fixed limits | Caps CPU, memory, processes, and temporary space. | 12 CPUs, 20 GB RAM (28 GB with swap), 1,024 processes, 1 GB `/tmp` |
| Disposable image | Keeps work, settings, OpenCode data, and the Android SDK outside the image. | 4 main host folders, 2 Docker volumes |
| Stays current | A daily job checks for new OpenCode and OpenChamber releases, builds my image, and runs an Android runtime test. | 1 run per day, at 20:00 Los Angeles time |

The numbers in the "Fixed limits" row are defaults. A `.env` file can change each one.

The container uses the host network. Its limits do not make a network service private. Keep your UI password strong.

### What happens at startup

**Startup adds the bundled setup without touching your changes.**

1. The entrypoint copies the bundled agents, skills, and settings into the config folder.
2. It adds only missing files and never overwrites an existing one. Your changes stay.
3. It starts OpenChamber on port 3000.

> **Takeaway:** you can delete and rebuild this image at any time. Your work and your settings stay.

## Diagram 2: how I work with agents

**A lead session takes my goal. It plans, hands off work, checks proof, and asks me only what it cannot decide.**

These are my own working rules for agents. My repository bundles some of them as agent instructions, and agents can still break them.

[![Workflow diagram in two panels. In both panels, I give a lead session my goal and approvals, and it returns a digest. Lead sessions are an OpenChamber feature, and each one hands off outcomes to child sessions. Left, with OMO-Slim: OMO-Slim's orchestrator uses four OMO-Slim subagents and my reviewer, with OMO-Slim presets. Right, without OMO-Slim: OpenCode's Build agent uses OpenCode's built-in General and Explore subagents and my reviewer, with no presets. Both panels keep skills, my toolchain, and MCP services from my OpenCode configuration.](/images/openchamber-isolated-workflow.svg)](/images/openchamber-isolated-workflow.svg)

*Left: with OMO-Slim. Right: without OMO-Slim. In both panels, a lead session keeps its brief and digest.*

### Who owns which part

**Three projects make up this setup. My own rules sit on top.**

| Part | Owner |
| --- | --- |
| Lead session, its brief and digest, child sessions that it starts | OpenChamber |
| Orchestrator, explorer, oracle, designer, fixer, model presets, context7 and gh_grep MCP services | OMO-Slim |
| Sessions, subagent mechanism, Build agent, General and Explore subagents, skills, MCP configuration | OpenCode |
| Reviewer agent, `/brow` skill, working rules, toolchain in my image | Me |

### My loop, step by step

**Seven steps. My part is steps 1 to 3, plus my answer to the digest at the end.**

1. **Goal.** I open a lead session in OpenChamber, in one project group's folder, and state my desired outcome. Most of my first prompts are vague.
2. **Deepen.** That is why I invoke my `/brow` skill on that prompt first. It returns a rewritten prompt with an unchanged goal and scope, then stops. Work waits until I read that prompt and ask my lead session to start.
3. **Plan.** From that rewritten prompt, my lead session writes its brief (goal and rules). It inspects the code read-only and presents a plan. My agent rules require my approval before any change.
4. **Hand off.** Child sessions and subagents get outcomes and a check to run, not a list of steps.
5. **Build.** Agents load skills that match each task and use my image's toolchain.
6. **Prove.** Each answer comes with proof. My lead session sends gaps back.
7. **Verify and report.** A project's formatter, linter, and tests run when it has them. My lead session then updates its digest.

### What `/brow` does

**`/brow` adds depth to a prompt without making a task bigger.** It ships with my image, in a skill group named `agent-workflow`. Nothing runs it for me. It runs when I invoke it.

1. **Four short assessments.** For a prompt, it states:
   - what a top professional would do that this prompt does not ask for;
   - the least-processed source material to start from, instead of summaries;
   - specific methods and tools, and what each one adds;
   - the evidence, test, or observable result that shows the work is correct, independent of a user's opinion or an agent's.
2. **A rewritten prompt.** It keeps the goal, deliverable, constraints, and scope. It adds depth through better sources, methods, and checks, not through more tasks.
3. **A stop.** It does not run that rewritten prompt. Work starts only after a separate request.

### One task, turn by turn (a fictional example)

**This example is fictional, but each turn copies how my real sessions go.** The project is invented: `pantry-notes`, a small personal recipe blog. The task adds a tag filter to its recipe list. Every name, number, and commit ID below is made up.

The example has six stages: `/brow`, plan, revise and approve, hand-off, digest, and proof. In a **Lead session** turn, "I" and "me" mean that lead session. Everywhere else, they mean me.

**1. `/brow`: I start with a vague prompt.**

> **Me:** /brow add a tag filter to the pantry-notes recipe list

> **Lead session:** **/brow: add a tag filter to the recipe list.** Measured: 42 recipes, 9 tags in their front matter, and no filter on the list page.
>
> 1. **Professional practice:** keep the filter in the URL (`?tag=soup`). Readers can then share a filtered list, and the back button works.
> 2. **Raw material:** the recipe front matter and the list page code, not a summary of them.
> 3. **Methods and tools:** a Playwright test that fails first, and a Sonnet reviewer.
> 4. **Independent validation:** for each tag, the number of recipes on the page equals the number in the front matter. A separate script counts them.
>
> **Rewritten prompt:** "Add a tag filter to the recipe list of `pantry-notes`. Inspect read-only first and present a plan. ... Proof: the failing test before the change, all checks, the push output, and a showcase recording of the filter."
>
> **Next:** say "execute" to start.

**2. Plan: my lead session inspects read-only and asks in its digest.**

> **Me:** execute

> **Lead session:** My read-only check is done. Nothing has changed. Choose in your digest.
>
> **Plan:**
> 1. **Test first:** a Playwright test for `?tag=soup` that fails on current code.
> 2. **Filter:** your list page reads `?tag=`, shows only matching recipes, and has a "Clear" link.
> 3. **Checks:** typecheck, build, the full Playwright suite, the count script, and the reviewer.
> 4. **Proof journey:** open your recipe list, select "soup", see 7 recipes, select "Clear", see 42 recipes.
> 5. **Publish:** straight to `main`, without force.
>
> **Risk:** low. Without `?tag=`, your list stays unchanged, and old links still work.
>
> **Next:** answer 1 question in your digest.

**3. Revise, then approve.** The digest asks: "Approve the tag-filter plan?" Its options are "Approve" (recommended), "Approve with edits (write them in a note)", and "Hold".

> **Me (in the digest):** Also show a count next to each tag, like "soup (7)".

> **Lead session:** My plan now shows a count next to each tag. Because the counts come from the same front matter, the count script checks them too. Nothing else changes. Answer my question in your digest again.

> **Me (in the digest):** Approve

**4. Hand-off: a child session does this work.** My lead session gives that child an outcome, rules, and proof to return, not a list of keystrokes.

> **Lead session:** A child session on Opus is adding your tag filter now. This takes about 20 minutes.
>
> 1. **Test first:** it records the failing test, then adds your filter and its counts.
> 2. **Checks:** it runs all checks and a Sonnet reviewer, and fixes each finding.
> 3. **Publish:** it pushes straight to `main` without force.
> 4. **Recording:** after its push, a second child session records the proof journey with the `showcase` skill.
>
> **What I check after it finishes:** `origin/main` points to its commit.
>
> **Next:** wait for my report.

**5. Progress: the digest.** The digest sits above the chat. My lead session replaces it when status changes. I answer its questions there.

> **Digest**
>
> - **Needs you:** nothing.
> - **Now:** Tag filter: child running, direct to main.
> - **News:** Plan approved, with a count next to each tag.
> - **Suggestions:** Link each tag on a recipe page to its filtered list. Readers then reach that filter from a recipe (about 10 minutes).

If I accept a suggestion, it joins a queue behind running work.

**6. Proof: a result comes back with what ran and what it showed.** The `showcase` skill, which ships with my image, makes the recording.

> **Lead session (report):** Your tag filter is on `main` as `4f2c9a1`. Nothing is needed from you.
>
> **From the child:**
> - **Test first:** the new test failed on the old code ("Expected: 7, Received: 42"), then passed.
> - **Checks:** typecheck exit 0, build exit 0, Playwright 14 of 14 passed, the count script matched 9 of 9 tags, `gitleaks` found no leaks.
> - **Reviewer (Sonnet):** 2 findings, both fixed.
> - **Push:** `b81e03d..4f2c9a1  main -> main`.
>
> **Mine:** `origin/main` is `4f2c9a1`, and CI passed.

> **Lead session (recording):** That second child recorded your proof journey.
>
> - **Journey:** it selected "soup (7)". 7 recipes showed, and the URL had `?tag=soup`. "Clear" brought back 42 recipes. The journey met its condition in 3.8 seconds (limit: 30 seconds).
> - **Video:** `showcase-20261204T101512Z-tagfilter-k2p7/tag-filter.webm`, 2.1 MB.
> - **Screenshot:** `showcase-20261204T101512Z-tagfilter-k2p7/tag-filter-soup.png`.
> - **Text log:** `showcase-20261204T101512Z-tagfilter-k2p7/journey-log.json`.
> - **Limit:** agents check text, page state, and file size only. They never open the video. Because file size cannot prove what the video shows, you watch it yourself.

**My part in this example: 4 short messages.** My `/brow` prompt, "execute", one revision, and "Approve". Then I watch one video.

### Who does what

**Each part has one job.**

- **Lead session (OpenChamber):** covers one project group, office or personal. It works across many repos and folders in that group's folder. It keeps a brief (goal and rules) and a digest (a status report). Each digest has four parts: "needs you", "now", "news", and "suggestions".
- **Child sessions (OpenChamber starts them, OpenCode runs them):** one outcome each, on a model that fits its work.
- **5 subagents:** explorer, oracle, designer, and fixer come from OMO-Slim. The reviewer is my own OpenCode agent, and it cannot edit files. My rule: only 1 subagent of each type runs at a time.
- **74 skills in 8 groups:** OpenCode loads them. My OMO-Slim preset lets its orchestrator load all 74 and gives each specialist a shorter list. The largest groups are android (26), ui-design (16), and kotlin-footguns (10).
- **Toolchain:** Android SDK, `android` CLI, Maestro, Chromium, Playwright, gitleaks, actionlint, `gh`, sops, cosign, `uv`, `rtk`, and `fff`.
- **MCP services** (Model Context Protocol, a standard way to connect an agent to a tool or service): my OpenCode configuration adds `fff`, Atlassian, and Figma. OMO-Slim adds context7 and gh_grep. My preset gives gh_grep to OMO-Slim's orchestrator only.

### Which model does which job

**My repository's default OMO-Slim preset uses Claude Opus for three agents: orchestrator, oracle, and designer.** Presets are an OMO-Slim feature.

| Agent | Model | Effort |
| --- | --- | --- |
| orchestrator | Claude Opus | high |
| oracle | Claude Opus | xhigh |
| designer | Claude Opus | low |
| explorer | DeepSeek v4.1 Flash (OpenCode Go) | low |
| fixer | DeepSeek v4.1 Flash (OpenCode Go) | high |

### Without OMO-Slim

**A lead session keeps its brief and digest. Agents, presets, and two MCP services change.**

1. **Lead session.** It keeps its brief and digest, because OpenChamber provides them. With OMO-Slim, OMO-Slim's orchestrator runs each lead session. Without OMO-Slim, Build runs it.
2. **Child sessions.** OpenChamber starts a new session on OpenCode's default agent, Build.
3. **Subagents.** Build hands off to OpenCode's built-in subagents: General for multi-step work and Explore for read-only search. My reviewer still works, because it is a plain OpenCode agent file.
4. **Models.** No presets. A subagent uses a model from its agent file, or else its session's model.
5. **What stays:** skills, my toolchain, MCP services from my OpenCode configuration, and my rules in `AGENTS.md`, which OpenCode loads.
6. **What goes:** OMO-Slim's orchestrator, its four specialists, its presets, context7, and gh_grep.
7. **One more change for my repository.** Its OpenCode configuration disables Build, Plan, General, and Explore. To get this panel, remove its plugin line and those 4 `disabled` entries.

### Four working rules

**These rules keep my share of each task small.**

1. **I decide, agents do.** Plans need my approval, and I answer at most 3 open questions at a time. Agents decide everything else.
2. **Proof, not claims.** My rule: a result without what ran and what it showed is unfinished work.
3. **Right tool, right size.** Small changes stay in my lead session. Bigger ones go to a subagent or a child session.
4. **Safe stops.** After the same failure happens 3 times, work stops with a short report. Its first line is the exact reply for me to send.

> **Takeaway:** my job is three things: set a goal (I invoke `/brow` first), approve a plan, and answer my digest.

## Try it yourself

**You need Docker Engine, Docker Compose, and a Linux `amd64` host.** This is an outline. My repository's [README](https://github.com/syamsudotdev/openchamber-isolated) has a full procedure.

1. Clone my repository and open its folder.
2. Create four folders: `mkdir -p cache config data workspace`.
3. Create a settings file: `cp .env.example .env`.
4. Set a strong `OPENCHAMBER_UI_PASSWORD` in `.env`.
5. Build your image: `docker compose build`.
6. Find which host user ID your container user maps to. Section "UID/GID Mapping Setup" in that README shows a command and its calculation.
7. Give those folders to that user: `sudo chown -R <uid>:<gid> cache config data workspace`.
8. Create iOS signing folders and a password file. Your container does not start without that file, even if you do not sign iOS apps. Section "iOS Signing and Device Access" in that README has these commands.
9. Start your container: `docker compose up`.
10. Open `http://localhost:3000` on your home PC. From a laptop or smartphone on your VPN, open `http://<home-PC VPN IP>:3000`. Enter your password.

## Side notes

- **Model names move.** Claude model IDs here are Claude Code aliases. They move to a newer model when Claude Code updates.
- **Builds change over time.** My image pins OpenCode and OpenChamber to exact versions. Most other tools install their latest release on each build.
- **GPU access is optional.** It is off by default.
- **Cloudflare tunnel.** My repository has `openchamber.service.example`, a systemd user service that starts my container and a Cloudflare tunnel. I use a VPN instead of a tunnel.
- **Docker Sandboxes.** My repository also has a Docker Sandboxes (microVM) setup. No step of it has run on a real `sbx` host yet.
- **Librarian.** My preset also has a librarian entry. OMO-Slim 3 merged its librarian into its explorer, and the explorer's own settings take priority.
- **Versions in this post:** OpenChamber 2.8.2 and OpenCode 2.4.4.
