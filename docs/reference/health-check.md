# Health-check

Verificación completa del estado del sistema. Ejecutable como gate antes de empezar a trabajar.

```bash
agent-config doctor
```

## Qué verifica

| Sección | Checks |
|---|---|
| **Framework** | Versión instalada, compatibilidad con MIN_FRAMEWORK_VERSION del proyecto |
| **Project-profile** | Existe, tiene SYSTEM_PROMPT.md, rules/core.md, skills/INDEX.md |
| **Hooks** | Pre-commit, commit-msg, pre-push instalados y ejecutables |
| **Worktrees** | Cada WT activo tiene CLAUDE.local.md, hooks, symlinks correctos |
| **Multi-LLM** | CLAUDE.md existe, AGENTS.md es symlink, opencode.json válido si existe |
| **Knowledge** | INDEX completeness — skills/agents en INDEX vs en disco |
| **Env files** | Ficheros de entorno existen en `_env-files/` |

## Códigos de salida

- `0` — todo correcto
- `1` — hay warnings (no bloqueante)
- `2` — hay errores (bloqueante)

## Uso en CI

```yaml
- name: Verify agent config
  run: agent-config doctor
```

El health-check sale con código de error si hay problemas, por lo que puede usarse como gate en pipelines de CI.
