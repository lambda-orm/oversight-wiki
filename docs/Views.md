# Views and roles

A **view** says which services are seen, in which layers and how they are drawn. Each one is a file:

```yaml
# views/sales.yaml
name: sales
title: { en: Sales, es: Ventas }
services: [web, "order*", { tag: sales }, { group: telemetry, exclude: true }]
layers:                            # in their order
  - { name: people, title: What people see, services: [web] }
  - { name: rest, title: The rest, services: ["*"] }
roles:
  - { name: seller, title: Sellers, services: [web] }
  - { name: operator, title: Operators }
```

- **What is chosen:** a name, where `*` is any text, or a map by `name`, `group`, `layer`, `tag`, `site` or `kind`, that all have to match. `exclude: true` leaves out.
  Without `services`, everything.
- **The layers are of the view**: the same service may be in one here and in another there.
- **How it is drawn** is arranged in the diagram of the IDE, and saved in the same file, under `layout`.
- `default` is the one shown at first. If you don't write it, it is everything.

## Roles

A role says which of the services of the view each one sees. Alone it limits nobody: **a credential** does, when it has roles.

```yaml
auth:
  credentials:
    sellers: { adapter: token, token: "${SELLERS_TOKEN}", grant: [read, telemetry], roles: [sales.seller] }
```

Who enters with it sees only those services everywhere: the state, the diagram, the logs, the metrics, the traces, the alerts and what an agent asks. The rest is as if it weren't there. It never has
`admin` nor `layout`.

Whoever sees everything can look as one of the roles, with the picker next to the view.
