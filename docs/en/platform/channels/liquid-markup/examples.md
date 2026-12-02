---
search: true
---

# Examples

In any part of Channels (Sites, Widgets and Templates), you can use Liquid to create dynamic content. Below are several examples for different use cases.

## Display Entry List of a Type

In [Content Pages](/en/platform/channels/pages#content-page), you can generate a listing of all Entries of a Type. In this example, all Entries of the `product` Type in the `My Bank` Space are obtained. The `entries` variable on line 1 gets an array of the [Entry](/en/platform/channels/liquid-markup/objects.html#entry) object. This array is iterated to show the `meta.uuid` and `meta.title` of each Entry per row.

```liquid
{% assign entries = spaces['my-bank'].types['product'].entries %}
<p>Products:</p>
<ul>
{% for entry in entries %}
  <li>{{ entry.meta.uuid }} -- {{ entry.meta.title }}</li>
{% endfor %}
</ul>
```

To use these examples on your site, you must replace the Space and Type ID with your information. These IDs are found as the Identifier of your Space and the Identifier of your Content Type.
 
In the case of a single cardinality entry (e.g. a privacy notice), you can use `entry` to display the URL as follows:

```liquid
Visit our <a href="{{ spaces['my-bank'].types['privacy'].entry.url }}">Privacy Policy</a>.
```

## Display Total Number of Entries

To access the total number of entries returned by a content filter, you can use the Liquid filter `entries.size`, for example:

```liquid
{% assign entries = spaces['my-bank'].types['products'].entries %}
<p>You have a total of {{ entries.size }} products!</p>
```

## Filter Entries

To filter entries, you can use the following attributes:
  - **by_uuid**
  - **by_slug**
  - **by_category**
  - **by_type**
  - **by_tag**
  - **by_lang**
  - **filter_by**

All filters must receive an array of Entries and it's possible to concatenate multiple filters.

### Filter

In the following example, we filter Entries of type `post` with category `news`. Then, we show a link to each one:

```liquid
{% assign entries = spaces['my-bank'].types['post'].entries | by_category: 'news' %}
<p>News:</p>
<ul>
{% for entry in entries %}
<li><a href="{{ entry.meta.url }}">{{ entry.meta.title }}</a></li>
{% endfor %}
</ul>
```

### Concatenated filter

In the following example, we filter Entries of type `post` with category `news` and that also have the tag `campaign`. Then, we show the news that meet all criteria:

```liquid
{% assign entries = spaces['my-bank'].types['post'].entries | by_category: 'news' | by_tag: 'campaign' %}
<p>News for you!</p>
<ul>
{% for entry in entries %}
<li><a href="{{ entry.meta.url }}">{{ entry.meta.title }}</a></li>
{% endfor %}
</ul>
```

### Filter_by

The `filter_by` filter is used for meta attributes or custom fields of the Content Type. Write the field with its prefix, `fields.` for a custom field or `meta.` for a meta attribute, along with an operator, such as `eq`. Without the prefix, the filter is not applied and returns all entries. See the available operators in [Filter By](/en/platform/channels/liquid-markup/filters#filter-by).

In this example, entries are filtered by the value of a custom field, sorted by the `date` field, and the first 8 are shown:

```liquid
{% assign entries = spaces['space_uid'].types['type_uid'].entries | filter_by: field: 'fields.field_uid', eq: 'value_to_filter' | sort_by: 'fields.date', 'desc' | limit: 8 %}
{% for entry in entries %}
  entry: {{ entry.meta.uuid }} -- {{ entry.meta.title }}<br />
{% endfor %}
```

If you want to negate a value within the field filter, you can use `not` within the filter. With `nil` as the value, as in this example, you get the entries that have any value in the field:

```liquid
{% assign entries = spaces['space_uid'].types['type_uid'].entries | filter_by: field: 'fields.field_uid', not: nil %}
{% for entry in entries %}
  entry: {{ entry.meta.uuid }} -- {{ entry.meta.title }}<br />
{% endfor %}
```

Entry selection always returns an array, so it's necessary to iterate over the result or access the first element, in case of filtering by a single UUID:

```liquid
{% assign entries = spaces['space_uid'].types['type_uid'].entries | by_uuid: 'entry_uuid' %}
{% assign entry = entries.first %}
```

You can paginate entries using the `paginated` filter and show pagination links with the `pagination_links` filter, for example:

```liquid
{% assign entries = spaces['space_uid'].types['type_uid'].entries | paginated: 10 %}
<ul>
  {% for entry in entries %}
  <li>{{ entry.meta.slug }}</li>
  {% endfor %}
</ul>
{{ entries | pagination_links }}
```

In the above case, the entry listing will be paginated with 10 elements per page and pagination links will appear at the end of the listing. You can navigate through each page using the GET parameter `page` in the URL (e.g. `my-page.com/landing?page=2`).

:::warning Warning
Note that if you have more than one widget that uses content pagination, when using the _GET_ parameters `per_page` and `page` in the URL, all widgets with pagination on the page will be affected by those parameters.
:::

:::warning Warning
To use pagination in a custom widget, you must change the filter associated with pagination to <span v-pre>`{{ entries | pagination_links_remote }}`</span>. This is necessary since custom widgets are loaded asynchronously. Along with the above change, you must ensure that _JQuery_ is available on the site and remember that when using pagination links, only the widget's HTML will change and the widget's _JavaScript_ will not be executed again.
:::

## Entry Sorting

In the same way that you can filter by category (`by_category`), tags (`by_tag`) and by UUID (`by_uuid`), you can create a filter to sort the results by the "meta" attributes (`name`, `slug`, `created_at`, `updated_at`, `published_at`) of the entries using the `sort_by` filters, as follows:

```liquid
{% assign entries = spaces['space_uid'].types['type_uid'].entries | sort_by: 'published_at','asc' %}
```

The possible values for the order are `asc` and `desc`. By default, if the parameter is not specified, `desc` is used.
The possible values for `sort_by` are `name`, `published_at`, `created_at`, `updated_at`, `slug`, or a custom field. See all the options in [Sort By](/en/platform/channels/liquid-markup/filters#sort-by).

To sort by a custom field, you must use the field's `fields.uid` as parameter:

```liquid
{% assign entries = spaces['space_uid'].types['type_uid'].entries | filter_by: field: 'fields.field_uid', eq: 'value_to_filter' | sort_by: 'fields.date', 'desc' | limit: 8 %}
{% for entry in entries %}
  entry: {{ entry.meta.uuid }} -- {{ entry.meta.title }}<br />
{% endfor %}
```

## Entry Geolocation

For entries with location fields, maps can be easily generated with the `static_map` and `dynamic_map` filters, which use Google Maps Static API and Google Maps Javascript API, respectively. The following example generates maps for the `Locations` field with a size of 600x300 px, zoom level 5, 'roadmap' map type and a custom icon.

```liquid
{{ entry.fields.['Locations'] | static_map: '600x300',5,'roadmap','https://goo.gl/5y3S82'}}
```

The `dynamic_map` filter accepts an additional attribute to control the visibility of zoom, drag and full screen controls.

```liquid
{{ entry.fields['Locations'] | dynamic_map: '600x300',5,'roadmap','https://goo.gl/5y3S82',true}}
```

:::tip Tip
To use entry attributes, you can use dot notation or bracket notation. Thus, <span v-pre>`{{ entry.meta.slug }}`</span> returns the same value as <span v-pre>`{{ entry.meta['slug'] }}`</span>. If you have a field called `location`, you can use it both as <span v-pre>`{{ entry.fields.location }}`</span> or <span v-pre>`{{ entry.fields['location'] }}`</span>.
:::

## Origination

Origination pages are built with their own templates, such as **Begin**, **Resume** and **Completed**. In them, the platform injects the `origination`, `submission` and `pending_submissions` variables, described in [From Origination pages](/en/platform/channels/liquid-markup/variables.html#from-origination-pages). The first examples in this section use those variables, and the last one works on any page or widget of the site. Check all the available attributes in [origination](/en/platform/channels/liquid-markup/objects.html#origination) and [submission](/en/platform/channels/liquid-markup/objects.html#submission).

### Begin the Flow

The **Begin** template is shown when the user enters the origination page without a submission in progress. To create the submission, send a POST form to `origination.new_submission_url` that includes the [csrf_param](/en/platform/channels/liquid-markup/tags.html#csrf-tags) tag:

```liquid
<h2>{{ origination.name }}</h2>
<p>{{ origination.begin_message }}</p>
{% if origination.can_begin %}
  <form action="{{ origination.new_submission_url }}" method="post">
    {% csrf_param %}
    <button type="submit">Begin</button>
  </form>
{% endif %}
```

`origination.can_begin` is `true` when the flow has at least one task, so the button doesn't appear in an empty flow. `origination.begin_message` returns the flow description or, if it's empty, a default text.

### Display the Progress of a Submission

The **Resume** template is shown when the user returns to a submission that isn't finished yet. This example shows when the submission started, its progress percentage and the status of each step, and offers a button to continue:

```liquid
<h2>{{ origination.name }}</h2>
<p>{{ submission.start_info }}</p>
<p>Progress: {{ submission.progress }}%</p>
<ul>
  {% for step in submission.steps %}
    <li>
      {% if step.is_completed %}Completed{% else %}Pending{% endif %}:
      {{ step.link }}
    </li>
  {% endfor %}
</ul>
{% if origination.can_resume %}
  <form action="{{ submission.resume_url }}" method="post">
    {% csrf_param %}
    <button type="submit">Continue</button>
  </form>
{% endif %}
{{ pending_submissions | submissions_selector }}
```

`submission.steps` returns only the steps the user sees, each with `uid`, `name`, `is_completed` and `link`. `link` is a link to the step when the user can enter it, or just its name when they can't, as happens in a **Not started** submission. That's why the continue button uses `submission.resume_url`, which takes the user to the flow regardless of the submission status. The [Submissions Selector](/en/platform/channels/liquid-markup/filters.html#submissions-selector) filter adds a selector to switch to another of the user's submissions in progress in the flow. It only appears when the origination has the **Allow multiples submissions per user (more than one in progress)** rule in the **Submissions** section of its [settings](/en/platform/customers/origination.html#edit-origination-settings). With the other rules, `pending_submissions` returns at most one submission and the filter shows nothing, even if the user has other open submissions.

### Display the User's Answers

In the **Completed** template, or in any template with `submission` in its context, you can show what the user answered in a user input task. `submission.tasks` is indexed by the task identifier, and `fields`, by the question identifier:

```liquid
{% assign details = submission.tasks['personal-details'] %}
{% if details and details.status == 'completed' %}
  <ul>
    <li>Name: {{ details.fields['name'] }}</li>
    <li>Email: {{ details.fields['email'] }}</li>
  </ul>
{% endif %}
```

`submission.tasks` returns the response of the user viewing the page, or `nil` if that user hasn't answered the task yet. Indexing `fields` aborts the rendering when the response has no saved value for that question. This happens if the identifier doesn't match a question, and also if the question exists but wasn't answered, for example a field hidden by conditional logic. Checking that the task is `completed` doesn't prevent it, so keep the access and its use inside the same `if` block, as explained in [The exception: indexing an identifier that doesn't exist](/en/platform/channels/liquid-markup/basics.html#the-exception-indexing-an-identifier-that-doesn-t-exist). Check the attributes of each response type in [Task Response Types](/en/platform/channels/liquid-markup/objects.html#task-response-types) and [user_input_task_response](/en/platform/channels/liquid-markup/objects.html#user-input-task-response).

### Loop Through the Steps and Tasks of the Flow

To show the status of each task, loop through the steps of the flow and look up the response to each task in `submission.tasks` by its identifier:

```liquid
{% for step in origination.steps %}
  <h3>{{ step.name }}</h3>
  <ul>
    {% for task in step.tasks %}
      {% assign response = submission.tasks[task.uid] %}
      <li>
        {{ task.name }}:
        {% if response %}{{ response.status }}{% else %}No response{% endif %}
      </li>
    {% endfor %}
  </ul>
{% endfor %}
```

`origination.steps` returns all the steps of the flow with their tasks, including the ones that conditional logic hides from the user. If you only want to show the visible steps, loop through `submission.steps`, as in [Display the Progress of a Submission](/en/platform/channels/liquid-markup/examples.html#display-the-progress-of-a-submission). The status of each response is `not_started`, `pending` or `completed`; check what each one means in [Task response statuses](/en/platform/customers/origination.html#task-response-statuses).

### Resume a Submission from Another Page

Outside origination pages, `origination` and `submission` don't exist, but you can reach the user's submissions with `user.submissions`. This example, for a page or a widget, invites the user to resume their most recent pending submission of a flow or, if they don't have one, to begin a new one:

```liquid
{% if user %}
  {% assign application = user.submissions | by_origination: 'loan-application' | by_status: 'pending' | first %}
  {% if application %}
    <p>Your application is {{ application.progress }}% complete.</p>
    <a href="{{ application.url }}">Resume application</a>
  {% else %}
    {% assign flow = site.originations | by_uid: 'loan-application' %}
    {% if flow %}
      <a href="{{ flow.url }}">Begin application</a>
    {% endif %}
  {% endif %}
{% endif %}
```

- Without a session, `user` doesn't exist, and the `by_origination` filter aborts if it doesn't receive a collection of submissions. That's why the block goes inside <code v-pre>{% if user %}</code>. See [By Origination](/en/platform/channels/liquid-markup/filters.html#by-origination).
- `application.url` opens the submission page, which shows the **Resume** template. Unlike `submission.resume_url`, which only accepts POST requests, it works as a link. Use this example on the same site where the flow's origination page is published.
- `site.originations` returns only the originations that have a page on the current site, so `flow` is empty if the flow has no page on this site.
- `user.submissions` doesn't include **Not started** submissions, such as the ones created through an invitation. To list them, check [By Status](/en/platform/channels/liquid-markup/filters.html#by-status).

## User Profile

The `user` object returns the data of the user logged in to the site. When the visitor has no session, `user` doesn't exist, so the content that depends on it goes inside a <code v-pre>{% if user %}</code> block. Check all the available attributes in [user](/en/platform/channels/liquid-markup/objects.html#user).

### Display Content Based on the Session

This example, meant for the site header, greets the logged-in user and shows their avatar and the links to their profile and to log out. To a visitor without a session, it offers to log in or sign up:

```liquid
{% if site.login_enabled %}
  {% if user %}
    {{ user | avatar_for: 'C50x50', false }}
    <span>Hi, {{ user.first_name }}</span>
    <a href="{{ site.profile_url }}">My profile</a>
    <a href="{{ site.logout_url }}">Log out</a>
  {% else %}
    <a href="{{ site.login_url }}">Log in</a>
    <a href="{{ account.url }}/realms/{{ site.realm_slug }}/signup?redirect_uri={{ request.url | url_encode }}">Sign up</a>
  {% endif %}
{% endif %}
```

- `site.login_enabled` is `true` when the site is connected to a realm. Without a realm, no users log in to the site, so the block shows nothing.
- The signup link uses `redirect_uri` to bring the user back to the page they were on. When they return depends on the realm's account activation, as explained in [Sign up and return to a page](/en/platform/customers/profile.html#sign-up-and-return-to-a-page). If the realm has a custom domain, use that domain's prefix, as described in [Realm routes](/en/platform/customers/profile.html#realm-routes).
- To take the user to a specific page after logging in, add the `redirect_to` parameter to `site.login_url`, as explained in [Redirect Login](/en/platform/customers/settings.html#redirect-login). Check all the redirection parameters in [Redirection parameters](/en/platform/customers/profile.html#redirection-parameters).

### Personalize Based on User Data

You can show different content based on the user's segments or the values of their custom fields:

```liquid
{% if user %}
  {% if user.segment_names contains 'Premium Customers' %}
    <p>{{ user.first_name }}, an exclusive offer is waiting for you.</p>
  {% endif %}
  {% assign job = user.custom_fields['_ucf_job'] %}
  {% if job != blank %}
    <p>Job title: {{ job }}</p>
  {% endif %}
{% endif %}
```

`user.segment_names` is an array with the names of the user's segments, and the `contains` operator checks whether it includes one of them. `user.custom_fields` is a hash indexed by each custom field's key; check how to loop through it in [Hashes](/en/platform/channels/liquid-markup/variables.html#hashes-objects-dictionaries).

### List Unread Notifications

This example shows the user's unread notifications, with a link to each one:

```liquid
{% if user %}
  {% if user.unread_notifications_count > 0 %}
    <p>You have {{ user.unread_notifications_count }} unread notifications.</p>
    <ul>
      {% for notification in user.unread_notifications %}
        <li>
          <a href="{{ notification.url }}">{{ notification.subject }}</a>
          <small>{{ notification.sent_at | date: '%m-%d-%Y' }}</small>
        </li>
      {% endfor %}
    </ul>
  {% endif %}
{% endif %}
```

`user.unread_notifications` returns up to 20 notifications, so for the total use `user.unread_notifications_count`. `notification.url` takes the user to the notification in their profile, where it's shown in full and marked as read. Check the other attributes in [notification](/en/platform/channels/liquid-markup/objects.html#notification).
