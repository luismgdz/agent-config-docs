# Commands

Acciones reutilizables invocables desde Claude Code con `/nombre`.

| Command | Descripción | Context |
|---|---|---|
| `/newtask` | Inicia tarea nueva: propone rama, crea rama, genera spec inicial | fork |
| `/spec` | Crea o completa el spec de la tarea actual con ACs verificables | fork |
| `/build` | Lanza build del proyecto usando la skill de build del stack | inherit |
| `/test` | Ejecuta tests del proyecto usando la skill de test del stack | inherit |
| `/bsWt` | Bootstrap de un worktree nuevo (hooks, symlinks, CLAUDE.local.md) | inherit |
| `/pr-open` | Abre PR con template del equipo, incluye ticket si existe | fork |
| `/pr-review` | Revisa el diff actual con clasificación P0/P1/P2 | fork |
| `/update` | Actualiza el framework a la última versión | inherit |
| `/ingest-docs` | Importa un documento externo (PRD, spec) como contexto estructurado | fork |
| `/distill` | Consolida auto-memory al sistema de conocimiento del proyecto | fork |

## Context: fork vs inherit

**fork** — el command corre en un subagente aislado sin contexto de la sesión actual. Útil para revisiones objetivas (reviewer, spec) donde el historial contaminaría el resultado.

**inherit** — el command corre con el contexto de la sesión. Útil para acciones operativas (build, test) que necesitan saber en qué estado está el trabajo.
