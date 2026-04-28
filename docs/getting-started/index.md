# ¿Qué es agent-config?

Un framework compartido entre proyectos que gestiona el comportamiento de los agentes de IA en tu equipo.

## El problema que resuelve

Sin sistema, cada sesión empieza de cero. El agente no recuerda las convenciones del proyecto, improvisa en vez de seguir patrones establecidos, y puede ejecutar operaciones destructivas sin restricciones.

Con agent-config:

- El agente conoce las reglas del proyecto desde el primer mensaje
- Las decisiones de arquitectura sobreviven entre sesiones
- Hay guardrails que impiden operaciones peligrosas
- El conocimiento del equipo se acumula en vez de perderse

## Qué incluye

| Componente | Qué hace |
|---|---|
| **Rules** | Comportamiento persistente del agente (core.md + custom.md por proyecto) |
| **Commands** | Acciones reutilizables: `/newtask`, `/spec`, `/build`, `/test`, `/pr-open` |
| **Skills** | Conocimiento operativo por stack: cómo compilar, testear, autenticarse |
| **Agents** | Subagentes especializados: planner, implementer, reviewer, tester, security-auditor |
| **Hooks** | Seguridad en dos capas: git hooks y Claude Code hooks |
| **Scripts** | Bootstrap de proyectos y worktrees, health-check, update |

## Modelo de soporte

| Agente | Soporte |
|---|---|
| **Claude Code** | Primera clase — todo el flujo está diseñado para Claude Code |
| **Codex / Windsurf** | Parcial — genera `AGENTS.md` pero el flujo de bootstrap no es simétrico |
| **Cursor** | En diseño — adaptadores previstos, sin soporte operativo aún |
| **OpenCode** | Básico — genera `opencode.json` con instrucciones |

## Siguiente paso

→ [Instalación rápida](/getting-started/quick-install)
