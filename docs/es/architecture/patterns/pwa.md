---
search: true
---

# Progressive Web Applications (PWA)

Las Progressive Web Applications (PWA) son aplicaciones web que combinan características de las aplicaciones móviles y las páginas web tradicionales. Desarrolladas con tecnologías web estándar (HTML, CSS, JavaScript), destacan por su capacidad de funcionar de forma confiable y ofrecer una experiencia de usuario completa, incluso con conectividad limitada o ausente.

Ventajas de las PWA:

- **Instalación en el dispositivo**: Se pueden instalar en el dispositivo del usuario y acceder desde el escritorio o la pantalla de inicio, sin necesidad de una tienda de aplicaciones.
- **Funcionamiento offline**: Gracias al almacenamiento en caché de navegadores modernos, las PWA pueden funcionar con conexiones intermitentes o sin conexión a Internet.
- **Notificaciones push**: Permiten enviar notificaciones a los usuarios, según la configuración.
- **Acceso a hardware del dispositivo**: Pueden acceder a la cámara, GPS y otros recursos del dispositivo.
- **Adaptabilidad a diferentes tamaños de pantalla**: Unifican la experiencia en diversos dispositivos.
- **Actualizaciones automáticas**: Aseguran que los usuarios siempre tengan la versión más reciente de la aplicación.


### AppShell Nativo

Los AppShells empaquetan las PWA para su distribución en tiendas de aplicaciones. Internamente, implementan un WebView que proporciona la experiencia de usuario y se utilizan para extender la funcionalidad de la aplicación web con elementos nativos específicos de cada plataforma.

:::warning WebView vs Navegador Nativo
WebView difiere significativamente de los navegadores nativos, lo que puede limitar algunas funciones nativas de las PWA.
:::

### Limitaciones de las PWA en iOS

Las PWA pueden tener limitaciones en iOS debido a:

- **Limitaciones del navegador**: Los navegadores en iOS (ej. Safari) tienen limitaciones en el soporte de funciones y tecnologías web, lo que puede afectar el rendimiento y la funcionalidad de las PWA.
- **Limitaciones del servicio de notificaciones**: Solo Safari y Firefox admiten notificaciones push en iOS.
- **Problemas de almacenamiento en caché**: El almacenamiento en caché de recursos de PWA puede ser más restrictivo en iOS, lo que puede causar problemas de funcionalidad o actualización de contenido.
- **Limitaciones de ejecución en segundo plano**: iOS restringe la ejecución de código en segundo plano para optimizar batería y rendimiento, lo que puede afectar la capacidad de una PWA para funcionar correctamente en situaciones que requieren procesamiento continuo.

Apple está mejorando el soporte de PWA en iOS con nuevas funcionalidades en versiones recientes del sistema operativo, aunque persisten limitaciones respecto a otras plataformas.

A pesar de que algunas características pueden no estar disponibles o tener un rendimiento ligeramente inferior, numerosas PWA son funcionales y útiles en iOS.

:::tip Tip
Se recomienda realizar pruebas y evaluar la compatibilidad específica de la PWA en los dispositivos y navegadores de destino para garantizar una experiencia óptima.
:::


### Trusted Web Activities

Trusted Web Activities (TWA) de Google permite empaquetar una PWA en una aplicación nativa en Android, brindando una experiencia nativa y ventajas de las PWA. Puedes utilizar la interfaz de usuario de Android, como la barra de navegación y la barra de estado, para mostrar y ejecutar una PWA, brindando una experiencia similar a la de una aplicación nativa.

El mayor beneficio al usar TWA es aprovechar las ventajas de las PWAs, como la capacidad de actualización instantánea y la compatibilidad multiplataforma, mientras brindas una apariencia y una experiencia de usuario nativas en Android. Los usuarios pueden instalar la PWA desde la tienda de aplicaciones de Android y acceder a ella desde el lanzador de aplicaciones como si fuera una aplicación nativa.

TWA funciona utilizando Chrome Custom Tabs, una variante de Chrome integrada en la aplicación nativa. Esto permite mostrar el contenido de la PWA utilizando el motor de renderizado de Chrome y aprovechar las características de seguridad y rendimiento del navegador Chrome.


### TWA en iOS

Apple no tiene una funcionalidad equivalente a TWA en iOS. Sin embargo, ha introducido algunas características para mejorar la experiencia de las PWAs en dispositivos iOS, como por ejemplo:

- **Añadir a la pantalla de inicio**: Permite a los usuarios agregar un acceso directo a una PWA en la pantalla de inicio. La PWA se ejecutará en el navegador Safari en pantalla completa.
- **Manifiesto de aplicaciones web**: Permite personalizar la apariencia y el comportamiento de una PWA en iOS usando un archivo JSON que describe la PWA y sus características, como el nombre, los iconos, los colores temáticos y la orientación.
- **Service Workers**: Una tecnología que permite almacenar en caché de recursos, funcionar sin conexión y mejorar el rendimiento de una PWA. Aunque Apple ha introducido limitaciones en la ejecución de Service Workers en segundo plano en iOS, aún se pueden aprovechar para mejorar la experiencia de la PWA mientras está activa en el navegador Safari.

Estas características no ofrecen una experiencia idéntica a TWA, pero pueden mejorar la experiencia de las PWAs en iOS.

:::warning Actualizaciones
Apple puede introducir cambios o nuevas funcionalidades en futuras actualizaciones. Es recomendable seguir las actualizaciones y directrices de desarrollo de Apple para aprovechar al máximo las capacidades de las PWAs en iOS.
:::


### Casos de uso de PWAs

Algunos ejemplos destacados de Progressive Web Applications (PWA) que muestran la versatilidad y eficacia de esta tecnología, son:

- **Twitter Lite**: Una versión ligera de la aplicación de X (antes conocida como Twitter) que está diseñada para ser rápida y eficiente en el consumo de datos. Ofrece una experiencia similar a la aplicación nativa, con características como notificaciones push y acceso offline.
- **Pinterest**: La PWA de Pinterest logró aumentar significativamente la tasa de participación de los usuarios y el tiempo que pasan en la plataforma. Proporciona una experiencia de usuario fluida con tiempos de carga rápidos.
- **Spotify Web Player**: Permite a los usuarios escuchar música y acceder a sus playlists sin necesidad de descargar una aplicación separada. Funciona en diferentes plataformas y navegadores.
- **Starbucks**: La PWA de Starbucks permite a los clientes ver el menú, personalizar sus pedidos y agregarlos a la cesta, incluso cuando están offline. Una vez que se restaura la conexión, pueden completar la compra.
- **Uber**: La versión web de Uber es una PWA que ofrece una experiencia de usuario similar a la aplicación nativa pero con un tiempo de carga más rápido y un consumo de datos menor.
- **Forbes**: La PWA de esta revista ofrece una experiencia de lectura más rápida y atractiva. La aplicación carga rápidamente los contenidos y permite a los lectores continuar leyendo offline.
- **Alibaba**: El gigante del comercio electrónico chino desarrolló una PWA para mejorar la experiencia móvil de sus usuarios. Lograron aumentar las conversiones y la participación de los usuarios en dispositivos móviles.
- **OLX**: Mercado global en línea que utiliza una PWA para ofrecer una experiencia de navegación más rápida y eficiente, lo que resultó en un aumento en la participación y la retención de usuarios.
- **Flipkart Lite**: Flipkart, uno de los mayores minoristas en línea de la India, creó su PWA para ofrecer una experiencia de compra eficiente con acceso offline y notificaciones push.
- **The Washington Post**: Su PWA proporciona una experiencia de lectura rápida y fluida. Los lectores pueden acceder a los artículos y continuar leyendo offline.

A través de estos ejemplos podemos ver cómo diversas industrias y empresas utilizan las PWA en diferentes contextos para mejorar la experiencia de usuario, aumentar la participación y lograr sus objetivos comerciales clave.


### Implementación de PWA con Modyo

Modyo ofrece soporte nativo para el trabajo con PWAs, lo que permite a cualquier aplicación web desarrollada en ella, tomar control de los habilitadores tecnológicos requeridos, como el Service Worker y el archivo de manifiesto PWA. Modyo proporciona un entorno de edición para estos y se encarga de la actualización de las modificaciones en los diferentes dispositivos.

Más allá del control de estos habilitadores, el resto de la PWA es una aplicación Web común, por lo que la experiencia de usuario y la adaptación de ella en diferentes dispositivos y tamaños de pantalla, dependen directamente de quién las implementa.

:::tip App Shells Nativas
Las aplicaciones Web creadas en Modyo, pueden implementarse como aplicaciones nativas mediante App Shells desarrolladas para cada plataforma.

El uso de App Shells nativas permite la inclusión de las aplicaciones en las tiendas oficiales, cómo Google Play Store o el Apple App Store. Las App Shells se implementan como proyectos de código a medida y pueden hacer uso de SDKs nativos del dispositivo, incrementando con ello sus capacidades con respecto a las PWA tradicionales.

Si deseas recibir más información acerca de esta técnica de empaquetamiento y cómo nuestro [equipo de expertos](https://modyo.com/services) puede asesorar o colaborar con tu desarrollo, no dudes en contactarnos.
:::

### Ejemplo de service worker con caché

Desde Modyo 10.2.4, el service worker por defecto muestra las notificaciones push, pero no guarda nada en caché: sin conexión, el usuario ve el error del navegador. Qué guardar, cuándo usarlo y cuándo borrarlo depende de cada aplicación, por lo que la estrategia de caché es responsabilidad de quien personaliza la plantilla.

Este ejemplo guarda solo las respuestas públicas del sitio y las usa únicamente cuando falla la conexión. Para usarlo, sigue los pasos para modificar el [service worker principal](/es/platform/channels/sites.html#service-worker-principal) y reemplaza el contenido del snippet `service_worker_js` por este código:

```js
const CACHE_NAME = 'public-{{ site.css_path }}';
const STATIC_ASSETS = [
  '{{ site.root_path }}',
  '{{ site.css_path }}'
];
const TOKEN_HEADERS = ['authorization', 'delivery-token'];
const TOKEN_PARAM = 'delivery_token';

const hasToken = (request, url) => (
  TOKEN_HEADERS.some((header) => request.headers.has(header)) || url.searchParams.has(TOKEN_PARAM)
);

const canUseCache = (request) => {
  const url = new URL(request.url);
  return request.method === 'GET' && url.origin === self.location.origin && !hasToken(request, url);
};

const isPublic = (response) => {
  const directives = (response.headers.get('cache-control') || '')
    .toLowerCase()
    .split(',')
    .map((directive) => directive.trim());
  return directives.includes('public') && !directives.includes('private') && !directives.includes('no-store');
};

const isCacheable = (response) => response.ok && !response.redirected && isPublic(response);

const putInCache = async (request, response) => {
  try {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(request, response);
  } catch (err) {
    return;
  }
};

const removeFromCache = async (request) => {
  try {
    const cache = await caches.open(CACHE_NAME);
    await cache.delete(request, { ignoreVary: true });
  } catch (err) {
    return;
  }
};

const updateCache = (request, response) => (
  isCacheable(response) ? putInCache(request, response.clone()) : removeFromCache(request)
);

const addAnonymousAssetToCache = async (path) => {
  try {
    const response = await fetch(path, { credentials: 'omit', cache: 'reload' });
    if (isCacheable(response)) await putInCache(path, response);
  } catch (err) {
    return;
  }
};

const installServiceWorker = async () => {
  await Promise.all(STATIC_ASSETS.map(addAnonymousAssetToCache));
  await self.skipWaiting();
};

const activateServiceWorker = async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)));
  await self.clients.claim();
};

const respondFromCache = async (request) => {
  const cache = await caches.open(CACHE_NAME);
  const cachedResponse = await cache.match(request);
  return cachedResponse || Response.error();
};

const manageResponse = async (event) => {
  const { request } = event;
  try {
    const response = await fetch(request);
    event.waitUntil(updateCache(request, response));
    return response;
  } catch (err) {
    return respondFromCache(request);
  }
};

self.addEventListener('install', (event) => {
  event.waitUntil(installServiceWorker());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(activateServiceWorker());
});

self.addEventListener('fetch', (event) => {
  if (canUseCache(event.request)) event.respondWith(manageResponse(event));
});

self.addEventListener('push', (event) => {
  const json = event.data.json();
  event.waitUntil(self.registration.showNotification(json.title,
    { body: json.body, icon: '{{ site.logo.url }}' }));
});
```

#### Por qué no se guardan respuestas de usuarios con sesión

La caché de un service worker pertenece al navegador, no a la sesión. Lo que se guarda sigue ahí cuando el usuario cierra la sesión, y la siguiente persona que use ese navegador sin conexión podría verlo. El service worker tampoco puede saber con certeza quién tiene la sesión iniciada: el inicio y el cierre de sesión pueden ocurrir en el dominio del reino, fuera de su alcance, y una sesión puede expirar sin que se entere.

Por eso el ejemplo sigue estas reglas:

- **Guarda solo respuestas `public`**: Modyo marca las páginas con `Cache-Control: public` cuando se piden sin sesión, y con `private` cuando hay un usuario con sesión o la página es privada. Una respuesta sin `public`, o que además trae `private` o `no-store`, no se guarda.
- **Excluye las peticiones con token**: las que traen la cabecera `Delivery-Token` o `Authorization`, o el parámetro `delivery_token`, no se guardan ni se responden desde la caché, sin importar qué diga la respuesta. Pueden traer [contenido privado](/es/platform/content/public-api-reference.html#contenido-privado) o segmentado, y antes de Modyo 10.2.4 la API de contenido las marcaba como `public`.
- **Excluye otros dominios**: no se puede asumir que una API externa use `public` solo en respuestas iguales para todos.
- **Borra la copia cuando la URL deja de ser pública**: si una URL guardada responde después con una respuesta privada, un error o una redirección, su copia se elimina.
- **Precarga sin sesión**: la página de inicio y la hoja de estilos se piden sin cookies al instalar el service worker.
- **Borra las demás cachés**: al activarse, elimina lo que hayan guardado las versiones anteriores del service worker, que podría incluir datos de usuarios. También elimina las cachés que haya creado tu propio código y las de otros sitios que compartan el dominio.

#### Qué funciona sin conexión

- Se pueden ver la página de inicio, si es pública, y las páginas públicas que se visitaron sin sesión después de instalarse el service worker. La página desde la que se instala no se guarda hasta que se vuelve a visitar. Al visitar una página con sesión, su copia se borra.
- Las páginas pueden verse incompletas: no se guardan los archivos de los widgets, que Modyo no marca como `public`, ni las imágenes y scripts de otros dominios.
- Una copia se actualiza cuando su URL se vuelve a visitar con conexión. Si despublicas una página o la haces privada, su copia sigue disponible sin conexión hasta entonces.
- La caché completa se renueva cuando cambia la URL de la hoja de estilos, que es parte de su nombre. Esto ocurre al publicar una plantilla o un menú, o al cambiar la configuración del sitio, pero no al publicar una página o un widget.

:::warning Atención
El ejemplo confía en la cabecera `Cache-Control`. Si tu CDN, un proxy o tu propio código marca como `public` una respuesta con datos de un usuario, quedará guardada en el navegador.

Antes de publicar tu versión, pruébala con dos usuarios en el mismo navegador: navega con el primero, cierra su sesión, inicia sesión con el segundo, corta la conexión y verifica que no aparezcan datos del primero.
:::
