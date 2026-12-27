# API HTTP

```bash
curl -H "Authorization: Bearer $TOKEN" http://127.0.0.1:9480/v1/status
```

Un servicio se nombra por su id, `sitio/nombre`: `main/orders`, o `main%2Forders`. A otro stage se le pregunta con su nombre adelante: `/stages/production/v1/status`.

## `oversight serve`

| Petición | Permiso | Qué hace |
| --- | --- | --- |
| `GET /v1/status` | `read` | El estado de cada servicio. `?view=` y `&role=`: solo lo que muestran |
| `GET /v1/services/{id}` | `read` | Un servicio, entero |
| `GET /v1/services/{id}/logs?tail=N` | `logs` | Lo que la plataforma tiene de sus logs |
| `GET /v1/stats` | `read` | Qué usa cada uno |
| `POST /v1/services/{id}/start` | `control` | Lo inicia. También `/stop` y `/restart` |
| `GET /v1/topology` | `read` | Los servicios, sus relaciones y capas |
| `GET /v1/views` | `read` | Las vistas que hay |
| `GET /v1/hosts` | `read` | Las máquinas |
| `GET /v1/definition` | `read` | El stage, sus sources, almacenes, redes y volúmenes |
| `GET /v1/known-services` | `read` | Los servicios de uso común: `?q=`, `&category=`, `&offset=`, `&limit=` |
| `GET /v1/config/definition` | `admin` | Qué tiene el YAML, por sección y archivo |
| `PUT /v1/config/definition/{section}/{name}` | `admin` | Escribe una cosa: `{ "yaml": "…" }` o `{ "value": {…} }`. También `GET` y `DELETE` |
| `POST /v1/config/reload` | `admin` | Lee otra vez el YAML |

`admin` hace falta en todos los stages: la definición es de todos.

## `oversight ops serve`

Todas piden `telemetry`.

| Petición | Qué hace |
| --- | --- |
| `GET /v1/telemetry` | Los almacenes que hay |
| `GET /v1/services/{id}/metrics` | Las métricas de un servicio; `/{preset}?range=SEGS`, una de ellas |
| `GET /v1/services/{id}/logs?since=SECS&contains=TEXT` | Sus logs |
| `GET /v1/services/{id}/traces` | Sus últimas trazas |
| `GET /v1/traces?services=a,b` | Las trazas entre servicios, y quién llama a quién |
| `GET /v1/alerts` | Las alertas activas ahora |
| `GET /v1/services/{id}/links` | Dónde lo muestra cada herramienta |

Un error es JSON con `message`. `401`, la credencial no sirve; `403`, no tiene permiso; `409`, ahora no se puede, y el mensaje dice por qué.

`/v1` solo agrega: un cambio incompatible sería `/v2`. El resto de las rutas está en [docs/OVERSIGHT.md](https://github.com/lambda-orm/oversight/blob/main/docs/OVERSIGHT.md) (en inglés), §11.1.
