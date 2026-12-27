# La definición

Un YAML, en dos partes: el **dominio** (`domain`) dice qué servicios hay y cómo se relacionan; la **infraestructura** (`infrastructure`), dónde corren, dónde está su
telemetría y cómo se miran. El dominio es el mismo en todos los ambientes.

```yaml
version: 1
include: [stacks/victoria.yaml]    # otro archivo, o un fragmento que viene con oversight
instance: { name: shop, site: main }
domain:
  volumes:
    - { name: orders-data, title: Pedidos }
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

- Lo que tiene nombre es una lista (`- name: …`) o un mapa por nombre.
- Un texto para personas puede ser uno, o uno por idioma: `{ en: …, es: … }`.
- `${NOMBRE}` es una variable de `vars` o del ambiente; `${NOMBRE:valor}`, con un valor por defecto. **Los secretos van siempre así**, nunca escritos.
- `include` une archivos: lo que dice el archivo gana sobre lo que incluye, y las listas de cosas con nombre se unen por él.

## Un servicio

| Clave | Qué es |
| --- | --- |
| `description`, `tags`, `criticality` | Para las personas. `criticality` va en tus palabras: `N1`, `alta`… |
| `group` | Lo que va junto: las vistas y el orden eligen por él |
| `relations` | A quién necesita: `to`, `kind` (`calls`, `reads`, `writes`, `publishes`), `label` (qué viaja) y `required` |
| `ports`, `endpoints`, `protocols` | Cómo se llega. Un endpoint tiene `name`, `url` y `docs` (su OpenAPI): el IDE lo abre |
| `volumes` | Dónde guarda sus datos: `name`, `path`, `readOnly` |
| `siteUrl`, `repositoryUrl`, `wikiUrl`, `license` | De dónde sale |
| `health` | `path` y `port`, si la plataforma no tiene su propio chequeo |
| `workload` | Cómo lo llama la plataforma, si no es por su nombre |
| `protected`, `optional` | No se puede detener por la API; puede no estar |

## Servicios conocidos

No hace falta escribir a mano PostgreSQL, Kafka, Keycloak o Grafana: oversight trae 168 servicios de uso común, con su descripción, licencia, puertos y
protocolos. [En el IDE](Ide.md#cambiar-la-definicion) elegís uno de una tarjeta; por la API, `GET /v1/known-services`. Es una copia: desde ahí es tuyo, y
una versión nueva de oversight no lo cambia.

## Cambiarla

A mano, [desde el IDE](Ide.md#cambiar-la-definicion), por [la API](Api.md) o con [un agente](Mcp.md). Lo que escribe oversight conserva los comentarios y el orden del
archivo. Un cambio a mano se toma con `POST /v1/config/reload`; `oversight config check` dice antes si está bien, y si no lo está, sigue la que andaba.

Todas las claves están en [docs/OVERSIGHT.md](https://github.com/lambda-orm/oversight/blob/main/docs/OVERSIGHT.md) (en inglés), §4 a §6.
