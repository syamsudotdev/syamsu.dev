+++
date = 2026-12-04T09:00:00
description = "Two diagrams of my AI coding setup: how one locked-down Docker container runs the agents, and how a lead session hands off work to child sessions and subagents."
draft = false
slug = "isolated-openchamber-in-two-diagrams"
tags = ["ai", "agentic-coding", "opencode", "openchamber", "docker", "workflow"]
title = "Isolated OpenChamber in Two Diagrams: Where My AI Agents Run and How I Work with Them"
layout = "layouts/blog.tsx"
+++

*Reading time: about 8 minutes.*

My AI coding agents run in one locked-down Docker container. A lead session is the only agent I talk to, and it works across many repos.

## TL;DR

- **Where it runs:** one Docker container runs OpenChamber (the web UI) and OpenCode (the agent engine). The container has a read-only root file system and no Linux capabilities. Its default limits are 12 CPUs, 20 GB of RAM, and 1,024 processes.
- **How I reach it:** I host the container on my home PC. My laptop (in a browser) and my smartphone connect to it over a VPN.
- **How the work flows:** a lead session is the agent that plans and checks the work. It hands off outcomes to child sessions, which are separate agent chats. Each child session uses subagents (6 specialist agents), skills (74 instruction packs), and the toolchain in the image.
- **Project groups:** my only split is two project groups: full-time office projects and personal projects. Each lead session that I start runs in the folder of one group and works across many repos and folders there.
- **The rule that holds it together:** every result comes back with proof: what ran, and what it showed.
- **The code:** [openchamber-isolated on GitHub](https://github.com/syamsudotdev/openchamber-isolated).

## Two diagrams, two questions

**Each diagram answers one question.** You can read them in any order.

1. **Diagram 1, the runtime:** what connects to what?
2. **Diagram 2, the workflow:** who decides, and who does the work?

## Diagram 1: how the running software connects

**All agent work happens inside one container. Everything that must survive a rebuild lives outside the image.**

[![Runtime diagram. Client devices, a laptop browser and a smartphone, connect over a VPN to OpenChamber. OpenChamber runs in a locked-down Docker container on the home PC. Inside, OpenChamber connects to OpenCode, which runs the agents and their toolchain; outside are AI models, work services, test phones on the host USB, and storage.](/images/openchamber-isolated-runtime.svg)](/images/openchamber-isolated-runtime.svg)

*Tap a diagram to open it at full size.*

### One request, step by step

**A message goes from a client device to the agents, and the work comes back to folders on the host.**

1. I host the container on my home PC (the host). My client devices, a laptop with a browser and a smartphone, reach OpenChamber on port 3000 over a VPN. OpenChamber asks for a password.
2. OpenChamber is configured to reach OpenCode in the same container at `127.0.0.1`.
3. OpenCode runs the agents. The agents call AI models outside the container. The default preset uses Claude through the Claude Agent provider and OpenCode Go.
4. The agents use the toolchain in the image: Android SDK and CLI, Java 25, Chromium with Playwright, Maestro, `gh`, and `uv`.
5. For Android test phones on the host USB, the agents use the host's ADB (Android Debug Bridge) server.
6. For iPhones, the agents use a usbmuxd relay socket from the host. usbmuxd is the iPhone USB connection service.
7. The work lands in folders on the host: `workspace`, `config`, `data`, and `cache`.

### Four design rules

**The container limits what the agents can touch, and the image stays replaceable.**

| Rule | What it does | Numbers |
| --- | --- | --- |
| Isolation | Read-only root file system. All Linux capabilities dropped. No privilege escalation. | 0 capabilities |
| Fixed limits | Caps CPU, memory, processes, and temporary space. | 12 CPUs, 20 GB RAM (28 GB with swap), 1,024 processes, 1 GB `/tmp` |
| Disposable image | Keeps work, settings, OpenCode data, and the Android SDK outside the image. | 4 main host folders, 2 Docker volumes |
| Stays current | A daily job checks for new OpenCode and OpenChamber releases, builds the image, and runs an Android runtime test. | 1 run per day, at 20:00 Los Angeles time |

The numbers in the "Fixed limits" row are defaults. A `.env` file can change each one.

The container uses the host network. The limits do not make a network service private, so keep the UI password strong.

### What happens at startup

**Startup adds the bundled setup without touching your changes.**

1. The entrypoint copies the bundled agents, skills, and settings into the config folder.
2. It adds only missing files. It never overwrites an existing file, so your changes stay.
3. It starts OpenChamber on port 3000.

> **Takeaway:** you can delete and rebuild the image at any time. Your work and your settings stay.

## Diagram 2: how I work with agents

**A lead session takes my goal. It plans, hands off the work, checks the proof, and asks me only what it cannot decide.**

These are my own working rules for the agents. The repository bundles some of them as agent instructions, and the agents can still break them.

[![Workflow diagram. A lead session gets a goal and approvals from me and returns a digest. The lead session hands off outcomes to child sessions, where an orchestrator uses six subagents, skills, the toolchain, and MCP services.](/images/openchamber-isolated-workflow.svg)](/images/openchamber-isolated-workflow.svg)

### The loop, step by step

**Seven steps. My part is the first three steps and the answer to the digest at the end.**

1. **Goal.** I open a lead session in OpenChamber, in the folder of one project group, and state the outcome. Most of my first prompts are vague.
2. **Deepen.** So I invoke the `/brow` skill on that prompt first. It returns a rewritten prompt with the same goal and scope. Then it stops. Work waits until I read the rewritten prompt and ask the lead session to start.
3. **Plan.** The lead session writes the brief (the goal and the rules) from the rewritten prompt. It inspects the code read-only and presents a plan. My agent rules require my approval before any change.
4. **Hand off.** Child sessions and subagents get outcomes and a check to run, not a list of steps.
5. **Build.** The agents load the skills that match the task and use the toolchain.
6. **Prove.** Each answer comes with proof. The lead session sends gaps back.
7. **Verify and report.** The formatter, the linter, and the tests run when the project has them. The lead session updates the digest.

### What `/brow` does

**`/brow` adds depth to a prompt without making the task bigger.** It ships with the image, in the `agent-workflow` skill group. Nothing runs it for me. It runs when I invoke it.

1. **Four short assessments.** For a prompt, it states:
   - what a top professional would do that the prompt does not ask for;
   - the least-processed source material to start from, instead of summaries;
   - the specific methods and tools, and what each one adds;
   - the evidence, test, or observable result that shows the work is correct, independent of the user's opinion or the agent's.
2. **A rewritten prompt.** It keeps the goal, deliverable, constraints, and scope. It adds depth through better sources, methods, and checks, not through more tasks.
3. **A stop.** It does not run the rewritten prompt. The work starts only after a separate request.

### Who does what

**Each part has one job.**

- **Lead session:** covers one project group, office or personal. It works across many repos and folders in that group's folder. It keeps a brief (the goal and the rules) and a digest, the status report. The digest has four parts: "needs you", "now", "news", and "suggestions".
- **Child sessions:** one outcome each, on a model that fits the work.
- **6 subagents:** explorer, librarian, oracle, designer, fixer, and reviewer. Only 1 subagent of each type runs at a time. The reviewer cannot edit files.
- **74 skills in 8 groups:** the orchestrator can load all 74. Each specialist gets a shorter list. The largest groups are android (26), ui-design (16), and kotlin-footguns (10).
- **Toolchain:** Android SDK and the `android` CLI, Maestro, Chromium, Playwright, gitleaks, actionlint, `gh`, sops, cosign, `uv`, `rtk`, and `fff`.
- **MCP services** (Model Context Protocol, a standard way to connect an agent to a tool or service): `fff`, Atlassian, and Figma. The librarian also uses context7 and gh_grep.

### Which model does which job

**The default preset uses Claude Opus for the orchestrator, the oracle, and the designer.**

| Agent | Model | Effort |
| --- | --- | --- |
| orchestrator | Claude Opus | high |
| oracle | Claude Opus | xhigh |
| designer | Claude Opus | low |
| librarian | Claude Sonnet | medium |
| explorer | DeepSeek v4.1 Flash (OpenCode Go) | low |
| fixer | DeepSeek v4.1 Flash (OpenCode Go) | high |

### Four working rules

**These rules keep the human part of the work small.**

1. **I decide, agents do.** Plans need my approval, and I answer at most 3 open questions at a time. The agents decide the rest.
2. **Proof, not claims.** My rule: a result without what ran and what it showed is unfinished work.
3. **Right tool, right size.** Small changes stay in the lead session. Bigger ones go to a subagent or a child session.
4. **Safe stops.** After the same failure happens 3 times, work stops with a short report. The report's first line is the exact reply to send.

> **Takeaway:** my job is three things: set the goal (I invoke `/brow` first), approve the plan, and answer the digest.

## Try it yourself

**You need Docker Engine, Docker Compose, and a Linux `amd64` host.** This is an outline. The [README](https://github.com/syamsudotdev/openchamber-isolated) has the full procedure.

1. Clone the repository and open its folder.
2. Create the folders: `mkdir -p cache config data workspace`.
3. Copy the settings file: `cp .env.example .env`.
4. Set a strong `OPENCHAMBER_UI_PASSWORD` in `.env`.
5. Build the image: `docker compose build`.
6. Find the host user ID of the container user. The README section "UID/GID Mapping Setup" shows the command and the calculation.
7. Give the folders to that user: `sudo chown -R <uid>:<gid> cache config data workspace`.
8. Create the iOS signing folders and the password file. The container does not start without the file, even if you do not sign iOS apps. The README section "iOS Signing and Device Access" has the commands.
9. Start the container: `docker compose up`.
10. Open `http://localhost:3000` on the home PC. From a laptop or smartphone on the VPN, open `http://<home-PC VPN IP>:3000`. Enter the password.

## Side notes

- **Model names move.** The Claude model IDs are Claude Code aliases. They move to a newer model when Claude Code updates.
- **Builds change over time.** The image pins OpenCode and OpenChamber to exact versions. Most other tools install their latest release on each build.
- **GPU access is optional.** It is off by default.
- **Cloudflare tunnel.** The repository has `openchamber.service.example`, a systemd user service that starts the container and a Cloudflare tunnel. I use a VPN instead of a tunnel.
- **Docker Sandboxes.** The repository also has a Docker Sandboxes (microVM) setup. No step of it has run on a real `sbx` host yet.
- **Versions in this post:** OpenChamber 2.8.2 and OpenCode 2.4.3.
