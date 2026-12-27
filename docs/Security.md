# Security

oversight doesn't authenticate people: it checks the credential it is given, and turns it into **permissions**. Without `auth`, whoever reaches it can read, and nothing else.

```yaml
auth:
  credentials:
    ci: { adapter: token, token: "${CI_TOKEN}", grant: [read] }
    people:
      adapter: jwt
      issuer: https://id.example/
      jwks: https://id.example/.well-known/jwks.json
      audience: oversight
      permissions:
        - { when: { roles: admin }, grant: [read, control, logs, telemetry, layout, admin] }
        - { when: { roles: operator }, grant: [read, logs, telemetry], stages: { production: [read] } }
```

| Permission | What it lets do |
| --- | --- |
| `read` | See the services, their state and how they relate |
| `logs` | The logs of the platform |
| `telemetry` | The metrics, logs, traces and alerts of the stores |
| `control` | Start, stop and restart |
| `layout` | Arrange the diagrams |
| `admin` | See and change the definition. It is needed in every stage |

- **By stage:** `stages: { production: [read] }` is what it may do there, instead of its `grant`.
- **Only some services:** `roles: [sales.seller]`, the [roles of the views](Views.md#roles).
- A credential that can't be verified is refused, also if the keys of the issuer can't be read.

## What to look after

- **Whoever has `control` or `admin` in oversight acts on your services**, by the socket of docker or by SSH. Give them to few.
- Secrets go in variables: `${NAME}`. oversight never tells their values.
- It has no TLS: behind your gateway, or in an internal network.
- `--read-only` starts one that never acts nor writes.
- Each action, who did it and how it ended goes to its standard error as a line, for your logs.
