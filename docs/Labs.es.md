# Laboratorios

Ambientes completos en Docker Compose para probar oversight: un Data Gateway sobre la base TPC-H, supervisado, con su telemetría. Están en
[`lab/`](https://github.com/lambda-orm/oversight/tree/main/lab).

| Laboratorio | Métricas | Logs | Trazas | Se ve en |
| --- | --- | --- | --- | --- |
| `lgtm` | Prometheus | Loki | Tempo | Grafana y oversight |
| `victoria` | VictoriaMetrics | VictoriaLogs | VictoriaTraces | Grafana y oversight |
| `elk` | Elasticsearch | Elasticsearch | Elasticsearch | Kibana y oversight |
| `tig` | InfluxDB 3 | InfluxDB 3 | InfluxDB 3 | Grafana y oversight |
| `sentry` | no hay | no hay | no hay | GlitchTip tiene los errores; oversight, el estado y los logs de los contenedores |

```bash
git clone https://github.com/lambda-orm/oversight && cd oversight/lab
./start victoria     # uno a la vez; la primera vez tarda unos minutos
./run                # los casos que hay
./stop               # los datos quedan
```

El IDE de oversight está en <http://localhost:28099>, con su conexión ya hecha. Las contraseñas y los tokens de los laboratorios son públicos: todo se publica solo en `127.0.0.1`.
