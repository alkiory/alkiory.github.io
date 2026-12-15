---
title: "AI builds fast; judgment is still human"
publishDate: 2026-12-10 00:00:00
translationKey: ai-builds-fast-judgment-stays-human
img: ""
img_alt: "A person in front of a screen with several AI agents working in parallel."
description: "AI already solves whole tasks faster than many humans. This is what happens to judgment, learning, and accountability when I hand it control."
tags:
- AI
- Future of Work
- Engineering Mindset
- Opinion
---

The same conversation happens everywhere. A model writes a function in seconds, builds a whole interface, fixes a test that took me an afternoon. Someone says it "builds better than a human now". Someone else answers: "it depends". Both are partly right.

The true part is that current models handle many concrete tasks at a level that surprises even people who work with software. The debatable part is that "building better" on a bounded task is the same as "doing the job better". It is not the same, and the difference matters when AI leaves the code editor and enters medicine, law, education, or management.

## What the evidence says, without decoration

It is not all impressive demos. Serious studies show a mixed picture.

In a field experiment with 4,867 developers at Microsoft, Accenture, and a Fortune 100 company, those with access to AI assistance completed **26% more tasks** than the control group, with larger gains for less experienced developers ([Management Science, 2026](https://pubsonline.informs.org/doi/10.1287/mnsc.2025.00535)). That is real productivity evidence.

But a randomized experiment by METR with 16 experienced open-source developers found something uncomfortable: with early-2025 AI tools they took **19% longer** on their own tasks, even though they believed they had been 20% faster ([METR, 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)). In 2026 METR updated its design and admitted the new data was a weak signal, with wide intervals and selection bias because many developers no longer wanted to work without AI ([METR, 2026](https://metr.org/blog/2026-02-24-uplift-update/)).

That detail matters more than any headline. The model improves fast, and the evidence moves with it. Anyone citing a single study to say "AI replaces all of us" or "AI is useless" is using old or cherry-picked data.

## Why the model wins on bounded tasks

Models are very good at work with a clear problem, a verifiable solution, and complete context:

- Implementing a component from a screenshot or a described design.
- Writing tests from a behavior.
- Translating code between languages.
- Summarizing documentation and extracting edge cases.
- Proposing several alternatives for a technical decision.
- Iterating when there is a clear success or failure signal.

In those tasks, the model has advantages a human does not: it does not get tired, it does not get distracted by email, and it can generate ten variants and test them in seconds. An experienced human is still better at choosing **which** problem is worth solving and **which** constraints matter. But in bounded execution, the gap has closed.

## Competence without comprehension

The sharpest warning in Spanish does not come from a 2026 headline; it comes from classic AI research. In a conversation with Esade, Ramón López de Mántaras, director of the Artificial Intelligence Research Institute of the Spanish National Research Council (CSIC), explains that people anthropomorphize machines too much: current AI emulates very specific aspects and tasks, but it does not have the generality of human intelligence ([Do Better Esade, 2020](https://dobetter.esade.edu/es/inteligencia-artificial-futuro)).

López de Mántaras cites an idea from Daniel Dennett that sums up the problem: **competence without comprehension**. A system can recognize patterns and solve a task without understanding why it works, without common sense, and without knowing what to ignore. He also warns that fear of a superintelligence replacing us distracts from real, present problems: privacy, mass surveillance, facial recognition, and lethal autonomous weapons.

That distinction applies today. A model can write a component that compiles without understanding the product. It can draft a contract without understanding the business. It can summarize a medical record without knowing the person. Technical competence is real; understanding of context is not included.

## When AI "controls everything"

The new wave is not only about generating text or code. It is about agents that drive the browser, run commands, open files, edit repositories, and coordinate other tools. That jump is useful: an agent can move from "suggesting a change" to "opening the project, fixing three files, and running the tests".

But "controlling everything" also multiplies the blast radius. If an agent has write permissions, network access, or deployment ability, a judgment error stops being an annoying suggestion and becomes an incident. That is why unglamorous things matter more and more: least privilege, change review, audit logs, spending limits, and isolated environments. The agent can execute; the organization still needs to know who authorized what.

## Why "building better" is not "doing the job better"

Outside IT, the gap is easier to see. Imagine a system that reads X-rays more accurately than a resident. That is a huge advance. But reading an image better is not caring for a patient better. You still need the person's context, medical history, a conversation about risks, a decision on what to do next, and accountability for that decision.

The same happens in law. A model drafts a reasonable contract in seconds and finds strange clauses in a case file that would take a human days. But legal advice includes understanding the business, the incentives of the parties, and the consequences of a clause in a real dispute. There, the human is not a bottleneck to optimize; they are part of the product.

Software is the same. An agent can write more code than me in an hour. But a system is not only code that compiles: it is a shared mental model and a set of decisions someone has to stand behind when things fail at three in the morning.

## Education: building knowledge, not collecting answers

Education makes the case especially clear. Jean Piaget's constructivist theory holds that knowledge is actively built through interaction between the person and the environment; it is not copied passively from a teacher ([Saldarriaga et al., 2016](https://dialnet.unirioja.es/descarga/articulo/5802932.pdf)). Learning happens when there is a disequilibrium, a question, an effort to fit new information into what the person already knew.

An AI that answers everything in one second can skip exactly that effort. That does not make it useless in the classroom: it can act as a tutor, give hints, generate practice, and free up teacher time. But if the student delegates the thinking, they do not build knowledge; they only get answers. That is why UNESCO and Spain's INTEF insist on human-centered use, AI literacy, and preserving student autonomy and cognitive effort ([UNESCO](https://www.unesco.org/es/articles/guia-para-el-uso-de-ia-generativa-en-educacion-e-investigacion), [INTEF, 2026](https://intef.es/wp-content/uploads/2026/09/ACTUALIZACION-GUIA-DE-LA-IA-DEF-1-SEPT-2026-Publicable-v5-2.pdf)).

## The risk of trusting too much

When a tool is fast and usually right, a cognitive problem appears: **automation bias**. I stop reviewing carefully because "the model did it". That already happens in code when changes are accepted without reading them, and it would be worse in medical or legal decisions.

There are also risks around security, intellectual property, privacy, and vendor lock-in. And there is a quieter risk: if I stop building the ability to evaluate, when the model fails I will have nobody to ask. The human work most worth protecting is not typing faster. It is judging, prioritizing, designing the system, and being accountable for its consequences.

That is also why regulation matters. The European Union's Artificial Intelligence Act (Regulation (EU) 2024/1689) sets obligations based on each system's risk and places responsibilities on providers and deployers ([EUR-Lex](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32024R1689)). It does not solve the technical problem, but it makes clear that "the model decided" is not an acceptable excuse.

## What I think actually changes

I do not think the useful question is "does AI replace humans?". I think it is:

1. **Which part of this work can be delegated with clear verification?** There AI already wins on speed.
2. **How do I train my judgment to notice when the model is wrong?** That becomes more valuable, not less.
3. **Which decisions still need a responsible person?** Those need context, ethics, and accountability.
4. **What do I do with the time that gets freed?** Doing more of the same is not automatically better.

My position is pragmatic: I use models every day, give them large tasks, and verify what they deliver. I learned they perform better when I give them context, success criteria, and permission to say "I don't know". And I learned the worst use is asking them to decide what I do not understand yet.

That AI builds better than a human on many tasks is, in my experience, true. That it should therefore replace the human in everything else, no. The most powerful technology serves best when someone with judgment takes responsibility for where it points.

## Sources & Further Reading

- [Do Better Esade — Artificial intelligence versus human intelligence (2020)](https://dobetter.esade.edu/es/inteligencia-artificial-futuro)
- [Saldarriaga et al. — Piaget's constructivist theory and its significance for contemporary pedagogy (Dialnet, 2016)](https://dialnet.unirioja.es/descarga/articulo/5802932.pdf)
- [UNESCO — Guidance for generative AI in education and research](https://www.unesco.org/es/articles/guia-para-el-uso-de-ia-generativa-en-educacion-e-investigacion)
- [INTEF — Guide on the use of artificial intelligence in education (2026)](https://intef.es/wp-content/uploads/2026/09/ACTUALIZACION-GUIA-DE-LA-IA-DEF-1-SEPT-2026-Publicable-v5-2.pdf)
- [Regulation (EU) 2024/1689 on Artificial Intelligence — EUR-Lex](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32024R1689)
- [METR — Evaluating early-2025 AI on experienced open-source developer productivity](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)
- [METR — Developer productivity experiment design update (2026)](https://metr.org/blog/2026-02-24-uplift-update/)
- [Management Science — The Effects of Generative AI on High-Skilled Work](https://pubsonline.informs.org/doi/10.1287/mnsc.2025.00535)
- [Reuters — AI slows down some experienced software developers, study finds](https://www.reuters.com/business/ai-slows-down-some-experienced-software-developers-study-finds-2025-07-10)
- [NIST — AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
