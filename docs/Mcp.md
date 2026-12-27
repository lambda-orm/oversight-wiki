# Agents (MCP)

What the API does, an AI agent does by the [Model Context Protocol](https://modelcontextprotocol.io). Each process answers at `/mcp`, with the same credentials and permissions as the API:

```bash
claude mcp add --transport http oversight http://127.0.0.1:9480/mcp --header "Authorization: Bearer $TOKEN"
claude mcp add --transport http oversight-ops http://127.0.0.1:9481/mcp --header "Authorization: Bearer $TOKEN"
```

Their ports have to be published for that (`ports: ["127.0.0.1:9480:9480"]`). Begin with the prompt `start` of each one.

| Server | What it can be asked |
| --- | --- |
| `oversight` | What is wrong now, how a service is and why, its logs, who depends on whom; start, stop and restart; what the definition says, and changing it |
| `oversight-ops` | Metrics, logs and traces of a service; comparing several; who calls whom |

They bring prompts for the common tasks: `diagnose_service`, `health_report`, `restart_safely`, `investigate_errors`, `slow_requests`…

!!! warning "What it may do is what its credential may do"
    With `control` it stops services, and with `admin` it changes the definition. Give an agent a credential of its own; if it is only to look, with `read`, `logs` and `telemetry`. `OVERSIGHT_MCP: read`
    leaves only what reads, for every credential; `off` takes the MCP out.

An agent only sees the tools its credential may use, and every action is audited. All of them are in
[docs/OVERSIGHT.md](https://github.com/lambda-orm/oversight/blob/main/docs/OVERSIGHT.md), §11.5.
