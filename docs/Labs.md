# Labs

Whole environments in Docker Compose to try oversight with: a Data Gateway over the TPC-H database, supervised, with its telemetry. They are in
[`lab/`](https://github.com/lambda-orm/oversight/tree/main/lab) (its README is in Spanish).

| Lab | Metrics | Logs | Traces | Seen in |
| --- | --- | --- | --- | --- |
| `lgtm` | Prometheus | Loki | Tempo | Grafana and oversight |
| `victoria` | VictoriaMetrics | VictoriaLogs | VictoriaTraces | Grafana and oversight |
| `elk` | Elasticsearch | Elasticsearch | Elasticsearch | Kibana and oversight |
| `tig` | InfluxDB 3 | InfluxDB 3 | InfluxDB 3 | Grafana and oversight |
| `sentry` | none | none | none | GlitchTip has the errors; oversight, the state and the logs of the containers |

```bash
git clone https://github.com/lambda-orm/oversight && cd oversight/lab
./start victoria     # one at a time; the first time takes some minutes
./run                # the cases there are
./stop               # the data stay
```

The IDE of oversight is at <http://localhost:28099>, with its connection already made. The passwords and tokens of the labs are public: everything is published only in `127.0.0.1`.
