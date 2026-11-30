---
search: true
---

# What's New in Modyo

Modyo 10.2 is the current version of Modyo Cloud and Modyo Enterprise Cloud. On this page you'll find the highlighted functionalities of each Modyo 10 version, starting with the most recent one.

For the full details of each release, including fixes and the changes that require review before upgrading (_breaking changes_), see the [Release Notes](/en/platform/release-notes.html).

## Modyo 10.2

### Multi-user Origination

Whoever starts an origination can invite other users to take part in it under previously defined roles. Each role is assigned to one or more tasks of the flow and can be made up of one or more users, and the main user can take on a role or fully delegate it to the guests. The submission is completed once every participant finishes their part. To learn more, see [Invitation](/en/platform/customers/origination.html#invitation) and [Roles](/en/platform/customers/origination.html#roles).

### Agent Tasks

The tasks of an origination can be handled exclusively by an agent, while the end user sees a configurable waiting message. The task is assigned to a user, a group, or a user within a group, and it can also be assigned from the conditional logic when a rule is met. Validation and pending review tasks assigned to an administrator or their groups arrive at [My tasks](/en/platform/core/my-tasks.html), their personal work inbox, which shows a pending task counter in the side menu. To learn more, see [Tasks answered by agents](/en/platform/customers/origination.html#tasks-answered-by-agents) and [Assign tasks with conditional logic](/en/platform/customers/origination.html#assign-tasks-with-conditional-logic).

### Submission Lifecycle

Origination submissions can be canceled manually, with a comment, or automatically when they become overdue. The due period combines months, days, and hours, and it can be counted from the start of the submission, from the completion of a specific task, or from the value of a date field. In addition, the submission search lets you search the data provided by users. To learn more, see [Submission lifecycle](/en/platform/customers/origination.html#submission-lifecycle), [Submission due dates](/en/platform/customers/origination.html#submission-due-dates), and [Search submissions](/en/platform/customers/origination.html#search-submissions).

### New Tasks and Fields in Forms and Originations

The [Confirmation](/en/platform/customers/origination.html#confirmation) task shows the user a summary of what they provided in previous tasks so they can review and correct it before continuing. Input tasks add [specialized file upload fields](/en/platform/customers/origination.html#specialized-file-upload-fields) for identity documents, selfies, and documents with OCR text extraction. Both Input tasks and forms add format masks for text and number fields, [rich text](/en/platform/customers/forms.html#rich-text) blocks, and a search box in dropdown lists. Forms also add the [hidden field](/en/platform/customers/forms.html#hidden-field) and expose [predictable identifiers](/en/platform/customers/forms.html#identify-questions-and-fields) to customize them with CSS and JavaScript.

### Identity Verification

[Identity Verification](/en/platform/customers/origination.html#identity-verification) tasks add new providers: Amazon Rekognition, with face and liveness detection, and [Incode](/en/platform/customers/origination.html#verification-with-incode), with document validation, selfie with liveness check, face matching, and validation against government databases.

### Multichannel OTP

[Soft login](/en/platform/customers/settings.html#soft-login) can send the same one-time code by email, WhatsApp, and SMS at the same time, using the [Auronix](/en/platform/customers/settings.html#auronix) and [Custom SMS](/en/platform/customers/settings.html#custom-sms) realm integrations. You can also configure how long the code is valid and how long to wait before resending it.

### Stages, Custom Domain, and Security Headers in Realms

Realms support [stages](/en/platform/customers/realms.html#stages), with the same experience as Channels stages: you can create up to four stages per realm, including the main one, and sync their configuration, forms, published originations, segments, and data sets. In addition, the realm's public profile can respond on a [custom domain](/en/platform/customers/settings.html#domains), and each realm can define its own [security headers](/en/platform/customers/realms.html#security-headers) for the login, sign-up, and profile pages.

### Segments in Customers

Segments can be built from the status of an origination's submissions and the progress of their tasks with the [origination filters](/en/platform/customers/segments.html#origination-filters). You can also limit a group's role in a realm to the users of one or more segments, as explained in [Restrict scope with segments](/en/platform/customers/settings.html#restrict-scope-with-segments).

### Reliable Webhook Delivery

Each webhook notification is sent at least once, with automatic retries on errors and a [delivery log](/en/platform/core/webhooks.html#delivery-log) where you can check their status and redeliver them. Webhooks with sustained failures become degraded instead of being disabled. To learn more, see [Notification delivery](/en/platform/core/webhooks.html#notification-delivery).

### Branding and Bookmarks in the Admin Interface

You can replace the [account logo](/en/platform/core/configuration.html#visualization) and adjust the [theme colors](/en/platform/core/configuration.html#theme-colors) of the admin interface so the panel feels like your organization's own. In addition, [bookmarks](/en/platform/core/#bookmarks) let you create shortcuts to the platform sections you use the most.

### Redirects and llms.txt in Sites

[Custom redirects](/en/platform/channels/sites.html#custom-redirects) can be enabled and disabled, also in bulk, and they are resolved before any other route of the site. In the [SEO](/en/platform/channels/sites.html#seo) section you can publish the `llms.txt` file, which helps language models understand your site's content.

### Channels API and Content API Preview

The Channels API returns a published site menu in JSON format, so you can build the navigation from applications that don't use the site's templates. To learn more, see [Consume a menu through the API](/en/platform/channels/navigation.html#consume-a-menu-through-the-api). In turn, the content API delivers the draft versions of entries when you open a page in [preview mode](/en/platform/core/#preview-modes) with the **Content SDK** selector set to **Draft**: the platform adds a signed preview token to the page, which travels with its calls to the API, even on sites with a custom domain. To learn more, see [Preview](/en/platform/content/public-api-reference.html#preview).

## Modyo 10.1

### Origination Module

The new Modyo Customers [Origination](/en/platform/customers/origination.html) module, enabled through the plan, lets you build acquisition and onboarding flows with conditional flows, versioning, forms, code snippets, validations, agent view, invitations, an origination API, and Liquid drops to use them from site views. Administrators can also [impersonate a user](/en/platform/customers/users.html#impersonation) to answer an origination on their behalf, with every action recorded.

### Custom Roles

In addition to the default roles, you can create [custom roles](/en/platform/core/roles.html#custom-roles) with the exact permissions each team needs.

### Realm Integrations and Data Sets

Identity providers and each realm's integrations were unified into a single [Integrations](/en/platform/customers/settings.html#integrations) section. Realms also add [data sets](/en/platform/customers/settings.html#data-sets), lists of alternatives you can reuse in forms and originations.

### User Event Webhooks

[Realm webhooks](/en/platform/core/webhooks.html#create-a-realm-webhook) notify your systems about the realm's end-user events, such as sign-ups, logins, and form and origination submissions.

## Modyo 10.0

Modyo 10 represents a significant evolution in performance, modularity, availability, and functionalities to improve the control and management of the digital customer experience. This version includes the following improvements and highlighted functionalities:

### New Simplified Interface

A simplified and cleaner user interface, with the option to customize the Modyo logo according to the client's branding.

### Content Application

Allows its use in _headless_ mode through its [API and SDKs](/en/platform/content/public-api-reference.html), or decoupled within templates developed in [Liquid](/en/platform/channels/liquid-markup.html).

### File Manager

Enables the management of digital assets, including functionalities such as _tags_ management, image resizing, and meta description management. The new file manager is accessible from the Modyo Content application and is integrated into the platform's text and code editors.

### User Realms

Multiple end-user realms can be defined and exclusively assigned to different sites and content spaces. This new functionality allows for cleaner and more separate management of end-user databases, granting differentiated access to managed resources on the platform and reducing the need to manage separate organizations for different types of users.

### Team Review

An evolution of the old _workflows_ functionality, which improves the collaboration experience with tools for reviewing and group approving changes. Team review can be configured in different ways across various sites and content spaces.

### New and Simplified Roles and Permissions

The management of roles and permissions for sites and content spaces has been simplified, streamlining your developments. Additionally, a user group functionality is incorporated, allowing for very simple role assignment within the sites and content spaces.

### Separation of Users and Administrators

Modyo 10 enhances user management by completely separating frontend users (site visitors, people interacting with your channels) from administrators (users with assigned roles, content managers, channel developers, engineers, etc.). User and administrative login panels are separate, allowing for independent identity management service integration and a custom look-and-feel.

### PWA Support

Modyo has native support for Progressive Web Applications, which allow you to improve your users' experience by providing digital channels that pre-cache key resources. This makes it possible to instantly load reliable experiences, regardless of intermittent or poor network connections, and they can be installed by the user without the need for an app store. To learn more, see [PWA](/en/platform/channels/sites.html#pwa).

### New Rich Text Editor

Modyo uses the Froala rich text editor. This editor allows you to quickly develop content and paste text from documents while maintaining the format.

### Content Pages

Content pages replace the old content views in [Templates](/en/platform/channels/templates.html), so you can create widget or content pages from the Pages section. To learn more, see [Content Page](/en/platform/channels/pages.html#content-page).
