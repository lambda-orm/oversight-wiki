# El IDE

![Los servicios de una conexión](img/ide-services.jpg)

## Conseguirlo

- **Web:** la imagen `flaviorita/oversight-ide`, como en [Primeros pasos](GettingStarted.md). `OVERSIGHT_IDE_TARGETS` tiene las direcciones que puede alcanzar.
- **De escritorio**, para Linux, Windows y macOS: en las [releases](https://github.com/lambda-orm/oversight/releases?q=ide-v&expanded=true). Todavía no está firmada: macOS y Windows avisan la
  primera vez.

El menú **oversight** tiene las preferencias (idioma y tema), esta wiki, **Actualización** y acerca de. Actualización busca la última versión: la aplicación de escritorio de Windows y la AppImage la instalan; la web
dice qué imagen tomar.

## Conexiones

El `+` de la barra agrega una: la URL de un oversight y, si lo tenés, la de su `ops` (sin él no hay métricas ni trazas); su token; y el stage. Las conexiones se guardan en tu navegador; el
token, solo en la pestaña, salvo que pidas recordarlo.

Cada conexión es un árbol: su **dominio** (servicios, volúmenes…), su **infraestructura** (sources, observabilidad, redes, hosts…) y sus **vistas**.

## Qué se ve

- **Un servicio:** su estado, iniciar, detener y reiniciar, qué usa, sus métricas, logs, trazas y alertas, a quién necesita, y sus enlaces a Grafana, Kibana…
- **Una vista:** su diagrama, sus servicios, su uso ahora y antes, sus trazas (quién llama a quién) y sus alertas. Con el permiso `layout`, el lápiz de la barra acomoda el diagrama.
- **Abrir un servicio:** desde su pestaña, *Acceso*. Por HTTP (las operaciones de su OpenAPI), SSE, WebSocket o MCP. Su dirección tiene que estar en `OVERSIGHT_IDE_TARGETS`.

## Cambiar la definición

Con una credencial que tenga `admin`, y si oversight puede escribir sus archivos, **todo lo que tiene el YAML se puede agregar, cambiar y quitar acá**.

- **Agregar:** el `+` de cada sección del árbol, que se ve al apuntarla.
- **Cambiar:** el lápiz de cada cosa. Se abre como formulario o como YAML: lo mismo de dos maneras.
- **Un servicio nuevo** empieza de una tarjeta de los [conocidos](Definition.md#servicios-conocidos), o de cero.

![Elegir qué es un servicio nuevo](img/ide-known.jpg)

Al guardar, oversight escribe solo lo que cambió, en su archivo, y supervisa con eso enseguida. Si la definición no se puede cargar así, no cambia nada y dice por qué: por ejemplo, no se quita un servicio que otro
necesita.

Si **Guardar** está apagado, la página dice por qué abajo: el archivo no se puede escribir, o viene con oversight.

## Un source

Su pestaña dice cómo se llega a docker, kubernetes o una máquina, y qué servicios tiene. **Probar** lo intenta sin guardar: dice la versión, los hosts, y cuáles de tus servicios encontró y cuáles no.
