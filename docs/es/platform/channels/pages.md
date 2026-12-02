---
search: true
---

# Pages

Las Páginas (o pages) permiten crear una estructura para tu sitio, añadir contenido no estructurado y personalizar las rutas donde se muestra ese contenido.

Puedes crear tres tipos de páginas: **Página de Widget**, **Página de contenido** y **Página de originación**. Eliges el tipo al crear la página y no puedes cambiarlo después.

Las páginas de widget se basan en un esquema modular que permite crear tu sitio a medida usando HTML, JS y CSS. Podrás arrastrar y acomodar diferentes widgets predefinidos o personalizados creados por tu equipo.

Las páginas de contenido conectan los módulos de Content con Channels. Aquí podrás crear el índice que contiene las entradas y la estructura para todas ellas usando HTML, JS, CSS y Liquid.

Las páginas de originación despliegan un flujo de [Originación](/es/platform/customers/origination.html) a los usuarios finales. Solo puedes crearlas si tu plan incluye Originación y el sitio está conectado a un [reino](/es/platform/customers/realms.html). Cada originación se puede vincular a una sola página, y la página siempre es privada: su restricción por segmentos se configura en la originación, no en la página.


Para editar una página, haz clic en el icono de edición o en el nombre de la página para ir a la vista de edición.

En la vista de edición, encontrarás una barra superior con acciones, una grilla central y una barra lateral con pestañas.

En la barra superior, encontrarás distintas acciones e información:

**Título**: Se encuentra en la parte superior izquierda e indica el nombre de la página que estás modificando. A la derecha del nombre, encontrarás el estado actual de la página: "Borrador", "En revisión", "Aprobado", "Cambios pendientes" o "Publicado". Para aprender más sobre estos estados, puedes revisar la sección de [Versionado](/es/platform/core/#versionado).

**Fecha de publicación**: Si la página ha sido publicada, indicará la fecha de la última publicación.

**Vista previa**: Este icono te permite abrir una pestaña nueva con el modo Vista Previa para visualizar los cambios realizados en la página sin necesidad de publicarla.

:::warning Atención
Puedes previsualizar las páginas como usuario sin sesión o con sesión de Modyo. Para esto, es recomendable iniciar o cerrar la sesión de Modyo en el sitio antes de entrar al modo vista previa, ya que hacerlo dentro de este modo puede generar errores de seguridad como _x-frame-options_ o _mixed-content_, dependiendo de la configuración de dominios personalizados y SSL del sitio.
:::

**Diferencias**: Al hacer clic en el icono de diferencias, accedes a la vista de diferencias de la página, donde puedes seleccionar dos versiones a comparar, permitiendo ejecutar las acciones [restablecer y rollback](/es/platform/core/#revertir-un-cambio).

:::tip Tip
Si tu página está en estado _borrador_, no aparecerá el icono de diferencias, dado que no hay nada con qué comparar la versión editable actual. Para aprender más sobre las diferencias y respaldos, revisa la sección de [versionado](/es/platform/core/#versionado).
:::

**Actividad**: Despliega una barra lateral que muestra la actividad asociada a la página, como modificaciones, publicaciones y comentarios. En la parte inferior de esta barra, puedes escribir comentarios. Si la página está en revisión, todos los revisores asignados recibirán una notificación con el comentario.

**Otras acciones**:

- Archivar: Si una página no está publicada, esta acción te permite archivarla. Cuando una página está archivada, por defecto, no aparece en el índice de página, lo que permite mantener la estructura del sitio limpia.
- Duplicar: Esta acción te permite copiar la versión editable de la página actual. La versión copiada queda en estado _borrador_.

:::warning Atención
Una vez que completes la acción de copiado, serás redirigido a la nueva página, por lo que es importante guardar todos los cambios antes de usar esta acción para evitar la pérdida de información importante.
:::

## Crear una Página
Para crear una nueva página, sigue estos pasos:

1. Dentro del menú principal de Modyo Platform, expande Channels y haz clic en Sitios.
2. Selecciona el sitio al que desees agregar una nueva página.
3. Haz clic en **Pages**.
4. Haz clic en **Nueva Página**.
5. En **Tipo**, selecciona el tipo de página que quieres crear: **Página de Widget**, **Página de contenido** o **Página de originación**.
6. Completa los campos que pide el tipo elegido:
   - **Página de contenido**: selecciona el **Espacio** y el **Tipo** de contenido que va a desplegar la página.
   - **Página de originación**: selecciona la **Originación** que quieres desplegar. Solo aparecen las originaciones publicadas del reino del sitio que todavía no tienen una página asociada.
   - **Página de Widget**: no pide campos adicionales.
7. Ingresa el **Nombre**, la **Ruta** y, si es necesario, selecciona la **Página padre**, luego presiona **Crear**.
8. Personaliza la página según el tipo: agregando o editando widgets en la página de widget, editando el **Index** y el **Show** en la página de contenido, o editando las vistas del flujo en la página de originación.
9. Una vez terminado, haz clic en **Publicar**.

:::warning Atención
Si tu plan no incluye Originación, ese tipo no aparece en el selector. Si aparece pero no puedes seleccionarlo, falta una precondición: la página de originación necesita que el sitio esté conectado a un reino.
:::

Para conocer los tipos de widgets que puedes agregar, consulta [Página de Widget](/es/platform/channels/pages.html#pagina-de-widget).

Para conocer más acerca de páginas de contenido, consulta [Página de Contenido](/es/platform/channels/pages.html#pagina-de-contenido).

Para conocer más acerca de páginas de originación, consulta [Crear una Página de Originación](/es/platform/customers/origination.html#crear-una-pagina-de-originacion).

**Acción principal**: Es el botón verde en la parte superior derecha que puede tomar distintas formas:

- Guardar: Permite guardar los cambios realizados en la página.
- Enviar a revisión: Si la revisión en equipo está habilitada y no hay cambios pendientes, esta acción permite enviar la página a revisión y asignar revisores.
- Publicar: Si la página está aprobada, puedes ir a la [vista de publicación conjunta](/es/platform/channels/sites.html#revision-y-publicacion-conjunta) usando esta acción.

:::tip Tip
- Si una página tiene un padre, solo puedes publicarla si este ya está publicado o si lo seleccionas en la misma [publicación conjunta](/es/platform/channels/sites.html#revision-y-publicacion-conjunta).
- Si una página tiene hijos, solo puedes despublicarla si todos ellos se encuentran despublicados.
- Si una página tiene hijos, solo puedes archivarla si todos ellos se encuentran archivados.
:::

**Acciones secundarias**:
- Forzar publicación: Si eres administrador del sitio, puedes usar esta opción para publicar la página en cualquier momento, incluso saltándote la revisión en equipo.
- Despublicar: Si la página está publicada, esta acción te permite despublicarla.

La grilla central es donde puedes posicionar tus widgets. Puedes moverlos utilizando la funcionalidad _drag-and-drop_.

En la sección lateral derecha, hay tres pestañas:

- **Añadir**: Permite seleccionar widgets de un listado para añadirlos a la grilla.
- **Editar**: Permite cambiar las opciones de configuración del widget seleccionado.
- **Propiedades**: Permite modificar el nombre, la página padre, el layout, la ruta, el extracto, la delegación de rutas, la grilla, la privacidad y los meta tags personalizados de la página.


### Insertar una imagen con Liquid

Modyo recomienda usar el tag de Liquid y no el asset URL para insertar imágenes en tu contenido. Esto te permite redimensionar o sustituir una imagen en todos los lugares donde esté en uso y asegurarte que cualquier cambio se refleje de inmediato.

Además, Modyo convierte la imagen a formato webp con calidad lossless de compresión. Lo que genera imágenes más pequeñas, con tiempos de carga menores y sin perder calidad.


#### Para obtener el código Liquid de una imagen:

1. Haz click en el ícono de media sobre tu área de trabajo
1. Haz click sobre la imagen.
1. Haz click en el ícono de copiar, junto al tag de Liquid de la imagen.

#### Para sustituir una imagen, sigue estos pasos:

1. Haz click en content.
1. Selecciona el espacio donde está la imagen que quieres modificar.
1. Haz click en media.
1. Selecciona la imagen que quieres sustituir.
1. Haz click en el ícono de cargar imagen sobre la imagen actual.
1. Selecciona la imagen nueva.
1. Da click en **actualizar información**.

:::tip Tip
Es necesario que el CDN de tu cuenta esté en la nube para que los cambios se reflejen de inmediato, de lo contrario deberás solicitar la invalidación de caché, mediante un ticket a [Modyo](https://support.modyo.com/hc/en-us).
:::

## Página de Widget

En la pestaña **Añadir** de la barra lateral encuentras dos grupos. Bajo **Bloques** están los widgets preestablecidos que trae Modyo:

- **HTML**: Te permite ingresar código HTML, CSS y Liquid. Si el código incluye una etiqueta `<script>`, Modyo no guarda la página y te avisa que los scripts no están permitidos.
- **Texto enriquecido**: Te permitirá hacer uso de un editor de texto enriquecido, en el que puedes darle formato al texto y cambiar entre la vista de código y texto enriquecido. Al igual que el bloque **HTML**, interpreta Liquid.
:::warning Atención
El widget de texto enriquecido cuenta con un formateador automático, por lo que el código que escribas en la vista de código puede verse afectado.
:::

Bajo **Widgets** están tus widgets personalizados, es decir, los que creaste y publicaste en el [widget builder](/es/platform/channels/widgets.html). Ahí tienes un acceso directo a cinco de ellos y con **Ver todos los widgets** abres el listado completo del sitio.

:::tip Tip
Los widgets **Listado de contenido** y **Contenido destacado** ya no existen en el producto. Para desplegar listados de entradas y su detalle usa una [Página de Contenido](/es/platform/channels/pages.html#pagina-de-contenido), y para carruseles o destacados a medida crea un [widget personalizado](/es/platform/channels/widgets.html).
:::

Una vez seleccionado un widget en la sección central, el foco pasará a la pestaña lateral, donde podrás encontrar distintas opciones de configuración del widget y en caso de seleccionar un widget personalizado, encontrarás un link para ir directamente a su vista de edición en [widget builder](/es/platform/channels/widgets) y el listado de variables que el widget está usando. Si quieres sobrescribir el valor de una variable en particular para esa instancia del widget en esa página, debes seleccionar el checkbox a la izquierda de la variable y cambiar el valor que toma.

### Propiedades

En esta pestaña encontrarás los controles de la página de widget, en el mismo orden en que aparecen en el panel. **Grilla** también está en la página home, y **Delegar rutas hijas a esta página** solo existe aquí: las páginas de contenido y de originación no tienen ninguno de esos controles.

- **Nombre**: El nombre de la página.
- **Página padre**: La página bajo la cual se anida esta. Solo puedes elegir páginas de widget del sitio que estén publicadas, programadas o despublicadas.
- **Layout**: La plantilla de layout publicada del sitio que envuelve la página. Las administras en [Plantillas](/es/platform/channels/templates.html).
- **Ruta**: El path relativo de la página, por ejemplo `mi-increible-pagina`.
- **Extracto**: Un resumen de hasta 255 caracteres que se usa en los meta tags de la página.
- **Delegar rutas hijas a esta página**: Revisa [Delegación de rutas](/es/platform/channels/pages.html#delegacion-de-rutas).
- **Grilla**: Revisa [Grillas](/es/platform/channels/pages.html#grillas).
- **Privacidad**: Revisa [Privacidad](/es/platform/channels/pages.html#privacidad).
- **Meta tags personalizados**: Revisa [Meta tags](/es/platform/channels/pages.html#meta-tags).

:::warning Atención
La **Ruta** solo admite letras sin acentos ni ñ, números, guion (`-`) y guion bajo (`_`). La ruta completa de la página, que incluye las rutas de sus páginas padre, no puede superar los 255 caracteres. Si cambias la ruta de una página padre y la ruta completa de alguna de sus hijas pasa de ese largo, el cambio no se guarda.

Páginas de distinto tipo pueden compartir la misma ruta. En ese caso, el sitio muestra la página de widget antes que la de contenido, y la de contenido antes que la de originación.

Modyo cuenta con rutas reservadas, por lo que no podrás usarlas como ruta de una página de primer nivel, es decir, una página sin **Página padre**:
<table style="border: none;"><tbody><tr style="border: none;">
<td style="border: none;"><ul>
<li>404</li>
<li>422</li>
<li>500</li>
<li>admin</li>
<li>auth</li>
</ul></td>
<td style="border: none;"><ul>
<li>crossdomain</li>
<li>dist</li>
<li>forms</li>
<li>javascript</li>
<li>login</li>
</ul></td>
<td style="border: none;"><ul>
<li>logout</li>
<li>manifest</li>
<li>ping</li>
<li>preview</li>
<li>profile</li>
<li>realms</li>
</ul></td>
<td style="border: none;"><ul>
<li>robots</li>
<li>search</li>
<li>serviceworker</li>
<li>session</li>
<li>site_logout</li>
</ul></td>
<td style="border: none; vertical-align: top;"><ul>
<li>sitemap</li>
<li>stylesheets</li>
<li>uploads</li>
<li>widget_manager</li>
</ul></td>
</tr></tbody></table>
:::

### Grillas

La grilla define las zonas de la página en las que puedes soltar widgets. Al cambiar de grilla, los widgets se reacomodan en las zonas de la grilla nueva. En el selector eliges entre nueve grillas, identificadas por el mismo valor que devuelve `grid.resolve_type` en Liquid:

| Grilla                       | Zonas                                                                   |
|------------------------------|-------------------------------------------------------------------------|
| `full_grid`                  | Una zona principal a todo el ancho.                                     |
| `full_two_cols_grid`         | Zona principal a todo el ancho más dos columnas.                        |
| `full_three_cols_grid`       | Zona principal a todo el ancho más tres columnas.                       |
| `side_left_grid`             | Zona principal más una barra lateral a la izquierda.                    |
| `side_right_grid`            | Zona principal más una barra lateral a la derecha.                      |
| `side_left_one_col_grid`     | Zona principal, barra lateral a la izquierda y una zona a todo el ancho.|
| `side_right_one_col_grid`    | Zona principal, barra lateral a la derecha y una zona a todo el ancho.  |
| `side_left_three_cols_grid`  | Zona principal, barra lateral a la izquierda y tres columnas.           |
| `side_right_three_cols_grid` | Zona principal, barra lateral a la derecha y tres columnas.             |

Para recorrer los widgets de cada zona desde tus plantillas, revisa los objetos de [grilla](/es/platform/channels/liquid-markup/objects.html#grid).

### Delegación de rutas

Al activar **Delegar rutas hijas a esta página**, Modyo entrega esta misma página para cualquier sub-ruta que no corresponda a otra página de widget del sitio, y tu router de JavaScript toma el control absoluto de esas sub-rutas. Esto incluye las páginas de contenido y de originación que anides bajo ella: sus URLs muestran la página que delega.

:::tip Tip
En las páginas de contenido no necesitas delegar rutas: el **Index** resuelve la ruta del listado y el **Show** resuelve la sub-ruta de cada entrada.
:::

## Página de Contenido

Despliega las [entradas](/es/platform/content/entries) de tus [tipos de contenido](/es/platform/content/types) desde una sola página usando páginas de contenido.

### Requisitos previos

Para poder mostrar contenido en un sitio, debes cumplir con ciertas condiciones:

- Contar con un espacio con al menos un idioma (el mismo del sitio) y con por lo menos un Tipo de contenido. Para más información, ve a [Crear un Espacio](/es/platform/content/spaces#crear-un-espacio) y [Crear un Tipo](/es/platform/content/types#crear-un-tipo)
- Contar con entradas publicadas en el idioma del sitio. Para más información, ve [Entradas](/es/platform/content/entries) y [Localización](/es/platform/content/spaces#localizacion)

:::tip Tip
Puedes usar el nombre que desees para las vistas, sin importar a que tipo o espacio lo quieras asociar. Siempre debes tener en consideración que las entradas solo se mostrarán si tienen una versión publicada en el idioma del sitio en el que estás creando estas vistas.
:::

Estas páginas están compuestas por dos secciones **Index** y **Show**.

### Index

La página índice que contiene el listado de todas las entradas del tipo de contenido. Aquí podrás seleccionar las siguientes opciones:

#### Edit

- **Habilitar Index de entradas**: Activado por defecto. El índice responde en la **Ruta** de la página, que incluye las rutas de sus páginas padre, no en su nombre. Si desactivas esta opción, solo son accesibles las URLs de cada entrada (**Show**) y la ruta del índice responde con un error 404.
- **Layout**: La plantilla Layout que va a cargar para el Index.
- **Custom Meta Tag**: Agrega custom meta tags para optimizar el SEO del índice. Este meta tag solo será cargado para el Index, no para el Show. También puedes utilizar Liquid para cargar meta tags dinámicos.

### Show

La pestaña en donde defines como van a lucir las entradas dinámicas. Aquí podrás seleccionar las siguientes opciones:

#### Edit:

- **Layout**: La plantilla Layout que va a cargar para el Show.
- **Custom Meta Tag**: Agrega custom meta tags para optimizar el SEO del show. Este meta tag solo será cargado para el Show, no para el Index. También puedes utilizar Liquid para cargar meta tags dinámicos.

Un ejemplo básico de código Liquid+HTML que puedes usar en **Show** es:

```html
<div>
  <h1 class="title">{{ entry.name }}</h1>
  <time>{{ entry.published_at | format_date }}</time>
  <span class="url">
    <a href="{{request.url}}">{{request.url}}</a>
    </span>
</div>

<div>
  <div class="description">
    {{ entry.description }}
  </div>
</div>
```

Este snippet toma `entry.name`, `entry.published_at`, `request.url`, y `entry.description` para generar una página dinámica dependiendo de la entrada que selecciones.

:::tip Tip
Para aprender más sobre cómo usar Liquid, dirígete a [Liquid markup](/es/platform/channels/liquid-markup).

Para aprender que campos puedes utilizar con el objeto `entry`, ve [Objetos de Content](/es/platform/channels/liquid-markup/objects.html#entry).
Se puede complementar con el uso de [Filtros de contenido](/es/platform/channels/liquid-markup/filters#content).
:::

#### Propiedades

Muestra el tipo de contenido y el espacio al cual pertenece esta página. Además tendrás opciones para cambiar el nombre, la página padre, la ruta, el extracto, la opción **Usar categorías** y la [privacidad](/es/platform/channels/pages.html#privacidad). Para conocer cómo **Usar categorías** cambia las URLs de la página, revisa [URLs con categorías](/es/platform/channels/pages.html#urls-con-categorias).

:::tip Tip
En el caso de que el custom domain esté habilitado, para encontrar la forma de la URL debes ir a ``Configuración del Sitio > Dominios``.

En caso de que no se encuentre habilitado, la URL será de la forma `account_url/site_host`.
:::

El extracto se agrega como parte de los meta tags para mejorar el SEO. Esto es posible tanto para todos los tipos de páginas y [Plantillas](/es/platform/channels/templates). Dentro del `<head>` se agrega un tag:

```html
<meta name="description" content="{{ page.excerpt }}"/>
```

#### URLs con categorías

Con la opción **Usar categorías** activada, la ruta completa de la [categoría](/es/platform/content/categories.html) de cada entrada pasa a formar parte de sus URLs. Por ejemplo, para una página de contenido con ruta `blog`, una categoría `viajes` y una entrada con slug `visita-chile`:

- El índice responde en `blog` con todas las entradas y en `blog/viajes` con las entradas de la categoría `viajes` y de sus subcategorías.
- Si la entrada pertenece a `viajes`, responde en `blog/viajes/visita-chile`. Si no tiene categoría, responde en `blog/visita-chile`.
- La URL de la entrada que entrega el objeto `entry` en Liquid incluye la ruta de su categoría.

Con la opción desactivada, cada entrada responde en `blog/<slug>`, sin importar su categoría (la del ejemplo, en `blog/visita-chile`), y el índice solo responde en `blog`. Para leer desde tus plantillas la categoría que viene en la URL, usa las variables `category_path` y `category` de [las páginas de contenido](/es/platform/channels/liquid-markup/variables.html#de-las-paginas-de-contenido).

## Privacidad

Si habilitas la privacidad en una página, entonces se requerirá una sesión para poder ver esta página. Junto a la privacidad, también puedes asociar [Segmentos](/es/platform/customers/segments), de tal manera que solo los usuarios que pertenezcan a esos segmentos podrán acceder a esta página. Quienes no tengan sesión son redirigidos para iniciar sesión en el sitio. Quienes tengan sesión pero no pertenezcan a los segmentos seleccionados ven la [vista 404](/es/platform/channels/templates.html#errores-en-vistas) del sitio, o van al home si está activa la opción **Redireccionar al home cuando una URL no se encuentra**.

La privacidad solo está disponible si el sitio está conectado a un [reino](/es/platform/channels/sites.html#general). Sin reino, la casilla **Privado** aparece deshabilitada y no puedes asociar segmentos. Los segmentos que puedes elegir son los del reino del sitio.

Cuando creas una página de widget o de contenido con una **Página padre**, la nueva página toma la privacidad y los segmentos de ese padre. Después puedes cambiarlos en sus **Propiedades** sin afectar al padre.

## Meta tags

Los meta tags definen el contenido de una página y los motores de búsqueda dependen de estos para proveer el listado de una búsqueda al usuario. En esta sección podrás añadir meta tags a las páginas y modificar el valor de los meta tags existentes, para enriquecer el SEO de la página. Con los tags añadidos a las páginas, podrás decidir si usar el valor por defecto, sobrescribir el valor disponible para el tag, o eliminar el tag de la página.

Para acceder al listado de meta tags de la página, debes usar el objeto de Liquid <span v-pre>`{{ page.meta_tags }}`</span>. Te recomendamos ver el ejemplo en la sección SEO del [Template builder](/es/platform/channels/templates#seo).

### Agregar un nuevo meta tag

Para agregar un nuevo meta tag a tu sitio, sigue estos pasos:

1. En Modyo Platform, desde el menú principal, expande **Channels**, y haz click en **Sitios**.
1. Haz click en tu Sitio.
1. Expande **Configuración de sitio** y haz click en **SEO**.
1. En la sección de Meta tags personalizados, haz click en **Nuevo meta tag**.

En la pantalla que aparece tienes la opción de elegir entre diferentes meta tags y asignarles un valor. Este valor puede ser dinámico si se utiliza Liquid. Si activas la opción **Replicar meta tag en páginas**, se creará un meta tag en la sección de Propiedades de todas tus páginas.

Como parte de la Plantilla `base`, incluimos el Snippet `seo` que contiene la información necesaria para imprimir los valores de los meta tags dependiendo si es un Sitio, una Página, o una Entrada.

:::tip Tip
Debes tener en cuenta que para que los meta tags tengan efecto en tu página, debes publicar los cambios.
:::

Para más información acerca de como usamos meta tags dinámicos en los sitios, visita [configuración del sitio, sección SEO](/es/platform/channels/sites#seo).

