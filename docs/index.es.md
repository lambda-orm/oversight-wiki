# oversight

oversight dice **qué corre, cómo se relaciona y cómo está**. Describís tus servicios en YAML; oversight lee su estado donde corren, los inicia, detiene
y reinicia, dibuja cómo dependen unos de otros, y muestra sus métricas, logs, trazas y alertas desde las herramientas que ya tenés.

![Una vista del IDE: los servicios de un laboratorio, por capas, con su estado](img/ide-diagram.jpg)

- **No sabe nada de tu producto, y tus servicios no saben nada de él.** Lo que sabe sale de la plataforma, del OpenTelemetry que tus servicios ya
  emiten y de su definición.
- **No despliega nada ni guarda telemetría**: supervisa lo que hay y lee los almacenes que tenés.

## Qué hay

| Pieza | Qué es |
| --- | --- |
| `oversight serve` | El daemon: el estado de los servicios, su control, el diagrama. Una API HTTP y un servidor MCP. Imagen `flaviorita/oversight` |
| `oversight ops serve` | La telemetría: métricas, logs, trazas y alertas, leídas de tus almacenes. La misma imagen, sin privilegios |
| [El IDE](Ide.md) | Una aplicación web (imagen `flaviorita/oversight-ide`) y otra de escritorio, que se conecta a todos los oversight que tengas |
| `@lambdaorm/oversight-ui` | Las mismas pantallas como web components, para ponerlas en tu portal ([sus elementos](https://github.com/lambda-orm/oversight/blob/main/packages/ui/README.md)) |

## Por dónde seguir

- [Primeros pasos](GettingStarted.md): un ejemplo andando en dos minutos, y después tus servicios.
- [La definición](Definition.md): cómo se escribe el YAML.
- [El IDE](Ide.md): qué se ve, y cómo cambiar la definición desde ahí.
- [Agentes](Mcp.md): qué puede preguntar y hacer un agente de IA.

!!! note "Versiones"
    Esta wiki describe oversight 0.10.0 y el IDE que lo acompaña. Cambiar la definición desde el IDE, los servicios conocidos, los roles de las vistas y
    los enlaces a las herramientas no están en las anteriores.

oversight tiene la [Elastic License 2.0](https://github.com/lambda-orm/oversight/blob/main/LICENSE): podés usarlo, cambiarlo y redistribuirlo, también en producción, pero no ofrecerlo a otros
como servicio administrado.
