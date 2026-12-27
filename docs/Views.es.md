# Vistas y roles

Una **vista** dice qué servicios se ven, en qué capas y cómo se dibujan. Cada una es un archivo:

```yaml
# views/sales.yaml
name: sales
title: { en: Sales, es: Ventas }
services: [web, "order*", { tag: sales }, { group: telemetry, exclude: true }]
layers:                            # en su orden
  - { name: people, title: Lo que ve la gente, services: [web] }
  - { name: rest, title: El resto, services: ["*"] }
roles:
  - { name: seller, title: Vendedores, services: [web] }
  - { name: operator, title: Operadores }
```

- **Qué se elige:** un nombre, donde `*` es cualquier texto, o un mapa por `name`, `group`, `layer`, `tag`, `site` o `kind`, que tienen que cumplirse todos. `exclude: true` deja afuera.
  Sin `services`, todo.
- **Las capas son de la vista**: el mismo servicio puede estar en una acá y en otra allá.
- **Cómo se dibuja** se acomoda en el diagrama del IDE, y se guarda en el mismo archivo, en `layout`.
- `default` es la que se muestra primero. Si no la escribís, es todo.

## Roles

Un rol dice cuáles de los servicios de la vista ve cada quien. Solo no limita a nadie: limita **una credencial**, cuando tiene roles.

```yaml
auth:
  credentials:
    sellers: { adapter: token, token: "${SELLERS_TOKEN}", grant: [read, telemetry], roles: [sales.seller] }
```

Quien entra con ella ve solo esos servicios en todas partes: el estado, el diagrama, los logs, las métricas, las trazas, las alertas y lo que pregunta un agente. El resto es como si no estuviera. Nunca
tiene `admin` ni `layout`.

Quien ve todo puede mirar como uno de los roles, con el selector que está junto a la vista.
