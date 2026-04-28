# Arquitectura del workspace

Entender la topología de directorios es clave para que el framework funcione correctamente.

## Estructura recomendada

```
$PROJECTS_ROOT/              # ej. ~/Git
  _agent-config/             # framework (este repo, compartido entre proyectos)
  _tools/                    # herramientas y credenciales de terceros (nunca en git)

  mi-proyecto/               # workspace del proyecto
    _project-profile/        # config del proyecto (repo separado)
    _env-files/              # secrets (.env, keystores)
    mi-repo/                 # repo del proyecto
    wts/                     # worktrees
      wt-feature-a/
      wt-fix-123/
```

## Principios clave

**`_agent-config` vive una sola vez.** Se clona en `$PROJECTS_ROOT/` y se comparte entre todos los proyectos. No hay una copia por proyecto.

**`_project-profile` es el config del proyecto.** Contiene las rules específicas del stack, las skills de build/test, y la arquitectura. Todo el equipo comparte el mismo `_project-profile`.

**Worktrees en vez de ramas locales.** Cada tarea activa tiene su propio worktree con filesystem independiente. Se pueden tener varios agentes trabajando en paralelo sin interferirse.

## Niveles de conocimiento

```
user-knowledge/     → preferencias del desarrollador (global, no compartido)
_project-profile/   → conocimiento del proyecto (compartido por el equipo)
task context        → efímero, vive solo en la sesión actual
```

## Siguiente paso

→ [Workflow diario](/guide/workflow)
