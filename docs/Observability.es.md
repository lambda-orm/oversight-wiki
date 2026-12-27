# Observabilidad

oversight no guarda nada: lee los almacenes que tenés, cada señal con su adaptador. Los servicios solo tienen que emitir **OpenTelemetry**; oversight encuentra a cada uno por su
`service.name`. Lo lee [`oversight ops serve`](Deploying.md#el-proceso-de-la-telemetria).

## Con un fragmento

Cada stack común ya viene escrito. Incluilo, y da la dirección de cada almacén en `vars`:

```yaml
include: [stacks/victoria.yaml]
vars:
  victoriametricsUrl: http://victoriametrics:8428
  victorialogsUrl: http://victorialogs:9428
  victoriatracesUrl: http://victoriatraces:10428
```

Están `victoria`, `lgtm`, `elk`, `opensearch`, `tig`, `openobserve`, `greptimedb`, `quickwit`, `signoz`, `netdata`, `zabbix`, `sentry` y `glitchtip`; de los dos últimos todavía no se leen los errores.
[Cada uno](https://github.com/lambda-orm/oversight/tree/main/packages/oversight/fragments/stacks) dice sus variables.

## A mano

```yaml
include: [mappings/otel.yaml]    # cómo se llaman las métricas: viene con oversight
infrastructure:
  observability:
    logs: { adapter: loki, url: "http://loki:3100", fields: { service.name: service_name } }
    metrics: { adapter: prometheus, url: "http://prometheus:9090", mapping: otel }
    traces: { adapter: tempo, url: "http://tempo:3200" }
    alerts: { adapter: alertmanager, url: "http://alertmanager:9093" }
    ui: { adapter: grafana, url: "https://grafana.example" }
```

| Señal | Adaptadores |
| --- | --- |
| `metrics` | `prometheus` (también Mimir y Thanos), `victoriametrics`, `elasticsearch`, `opensearch`, `influxdb`, `netdata`, `zabbix` |
| `logs` | `loki`, `victorialogs`, `elasticsearch`, `opensearch`, `influxdb`, `openobserve`, `greptimedb`, `quickwit`, `signoz` |
| `traces` | `tempo`, `jaeger` (también GreptimeDB y Quickwit), `victoriatraces`, `elasticsearch`, `opensearch`, `influxdb`, `openobserve`, `signoz` |
| `alerts` | `alertmanager` (también Grafana y Mimir), `signoz`, `netdata`, `zabbix` |
| `ui` | `grafana`, `vmui`, `jaeger-ui`, `kibana`, `opensearch-dashboards`, `openobserve-ui`, `signoz-ui`, y `web` para cualquier otra |

Con varios ambientes, `observability` es una lista de conjuntos con `name`, y cada stage nombra el suyo.

## Trazas entre servicios

oversight dibuja **quién llama a quién**: cuántas veces, cuántas fallaron y cuánto tardó. Para eso los dos servicios mandan sus spans y pasan el `traceparent` de W3C. Una base que
no manda ninguno se conoce por el span del que la llama.

## Alertas

Las que están **activas ahora**. Las reglas, los silencios y a quién se avisa quedan en tu herramienta. Una alerta es del servicio que dice su etiqueta `service.name` (o `service`,
`job`, `container`…).

## Enlaces

Desde un servicio, sus métricas, logs y trazas se abren en Grafana, Kibana, Jaeger… ya puestas en él. La `url` de `ui` es la dirección con la que **tu navegador** abre la herramienta.

Si algo está mal escrito acá, ese almacén queda afuera con una advertencia, y el resto sigue: la telemetría nunca tira la supervisión.
