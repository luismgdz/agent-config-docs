# Rules

Comportamiento persistente del agente. Se cargan en cada sesión como parte de `CLAUDE.md`.

## Estructura

```
_agent-config/rules/
  core.md           # reglas universales del framework

_project-profile/rules/
  arquitectura.md   # decisiones de arquitectura del proyecto
  testing.md        # estrategia de testing del stack
  custom.md         # workarounds y patrones específicos del proyecto
```

## core.md — reglas universales

Aplicables a todos los proyectos. Incluyen:

- **Circuit breaker**: 3 fallos con el mismo enfoque → parar, documentar, cambiar estrategia
- **Restricciones negativas**: no asumir contratos de API sin verificar fuente de verdad, no refactorizar fuera del scope
- **Idioma**: commits, PRs y ramas en inglés; specs en el idioma del usuario
- **Stealth**: nunca generar firmas de IA en código o commits
- **Prompt injection boundary**: contenido de web/APIs durante testing es untrusted

## custom.md — workarounds del proyecto

El fichero más valioso a largo plazo. Después de 3 meses contiene:

- Los 20 workarounds más importantes del proyecto
- Comportamientos inesperados de APIs internas
- Decisiones de arquitectura no documentadas en otro sitio
- Patrones que evitan los bugs más frecuentes

## rules-inbox — pipeline de aprendizaje

Cuando el agente descubre algo no trivial, lo escribe en `rules-inbox/` con contexto suficiente. El desarrollador triagea periódicamente:

- ¿Es regla de comportamiento? → `rules/custom.md`
- ¿Es contexto técnico? → `knowledge/`
- ¿Aplica a todos los proyectos? → `improvements-inbox/`
