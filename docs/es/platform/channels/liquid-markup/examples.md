---
search: true
---

# Ejemplos

En cualquier parte de Channels (Sitios, Widgets y Plantillas), puedes usar Liquid para crear contenido dinámico. A continuación, se muestran varios ejemplos para diferentes casos de uso.

## Desplegar Listado de Entradas de un Tipo

En [Páginas de Contenido](/es/platform/channels/pages#pagina-de-contenido), puedes generar un listado de todas las Entradas de un Tipo. En este ejemplo, se obtienen todas las Entradas del Tipo `product` en el Espacio `My Bank`. La variable `entries` de la línea 1 obtiene un array del objeto [Entry](/es/platform/channels/liquid-markup/objects.html#entry). Este array se itera para mostrar el `meta.uuid` y `meta.title` de cada Entrada por fila. 

```liquid
{% assign entries = spaces['my-bank'].types['product'].entries %}
<p>Products:</p>
<ul>
{% for entry in entries %}
  <li>{{ entry.meta.uuid }} -- {{ entry.meta.title }}</li>
{% endfor %}
</ul>
```

Para usar estos ejemplos en tu sitio, debes reemplazar el ID de Espacio y Tipo con tu información. Estos IDs se encuentran como el Identificador de tu Espacio y el Identificador de tu Tipo de Contenido.
 
En el caso de una entrada de cardinalidad única (ej. un aviso de privacidad), puedes usar `entry` para desplegar la URL de la siguiente manera:

```liquid
Visit our <a href="{{ spaces['my-bank'].types['privacy'].entry.url }}">Privacy Policy</a>.
```

## Desplegar Cantidad Total de Entradas

Para acceder a la cantidad total de entradas que retorna un filtro de contenido, puedes usar el filtro de Liquid `entries.size`, por ejemplo:

```liquid
{% assign entries = spaces['my-bank'].types['products'].entries %}
<p>You have a total of {{ entries.size }} products!</p>
```

## Filtrar Entradas

Para filtrar las entradas, puedes usar los siguientes atributos:
  - **by_uuid**
  - **by_slug**
  - **by_category**
  - **by_type**
  - **by_tag**
  - **by_lang**
  - **filter_by**

Todos los filtros deben recibir un array de Entries y es posible concatenar múltiples filtros. 

### Filtro

En el siguiente ejemplo, filtramos las Entradas de tipo `post` con categoría `news`. Luego, mostramos un enlace a cada una:

```liquid
{% assign entries = spaces['my-bank'].types['post'].entries | by_category: 'news' %}
<p>News:</p>
<ul>
{% for entry in entries %}
<li><a href="{{ entry.meta.url }}">{{ entry.meta.title }}</a></li>
{% endfor %}
</ul>
```

### Filtro concatenado

En el siguiente ejemplo, filtramos las Entradas de tipo `post` con categoría `news` y que además tengan el tag `campaign`. Luego, mostramos las noticias que cumplen todos los criterios:

```liquid
{% assign entries = spaces['my-bank'].types['post'].entries | by_category: 'news' | by_tag: 'campaign' %}
<p>News for you!</p>
<ul>
{% for entry in entries %}
<li><a href="{{ entry.meta.url }}">{{ entry.meta.title }}</a></li>
{% endfor %}
</ul>
```

### Filter_by

El filtro `filter_by` se utiliza para atributos meta o campos personalizados del Tipo de Contenido. Escribe el campo con su prefijo, `fields.` para un campo personalizado o `meta.` para un atributo meta, junto con un operador, como `eq`. Sin el prefijo, el filtro no se aplica y devuelve todas las entradas. Revisa los operadores disponibles en [Filter By](/es/platform/channels/liquid-markup/filters#filter-by-operadores-extendidos).

En este ejemplo, se filtran las entradas por el valor de un campo personalizado, se ordenan por el campo `date` y se muestran las primeras 8:

```liquid
{% assign entries = spaces['space_uid'].types['type_uid'].entries | filter_by: field: 'fields.field_uid', eq: 'value_to_filter' | sort_by: 'fields.date', 'desc' | limit: 8 %}
{% for entry in entries %}
  entry: {{ entry.meta.uuid }} -- {{ entry.meta.title }}<br />
{% endfor %}
```

Si quieres negar un valor dentro del filtro de campos, puedes usar `not` dentro del filtro. Con `nil` como valor, como en este ejemplo, obtienes las entradas que tienen algún valor en el campo:

```liquid
{% assign entries = spaces['space_uid'].types['type_uid'].entries | filter_by: field: 'fields.field_uid', not: nil %}
{% for entry in entries %}
  entry: {{ entry.meta.uuid }} -- {{ entry.meta.title }}<br />
{% endfor %}
```

La selección de entradas siempre retorna un array, por lo que es necesario iterar sobre el resultado o acceder al primer elemento, en caso de filtrar por un único UUID:

```liquid
{% assign entries = spaces['space_uid'].types['type_uid'].entries | by_uuid: 'entry_uuid' %}
{% assign entry = entries.first %}
```

Puedes paginar las entradas usando el filtro `paginated` y mostrar los enlaces de paginación con el filtro `pagination_links`, por ejemplo:

```liquid
{% assign entries = spaces['space_uid'].types['type_uid'].entries | paginated: 10 %}
<ul>
  {% for entry in entries %}
  <li>{{ entry.meta.slug }}</li>
  {% endfor %}
</ul>
{{ entries | pagination_links }}
```

En el caso anterior, se paginará el listado de entradas con 10 elementos por página y al final del listado aparecerán los enlaces de la paginación. Puedes navegar por cada página usando el parámetro GET `page` en la URL (ej. `mi-pagina.com/landing?page=2`).

:::warning Atención
Ten en cuenta que si tienes más de un widget que use la paginación de contenido, al usar los parámetros _GET_ `per_page` y `page` en la URL, todos los widgets con paginación de la página se verán afectados por esos parámetros.
:::

:::warning Atención
Para usar la paginación en un widget personalizado, se debe cambiar el filtro asociado a la paginación por <span v-pre>`{{ entries | pagination_links_remote }}`</span>. Esto es necesario dado que los widgets personalizados se cargan de forma asíncrona. Junto con el cambio anterior, se debe asegurar que _JQuery_ esté disponible en el sitio y recordar que al usar los enlaces de paginación, solo cambiará el HTML del widget y no se ejecutará nuevamente el _JavaScript_ del widget.
:::

## Ordenamiento de Entradas

De la misma forma en que se puede filtrar por categoría (`by_category`), tags (`by_tag`) y por UUID (`by_uuid`), se puede crear un filtro para ordenar los resultados por los atributos "meta" (`name`, `slug`, `created_at`, `updated_at`, `published_at`) de las entradas usando los filtros `sort_by`, de la siguiente forma:

```liquid
{% assign entries = spaces['space_uid'].types['type_uid'].entries | sort_by: 'published_at','asc' %}
```

Los valores posibles para el orden son `asc` y `desc`. Por defecto, si el parámetro no se especifica, se usa `desc`.
Los valores posibles para `sort_by` son `name`, `published_at`, `created_at`, `updated_at`, `slug` o un campo personalizado. Revisa todas las opciones en [Sort By](/es/platform/channels/liquid-markup/filters#sort-by).

Para ordenar por un campo personalizado, debes usar como parámetro el `fields.uid` del campo:

```liquid
{% assign entries = spaces['space_uid'].types['type_uid'].entries | filter_by: field: 'fields.field_uid', eq: 'value_to_filter' | sort_by: 'fields.date', 'desc' | limit: 8 %}
{% for entry in entries %}
  entry: {{ entry.meta.uuid }} -- {{ entry.meta.title }}<br />
{% endfor %}
```

## Geolocalización de Entradas

Para las entradas con campos de ubicación, se pueden generar mapas fácilmente con los filtros `static_map` y `dynamic_map`, que usan Google Maps Static API y Google Maps Javascript API, respectivamente. El siguiente ejemplo genera mapas para el campo `Locations` con un tamaño de 600x300 px, un zoom de nivel 5, tipo de mapa 'roadmap' y un icono personalizado.

```liquid
{{ entry.fields.['Locations'] | static_map: '600x300',5,'roadmap','https://goo.gl/5y3S82'}}
```

El filtro `dynamic_map` acepta un atributo adicional para controlar la visibilidad de los controles de zoom, arrastre y pantalla completa.

```liquid
{{ entry.fields['Locations'] | dynamic_map: '600x300',5,'roadmap','https://goo.gl/5y3S82',true}}
```

:::tip Tip
Para usar los atributos de las entradas, puedes usar la notación con punto o con corchetes. Así, <span v-pre>`{{ entry.meta.slug }}`</span> retorna el mismo valor que <span v-pre>`{{ entry.meta['slug'] }}`</span>. Si cuentas con un campo llamado `location`, puedes usarlo tanto como <span v-pre>`{{ entry.fields.location }}`</span> o <span v-pre>`{{ entry.fields['location'] }}`</span>.
:::

## Originación

Las páginas de originación se arman con sus propias plantillas, como **Comenzar**, **Reanudar** y **Completada**. En ellas la plataforma inyecta las variables `origination`, `submission` y `pending_submissions`, que se describen en [De las páginas de Origination](/es/platform/channels/liquid-markup/variables.html#de-las-paginas-de-origination). Los primeros ejemplos de esta sección usan esas variables y el último funciona en cualquier página o widget del sitio. Revisa todos los atributos disponibles en [origination](/es/platform/channels/liquid-markup/objects.html#origination) y [submission](/es/platform/channels/liquid-markup/objects.html#submission).

### Comenzar el Flujo

La plantilla **Comenzar** se muestra cuando el usuario entra a la página de originación sin una respuesta en curso. Para crear la respuesta, envía un formulario POST a `origination.new_submission_url` que incluya el tag [csrf_param](/es/platform/channels/liquid-markup/tags.html#tags-de-csrf):

```liquid
<h2>{{ origination.name }}</h2>
<p>{{ origination.begin_message }}</p>
{% if origination.can_begin %}
  <form action="{{ origination.new_submission_url }}" method="post">
    {% csrf_param %}
    <button type="submit">Comenzar</button>
  </form>
{% endif %}
```

`origination.can_begin` es `true` cuando el flujo tiene al menos una tarea, así que el botón no aparece en un flujo vacío. `origination.begin_message` entrega la descripción del flujo o, si está vacía, un texto por defecto.

### Mostrar el Avance de una Respuesta

La plantilla **Reanudar** se muestra cuando el usuario vuelve a una respuesta que todavía no termina. Este ejemplo muestra cuándo se inició la respuesta, su porcentaje de avance y el estado de cada paso, y ofrece un botón para continuar:

```liquid
<h2>{{ origination.name }}</h2>
<p>{{ submission.start_info }}</p>
<p>Avance: {{ submission.progress }}%</p>
<ul>
  {% for step in submission.steps %}
    <li>
      {% if step.is_completed %}Completado{% else %}Pendiente{% endif %}:
      {{ step.link }}
    </li>
  {% endfor %}
</ul>
{% if origination.can_resume %}
  <form action="{{ submission.resume_url }}" method="post">
    {% csrf_param %}
    <button type="submit">Continuar</button>
  </form>
{% endif %}
{{ pending_submissions | submissions_selector }}
```

`submission.steps` entrega solo los pasos que el usuario ve, cada uno con `uid`, `name`, `is_completed` y `link`. `link` es un enlace al paso cuando el usuario puede entrar a él, o solo su nombre cuando no puede, como ocurre en una respuesta **No Iniciada**. Por eso el botón para continuar usa `submission.resume_url`, que lleva al usuario al flujo sin depender del estado de la respuesta. El filtro [Submissions Selector](/es/platform/channels/liquid-markup/filters.html#submissions-selector) agrega un selector para cambiar a otra respuesta en curso del usuario en el flujo. Solo aparece cuando la originación tiene la regla **Permitir varias respuestas por usuario (más de una en curso)** en la sección **Respuestas** de su [configuración](/es/platform/customers/origination.html#editar-configuracion-de-la-originacion). Con las demás reglas, `pending_submissions` trae como máximo una respuesta y el filtro no muestra nada, aunque el usuario tenga otras respuestas abiertas.

### Mostrar las Respuestas del Usuario

En la plantilla **Completada**, o en cualquier plantilla con `submission` en el contexto, puedes mostrar lo que el usuario respondió en una tarea de entrada de usuario. `submission.tasks` se indexa con el identificador de la tarea, y `fields`, con el identificador de la pregunta:

```liquid
{% assign datos = submission.tasks['datos-personales'] %}
{% if datos and datos.status == 'completed' %}
  <ul>
    <li>Nombre: {{ datos.fields['nombre'] }}</li>
    <li>Correo: {{ datos.fields['correo'] }}</li>
  </ul>
{% endif %}
```

`submission.tasks` entrega la respuesta del usuario que está viendo la página, o `nil` si ese usuario todavía no responde la tarea. Indexar `fields` aborta el renderizado cuando la respuesta no tiene un valor guardado para esa pregunta. Pasa si el identificador no corresponde a una pregunta y también si la pregunta existe pero no se respondió, por ejemplo un campo que la lógica condicional ocultó. Revisar que la tarea esté `completed` no lo evita, así que deja el acceso y su uso dentro del mismo bloque `if`, como se explica en [La excepción: indexar un identificador que no existe](/es/platform/channels/liquid-markup/basics.html#la-excepcion-indexar-un-identificador-que-no-existe). Revisa los atributos de cada tipo de respuesta en [Tipos de Respuesta de Tareas](/es/platform/channels/liquid-markup/objects.html#tipos-de-respuesta-de-tareas) y [user_input_task_response](/es/platform/channels/liquid-markup/objects.html#user-input-task-response).

### Recorrer los Pasos y Tareas del Flujo

Para mostrar el estado de cada tarea, recorre los pasos del flujo y busca en `submission.tasks` la respuesta a cada tarea por su identificador:

```liquid
{% for step in origination.steps %}
  <h3>{{ step.name }}</h3>
  <ul>
    {% for task in step.tasks %}
      {% assign respuesta = submission.tasks[task.uid] %}
      <li>
        {{ task.name }}:
        {% if respuesta %}{{ respuesta.status }}{% else %}Sin respuesta{% endif %}
      </li>
    {% endfor %}
  </ul>
{% endfor %}
```

`origination.steps` entrega todos los pasos del flujo con sus tareas, incluidos los que la lógica condicional oculta al usuario. Si solo quieres mostrar los pasos visibles, recorre `submission.steps`, como en [Mostrar el Avance de una Respuesta](/es/platform/channels/liquid-markup/examples.html#mostrar-el-avance-de-una-respuesta). El estado de cada respuesta es `not_started`, `pending` o `completed`; revisa su significado en [Estados de las respuestas a tareas](/es/platform/customers/origination.html#estados-de-las-respuestas-a-tareas).

### Retomar una Respuesta desde Otra Página

Fuera de las páginas de originación no existen `origination` ni `submission`, pero puedes llegar a las respuestas del usuario con `user.submissions`. Este ejemplo, para una página o un widget, invita al usuario a retomar su respuesta pendiente más reciente de un flujo o, si no tiene ninguna, a comenzar una nueva:

```liquid
{% if user %}
  {% assign respuesta = user.submissions | by_origination: 'solicitud-credito' | by_status: 'pending' | first %}
  {% if respuesta %}
    <p>Tu solicitud lleva un {{ respuesta.progress }}% de avance.</p>
    <a href="{{ respuesta.url }}">Retomar solicitud</a>
  {% else %}
    {% assign flujo = site.originations | by_uid: 'solicitud-credito' %}
    {% if flujo %}
      <a href="{{ flujo.url }}">Comenzar solicitud</a>
    {% endif %}
  {% endif %}
{% endif %}
```

- Sin sesión no existe `user`, y el filtro `by_origination` aborta si no recibe una colección de respuestas. Por eso el bloque va dentro de <code v-pre>{% if user %}</code>. Consulta [By Origination](/es/platform/channels/liquid-markup/filters.html#by-origination).
- `respuesta.url` abre la página de la respuesta, que muestra la plantilla **Reanudar**. A diferencia de `submission.resume_url`, que solo acepta envíos POST, funciona como enlace. Usa este ejemplo en el mismo sitio donde está publicada la página de originación del flujo.
- `site.originations` entrega solo las originaciones que tienen página en el sitio actual, así que `flujo` queda vacío si el flujo no tiene página en este sitio.
- `user.submissions` no incluye las respuestas **No Iniciada**, como las que se crean por invitación. Para listarlas, revisa [By Status](/es/platform/channels/liquid-markup/filters.html#by-status).

## Perfil de Usuario

El objeto `user` entrega los datos del usuario que tiene la sesión iniciada en el sitio. Cuando el visitante no tiene sesión, `user` no existe, así que el contenido que depende de él va dentro de un bloque <code v-pre>{% if user %}</code>. Revisa todos los atributos disponibles en [user](/es/platform/channels/liquid-markup/objects.html#user).

### Mostrar Contenido según la Sesión

Este ejemplo, pensado para el header del sitio, saluda al usuario con sesión y le muestra su avatar y los enlaces a su perfil y al cierre de sesión. Al visitante sin sesión le ofrece iniciar sesión o registrarse:

```liquid
{% if site.login_enabled %}
  {% if user %}
    {{ user | avatar_for: 'C50x50', false }}
    <span>Hola, {{ user.first_name }}</span>
    <a href="{{ site.profile_url }}">Mi perfil</a>
    <a href="{{ site.logout_url }}">Cerrar sesión</a>
  {% else %}
    <a href="{{ site.login_url }}">Iniciar sesión</a>
    <a href="{{ account.url }}/realms/{{ site.realm_slug }}/signup?redirect_uri={{ request.url | url_encode }}">Regístrate</a>
  {% endif %}
{% endif %}
```

- `site.login_enabled` es `true` cuando el sitio está conectado a un reino. Sin reino no hay usuarios que inicien sesión en el sitio, así que el bloque no muestra nada.
- El enlace de registro usa `redirect_uri` para devolver al usuario a la página donde estaba. El momento en que vuelve depende de la activación de cuenta del reino, como se explica en [Registrarse y volver a una página](/es/platform/customers/profile.html#registrarse-y-volver-a-una-pagina). Si el reino tiene un dominio personalizado, usa el prefijo de ese dominio, como se indica en [Rutas del reino](/es/platform/customers/profile.html#rutas-del-reino).
- Para llevar al usuario a una página específica después de iniciar sesión, agrega el parámetro `redirect_to` a `site.login_url`, como se explica en [Redireccionar Login](/es/platform/customers/settings.html#redireccionar-login). Revisa todos los parámetros de redirección en [Parámetros de redirección](/es/platform/customers/profile.html#parametros-de-redireccion).

### Personalizar según los Datos del Usuario

Puedes mostrar contenido distinto según los segmentos del usuario o los valores de sus campos personalizados:

```liquid
{% if user %}
  {% if user.segment_names contains 'Clientes Premium' %}
    <p>{{ user.first_name }}, tienes una oferta exclusiva esperándote.</p>
  {% endif %}
  {% assign cargo = user.custom_fields['_ucf_cargo'] %}
  {% if cargo != blank %}
    <p>Cargo: {{ cargo }}</p>
  {% endif %}
{% endif %}
```

`user.segment_names` es un array con los nombres de los segmentos del usuario, y el operador `contains` comprueba si incluye uno de ellos. `user.custom_fields` es un hash indexado por la clave de cada campo personalizado; revisa cómo recorrerlo en [Hashes](/es/platform/channels/liquid-markup/variables.html#hashes-objetos-diccionarios).

### Listar las Notificaciones sin Leer

Este ejemplo muestra las notificaciones sin leer del usuario, con un enlace a cada una:

```liquid
{% if user %}
  {% if user.unread_notifications_count > 0 %}
    <p>Tienes {{ user.unread_notifications_count }} notificaciones sin leer.</p>
    <ul>
      {% for notification in user.unread_notifications %}
        <li>
          <a href="{{ notification.url }}">{{ notification.subject }}</a>
          <small>{{ notification.sent_at | date: '%d-%m-%Y' }}</small>
        </li>
      {% endfor %}
    </ul>
  {% endif %}
{% endif %}
```

`user.unread_notifications` entrega hasta 20 notificaciones, así que para el total usa `user.unread_notifications_count`. `notification.url` lleva a la notificación en el perfil del usuario, donde se muestra completa y queda marcada como leída. Revisa los demás atributos en [notification](/es/platform/channels/liquid-markup/objects.html#notification).
