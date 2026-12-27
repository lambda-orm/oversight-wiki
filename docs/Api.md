# HTTP API

```bash
curl -H "Authorization: Bearer $TOKEN" http://127.0.0.1:9480/v1/status
```

A service is named by its id, `site/name`: `main/orders`, or `main%2Forders`. Another stage is asked with its name before: `/stages/production/v1/status`.

## `oversight serve`

| Request | Permission | What it does |
| --- | --- | --- |
| `GET /v1/status` | `read` | The state of every service. `?view=` and `&role=`: only what they show |
| `GET /v1/services/{id}` | `read` | One service, whole |
| `GET /v1/services/{id}/logs?tail=N` | `logs` | What the platform has of its logs |
| `GET /v1/stats` | `read` | What each one uses |
| `POST /v1/services/{id}/start` | `control` | Starts it. Also `/stop` and `/restart` |
| `GET /v1/topology` | `read` | The services, their relations and layers |
| `GET /v1/views` | `read` | The views there are |
| `GET /v1/hosts` | `read` | The machines |
| `GET /v1/definition` | `read` | The stage, its sources, stores, networks and volumes |
| `GET /v1/known-services` | `read` | The services people commonly run: `?q=`, `&category=`, `&offset=`, `&limit=` |
| `GET /v1/config/definition` | `admin` | What the YAML has, by section and file |
| `PUT /v1/config/definition/{section}/{name}` | `admin` | Writes one thing: `{ "yaml": "…" }` or `{ "value": {…} }`. Also `GET` and `DELETE` |
| `POST /v1/config/reload` | `admin` | Reads the YAML again |

`admin` is needed in every stage: the definition is of all of them.

## `oversight ops serve`

All of them need `telemetry`.

| Request | What it does |
| --- | --- |
| `GET /v1/telemetry` | The stores there are |
| `GET /v1/services/{id}/metrics` | The metrics of a service; `/{preset}?range=SECS`, one of them |
| `GET /v1/services/{id}/logs?since=SECS&contains=TEXT` | Its logs |
| `GET /v1/services/{id}/traces` | Its latest traces |
| `GET /v1/traces?services=a,b` | The traces between services, and who calls whom |
| `GET /v1/alerts` | The alerts that fire now |
| `GET /v1/services/{id}/links` | Where each tool shows it |

An error is JSON with `message`. `401`, the credential isn't good; `403`, it may not; `409`, it can't be done now, and the message says why.

`/v1` only adds: an incompatible change would be `/v2`. The rest of the routes are in [docs/OVERSIGHT.md](https://github.com/lambda-orm/oversight/blob/main/docs/OVERSIGHT.md), §11.1.
