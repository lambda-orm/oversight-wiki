# Sources and stages

A **source** is where services run. A **stage** is an environment: some of the sources, with its variables.

```yaml
infrastructure:
  sources:
    - { name: local, adapter: docker, compose: { project: shop } }
    - { name: node1, file: sources/node1.yaml }
    - { name: cluster, adapter: kubernetes, namespace: shop, mapping: cluster }
  mappings:
    - { name: cluster, services: { orders: shop-orders-api } }    # orders is called so there
  stages:
    - { name: default, title: Development, sources: [local] }
    - { name: production, title: Production, sources: [cluster, node1], vars: { region: eu } }
```

```yaml
# sources/node1.yaml: a machine whose services are systemd units, reached by SSH
adapter: host
ssh: { host: "${NODE1}", user: deploy, key: /etc/oversight/ssh/id_ed25519 }
sudo: true
mapping: { services: { database: postgresql } }
```

| Adapter | What it supervises | What it needs |
| --- | --- | --- |
| `docker` | The containers of a compose project | The engine: its socket, `tcp://host:port`, or the socket of another machine by `ssh` |
| `host` | The units of systemd that its mapping names | `ssh`, and `sudo` to start and stop them |
| `kubernetes` | **Only its connection is tried in this version**: the state of its services is `unknown` | A kubeconfig, with a token or a certificate |

- **Which services it has:** the ones of its `mapping`; without one, the ones found there by their name.
- **A service in several sources** is one, with instances in each: what is asked of it is asked everywhere.
- **By SSH**, the machine has to be known: in `known_hosts`, or by its `fingerprint`. The test tells the one it shows, to be compared with the machine's own.
- **One oversight serves every stage at once.** `/v1/…` is the default one; `/stages/production/v1/…`, another. In the IDE, each stage is a connection.
- A service that no source of the stage has isn't a failure: it isn't in that stage.

A source is tried and saved [from the IDE](Ide.md#a-source).
