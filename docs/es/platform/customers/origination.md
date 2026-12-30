---
search: true
---

# Origination

**Origination** es una herramienta diseñada para optimizar y automatizar procesos complejos en diversos sectores, como la gestión de solicitudes, aprobaciones o registros que requieren la interacción de múltiples partes. Esta característica permite a los usuarios crear y gestionar flujos de trabajo colaborativos en los que diferentes actores pueden participar activamente. A través de **Origination**, es posible solicitar y recopilar documentación e información entre partes, facilitando la validación y el avance del proceso en función de los requisitos cumplidos.

Una de las principales ventajas de Origination es su capacidad para gestionar flujos de trabajo en múltiples pasos, permitiendo que cada paso sea verificado antes de avanzar, lo que garantiza la precisión y el cumplimiento de cada etapa. Además, Origination ofrece un entorno seguro y eficiente, evitando el intercambio de información confidencial por medios inseguros, lo que reduce el riesgo de errores y asegura la protección de los datos.

Esta funcionalidad no está incluida por defecto en todos los planes de Modyo. Para activarla, es necesario contactar al equipo de Modyo para solicitar su implementación.

Origination está diseñado para cualquier organización que busque agilizar procesos complejos, mejorar la colaboración entre los involucrados y asegurar que el flujo de trabajo se gestione de manera estructurada y segura.

## Crear una Nueva Originación

Para crear una nueva originación, sigue estos pasos:

- En el menú lateral, navega a **Customers** > **Reinos** y selecciona el Reino en el que deseas trabajar.
- Dirígete a la opción **Origination**.
- Haz clic en el botón **+ Nueva originación**.
- Asigna un nombre a la originación.
- Revisa el **Identificador**: se completa a partir del nombre y puedes ajustarlo, pero si después cambias el nombre se vuelve a generar. Debe ser único en el reino, admite hasta 100 caracteres y forma parte de la URL de la originación.
- Haz clic en **Crear** para finalizar y comenzar a configurar los pasos del nuevo flujo de originación.


## Flujos de Originación

Los flujos de originación están compuestos por **Pasos** y **Tareas**, que estructuran y definen las acciones necesarias para completar el proceso.

### Pasos

Los pasos agrupan tareas que se presentan en una misma pantalla. Para avanzar al siguiente paso, el usuario debe completar todas las tareas asignadas.

#### Agregar pasos

Para agregar un paso, presiona el botón **Añadir** y designa los valores

- **Nombre**: El nombre que se mostrará en la interfaz del usuario para identificar el Paso.
- **Identificador**: Un valor único que se incluirá en la URL del flujo de originación.

:::warning Atención
 Cada paso debe incluir al menos una tarea válida para ser guardado.
:::

### Tareas

Las tareas son las acciones individuales dentro de cada paso. Estas tareas recopilan información, realizan validaciones o solicitan acciones específicas del usuario. Las tareas se completan de manera secuencial, y al validarse, permiten avanzar al siguiente paso del flujo.

#### Agregar tareas

Para agregar una nueva Tarea, presiona el botón **+ Agregar tarea** y eso creará un nuevo contenedor de tareas. Al crear una tarea, debes incluir sus valores

- **Nombre**: El nombre de la tarea que será visible para el usuario.
- **Identificador**: Un identificador único que se incluirá en la URL de la originación.
- **Descripción**: Un breve texto explicativo sobre la tarea, que será visible para el usuario.
- **Tipo**: Selecciona el tipo de tarea en función de los objetivos del flujo.

#### Tipos de tareas

Los tipos de tareas disponibles son:

- **Input**: Solicitan información o entrada de datos del usuario.
- **Validación**: Requieren que un administrador valide la tarea antes de avanzar al siguiente paso.
- **Firma**: Solicitan al usuario una firma digital.
- **Revisión pendiente**: Pausa el proceso hasta que un administrador autorice el avance al siguiente paso.
- **Snippet de código**: Permiten agregar código a la medida.
- **Proceso de originación**: Llaman a otro flujo de originación dentro de este.
- **Invitación**: Permiten invitar a otros usuarios a llenar datos necesarios en el flujo.
- **Verificación de Identidad**: Solicitan al usuario verificar su identidad con captura de documento y biometría a través de un proveedor.
- **Confirmación**: Solicitan al usuario confirmar las respuestas entregadas en tareas Input anteriores.

##### Propiedades de la tarea

En este apartado se pueden editar los valores de la tarea seleccionada, puedes encontrar estos valores

- **Nombre**: El nombre de la tarea que será visible para el usuario.
- **Identificador**: Un identificador único que se incluirá en la URL de la originación.
- **Descripción**: Un texto explicativo sobre la tarea. Admite HTML de formato y Liquid, con la respuesta (`submission`) y la tarea (`task`). El usuario la ve en la página de originación cuando la página tiene activadas las opciones **Mostrar detalles de la tarea** y **Mostrar descripción de la tarea**. También aparece en el detalle de la tarea dentro de la respuesta, en el admin, donde además tienes disponibles el sitio principal de la originación (`site`), el usuario del flujo (`user`) y el administrador que la está viendo (`agent`).
- **Mostrar esta tarea al usuario principal**: Aparece solo cuando la tarea está seleccionada como tarea objetivo de una [tarea de invitación](/es/platform/customers/origination.html#invitacion). Viene activada y define si el usuario principal de la respuesta también ve y puede responder esa tarea, o si queda reservada para el invitado en quien la delegó.

:::warning Edición de identificadores
Al editar un paso, una tarea o un campo ya guardados, el campo **Identificador** aparece bloqueado con un candado. Para modificarlo debes presionar el candado y confirmar la advertencia **Desbloquear campo identificador**: cambiar un identificador rompe las referencias desde sistemas externos o mediante el SDK de Liquid y, en el caso de los campos, las respuestas dejan de poder buscarse por ese campo. El identificador solo se genera automáticamente a partir del nombre durante la creación; al editar, cambiar el nombre no lo modifica.
:::

### Input

En las tareas Input puedes incorporar una amplia variedad de campos en tus formularios para personalizar la recolección de datos de tus usuarios.

#### Añadir campos

Para incluir un nuevo campo debes seleccionar una tarea y seleccionar la pestaña **Añadir**

Origination soporta todos los tipos de entrada disponibles en formularios. Puedes ver el listado completo de tipos en la [documentación de formularios](https://docs.modyo.com/es/platform/customers/forms#anadir)

Además, las tareas Input ofrecen tres tipos de campo que **solo existen en Origination** y no están disponibles en los formularios: **Documento**, **Documento de identidad** y **Selfie**. Los tres se describen en [Campos especializados de subida de archivos](/es/platform/customers/origination.html#campos-especializados-de-subida-de-archivos).


#### Editar campos

Al seleccionar un campo, puedes modificar sus propiedades al dirigirte a  la pestaña **Editar** Allí encontrarás diferentes propiedades según las características del campo seleccionado. Las principales propiedades son:

- **Título del campo**:Es el nombre del campo que se mostrará en la interfaz del usuario. Este debe ser claro y descriptivo para facilitar la interacción.
- **Requerido**: Determina si el campo es obligatorio o no. Si está activado, el usuario deberá completarlo antes de continuar con el flujo.
- **Instrucciones del campo**: proporciona orientación adicional para que el usuario comprenda cómo completar el campo. Estas instrucciones se muestran directamente en la interfaz, debajo del campo.
- **Agregar campo Pop-up de instruciones**: Agrega un ícono de ayuda junto al campo. Al hacer clic en este ícono, se despliega un mensaje con información adicional o consejos útiles relacionados con el campo.
- **Opciones**: Propiedades adicionales de acuerdo al tipo de campo seleccionado.

#### Campos especializados de subida de archivos

Las tareas Input incluyen tres tipos de campo pensados para recolectar documentos e imágenes con procesamiento automático. Los tres solo están disponibles dentro de una tarea Input de una originación.

| Campo | Para qué sirve |
|---|---|
| **Documento** | Sube un archivo y, opcionalmente, extrae su texto. |
| **Documento de identidad** | Captura una cédula por ambos lados o un pasaporte, y extrae sus datos. |
| **Selfie** | Captura una foto del rostro y, opcionalmente, ejecuta una verificación de vida. |

Los tres se agregan desde la pestaña **Añadir** del constructor, igual que cualquier otro campo, y comparten las propiedades comunes descritas en [Editar campos](/es/platform/customers/origination.html#editar-campos).

##### La integración de verificación de identidad

La extracción de datos y la verificación de vida dependen de la integración **Amazon Rekognition Face Liveness**, de la categoría **Verificación de Identidad**. Se instala y habilita por reino, en **Configuración de reino** → **Integraciones**.

Si la integración no está habilitada, los tres campos siguen apareciendo en el constructor y siguen funcionando para el usuario final como una subida de archivos normal. Lo único que cambia es que las casillas de extracción y de verificación de vida aparecen deshabilitadas, con el mensaje **Para habilitar esta opción, configura la integración de verificación de identidad de Amazon Rekognition en el realm.** El valor que ya tuvieras guardado no se pierde.

:::tip Configuración de la integración
Para editar una integración primero tienes que deshabilitarla: mientras está habilitada, la edición no está disponible. Dos ajustes de la integración cambian el comportamiento de estos campos: el **Umbral de confianza (%)**, que decide cuándo una verificación de vida se aprueba o se rechaza (90% de manera predeterminada), y el **ID de Pool de Identidad de Cognito**, sin el cual el desafío de verificación de vida no puede iniciarse.
:::

##### Documento

Sube un archivo y, si lo activas, extrae su texto automáticamente. Tiene dos opciones propias:

- **Extensiones permitidas**: Lista separada por comas con las extensiones que aceptas en este campo, por ejemplo `pdf, doc, txt`. Si la dejas vacía se acepta cualquier extensión permitida por la plataforma. Las extensiones que escribas deben estar permitidas a nivel de plataforma; si no, el campo no se guarda y aparece el mensaje **Estas extensiones no están permitidas**.
- **Extraer datos del documento (OCR)**: Activa la extracción del texto del archivo. Viene desactivada.

El campo acepta un solo archivo, con el tamaño máximo definido en la plataforma (10 MB de manera predeterminada). El usuario final ve la misma zona de carga que en el campo **Archivo**, con la lista de formatos permitidos y la ayuda del tamaño máximo.

La extracción funciona con archivos `jpg`, `jpeg`, `png`, `tiff`, `tif`, `pdf` y `docx`. Cualquier otra extensión se puede subir igual, pero queda con el estado **Tipo de archivo no soportado**: no se le extrae texto. Conviene tenerlo presente con formatos que parecen obvios y no lo son, como `doc`, `txt` o `csv`.

La extracción pasa por los estados **Pendiente**, **Procesando**, **Completada**, **Falló** y **Tipo de archivo no soportado**. Si el usuario reemplaza el archivo, la extracción se reinicia y el resultado anterior se descarta.

##### Documento de identidad

Captura un documento de identidad y extrae sus datos. Tiene tres opciones propias:

- **Tipos de documento aceptados**: Casillas para **Cédula de identidad (fotos de frente y reverso)** y **Pasaporte (una foto)**. No puedes dejar las dos desmarcadas. Un campo creado desde el constructor nace con solo la cédula marcada; uno creado por la API sin especificar tipos acepta ambos.
- **País por defecto**: Fija el país del documento. Si lo dejas en **El usuario selecciona el país**, el usuario elige el país al responder; si eliges uno, el selector no se le muestra y el país queda fijado.
- **Extraer datos del documento (OCR)**: Activa la extracción de los datos del documento. Viene desactivada.

El campo acepta imágenes `jpg`, `jpeg` y `png`, y ese formato no es configurable.

Al responder, el usuario elige entre **Usar cámara** y **Subir archivo**. Con una cédula, el flujo es en dos pasos: primero el **Frente** y luego el **Reverso**, con una guía de encuadre en cada uno. Al terminar el primer lado la pantalla vuelve al inicio con el título del lado que falta, y el usuario debe pulsar de nuevo **Usar cámara** o **Subir archivo**; la cámara no se abre sola. Con un pasaporte se pide una sola foto de la página de datos. Las opciones **Rehacer frente** y **Rehacer reverso** eliminan la imagen ya subida, no solo la vista previa.

Al usar la cámara, se abre la trasera si el dispositivo la tiene. Si en su lugar se usa la cámara frontal o una webcam, la vista previa se muestra en espejo para facilitar el encuadre. En ambos casos, la foto se guarda con su orientación real, sin espejar.

El país tiene un efecto concreto sobre la extracción: se usa para interpretar las fechas del documento. Si el país no está definido y una fecha es ambigua —por ejemplo `03/04/1990`, donde ambos números pueden ser mes o día—, la fecha se guarda tal como venía, sin normalizar. Por eso, cuando sabes de antemano el país de tus usuarios, conviene fijarlo.

La extracción pasa por los estados **Pendiente**, **Procesando**, **Completada** y **Falló**.

##### Selfie

Captura una foto del rostro del usuario. Tiene una sola opción propia:

- **Verificación de vida (liveness)**: Agrega un desafío que confirma que hay una persona real frente a la cámara. Viene desactivada.

El campo acepta imágenes `jpg`, `jpeg` y `png`, y ese formato no es configurable. El usuario puede tomarse la foto con la cámara o subir un archivo; no hay forma de restringirlo a una sola vía. La vista previa de la cámara se muestra en espejo para facilitar el encuadre, pero la foto se guarda con su orientación real, sin espejar, y así se muestra al confirmarla.

Cuando la verificación de vida está activa, el bloque correspondiente aparece **después** de que el usuario haya capturado o subido la selfie, con el botón **Iniciar verificación de vida**. Completarla nunca es obligatorio: aunque marques el campo como requerido, lo único obligatorio es la foto.

El desafío de verificación de vida se ejecuta dentro de la página del sitio con Amazon Rekognition, así que la política de seguridad de contenido (CSP) del sitio debe permitir sus recursos, como se explica en [Requisitos de CSP de la verificación de identidad](/es/platform/customers/origination.html#requisitos-de-csp-de-la-verificacion-de-identidad).

Al terminar el desafío, el usuario solo ve que se completó. El veredicto se calcula después de enviar la respuesta y no se le muestra. Los estados posibles son **Pendiente**, **Procesando**, **Verificada**, **Rechazada**, **Falló** y **Omitida**.

:::warning Contra qué se compara la selfie
La comparación facial se hace contra la imagen que captura el propio desafío de verificación de vida, **no** contra el documento de identidad. Sirve para confirmar que quien envía la selfie es la misma persona que hizo el desafío, no para validar que la selfie corresponde al titular del documento.
:::

Si el usuario vuelve a capturar la selfie, la verificación anterior se descarta y tiene que hacerla de nuevo.

##### Dónde se ve el resultado

En la pestaña **Campos** de la respuesta, cada campo muestra su archivo y, según el tipo, el resultado del procesamiento:

- **Selfie**: Muestra **Verificación de vida** con el estado de la verificación, el motivo cuando lo hay y la **Confianza** en porcentaje. No aparece si el campo no tenía la verificación de vida activa cuando el usuario respondió.
- **Documento de identidad**: Con una cédula, muestra el **Frente** y el **Reverso** por separado. Si el campo tiene activa **Extraer datos del documento (OCR)**, muestra además **Extracción de datos (OCR)**, con el estado de la extracción y el motivo si falló, y los **Campos extraídos** del documento, como el nombre completo, el número de documento y sus fechas.
- **Documento**: Se ve igual que un campo **Archivo**, sin el estado de la extracción.

La pestaña **Documentos** de la respuesta lista los archivos de los tres campos con su nombre, tamaño y miniatura, incluido el reverso de la cédula, y muestra la **Verificación de vida** de cada selfie. En el detalle de la tarea, el campo Documento de identidad muestra el tipo de documento, el país y los enlaces a **Frente** y **Reverso**.

Los resultados también quedan disponibles para integrar:

- En **plantillas Liquid**, la respuesta de un campo Documento entrega el archivo, el estado de la extracción y el texto extraído; la de un campo Selfie entrega el archivo, el estado de la verificación de vida y el nivel de confianza.
- En la **API de administración**, además de lo anterior, se expone el código de error cuando la extracción o la verificación fallan.

:::tip Verificación de vida rechazada sin motivo
Una verificación **Rechazada** sin motivo en la pestaña **Campos**, o sin código de error en la API, significa que el nivel de confianza quedó por debajo del **Umbral de confianza (%)** configurado en la integración. Es el caso más frecuente y no indica una falla técnica.
:::

##### Uso en la lógica condicional

Los tres campos se pueden usar en la lógica condicional de la originación, pero solo con los operadores **está vacío** y **tiene algún valor**. No es posible condicionar por el contenido del documento, por el país ni por el resultado de la verificación de vida.

#### Personalizar los campos con CSS y JavaScript

Los campos de las tareas Input llevan los mismos atributos `data-*` que los formularios, construidos con el **Identificador** de cada campo, tanto en la página de originación del sitio como en el formulario de las [tareas respondidas por agentes](/es/platform/customers/origination.html#tareas-respondidas-por-agentes). En la página de originación puedes usarlos como selectores en el CSS y el JavaScript del sitio. El formulario del agente carga la vista CSS `base` publicada del sitio, pero no su JavaScript, así que ahí solo sirven para las reglas de estilo. El detalle de cada atributo está en [Identificar preguntas y campos](/es/platform/customers/forms.html#identificar-preguntas-y-campos).

Además, en las tareas Input:

- El campo **Documento de identidad** marca sus partes con `data-field-part`: `document_type`, `country`, `file_id` y `back_file_id`.
- Cada instancia de un grupo repetible lleva `data-group-item` con su posición, desde 1. La numeración se actualiza al agregar o quitar instancias.
- Al agregar una instancia con el botón **Añadir** de un grupo repetible, la plataforma emite el evento `forms:group-item-added` desde la nueva instancia, y el evento se propaga hacia arriba. No se emite para las instancias que ya están al cargar la tarea.
- El evento `forms:rendered` es exclusivo de los formularios: las tareas Input no lo emiten.

:::warning Atención
Cuando una regla de la [lógica condicional](/es/platform/customers/origination.html#logica-condicional) muestra u oculta un campo, la plataforma vuelve a dibujar los campos de la tarea y se pierden los cambios que hiciste sobre ellos con JavaScript. Volver a aplicarlos queda a tu cargo.
:::

### Validación

La tarea de validación requiere una revisión manual del agente asignado. Este debe validar los datos entregados por el usuario para desbloquear la siguiente tarea del flujo. 
Se hace un refresco de la tarea cada 5 segundos para que el usuario final sepa si la tarea fue validada.

Al configurar la tarea, en **Selecciona las tareas que deseas validar** marcas las tareas cuyas respuestas revisará el agente. Solo puedes validar tareas **Input** y **Snippet de código**, y solo las que están antes de la tarea de validación en el flujo: las posteriores aparecen deshabilitadas y, si estaban marcadas, se desmarcan. Las tareas se listan en el orden del flujo; las de tipo **Snippet de código** aparecen bajo el encabezado **Tareas de código**, y las tareas Input que marcaste como no visibles en la [lógica condicional](#configurar-logica-condicional), bajo **Tareas ocultas**.

También puedes definir un **Asignado**: un administrador o un grupo de administradores responsable de las validaciones. Al seleccionar un grupo, puedes asignar a todo el grupo o a un usuario específico dentro de él. Si no defines un asignado, las validaciones se asignan de forma predeterminada al asignado de la respuesta.

Los administradores asignados reciben un correo cuando una validación queda pendiente y también pueden revisarla desde la vista [**Mis tareas**](/es/platform/core/my-tasks.html) del menú principal, filtrando por el tipo de tarea **Revisión de validación**. El usuario recibe una notificación interna cuando su tarea es aprobada o rechazada.

En una respuesta específica, puedes reasignar la validación desde la pestaña **Validaciones**, una vez que el usuario haya completado las tareas a validar.

### Firma

La tarea de firma permite una firma simple con un checkbox o una avanzada cuando hay algun proveedor de firma digital instalado en las integraciones del reino.

En la tarea escribes, con un editor de texto enriquecido, el documento que se muestra al usuario. Ese documento admite HTML con las mismas restricciones que el [Texto enriquecido de los formularios](/es/platform/customers/forms.html#texto-enriquecido): el editor quita lo que no está permitido y la plataforma no guarda un documento que traiga HTML fuera de la lista permitida.

### Revisión pendiente

La tarea de revisión pendiente pausa el proceso de originación. Se usa para gatillar procesos asíncronos, generalmente en sistemas externos.
Se hace un refresco de la tarea cada 5 segundos para que el usuario final sepa si la tarea fue revisada.

En **Página de contenido pendiente de revisión** escribes lo que ve el usuario en la página de originación mientras la tarea espera la revisión. En esta tarea, ese campo cumple el papel del **Mensaje de espera que ve el usuario** de las demás [tareas de agente](#tareas-respondidas-por-agentes). El agente también ve este contenido al abrir la tarea desde la respuesta. Si lo dejas vacío, el usuario ve un mensaje predeterminado que le indica que el paso está siendo procesado.

El contenido admite HTML y Liquid, hasta 65.535 caracteres, y en la página de originación puedes usar, entre otras, estas variables:

- `submission`: La respuesta.
- `task`: La tarea de revisión pendiente.
- `task_response`: La respuesta a esta tarea.
- `assignee_label`: El nombre del administrador o del grupo a cargo de la tarea, según el asignado efectivo. Queda vacía si nadie la tiene asignada.

Por ejemplo:

```liquid
<p>Estamos revisando tu solicitud. Podrás continuar cuando terminemos.</p>
{% if assignee_label %}
  <p>Está a cargo de {{ assignee_label }}.</p>
{% endif %}
```

Al igual que en las tareas de validación, puedes definir un **Asignado** para la tarea: un administrador o un grupo de administradores. Si no defines uno, la revisión se asigna de forma predeterminada al asignado de la respuesta.

### Verificación de Identidad

La tarea de Verificación de Identidad solicita al usuario verificar su identidad mediante la captura de una selfie, su documento de identidad y detección de vida (liveness), a través de un proveedor de verificación.

Para usar esta tarea, primero debes habilitar una integración de la categoría **Verificación de Identidad** en las [integraciones del reino](/es/platform/customers/settings.html#integraciones), como **Amazon Rekognition** o **Incode**. Si el sitio define su propia política de seguridad de contenido (CSP), revisa también los [Requisitos de CSP de la verificación de identidad](/es/platform/customers/origination.html#requisitos-de-csp-de-la-verificacion-de-identidad).

Al configurar la tarea defines:

- **Proveedor**: La integración de verificación de identidad que procesará la verificación.
- **Características**: Las verificaciones que incluye la tarea: **Selfie** (siempre requerida), **Documento** (captura del frente y reverso del documento de identidad con extracción de sus datos) y **Liveness** (detección de vida).
- **Ajustes de Liveness**: Si activaste Liveness, puedes definir el **Umbral de confianza** (de **Flexible** a **Estricto**) y **Habilitar desafío de color**, que muestra luces de colores durante la verificación e incluye una advertencia de fotosensibilidad para el usuario.

Si el proveedor es **Incode**, la tarea no muestra **Características** ni **Ajustes de Liveness**: en su lugar aparece **Configuración de Incode**, porque las verificaciones que se ejecutan se definen en Incode. El detalle está en [Verificación con Incode](#verificacion-con-incode).

Durante el flujo, el usuario captura su selfie y su documento guiado por la interfaz; la plataforma valida la calidad de las imágenes, extrae los datos del documento y compara el rostro del documento con la selfie.

En los detalles de una respuesta, la pestaña **Verificación de Identidad** muestra el estado de la verificación, los puntajes de coincidencia facial (**Face Match Score**) y de detección de vida (**Liveness Score**), los datos extraídos del documento y las imágenes capturadas.

#### Requisitos de CSP de la verificación de identidad

Con **Amazon Rekognition** y **NAAT.TECH**, la verificación se ejecuta dentro de la página del sitio, así que la [política de seguridad de contenido (CSP)](/es/platform/channels/sites.html#content-security-policy-csp) del sitio debe permitir sus recursos. La plataforma no agrega estas fuentes a la política del sitio: si el sitio define su propia política, agrégalas a las directivas existentes. Los requisitos de Incode están en [Requisitos de Drop-in](/es/platform/customers/origination.html#requisitos-de-drop-in).

Si la plataforma aplica una política por defecto a los sitios, esa política no incluye estas fuentes. Para usar estos proveedores, habilita [Security headers](/es/platform/channels/sites.html#security-headers) en el sitio y define en **Content-Security-Policy (CSP)** una política propia que las incluya: la política del sitio reemplaza a la de la plataforma.

##### Amazon Rekognition

Aplica a esta tarea y a los campos [Selfie](/es/platform/customers/origination.html#selfie) con **Verificación de vida (liveness)**. Reemplaza `<region>` por la **Región AWS** configurada en la integración, por ejemplo `us-east-1`. En `cognito-identity`, la región es la del pool de identidad, la que aparece al inicio del **ID de Pool de Identidad de Cognito** (por ejemplo, `us-east-1` en `us-east-1:…`); normalmente es la misma.

```bash
script-src 'wasm-unsafe-eval';
connect-src https://cognito-identity.<region>.amazonaws.com wss://streaming-rekognition.<region>.amazonaws.com https://cdn.liveness.rekognition.amazonaws.com;
img-src data: blob:
```

En la política, separa cada directiva con `;`. Si tu política ya tiene alguna de estas directivas, agrega estas fuentes a la directiva existente, junto a las que ya usa el sitio, en lugar de repetirla.

- `cognito-identity` entrega las credenciales temporales con las que el navegador inicia el desafío, a partir del **ID de Pool de Identidad de Cognito** de la integración.
- `streaming-rekognition` recibe el video del desafío de verificación de vida.
- `cdn.liveness.rekognition.amazonaws.com` entrega el modelo de detección de rostro y el módulo WebAssembly que lo ejecuta. `'wasm-unsafe-eval'` permite cargar ese módulo: sin él, el desafío no puede iniciarse en los navegadores compatibles con WebAssembly.
- `data:` y `blob:` en `img-src` permiten mostrar la vista previa de las fotos: la tarea usa `data:`, y los campos **Selfie** y **Documento de identidad** usan `blob:` al capturar con la cámara, aunque no tengan activa la verificación de vida.

Si el sitio queda aislado de origen cruzado, con [Cross Origin Opener Policy (COOP)](/es/platform/channels/sites.html#cross-origin-opener-policy-coop) en `same-origin` y [Cross Origin Embedder Policy (COEP)](/es/platform/channels/sites.html#cross-origin-embedder-policy-coep) en `require-corp` o `credentialless`, agrega también `worker-src blob:`: en ese caso el módulo WebAssembly usa hilos que se crean desde `blob:`.

Si el sitio define [Permissions-Policy](/es/platform/channels/sites.html#permissions-policy), debe permitir la cámara en el propio sitio, por ejemplo `camera=(self)`.

##### NAAT.TECH

Con el proveedor **NAAT.TECH**, los recursos que se cargan dependen de las **Características** de la tarea:

- **Liveness**: La prueba de vida se muestra en un iframe que se carga desde la **URL del iFrame** configurada en la integración. Agrega su origen a `frame-src`, por ejemplo `frame-src https://<origen-de-la-url-del-iframe>`.
- **Documento**: La captura del documento la hace el SDK de NAAT.TECH dentro de la página, con la cámara del usuario, y los dominios desde los que carga sus recursos dependen del ambiente elegido en **Environment** en la integración. Esos dominios no se listan aquí: pídelos a NAAT.TECH o identifícalos con una prueba, como se indica más abajo.

El iframe de la prueba de vida solicita acceso a la cámara, el micrófono, la geolocalización y la pantalla completa. Si el sitio define [Permissions-Policy](/es/platform/channels/sites.html#permissions-policy), debe delegar esos permisos al origen de la **URL del iFrame**, por ejemplo `camera=(self "https://<origen-de-la-url-del-iframe>")`, y lo mismo con `microphone`, `geolocation` y `fullscreen`.

::: tip Prueba la política antes de aplicarla
Los recursos que cargan los SDK de estos proveedores pueden cambiar cuando se actualizan. Antes de aplicar la política, pruébala en un entorno de pruebas cuyo CSP aplicado permita completar el flujo: configúrala en [Content-Security-Policy-Report-Only](/es/platform/channels/sites.html#content-security-policy-report-only), completa la verificación de punta a punta y revisa en la consola del navegador qué recursos quedarían bloqueados. Report-Only no relaja el CSP aplicado: si este bloquea el SDK, el flujo no avanza y no ves los recursos de los pasos siguientes. Con NAAT.TECH, es la forma de identificar los dominios de la captura del documento.

Report-Only tampoco evalúa [Permissions-Policy](/es/platform/channels/sites.html#permissions-policy). Comprueba los permisos por separado, completando la verificación con la Permissions-Policy que vas a aplicar.
:::

#### Verificación con Incode

Con el proveedor **Incode**, la verificación ocurre en una página de Incode o dentro del mismo paso del flujo, según la modalidad. Los módulos que se ejecutan (validación del documento con OCR, prueba de vida, face match y validación contra bases de gobierno) los define el flow que configures en el Dashboard de Incode, no la tarea.

Antes de usarlo debes [instalar la integración de Incode](/es/platform/customers/settings.html#incode) en el reino. Luego, en **Configuración de Incode** defines:

- **Modalidad**: Cómo se integra la verificación en el flujo:
  - **Hosted URL**: El usuario completa la verificación en una página de Incode, fuera del sitio, y vuelve al mismo paso del flujo al terminar, abandonar o fallar.
  - **Drop-in**: El usuario completa la verificación en el mismo paso, con la interfaz del Web SDK de Incode embebida en la página. Requiere ajustar la política de seguridad de contenido del sitio, como se explica en [Requisitos de Drop-in](#requisitos-de-drop-in).
- **ID del flow de Incode**: El identificador del flow que se ejecutará, de 24 caracteres hexadecimales. Lo obtienes en el Dashboard de Incode, en **Flows** → **...** → **Copy ID**, o en **Workflows** → **...** → **Copy ID** si tu organización usa workflows.

Ambos campos son obligatorios: la originación no se guarda si la modalidad no es válida o si el ID no tiene 24 caracteres hexadecimales. Si configuras la tarea por la API de administración, los campos son `incode_modality` (admite `hosted_url` o `drop_in`) e `incode_workflow_id`, dentro de la configuración de verificación de identidad de la tarea.

##### Qué ve el usuario

La tarea muestra el estado de la verificación y el botón **Iniciar verificación**. Con Hosted URL, el botón lleva al usuario a la página de Incode; con Drop-in, abre la verificación en el mismo paso. Si el navegador no es compatible con el Web SDK de Incode, la tarea lo indica en lugar de mostrar el botón. Al terminar, la tarea refleja el estado de la verificación:

- **Verificado**: La tarea se completa automáticamente y el usuario continúa con el flujo.
- **Revisión pendiente**: Incode dejó la verificación en revisión manual. El usuario no puede reiniciarla y debe volver más tarde para conocer el resultado.
- **Rechazado**, **Expired** o **Error**: El usuario puede intentarlo de nuevo con **Iniciar la verificación nuevamente**.
- **En progreso**: Modyo todavía no tiene el resultado. La pantalla se actualiza sola cuando llega y, si el usuario no completó el proceso en Incode, puede iniciarlo de nuevo.
- **Procesando el resultado**: El usuario terminó el proceso en Incode y Modyo espera el resultado. Durante las dos horas siguientes el usuario no puede reiniciar la verificación, para no descartar un intento terminado. Si en ese plazo el resultado no llega, puede iniciarla de nuevo.

Cada intento nuevo descarta las imágenes y los resultados del anterior. Si Incode devuelve un error al iniciar la verificación, el usuario ve un mensaje de servicio no disponible y la respuesta registra el log **Error de Incode en verificación de identidad**, que sugiere revisar la API key de la integración y el ID del flow de la tarea.

##### Requisitos de Drop-in

Con Drop-in, el Web SDK de Incode se ejecuta dentro de la página del sitio, así que la [política de seguridad de contenido (CSP)](/es/platform/channels/sites.html#content-security-policy-csp) del sitio debe permitir sus recursos. Si el sitio define su propia política, agrega a las directivas existentes:

```bash
script-src 'wasm-unsafe-eval' 'unsafe-eval'
connect-src https://*.incodesmile.com https://*.s3.amazonaws.com https://featureassets.org https://prodregistryv2.org https://api.ipify.org
img-src blob: https://*.s3.amazonaws.com
worker-src blob:
media-src blob:
```

`'wasm-unsafe-eval'` permite cargar el módulo WebAssembly del SDK y `'unsafe-eval'` lo exige el kit de procesamiento de imágenes que el SDK descarga desde Incode.

::: warning Costo de 'unsafe-eval'
`'unsafe-eval'` aplica a todo el sitio, no solo al paso de verificación: permite ejecutar código a partir de texto y debilita la protección del sitio contra _cross site scripting_. Agrégalo solo si necesitas Drop-in; Hosted URL no lo requiere.
:::

Si la plataforma aplica una política por defecto a los sitios, esa política no permite el SDK. Para usar Drop-in, habilita [Security headers](/es/platform/channels/sites.html#security-headers) en el sitio y define en **Content-Security-Policy (CSP)** una política propia que incluya las directivas anteriores: la política del sitio reemplaza a la de la plataforma.

Con una política basada en nonce, el SDK usa su tema por defecto en lugar del tema configurado en el Dashboard de Incode, porque Incode inserta ese tema sin nonce.

##### Cómo se decide el resultado

Modyo traduce el estado general que entrega Incode:

- **OK** o **MANUAL_OK**: **Verificado**.
- **FAIL**, **MANUAL_FAIL** o **WARN**: **Rechazado**.
- **MANUAL** o **MANUAL_PENDING**: **Revisión pendiente**.

Si un revisor aprueba o rechaza la verificación manualmente en Incode, esa decisión prevalece sobre el estado general. Si la sesión expira en Incode antes de terminar, el estado pasa a **Expired**.

::: tip El resultado puede tardar
Modyo consulta el resultado en Incode cuando el usuario vuelve al paso, cuando Incode lo avisa por el [webhook](/es/platform/customers/settings.html#webhook-de-incode) y periódicamente durante las primeras 24 horas desde que se inició la verificación. Una decisión de revisión manual tomada después de ese plazo solo llega a Modyo por el webhook.
:::

::: warning Rechazo después de aprobar
Si Incode rechaza en revisión manual una verificación que ya se había aprobado, la tarea sigue completada: Modyo no revierte el avance del flujo. En ese caso la respuesta registra el log **Rechazo de Incode después de aprobar la verificación de identidad**, para que la revises.
:::

##### Resultados en la respuesta

Con Incode, la pestaña **Verificación de Identidad** de la respuesta muestra:

- **Estado de la Verificación**: El estado, el **ID de sesión de Incode** y la **Fecha de verificación**.
- **Módulos de verificación**: El estado que entregó Incode para **Validación del documento**, **Prueba de vida**, **Face match** y **Validación contra bases de gobierno**, solo para los módulos que incluye el flow, junto con el **Face Match Score** y el **Liveness Score**.
- **Sección de OCR**: Los datos leídos del documento que entregue Incode: **Nombre completo**, **Tipo de documento**, **Número de documento**, **Número personal**, **Fecha de nacimiento**, **Género**, **Nacionalidad**, **País emisor**, **Vencimiento** y **Dirección**.
- **Sección de Imágenes**: La **Selfie**, el **Frente del documento** y el **Reverso del documento**.
- **Motivos de rechazo**: Los módulos que fallaron y el motivo que informe Incode, cuando la verificación no se aprobó.

### Snippet de código

Los **snippets de código** o code snippets, permiten agregar bloques personalizados de código en los flujos de originación. Estos bloques soportan **HTML, JavaScript y CSS**, lo que facilita la creación de componentes interactivos o la personalización del flujo según las necesidades del usuario.

Los **code snippets** pueden:

- Ajustarse a cualquier escenario dentro del flujo de originación.
- Desplegar datos en tiempo real desde la aplicación.
- Almacenar y consumir información relevante para el proceso.

:::warning Sin etiquetas form
El código del snippet se inserta dentro del formulario de la tarea, así que no puede incluir etiquetas `<form>`. Si las incluye, la originación no se guarda y aparece un error con el texto **contiene etiquetas html inválidas: formulario**. Para guardar datos, usa la [API JSON](#api-json-para-code-snippets) en lugar de un formulario propio. La misma restricción aplica a la **Página de contenido pendiente de revisión** de las tareas de Revisión pendiente y al **Mensaje de espera que ve el usuario** de las tareas de agente.
:::

#### Insertar un Code Snippet

Para agregar un **code snippet** en una tarea de originación, sigue estos pasos:

1. Crea una nueva **Tarea** dentro de un paso del flujo.
2. Selecciona el tipo de tarea **Snippet de código**.
3. Configura las propiedades de la tarea.

#### Propiedades del Snippet de código

La tarea tiene un editor donde escribes el código del snippet y estas propiedades:

- **Nombre**: Nombre de la tarea, visible para el usuario.
- **Identificador**: Valor único que se incluye en la URL de originación. Es el valor que el código del snippet obtiene con `task.uid`, por ejemplo para armar identificadores únicos de sus elementos, como en los ejemplos de esta sección.
- **Descripción**: Breve texto explicativo que describe la tarea.
- **Completar la tarea utilizando la API de respuestas**: Si se marca, el botón **Siguiente** aparece deshabilitado cada vez que el usuario entra a la tarea, aunque ya esté completada, y tu código debe habilitarlo con `enableButton()` para que el usuario pueda avanzar. Esto también aplica cuando el código [completa la tarea](/es/platform/customers/origination.html#completar-la-tarea-desde-el-code-snippet) con una petición POST, porque completarla no habilita el botón.


#### API de JavaScript para Code Snippets

<a id="code-snippets"></a>Modyo proporciona una API en JavaScript para interactuar con los code snippets en tiempo de ejecución.

#### Métodos disponibles

- **`getUrl()`**: Retorna la URL de los datos de esta tarea en la respuesta actual. Con una petición GET a esa URL lees los datos que guardó el snippet y con una petición POST los guardas. Cuando un agente responde la tarea, retorna la URL de datos del formulario del agente.
- **`getAssertionUrl()`**: Solo está disponible cuando un agente responde la tarea. Retorna la URL para obtener la credencial del agente, descrita en [Verificación de agentes para servicios externos](#verificacion-de-agentes-para-servicios-externos).
- **`enableButton()`**: Habilita el botón de acción de la tarea y permite al usuario continuar con el flujo.

#### API JSON para Code Snippets

Los Code Snippets pueden comunicarse con la API de originación utilizando datos en formato **JSON**.

Para leer los datos que el snippet guardó en esta tarea, haz una **petición GET** a la URL que retorna `getUrl()`. Para guardar información, haz una **petición POST** a la misma URL con los datos en el parámetro `content`.


#### Ejemplo de estructura JSON

La petición GET devuelve el último `content` que el snippet guardó en esta tarea para el usuario actual, con la misma estructura con que se envió. Si el snippet todavía no guardó datos, la petición GET no devuelve datos guardados, así que valida el resultado antes de leerlo. No incluye las respuestas de otras tareas.

Por ejemplo, si el snippet envió esta petición POST:

```json
{
  "content": {
    "plan": "basic",
    "term": 12
  }
}
```

La petición GET devuelve:

```json
{
  "plan": "basic",
  "term": 12
}
```

:::warning Atención
En la página de originación, `content` tiene que ser un objeto JSON, ya sea directo o serializado como texto. Un arreglo, un número o un texto que no contenga un objeto JSON se rechazan, aunque sean JSON válido. Si `content` no cumple esto o la petición no trae `completed` ni un `content` con datos, la petición responde con el código 422, no guarda los datos e incluye en `errors` uno de estos mensajes:

- **El parámetro content debe ser un json válido**: `content` no es un objeto JSON.
- **El parámetro content es obligatorio**: la petición no trae `completed` y `content` falta o está vacío. Un objeto vacío (`{}`) enviado como objeto en el cuerpo JSON cuenta como vacío; serializado como texto (`"{}"`) sí se acepta.
:::

#### Completar la tarea desde el code snippet

La petición POST a la URL de `getUrl()` guarda los datos y también puede cambiar el estado de la tarea, según el parámetro `completed`:

- **Sin `completed`**: solo guarda `content`, sin cambiar el estado de la tarea. La tarea se completa cuando el usuario presiona **Siguiente**.
- **`completed: true`**: guarda los datos y marca la tarea como completada. No habilita el botón **Siguiente**: si la tarea tiene marcada **Completar la tarea utilizando la API de respuestas**, llama a `enableButton()` cuando el POST responda correctamente.
- **`completed: false`**: guarda los datos sin completar la tarea. Si la tarea ya estaba completada, vuelve a quedar en curso, salvo en los casos de bloqueo que se describen más abajo.

Usa `true` o `false` en `completed`. También se interpretan como `true` los valores `1`, `"1"`, `"true"` y `"TRUE"`. Cualquier otro valor, incluido `null`, se interpreta como `false`.

Si la tarea ya está completada y además tiene **Bloquear las respuestas al completar** o la aprobó una tarea de validación, el POST no guarda los datos ni reabre la tarea, aunque envíe `completed: false`. En ese caso responde con una redirección en lugar de los datos en JSON, así que revisa `response.redirected` antes de leer la respuesta.

`completed` va al mismo nivel que `content`, no dentro de él. Por ejemplo, para guardar los datos y completar la tarea:

```js
await fetch(getUrl(), {
  method: 'POST',
  headers: {
    'X-CSRF-TOKEN': document.querySelector('meta[name=csrf-token]').content,
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ content: { plan: 'basic' }, completed: true })
});
```

`completed` solo aplica cuando el usuario responde la tarea. Cuando la responde un agente, el POST solo guarda `content` y la tarea se completa cuando el agente presiona **Enviar**.

Completar la tarea desde el code snippet no equivale a presionar **Siguiente**. Cada camino registra eventos distintos:

- **POST que completa la tarea**: registra **Respuesta a tarea de originación completada** (`origination_task_response_completed_log`) y **Tarea de respuesta de originación actualizada** (`origination_submission_task_updated_log`).
- **Botón Siguiente**: registra **Tarea de respuesta de originación enviada** (`origination_submission_task_submitted_log`). En las tareas con **Bloquear las respuestas al completar**, este evento lo registra el POST que completa la tarea, como se explica más abajo.

Si la tarea no tiene activada esa opción y el usuario la completa con el POST, pero deja el flujo sin presionar **Siguiente** (por ejemplo, porque el code snippet navega con `window.location` o el usuario vuelve más tarde desde el enlace para retomar la respuesta), la tarea queda completada, pero no se registra **Tarea de respuesta de originación enviada**.

:::tip Tip
Para que una integración sepa que el usuario terminó un code snippet, suscribe tu [webhook](/es/platform/core/webhooks.html) a **Respuesta a tarea de originación completada** (`origination_task_response_completed_log`). En un code snippet, ese evento se registra cuando la tarea queda completada, ya sea con el POST o con el botón **Siguiente**. Si necesitas que el code snippet avance solo al paso siguiente, habilita el botón con `enableButton()` y deja que el usuario presione **Siguiente**, en lugar de redirigir con `window.location`.
:::

Si la tarea tiene activada la opción **Bloquear las respuestas al completar**, el POST que la completa también registra **Tarea de respuesta de originación enviada**, porque después de eso el botón **Siguiente** ya no vuelve a enviar la tarea.

Un POST sin `completed` no completa ni bloquea la tarea: el code snippet puede guardar datos varias veces y se conserva el último contenido, hasta que el usuario presiona **Siguiente** o el code snippet envía `completed: true`.

Si una tarea de validación rechaza la respuesta del code snippet, el usuario puede corregirla aunque la tarea tenga **Bloquear las respuestas al completar**. Mientras corrige, un POST sin `completed: true` solo guarda los datos: el rechazo y su comentario siguen visibles y no se avisa a los validadores. La corrección se envía cuando el usuario presiona **Siguiente** o el code snippet envía `completed: true`. En ese momento se avisa a los validadores y, si la tarea tiene esa opción, vuelve a quedar bloqueada.

#### Uso de Liquid en code snippets

Los code snippets pueden utilizar objetos de liquid para acceder a datos internos de la respuesta y personalizar la experiencia del usuario.

En un flujo de originación, cada respuesta representa el proceso en curso de un usuario específico.

Puedes aprender más sobre [Objetos Liquid](/es/platform/channels/liquid-markup/objects.html) en nuestra documentación.

#### Ejemplo de Code Snippets

Este ejemplo es un simulador de crédito. El usuario ingresa un monto y elige un plazo, y el snippet calcula la cuota mensual y guarda la simulación a medida que el usuario cambia los datos. Si el usuario vuelve a la tarea, el snippet recupera lo que guardó. Para usarlo, marca **Completar la tarea utilizando la API de respuestas** en las propiedades de la tarea.

El ejemplo sigue estas prácticas, recomendadas para que el snippet funcione de forma confiable en la página de originación:

- **`nonce` en el `<script>`**: <code v-pre>nonce="{{ csp_nonce }}"</code> permite que el script se ejecute en los sitios cuya [política de seguridad de contenido](/es/platform/channels/sites.html#content-security-policy-csp) usa nonce. Sin él, el navegador bloquea el script y el botón **Siguiente** nunca se habilita.
- **Sin variables globales**: el código va dentro de una función que se ejecuta de inmediato. Al presionar **Siguiente**, la tarea siguiente se carga sin recargar la ventana, así que si dos snippets declaran la misma variable global con `const` o `let`, el segundo falla.
- **`getUrl()` y `enableButton()` dentro de `DOMContentLoaded`**: la página define estas funciones después del código del snippet y las vuelve a definir en cada tarea. Por eso el ejemplo las llama recién en `DOMContentLoaded` y guarda la URL y la función en variables propias, para que un guardado que quedó pendiente no apunte a la tarea siguiente.
- **Identificadores únicos**: los `id` incluyen <code v-pre>{{ task.uid }}</code>, el identificador de la tarea, para no chocar con otros elementos de la página.
- **`content` en el cuerpo de la petición**: el POST envía `content` como JSON en el cuerpo, con el token de la etiqueta `<meta name="csrf-token">` de la página en la cabecera `X-CSRF-Token`. Sin ese token, la plataforma rechaza la petición.
- **El objeto completo en cada POST**: cada petición reemplaza lo que se guardó antes, así que el snippet envía siempre todos los datos. Los valores numéricos van como números, no como texto.
- **Habilitar Siguiente después de guardar**: el snippet llama a `enableButton()` cuando el POST responde correctamente, y es el usuario quien presiona **Siguiente** para completar la tarea. Como la API no tiene una función para volver a deshabilitar el botón, los campos usan la validación del navegador (`required`, `min` y `max`), que impide avanzar si el usuario cambia un dato por uno inválido.
- **Campos deshabilitados mientras carga**: los campos empiezan deshabilitados y el snippet los habilita después de recuperar los datos guardados, también si la carga falla. Así, una edición que el usuario haga antes no se pierde ni queda sin guardar.
- **Guardar antes de avanzar**: si el usuario presiona **Siguiente** o Enter con cambios que todavía no se guardan, el snippet detiene el envío del formulario, termina de guardar y lo vuelve a enviar con `requestSubmit()`. Así, la tarea se completa con los datos que el usuario ve.

```html
<div id="loan-{{ task.uid }}">
  <div class="form-group">
    <label for="loan-amount-{{ task.uid }}" class="form-label">Monto a solicitar <span class="req">*</span></label>
    <input type="number" class="form-control" id="loan-amount-{{ task.uid }}" data-field="amount" min="100000" max="50000000" step="1" required disabled>
  </div>
  <div class="form-group">
    <label for="loan-term-{{ task.uid }}" class="form-label">Plazo <span class="req">*</span></label>
    <select class="form-select" id="loan-term-{{ task.uid }}" data-field="term" required disabled>
      <option value="12">12 meses</option>
      <option value="24" selected>24 meses</option>
      <option value="36">36 meses</option>
      <option value="48">48 meses</option>
    </select>
  </div>
  <p>Cuota mensual estimada: <strong data-field="payment">-</strong></p>
  <p data-field="status" role="status"></p>
</div>
<script nonce="{{ csp_nonce }}">
  (function () {
    const MONTHLY_RATE = 0.015;
    const root = document.getElementById('loan-{{ task.uid }}');
    const form = root.closest('form');
    const amountInput = root.querySelector('[data-field="amount"]');
    const termSelect = root.querySelector('[data-field="term"]');
    const paymentOutput = root.querySelector('[data-field="payment"]');
    const statusOutput = root.querySelector('[data-field="status"]');
    let dataUrl;
    let enableNext;
    let saveTimer;
    let unsavedChanges = false;
    let pendingSaves = 0;
    let lastSave = Promise.resolve();

    function monthlyPayment(amount, months) {
      return Math.round(amount * MONTHLY_RATE / (1 - Math.pow(1 + MONTHLY_RATE, -months)));
    }

    function currentData() {
      const amount = Number(amountInput.value);
      const termMonths = Number(termSelect.value);
      return { amount: amount, term_months: termMonths, monthly_payment: monthlyPayment(amount, termMonths) };
    }

    function renderPayment() {
      paymentOutput.textContent = amountInput.checkValidity() && termSelect.checkValidity()
        ? currentData().monthly_payment.toLocaleString()
        : '-';
    }

    async function request(options) {
      const response = await fetch(dataUrl, options);
      if (!response.ok || response.redirected) {
        throw new Error('HTTP ' + response.status);
      }
      return response.json();
    }

    function loadData() {
      return request({ headers: { 'Accept': 'application/json' } });
    }

    function saveData(content) {
      return request({
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.content
        },
        body: JSON.stringify({ content: content })
      });
    }

    function saveNow() {
      clearTimeout(saveTimer);
      if (!unsavedChanges) {
        return lastSave;
      }
      unsavedChanges = false;
      pendingSaves += 1;
      statusOutput.textContent = 'Guardando...';
      lastSave = lastSave
        .catch(function () {})
        .then(function () { return saveData(currentData()); })
        .then(function () {
          statusOutput.textContent = 'Simulación guardada.';
          enableNext();
        }, function (error) {
          unsavedChanges = true;
          statusOutput.textContent = 'No pudimos guardar la simulación. Inténtalo de nuevo.';
          throw error;
        })
        .finally(function () { pendingSaves -= 1; });
      return lastSave;
    }

    function scheduleSave() {
      renderPayment();
      clearTimeout(saveTimer);
      if (!amountInput.checkValidity()) {
        statusOutput.textContent = amountInput.validationMessage;
        return;
      }
      unsavedChanges = true;
      saveTimer = setTimeout(function () {
        saveNow().catch(console.error);
      }, 400);
    }

    form.addEventListener('submit', function (event) {
      if (!unsavedChanges && pendingSaves === 0) {
        return;
      }
      event.preventDefault();
      saveNow().then(function () {
        form.requestSubmit();
      }, function (error) {
        console.error(error);
        enableNext();
      });
    });

    document.addEventListener('DOMContentLoaded', async function () {
      dataUrl = getUrl();
      enableNext = enableButton;
      try {
        const saved = await loadData();
        if (saved && saved.amount) {
          amountInput.value = saved.amount;
          termSelect.value = String(saved.term_months);
          renderPayment();
          enableNext();
        }
      } catch (error) {
        statusOutput.textContent = 'No pudimos recuperar tu simulación.';
        console.error(error);
      }
      amountInput.addEventListener('input', scheduleSave);
      termSelect.addEventListener('change', scheduleSave);
      amountInput.disabled = false;
      termSelect.disabled = false;
    });
  })();
</script>
```

#### Ejemplo de Code Snippet que completa la tarea

Este ejemplo completa la tarea con la API, sin esperar a que el usuario presione **Siguiente**. El usuario marca una casilla para aceptar los términos y condiciones, y el snippet guarda la aceptación y completa la tarea en el mismo POST, con `completed: true`. Para usarlo, marca **Completar la tarea utilizando la API de respuestas** en las propiedades de la tarea, para que el usuario no pueda avanzar sin aceptar.

Elige el enfoque según quién decide que la tarea terminó:

- **Guardar y completar con Siguiente**, como en el [simulador de crédito](/es/platform/customers/origination.html#ejemplo-de-code-snippets): el snippet guarda los datos sin `completed` las veces que necesite y la tarea se completa cuando el usuario presiona **Siguiente**. Úsalo cuando el usuario puede seguir cambiando los datos hasta que decide avanzar.
- **Completar por la API**, como en este ejemplo: el snippet envía `completed: true` cuando él determina que la tarea terminó, por ejemplo al registrar una aceptación o al recibir el resultado de un servicio externo. La tarea queda completada aunque el usuario no presione **Siguiente**.

En los dos enfoques, marca **Completar la tarea utilizando la API de respuestas** si el usuario no debe avanzar antes de que el snippet termine. Esa propiedad solo hace que el botón **Siguiente** aparezca deshabilitado: no completa la tarea ni cambia lo que hace el POST. Con ella marcada, el snippet siempre tiene que llamar a `enableButton()`, también después de completar la tarea con la API.

Si es la última tarea que le queda al usuario y las **Reglas de completado** de la originación no piden completado manual, el POST con `completed: true` también deja la respuesta en estado **Completada**, antes de que el usuario presione **Siguiente**. Revisa el detalle en [Ciclo de vida de una respuesta](/es/platform/customers/origination.html#ciclo-de-vida-de-una-respuesta).

El ejemplo sigue las mismas prácticas del simulador de crédito y, además:

- **`completed` junto a `content`**: un único POST envía `{ content, completed: true }` en el cuerpo JSON, así que guarda la aceptación y completa la tarea a la vez.
- **Revisar `response.ok` y `response.redirected`**: si el POST no responde correctamente o la API responde con una redirección, el snippet no da la aceptación por registrada y le pide al usuario que lo intente de nuevo.
- **Habilitar Siguiente después de completar**: el snippet llama a `enableButton()` cuando el POST responde correctamente. También lo llama al cargar si el usuario ya había aceptado, porque el botón aparece deshabilitado cada vez que el usuario entra a la tarea.
- **Casilla bloqueada después de aceptar**: como la API no tiene una función para volver a deshabilitar el botón, la casilla queda deshabilitada una vez que la tarea se completa, y también mientras el snippet carga los datos o envía el POST.

```html
<div id="terms-{{ task.uid }}">
  <div class="form-check">
    <input type="checkbox" class="form-check-input" id="terms-accept-{{ task.uid }}" data-field="accept" required disabled>
    <label for="terms-accept-{{ task.uid }}" class="form-check-label">Leí y acepto los términos y condiciones</label>
  </div>
  <p data-field="status" role="status"></p>
</div>
<script nonce="{{ csp_nonce }}">
  (function () {
    const root = document.getElementById('terms-{{ task.uid }}');
    const acceptInput = root.querySelector('[data-field="accept"]');
    const statusOutput = root.querySelector('[data-field="status"]');
    let dataUrl;
    let enableNext;

    async function request(options) {
      const response = await fetch(dataUrl, options);
      if (!response.ok || response.redirected) {
        throw new Error('HTTP ' + response.status);
      }
      return response.json();
    }

    function loadData() {
      return request({ headers: { 'Accept': 'application/json' } });
    }

    function completeTask(content) {
      return request({
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.content
        },
        body: JSON.stringify({ content: content, completed: true })
      });
    }

    function showAccepted() {
      acceptInput.checked = true;
      acceptInput.disabled = true;
      statusOutput.textContent = 'Aceptaste los términos y condiciones. Presiona Siguiente para continuar.';
      enableNext();
    }

    async function acceptTerms() {
      acceptInput.disabled = true;
      statusOutput.textContent = 'Guardando...';
      try {
        await completeTask({ terms_accepted: true });
        showAccepted();
      } catch (error) {
        acceptInput.checked = false;
        acceptInput.disabled = false;
        statusOutput.textContent = 'No pudimos registrar tu aceptación. Inténtalo de nuevo.';
        console.error(error);
      }
    }

    document.addEventListener('DOMContentLoaded', async function () {
      dataUrl = getUrl();
      enableNext = enableButton;
      try {
        const saved = await loadData();
        if (saved && saved.terms_accepted) {
          showAccepted();
          return;
        }
      } catch (error) {
        console.error(error);
      }
      acceptInput.disabled = false;
      acceptInput.addEventListener('change', function () {
        if (acceptInput.checked) {
          acceptTerms();
        }
      });
    });
  })();
</script>
```

### Proceso de originación

La tarea de tipo proceso de originación permite insertar otra originación en el flujo.
Esto porque muchas veces en diferentes flujos se comparten unos pasos o datos que se requieren del usuario.
Al usar un una tarea de proceso de originación, si el usuario ya tiene respuestas anteriores podría usarlas en lugar de volver a entregar los mismos datos una y otra vez.
Permitir o no el uso de datos anteriores se define al agregar la tarea de proceso de originación.

### Invitación

La tarea de Invitación permite crear flujos de originación **multiusuario**: el usuario principal de la respuesta invita a otras personas para que completen tareas específicas del flujo.

Para poder crear una tarea de invitación, primero debes crear al menos un [rol](#roles) en la edición de la originación. Cada rol puede usarse en una sola tarea de invitación de la originación.

Al configurar la tarea defines:

- **Rol**: El rol que asumirán los usuarios invitados.
- **Plantilla de correo**: El código HTML/Liquid del correo que recibe cada invitado, con las [variables de Liquid de la invitación](#plantilla-del-correo-de-invitacion).
- **Tareas objetivo**: Las tareas que los usuarios invitados podrán completar, agrupadas por paso. Puedes seleccionar tareas de cualquier paso de la originación; las otras tareas de invitación y las tareas de proceso de originación no son seleccionables.

Además, en las propiedades de cada tarea seleccionada como objetivo aparece la opción **Mostrar esta tarea al usuario principal**, activada de manera predeterminada. Al desactivarla, la tarea deja de mostrarse en el flujo del usuario principal y queda reservada para el invitado que la resuelve. Si más adelante quitas esa tarea de las **Tareas objetivo**, la opción se vuelve a activar sola para que no quede oculta sin nadie que la responda.

En la página de originación, el usuario principal puede invitar a personas nuevas (nombre, apellido y correo electrónico) o a usuarios ya invitados en otras tareas, y puede reenviar o cancelar las invitaciones pendientes. Cada invitado recibe un correo con un enlace de acceso y, al ingresar, solo ve las tareas que le fueron asignadas; si tiene más de un rol, ve la unión de las tareas de todos sus roles. El usuario invitado no puede cancelar la respuesta.

La tarea de invitación se completa cuando todos los invitados terminan sus tareas. Si el rol no requiere invitaciones y el usuario principal no invita a nadie, la tarea se completa automáticamente al continuar. La cantidad de invitaciones activas está limitada por el **Número máximo de usuarios** del rol.

:::tip Plantilla para usuarios invitados
La página de la originación incluye la plantilla **Reanudar (Invitado)**, que es la vista que ven los usuarios invitados al volver a ingresar a la respuesta. Puedes personalizarla como el resto de las plantillas de la página.
:::

#### Plantilla del correo de invitación

Cada tarea de invitación tiene su propia plantilla de correo. Al crear la tarea, el editor **Plantilla de correo** se precarga con un ejemplo funcional que ya trae el botón de aceptación, y puedes reemplazarlo por completo. El asunto no se configura: la plataforma usa el nombre de la originación y el nombre de la tarea.

Dentro de la plantilla tienes disponibles estas variables de Liquid:

| Variable | Contenido |
|---|---|
| <code v-pre>{{ invitation_url }}</code> | El enlace de acceso personal del invitado. Es la única variable imprescindible de la plantilla. |
| <code v-pre>{{ invitation.first_name }}</code>, <code v-pre>{{ invitation.last_name }}</code>, <code v-pre>{{ invitation.email }}</code> | Los datos con los que se envió la invitación. |
| <code v-pre>{{ invitation.status }}</code>, <code v-pre>{{ invitation.token }}</code>, <code v-pre>{{ invitation.created_at }}</code>, <code v-pre>{{ invitation.accepted_at }}</code> | El estado de la invitación, su token y sus fechas. |
| <code v-pre>{{ user }}</code> | El usuario invitado. |
| <code v-pre>{{ submission }}</code>, <code v-pre>{{ task }}</code>, <code v-pre>{{ origination }}</code>, <code v-pre>{{ site }}</code> | La respuesta, la tarea de invitación, la originación y el sitio. |

El enlace de aceptación mínimo se escribe así:

```liquid
<a href="{{ invitation_url }}">Haz clic aquí para aceptar la invitación</a>
```

:::warning Sin plantilla no se envía el correo
Si dejas vacía la **Plantilla de correo**, la invitación se crea igual y aparece en la lista de la tarea, pero el invitado nunca recibe el mensaje con su enlace de acceso. Revisa siempre que la plantilla incluya el enlace de aceptación.
:::

#### Ciclo de vida de una invitación

En la tarea de invitación, el usuario principal ve la lista de las personas que invitó con su nombre, su correo, su rol, una barra de progreso de las tareas que tiene delegadas y una etiqueta con el estado de la invitación:

- `pending`: La invitación se envió y el invitado todavía no entra al flujo.
- `accepted`: El invitado abrió su enlace y entró a la respuesta.
- `completed`: El invitado terminó todas las tareas objetivo de su rol.
- `cancelled`: El usuario principal canceló la invitación antes de que fuera aceptada.

Las acciones disponibles dependen del estado: **Reenviar invitación** y **Cancelar invitación** solo se muestran mientras la invitación está en `pending`. Una vez aceptada ya no se puede cancelar ni reenviar. Una invitación cancelada no ocupa cupo en el **Número máximo de usuarios** del rol, así que puedes volver a invitar a la misma persona.

Cuando se completa la última invitación activa de la tarea, la respuesta a la tarea de invitación se completa sola y el flujo continúa. A partir de ese momento ya no se pueden enviar invitaciones nuevas desde esa tarea.

El enlace del correo de invitación sirve para un solo ingreso y vence a los 7 días. Además, cada vez que la plataforma le envía a esa persona un enlace nuevo, por ejemplo al reenviar la invitación, al invitarla a otra tarea o al pedir la recuperación de su contraseña, los enlaces anteriores dejan de funcionar. Si el enlace ya no funciona y la invitación sigue en `pending`, el usuario principal puede reenviarla para que el invitado reciba un enlace nuevo; si ya fue aceptada, el invitado tiene que iniciar sesión en el reino para volver a la respuesta.

:::tip Espera entre reenvíos
Entre un reenvío y el siguiente hay que esperar unos minutos. Si presionas **Reenviar invitación** antes de tiempo, la plataforma te indica cuántos minutos faltan en lugar de enviar el correo.
:::

### Confirmación

La tarea de Confirmación muestra al usuario un resumen de las respuestas que entregó en tareas Input anteriores, para que las revise y confirme antes de continuar con el flujo.

Al configurar la tarea, en **Seleccionar ítems a confirmar** eliges las tareas cuyas respuestas se incluirán en el resumen, agrupadas por paso. Solo puedes seleccionar tareas de tipo **Input** anteriores a la tarea de confirmación.

El usuario ve cada tarea seleccionada con sus respuestas y un enlace **Editar** que lo lleva directamente a esa tarea para corregirla. Al presionar **Confirmar**, la tarea se completa y el flujo continúa. Para completar la tarea, todos los ítems configurados deben estar confirmados.

En la pestaña **Campos** de una respuesta, cada tarea de confirmación completada muestra el listado de **Tareas confirmadas**.

### Tareas respondidas por agentes

Cada tarea del flujo tiene la opción **Asignado a**, que define quién la responde:

- **Usuario**: La tarea la responde el usuario final en la página de originación.
- **Agente**: La tarea la responde un administrador desde el admin. Las tareas de **Validación** y **Revisión pendiente** son siempre de agente; las tareas **Input** y **Snippet de código** pueden configurarse en cualquiera de los dos modos.

Cuando el flujo llega a una tarea de agente, los administradores asignados reciben un correo con el enlace directo a la tarea y también la ven en la vista [**Mis tareas**](/es/platform/core/my-tasks.html). El asignado efectivo se resuelve en este orden: el asignado de la respuesta a la tarea, el asignado configurado en la tarea y, en su defecto, el asignado general de la respuesta; puedes reasignar una tarea específica desde la vista de la respuesta, lo que notifica al nuevo asignado.

Desde la vista de la respuesta, el agente abre la tarea y responde el formulario con la misma experiencia del sitio: lógica condicional en vivo, carga de archivos, grupos repetibles y snippets de código. Si la tarea tiene una **Descripción**, el agente la ve sobre el formulario. Mientras la tarea espera la acción del agente, el usuario ve en la página de originación el texto configurado en **Mensaje de espera que ve el usuario**.

:::tip Estilos del formulario del agente
El formulario de una tarea de agente carga primero los estilos del admin y después la versión publicada de la vista CSS `base` del sitio de la página de originación, así que el agente lo ve con la apariencia del sitio. Si el sitio no tiene esa vista publicada, el formulario usa solo los estilos del admin. El JavaScript del sitio no se carga.

El contenido del formulario va dentro del contenedor `#agent-task-content`. Usa ese selector para que una regla aplique solo en la vista del agente, por ejemplo `#agent-task-content .form-control`.

Los recursos que la hoja trae desde otros dominios, como un `@import`, fuentes o imágenes, pueden no cargarse en el formulario del agente, así que no dependas de ellos para su apariencia. Si el sitio tiene habilitado el encabezado [Cross Origin Resource Policy](/es/platform/channels/sites.html#cross-origin-resource-policy), el navegador puede bloquear la hoja completa y el formulario se muestra solo con los estilos del admin.
:::

Opciones adicionales según el tipo de tarea:

- **Desactivar el completado manual** (Revisión pendiente): Oculta el botón **Completar** para que la tarea no pueda completarse manualmente desde el admin. Los administradores con el permiso **Cambiar estado de la Respuesta de una Tarea** pueden completarla de todas formas.
- **Permitir same-origin** (Snippet de código): Otorga al iframe de la tarea acceso al origen del admin (sesión y cookies), desactivando el aislamiento del sandbox. Actívalo solo para snippets de confianza.

También puedes asignar una tarea de agente a un agente o a un grupo según las respuestas del usuario, con la acción **Asignar** de la [lógica condicional](#asignar-tareas-con-logica-condicional).

#### Continuar con la siguiente tarea

Cuando completas una tarea de agente desde el admin, la plataforma te lleva a la siguiente tarea de la respuesta si te corresponde trabajarla, o al listado de tareas de la respuesta si no. Esto aplica a todas las formas de completar una tarea:

- Presionar **Enviar** en el formulario de una tarea **Input** o **Snippet de código**.
- Presionar **Completar** en una tarea de **Revisión pendiente**.
- Aprobar el último ítem pendiente de una tarea de **Validación**. Si aprobar o rechazar un ítem no deja completada la validación, te quedas en la tarea con el mensaje "Tarea revisada correctamente".

La siguiente tarea es la primera tarea pendiente del flujo, en el orden en que aparece, sin contar las que la [lógica condicional](#logica-condicional) oculta para ese usuario. Si estás trabajando las tareas de un usuario invitado, se busca entre las tareas de ese invitado y, si el invitado conserva alguna invitación que no esté cancelada, el listado se abre con ese mismo invitado seleccionado.

Llegas a la siguiente tarea en estos casos:

- Está asignada a ti o a un grupo al que perteneces. Si está asignada a una persona dentro de un grupo, solo cuenta como de esa persona.
- Nadie la tiene asignada y puedes trabajarla:
  - **Input** y **Snippet de código**: puedes asignártela, con el permiso **Asignar Tareas**. Al llegar no quedas asignado; te asignas la tarea desde su vista.
  - **Validación**: puedes revisarla, con un permiso que permita aprobar o rechazar validaciones, como **Ver Tareas de la Respuesta**. Si la originación tiene un **Asignado por defecto de la respuesta**, solo esa persona llega a la validación.
  - **Revisión pendiente**: puedes completarla, es decir, ves el botón **Completar**.

En los demás casos llegas al listado de tareas: cuando la siguiente tarea la responde el usuario, cuando está asignada a otro agente o a un grupo al que no perteneces, cuando no quedan tareas pendientes y cuando la respuesta ya está completada o cancelada. Manda la asignación: si la siguiente tarea es de otro agente, llegas al listado aunque tus permisos te permitan completarla, por ejemplo con **Cambiar estado de la Respuesta de una Tarea**.

En el destino ves el mensaje "La tarea se completó correctamente". Si completar la tarea falla, te quedas en ella y ves el error.

Al presionar **Enviar**, el botón muestra "Enviando…". Cuando el envío termina, el formulario queda deshabilitado con el aviso "Formulario enviado." y la página muestra "Buscando la siguiente tarea…" mientras calcula el destino. Si la plataforma no puede confirmar que la tarea quedó completada, vuelves a la tarea con el error "No se pudo confirmar que la tarea esté completada." y la página ya no avanza sola: sigue desde el listado de tareas.

:::tip Comportamientos esperados
- Si la siguiente tarea es tuya, llegas a ella aunque todavía no puedas actuar, por ejemplo una validación que espera las respuestas del usuario o una revisión pendiente con **Desactivar el completado manual**.
- El destino no considera las opciones de navegación del sitio, como volver a la página de resumen al completar un paso: esas opciones definen solo la experiencia del usuario.
- Si otra persona o un sistema externo completa la tarea que tienes abierta, la vista se actualiza, pero no te lleva a otro lugar.
:::

#### Verificación de agentes para servicios externos

Cuando un agente responde una tarea de Snippet de código o de Revisión pendiente, tu código puede obtener una credencial de corta vida (5 minutos) para que un servicio externo verifique que quien lo invoca es un agente autorizado sobre esa tarea y respuesta:

1. Desde el iframe de la tarea, solicita la credencial con una petición GET a la URL que retorna `getAssertionUrl()` en un snippet de código, o a la variable Liquid `assertion_url` en la **Página de contenido pendiente de revisión**. La URL tiene la forma `/admin/customers/{realm_uid}/originations/{origination_id}/submissions/{submission_id}/agent_task_forms/{step_task_id}/assertion` y acepta el parámetro opcional `audience` con el identificador del servicio destino. Haz la petición con `fetch` o `XMLHttpRequest`: el iframe le agrega la autenticación del agente a las peticiones a su mismo origen. La respuesta trae la credencial en `token` y su vencimiento en `expires_at`. Envía `token` al servicio externo.
2. El servicio externo la valida en `POST /api/admin/customers/{realm_uid}/originations/agent_assertions/introspect` (requiere API Access con el permiso **Ver Tareas de la Respuesta** en el reino, o con un permiso que lo incluya, como **Ver Respuesta Completa**). La respuesta indica `active: true` con los identificadores del agente, la respuesta, la tarea y el usuario actuado, o `active: false` si la credencial expiró o la autorización fue revocada — la validación siempre revisa el estado vigente, no solo la firma.

Cuando un agente responde un snippet de código, el código recibe además las variables Liquid `agent`, con el administrador que responde la tarea, y `assertion_url`, con la misma URL que retorna `getAssertionUrl()`.

Puedes conocer el detalle de los endpoints en la documentación Swagger de la [API](/es/platform/core/api.html).

### Lógica Condicional

La lógica condicional te permite crear flujos de trabajo más dinámicos e inteligentes. Con esta funcionalidad, puedes definir reglas para mostrar u ocultar **Pasos**, **Tareas** y **campos de tareas Input**, y para asignar tareas de agente, basándote en las respuestas proporcionadas por los usuarios o en datos existentes dentro de la respuesta. Esto te permite personalizar la experiencia del usuario, presentando solo la información relevante en cada etapa del proceso y simplificando o bifurcando la interacción. La lógica condicional te ofrece la flexibilidad de:

- **Ocultar o mostrar pasos completos:** Dirige a los usuarios a través de diferentes caminos dentro del flujo de originación según sus respuestas previas.
- **Ocultar o mostrar tareas individuales:** Dentro de un paso, puedes mostrar u ocultar tareas específicas. Esto es útil para solicitar información adicional solo cuando es necesaria.
- **Ocultar o mostrar campos de tareas Input:** Dentro de una tarea de tipo Input, puedes mostrar u ocultar campos específicos. Esto te permite omitir o solicitar datos de acuerdo a las respuestas que proporciona el usuario. 
- **Asignar tareas de agente:** Según las respuestas del usuario, asigna una tarea de agente a un agente o a un grupo específico. Revisa el detalle en [Asignar tareas con lógica condicional](#asignar-tareas-con-logica-condicional).

#### Configurar Lógica Condicional

Para configurar la lógica condicional, sigue estos pasos:

1. **Entra en el editor:** En la vista Build de una originación, presiona el botón de **Lógica condicional**.
2. **Edita la visibilidad de los elementos:** Por defecto, todos los pasos, tareas y campos estarán visibles. En la sección **Estructura**, puedes marcar como no visibles los elementos que quieras presionando el ícono del ojo.
3. **Define reglas:** En la sección **Reglas**, puedes definir las condiciones que determinarán si un elemento se muestra u oculta. Las reglas se componen de: (1) una o más condiciones evaluadas mediante  operadores **AND** y **OR** y (2) una o más acciones a ejecutar cuando las condiciones se cumplan.
   1. **Agrega una regla**: Presiona el botón **Añadir**.
   2. **Define las condiciones:** Las condiciones pueden estar basadas en:
      * **Respuestas a campos Input:** Compara la respuesta proporcionada por el usuario en un campo específico con un valor determinado. Puedes utilizar operadores como "es igual a", "no es igual a", "contiene", "es mayor que", "es menor que", etc.
      * **Completitud de un Paso o Tarea:** Evalúa si un paso o tarea fue completada. No aplica a las tareas de **Snippet de código**, que se evalúan por sus datos.
      * **Datos de un code snippet:** Compara un valor que guardó una tarea de **Snippet de código** con un valor determinado. Revisa el detalle en [Datos de un code snippet](/es/platform/customers/origination.html#datos-de-un-code-snippet).
   3. **Define las acciones:** En **Entonces**, selecciona la acción y el elemento sobre el cual se ejecutará cuando la regla se cumpla. Las acciones disponibles son **Mostrar**, **Ocultar** y **Asignar**. Para agregar otra acción a la misma regla, presiona **+ Agregar acción**. Usa los íconos **Subir** y **Bajar** para cambiar el orden de una acción y **Quitar acción** para eliminarla.
4. **Guarda los cambios:** Una vez que hayas definido tus reglas, guarda los cambios.

Cuando se cumplen las condiciones de una regla, se ejecutan todas sus acciones, en orden. Si dos acciones se contradicen, por ejemplo **Mostrar** y **Ocultar** sobre el mismo elemento, prevalece la última, tanto dentro de una misma regla como entre reglas distintas. Las reglas que ya tenías, con una sola acción, siguen funcionando igual.

:::warning Atención
Como prevalece la última acción, cambiar el orden de las reglas o de sus acciones puede cambiar qué elementos ve el usuario o a quién se asigna una tarea.
:::

:::tip Experiencia de usuario
Considera cómo la lógica condicional puede afectar la experiencia del usuario y asegúrate de que el flujo pueda ser completado con facilidad. 
:::

#### Datos de un code snippet

Una condición puede evaluar los datos que una tarea de **Snippet de código** guardó en la respuesta con la [API JSON para Code Snippets](/es/platform/customers/origination.html#api-json-para-code-snippets). Para armarla:

1. En la condición, elige la tarea de **Snippet de código**.
2. En el campo de texto que aparece junto a la tarea, escribe la clave del dato dentro de `content`, sin incluir `content`. Para un dato anidado, usa notación de puntos: `customer.monthly_income` lee `monthly_income` dentro de `customer`.
3. Elige el tipo de dato: **Texto**, **Fecha**, **Número** o **Arreglo**. Los operadores aparecen después de elegir el tipo.
4. Elige el operador y, si corresponde, indica el valor con que se compara. En **Fecha**, el valor se elige en un calendario.

Los operadores disponibles dependen del tipo:

| Tipo | Operadores |
| --- | --- |
| **Texto** | **está vacío**, **tiene algún valor**, **es igual a**, **no es igual a**, **contiene**, **no contiene**, **comienza con**, **termina con** |
| **Número** | **está vacío**, **tiene algún valor**, **es igual a**, **no es igual a**, **es menor que**, **es mayor que** |
| **Fecha** | **es igual a**, **no es igual a**, **antes de**, **después de** |
| **Arreglo** | **está vacío**, **tiene algún valor** |

Así se evalúa la condición:

- Usa el último `content` que guardó el snippet, aunque la tarea todavía no esté completada. Basta con una petición POST sin `completed`. En los flujos multiusuario, cada participante se evalúa con los datos que el snippet guardó para ese participante.
- La clave solo recorre objetos. No puedes leer un elemento de un arreglo por su posición, como `products.0`.
- El tipo tiene que coincidir con el valor guardado. **Número** solo considera números JSON, así que `"5"` guardado como texto no cuenta. **Texto** solo considera textos y **Fecha**, textos con una fecha, por ejemplo `"2026-11-17"`.
- Las comparaciones de **Texto** distinguen mayúsculas y minúsculas.
- Si la clave no existe o el valor no es del tipo elegido, la condición no se cumple con ningún operador, incluidos **está vacío**, **no es igual a** y **no contiene**. Esto es distinto de los campos Input, donde una respuesta vacía sí cumple esos operadores. Si necesitas evaluar que un dato falta, haz que el snippet guarde un valor explícito, por ejemplo un texto vacío, y usa **está vacío**.

Las condiciones se evalúan en distintos momentos según la acción:

- **Mostrar** y **Ocultar**: la visibilidad se calcula cuando el usuario avanza en el flujo o carga una tarea, con los datos que el snippet guardó hasta ese momento. Por eso, usa los datos del snippet para mostrar u ocultar los pasos y tareas que vienen después de él. Estas acciones no se aplican al paso que contiene el snippet, pero sí a las demás tareas de ese paso.
- **Asignar**: la regla se vuelve a evaluar cada vez que se guarda la respuesta del snippet, aunque la petición no complete la tarea. Como la tarea conserva la asignación aunque después las condiciones dejen de cumplirse, si el snippet guarda datos varias veces mientras el usuario responde, un valor intermedio puede disparar la asignación. Guarda valores definitivos o basa la regla en datos que no cambien mientras el usuario responde. Revisa el detalle en [Asignar tareas con lógica condicional](/es/platform/customers/origination.html#asignar-tareas-con-logica-condicional).

Además de usar sus datos en las condiciones, puedes mostrar u ocultar una tarea de **Snippet de código** con las acciones **Mostrar** y **Ocultar**, como cualquier otra tarea.

Por ejemplo, un snippet que simula planes guarda el plan que eligió el usuario con esta petición POST:

```json
{
  "content": {
    "plan": "premium",
    "customer": {
      "monthly_income": 2500000
    }
  }
}
```

Para mostrar un paso de beneficios solo a quienes eligen ese plan, márcalo como no visible en **Estructura** y crea una regla con esta condición: la tarea del snippet, la clave `plan`, el tipo **Texto**, el operador **es igual a** y el valor `premium`. En **Entonces**, elige **Mostrar** y el paso. Del mismo modo, la clave `customer.monthly_income` con el tipo **Número** y el operador **es mayor que** evalúa el dato anidado.

#### Asignar tareas con lógica condicional

La acción **Asignar** asigna una tarea de agente a un agente o a un grupo cuando se cumplen las condiciones de la regla. Te sirve, por ejemplo, para que una tarea llegue a un equipo distinto según el producto que eligió el usuario.

Para configurarla en una regla:

1. En **Entonces**, elige **Asignar**.
2. Elige la tarea. Solo puedes elegir tareas en modo agente: las de **Validación** y **Revisión pendiente**, y las **Input** y **Snippet de código** que tienen **Asignado a** en **Agente**. Las demás aparecen deshabilitadas.
3. En **Selecciona un agente o grupo**, elige un agente, un grupo o un agente dentro de un grupo.

Solo puedes elegir agentes activos que puedan ver las tareas de las respuestas del reino, por ejemplo con el permiso **Ver Tareas de la Respuesta**. Si eliges un agente dentro de un grupo, además tiene que pertenecer a ese grupo. No puedes guardar una acción **Asignar** sin tarea o sin agente o grupo: el editor muestra el aviso "Selecciona una tarea y un agente o grupo para guardar esta acción."

Si después configuras la tarea en modo **Usuario**, la acción muestra el aviso "Esta tarea no está en modo agente. La acción no tendrá efecto hasta que la tarea se configure en modo agente." y la plataforma la ignora mientras la tarea siga en ese modo.

Así se aplica la asignación:

- La regla asigna la tarea cuando sus condiciones pasan de no cumplirse a cumplirse. Si después dejan de cumplirse, la tarea conserva la asignación, y si vuelven a cumplirse, la regla la asigna otra vez.
- Si varias acciones **Asignar** apuntan a la misma tarea, prevalece la última.
- Si el agente o el grupo de la acción ya no es válido, porque el agente está inactivo o suspendido, perdió el permiso, ya no pertenece al grupo o fue eliminado, la plataforma ignora esa acción y aplica la acción **Asignar** válida anterior. Si no queda ninguna, la tarea vuelve a la asignación por defecto de [Tareas respondidas por agentes](#tareas-respondidas-por-agentes).
- Una reasignación manual hecha después de que la regla asignó la tarea se mantiene. Si la regla vuelve a dispararse, su asignación reemplaza a la manual.
- La regla puede asignar una tarea a la que el usuario todavía no llega. La respuesta queda visible para el agente o el grupo desde que se dispara la regla, y la asignación se mantiene cuando el flujo llega a la tarea.
- El correo al asignado se envía cuando el flujo llega a la tarea, no cuando se dispara la regla. Si la tarea ya estaba en curso y la regla la reasigna, el nuevo asignado recibe el correo igual que en una reasignación manual.
- Una tarea asignada por una regla se comporta como cualquier tarea de agente: el usuario no puede avanzar hasta que el agente la complete. Si el usuario retoma el flujo, vuelve a la primera tarea que no completó.
- La regla no cambia tareas ya completadas ni tareas que la lógica condicional le oculta al usuario. En los flujos multiusuario, la regla se evalúa con las respuestas de cada participante y solo asigna las tareas que le corresponden a ese participante.
- Editar una regla no cambia las respuestas en las que ya se ejecutó: conservan la asignación que hizo, y la configuración nueva se aplica cuando la regla se dispare de nuevo.
- La asignación automática que ocurre al llegar a la tarea no reemplaza la que hizo una regla.
- Las asignaciones que hace una regla no quedan en los logs de actividad.

:::warning Atención
Si consumes la API de administración de originaciones, ten en cuenta que cada regla ahora tiene `targets`, una lista ordenada de acciones, en lugar de `target`. Al guardar, la API sigue aceptando `target`, pero siempre responde con `targets`, y una originación sin reglas responde `rules: []`. La acción **Asignar** se envía como un target con `action: assign`. Revisa el detalle en la documentación Swagger de la [API](/es/platform/core/api.html).
:::

### Probar la originación en vista previa

Con el botón **Vista previa** (ícono de ojo) del encabezado de la originación puedes recorrer el flujo como lo haría un usuario. El botón abre la página de originación en la vista previa del sitio con la versión en edición de la originación, así que puedes probar tus cambios antes de publicarlos. Está disponible cuando la originación tiene una página vinculada.

Las respuestas que creas en la vista previa son de prueba y quedan aparte de las reales:

- No aparecen en el listado de **Respuestas** de la originación.
- No cuentan en [Insights](/es/platform/insights/origination.html) ni en los [filtros de originación](/es/platform/customers/segments.html#filtros-de-originacion) de los segmentos.

:::warning Eliminación de las respuestas de prueba
Las respuestas de prueba se eliminan sin aviso en dos casos: al publicar la originación y, una vez por semana, las que llevan más de 7 días sin cambios.
:::

### Publicar cambios con respuestas en curso

Puedes publicar una nueva versión del flujo aunque haya usuarios respondiéndolo. La publicación, inmediata o programada, no los interrumpe: siguen avanzando y guardando mientras se publica. La excepción son los cambios de vencimiento: si la cancelación automática está activa, publicarlos puede cancelar las respuestas que queden vencidas. Revisa [Configurar el vencimiento](#configurar-el-vencimiento).

La versión que usa cada respuesta depende de su [estado](#ciclo-de-vida-de-una-respuesta):

- **No Iniciada** y **Pendiente**: usan siempre la última versión publicada, así que el usuario ve los cambios la próxima vez que carga una página del flujo.
- **Completada** y **Cancelada**: conservan la versión con la que se cerraron, y los cambios que publiques después no las modifican.

En las respuestas en curso, lo que el usuario ya respondió se conserva. Esto es lo que pasa según el cambio que publiques:

| Cambio | Qué pasa en las respuestas en curso |
|---|---|
| Agregas una tarea | Queda pendiente y el progreso se recalcula. Con **Pasos ordenados**, al retomar el flujo el usuario llega a la primera tarea que le falta, aunque la nueva esté antes de la tarea en la que iba. Con **Pasos no ordenados**, primero sigue con las tareas pendientes que le quedan más adelante en el paso en el que iba. |
| Agregas una pregunta a una tarea | La pregunta aparece vacía. Si el usuario ya había completado la tarea, sigue completada, aunque la pregunta nueva sea obligatoria. |
| Mueves una tarea a otro paso | La tarea conserva sus respuestas y su estado. Si además cambias su **Identificador** en el mismo guardado, la plataforma la trata como una tarea nueva. |
| Eliminas una tarea o una pregunta | Lo que el usuario respondió en ella deja de mostrarse en el flujo, en las pestañas **Tareas**, **Campos** y **Documentos** de la respuesta, en las respuestas que entregan las API y en Liquid, y la tarea eliminada deja de contar en el progreso. Publicar no borra esos datos, y la pestaña **Actividad** conserva el registro de lo que el usuario envió. Si más adelante vuelves a crear la tarea o la pregunta, es una nueva y empieza vacía. |
| Eliminas una alternativa y la vuelves a crear con el mismo texto | Sigue seleccionada para quienes la habían elegido. |
| Eliminas una tarea de [invitación](#invitacion) | Sus invitaciones dejan de ser válidas y los invitados pierden el acceso que les daban, aunque ya hubieran completado sus tareas. Si un invitado tiene otra invitación vigente en la misma respuesta, conserva el acceso a las tareas de esa invitación. Las tareas que estaban reservadas para los invitados pasan a mostrarse al usuario principal. |

Las revisiones de las tareas de [validación](#validacion) y las invitaciones de las tareas que siguen en el flujo se mantienen: el agente no tiene que volver a revisar lo que ya aprobó, y las invitaciones que ya enviaste siguen funcionando.

Si un usuario tenía abierto el formulario de una tarea cuando publicaste, puede guardarlo igual si la tarea sigue en el flujo, y se conserva lo que respondió en las preguntas que no eliminaste. Si agregaste una pregunta obligatoria, tiene que responderla para completar la tarea.

:::tip Pedir un dato nuevo a quienes ya completaron una tarea
Agrega la pregunta en una tarea nueva. Si la agregas en la tarea que ya completaron, la plataforma no les pide volver a ella. La tarea nueva no llega a las respuestas **Completada** o **Cancelada**, ni a los invitados que ya terminaron sus tareas.
:::

:::warning Despublicar cancela las respuestas en curso
Para cambiar un flujo no necesitas despublicarlo. Al despublicar una originación, la plataforma cancela en segundo plano todas sus respuestas **No Iniciada** y **Pendiente**, y volver a publicarla no las recupera. Al presionar **Despublicar**, te pide confirmar con el mensaje **Esta acción cancelará todas las respuestas en curso**. Si programas la despublicación, las respuestas se cancelan cuando se ejecuta.
:::

Si alguien publica o programa la originación mientras editas el flujo en otra ventana, al guardar aparece el aviso **Desafortunadamente, este elemento fue modificado por otro usuario desde que lo abriste.** y tus cambios no se guardan. Presiona **Cancelar** para volver y respaldar tus cambios, y después recarga la página para editar la nueva versión.

:::tip Versiones anteriores a 10.2.4
Hasta la versión 10.2.3, los usuarios no podían guardar sus respuestas mientras se publicaba la originación.
:::

### Editar configuración de la originación

Al seleccionar la opción **Editar** en el menú contextual de tu originación puedes editar sus propiedades.

- **Nombre**: Define el nombre de la originación, visible para los usuarios en la interfaz.
- **Identificador**: Aparece bloqueado con un candado. Para modificarlo, presiona el candado y confirma la advertencia **Desbloquear campo identificador**: cambiar el identificador cambia la URL de la originación y rompe las referencias a ella desde sistemas externos o mediante el SDK de Liquid. Cambiar el **Nombre** no lo modifica.
- **Descripción**: Incluye un breve texto explicativo sobre el propósito de la originación.
- **Mensaje de completado**: Es el mensaje que aparecerá al usuario al finalizar el proceso de originación.
- **Asignar cada respuesta a quien crea su invitación**: Viene desactivada. Al activarla, cada respuesta que se crea con una invitación, desde el botón [**Invitar**](#invitar-usuarios) o por la API, queda asignada al administrador que crea la invitación, salvo que este elija a otra persona o la deje sin asignar. Tiene prioridad sobre el **Asignado por defecto de la respuesta**. Revisa el detalle en [Asignar la respuesta a quien invita](#asignar-la-respuesta-a-quien-invita).
- **Asignado por defecto de la respuesta**: Especifica el administrador o grupo de administradores que será asignado automáticamente a cada nueva respuesta. Al seleccionar un grupo, puedes usar la opción **Asignar a todo el grupo** o elegir un usuario específico dentro de él. Si activas **Asignar cada respuesta a quien crea su invitación**, solo se usa para las respuestas que no vienen de una invitación, por ejemplo las que el usuario inicia desde el sitio.
- **Vence en**: Establece el plazo de vencimiento de cada respuesta y desde cuándo se cuenta. Revisa el detalle en [Configurar el vencimiento](#configurar-el-vencimiento).
- **Cancelar automáticamente las respuestas que excedan la fecha de vencimiento**: Disponible solo si configuraste un vencimiento. Al activar esta opción, las respuestas en estado **Pendiente** que superen su fecha de vencimiento se cancelan automáticamente.
- **Reglas de completado**:  Define el comportamiento de completado para cada respuesta.
- **Reglas de cancelación**: Define quién puede cancelar una respuesta desde la página de originación:
  - **Cualquiera puede cancelar la respuesta**: Opción por defecto.
  - **Solo los administradores pueden cancelar la respuesta**: El botón **Cancelar** deja de mostrarse al usuario en la página de originación y la cancelación queda disponible solo para los administradores.
- **Privacidad**: Permite restringir el acceso al flujo de originación a ciertos segmentos de usuarios predefinidos.

:::tip Cancelación automática por vencimiento
La cancelación automática se ejecuta en un proceso en segundo plano, así que la respuesta se cancela hasta una hora después de su fecha de vencimiento. Funciona igual con cualquiera de los disparadores del vencimiento, solo cancela respuestas en estado **Pendiente** y registra **Auto-cancelada por vencimiento** como razón de cancelación, visible en los detalles de la respuesta.
:::

#### Configurar el vencimiento

En la sección **Vence en**, marca la casilla **Marcar una respuesta como vencida después** y completa:

- **Meses**, **Días** y **Horas**: La duración del plazo. Puedes combinar los tres, por ejemplo 1 mes, 3 días y 2 horas, y la suma tiene que ser mayor que 0. Un mes es un mes calendario, no un bloque de 30 días.
- **Contar el plazo desde**: El disparador desde el que se cuenta la duración:
  - **El inicio de la respuesta**: Opción por defecto. El plazo parte cuando la respuesta pasa a **Pendiente**, es decir, en su fecha **Comenzó el**.
  - **La finalización de una tarea**: El plazo parte cuando el usuario principal completa la tarea que eliges en **Tarea**. El selector muestra todas las tareas del flujo como `Paso › Tarea`. Si la tarea se reabre y se vuelve a completar, el plazo se cuenta desde la última vez que se completó. Si eliges una tarea que no se muestra al usuario principal, la pantalla te advierte que, si esa tarea nunca se completa, la respuesta queda sin vencimiento.
  - **El valor de un campo de fecha**: El plazo parte en la fecha respondida en el campo que eliges en **Campo de fecha**. El selector muestra como `Tarea › Pregunta` las preguntas de tipo fecha de primer nivel de las tareas de input; las que están dentro de un grupo no aparecen. Si el campo no tiene hora, el plazo parte a las 00:00 de esa fecha en la zona horaria de la cuenta. Si varios participantes responden el campo, manda la respuesta del usuario principal, y si la respuesta cambia, la fecha de vencimiento se recalcula.

Si la duración incluye horas, la fecha de vencimiento se muestra con su hora en el listado y en el detalle de la respuesta.

Mientras el disparador no ocurre, la respuesta queda **Sin vencimiento**: no tiene fecha límite y no se cancela automáticamente. No hay un disparador de respaldo, así que si eliges una tarea o un campo que nunca se responde, por ejemplo porque la [lógica condicional](#logica-condicional) lo oculta, esa respuesta nunca vence.

La tarea o la pregunta que usas como disparador no se pueden eliminar, ni tampoco el paso que las contiene. La pregunta tampoco se puede mover a un grupo ni cambiar de tipo. Si lo intentas, al guardar el flujo la plataforma te avisa que primero tienes que cambiar la regla de vencimiento.

Al publicar una versión que cambia la duración o el disparador, o que activa o desactiva el vencimiento, la plataforma recalcula en segundo plano la fecha de vencimiento de las respuestas **Pendiente**, sin cambiar su estado. Si solo cambió la duración, el plazo se sigue contando desde el mismo momento; si cambió el disparador, se vuelve a buscar en cada respuesta. Si desactivas el vencimiento, las respuestas quedan sin fecha límite.

Si la cancelación automática está activa y el cambio deja respuestas pendientes ya vencidas, antes de publicar la plataforma te indica cuántas se cancelarán y te pide confirmar con **¿Publicar de todas formas?**. Las respuestas se cancelan en la siguiente ejecución de la cancelación automática. Si programas la publicación, el conteo corresponde a las respuestas que estarían vencidas hoy, y se cancelan las que estén vencidas al momento de publicarse.

:::warning Atención con los vencimientos en semanas y en meses
Las originaciones que tenían el vencimiento en semanas lo tienen ahora en días, a razón de 7 días por semana. Las que lo tenían en meses ahora cuentan meses calendario en lugar de 30 días, así que la fecha de vencimiento de sus respuestas puede moverse varios días: la diferencia depende de la fecha del disparador y de la cantidad de meses. Por ejemplo, 12 meses desde el 1 de enero de 2026 vencían el 27 de diciembre de 2026 y ahora vencen el 1 de enero de 2027.
:::

#### Roles

En la edición de la originación encontrarás la sección **Roles**, donde defines los roles que usarán las [tareas de invitación](#invitacion) de los flujos multiusuario. Para crear un rol, presiona el botón **Agregar Rol** y completa:

- **Nombre**: El nombre del rol, único dentro de la originación.
- **Requiere invitaciones**: Si está activo, el usuario principal debe invitar al menos a una persona para completar la tarea de invitación que use este rol.
- **Puede ser asumido por el usuario principal**: Si está activo, el propio usuario principal aparece en la lista de personas a invitar de la tarea, identificado como **Tú**, y puede tomar el rol él mismo. Esa invitación no envía correo: queda aceptada al instante y se completa apenas termine las tareas objetivo. Si está desactivado y se intenta invitar al titular de la respuesta, la plataforma responde **No puedes invitar al propietario de la submission**.
- **Número máximo de usuarios**: La cantidad máxima de usuarios que pueden tener este rol en una misma respuesta. Viene en 1 y acepta hasta 100. Es el valor que limita cuántas invitaciones activas admite la tarea de invitación que usa el rol; al alcanzarlo, el formulario de invitación se bloquea con el mensaje **No se pueden enviar más invitaciones, esta tarea está completada o ha alcanzado el número máximo de invitaciones permitidas**.

Puedes editar o eliminar los roles desde la misma sección. Como cada rol solo puede usarse en una tarea de invitación, si todos los roles de la originación ya están tomados el tipo **Invitación** aparece deshabilitado al agregar una tarea, con el aviso **No hay roles disponibles para asignar a esta tarea.** Para crear otra tarea de invitación tienes que agregar antes un rol nuevo.

#### Eliminar originación

Si necesitas eliminar una originación de forma permanente:

1. Si la originación está publicada, despublícala.
2. En el menú de acciones (⋮) de la originación, selecciona **Archivar**.
3. En el mismo menú, selecciona **Borrar**. La opción solo se habilita cuando la originación está archivada.
4. En el modal **Eliminar originación**, escribe el nombre de la originación en **Nombre de la originación** y presiona **Borrar**.

La originación no puede tener respuestas en estado **Pendiente** ni **Completada**: si las tiene, la plataforma rechaza la eliminación con el mensaje **No puedes eliminar una originación con respuestas**. Antes, [cancélalas](/es/platform/customers/origination.html#cancelar-respuesta) o [elimínalas](/es/platform/customers/origination.html#eliminar-respuesta). Las respuestas **No Iniciada** y **Cancelada** se eliminan junto con la originación.

:::danger Peligro
Este proceso es irreversible.
:::

### Ciclo de vida de una respuesta

Cada respuesta a una originación tiene un estado que refleja su avance en el flujo. Lo ves en la columna **Estado** del listado de respuestas, en el [filtro por estado](/es/platform/customers/origination.html#filtrar-respuestas) y en la sección **Detalles** de la respuesta.

- **No Iniciada**: La respuesta ya existe, pero todavía no se guardó ninguna respuesta a sus tareas y no tiene fecha de inicio.
- **Pendiente**: La respuesta está en curso. Es el único estado en el que se puede seguir respondiendo el flujo.
- **Completada**: El flujo terminó. La fecha queda registrada en **Completada el**.
- **Cancelada**: La respuesta se detuvo definitivamente. La fecha queda registrada en **Cancelada el**, junto con la **Razón de cancelación**.

Las transiciones entre estados son las siguientes:

| Transición | Cuándo ocurre |
|---|---|
| No Iniciada → Pendiente | Al guardarse la primera respuesta a una de sus tareas. En ese momento se registra la fecha de inicio en **Comenzó el**. |
| Pendiente → Completada | De forma automática, cuando ya no quedan tareas visibles por responder, o de forma manual con el botón **Completar** cuando las **Reglas de completado** de la originación piden completado manual. |
| No Iniciada, Pendiente o Completada → Cancelada | Al [cancelar la respuesta](/es/platform/customers/origination.html#cancelar-respuesta) o al cancelarse automáticamente por vencimiento. Las respuestas **No Iniciada** y **Pendiente** también se cancelan al [despublicar la originación](#publicar-cambios-con-respuestas-en-curso). |

**Cancelada** es un estado final y no tiene vuelta atrás. **Completada** tampoco regresa a **Pendiente**, ni siquiera al [reabrir una de sus tareas](/es/platform/customers/origination.html#reabrir-tareas-de-una-respuesta): mientras la respuesta esté **Completada** o **Cancelada**, la plataforma rechaza cualquier cambio sobre sus tareas y sus invitaciones.

:::warning Atención con las respuestas en estado No Iniciada
Una respuesta nace **No Iniciada** y solo pasa a **Pendiente** cuando alguien guarda su primera tarea, así que las respuestas creadas desde el panel o por invitación se quedan ahí hasta que el usuario entre al flujo. Las tarjetas **Pendientes**, **Completadas** y **Canceladas** del resumen no las cuentan, y en Liquid el filtro [`by_status`](/es/platform/channels/liquid-markup/filters.html#by-status) tampoco las alcanza. Para encontrarlas, usa el filtro **Estado** del listado de respuestas.
:::

#### Estados de las respuestas a tareas

Además del estado de la respuesta completa, cada respuesta a una tarea lleva su propio estado, con sus propias fechas de inicio y de completado:

- **No iniciada**: La tarea todavía no tiene ninguna respuesta guardada.
- **Pendiente**: La tarea se abrió y tiene una respuesta guardada, pero no está terminada.
- **Completada**: La tarea se dio por terminada, ya sea por el usuario, por el agente asignado o de forma automática.

Una tarea **Completada** puede volver a **Pendiente** al [reabrirla](/es/platform/customers/origination.html#reabrir-tareas-de-una-respuesta), lo que borra su fecha de completado y deja el registro correspondiente en la pestaña **Actividad** de la respuesta. La reapertura de una tarea no cambia el estado de la respuesta completa.

En la pestaña **Tareas** de la respuesta, la plataforma muestra cada tarea como **Completada** o **Pendiente**, sin distinguir las **No iniciada**. El estado exacto lo obtienes en `task_response.status` desde [Liquid](/es/platform/channels/liquid-markup/objects.html#tipos-de-respuesta-de-tareas) y desde la [API de administración](/es/platform/core/api.html).

:::tip Tip
Una plantilla o un reporte que solo pregunten por `completed` no distinguen una tarea que nadie abrió de una que quedó a medio responder. Si necesitas esa diferencia, compara contra los tres valores `not_started`, `pending` y `completed`.
:::

### Vencimiento de las respuestas

Cuando la originación tiene configurado **Vence en**, cada respuesta lleva además un estado de vencimiento, independiente de su [estado en el flujo](/es/platform/customers/origination.html#ciclo-de-vida-de-una-respuesta):

- **A tiempo**: Todavía no se consume el 75% del plazo.
- **Vence pronto**: Ya se consumió el 75% del plazo, pero la fecha límite aún no pasa.
- **Vencido**: La fecha límite ya pasó.

El plazo se cuenta desde el disparador configurado en la originación: el inicio de la respuesta, la finalización de una tarea o la fecha respondida en un campo de fecha del flujo. Revisa cómo se configura en [Configurar el vencimiento](#configurar-el-vencimiento). El estado de vencimiento solo aplica a las respuestas **Pendiente**: al completarse o cancelarse, la respuesta deja de mostrarlo.

En el listado de respuestas, la columna **Vence en** muestra la fecha límite seguida de la etiqueta entre paréntesis, por ejemplo `22/02/2026 (Vence pronto)`. Si la respuesta todavía no arranca, muestra **No iniciado**; si ya arrancó pero el disparador todavía no ocurre, muestra **Sin vencimiento**, y cuando no corresponde una fecha límite muestra `--`. El campo **Vence en** de la pestaña **Detalles** de la respuesta muestra lo mismo. Una respuesta **Sin vencimiento** cuenta como **A tiempo** en el filtro y en el resumen de la originación.

Puedes extender el plazo de una respuesta concreta agregándole días adicionales con el parámetro `due_extension_days` del endpoint de actualización de respuestas de la [API de administración](/es/platform/core/api.html). Los días se suman a la fecha de vencimiento calculada y desplazan tanto la fecha límite como el umbral de **Vence pronto**, y el cambio queda registrado en la actividad de la respuesta.

:::tip Actualización del estado de vencimiento
El estado de vencimiento se recalcula en un proceso en segundo plano que corre cada hora, así que una respuesta puede tardar hasta una hora en aparecer como **Vence pronto** o **Vencido**. Extender el plazo de una respuesta sí recalcula su estado de inmediato. Si cambias la zona horaria de la cuenta, la plataforma recalcula la fecha de vencimiento de las respuestas pendientes cuyo disparador es un campo de fecha sin hora.
:::

### Ver detalles de una originación

Al acceder a una originación específica, puedes visualizar métricas y datos relevantes en función de la vista que selecciones. Estas vistas te permiten analizar y gestionar de manera eficiente la información asociada con la originación.

- **Resumen**: Presenta un panorama general de las métricas principales asociadas a la originación, proporcionando una visión rápida del rendimiento y progreso.
- **Respuestas**: Muestra un listado detallado de todas las respuestas realizadas dentro de esta originación. Es ideal para revisar el historial y el estado de cada solicitud.
- **Asignados**: Proporciona un listado de las personas asignadas a esta originación, junto con sus métricas de gestión, lo que facilita el seguimiento del desempeño y la carga de trabajo.

### Resumen de Originación

La vista resumen de una originación te ofrece un resumen de las métricas clave relacionadas con el rendimiento y estado de las solicitudes en el flujo. Esta información es útil para comprender el progreso general y realizar un seguimiento efectivo.

- **Pendientes**: Muestra el número total de solicitudes enviadas que aún no han sido completadas.
- **Completadas**: Indica la cantidad de solicitudes que han finalizado exitosamente el flujo de originación.
- **Canceladas**: Refleja las solicitudes que han sido canceladas por el usuario o el administrador.
- **Total**: Representa el número total de solicitudes, incluyendo las pendientes, completadas y canceladas.

El **Total** cuenta también las respuestas **No Iniciada**, que no tienen tarjeta propia: si la suma de las otras tres no cuadra con el total, la diferencia son las respuestas que se crearon y nunca se iniciaron.

Debajo de las tarjetas, un gráfico de distribución reparte las respuestas en cinco categorías que combinan el [estado de la respuesta](/es/platform/customers/origination.html#ciclo-de-vida-de-una-respuesta) con su [estado de vencimiento](/es/platform/customers/origination.html#vencimiento-de-las-respuestas): **No iniciado**, **A tiempo**, **Vence pronto**, **Vencido** y **Completada**. **No iniciado** agrupa las respuestas **No Iniciada**, y las **Pendiente** se reparten entre **A tiempo**, **Vence pronto** y **Vencido**; si la originación no tiene **Vence en** configurado, todas quedan en **A tiempo**. Las **Cancelada** no aparecen en el gráfico.

Junto al gráfico, el **Tiempo promedio de completado** muestra cuánto tardan en promedio las respuestas completadas de esta originación.

### Gestión de Respuestas

La vista de respuestas te permite revisar y administrar individualmente el estado e información de cada respuesta a esta originación. Puedes seleccionar una respuesta específica para acceder a sus detalles y gestionar sus elementos clave.

En la vista de detalles, encontrarás las siguientes secciones principales:

- **Detalles**: Información general de la respuesta, como el nombre, descripción y estado actual.
- **Tareas**: Listado de tareas asociadas al flujo de originación, junto con su estado de avance.
- **Campos**: Campos configurados en el flujo para recopilar información del usuario.
- **Documentos**: Archivos subidos por los usuarios o necesarios para el proceso de originación.
- **Firmas**: Seguimiento de las firmas digitales recolectadas durante el flujo.
- **Verificación de Identidad**: Resultado de la verificación de identidad del usuario cuando el flujo la incluye.
- **Validaciones**: Validaciones realizadas por los administradores para autorizar el progreso.
- **Actividad**: Registro de actividades y cambios realizados en la respuesta, útil para seguimiento y auditoría. Tiene dos vistas:
  - **Administrador**: Los registros de actividad de la respuesta, que puedes acotar con el filtro **Tipo**. El filtro ofrece solo los tipos presentes en esa respuesta. Si el flujo usa una tarea de Verificación de Identidad con la integración **NAAT.TECH**, los errores que el proveedor devuelve en el navegador durante la captura del documento o la verificación de vida quedan registrados aquí con el tipo **Error de NAAT.TECH en verificación de identidad**. Te sirven para diagnosticar por qué el usuario no pudo completar la verificación.
  - **Usuario**: Los eventos que genera el usuario final al avanzar en la respuesta.

Esta estructura te brinda una visión integral y detallada de cada respuesta, permitiéndote gestionar de manera efectiva todos los aspectos relacionados con las respuestas.

En las respuestas multiusuario, las pestañas **Tareas**, **Campos** y **Validaciones** incluyen un selector, **Viendo tareas de** en las dos primeras y **Viendo validaciones de** en la última, que te permite alternar entre el **Usuario Principal** y cada usuario invitado para revisar el avance individual de sus tareas.

:::tip Tip
Desde la vista de una respuesta en el menú de acciones (identificado con …) se puede [impersonar](/es/platform/customers/users) al usuario para ayudarlo a contestar la originación. Esto depende de los roles del usuario
:::

:::tip Alcance por segmentos
Si tu acceso al reino está [restringido por segmentos](/es/platform/customers/settings.html#restringir-el-alcance-con-segmentos), solo verás las respuestas de los usuarios de tu alcance. Las respuestas que tengas asignadas siguen visibles y operables aunque el usuario pertenezca a segmentos fuera de tu alcance.
:::

#### Permisos de visibilidad de las respuestas

Los permisos del rol deciden qué respuestas ve un miembro del equipo y cuánto ve de cada una. En los permisos de Customers del rol hay cuatro que funcionan por niveles:

- **Listar Respuestas Asignadas**: en el listado ve solo las respuestas que tiene asignadas y, al abrir una, solo la sección **Detalles**.
- **Listar Todas las Respuestas**: ve todas las respuestas, no solo las que tiene asignadas. Incluye **Listar Respuestas Asignadas**.
- **Ver Tareas de la Respuesta**: agrega la sección **Tareas**, con la posibilidad de asignar y completar tareas y de aprobar o rechazar validaciones. Incluye **Listar Respuestas Asignadas**.
- **Ver Respuesta Completa**: agrega las secciones restantes, **Campos**, **Documentos**, **Firmas**, **Verificación de Identidad**, **Validaciones** y **Actividad**. Incluye **Ver Tareas de la Respuesta**.

Al marcar un permiso, la plataforma marca también los que ese permiso incluye. Las secciones que el rol no puede ver no aparecen en el menú de la respuesta.

Los permisos de acción se apoyan en esos niveles: **Editar Respuestas** requiere **Ver Respuesta Completa**; **Asignar Respuestas** requiere **Listar Todas las Respuestas**; **Eliminar Respuestas** y **Completar Respuestas** requieren **Listar Respuestas Asignadas**.

:::tip Tip
**Iniciar Respuestas** es independiente de los permisos de visibilidad: un rol puede crear respuestas en nombre de un usuario sin ver el listado completo ni el detalle.
:::

:::warning Atención
Los roles que ya tenías conservan el acceso que tenían: los que veían el detalle completo mantienen **Ver Respuesta Completa**, y los que tenían **Iniciar Respuestas** mantienen además **Asignar Respuestas** y **Listar Todas las Respuestas**. Los niveles separados aplican cuando edites el rol.
:::

#### Buscar respuestas

El listado de respuestas incluye una caja de búsqueda que te permite encontrar respuestas por los datos del usuario, los valores de sus campos personalizados, las respuestas ingresadas en los campos del flujo y el contenido de las tareas.

Las respuestas de los campos del flujo y el contenido de las tareas solo se buscan si tu rol tiene **Ver Tareas de la Respuesta** o un permiso que lo incluya, como **Ver Respuesta Completa**. Sin ese permiso, la búsqueda encuentra respuestas solo por los datos del usuario, sus identificadores y los valores de sus campos personalizados, y las claves de preguntas del flujo no buscan en las respuestas.

La búsqueda requiere un mínimo de 3 caracteres, no distingue mayúsculas ni acentos y encuentra coincidencias parciales. Por ejemplo, `lau` encuentra a "Claudio" y `perez` encuentra a "Pérez". Las claves `id` y `uuid` son la excepción y se explican más abajo.

Puedes buscar de dos formas, que además puedes combinar en una misma consulta:

- **Texto libre**: Escribe uno o más términos y la búsqueda los encontrará en los datos del usuario, los valores de sus campos personalizados, las respuestas ingresadas en los campos del flujo y el contenido de las tareas. Si escribes varios términos, basta que coincida uno para que la respuesta aparezca, y primero se muestran las que mejor coinciden.
- **Pares clave=valor**: Escribe la clave de un campo seguida de `=` y el valor a buscar para acotar la búsqueda a ese campo específico.

Las claves disponibles para los pares `clave=valor` son:

- **Datos del usuario**: `first_name`, `last_name`, `second_last_name`, `email` y `username`.
- **Identificadores**: `id` y `uuid`. Estas dos no se comportan como el resto: cada una busca en dos lugares a la vez y no admite coincidencias parciales. Se explican en [Buscar por identificador](/es/platform/customers/origination.html#buscar-por-identificador).
- **Campos personalizados del usuario**: La clave del campo personalizado, con o sin el prefijo `_ucf_`. Por ejemplo, `pais=Chile` y `_ucf_pais=Chile` son equivalentes.
- **Preguntas del flujo**: El identificador de la pregunta definido en el flujo de originación. Por ejemplo, `rut=18301757`.

Al usar pares `clave=valor` ten en cuenta lo siguiente:

- La clave debe escribirse completa, mientras que el valor sí admite coincidencias parciales. Las claves `id` y `uuid` son la excepción: no admiten coincidencias parciales.
- Para buscar un valor con espacios, enciérralo entre comillas dobles. Por ejemplo, `first_name="Jean Pierre"`. Las comillas solo sirven dentro de un par: en el texto libre no arman una frase, así que `"crédito hipotecario"` se busca igual que `crédito hipotecario` y basta que coincida una de las dos palabras.
- Los pares se combinan entre sí y con el texto libre: para aparecer en los resultados, una respuesta debe cumplir todos los pares de la consulta y, si además escribes texto libre, coincidir con al menos uno de sus términos.
- Si la clave no existe o el valor está vacío, el término se busca como texto libre sin generar errores.

Algunos ejemplos de búsquedas:

| Búsqueda | Resultado |
|---|---|
| `Claudio` | Respuestas cuyo usuario o contenido incluye "Claudio". |
| `first_name=Claudio` | Respuestas cuyo usuario contiene "Claudio" en su nombre. |
| `pais=Chile` | Respuestas cuyo usuario tiene "Chile" en el campo personalizado `pais`. |
| `rut=18301757` | Respuestas donde la pregunta con identificador `rut` contiene "18301757". |
| `first_name="Jean Pierre"` | Respuestas cuyo usuario contiene "Jean Pierre" en su nombre. |
| `pais=Chile rut=18301757 hipotecario` | Respuestas que cumplen las tres condiciones a la vez. |
| `id=42` | La respuesta cuyo id es 42 y, además, todas las respuestas del usuario cuyo id es 42. |

##### Buscar por identificador

Las claves `id` y `uuid` son distintas del resto: cada una busca **en dos lugares a la vez** y basta que coincida uno de los dos para que la respuesta aparezca en los resultados.

| Clave  | Dónde busca                                        |
|--------|----------------------------------------------------|
| `id`   | El id del usuario **o** el id de la respuesta.     |
| `uuid` | El uuid del usuario **o** el uuid de la respuesta. |

La consecuencia práctica es que un mismo valor puede traer resultados de dos orígenes distintos. Por ejemplo, `id=42` devuelve la respuesta cuyo id es 42 y, además, todas las respuestas del usuario cuyo id es 42, aunque no tengan ninguna relación entre sí. Si lo que buscas es una respuesta puntual, revisa la columna del usuario para descartar las que llegaron por la otra vía.

Ninguna de las dos admite coincidencias parciales, a diferencia del resto de la búsqueda:

- `uuid` distingue además mayúsculas de minúsculas. Copia el identificador completo tal como aparece en la plataforma: la mitad de un uuid no devuelve nada.
- `id` se interpreta como un número entero y solo conserva los dígitos iniciales del valor. Escríbelo únicamente con dígitos: `id=18.301.757` busca la respuesta con id `18`, y `id=abc` no devuelve resultados. En ninguno de los dos casos aparece un aviso.

Si pegas un uuid en la caja sin la clave, la búsqueda lo trata como texto libre y solo encuentra la respuesta con ese uuid, no las del usuario con ese uuid. Para lo segundo tienes que escribir `uuid=`.

:::tip Actualización de los resultados
Los cambios recientes en una respuesta pueden tardar unos segundos en reflejarse en los resultados de la búsqueda. Los cambios en los datos del usuario, en los valores de sus campos personalizados y en los segmentos se reflejan de forma diferida.
:::

#### Filtrar respuestas

Además de la búsqueda, puedes acotar el listado de respuestas con los siguientes filtros, combinables entre sí y con la búsqueda:

- **Rango de fechas**: Filtra por la fecha de creación de la respuesta.
- **Estado**: Filtra por el estado actual de la respuesta: **No Iniciada**, **Pendiente**, **Completada** o **Cancelada**.
- **Asignado**: Muestra las respuestas asignadas al administrador seleccionado.
- **Segmento**: Muestra las respuestas de los usuarios que pertenecen al [segmento](/es/platform/customers/segments.html) seleccionado.
- **Tarea actual**: Muestra las respuestas que van en la tarea seleccionada. Revisa [Filtrar por la tarea actual](/es/platform/customers/origination.html#filtrar-por-la-tarea-actual).

##### Filtrar por la tarea actual

El filtro **Tarea actual** te sirve para encontrar juntas las respuestas que están detenidas en un mismo punto del flujo, por ejemplo las que esperan una validación. Sus opciones son las tareas de la versión publicada de la originación, en el orden del flujo y con el nombre del paso antes del de la tarea, como `Cierre · Revisión`. Si la originación nunca se publicó, el filtro no aparece.

La tarea actual es aquella en la que va el flujo del usuario principal de la respuesta. Puede ser una tarea que resuelve un administrador, como una validación. Al filtrar, ten en cuenta lo siguiente:

- Solo se muestran respuestas **No Iniciada** y **Pendiente**. Si lo combinas con el estado **Completada** o **Cancelada**, el listado queda vacío.
- Una respuesta que ya pasó por la tarea y hoy va en otra no aparece.
- En las respuestas multiusuario cuenta el avance del usuario principal, no el de los usuarios invitados.
- También aparecen las respuestas que empezaron con una versión anterior de la originación, siempre que la tarea siga en el flujo.
- Si la originación usa **Pasos no ordenados**, el usuario puede avanzar en otras tareas mientras una sigue pendiente, por ejemplo una validación. En ese caso, la respuesta aparece en la tarea en la que va y no en la que quedó pendiente.
- Si ya se respondieron todas las tareas y la respuesta espera que la completes de forma manual, aparece en la última tarea del flujo.
- La tarea actual se actualiza cuando se guarda una tarea, no al publicar. Si publicas una versión sin la tarea en la que iba una respuesta, esa respuesta no aparece con ninguna opción del filtro hasta que se guarde otra tarea. Búscala sin el filtro.

En la [API de administración](/es/platform/core/api.html), usa el parámetro `current_task` con el UUID de la tarea, que es el mismo en todas las versiones de la originación. Lo obtienes en `steps[].tasks[].uuid` al consultar la originación con `GET /api/admin/customers/{realm_uid}/originations/{id}`, que devuelve la versión en edición y puede incluir tareas que todavía no publicas.

```shell script
curl -X GET "https://test.modyo.com/api/admin/customers/my-realm/originations/onboarding/submissions?current_task=0f8fad5b-d9cb-469f-a165-70867728950e" -H 'Authorization: Bearer 8c280d601fc1b361aabb20836841b4b82faab23e990148c91406bbf5e452ab56'
```

#### Asignar respuesta

En el listado de respuestas, selecciona el menú de acciones y presiona la opción **Asignar**. En el modal puedes asignar la respuesta a un administrador, a un grupo completo de administradores o a un usuario específico dentro de un grupo. También puedes usar la opción **Asígname** para asignarte la respuesta directamente.

Al asignar a todo un grupo, todos sus miembros pueden ver y gestionar la respuesta. La columna **Asignado** del listado muestra el grupo o el administrador asignado; si el administrador fue elegido desde un grupo, se muestra también el nombre del grupo.

#### Cancelar respuesta

Para cancelar una respuesta, ábrela, despliega el menú de acciones (⋮) de la vista de la respuesta y selecciona **Cancelar**. La opción requiere el permiso **Completar Respuestas**, que habilita tanto completar como cancelar respuestas, y no aparece en las respuestas que ya están canceladas. En el modal puedes ingresar de manera opcional una **Razón de cancelación** y luego confirmar la acción. La cancelación modifica permanentemente el estado de la respuesta a **Cancelada**.

Puedes cancelar respuestas en estado **No Iniciada**, **Pendiente** o **Completada**.

En los detalles de una respuesta cancelada se muestra la fecha de cancelación en el campo **Cancelada el** y la **Razón de cancelación** ingresada. Si no se ingresó una razón, el campo muestra `--`.

#### Eliminar respuesta

Para eliminar una respuesta individual, en el listado de respuestas despliega el menú de la columna **Acciones** y presiona **Borrar**. También tienes la opción **Borrar** en el menú de acciones (⋮) de la vista de la respuesta, salvo en las respuestas canceladas. En ambos casos, la plataforma te pide confirmar antes de eliminarla de forma permanente.

Para eliminar varias respuestas al mismo tiempo, marca la casilla de cada una y usa la acción masiva **Borrar**.

Estas opciones solo se muestran si tu rol tiene el permiso **Eliminar Respuestas**.

#### Reabrir tareas de una respuesta

A través de la [API de administración](/es/platform/core/api.html) puedes gestionar individualmente las respuestas a tareas de una respuesta: consultarlas, cambiarlas de estado (iniciar, completar o **reabrir** una tarea ya completada para que el usuario vuelva a responderla) y eliminarlas de forma individual o masiva.

Considera lo siguiente:

- Cambiar el estado de una respuesta a tarea requiere el permiso **Cambiar estado de la Respuesta de una Tarea**; eliminar respuestas a tareas requiere el permiso **Eliminar Respuestas**.
- Estas operaciones solo están disponibles mientras la respuesta está en estado **No Iniciada** o **Pendiente**.
- Todas las operaciones quedan registradas en la actividad de la plataforma.
- Si la tarea reabierta tenía una validación aprobada, la aprobación se conserva. El usuario puede cambiar sus respuestas, pero al completar otra vez la tarea esta vuelve a quedar validada y sin posibilidad de edición, sin una nueva revisión del agente. Para que los datos corregidos se revisen de nuevo, el usuario debe usar **Modificar datos** en la tarea, opción disponible cuando las **Reglas de validación** de la originación permiten modificar las respuestas previamente validadas.

#### Invitar usuarios

Puedes invitar a usuarios para que ingresen información en una originación con el botón **Invitar**. Al invitar a un usuario, deberás ingresar su información:

- **Nombre**: El primer nombre del usuario que utilizará la originación.
- **Apellido**: El apellido del usuario.
- **Correo electrónico**: La dirección de correo electrónico del usuario, donde recibirá la invitación para acceder a la originación.
- Los campos que dependen de la configuración de registro del reino: **Segundo apellido**, **Número de teléfono**, **Fecha de nacimiento** y **Género**, cuando el reino los tiene habilitados, y el nombre de usuario, con la [etiqueta que define el reino](/es/platform/customers/settings.html#etiqueta-de-nombre-de-usuario), cuando el reino no usa el correo electrónico como nombre de usuario. El nombre de usuario siempre es obligatorio; los demás, cuando el reino los exige en el registro.
- Los [campos personalizados](/es/platform/customers/settings.html#custom-fields) activos del usuario. Los requeridos son obligatorios.
- **Asignar la respuesta a**: El administrador, el grupo completo de administradores o el administrador dentro de un grupo que gestionará esta respuesta. Si lo dejas vacío, se aplica el **Asignado por defecto de la respuesta** de la originación y, si no tiene uno, la respuesta queda sin asignar. Si la originación tiene activa la opción **Asignar cada respuesta a quien crea su invitación**, el campo se comporta distinto: revisa [Asignar la respuesta a quien invita](#asignar-la-respuesta-a-quien-invita).

El botón para enviar la invitación se habilita cuando completas todos los campos obligatorios.

El botón **Invitar** aparece deshabilitado y, al pasar el cursor, muestra un mensaje con el motivo en estos casos:

- La originación no está publicada: _Las invitaciones no están disponibles porque la originación no está publicada_.
- La originación no tiene una página asociada: _Las invitaciones no están disponibles porque la originación no tiene una página asociada_.
- La **Activación de la cuenta** del reino está en **Deshabilitada**: _Las invitaciones no están disponibles porque el registro está deshabilitado en este realm_.

Además, el botón requiere el permiso **Iniciar Respuestas**: sin él aparece deshabilitado y sin mensaje.

En la página de originación, con la **Activación de la cuenta** en **Deshabilitada**, el usuario principal no puede invitar a nadie con el formulario de nombre y correo electrónico, aunque el correo ya pertenezca a un usuario del reino. Solo puede elegir de la lista a las personas que ya invitó en otra tarea de invitación de la misma respuesta o, si el [rol](#roles) tiene activa la opción **Puede ser asumido por el usuario principal**, tomar el rol él mismo (**Tú**).

Si la **Activación de la cuenta** está en **Solo por invitación**, el usuario nuevo que invites queda activo y puede completar el flujo de inmediato, sin correo de activación ni espera. Un usuario que ya existía y estaba desactivado no se reactiva al invitarlo: mantiene su estado. Revisa las opciones en la [configuración del reino](/es/platform/customers/settings.html#general).

##### Asignar la respuesta a quien invita

Cuando la versión publicada de la originación tiene activa la opción **Asignar cada respuesta a quien crea su invitación**, el formulario de invitación funciona así:

- El campo **Asignar la respuesta a** aparece con tu nombre. Si no lo cambias, la respuesta queda asignada a ti.
- Puedes elegir a otro administrador, a un grupo completo o a un administrador dentro de un grupo, y la respuesta queda asignada a quien elijas.
- Si vacías el campo, la respuesta queda sin asignar. En este caso tampoco se aplica el **Asignado por defecto de la respuesta**.
- La asignación a quien invita se aplica aunque no tengas el permiso **Asignar Respuestas**.

La opción aplica igual a las invitaciones creadas por la API de administración con `POST /api/admin/customers/{realm_uid}/originations/{id}/submissions`. Si la solicitud no indica un asignado, la respuesta queda asignada al administrador dueño de las credenciales de la solicitud. Para crear la respuesta sin asignar, envía `unassigned: true`:

- Deja la respuesta sin asignar con la opción activa o desactivada, sin aplicar el **Asignado por defecto de la respuesta**.
- No se puede combinar con `assignee_id`, `assignee_group_id` ni `assignee_context_group_id`. Si los combinas, la solicitud responde `422` con el error _Una invitación no puede quedar sin asignar y tener un asignado al mismo tiempo_.

Las respuestas que no vienen de una invitación, como las que el usuario inicia desde el sitio, reciben el **Asignado por defecto de la respuesta**, si la originación tiene uno.

:::tip La opción se aplica al publicar
Activar o desactivar la opción deja la originación con cambios sin publicar. Hasta que la publiques, las invitaciones siguen la configuración de la versión publicada.
:::

### Gestión de Asignados

En la vista de asignados puedes monitorear a los administradores responsables de las respuestas de esta originación. Esta vista facilita el seguimiento del desempeño y la carga de trabajo de los administradores.

Solo aparecen los administradores que tienen asignada individualmente al menos una respuesta de esta originación: una respuesta asignada a un grupo completo, sin un administrador específico, no hace aparecer a los miembros del grupo. El filtro **Fecha de creación** muestra solo a los administradores que tienen asignada alguna respuesta de esta originación creada en ese rango.

Al seleccionar un administrador, podrás ver todas las respuestas que tiene asignadas y su correspondiente status

## Crear una Página de Originación

Para desplegar una página de originación a los usuarios, sigue los pasos a continuación. Esto te permitirá habilitar un acceso directo y funcional a tus flujos.

- **Verifica Conexión con el Realm**: Accede al módulo de Channels, selecciona el sitio deseado y confirma que está conectado al Realm donde se encuentra configurada la originación.
- **Crear una página de originación**: Desde el sitio seleccionado, crea una nueva página y define su tipo como originación.
- **Seleccionar la originación**: Asocia la página con la originación que deseas desplegar.
- **Configurar Nombre y Ruta**: Define un nombre claro y una ruta específica para la página, y presiona Create para finalizar.

Los usuarios podrán acceder a la página de originación para realizar el flujo configurado. Es fundamental asegurarte de que todas las configuraciones estén correctamente definidas para garantizar el acceso a los usuarios finales.

El acceso a esta página estará restringido según las configuraciones de privacidad y segmentación establecidas en la originación. Esto asegura que solo los segmentos autorizados puedan interactuar con el flujo, manteniendo el control y la seguridad de la información.

Es importante tener en cuenta que cada originación puede estar vinculada únicamente a una página en toda tu organización. Esto incluye las páginas de otros sitios y las de los stages de un mismo sitio: si la originación ya está vinculada a otra página, la plataforma no te permite guardar la nueva. Si necesitas crear una nueva página de originación, primero será necesario desvincular o eliminar la página existente para evitar conflictos y asegurar una configuración adecuada.

La originación que vincules debe pertenecer al mismo reino que el sitio donde creas la página. Si el sitio está conectado a otro reino, la plataforma rechaza el vínculo e indica que la originación debe pertenecer al reino del sitio.

### Páginas sin originación vinculada

Una página de originación puede quedar sin originación vinculada. Mientras esté en ese estado, la página responde a los usuarios finales con un error 404, por lo que debes vincularle una originación para volver a desplegar el flujo.

Esto ocurre en cuatro situaciones:

- **Eliminas la originación**: la página se mantiene en el sitio, pero sin originación vinculada.
- **Cambias el reino del sitio**: todas las páginas de originación de ese sitio pierden la referencia, porque cada originación pertenece a un reino. El formulario de configuración de la aplicación te advierte de esto antes de que confirmes el cambio.
- **Creas un stage**: las páginas de originación se copian al stage sin la originación vinculada. Como cada originación admite una sola página, en el stage debes vincular una originación distinta del mismo reino.
- **Sincronizas una página nueva desde un stage**: si la página no existía en el sitio de destino, llega sin originación vinculada y debes vincularle una originación del reino de ese sitio. Si la página ya existía, conserva la originación que tenía.

Para más detalles sobre el comportamiento de los stages, revisa la sección [stages](/es/platform/channels/sites.html#stages) de las aplicaciones web.
