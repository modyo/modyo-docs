---
search: true
---

# Aprovisionamiento de grupos y usuarios de SCIM con Microsoft Entra ID

El sistema de gestión de identidades multidominio (SCIM) establece una comunicación estandarizada entre Modyo y Microsoft Azure para sincronizar automáticamente datos de usuarios y grupos. Esto te permite:
- Crear usuarios en Microsoft Azure y aprovisionarlos automáticamente en Modyo.
- Actualizar datos de usuario en Microsoft Azure y reflejar los cambios en Modyo.
- Eliminar usuarios en Microsoft Azure y desaprovisionarlos en Modyo.

Esta integración de grupos y usuarios entre Modyo y Microsoft Entra ID con la API SCIM de Modyo, simplifica la gestión de usuarios en diferentes sistemas y reduce errores, favoreciendo una administración eficiente.

:::warning Atención
La sincronización es unidireccional, lo que significa que los datos modificados en Modyo no afectarán los datos del usuario en Azure. Además, cualquier cambio realizado en Azure puede sobrescribir las modificaciones realizadas en Modyo.
:::


### Paso 1 Crea tu aplicación en Microsoft Entra ID
1. Accede al [centro de administración de Microsoft Entra](https://entra.microsoft.com)
1. Ve a **Entra ID** > **Aplicaciones empresariales**
1. Selecciona **+ Nueva aplicación** > **+ Crear su propia aplicación**
1. Nombra tu aplicación, elige la opción **Integrar cualquier otra aplicación que no encuentre en la galería** y da click en **Agregar**

### Paso 2 Aprovisionamiento
1. Abre la aplicación que creaste en el paso anterior
2. En el panel izquierdo selecciona **Aprovisionamiento**
3. Selecciona **+ Nueva configuración**
4. En las credenciales de administrador, agrega lo siguiente:
	- **Dirección URL del inquilino**: El URL de tu servidor de web compatible con SCIM, por ejemplo: https://tudominio.modyo.cloud/api/admin/scim
	- **Secret Token**: El token de acceso del dueño de la cuenta o de un usuario administrativo de Modyo con el rol **Full admin**, asignado directamente o a través de un grupo. Con otro rol, Modyo rechaza las solicitudes sobre usuarios con un error `401`. Puedes encontrar información detallada de tokens en la sección de [API de administración](https://docs.modyo.com/es/platform/core/api#bearer-token)
5. Da click en **Prueba de conexión** para verificar la conexión
6. Si la conexión es correcta, da click en **Crear** para crear el trabajo de aprovisionamiento
7. En **Información general** > **Propiedades** puedes habilitar los correos electrónicos de notificación y la prevención de eliminaciones accidentales. Para más información acerca de estas configuraciones, revisa la documentación de [Microsoft Entra ID](https://learn.microsoft.com/es-es/entra/identity/app-provisioning/user-provisioning)
8. En el panel izquierdo selecciona **Asignación de atributos**, que agrupa las asignaciones en dos conjuntos: **Usuarios** y **Grupos**
9. Selecciona un conjunto para proceder al paso de asignación de atributos

### Paso 3 Asignación de atributos
#### Grupos
1. En **Asignación de atributos**, selecciona el conjunto **Grupos** para configurar sus atributos.
2. Selecciona las acciones del objeto de destino: Crear, actualizar y/ eliminar. Confirma que el mapeo sea:

| Atributo de origen | Atributo de destino |
| ------------------------------- | ------------------ |
| displayName | displayName |
| objectId | externalId |
| members| members |
3. Da click en **Guardar**

#### Usuarios
1. En **Asignación de atributos**, selecciona el conjunto **Usuarios** para configurar sus atributos.
2. Selecciona únicamente las acciones: Crear y actualizar. Asegúrate que el mapeo sea:

| Atributo de origen | Atributo de destino |
| ------------------------------- | ------------------ |
| userPrincipalName | userName |
| Switch([IsSoftDeleted],, "False", "True", "True", "False") | active |
| mail| emails[type eq "work".value] |
| givenName| name.givenName|
| surname  |name.familyName|
| Join(" ",[givenName],[surname]| name.formatted|
3. Da click en **Guardar**
4. Una vez hecho lo anterior, en la sección de Aprovisionamiento, en las opciones de configuración tendrás ya la opción de **Ámbito**, selecciona **Sincronizar todos los usuarios del grupo**
5. Da click en **Guardar**

Puedes confirmar que la configuración de tu mapeo es correcta siguiendo estos pasos:
1. En Azure ve a aprovisionamiento
2. Selecciona **Aprovisionamiento a petición**
3. Confirma que el proceso corre sin mostrar errores

:::tip Tip
En el caso de grupos, no existe aprovisionamiento a petición por lo que, para probar la configuración de grupos, debes crear un usuario, agregarlo a un grupo y seleccionar **comenzar aprovisionamiento**.

Esta tarea se ejecuta cada 40 minutos, por lo que debes esperar este tiempo para ver los cambios reflejados en la plataforma.
:::

Una vez configurado correctamente, puedes agregar usuarios en Microsoft Entra ID. A la vez, tus grupos existentes también serán aprovisionados.

:::warning Atención
Nombre del usuario y correo electrónico son campos requeridos para generar usuarios. Sin ellos, fallará el aprovisionamiento del usuario.
:::


### Contrato del servidor SCIM

Además de Entra ID, puedes conectar cualquier cliente SCIM 2.0 contra el servidor de Modyo. La URL base es `https://[account_host]/api/admin/scim` y las llamadas se autentican con un token, igual que en el resto de la [API de administración](/es/platform/core/api.html#bearer-token). El token debe pertenecer al dueño de la cuenta o a un usuario con el rol **Full admin**, asignado directamente o a través de un grupo; con otro rol, los endpoints de `/Users` y `/Schemas`, y el `DELETE` de grupos, responden `401`. Los usuarios que administra este servidor son los de **Equipo**, no los de Customers.

| Recurso | Métodos | Descripción |
|:--|:--|:--|
| `/Users` | `GET`, `POST` | Lista y crea usuarios. El listado admite paginación con `startIndex` y `count`, y el filtro `userName eq "valor"`; no se admite filtrar por `externalId`. Cualquier otro operador, o un atributo distinto de `userName` y `externalId`, responde `400`. |
| `/Users/:id` | `GET`, `PATCH`, `PUT` | Consulta y actualiza un usuario. El `PATCH` acepta operaciones sobre `userName`, `name`, `emails` y `active`. `PUT` es un alias de `PATCH` y espera el mismo cuerpo. |
| `/Groups` | `GET`, `POST` | Lista y crea grupos. |
| `/Groups/:id` | `GET`, `PATCH`, `PUT`, `DELETE` | Consulta, actualiza y elimina un grupo. `PUT` es un alias de `PATCH` y espera el mismo cuerpo. |
| `/Schemas` | `GET` | Devuelve la definición de los esquemas `urn:ietf:params:scim:schemas:core:2.0:User` y `urn:ietf:params:scim:schemas:core:2.0:Group` con todos sus atributos. Úsalo si tu cliente descubre el esquema antes de aprovisionar. Como el resto de los endpoints SCIM, aparece en el [portal Swagger](/es/platform/core/api.html#llama-usando-el-portal-swagger) de la API de administración. |

Las respuestas de los recursos y sus errores SCIM (`400`, `404`, `409`, `422` y `500`) usan el content type `application/scim+json` y no el `application/json` que declara el resto de la API de administración. Asegúrate de que tu cliente lo acepte. Los errores `401`, por un token ausente o inválido o por falta de permisos, no traen un cuerpo SCIM.

:::warning Atención
La baja de usuarios no se hace con `DELETE`. La ruta `DELETE /api/admin/scim/Users/:id` existe, pero no tiene implementación: la solicitud termina en un error genérico, sin respuesta SCIM, y el usuario no cambia. Para desaprovisionar, envía un `PATCH` a `/Users/:id` con la propiedad `active` en `false`. En grupos, `DELETE` sí está implementado.
:::

### Referencias
- Para construir un API de SCIM compatible con Entra ID, sigue esta guía de Microsoft: [Desarrollo de un punto de conexión SCIM para el aprovisionamiento de usuarios en aplicaciones desde Microsoft Entra ID](https://learn.microsoft.com/es-es/entra/identity/app-provisioning/use-scim-to-provision-users-and-groups)
- Para más información de las APIs que Modyo ofrece, ve [API de administración](https://docs.modyo.com/es/platform/core/api).