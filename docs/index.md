# oversight

oversight tells **what runs, how it is related and how it is doing**. You describe your services in YAML; it reads their state where they run, starts,
stops and restarts them, draws how they depend on each other, and shows their metrics, logs, traces and alerts from the tools you already have.

![A view of the IDE: the services of a lab, by layers, with their state](img/ide-diagram.jpg)

- **It knows nothing of your product, and your services know nothing of it.** What it knows comes from the platform, from the OpenTelemetry your
  services already emit, and from its definition.
- **It deploys nothing and stores no telemetry**: it supervises what is there, and reads the stores you have.

## What there is

| Piece | What it is |
| --- | --- |
| `oversight serve` | The daemon: the state of the services, their control, the diagram. An HTTP API and an MCP server. Image `flaviorita/oversight` |
| `oversight ops serve` | The telemetry: metrics, logs, traces and alerts, read from your stores. The same image, without privileges |
| [The IDE](Ide.md) | A web app (image `flaviorita/oversight-ide`) and a desktop one, that connects to as many oversights as you have |
| `@lambdaorm/oversight-ui` | The same screens as web components, to put them in your own portal ([its elements](https://github.com/lambda-orm/oversight/blob/main/packages/ui/README.md)) |

## Where to go

- [Getting started](GettingStarted.md): an example running in two minutes, and then your own services.
- [The definition](Definition.md): how the YAML is written.
- [The IDE](Ide.md): what you see, and changing the definition from it.
- [Agents](Mcp.md): what an AI agent can ask and do.

!!! note "Versions"
    This wiki describes oversight 0.10.0 and the IDE that comes with it. Changing the definition from the IDE, the known services, the roles of the views
    and the links to the tools aren't in earlier ones.

oversight is under the [Elastic License 2.0](https://github.com/lambda-orm/oversight/blob/main/LICENSE): you may use, change and redistribute it, also in production, but not offer it to others
as a managed service.
