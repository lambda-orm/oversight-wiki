# Sources y stages

Un **source** es donde corren servicios. Un **stage** es un ambiente: algunos de los sources, con sus variables.

```yaml
infrastructure:
  sources:
    - { name: local, adapter: docker, compose: { project: shop } }
    - { name: node1, file: sources/node1.yaml }
    - { name: cluster, adapter: kubernetes, namespace: shop, mapping: cluster }
  mappings:
    - { name: cluster, services: { orders: shop-orders-api } }    # orders se llama así ahí
  stages:
    - { name: default, title: Desarrollo, sources: [local] }
    - { name: production, title: Producción, sources: [cluster, node1], vars: { region: eu } }
```

```yaml
# sources/node1.yaml: una máquina cuyos servicios son unidades de systemd, por SSH
adapter: host
ssh: { host: "${NODE1}", user: deploy, key: /etc/oversight/ssh/id_ed25519 }
sudo: true
mapping: { services: { database: postgresql } }
```

| Adaptador | Qué supervisa | Qué necesita |
| --- | --- | --- |
| `docker` | Los contenedores de un proyecto de compose | El motor: su socket, `tcp://host:puerto`, o el socket de otra máquina por `ssh` |
| `host` | Las unidades de systemd que nombra su mapping | `ssh`, y `sudo` para iniciarlas y detenerlas |
| `kubernetes` | **En esta versión solo se prueba la conexión**: el estado de sus servicios es `unknown` | Un kubeconfig, con un token o un certificado |

- **Qué servicios tiene:** los de su `mapping`; sin él, los que se encuentran ahí por su nombre.
- **Un servicio en varios sources** es uno, con instancias en cada uno: lo que se le pide se pide en todos.
- **Por SSH**, la máquina tiene que ser conocida: en `known_hosts`, o por su `fingerprint`. La prueba dice la huella que muestra, para compararla con la de la máquina.
- **Un oversight atiende todos los stages a la vez.** `/v1/…` es el por defecto; `/stages/production/v1/…`, otro. En el IDE, cada stage es una conexión.
- Un servicio que ningún source del stage tiene no es una falla: no está en ese stage.

Un source se prueba y se guarda [desde el IDE](Ide.md#un-source).
