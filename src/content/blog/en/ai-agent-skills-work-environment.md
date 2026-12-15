---
title: "AI agent skills that improve my work environment"
publishDate: 2026-12-09 00:00:00
translationKey: ai-agent-skills-work-environment
img: ""
img_alt: "A skills folder with SKILL.md files and references organized by topic."
description: "How I turned my working rules into skills for AI agents: the alky-* and user-story-writing skills I built, how a SKILL.md works, and what changed."
tags:
- AI
- Agent Skills
- Developer Experience
- Documentation
---

An AI agent does not know how I work until I explain it. And if I explain it in every conversation, I lose time, forget details, and get different answers each time. **Skills** solve that problem: they turn my rules, context, and checklists into reusable instructions that the agent loads when the task matches.

This year I built several skills for my work environment. They are not loose prompts or decorative templates: they are folders with a `SKILL.md`, references, and sometimes scripts. The agent discovers them through their description and uses them when relevant. This article covers how they are structured, which are the latest ones I created, and what changed in practice.

## What a skill is and why it matters

A skill is a directory with a `SKILL.md` file that holds YAML metadata (`name` and `description`) plus a Markdown body with instructions, steps, limits, and optional resources ([Agent Skills spec](https://agentskills.io/specification)). The description is the key part: it says **what the skill does** and **when it should activate**. The agent reads metadata first and only loads the full content when needed; that is progressive disclosure.

The idea is close to an onboarding guide for a new hire: instead of explaining all the context every time, you write down how a job is done well and where the details live ([Anthropic Engineering](https://anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)). The benefits are concrete:

- **Consistency:** the same task is reviewed with the same criteria.
- **Reuse:** the skill works across projects and different agents.
- **Control:** rules live in versioned files, not hidden inside a chat.
- **Context savings:** only what is needed gets loaded, while long details stay in references.

## The latest skills I built

The most recent set is the `alky-*` group, created for my own architecture, data, documentation, design, and security workflows:

- **`alky-arch-topology-stack`** — topology and stack decisions: domain boundaries, monorepo vs. microservices, architecture review, Docker, and proxies. It activates on new projects, structural refactors, and architecture reviews.
- **`alky-client-perf-offline`** — performance and offline experience: Critical Rendering Path, Core Web Vitals, layered design systems, and choosing between native apps and offline-first runtimes (Kotlin/Room vs. React/Capacitor).
- **`alky-creative-web-brief`** — translates a creative brief dictated in Spanish ("landing, more wow, less cluttered, dark, premium") into a concrete web architecture and design brief; it delegates visual polish to the `impeccable` skill.
- **`alky-data-cdc-analytics`** — separates transactional workloads from analytical ones with CDC, event streaming, columnar storage, and latency budgets; covers dashboards, alerts, and exports.
- **`alky-data-oltp-integrity`** — transactional integrity, API idempotency, concurrency control, ledgers, and state machines; used when designing or reviewing endpoints that move balances, inventory, or quotas.
- **`alky-dev-docs`** — technical and product documentation: README, guides, ADRs, AGENTS.md, release notes, changelog, and SemVer versioning with automatic bumps. It also triggers on Spanish requests such as "documentación", "subir versión", or "auditoría de docs".
- **`alky-security-boundary-guard`** — security by design: scope reduction, client-side tokenization, network isolation, boundary validation, CSP, PII handling, Passkeys, and security review.

I also built **`user-story-writing`**, a Spanish-language skill that guides writing user stories and acceptance criteria with INVEST, Gherkin, and the Como/quiero/para format. I use it when a requirement is still an idea and needs to become something verifiable.

Around that set, I use process skills that keep the whole thing from rotting:

- **`skill-creator`** to create a new skill with valid frontmatter and a clear structure.
- **`skill-improver`** to audit existing skills and fix vague triggers or outdated instructions.
- **`cognitive-doc-design`** for documents that reduce cognitive load: guides, RFCs, onboarding, and architecture.
- **`judgment-day`** for dual or adversarial reviews with bounded rounds.
- **`impeccable`** for visual polish and interface audits.
- **`find-skills`** to check whether an installable skill already exists before writing one from scratch.

Not all of them are "mine": some are process skills, others are system skills. The seven `alky-*` skills and `user-story-writing` are the ones I built for my way of working, and the ones I use most when designing, documenting, or reviewing a project.

## How a skill that works is built

Over time I learned that a useful skill is not an essay. It is an operating guide:

1. **One repeatable job per skill.** If a skill covers three different things, the agent does not know when to use it.
2. **Lowercase, hyphenated name.** It should match the folder and describe the activity.
3. **Description with real triggers.** "Review security" is vague; "activate when designing authentication, handling PII, exposing an API, or defining a CSP" tells the agent exactly when to load it.
4. **Principles first, checklist after.** The body explains the criteria and ends with verifiable steps.
5. **References outside the main file.** Long catalogues go in `references/` and load only when needed.
6. **Test with a real task.** If the skill does not change the quality of a review or a document, it is unnecessary.
7. **Maintenance.** Project rules change; so does the skill. Every so often I review it with `skill-improver`.

There is also a local registry that scans my skill directories and generates a table with name, trigger, scope, and path. That lets different agents find the same skill without duplicating instructions or depending on a single client.

## What changed day to day

Before, I repeated the same explanations: how I want reviews, which stack to use, in which language to write a document, what to do before touching a database. Now I write the task and the right skill activates on its own. The changes I noticed most:

- Less back-and-forth to explain context.
- Architecture and security reviews with the same criteria every time.
- Documentation with a stable structure and versioned changelogs without remembering the format.
- Creative briefs in Spanish that end up as clear technical decisions.
- The agent tells "build a dashboard" apart from "design a CDC pipeline" instead of mixing everything.

## What a skill does not solve

Being honest about the limits:

- **It does not replace judgment.** A skill can miss an edge case; human judgment is still the final filter.
- **It is not context magic.** An agent with too many active skills can get confused, so precise descriptions and few skills per task matter.
- **It can become stale.** If you update the stack and do not update the skill, the agent applies old rules with total confidence.
- **It holds no secrets.** I never put credentials, tokens, or sensitive data in a skill or its references.
- **Its changes need review.** Like code, a skill is reviewed, versioned, and tested.

## Why I would keep doing it

Skills are the most practical way I have found to turn experience into tools. They do not force me to remember every rule; the rule stays written, versioned, and available to any agent that needs it. The more projects I accumulate, the more valuable a small, sharp set of skills becomes to keep quality high without slowing the work down.

## Sources & Further Reading

- [Anthropic Engineering — Equipping agents for the real world with Agent Skills](https://anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)
- [Claude Docs — Agent Skills overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills)
- [Claude Docs — Skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)
- [Agent Skills specification — agentskills.io](https://agentskills.io/specification)
- [Microsoft Learn — Agent Skills](https://learn.microsoft.com/en-us/agent-framework/agents/skills)
- [Diátaxis — Documentation framework](https://diataxis.fr/)
- [Model Context Protocol](https://modelcontextprotocol.io/)
