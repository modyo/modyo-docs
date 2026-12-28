---
search: true
---

# Conceptos Claves de Modyo

Esta sección ofrece una breve explicación de los conceptos clave relacionados con la Plataforma Modyo.


### Arquitectura multi-sitio

Modyo implementa una arquitectura Multi-Sitio fácil de administrar. Desde una sola cuenta, se pueden crear múltiples sitios públicos o privados.

### Interacción contextual de clientes

Modyo ofrece diversos mecanismos de autenticación (ej. OpenID Connect, OAuth2, Google) para autenticar fácilmente a tus clientes. Los clientes pueden interactuar en diferentes sitios y contextos, manteniendo un perfil central para una administración eficiente.

### CMS y headless CMS

Modyo Content permite crear y publicar contenido, con la flexibilidad de añadir campos para estructuras personalizadas.

Modyo Channels trabaja con plantillas HTML y componentes reutilizables de frontend llamados widgets.

Todo el contenido estructurado publicado genera un archivo JSON que puede alimentar otro sitio o aplicación a través de la API.


### Plataforma de integración

Modyo está diseñado para facilitar la creación de soluciones digitales integradas con los sistemas centrales de las empresas. Con esto en mente, nos enfocamos en facilitar el desarrollo de widgets y la conexión con APIs.

El generador de widgets ayuda a los desarrolladores de back y frontend a trabajar juntos para crear experiencias digitales conectadas a APIs, y el modelo de gobernabilidad les permite previsualizar y publicar trabajos rápidamente.

### Widgets

La mayoría de las empresas en el mercado trabajan con un antiguo modelo de _portlets_ donde el desarrollo es del lado del servidor y el proceso es más lento y complejo.

Modyo se basa en widgets y rastrea cada cambio en un sistema de control de versiones, lo que agiliza el trabajo digital, facilita la auditoría y acelera la disponibilidad para tus clientes.

### Generador de widgets

El generador de widgets de Modyo es una herramienta robusta que simplifica el desarrollo frontend, la publicación y la auditoría. Con esta herramienta, se pueden crear experiencias digitales personalizadas y de alta calidad, de manera rápida y sencilla.

Con el generador de widgets, se puede crear cualquier tipo de widget, incluyendo componentes en HTML, CSS y JavaScript conectados con APIs. Si desarrollas tus widgets con la [CLI de Modyo](/es/platform/channels/cli), puedes desplegar el mismo código en otros sitios.

### Widgets prefabricados para servicios financieros

Modyo Banking proporciona widgets financieros prefabricados para acelerar el desarrollo de experiencias bancarias de _retail_ y _wealth management_. Estos widgets están diseñados para cumplir con los requisitos específicos de las instituciones financieras y requieren una licencia dedicada.

### Liquid markup

Modyo utiliza Liquid Markup para enriquecer el lenguaje de desarrollo front y backend, para agregar más funcionalidad a las experiencias digitales.

### APIs

Modyo proporciona una API abierta que te permite integrar Modyo con otros sistemas y herramientas.

### Progressive web apps o aplicaciones web progresivas
Las Aplicaciones Web Progresivas (PWA) son el futuro de la Web, mejoran la interacción del usuario con un sitio y le dan más protagonismo al navegador web como plataforma de ejecución.

Con Modyo puedes controlar las definiciones de _manifest.json_ y de los _Service Workers_ en cada sitio, fundamentales para implementar PWAs.

### Seguridad, gobernabilidad y agilidad

En Modyo todo el código publicado genera versiones, permitiendo revisar fácilmente los cambios. La agilidad se logra con la activación del Team Review, manteniendo un equilibrio entre gobernabilidad y agilidad.

## Glosario
A continuación, algunos términos clave en Modyo y sus definiciones:

#### Generales

- [**CORS**:](/es/platform/core/security#control-de-acceso-http-cross-origin-resource-sharing-cors) Cross Origin Resource Sharing - Permite compartir recursos en distintos dominios.
- **Cuenta**: Punto de acceso a todas las funcionalidades de Modyo.
- [**Equipo**:](/es/platform/core/roles#equipo) Todos los usuarios con acceso al admin de Modyo. Se les puede asignar roles y permisos.
- [**Integraciones**:](/es/platform/core/integrations) Conexiones con servicios externos, como proveedores de identidad, CRM, pagos, mensajería, firma digital, verificación de identidad o seguridad, que configuras en la cuenta o en un reino.
- [**Política de contraseña**:](/es/platform/core/security.html#politica-de-contrasenas) Permite definir reglas para la creación o modificación de contraseñas.
- [**Revisión en equipo**:](/es/platform/core/#revision-en-equipo) Flujo de revisión de los elementos versionados. Se puede solicitar la aprobación de múltiples miembros del equipo.
- [**Sitio**:](/es/platform/channels/sites.html) Herramienta para crear canales digitales dentro de Modyo. La operación de sitios abarca el desarrollo, diseño y flujo de navegación.
- [**Versión editable**:](/es/platform/core/#tipos-de-version) La versión que puedes modificar y previsualizar de los elementos versionados.
- [**Variables globales**:](/es/platform/channels/global-variables.html) Elementos que puedes definir de forma global y reutilizar en distintos sitios.
- [**Versión programada**:](/es/platform/core/#tipos-de-version) Versión que será publicada en una fecha y hora determinada.
- [**Versión publicada**:](/es/platform/core/#tipos-de-version) Versión visible o productiva de los elementos versionados. Esta versión no se puede modificar.
- [**Versión de respaldo**:](/es/platform/core/#tipos-de-version) Versiones publicadas previamente.
- [**Webhook**:](/es/platform/core/webhooks) Envía información automáticamente a un sistema externo cuando ocurre un evento determinado.


#### Modyo Content

- [**Assets**:](/es/platform/content/asset-manager#acerca-de-la-interfaz) Archivos cargados en la plataforma para ser usados en contenido y sitios.
- [**Campo**:](/es/platform/content/types#campos) Unidad básica para formar tipos de contenido.
- [**Categorías**:](/es/platform/content/entries#categorias) Estructura jerárquica para organizar el contenido de tus espacios.
- [**Entrada**:](/es/platform/content/entries) Conjunto de valores asociados a campos definidos en el tipo de contenido.
- [**Espacio**:](/es/platform/content/spaces) Repositorio de recursos donde los miembros del equipo definen tipos de contenido, crean y publicar entradas.
- **Tags**: Etiquetas para ordenar y filtrar entradas.
- [**Tipo de contenido**:](/es/platform/content/types)  Estructura con campos que te permite definir distintos contenidos.


#### Modyo Channels

- [**Dominios**:](/es/platform/channels/sites#dominios) La URL de tu sitio. Puedes cambiarla o usar dominios personalizados.
- [**Meta tags**:](/es/platform/channels/pages#meta-tags) Personaliza tus meta etiquetas para mejorar la indexación en motores de búsqueda.
- [**Navegación**:](/es/platform/channels/navigation) Te permite modificar el menú principal de tu sitio a través de una interfaz sencilla.
- [**Página**:](/es/platform/channels/pages) Te permiten crear una estructura para tu sitio. Puedes añadir contenido no estructurado y personalizar las rutas donde se muestra el contenido.
- [**PWA**:](/es/platform/channels/sites#pwa) Configura el _service worker_ y el manifiesto de tu sitio para que tus usuarios puedan instalarlo y recibir notificaciones push.
- [**SEO**:](/es/platform/channels/sites#seo) Configura como se ve tu sitio ante robots de indexación.
- [**Templates**:](/es/platform/channels/templates) Son la base de tu sitio y definen la estructura básica de las páginas.
- [**Widget**:](/es/platform/channels/widgets) Paquete de funcionalidad reutilizable con HTML, JavaScript y CSS que puedes usar en distintas páginas.

#### Modyo Customers

- [**Campañas**:](/es/platform/customers/messaging#campanas) Definen el canal de comunicación con el usuario. Te permiten llegar a tus usuarios a través de correos y notificaciones.
- [**Campo personalizado**:](/es/platform/customers/settings#custom-fields) Te permite añadir atributos personalizados al perfil de los usuarios.
- [**Filtros**:](/es/platform/customers/segments#filtros) Unidad que te permite construir segmentos.
- [**Formulario**:](/es/platform/customers/forms) Para capturar datos de tus usuarios en tus sitios.
- [**Mensajería**:](/es/platform/customers/messaging) Controla los canales de comunicación directa con tus usuarios.
- [**Segmento**:](/es/platform/customers/segments) Te permite añadir y agrupar usuarios mediante grupos de filtros con distintas condiciones.
- [**Usuario**:](/es/platform/customers/users) Quien accede y se registra en los sitios de Modyo.