# The definition

One YAML, in two parts: the **domain** says which services there are and how they relate; the **infrastructure**, where they run, where their telemetry is and how
they are looked at. The domain is the same in every environment.

```yaml
version: 1
include: [stacks/victoria.yaml]    # another file, or a fragment that comes with oversight
instance: { name: shop, site: main }
domain:
  volumes:
    - { name: orders-data, title: Orders }
  services:
    - name: orders
      description: { en: Takes the orders, es: Toma los pedidos }
      group: back
      criticality: N1
      tags: [sales]
      ports: { 8080: { name: http, protocol: http } }
      relations: [{ to: database, kind: writes, required: true }]
    - name: database
      group: data
      volumes: [{ name: orders-data, path: /var/lib/postgresql/data }]
infrastructure:
  sources:
    - { name: local, adapter: docker, compose: { project: shop } }
  networks:
    - { name: back, network: shop_back, services: [{ group: back }] }
  volumeMappings: { orders-data: shop_orders }
  views:
    - { name: default, file: views/default.yaml }
```

- What has a name is a list (`- name: …`) or a map by name.
- A text for people may be one, or one by language: `{ en: …, es: … }`.
- `${NAME}` is a variable of `vars` or of the environment; `${NAME:default}`, with a default. **Secrets always go so**, never written.
- `include` joins files: what the file says wins over what it includes, and the lists of things with a name are joined by it.

## A service

| Key | What it is |
| --- | --- |
| `description`, `tags`, `criticality` | For people. `criticality` is in your words: `N1`, `high`… |
| `group` | What goes together: the views and the order choose by it |
| `relations` | Who it needs: `to`, `kind` (`calls`, `reads`, `writes`, `publishes`), `label` (what travels) and `required` |
| `ports`, `endpoints`, `protocols` | How it is reached. An endpoint has `name`, `url`, and `docs` (its OpenAPI): the IDE opens it |
| `volumes` | Where it keeps its data: `name`, `path`, `readOnly` |
| `siteUrl`, `repositoryUrl`, `wikiUrl`, `license` | Where it comes from |
| `health` | `path` and `port`, if the platform has no check of its own |
| `workload` | What the platform calls it, if it isn't its name |
| `protected`, `optional` | It can't be stopped by the API; it may not be there |

## Known services

You don't have to write PostgreSQL, Kafka, Keycloak or Grafana by hand: oversight comes with 168 services people commonly run, with their description, licence,
ports and protocols. [In the IDE](Ide.md#changing-the-definition) you pick one from a card; by the API, `GET /v1/known-services`. It is a copy: from
then on it is yours, and a new version of oversight doesn't change it.

## Changing it

By hand, [from the IDE](Ide.md#changing-the-definition), by [the API](Api.md) or by [an agent](Mcp.md). What is written by oversight keeps the comments and the order of the
file. An edit by hand is taken with `POST /v1/config/reload`; `oversight config check` says before if it is right, and if it isn't, the one that was working stays.

Every key is in [docs/OVERSIGHT.md](https://github.com/lambda-orm/oversight/blob/main/docs/OVERSIGHT.md), §4 to §6.
