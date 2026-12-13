# finance-hubs

## Language

Code is written in English: identifiers, file and folder names, comments, test titles, database schema, stored ids, env vars and commit messages. Anything a person reads stays in Portuguese: UI text (including validation errors that reach the screen), `GLOSSARY.md`, ADRs, README, issues and PRs. The glossary is in Portuguese; each term's `_Code_:` line gives the one English name to use for it. See `docs/adr/0006-codigo-em-ingles-documentacao-em-portugues.md`.

## Agent skills

### Issue tracker

As issues e especificações ficam no GitHub Issues de `LucianoAMagalhaes/finance-hubs`.
Use o `gh` conforme `docs/agents/issue-tracker.md`.

### Domain docs

Consulte `GLOSSARY-MAP.md` para localizar os glossários de Orçamento Doméstico
e Carteira de investimentos. Os ADRs ficam em `docs/adr/`. Siga as orientações
de `docs/agents/domain.md`.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
