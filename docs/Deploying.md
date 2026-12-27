# Deploying

oversight is one binary, with two processes. The image `flaviorita/oversight` has both.

| Process | It needs | It listens on |
| --- | --- | --- |
| `serve` | To reach where the services run: the socket of docker, a kubeconfig, or SSH | `OVERSIGHT_LISTEN` (`127.0.0.1:9480`; in the image, every interface) |
| `ops serve` | To reach the stores of telemetry. No socket, no privileges | `OVERSIGHT_OPS_LISTEN` (`127.0.0.1:9481`) |

Both read the same definition. They are apart so that the one with privileges talks to nothing else, and so that the telemetry can be read when the other is down.

## The telemetry process

Next to the `oversight` of [Getting started](GettingStarted.md#your-services):

```yaml
  oversight-ops:
    image: flaviorita/oversight
    command: [ops, serve]
    environment:
      OVERSIGHT_CONFIG: /etc/oversight/shop/oversight.yaml
      OVERSIGHT_TOKEN: ${OVERSIGHT_TOKEN}
      OVERSIGHT_OPS_LISTEN: "0.0.0.0:9481"
    volumes: ["./oversight:/etc/oversight/shop:ro"]
    healthcheck: { test: ["CMD", "/usr/local/bin/oversight", "health", "--listen", "127.0.0.1:9481"], interval: 10s }
```

Add `http://oversight-ops:9481` to `OVERSIGHT_IDE_TARGETS`, and to the connection of the IDE.

## Variables

| Variable | What it is |
| --- | --- |
| `OVERSIGHT_CONFIG` | The definition. By default, `/etc/oversight/config.yaml` |
| `OVERSIGHT_STATE` | The folder where it keeps what was stopped on purpose |
| `OVERSIGHT_MCP` | `off`, `read` or `write` (by default): [Agents](Mcp.md) |
| `OVERSIGHT_IDE_TARGETS` | Of the IDE: the addresses its backend may reach, separated by commas. `*`, any: only for an IDE of your own |

Any other variable can be used in the YAML as `${NAME}`.

## Other ways

A Linux daemon with systemd, a pod or a daemon per node in Kubernetes: their files are in
[`deploy/`](https://github.com/lambda-orm/oversight/tree/main/packages/oversight/deploy). The binaries for Linux are in the
[releases](https://github.com/lambda-orm/oversight/releases).

## Publishing it

oversight has no TLS. Put it behind your gateway or reverse proxy, or leave it in an internal network. `oversight health`, or `GET /health/ready`, is its check.
