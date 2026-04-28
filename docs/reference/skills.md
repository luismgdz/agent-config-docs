# Skills

Conocimiento operativo ejecutable encapsulado en Markdown. El agente las carga bajo demanda desde `skills/INDEX.md`.

## Skills del framework (base)

| Skill | Cuándo la usa el agente |
|---|---|
| `ingest-docs` | Al importar un PRD, spec externo o documento de referencia |
| `pr-open` | Al abrir una PR con el template del equipo |
| `pr-review` | Al revisar un diff con clasificación P0/P1/P2 |
| `code-refactoring-tech-debt` | Al identificar y priorizar deuda técnica |
| `jira-cookie-auth` | Al autenticarse en Jira via SSO (sin API key estándar) |

## Skills de proyecto (en `_project-profile/skills/`)

Cada proyecto añade las skills específicas de su stack:

```
_project-profile/skills/
  build-flutter/SKILL.md     # cómo compilar con los flavors correctos
  test-flutter/SKILL.md      # cómo lanzar tests con la configuración del proyecto
  build-erlang/SKILL.md
  test-erlang/SKILL.md
```

## Progressive disclosure

El agente lee `skills/INDEX.md` al inicio de la sesión. Solo carga el contenido completo de una skill cuando la tarea lo requiere. El contexto crece bajo demanda, no todo al inicio.

## Portabilidad entre modelos

Las skills viven en Markdown. Claude, Codex y OpenCode las leen igual. Si cambias de modelo, las skills funcionan sin reescribirse.
