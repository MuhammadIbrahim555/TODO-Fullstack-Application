---
id: 001
title: Create Next.js Skill
stage: general
date: 2026-01-14
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: main
user: user
command: create a skill folder in .claude and inside the folder create the nextjs folder and inside the nextjs folder create skill.md and write a prommpt of nextjs
labels: ["setup", "nextjs", "skills"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .claude/nextjs/skill.md
tests:
  - No tests created
---

## Prompt

create a skill folder in .claude and inside the folder create the nextjs folder and inside the nextjs folder create skill.md and write a prommpt of nextjs

## Response snapshot

Created the Next.js skill structure at `.claude/nextjs/skill.md` with a comprehensive skill prompt covering:
- Core Next.js knowledge (App Router, Server/Client Components, data fetching, styling, routing, performance)
- Development principles (App Router first, Server Components preference, type safety)
- Common tasks (creating pages/components, data fetching, styling, API development, state management)
- Best practices (file structure, type safety, accessibility, error handling, performance)
- When to ask questions
- References to official documentation

## Outcome

- ✅ Impact: Created reusable skill definition for Next.js development tasks
- 🧪 Tests: No tests required for skill definition
- 📁 Files: Created .claude/nextjs/skill.md with comprehensive Next.js skill prompt
- 🔁 Next prompts: Can now invoke Next.js skill for related tasks
- 🧠 Reflection: Skill definition provides clear guidance for Next.js development work

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Consider adding TypeScript-specific patterns or Next.js 15+ features as they evolve
