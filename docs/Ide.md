# The IDE

![The services of a connection](img/ide-services.jpg)

## Getting it

- **Web:** the image `flaviorita/oversight-ide`, as in [Getting started](GettingStarted.md). `OVERSIGHT_IDE_TARGETS` has the addresses it may reach.
- **Desktop**, for Linux, Windows and macOS: in the [releases](https://github.com/lambda-orm/oversight/releases?q=ide-v&expanded=true). It isn't signed yet: macOS and Windows
  warn the first time.

The menu **oversight** has the preferences (language and theme), this wiki, **Update** and about. Update looks for the latest version: the desktop app of Windows and the AppImage install it; the web one tells
which image to take.

## Connections

The `+` of the bar adds one: the URL of an oversight and, if you have it, of its `ops` (without it there are no metrics nor traces); its token; and the stage. The connections are kept in your browser;
the token, only in the tab, unless you ask to remember it.

Each connection is a tree: its **domain** (services, volumes…), its **infrastructure** (sources, observability, networks, hosts…) and its **views**.

## What is seen

- **A service:** its state, start, stop and restart, what it uses, its metrics, logs, traces and alerts, who it needs, and its links to Grafana, Kibana…
- **A view:** its diagram, its services, their use now and before, their traces (who calls whom) and their alerts. With the permission `layout`, the pencil of the bar arranges the diagram.
- **Opening a service:** from its tab, *Access*. By HTTP (the operations of its OpenAPI), SSE, WebSocket or MCP. Its address has to be in `OVERSIGHT_IDE_TARGETS`.

## Changing the definition

With a credential that has `admin`, and if oversight can write its files, **everything the YAML has can be added, changed and taken out here**.

- **Add:** the `+` of each section of the tree, that is seen when you point at it.
- **Change:** the pencil of each thing. It opens as a form or as YAML: the same thing in two ways.
- **A new service** starts from a card of the [known ones](Definition.md#known-services), or from nothing.

![Picking what a new service is](img/ide-known.jpg)

When it is saved, oversight writes only what changed, in its file, and supervises with it at once. If the definition can't be loaded so, nothing changes and it says why: for example, a service that another one needs
isn't taken out.

If **Save** is off, the page says why under it: the file isn't writable, or it comes with oversight.

## A source

Its tab says how docker, kubernetes or a machine is reached, and which services it has. **Test** tries it without saving: it tells the version, the hosts, and which of your services it found and which it didn't.
