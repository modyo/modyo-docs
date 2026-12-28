---
search: true
---

# WebHooks

La plataforma también permite el uso de Webhooks para ciertos eventos específicos dentro de tu cuenta. Para ello, configúralos desde la sección **Webhooks** de la configuración de la cuenta.

Un webhook es una acción _POST_ automática a una URL determinada con información determinada.

No hay una opción general para activar los webhooks: cada uno tiene su propio switch **Habilitado**, que viene activo al crearlo. Revisa [Habilitar o deshabilitar un webhook](#habilitar-o-deshabilitar-un-webhook).

Los webhooks se pueden crear a partir de acciones de aplicaciones, espacios o reinos. El **Tipo de contexto** que elijas define qué disparadores te ofrece el selector **Tipo de log**: cada contexto tiene su propio catálogo y ningún disparador está en todos.

Al crear un webhook, debes tener la URL a la que quieres enviar la información, elegir el **Tipo de contexto**, acotar el **Contexto** a una aplicación, un espacio o un reino en particular, o dejar **Todos** para escuchar a todos los de ese tipo, seleccionar en **Tipo de log** uno o más disparadores, porque el selector es múltiple, y luego guardar los cambios.

Luego de esto, verás el webhook en el listado, que muestra todos los webhooks, estén habilitados o no.

:::warning Attention
En la versión 10.1.0 se agregan los Webhooks de reinos para los eventos de usuarios finales. Esos Webhooks tienen que volver a ser creados en el reino en caso de ser usados desde versiones anteriores.
:::


### Crear un Webhook Administrativo

Llama a tus canales de gestión a través de un webhook.

Para crear un webhook, sigue estos pasos:

1. Desde la página de administración, haz click en **Configuración**, luego selecciona **Webhooks**.
2. Haz click en **+ Nuevo Webhook**
3. Escribe el nombre y la URL a la cual quieres llamar
4. En **Tipo de contexto**, elige **Aplicación**, **Espacio** o **Reino**
5. En **Contexto**, elige la aplicación, el espacio o el reino que activará el webhook, o deja **Todos**
6. En **Tipo de log**, selecciona uno o más disparadores del catálogo del contexto que elegiste
7. Agrega los headers necesarios para la llamada
8. Haz click en **Guardar**


:::tip Tip
El valor de la columna `trigger_uid` es el que viaja en el campo `trigger_uid` del payload, así que es el dato con el que tu endpoint distingue un disparador de otro.
:::

Por ejemplo, para que un sistema externo actualice su copia de los contenidos cada vez que se publica una entrada de un espacio, crea un webhook con **Espacio** en **Tipo de contexto**, ese espacio en **Contexto** y **Entrada publicada** en **Tipo de log**. Cada notificación trae en `value_1` el UUID de la entrada, en `value_2` el UID de su tipo y en `value_3` el UID del espacio.

Los disparadores del tipo de contexto **Aplicación** son:

| Disparador | `trigger_uid` | Se dispara cuando |
| --- | --- | --- |
| Página creada | `layout_page_created_log` | Se crea una página. |
| Página eliminada | `layout_page_deleted_log` | Se elimina una página. |
| Página publicada | `layout_page_published_log` | Se publica una página, también cuando se cumple su publicación programada. |
| Page despublicada | `layout_page_unpublished_log` | Se despublica una página. |
| Página actualizada | `layout_page_updated_log` | Se guardan cambios en una página, incluidos los de sus widgets y variables. |
| Menú aprobado | `menu_approved_log` | Se aprueba un menú en la revisión en equipo, también al forzar su aprobación. |
| Navegación publicada | `menu_published_log` | — |
| Navigation enviado a revisión | `menu_sent_to_review_log` | Se envía un menú a revisión. |
| Menú de navegación actualizado | `menu_updated_log` | Se guardan cambios en un menú. |
| Aplicación creada | `site_created_log` | — |
| Aplicación borrada | `site_deleted_log` | Termina el borrado de una aplicación. |
| Aplicación deshabilitada | `site_disabled_log` | — |
| Aplicación habilitada | `site_enabled_log` | — |
| Aplicación en estado editable | `site_draft_log` | — |
| Aplicación actualizada | `site_updated_log` | Se guardan cambios en la aplicación, como su configuración o su estado. |
| Plantilla aprobada | `site_template_approved_log` | Se aprueba una plantilla en la revisión en equipo, también al forzar su aprobación. |
| Plantilla enviada a revisión | `site_template_sent_to_review_log` | Se envía una plantilla a revisión. |
| Plantilla actualizada | `site_template_updated_log` | Se guardan cambios en una plantilla. |
| Plantilla publicada | `site_template_published_log` | Se publica una plantilla, también cuando se cumple su publicación programada. |
| Widget aprobado | `widget_definition_approved_log` | Se aprueba un widget en la revisión en equipo, también al forzar su aprobación. |
| Widget clonado | `widget_definition_cloned_log` | Se clona un widget. |
| Widget creado | `widget_definition_created_log` | Se crea un widget. |
| Widget publicado | `widget_definition_published_log` | Se publica un widget, también cuando se cumple su publicación programada. |
| Widget restaurado | `widget_definition_restored_log` | — |
| Widget enviado a revisión | `widget_definition_sent_to_review_log` | Se envía un widget a revisión. |
| Widget despublicado | `widget_definition_unpublished_log` | Se despublica un widget. |
| Widget actualizado | `widget_definition_updated_log` | Se guardan cambios en un widget. |

Los disparadores con «—» en «Se dispara cuando» aparecen en el selector **Tipo de log**, pero hoy ninguna acción de la plataforma los registra, así que un webhook que escuche solo esos disparadores no recibe notificaciones. Para enterarte de que una aplicación se habilita o se deshabilita, usa **Aplicación actualizada**.

El inicio de sesión, el cierre de sesión y la actualización de perfil quedan registrados en la actividad, pero no son disparadores de este contexto. Si necesitas los eventos de sesión de tus usuarios finales, crea el webhook desde el reino.

Los disparadores del tipo de contexto **Espacio** son:

| Disparador | `trigger_uid` | Se dispara cuando |
| --- | --- | --- |
| Categoría creada | `category_created_log` | Se crea una categoría. |
| Categoría borrada | `category_deleted_log` | Se borra una categoría. |
| Categoría actualizada | `category_updated_log` | Se guardan cambios en una categoría. |
| Entrada aprobada | `entry_approved_log` | Se aprueba una entrada en la revisión en equipo, también al forzar su aprobación. |
| Entrada creada | `entry_created_log` | Se crea una entrada. |
| Entrada publicada | `entry_published_log` | Se publica una entrada, también cuando se cumple su publicación programada. |
| Entrada enviada a revisión | `entry_sent_to_review_log` | Se envía una entrada a revisión. |
| Entrada despublicada | `entry_unpublished_log` | Se despublica una entrada. |
| Entrada actualizada | `entry_updated_log` | Se guardan cambios en una entrada. |
| Espacio creado | `space_created_log` | Se crea un espacio. Solo lo recibe un webhook con **Todos** en **Contexto**, porque el espacio nuevo todavía no se puede elegir. |
| Espacio modificado | `space_updated_log` | Se guardan cambios en la configuración del espacio. |
| Tipo creado | `type_created_log` | Se crea un tipo. |
| Tipo eliminado | `type_deleted_log` | Se elimina un tipo. |
| Tipo modificado | `type_updated_log` | Se guardan cambios en un tipo. |
| Tipo enviado para reindexar | `type_reindex_log` | Se solicita reindexar un tipo. |
| Se canceló la reindexación del tipo | `type_cancel_reindex_log` | Se cancela la reindexación en curso de un tipo. |
| Archivo creado | `asset_created_log` | Se sube un archivo. |
| Archivo actualizado | `asset_updated_log` | Se guardan cambios en un archivo. |

**Archivo creado** y **Archivo actualizado** se registran en todos los lugares de la cuenta donde se suben o editan archivos. Si en **Contexto** eliges un espacio, el webhook solo recibe los de ese espacio; con **Todos**, recibe los de toda la cuenta.

Los disparadores del tipo de contexto **Reino** son:

| Disparador | `trigger_uid` | Se dispara cuando |
| --- | --- | --- |
| Usuario creado | `user_created_log` | Se crea un usuario del reino desde el panel, se crea un usuario nuevo al invitarlo a una originación con el botón **Invitar**, o un usuario final se registra o ingresa por primera vez con un proveedor de identidad. |
| Usuario actualizado | `user_updated_log` | Se actualizan los datos de un usuario del reino desde el panel, o el usuario final edita su perfil. |
| Usuario habilitado | `user_enabled_log` | Se habilita un usuario del reino de forma individual desde el panel, o el usuario final activa su cuenta con el enlace de activación. |
| Usuario deshabilitado | `user_disabled_log` | Se deshabilita un usuario del reino de forma individual desde el panel. |
| Usuario borrado | `user_deleted_log` | Se borra un usuario del reino desde el panel, o el usuario final elimina su cuenta. |

:::warning Atención
Estos cinco disparadores son los únicos que ofrece el tipo de contexto **Reino** desde **Configuración** > **Webhooks**. No son los mismos que ves en **Configuración del reino** > **Webhooks**, que escucha los eventos de los usuarios finales del reino y no incluye **Usuario deshabilitado**. Si necesitas los dos grupos de eventos, crea un webhook en cada lugar.
:::

Cuando la acción la hace el propio usuario final desde el sitio, como registrarse o editar su perfil, la notificación llega con el payload compacto que se describe en [Crear un Webhook de Reino](#crear-un-webhook-de-reino), y no con el log completo del [Ejemplo de Payload](#ejemplo-de-payload). Lo mismo pasa con **Usuario creado** cuando el usuario nuevo se crea al invitarlo a una originación con el botón [**Invitar**](/es/platform/customers/origination.html#invitar-usuarios), aunque esa acción la haga tu equipo desde el panel.

### Ejemplo de Payload

``` javascript
{
   "id":1552,
   "account_id":2,
   "automated":false,
   "site_id":null,
   "user_id":2,
   "value_1":"6111a767-71dc-485c-bea3-80229edf7450",
   "value_2":"the-new-type",
   "value_3":"space-test",
   "request_ip":"127.0.0.1",
   "request_user_agent":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_2) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.114 Safari/537.36",
   "loggeable_id":5,
   "loggeable_type":"Content::Entry",
   "options":{
      "title":"test entries (6111a767-71dc-485c-bea3-80229edf7450)"
   },
   "created_at":"2021-08-13T17:08:46.000Z",
   "space_id":1,
   "log_type_id":262,
   "realm_id":null,
   "trigger_uid":"entry_created_log",
   "trigger_name":"Entry created log",
   "trigger_entity":"Content::Entry",
   "trigger_entity_id":5,
   "trigger_entry_uuid":"6111a767-71dc-485c-bea3-80229edf7450",
   "trigger_content_uuid":"the-new-type",
   "trigger_entry_space_uid":"space-test"
}
```

### Crear un Webhook de Reino

Llama a tus canales de gestión a través de un webhook.

Para crear un webhook, sigue estos pasos:

1. Desde un reino, haz click en **Configuración del reino**, luego selecciona **Webhooks**
2. Haz click en **+ Nuevo Webhook**.
3. Escribe el nombre y la URL a la cual quieres llamar.
4. En **Tipo de log**, selecciona uno o más disparadores del catálogo de eventos de usuario final.
5. Agrega los headers necesarios para la llamada. 
6. Haz click en **Guardar**.

Los disparadores disponibles son los 24 eventos de usuario final del reino:

| Disparador | `trigger_uid` | Se dispara cuando |
| --- | --- | --- |
| Respuesta de formulario creada | `form_response_created_log` | Un usuario final envía una respuesta a un formulario. |
| Respuesta de formulario actualizada | `form_response_updated_log` | Se actualiza una respuesta de formulario ya enviada. |
| Respuesta de originación creada | `origination_submission_created_log` | Se crea la respuesta de una originación. |
| Respuesta de originación iniciada | `origination_submission_started_log` | El usuario final entra a la primera tarea y la respuesta queda iniciada. |
| Tarea de respuesta de originación enviada | `origination_submission_task_submitted_log` | El usuario final envía una tarea de la respuesta con el botón **Siguiente**. En un code snippet con **Bloquear las respuestas al completar**, también se registra cuando el code snippet completa la tarea con su POST, y en ese caso **Siguiente** no lo vuelve a registrar. |
| Respuesta de originación completada | `origination_submission_completed_log` | La respuesta queda completada. |
| Respuesta de originación cancelada | `origination_submission_canceled_log` | Alguien cancela la respuesta. |
| Respuesta de originación cancelada por vencimiento | `origination_submission_canceled_overdue_log` | La plataforma cancela sola una respuesta que pasó su fecha de vencimiento. Nuevo en 10.2. |
| Tarea de respuesta de originación actualizada | `origination_submission_task_updated_log` | Se actualizan los datos de una tarea de la respuesta. |
| Respuesta a tarea de originación iniciada | `origination_task_response_started_log` | Una tarea de la respuesta pasa a en curso. Nuevo en 10.2. |
| Respuesta a tarea de originación completada | `origination_task_response_completed_log` | Una tarea de la respuesta queda completada. Nuevo en 10.2. |
| Respuesta a tarea de originación reabierta | `origination_task_response_reopened_log` | Una tarea ya completada vuelve a quedar en curso. Nuevo en 10.2. |
| Respuesta a tarea de originación asignada | `origination_task_response_assigned_log` | Cambia el responsable asignado a una tarea de la respuesta. Nuevo en 10.2. |
| Inicio de sesión | `user_login_log` | Un usuario final ingresa. |
| Iniciar sesión con código | `user_otp_login_log` | Se verifica correctamente el código de un usuario final. |
| Cerrar sesión | `user_logout_log` | Un usuario final cierra su sesión. |
| Error al intentar iniciar sesión | `user_login_attempt_failed_log` | Falla un intento de inicio de sesión. |
| Error al intentar iniciar sesión con código | `user_otp_login_attempt_failed_log` | No se puede verificar el código introducido. |
| Usuario creado | `user_created_log` | Se crea un usuario final. |
| Usuario actualizado | `user_updated_log` | Se actualiza un usuario final. |
| Usuario habilitado | `user_enabled_log` | Se habilita un usuario final. |
| Registro de usuario | `user_signup_log` | Un usuario final se registra. |
| Restaurar contraseña | `user_password_reset_log` | Se solicita la restauración de la contraseña. |
| Usuario borrado | `user_deleted_log` | Se borra un usuario final. |

:::warning Atención
Este formulario no tiene selectores de **Tipo de contexto** ni de **Contexto**: el webhook queda siempre acotado al reino desde el que lo creas. **Usuario deshabilitado** no está en esta lista, porque solo existe en los webhooks de tipo de contexto **Reino** que creas desde **Configuración** > **Webhooks**.
:::

:::tip Tip
Un mismo disparador puede llegarte en dos formas. Si la acción la hace el usuario final desde el sitio, el payload es compacto y trae el evento en `e_c` y `e_a`. Si la hace un administrador desde el panel, o si la plataforma la hace sola, el payload trae el log completo, con `trigger_uid`, `trigger_entity` y el detalle del evento dentro del bloque `options`. La excepción es **Usuario creado** cuando el usuario nuevo se crea al invitarlo a una originación con el botón **Invitar**: aunque lo haga un administrador, llega con el payload compacto. Deja tu endpoint preparado para las dos.
:::

:::tip Identificadores de originación en el payload
Cuando el webhook informa un hecho del ámbito de originación, el payload incluye en su raíz los identificadores `origination_uuid`, `origination_uid`, `submission_uuid` y `task_uid`, según correspondan al hecho. En el payload compacto son campos de primer nivel, como `e_c` y `e_a`. En el payload de log completo vienen dentro del bloque `options` y, además, se copian a la raíz, así que los lees en el mismo lugar sin importar la forma en que llegue el aviso. Si validas el payload contra un esquema cerrado, actualízalo para aceptar estos campos. Revisa [Identificadores de trazabilidad de originación](/es/platform/core/activity-logs.html#identificadores-de-trazabilidad-de-originacion) para el detalle de cada uno.
:::

:::tip Tip
Para saber cuándo un code snippet queda completado, usa **Respuesta a tarea de originación completada**: se registra tanto si la tarea se completa con el POST del code snippet como con el botón **Siguiente**. **Tarea de respuesta de originación enviada** se registra cuando el usuario presiona **Siguiente**, y un code snippet puede completar su tarea sin pasar por ese botón. La excepción son los code snippets con **Bloquear las respuestas al completar**: si el code snippet completa la tarea con su POST, el evento se registra en ese momento y **Siguiente** no lo vuelve a registrar. Revisa [Completar la tarea desde el code snippet](/es/platform/customers/origination.html#completar-la-tarea-desde-el-code-snippet).
:::

Estos son los payloads de ejemplo de los disparadores de originación:

- Respuesta de originación creada
``` javascript
{
   "ip":"172.71.194.146",
   "ua":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36",
   "e_a":"created_log",
   "e_c":"origination_submission",
   "uid":2300345,
   "idsite":4521,
   "realm_id":681,
   "realm_uid":"jordana",
   "account_id":381,
   "origination_uid":"ori",
   "submission_uuid":"4c23599f-2aa6-4a8c-b2ae-66be46b7b938",
   "origination_uuid":"8d3f6b2e-1c4a-4f7e-9b5d-2a6c8e0f4b13"
}
```
- Respuesta de originación iniciada
``` javascript
{
   "ip":"172.71.194.146",
   "ua":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36",
   "e_a":"started_log",
   "e_c":"origination_submission",
   "uid":2300345,
   "idsite":4521,
   "realm_id":681,
   "realm_uid":"jordana",
   "account_id":381,
   "origination_uid":"ori",
   "submission_uuid":"4c23599f-2aa6-4a8c-b2ae-66be46b7b938",
   "origination_uuid":"8d3f6b2e-1c4a-4f7e-9b5d-2a6c8e0f4b13"
}
```
- Tarea de respuesta de originación enviada
``` javascript
{
   "ip":"172.71.195.36",
   "ua":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36",
   "e_a":"task_submitted_log",
   "e_c":"origination_submission",
   "uid":2300345,
   "idsite":4521,
   "changes":{"nombre":[null,"Ana"]},
   "realm_id":681,
   "task_uid":"datos-personales",
   "realm_uid":"jordana",
   "task_uuid":"b7e1c9a2-5d3f-4a8b-9c6e-1f2d3a4b5c6d",
   "account_id":381,
   "origination_uid":"ori",
   "submission_uuid":"4c23599f-2aa6-4a8c-b2ae-66be46b7b938",
   "origination_uuid":"8d3f6b2e-1c4a-4f7e-9b5d-2a6c8e0f4b13"
}
```
- Respuesta de originación completada
``` javascript
{
   "id":35914440,
   "account_id":381,
   "automated":false,
   "site_id":null,
   "user_id":1177351,
   "value_1":null,
   "value_2":null,
   "value_3":null,
   "request_ip":"172.71.195.87",
   "request_user_agent":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36",
   "loggeable_id":419,
   "loggeable_type":"Origination::Submission",
   "options":{
      "origination_uuid":"8d3f6b2e-1c4a-4f7e-9b5d-2a6c8e0f4b13",
      "origination_uid":"ori",
      "submission_uuid":"4c23599f-2aa6-4a8c-b2ae-66be46b7b938",
      "title":null
   },
   "created_at":"2025-06-16T10:50:22.000-04:00",
   "space_id":null,
   "log_type_id":415405,
   "realm_id":681,
   "trigger_uid":"origination_submission_completed_log",
   "trigger_name":"Origination submission completed log",
   "trigger_entity":"Origination::Submission",
   "trigger_entity_id":419,
   "trigger_entry_uuid":null,
   "trigger_content_uuid":null,
   "trigger_entry_space_uid":null,
   "origination_uuid":"8d3f6b2e-1c4a-4f7e-9b5d-2a6c8e0f4b13",
   "origination_uid":"ori",
   "submission_uuid":"4c23599f-2aa6-4a8c-b2ae-66be46b7b938"
}
```
- Respuesta de originación cancelada
``` javascript
{
   "ip":"172.71.195.41",
   "ua":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36",
   "e_a":"canceled_log",
   "e_c":"origination_submission",
   "uid":2300345,
   "idsite":4521,
   "realm_id":681,
   "realm_uid":"jordana",
   "account_id":381,
   "origination_uid":"ori",
   "submission_uuid":"04bf572a-9e00-4474-ae8a-6a0bc17d4c1a",
   "origination_uuid":"8d3f6b2e-1c4a-4f7e-9b5d-2a6c8e0f4b13"
}
```
- Respuesta de originación cancelada por vencimiento
``` javascript
{
   "id":35914462,
   "account_id":381,
   "automated":true,
   "site_id":null,
   "space_id":null,
   "user_id":null,
   "value_1":null,
   "value_2":null,
   "value_3":null,
   "request_ip":null,
   "request_user_agent":null,
   "loggeable_id":419,
   "loggeable_type":"Origination::Submission",
   "options":{
      "origination_uuid":"8d3f6b2e-1c4a-4f7e-9b5d-2a6c8e0f4b13",
      "origination_uid":"ori",
      "submission_uuid":"4c23599f-2aa6-4a8c-b2ae-66be46b7b938"
   },
   "created_at":"2026-07-02T09:15:04.000-04:00",
   "log_type_id":415412,
   "realm_id":681,
   "trigger_uid":"origination_submission_canceled_overdue_log",
   "trigger_name":"Origination submission canceled overdue log",
   "trigger_entity":"Origination::Submission",
   "trigger_entity_id":419,
   "trigger_entry_uuid":null,
   "trigger_content_uuid":null,
   "trigger_entry_space_uid":null,
   "origination_uuid":"8d3f6b2e-1c4a-4f7e-9b5d-2a6c8e0f4b13",
   "origination_uid":"ori",
   "submission_uuid":"4c23599f-2aa6-4a8c-b2ae-66be46b7b938"
}
```
Este disparador es el único de la lista que nadie ejecuta: llega con `automated` en `true` y sin `user_id`, porque es la plataforma la que cancela la respuesta vencida.

- Respuesta a tarea de originación completada
``` javascript
{
   "e_c":"origination_task_response",
   "e_a":"completed_log",
   "account_id":381,
   "uid":2300345,
   "idsite":4521,
   "submission_uuid":"4c23599f-2aa6-4a8c-b2ae-66be46b7b938",
   "origination_uid":"ori",
   "origination_uuid":"8d3f6b2e-1c4a-4f7e-9b5d-2a6c8e0f4b13",
   "realm_uid":"jordana",
   "realm_id":681,
   "task_uid":"datos-personales",
   "task_response_id":9871,
   "task_response_type":"Origination::UserInputTaskResponse",
   "ua":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36",
   "ip":"172.71.194.146"
}
```
Los disparadores de respuesta a tarea de originación iniciada y reabierta usan la misma estructura, con `e_a` en `started_log` o `reopened_log`, y `task_uid` te dice a qué tarea de la originación corresponde el evento.

**Respuesta a tarea de originación asignada** no tiene forma compacta: la asignación la hace siempre un administrador, así que llega como log completo, con `trigger_uid` en `origination_task_response_assigned_log` y el nuevo responsable en `value_3`. El bloque `options` trae `task_response_id`, `task_response_type`, `target_user_id`, `previous_assignee_id`, `previous_assignee_group_id` y `title`, además de los identificadores de originación.

Los disparadores de sesión, de usuario y de formulario llevan los mismos campos de contexto que los de originación: `account_id`, `realm_id`, `uid` con el identificador del usuario final, `idsite` con el sitio en el que ocurrió la acción, cuando lo hay, e `ip` y `ua` con la IP y el navegador de la petición. A diferencia de los de originación, su payload compacto no trae `realm_uid`. Si un administrador hizo la acción mientras impersonaba al usuario, el payload compacto suma `impersonator_id` e `impersonator_name`.

Además, algunos disparadores suman campos propios:

| Campo | Disparadores | Contenido |
| --- | --- | --- |
| `au_mt` | Inicio de sesión, Iniciar sesión con código, Error al intentar iniciar sesión y Error al intentar iniciar sesión con código | Método de autenticación: `direct` para el formulario del reino, `otp` para el inicio de sesión con código y `saml`, `openidc`, `oauth2` o `google_oauth2` para los proveedores de identidad. En Error al intentar iniciar sesión siempre vale `direct`, porque un ingreso con un proveedor de identidad o con código no registra ese disparador. |
| `au_err` | Error al intentar iniciar sesión | Detalle del error de autenticación, con la lista de mensajes de error en `messages`. |
| `changes` | Usuario actualizado | Atributos del usuario que cambiaron. Cada uno trae un arreglo con dos valores: el anterior y el nuevo. |
| `fr_id` y `fr_fid` | Respuesta de formulario creada y Respuesta de formulario actualizada | Identificadores de la respuesta y del formulario. |

`au_mt`, `au_err`, `fr_id` y `fr_fid` son los mismos campos que describen los [parámetros aceptados](/es/platform/customers/events.html#parametros-aceptados) de **Eventos**, donde `au_mt` se muestra como `authentication_method` en el [detalle de un evento](/es/platform/customers/events.html#detalle-de-un-evento). `changes` tiene la misma forma en **Tarea de respuesta de originación enviada** y **Tarea de respuesta de originación actualizada**, donde trae los campos de la tarea que cambiaron.

Los disparadores de sesión y de formulario solo llegan con el payload compacto, porque siempre los genera el usuario final desde el sitio. Estos son sus payloads de ejemplo:

- Inicio de sesión
``` javascript
{
   "ip":"172.71.194.146",
   "ua":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36",
   "e_a":"login_log",
   "e_c":"user",
   "uid":2300345,
   "au_mt":"direct",
   "idsite":4521,
   "realm_id":681,
   "account_id":381
}
```
**Iniciar sesión con código** y **Cerrar sesión** usan la misma estructura: el primero con `e_a` en `otp_login_log` y `au_mt` en `otp`, y el segundo con `e_a` en `logout_log` y sin `au_mt`. Al iniciar sesión con código se registran los dos eventos, **Iniciar sesión con código** e **Inicio de sesión**, así que si tu webhook tiene ambos disparadores recibes dos notificaciones.

- Error al intentar iniciar sesión
``` javascript
{
   "ip":"172.71.194.146",
   "ua":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36",
   "e_a":"login_attempt_failed_log",
   "e_c":"user",
   "uid":2300345,
   "au_mt":"direct",
   "au_err":{"messages":["Password is not valid"]},
   "idsite":4521,
   "realm_id":681,
   "account_id":381
}
```
Este evento solo se registra cuando la contraseña no es válida para un usuario que existe en el reino: un intento con un nombre de usuario que no existe no lo genera. **Error al intentar iniciar sesión con código** usa la misma estructura, con `e_a` en `otp_login_attempt_failed_log`, `au_mt` en `otp` y sin `au_err`. En `uid` llega el usuario al que se le envió el código.

- Respuesta de formulario creada
``` javascript
{
   "ip":"172.71.194.146",
   "ua":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36",
   "e_a":"created_log",
   "e_c":"form_response",
   "uid":2300345,
   "fr_id":88213,
   "fr_fid":1542,
   "idsite":4521,
   "realm_id":681,
   "account_id":381
}
```
**Respuesta de formulario actualizada** usa la misma estructura, con `e_a` en `updated_log`. Se registra cuando un usuario vuelve a responder un formulario que tiene deshabilitada la opción **Aceptar múltiples respuestas**: la nueva respuesta reemplaza a la anterior, así que `fr_id` trae el identificador de la nueva.

Los disparadores de usuario llegan en las dos formas: compactos cuando el usuario final actúa desde el sitio, por ejemplo al editar su perfil, y con el log completo cuando un administrador actúa desde el panel. Estos son los payloads de **Usuario actualizado** en cada forma:

- Usuario actualizado, payload compacto
``` javascript
{
   "ip":"172.71.194.146",
   "ua":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36",
   "e_a":"updated_log",
   "e_c":"user",
   "uid":2300345,
   "idsite":4521,
   "changes":{
      "first_name":["Ana","Ana María"],
      "updated_at":["2026-11-20T10:12:03.000-03:00","2026-11-30T09:41:27.000-03:00"]
   },
   "realm_id":681,
   "account_id":381
}
```
- Usuario actualizado, payload de log completo
``` javascript
{
   "id":35914501,
   "account_id":381,
   "automated":false,
   "site_id":null,
   "user_id":1177351,
   "value_1":null,
   "value_2":null,
   "value_3":null,
   "request_ip":"172.71.195.87",
   "request_user_agent":"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36",
   "loggeable_id":2300345,
   "loggeable_type":"User",
   "options":{
      "changes":{
         "last_name":["Pérez","Soto"],
         "updated_at":["2026-11-30T09:41:27.000-03:00","2026-11-30T09:52:10.000-03:00"]
      },
      "title":"Ana María Soto"
   },
   "created_at":"2026-11-30T09:52:10.000-03:00",
   "space_id":null,
   "log_type_id":415388,
   "realm_id":681,
   "trigger_uid":"user_updated_log",
   "trigger_name":"User updated log",
   "trigger_entity":"User",
   "trigger_entity_id":2300345,
   "trigger_entry_uuid":null,
   "trigger_content_uuid":null,
   "trigger_entry_space_uid":null
}
```
En el log completo, `user_id` es el administrador que hizo el cambio, `trigger_entity_id` es el usuario final y `changes` viene dentro del bloque `options`, junto con el nombre del usuario en `title`.

Los demás disparadores de usuario usan estas mismas estructuras, sin `changes`: en la forma compacta cambia `e_a`, que toma el valor `created_log`, `enabled_log`, `signup_log`, `password_reset_log` o `deleted_log`, y en la de log completo cambia `trigger_uid`. **Registro de usuario** solo llega compacto, porque lo genera el usuario final al registrarse en el sitio, y en ese mismo momento se registra también **Usuario creado**. Hay una excepción a la regla de las dos formas: cuando un administrador crea una respuesta de originación para un usuario que todavía no existe en el reino, ese usuario se crea en ese momento y **Usuario creado** llega con el payload compacto, aunque la acción la hizo el administrador. En ese payload, `uid` es el usuario recién creado, ningún campo identifica al administrador, `ip` y `ua` corresponden a la petición del administrador y no viene `idsite`. Además, trae `user_info`, con el nombre del usuario en `title` y `skip_email`, que indica si se omitió el correo de bienvenida.

### Habilitar o deshabilitar un webhook

Cada webhook tiene el switch **Habilitado** en su formulario. Un webhook deshabilitado deja de enviar notificaciones:

- Sus entregas en estado **Pendiente** o **Programada** pasan a **Cancelada**, con el motivo **El webhook fue deshabilitado**.
- Los eventos que ocurren mientras está deshabilitado no generan entregas, así que después no se pueden re-disparar.
- Sus entregas no se pueden re-disparar hasta que lo vuelvas a habilitar.

Al volver a habilitarlo, las entregas canceladas no se reenvían solas: si las necesitas, [re-dispáralas](#re-disparar-entregas).

En la columna **Estado** del listado de webhooks ves si cada uno está **Activo**, **Deshabilitado** o [**Degradado**](#webhooks-degradados).

### Probar un webhook

En las acciones del webhook, en el listado, haz click en **Enviar notificación de prueba**. La plataforma envía un único POST a la URL del webhook con datos ficticios del primer disparador configurado que siga disponible y con los mismos headers que una entrega real, y te muestra el resultado:

- Si tu endpoint responde con un código 2xx, ves **Notificación de prueba enviada**.
- Si responde con otro código, ves **El endpoint respondió con el estado HTTP** seguido del código, y si la comunicación falla, el motivo, por ejemplo **El endpoint no respondió a tiempo**.

La notificación de prueba no queda en el [registro de entregas](#registro-de-entregas), lleva un `webhook-id` distinto en cada prueba y se envía aunque el webhook esté deshabilitado.

La prueba siempre llega con la forma de log completo del [ejemplo de payload](#ejemplo-de-payload) y con valores ficticios, por ejemplo `id`, `account_id` y `user_id` en `0`, y `value_1`, `value_2` y `value_3` con esos mismos textos. Esto incluye los disparadores de eventos de usuario final, que en las entregas reales pueden llegar con el payload compacto, así que la prueba no sirve para validar cómo tu endpoint procesa esa forma.

Si ninguno de los disparadores del webhook sigue disponible, la prueba no se envía y ves **Ninguno de los gatilladores del webhook sigue disponible, así que no se envió la notificación de prueba**.

### Entrega de las notificaciones

Modyo envía cada notificación al menos una vez: si tu endpoint no la recibe, la reintenta, así que una misma notificación puede llegarte más de una vez. Cada entrega lleva un identificador estable para que tu endpoint la procese una sola vez.

#### Headers de cada entrega

Además de los headers que configuraste en el webhook, cada POST lleva estos headers:

| Header | Valor |
| --- | --- |
| `webhook-id` | Identificador único de la entrega. Es el mismo en todos sus reintentos y al re-dispararla, y es distinto para cada webhook suscrito a un mismo evento. |
| `webhook-timestamp` | Momento del intento, en segundos Unix. No es la fecha del evento. |
| `modyo-event-type` | El `trigger_uid` del disparador, por ejemplo `entry_published_log`. |
| `modyo-attempt` | Número del intento. No vuelve a 1 al re-disparar una entrega: sigue contando desde los intentos ya hechos. |
| `content-type` | Siempre `application/json`. |
| `user-agent` | `Modyo-Webhooks/1.0`, salvo que configures tu propio `User-Agent` en el webhook. |

```
webhook-id: 4f9c2b1e-7d3a-4b8e-9a61-2c5e8f0d1a7b
webhook-timestamp: 1760620800
modyo-event-type: entry_published_log
modyo-attempt: 1
content-type: application/json
user-agent: Modyo-Webhooks/1.0
```

Los prefijos `webhook-` y `modyo-` están reservados para estos headers, así que no puedes usarlos en los nombres de los headers que agregas al webhook. Si la URL del webhook incluye usuario y contraseña, por ejemplo `https://usuario:clave@mi-dominio.com/webhooks`, Modyo los envía en el header `Authorization` con autenticación básica.

Las notificaciones no van firmadas. Para que tu endpoint rechace las llamadas que no vienen de Modyo, agrega al webhook un header con un valor secreto y valídalo en cada llamada.

#### Respuesta de tu endpoint y reintentos

Tu endpoint tiene unos 5 segundos para responder. La entrega se da por exitosa con cualquier código 2xx, y el resultado de cada intento define qué pasa después:

- **Se reintenta**: si el endpoint responde con un código 5xx, `408` o `429`, si no responde a tiempo o si falla la conexión, la resolución del host o la conexión segura.
- **No se reintenta**: si el endpoint responde con un código 3xx, porque las redirecciones no se siguen, o con cualquier otro código 4xx. Tampoco si la URL o un header del webhook no son válidos. La entrega queda **Fallida**.

Por defecto, Modyo hace hasta 7 intentos: el primero apenas ocurre el evento y los reintentos después de esperas de unos 5 segundos, 5 minutos, 30 minutos, 2 horas, 5 horas y 10 horas, con una pequeña variación aleatoria. Si tu endpoint responde `408` o `429` con el header `Retry-After`, Modyo espera lo que indica, hasta un máximo de 10 horas. Si se agotan los intentos, la entrega queda **Agotada** y puedes [re-dispararla](#re-disparar-entregas).

Cada intento usa la URL y los headers vigentes del webhook, así que si los corriges, los reintentos pendientes ya salen con la configuración nueva. El cuerpo de la notificación se arma de nuevo en cada intento a partir del evento y mantiene la misma forma de los [ejemplos de payload](#ejemplo-de-payload).

#### Procesar cada entrega una sola vez

Para no procesar dos veces la misma notificación:

- Guarda el `webhook-id` de cada notificación que procesas con un índice único y descarta las que ya tienes.
- No uses `modyo-attempt` ni `webhook-timestamp` como parte de esa clave, porque cambian en cada intento.
- No compares el cuerpo completo: una misma entrega puede llegar con bytes distintos entre intentos si cambió la forma en que se serializa el evento.
- Guarda la notificación y su `webhook-id` de forma persistente, por ejemplo en tu base de datos o en una cola durable, responde con un código 2xx y procésala después. Así no excedes el tiempo de espera ni provocas reintentos innecesarios. Si no pudiste guardarla, responde con un código 5xx para que Modyo la reintente: una vez que respondes 2xx, la entrega queda **Entregada** y no se vuelve a enviar.

#### Orden de los eventos

Modyo no garantiza el orden de las notificaciones: un reintento puede llegar después de una notificación de un evento más reciente. Si el orden importa y el payload trae el log completo, usa su `created_at`. El payload compacto de los eventos de usuario final, con `e_c` y `e_a`, no trae la fecha del evento, así que tu endpoint tiene que tolerar que esos eventos lleguen en desorden. `webhook-timestamp` tampoco sirve para ordenar, porque indica el momento del intento y no el del evento.

### Registro de entregas

Cada vez que un evento dispara un webhook habilitado, se registra una entrega. En el listado de webhooks, haz click en **Ver entregas** en las acciones del webhook para abrir la página **Entregas**, con las columnas **Estado**, **Evento**, **Intentos**, **Último resultado**, **Creada** y **Próximo intento**. Puedes filtrar por **Estado** y por la fecha de creación; mientras no elijas un rango, se muestran las entregas de cualquier fecha.

Con **Detalle de la entrega** ves el `webhook-id`, con un botón para copiarlo, el evento, los intentos, el último estado HTTP, el último error, la duración del intento, el cuerpo de la respuesta de tu endpoint y el payload enviado.

Las entregas terminadas se conservan por defecto 30 días desde su último cambio, y el cuerpo de la respuesta de tu endpoint, 7 días.

Para ver las entregas necesitas permiso para ver los webhooks, y para re-dispararlas, el permiso agrupado **Administrar Webhooks**. Las entregas también están disponibles en la [API de administración](/es/platform/core/api.html), bajo `/api/admin/webhooks/{webhook_id}/deliveries` para los webhooks de la cuenta y `/api/admin/customers/{realm_uid}/webhooks/{webhook_id}/deliveries` para los de un reino.

Las entregas de los eventos que lista la pestaña **Actividad** de una respuesta de originación también se pueden ver y re-disparar desde ahí, con permisos propios que no dan acceso a los webhooks. Revisa [Entregas de webhooks de una respuesta](/es/platform/customers/origination.html#entregas-de-webhooks-de-una-respuesta).

#### Estados de una entrega

- **Pendiente**: La entrega espera su envío.
- **En curso**: Modyo está enviando la notificación.
- **Programada**: Un intento falló y la entrega espera su siguiente reintento. La columna **Próximo intento** indica cuándo. Si un intento se corta antes de terminar, la entrega también vuelve a este estado, con el motivo **El intento se interrumpió antes de terminar**.
- **Entregada**: Tu endpoint respondió con un código 2xx.
- **Fallida**: Tu endpoint respondió con un error que no se reintenta, o la URL o un header del webhook no son válidos.
- **Agotada**: Se hicieron todos los intentos sin éxito, o su siguiente intento quedó atrasado más de unas 18 horas, por defecto, sin llegar a hacerse. En ese caso, **Último resultado** muestra **La entrega expiró antes de poder enviarse** y esa entrega no cuenta para que el webhook quede [**Degradado**](#webhooks-degradados).
- **Irrecuperable**: El evento o su payload ya no existen, así que la entrega no se puede re-disparar.
- **Cancelada**: El webhook se deshabilitó o se eliminó antes de completar la entrega.

#### Re-disparar entregas

Re-disparar una entrega la envía de nuevo a la URL actual del webhook, con el mismo `webhook-id`, y le da otra vez el calendario completo de reintentos. El webhook tiene que estar habilitado.

- **Una entrega**: Haz click en **Re-disparar** en una entrega **Entregada**, **Fallida**, **Agotada** o **Cancelada** y confirma.
- **Varias entregas**: Selecciónalas, o selecciona todas las que coinciden con los filtros, y usa **Re-disparo masivo**. Solo se re-disparan las entregas **Fallida**, **Agotada** o **Cancelada**, por defecto hasta 1000 por vez y a un ritmo de 60 por minuto.

Cada re-disparo queda registrado en la actividad como **Webhook re-disparado**, y el detalle de la entrega muestra cuándo y quién la re-disparó.

### Webhooks degradados

Si un webhook acumula 5 entregas **Agotada** sin ninguna entrega exitosa entre medio, queda **Degradado**. El listado de webhooks lo muestra con esa etiqueta y la fecha desde la que está degradado, y la página **Entregas** muestra un aviso.

Un webhook degradado sigue enviando el primer intento de cada evento, pero reintenta una sola vez, unas 10 horas después. Vuelve a la normalidad apenas una entrega llega con éxito o cuando haces un re-disparo masivo. Modyo nunca deshabilita un webhook por sus fallos: corrige el endpoint y re-dispara las entregas fallidas.
