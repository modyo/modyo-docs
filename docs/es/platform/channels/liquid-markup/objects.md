---
search: true
sidebarDepth: 2
---

# Objetos

Los Objetos (también conocidos como Variables Liquid) permiten acceder a información dinámica en Modyo Platform. Son contenedores de datos predefinidos que Modyo proporciona para acceder a información del usuario, sitio, contenido y más.

### ¿Qué son los objetos en Modyo?

En Modyo, los objetos son variables especiales que contienen información estructurada sobre diferentes aspectos de tu plataforma:

- **Información del usuario**: Datos del usuario autenticado
- **Datos del sitio**: Configuración y propiedades del sitio actual
- **Contenido dinámico**: Entradas, espacios y tipos de contenido
- **Contexto de la página**: Información sobre la página actual
- **Configuración del sistema**: Datos de la cuenta y configuración global

Estos objetos están disponibles automáticamente en tus plantillas y puedes acceder a sus propiedades usando la notación de punto o corchetes.

### Objetos disponibles

A continuación se detallan todos los objetos disponibles en Modyo Platform, organizados alfabéticamente:

## account

Los objetos de Cuenta se utilizan principalmente en el contexto de autenticación de cuenta, lo que significa que se pueden llamar desde cualquier lugar ya que se consideran de alcance global. Los atributos disponibles son:

| Objeto                 | Descripción                                                                                               | Ejemplo                                       |
|------------------------|-----------------------------------------------------------------------------------------------------------|-----------------------------------------------|
| **account.url**        | La URL de Modyo Platform, incluido el protocolo y el subdominio.                                          | ```https://test.modyo.com```                  |
| **account.host**       | El nombre del subdominio de Modyo Platform.                                                               | ```test```                                    |
| **account.google_key** | La [API key de Google](/es/platform/core/configuration.html#visualizacion) de la cuenta, que usan los campos de tipo ubicación y los filtros `static_map` y `dynamic_map` para conectarse con Google Maps. No es una credencial de inicio de sesión con Google. Si no está configurada, devuelve vacío. | ```AIzaSyDmrYmbFpzqdIxHycHbgtJrs9lhKOfggEE``` |
| **account.name**       | El nombre de la cuenta.                                                                                   | ```Modyo```                                   |

## adminuser

Los administradores de la Cuenta son usuarios con privilegios para realizar cambios a nivel de Cuenta, así como en la configuración de Espacios o Sitios.

| Objeto                   | Descripción                                            | Ejemplo                  |
|--------------------------|--------------------------------------------------------|--------------------------|
| **adminuser.avatar**     | Objeto de tipo asset para el avatar del administrador. |                          |
| **adminuser.email**      | Email del administrador.                               | ```john.doe@modyo.com``` |
| **adminuser.first_name** | Nombre del administrador.                              | ```John```               |
| **adminuser.last_name**  | Apellido del administrador.                            | ```Doe```                |
| **adminuser.name**       | Nombre completo del administrador.                     | ```John Doe```           |

## asset

Objeto de tipo asset. Contiene la información relevante de un archivo dentro del [Gestor de Archivos](/es/platform/content/asset-manager.html).

| Objeto                   | Descripción                                                | Ejemplo                                                                                                              |
|--------------------------|------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------|
| **asset.data_file_name** | El nombre del asset.                                       | ```foto.jpg```                                                                                                       |
| **asset.description**    | Descripción del archivo, si se ha configurado.             | ```Platón usa esta alegoría para explicar cómo es para el filósofo y maestro guiar a las personas al conocimiento``` |
| **asset.title**          | El título asociado al asset.                               | ```Foto```                                                                                                           |
| **asset.uuid**           | El uuid del asset.                                         | ```7b1b3f82-c9f5-4c51-87dc-b93fc9918c9c```                                                                           |
| **asset.alt**            | Texto alternativo asociado al asset, si se ha configurado. | ```El mito de la caverna de Platon```                                                                                |
| **asset.alt_text**       | Texto alternativo asociado al asset, si se ha configurado. | ```El mito de la caverna de Platon```                                                                                |
| **asset.content_type**   | Tipo de contenido asociado al asset.                       | ```image/jpeg```                                                                                                     |
| **asset.name**           | El nombre asignado al asset.                               | ```foto.jpg```                                                                                                       |
| **asset.size**           | Tamaño (en bytes) del archivo subido.                      | ```20959```                                                                                                          |
| **asset.thumbnail_url**  | URL del thumbnail del asset.                               | ```/uploads/7b1b3f82-c9f5-4c51-87dc-b93fc9918c9c/C50x50/foto.jpg```                                                  |
| **asset.url**            | URL donde se encuentra el asset.                           | ```/uploads/7b1b3f82-c9f5-4c51-87dc-b93fc9918c9c/original/foto.jpg```                                                |

### audio_asset

El objeto de Audio es una subclase que hereda los mismos atributos que Asset. Se puede utilizar `audio_asset` en lugar de `asset`.

Se heredan los siguientes atributos de [Asset](#asset):

`.data_file_name, .description, .title, .uuid, .alt, .alt_text, .content_type, .name, .size, .thumbnail_url, .url`

### file_asset

El objeto de Archivo es una subclase que hereda los mismos atributos que Asset. Se puede utilizar `file_asset` en lugar de `asset`.

Se heredan los siguientes atributos de [Asset](#asset):

`.data_file_name, .description, .title, .uuid, .alt, .alt_text, .content_type, .name, .size, .thumbnail_url, .url`

| Objeto                             | Descripción                                                        | Ejemplo                                                                 |
|------------------------------------|--------------------------------------------------------------------|-------------------------------------------------------------------------|
| **file_asset.url**                 | La URL del archivo.                                                | ```/uploads/8de5a204-74e6-4d6b-a319-6f7896c09135/original/platon.csv``` |
| **file_asset.thumbnail_url**       | La URL del thumb del archivo.                                      | ```/uploads/7b1b3f82-c9f5-4c51-87dc-b93fc9918c9c/C50x50/platon.jpg```   |
| **file_asset.image_thumbnail_url** | La URL del archivo.                                                | ```/uploads/8de5a204-74e6-4d6b-a319-6f7896c09135/C200x200/cave.csv```   |
| **file_asset.is_image?**           | Booleano que indica si el archivo es una imagen.                   | ```false```                                                             |
| **file_asset.is_video?**           | Booleano que indica si el archivo es un video.                     | ```false```                                                             |
| **file_asset.is_audio?**           | Booleano que indica si el archivo es un audio.                     | ```false```                                                             |
| **file_asset.is_pdf?**             | Booleano que indica si el archivo es un PDF.                       | ```false```                                                             |
| **file_asset.is_another?**         | Booleano que indica si el archivo es de otro tipo no especificado. | ```false```                                                             |
| **file_asset.pdf_thumbnail_url**   | URL del thumbnail del PDF (si el asset es un PDF).                 | ```/uploads/.../thumb.pdf.png```                                        |
| **file_asset.temp_url**            | URL efímera (con expiración) para acceso seguro.                   | ```https://cdn.example.com/temporary/abc123```                          |

### video_asset

El objeto de Video es una subclase que hereda los mismos atributos que Asset. Se puede utilizar `video_asset` en lugar de `asset`.

| Objeto                        | Descripción                     | Ejemplo                                                                   |
|-------------------------------|---------------------------------|---------------------------------------------------------------------------|
| **video_asset.url**           | La URL del video.               | ```/uploads/8de5a204-74e6-4d6b-a319-6f7896c09135/original/caverna.webm``` |
| **video_asset.thumbnail_url** | La URL del thumbnail del video. | ```/uploads/7b1b3f82-c9f5-4c51-87dc-b93fc9918c9c/C50x50/platon.jpg```     |

## category

Objeto de tipo categoría (Tag). Contiene la información relevante de las categorías de una entrada.

| Objeto                | Descripción                                                                 | Ejemplo           |
|-----------------------|-----------------------------------------------------------------------------|-------------------|
| **category.id**       | ID de la categoría.                                                         | ```12345```       |
| **category.slug**     | Slug de la categoría.                                                       | ```category-1```  |
| **category.name**     | Nombre de la categoría.                                                     | ```Category 1```  |
| **category.url**      | URL canónica de la categoría.                                               | ```/category-1``` |
| **category.children** | Array de objetos de tipo `category` con todos los hijos de la categoría.    |                   |
| **category.parent**   | Objeto de tipo `category` correspondiente al padre de la categoría.         |                   |
| **category.siblings** | Array de objetos de tipo `category` con todos los hermanos de la categoría. |                   |

## entry

Crea contenido dinámico en tus espacios usando Entradas. En este objeto tienes acceso a toda la información relevante de las entradas. Los atributos disponibles son:

| Objeto                  | Descripción                                                                                                                           | Ejemplo                                                                   |
|-------------------------|---------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------|
| **entry.meta.space**         | Nombre del espacio asociado a la entrada.                                                                                             | ```espacio1```                                                            |
| **entry.meta.space_uid**     | ID único del espacio asociado a la entrada. Mientras `entry.meta.space` devuelve el nombre visible, este es el identificador con el que se indexa `spaces` en las plantillas. | ```espacio-1```                                                           |
| **entry.meta.category**      | Ruta de la categoría de esta entrada.                                                                                                 | ```category-1/category-2```                                               |
| **entry.meta.category_name** | Nombre de la categoría de esta entrada.                                                                                               | ```category 2```                                                          |
| **entry.meta.category_slug** | Slug de la categoría de esta entrada.                                                                                                 | ```category-2```                                                          |
| **entry.meta.type**          | Tipo de la entrada.                                                                                                                   | ``type2``                                                                 |
| **entry.meta.type_uid**      | ID único del tipo de la entrada.                                                                                                      | ``type2``                                                                 |
| **entry.meta.tags**          | String con los tags de la entrada separados por coma y espacio, no un array. Para recorrerlos, conviértelos en array con el filtro `split` y el separador `', '`. | ```tag1, tag2``` |
| **entry.meta.excerpt**       | Extracto asociado a la entrada.                                                                                                       | ```Este es el excerpt de una entry muy cool```                            |
| **entry.meta.account_url**   | URL de la cuenta.                                                                                                                     | ```https://test.modyo.com```                                              |
| **entry.meta.url**           | URL canónica de la entrada: la URL de la página de contenido de su tipo en el sitio, seguida del slug. Si la página tiene activa la opción **Usar categorías** y la entrada tiene categoría, la ruta de la categoría va antes del slug. Si el sitio no tiene una página de contenido publicada para el tipo de la entrada, queda vacía. | ```https://test.modyo.com/mi-sitio/blog/mi-entrada``` |
| **entry.meta.author**        | Objeto [adminuser](/es/platform/channels/liquid-markup/objects.html#adminuser) del autor de la entrada. Queda vacío si el espacio no tiene activa la opción **Ver autor de entradas** en su [configuración general](/es/platform/content/spaces.html#general). | |
| **entry.meta**          | Objeto con los siguientes atributos de metadatos: uuid, published_at, locale, slug, created_at, updated_at, unpublished_at y private. |
| **entry.fields**        | Objeto con los campos de la entrada, al que accedes por el nombre de cada campo: `entry.fields.titulo` o, si el nombre tiene espacios, `entry.fields['nombre del campo']`. No distingue mayúsculas de minúsculas y no se puede recorrer con `for`. También puedes leer un campo directamente desde la entrada, como `entry.titulo`, pero si el nombre coincide con un atributo de la entrada, como `title`, `slug` o `url`, obtienes el atributo y no el campo. | |
| **entry.as_json**       | Representación de la entrada con `meta` y `fields`. En `fields` hay una clave por campo, y un campo booleano sin valor aparece como `false`. No se lee como atributo: para obtenerla en formato JSON, aplica el filtro `json` a la entrada. | ```{"meta":{"uuid":"abc","tags":["tag1","tag2"]},"fields":{"title":"Hello","destacado":false}}``` |

:::warning Atención
Al leer un campo desde `entry.fields` o directamente desde `entry`, Modyo evalúa su valor como Liquid, con las mismas variables de la página. Esto aplica a los campos de texto ([Texto de una línea](/es/platform/content/types.html#texto-de-una-linea), [Texto de múltiples líneas](/es/platform/content/types.html#texto-de-multiples-lineas) y [Texto enriquecido](/es/platform/content/types.html#texto-enriquecido)) y a las opciones seleccionadas en los [campos de elección](/es/platform/content/types.html#valores-permitidos), también dentro de un [Grupo](/es/platform/content/types.html#grupo): las variables y los tags de Liquid que contenga el valor se ejecutan al mostrar la entrada en el sitio. Si necesitas mostrar ese código como texto, escríbelo en el campo dentro del tag [raw](/es/platform/channels/liquid-markup/tags.html#raw).
:::

## field

Muestra toda la información de los campos de una entrada.

| Objeto                                    | Descripción                                                | Ejemplo                               |
|-------------------------------------------|------------------------------------------------------------|---------------------------------------|
| **field.name**                            | Nombre del campo personalizado.                            | ```Field1```                          |
| **field.type**                            | Clase del campo, como nombre legible en inglés: `String` en un campo de texto de una línea, `Text` en uno de múltiples líneas o `Rich text` en uno de texto enriquecido. No corresponde al tipo de contenido. | ```Rich text``` |
| **repeatable_group_field.fields_schema**  | Esquema de los campos en un grupo repetible.               | ```[{"name":"item","type":"text"}]``` |
| **repeatable_group_field.json_format**    | Hash con los valores de esta repetición del grupo, con una clave por cada campo del grupo. | ```{"item"=>"Value"}``` |
| **repeatable_group_field.locale**         | Locale del contenido del grupo.                            | ```"es"```                            |
| **repeatable_group_field.space**          | Objeto [space](/es/platform/channels/liquid-markup/objects.html#space) del espacio de la entrada. | |
| **repeatable_group_field.as_json**        | Valores de esta repetición, los mismos de `json_format`. No se lee como atributo: para obtenerlos en formato JSON, aplica el filtro `json` a la repetición. | ```{"item":"Value"}``` |
| **asset_field.pdf_thumbnail_url**         | Siempre vacío. | |
| **asset_field.temp_url**                  | La misma URL del asset referenciado. No es efímera ni expira. | ```/uploads/7b1b3f82-c9f5-4c51-87dc-b93fc9918c9c/original/foto.jpg``` |
| **asset_field.special_image?**            | Indica si es una variante especial de imagen.              | ```false```                           |

## form

Estos objetos permiten obtener información a través de Liquid para un formulario del módulo Customers.

| Objeto        | Descripción          | Ejemplo                   |
|---------------|----------------------|---------------------------|
| **form.slug** | Slug del formulario. | ```el-nuevo-formulario``` |

### alternative

| Objeto                   | Descripción              | Ejemplo                   |
|--------------------------|--------------------------|---------------------------|
| **alternative.id**       | ID de la alternativa.    | ```La primera pregunta``` |
| **alternative.question** | Objeto de tipo pregunta. |                           |

### answer

| Objeto                        | Descripción                                         | Ejemplo                                                                                        |
|-------------------------------|-----------------------------------------------------|------------------------------------------------------------------------------------------------|
| **answer.edit_url**           | URL de edición de la respuesta.                     | ```"https://test.modyo.com/forms/el-nuevo-formulario/edit_answer?question_id=3&answer_id=8"``` |
| **answer.id**                 | ID de la respuesta.                                 | ```5```                                                                                        |
| **answer.question**           | Objeto de tipo pregunta asociado a la respuesta.    |                                                                                                |
| **answer.response**           | Objeto de tipo respuesta asociado a la respuesta.   |                                                                                                |
| **answer.text_field**         | Campo de texto asociado a la respuesta.             | ```Este es la respuesta en el campo de texto```                                                |
| **answer.type**               | Tipo de respuesta.                                  | ```text_answer```                                                                              |
| **answer.alternative**        | Alternativa seleccionada (para selección múltiple). |                                                                                                |
| **answer.dynamic_target_url** | URL dinámica basada en el valor de la respuesta.    | ```https://example.com/path```                                                                 |

### form_response

| Objeto                        | Descripción                             | Ejemplo                                                                                                     |
|-------------------------------|-----------------------------------------|-------------------------------------------------------------------------------------------------------------|
| **form_response.description** | Descripción del formulario.             | ```Este formulario es el nuevo formulario de los usuarios```                                                |
| **form_response.name**        | Nombre del formulario.                  | ```El nuevo formulario```                                                                                   |
| **form_response.questions**   | Array con las preguntas del formulario que capturan una respuesta. Los campos de contenido, como **Texto enriquecido**, no se incluyen. | ```[{"title"=>"¿Cual es tu puesto de trabajo?", "type"=>"textquestion", "answer"=>"Software developer"}]``` |

Cada elemento de `form_response.questions` trae `title`, `type` y `answer`. `title` y `answer` llegan con escape HTML (salvo las fechas), y `answer` además viene formateado según el tipo de pregunta: las fechas y los rangos de fechas usan el formato configurado en la pregunta, el país se entrega por su nombre, y en los párrafos y las direcciones cada línea se separa con `<br/>` (una dirección se arma como líneas `Etiqueta: valor`). Si la pregunta no tiene respuesta, `answer` queda vacío. Si la pregunta tiene varias respuestas, como una pregunta de tipo **Casillas de verificación** con varias opciones marcadas, aparece una vez por cada respuesta.

### question

Estos objetos permiten obtener información a través de Liquid para las preguntas de un formulario del módulo Customers.

| Objeto                           | Descripción                                             | Ejemplo                   |
|----------------------------------|---------------------------------------------------------|---------------------------|
| **question.allow_alternatives?** | Booleano que indica si la pregunta acepta alternativas. | ```false```               |
| **question.alternatives**        | Array de objetos de tipo alternativa.                   |                           |
| **question.allow_alternatives?** | Booleano que indica si la pregunta acepta alternativas. | ```false```               |
| **question.form**                | Objeto de tipo formulario.                              |                           |
| **question.id**                  | Devuelve el ID de la pregunta.                          | ```3```                   |
| **question.label**               | Etiqueta de la pregunta.                                | ```La primera pregunta``` |
| **question.name**                | Nombre interno de la pregunta.                          | ```La primera pregunta``` |
| **question.uid**                 | Identifier de la pregunta                               | ```text-question-1```     |

## grid

Contiene la definición de una Grilla en una Página.


| Objeto                | Descripción                          | Ejemplo                            |
|-----------------------|--------------------------------------|------------------------------------|
| **grid.id**           | ID de la grilla.                     | ```508```                          |
| **grid.cache_key**    | Clave de caché asociada a la grilla. | ```layouts/grids/full_grids/508``` |
| **grid.resolve_type** | Tipo de la grilla con underscore.    | ```full_grid```                    |

### full_grid

Extiende la funcionalidad del objeto Grid y contiene los siguientes atributos adicionales:

| Objeto                     | Descripción                      | Ejemplo |
|----------------------------|----------------------------------|---------|
| **full_grid.main_widgets** | Array de objetos de tipo widget. |         |

### full_three_cols_grid

Extiende la funcionalidad del objeto Grid y contiene los siguientes atributos adicionales:

| Objeto                                      | Descripción                      | Ejemplo |
|---------------------------------------------|----------------------------------|---------|
| **full_three_cols_grid.main_widgets**       | Array de objetos de tipo widget. |         |
| **full_three_cols_grid.col1_widgets**       | Array de objetos de tipo widget. |         |
| **full_three_cols_grid.col2_widgets**       | Array de objetos de tipo widget. |         |
| **full_three_cols_grid.col3_widgets**       | Array de objetos de tipo widget. |         |


### full_two_cols_grid

Extiende la funcionalidad del objeto Grid y contiene los siguientes atributos adicionales:

| Objeto                              | Descripción                      | Ejemplo |
|-------------------------------------|----------------------------------|---------|
| **full_two_cols_grid.main_widgets** | Array de objetos de tipo widget. |         |
| **full_two_cols_grid.col1_widgets** | Array de objetos de tipo widget. |         |
| **full_two_cols_grid.col2_widgets** | Array de objetos de tipo widget. |         |


### side_left_grid

Extiende la funcionalidad del objeto Grid y contiene los siguientes atributos adicionales:

| Objeto                               | Descripción                      | Ejemplo |
|--------------------------------------|----------------------------------|---------|
| **side_left_grid.main_widgets**      | Array de objetos de tipo widget. |         |
| **side_left_grid.side_left_widgets** | Array de objetos de tipo widget. |         |


### side_left_one_col_grid

Extiende la funcionalidad del objeto Grid y contiene los siguientes atributos adicionales:

| Objeto                                       | Descripción                      | Ejemplo |
|----------------------------------------------|----------------------------------|---------|
| **side_left_one_col_grid.main_widgets**      | Array de objetos de tipo widget. |         |
| **side_left_one_col_grid.side_left_widgets** | Array de objetos de tipo widget. |         |
| **side_left_one_col_grid.full_widgets**      | Array de objetos de tipo widget. |         |

### side_left_three_cols_grid

Extiende la funcionalidad del objeto Grid y contiene los siguientes atributos adicionales:

| Objeto                                          | Descripción                      | Ejemplo |
|-------------------------------------------------|----------------------------------|---------|
| **side_left_three_cols_grid.main_widgets**      | Array de objetos de tipo widget. |         |
| **side_left_three_cols_grid.side_left_widgets** | Array de objetos de tipo widget. |         |
| **side_left_three_cols_grid.col1_widgets**      | Array de objetos de tipo widget. |         |
| **side_left_three_cols_grid.col2_widgets**      | Array de objetos de tipo widget. |         |
| **side_left_three_cols_grid.col3_widgets**      | Array de objetos de tipo widget. |         |

### side_right_grid

Extiende la funcionalidad del objeto Grid y contiene los siguientes atributos adicionales:

| Objeto                                 | Descripción                      | Ejemplo |
|----------------------------------------|----------------------------------|---------|
| **side_right_grid.main_widgets**       | Array de objetos de tipo widget. |         |
| **side_right_grid.side_right_widgets** | Array de objetos de tipo widget. |         |

### side_right_one_col_grid

Extiende la funcionalidad del objeto Grid y contiene los siguientes atributos adicionales:

| Objeto                                         | Descripción                      | Ejemplo |
|------------------------------------------------|----------------------------------|---------|
| **side_right_one_col_grid.main_widgets**       | Array de objetos de tipo widget. |         |
| **side_right_one_col_grid.side_right_widgets** | Array de objetos de tipo widget. |         |
| **side_right_one_col_grid.full_widgets**       | Array de objetos de tipo widget. |         |


### side_right_three_cols_grid

Extiende la funcionalidad del objeto Grid y contiene los siguientes atributos adicionales:

| Objeto                                            | Descripción                      | Ejemplo |
|---------------------------------------------------|----------------------------------|---------|
| **side_right_three_cols_grid.main_widgets**       | Array de objetos de tipo widget. |         |
| **side_right_three_cols_grid.side_right_widgets** | Array de objetos de tipo widget. |         |
| **side_right_three_cols_grid.col1_widgets**       | Array de objetos de tipo widget. |         |
| **side_right_three_cols_grid.col2_widgets**       | Array de objetos de tipo widget. |         |
| **side_right_three_cols_grid.col3_widgets**       | Array de objetos de tipo widget. |         |

## group

Los objetos de group representan un grupo de administradores de la cuenta. No son un segmento de usuarios finales: agrupan a quienes trabajan en el panel. Los atributos disponibles son:

| Objeto         | Descripción       | Ejemplo                                    |
|----------------|-------------------|--------------------------------------------|
| **group.uuid** | UUID del grupo.   | ```9f1c0c2e-3f5a-4a1b-9c3d-2b6f8a1e4d70``` |
| **group.name** | Nombre del grupo. | ```Analistas de riesgo```                  |

Llegas a este objeto desde el atributo `assignee_group` de una revisión pendiente, de una validación de tarea o de una respuesta de tarea de revisión, que es donde queda registrado el grupo al que se asignó el trabajo.

## location

Objeto de tipo ubicación. Contiene la información relevante de un punto de geolocalización.

| Objeto                                   | Descripción                               | Ejemplo                                |
|------------------------------------------|-------------------------------------------|----------------------------------------|
| **location.location_street**             | Nombre de la ubicación en Google Maps.    | ```Main street 3883```                 |
| **location.latitude**                    | Latitud del punto en Google Maps.         | ```-33.3982607```                      |
| **location.longitude**                   | Longitud del punto en Google Maps.        | ```-70.6003616```                      |
| **location.location**                    | Hash con la latitud del punto en `lat` y la longitud en `lon`, por ejemplo `location.location.lat`. |                                        |
| **location.country**                     | Nombre/código del país.                   | ```Chile```                            |
| **location.administrative_area_level_1** | División administrativa de primer nivel.  | ```Región Metropolitana de Santiago``` |
| **location.administrative_area_level_2** | División administrativa de segundo nivel. | ```Santiago```                         |
| **location.administrative_area_level_3** | División administrativa de tercer nivel.  |                                        |
| **location.administrative_area_level_4** | División administrativa de cuarto nivel.  |                                        |
| **location.administrative_area_level_5** | División administrativa de quinto nivel.  |                                        |

## menu

Objeto de tipo menú. Contiene la información relevante de los ítems de un menú.

| Objeto         | Descripción                                                  | Ejemplo |
|----------------|--------------------------------------------------------------|---------|
| **menu.items** | Array de objetos de tipo `menu_items` asociados a este menú. |         |

### menu_item

| Objeto                            | Descripción                                                  | Ejemplo                               |
|-----------------------------------|--------------------------------------------------------------|---------------------------------------|
| **menu_item.child_items**         | Array de objetos de ítems hijos del ítem actual.             |                                       |
| **menu_item.classes**             | Clases CSS asociadas a este ítem.                            | ```mdi, mdi-circle```                 |
| **menu_item.description**         | Descripción para este ítem.                                  |                                       |
| **menu_item.label**               | Etiqueta del ítem de menú.                                   | ```Home```                            |
| **menu_item.parameterized_label** | Etiqueta parametrizada asociada al ítem de menú.             | ```home```                            |
| **menu_item.position**            | Posición asociada al ítem de menú (0 como primera posición). | ```0```                               |
| **menu_item.url**                 | URL asociada al ítem de menú.                                | ```https://test.modyo.com/newsite/``` |
| **menu_item.target**              | Target del enlace (p.e. _blank, _self).                      | ```_blank```                          |

## notification

Estos objetos permiten obtener información a través de Liquid para las notificaciones del módulo Customers.

| Objeto                    | Descripción                                         | Ejemplo                                                                      |
|---------------------------|-----------------------------------------------------|------------------------------------------------------------------------------|
| **notification.opened**   | Booleano que indica si la notificación fue abierta. | ```true```                                                                   |
| **notification.sent_at**  | Fecha de envío de la notificación.                  | ```2012-11-16 00:46:40```                                                    |
| **notification.body**     | Cuerpo de la notificación.                          | ```<p>Este es un mensaje de prueba en las campañas vía notificaciones</p>``` |
| **notification.subject**  | Asunto de la notificación.                          | ```Modyo Developers Update```                                                |
| **notification.url**      | URL de la notificación.                             | ```https://test.modyo.com/realms/default/profile?notification_id=65345```    |

## order

Estos objetos permiten obtener información a través de Liquid para las órdenes del módulo Commerce.

| Objeto                       | Descripción                                                | Ejemplo                   |
|------------------------------|------------------------------------------------------------|---------------------------|
| **order.created_at**         | String con la fecha de creación de la orden.               |                           |
| **order.current_state**      | String con el estado actual de la orden: `paying`, `paid`, `rejected`, `confirming`, `completed` o `confirmation_failed`. | ```completed```           |
| **order.id**                 | ID de la orden.                                            |                           |
| **order.order_items**        | Array de objetos de tipo `order_item`.                     |                           |
| **order.payment_info**       | Hash con la información de pago de la orden.               |                           |
| **order.short_uuid**         | String con el UUID corto de la orden.                      |                           |
| **order.tax_total**          | Float con el monto total de impuestos pagados de la orden. |                           |
| **order.total**              | Float con el monto total de la orden.                      |                           |
| **order.updated_at**         | String con la fecha de última modificación.                |                           |
| **order.url**                | String con el url de la orden.                             |                           |
| **order.uuid**               | String con el UUID completo de la orden.                   |                           |
| **order.confirmation_code**  | String con el código de confirmación de la orden.          |                           |
| **order.document_id**        | String con el ID del documento del comprobante que entrega la confirmación de la orden. Vacío si no existe. |                           |
| **order.customer_email**     | String con el email del cliente asociado a esta orden.     |                           |
| **order.customer_name**      | String con el nombre completo del cliente asociado.        |                           |
| **order.order_description**  | String con la descripción de la orden.                     |                           |
| **order.reference_id**       | String con el ID de referencia para esta orden.            |                           |
| **order.reference_order**    | Identificador de una orden relacionada/de referencia.      | ```REF-2025-01```         |

### order_item


| Objeto                    | Descripción                                      | Ejemplo |
|---------------------------|--------------------------------------------------|---------|
| **order_item.created_at** | Fecha de creación del ítem de orden.             |         |
| **order_item.id**         | ID del ítem de orden.                            |         |
| **order_item.name**       | Nombre del ítem de orden.                        |         |
| **order_item.price**      | Precio del ítem de orden.                        |         |
| **order_item.quantity**   | Cantidad de ítems en la orden.                   |         |
| **order_item.updated_at** | Fecha de última actualización del ítem de orden. |         |

## origination

Estos objetos obtienen la información relevante de los flujos de originación.

| Objeto                             | Descripción                                                          | Ejemplo                                                                                                                                 |
|------------------------------------|----------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------|
| **origination.name**               | Nombre del flujo de originación.                                     | ```Mi nueva Originación```                                                                                                              |
| **origination.description**        | Descripción del flujo de originación.                                | ```Proceso de originación para guiar a los clientes desde el registro de información personal hasta la validación de datos bancarios``` |
| **origination.due_months**         | Meses calendario de la duración del vencimiento del flujo de originación. | ```1``` |
| **origination.due_days**           | Días de la duración del vencimiento del flujo de originación. | ```3``` |
| **origination.due_hours**          | Horas de la duración del vencimiento del flujo de originación. | ```2``` |
| **origination.uid**                | Identificador único (UID) del flujo de originación.                  | ```mi-originacion```                                                                                                                    |
| **origination.url**                | URL de la página del flujo de originación.                           | ```https://test.modyo.com/new-site/myorigination```                                                                                     |
| **origination.steps**              | Lista de objetos step | [ver documentación del step](/es/platform/channels/liquid-markup/objects.html#step) |
| **origination.can_begin**          | `true` si el flujo tiene al menos una tarea. No evalúa al usuario: para saber si puede crear una nueva respuesta, usa `origination.can_create`. | ```true``` |
| **origination.can_create**         | Indica si el usuario puede crear una nueva submission para el flujo. | ```true```                                                                                                                              |
| **origination.can_resume**         | `true` si hay una respuesta (`submission`) en el contexto de la página y el flujo tiene al menos una tarea. Sin una respuesta en el contexto es `false`. | ```true``` |
| **origination.begin_message**      | Descripción del flujo de originación, renderizada con Liquid. Si la descripción está vacía, entrega el texto por defecto «Para iniciar el proceso, haz clic en el siguiente botón.». | ```"¡Bienvenido!"``` |
| **origination.completion_message** | Mensaje al completar el flujo de originación.                        | ```"Todo listo"```                                                                                                                      |
| **origination.ordered_steps**      | Indica si los steps del flujo de originación están ordenados.        | ```true```                                                                                                                              |
| **origination.new_submission_url** | URL para crear una nueva respuesta del flujo, con el UUID de la página de originación. Queda vacía si el flujo no tiene página de originación. | ```https://test.modyo.com/new-site/origination/0f8e2c1a-5b7d-4e3f-9a6c-2d4b8e1f7a90/new``` |
| **origination.cancel_overdue**     | Indica si la originación cancela automáticamente las respuestas que superan su fecha de vencimiento.                 | ```false```                                                                                                                             |

## page

Estos objetos son de gran utilidad para crear páginas dinámicas usando Liquid.


| Objeto                | Descripción                                                                           | Ejemplo                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|-----------------------|---------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **page.content**      | Contenido de la página.                                                               | ```Home Main Sectionx Build better digital products to unify your customer experiences and accelerate growth. Welcome to the Minimal theme. This is an HTML widget that you can modify in the Page Builder section. You can also modify the style in the Template Builder section. Go to Modyo Read the docs Create and launch digital products faster Welcome to the Minimal theme. This is an HTML widget that you can modify in the Page Builder section. You can also modify the style in the Template Builder section. Learn more Loren Ipsum dolor Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. Learn more Loren Ipsum dolor Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. Learn more Loren Ipsum dolor Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. Learn more HTML dsfdfdfs customivan Content list Content list newentry 7 Feb, 2022 42838bbc-8ce8-4401-9898-3c0f2590c992 2022-02-08 14:59:31 UTC en newentry 2022-02-07 21:09:18 UTC 2022-02-08 14:59:31 UTC false``` |
| **page.name**         | Nombre asociado a la página.                                                          | ```Home```                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **page.parent**       | Objeto de tipo página que es padre de la página; si no existe, devuelve vacío (void). |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **page.url**          | URL de la página.                                                                     | ```https://test.modyo.com/newsite/```                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **page.current_path** | Ruta asociada a la página.                                                            | ```/examples```                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **page.description**  | Descripción de la página.                                                             | ```Este es la descripcion de una página muy cool```                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **page.excerpt**      | Extracto asociado a la página.                                                        | ```Este es el excerpt de una página muy cool```                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **page.grid**         | Objeto de tipo grilla asociado a la página.                                           |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **page.meta_tags**    | String con el HTML de los [meta tags](/es/platform/channels/pages.html#meta-tags) de la página, una etiqueta por línea, listo para imprimir dentro de `<head>`. El valor de cada meta tag se procesa como Liquid y se escapa. En una página de contenido entrega los meta tags del **Index** o del **Show**, según cuál se esté mostrando. | ```<meta name='author' content='Modyo'>```                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| **page.title**        | Título asociado a la página.                                                          | ```Home```                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |

## realm

| Objeto                              | Descripción                                                                                                | Ejemplo |
|-------------------------------------|------------------------------------------------------------------------------------------------------------|---------|
| **realm.disable_modyo_credentials** | Booleano que determina si las credenciales de Modyo están desactivadas. `true` desactiva las credenciales. |         |
| **realm.oauth2_callback_url**       | String que determina la URL de callback de OAuth2. Usa el dominio personalizado del reino si lo tiene.      |         |
| **realm.oidc_callback_url**         | String que determina la URL de callback de OIDC. Usa el dominio personalizado del reino si lo tiene.        |         |

## request

Estos drops permiten obtener información al momento de realizar una solicitud (request).

| Objeto                    | Descripción                                                                               | Ejemplo                                                                                                                         |
|---------------------------|-------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------|
| **request.domain**        | Dominio de la solicitud.                                                                  | ```modyo.com```                                                                                                                 |
| **request.host**          | Host de la solicitud.                                                                     | ```test.modyo.com```                                                                                                            |
| **request.protocol**      | Protocolo asociado a la solicitud.                                                        | ```https://```                                                                                                                  |
| **request.user_agent**    | Detalles del user agent.                                                                  | ```mozilla/5.0 (macintosh; intel mac os x 10_15_2) applewebkit/537.36 (khtml, like gecko) chrome/96.0.4664.110 safari/537.36``` |
| **request.is_app_shell?** | Booleano que indica si el user agent de la solicitud pertenece a una aplicación de Modyo. | ```false```                                                                                                                     |
| **request.path**          | Ruta de la solicitud.                                                                     | ```/newsite/the-new-type/newentry```                                                                                            |
| **request.url**           | URL de la solicitud.                                                                      | ```https://test.modyo.com/ivansite/the-new-type/newentry```                                                                     |

## segment

Estos drops permiten obtener información de Segmentos. Los atributos disponibles son:

| Objeto           | Descripción                                | Ejemplo |
|------------------|--------------------------------------------|---------|
| **segment.id**   | String con el ID asociado al segmento.     |         |
| **segment.name** | String con el nombre asociado al segmento. |         |

## site

Los objetos de Sitio se utilizan para obtener toda la información de un sitio. Los atributos disponibles son:

| Objeto                          | Descripción                                                                                                                 | Ejemplo                |
|---------------------------------|-----------------------------------------------------------------------------------------------------------------------------|------------------------|
| **site.account**                | Objeto de tipo Cuenta asociada a este sitio.                                                                                |                        |
| **site.apple_touch_icons**      | String con el enlace para el Apple touch icon.                                                                              |                        |
| **site.cache_key**              | Clave de caché asociada al sitio.                                                                                           |                        |
| **site.description**            | String con la descripción del sitio.                                                                                        |                        |
| **site.favicon_link**           | String con el enlace al favicon.                                                                                            |                        |
| **site.host**                   | String con el host del sitio.                                                                                               |                        |
| **site.language**               | String con el idioma del sitio.                                                                                             |                        |
| **site.login_url**              | String con la URL para iniciar sesión en el sitio.                                                                          |                        |
| **site.logo**                   | String con la ubicación del logo para el sitio.                                                                             |                        |
| **site.logout_url**             | String con la URL de cierre de sesión del sitio.                                                                            |                        |
| **site.name**                   | String con el nombre del sitio.                                                                                             |                        |
| **site.profile_url**            | String con el enlace del perfil para el sitio.                                                                              |                        |
| **site.pwa_icon**               | Objeto de tipo Asset que contiene la información del icono PWA.                                                             |                        |
| **site.search_url**             | String con la URL para la barra de búsqueda del sitio.                                                                      |                        |
| **site.tag_manager_id**         | String con el ID de Google Tag Manager del sitio.                                                                           |                        |
| **site.tagline**                | String con la descripción del tagline del sitio.                                                                            |                        |
| **site.use_pwa_manifest**       | Booleano que determina si el sitio usa el manifiesto PWA.                                                                   |                        |
| **site.uuid**                   | String con el UUID del sitio.                                                                                               |                        |
| **site.account_url**            | String con la URL de la cuenta asociada al sitio.                                                                           |                        |
| **site.breadcrumb**             | String con el HTML del breadcrumb de la página actual, listo para imprimir: un `<div class='breadcrumb'>` con las migas desde el inicio del sitio, pasando por las páginas padre, hasta la página actual (en una página de contenido, también sus categorías y la entrada), separadas por `/`. |                        |
| **site.cache_version**          | String con la clave de caché de esta versión del sitio.                                                                     |                        |
| **site.css_path**               | String con la ubicación del archivo CSS del sitio.                                                                          |                        |
| **site.current_year**           | String con el año actual del sitio.                                                                                         |                        |
| **site.js_path**                | String con la ubicación del archivo JS del sitio.                                                                           |                        |
| **site.login_enabled**          | Booleano que determina si el sitio usa login.                                                                               |                        |
| **site.manifest_url**           | String con la URL del manifiesto para el sitio.                                                                             |                        |
| **site.meta_tags**              | String con el HTML de los meta tags personalizados del sitio, una etiqueta por línea, listo para imprimir dentro de `<head>`. El valor se escapa pero, a diferencia de `page.meta_tags`, no se procesa como Liquid. |                        |
| **site.originations**           | Array de objetos de originación que contiene todas las originaciones con página de originación asociada en el sitio actual. |                        |
| **site.root_path**              | String con la ubicación raíz del sitio.                                                                                     |                        |
| **site.service_worker_enabled** | Booleano que determina si el service worker de nivel superior está activado (alias: `sw_enabled`).                          |                        |
| **site.service_worker_scope**   | String con el scope del service worker del sitio.                                                                           |                        |
| **site.service_worker_url**     | String con la URL del service worker para el sitio.                                                                         |                        |
| **site.url**                    | String con la URL asociada al sitio.                                                                                        |                        |
| **site.vapid_public_key**       | Clave pública VAPID para Web Push.                                                                                          | ```BNa...xyz```        |
| **site.time_zone**              | Zona horaria del sitio.                                                                                                     | ```America/Santiago``` |
| **site.realm_slug**             | Slug del realm al que pertenece el sitio.                                                                                   | ```default```          |

## site_search

Estos drops entregan la búsqueda de la aplicación web ya resuelta, con sus resultados. La variable se inyecta con el nombre `site_search` y solo existe en la página de resultados de búsqueda; consulta [Variables de contexto](/es/platform/channels/liquid-markup/variables.html#de-la-pagina-de-resultados-de-busqueda).

| Objeto | Descripción | Ejemplo |
|--------|-------------|---------|
| **site_search.have_results** | Booleano que determina si la búsqueda tiene resultados. Es falso cuando la URL no trae el parámetro `query`. | |
| **site_search.results** | Colección paginada con los resultados de la búsqueda. Cada resultado tiene solo cuatro claves: `title`, `description`, `url` y `site_name`. Acepta el filtro `pagination_links` para imprimir la navegación entre páginas. | |
| **site_search.have_less_relevant_results** | Booleano que determina si hay más resultados que exceden el límite máximo de 100. | |
| **site_search.multi** | Booleano que determina si la búsqueda abarca varias aplicaciones web de la cuenta. Es verdadero solo cuando la aplicación tiene marcadas **Habilitar búsqueda** y **Habilitar la búsqueda en múltiples sitios**. Úsalo para mostrar `site_name` únicamente cuando el resultado puede venir de otra aplicación. | |

:::warning Atención
El objeto se llama `site_search`, con guion bajo. `sitesearch` no existe en el contexto de Liquid: una plantilla que lo use no falla, simplemente imprime vacío y no deja ninguna pista del motivo.
:::

## space

Muestra contenido dinámico creado en tus espacios desde cualquier parte de tu sitio. En este objeto tienes acceso a toda la información relevante de las entradas, los tipos de contenido y el gestor de archivos. Los atributos disponibles son:

| Objeto                                      | Descripción                                                                       | Ejemplo             |
|---------------------------------------------|-----------------------------------------------------------------------------------|---------------------|
| **spaces['identificador_del_espacio'].categories** | Array de objetos de tipo [category](/es/platform/channels/liquid-markup/objects.html#category) con las categorías de primer nivel del espacio. Las subcategorías se leen con `category.children`. | |
| **spaces['identificador_del_espacio'].entries** | Array de objetos de tipo [entry](/es/platform/channels/liquid-markup/objects.html#entry) con las entradas del espacio en su idioma por defecto. Sin un usuario con sesión iniciada, excluye las entradas privadas; con sesión, incluye también las privadas sin segmentos y las dirigidas a alguno de los segmentos del usuario. | |
| **spaces['identificador_del_espacio'].name** | Nombre del espacio. | ```Espacio Nuevo``` |
| **spaces['identificador_del_espacio'].types['identificador_del_tipo']** | Objeto de tipo [type](/es/platform/channels/liquid-markup/objects.html#type) con el tipo de contenido que tiene ese identificador. | |

Indexa `spaces` con el **Identificador** del espacio, el mismo que entrega `entry.meta.space_uid`, y `types` con el **Identificador** del tipo, no con sus nombres. Si en la cuenta no existe un espacio con ese identificador, o en el espacio no existe el tipo, en el HTML publicado queda el comentario `<!-- Liquid Error -->` en lugar de la expresión o el tag que lo usa.

## submission

Estos objetos obtienen la información relevante a las Submissions.

| Objeto                                         | Descripción                                                    | Ejemplo                                                    |
|------------------------------------------------|----------------------------------------------------------------|------------------------------------------------------------|
| **submission.status**                          | Estado de la submission: `not_started`, `pending`, `completed` o `canceled`. Puedes revisar su significado y sus transiciones en el [ciclo de vida de una respuesta](/es/platform/customers/origination.html#ciclo-de-vida-de-una-respuesta). | ```completed```                                            |
| **submission.progress**                        | Progreso de la submission como porcentaje (sin símbolo).       | ```100```                                                  |
| **submission.assignee**                        | Objeto del usuario administrador asignado.                     |  [ver documentación de adminuser](/es/platform/channels/liquid-markup/objects.html#adminuser)                                                          |
| **submission.created_at**                      | Fecha y hora de creación de la submission.                     | ```Tue, 15 Feb 2025 15:14:03 UTC +00:00```                 |
| **submission.updated_at**                      | Fecha y hora de la última actualización de la submission.      | ```Tue, 15 Feb 2025 20:30:10 UTC +00:00```                 |
| **submission.started_at**                      | Fecha y hora en que se inició la submission.                   | ```Tue, 15 Feb 2025 15:14:03 UTC +00:00```                 |
| **submission.completed_at**                    | Fecha y hora en que se completó la submission.                 | ```Tue, 15 Feb 2025 20:30:10 UTC +00:00```                 |
| **submission.due_date**                        | Fecha de vencimiento de la submission. Se calcula sumando al disparador configurado en el flujo de originación —el inicio de la submission (por omisión), la finalización de una tarea o la respuesta a un campo de fecha del flujo— la duración del vencimiento en meses, días y horas, más los días de extensión de esa submission. Queda vacía si el flujo no tiene vencimiento configurado o si el disparador todavía no ocurre. | ```Tue, 22 Feb 2025 12:00:00 UTC +00:00```                 |
| **submission.origination**                     | Objeto de la originación.                | [ver documentación de origination](/es/platform/channels/liquid-markup/objects.html#origination)                                                           |
| **submission.url**                             | URL de la página de la submission.                             | ```https://test.modyo.com/new-site/myorigination```        |
| **submission.uuid**                            | Identificador único (UUID) de la submission.                   | ```abcd-1234-5678-0000```                                  |
| **submission.tasks['identificador_del_task']** | Respuesta del usuario que está viendo la página a la tarea con ese uid. Devuelve `nil` si no hay un usuario con sesión o si ese usuario todavía no tiene una respuesta a esa tarea. En una originación multiusuario, cada participante obtiene solo sus propias respuestas. | [ver documentación de tipo de respuesta de tareas](/es/platform/channels/liquid-markup/objects.html#tipos-de-respuesta-de-tareas)                                   |
| **submission.resume_url**                      | URL para reanudar la respuesta. Solo acepta envíos POST, así que no funciona como enlace. Queda vacía si el flujo no tiene página de originación. | ```https://test.modyo.com/new-site/origination/0f8e2c1a-5b7d-4e3f-9a6c-2d4b8e1f7a90/abcd-1234-5678-0000/begin``` |
| **submission.start_info**                      | Texto traducido, listo para mostrar, con el UUID de la respuesta y su fecha de inicio, o la indicación de que todavía no se inicia. | ```#abcd-1234-5678-0000 - Iniciada en 15 de Febrero de 2025 a las 15:14``` |
| **submission.steps**                           | Steps de la submission. En una respuesta completada o cancelada, son los de la versión del flujo con la que se cerró. | ```[{"uid"=>"step-1", "name"=>"step 1", "is_completed"=>true, "link"=>"step 1"}{"uid"=>"step-2", "name"=>"step 2", "is_completed"=>false, "link"=>"step 2"}]```                                  |

::: tip Formularios de originación
`origination.new_submission_url` y `submission.resume_url` reciben envíos de formulario: úsalas como `action` de un `<form>` con `method="post"` e incluye el tag [csrf_param](/es/platform/channels/liquid-markup/tags.html#tags-de-csrf) dentro del formulario, como hacen las plantillas por defecto de la página de originación.
:::

### step

| Objeto         | Descripción                      | Ejemplo                    |
|----------------|----------------------------------|----------------------------|
| **step.uid**   | Identificador del step.          | ```step-01```              |
| **step.name**  | Nombre del step.                 | ```Información Personal``` |
| **step.tasks** | Lista de objetos de tipo task. | [ver documentación de task](/es/platform/channels/liquid-markup/objects.html#task) |

### task

| Objeto               | Descripción                    | Ejemplo                               |
|----------------------|--------------------------------|---------------------------------------|
| **task.uid**         | Identificador de la task.      | ```task-01```                         |
| **task.step**        | Step al que pertenece la task. |                                       |
| **task.name**        | Nombre de la task.             | ```Ingresa tu información personal``` |
| **task.type**        | Tipo de la task, como nombre de clase. | ```Origination::UserInputTask``` |
| **task.description** | Descripción de la task.        | ```Recolecta datos personales```      |

Los valores de `task.type` corresponden a los [tipos de tareas](/es/platform/customers/origination.html#tipos-de-tareas): `Origination::UserInputTask`, `Origination::ValidationTask`, `Origination::DigitalSignatureTask`, `Origination::PendingReviewTask`, `Origination::CodeSnippetTask`, `Origination::OriginationFlowTask`, `Origination::InvitationTask`, `Origination::IdentityVerificationTask` y `Origination::ConfirmationTask`. Compáralos con el nombre completo, por ejemplo `task.type == 'Origination::UserInputTask'`.

Adicionalmente según el tipo de tarea pueden haber atributos adicionales.

#### user_input_task

| Objeto                     | Descripción                                  | Ejemplo                                                          |
|----------------------------|----------------------------------------------|------------------------------------------------------------------|
| **user_input_task.fields** | Lista los objetos de tipo question. | [ver documentación de question](/es/platform/channels/liquid-markup/objects.html#question) |

#### invitation_task

| Objeto                              | Descripción                                                                                                           | Ejemplo                                                                            |
|-------------------------------------|-----------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------|
| **invitation_task.target_tasks**    | Lista los objetos de tipo task que debe completar el invitado. Vacía si la tarea no tiene una invitación configurada. | [ver documentación de task](/es/platform/channels/liquid-markup/objects.html#task) |
| **invitation_task.max_invitations** | Número máximo de invitaciones que puedes enviar desde esta tarea.                                                     | ```12```                                                                           |

#### validation_task

| Objeto | Descripción | Ejemplo |
|--------|-------------|---------|
| **validation_task.validation** | Configuración de la validación. | |
| **validation_task.validation.assignee** | Administrador definido como **Asignado** de la tarea. Devuelve un objeto adminuser. Vacío si la tarea no tiene un administrador asignado. | [ver documentación de adminuser](/es/platform/channels/liquid-markup/objects.html#adminuser) |
| **validation_task.validation.assignee_group** | Grupo de administradores definido como **Asignado** de la tarea. Devuelve un objeto group. Vacío si la tarea no está asignada a un grupo. | [ver documentación de group](/es/platform/channels/liquid-markup/objects.html#group) |
| **validation_task.validation.assignee_context_group** | Grupo dentro del cual se eligió al administrador asignado, cuando asignas la tarea a un usuario específico de un grupo. Devuelve un objeto group. | [ver documentación de group](/es/platform/channels/liquid-markup/objects.html#group) |
| **validation_task.validation.validation_task_items** | Lista los objetos de tipo task cuyas respuestas se validan en esta tarea. | [ver documentación de task](/es/platform/channels/liquid-markup/objects.html#task) |

#### digital_signature_task

| Objeto | Descripción | Ejemplo |
|--------|-------------|---------|
| **digital_signature_task.signature** | Configuración de la firma. | |
| **digital_signature_task.signature.document** | Documento que el usuario firma, en HTML. | ```<p>Términos y condiciones del producto</p>``` |
| **digital_signature_task.signature.acceptance_label** | **Texto de aceptación**: el texto de la casilla de verificación que el usuario debe aceptar. | ```Declaro que he leído y estoy de acuerdo con el texto anterior.``` |
| **digital_signature_task.signature.acceptance_action** | **Acción de aceptación**: el texto del botón de firma. | ```Firmar y continuar``` |

#### pending_review_task

| Objeto | Descripción | Ejemplo |
|--------|-------------|---------|
| **pending_review_task.review** | Configuración de la revisión. | |
| **pending_review_task.review.message** | Contenido de **Página de contenido pendiente de revisión**, tal como se configuró. Es lo que ve el usuario mientras espera la revisión. | ```<p>Estamos revisando tu solicitud.</p>``` |
| **pending_review_task.review.assignee** | Administrador definido como **Agente** en la tarea. Devuelve un objeto adminuser. Vacío si la tarea no tiene un administrador asignado. | [ver documentación de adminuser](/es/platform/channels/liquid-markup/objects.html#adminuser) |
| **pending_review_task.review.assignee_group** | Grupo de administradores definido como **Agente** en la tarea. Devuelve un objeto group. Vacío si la tarea no está asignada a un grupo. | [ver documentación de group](/es/platform/channels/liquid-markup/objects.html#group) |
| **pending_review_task.review.assignee_context_group** | Grupo dentro del cual se eligió al administrador asignado, cuando asignas la tarea a un usuario específico de un grupo. Devuelve un objeto group. | [ver documentación de group](/es/platform/channels/liquid-markup/objects.html#group) |

#### code_snippet_task

| Objeto | Descripción | Ejemplo |
|--------|-------------|---------|
| **code_snippet_task.snippet** | Configuración del snippet de código. | |
| **code_snippet_task.snippet.code** | Código HTML, JavaScript y CSS del snippet, tal como se configuró. | ```<div id="simulador"></div>``` |
| **code_snippet_task.snippet.next_disabled** | Es `true` si está activada **Completar la tarea utilizando la API de respuestas**: el botón para continuar aparece deshabilitado hasta que el snippet lo habilita con `enableButton()`. Revisa [Completar la tarea desde el code snippet](/es/platform/customers/origination.html#completar-la-tarea-desde-el-code-snippet). | ```false``` |

#### origination_flow_task

| Objeto | Descripción | Ejemplo |
|--------|-------------|---------|
| **origination_flow_task.flow** | Configuración del proceso de originación. | |
| **origination_flow_task.flow.origination_uuid** | UUID de la originación elegida en **Proceso de originación**. | ```0f8e2c1a-5b7d-4e3f-9a6c-2d4b8e1f7a90``` |
| **origination_flow_task.flow.allow_previously_completed_submissions** | Es `true` si está activada **Permitir la selección de respuestas previamente completadas si existen.** | ```true``` |
| **origination_flow_task.flow.no_longer_than_value** | Cantidad definida en **Completada hace no más de**: la antigüedad máxima de las respuestas completadas que el usuario puede reutilizar. Vacío si no se configuró. | ```30``` |
| **origination_flow_task.flow.no_longer_than_unit** | Unidad de esa cantidad: `days`, `weeks` o `months`. | ```days``` |

#### identity_verification_task

| Objeto | Descripción | Ejemplo |
|--------|-------------|---------|
| **identity_verification_task.identity_verification_config** | Hash con la configuración de la tarea: el proveedor (`provider`), las verificaciones activadas (`features`) y los ajustes propios del proveedor. | ```{"provider"=>"amazon_rekognition", "features"=>{"document_verification"=>true, "selfie_verification"=>true, "liveness_detection"=>true}}``` |
| **identity_verification_task.verification_required** | Siempre es `true`. | ```true``` |
| **identity_verification_task.verification_status** | Estado de la verificación en la respuesta: `not_started`, `in_progress`, `pending_review`, `verified`, `rejected`, `expired` o `error`. Depende del objeto `submission` de la plantilla: si no está disponible o la tarea todavía no tiene respuesta, entrega `not_started`. | ```verified``` |
| **identity_verification_task.requires_manual_review** | Es `true` cuando la verificación quedó en revisión manual, es decir, con estado `pending_review`. Depende del objeto `submission` de la plantilla: si no está disponible o la tarea todavía no tiene respuesta, entrega `false`. | ```false``` |

### Tipos de Respuesta de Tareas

Para obtener la respuesta a una tarea usa `submission.tasks` con el uid de la tarea. Entrega la respuesta del usuario que está viendo la página, o `nil` si no hay un usuario con sesión o si ese usuario todavía no tiene una respuesta a esa tarea, así que compruébala antes de leer sus atributos:

```liquid
{% assign respuesta = submission.tasks['datos-personales'] %}
{% if respuesta %}
  <p>Estado de tu respuesta: {{ respuesta.status }}</p>
{% endif %}
```

Toda respuesta de tarea comparte los atributos que hereda de la respuesta base: `task`, `user`, `created_at`, `updated_at`, `started_at`, `completed_at` y `status`. En `status` obtienes `not_started`, `pending` o `completed`, según el [estado de la respuesta a la tarea](/es/platform/customers/origination.html#estados-de-las-respuestas-a-tareas); si solo comparas contra `completed`, tu plantilla no distingue una tarea que nadie abrió de una que quedó a medio responder. La tabla siguiente lista únicamente los atributos propios de cada tipo de respuesta.

| Objeto                                        | Descripción                                             | Ejemplo                                       |
|-----------------------------------------------|---------------------------------------------------------|-----------------------------------------------|
| **pending_review_task_response.approved**     | Es `true` cuando la respuesta a la tarea de revisión está completada, es decir, cuando `status` es `completed`. | ```true```                                    |
| **pending_review_task_response.content**      | Contenido de la revisión.                               | ```Este es el contenido de la revisión```     |
| **pending_review_task_response.assignee**     | Administrador asignado a la revisión. Devuelve un objeto adminuser. |                                   |
| **pending_review_task_response.assignee_group** | Grupo de administradores asignado a la revisión. Devuelve un objeto group. |                          |
| **code_snippet_task_response.data**           | Contenido del snippet de código (alias de `content`).   | ```{"submission"=>{"fields"=>{"car"=>"fiat", "year"=>1999, "color"=>"black", "extras"=>["ac", "gps", "sunroof"], "expiration"=>"2026-02-01"}}}``` |
| **code_snippet_task_response.completed**      | Indica si la tarea de snippet fue completada.           | ```false```                                   |
| **code_snippet_task_response.content**        | Contenido del snippet de código.                        | ```{"submission"=>{"fields"=>{"car"=>"fiat", "year"=>1999, "color"=>"black", "extras"=>["ac", "gps", "sunroof"], "expiration"=>"2026-02-01"}}}```                               |
| **validation_task_response.validated**        | Es `true` siempre que exista la respuesta a la tarea, aunque siga pendiente de validación. Para saber si la tarea terminó, compara `status` con `completed`. | ```true``` |
| **digital_signature_task_response.signed**    | Indica si la tarea fue firmada digitalmente.            | ```false```                                   |
| **origination_flow_task_response.submission** | Submission asociada a la tarea de flujo de originación. | [ver documentación de submission](/es/platform/channels/liquid-markup/objects.html#submission)                                              |
| **invitation_task_response.completed** | Es `true` siempre que exista la respuesta a la tarea, aunque siga pendiente. Para saber si la tarea terminó, compara `status` con `completed`. | ```true``` |
| **confirmation_task_response.confirmed_items** | Array con los uid de las tareas de entrada de usuario que se confirmaron. Solo incluye las que tenían su respuesta completada al momento de confirmar; antes de confirmar está vacío. | ```["datos-personales", "datos-laborales"]``` |
| **confirmation_task_response.confirmation_metadata** | Hash con metadatos de la confirmación. Las confirmaciones hechas desde la página de originación lo dejan vacío. | ```{}``` |
| **identity_verification_task_response.verification_details** | Hash con el detalle de la verificación: `document_type`, `document_status`, `biometric_status`, `verification_date`, `face_match_score` y `liveness_score`. | ```{:document_type=>"national_id", :document_status=>"document_verified", :biometric_status=>"biometric_verified", :verification_date=>"2026-02-11T09:26:49.257-03:00", :face_match_score=>95.93251037597656, :liveness_score=>98.41004943847656}``` |
| **identity_verification_task_response.ocr_data** | Accesor unificado e independiente del proveedor: entrega `ocr` y, cuando viene vacío, cae a `extracted_information`. Úsalo para recorrer los campos del documento sin condicionar por proveedor. | ```{"nombre"=>"Ivan Modyo", "numero_documento"=>"12.345.678-9"}``` |
| **identity_verification_task_response.ocr** | Hash con los pares campo/valor que el proveedor extrajo del documento. Vacío si el proveedor no entrega esa estructura. | ```{"nombre"=>"Ivan Modyo", "numero_documento"=>"12.345.678-9"}``` |
| **identity_verification_task_response.extracted_information** | Hash con los campos que el proveedor ya interpretó del documento. Vacío si el proveedor no entrega esa estructura. | ```{"first_name"=>"Ivan", "last_name"=>"Modyo"}``` |
| **identity_verification_task_response.provider_raw_response** | Respuesta cruda del proveedor de identidad, tal como la entregó. | ```{"document_ocr":{"all_key_value_pairs":{"nombre":"Ivan Modyo"}}}``` |
| **identity_verification_task_response.provider_raw_response_data** | La misma respuesta cruda, ya parseada como hash. Entrega un hash vacío si la respuesta no es un JSON válido. | ```{"document_ocr"=>{"all_key_value_pairs"=>{"nombre"=>"Ivan Modyo"}}}``` |

:::warning Atención
`provider_raw_response` y `provider_raw_response_data` entregan la respuesta del proveedor de identidad tal como llegó, con datos personales sensibles: número y tipo de documento, e indicadores biométricos. No las imprimas en plantillas de páginas o widgets accesibles sin sesión, ni las dejes en el HTML para depurar. Para mostrar información al usuario usa `verification_details` u `ocr_data`, y limita la salida a los campos que necesitas.
:::

### user_input_task_response

| Objeto                                                              | Descripción                                                  | Ejemplo                                                                                   |
|---------------------------------------------------------------------|--------------------------------------------------------------|-------------------------------------------------------------------------------------------|
| **user_input_task_response.task**                                   | Tarea de entrada de usuario a la que pertenece la respuesta. |                                                                                           |
| **user_input_task_response.fields['identificador_de_la_pregunta']** | Respuestas de la tarea de entrada de usuario.                | ```respuesta``` |

### repeatable_group

Un grupo repetible reúne varias preguntas que el usuario puede responder más de una vez, por ejemplo para cargar los datos de cada carga familiar. Para leer las respuestas, indexa `fields` con el identificador de la pregunta de tipo grupo: obtienes la colección de grupos respondidos, y sobre cada elemento vuelves a indexar `fields` con el identificador de la pregunta que quieres leer.

| Objeto                                                     | Descripción                                                 | Ejemplo         |
|------------------------------------------------------------|-------------------------------------------------------------|-----------------|
| **repeatable_group.fields['identificador_de_la_pregunta']** | Respuesta de esa pregunta dentro del grupo repetible.       | ```respuesta``` |

```liquid
{% for grupo_respondido in user_input_task_response.fields['identificador_del_grupo'] %}
  {{ grupo_respondido.fields['identificador_de_la_pregunta'] }}
{% endfor %}
```

:::warning Atención
No confundas este objeto con `repeatable_group_field`, que aparece en la ficha de [field](/es/platform/channels/liquid-markup/objects.html#field). Ese es un campo de contenido del módulo Content; `repeatable_group` corresponde a las respuestas de un formulario del módulo Customers. Comparten el nombre y no tienen relación.
:::

## target

Estos drops permiten obtener información de Targets. Un target es el mismo objeto que [segment](/es/platform/channels/liquid-markup/objects.html#segment): `user.targets` entrega los segmentos del usuario y `user.target_names`, sus nombres. Los atributos disponibles son:

| Objeto          | Descripción                              | Ejemplo |
|-----------------|------------------------------------------|---------|
| **target.id**   | String con el ID asociado al target.     |         |
| **target.name** | String con el nombre asociado al target. |         |

## type

Usa los objetos de Content Type para obtener información de tus tipos de contenido del módulo Content.

| Objeto           | Descripción                                                                                                            | Ejemplo         |
|------------------|------------------------------------------------------------------------------------------------------------------------|-----------------|
| **type.entries** | Arreglo de objetos de entradas que contiene todas las entradas del tipo.                                               |                 |
| **type.fields**  | Arreglo de objetos de los campos dentro del tipo de contenido seleccionado.                                            |                 |
| **type.entry**   | Objeto de la primera entrada del tipo seleccionado. Esto también es utilizado con entradas de cardinalidad individual. |                 |
| **type.name**    | Nombre del tipo.                                                                                                       | ```TipoNuevo``` |

## user

Usa los objetos de user para obtener información de tus usuarios del módulo Customers.

| Objeto                               | Descripción                                                    | Ejemplo                                              |
|--------------------------------------|----------------------------------------------------------------|------------------------------------------------------|
| **user.access_token**                | El access token del usuario.                                   | ```Uel7k61VuWhSxX3dJDILB7BtM1I_KQi1wEkV9PtnHLQ```    |
| **user.age**                         | Edad del usuario.                                              | ```39```                                             |
| **user.avatar**                      | Objeto de tipo asset que representa el avatar del usuario.     |                                                      |
| **user.birth_at**                    | Fecha de nacimiento del usuario.                               | ```1982-09-01```                                     |
| **user.change_password_url**         | URL para cambio de contraseña.                                 | ```https://test.modyo.com/realms/default/password/change``` |
| **user.custom_fields**               | Hash con los datos de los campos personalizados del usuario.   | ```{"_UCF_Job"=>"Software Engineer"}```              |
| **user.email**                       | Correo electrónico del usuario.                                | ```ivan@modyo.com```                                 |
| **user.external_access_token**       | External access token del usuario (vacío si no existe).        | ```UEL7K69VUWhSXxX9DjDil...```                       |
| **user.external_user_id**            | ID externo del usuario si existe.                              | ```ext-12345```                                      |
| **user.female_sex_value**            | Valor constante para género femenino.                          | ```1```                                              |
| **user.first_name**                  | Primer nombre del usuario.                                     | ```Ivan```                                           |
| **user.genders**                     | Lista de los cinco géneros de la plataforma, cada uno con su valor (de `0` a `4`) y su nombre en el idioma del sitio. | ```{:id=>0, :name=>"Masculino"}{:id=>1, :name=>"Femenino"}{:id=>2, :name=>"No binario"}{:id=>3, :name=>"Otros (no listados)"}{:id=>4, :name=>"Prefiero no decir"}``` |
| **user.generated_password**          | Password auto-generado (true) o creado por el usuario (false). | ```false```                                          |
| **user.id**                          | ID del usuario.                                                | ```16```                                             |
| **user.impersonated**                | `true` si quien navega es un administrador que impersona al usuario y `false` si es el propio usuario. No entrega ningún dato de quién impersona. | ```false``` |
| **user.initials**                    | Iniciales del usuario.                                         | ```IM```                                             |
| **user.last_name**                   | Apellido del usuario.                                          | ```Modyo```                                          |
| **user.male_sex_value**              | Valor constante para género masculino.                         | ```0```                                              |
| **user.member_since**                | Fecha desde la cual el usuario es miembro.                     | ```2021-11-23 18:25:07 UTC```                        |
| **user.name**                        | Nombre completo del usuario.                                   | ```Ivan Modyo Gonzalez```                            |
| **user.notifications**               | Array con las últimas 20 notificaciones del usuario (objetos notification), de la más reciente a la más antigua. |                                                      |
| **user.profile_url**                 | URL del perfil del usuario.                                    | ```https://test.modyo.com/realms/default/profile```  |
| **user.sex**                         | Valor del género configurado para el usuario.                  | ```0```                                              |
| **user.submissions**                 | Colección con las [respuestas](/es/platform/channels/liquid-markup/objects.html#submission) propias del usuario en estado **Pendiente** o **Completada**, de la más reciente a la más antigua. No incluye las **No Iniciada**, las **Cancelada** ni las respuestas a las que fue invitado, que están en `user.invited_submissions`. Se compone con los filtros [by_origination](/es/platform/channels/liquid-markup/filters.html#by-origination) y [by_status](/es/platform/channels/liquid-markup/filters.html#by-status). |                                                      |
| **user.segments**                    | Array de objetos segment.                                      |                                                      |
| **user.phone**                       | Número telefónico del usuario.                                 | ```+56 9 5555 5555```                                |
| **user.responses**                   | Colección con las últimas 100 respuestas del usuario a formularios (objetos form_response), de la más reciente a la más antigua. | ```[{"name":"Onboarding"}]```                        |
| **user.segment_names**               | Array de nombres de segmentos.                                 | ```["vip","beta"]```                                 |
| **user.target_names**                | Array de nombres de audiencias objetivo.                       | ```["retail","premium"]```                           |
| **user.targets**                     | Array de objetos de audiencia objetivo.                        | ```[{"name":"retail"}]```                            |
| **user.realm_base_url**              | URL base pública del reino del usuario: su [dominio personalizado](/es/platform/customers/settings.html#dominios) si está activo y, si no, la URL de la cuenta. Úsala para llamar a la API de Customers del reino. | ```https://login.mibanco.com``` |
| **user.realm_default_avatar**        | String con la URL del avatar por defecto del reino. Vacío si el reino no tiene uno. |                                                      |
| **user.non_binary_sex_value**        | Valor constante para género no binario.                        | ```2```                                              |
| **user.other_sex_value**             | Valor constante para género otro.                              | ```3```                                              |
| **user.prefer_not_to_say_sex_value** | Valor constante para género "prefiere no decir".               | ```4```                                              |
| **user.current_login_at**            | Timestamp del login actual.                                    | ```2025-10-21 11:00:00 UTC```                        |
| **user.current_login_ip**            | IP utilizada en el login actual.                               | ```203.0.113.10```                                   |
| **user.last_login_at**               | Timestamp del login previo.                                    | ```2025-10-19 09:30:01 UTC```                        |
| **user.last_login_ip**               | IP del login previo.                                           | ```198.51.100.7```                                   |
| **user.unread_notifications**        | Array con hasta 20 notificaciones no leídas del usuario (objetos notification). Para el total, usa `user.unread_notifications_count`. |                                                      |
| **user.unread_notifications_count**  | Conteo de notificaciones no leídas.                            | ```2```                                              |
| **user.username**                    | Username del usuario.                                          | ```ivan@modyo.com```                                 |
| **user.uuid**                        | UUID del usuario.                                              | ```cdc7f0e2-b5c3-4b92-aa34-962ffa0bi572```           |
| **user.realm_uid**                   | Realm del usuario.                                             | ```my-realm```                                       |
| **user.invited_submissions**         | Colección de respuestas a las que el usuario fue invitado mediante una invitación activa. Se excluyen las invitaciones canceladas y el orden va de la más reciente a la más antigua. |                     |
| **user.unsubscribe_link**            | Enlace de baja del usuario, para plantillas de mensajería.     | ```https://test.modyo.com/realms/default/mailing/unsubscribe?unsubscribe_token=ab12cd34``` |
| **user.url**                         | URL del usuario en el administrador de Modyo.                  | ```https://test.modyo.com/admin/customers/default/users/cdc7f0e2-b5c3-4b92-aa34-962ffa0bi572``` |

`user.invited_submissions` entrega una colección, así que se compone con el filtro [by_origination](/es/platform/channels/liquid-markup/filters.html) para quedarte con las respuestas de una originación puntual:

```liquid
{% assign source = user.invited_submissions | by_origination: origination.uid | first %}
```

`user.impersonated` permite que el contenido se comporte de forma distinta cuando un administrador impersona al usuario; por ejemplo, para ocultar una acción que solo debe realizar el propio usuario:

```liquid
{% unless user.impersonated %}
  <a href="/firmar">Firmar contrato</a>
{% endunless %}
```

En las plantillas de mensajería siempre vale `false`, porque no hay una sesión de navegación.

## user_agent

Usa los objetos de user agent para obtener información del agente del navegador web. 

:::warning Sitios públicos
No aplica para sitios públicos, ya que en estos casos las respuestas del servidor se sirven desde un caché.
:::

| Objeto                          | Descripción                                                                            | Ejemplo      |
|---------------------------------|----------------------------------------------------------------------------------------|--------------|
| **user_agent.agent**            | Tipo de agente: `mobile` (teléfono o tablet), `desktop` o `modyo-shell` (aplicación de Modyo).          | ```mobile``` |
| **user_agent.as_json**          | Un string en formato JSON con toda la configuración del agente corriendo.              |              |
| **user_agent.browser**          | Un string con el nombre del navegador para el agente.                                  |              |
| **user_agent.browser_version**  | Un string con la versión del navegador para el agente.                                 |              |
| **user_agent.is_modyo_shell**   | Boolean que determina si el agente está siendo gestionado por una aplicación de Modyo. |              |
| **user_agent.platform**         | Nombre del sistema operativo del agente, o `modyo-shell` dentro de una aplicación de Modyo. La versión está en `user_agent.platform_version`. | ```macOS```  |
| **user_agent.platform_version** | Versión del sistema operativo/plataforma del usuario.                                  | ```"14.7"``` |

## widget

Estos objetos obtienen la información relevante a los Widgets. Los subtipos vigentes son `custom_widget`, `rich_text_widget` y `text_widget`.

| Objeto                       | Descripción                                                | Ejemplo                                                     |
|------------------------------|------------------------------------------------------------|-------------------------------------------------------------|
| **widget.cache_key**         | La key del cache asociada al widget.                       | ```widgets/rich_text_widgets/506-20220215151403000000```    |
| **widget.created_at**        | La fecha de creación del widget.                           | ```Tue, 15 Feb 2022 15:14:03 UTC +00:00```                  |
| **widget.id**                | El ID asociado al widget respectivo.                       | ```506```                                                   |
| **widget.resolve_type**      | El tipo del widget con underscore.                         | ```rich_text_widget```                                      |
| **widget.title**             | El título del widget.                                      | ```Bienvenida```                                            |
| **widget.css_class**         | La clase de css asociado al widget.                        | ```rich-text-widget```                                      |
| **widget.name**              | El nombre del widget.                                      | ```Bienvenida```                                            |
| **widget.type**              | El tipo del widget.                                        | ```rich-text```                                             |
| **widget.use_default_title** | Booleano indicando si el widget usa el titulo por defecto. | ```false```                                                 |
| **widget.wid**               | El wid del widget.                                         | ```63ae60e2-d152-4c70-a5b0-ffa9916162e3```                  |
| **widget.width**             | El ancho configurado en el widget.                         | ```full```                                                  |

### custom_widget

| Objeto                         | Descripción                                                                   | Ejemplo                                                                |
|--------------------------------|-------------------------------------------------------------------------------|------------------------------------------------------------------------|
| **custom_widget.manager_uuid** | El uuid del custom widget.                                                    | ```a6090e3f-1d46-44e3-885c-14971ca8fc27```                             |
| **custom_widget.sync**         | Boolean que determina si la carga es sincrónica (true) o asincrónica (false). | ```true```                                                             |
| **custom_widget.css**          | Un string con el CSS asociado al widget.                                      |                                                                        |
| **custom_widget.html**         | Un string con el HTML asociado al widget.                                     |                                                                        |
| **custom_widget.js**           | Un string con el JavaScript asociado al widget.                               |                                                                        |
| **custom_widget.version**      | La versión hash del custom widget.                                            | ```a666a9243ea76806e4fcebfcd99650b27f162ff5f9e4c4719ab9e0f5c7d159fe``` |

### rich_text_widget

| Objeto                    | Descripción                   | Ejemplo                                                                                                                                                 |
|---------------------------|-------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------|
| **rich_text_widget.html** | El contenido html del widget. | ```<p><strong><span style=\"color: rgb(216, 55, 98);\">Hello World&nbsp;<span class=\"fr-emoticon fr-deletable\">😃</span>&nbsp;</span></strong></p>``` |

### text_widget

| Objeto               | Descripción                      | Ejemplo          |
|----------------------|----------------------------------|------------------|
| **text_widget.html** | El html asociado al text widget. | ```Hola mundo``` |

## Deprecated Attributes

Los siguientes atributos están deprecados o fueron eliminados, y debes evitarlos en nuevo desarrollo. Donde sea posible, usa el reemplazo sugerido.

:::warning Atención
Cuando una plantilla invoca un atributo que ya no existe, Liquid lo resuelve como vacío y la página se renderiza sin ningún error visible. Si un bloque queda en blanco sin motivo aparente, revisa primero que el atributo siga listado en esta referencia.
:::

| Atributo                                         | Reemplazo                     | Notas                                               |
|--------------------------------------------------|-------------------------------|-----------------------------------------------------|
| entry.created_at                                 | entry.meta.created_at         | Acceso directo deprecado; sigue funcionando.        |
| entry.updated_at                                 | entry.meta.updated_at         | Acceso directo deprecado; sigue funcionando.        |
| entry.published_at                               | entry.meta.published_at       | Acceso directo deprecado; sigue funcionando.        |
| entry.unpublished_at                             | entry.meta.unpublished_at     | Acceso directo deprecado; sigue funcionando.        |
| entry.slug                                       | entry.meta.slug               | Acceso directo deprecado; sigue funcionando.        |
| entry.uuid                                       | entry.meta.uuid               | Acceso directo deprecado; sigue funcionando.        |
| entry.private                                    | entry.meta.private            | Acceso directo deprecado; sigue funcionando.        |
| entry.locale                                     | entry.meta.locale             | Acceso directo deprecado; sigue funcionando.        |
| widget.uuid                                      | widget.wid                    | Deprecado. Devuelve el ID numérico del widget, igual que `widget.id`; el UUID está en `widget.wid`. |
| entry.match_path_url                             | entry.meta.url                | Alias deprecado: sigue funcionando y devuelve lo mismo que `entry.meta.url`. |
| entry.without_category_url                       | entry.meta.url                | Alias deprecado: sigue funcionando y devuelve lo mismo que `entry.meta.url`. |
| location.latitude / location.longitude           | location.location             | Deprecados; siguen funcionando. `location.location` entrega ambos valores en `lat` y `lon`. |
| request.comments_url                             | (eliminar)                    | Eliminado en 10.2; hoy se resuelve como vacío.      |
| request.interact_url                             | (eliminar)                    | Eliminado en 10.2; hoy se resuelve como vacío.      |
| request.refresh_url                              | (eliminar)                    | Eliminado en 10.2; hoy se resuelve como vacío.      |
| site.csrf_meta_tag                               | `{% csrf_meta %}`             | Siempre se resuelve como vacío; usa el tag.         |

