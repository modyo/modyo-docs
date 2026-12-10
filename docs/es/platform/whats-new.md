---
search: true
---

# Novedades en Modyo

Modyo 10.2 es la versión vigente de Modyo Cloud y Modyo Enterprise Cloud. En esta página encontrarás las funcionalidades más destacadas de cada versión de Modyo 10, empezando por la más reciente.

Para conocer el detalle completo de cada release, incluidas las correcciones y los cambios que requieren revisión antes de actualizar (_breaking changes_), revisa las [Notas de Versión](/es/platform/release-notes.html).

## Modyo 10.2

### Originación multiusuario

Quien inicia una originación puede invitar a otros usuarios a participar en ella según roles definidos previamente. Cada rol se asigna a una o más tareas del flujo y puede estar compuesto por uno o más usuarios, y el usuario principal puede asumir un rol o delegarlo completamente en los invitados. La respuesta se completa cuando todos los participantes terminan lo que les corresponde. Para conocer más, revisa [Invitación](/es/platform/customers/origination.html#invitacion) y [Roles](/es/platform/customers/origination.html#roles).

### Tareas de agentes

Las tareas de una originación pueden quedar a cargo exclusivamente de un agente, mientras el usuario final ve un mensaje de espera configurable. La tarea se asigna a un usuario, a un grupo o a un usuario dentro de un grupo, y también puede asignarse desde la lógica condicional cuando se cumple una regla. Las tareas de validación y de revisión pendiente asignadas a un administrador o a sus grupos llegan a [Mis tareas](/es/platform/core/my-tasks.html), su bandeja de trabajo personal, que muestra un contador de pendientes en el menú lateral. Para conocer más, revisa [Tareas respondidas por agentes](/es/platform/customers/origination.html#tareas-respondidas-por-agentes) y [Asignar tareas con lógica condicional](/es/platform/customers/origination.html#asignar-tareas-con-logica-condicional).

### Ciclo de vida de las respuestas

Las respuestas de una originación pueden cancelarse de forma manual, con un comentario, o automáticamente al vencer. El plazo de vencimiento combina meses, días y horas, y puede contarse desde el inicio de la respuesta, desde que se completa una tarea específica o desde el valor de un campo de tipo fecha. Además, el buscador de respuestas permite buscar sobre los datos que entregaron los usuarios. Para conocer más, revisa [Ciclo de vida de una respuesta](/es/platform/customers/origination.html#ciclo-de-vida-de-una-respuesta), [Vencimiento de las respuestas](/es/platform/customers/origination.html#vencimiento-de-las-respuestas) y [Buscar respuestas](/es/platform/customers/origination.html#buscar-respuestas).

### Nuevas tareas y campos en formularios y originaciones

La tarea de [Confirmación](/es/platform/customers/origination.html#confirmacion) muestra al usuario un resumen de lo que entregó en tareas anteriores para revisarlo y corregirlo antes de continuar. Las tareas Input incorporan [campos especializados de subida de archivos](/es/platform/customers/origination.html#campos-especializados-de-subida-de-archivos) para documentos de identidad, selfies y documentos con extracción de texto mediante OCR. Tanto las tareas Input como los formularios suman máscaras de formato en los campos de texto y número, bloques de [texto enriquecido](/es/platform/customers/forms.html#texto-enriquecido) y un buscador en las listas desplegables. Los formularios también incorporan el [campo oculto](/es/platform/customers/forms.html#campo-oculto) y exponen [identificadores predecibles](/es/platform/customers/forms.html#identificar-preguntas-y-campos) para personalizarlos con CSS y JavaScript.

### Verificación de identidad

Las tareas de [Verificación de Identidad](/es/platform/customers/origination.html#verificacion-de-identidad) suman nuevos proveedores: Amazon Rekognition, con detección de rostro y prueba de vida, e [Incode](/es/platform/customers/origination.html#verificacion-con-incode), con validación del documento, selfie con prueba de vida, comparación de rostro y validación contra bases de gobierno.

### OTP multicanal

El [Soft login](/es/platform/customers/settings.html#soft-login) puede enviar el mismo código de un solo uso por correo, WhatsApp y SMS a la vez, usando las integraciones de reino [Auronix](/es/platform/customers/settings.html#auronix) y [Custom SMS](/es/platform/customers/settings.html#custom-sms). También puedes configurar la duración del código y el tiempo de espera para reenviarlo.

### Stages, dominio propio y security headers en los reinos

Los reinos cuentan con [stages](/es/platform/customers/realms.html#stages), con la misma experiencia de los stages de Channels: puedes crear hasta cuatro stages por reino, contando el principal, y sincronizar su configuración, formularios, originaciones publicadas, segmentos y data sets. Además, el perfil público del reino puede responder en un [dominio propio](/es/platform/customers/settings.html#dominios), y cada reino puede definir sus propios [security headers](/es/platform/customers/realms.html#security-headers) para las páginas de inicio de sesión, registro y perfil.

### Segmentos en Customers

Los segmentos pueden construirse a partir del estado de las respuestas de una originación y del avance de sus tareas con los [filtros de originación](/es/platform/customers/segments.html#filtros-de-originacion). También puedes acotar el rol de un grupo en un reino a los usuarios de uno o más segmentos, como se explica en [Restringir el alcance con segmentos](/es/platform/customers/settings.html#restringir-el-alcance-con-segmentos).

### Entrega confiable de webhooks

Cada notificación de un webhook se envía al menos una vez, con reintentos automáticos ante errores y un [registro de entregas](/es/platform/core/webhooks.html#registro-de-entregas) donde puedes consultar su estado y volver a dispararlas. Los webhooks con fallos sostenidos pasan a estado degradado en lugar de deshabilitarse. Para conocer más, revisa [Entrega de las notificaciones](/es/platform/core/webhooks.html#entrega-de-las-notificaciones).

### Branding y marcadores en la interfaz administrativa

Puedes reemplazar el [logo de la cuenta](/es/platform/core/configuration.html#visualizacion) y ajustar los [colores del tema](/es/platform/core/configuration.html#colores-del-tema) de la interfaz administrativa para que el panel se sienta propio de tu organización. Además, los [marcadores](/es/platform/core/#marcadores) te permiten crear accesos directos a las secciones de la plataforma que más utilizas.

### Redirecciones y llms.txt en los sitios

Las [redirecciones personalizadas](/es/platform/channels/sites.html#redirecciones-personalizadas) se pueden activar y desactivar, también de forma masiva, y se resuelven antes que cualquier otra ruta del sitio. En la sección de [SEO](/es/platform/channels/sites.html#seo) puedes publicar el archivo `llms.txt`, que ayuda a los modelos de lenguaje a entender el contenido de tu sitio.

### API de Channels y vista previa de la API de contenido

La API de Channels entrega en formato JSON un menú publicado de un sitio, para construir la navegación desde aplicaciones que no usan las plantillas del sitio. Para conocer más, revisa [Consumir un menú por API](/es/platform/channels/navigation.html#consumir-un-menu-por-api). Por su parte, la API de contenido entrega las versiones editables de las entradas cuando abres una página en [modo vista previa](/es/platform/core/#modos-de-vista-previa) con el selector **SDK de contenido** en **Editable**: la plataforma agrega a la página un token de vista previa firmado, que acompaña a sus llamadas a la API, incluso en sitios con dominio propio. Para conocer más, revisa [Vista previa](/es/platform/content/public-api-reference.html#vista-previa).

## Modyo 10.1

### Módulo de originación

El nuevo módulo de [Originación](/es/platform/customers/origination.html) de Modyo Customers, que se activa mediante el plan, permite construir flujos de captación y onboarding con flujos condicionales, versionamiento, formularios, snippets de código, validaciones, vista de agentes, invitaciones, una API de originación y drops de Liquid para usarlos desde las vistas de los sitios. Los administradores también pueden [impersonar a un usuario](/es/platform/customers/users.html#impersonado) para responder una originación en su nombre, con registro de cada acción.

### Roles a medida

Además de los roles predeterminados, puedes crear [roles a medida](/es/platform/core/roles.html#roles-a-medida) con los permisos exactos que necesita cada equipo.

### Integraciones y data sets de reino

Los proveedores de identidad y las integraciones de cada reino se unificaron en una sola sección de [Integraciones](/es/platform/customers/settings.html#integraciones). Los reinos también incorporan [data sets](/es/platform/customers/settings.html#data-sets), listas de alternativas que puedes reutilizar en formularios y originaciones.

### Webhooks de eventos de usuarios

Los [webhooks de reino](/es/platform/core/webhooks.html#crear-un-webhook-de-reino) notifican a tus sistemas los eventos de los usuarios finales del reino, como registros, inicios de sesión y respuestas de formularios y originaciones.

## Modyo 10.0

Modyo 10 representa una evolución significativa en rendimiento, modularidad, disponibilidad y funcionalidades para mejorar el control y la gestión de la experiencia digital de los clientes. Esta versión incluye las siguientes mejoras y funcionalidades destacadas:

### Nueva interfaz simplificada

Interfaz de usuario simplificada y más limpia, con la posibilidad de personalizar el logo de Modyo según el cliente.

### Aplicación de contenidos

Permite su uso en modalidad _headless_ mediante sus [API y SDKs](/es/platform/content/public-api-reference.html), o desacoplada dentro de plantillas desarrolladas en [Liquid](/es/platform/channels/liquid-markup.html).

### Gestor de archivos

Permite la gestión de activos digitales, incluyendo funcionalidades como la gestión de _tags_, el redimensionamiento de imágenes y la gestión de meta descripciones. El nuevo gestor de archivos es accesible desde la aplicación Modyo Content y está integrado en los editores de texto y código de la plataforma.

### Reinos de usuarios

Se pueden definir múltiples reinos de usuarios finales y asignarlos de forma exclusiva a diferentes sitios y espacios de contenido. Esta nueva funcionalidad permite gestionar bases de datos de usuarios finales de forma más limpia y separada, otorgando acceso diferenciado a recursos gestionados en la plataforma y reduciendo la necesidad de manejar organizaciones separadas para diferentes tipos de usuarios.

### Revisión en equipo

Evolución de la antigua funcionalidad de _workflows_, que mejora la experiencia de colaboración con herramientas de revisión y aprobación grupal de cambios. La revisión de equipos puede configurarse de diferentes formas entre distintos sitios y espacios de contenido.

### Nuevos y simplificados roles y permisos

La gestión de roles y permisos para sitios y espacios de contenido ha sido simplificada, agilizando tus desarrollos. Además, se incorpora una funcionalidad de grupos de usuarios, lo que permite asignar roles de forma muy simple dentro de los sitios y espacios de contenido.

### Separación de usuarios y administradores

Modyo 10 mejora la gestión de usuarios separando completamente a los usuarios de frontend (visitantes del sitio, personas que interactúan con tus canales) de los administradores (usuarios con roles asignados, gestores de contenido, desarrolladores de canales, ingenieros, etc.). Los paneles de acceso de usuarios y administradores están separados, lo que permite la integración de un servicio de gestión de identidades independiente y un aspecto personalizado.

### Soporte para PWA

Modyo tiene soporte nativo para Aplicaciones Web Progresivas, que permiten mejorar la experiencia de tus usuarios al proveer canales digitales que precachean recursos clave. Esto posibilita cargar instantáneamente experiencias confiables, sin importar conexiones de red intermitentes o malas, y pueden ser instaladas por el usuario sin necesidad de una tienda de aplicaciones. Para conocer más, revisa [PWA](/es/platform/channels/sites.html#pwa).

### Nuevo editor de texto enriquecido

Modyo usa el editor de texto enriquecido Froala. Este editor permite desarrollar contenido rápidamente y pegar texto de documentos manteniendo el formato.

### Páginas de contenido

Las páginas de contenido reemplazan a las antiguas vistas de contenido de las [Plantillas](/es/platform/channels/templates.html), de modo que puedes crear páginas de widgets o de contenido desde la sección de Páginas. Para conocer más, revisa [Página de Contenido](/es/platform/channels/pages.html#pagina-de-contenido).
