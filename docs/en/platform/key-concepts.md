---
search: true
---

# Key Concepts

In this section, you will find a brief explanation of the key concepts related to the Modyo Platform.


### Multi-site architecture

Modyo implements an easy-to-manage Multi-Site architecture. From a single account, you can create multiple public or private sites.

### Contextual customer interaction

Modyo offers several authentication mechanisms, such as OpenID Connect, OAuth2 and Google, to easily authenticate your customers. Customers can interact in different sites and contexts, maintaining a central profile for efficient administration.

### Realms and stages

In Modyo Customers, the users of your sites are organized into [realms](/en/platform/customers/realms.html). A realm groups its users together with the configuration they share: sign-in and sign-up, identity providers, custom fields, segments, forms, messaging, and originations. You can connect several sites and spaces to the same realm, and each realm has its own team with realm roles.

The [stages](/en/platform/customers/realms.html#stages) of a realm are copies of its configuration where you test changes without affecting its users. Each stage has its own users and, when a change is ready, you sync it with another stage of the realm by choosing which elements to bring over.

### Users and events

[Users](/en/platform/customers/users.html) are the people who sign up or sign in to your sites, with Modyo sign-up or with an identity provider. Each user belongs to a realm and has a record with their data, the segments they belong to, their form and origination responses, and their activity. From their [profile](/en/platform/customers/profile.html), users edit their own information and manage their notifications.

[Events](/en/platform/customers/events.html) record the activity of each user, such as their sign-ins, the emails and notifications they receive, their form and origination responses, and their payments. Your sites can also register their own business events for signed-in users.

### Segments and personalization

A [segment](/en/platform/customers/segments.html) groups the users of a realm who meet certain conditions. You define those conditions with filters on the user's record data, custom fields, and activity, such as their form responses, their progress in an origination, or their payment orders. The platform recalculates in the background which segments each user belongs to: when their profile is modified or they answer a form, and also in a periodic process. Because of this, a change in their data may take some time to show up in the segmented content they see. For details, see [Segments](/en/platform/customers/segments.html#filters).

Segments let you personalize what each user sees:

- In Modyo Content, you mark entries as private and [assign them to segments](/en/platform/content/entries.html#segments) so that only those users can see them.
- In Modyo Channels, you restrict [pages](/en/platform/channels/pages.html#privacy) and [menu items](/en/platform/channels/navigation.html#items-that-are-displayed) to segments, and you use the user's segments in Liquid to decide which content to show.
- In messaging, you target campaigns to one or more segments.

### Messaging

[Messaging](/en/platform/customers/messaging.html) lets you communicate with the users of a realm through email and notification campaigns. Messages can include variables with each recipient's data, and each campaign shows the results of its deliveries.

### Forms

[Forms](/en/platform/customers/forms.html) capture data from users on your sites. You can open them to any visitor or reserve them for signed-in users, and even for specific segments. Responses can later be used as criteria to build segments.

### Origination

[Origination](/en/platform/customers/origination.html) models multi-step processes in which different parties take part, such as applications, approvals, or registrations. An origination flow is made up of steps and tasks, and users go through it on an origination page of a site connected to the realm. Each time a user starts the flow, a response is created, which moves forward as the user or team agents complete its tasks.

Origination is not included in all Modyo plans.

### Payments

[Payments](/en/platform/customers/payments.html) lets you charge the users of a realm through orders and the payment methods you integrate. Each order is linked to a user, and its status can be used as a filter in segments. Currently, it only supports payment methods in Latin America.

### CMS and headless CMS

Modyo Content allows you to create and publish content, with the flexibility to add fields for custom structures.

Modyo Channels works with HTML templates and reusable frontend components called widgets.

All the structured content that is published generates a JSON file that you can feed to another site or application through the API.


### Integration platform

Modyo is designed to facilitate the creation of digital solutions integrated with companies' core systems. With this in mind, we remain focused on facilitating the development of widgets and the connection with APIs.

The widget generator helps back and frontend developers to work together to create digital experiences connected to APIs, and the governance model allows them to quickly preview and publish work.

### Widgets

Most companies in the market work with an old _portlets_ model where the development is server-side and the process is slower and more complex.

Modyo is widget-based and tracks every change in a version control system, streamlining digital work, facilitating auditing and accelerating availability for your customers.

### Widget generator

The Modyo widget generator is a robust tool that simplifies frontend development, publishing, and auditing. With this tool, you can create personalized, high-quality digital experiences, quickly and easily.

With the widget generator, you can create any type of widget, including HTML, CSS and JavaScript components connected to APIs. If you develop your widgets with the [Modyo CLI](/en/platform/channels/cli), you can deploy the same code to other sites.

### Prefabricated widgets for financial services

Modyo Banking provides pre-made financial widgets to accelerate the development of your _retail_ and _wealth management_ banking experiences. These widgets are designed to meet the specific requirements of financial institutions.

Modyo Banking requires a dedicated license.

### Liquid markup

Modyo uses Liquid Markup to enrich the front and backend development language, to add more functionality to digital experiences.

### APIs

Modyo provides an open API that allows you to integrate Modyo with other systems and tools.

### Progressive web apps or progressive web applications
Progressive Web Applications (PWAs) are the future of the Web, they improve user interaction with a site and give more prominence to the web browser as an execution platform.

With Modyo you can control the definitions of _manifest.json_ and the _Service Workers_ on each site, essential for implementing PWAs.

### Security, governance, and agility

In Modyo, all published code generates versions, allowing you to easily review changes. Agility is achieved with the activation of the Team Review, maintaining a balance between governance and agility.

## Glossary
Here are some key terms in Modyo and their definitions:

#### General

- [**CORS**:](/en/platform/core/security.html#http-access-control-cross-origin-resource-sharing-cors) Cross Origin Resource Sharing - Allows you to share resources in different domains.
- **Account**: Access point to all Modyo features.
- [**Team**:](/en/platform/core/roles#team) All users with access to the Modyo admin. They can be assigned roles and permissions.
- [**Integrations**:](/en/platform/core/integrations) Connections to external services, such as identity providers, CRM, payments, messaging, digital signature, identity verification, or security, that you configure in the account or in a realm.
- [**Password Policy**:](/en/platform/core/security#password-policy) Allows you to define rules for creating or modifying passwords.
- [**Team review**:](/en/platform/core/#team-review) Review flow for versioned items. Approval can be requested from multiple team members.
- [**Site**:](/en/platform/channels/sites.html) Tool for creating digital channels within Modyo. Site operation encompasses the development, design and flow of navigation.
- [**Editable version**:](/en/platform/core/#version-types) The version that you can modify and preview of the versioned elements.
- [**Global variables**:](/en/platform/channels/global-variables.html) Elements that you can define globally and reuse in different places.
- [**Scheduled version**:](/en/platform/core/#version-types) Version that will be published at a certain date and time.
- [**Published version**:](/en/platform/core/#version-types) Visible or productive version of the versioned elements. This version cannot be modified.
- [**Backup version**:](/en/platform/core/#version-types) Previously released versions.
- [**Webhook**:](/en/platform/core/webhooks) Automatically sends information to an external system when a certain event occurs.


#### Modyo Content

- [**Assets**:](/en/platform/content/asset-manager#about-the-interface) Files uploaded to the platform for use in content and sites.
- [**Field**:](/en/platform/content/types#fields) Basic unit for forming content types.
- [**Categories**:](en/platform/content/entries.html#categories) Hierarchical structure to organize the content of your spaces.
- [**Entry**:](/en/platform/content/entries) Set of values associated with fields defined in the content type.
- [**Space**:](/en/platform/content/spaces) Resource repository where team members define types of content, create and publish entries.
- **Tags**: Labels for sorting and filtering posts.
- [**Content type**:](/en/platform/content/types) Structure with fields that allows you to define different contents.


#### Modyo Channels

- [**Domains**:](/en/platform/channels/sites#domains) The URL of your site. You can change it or use custom domains.
- [**Meta tags**:](/en/platform/channels/pages#meta-tags) Customize your meta tags to improve search engine indexing.
- [**Navigation**:](/en/platform/channels/navigation) Allows you to modify the main menu of your site through a simple interface.
- [**Page**:](/en/platform/channels/pages) They allow you to create a structure for your site. You can add unstructured content and customize the routes where the content is displayed.
- [**PWA**:](/en/platform/channels/sites#pwa) Configure your site's _serviceworker_ and manifest for offline use.
- [**SEO**:](/en/platform/channels/sites#seo) Configure how your site looks to indexing robots.
- [**Templates**:](/en/platform/channels/templates) They are the foundation of your site and define the basic structure of the pages.
- [**Widget**:](/en/platform/channels/widgets) Reusable functionality package with HTML, JavaScript and CSS that you can use on different pages.

#### Modyo Customers

- [**Campaigns**:](/en/platform/customers/messaging#campaigns) They define the communication channel with the user. They allow you to reach your users through emails and notifications.
- [**Custom field**:](/en/platform/customers/settings#custom-fields) Allows you to add custom attributes to the user profile.
- [**Event**:](/en/platform/customers/events.html) Record of a user action, such as a sign-in, a form response, or a payment.
- [**Filters**:](/en/platform/customers/segments#filters) Unit that allows you to build segments.
- [**Form**:](/en/platform/customers/forms) To capture data from your users on your sites.
- [**Messaging**:](/en/platform/customers/messaging) Control the channels of direct communication with your users.
- [**Origination**:](/en/platform/customers/origination.html) Flow of steps and tasks to manage processes in which different parties take part, such as applications or approvals.
- [**Payments**:](/en/platform/customers/payments.html) Module to charge users through orders and integrated payment methods.
- [**Realm**:](/en/platform/customers/realms.html) Groups users and the configuration they share, such as sign-in, segments, forms, and messaging.
- [**Segment**:](/en/platform/customers/segments) Allows you to add and group users using filter groups with different conditions.
- [**Stage**:](/en/platform/customers/realms.html#stages) Copy of a realm's configuration to test changes without affecting its users.
- [**User**:](/en/platform/customers/users.html) Who accesses and registers on Modyo sites.
- [**User profile**:](/en/platform/customers/profile.html) View where each user edits their information and manages their notifications.