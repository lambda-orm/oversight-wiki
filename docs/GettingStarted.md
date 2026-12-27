# Getting started

You need Docker. First an example, without any service of yours; then your own.

## An example

It runs on a platform in memory: no container is supervised.

```bash
docker network create oversight
docker run -d --name oversight --network oversight \
  -e OVERSIGHT_CONFIG=/usr/share/oversight/examples/definition/oversight.yaml flaviorita/oversight
docker run -d --name oversight-ide --network oversight -p 127.0.0.1:8099:8080 \
  -e OVERSIGHT_IDE_TARGETS=http://oversight:9480 flaviorita/oversight-ide
```

Open <http://localhost:8099>, add a connection with the `+` of the bar, and give it the URL `http://oversight:9480`: it is how the **backend** of the IDE
reaches it, not your browser. The YAML of the example is
[in the repository](https://github.com/lambda-orm/oversight/tree/main/packages/oversight/examples/definition).

```bash
docker rm -f oversight oversight-ide && docker network rm oversight    # when you are done
```

## Your services

Say you have a compose project called `shop` (`docker compose ls` tells the name), with the services `web`, `orders` and `database`. Write `oversight/oversight.yaml`:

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

And run it next to the IDE:

```yaml
# compose.yaml
services:
  oversight:
    image: flaviorita/oversight
    user: "${UID}:${GID}"                                  # it writes in ./oversight what you change from the IDE
    group_add: ["${DOCKER_GID}"]                           # the group of the socket of docker
    environment:
      OVERSIGHT_CONFIG: /etc/oversight/shop/oversight.yaml
      OVERSIGHT_TOKEN: ${OVERSIGHT_TOKEN}
      OVERSIGHT_STATE: /var/lib/oversight
    volumes:
      - ./oversight:/etc/oversight/shop
      - /var/run/docker.sock:/var/run/docker.sock
    tmpfs: ["/var/lib/oversight:mode=1777"]                # what was stopped on purpose; a volume keeps it
  oversight-ide:
    image: flaviorita/oversight-ide
    environment: { OVERSIGHT_IDE_TARGETS: "http://oversight:9480" }
    ports: ["127.0.0.1:8099:8080"]
```

```bash
# .env, next to compose.yaml
cat > .env <<EOF
UID=$(id -u)
GID=$(id -g)
DOCKER_GID=$(stat -c %g /var/run/docker.sock)
OVERSIGHT_TOKEN=$(openssl rand -hex 24)
EOF
docker compose up -d
```

In the IDE, the connection now asks for the token. `docker compose exec oversight /usr/local/bin/oversight config check` says what is wrong in the YAML, if something is.

!!! warning
    The socket of docker gives control of the whole engine. Keep the API of oversight in an internal network, or in `127.0.0.1`.

## What next

- Give it the telemetry: [Observability](Observability.md).
- Say what each person looks at: [Views and roles](Views.md).
- Add services, networks or views [from the IDE](Ide.md#changing-the-definition).
