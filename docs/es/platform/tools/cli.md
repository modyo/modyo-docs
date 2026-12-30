---
search: true
---

# Modyo CLI

La Interfaz de Línea de Comandos de Modyo (CLI) es una herramienta basada en dos principios fundamentales: aceleración e integración, implementados a través de los comandos `get` y `push`, respectivamente.

## Beneficios de la CLI de Modyo

- **Trabajo local**: Permite crear widgets de cualquier tamaño o complejidad desde tu entorno local.
- **Almacenamiento en repositorios locales**: Facilita la gestión de widgets y la colaboración con otros desarrolladores mediante sistemas de control de versiones.
- **Reutilización de widgets**: Permite crear un widget una vez y reutilizarlo en múltiples sitios y ocasiones.

## Instalación

Para usar la Línea de Comandos de Modyo, primero debes instalarla globalmente en tu máquina local. Esto habilitará el comando `modyo-cli`, que permite inicializar un proyecto con decisiones arquitectónicas de front-end predefinidas mediante la plantilla base de Modyo o con una experiencia del catálogo de [Dynamic Framework](https://dynamicframework.dev).

Tienes dos opciones para usar el CLI de Modyo:

- Instalación global mediante NPM o Yarn
```bash
$ npm i -g @modyo/cli #via npm
$ yarn global add @modyo/cli #via yarn
```

- Ejecutarlo sin instalación mediante npx

```bash
$ npx @modyo/cli #via npx
$ npx @modyo/cli@latest #via npx - señalando una versión en particular
```


Para comprobar la instalación y confirmar la versión del CLI, ejecuta este comando:

```bash
$ modyo-cli version
@modyo/cli/3.3.0 darwin-arm64v8 node-v21.2.0
```

:::tip Tip
En algunos casos, es necesario recargar el perfil de la terminal o iniciar una nueva sesión para que el comando `modyo-cli` esté disponible.
:::

Modyo ofrece la habilidad de configurar el autocompletado de los comandos del CLI. Para obtener instrucciones sobre cómo configurarlo, ejecuta uno de los siguientes comandos:

```bash
$ modyo-cli autocomplete zsh
# o
$ modyo-cli autocomplete bash
```

## Configuración del Entorno

El siguiente paso es configurar tu proyecto para facilitar la carga de widgets en la plataforma Modyo y su inclusión en las páginas. Aunque puedes especificar todo como parámetros en la llamada `push`, se recomienda definir un conjunto de variables en un archivo `.modyo` en la raíz del proyecto. Este archivo te permitirá especificar atributos como la URL de la cuenta, el sitio donde se alojará y el token de acceso, entre otros.

### Acciones previas

- **Obtener un token de acceso a Modyo**: Para obtener el token, necesitas tener un usuario o [crear uno](/es/platform/core/roles#crear-usuario) con al menos el [rol](/es/platform/core/roles#roles) de `site developer-cli` en los sitios o stages donde desplegarás tu widget. Una vez creado el usuario, puedes [configurarle un token de acceso](/es/platform/core/api#autenticacion). Este token se utilizará para configurar y activar los despliegues en la plataforma.

- **Identificar la aplicación donde publicarás**:
Para obtener el ID de tu aplicación, ve al resumen de tu aplicación. Se recomienda utilizar este valor siempre que sea posible. Si necesitas utilizar el site host, lo encontrarás en la sección general de la configuración de tu aplicación.

### Configuración del archivo .modyo

Después de obtener la información de tu aplicación y generar los tokens requeridos, crea el archivo `.modyo` en la raíz del proyecto, el directorio desde el que ejecutas `modyo-cli`, con los datos correspondientes.

La plantilla base incluye el archivo de ejemplo `.modyo.example`, con las variables requeridas y las opcionales comentadas. Cópialo y completa los valores:

```bash
$ cp .modyo.example .modyo
```

El archivo usa el formato `VARIABLE=valor`, con una variable por línea, y las líneas que empiezan con `#` son comentarios. Por ejemplo:

```bash
# Base URL of your Modyo organization
MODYO_ACCOUNT_URL=https://advocate.modyo.cloud/
# Either the host or the ID where you will deploy your micro frontend (not both)
# MODYO_SITE_HOST=my-site
MODYO_SITE_ID=77
# Token for authorizing the deployment, obtained from Modyo
MODYO_TOKEN=gT0ogW43lSy4nV9cYtc_hH0i_sUNq01q-12ptFzoW8
# Major version of the Modyo platform where the deployment will take place (8, 9 or 10)
MODYO_VERSION=10
# Directory containing the micro frontend bundle
MODYO_BUILD_DIRECTORY=build
# Name to identify your Micro Frontend in Modyo
MODYO_WIDGET_NAME=my-project
# Directive necessary for safely removing some libraries from the liquid parser
MODYO_DISABLE_LIQUID_REGEX=raw
# Habilitar despliegue ZIP para code splitting (opcional)
MODYO_ZIP=true
# Archivo JavaScript de entrada principal para code splitting (opcional, por defecto: main.js)
MODYO_ZIP_ENTRY_JS=main.js
# Archivo CSS de entrada principal para code splitting (opcional, por defecto: main.css)
MODYO_ZIP_ENTRY_CSS=main.css
```

Todas las variables del archivo deben empezar con `MODYO_`. Si el archivo tiene otra variable, el CLI se detiene con un error que lista las variables no soportadas.

:::warning Atención
El archivo `.modyo` contiene tu token de acceso. Agrégalo a `.gitignore` para no incluirlo en tu repositorio; la plantilla base ya lo trae ignorado.
:::

### Descripción de variables

- `MODYO_ACCOUNT_URL` URL del dominio donde se hará el despliegue en Modyo.
- `MODYO_SITE_HOST` Host del sitio donde quieres desplegar el widget. No es necesario si especificas el ID del sitio.
- `MODYO_SITE_ID` ID del sitio donde se hará el despliegue.
- `MODYO_TOKEN` Token de acceso del usuario para los despliegues.
- `MODYO_VERSION` Versión de la plataforma Modyo. Para versiones antiguas es 8 y la actual es 10.
- `MODYO_BUILD_DIRECTORY` Nombre de la carpeta que contiene el resultado del build, como "dist" o "build" según el framework utilizado.
- `MODYO_WIDGET_NAME` Nombre que tendrá el widget después de ser desplegado en la plataforma.
- `MODYO_DISABLE_LIQUID_REGEX` Define una expresión regular para seleccionar archivos que necesitan deshabilitar el uso de Liquid, por ejemplo, archivos de plantillas donde es probable que la definición o el uso de variables colisionen con el uso en Liquid.
- `MODYO_ZIP` Habilita el modo de despliegue ZIP para code splitting. Establecer en `true` para widgets con múltiples archivos (por defecto: `false`).
- `MODYO_ZIP_ENTRY_JS` Especifica el archivo JavaScript de entrada principal al usar despliegue ZIP (por defecto: `main.js`).
- `MODYO_ZIP_ENTRY_CSS` Especifica el archivo CSS de entrada principal al usar despliegue ZIP (por defecto: `main.css`).

:::warning Code splitting en sitios existentes
La carga dinámica de los chunks requiere que la plantilla del custom widget del sitio defina la variable global `resourceBasePath-<id del widget>` (una por widget). Los sitios creados antes de esta funcionalidad deben actualizar su plantilla; consulta [Code splitting](/es/platform/channels/widgets.html#code-splitting).
:::

### Variables de entorno

También puedes definir las mismas variables como variables de entorno, con o sin archivo `.modyo`. Es la forma recomendada en integración continua (CI): guarda el token como secreto en tu plataforma de CI y exponlo como `MODYO_TOKEN` en el paso que ejecuta `modyo-cli push`.

Desde la versión 3.6.0 del CLI, cuando un mismo valor viene de más de una fuente, el CLI usa este orden de prioridad:

1. La opción en la línea de comandos, por ejemplo `--site-id`.
2. El archivo `.modyo`, o `.env` si no hay `.modyo`.
3. Las variables de entorno.

:::warning Atención
Los valores del archivo reemplazan a las variables de entorno con el mismo nombre. Si un archivo `.modyo` o `.env` queda en el directorio de trabajo de tu CI, sus valores se imponen sobre los secretos que configuraste.

En versiones anteriores a la 3.6.0, la prioridad entre estas dos fuentes es la inversa: las variables de entorno se imponen sobre los valores del archivo `.env`.
:::

### Migración desde .env

El archivo `.env` sigue funcionando por compatibilidad, pero está deprecado desde la versión 3.6.0 del CLI y se retirará en una versión futura. Cuando el CLI lo usa, muestra esta advertencia:

```
.env file is deprecated and will be removed in future versions. Please use .modyo instead.
```

El CLI trata los dos archivos de forma distinta:

- Si existen `.modyo` y `.env`, el CLI usa solo `.modyo` e ignora `.env`, sin advertencia.
- En `.env`, el CLI ignora las variables que no empiezan con `MODYO_` y muestra una advertencia con su lista. En `.modyo`, esas variables detienen el comando con un error.

Para migrar, renombra `.env` a `.modyo` y deja en él solo las variables que empiezan con `MODYO_`. Si tu proyecto usa `.env` para otras herramientas, como las variables `VITE_` de Vite, mantén ese archivo para ellas y mueve las variables `MODYO_` a `.modyo`.

## Inicialización de un Nuevo Proyecto

La forma más rápida y fácil de crear tu primer widget es utilizando la plantilla base en React de nuestro framework mediante el comando `get`.

```bash
$ modyo-cli get dynamic-react-vite-base-template my-project-name
```
Esto inicializa un proyecto funcional para comenzar un nuevo desarrollo.

Modyo tiene también un conjunto de plantillas de experiencias financieras que agilizan aún más el desarrollo de soluciones en el ámbito de la banca digital e industria financiera. Puedes encontrar información sobre estas experiencias y cómo obtener sus plantillas en la sección [Experiencias](https://dynamicframework.dev) de la documentación de [Dynamic Framework](https://dynamicframework.dev).

:::tip Tip
Todas las plantillas de [Dynamic Framework](https://dynamicframework.dev) tienen un archivo README con información sobre sus requisitos y uso.
:::

Una organización puede, también, crear sus propias plantillas para personalizar el proceso de inicialización. Para obtener una plantilla personalizada, utiliza la opción `organization`.

```bash
$ modyo-cli get --organization=myOrganization my-custom-template-repo my-project-name
```
A partir de este punto, tienes ya un proyecto funcional y puedes obtener sus dependencias y ejecutar el servidor integrado.

```bash
$ cd my-project-name
$ npm install
$ npm run start
```
En un navegador web visita [`http://localhost:8081/`](http://localhost:8081/) para ver el proyecto inicializado.


## Comandos del CLI
Los comandos disponibles en el CLI de Modyo y la descripción de cada una de sus opciones, son:

### `modyo-cli (-v|--version|version)`
Imprime la versión de `modyo-cli`.

```bash
$ modyo-cli (-v|--version|version)
@modyo/cli/3.3.0 darwin-arm64v8 node-v21.2.0
```

### `modyo-cli help`
Muestra ayuda contextual del comando indicado.

```bash
USAGE
  $ modyo-cli help [COMMAND]

ARGUMENTS
  autocomplete Display autocomplete installation instructions
  get          Pull a widget from our catalog into a new directory
  help         Display help for modyo-cli
  push         Push widget to Modyo platform
```

### `modyo-cli autocomplete`

Muestra instrucciones de autocompletado, en caso de configurarse la opción.

```bash
USAGE
  $ modyo-cli autocomplete [SHELL]

ARGUMENTS
  SHELL       shell type

OPTIONS
  -r, --refresh-cache   Refresh cache (ignores displaying instructions)

EXAMPLE
  $ modyo-cli autocomplete
  $ modyo-cli autocomplete bash
  $ modyo-cli autocomplete zsh
  $ modyo-cli autocomplete --refresh-cache
```

### `modyo-cli get`

El comando `get` se usa para obtener una plantilla de widget de nuestro [catálogo de experiencias](https://dynamicframework.dev) utilizando un token proporcionado por Modyo.

```bash
USAGE
  $ modyo-cli get NAME [DIRECTORY]

ARGUMENTS
  NAME       The name of the widget
  DIRECTORY  Name of directory to init

OPTIONS
  -f, --force        Override folder if exist
  -h, --help         Output usage information
  -o, --organization [default: modyo] Github organization
  -x, --no-install   Don't install packages

EXAMPLE
  $ modyo-cli get name [directory]
```

### `modyo-cli push`

Integra un widget escrito en Vue al sitio seleccionado de Modyo Platform.

```bash
USAGE
  $ modyo-cli push NAME

ARGUMENTS
  NAME  The name of the widget

OPTIONS
  -b, --build-command=build-command      [default: build] Build command in package.json
  -d, --build-directory=build-directory  [default: dist] Build directory path
  -h, --help                             Output usage information
  -i, --site-id=site-id                  Id of the site where the widget will be pushed
  -l, --disable-liquid                   Disable Liquid
  -n, --site-host=site-host              Host of the site where the widget will be pushed
  -p, --publish                          Force widget publication
  -t, --token=token                      (required) Modyo Api token
  -u, --account-url=account-url          (required) URL of your Modyo account ex("https://account.modyo.com")
  -v, --version=9|10                      [default: 10] Version of Modyo platform

EXAMPLE
  $ modyo-cli push <NAME>

```

### `modyo-cli preview`

El comando `preview` te permite previsualizar un widget localmente para depurar su código en un entorno local antes de publicarlo.

#### Requisitos

Para utilizar el comando `preview`, asegúrate de cumplir con los siguientes requisitos:

- Una sesión de administrador activa en el navegador, sobre la misma cuenta de Modyo. El comando abre la vista previa en tu navegador por defecto, y esa URL exige sesión de administrador: si no la hay, te lleva al login del panel en lugar de mostrar el widget. Ni la configuración del CLI ni el servidor local reemplazan este requisito.
- La [configuración del CLI](/es/platform/tools/cli.html#configuracion-del-entorno), en un archivo `.modyo` o en variables de entorno. Los campos `MODYO_ACCOUNT_URL`, `MODYO_SITE_HOST` o `MODYO_SITE_ID` y `MODYO_TOKEN` son requeridos.
- Un servidor local en ejecución con el widget que deseas previsualizar.

#### Pasos para previsualizar un widget

Una vez tengas la configuración del CLI lista, tu sesión de administrador abierta y tu proyecto funcionando en el servidor local, sigue estos pasos:

- Abre una nueva ventana de terminal.
- Ejecuta el comando `modyo-cli preview`.

:::warning Importante

Para visualizar un cambio, debes refrescar manualmente tu web app. Haz click en **Recargar** para cargar los cambios.

:::

#### Variables predeterminadas

Modyo usa variables predeterminadas para la previsualización de widgets, puedes modificarlas según requieras. Las variables predefinidas son:

- `MODYO_LOCAL_PORT`: Puerto del servidor local (por defecto: `8080`)
- `MODYO_LOCAL_DOM_ID`: El ID del elemento contenedor del widget (por defecto: `widgetName`)
- `MODYO_LOCAL_ENTRY_JS`: El archivo JavaScript principal (por defecto: `main.js`)
- `MODYO_LOCAL_MODULE`: Carga el archivo de entrada como ES module (por defecto: `false`)

Cada variable tiene su opción equivalente en la línea de comandos, y la opción tiene precedencia sobre el archivo `.modyo` y las variables de entorno:

```bash
USAGE
  $ modyo-cli preview -t <value> -u <value> [-h] [-v 8|9|10] [-i <value> | -n <value>] [-p <value>] [-s <value>] [-j <value>] [-m]

FLAGS
  -h, --help                 Output usage information
  -i, --site-id=<value>      [env: MODYO_SITE_ID] Id of the site where the widget will be previewed
  -j, --entry-js=<value>     [default: main.js, env: MODYO_LOCAL_ENTRY_JS] Entry JS file of the widget
  -m, --module               [env: MODYO_LOCAL_MODULE] Load entry JS as an ES module (type="module")
  -n, --site-host=<value>    [env: MODYO_SITE_HOST] Host of the site where the widget will be previewed
  -p, --port=<value>         [default: 8080, env: MODYO_LOCAL_PORT] Deploy port local widget running
  -s, --dom-id=<value>       [default: widgetName, env: MODYO_LOCAL_DOM_ID] Container id of the widget
  -t, --token=<value>        (required) [env: MODYO_TOKEN] Modyo Api token
  -u, --account-url=<value>  (required) [env: MODYO_ACCOUNT_URL] URL of your Modyo account ex("https://account.modyo.com")
  -v, --version=<option>     [default: 9, env: MODYO_VERSION] Version of Modyo platform <options: 8|9|10>

EXAMPLE
  $ modyo-cli preview -p 5173 -j main.js -m
```

#### Previsualizar un widget que se carga como ES Module

Por defecto, la vista previa inserta tu archivo de entrada con el atributo `defer`. Un proyecto que compila a ES modules, como la plantilla base en React con Vite, no arranca así y la vista previa queda vacía.

Con la opción `-m` (o `MODYO_LOCAL_MODULE=true`) el script se inserta con `type="module"`. Es el equivalente local de la opción **Cargar como Módulo ES (Experimental)** de los widgets instanciados en una página, descrita en [Carga como ES Module](/es/platform/channels/widgets.html#carga-como-es-module).

:::warning Atención
El modo módulo viaja en la URL que abre el comando y la barra de la vista previa no lo conserva: al cambiar cualquier opción de la barra o hacer click en **Recargar**, el widget vuelve a cargarse con `defer`. Para recuperarlo, vuelve a ejecutar `modyo-cli preview -m`.
:::

#### Opciones de la barra de la vista previa

La vista previa se abre dentro de tu sitio, con la barra de la vista previa en el borde de la ventana. Para un widget local, la barra ofrece:

- **Templates**: elige si el widget se monta sobre las plantillas **Publicada** o **Editable** del sitio.
- **Snippets globales**: el mismo conmutador **Publicada** / **Editable** para los snippets globales.
- **Layout**: elige el layout del sitio con el que se monta el widget; por defecto es `base`. La lista se arma con los layouts del conjunto de plantillas seleccionado en **Templates**, así que cambia al pasar de publicadas a editables. Si el layout elegido no existe en el conjunto activo, la vista previa vuelve a `base`.
- **Puerto**, **Mount DOM element** y **Entry JS**: los mismos valores del comando, editables sin volver a la terminal.
- **Recargar**, **Compartir** y **Salir**: vuelve a cargar la vista previa con las opciones elegidas, copia su URL para compartirla, o sal de la vista previa.

Un widget local no ofrece las opciones **SDK de contenido** ni **Navegación**, ni el botón **Editar widget**, porque su código vive en tu proyecto y no en la plataforma.

#### Chrome bloquea la carga del widget local

La vista previa se abre en tu sitio, con su dominio HTTPS, y desde ahí carga el archivo de entrada de tu widget en `http://localhost:<puerto>`. Chrome trata esa solicitud como el acceso de un sitio público a otra app de tu equipo, y solo la deja pasar si le das permiso a ese sitio.

Si el sitio no tiene el permiso, la vista previa se abre pero el widget no aparece, y la consola del navegador muestra un error similar a este:

```text
Access to script at 'http://localhost:8080/main.js' from origin 'https://mi-cuenta.modyo.cloud' has been blocked by CORS policy: Permission was denied for this request to access the `loopback` address space.
```

Para dar el permiso:

1. Al abrir la vista previa, Chrome puede pedirte que el sitio acceda a otros servicios y apps de tu dispositivo. Acepta esa solicitud.
1. Si la rechazaste o no aparece, haz click en el icono a la izquierda de la URL (**Ver la información del sitio**). Si el permiso **Apps en el dispositivo** está en la lista, actívalo. Si no está, haz click en **Configuración de sitios** y, en **Apps en el dispositivo**, elige **Permitir**.
1. Vuelve a cargar la página para que Chrome aplique el cambio.

El permiso se otorga al dominio en el que se abre la vista previa, no a `localhost`. Ya sea que aceptes la solicitud de Chrome o lo permitas desde la configuración del sitio, queda guardado para ese dominio y no tienes que repetirlo en cada vista previa.

:::tip Tip
Los nombres de estos pasos son los de Chrome en español latinoamericano. Si Chrome está en español de España, busca **Ver información del sitio**, **Ajustes de los sitios web** y **Aplicaciones en el dispositivo**.
:::

## Code Splitting

Los [widgets](/es/platform/channels/widgets.html#widgets) te permiten desarrollar funcionalidades complejas en tus aplicaciones web de Modyo, incrementando así la funcionalidad de tus sitios.

Sin embargo, al incluir librerías externas o incrementar la complejidad de un widget, puedes enfrentar tiempos de carga excesivos o exceder los límites de tamaño establecidos para los widgets en Modyo, lo que afecta negativamente tanto la experiencia de desarrollo como la del usuario.

La técnica de _code splitting_ te permite dividir el código de tus widgets en componentes que se cargan bajo demanda o en paralelo, resolviendo estos problemas. Los beneficios de code splitting incluyen:

- Reducción significativa en el tiempo de carga inicial (hasta 99% menor bundle inicial).
- Tiempo de Interacción (TTI) más rápido y mejores Core Web Vitals.
- Eliminación de restricciones en el tamaño de los widgets.
- Mejor estrategia de caché para código vendor y personalizado.
- Mejora en el rendimiento general y la experiencia del usuario.

### Cómo funciona code splitting en Modyo

Code splitting divide tu widget en múltiples archivos:
- **Entry point** (`main.js`): Un archivo pequeño (típicamente 4-10 KB) que se carga inmediatamente.
- **Chunks**: Archivos más grandes que contienen el código principal de la aplicación, cargados asincrónicamente.
- **Archivo CSS** (`main.css`): Los estilos propios del widget, que la plataforma publica como el CSS del widget.

El entry point configura el entorno de ejecución y luego importa dinámicamente el código principal de la aplicación, permitiendo que el navegador comience a renderizar más rápido mientras el resto de la aplicación se carga en segundo plano.

### Cuándo usar code splitting

Code splitting agrega configuración al build y al despliegue del widget, por lo que conviene aplicarlo solo cuando el beneficio la compensa. Responde estas preguntas en orden:

1. **¿El widget usa todo su código en la carga inicial?** Si es así, code splitting no reduce lo que el navegador descarga al abrir la página: mantén un único archivo de entrada. Si no, sigue con la pregunta 2.
2. **¿Las partes que no se usan al inicio tienen un peso relevante?** Por ejemplo, pantallas o pestañas secundarias, modales pesados, funcionalidades opcionales o librerías que solo usa una sección. Si pesan pocos kilobytes, la solicitud adicional y la configuración no compensan. Si tienen un peso relevante, sigue con la pregunta 3.
3. **¿Puedes cargar el widget como módulo ES en las páginas donde lo instancias?** El build de Vite de esta guía genera módulos ES, que no admiten la [carga síncrona](/es/platform/channels/widgets.html#carga-sincrona). Si el widget necesita carga síncrona, no uses esta configuración. Si puede cargarse de forma asíncrona como módulo ES, sigue con la pregunta 4.
4. **¿Los sitios donde despliegas el widget fueron creados antes de que existiera code splitting?** Si es así, actualiza su plantilla **custom_widget** antes de desplegar, como se indica en [Requisito de la plantilla en sitios existentes](/es/platform/channels/widgets.html#requisito-de-la-plantilla-en-sitios-existentes). Luego implementa code splitting con los pasos de esta sección.

### Requisitos para code splitting

Para implementar code splitting en widgets de Modyo, necesitas:

1. **Herramienta de build con soporte de imports dinámicos**: La plantilla de referencia usa Vite. También puedes usar Webpack 5 o superior.
2. **Múltiples archivos de salida**: Tu build debe generar un archivo de entrada principal y uno o más chunks.
3. **Resolución de rutas en tiempo de ejecución**: El widget debe resolver la URL de sus chunks en tiempo de ejecución a partir de la variable que define la plataforma, descrita en [Integración con la plataforma](#integracion-con-la-plataforma).
4. **Despliegue ZIP**: Todos los archivos deben empaquetarse y desplegarse juntos usando el flag `--zip`.
5. **Carga como módulo ES (con Vite)**: El `main.js` que genera Vite es un módulo ES, por lo que el widget debe cargarse con la opción **Cargar como Módulo ES (Experimental)** en cada página donde lo instancies.

### Integración con la plataforma

Modyo proporciona información en tiempo de ejecución sobre dónde están alojados los assets del widget a través de una variable global. Esto permite que tu widget cargue chunks desde la ubicación CDN correcta independientemente del entorno (desarrollo, staging, producción).

La plantilla **custom_widget** del sitio define la siguiente variable antes de cargar tu widget. Los sitios creados antes de que existiera code splitting deben agregarla manualmente, como se indica en [Requisito de la plantilla en sitios existentes](/es/platform/channels/widgets.html#requisito-de-la-plantilla-en-sitios-existentes):

```javascript
window['resourceBasePath-{​{widget.wid}}'] = "https://site.com/widget_manager/{​{widget.wid}}/{​{widget.version}}/";
```

Tu widget debe usar esta variable para resolver la URL de sus chunks. Con Vite lo hace el plugin `@dynamic-framework/vite-plugin-transform-dynamic-imports` y con Webpack, el archivo `public-path.js` que configura el public path del bundler.

### Implementando code splitting con Vite

La [plantilla de referencia](#implementacion-de-referencia) usa Vite. Para un widget basado en Vite, sigue estos pasos:

#### 1. Instalar el plugin de imports dinámicos

```bash
npm install --save-dev @dynamic-framework/vite-plugin-transform-dynamic-imports
```

El plugin reescribe los imports de `main.js` hacia sus chunks para que se resuelvan desde la carpeta del widget en Modyo, a partir de la variable `resourceBasePath` del widget, y no desde la raíz del dominio.

#### 2. Configurar la salida del build

En `vite.config.ts`, agrega el plugin y configura la salida del build:

```typescript
import react from '@vitejs/plugin-react';
import transformDynamicImports from '@dynamic-framework/vite-plugin-transform-dynamic-imports';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    react(),
    transformDynamicImports(),
  ],
  build: {
    cssCodeSplit: false,
    assetsDir: '',
    rollupOptions: {
      output: {
        format: 'es',
        entryFileNames: 'main.js',
        chunkFileNames: '[name].[hash].chunk.js',
        assetFileNames: (assetInfo) => (
          assetInfo.name?.endsWith('.css') ? 'main.css' : '[name].[ext]'
        ),
        manualChunks(id) {
          if (id.includes('@dynamic-framework/ui-react')) {
            return 'dynamic-ui-react';
          }
          if (id.includes('/node_modules/') || id.includes('vite/preload-helper')) {
            return 'vendor';
          }
          if (/\/src\/(config|shared|locales)\//.test(id)) {
            return 'app-shared';
          }
          return undefined;
        },
      },
    },
  },
});
```

Cada opción cumple una función:

- `format: 'es'`: El plugin necesita la salida en formato ES para reescribir los imports. Con `iife` no se generan chunks ni `import()`.
- `entryFileNames` y `assetFileNames`: Generan `main.js` y `main.css`, los archivos de entrada que el CLI usa por defecto en el despliegue ZIP.
- `cssCodeSplit: false`: Reúne los estilos del widget en un único `main.css`, el archivo que la plataforma publica como el CSS del widget.
- `chunkFileNames`: Nombra cada chunk con un hash de su contenido y el sufijo `.chunk.js`.
- `manualChunks`: Saca del archivo de entrada el código compartido, como se explica en el paso siguiente.

#### 3. Separar el código compartido con manualChunks

Ningún chunk debe importar `main.js`. Un `import()` dinámico se puede reescribir en tiempo de ejecución, pero un import estático no. Si un chunk necesita código que quedó en el archivo de entrada, como React, tu librería de componentes o un módulo de configuración que también usa el arranque, el plugin lo apunta a la URL publicada del widget. Fuera de la versión publicada, como en el modo **Vista previa** de una página, esa URL no garantiza un único archivo de entrada y el widget puede terminar con varias copias de React.

La función `manualChunks` del paso anterior agrupa el código compartido en tres chunks:

| Chunk | Contenido |
| --- | --- |
| `vendor` | Las dependencias de `node_modules` y el helper de precarga de Vite. |
| `dynamic-ui-react` | La librería de componentes de Dynamic Framework. Su condición va primero porque su ruta también contiene `/node_modules/`. |
| `app-shared` | El código transversal del widget (`src/config/`, `src/shared/` y `src/locales/`), que usan tanto el arranque como las secciones que se cargan bajo demanda. |

Ajusta las rutas de `app-shared` a la estructura de tu proyecto: todo módulo que use el código de arranque y también una sección que se carga bajo demanda debe quedar en alguno de estos chunks. No necesitas un chunk por cada dependencia; lo importante es que el archivo de entrada no conserve código compartido.

La condición de `vendor` incluye todas las dependencias de `node_modules`, también las que solo usa una sección que se carga bajo demanda. Como el arranque necesita React desde ese chunk, el navegador descarga `vendor` completo al abrir el widget. Si una librería pesada solo la usa una sección que se carga bajo demanda, dale su propio chunk con una condición antes de la de `vendor`, por ejemplo `if (id.includes('/node_modules/chart.js/')) return 'charts';`. Así, el navegador la descarga recién cuando carga esa sección.

#### 4. Cargar secciones bajo demanda

Usa `import()` para las partes del widget que no se necesitan en la carga inicial. En React, combina `lazy` con `Suspense`:

```tsx
import { lazy, Suspense } from 'react';

const SettingsPage = lazy(() => import('./pages/SettingsPage'));

export default function App() {
  return (
    <Suspense fallback={<p>Cargando…</p>}>
      <SettingsPage />
    </Suspense>
  );
}
```

Cada `import()` genera un chunk propio. Para mostrar un mensaje si la descarga de un chunk falla, revisa [Manejo de errores en la carga de chunks](#manejo-de-errores-en-la-carga-de-chunks).

#### 5. Cargar el widget como módulo ES

En cada página donde instancies el widget, selecciónalo en la vista de edición de la página y marca la opción **Cargar como Módulo ES (Experimental)** en el panel de propiedades, como se describe en [Carga como ES Module](/es/platform/channels/widgets.html#carga-como-es-module). Mantén la carga asíncrona: con **Carga síncrona (Experimental)**, el código del widget queda dentro de una función y no admite la sintaxis de módulos.

Para la vista previa local con el CLI, usa la opción `-m`, descrita en [Previsualizar un widget que se carga como ES Module](#previsualizar-un-widget-que-se-carga-como-es-module).

### Implementando code splitting con Webpack

Si tu widget usa Webpack, sigue estos pasos:

#### 1. Crear un archivo de configuración de public path

Crea un archivo `src/public-path.js` (JavaScript plano, no TypeScript):

```javascript
// eslint-disable-next-line no-undef
__webpack_public_path__ = process.env.NODE_ENV === 'development'
  ? '/'
  : window['resourceBasePath-{​{widget.wid}}'];
```

Este archivo debe ser importado **primero** en tu entry point, antes de cualquier otra importación.

#### 2. Actualizar tu entry point

Modifica tu `src/index.tsx` (o `index.js`) para cargar la aplicación principal de forma lazy:

```typescript
// DEBE SER LA PRIMERA IMPORTACIÓN
import './public-path';

// Importar CSS sincrónicamente (asegura que los estilos carguen inmediatamente)
import './styles/base.scss';

// Cargar la aplicación principal de forma lazy
import('./bootstrap')
  .then(() => console.log('App cargada exitosamente'))
  .catch((error) => console.error('Error cargando app:', error));
```

Para mostrar un mensaje al usuario en lugar de solo registrar el error en la consola, revisa [Manejo de errores en la carga de chunks](#manejo-de-errores-en-la-carga-de-chunks).

#### 3. Crear un archivo bootstrap

Crea `src/bootstrap.tsx` con la inicialización principal de tu aplicación:

```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Inicializar React
const root = ReactDOM.createRoot(
  document.getElementById('widgetName') as Element
);

root.render(<App />);
```

#### 4. Configurar la salida de Webpack

Asegúrate de que tu configuración de Webpack **no** incluya un `publicPath` hardcodeado:

```javascript
// .config/webpack.config.js
module.exports = {
  output: {
    path: path.resolve(__dirname, '../build'),
    filename: '[name].js',
    chunkFilename: '[name].[contenthash:8].chunk.js',
    // ⚠️ NO establecer publicPath aquí
  },
  optimization: {
    splitChunks: {
      chunks: 'initial',
      cacheGroups: {
        defaultVendors: {
          test: /[\\/]node_modules[\\/]/,
          name: 'app-modules',
        },
      },
    },
  },
};
```

### Comandos de CLI para code splitting

Al desplegar un widget con code splitting, debes usar el flag `--zip` para empaquetar todos los archivos juntos:

```bash
# Despliegue básico con ZIP
modyo-cli push --zip

# Especificar entry points personalizados
modyo-cli push --zip --zip-entry-css=main.css --zip-entry-js=main.js

# Desplegar y publicar inmediatamente
modyo-cli push --zip -p
```

#### Opciones disponibles

- `--zip` o `-z`: Empaqueta el bundle del widget como un archivo ZIP (requerido para code splitting).
- `--zip-entry-css`: Especifica el archivo CSS principal (por defecto: `main.css`).
- `--zip-entry-js`: Especifica el archivo JavaScript principal (por defecto: `main.js`).

#### Usando variables de entorno

Alternativamente, puedes configurar estas opciones en tu archivo `.modyo` o como variables de entorno para evitar pasar flags cada vez:

```bash
MODYO_ZIP=true
MODYO_ZIP_ENTRY_JS=main.js
MODYO_ZIP_ENTRY_CSS=main.css
```

Con estas variables de entorno configuradas, puedes simplemente ejecutar:

```bash
modyo-cli push
```

:::warning Importante
El flag `--zip` (o `MODYO_ZIP=true` en `.modyo`) es **obligatorio** para widgets con code splitting. Sin él, solo se subirá el archivo main.js, y los chunks fallarán al cargar en producción.
:::

### Estructura de salida del build

Después de compilar un widget con la configuración de Vite de esta guía, el directorio de build (`dist/` por defecto) debe verse similar a esto:

```
dist/
├── main.js                          # Archivo de entrada: monta la app y carga los chunks
├── main.css                         # Estilos del widget
├── vendor.[hash].chunk.js           # Dependencias de node_modules
├── dynamic-ui-react.[hash].chunk.js # Librería de componentes
├── app-shared.[hash].chunk.js       # Código compartido del widget
└── [Página].[hash].chunk.js         # Un chunk por cada import()
```

Con Webpack, los nombres de los archivos dependen de las opciones `filename` y `chunkFilename` de tu configuración. En ambos casos, el CLI sube como chunks del widget los archivos `js`, `css`, `map` y `wasm` adicionales a los de entrada.

### Verificando que code splitting funciona

Después de desplegar tu widget, verifica que funciona correctamente:

1. **Abre las DevTools del navegador** y ve a la pestaña Network.
2. **Recarga la página** que contiene tu widget.
3. **Revisa el waterfall**:
   - `main.js` debe cargar primero (archivo pequeño, 4-10 KB).
   - El archivo CSS del widget debe cargar junto con la página.
   - Los chunks (`*.chunk.js`) deben cargar poco después, todos desde la misma carpeta del widget.
4. **Revisa la Consola** para cualquier mensaje de error relacionado con la carga de chunks.

### Problemas comunes y soluciones

#### Los chunks retornan errores 404

**Causa**: El widget no resuelve la URL de sus chunks en tiempo de ejecución.

**Solución**:
- Verifica que la variable `resourceBasePath-<id del widget>` esté definida en el HTML de la página. Si no lo está, actualiza la plantilla del sitio como se indica en [Requisito de la plantilla en sitios existentes](/es/platform/channels/widgets.html#requisito-de-la-plantilla-en-sitios-existentes).
- Con Vite, verifica que `transformDynamicImports()` esté en los plugins de `vite.config.ts` y que la salida use `format: 'es'`.
- Con Webpack, verifica que `public-path.js` se importe **primero** en tu entry point.
- Asegúrate de haber desplegado con el flag `--zip`.

#### El widget no carga y la consola muestra un error de sintaxis

**Causa**: El `main.js` que genera Vite es un módulo ES y la página lo está cargando como un script tradicional o con carga síncrona. La consola muestra errores como `Cannot use import statement outside a module` o `await is only valid in async functions and the top level bodies of modules`.

**Solución**: En cada página donde instancies el widget, marca la opción **Cargar como Módulo ES (Experimental)** y mantén la carga asíncrona. Revisa el paso 5 de [Implementando code splitting con Vite](#implementando-code-splitting-con-vite).

#### El widget funciona publicado pero falla en la vista previa

**Causa**: Un chunk importa `main.js`, por lo que la página puede ejecutar más de una copia del archivo de entrada y de React. La consola muestra errores como `Minified React error #321` o `NotFoundError: Failed to execute 'removeChild' on 'Node'`, y los mensajes que registra el archivo de entrada aparecen más de una vez.

**Solución**: Mueve el código compartido a los chunks de `manualChunks`, como se indica en el paso 3 de [Implementando code splitting con Vite](#implementando-code-splitting-con-vite). Para identificar los chunks que importan el archivo de entrada, revisa la advertencia `chunk(s) import the entry` del plugin al ejecutar el build, o ejecuta este comando, que no debe listar ningún archivo:

```bash
grep -l widget_manager dist/*.chunk.js
```

#### Los estilos cargan tarde (FOUC - Flash of Unstyled Content)

**Causa**: Con Webpack, los estilos se importan en `bootstrap.tsx`, que se carga bajo demanda, en lugar del archivo de entrada.

**Solución**: Mueve todas las importaciones de CSS a `index.tsx` (entry point), no a `bootstrap.tsx`. Con la configuración de Vite de esta guía no necesitas mover las importaciones: `cssCodeSplit: false` reúne en `main.css` todos los estilos del widget, incluidos los que importan las secciones que se cargan bajo demanda. Si usas Vite y faltan los estilos de esas secciones, comprueba que `cssCodeSplit: false` siga en `vite.config.ts`.

#### El widget falla silenciosamente después del despliegue

**Causa**: Falta el flag `--zip` durante el despliegue.

**Solución**: Redesplegar usando `modyo-cli push --zip`.

### Recomendaciones de rendimiento

- **Analizar la composición del bundle**: Usa una herramienta como rollup-plugin-visualizer con Vite o webpack-bundle-analyzer con Webpack para identificar dependencias grandes.
- **Dividir por rutas**: Para widgets multi-página, carga componentes de ruta de forma lazy.
- **Monitorear métricas**: Rastrea First Contentful Paint (FCP) y Time to Interactive (TTI).
- **Tamaños objetivo del bundle**:
  - Entry point: < 10 KB
  - CSS total: < 100 KB (gzipped)
  - Chunk principal: < 500 KB (gzipped)

### Manejo de errores en la carga de chunks

La descarga de un chunk puede fallar, por ejemplo, por una conexión inestable, por una extensión del navegador que bloquea contenido o por un despliegue incompleto. Si el widget no maneja ese error, queda vacío o a medio renderizar y el usuario no recibe ningún aviso.

Envuelve las secciones que se cargan bajo demanda en un error boundary que muestre un mensaje y permita recargar la página. La plantilla de referencia usa `DErrorBoundary` de Dynamic UI:

```tsx
import { DErrorBoundary } from '@dynamic-framework/ui-react';
import { lazy, Suspense } from 'react';

const SettingsPage = lazy(() => import('./pages/SettingsPage'));

function ChunkError() {
  return (
    <div role="alert">
      <p>No pudimos cargar esta sección.</p>
      <button type="button" onClick={() => window.location.reload()}>
        Recargar
      </button>
    </div>
  );
}

export default function App() {
  return (
    <DErrorBoundary
      fallback={() => <ChunkError />}
      onError={(error) => console.error('Error al cargar una sección', error)}
    >
      <Suspense fallback={<p>Cargando…</p>}>
        <SettingsPage />
      </Suspense>
    </DErrorBoundary>
  );
}
```

Ten en cuenta estas recomendaciones:

- **Ofrece recargar la página, no reintentar el renderizado**: React conserva el resultado de `lazy`, incluido el error, así que volver a renderizar el mismo componente no descarga el chunk otra vez.
- **Ubica el error boundary cerca de la sección**: Así, si falla un chunk, el resto del widget sigue funcionando.
- **Registra el error**: Usa `onError` para enviar el error a tu herramienta de monitoreo y detectar fallas en producción.
- **No dejes el contenedor vacío si falla el arranque**: Con Webpack, el `import('./bootstrap')` del archivo de entrada también puede fallar. En el `.catch`, muestra un mensaje en el contenedor del widget además de registrar el error:

```typescript
import('./bootstrap').catch((error) => {
  console.error('Error cargando app:', error);
  const container = document.getElementById('widgetName');
  if (container) {
    container.textContent = 'No pudimos cargar este contenido. Recarga la página para intentarlo de nuevo.';
  }
});
```

### Pruebas antes de producción

Antes de publicar un widget con code splitting, comprueba que funciona en la plataforma y no solo en tu entorno local:

1. **Revisa el build**: Comprueba que el directorio de build contiene el archivo de entrada, el CSS y los chunks esperados, y que el archivo de entrada se mantiene pequeño. Con Vite, el build no debe mostrar la advertencia `chunk(s) import the entry` y el comando `grep -l widget_manager dist/*.chunk.js` no debe listar ningún archivo.
2. **Despliega sin publicar**: Ejecuta `modyo-cli push --zip` sin la opción `-p` y abre en [modo vista previa](/es/platform/core/#modos-de-vista-previa) una [página](/es/platform/channels/pages.html) que use el widget. En la barra de la vista previa, abre el menú **Widgets** y cambia el widget de **Publicada** a **Editable** y haz click en **Refrescar** para aplicar la selección: por defecto, la vista previa carga la versión publicada de cada widget y no la que acabas de subir. El widget debe cargar una sola vez y sin errores en la consola.
3. **Simula una red lenta**: En la pestaña Network de las DevTools del navegador, limita la velocidad de la conexión y recarga la página. Los indicadores de carga de `Suspense` deben mostrarse mientras se descargan los chunks.
4. **Simula la falla de un chunk**: En las DevTools, bloquea la URL del chunk de una sección que se carga con `lazy` dentro del error boundary y recarga la página. Si esa sección no se muestra al inicio, ábrela para que el navegador intente descargar el chunk. El widget debe mostrar el mensaje de error en lugar de quedar vacío. No bloquees los chunks que necesita el arranque, como `vendor`, `dynamic-ui-react` o `app-shared` en la configuración de Vite de esta guía: sin ellos el widget no alcanza a montarse ni a mostrar el error boundary.
5. **Prueba con y sin caché**: Recarga la página con la caché desactivada y luego con la caché activa, para revisar la primera visita y las siguientes.
6. **Compara los tamaños**: Revisa los tamaños del build contra los objetivos de [Recomendaciones de rendimiento](#recomendaciones-de-rendimiento).
7. **Prueba en los navegadores de tus usuarios**: Incluye los navegadores y dispositivos móviles que soporta tu sitio.
8. **Verifica después de publicar**: Publica el widget y repite la revisión de [Verificando que code splitting funciona](#verificando-que-code-splitting-funciona) en el sitio publicado.

### Implementación de referencia

Modyo proporciona una plantilla de referencia con code splitting ya configurado. Usa la rama `feat/with-chunks`:

```bash
modyo-cli get dynamic-react-vite-base-template@feat/with-chunks my-widget
```

Esta plantilla incluye:
- Configuración de Vite con `manualChunks` y salida en formato ES
- Reescritura de imports dinámicos con `@dynamic-framework/vite-plugin-transform-dynamic-imports`
- Patrón de lazy loading con `Suspense` y error boundary
- Un único `main.css` para los estilos del widget
- Pruebas que fallan si algún chunk importa `main.js`

**Repositorio en GitHub**: [dynamic-react-vite-base-template](https://github.com/dynamic-framework/dynamic-react-vite-base-template) (rama: `feat/with-chunks`)

El archivo `docs/code-splitting.md` del repositorio explica en detalle por qué `manualChunks` es obligatorio y cómo detectar los chunks que importan el archivo de entrada. Si tu widget no necesita code splitting, usa la rama `master` de la plantilla, que genera un único `main.js`.

## Despliegue
Una vez terminado widget, puedes prepararlo para su publicación con el comando `build`.

Este comando realizará las acciones necesarias para preparar tu widget para producción, incluyendo la limpieza y minificación de los archivos finales:

```bash
$ npm run build
```

Para enviarlo a Modyo, utiliza el comando `push`. Este comando utiliza tus configuraciones para seleccionar un sitio o stage de destino y comprobar si el widget ya existe en Modyo. Según el caso, lo creará o lo actualizará en la plataforma.

```bash
$ modyo-cli push
```

Puedes publicar de forma inmediata el micro-frontend en la plataforma utilizando el parámetro `-p`.

```bash
$ modyo-cli push -p
```

:::warning Atención
El usuario dueño del token debe tener un rol de [site reviewer o admin](/es/platform/core/roles#roles) en el sitio en el cual estás desplegando el widget para que se pueda realizar la publicación correctamente.
:::

Una vez que un widget está desplegado y publicado en Modyo, está disponible para ser utilizado en las páginas del sitio al que pertenece.

Si has definido [variables](/es/platform/channels/global-variables.html) sus valores pueden ser especificados a nivel global o particular a cada instancia del widget.

## Widgets CLI en el panel

Un widget **creado** con `modyo-cli push` queda marcado en la plataforma como widget de solo lectura, porque su código fuente vive en tu repositorio y no en Modyo. Es una consecuencia directa de desplegar con el CLI y conviene conocerla antes de adoptarlo.

La marca se decide en ese momento y no vuelve a evaluarse: un widget que ya existía en el panel y que después recibe un despliegue del CLI conserva su edición y no queda de solo lectura.

En el listado de widgets del sitio, estos widgets se reconocen por la etiqueta **CLI** junto a su nombre. Al abrir uno no encontrarás las pestañas de código, sino la pantalla **Resumen del widget**, con:

- **Nombre**: el nombre del widget en Modyo.
- **Tipo**: la etiqueta CLI.
- **Tamaño**: el peso total de los archivos del widget.
- **Chunks**: la cantidad de archivos adicionales a los de entrada, sin contar los source maps.
- **Actualizado por última vez en**: la fecha y hora del último despliegue.
- **Actualizado por última vez por**: el usuario que hizo el último despliegue.

Sobre el resumen aparece el aviso "Los widgets CLI no se pueden editar en Modyo. Descárgalo para revisar su contenido." junto al botón **Descargar**.

El resto del ciclo de vida es el de cualquier widget: conserva versión editable y publicada, admite [variables](/es/platform/channels/widgets.html#variables-del-widget), pasa por [revisión en equipo](/es/platform/core/#revision-en-equipo) y se instancia en las páginas desde el [Page Builder](/es/platform/channels/pages.html). En la columna de propiedades siguen visibles el nombre, los tags y el listado de páginas que usan el widget.

### Diferencias de código

Al comparar versiones de un widget CLI, ya sea en la vista de **Diferencias** del widget, en la [revisión y publicación conjunta](/es/platform/channels/sites.html#revision-y-publicacion-conjunta) o en la [sincronización entre stages](/es/platform/channels/sites.html#stages), la plataforma detecta que hay cambios pero no muestra el diff línea a línea. En su lugar aparece el mensaje "El archivo tiene diferencias, pero los widgets CLI no se pueden mostrar".

El mismo comportamiento aplica a cualquier plantilla que supere el límite de tamaño permitido, con el mensaje "El archivo tiene diferencias, pero su tamaño supera el límite permitido y no se puede mostrar".

Tampoco puedes usar **Resetear a esta versión** para devolver un widget CLI a una versión anterior. Para revisar o revertir cambios entre despliegues, usa el historial de tu repositorio y vuelve a ejecutar `modyo-cli push` con la versión que necesites.

### El ZIP del botón Descargar

El botón **Descargar** llama a `GET /api/admin/sites/{site_id}/widget_definitions/{id}/download` y arma un ZIP al vuelo a partir de las plantillas guardadas en la plataforma. No es el archivo que subiste, y su contenido no coincide con tu build:

- Los archivos de entrada salen renombrados con el identificador del widget: `<uuid>.js`, `<uuid>.css` y `<uuid>.html`, en lugar de `main.js` y `main.css`.
- Los chunks pierden su ruta: solo se conserva el último segmento del nombre, así que la estructura de carpetas no se reconstruye.
- Los archivos `.wasm` se entregan decodificados.
- El ZIP trae siempre tres archivos más que el número del contador **Chunks**: ese contador cuenta solo los chunks, mientras que el ZIP incluye además los tres archivos de entrada.

:::warning Atención
El ZIP de **Descargar** sirve para inspeccionar qué código está corriendo en la plataforma, no como respaldo: no se puede volver a desplegar tal cual. La fuente de verdad de un widget CLI es siempre tu repositorio.
:::

### Permisos y despliegues desde un pipeline propio

Para desplegar con `push`, el usuario dueño del token necesita el permiso **Crear Widgets CLI**, incluido en el rol [Site Developer CLI](/es/platform/core/roles.html#roles) y superiores. Para usar el botón **Descargar** basta con el permiso **Ver Widgets**.

La marca de solo lectura la decide la plataforma al crear el widget, según cómo se identifica la petición: solo se aplica cuando la cabecera `User-Agent` corresponde a uno de los CLI reconocidos por la plataforma. Son los de Modyo y los de Dynamic, y la lista es configurable por instalación, así que si tienes dudas confírmala con quien administre la tuya.

:::warning Atención
Si integras el despliegue desde un pipeline propio que llama al mismo endpoint sin identificarse como uno de esos CLI, el widget se crea editable, se le exige el permiso normal de edición de widgets en lugar de **Crear Widgets CLI**, y queda abierto a cambios desde el panel que tu siguiente despliegue sobrescribirá. Si el widget ya estaba marcado como widget CLI, una petición que no se identifica como el CLI responde con éxito pero no actualiza su código.
:::
