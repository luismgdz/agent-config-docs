# Instalación rápida

El método recomendado para la mayoría de equipos.

## Requisitos previos

- macOS o Linux
- Git
- Claude Code CLI instalado (`npm install -g @anthropic-ai/claude-code`)
- Node.js 18+

## Un solo comando

```bash
curl -sSL https://raw.githubusercontent.com/tu-org/agent-config/main/bin/install.sh | bash
```

El installer:
1. Clona el framework en `~/Git/_agent-config`
2. Añade el CLI `agent-config` al PATH
3. Lanza el onboarding guiado

## Verificar la instalación

```bash
agent-config doctor
```

Deberías ver algo como:

```
✓ Framework: v2.x.x
✓ Claude Code: instalado
✓ Hooks: configurados
✓ PATH: correcto
```

## Siguiente paso

Con el framework instalado, configura tu primer proyecto:

→ [Arquitectura del workspace](/getting-started/architecture)
