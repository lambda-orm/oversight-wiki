# Observability

oversight stores nothing: it reads the stores you have, each signal by its adapter. The services only have to emit **OpenTelemetry**; oversight finds each one by its
`service.name`. It is read by [`oversight ops serve`](Deploying.md#the-telemetry-process).

## With a fragment

Each common stack comes written. Include it, and give the address of each store in `vars`:

```yaml
include: [stacks/victoria.yaml]
vars:
  victoriametricsUrl: http://victoriametrics:8428
  victorialogsUrl: http://victorialogs:9428
  victoriatracesUrl: http://victoriatraces:10428
```

There are `victoria`, `lgtm`, `elk`, `opensearch`, `tig`, `openobserve`, `greptimedb`, `quickwit`, `signoz`, `netdata`, `zabbix`, `sentry` and `glitchtip`; of the last two, the errors aren't read yet.
[Each one](https://github.com/lambda-orm/oversight/tree/main/packages/oversight/fragments/stacks) says its variables.

## By hand

```yaml
include: [mappings/otel.yaml]    # what the metrics are called: it comes with oversight
infrastructure:
  observability:
    logs: { adapter: loki, url: "http://loki:3100", fields: { service.name: service_name } }
    metrics: { adapter: prometheus, url: "http://prometheus:9090", mapping: otel }
    traces: { adapter: tempo, url: "http://tempo:3200" }
    alerts: { adapter: alertmanager, url: "http://alertmanager:9093" }
    ui: { adapter: grafana, url: "https://grafana.example" }
```

| Signal | Adapters |
| --- | --- |
| `metrics` | `prometheus` (also Mimir and Thanos), `victoriametrics`, `elasticsearch`, `opensearch`, `influxdb`, `netdata`, `zabbix` |
| `logs` | `loki`, `victorialogs`, `elasticsearch`, `opensearch`, `influxdb`, `openobserve`, `greptimedb`, `quickwit`, `signoz` |
| `traces` | `tempo`, `jaeger` (also GreptimeDB and Quickwit), `victoriatraces`, `elasticsearch`, `opensearch`, `influxdb`, `openobserve`, `signoz` |
| `alerts` | `alertmanager` (also Grafana and Mimir), `signoz`, `netdata`, `zabbix` |
| `ui` | `grafana`, `vmui`, `jaeger-ui`, `kibana`, `opensearch-dashboards`, `openobserve-ui`, `signoz-ui`, and `web` for any other |

With several environments, `observability` is a list of sets with a `name`, and each stage names its own.

## Traces between services

oversight draws **who calls whom**: how many times, how many failed and how long it took. For that both services send their spans and pass the W3C `traceparent`. A database that
sends none is known by the span of the one that calls it.

## Alerts

The ones **that fire now**. The rules, the silences and who is told stay in your tool. An alert is of the service that its label `service.name` (or `service`, `job`,
`container`…) says.

## Links

From a service, its metrics, logs and traces open in Grafana, Kibana, Jaeger… already on it. The `url` of `ui` is the address **your browser** opens the tool by.

If something wrong is written here, that store is left out with a warning, and the rest goes on: the telemetry never brings the supervision down.
