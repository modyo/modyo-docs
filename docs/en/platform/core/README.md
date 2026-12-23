---
search: true
title: Modyo Platform
meta:
  - name: description
    content: Modyo Platform is the technological foundation on which Modyo applications such as Channels, Content, and Customers operate. Here you will find everything necessary to perform the most relevant configurations. 
version: 9.2
---

# {{ $frontmatter.title }}

{{ $frontmatter.meta[0].content }}

Below, we will explore the most relevant cross-cutting sections and topics of the platform.


## Get Started! 🚀

For users new to Modyo Platform, we suggest following this initial workflow:

1. **Initial setup**: Review the [general configurations](/en/platform/core/configuration) of the account
2. **User management**: Configure [roles and permissions](/en/platform/core/roles) for your team
3. **Security**: Implement the recommended [security policies](/en/platform/core/security)
4. **Integrations**: Connect your [external systems](/en/platform/core/integrations) if necessary

Modyo provides all its administrator users with a learning section called Get Started!, which you access from the rocket icon in the main sidebar. The page has two blocks:

- **Learning paths**: Cards with Modyo's training courses. Each card opens its course in a new tab.
- **Continue learning about Modyo**: Shortcuts to **Explore the community**, **Read the docs**, and **Latest webinars**.

In the header, the **What's new?** link opens the Modyo roadmap with the released features.

The Get Started! section is an excellent starting point for new users joining the organization.

:::tip Optional activation
You can hide the Get Started! section with the **Don't show the "Get started" page** option in [Visualization](/en/platform/core/configuration#visualization), in the account's general settings. When you enable it, the icon disappears from the sidebar for all users, and the screen that opens by default when you log in becomes **Home**.
:::


## About the Interface

The Modyo administration interface provides a unified management environment that centralizes all platform functionality through a modular and cohesive architecture. The interface design follows enterprise usability principles, implementing consistent navigation patterns, clear visual hierarchies, and standardized UI elements that facilitate adoption by multidisciplinary teams. The responsive architecture ensures complete accessibility from different devices, while the modular organization allows users to efficiently access Content Management, Site Builder, Widgets, Customer Insights, and system configuration functionalities from a central console.

The access and permission management system implements a role-based security model (RBAC) that allows granular control over resources and functionalities. Administrators can configure permissions at the organization, workspace, site, and specific content levels, establishing customizable approval workflows and centralized governance policies. This integrated security architecture eliminates the need to manage multiple authentication and authorization systems, providing complete traceability of accesses and actions performed on the platform.

The user experience is optimized for operational productivity, incorporating features such as configurable dashboards with real-time metrics, contextual search tools with advanced filters, batch operations for mass content management, and adaptive navigation that presents relevant options according to the user's context and permissions. The interface abstracts the platform's technical complexity while exposing advanced configuration capabilities, allowing both business users and developers to fully leverage the digital platform's capabilities.

### Bookmarks

Bookmarks allow you to create shortcuts to the sections of the platform you use the most. They are personal: each administrator manages their own bookmarks.

To create a bookmark, click the bookmark icon with the **Add Bookmark** tooltip that appears next to the items in the admin side menus: the account settings sections, the modules, and the inner sections of a site, a content space, or a realm. The icon fills in to indicate that the section has been bookmarked; click it again to remove the bookmark.

Items that only expand a submenu and do not lead to a section of their own do not show the icon, so they cannot be bookmarked.

To use your bookmarks, click the **Bookmarks** icon at the top of the main sidebar. The **My Bookmarks** window opens with your saved shortcuts, sorted with the most used first. Click a bookmark to navigate to that section, or use the trash icon to delete it.

If you do not have any saved bookmarks yet, the window shows an empty state that tells you how to add the first one. If the section behind a bookmark is no longer available, Modyo shows a notice and does not take you there; you can delete the bookmark from the same window.

:::tip Tip
Bookmarking the same section twice does not create duplicates: if the bookmark already exists, the original is kept.
:::

## Versioning

As a backup mechanism, when publishing an element, Modyo automatically generates and maintains a number of versions that you can compare and, depending on the element, recover if necessary. This system is available for Entries, Pages, Navigation, Templates, Widgets, Global Snippets, and Originations. See [Revert a Change](#revert-a-change) for the actions each one supports.

### Version Types

| Version | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|---------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Editable** | The Editable version preserves changes made to the element since its last publication or since its creation if it has never been published. This version goes through the team review process when activated. At the time of publication, the "Editable" and "Published" versions contain the same content.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **Published** | This version saves the content visible on the site and is available to all users. In this state, internal resources like Widgets and Templates can already be used in creating any site or page. The published version doesn't necessarily have the same content as the editable version, except at the exact moment of publication, as it may contain changes that are still in the testing or review process.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| **Backups** | Backups are previously published versions of elements. Each time an element is published, Modyo saves the previously published version as a backup.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| **Scheduled** | When you schedule a publication, the editable version goes into a scheduled state. When the time comes for publication, that scheduled version takes the place of the version that is published at that time. This way, you can schedule a future change to elements and continue working on the editable version.<br/><br/>Modyo only allows one scheduled version of each element. If you schedule a second modification to the element, you overwrite the previous schedule.<br/><br/>In addition to scheduling publication, you can also schedule unpublishing. When the time comes, the published version will become a backup, leaving the element in question without a published version.<br/><br/>When scheduled actions are executed, Modyo may take a few minutes to complete them. Modyo will send you an email notification when the action has been completed.<br/><br/>The home page and templates that cannot be deleted **cannot be unpublished**. If unpublishing is scheduled together with other elements, it will have no effect on the home page. |
| **Approved** | This state appears when team review is enabled and means that an element in this state is ready to be published. Any change made to an element in this state will take the element to an editable state and must go through the review process again to be published.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |

If you want to review a specific version of an element, you can access "Version Differences" to see the changes made and revert them if necessary.

:::tip Versions
By default, Modyo keeps up to 20 backups of each element, in addition to the published version. Once an element has 20 backups, each new publication deletes the oldest one: for example, the 22nd publication deletes the backup of the element's first publication. Originations are the exception: they keep all of their backups.

This limit is set for the entire Modyo installation and applies to all of its accounts.
:::

### Revert a Change

Within versioning, there are two actions that allow you to interact with backups: reset and rollback. By default, the differences modal shows the published version on the left and the editable version on the right. You can change which versions to compare by changing the values in the version selectors at the top of the modal.

Follow these steps to roll back to a backup in an Entry:

1. From Modyo Platform, expand Content and select Spaces.
1. Select your Space and then click on the Entry you want to version.
1. Click **Differences**.
1. In the modal that appears, choose the backup you want to go back to in the left selector and then click **Rollback to this version**.

When any of the actions is applied, the version selected on the left is always taken, so that if reset, the version on the left will be taken to the editable version, and if rollback is done, the version on the left will be taken to the published version. Before applying either one, Modyo asks you to confirm.

The actions shown depend on the version you choose on the left:

- **Reset to this version** appears for any version other than the editable one, such as the published version or a backup. [CLI widgets](/en/platform/channels/widgets.html#cli-widgets) are the exception: you can't use **Reset to this version** to take them back to a previous version, and to recover a previous version of the code you need to deploy it again from your repository.
- **Rollback to this version** appears only when the version on the left is a backup. In the selector, backups are identified by a date and time, while the other versions appear as **Current published version** and **Editable version**. In an Entry with a scheduled publication, the left selector also shows **Scheduled version**, on which you can use **Reset to this version**.

:::tip Supported Modules
Versioning can be performed in the following modules:
- In Content: **Entries**.
- In Channels: **Pages**, **Navigation**, **Templates**, **Widgets**, and **Global Snippets**.
- In Customers: **Originations**, only to compare their versions in **Differences**. Originations don't support reset or rollback.
:::

### Reset

Reset is a way to restore your workspace. It takes the version selected on the left and copies it over the editable version.

- **Result**: the changes you were working on are discarded and the editable version becomes identical to the chosen version. The published version and the backups don't change, so the site isn't affected.
- **Use**: ideal when you want to "clean" your draft and start over from a previous state. To get that content onto the site, publish the editable version like any other change.

### Rollback

Rollback is used to restore the published version. It takes the backup selected on the left and turns it directly into the published version, without modifying your workspace.

- **Result**: the content seen by end users changes immediately. The version that was published becomes the most recent backup and your editable version remains intact, so you can keep working on it without interruptions.
- **Use**: ideal for emergency fixes on the live site without losing the progress of your current edits.

### Differences Between Reset and Rollback

| Action | Available on | What is overwritten? | Impact on the published site | Use case |
|--------|--------------|----------------------|------------------------------|----------|
| Reset | Any version other than the editable one | The editable version | None: it only affects your workspace | Discard local changes to return to a previous version |
| Rollback | Backups only | The published version | Immediate: the website is updated | Revert a production error using a previous version |


:::tip Permissions
- To reset, the edit permission for the element is enough, for example **Edit Pages** or **Edit Entries**.
- To roll back, in Channels you need the edit or review permission for the element type (**Edit Pages** or **Review Pages**, **Edit Menus** or **Review Menus**, **Edit Widgets** or **Review Widgets**, **Edit Templates** or **Review Templates**). In Content you need **Review Entries**.
- On the [Review and Joint Publication](/en/platform/channels/sites#review-and-joint-publication) screen of a web app, rollback is only available with **Admin Synchronizations** or **Manage Channels**.
- For global snippets, reset and rollback require **Admin Global Snippets** or **Manage Channels**.
:::

#### Example

Imagine a page you published three times, with contents A, B, and C, in that order. After the last publication you kept editing it, and your changes in progress, D, aren't published yet. The table shows what each version contains at that starting point and after applying each action to backup B:

| Version | Initial state | After resetting to backup B | After rolling back to backup B |
|---------|---------------|-----------------------------|--------------------------------|
| Editable | D, your changes in progress | B, a copy of the backup; D is discarded | D, unchanged |
| Published | C | C; the site doesn't change | B; the site shows B immediately |
| Backups | B and A | B and A | C and A |

- **Reset to backup B**: the editable version now contains a copy of B and your changes D are lost. The site still shows C and the backups don't change. To put B back on the site, publish the editable version: C moves to the backups and B becomes the published version.
- **Rollback to backup B**: B becomes the published version and the site shows it immediately. C, which was published, becomes the most recent backup, and B no longer appears among the backups because it's now the published version. Your changes D remain in the editable version.
- **Reset to the published version**: if you only want to discard your changes D, choose **Current published version** on the left and click **Reset to this version**. The editable version contains C again.

:::warning Publishing after a rollback
Rollback doesn't modify the editable version. If you publish the editable version afterward, the site shows its content instead of the backup you restored with the rollback.
:::

### Locks

Locks is a Modyo functionality that allows you to modify a resource safely, avoiding concurrency issues that may occur when another user is working on it simultaneously. This way, Modyo prevents work loss or document overwriting.

Locks is mainly used in [Content](/en/platform/content/) and [Channels](/en/platform/channels/), but can also be used in other sections where elements are edited such as Settings and [Customers](/en/platform/customers/). The implementation varies by section: in Content and Channels, multiple users can enter a resource, with only one being able to edit and save those changes, while others will only see the last version saved on the platform. If a second person tries to make a change, a message will appear indicating that the element already has changes and that what they are trying to modify is obsolete.

In other sections like Customers and Settings, Locks will not allow simultaneous viewing of the resource, so if it is being edited, another user cannot access the work view. In this case, only an Administrator can take control, activating editing for themselves and discarding the unsaved progress of the user working on it.


:::tip Take Control

If an Administrator wants to take control of a view, they must click on the element in use and on the next screen, click the **Take Control** button.

When the Administrator takes control, the user using the resource receives a message preventing them from continuing to make changes, so any changes the user is making must be saved and backed up offline.

After taking control, the Administrator only **has two hours to make changes** without saving. After that time, the resource is released again and can be taken by any other user.
:::

### Preview Modes

Preview modes allow you to preview changes made to publishable elements such as entries, pages, navigation, widgets, or templates. Access to this mode is at the top right of the site. You can recognize that you are in preview mode when you see the bar at the top of the site.

The preview bar contains the following interactive elements:

- **Template selector**: Allows you to switch between the published and editable version of elements belonging to the template builder.
- **Global Snippets**: Allows you to switch between the published and editable version of the account's global snippets.
- **Content selector**: Allows you to toggle between the published and editable version of elements belonging to the content application that are being used on the site through the Liquid content SDK.
- **Navigation selector**: Allows you to switch between the published and editable version of elements belonging to the navigation builder.
- **Page selector**: Allows you to toggle between the published and editable version of elements belonging to the page builder.
- **Show**: If the path you are previewing has both a widget page and a content page, allows you to choose which one to display (**Widget page** or **Content page**). If the matching content page has its index disabled, a warning icon appears instead with the message "A matching content page exists but the index is disabled".
- **Widget selector**: If pages containing custom widgets are being previewed, a list of widgets present on the page will be displayed, allowing you to select whether to view the editable or published version of each. Once selected, you must click the "refresh" button for the widget configuration to take effect.
- **Origination**: On origination pages, allows you to switch between the published and editable version of the origination.
- **Layout**: When previewing a widget, allows you to choose the site layout used to display it.
- **Log in** and **Log out**: When previewing a widget on a site with a realm, allow you to log in or out as an end user to test the widget with or without a session.
- **Minimize tab**: Allows you to hide the preview bar to avoid interference with elements located at the top of the site. Once minimized, the tab will remain visible to restore the bar in preview mode.
- **Edit element**: When clicked, you access the edit view of the element being viewed, whether it's an entry, a page, a widget, or a default site template.
- **Edit submission**: If the origination page you are previewing belongs to a submission, opens that submission in the admin.
- **Share link**: Allows you to copy a link that can be shared with other users. Opening the link provides direct access to preview mode with the configuration that was in place when the link was copied. To access preview mode, you must have an active session in the administrator account.
- **Exit preview mode**: Closes preview mode, removing the bar and keeping the tab at the site's current URL.

:::warning Content SDK
The **Content SDK** selector affects content used through the Liquid SDK and also the public content API: with the selector set to **Draft**, the calls that the page open in preview mode makes to the content API receive the draft versions of the entries.

This only happens in the requests made by that same page. A request made directly to the API from another tab, an anonymous end user, or any server-side consumer always receives published content. See [Preview](/en/platform/content/public-api-reference.html#preview) for the details.
:::
## Team Review

Team Review is a tool that allows you to control the content publishing process in Modyo. When activated, each element must go through review stages before publication, adding a level of supervision and collaboration between the content editor and a team of reviewers. This tool is configured individually for each Site and Space.

When an editor or developer considers that the element they are working on is ready, they can submit it for review. This task can be performed by users enabled by default or by a team selected by the editor. These reviewers are responsible for approving or rejecting the element, determining if it is ready for publication. Each step of this process takes the element through different states, which are recorded in a history for later auditing.

### Configuration

To activate team review, follow these steps:

1. From the side menu in Modyo Platform, select a space or site.
2. Expand **Space/Site Settings** and select **Team Review**.
3. Click **Enable team review**.

The available options are:

- **Enable team review**: Activates or completely deactivates team review in this context (site or space).
- **Number of approvals**: Determines the number of users who must approve the element for it to be ready for publication. When the required number of approvals is reached, the element's status will change from **In review** to **Approved**.
- **Restrict reviewer selection**: By default, any user with the necessary permissions can approve elements awaiting review. However, when this option is enabled, only reviewers selected by the editor can perform the approval.

- **Enforced review**: This option allows you to select a list of users, from which at least one approval is required for the element to change to **Approved** status. This is independent of the number of approvals configured previously. Even if an element has the necessary number of approvals, it will remain in **In review** status if no user from the list has approved it.
- **Require all**: This option extends the previous restriction to all selected users. In this case, approval from all users on the list will be required for the element to change to **Approved** status.

:::tip Attention
- While approval may be limited, any user with permissions can comment on the element.
- When you enable or disable team review, elements that were **In review** or **Approved** go back to **Draft**.
- Changes to **Number of approvals**, **Restrict reviewer selection**, and **Require all** also apply to elements that are already **In review**.
- The **Enforced review** users are assigned to the element when it is submitted for review. For an element that is already **In review** to pick up changes to that option, it needs to be rejected and submitted for review again.
:::

### Review Process

When the team review option is activated and changes are saved, the main green button **Submit for review** is displayed. When submitting for review, the bar changes status to indicate if conditions are missing or if you don't have sufficient permission. When clicking, the right side section will indicate the requirements to publish the element.

If review from any reviewer is required, `(required)` will appear next to their name in the list of reviewers. To the right of each reviewer is their review status: a yellow circle is shown if they haven't reviewed, and a green check if they have approved the element. All users who have access to the element's editing view will see an **Approve** button below the list of reviewers, although only those with the necessary permissions can click to approve the element.

When approving the element, the user's approval is recorded and a green check is shown next to their name in the list of reviewers. In the element's action bar, to the left of the main green button and to the right of the differences button, you can find the option to open the element's activity tab, where a chronological list of actions performed is shown with the option to view details of each action and leave comments. When a comment is left or an action is executed on the element, a notification is sent both to the person who submitted for review and to users on the list of reviewers.
