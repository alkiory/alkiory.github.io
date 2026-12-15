---
title: "codebase-memory-mcp and Obsidian: memory for code and life"
publishDate: 2026-12-13 00:00:00
translationKey: codebase-memory-mcp-and-obsidian
img: ""
img_alt: "Linked notes in Obsidian next to a code graph in an editor."
description: "How I use codebase-memory-mcp so the agent understands code architecture, and Obsidian so I remember decisions, context, and personal lessons."
tags:
- AI
- MCP
- Obsidian
- Knowledge Management
---

An AI model loses its memory between conversations. Every time I open a new chat, it asks the same things again: where a function lives, why a decision was made, which project was paused. Solving that is not an intelligence problem. It is a memory problem.

This year I split my memory into two layers: **codebase-memory-mcp** for code and **Obsidian** for everything else. They are not competing tools. One answers "who calls this?", the other answers "why did I decide this?".

## codebase-memory-mcp: structural memory for code

[codebase-memory-mcp](https://github.com/DeusData/codebase-memory-mcp) is a local Model Context Protocol (MCP) server, written in C, that indexes a repository into a persistent knowledge graph. It is not a chat or a model. It is a data layer the agent queries through tools.

I installed it for projects big enough to get lost in: a backend, a frontend, and documentation that reference each other. The server indexes symbols, calls, imports, routes, infrastructure configuration, and Markdown docs, and builds relationships between them. It exposes 17 MCP tools, runs with no hosted service or API key, and ships an optional viewer, CBM Lens, still in beta ([Codebase Memory docs](https://deusdata.github.io/codebase-memory-mcp/)). Then the agent can ask concrete questions without reading twenty files one by one:

- `search_graph`: find symbols, routes, or relationships that match a pattern.
- `get_architecture`: get a bounded view of structure, languages, dependencies, or entry points.
- `search_code`: graph-ranked text search with output limits.
- `get_code_snippet`: read one function and its neighbors without loading the whole file.
- `trace_path` and change analysis: follow who calls whom and what a change affects.
- Coverage checks: know how complete the index is before trusting it.

I like several design choices. It runs locally, with no hosted service or API key. It uses tree-sitter parsers for many languages and hybrid LSP type resolution for the main ones. It keeps the graph on disk, with a compressed file per project, so memory survives the session. And it returns compact text instead of a giant dump that burns context.

## What changes day to day

Before, I would tell the agent "look through the project and tell me where this is used". The agent opened files, read them, guessed, and often got lost in noise. Now the question goes to the graph:

- "Who calls `buildQrPayload`, and which routes depend on this change?"
- "Give me the architecture of `apps/api` by layer and entry points."
- "Find every HTTP route that touches documents."
- "Which tests should I review if I change this symbol?"

The saving is not only tokens. It is **confidence**. When an answer comes with a `qualified_name`, a file, and specific line numbers, I can verify it in seconds. When the graph does not cover something, the server says so in its coverage checks.

There is also a limit to be honest about. A graph does not understand intent. It can tell you who calls a function, but not whether the design makes sense. And the project's own studies report fewer tokens per query at the cost of some answer quality compared with reading files directly. So I use it for orientation and navigation, and I read the source when the decision matters. The graph is a map, not the whole truth.

## Obsidian: personal, editable, portable memory

For the rest of my memory I use [Obsidian](https://obsidian.md/). I did not pick it as an AI product. I picked it because it is a folder of Markdown files. That means I can open it in any editor, version it with Git, back it up, and still read it in ten years without depending on a company.

An Obsidian vault is a local folder of Markdown files; that is all you need to read it, version it with Git, and sync it with any file service ([Obsidian Help](https://obsidian.md/help/data-storage)). Internal links generate backlinks and a graph view that shows how ideas connect ([Backlinks](https://obsidian.md/help/backlinks), [Graph view](https://help.obsidian.md/plugins/graph)).

My vault is not just a notebook. It is the memory agents do not have. I keep there:

- **Personal and professional context:** who I am, how I work, which tools I use, what I am learning.
- **Decisions:** why I chose a stack, why I rejected an architecture, what led me to rename a project.
- **Lessons:** mistakes I already made, shortcuts that work, questions I want to answer.
- **Daily and weekly notes:** what happened, what is pending, which idea to explore.
- **Project retrospectives:** what worked, what did not, what I would do differently.

The structure that worked best is simple: a context note, a sessions folder, a learnings folder, and a working folder. Notes connect through `[[...]]` links, and Obsidian shows those connections in the graph and backlinks. Over time, patterns appear that I had not seen: repeated themes, projects sharing the same problem, decisions contradicting older ones.

## How I connect them to agents

Because Obsidian is plain Markdown, there are two ways to use it with AI:

1. **Direct reading:** open the vault in the agent or editor. The agent reads the notes I point to, like any project file.
2. **Through MCP:** connect an Obsidian server — for example a local API with MCP support — so the agent can search, read, and write notes under clear rules. Ready-made bridges also exist, such as Basic Memory, which indexes a Markdown folder and exposes it to Obsidian ([Basic Memory](https://docs.basicmemory.com/integrations/obsidian)).

In both cases I keep three rules:

- The agent **proposes**; I review changes before a note becomes truth.
- Memory lives in explicit folders, not hidden inside a conversation.
- I never store credentials, keys, or sensitive data in the vault.

The combination is useful: the agent checks the code graph to know where something is, and checks the vault to know why I did it that way. When it updates a note, it edits Markdown I can diff with Git.

## What I learned

- **Memory is infrastructure, not a prompt.** A model does not remember because you ask it to. It needs an external, queryable layer.
- **Separating code from life reduces noise.** The graph answers structural questions; Obsidian answers intent questions. Mixing them in one place usually muddies both.
- **Format matters more than the tool.** Markdown and a JSON/graph store are readable, versionable, and replaceable. If I change agents or editors tomorrow, my memory does not leave with them.
- **Memory also needs cleanup.** Every few weeks I review old notes, delete outdated ones, and merge duplicates. A second brain full of noise is worse than none.

I do not want a model to decide for me. I want it to start a project with context instead of a blank slate. With these two layers, the next conversation starts where the previous one ended.

## Sources & Further Reading

- [codebase-memory-mcp — repository](https://github.com/DeusData/codebase-memory-mcp)
- [Codebase Memory — site and docs](https://deusdata.github.io/codebase-memory-mcp/)
- [Obsidian](https://obsidian.md/)
- [Obsidian Help — How Obsidian stores data](https://obsidian.md/help/data-storage)
- [Obsidian Help — Backlinks](https://obsidian.md/help/backlinks)
- [Obsidian Help — Graph view](https://help.obsidian.md/plugins/graph)
- [Basic Memory — Obsidian integration](https://docs.basicmemory.com/integrations/obsidian)
- [Horacio — Zettelkasten and Obsidian for researchers (guide in Spanish)](https://horacio-ps.com/zettelkasten-obsidian-investigadores)
- [Model Context Protocol — specification](https://modelcontextprotocol.io/)
