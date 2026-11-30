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
- **Archivos CSS**: Separados en hojas de estilo vendor y personalizadas para mejor caché.

El entry point configura el entorno de ejecución y luego importa dinámicamente el código principal de la aplicación, permitiendo que el navegador comience a renderizar más rápido mientras el resto de la aplicación se carga en segundo plano.

### Requisitos para code splitting

Para implementar code splitting en widgets de Modyo, necesitas:

1. **Soporte de herramienta de build**: Webpack 5+ (Vite y otros bundlers también pueden configurarse).
2. **Múltiples archivos de salida**: Tu build debe generar un archivo de entrada principal y uno o más chunks.
3. **Configuración de public path en runtime**: El widget debe poder resolver la ruta CDN correcta para los chunks en tiempo de ejecución.
4. **Despliegue ZIP**: Todos los archivos deben empaquetarse y desplegarse juntos usando el flag `--zip`.

### Integración con la plataforma

Modyo proporciona información en tiempo de ejecución sobre dónde están alojados los assets del widget a través de una variable global. Esto permite que tu widget cargue chunks desde la ubicación CDN correcta independientemente del entorno (desarrollo, staging, producción).

La plataforma inyecta la siguiente variable antes de cargar tu widget:

```javascript
window['resourceBasePath-{​{widget.wid}}'] = "https://site.com/widget_manager/{​{widget.wid}}/{​{widget.version}}/";
```

El entry point de tu widget debe leer esta variable y configurar el public path del bundler en consecuencia.

### Implementando code splitting con Webpack

Para un widget basado en Webpack, sigue estos pasos:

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

Después de compilar un widget con code splitting, tu directorio de build debe verse similar a esto:

```
build/
├── main.js                        # 4-10 KB - Entry point
├── main.css                       # Pequeño - Estilos personalizados
├── app-modules.css                # Grande - CSS vendor
├── bootstrap.[hash].chunk.js      # Grande - Código principal de la app
├── [other-chunks].[hash].chunk.js # Chunks adicionales
└── asset-manifest.json            # Manifiesto de assets
```

### Verificando que code splitting funciona

Después de desplegar tu widget, verifica que funciona correctamente:

1. **Abre las DevTools del navegador** y ve a la pestaña Network.
2. **Recarga la página** que contiene tu widget.
3. **Revisa el waterfall**:
   - `main.js` debe cargar primero (archivo pequeño, 4-10 KB).
   - Los archivos CSS deben cargar inmediatamente después.
   - Los chunks (ej. `bootstrap.[hash].chunk.js`) deben cargar poco después.
4. **Revisa la Consola** para cualquier mensaje de error relacionado con la carga de chunks.

### Problemas comunes y soluciones

#### Los chunks retornan errores 404

**Causa**: El public path en runtime no está configurado correctamente.

**Solución**:
- Verifica que `public-path.js` se importe **primero** en tu entry point.
- Verifica que `window['resourceBasePath-{​{widget.wid}}']` esté definida (inspecciona el código HTML fuente).
- Asegúrate de haber desplegado con el flag `--zip`.

#### Los estilos cargan tarde (FOUC - Flash of Unstyled Content)

**Causa**: CSS está importado en el archivo bootstrap cargado de forma lazy en lugar del entry point.

**Solución**: Mueve todas las importaciones de CSS a `index.tsx` (entry point), no a `bootstrap.tsx`.

#### El widget falla silenciosamente después del despliegue

**Causa**: Falta el flag `--zip` durante el despliegue.

**Solución**: Redesplegar usando `modyo-cli push --zip`.

### Recomendaciones de rendimiento

- **Analizar la composición del bundle**: Usa webpack-bundle-analyzer para identificar dependencias grandes.
- **Dividir por rutas**: Para widgets multi-página, carga componentes de ruta de forma lazy.
- **Monitorear métricas**: Rastrea First Contentful Paint (FCP) y Time to Interactive (TTI).
- **Tamaños objetivo del bundle**:
  - Entry point: < 10 KB
  - CSS total: < 100 KB (gzipped)
  - Chunk principal: < 500 KB (gzipped)

### Implementación de referencia

Modyo proporciona una plantilla de referencia con code splitting ya configurado. Usa la rama `feat/with-chunks`:

```bash
modyo-cli get dynamic-react-vite-base-template@feat/with-chunks my-widget
```

Esta plantilla incluye:
- Configuración de Vite preconfigurada
- Configuración de public path en runtime
- Patrón de lazy loading
- División de CSS optimizada
- Lista para despliegue en producción

**Repositorio en GitHub**: [dynamic-react-vite-base-template](https://github.com/dynamic-framework/dynamic-react-vite-base-template) (rama: `feat/with-chunks`)

El repositorio incluye documentación completa sobre:
- Decisiones de arquitectura y contexto técnico
- Guía de implementación paso a paso
- Solución de problemas comunes
- Recomendaciones de optimización de rendimiento
- Configuraciones de ejemplo para diferentes escenarios

Para más detalles sobre la implementación de code splitting, incluyendo decisiones de arquitectura y configuraciones avanzadas, consulta la documentación de la plantilla.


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
