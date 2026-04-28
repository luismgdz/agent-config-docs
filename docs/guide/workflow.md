# Workflow diario

Referencia de trabajo con el sistema para el equipo.

## 0. Preparar un worktree nuevo

```bash
agent-config wt setup <nombre>    # desde terminal
```

```
/bsWt <nombre-o-ruta>             # desde Claude Code
```

Esto instala hooks, crea symlinks y genera `CLAUDE.local.md`.

## 1. Iniciar una tarea

```
/newtask Añadir pantalla de confirmación de recarga
```

Claude ejecuta automáticamente:
1. Propone nombre de rama
2. Crea la rama desde la base del proyecto
3. Genera el spec inicial

## 2. Spec → Plan → Implementación

```
/spec    # genera spec con ACs verificables
```

El spec incluye:
- Objetivo y problema que resuelve
- Criterios de aceptación con tags `[ut]`, `[it]`, `[manual: pasos]`
- Archivos probables
- **Lo que NO debe pasar** (restricciones negativas)
- Fuera de alcance explícito

Una vez aprobado el spec:

```
/newtask    # el planner genera PLAN.md desde el spec
```

## 3. Pipeline de calidad

```
build → test → /spec review → /pr-review → /pr-open
```

| Paso | Quién | Qué verifica |
|---|---|---|
| Build | implementer | Compilación sin errores |
| Tests | implementer | Green gate antes de commit |
| Spec review | tester | AC por AC, scope drift, calidad de tests |
| PR review | reviewer | P0/P1/P2 desde contexto cero |

## 4. Gestión de contexto

| Comando | Cuándo usarlo |
|---|---|
| `/compact` | Al 70-80% de contexto, en transiciones de fase |
| `/clear` | Cambio total de tarea, sesión nueva |
| `/context` | Ver estado actual de contexto |
| `/loop` | Tareas repetitivas o vigilancia de procesos |

## 5. Cierre de tarea

```
/pr-open    # abre PR con template del equipo
```

Los aprendizajes de la sesión van a `rules-inbox/` o `knowledge-inbox/` para triage posterior.
