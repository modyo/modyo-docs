---
search: true
---

# Aplicaciones Web

Una aplicación web (web app) despliega el contenido creado en Content y Channels para crear tu canal digital personalizado. En la aplicación web se lleva a cabo todo el desarrollo, diseño y flujo de navegación.

Una aplicación web puede estar en uno de estos tres estados, que eliges en **Configuración de la aplicación** > [General](/es/platform/channels/sites.html#general) > **Cambiar estado**:

- **Habilitado**: La aplicación web es editable y visible para el público.
- **Editable**: La aplicación web es modificable, pero no visible para el público: solo pueden verla los administradores de la cuenta con una sesión iniciada en Modyo Platform. Es el estado con el que nace toda aplicación web recién creada.
- **Deshabilitado**: La aplicación web no es editable ni accesible.

:::tip Estados transitorios
Además de estos tres, la plataforma usa dos estados que asigna por su cuenta y que no puedes elegir en el selector: el de una copia mientras se está clonando y el de una aplicación mientras se está eliminando. En ambos casos la aplicación no aparece en el listado de aplicaciones mientras dura el proceso.
:::

## Crear una Aplicación Web

Para crear una nueva web app, sigue estos pasos:

1. En el menú lateral, haz click en **channels**.
1. Haz click en **nueva aplicación**.
1. Escribe el nombre y el host (ruta principal de la aplicación web).
1. En **Tema**, selecciona el tema con el que parte la aplicación web.
1. Si es necesario, selecciona a qué reino pertenece.
1. Haz click en **crear**.

Una vez creada, la aplicación web queda en estado **Editable** y el sistema te lleva a la pantalla de [Resumen](/es/platform/channels/sites.html#resumen-de-la-aplicacion). Para que sea visible al público, cambia su estado a **Habilitado** en **Configuración de la aplicación** > [General](/es/platform/channels/sites.html#general) > **Cambiar estado**.

:::warning Atención
En el listado de aplicaciones solo ves aquellas en cuyo equipo de trabajo tienes algún rol. Si eres el dueño de la cuenta, o tu rol de cuenta incluye el permiso **Gestionar Canales**, **Administrar SEO** o **Administrar Webhooks**, ves todas las aplicaciones de la cuenta.

Quien crea una aplicación queda en su equipo de trabajo con el rol **Site Admin**.
:::

### Tema

El tema es el conjunto de plantillas, snippets, CSS y JavaScript con el que nace la aplicación web. Determina su punto de partida y nada más: es un molde inicial, no una dependencia permanente.

- La lista de temas disponibles depende del plan contratado en la cuenta.
- Si solo hay un tema disponible, el selector queda deshabilitado y la aplicación se crea con el tema por defecto.
- Una vez creada la aplicación, sus [plantillas](/es/platform/channels/templates.html) se editan libremente y no existe una opción para cambiar de tema.

## Clonar una aplicación web

Clonar crea una copia independiente de una aplicación web dentro de la misma cuenta. Es útil para partir de una aplicación ya construida, con sus páginas, plantillas y widgets, sin rehacerla desde cero.

Para clonar una aplicación web, sigue estos pasos:

1. En el menú lateral, haz click en **channels**.
1. En el listado de aplicaciones, ubica la que quieres copiar y, en la columna **Acciones**, haz click en **Clonar**.
1. En la ventana **Clonar aplicación**, haz click en el botón **Clonar aplicación**.
1. Espera a que el proceso termine. Al finalizar, el listado se actualiza con la copia ya creada.

La copia toma el nombre y el host de la original precedidos de **Copia de**. Si ese nombre o ese host ya existen en la cuenta, Modyo agrega un número al final.

**Qué se copia**:

- Las plantillas y los snippets.
- Los widgets y las páginas, con su jerarquía.
- La navegación.
- Las variables de la aplicación.
- Los meta tags personalizados, las redirecciones personalizadas y los revisores forzados.
- Los miembros del equipo con sus roles.
- El logo, el favicon y el icono de Apple.

**Qué no se copia**:

- El dominio personalizado y los dominios alternativos: la copia queda accesible solo por su host.
- El ID de Google Tag Manager.
- Las páginas de originación.
- Los stages de la aplicación original.
- El estado: la copia siempre nace en estado **Editable**, aunque la original esté **Habilitado**.

La copia conserva el estado de publicación de la original: lo que está publicado en la original queda publicado en la copia, y los cambios sin publicar quedan como cambios pendientes. Como la copia nace en estado **Editable**, no es visible al público hasta que cambies su estado a **Habilitado**.

:::warning Las páginas de originación no se copian
El clonado no incluye las páginas de originación de la aplicación original. Si la copia las necesita, debes [crearlas](/es/platform/channels/pages.html#crear-una-pagina) de nuevo en la copia. La copia queda conectada al mismo reino que la original, pero cada originación se puede vincular a una sola página: al crear la página solo puedes elegir originaciones publicadas que todavía no tengan una página asociada, así que las que usa la aplicación original no aparecen.
:::

:::tip Tip
El clonado toma un tiempo y ocurre en segundo plano. Mientras dura, la ventana muestra el mensaje "Esto demorará un tiempo, la aplicación está siendo clonada" y la copia todavía no aparece en el listado de aplicaciones.
:::

:::warning Atención
El clonado está sujeto al máximo de aplicaciones de tu plan. Si ya alcanzaste ese máximo, la operación falla con el mensaje "Has alcanzado el número máximo de aplicaciones para el plan actual".
:::

:::tip Clonar no es lo mismo que crear un stage
[Agregar un stage](/es/platform/channels/sites.html#agregar-un-nuevo-stage) también copia una aplicación web, pero el resultado es otra etapa de la misma aplicación, pensada para desarrollar y luego sincronizar los cambios de vuelta. Clonar, en cambio, produce una aplicación independiente que no se sincroniza con la original.
:::

## Resumen de la aplicación

**Resumen** es la pantalla de entrada de toda aplicación web: es a donde llegas al seleccionarla en el listado de aplicaciones, y a donde vuelves con la opción **Resumen** del menú lateral.

En la columna principal encuentras:

- Accesos directos a **Páginas**, **Navegación**, **Widgets** y **Plantillas**, cada uno con la cantidad de elementos de la aplicación.
- **Actividad**: la bitácora de las acciones que los administradores han realizado sobre la aplicación.

En la columna lateral encuentras los datos de identificación de la aplicación:

- **Etapa**: el stage en el que estás trabajando, junto al acceso a la vista de sincronización.
- **Estado**: **Cambios pendientes** si hay elementos sin publicar, o **Publicado** si no los hay.
- **Reino**: el reino al que está vinculada la aplicación, o **Ninguno**.
- **Privacidad**: **Público** o **Privado**.
- **Zona horaria**, **Lenguaje**, **Descripción** e **ID** de la aplicación.

En el encabezado ves la fecha del último release, el acceso a la **Vista previa** de la aplicación y el botón **Publicar**, que abre la pantalla de [Revisión y publicación conjunta](/es/platform/channels/sites.html#revision-y-publicacion-conjunta). **Publicar** solo está disponible para quienes tienen el permiso **Administrar Sincronizaciones** o **Gestionar Canales**, y se deshabilita cuando no hay cambios pendientes.

### Cambios pendientes por publicar

Cuando la aplicación tiene la [revisión en equipo](/es/platform/channels/sites.html#revision-en-equipo) activada, bajo el estado **Cambios pendientes** aparece uno de estos tres mensajes:

- **Todos los cambios están aprobados**: se cumplen las condiciones de revisión y puedes publicar.
- **Los cambios requieren revisión**: todavía no hay ninguna aprobación, y el botón **Publicar** permanece deshabilitado.
- **Algunos cambios no se han aprobado y necesitan revisión**: hay aprobaciones parciales.

### Acceso a la sincronización

El bloque **Etapa** solo aparece si tu rol tiene el permiso **Administrar Sincronizaciones**, **Ver Sincronizaciones** o **Gestionar Canales**, y el botón cambia según cuál sea:

- Con **Administrar Sincronizaciones** o **Gestionar Canales** ves **Sincronizar** y puedes [sincronizar el stage](/es/platform/channels/sites.html#sincronizar-un-stage). Si estás en el stage `main` y la aplicación no tiene otros stages en estado **Habilitado** o **Editable**, ves **Sincronizar (solo lectura)** aunque tengas estos permisos.
- Con **Ver Sincronizaciones** ves **Sincronizar (solo lectura)**: entras a la vista de sincronización y revisas las diferencias, pero no puedes aplicarlas.

Si puedes sincronizar y la aplicación tiene cambios sin publicar, junto al nombre del stage aparece un ícono de advertencia con el mensaje "Tienes que publicar todos los cambios antes de sincronizar", y al hacer click en **Sincronizar** Modyo te pide confirmación antes de continuar.

## Revisión y publicación conjunta

En la pantalla de revisión y publicación conjunta puedes ver todos los cambios pendientes por publicar en tu web app. Para visualizar los cambios, haz click en el botón **ver**.

### Publicar en conjunto

Para hacer una publicación en conjunto en tu aplicación web, sigue estos pasos:

1. En el menú lateral, haz click en **channels**.
1. Haz click en tu aplicación web.
1. En la pantalla de resumen puedes ver los cambios pendientes por publicar.  Haz click en el botón **publicar** para previsualizar y seleccionar los cambios.
1. Selecciona los cambios que quieres publicar.
1. Haz click en el botón **publicar**.


:::tip Tip
Si haces click en **publicar** en un artículo en particular (e.g. publicar una página), se abrirá la ventana de Revisar y Publicar con este artículo seleccionado para ver los cambios pendientes.
:::

## Buscador

Cuando creas una aplicación web con Modyo, tus usuarios pueden realizar búsquedas en tus web apps y en todo su contenido mediante la función de búsqueda. Esto puede hacerse utilizando la URL `/search` o accediendo a la página de búsqueda dedicada.

El buscador encuentra también coincidencias parciales dentro de las palabras, a partir de 3 caracteres: por ejemplo, una página llamada `Sunflower` aparece al buscar `sun` o `flower`. Las coincidencias exactas siguen mostrándose primero en los resultados.

### Habilitar o deshabilitar búsqueda

Para habilitar o deshabilitar la funcionalidad de búsqueda, sigue estos pasos:

1. En el menú lateral, haz click en **channels**.
1. Haz click en tu aplicación web.
1. Haz click en **general**.
1. En la sección privacidad, habilita o deshabilita la casilla de **habilitar búsqueda**, según requieras.
1. Haz click en **guardar**.

Con **Habilitar búsqueda** desmarcada, las rutas `/search` y `/search.json` de la web app responden con un error 404.

### Plantilla de búsqueda

Puedes controlar la apariencia y funcionalidades de búsqueda en tu web app utilizando la [plantilla](/es/platform/channels/sites.html#plantilla-de-busqueda) _search_.

Esta plantilla está disponible de forma predeterminada en la sección de plantillas y contiene todo el código Liquid necesario para realizar cabo consultas en tu web app. Por defecto, al realizar una consulta, los registros se muestran en forma de lista con su título, descripción y un enlace hacia su dirección. Puedes modificar la plantilla para adaptarla a tus necesidades.

Para acceder a esta plantilla:

1. En el menú lateral, haz click en **channels**.
1. Selecciona tu aplicación web.
1. Haz click en **plantillas** en el menú lateral.
1. En la sección vistas, en la columna derecha, y debajo de la categoría search, haz click en **show**.

Para acceder a la plantilla de búsqueda anexa _search_ o _search.json_ a la URL de tu web app.

Por ejemplo:
 - `test.modyo.com/miSitio/search`
 - `test.modyo.com/miSitio/search.json`


### Search.json

Puedes también usar "search.json" para integrar el buscador de manera más personalizada.

Para acceder a esta API, agrega "search.json" a la URL de tu web app junto con tu consulta. Por ejemplo: test.modyo.com/miSitio/search.json?query=miConsulta

Personaliza tus consultas de la siguiente manera:


| Parámetro | Descripción |
|-----------|-------------|
| **query** | El término que quieres buscar. La consulta recorre las páginas publicadas de tu web app. En las [páginas de contenido](/es/platform/channels/pages.html#pagina-de-contenido) recorre, en lugar de la página, las entradas publicadas de su tipo de contenido, y cada resultado enlaza a la entrada dentro de esa página. Las entradas de un tipo de contenido que no tiene una página de contenido en la web app no aparecen. El buscador solo considera sus primeros 15 caracteres. |
| **page** | La página de resultados que quieres obtener. Por omisión, 1. |
| **per_page** | Cuántos resultados trae cada página. Por omisión, 15. |
| **more** | Valor libre que el buscador no usa para filtrar: solo queda disponible en la plantilla de búsqueda como la variable `params_more`. |

Si el visitante no inició sesión, la búsqueda solo devuelve páginas y entradas públicas. Si inició sesión, devuelve además las privadas que no tienen segmentos asignados o que comparten al menos un segmento con él.

Cada resultado trae cuatro campos: `title`, `description`, `url` y `site_name`. La respuesta incluye además un objeto `meta` con `total_entries`, `per_page`, `current_page` y `total_pages`, que viene vacío cuando la consulta no encuentra nada.

:::warning Atención
`multi=true` no es un parámetro de esta API y agregarlo a la URL no tiene ningún efecto. La búsqueda en varias aplicaciones se resuelve solo desde la configuración de la web app desde la que consultas.
:::

:::tip Tip
El total de resultados está topado en 100, sin importar el `per_page` que pidas: de ahí en adelante las páginas siguientes vienen vacías y hay que refinar la consulta. En la plantilla de búsqueda, [site_search.have_less_relevant_results](/es/platform/channels/liquid-markup/objects.html#site-search) te avisa cuando quedaron resultados fuera de ese tope.
:::

### Buscar en varias aplicaciones web

Una búsqueda puede abarcar varias aplicaciones web de la misma cuenta. Ese modo no se activa desde la URL: depende de dos casillas de la sección **Privacidad** de la configuración de la aplicación desde la que se busca, **Habilitar búsqueda** y **Habilitar la búsqueda en múltiples sitios**. La segunda solo se puede marcar si la primera está marcada.

Con las dos marcadas, la búsqueda recorre la aplicación de origen y todas las aplicaciones web de la cuenta que cumplan estas tres condiciones:

- Tienen **Habilitar búsqueda** marcada.
- No son un stage de otra aplicación.
- Tienen el mismo idioma que la aplicación desde la que se busca.

En este modo cada resultado indica de qué aplicación proviene en su campo `site_name`, y en la plantilla de búsqueda [site_search.multi](/es/platform/channels/liquid-markup/objects.html#site-search) te permite mostrarlo solo cuando la búsqueda abarca varias aplicaciones.

## Configuración de Aplicaciones Web

En la sección de configuración de la aplicación puedes personalizar tu web app para que tus visitantes, clientes, desarrolladores y administradores visualicen tu web app de manera diferente. Así como para optimizar el SEO de tu aplicación.


### General

En esta sección puedes configurar:

- **Nombre de la aplicación**: Este campo se usa como título por defecto para el SEO de tu web app.
- **Descripción**

:::warning Atención

Los cambios en el nombre y la descripción se reflejan de inmediato Modyo. La actualización en los resultados de búsqueda se verá una vez que los motores de búsqueda completen su proceso de reindexación.

:::
- **Logo de la aplicación**: Imagen que se muestra en la parte superior izquierda.
- **Idioma de la aplicación**: El idioma en el que está disponible tu web app. Las opciones son: español, inglés y portugués.
- **Zona horaria**: La zona horaria en que se muestran los campos de fecha y hora en la app. Esta configuración afecta a todas las secciones, incluyendo pages, navegación y plantillas, así como las llamadas de Liquid a los datos de la aplicación web.


:::warning Atención
La hora en el contenido se gestiona en la sección [general](/es/platform/core/configuration.html#configuracion-general) de configuración de la cuenta.
:::

- **ID de Google Tag Manager**: Agrega un identificador de Google Tag Manager para insertar scripts para el seguimiento y medición de eventos.

Por defecto, los nuevos temas de Modyo incluyen snippets para inyectar automáticamente los scripts de Google Tag Manager en los tags `<head>` y `<body>` de las aplicaciones web.

Para acceder a estos snippets:

1. En el menú lateral, haz click en channels.
1. Selecciona tu aplicación web.
1. Haz click en plantillas en el menú lateral
1. En la columna del lado derecho, da click en snippets y ve a la sección general. Puedes incrustarlos en el snippet _head_ y en las vistas _home_ y _base_.

**Para crear snippets personalizados**:

**Para el _head_**:

1. Utiliza este código. El atributo `nonce` permite que el navegador ejecute el _script_ cuando la aplicación usa una política de seguridad de contenido basada en nonce, como la que se precarga al habilitar los [Security headers](/es/platform/channels/sites.html#security-headers). El código también asigna el nonce al _script_ que carga `gtm.js`, para que el navegador lo acepte aunque tu política no incluya `'strict-dynamic'`:

```liquid
{% if site.tag_manager_id != '' %}

<!-- Google Tag Manager -->
<script nonce="{{csp_nonce}}">(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;j.setAttribute('nonce','{{csp_nonce}}');f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','{{site.tag_manager_id}}');</script>
<!-- End Google Tag Manager -->

{% endif %}
```
2. Incrusta el snippet en el _head_ de la web app usando {% snippet "gtm-head" %}, reemplazando "gtm-head" por el nombre que le diste al snippet.

**Para el _body_**

1. Utiliza este código:

```liquid
{% if site.tag_manager_id != '' %}

<!-- Google Tag Manager (noscript) -->
<noscript>
<iframe src="https://www.googletagmanager.com/ns.html?id={{ site.tag_manager_id }}" height="0" width="0"
style="display:none;visibility:hidden">
</iframe>
</noscript>
<!-- End Google Tag Manager (noscript) -->

{% endif %}
```

2. Incrusta el snippet dentro de los tags body de las vistas _home_ y _base_ usando {% snippet "gtm-body" %}, reemplazando "gtm-body" por el nombre que le diste al snippet.

Con esta configuración completada, cuando exista un valor asociado al campo **ID de Google Tag Manager**, los scripts se inyectarán automáticamente. Esto te permitirá crear eventos en Google Tag Manager para registrar las acciones de tus usuarios.


**Visualización**
- **Favicon**: Imagen que se muestra junto a la barra de dirección.
- **Icono de Apple**: Imagen que se visualiza en dispositivos móviles iOS al marcar la aplicación como favorita.

**Privacidad**
- **Público**: Todos los visitantes pueden ver la web app y su contenido sin necesidad de iniciar sesión.
- **Privado**: Solo los usuarios del reino de la aplicación con una sesión iniciada pueden ver la web app. Para guardar esta opción, la aplicación tiene que tener un reino asignado con **Cambiar reino**; si no lo tiene, Modyo no guarda el cambio y te pide configurar un reino primero.
- **Mostrar home a visitas públicas**: La página de inicio de la web app se muestra a todos los visitantes, incluso aquellos que no hayan iniciado sesión. Al navegar a cualquier otra página, se solicita registro o inicio de sesión.
- **Redireccionar al home cuando una URL no se encuentra**: Por defecto, la aplicación web muestra un error 404 cuando el usuario accede a una URL inexistente. Si marcas esta opción, el usuario será redirigido a la página de inicio de la web app en lugar del 404.
- **Habilitar búsqueda**: Activa la función de búsqueda en la web app.
- **Habilitar la búsqueda en múltiples sitios**: Extiende la búsqueda de esta web app al resto de las aplicaciones web de la cuenta. La casilla queda deshabilitada mientras **Habilitar búsqueda** esté desmarcada.

:::tip Tip
Este modo no se pide desde la URL de la consulta: `multi=true` en `search.json` no tiene ningún efecto. Revisa qué aplicaciones entran en la búsqueda en [Buscar en varias aplicaciones web](/es/platform/channels/sites.html#buscar-en-varias-aplicaciones-web).
:::


**Zona peligrosa**

::: danger Peligro
Procede con cautela al modificar estas opciones, ya que pueden afectar el acceso a tu aplicación web y la experiencia de tus sus usuarios.
:::

- **Cambiar host**: Esta acción modifica la visibilidad y accesibilidad de la aplicación. Realizar un cambio de host puede impactar la visibilidad y disponibilidad de la aplicación web.
- **Cambiar reino**: Despliega el reino de la aplicación. Al cambiar de reino pierdes toda la configuración de privacidad en tus web apps, páginas y navegación, y las páginas de originación del sitio pierden la referencia a su originación actual. Puedes elegir un reino o uno de sus [stages](/es/platform/customers/realms.html#stages). Mientras la aplicación tenga seleccionado un reino o uno de sus stages, ese reino no se puede eliminar. Si eliges **Ninguno**, la privacidad de la aplicación vuelve a **Público**.
- **Cambiar estado**: Cambia el estado de la aplicación, las opciones son:
	* Habilitado: Editable y visible al público.
	* Editable: Modificable pero no visible al público. Solo pueden verla los administradores de la cuenta con una sesión iniciada en Modyo Platform. Es el estado con el que nace toda aplicación web recién creada. Robots.txt, PWAs y el manifiesto están deshabilitados en este estado.
	* Deshabilitado: No editable ni visible. En este estado, no es accesible ni visible para los usuarios.
- **Eliminar aplicación**: Inicia la eliminación asíncrona de la aplicación y de todos sus elementos, como páginas y widgets, y también de todos sus stages.

::: danger Peligro
Es irreversible la eliminación de una aplicación web.

Al presionar el botón de eliminado, el sistema te pide que ingreses el nombre textual de la aplicación para confirmar la acción. Una vez confirmada, no puedes acceder a la aplicación ni a sus elementos.
:::

### SEO

El SEO (Search Engine Optimization) es fundamental para el posicionamiento en motores de búsqueda. Los usuarios dependen de una buena configuración de SEO para llegar a tu aplicación.

Puedes configurar:

- **Tagline**: Descripción en los motores de búsqueda, debajo del nombre de la aplicación web.
- **Habilitar sitemap.xml de este sitio**: Publica el archivo `sitemap.xml` de la aplicación web, disponible para todos los sitios públicos. Si lo deshabilitas, o si el sitio no es público, la URL del archivo responde con un error 404.
- **Actualizar automáticamente el archivo sitemap.xml para mí**: Permite a Modyo crear y mantener el sitemap.xml automáticamente; el archivo generado no incluye páginas privadas. Desactiva esta opción para editar el archivo personalizado.
- **Archivo sitemap.xml personalizado**: Contenido del sitemap que permite a los motores de búsqueda indexar el contenido de la web app. Editable cuando la actualización automática está desactivada.
- **Habilitar robots.txt de este sitio**: Publica el archivo `robots.txt` del sitio y habilita su edición. Esta opción solo está disponible para sitios con dominio personalizado habilitado; si está deshabilitada, la URL del archivo responde con un error 404.
- **Archivo robots.txt personalizado**: Contenido del robots.txt, que indica a los robots rastreadores qué partes de la aplicación pueden o no indexar.
- **Habilitar llms.txt de este sitio**: Publica el archivo `llms.txt` de la aplicación web en la ruta `/llms.txt`. Es un archivo en formato Markdown que ayuda a los modelos de lenguaje (LLMs) a entender el contenido del sitio, y está disponible para todos los sitios públicos. Esta opción viene deshabilitada por defecto; si está deshabilitada, o si el sitio no es público, la URL del archivo responde con un error 404.
- **Actualizar automáticamente el archivo llms.txt para mí**: Permite a Modyo crear y mantener el llms.txt automáticamente con el nombre, el tagline y la descripción de la aplicación web, más los enlaces a sus páginas agrupados en las secciones **Pages** y **Content**. Las páginas privadas nunca se incluyen. Desactiva esta opción para editar el archivo personalizado.
- **Archivo llms.txt personalizado**: Contenido del llms.txt cuando la actualización automática está desactivada.

:::tip Tip
También existen configuraciones de archivos sitemap.xml, robots.txt y llms.txt a nivel de la cuenta. El llms.txt de la cuenta está habilitado por defecto, se genera con los sitios públicos en producción y sin dominio personalizado que agregues a su lista, y también admite un archivo personalizado. Revisa [SEO de la cuenta](/es/platform/core/configuration.html#seo-de-la-cuenta).
:::

- **Meta tags personalizados**: Te permite configurar meta tags para todas las páginas y sus valores por defecto. Da click en **nuevo meta tag** para crear uno nuevo.
- **Replicar meta tag en páginas**: Al crear un nuevo meta tag, selecciona esta opción para propagar el meta tag y su valor en todas las páginas de la web app. Debes guardar los cambios en meta tags y publicar todas las páginas modificadas para que los nuevos meta tags surtan efecto.

:::warning Atención
Solo los administradores de la aplicación pueden añadir meta tags. Los developers pueden añadir y eliminar meta tags página por página.
:::

#### SEO en-página vs. fuera-de-página (On-Page vs. Off-Page)

También conocidos como SEO en-sitio y fuera-de-sitio, estos términos se refieren a las acciones que puedes hacer dentro y fuera de una página web para mejorar la visibilidad en buscadores. Para un mejor posicionamiento, recomendamos utilizar ambas estrategias de manera conjunta.

##### SEO en-página

Para mejorar el SEO en-página:

- Utiliza palabras clave en la sección de SEO de la plataforma y en tus páginas.
- Incluye palabras clave en la URL.
- Agrega enlaces relevantes a otras secciones de tu aplicación.



##### SEO fuera-de-página

Para mejorar el SEO fuera-de-página:

- Promociona el contenido en redes sociales y otros canales de distribución.
- Fomenta alianzas y colaboraciones con medios de autoridad en el tema.



### PWA

Modyo te permite implementar Progressive Web Apps (PWA) en tus canales digitales, ofreciendo una experiencia mejorada a tus usuarios. Para usar funcionalidades PWA debes habilitar las opciones que requieras en tu proyecto.

#### Service worker principal

Activa el Service Worker para que tu canal digital pueda almacenar datos en caché, funcionar sin conexión y brindar una experiencia mejorada a tus usuarios, aún con una conexión inestable.

Para habilitar el service worker, sigue estos pasos:

1. En el menú lateral, haz click en channels.
1. Selecciona tu aplicación web.
1. Haz click en configuración de la aplicación.
1. Activa la casilla habilitar service worker principal.
1. Da click en **guardar**.

Una vez activado y guardado, se crea la siguiente ruta:


```bash
https://[domain]/[site-name]/serviceworker.js
```

Para modificar el service worker, sigue estos pasos:

1.  En el menú lateral, haz click en channels.
1. Selecciona tu aplicación web.
1. Haz click en plantillas, en el menú lateral.
1. Da click en la pestaña snippets en la columna de la  derecha.
1. En la sección de service worker, selecciona el archivo que quieres modificar.
1. Haz click en **guardar**.
1. Haz click en **publicar**.


:::warning Atención
Es necesario personalizar y guardar el código del service worker para integrar estas funciones a tu web app.
:::

:::warning Atención
Si desactivas el service worker, tu aplicación web seguirá funcionando, con funciones básicas y sin los beneficios del service worker.
:::


#### Notificaciones WebPush

Permite que tus usuarios reciban notificaciones WebPush junto con las campañas de notificación. Para enviar mensajes a tus usuarios debes asegurarte que tu aplicación esté vinculada a un reino y el estado de la aplicación esté en **Habilitado**. La gestión de las notificaciones se realiza a través de la [herramienta de mensajería](/es/platform/customers/messaging).

#### Manifiesto PWA

El manifiesto indica cómo quieres que un navegador muestre tu canal digital. Para activar el manifiesto:

1. En el menú lateral, haz click en channels.
1. Selecciona tu aplicación web.
1. Haz click en configuración de la aplicación.
1. Da click en PWA.
1. Marca la casilla habilitar manifiesto PWA.
1. En el modal, llena los campos.
1. Haz click en **generar**.
1. Haz click en **guardar** en el modal.
1. Haz click en **guardar**.


Al activar el manifiesto, se crea esta ruta:


```bash
https://[domain]/[site-name]/manifest.json
```

Es necesario implementar el manifiesto en cada página de la PWA a través de [Plantillas](/es/platform/channels/templates), en el snippet ``head``.


:::warning Atención
Si no personalizas el contenido del manifiesto PWA y agregas la ruta en plantillas, el manifiesto se creará en blanco y no tendrá ningún efecto.
:::



### Dominios

En la sección de dominios puedes ver y modificar la ubicación pública de tu aplicación web.

:::warning Atención
Es esencial informar a todos los miembros de la plataforma sobre cualquier cambio que realices en esta sección.
:::

El **Host** es la ubicación de la aplicación web dentro del dominio de la plataforma y se cambia desde **Configuración de la aplicación** > **General**, en la sección **Zona peligrosa**.

Activa la casilla **Activar dominios personalizados** para habilitar los campos de esta sección:
- **Dominio primario**: Dirección principal de la aplicación web. Los dominios alternativos serán redirigidos a este dominio.
- **Dominio alternativo 1 (opcional)** y **Dominio alternativo 2 (opcional)**: Direcciones adicionales desde las que también se puede llegar a la aplicación web. No son un respaldo del dominio primario: cada visita que entra por uno de estos dominios se redirige siempre al dominio primario, conservando la ruta solicitada.
- **Tipo de redirección para los dominios alternativos**: El código HTTP con el que los dominios alternativos redirigen al dominio primario: **301 Moved Permanently (permanente)**, que indica a los buscadores traspasar el posicionamiento SEO al dominio primario, o **302 Found (temporal)**. Las configuraciones nuevas usan 301 por defecto; los sitios que ya tenían dominios alternativos configurados conservan 302 hasta que elijas cambiarlo.

:::tip Redirecciones permanentes
Los navegadores guardan en caché las redirecciones 301 de forma agresiva: si luego cambias a 302, los visitantes que ya recibieron la redirección permanente pueden tardar en ver el cambio.
:::


Para que el dominio personalizado funcione, el registro CNAME del dominio en tu DNS debe apuntar al destino que indica la pantalla bajo la casilla **Activar dominios personalizados**. Los dominios personalizados no están disponibles en las cuentas de prueba: la casilla aparece deshabilitada y la pantalla muestra el aviso "No puedes usar esta opción en una cuenta de prueba".

Con los dominios personalizados activados, quien entra a la aplicación web por su URL en el dominio de la plataforma, la que incluye el **Host**, es redirigido al dominio primario, conservando la ruta solicitada.

:::warning Atención
Estos hosts están reservados por Modyo. No están disponibles como hosts para tus web apps:
<table style="border: none;"><tr style="border: none;">
<td style="border: none;"><ul>
<li>404</li>
<li>422</li>
<li>500</li>
<li>activate</li>
<li>admin</li>
<li>api</li>
<li>assets</li>
</ul></td>
<td style="border: none;"><ul>
<li>auth</li>
<li>callback</li>
<li>code_generators</li>
<li>crossdomain</li>
<li>dist</li>
<li>login</li>
</ul></td>
<td style="border: none;"><ul>
<li>logout</li>
<li>mailing</li>
<li>panel</li>
<li>password</li>
<li>profile</li>
<li>rails</li>
</ul></td>
<td style="border: none;"><ul>
<li>realms</li>
<li>robots</li>
<li>session</li>
<li>signup</li>
<li>sitemap</li>
<li>status</li>
</ul></td>
<td style="border: none;  vertical-align: top;"><ul>
<li>try</li>
<li>uploads</li>
<li>users</li>
<li>welcome</li>
<li>widgets</li>
</ul></td>
</tr></table>
:::

Un [reino](/es/platform/customers/settings.html#dominios) de tu misma cuenta puede usar el mismo dominio personalizado que tu aplicación web: las rutas `/realms` y `/api/customers/realms` las responde el reino y el resto, la aplicación web. En un dominio personalizado, esas rutas están reservadas para los reinos: si ningún reino usa ese dominio, la plataforma responde 404 y la aplicación web no las atiende.

### Stages

Usar stages en tu aplicación web te permite implementar un enfoque de integración y despliegue continuo (CI/CD) para añadir nuevas funcionalidades sin afectar lo que ya está publicado.

Las principales ventajas de tener distintas etapas en tus web apps son:

- Desarrollo focalizado: Desarrolla en el stage actual sin modificar la web app publicada.
- Personalización flexible: Crea y usa variables, widgets y plantillas locales para personalizar la experiencia o visualizar cambios.
- Integración sencilla: Al finalizar los cambios en un stage, puedes integrarlos a otro.

Cada stage es una versión de trabajo de la misma aplicación web, con su propio host, sus propios elementos y su propio estado de publicación. El stage `main` es la aplicación original. Los demás stages se crean a partir de `main` o de otro stage y nacen en estado **Editable**, así que no son visibles al público.

Un uso típico de los stages es el siguiente:

1. Crea un stage a partir de `main`, por ejemplo `qa`.
1. Desarrolla y publica los cambios en `qa`, y revísalos en su host sin afectar lo que ve el público en `main`.
1. [Sincroniza](/es/platform/channels/sites.html#sincronizar-un-stage) los cambios de `qa` hacia `main`.
1. Publica en `main` los cambios sincronizados para que lleguen al público.

:::warning Atención
- Un web app puede tener un máximo de cuatro stages.
- Los cambios que realices en un stage solo se reflejan en ese stage.
- Los reinos también tienen sus propios stages, independientes de los de las aplicaciones web. Revisa [Stages](/es/platform/customers/realms.html#stages) en Reinos.
- Las redirecciones personalizadas se deshabilitan en los stages. Solo se pueden usar en el stage `main`.
- Al crearse, cada stage copia la configuración de PWA de su stage de origen. Después puedes modificarla en cada stage por separado.
- La sección de miembros del equipos es independiente en cada stage `main`. Agrega miembros para habilitar la revisión de equipo.
- Puedes tener los mismos miembros con diferentes roles y permisos para cada stage.
- Las páginas de originación se copian al nuevo stage sin la originación vinculada. Como cada originación admite una sola página, para usarlas en el stage debes vincular una originación distinta del mismo reino.
:::

#### Agregar un nuevo stage

Antes de crear un stage, publica los cambios pendientes del stage de origen. Si tiene cambios sin publicar, la ventana te avisa y el botón **Crear** queda deshabilitado. Publica los cambios y vuelve a abrir la ventana.

Para agregar un nuevo stage a tu web app, sigue estos pasos:

1. En el menú lateral, haz click en channels.
1. Selecciona tu aplicación web.
1. Haz click en configuración de la aplicación.
1. Haz click en stages.
1. Da click en **nuevo stage**.
1. Selecciona el stage de origen y nombra tu nuevo stage.
1. Haz click en **Crear**.

La creación del stage continúa en segundo plano, así que puedes cerrar la ventana. Mientras dura, el nuevo stage no aparece en el listado de stages. Si mantienes la ventana abierta, al terminar verás uno de estos resultados:

- Si se clonaron todos los elementos, aparece el mensaje "Stage creado exitosamente" y el listado se actualiza.
- Si algunos elementos no pudieron clonarse, el stage se crea igual y la ventana muestra la lista de esos elementos y el motivo de cada uno, junto al mensaje "El stage se creó, pero algunos elementos no pudieron clonarse. El detalle queda en el log de creación del stage."
- Si la creación no pudo completarse, la ventana muestra el mensaje "No se pudo completar la creación del stage".


:::tip Tip
En la sección de resumen de tu aplicación web puedes ver los detalles del stage actual. Puedes además dar click en el nombre de tu web app para desplegar un listado de sus stages y navegar entre ellos.
:::

#### Configuración de cada stage

Cada stage tiene su propia configuración. Al crearse, copia la de su stage de origen:

- Los ajustes de las secciones [General](/es/platform/channels/sites.html#general) y [PWA](/es/platform/channels/sites.html#pwa), incluido el reino vinculado.
- Las [variables del sitio](/es/platform/channels/sites.html#variables-del-sitio).
- Los meta tags personalizados y los revisores forzados.
- Los miembros del equipo con sus roles.

No copia las redirecciones personalizadas, el dominio personalizado, los dominios alternativos ni el ID de Google Tag Manager.

Desde ese momento, la configuración de cada stage es independiente: los cambios que hagas en un stage no se trasladan a los demás, ni siquiera al sincronizar. Así, cada stage puede tener valores distintos en sus variables del sitio, por ejemplo la URL de una API de pruebas en `qa` y la de producción en `main`.

Cada stage también puede vincularse a un reino distinto. Para cambiarlo, entra al stage que quieres modificar, ve a [General](/es/platform/channels/sites.html#general) y, en **Zona peligrosa**, usa **Cambiar reino**. Puedes elegir un reino o uno de sus [stages](/es/platform/customers/realms.html#stages): por ejemplo, vincular el stage `qa` de tu aplicación web a un stage de pruebas del reino, para que los usuarios de prueba no se mezclen con los usuarios reales.

#### Sincronizar un stage

:::warning Atención
- No es posible sincronizar elementos que hayan sido creados manualmente de manera separa en diferentes stages antes de la sincronización. En estos casos, los elementos creados a mano deben ser eliminados primero y luego serán recreados automáticamente a través del proceso de sincronización.
- La plataforma solo permite sincronizar cambios publicados. Asegúrate de no tener cambios pendientes por publicar antes de iniciar la sincronización.
:::

Para sincronizar un stage sigue estos pasos:

1. En el menú lateral, haz click en channels.
1. Da click en el nombre de tu aplicación web y selecciona el stage del que quieres sincronzar.
1. En la vista resumen haz click en **sincronizar**.
1. En la vista de sincronizaciones, selecciona el stage al que quieres sincronizar. En esta vista puedes ver todos los elementos con diferencias entre los stages seleccionados. Haz click en ver para obtener más detalles sobre los cambios.
1. Activa las casillas de los elementos que quieres sincronizar.
1. Haz click en **sincronizar**

Los elementos sincronizados quedan como cambios pendientes en el stage de destino. Publícalos ahí para que sean visibles.

**Qué se sincroniza**:

- Las páginas de widget, de contenido y de originación, además de la home.
- Los menús de navegación.
- Los widgets.
- Las plantillas, incluidos los snippets.

**Qué no se sincroniza**:

- La configuración del stage, incluido el reino vinculado. Revisa [Configuración de cada stage](/es/platform/channels/sites.html#configuracion-de-cada-stage).
- Las variables del sitio.
- Los miembros del equipo y sus roles.
- Las redirecciones personalizadas.
- Las entradas de Content: pertenecen a los [espacios](/es/platform/content/spaces.html) de la cuenta y no a la aplicación web, así que no forman parte de ningún stage.


:::warning Atención
- Las páginas y los ítems de menú asociados a segmentos también se sincronizan. Si el elemento ya existe en el stage de destino con segmentos asignados, conserva esos segmentos y no toma los del stage de origen; si no los tiene, recibe los del origen.
- La originación vinculada a una página de originación tampoco se sincroniza: cada stage conserva la suya y esa diferencia no aparece en el listado de elementos por sincronizar.
:::

#### Eliminar un stage

Para eliminar un stage, sigue estos pasos:
1. En el menú lateral, haz click en channels.
1. Da click en el nombre de tu aplicación web y selecciona el stage que quieres eliminar.
1. Haz click en configuración de la aplicación.
1. Haz click en General.
1. En la sección zona peligrosa haz click en **eliminar stage**.
1. En **Nombre de la aplicación**, escribe el nombre completo del stage tal como aparece en el campo **Nombre de la aplicación** de la sección General (por ejemplo, `qa Mi sitio`, no solo `qa`).
1. Haz click en **borrar**.


:::warning Advertencia
Una vez confirmes la eliminación, Modyo inicia un proceso asíncrono y no podrás acceder nuevamente al stage.

Al eliminar un stage se borran todos los elementos asociados a ese stage en la aplicación web, incluyendo páginas y widgets. Además, se elimina la configuración de equipo, roles y otros aspectos relevantes relacionados con el stage.
:::

### Revisión en equipo

La Revisión en Equipo es una herramienta que permite controlar el proceso de publicación de contenido en Modyo.

Al activar la Revisión en Equipo mediante la casilla de **Habilitar revisión en equipo**, estableces que cada elemento debe pasar por distintas etapas de revisión antes de que pueda ser publicado.

Una vez que hayas habilitado la revisión en equipo, puedes realizar las siguientes acciones:

- Definir el **número de aprobaciones** necesarias para que un elemento pueda ser publicado.
- **Restringir la selección de revisores** - Solo quien envía a revisión puede seleccionar quién debe revisar el contenido y únicamente esos revisores podrán aprobar el contenido.
- **Forzar revisión** - Al activar está opción, al menos uno de los usuarios designados como revisores tiene que aprobar el elemento antes de la publicación.
- **Requerir todos** - Con esta opción activa, exiges que todos los usuarios designados como revisores aprueben el elemento antes de que este pueda ser publicado.


:::warning Atención
Al marcar o desmarcar **Habilitar revisión en equipo** y guardar, todos los elementos de la aplicación que estaban **En revisión** o **Aprobado** vuelven a **Borrador**. Si la revisión en equipo queda habilitada, vuelve a enviarlos a revisión.
:::

### Miembros del equipo

Para organizar y gestionar eficientemente el trabajo en Modyo, puedes seleccionar los miembros del equipo que participarán en la elaboración de cada sitio, dándoles acceso a las tareas de escritura, revisión y/o publicación.

El administrador del sitio puede asignar manualmente a los usuarios y el rol que habilita cada una de las funciones: uno de los roles predeterminados o un rol a medida de scope **Channels**.


#### Agregar un nuevo miembro
Para agregar un nuevo miembro para tu sitio, sigue estos pasos:

1. Desde el menú principal de Modyo Platform, despliega la sección **Channels**.
1. Selecciona tu sitio.
1. Expande **Configuración de Sitio**.
1. Haz click en **Miembros del equipo**.
1. Presiona el botón **Agregar miembro**.
1. Busca y selecciona al usuario que deseas agregar al sitio y elige un rol para él.
1. Haz click en **Añadir**.

#### Modificar un rol
Para modificar el rol de un administrador, sigue estos pasos:
1. Haz click en el nombre del administrador.
1. En el modal que se abre, selecciona el nuevo rol.
1. Presiona **Actualizar** para confirmar el cambio.

Los roles predeterminados de scope **Channels** son los siguientes. Para ver el detalle de cada uno, revisa [Roles por sitio](/es/platform/core/roles.html#roles-por-sitio):

- **Viewer**: Este usuario puede ver las páginas, menús, plantillas y widgets del sitio y las variables globales, ver diferencias entre versiones y dejar comentarios. También puede acceder a la vista de sincronización y ver los cambios pendientes de sincronizar. Este rol no tiene autorización para realizar ninguna acción que implique un cambio en la plataforma.
- **Developer**: Este usuario está a cargo del desarrollo estructural de los recursos. Puede crear, modificar y enviar a revisión páginas, widgets, menús y plantillas. Todas las acciones realizadas por un Developer deben pasar por un proceso de revisión antes de su publicación. Puede restaurar una versión anterior de estos recursos (_rollback_), pero no tiene permisos para publicarlos ni eliminarlos, ni tampoco para modificar la configuración del sitio. Existe una variante de este rol llamada Developer CLI, que además de los permisos de un Developer, permite actualizar widgets desde aplicaciones externas, como el [modyo-cli](/es/platform/channels/cli.html).
- **Developer CLI**: Puede crear, modificar y enviar a revisión páginas, widgets, el menú y los templates. Además, puede empujar widgets desde aplicaciones externas.
- **Reviewer**: Este rol permite corregir, aprobar o desechar el trabajo realizado por los Developers. Puede crear, modificar, enviar a revisión y aprobar páginas, widgets, menús y plantillas. También puede publicar cuando se cumplen las condiciones de revisión. No puede editar la configuración del sitio.
- **Admin**: El Administrador del sitio posee los mismos privilegios que los roles anteriores y tiene la capacidad de configurar todo el sitio. Esto incluye la creación, modificación, envío a revisión y aprobación de páginas, widgets, menús y plantillas. Además, puede publicar sin requerir la validación de revisión en equipo.

Al agregar un miembro o modificar su rol, la lista muestra los roles de scope **Channels** que existen en la cuenta en ese momento: los roles predeterminados, con su nombre actual si se renombraron, y los [roles a medida](/es/platform/core/roles.html#roles-a-medida) de ese scope. Un rol predeterminado que se eliminó ya no aparece.

#### Eliminar a un administrador
Para eliminar a un administrador del sitio, sigue estos pasos:
1. Marca la casilla junto al nombre del administrador.
2. Haz click en el botón **Borrar** al final de la lista, en la parte inferior izquierda de la pantalla.

### Redirecciones personalizadas

Modyo cuenta con un sistema de redirecciones personalizadas que te permitirá tomar una URL de tu sitio y automáticamente redirigir mediante un código 301 o 302 a otra sección del sitio.

En esta vista encuentras una tabla con todas las redirecciones que existen actualmente en el sitio. Puedes buscar por path o descripción.

Para crear una nueva redirección, haz click en el botón **Nueva redirección**. En la ventana, completa **Ruta de origen**, **Ruta de destino** y **Código HTTP de redirección** y, si quieres, una **Descripción**; luego haz click en **Agregar redirección**. La ruta de origen se escribe a continuación de la URL de la aplicación, sin la barra inicial.

#### Activar y desactivar redirecciones

Cada redirección cuenta con un interruptor en la columna **Activa** que te permite desactivarla temporalmente sin borrarla, y volver a activarla cuando la necesites. También puedes activar o desactivar varias redirecciones a la vez seleccionándolas y usando las acciones masivas **Activar** y **Desactivar**.

Una redirección desactivada deja de aplicarse de inmediato: su URL de origen vuelve a resolverse como un recurso normal del sitio (una página existente o un error 404). Al reactivarla, vuelve a redirigir de inmediato conservando el código 301 o 302 configurado.

Las redirecciones nuevas, incluidas las importadas por CSV, se crean activadas.

:::warning Atención
La tabla de redirecciones es la penúltima en precedencia, de tal forma que si existe una URL en el sitio que apunta a una [página](/es/platform/channels/pages) o una vista por defecto, verás esa vista en vez de ser redirigido mediante la tabla de redirecciones personalizadas.
:::

Además de crear redirecciones una por una, puedes importar un [archivo CSV](/assets/examples/custom-redirections.csv) con hasta 1000 redirecciones (sin contar la fila de encabezado, si marcas **La primera fila es la cabecera**) y un tamaño máximo de 2 MB.

:::warning Atención
Las columnas requeridas para importar redirecciones son origen y destino.

Puedes seleccionar un código de respuesta 301 o 302 para todos los elementos sin necesidad de tener una columna para ellos.

Si estás importando una redirección con un origen que ya está registrado, no podrás iniciar el proceso de importación. Ajusta tu archivo CSV eliminando la fila con el origen existente o elimina el registro de redirecciones personalizadas del sitio en el que intentas importar el origen.

Las rutas reservadas de la plataforma no se pueden usar como ruta de origen, ni al crear una redirección ni al importarla: `404`, `422`, `500`, `admin`, `auth`, `crossdomain`, `dist`, `forms`, `javascript`, `login`, `logout`, `manifest`, `ping`, `preview`, `profile`, `realms`, `robots`, `search`, `serviceworker`, `session`, `site_logout`, `sitemap`, `stylesheets`, `uploads` y `widget_manager`. La restricción aplica cuando la ruta de origen es exactamente una de ellas. Si el archivo incluye alguna, la importación falla y no se importa ninguna redirección del archivo.
:::

La jerarquía de ubicaciones en los sitios de Modyo sigue este orden:

1. [Vistas por defecto (Home, search)](/es/platform/channels/templates)
1. [Páginas](/es/platform/channels/pages)
1. Redirecciones personalizadas
1. [Configuración de error 404 del sitio](/es/platform/channels/sites.html#general)

:::warning Condiciones para una redirección
Para que una redirección sea exitosa, la ruta de origen no puede existir o tiene que estar despublicada. Si el origen es una página publicada con subpáginas, tienes que despublicar las subpáginas antes de despublicar la página principal.
:::

:::tip Tip
A partir de la versión 10.1 se pueden hacer redirecciones hacia sitios fuera de la cuenta de Modyo.
:::

### Security headers

Habilita este módulo para tu sitio para configurar los encabezados de seguridad HTTP. Ten en cuenta que esta acción no se puede deshacer. Una vez habilitado, tendrás control total sobre los encabezados que deseas utilizar.

Al hacer click en **Habilitar los headers de seguridad para esta aplicación**, la configuración de la aplicación reemplaza la configuración global de headers de seguridad de la plataforma y Modyo carga estos valores iniciales:

- **Habilitar Strict-Transport-Security (HSTS)** activo, con **Duración (max age)** de 1 año e **Incluir subdominios** marcada.
- **Habilitar Referrer-Policy** activo, con la directiva `strict-origin-when-cross-origin`, salvo que la configuración global de la plataforma defina otra.
- **Habilitar X-Frame-Options** activo, con la directiva `DENY`, salvo que la configuración global de la plataforma defina otra.
- Las áreas de texto de Content-Security-Policy y Content-Security-Policy-Report-Only prellenadas con una [política estricta](/es/platform/channels/sites.html#content-security-policy-csp).
- **Habilitar Content-Security-Policy**, **Habilitar Content-Security-Policy-Report-Only**, **Habilitar X-Content-Type-Options** y **Habilitar Permissions-Policy** activos solo si la plataforma define un valor por defecto para los sitios en esos _headers_.
- **Habilitar Cross-Origin-Embedder-Policy**, **Habilitar Cross-Origin-Opener-Policy** y **Habilitar Cross-Origin-Resource-Policy** desactivados.

Revisa estos valores antes de publicar el sitio. En [Valores recomendados](/es/platform/channels/sites.html#valores-recomendados) encontrarás una línea base sugerida para cada _header_.

#### HTTP Strict Transport Security (HSTS)

Indica al navegador que solo puede acceder al sitio mediante HTTPS.
- **Duración (max age)**: Establece el tiempo que el navegador accede al sitio solamente mediante HTTPS. Puedes elegir **6 meses**, **1 año** o **2 años**.
- **Preload**: Incluye la directiva de precarga. Para más información, consulta [HSTS Preload List Submission](https://hstspreload.org/).
- **Incluir subdominios**: Aplica la regla HSTS a todos los subdominios del sitio.

#### Referrer-Policy

El _header_ `Referer` contiene información de la página web anterior desde la cual está vinculando, con el _header_ `Referrer-Policy` puedes controlar cuánta información debe incluirse en el _header_ `Referer`.

- **no-referrer**: No envía información de _referrer_.
- **no-referrer-when-downgrade**: No envía información de _referrer_ a un destino menos seguro.
- **origin**: Envía solo el dominio de origen, elimina las rutas y _query string_.
- **origin-when-cross-origin**: Envía información de _referrer_ para _requests_ del mismo origen. Elimina las rutas y _query string_ para otros destinos.
- **same-origin**: Envía información de _referrer_ solo para _requests_ del mismo origen.
- **strict-origin**: Envía el dominio de origen solo para _requests_ del mismo nivel de seguridad y no envía información de _referrer_ a destinos menos seguros.
- **strict-origin-when-cross-origin**: Envía información de _referrer_ a _requests_ del mismo origen. Envía el origen solo si el nivel de seguridad es el mismo y no envía información de _referrer_ a destinos menos seguros.
- **unsafe-url**: Envía siempre la información de _referrer_.

#### X-Frame-Options

Indica si tu sitio puede ser incluido en un `frame`, `iframe`, `embed`, or `object`.
- **DENY**: El sitio no se puede mostrar en un _frame_.
- **SAMEORIGIN**: El sitio se puede mostrar en _frames_ del mismo dominio.

#### X-Content-Type-Options

Indica que se deben seguir los _MIME types_ anunciados en el _header_ `Content-Type` para evitar _MIME type sniffing_.

#### Reporting-Endpoints

Declara los destinos a los que el navegador envía los reportes que generan otros _headers_, como las violaciones de la política de seguridad de contenido. Es el _header_ que necesitas habilitar para poder usar la directiva `report-to` dentro de tu CSP.

En el área de texto escribe uno o más destinos con la forma `nombre="URL"`, separados por coma:

```bash
default="https://example.com/reports", csp-endpoint="https://example.com/csp"
```

Después referencia el nombre del destino desde tu política, por ejemplo `report-to csp-endpoint`.

#### Content-Security-Policy (CSP)

Controla qué recursos puede cargar el navegador en el sitio para mitigar ataques de inyección de datos y _cross site scripting_. Mientras **Habilitar Content-Security-Policy** está desactivado, la aplicación no envía este _header_ y el navegador carga recursos desde cualquier lugar.

Al habilitar el módulo, el área de texto se prellena con una política estricta: parte de `default-src 'none'` y exige el nonce de la página, interpolado con la variable `csp_nonce`, en los _tags_ `script` y `style`. Si el CSP queda activo con ese valor sin adaptarlo, el navegador bloquea los _scripts_ de tus plantillas que no llevan el atributo `nonce`, aunque se carguen desde el propio sitio, y los recursos de orígenes que la política no lista, por lo que es importante diseñar una política adecuada para tu sitio.

Especifica libremente tu política de seguridad de contenido en el área de texto. Para obtener una guía completa sobre cómo escribir tu política, consulta [Content Security Policy (CSP) de Mozilla Developer Network.](https://developer.mozilla.org/es/docs/Web/HTTP/CSP)

:::warning Atención
Un valor muy estricto puede interferir con algunas características como [Google tag manager](/es/platform/channels/sites.html#general), [PWA](/es/platform/channels/sites#pwa), [Widgets](/es/platform/channels/widgets), [Asset Manager](/es/platform/content/asset-manager), la [modalidad Drop-in de Incode](/es/platform/customers/origination.html#requisitos-de-drop-in) y la [verificación de identidad](/es/platform/customers/origination.html#verificacion-de-identidad) con Amazon Rekognition, incluida la [selfie con verificación de vida](/es/platform/customers/origination.html#selfie), o con NAAT.TECH. Estas integraciones cargan recursos de cada proveedor que tienes que agregar a tu política.
:::

Una política apta para producción debe asegurar que todos los recursos, como imágenes y hojas de estilo, se carguen desde fuentes confiables y requiere que todos los scripts sean seguros y confiables para la aplicación. Por ejemplo, una política estricta para el _template minimal_, que usa el nonce de la página como en la política que precarga Modyo, se vería así:

```bash
default-src 'none'; script-src 'nonce-{{csp_nonce}}' 'strict-dynamic'; style-src 'self' 'nonce-{{csp_nonce}}' https://cdn.materialdesignicons.com; img-src 'self' https://cloud.modyocdn.com data:; font-src 'self' https://cloud.modyocdn.com https://cdn.materialdesignicons.com; connect-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'
```

En esta política:

- `default-src 'none'` sirve de _fallback_ para cualquier tipo de recurso que no tenga su propia directiva y lo bloquea, así que solo se carga lo que permites de forma explícita.
- `script-src` solo ejecuta los _scripts_ que llevan el nonce de la página. Con `'strict-dynamic'`, los _scripts_ que cargan esos _scripts_ también se ejecutan, y los navegadores compatibles ignoran cualquier origen o `'self'` que agregues a la directiva, por lo que todo _script_ de tus plantillas necesita el atributo `nonce`, aunque se cargue desde el propio sitio o desde el CDN.
- `style-src` permite las hojas de estilo del sitio y de los orígenes listados, y los _tags_ `style` _inline_ solo si llevan el nonce. También bloquea los atributos `style` de los elementos; si tus plantillas los usan, agrega `style-src-attr 'unsafe-inline'`, como hace la política que precarga Modyo.
- `base-uri 'self'` impide que un _tag_ `base` inyectado apunte a otro origen. Solo admite una URL base del propio sitio, así que no evita que se cambie la ruta base dentro del mismo origen.
- `object-src 'none'` bloquea los _plugins_ del navegador, como los _tags_ `object` y `embed`.
- `frame-ancestors 'self'` indica qué páginas pueden mostrar el sitio en un _frame_: `'self'` equivale a `SAMEORIGIN` en [X-Frame-Options](/es/platform/channels/sites.html#x-frame-options) y `'none'`, a `DENY`.
- `form-action 'self'` limita a dónde pueden enviar datos los formularios del sitio.

Usa siempre orígenes con `https://` y agrega los de los servicios externos que use tu sitio en la directiva que corresponda, por ejemplo las pasarelas de pago en `form-action`.

La forma vigente de trabajar con nonce es interpolar la variable <code v-pre>{{csp_nonce}}</code> directamente en tu política. Modyo genera un nonce nuevo en cada _request_ y reemplaza la variable tanto en el _header_ como en las plantillas del sitio:

```bash
script-src 'self' 'nonce-{{csp_nonce}}'; style-src 'self' 'nonce-{{csp_nonce}}'
```

:::warning La casilla Habilitar nonce está obsoleta
**Habilitar nonce** agrega el nonce automáticamente a las directivas `script-src` y `style-src` cuando están presentes, pero está marcada como obsoleta en el producto. En configuraciones nuevas interpola <code v-pre>{{csp_nonce}}</code> en la política, así decides exactamente en qué directivas se aplica. Ten en cuenta que si el nonce del _header_ no coincide con el de los _tags_ `script` y `style` de tus plantillas, el navegador bloquea esos recursos y el sitio se renderiza incompleto.
:::

Con el nonce presente en tu política, agrega a la lista permitida los _tags_ `script` y `style` de tus _templates_ usando la misma variable:

```liquid
<script nonce="{{csp_nonce}}">
  alert("todo va a estar bien");
</script>
```

Estas herramientas te pueden ayudar a diseñar una política de seguridad sólida:
- [Google CSP evaluator](https://csp-evaluator.withgoogle.com)
- [ReportURI](https://report-uri.com/home/analyse)
- [CSP validator](https://cspvalidator.org)

#### Content-Security-Policy-Report-Only

Evalúa una política de seguridad de contenido sin aplicarla. El navegador no bloquea nada: solo reporta lo que la política habría bloqueado, lo que te permite probar una política estricta sobre el sitio antes de moverla al _header_ `Content-Security-Policy`.

El área de texto acepta la misma sintaxis que el CSP, incluida la variable <code v-pre>{{csp_nonce}}</code>, y tiene su propia casilla **Habilitar nonce**, igualmente obsoleta. Para recibir los reportes, la política tiene que incluir una directiva `report-to` que apunte a un destino declarado en [Reporting-Endpoints](/es/platform/channels/sites.html#reporting-endpoints).

#### Permissions-Policy

Permite o niega el uso de funciones y APIs del navegador para el sitio; por ejemplo, puedes restringir las APIs sensibles a la privacidad como la cámara o el micrófono y la reproducción automática de videos.

En el área de texto escribe una lista de funciones separadas por coma con la forma `función=(orígenes)`. Una lista vacía `()` bloquea la función, `self` la permite al propio sitio y un origen entre comillas la delega a un _iframe_ de ese origen. Por ejemplo, para bloquear la cámara, el micrófono y la geolocalización:

```bash
camera=(), microphone=(), geolocation=()
```

Si el sitio usa la [verificación de identidad](/es/platform/customers/origination.html#verificacion-de-identidad) o los campos [Documento de identidad](/es/platform/customers/origination.html#documento-de-identidad) o [Selfie](/es/platform/customers/origination.html#selfie) de una originación, el usuario necesita la cámara. En esos campos, con Amazon Rekognition y con la modalidad Drop-in de Incode, la captura ocurre en la página del sitio, así que permite la cámara al propio sitio con `camera=(self)`. Con NAAT.TECH, parte de la captura ocurre en _iframes_ del proveedor, como el que se carga desde la **URL del iFrame** de la integración, así que además tienes que delegar el permiso a esos orígenes, por ejemplo `camera=(self "https://verificacion.example.com")`, y hacer lo mismo con las demás funciones que restrinjas y que el proveedor necesite.

Para obtener una lista completa de las funciones compatibles con los navegadores, consulta la [Permissions-Policy de MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Permissions-Policy).

#### Cross Origin Embedder Policy (COEP)

Configura la inserción de recursos de origen cruzado en el documento. Por ejemplo, si tu documento tiene un encabezado COEP con un valor de require-corp o credentialless, solo puedes acceder a ciertas funciones, como objetos SharedArrayBuffer o Performance.now(), con temporizadores sin restricciones.

En **Directiva** puedes elegir:

- **unsafe-none**: El documento carga recursos de origen cruzado aunque estos no lo autoricen. Es el comportamiento por defecto del navegador.
- **require-corp**: El documento solo carga recursos de origen cruzado que lo autorizan explícitamente mediante CORS o el _header_ `Cross-Origin-Resource-Policy`.
- **credentialless**: El documento carga recursos de origen cruzado sin que lo autoricen, pero las solicitudes sin CORS se envían sin credenciales, como las _cookies_.

Para mas información, consulta la [Cross-Origin-Embedder-Policy de MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cross-Origin-Embedder-Policy).

#### Cross Origin Opener Policy (COOP)

Te permite garantizar que un documento de nivel superior no comparta un grupo de contexto de navegación con documentos de origen cruzado.

COOP aisla el procesamiento de tu documento, por lo que atacantes potenciales no podrán acceder a tu objeto global si lo abren en un popup, lo que previene un conjunto de ataques de origen cruzado.

En **Directiva** puedes elegir:

- **unsafe-none**: El documento puede compartir su grupo de contexto de navegación con documentos de origen cruzado, como los _popups_ que abre. Es el comportamiento por defecto del navegador.
- **same-origin-allow-popups**: Aísla el documento de los de origen cruzado, pero conserva la referencia a los _popups_ que abre si estos no definen COOP o usan `unsafe-none`.
- **same-origin**: El documento solo comparte su grupo de contexto de navegación con documentos del mismo origen que también usan `same-origin`.

Para mas información, revisa la [Cross-Origin-Opener-Policy de MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cross-Origin-Opener-Policy).

#### Cross Origin Resource Policy

Transmite el deseo de bloquear las solicitudes de origen cruzado/sitio cruzado sin-cors al recurso especificado por parte del navegador.

En **Directiva** puedes elegir:

- **same-site**: Solo las solicitudes del mismo sitio, es decir, del mismo esquema y dominio registrable, incluidos sus subdominios, pueden cargar el recurso.
- **same-origin**: Solo las solicitudes del mismo origen, es decir, del mismo esquema, host y puerto, pueden cargar el recurso.
- **cross-origin**: Las solicitudes de cualquier origen pueden cargar el recurso.

Para mas información, consulta la [Cross-Origin-Resource-Policy de MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cross-Origin-Resource-Policy).


#### Service-Worker-Allowed

Amplía el alcance (_scope_) máximo que puede registrar un _service worker_. Por defecto un _service worker_ solo controla las rutas que cuelgan de su propia ubicación; con este _header_ puedes servirlo desde una ruta y darle alcance sobre otra.

- **Directiva**: La ruta que quieres autorizar como alcance, por ejemplo `/`.

:::tip Sitios sin dominio personalizado
En los sitios que no tienen los dominios personalizados activados, Modyo envía el _header_ `Service-Worker-Allowed` apuntando a la ruta del sitio cuando entrega el _service worker_ de la [PWA](/es/platform/channels/sites.html#pwa), pero solo mientras el módulo de headers de seguridad está deshabilitado. Al habilitar el módulo, ese _header_ automático deja de enviarse: si tu PWA lo necesita, activa **Habilitar Service-Worker-Allowed** y escribe en **Directiva** la ruta del sitio, por ejemplo `/miSitio`.
:::

#### Valores recomendados

Esta es una línea base sugerida para un sitio en producción. Ajústala según los servicios externos que use tu sitio y pruébala antes de aplicarla.

| _Header_ | Valor sugerido | Por qué |
|----------|----------------|---------|
| Strict-Transport-Security (HSTS) | **Duración (max age)** de **1 año** o **2 años**, con **Incluir subdominios** marcada. | Obliga a usar HTTPS en el sitio y en sus subdominios durante todo ese tiempo. Marca **Preload** solo si todos los subdominios del dominio sirven HTTPS: la lista de precarga exige una duración de al menos 1 año e incluir los subdominios, por lo que **6 meses** no sirve para precarga, y salir de la lista toma meses. |
| Referrer-Policy | `strict-origin-when-cross-origin` | Envía la URL completa solo dentro del mismo origen. A otros sitios envía solo el origen, sin rutas ni parámetros, y no envía nada al pasar de HTTPS a HTTP. |
| X-Frame-Options | `DENY` si el sitio no se muestra en _frames_, o `SAMEORIGIN` si lo embebes en páginas de tu propio dominio. | Evita que otros sitios lo muestren dentro de un _frame_ para engañar al usuario (_clickjacking_). Define lo mismo en la directiva `frame-ancestors` del CSP, porque los navegadores que la soportan la priorizan sobre este _header_. |
| X-Content-Type-Options | Activo (`nosniff`) | Impide que el navegador interprete un archivo con un tipo distinto al que declara el servidor, por ejemplo un archivo subido como si fuera un _script_. |
| Content-Security-Policy (CSP) | Una política con nonce y `'strict-dynamic'` que incluya `base-uri`, `object-src 'none'` y `frame-ancestors`, como el [ejemplo de política estricta](/es/platform/channels/sites.html#content-security-policy-csp). | Es la principal defensa del navegador contra la inyección de _scripts_ (_cross site scripting_). |
| Content-Security-Policy-Report-Only y Reporting-Endpoints | La política que quieres aplicar, con una directiva `report-to` que apunte a un destino tuyo. | Te permite ver qué bloquearía la política antes de aplicarla. |
| Permissions-Policy | Bloquea las funciones que el sitio no usa, por ejemplo `camera=(), microphone=(), geolocation=()`. | Reduce lo que puede hacer un _script_ de terceros o un _iframe_ embebido. Si usas verificación de identidad con cámara, revisa las excepciones en [Permissions-Policy](/es/platform/channels/sites.html#permissions-policy). |
| Cross-Origin-Opener-Policy (COOP) | `same-origin-allow-popups`, o `same-origin` si el sitio no abre ventanas de otros orígenes, como pasarelas de pago o inicios de sesión externos. | Aísla la ventana del sitio de las ventanas de otros orígenes. Con `same-origin`, las ventanas emergentes de otros orígenes pierden la referencia al sitio y pueden romper esos flujos. |
| Cross-Origin-Resource-Policy (CORP) | `same-site` | Impide que sitios de otros dominios carguen los recursos del sitio, pero permite hacerlo desde tus subdominios. |
| Cross-Origin-Embedder-Policy (COEP) | Desactivado, salvo que necesites aislamiento entre orígenes, por ejemplo para usar `SharedArrayBuffer`. | Con `require-corp`, el navegador bloquea cualquier recurso de otro origen que no lo autorice explícitamente, como imágenes de un CDN, _tags_ de analítica o _widgets_ externos. El aislamiento completo exige además COOP `same-origin`. |

Para activar el CSP sin romper el sitio, despliégalo de forma gradual. Ten en cuenta que Report-Only no desactiva el CSP aplicado: lo que bloquea la política de **Habilitar Content-Security-Policy** sigue bloqueado durante la prueba. Antes de empezar, revisa si ese _header_ quedó activo con la política precargada al habilitar el módulo. Si ya tienes en producción una política aplicada y validada, consérvala mientras pruebas la nueva.

1. Activa **Habilitar Reporting-Endpoints** y declara un destino que reciba los reportes, por ejemplo `csp-endpoint="https://example.com/csp"`.
1. Activa **Habilitar Content-Security-Policy-Report-Only** con la política que quieres aplicar, que puede partir de la que precarga Modyo, y agrégale `report-to csp-endpoint`.
1. Navega el sitio, incluidas las páginas con _widgets_, formularios y originaciones, y revisa los reportes. Ajusta la política hasta que los reportes solo muestren recursos que de verdad quieres bloquear.
1. Copia la política en el área de texto de Content-Security-Policy y activa **Habilitar Content-Security-Policy**. Puedes dejar activo **Habilitar Content-Security-Policy-Report-Only** para probar cambios futuros antes de aplicarlos.

### Variables del sitio

Modyo cuenta con [variables globales](/es/platform/channels/global-variables.html) que puedes utilizar en múltiples sitios. Sin embargo, también puedes crear variables específicas para un sitio en particular o sobreescribir el valor de una variable global existente, con un valor específico para el sitio en particular.

Usar variables te permite reutilizar código HTML, JS, CSS o texto a través de distintos sitios, widgets o plantillas. Si tienes código que se repite en varias partes de tu cuenta, puedes asignar ese valor a una variable para simplificar tus procesos y en caso de que edites el valor de la variable, el cambio se verá reflejado en todos los lugares donde esté en uso la variable.

:::tip Tip
En las variables globales puedes utilizar texto plano, HTML, JavaScript y CSS. Sin embargo, es importante tener en cuenta que no puedes utilizar código Liquid dentro de estas variables. Asimismo, es importante recordar que el contenido de las variables globales tiene un límite máximo de 65.535 caracteres.

Para obtener el valor de la variable en cualquier lugar que acepte Liquid markup, usa su identificador, que es el texto del campo **Nombre** normalizado a minúsculas y guiones:

```liquid
{{ vars.identificador }}
```

Revisa cómo se forma el identificador en [Variables Globales](/es/platform/channels/global-variables.html#crear-una-variable-global).
:::

#### Crear una variable en sitios

Para crear una variable en sitios, sigue estos pasos:

1. Desde el menú lateral principal, haz click en **Channels**.
1. Selecciona tu **Sitio**.
1. En **Configuración de la aplicación**, haz click en **Variables de la aplicación**. Aquí puedes ver el listado de todas las variables globales y las variables del sitio, su información general y un botón para copiar su código en Liquid markup.
1. Haz click en **Nueva Variable**.
1. Completa los campos **Nombre** y **Valor** de la variable.
1. Haz click en **Guardar**.

:::warning Atención
Al utilizar variables, Modyo sigue una jerarquía de preferencia donde las variables definidas en el nivel más bajo tienen prioridad. Las variables definidas en el widget tendrán precedencia sobre las variables definidas en el sitio, y a su vez, las variables definidas en el sitio tendrán precedencia sobre las variables definidas a nivel de cuenta.

Por esto, es importante tener precaución al definir variables en widgets o en el sitio, especialmente si utilizas el mismo nombre que las variables definidas a nivel de cuenta.

:::
