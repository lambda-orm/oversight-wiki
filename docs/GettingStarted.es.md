# Primeros pasos

Necesitás Docker. Primero un ejemplo, sin ningún servicio tuyo; después, los tuyos.

## Un ejemplo

Corre sobre una plataforma en memoria: no supervisa ningún contenedor.

```bash
docker network create oversight
docker run -d --name oversight --network oversight \
  -e OVERSIGHT_CONFIG=/usr/share/oversight/examples/definition/oversight.yaml flaviorita/oversight
docker run -d --name oversight-ide --network oversight -p 127.0.0.1:8099:8080 \
  -e OVERSIGHT_IDE_TARGETS=http://oversight:9480 flaviorita/oversight-ide
```

Abrí <http://localhost:8099>, agregá una conexión con el `+` de la barra y dale la URL `http://oversight:9480`: es como lo alcanza el **backend** del IDE, no tu
navegador. El YAML del ejemplo está
[en el repositorio](https://github.com/lambda-orm/oversight/tree/main/packages/oversight/examples/definition).

```bash
docker rm -f oversight oversight-ide && docker network rm oversight    # cuando termines
```

## Tus servicios

Supongamos un proyecto de compose que se llama `shop` (`docker compose ls` dice el nombre), con los servicios `web`, `orders` y `database`. Escribí `oversight/oversight.yaml`:

```yaml
version: 1
instance: { name: shop, site: main }
auth:
  credentials:
    me: { adapter: token, token: "${OVERSIGHT_TOKEN}", grant: [read, control, logs, telemetry, layout, admin] }
domain:
  services:
    - { name: web, group: front, relations: [{ to: orders, required: true }] }
    - { name: orders, group: back, relations: [{ to: database, kind: writes, required: true }] }
    - { name: database, group: data }
infrastructure:
  sources:
    - { name: local, adapter: docker, compose: { project: shop } }
```

Y correlo junto al IDE:

```yaml
# compose.yaml
services:
  oversight:
    image: flaviorita/oversight
    user: "${UID}:${GID}"                                  # escribe en ./oversight lo que cambies desde el IDE
    group_add: ["${DOCKER_GID}"]                           # el grupo del socket de docker
    environment:
      OVERSIGHT_CONFIG: /etc/oversight/shop/oversight.yaml
      OVERSIGHT_TOKEN: ${OVERSIGHT_TOKEN}
      OVERSIGHT_STATE: /var/lib/oversight
    volumes:
      - ./oversight:/etc/oversight/shop
      - /var/run/docker.sock:/var/run/docker.sock
    tmpfs: ["/var/lib/oversight:mode=1777"]                # qué se detuvo a propósito; un volumen lo conserva
  oversight-ide:
    image: flaviorita/oversight-ide
    environment: { OVERSIGHT_IDE_TARGETS: "http://oversight:9480" }
    ports: ["127.0.0.1:8099:8080"]
```

```bash
# .env, junto a compose.yaml
cat > .env <<EOF
UID=$(id -u)
GID=$(id -g)
DOCKER_GID=$(stat -c %g /var/run/docker.sock)
OVERSIGHT_TOKEN=$(openssl rand -hex 24)
EOF
docker compose up -d
```

En el IDE, la conexión ahora pide el token. `docker compose exec oversight /usr/local/bin/oversight config check` dice qué está mal en el YAML, si hay algo.

!!! warning "Cuidado"
    El socket de docker da el control de todo el motor. Dejá la API de oversight en una red interna, o en `127.0.0.1`.

## Y después

- Dale la telemetría: [Observabilidad](Observability.md).
- Decí qué mira cada persona: [Vistas y roles](Views.md).
- Agregá servicios, redes o vistas [desde el IDE](Ide.md#cambiar-la-definicion).
