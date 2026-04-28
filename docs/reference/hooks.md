# Hooks

Seguridad en dos capas independientes: git hooks y Claude Code hooks.

## Git hooks

Se ejecutan en eventos de git, independientemente del agente.

| Hook | Cuándo | Qué hace |
|---|---|---|
| `pre-commit` | Antes de cada commit | Bloquea ficheros de IA en staging, detecta firmas de IA en código |
| `commit-msg` | Al escribir el mensaje | Verifica formato convencional, idioma inglés, sin firmas de IA |
| `pre-push` | Antes de cada push | Bloquea force push a main, verifica que no hay secretos |

## Claude Code hooks (PostToolUse / PreToolUse)

Se ejecutan en cada tool call dentro de la sesión del agente.

| Hook | Evento | Qué hace |
|---|---|---|
| `check-bash-safety` | PreToolUse (Bash) | Bloquea `--no-verify`, force push a main, `git add` de ficheros de IA |
| `check-secret-access` | PreToolUse (Read) | Controla lectura de ficheros sensibles (`.env`, keystores) |
| `check-types` | PostToolUse (Edit/Write) | Ejecuta type-checker tras cada edición — el agente corrige en sesión |
| `check-no-ai-traces` | PostToolUse (Edit/Write) | Detecta firmas de IA en ficheros editados en tiempo real |

## Stealth mode

Los ficheros de configuración del agente (`CLAUDE.md`, `AGENTS.md`, `.claude/`, `opencode.json`) se excluyen via `.git/info/exclude` — nunca aparecen en `git status` del repo del cliente.
