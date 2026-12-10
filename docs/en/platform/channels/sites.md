---
search: true
---

# Web Applications

A web application or web app displays the content created in Content and Channels to create your personalized digital channel. All the development, design, and navigation flow is carried out in the web application.

A web application can be in one of these three states, which you choose in **Application settings** > [General](/en/platform/channels/sites.html#general) > **Change status**:

- **Enabled**: The web application is editable and visible to the public.
- **Draft**: The web application is modifiable but not visible to the public: only account administrators with an active Modyo Platform session can view it. This is the state in which every newly created web application starts.
- **Disabled**: The web application is neither editable nor accessible.

:::tip Transient states
In addition to these three, the platform uses two states that it assigns on its own and that you cannot choose in the selector: one for a copy while it is being cloned, and another for an application while it is being deleted. In both cases, the application does not appear in the applications list while the process lasts.
:::

## Create a Web Application

To create a new web app, follow these steps:

1. In the side menu, click on **channels**.
1. Click on **+ new application**.
1. Type the name and host (main path of the web application).
1. In **Theme**, select the theme the web application starts from.
1. If necessary, select which realm it belongs to.
1. Click **create**.

Once created, the web application is in **Draft** status and the system takes you to the [Overview](/en/platform/channels/sites.html#application-overview) screen. To make it visible to the public, change its status to **Enabled** in **Application settings** > [General](/en/platform/channels/sites.html#general) > **Change status**.

:::warning Attention
In the applications list, you only see the ones where you have a role on the team. If you are the account owner, or your account role includes the **Manage Channels**, **Admin SEO**, or **Admin Webhooks** permission, you see every application in the account.

Whoever creates an application joins its team with the **Site Admin** role.
:::

### Theme

The theme is the set of templates, snippets, CSS, and JavaScript the web application is born with. It determines its starting point and nothing else: it is an initial mold, not a permanent dependency.

- The list of available themes depends on the plan contracted for the account.
- If only one theme is available, the selector is disabled and the application is created with the default theme.
- Once the application is created, its [templates](/en/platform/channels/templates.html) can be edited freely, and there is no option to change the theme.

## Clone a Web Application

Cloning creates an independent copy of a web application within the same account. It is useful for starting from an application that is already built, with its pages, templates, and widgets, without redoing it from scratch.

To clone a web application, follow these steps:

1. In the side menu, click on **channels**.
1. In the applications list, find the one you want to copy and, in the **Actions** column, click **Clone**.
1. In the **Clone app** window, click the **Clone app** button.
1. Wait for the process to finish. When it does, the list refreshes with the copy already created.

The copy takes the name and host of the original, preceded by **Copy of**. If that name or host already exists in the account, Modyo appends a number.

**What is copied**:

- Templates and snippets.
- Widgets and pages, with their hierarchy.
- Navigation.
- App variables.
- Custom meta tags, custom redirects, and forced reviewers.
- Team members with their roles.
- The logo, the favicon, and the Apple icon.

**What is not copied**:

- The custom domain and the alternative domains: the copy is reachable only through its host.
- The Google Tag Manager ID.
- Origination pages.
- The stages of the original application.
- The status: the copy always starts in **Draft**, even if the original is **Enabled**.

The copy keeps the publication state of the original: what is published in the original is published in the copy, and unpublished changes remain as pending changes. Since the copy starts in **Draft**, it is not visible to the public until you change its status to **Enabled**.

:::warning Origination pages are not copied
Cloning does not include the origination pages of the original application. If the copy needs them, you must [create them](/en/platform/channels/pages.html#create-a-page) again in the copy. The copy stays connected to the same realm as the original, but each origination can be linked to a single page: when you create the page, you can only choose published originations that do not have an associated page yet, so the ones used by the original application are not listed.
:::

:::tip Tip
Cloning takes some time and runs in the background. While it lasts, the window shows the message "This will take some time, the app is being cloned" and the copy does not appear in the applications list yet.
:::

:::warning Attention
Cloning is subject to your plan's maximum number of applications. If you have already reached that maximum, the operation fails with the message "You've reached the maximum number of apps for your current plan".
:::

:::tip Cloning is not the same as creating a stage
[Adding a stage](/en/platform/channels/sites.html#add-a-new-stage) also copies a web application, but the result is another stage of the same application, meant for developing and then synchronizing the changes back. Cloning, on the other hand, produces an independent application that does not synchronize with the original.
:::

## Application Overview

**Overview** is the entry screen of every web application: it is where you land when you select it in the applications list, and where you return with the **Overview** option in the side menu.

In the main column you find:

- Direct access to **Pages**, **Navigation**, **Widgets**, and **Templates**, each with the number of elements in the application.
- **Activity**: the log of the actions administrators have performed on the application.

In the side column you find the application's identification data:

- **Stage**: the stage you are working on, next to the access to the synchronization view.
- **Status**: **Pending changes** if there are unpublished elements, or **Published** if there are none.
- **Realm**: the realm the application is linked to, or **None**.
- **Privacy**: **Public** or **Private**.
- **Time zone**, **Language**, **Description**, and **ID** of the application.

In the header you see the date of the last release, the access to the application's **Preview**, and the **Publish** button, which opens the [Review and Joint Publication](/en/platform/channels/sites.html#review-and-joint-publication) screen. **Publish** is only available to those with the **Admin Synchronizations** or **Manage Channels** permission, and it is disabled when there are no pending changes.

### Pending changes to publish

When the application has [team review](/en/platform/channels/sites.html#team-review) enabled, one of these three messages appears under the **Pending changes** status:

- **All changes are approved**: the review conditions are met and you can publish.
- **Changes need review**: there are no approvals yet, and the **Publish** button remains disabled.
- **Some changes are not approved and need review**: there are partial approvals.

### Access to synchronization

The **Stage** block only appears if your role has the **Admin Synchronizations**, **View Synchronizations**, or **Manage Channels** permission, and the button changes depending on which one:

- With **Admin Synchronizations** or **Manage Channels** you see **Synchronize** and you can [synchronize the stage](/en/platform/channels/sites.html#synchronize-a-stage). If you are in the `main` stage and the application has no other stages in **Enabled** or **Draft** status, you see **Synchronize (read only)** even if you have these permissions.
- With **View Synchronizations** you see **Synchronize (read only)**: you enter the synchronization view and review the differences, but you cannot apply them.

If you can synchronize and the application has unpublished changes, a warning icon appears next to the stage name with the message "Before sync you have to publish all your changes", and when you click **Synchronize**, Modyo asks for confirmation before continuing.

## Review and Joint Publication

On the review and joint publication screen, you can see all the pending changes to be published in your web app. To view the changes, click on the **view** button.

### Publish jointly

To make a joint publication in your web application, follow these steps:

1. In the side menu, click **channels**.
1. Click on your web application.
1. In the summary screen you can see the pending changes to be published. Click on the **publish** button to preview and select the changes.
1. Select the changes you want to publish.
1. Click on the **publish** button.


:::tip Tip
If you click **publish** on a particular article (e.g., publish a page), the Review and Publish window will open with this article selected to see the pending changes.
:::

## Search

When you create a web application with Modyo, your users can search your web apps and all their content using the search function. This can be done using the `/search` URL or by accessing the dedicated search page.

The search engine also finds partial matches within words, starting at 3 characters: for example, a page named `Sunflower` appears when searching for `sun` or `flower`. Exact matches are still shown first in the results.

### Enable or disable search

To enable or disable the search functionality, follow these steps:

1. In the side menu, click **channels**.
1. Click on your web application.
1. Click on **general**.
1. In the privacy section, enable or disable the **enable search** box, as required.
1. Click **save**.

With **Enable search** unchecked, the web app's `/search` and `/search.json` paths respond with a 404 error.

### Search template

You can control the appearance and search functionalities in your web app using the _search_ [template](/en/platform/channels/sites.html#search-template).

This template is available by default in the templates section and contains all the Liquid code needed to carry out queries in your web app. By default, when making a query, the records are displayed in list form, with their title, description, and a link to their address. You can modify the template to adapt it to your needs.

To access this template:

1. In the side menu, click **channels**.
1. Select your web application.
1. Click on **templates** in the side menu.
1. In the views section, in the right column, and under the search category, click **show**.

To access the search template, append _search_ or _search.json_ to your web app's URL.

For example:
 - `test.modyo.com/mySite/search`
 - `test.modyo.com/mySite/search.json`


### Search.json

You can also use "search.json" to integrate the search engine in a more personalized way.

To access this API, add "search.json" to your web app's URL along with your query. For example: test.modyo.com/mySite/search.json?query=MyQuery

Customize your queries as follows:


| Parameter | Description |
|-----------|-------------|
| **query** | The term you want to search for. The query goes through the published pages of your web app. For [content pages](/en/platform/channels/pages.html#content-page), it goes through the published entries of their content type instead of the page itself, and each result links to the entry within that page. Entries of a content type that has no content page in the web app do not appear. The search engine only takes its first 15 characters into account. |
| **page** | The results page you want to get. Defaults to 1. |
| **per_page** | How many results each page carries. Defaults to 15. |
| **more** | A free value the search engine does not use to filter: it is only made available to the search template as the `params_more` variable. |

If the visitor is not logged in, the search only returns public pages and entries. If they are logged in, it also returns private ones that have no segments assigned or that share at least one segment with them.

Each result carries four fields: `title`, `description`, `url` and `site_name`. The response also includes a `meta` object with `total_entries`, `per_page`, `current_page` and `total_pages`, which comes back empty when the query finds nothing.

:::warning Warning
`multi=true` is not a parameter of this API and adding it to the URL has no effect at all. Searching across several web apps is resolved solely from the settings of the web app you are querying from.
:::

:::tip Tip
The total number of results is capped at 100, no matter the `per_page` you ask for: from there on the following pages come back empty and you need to refine the query. In the search template, [site_search.have_less_relevant_results](/en/platform/channels/liquid-markup/objects.html#site-search) tells you when results were left out of that cap.
:::

### Searching across several web apps

A search can span several web apps in the same account. That mode is not turned on from the URL: it depends on two checkboxes in the **Privacy** section of the settings of the web app the search runs from, **Enable search** and **Enable search on multiple sites**. The second one can only be checked if the first one is checked.

With both checked, the search goes through the originating web app and every web app in the account that meets these three conditions:

- It has **Enable search** checked.
- It is not a stage of another web app.
- It has the same language as the web app the search runs from.

In this mode each result states which web app it comes from in its `site_name` field, and in the search template [site_search.multi](/en/platform/channels/liquid-markup/objects.html#site-search) lets you show it only when the search spans several web apps.

## Web Application Settings

In the application configuration section, you can customize your web app so that your visitors, customers, developers, and administrators view your web app differently. As well as to optimize the SEO of your application.


### General

In this section you can configure:

- **Application name**: This field is used as the default title for your web app's SEO.
- **Description**

:::warning Attention

Changes to the name and description are immediately reflected in Modyo. The update in search results will be seen once search engines complete their reindexing process.

:::
- **Application logo**: Image displayed in the upper left.
- **Application language**: The language in which your web app is available. Options are: Spanish, English, and Portuguese.
- **Time zone**: The time zone in which date and time fields are displayed in the app. This setting affects all sections, including pages, navigation, and templates, as well as Liquid calls to web application data.


:::warning Attention
Time in content is managed in the [general](/en/platform/core/configuration.html#general-configuration) section of the account settings.
:::

- **Google Tag Manager ID**: Adds a Google Tag Manager identifier to insert scripts for tracking and measuring events.

By default, new Modyo themes include snippets to automatically inject Google Tag Manager scripts into the `<head>` and `<body>` tags of web applications.

To access these snippets:

1. In the side menu, click on channels.
1. Select your web application.
1. Click on templates in the side menu
1. In the right column, click on snippets and go to the general section. You can embed them in the _head_ snippet and in the _home_ and _base_ views.

**To create custom snippets**:

**For the _head_**:

1. Use this code. The `nonce` attribute lets the browser run the _script_ when the app uses a nonce-based content security policy, such as the one preloaded when you enable [Security Headers](/en/platform/channels/sites.html#security-headers). The code also assigns the nonce to the _script_ that loads `gtm.js`, so the browser accepts it even if your policy does not include `'strict-dynamic'`:

```liquid
{% if site.tag_manager_id != '' %}

<!-- Google Tag Manager -->
<script nonce="{{csp_nonce}}">(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;j.setAttribute('nonce','{{csp_nonce}}');f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','{{site.tag_manager_id}}');</script>
<!-- End Google Tag Manager -->

{% endif %}
```
2. Embed the snippet in the _head_ of the web app using {% snippet "gtm-head" %}, replacing "gtm-head" with the name you gave the snippet.

**For the _body_**

1. Use this code:

```liquid
{% if site.tag_manager_id != '' %}

<!-- Google Tag Manager (noscript) -->
<noscript>
<iframe src="https://www.googletagmanager.com/ns.html?id={{ site.tag_manager_id }}" height="0" width="0"
style="display:none;visibility:hidden">
</iframe>
</noscript>
<!-- End Google Tag Manager (noscript) -->

{% endif %}
```

2. Embed the snippet inside the body tags of the _home_ and _base_ views using {% snippet "gtm-body" %}, replacing "gtm-body" with the name you gave the snippet.

With this configuration complete, when there is a value associated with the **Google Tag Manager ID** field, the scripts will be automatically injected. This will allow you to create events in Google Tag Manager to record your users' actions.


**Visualization**
- **Favicon**: Image displayed next to the address bar.
- **Apple icon**: An image that is displayed on iOS mobile devices when you mark the application as a favorite.

**Privacy**
- **Public**: All visitors can view the web app and its content without logging in.
- **Private**: Only users of the application's realm with an active session can view the web app. To save this option, the application must have a realm assigned with **Change Realm**; otherwise, Modyo doesn't save the change and asks you to configure a realm first.
- **Show home to public visitors**: The web app's home page is shown to all visitors, even those who are not logged in. When navigating to any other page, registration or login is required.
- **Redirect to home when a URL is not found**: By default, the web application shows a 404 error when the user accesses a non-existent URL. If you check this option, the user will be redirected to the web app's home page instead of the 404.
- **Enable search**: Activates the search function in the web app.
- **Enable search on multiple sites**: Extends this web app's search to the rest of the web apps in the account. The checkbox stays disabled while **Enable search** is unchecked.

:::tip Tip
This mode is not requested from the query URL: `multi=true` in `search.json` has no effect at all. Check which web apps take part in the search in [Searching across several web apps](/en/platform/channels/sites.html#searching-across-several-web-apps).
:::


**Danger Zone**

::: danger Danger
Proceed with caution when modifying these options, as they can affect access to your web application and your users' experience.
:::

- **Change host**: This action modifies the visibility and accessibility of the application. Changing the host can impact the visibility and availability of the web application.
- **Change realm**: Displays the application's realm. When you change the realm, you lose all privacy settings in your web apps, pages, and navigation, and the site's origination pages lose the reference to their current origination. You can choose a realm or one of its [stages](/en/platform/customers/realms.html#stages). While the application has a realm or one of its stages selected, that realm can't be deleted. If you choose **None**, the application's privacy goes back to **Public**.
- **Change status**: Changes the application's status. Options are:
	* Enabled: Editable and visible to the public.
	* Draft: Modifiable but not visible to the public. Only account administrators with an active Modyo Platform session can view it. This is the state in which every newly created web application starts. Robots.txt, PWAs, and the manifest are disabled in this state.
	* Disabled: Not editable or visible. In this state, it is not accessible or visible to users.
- **Delete App**: Initiates the asynchronous deletion of the application and all its elements, such as pages and widgets, as well as all its stages.

::: danger Danger
Deleting a web application is irreversible.

When you press the delete button, the system asks you to enter the textual name of the application to confirm the action. Once confirmed, you cannot access the application or its elements.
:::

### SEO

SEO (Search Engine Optimization) is fundamental for search engine positioning. Users rely on good SEO settings to find your application.

You can configure:

- **Tagline**: Description in search engines, below the web application name.
- **Enable sitemap.xml from this site**: Publishes the web application's `sitemap.xml` file, available for all public sites. If you disable it, or if the site is not public, the file URL responds with a 404 error.
- **Automatically update the sitemap.xml file for me**: Allows Modyo to automatically create and maintain the sitemap.xml; the generated file does not include private pages. Disable this option to edit the custom file.
- **Custom sitemap.xml file**: Sitemap content that allows search engines to index the web app's content. Editable when the automatic update is disabled.
- **Enable robots.txt from this site**: Publishes the site's `robots.txt` file and enables its editing. This option is only available for sites with a custom domain enabled; if it is disabled, the file URL responds with a 404 error.
- **Custom robots.txt file**: Content of the robots.txt, which tells web crawlers which parts of the application they may or may not index.
- **Enable llms.txt from this site**: Publishes the web application's `llms.txt` file at the `/llms.txt` path. It is a Markdown file that helps large language models (LLMs) understand the site's content, and it is available for all public sites. This option is disabled by default; if it is disabled, or if the site is not public, the file URL responds with a 404 error.
- **Automatically update the llms.txt file for me**: Allows Modyo to automatically create and maintain the llms.txt with the web application's name, tagline, and description, plus links to its pages grouped into the **Pages** and **Content** sections. Private pages are never included. Disable this option to edit the custom file.
- **Custom llms.txt file**: Content of the llms.txt when automatic updates are disabled.

:::tip Tip
There are also sitemap.xml, robots.txt, and llms.txt file configurations at the account level. The account's llms.txt is enabled by default, is generated from the public production sites without a custom domain that you add to its list, and also supports a custom file. See [Account SEO](/en/platform/core/configuration.html#account-seo).
:::

- **Custom meta tags**: Allows you to configure meta tags for all pages and their default values. Click **+ new meta tag** to create a new one.
- **Replicate meta tag on pages**: When creating a new meta tag, select this option to propagate the meta tag and its value across all pages of the web app. You must save changes to meta tags and publish all modified pages for the new meta tags to take effect.

:::warning Attention
Only application administrators can add meta tags. Developers can add and remove meta tags page by page.
:::

#### On-Page vs. Off-Page SEO

Also known as on-site and off-site SEO, these terms refer to actions you can take on and off a web page to improve visibility in search engines. For better positioning, we recommend using both strategies together.

##### On-Page SEO

To improve on-page SEO:

- Use keywords in the platform's SEO section and on your pages.
- Include keywords in the URL.
- Add relevant links to other sections of your application.



##### Off-Page SEO

To improve off-page SEO:

- Promote content on social networks and other distribution channels.
- Encourage alliances and collaborations with authoritative media on the subject.



### PWA

Modyo allows you to implement Progressive Web Apps (PWA) in your digital channels, offering an enhanced experience to your users. To use PWA functionalities, you must enable the options you require in your project.

#### Main Service Worker

Activate the Service Worker so that your digital channel can cache data, work offline, and provide an improved experience to your users, even with an unstable connection.

To enable the service worker, follow these steps:

1. In the side menu, click channels.
1. Select your web application.
1. Click on application settings.
1. Check the enable primary service worker box.
1. Click **save**.

Once activated and saved, the following route is created:


```bash
https://[domain]/[site-name]/serviceworker.js
```

To modify the service worker, follow these steps:

1.  In the side menu, click channels.
1. Select your web application.
1. Click on templates in the side menu.
1. Click on the snippets tab in the right column.
1. In the service worker section, select the file you want to modify.
1. Click **save**.
1. Click **publish**.


:::warning Attention
It is necessary to customize and save the service worker code to integrate these functions into your web app.
:::

:::warning Attention
If you disable the service worker, your web application will continue to function, with basic functions and without the benefits of the service worker.
:::


#### WebPush Notifications

Allow your users to receive WebPush notifications along with notification campaigns. To send messages to your users, you must ensure that your application is linked to a realm and the application status is set to **Enabled**. Notification management is done through the [messaging tool](/en/platform/customers/messaging).

#### PWA Manifest

 The manifest indicates how you want a browser to display your digital channel. To activate the manifest:

1. In the side menu, click channels.
1. Select your web application.
1. Click on application settings.
1. Click on PWA.
1. Check the enable PWA manifest box.
1. In the modal, fill in the fields.
1. Click **generate**.
1. Click **save** in the modal.
1. Click **save**.


When the manifest is activated, this route is created:


```bash
https://[domain]/[site-name]/manifest.json
```

It is necessary to implement the manifest on each page of the PWA through [Templates](/en/platform/channels/templates), in the ``head`` snippet.


:::warning Attention
If you do not customize the content of the PWA manifest and add the route in templates, the manifest will be created blank and will have no effect.
:::



### Domains

In the domains section, you can view and modify the public location of your web application.

:::warning Attention
It is essential to inform all platform members about any changes you make in this section.
:::

The **Host** is the location of the web application within the platform domain, and you can change it in **App settings** > **General**, in the **Danger zone** section.

Activate the **Enable custom domains** checkbox to enable the fields in this section:
- **Primary domain**: Main address of the web application. Alternative domains will be redirected to this domain.
- **Alternative domain 1 (optional)** and **Alternative domain 2 (optional)**: Additional addresses that can also be used to reach the web application. They are not a fallback for the primary domain: every visit that comes in through one of these domains is always redirected to the primary domain, preserving the requested path.
- **Redirect type for alternative domains**: The HTTP code with which alternative domains redirect to the primary domain: **301 Moved Permanently**, which signals search engines to transfer SEO ranking to the primary domain, or **302 Found (Temporary)**. New configurations use 301 by default; sites that already had alternative domains configured keep 302 until you choose to change it.

:::tip Permanent redirects
Browsers cache 301 redirects aggressively: if you later switch to 302, visitors who already received the permanent redirect may take a while to see the change.
:::


For the custom domain to work, the domain's CNAME record in your DNS must point to the target shown on screen under the **Enable custom domains** checkbox. Custom domains are not available in trial accounts: the checkbox is disabled and the screen shows the notice "You can’t use this option in a trial account".

With custom domains enabled, anyone who reaches the web application through its URL in the platform domain, the one that includes the **Host**, is redirected to the primary domain, preserving the requested path.

:::warning Attention
These hosts are reserved by Modyo. They are not available as hosts for your web apps:
<table style="border: none;"><tr style="border: none;">
<td style="border: none;"><ul>
<li>404</li>
<li>422</li>
<li>500</li>
<li>activate</li>
<li>admin</li>
<li>api</li>
<li>assets</li>
</ul></td>
<td style="border: none;"><ul>
<li>auth</li>
<li>callback</li>
<li>code_generators</li>
<li>crossdomain</li>
<li>dist</li>
<li>login</li>
</ul></td>
<td style="border: none;"><ul>
<li>logout</li>
<li>mailing</li>
<li>panel</li>
<li>password</li>
<li>profile</li>
<li>rails</li>
</ul></td>
<td style="border: none;"><ul>
<li>realms</li>
<li>robots</li>
<li>session</li>
<li>signup</li>
<li>sitemap</li>
<li>status</li>
</ul></td>
<td style="border: none;  vertical-align: top;"><ul>
<li>try</li>
<li>uploads</li>
<li>users</li>
<li>welcome</li>
<li>widgets</li>
</ul></td>
</tr></table>
:::

A [realm](/en/platform/customers/settings.html#domains) of your own account can use the same custom domain as your web app: the `/realms` and `/api/customers/realms` routes are answered by the realm and the rest by the web app. On a custom domain, those paths are reserved for realms: if no realm uses that domain, the platform answers 404 and the web app doesn't handle them.

### Stages

Using stages in your web application allows you to implement a continuous integration and deployment (CI/CD) approach to add new functionality without affecting what is already published.

The main advantages of having different stages in your web apps are:

- Focused development: Develop in the current stage without modifying the published web app.
- Flexible customization: Create and use local variables, widgets, and templates to customize the experience or visualize changes.
- Easy integration: When you finish the changes in one stage, you can integrate them into another.

Each stage is a working version of the same web application, with its own host, its own elements, and its own publication state. The `main` stage is the original application. The other stages are created from `main` or from another stage and start in **Draft** status, so they are not visible to the public.

A typical use of stages is the following:

1. Create a stage from `main`, for example `qa`.
1. Develop and publish the changes in `qa`, and review them on its host without affecting what the public sees in `main`.
1. [Synchronize](/en/platform/channels/sites.html#synchronize-a-stage) the changes from `qa` to `main`.
1. Publish the synchronized changes in `main` so they reach the public.

:::warning Warning
- A web app can have a maximum of four stages.
- Changes you make to a stage are only reflected in that stage.
- Realms also have their own stages, independent from web app stages. See [Stages](/en/platform/customers/realms.html#stages) in Realms.
- Custom redirections are disabled in stages. They can only be used in the `main` stage.
- When it is created, each stage copies the PWA settings of its source stage. You can then change them in each stage separately.
- The team members section is separate in each `main` stage. Add members to enable team review.
- You can have the same members with different roles and permissions for each stage.
- Origination pages are copied to the new stage without their linked origination. Since each origination allows only one page, to use them in the stage you must link a different origination from the same realm.
:::

#### Add a New Stage

Before you create a stage, publish the pending changes of the source stage. If it has unpublished changes, the window warns you and the **Create** button stays disabled. Publish the changes and open the window again.

To add a new stage to your web app, follow these steps:

1. In the side menu, click channels.
1. Select your web application.
1. Click on application settings.
1. Click on stages.
1. Click on **+ new stage**.
1. Select the source stage and name your new stage.
1. Click **Create**.

The stage creation continues in the background, so you can close the window. While it lasts, the new stage does not appear in the stages list. If you keep the window open, when it finishes you see one of these results:

- If all the elements were cloned, the message "Environment successfully created" appears and the list refreshes.
- If some elements could not be cloned, the stage is created anyway and the window shows the list of those elements and the reason for each one, along with the message "The stage was created, but some elements could not be cloned. The details are in the stage creation log."
- If the creation could not be completed, the window shows the message "The stage creation could not be completed".


:::tip Tip
In the summary section of your web application, you can see the details of the current stage. You can also click on the name of your web app to display a list of its stages and navigate between them.
:::

#### Settings of Each Stage

Each stage has its own settings. When it is created, it copies the settings of its source stage:

- The settings of the [General](/en/platform/channels/sites.html#general) and [PWA](/en/platform/channels/sites.html#pwa) sections, including the linked realm.
- The [site variables](/en/platform/channels/sites.html#site-variables).
- Custom meta tags and forced reviewers.
- Team members with their roles.

It does not copy custom redirects, the custom domain, the alternative domains, or the Google Tag Manager ID.

From then on, the settings of each stage are independent: the changes you make in one stage are not carried over to the others, not even when you synchronize. This way, each stage can have different values in its site variables, for example the URL of a test API in `qa` and the production one in `main`.

Each stage can also be linked to a different realm. To change it, go to the stage you want to modify, open [General](/en/platform/channels/sites.html#general) and, in **Danger zone**, use **Change Realm**. You can choose a realm or one of its [stages](/en/platform/customers/realms.html#stages): for example, link the `qa` stage of your web application to a test stage of the realm, so that test users do not mix with real users.

#### Synchronize a Stage

:::warning Attention
- It is not possible to synchronize elements that were created manually and separately in different stages prior to synchronization. In these cases, the manually created elements must first be deleted, and they will then be automatically recreated through the synchronization process.
- The platform only allows the synchronization of published changes. Ensure that you do not have any pending changes to be published before starting the synchronization.
:::

To synchronize a stage, follow these steps:

1. In the side menu, click channels.
1. Click on the name of your web application and select the stage you want to synchronize from.
1. In the summary view, click **synchronize**.
1. In the synchronizations view, select the stage you want to synchronize to. In this view, you can see all the elements with differences between the selected stages. Click on view for more details on the changes.
1. Check the boxes for the elements you want to synchronize.
1. Click on **synchronize**

The synchronized elements remain as pending changes in the destination stage. Publish them there to make them visible.

**What is synchronized**:

- Widget, content, and origination pages, as well as the home page.
- Navigation menus.
- Widgets.
- Templates, including snippets.

**What is not synchronized**:

- The stage settings, including the linked realm. See [Settings of Each Stage](/en/platform/channels/sites.html#settings-of-each-stage).
- Site variables.
- Team members and their roles.
- Custom redirects.
- Content entries: they belong to the account's [spaces](/en/platform/content/spaces.html), not to the web application, so they are not part of any stage.


:::warning Attention
- Pages and menu items associated with segments are also synchronized. If the element already exists in the destination stage with assigned segments, it keeps those segments and does not take the ones from the source stage; if it has none, it receives the ones from the source.
- The origination linked to an origination page is not synchronized either: each stage keeps its own, and that difference does not appear in the list of elements to synchronize.
:::

#### Delete a Stage

To delete a stage, follow these steps:
1. In the side menu, click channels.
1. Click on the name of your web application and select the stage you want to delete.
1. Click on application settings.
1. Click on General.
1. In the danger zone section, click **delete stage**.
1. In **App name**, enter the full name of the stage exactly as it appears in the **App Name** field of the General section (for example, `qa My site`, not just `qa`).
1. Click **delete**.


:::warning Warning
Once you confirm the deletion, Modyo starts an asynchronous process, and you will not be able to access the stage again.

Deleting a stage deletes all elements associated with that stage in the web application, including pages and widgets. In addition, the configuration of equipment, roles, and other relevant aspects related to the stage are eliminated.
:::

### Team Review

Team Review is a tool that allows you to control the content publication process in Modyo.

By activating Team Review using the **Enable team review** checkbox, you establish that each item must go through different review stages before it can be published.

Once you have enabled team review, you can perform the following actions:

- Define the **number of approvals** required for an item to be published.
- **Restrict reviewer selection** - Only the person submitting for review can select who should review the content, and only those reviewers can approve the content.
- **Force review** - By activating this option, at least one of the users designated as reviewers must approve the item before publication.
- **Require all** - With this option active, you require that all users designated as reviewers approve the item before it can be published.


:::warning Attention
When you check or uncheck **Enable team review** and save, every item in the application that was **In review** or **Approved** goes back to **Draft**. If team review stays enabled, send them to review again.
:::

### Team Members

To efficiently organize and manage work in Modyo, you can select the team members who will participate in the development of each site, granting them access to writing, reviewing, and/or publishing tasks.

The site administrator can manually assign users and the role that enables each of the functions: one of the default roles or a custom role with the **Channels** scope.


#### Add a New Member
To add a new member to your site, follow these steps:

1. From the Modyo Platform main menu, expand the **Channels** section.
1. Select your site.
1. Expand **Site Settings**.
1. Click on **Team Members**.
1. Press the **+ Add Member** button.
1. Search for and select the user you want to add to the site and choose a role for them.
1. Click **Add**.

#### Modify a Role
To modify an administrator's role, follow these steps:
1. Click on the administrator's name.
1. In the modal that opens, select the new role.
1. Press **Update** to confirm the change.

The default roles with the **Channels** scope are listed below. For the details of each one, see [Site-level roles](/en/platform/core/roles.html#site-level-roles):

- **Viewer**: This user can view the site's pages, menus, templates, and widgets and the global variables, view differences between versions, and leave comments. They can also access the synchronization view and view pending changes to synchronize. This role is not authorized to perform any action that implies a change in the platform.
- **Developer**: This user is in charge of the structural resource development. They can create, modify, and submit pages, widgets, menus, and templates for review. All actions performed by a Developer must go through a review process before publication. They can restore a previous version of these resources (_rollback_), but do not have permissions to publish or delete them, nor to modify the site's configuration. There is a variant of this role called Developer CLI, which in addition to the permissions of a Developer, allows updating widgets from external applications, such as the [modyo-cli](/en/platform/channels/cli.html).
- **Developer CLI**: Can create, modify, and submit pages, widgets, the menu, and templates for review. In addition, they can push widgets from external applications.
- **Reviewer**: This role allows for the correction, approval, or discarding of the work done by Developers. They can create, modify, submit for review, and approve pages, widgets, menus, and templates. They can also publish when review conditions are met. They cannot edit the site settings.
- **Admin**: The Site Administrator has the same privileges as the previous roles and has the ability to configure the entire site. This includes the creation, modification, submission for review, and approval of pages, widgets, menus, and templates. In addition, they can publish without requiring team review validation.

When you add a member or modify their role, the list shows the roles with the **Channels** scope that currently exist in the account: the default roles, under their current name if they were renamed, and the [custom roles](/en/platform/core/roles.html#custom-roles) with that scope. A default role that was deleted no longer appears.

#### Delete an Administrator
To remove an administrator from the site, follow these steps:
1. Check the box next to the administrator's name.
2. Click on the **Delete** button at the end of the list, at the bottom left of the screen.

### Custom Redirects

Modyo has a custom redirect system that will allow you to take a URL from your site and automatically redirect it via a 301 or 302 code to another section of the site.

In this view, you will find a table with all the redirects that currently exist on the site. You can search by path or description.

To create a new redirect, click the **New redirection** button. In the window, fill in **Source path**, **Destination path**, and **HTTP Redirection Code** and, optionally, a **Description**; then click **Add redirection**. The source path is written after the application URL, without the leading slash.

#### Enable and disable redirects

Each redirect has a switch in the **Enabled** column that allows you to temporarily disable it without deleting it, and re-enable it when you need it. You can also enable or disable several redirects at once by selecting them and using the **Enable** and **Disable** bulk actions.

A disabled redirect stops applying immediately: its source URL resolves again as a normal site resource (an existing page or a 404 error). When re-enabled, it redirects again immediately, preserving the configured 301 or 302 code.

New redirects, including those imported via CSV, are created enabled.

:::warning Attention
The redirects table is the second to last in precedence, so if there is a URL on the site that points to a [page](/en/platform/channels/pages) or a default view, you will see that view instead of being redirected through the custom redirects table.
:::

In addition to creating redirects one by one, you can import a [CSV file](/assets/examples/custom-redirections.csv) with up to 1000 redirects (not counting the header row, if you check **The first row is the header**) and a maximum size of 2 MB.

:::warning Warning
The required columns to import redirects are origin and destination.

You can select a 301 or 302 response code for all elements without having to add an additional column.

If you are importing a redirect with an already registered origin, you will not be able to start the import process. Adjust your CSV file by deleting the row with the existing origin, or delete the custom redirect record from the site where you are trying to import the origin.

Platform reserved paths can't be used as a source path, either when you create a redirect or when you import it: `404`, `422`, `500`, `admin`, `auth`, `crossdomain`, `dist`, `forms`, `javascript`, `login`, `logout`, `manifest`, `ping`, `preview`, `profile`, `realms`, `robots`, `search`, `serviceworker`, `session`, `site_logout`, `sitemap`, `stylesheets`, `uploads`, and `widget_manager`. The restriction applies when the source path is exactly one of them. If the file includes any of them, the import fails and none of the file's redirects are imported.
:::

The hierarchy of locations on Modyo sites follows this order:

1. [Default views (Home, search)](/en/platform/channels/templates)
1. [Pages](/en/platform/channels/pages)
1. Custom Redirects
1. [Site 404 error settings](/en/platform/channels/sites.html#general)

:::warning Conditions for a redirect
For a redirect to be successful, the source path cannot exist or must be unpublished. If the source is a published page with subpages, you must unpublish the subpages before unpublishing the main page.
:::

:::tip Tip
Starting in version 10.1, redirections to sites outside the Modyo account are possible.
:::

### Security Headers

Enable this module for your site to configure HTTP security headers. Please note that this action cannot be undone. Once enabled, you will have full control over the headers you want to use.

When you click **Enable security headers for this app**, the app settings replace the platform's global security headers configuration and Modyo loads these initial values:

- **Enable Strict-Transport-Security (HSTS)** on, with a **Duration (max age)** of 1 year and **Include subdomains** checked.
- **Enable Referrer-Policy** on, with the `strict-origin-when-cross-origin` directive, unless the platform's global configuration defines another one.
- **Enable X-Frame-Options** on, with the `DENY` directive, unless the platform's global configuration defines another one.
- The Content-Security-Policy and Content-Security-Policy-Report-Only text areas prefilled with a [strict policy](/en/platform/channels/sites.html#content-security-policy-csp).
- **Enable Content-Security-Policy**, **Enable Content-Security-Policy-Report-Only**, **Enable X-Content-Type-Options** and **Enable Permissions-Policy** on only if the platform defines a default value for sites for those _headers_.
- **Enable Cross-Origin-Embedder-Policy**, **Enable Cross-Origin-Opener-Policy** and **Enable Cross-Origin-Resource-Policy** off.

Review these values before you publish the site. [Recommended values](/en/platform/channels/sites.html#recommended-values) lists a suggested baseline for each _header_.

#### HTTP Strict Transport Security (HSTS)

Indicates to the browser that it can only access the site via HTTPS.
- **Duration (max age)**: Sets the time the browser accesses the site only via HTTPS. You can choose **6 months**, **1 year**, or **2 years**.
- **Preload**: Includes the preload directive. For more information, see [HSTS Preload List Submission](https://hstspreload.org/).
- **Include subdomains**: Applies the HSTS rule to all subdomains on the site.

#### Referrer-Policy

The _header_ `Referer` contains information from the previous web page from which it is linking. With the _header_ `Referrer-Policy`, you can control how much information should be included in the _header_ `Referer`.

- **no-referrer**: Does not send _referrer_ information.
- **no-referrer-when-downgrade**: Does not send _referrer_ information to a less secure destination.
- **origin**: Sends only the origin domain, removes paths and _query string_.
- **origin-when-cross-origin**: Sends _referrer_ information for _requests_ from the same origin. Removes paths and _query string_ for other destinations.
- **same-origin**: Sends _referrer_ information only for _requests_ from the same origin.
- **strict-origin**: Sends the origin domain only for _requests_ of the same security level and does not send _referrer_ information to less secure destinations.
- **strict-origin-when-cross-origin**: Sends _referrer_ information for _requests_ from the same origin. Sends the origin only if the security level is the same, and does not send _referrer_ information to less secure destinations.
- **unsafe-url**: Always sends _referrer_ information.

#### X-Frame-Options

Indicates whether your site can be included in a `frame`, `iframe`, `embed`, or `object`.
- **DENY**: The site cannot be displayed in a _frame_.
- **SAMEORIGIN**: The site can be displayed in _frames_ from the same domain.

#### X-Content-Type-Options

Indicates that the _MIME types_ announced in the _header_ `Content-Type` must be followed to avoid _MIME type sniffing_.

#### Reporting-Endpoints

Declares the destinations the browser sends the reports generated by other _headers_ to, such as content security policy violations. This is the _header_ you need to enable in order to use the `report-to` directive inside your CSP.

In the text area, write one or more destinations in the form `name="URL"`, separated by commas:

```bash
default="https://example.com/reports", csp-endpoint="https://example.com/csp"
```

Then reference the destination name from your policy, for example `report-to csp-endpoint`.

#### Content-Security-Policy (CSP)

Controls which resources the browser can load on the site to mitigate data injection attacks and _cross-site scripting_. While **Enable Content-Security-Policy** is off, the app does not send this _header_ and the browser loads resources from anywhere.

When you enable the module, the text area is prefilled with a strict policy: it starts from `default-src 'none'` and requires the page nonce, interpolated with the `csp_nonce` variable, on `script` and `style` _tags_. If the CSP is on with that value and you do not adapt it, the browser blocks the _scripts_ in your templates that do not carry the `nonce` attribute, even if they load from the site itself, as well as resources from origins the policy does not list, so it is important to design a policy appropriate for your site.

Freely specify your content security policy in the text area. For a complete guide on how to write your policy, see [Content Security Policy (CSP) from Mozilla Developer Network.](https://developer.mozilla.org/es/docs/Web/HTTP/CSP)

:::warning Attention
A very strict value can interfere with some features like [Google Tag Manager](/en/platform/channels/sites.html#general), [PWA](/en/platform/channels/sites#pwa), [Widgets](/en/platform/channels/widgets), [Asset Manager](/en/platform/content/asset-manager), the [Incode Drop-in modality](/en/platform/customers/origination.html#drop-in-requirements), and [identity verification](/en/platform/customers/origination.html#identity-verification) with Amazon Rekognition, including the [selfie with liveness check](/en/platform/customers/origination.html#selfie), or with NAAT.TECH. These integrations load resources from each provider that you must add to your policy.
:::

A production-ready policy must ensure that all resources, such as images and stylesheets, are loaded from trusted sources and requires that all scripts are secure and reliable for the application. For example, a strict policy for the _minimal template_, using the page nonce like the policy Modyo prefills, would look like this:

```bash
default-src 'none'; script-src 'nonce-{{csp_nonce}}' 'strict-dynamic'; style-src 'self' 'nonce-{{csp_nonce}}' https://cdn.materialdesignicons.com; img-src 'self' https://cloud.modyocdn.com data:; font-src 'self' https://cloud.modyocdn.com https://cdn.materialdesignicons.com; connect-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'self'; form-action 'self'
```

In this policy:

- `default-src 'none'` serves as a _fallback_ for any type of resource that has no directive of its own and blocks it, so only what you explicitly allow is loaded.
- `script-src` only runs the _scripts_ that carry the page nonce. With `'strict-dynamic'`, the _scripts_ loaded by those _scripts_ also run, and compatible browsers ignore any origin or `'self'` you add to the directive, so every _script_ in your templates needs the `nonce` attribute, even if it loads from the site itself or from the CDN.
- `style-src` allows the stylesheets from the site and from the listed origins, and _inline_ `style` _tags_ only if they carry the nonce. It also blocks the `style` attributes of elements; if your templates use them, add `style-src-attr 'unsafe-inline'`, as the policy Modyo prefills does.
- `base-uri 'self'` prevents an injected `base` _tag_ from pointing to another origin. It only allows a base URL from the site itself, so it doesn't prevent changing the base path within the same origin.
- `object-src 'none'` blocks browser _plugins_, such as `object` and `embed` _tags_.
- `frame-ancestors 'self'` sets which pages can display the site in a _frame_: `'self'` is equivalent to `SAMEORIGIN` in [X-Frame-Options](/en/platform/channels/sites.html#x-frame-options), and `'none'` to `DENY`.
- `form-action 'self'` limits where the site forms can send data.

Always use `https://` origins and add those of the external services your site uses in the matching directive, for example payment gateways in `form-action`.

The current way to work with a nonce is to interpolate the <code v-pre>{{csp_nonce}}</code> variable directly in your policy. Modyo generates a new nonce on every _request_ and replaces the variable both in the _header_ and in the site templates:

```bash
script-src 'self' 'nonce-{{csp_nonce}}'; style-src 'self' 'nonce-{{csp_nonce}}'
```

:::warning The Enable nonce checkbox is deprecated
**Enable nonce** automatically adds the nonce to the `script-src` and `style-src` directives when they are present, but it is marked as deprecated in the product. For new configurations, interpolate <code v-pre>{{csp_nonce}}</code> in the policy so you decide exactly which directives it applies to. Keep in mind that if the nonce in the _header_ does not match the one in the `script` and `style` _tags_ of your templates, the browser blocks those resources and the site renders incompletely.
:::

With the nonce present in your policy, add the `script` and `style` _tags_ of your _templates_ to the allowed list using the same variable:

```liquid
<script nonce="{{csp_nonce}}">
  alert("everything will be ok");
</script>
```

These tools can help you design a strong security policy:
- [Google CSP evaluator](https://csp-evaluator.withgoogle.com)
- [ReportURI](https://report-uri.com/home/analyse)
- [CSP validator](https://cspvalidator.org)

#### Content-Security-Policy-Report-Only

Evaluates a content security policy without enforcing it. The browser blocks nothing: it only reports what the policy would have blocked, which lets you test a strict policy on the site before moving it to the `Content-Security-Policy` _header_.

The text area accepts the same syntax as the CSP, including the <code v-pre>{{csp_nonce}}</code> variable, and it has its own **Enable nonce** checkbox, equally deprecated. To receive the reports, the policy must include a `report-to` directive pointing to a destination declared in [Reporting-Endpoints](/en/platform/channels/sites.html#reporting-endpoints).

#### Permissions-Policy

Allows or denies the use of browser features and APIs for the site; for example, you can restrict privacy-sensitive APIs such as the camera or microphone and automatic video playback.

In the text area, write a comma-separated list of features in the form `feature=(origins)`. An empty list `()` blocks the feature, `self` allows it for the site itself, and a quoted origin delegates it to an _iframe_ from that origin. For example, to block the camera, microphone, and geolocation:

```bash
camera=(), microphone=(), geolocation=()
```

If the site uses [identity verification](/en/platform/customers/origination.html#identity-verification) or the [Identity document](/en/platform/customers/origination.html#identity-document) or [Selfie](/en/platform/customers/origination.html#selfie) fields of an origination, the user needs the camera. In those fields, with Amazon Rekognition, and with the Incode Drop-in modality, the capture takes place on the site page, so allow the camera for the site itself with `camera=(self)`. With NAAT.TECH, part of the capture takes place in the provider's _iframes_, such as the one loaded from the integration's **iFrame URL**, so you also have to delegate the permission to those origins, for example `camera=(self "https://verification.example.com")`, and do the same with any other feature you restrict that the provider needs.

For a complete list of browser-compatible features, see the [MDN Permissions-Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Permissions-Policy).

#### Cross Origin Embedder Policy (COEP)

Configures the embedding of cross-origin resources into the document. For example, if your document has a COEP header with a value of require-corp or credentialless, you can only access certain functions, such as SharedArrayBuffer or Performance.now(), with unrestricted timers.

In **Directive** you can choose:

- **unsafe-none**: The document loads cross-origin resources even if they do not allow it. This is the browser's default behavior.
- **require-corp**: The document only loads cross-origin resources that explicitly allow it through CORS or the `Cross-Origin-Resource-Policy` _header_.
- **credentialless**: The document loads cross-origin resources without their permission, but requests without CORS are sent without credentials, such as _cookies_.

For more information, see the [MDN Cross-Origin-Embedder-Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cross-Origin-Embedder-Policy).

#### Cross Origin Opener Policy (COOP)

Allows you to ensure that a top-level document does not share a browsing context group with cross-origin documents.

COOP isolates the processing of your document, so potential attackers will not be able to access your global object if they open it in a popup, preventing a set of cross-origin attacks.

In **Directive** you can choose:

- **unsafe-none**: The document can share its browsing context group with cross-origin documents, such as the _popups_ it opens. This is the browser's default behavior.
- **same-origin-allow-popups**: Isolates the document from cross-origin documents, but keeps the reference to the _popups_ it opens if they do not set COOP or use `unsafe-none`.
- **same-origin**: The document only shares its browsing context group with same-origin documents that also use `same-origin`.

For more information, review the [MDN Cross-Origin-Opener-Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cross-Origin-Opener-Policy).

#### Cross Origin Resource Policy

Conveys the desire to block cross-origin/cross-site requests without CORS to the specified resource by the browser.

In **Directive** you can choose:

- **same-site**: Only requests from the same site, that is, the same scheme and registrable domain, including its subdomains, can load the resource.
- **same-origin**: Only requests from the same origin, that is, the same scheme, host and port, can load the resource.
- **cross-origin**: Requests from any origin can load the resource.

For more information, see the [MDN Cross-Origin-Resource-Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cross-Origin-Resource-Policy).


#### Service-Worker-Allowed

Widens the maximum _scope_ a _service worker_ can register. By default a _service worker_ only controls the paths under its own location; with this _header_ you can serve it from one path and give it scope over another.

- **Directive**: The path you want to authorize as the scope, for example `/`.

:::tip Sites without a custom domain
On sites that do not have custom domains enabled, Modyo sends the `Service-Worker-Allowed` _header_ pointing to the site path when it serves the [PWA](/en/platform/channels/sites.html#pwa) _service worker_, but only while the security headers module is disabled. Once you enable the module, that automatic _header_ is no longer sent: if your PWA needs it, turn on **Enable Service-Worker-Allowed** and enter the site path in **Directive**, for example `/mySite`.
:::

#### Recommended values

This is a suggested baseline for a production site. Adjust it to the external services your site uses and test it before you enforce it.

| _Header_ | Suggested value | Why |
|----------|-----------------|-----|
| Strict-Transport-Security (HSTS) | **Duration (max age)** of **1 year** or **2 years**, with **Include subdomains** checked. | Forces HTTPS on the site and its subdomains for that whole period. Check **Preload** only if every subdomain of the domain serves HTTPS: the preload list requires a duration of at least 1 year and including subdomains, so **6 months** does not qualify for preload, and getting removed from the list takes months. |
| Referrer-Policy | `strict-origin-when-cross-origin` | Sends the full URL only within the same origin. To other sites it sends only the origin, without paths or parameters, and it sends nothing when going from HTTPS to HTTP. |
| X-Frame-Options | `DENY` if the site is not displayed in _frames_, or `SAMEORIGIN` if you embed it in pages of your own domain. | Prevents other sites from displaying it inside a _frame_ to trick the user (_clickjacking_). Set the same in the CSP `frame-ancestors` directive, because browsers that support it give it priority over this _header_. |
| X-Content-Type-Options | On (`nosniff`) | Prevents the browser from interpreting a file as a type other than the one the server declares, for example an uploaded file as if it were a _script_. |
| Content-Security-Policy (CSP) | A policy with a nonce and `'strict-dynamic'` that includes `base-uri`, `object-src 'none'`, and `frame-ancestors`, like the [strict policy example](/en/platform/channels/sites.html#content-security-policy-csp). | It is the browser's main defense against _script_ injection (_cross-site scripting_). |
| Content-Security-Policy-Report-Only and Reporting-Endpoints | The policy you want to enforce, with a `report-to` directive pointing to a destination of your own. | Lets you see what the policy would block before enforcing it. |
| Permissions-Policy | Block the features the site does not use, for example `camera=(), microphone=(), geolocation=()`. | Reduces what a third-party _script_ or an embedded _iframe_ can do. If you use identity verification with the camera, review the exceptions in [Permissions-Policy](/en/platform/channels/sites.html#permissions-policy). |
| Cross-Origin-Opener-Policy (COOP) | `same-origin-allow-popups`, or `same-origin` if the site does not open windows from other origins, such as payment gateways or external logins. | Isolates the site window from windows of other origins. With `same-origin`, popups from other origins lose their reference to the site, which can break those flows. |
| Cross-Origin-Resource-Policy (CORP) | `same-site` | Prevents sites on other domains from loading the site resources, but allows your subdomains to do so. |
| Cross-Origin-Embedder-Policy (COEP) | Off, unless you need cross-origin isolation, for example to use `SharedArrayBuffer`. | With `require-corp`, the browser blocks any resource from another origin that does not explicitly allow it, such as images from a CDN, analytics _tags_, or external _widgets_. Full isolation also requires COOP `same-origin`. |

To turn on the CSP without breaking the site, roll it out gradually. Keep in mind that Report-Only doesn't turn off the enforced CSP: what the **Enable Content-Security-Policy** policy blocks stays blocked during the test. Before you start, check whether that _header_ was left active with the preloaded policy when you enabled the module. If you already have an enforced and validated policy in production, keep it while you test the new one.

1. Turn on **Enable Reporting-Endpoints** and declare a destination that receives the reports, for example `csp-endpoint="https://example.com/csp"`.
1. Turn on **Enable Content-Security-Policy-Report-Only** with the policy you want to enforce, which can start from the one Modyo prefills, and add `report-to csp-endpoint` to it.
1. Browse the site, including the pages with _widgets_, forms, and originations, and review the reports. Adjust the policy until the reports only show resources you actually want to block.
1. Copy the policy into the Content-Security-Policy text area and turn on **Enable Content-Security-Policy**. You can leave **Enable Content-Security-Policy-Report-Only** on to test future changes before enforcing them.

### Site Variables

Modyo has [global variables](/en/platform/channels/global-variables.html) that you can use on multiple sites. However, you can also create specific variables for a particular site or overwrite the value of an existing global variable with a value specific to that particular site.

Using variables allows you to reuse HTML, JS, CSS, or text code across different sites, widgets, or templates. If you have code that is repeated in several parts of your account, you can assign that value to a variable to simplify your processes, and if you edit the variable's value, the change will be reflected wherever the variable is in use.

:::tip Tip
In global variables, you can use plain text, HTML, JavaScript, and CSS. However, it is important to note that you cannot use Liquid code within these variables. It is also important to remember that the content of global variables has a maximum limit of 65,535 characters.

To get the variable's value anywhere that accepts Liquid markup, use its identifier, which is the text of the **Name** field normalized to lowercase and hyphens:

```liquid
{{ vars.identifier }}
```

See how the identifier is built in [Global Variables](/en/platform/channels/global-variables.html#create-a-global-variable).
:::

#### Create a Variable in Sites

To create a variable in sites, follow these steps:

1. From the main side menu, click **Channels**.
1. Select your **Site**.
1. Under **App settings**, click **App variables**. Here you can see the list of all global variables and site variables, their general information, and a button to copy their code into Liquid markup.
1. Click on **+ New Variable**.
1. Complete the **Name** and **Value** fields of the variable.
1. Click **Save**.

:::warning Attention
When using variables, Modyo follows a hierarchy of preference, where variables defined at the lowest level have priority. Variables defined in the widget will take precedence over variables defined on the site, and in turn, variables defined on the site will take precedence over variables defined at the account level.

Therefore, it is important to be cautious when defining variables in widgets or on the site, especially if you use the same name as the variables defined at the account level.

:::
