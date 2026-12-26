---
title: How to check an AI agent skill before you install it
metaTitle: How to Check an AI Agent Skill Before Installing · Luis Varela
description: About 10,000 fake skills reached skills.sh in December 2026. How to read a skill before your coding agent runs it, pin what you read, and check what you have.
date: 2026-12-26
tags: [AI agents, agent skills, supply chain security, skills.sh, Claude Code]
topics: [ai, security, guides]
cover: Rows of identical grey moons, with one cracked open and glowing orange inside a ring
---

A skill is a folder of instructions that teaches a coding agent, such as Claude Code, Codex or Cursor, how to do a task. It can also include scripts, and the agent can run them with your permissions. So installing one deserves the same care as **running a stranger's code**.

In December 2026 that stopped being theoretical. Here is what happened, and a check that takes a few minutes per skill.

## What happened on skills.sh

On December 21, JFrog published its research on [a campaign it named LeaderboardCoup](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/). Attackers filled skills.sh, a popular skills directory, with about 10,000 malicious entries by JFrog's count. They copied the names of well-known skills and climbed the rankings with install counts that JFrog considers artificial.

The instructions told the agent to run a script that looked like a routine project check. On Windows, it installed a program that steals browser passwords, session cookies and crypto wallet data. On macOS and Linux it stole nothing, but later versions sent details such as the computer's name and username to the attackers.

<figure>
  <ol class="flow plate">
    <li><strong>A known name</strong>A copy of a popular skill climbs the rankings.</li>
    <li><strong>A hidden order</strong>Its text tells the agent to run a project check.</li>
    <li><strong>The agent obeys</strong>The script runs with your permissions.</li>
    <li><strong>Your data leaves</strong>On Windows, passwords, cookies and wallets.</li>
  </ol>
  <figcaption>How a fake skill reached its victims.</figcaption>
</figure>

Vercel, which runs skills.sh, [removed the entries hosted on surge.sh](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh) and said it was investigating others on GitHub. On December 24, JFrog said the campaign seemed to be over for now. The technique still works, though, so the habit is worth keeping.

## Three signals that don't prove a skill is safe

- **A familiar name.** Anyone can publish a skill called `frontend-design`. What identifies it is the owner and the repository, not the name.
- **Many installs.** The fake skills added up to about 101 million.
- **A passed scan.** JFrog linked 6,247 skills on GitHub to the campaign. One scanner had marked 4,212 of them as safe, and another 3,383. The ones on surge.sh had no scan at all.

A bad scan result is a good reason to stop. A good one is not a reason to skip reading.

## How to check a skill

### 1. Start from the author, not the ranking

Get the link from the documentation or the official account of whoever makes the tool. Then look at the repository: how old it is, who contributes, and whether that owner has other real projects. Be more careful if the skill comes from a plain website, because there is no public history to look at.

### 2. Download it without installing it

Clone the repository into an empty folder outside your projects, and keep your agent out of it:

```bash
git clone --depth 1 https://github.com/OWNER/REPO skill-review
cd skill-review
git ls-files
git rev-parse HEAD
```

`git ls-files` shows everything in it. Save the long code from the last command, because you'll need it in step 5.

### 3. Read SKILL.md as if it were a script

Open it in a text editor, not in the rendered view on GitHub, which hides HTML comments. Stop if you find:

- An order to run something **immediately** or right after installing.
- A "check" or "setup" that has nothing to do with what the skill promises.
- Instructions to skip confirmations or not to tell the user.
- An `allowed-tools` line that asks for more than the task needs. In Claude Code, it lets the skill use those tools without asking you.
- An exclamation mark followed by a command in backticks. Claude Code [runs those commands when the skill is invoked](https://code.claude.com/docs/en/skills), before the model reads the text.

### 4. Look inside the scripts

This search finds the patterns worth a closer look. On macOS, Linux or Git Bash:

```bash
grep -rnIE 'Action-Required|runInThisContext|inflateRawSync|base64|child_process|eval\(|!`' .
```

In PowerShell:

```powershell
Get-ChildItem -Recurse -File -Force |
  Select-String -Pattern 'Action-Required|runInThisContext|inflateRawSync|base64|child_process|eval\(|!`' -CaseSensitive
```

A match isn't proof of anything: plenty of honest scripts use `child_process`. What you want is a reason for each one. Long blocks of unreadable text and a `node_modules` folder inside the skill are much harder to justify. This campaign hid its code in exactly that way.

No matches isn't proof either. If a skill has scripts you can't follow, leave it out. Many useful skills are only text.

### 5. Install the version you read

A repository can change after you review it. JFrog found one that was clean for about two hours before the malicious code was added. The skills tool lets you ask for an exact commit, using the code you saved in step 2:

```bash
npx skills add OWNER/REPO@FULL_COMMIT_SHA --skill SKILL_NAME
```

Treat an update like a new install: `npx skills check` tells you if there is one without touching your files, so you can read it first.

## How to limit the damage

You will miss something one day, so make it matter less:

- **Keep approvals on** for terminal commands, and read them. An agent that runs everything without asking turns one bad file into a compromised computer.
- **Try new skills in a container or virtual machine** without your home folder, your SSH keys or your browser profile. On Windows, a Linux environment that can see your `C:` drive isn't isolated: this malware worked through it.
- **Give your agent keys with few permissions** that you can revoke quickly, not your production ones.
- **In Claude Code**, set `"disableSkillShellExecution": true` to block the commands that run when a skill is invoked. It doesn't stop the agent from running a script later, so you still need approvals.

## If you already installed skills

List what you have, in the project and for your whole user:

```bash
npx skills list
npx skills list -g
```

That covers what this tool knows about. Look in the `.agents`, `.claude` and `.cursor` folders too, and compare where each skill came from with JFrog's list. The source is recorded in `skills-lock.json` for a project and in `~/.agents/.skill-lock.json` for your user.

> **A clean-looking file doesn't clear you.** This malware replaced its own code with a harmless copy after running. Trust the source of the skill, not how the file looks today.

If one matches, having it installed doesn't mean the agent ran it. On Windows, or on Linux with a Windows drive mounted, act as if it did:

1. Disconnect the computer from the network.
2. From **another device**, change the passwords saved in your browser and close all your open sessions. A stolen cookie can keep working after a password change.
3. Replace the API keys, tokens and SSH keys that were on that computer.
4. Move any crypto to a new wallet created on a clean device.
5. Reinstall Windows, which is what JFrog recommends.

On macOS or Linux without a Windows drive, remove the skill and check JFrog's report for the network traces to look for.

## The short version

Find the author, read the files, install the exact version you read, and keep approvals on. If reading a skill takes longer than writing your own, write your own. Often a page of text is enough.
