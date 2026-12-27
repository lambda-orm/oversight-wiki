# Agentes (MCP)

Lo que hace la API lo hace un agente de IA por el [Model Context Protocol](https://modelcontextprotocol.io). Cada proceso responde en `/mcp`, con las mismas credenciales y permisos que la API:

```bash
claude mcp add --transport http oversight http://127.0.0.1:9480/mcp --header "Authorization: Bearer $TOKEN"
claude mcp add --transport http oversight-ops http://127.0.0.1:9481/mcp --header "Authorization: Bearer $TOKEN"
```

Para eso sus puertos tienen que estar publicados (`ports: ["127.0.0.1:9480:9480"]`). Empezá por el prompt `start` de cada uno.

| Servidor | Qué se le puede pedir |
| --- | --- |
| `oversight` | Qué anda mal ahora, cómo está un servicio y por qué, sus logs, quién depende de quién; iniciar, detener y reiniciar; qué dice la definición, y cambiarla |
| `oversight-ops` | Métricas, logs y trazas de un servicio; comparar varios; quién llama a quién |

Traen prompts para las tareas comunes: `diagnose_service`, `health_report`, `restart_safely`, `investigate_errors`, `slow_requests`…

!!! warning "Puede hacer lo que puede su credencial"
    Con `control` detiene servicios, y con `admin` cambia la definición. Dale a un agente una credencial propia; si es solo para mirar, con `read`, `logs` y `telemetry`. `OVERSIGHT_MCP: read` deja solo
    lo que lee, para todas las credenciales; `off` saca el MCP.

Un agente ve solo las tools que puede usar su credencial, y cada acción queda auditada. Todas están en
[docs/OVERSIGHT.md](https://github.com/lambda-orm/oversight/blob/main/docs/OVERSIGHT.md) (en inglés), §11.5.
