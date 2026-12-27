# Despliegue

oversight es un binario, con dos procesos. La imagen `flaviorita/oversight` tiene los dos.

| Proceso | Qué necesita | Dónde escucha |
| --- | --- | --- |
| `serve` | Alcanzar donde corren los servicios: el socket de docker, un kubeconfig o SSH | `OVERSIGHT_LISTEN` (`127.0.0.1:9480`; en la imagen, todas las interfaces) |
| `ops serve` | Alcanzar los almacenes de telemetría. Sin socket ni privilegios | `OVERSIGHT_OPS_LISTEN` (`127.0.0.1:9481`) |

Los dos leen la misma definición. Van aparte para que el que tiene privilegios no hable con nadie más, y para que la telemetría se pueda leer con el otro caído.

## El proceso de la telemetría

Junto al `oversight` de [Primeros pasos](GettingStarted.md#tus-servicios):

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

Agregá `http://oversight-ops:9481` a `OVERSIGHT_IDE_TARGETS`, y a la conexión del IDE.

## Variables

| Variable | Qué es |
| --- | --- |
| `OVERSIGHT_CONFIG` | La definición. Por defecto, `/etc/oversight/config.yaml` |
| `OVERSIGHT_STATE` | La carpeta donde guarda qué se detuvo a propósito |
| `OVERSIGHT_MCP` | `off`, `read` o `write` (por defecto): [Agentes](Mcp.md) |
| `OVERSIGHT_IDE_TARGETS` | Del IDE: las direcciones que puede alcanzar su backend, separadas por comas. `*`, cualquiera: solo para un IDE tuyo |

Cualquier otra variable se puede usar en el YAML como `${NOMBRE}`.

## Otras formas

Un daemon de Linux con systemd, un pod o un daemon por nodo en Kubernetes: sus archivos están en
[`deploy/`](https://github.com/lambda-orm/oversight/tree/main/packages/oversight/deploy). Los binarios para Linux están en las
[releases](https://github.com/lambda-orm/oversight/releases).

## Publicarlo

oversight no tiene TLS. Ponelo detrás de tu gateway o reverse proxy, o dejalo en una red interna. `oversight health`, o `GET /health/ready`, es su chequeo.
