---
search: true
---

# Entradas

Las entradas son la forma de desplegar en tus sitios el contenido creado en un espacio. Puedes ver tus entradas desde los sitios creados en Modyo Platform, en el módulo de Channels, o en sitios externos mediante nuestra API.

En un espacio, las entradas se separan por tipos de contenido. El tipo de contenido define la estructura básica y los requerimientos y validaciones necesarios para que una entrada pueda publicarse.

Adicionalmente, al emplear los módulos de Channels y Customers, puedes crear sitios capaces de segmentar entradas y mostrarlas solo a usuarios específicos.


## Sobre la interfaz

En la interfaz de entradas, puedes ver una lista con todos los contenidos generados por los usuarios, ordenados por fecha de última actualización.

Las columnas de la lista de entradas son:

- **Estado**: Estado de la entrada: **Publicado**, **Programado**, **Borrador**, **Cambios pendientes**, **En revisión**, **Aprobado**, **Archivado** o **No traducido**.
- **Nombre**: Nombre del contenido.
- **Tipo**: [Tipo](/es/platform/content/types) de contenido.
- **Actualizado en**: Fecha de la última actualización guardada del contenido. Es la única columna por la que puedes ordenar la lista.
- **Autor**: Nombre del autor del contenido.

También puedes filtrar la vista con filtros predeterminados:

- **Tipo**: [Tipo](/es/platform/content/types) de contenido.
- **Estado**: **Publicado**, **No publicado**, **Programado** y **Archivado**. Puedes elegir más de un estado.
- **Categoría**: Categoría asignada a las entradas. El resultado incluye también las entradas asignadas a las subcategorías de la categoría que elijas.
- **Idioma**: Idioma del contenido.
- **Traducción**: Estado de traducción de la entrada. Si una entrada no tiene versión en el idioma seleccionado, se considera "no traducida".
- **Tags**: Tags asignados a las entradas del espacio.
- **Autor**: Administrador que creó la entrada. La lista solo ofrece a los usuarios que tienen al menos una entrada en el espacio.
- **Segmentos**: Segmentos asignados a las entradas. Este filtro aparece solo cuando el espacio está asociado a un reino de usuarios.
- **Barra de búsqueda**: Muestra las entradas cuyo nombre o identificador contiene el texto que escribes.

:::tip Tip
Da click en el menú de Filters en la parte superior derecha de la lista de entradas para agregar o eliminar cualquiera de las opciones de filtrado del encabezado.
:::

### Filtros por campos del tipo

Cuando filtras el listado por **Tipo**, debajo de los filtros comunes aparece el bloque **Filtros de campos de contenido**, con un filtro por cada campo filtrable del tipo que elegiste. Con ellos acotas el listado a las entradas que tienen un valor determinado en uno de sus campos.

Solo ocho tipos de campo se pueden usar como filtro: **Booleano**, **Checkbox**, **Decimal**, **Dropdown**, **Entero**, **Fecha**, **Opciones múltiples** y **Radio**. Los demás tipos de campo del tipo de contenido no aparecen en el bloque.

Cada filtro se adapta al campo que representa:

- **Fecha**: filtra por un rango de fechas.
- **Entero** y **Decimal**: filtran por una comparación numérica.
- **Booleano**: filtra por True o False.
- **Checkbox**, **Dropdown**, **Opciones múltiples** y **Radio**: filtran por los **Valores permitidos** que definiste en el campo. En **Checkbox** y en **Opciones múltiples** puedes marcar más de un valor a la vez.

:::tip Tip
El bloque solo existe mientras el filtro de **Tipo** esté activo, porque cada tipo de contenido define sus propios campos. Si cambias o quitas el filtro de **Tipo**, los filtros por campo se descartan.
:::


## Acciones masivas

Selecciona una o más entradas y da click en el recuadro de Acciones masivas para:

- **Editar masivamente**: Esta opción abre una interfaz donde puedes modificar múltiples entradas a la vez, seleccionando los campos que deseas sobrescribir y aplicando los cambios.

:::warning Importante
La opción de editar masivamente entradas solo esta disponible para entradas del mismo tipo y solo es visible si filtras las entradas por tipo.
:::

Puedes cambiar la **Categoría**, la **Privacidad** y todos los campos del tipo, excepto los de tipo **Grupo**. **Privacidad** solo aparece si el espacio está asociado a un reino de usuarios y te permite marcar las entradas como **Privado** y asignarles segmentos. Para editar masivamente necesitas el permiso **Edición Masiva de Entradas**.

Una vez hechos los cambios, da click en **Siguiente** en la parte superior de la pantalla para ver el resumen de tus cambios. Da click en "Guardar" confirmar los cambios.

Estas entradas ahora tendrán cambios pendientes y debes publicarlas. Para ello, puedes hacer uso de la acción masiva "Publicar".


:::warning Atención
Al usar la edición masiva de entradas estás sobreescribiendo los valores para los campos seleccionados en todas las entradas seleccionadas, por lo que los valores que existían antes de la edición conjunta ya no estarán disponibles en la versión editable.

Para recuperar un valor específico de una entrada, accede a la vista de edición de entradas y selecciona la opción **Diferencias** para revisar los valores previos de una entrada.
:::

- **Agregar o quitar tags**: Abre una ventana para modificar los tags de toda la selección. En **Añadir nuevos tags** escribes o eliges los tags que quieres sumar, y bajo **Tags en los elementos seleccionados** ves los tags que ya tienen esas entradas, con la cantidad de entradas que usa cada uno: **Aplicar a todas** suma ese tag al resto de la selección y el ícono de eliminar lo quita de todas. Da click en **Guardar** y confirma para aplicar los cambios.
- **Publicar**:  Publica las entradas seleccionadas que tengan cambios pendientes o estén en estado borrador. Las entradas con valores que no pasan las validaciones, por ejemplo un campo requerido vacío, no se publican. Revisa el estado de las entradas en el listado para confirmar cuáles se publicaron.
- **Forzar publicación**: Si está habilitada la revisión en equipo, los administradores del espacio ven esta acción en lugar de **Publicar**. Publica las entradas seleccionadas que tengan cambios pendientes o estén en estado borrador, sin necesidad de pasar por el proceso de revisión.
- **Despublicar**
- **Archivar**: Archivar en masa solo tiene efecto en las entradas seleccionadas que no estén publicadas. Si intentas archivar una entrada publicada, la acción no tendrá efecto.
- **Restaurar**: Saca del archivo las entradas seleccionadas y las devuelve al estado borrador. Solo alcanza a las entradas archivadas, así que conviene filtrar el listado por el estado **Archivado** antes de usarla.
- **Borrar**: Elimina las entradas archivadas de la selección. Requiere el permiso **Eliminar Entradas**.

:::danger Peligro
**Borrar** elimina las entradas seleccionadas junto con todos sus respaldos y no se puede deshacer. El borrado alcanza solo al idioma que tienes seleccionado en el listado: las traducciones de esas entradas a otros idiomas se conservan.
:::

:::tip Tip
Las acciones masivas se ejecutan en segundo plano y es posible que no veas los cambios inmediatamente, por lo que deberás esperar un momento y refrescar la vista luego de ejecutar una acción masiva.
:::

### Creación masiva vía API

A través de la [API de administración](/es/platform/core/api.html) puedes crear hasta **100 entradas** en una sola solicitud, por ejemplo para alimentar un espacio desde una fuente externa:

```
POST /api/admin/content/spaces/{space_id}/entries/bulk?bulk_action=create
Content-Type: application/json
```

```json
{
  "target_locale": "es-cl",
  "entries": [
    {
      "content_type_id": 123,
      "name": "Mi primera entrada",
      "slug": "mi-primera-entrada",
      "tags": ["alpha"],
      "field_values": [
        { "field_id": 10, "type": "string", "value": "hola" }
      ]
    }
  ]
}
```

Considera lo siguiente:

- La creación es **asíncrona**: el endpoint responde `202` con un `job_id`, que es el UUID del background job y el valor que debes usar en `GET /api/admin/background_jobs/{uuid}` para consultar el progreso y los resultados. El resultado incluye los `uuid` de las entradas creadas y los errores de validación por índice.
- Las entradas inválidas se reportan en los resultados sin abortar el resto del lote.
- Las entradas se crean como **borradores**: para publicarlas usa la acción masiva de publicación con los `uuid` creados.
- Si omites `target_locale`, se usa el idioma por defecto del espacio. Para crear la **traducción** de una entrada existente, envía su `uuid` junto con otro `target_locale`.
- Los `field_values` soportan los mismos tipos de campos que la creación individual de entradas.



## Crear y publicar una entrada

Para crear una entrada, sigue estos pasos:

1. En el menú lateral selecciona Content.
1. Selecciona tu espacio.
1. Haz click en Entradas
1. Haz click en **Nueva entrada**.
1. Selecciona el tipo de contenido, nombre e identificador.
1. Haz click en **Crear**.
1. Una vez creada la entrada, puedes incluir el contenido que requieras. La entrada tendrá la estructura definida en el tipo de contenido que seleccionaste.
1. Haz click en **Guardar**.
1. Haz click en **Publicar**.


:::tip Tip
El nombre y el identificador son obligatorios: el botón **Crear** se habilita cuando eliges el tipo de contenido y completas ambos campos. Al escribir el nombre, Modyo propone un identificador a partir de él, que puedes editar antes de crear la entrada.
:::

## Traducir una entrada

Para traducir una entrada, debes primero añadir el idioma a tu espacio. Para ello, sigue estos pasos:

1. En el menú lateral, selecciona Content.
1. Haz click en tu espacio.
1. Da click en Configuración del espacio
1. Haz click en Localización.
1. Selecciona el idioma que quieres agregar y haz click en **Añadir idioma**.


Una vez que tu espacio tenga ya los idiomas que requieres, puedes ya traducir tus entradas, para ello:

1. En el menú lateral, selecciona Content.
1. Haz click en tu espacio.
1. Selecciona Entradas.
1. Del listado de entradas, da click en la entrada que quieres traducir para abrir la vista de edición.
1. Da click en el recuadro de idioma junto al título de tu entrada y selecciona el idioma al cual quieres traducir tu entrada.
1. Haz click en el botón de más acciones (...) y selecciona **Copiar desde idioma**.
1. Selecciona el idioma desde el cual quieres copiar el contenido.
1. Confirma tu selección.
1. Ingresa en los campos tu contenido.
1. Haz click en **Guardar**.
1. Haz click en **Publicar**.


### Publicar una entrada

Para publicar una entrada en Modyo, sigue estos pasos:

1. En el menú lateral, selecciona Content.
1. Haz click en tu espacio.
1. Selecciona Entradas.
1. Del listado de entradas, da click en la entrada que quieres publicar.
1. En la parte superior de la pantalla, haz click en **Guardar**.
1. Si tienes permisos de administrador, el botón de **Guardar** cambia a **Publicar** y puedes proceder a publicar tu entrada. De lo contrario, otro usuario con permisos de Administrador puede hacerlo. Si está activa la revisión en equipo, pasará por ese proceso antes de publicarse.

Puedes encontrar más información de revisión en equipo en la sección [Revisión en Equipo](/es/platform/core/#revision-en-equipo).


### Despublicar una entrada

Despublicar una entrada permite pasar la entrada a estado Borrador y ocultarla del público. Si la revisión en equipo está activada, deberá pasar por ese flujo nuevamente para publicarla.

Para despublicar:
1. En el menú lateral, selecciona Content.
1. Haz click en tu espacio.
1. Selecciona Entradas.
1. Del listado de entradas, marca la casilla de la entrada que quieres despublicar.
1. Expande el menú de Acciones Masivas
1. Haz click en **Despublicar**.


### Programar la publicación de una entrada

En lugar de publicar de inmediato, puedes fijar la fecha y la hora en que la entrada aparece en tus sitios y, en la misma ventana, la fecha en que deja de estar visible.

1. En el menú lateral, selecciona Content.
1. Haz click en tu espacio.
1. Selecciona Entradas.
1. Del listado de entradas, da click en la entrada que quieres programar.
1. En la parte superior de la pantalla, haz click en **Publicar** para abrir la ventana **Opciones de Publicación**.
1. Marca **Publicar en** y elige la fecha y la hora en **Selecciona una fecha**.
1. Si además quieres que la entrada deje de estar visible en una fecha determinada, marca **Despublicar en** y elige la fecha y la hora.
1. Haz click en **Programar publicación**.

Al confirmar, la entrada queda con una versión programada y aparece en el listado con el estado **Programado**. Puedes seguir trabajando en su versión editable sin alterar lo que quedó programado.

Ten en cuenta:

- Cada entrada admite una sola publicación programada por idioma. Si programas una segunda publicación, la ventana te advierte con "Vas a sobreescribir la actual publicación programada" y la nueva reemplaza a la anterior.
- Si eliges **Publicar ahora** cuando ya hay una publicación programada, la ventana te advierte con "La publicación programada será cancelada": al confirmar, la entrada se publica de inmediato y la programación se descarta.
- Si eliges una fecha de publicación que ya pasó, la entrada se publica de inmediato en lugar de quedar programada.
- La fecha de despublicación no puede estar en el pasado. Si lo intentas, Modyo rechaza la operación con el mensaje "La fecha de despublicación programada no puede estar en el pasado".

Para programar solo la despublicación de una entrada que ya está publicada, haz click en **Despublicar** en la parte superior de la pantalla, marca **Despublicar en** en la ventana **Opciones de despublicación**, elige la fecha y la hora, y confirma con **Programar despublicación**.

:::tip Tip
El comportamiento completo de la versión programada, incluida la notificación que recibes cuando la acción se ejecuta, está en la sección de [versionado](/es/platform/core/#versionado).
:::

### Eliminar entradas

Solo puedes borrar entradas archivadas, y **Archivar** no está disponible mientras la entrada esté publicada. Si la entrada está publicada, primero [despublícala](#despublicar-una-entrada).

Para eliminar una entrada:

1. En el menú lateral, selecciona Content.
1. Haz click en tu espacio.
1. Selecciona Entradas.
1. Del listado de entradas, da click en la entrada que quieres eliminar.
1. Si la entrada aún no está archivada, haz click en el botón de más acciones (...) y selecciona **Archivar**.
1. Haz click en el botón de más acciones (...) y selecciona **Borrar**.
1. Da click en **Ok** para confirmar.

:::danger Peligro
**Borrar** elimina la entrada solo en el idioma que tienes seleccionado, junto con todos sus respaldos, y no se puede deshacer. Las traducciones de la entrada a otros idiomas se conservan. La acción requiere el permiso **Eliminar Entradas**.
:::

### Vista previa

Modyo te permite visualizar como se verá tu entrada publicada en múltiples sitios, previo a que la publiques.

Además, puedes previsualizar el contenido como usuario sin sesión o usuario con sesión de Modyo. Recomendamos iniciar o cerrar la sesión de Modyo en el sitio antes de entrar al modo vista previa, para evitar errores de seguridad del tipo x-frame-options o mixed-content.

:::tip Tip
Deberás configurar previamente la página de contenido en la aplicación para activar la opción de vista previa. Para obtener más detalles sobre cómo configurarla, consulta la sección de [contenido](https://docs.modyo.com/es/platform/content) de la documentación.
:::

Para previsualizar tu contenido:

1. En el menú lateral, selecciona Content.
1. Haz click en tu espacio.
1. Selecciona Entradas.
1. Del listado de entradas, da click en la entrada que quieres previsualizar.
1. Da click en el ícono de vista previa en la parte superior derecha. Se abre la ventana **Vista previa** con el JSON de la entrada.
1. En el selector **Aplicación**, elige el sitio donde quieres ver la entrada.
1. En el selector **Página de contenido**, elige la página de contenido que muestra la entrada. La vista previa se abre en una nueva pestaña del navegador.

:::warning Atención
Te recomendamos tener en cuenta:

- Solo puedes previsualizar contenido en el idioma del sitio. Si la entrada está en otro idioma, la vista previa muestra un error 404.
- Si el Espacio no está asociado a un sitio, solo podrás ver el código JSON de la entrada que estás desarrollando.
:::

### Editar una entrada

Para editar una entrada, sigue estos pasos:

1. En el menú lateral, selecciona Content.
1. Haz click en tu espacio.
1. Selecciona Entradas.
1. Del listado de entradas, da click en la entrada que quieres editar.
1. Modifica los campos que requieras.
1. Da click en **Guardar**.
1. Da click en **Publicar**.  Si la entrada está en proceso de revisión en equipo, los revisores deberán actualizar su vista para notar los cambios.


### Revisar diferencias y revertir cambios

Cada vez que publicas una entrada, Modyo guarda la versión que estaba publicada como un respaldo. Desde la vista de edición puedes comparar esas versiones y recuperar una anterior:

1. En el menú lateral, selecciona Content.
1. Haz click en tu espacio.
1. Selecciona Entradas.
1. Del listado de entradas, da click en la entrada que quieres revisar.
1. En la parte superior de la pantalla, haz click en el ícono **Diferencias**.

Se abre la ventana **Diferencias**, que por defecto compara la versión publicada, a la izquierda, con la versión editable, a la derecha. Usa los selectores de versiones de la parte superior para comparar con cualquiera de los respaldos. Según la versión que elijas a la izquierda, puedes:

- **Resetear a esta versión**: copia la versión elegida sobre la versión editable y descarta los cambios que no hayas publicado. Requiere el permiso **Editar Entradas**.
- **Rollback a esta versión**: convierte el respaldo elegido en la versión publicada, sin modificar la versión editable. Requiere el permiso **Revisar Entradas**.

Revisa [Revertir un cambio](/es/platform/core/#revertir-un-cambio) para el detalle de cada acción y [Versionado](/es/platform/core/#versionado) para los tipos de versión y la cantidad de respaldos que conserva Modyo.

:::tip Tip
- El ícono **Diferencias** aparece solo cuando la entrada tiene una versión publicada o algún respaldo en el idioma seleccionado. Si la entrada nunca se ha publicado en ese idioma, no hay nada con qué comparar la versión editable.
- Cada idioma de la entrada tiene sus propias versiones y respaldos, así que la ventana muestra solo los del idioma seleccionado.
- Mientras la entrada está **En revisión**, **Aprobado** o **Archivado**, puedes seguir usando los selectores para comparar versiones, pero la ventana no muestra el título de cada versión ni las acciones para resetear o hacer rollback.
:::

### Clonar una entrada

**Clonar** crea una entrada nueva a partir de la que estás viendo, con los mismos valores en todos sus campos, sus tags y sus segmentos, y replica también las traducciones que ya existan.

1. En el menú lateral, selecciona Content.
1. Haz click en tu espacio.
1. Selecciona Entradas.
1. Del listado de entradas, da click en la entrada que quieres clonar.
1. Haz click en el botón de más acciones (...) y selecciona **Clonar**.

Cuando la copia termina, Modyo te lleva a la entrada nueva. Ten en cuenta:

- La copia nace en estado borrador: para que aparezca en tus sitios tienes que publicarla.
- La copia es una entrada independiente. Su nombre queda como "Copia de" seguido del nombre original y su identificador se genera con el prefijo `copy-of-`, así que las referencias a la entrada original desde la API o los SDKs siguen apuntando a la original.
- El autor de la copia es el usuario que ejecuta la acción, no el autor de la entrada original.
- La acción requiere el permiso **Clonar Entradas**.

:::warning Atención
Al clonar serás redirigido a la entrada nueva, así que guarda los cambios pendientes de la entrada actual antes de usar esta acción.
:::

:::tip Tip
No confundas **Clonar** con **Copiar desde idioma**: **Copiar desde idioma** trae el contenido de otra traducción a la entrada que estás editando y no crea una entrada nueva.
:::


## Categorías

Las categorías son una herramienta fundamental en Modyo para organizar tus Entradas.

Cuando creas una categoría, Modyo genera una ruta única en la URL que proporciona acceso al recurso, siempre que esté publicado.

Para ver tus categorías, haz click en el menú lateral en Content y después selecciona Categorías.


#### Crear una categoría

Para crear una categoría:

1. Haz click en Content
1. Selecciona Categorías
1. Haz click en el botón **Nueva categoría**.
1. En la ventana emergente, ingresa el nombre, la ruta y, opcionalmente, una categoría padre.

Cuando asignas una entrada a una categoría, Modyo agrega la ruta completa de la categoría, incluidas sus categorías padre, entre la ruta de la [página de contenido](/es/platform/channels/pages#pagina-de-contenido) y el identificador de la entrada. Esto solo ocurre si la página de contenido tiene activa la opción **Usar categorías**, que viene desactivada (revisa [URLs con categorías](/es/platform/channels/pages.html#urls-con-categorias)). Por ejemplo:

Una entrada con URL: test.modyo.com/blog/visita-chile y categoría ‘travel’, ahora sería test.modyo.com/blog/travel/visita-chile.

:::tip Tip
Al ingresar el nombre de la categoría, la ruta se establece automáticamente como identificador. Para cambiarla, haz click en la ruta.

Si modificas la ruta, asegúrate de actualizar todos los enlaces vínculos a ella.
:::

#### Eliminar una categoría

Para eliminar una categoría:

1. Haz click en Content
1. Selecciona Categorías
1. Haz click en el botón de más acciones (...)  después del nombre de la categoría
1. Selecciona **Borrar**.
1. Da click en **OK** para confirmar la eliminación.

:::tip Tip
Al eliminar una categoría que tiene entradas asignadas, las entradas no se eliminan, sin embargo, no estarán asignadas a una categoría. Si deseas asignarles una nueva categoría deberás hacerlo nuevamente.
:::

:::warning Atención
Si eliminas una categoría padre, se eliminarán todas las subcategorías asociadas a ella. Las entradas vinculadas a esas categorías quedarán sin categoría asignada.
:::

### Tags

Los tags permiten agregar mayor detalle a tus entradas al combinarlos con Liquid en tus páginas de contenido.

Al crear entradas, puedes agregar un tag que aparecerá tanto en el código fuente como en nuestra API de contenido, permitiéndote agregar funcionalidades específicas a ese tag.


### Extracto

El extracto es un resumen breve de la entrada. Lo editas en el panel **Propiedades** de la vista de edición, junto a la categoría y a los tags, y admite hasta 255 caracteres.

A diferencia de los campos, el extracto no se define en el tipo de contenido: está disponible en todas las entradas sin que tengas que crearlo. Se publica junto con la entrada y lo recuperas en `meta.excerpt` en la API de contenido, o con `entry.meta.excerpt` en Liquid.


### Identificador

El identificador es un valor único que se usa para generar la URL de una entrada.
Cuando crees una entrada, la plataforma le asigna un identificador. Si deseas crear un enlace más amigable, puedes modificarlo al momento de crear la entrada o posteriormente al editarla.

El identificador debe ser único entre las entradas del mismo tipo de contenido y del mismo idioma. Si intentas guardar una entrada con un identificador que ya usa otra entrada de ese tipo en ese idioma, Modyo no guarda los cambios y te avisa que el identificador ya está en uso.


:::warning Importante
Si deseas modificar el identificador de tu entrada posterior a su creación, debes dar click sobre el candado en el campo de identificador y confirmar que deseas cambiarlo, ya que el hacer cambios en el identificador rompe todas las referencias al contenido a través de la API o los SDKs.

:::


### Contenido privado

Habilita la opción de contenido privado para que tu contenido sea exclusivo para usuarios que tengan una sesión en la plataforma.

La opción **Privado** está en el bloque **Privacidad** del panel **Propiedades** y solo aparece si el espacio está asociado a un reino de usuarios. Para asociarlo, ve a la sección [General](/es/platform/content/spaces#general) de la configuración del espacio.

Dependiendo de como estés consumiendo el contenido, es posible que debas seguir algunos pasos adicionales para acceder a él:

- **A través de la API pública**: Consulta la sección sobre contenido privado en la API.
- **A través de Liquid**: Al iniciar sesión en tu sitio, tus usuarios podrán visualizar el contenido privado.


### Segmentos

El contenido segmentado es fundamental para cualquier entidad o empresa que desee enviar información específica a un grupo de usuarios.

Para habilitar que una entrada sea visible para un grupo determinado de usuarios:

1. En el bloque **Privacidad**, marca **Privado**.
1. Marca **Habilitar segmentación**.
1. Selecciona el segmento de usuarios al que se dirige la entrada.
1. Da click en **Guardar**.

Para crear un segmento en específico, revisa la sección Segmentos.


## Consumir externamente

Puedes acceder al contenido creado en el módulo de Content desde cualquier lugar, usando nuestra API.
Para obtener el UUID de una entrada, sigue estos pasos:

1. En el menú lateral, selecciona Content.
1. Haz click en tu espacio.
1. Selecciona Entradas.
1. Del listado de entradas, da click en una entrada
1. Haz click en el ícono de vista previa.
1. Haz click en **Link de la API**. Serás redirigido a una nueva página que usa la API para obtener el contenido de la entrada. El resultado será similar a esto:

URL: `https://test.modyo.com/api/content/spaces/test-space/types/nuevo/entries/45fa2ef7-bf12-47a3-8ff7-f7d1f5f36844`

```json
{
  "meta":
  {
    "name": "MyNewEntry",
    "slug": "mynewentry",
    "tags": [],
    "type": "newType",
    "uuid": "45fa2ef7-bf12-47a3-8ff7-f7d1f5f36844",
    "space": "test-space",
    "author":
    {},
    "locale": "es-cl",
    "private": false,
    "targets": [],
    "category": "mycategory",
    "created_at": "2022-02-24T12:44:24.000-03:00",
    "updated_at": "2022-02-25T10:06:46.000-03:00",
    "published_at": "2022-02-25T10:06:46.000-03:00",
    "version_type": "current",
    "category_name": "MyCategory",
    "category_slug": "mycategory",
    "unpublished_at": null,
    "available_locales": ["es-cl"]
  },
  "fields":
  {
    "My items": "..."
  }
}
```

:::tip Tip
**Link de la API** está deshabilitado mientras la entrada está en estado borrador. Si la entrada es privada, la API de contenido solo entrega su contenido con un delivery token. Revisa [Contenido privado](/es/platform/content/public-api-reference#contenido-privado) en la referencia de la API.
:::

Para más información de nuestra API y las diferentes acciones que puedes realizar, ve [API de administración](/es/platform/core/api).