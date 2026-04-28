# Agentes

Subagentes especializados con contratos explícitos. Cada uno corre en contexto aislado (`context: fork`) para evitar sesgo de confirmación.

## planner

Convierte el spec en un plan ejecutable con grupos de commits (CGs).

- Lee spec + arquitectura + estado del proyecto
- Genera `PLAN.md` con subtareas ordenadas
- Detecta racionalizaciones del agente ("esto es simple, no necesita spec")
- Agrupa cambios en CGs revisables y revertibles por separado

## implementer

Ejecuta una subtarea del plan con scope estricto.

- No escribe código sin leer spec + plan primero
- Anti-rationalization traps para scope creep e inferencia
- Circuit breaker: 3 fallos con el mismo enfoque → parar y cambiar estrategia
- Verifica build + tests al completar cada CG

## tester

Verifica que el comportamiento descrito en el spec está implementado.

- Verifica AC por AC (no "los tests pasan", sino que el comportamiento es correcto)
- Detecta scope drift: compara ficheros tocados vs ficheros en el spec
- Evalúa calidad de tests (anti-circularidad: el test no debe replicar la implementación)
- Boundary values, casos negativos, idempotencia

## reviewer

Audita el diff con clasificación P0/P1/P2 desde contexto cero.

- Corre sin historial de la sesión de implementación (context: fork)
- P0: bloqueante — no se mergea sin resolver
- P1: importante — requiere decisión explícita
- P2: mejora — se puede deferir
- Pase adversarial: boundary values, concurrencia, caso negativo

## security-auditor

Solo activa en features con auth, pagos o PII.

- Revisa flujos de autenticación y autorización
- Detecta exposición de datos sensibles
- Verifica validación de inputs en boundaries del sistema

## commit-assistant

Genera el mensaje de commit limpio.

- Sin firmas de IA
- Formato convencional (feat/fix/refactor/chore)
- Inglés obligatorio
- Referencia al ticket si existe

## triage-inbox

Clasifica entradas de `rules-inbox/` y `knowledge-inbox/`.

- Determina si es regla de comportamiento, workaround o conocimiento técnico
- Propone destino: `rules/custom.md`, `knowledge/`, `improvements-inbox/`
