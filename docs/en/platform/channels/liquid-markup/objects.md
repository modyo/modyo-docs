---
search: true
sidebarDepth: 2
---

# Objects

Objects (also known as Liquid Variables) allow access to dynamic information in Modyo Platform. They are predefined data containers that Modyo provides to access information about users, sites, content, and more.

### What are objects in Modyo?

In Modyo, objects are special variables that contain structured information about different aspects of your platform:

- **User information**: Authenticated user data
- **Site data**: Configuration and properties of the current site
- **Dynamic content**: Entries, spaces, and content types
- **Page context**: Information about the current page
- **System configuration**: Account data and global configuration

These objects are automatically available in your templates and you can access their properties using dot notation or brackets.

### Available objects

Below are all the objects available in Modyo Platform, organized alphabetically:

## account

Account objects are mainly used in the context of account authentication, which means that they can be called from anywhere as they are considered global in scope. The available attributes are:

| Object                 | Description                                                                                                | Example                                       |
|------------------------|------------------------------------------------------------------------------------------------------------|-----------------------------------------------|
| **account.url**        | The Modyo Platform URL, including the protocol and sub-domain.                                             | ```https://test.modyo.com```                  |
| **account.host**       | The name of the Modyo Platform sub-domain.                                                                 | ```test```                                    |
| **account.google_key** | The account's [Google API Key](/en/platform/core/configuration.html#visualization), which location fields and the `static_map` and `dynamic_map` filters use to connect to Google Maps. It isn't a Google sign-in credential. If it isn't set, it returns empty. | ```AIzaSyDmrYmbFpzqdIxHycHbgtJrs9lhKOfggEE``` |
| **account.name**       | The name of the account.                                                                                   | ```Modyo```                                   |

## adminuser

Account administrators are users with privileges to make changes at the Account level, as well as in the configuration of Spaces or Sites.

| Object                   | Description                                       | Example                   |
|--------------------------|---------------------------------------------------|---------------------------|
| **adminuser.avatar**     | Asset type object for the administrator's avatar. |                           |
| **adminuser.email**      | Administrator email.                              | ```john.doe@modyo.com ``` |
| **adminuser.first_name** | Administrator's first name.                       | ```John```                |
| **adminuser.last_name**  | Administrator's last name.                        | ```Doe```                 |
| **adminuser.name**       | Administrator's full name.                        | ```John Doe```            |

## asset

Asset type object. Contains relevant information about a file within the [File Manager](/en/platform/content/asset-manager).

| Object                   | Description                                                | Example                                                                                                                 |
|--------------------------|------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------|
| **asset.data_file_name** | The name of the asset.                                     | ```foto.jpg```                                                                                                          |
| **asset.description**    | Description of the file, if configured.                    | ```Platón uses this allegory to explain what it is like for the philosopher and teacher to guide people to knowledge``` |
| **asset.title**          | The title associated with the asset.                       | ```Photo```                                                                                                             |
| **asset.uuid**           | The uuid of the asset.                                     | ```7b1b3f82-c9f5-4c51-87dc-b93fc9918c9c```                                                                              |
| **asset.alt**            | Alternative text associated with the asset, if configured. | ```The myth of Plato's cave```                                                                                          |
| **asset.alt_text**       | Alternative text associated with the asset, if configured. | ```The myth of Plato's cave```                                                                                          |
| **asset.content_type**   | Content type associated with the asset.                    | ```image/jpeg```                                                                                                        |
| **asset.name**           | The name assigned to the asset.                            | ```foto.jpg```                                                                                                          |
| **asset.size**           | Size (in bytes) of the uploaded file.                      | ```20959```                                                                                                             |
| **asset.thumbnail_url**  | URL of the asset's thumbnail.                              | ```/uploads/7b1b3f82-c9f5-4c51-87dc-b93fc9918c9c/C50x50/foto.jpg```                                                     |
| **asset.url**            | URL where the asset is located.                            | ```/uploads/7b1b3f82-c9f5-4c51-87dc-b93fc9918c9c/original/foto.jpg```                                                   |

### audio_asset

The Audio object is a subclass that inherits the same attributes as Asset. You can use `audio_asset` instead of `asset`.

It inherits the following attributes from [Asset](#asset):

`.data_file_name, .description, .title, .uuid, .alt, .alt_text, .content_type, .name, .size, .thumbnail_url, .url`

### file_asset

The File object is a subclass that inherits the same attributes as Asset. You can use `file_asset` instead of `asset`.

It inherits the following attributes from [Asset](#asset):

`.data_file_name, .description, .title, .uuid, .alt, .alt_text, .content_type, .name, .size, .thumbnail_url, .url`

| Object                             | Description                                                    | Example                                                                 |
|------------------------------------|----------------------------------------------------------------|-------------------------------------------------------------------------|
| **file_asset.url**                 | The URL of the file.                                           | ```/uploads/8de5a204-74e6-4d6b-a319-6f7896c09135/original/platon.csv``` |
| **file_asset.thumbnail_url**       | The URL of the file's thumb.                                   | ```/uploads/7b1b3f82-c9f5-4c51-87dc-b93fc9918c9c/C50x50/platon.jpg```   |
| **file_asset.image_thumbnail_url** | The URL of the file.                                           | ```/uploads/8de5a204-74e6-4d6b-a319-6f7896c09135/C200x200/cave.csv```   |
| **file_asset.is_image?**           | Boolean indicating if the file is an image.                    | ```false```                                                             |
| **file_asset.is_video?**           | Boolean indicating if the file is a video.                     | ```false```                                                             |
| **file_asset.is_audio?**           | Boolean indicating if the file is an audio.                    | ```false```                                                             |
| **file_asset.is_pdf?**             | Boolean indicating if the file is a PDF.                       | ```false```                                                             |
| **file_asset.is_another?**         | Boolean indicating if the file is of another unspecified type. | ```false```                                                             |
| **file_asset.pdf_thumbnail_url**   | PDF thumbnail URL (if asset is a PDF).                         | ```/uploads/.../thumb.pdf.png```                                        |
| **file_asset.temp_url**            | Ephemeral (expiring) URL for secure access.                    | ```https://cdn.example.com/temporary/abc123```                          |

### video_asset

The Video object is a subclass that inherits the same attributes as Asset. You can use `video_asset` instead of `asset`.

| Object                        | Description                     | Example                                                                   |
|-------------------------------|---------------------------------|---------------------------------------------------------------------------|
| **video_asset.url**           | The URL of the video.           | ```/uploads/8de5a204-74e6-4d6b-a319-6f7896c09135/original/caverna.webm``` |
| **video_asset.thumbnail_url** | The URL of the video thumbnail. | ```/uploads/7b1b3f82-c9f5-4c51-87dc-b93fc9918c9c/C50x50/platon.jpg```     |

## category

Category type object (Tag). Contains relevant information about an entry's categories.

| Object                | Description                                                             | Example           |
|-----------------------|-------------------------------------------------------------------------|-------------------|
| **category.id**       | Category ID.                                                            | ```12345```       |
| **category.slug**     | Category slug.                                                          | ```category-1```  |
| **category.name**     | Category name.                                                          | ```Category 1```  |
| **category.url**      | Canonical URL of the category.                                          | ```/category-1``` |
| **category.children** | Array of `category` type objects with all the children in the category. |                   |
| **category.parent**   | `category` type object corresponding to the category's parent.          |                   |
| **category.siblings** | Array of `category` type objects with all the siblings in the category. |                   |

## entry

Create dynamic content in your spaces using Entries. In this object you have access to all relevant information about the entries. The available attributes are:

| Object                  | Description                                                                                  | Example                                                                   |
|-------------------------|----------------------------------------------------------------------------------------------|---------------------------------------------------------------------------|
| **entry.meta.space**         | Name of the space associated with the entry.                                                 | ```space1```                                                              |
| **entry.meta.space_uid**     | Unique ID of the space associated with the entry. While `entry.meta.space` returns the display name, this is the identifier used to index `spaces` in templates. | ```space-1```                                                             |
| **entry.meta.category**      | Category path for this entry.                                                                | ```category-1/category-2```                                               |
| **entry.meta.category_name** | Category name for this entry.                                                                | ```category 2```                                                          |
| **entry.meta.category_slug** | This entry's category slug.                                                                  | ```category-2```                                                          |
| **entry.meta.type**          | Entry type.                                                                                  | ``type2``                                                                 |
| **entry.meta.type_uid**      | Unique ID of the entry type.                                                                 | ``type2``                                                                 |
| **entry.meta.tags**          | String with the entry's tags separated by a comma and a space, not an array. To loop through them, turn them into an array with the `split` filter and the `', '` separator. | ```tag1, tag2``` |
| **entry.meta.excerpt**       | Excerpt associated with the entry.                                                           | ```This is the excerpt of a very cool entry```                            |
| **entry.meta.account_url**   | Account URL.                                                                                 | ```https://test.modyo.com```                                              |
| **entry.meta.url**           | Canonical URL of the entry: the URL of the content page for its type on the site, followed by the slug. If the page has the **Use categories** option enabled and the entry has a category, the category path goes before the slug. If the site has no published content page for the entry's type, it's empty. | ```https://test.modyo.com/my-site/blog/my-entry``` |
| **entry.meta.author**        | [adminuser](/en/platform/channels/liquid-markup/objects.html#adminuser) object for the entry's author. It's empty if the space doesn't have the **Show entries author** option enabled in its [general settings](/en/platform/content/spaces.html#general). | |
| **entry.meta**          | Metadata: uuid, published_at, locale, slug, created_at, updated_at, unpublished_at, private. |                                                                           |
| **entry.fields**        | Object with the entry's fields, which you access by each field's name: `entry.fields.headline` or, if the name has spaces, `entry.fields['field name']`. It's case-insensitive and can't be looped through with `for`. You can also read a field directly from the entry, such as `entry.headline`, but if the name matches an entry attribute, such as `title`, `slug`, or `url`, you get the attribute and not the field. | |
| **entry.as_json**       | Representation of the entry with `meta` and `fields`. `fields` has one key per field, and a Boolean field with no value appears as `false`. It can't be read as an attribute: to get it in JSON format, apply the `json` filter to the entry. | ```{"meta":{"uuid":"abc","tags":["tag1","tag2"]},"fields":{"title":"Hello","featured":false}}``` |

:::warning Warning
When you read a field from `entry.fields` or directly from `entry`, Modyo evaluates its value as Liquid, with the same variables as the page. This applies to text fields ([Single-line text](/en/platform/content/types.html#single-line-text), [Multiline text](/en/platform/content/types.html#multiline-text), and [Rich text](/en/platform/content/types.html#rich-text)) and to the selected options of [choice fields](/en/platform/content/types.html#allowed-values), also inside a [Group](/en/platform/content/types.html#group): the Liquid variables and tags in the value run when the entry is displayed on the site. If you need to display that code as text, write it in the field inside the [raw](/en/platform/channels/liquid-markup/tags.html#raw) tag.
:::

## field

Displays all information about an entry's fields.

| Object                                    | Description                                    | Example                               |
|-------------------------------------------|------------------------------------------------|---------------------------------------|
| **field.name**                            | Custom field name.                             | ```Field1```                          |
| **field.type**                            | Field class, as a readable name: `String` for a single-line text field, `Text` for a multiline one, or `Rich text` for a rich text one. It isn't the content type. | ```Rich text``` |
| **repeatable_group_field.fields_schema**  | Schema for fields in a repeatable group.       | ```[{"name":"item","type":"text"}]``` |
| **repeatable_group_field.json_format**    | Hash with the values of this group repetition, with one key per group field. | ```{"item"=>"Value"}``` |
| **repeatable_group_field.locale**         | Locale of the group's content.                 | ```"en"```                            |
| **repeatable_group_field.space**          | [space](/en/platform/channels/liquid-markup/objects.html#space) object for the entry's space. | |
| **repeatable_group_field.as_json**        | Values of this repetition, the same as `json_format`. It can't be read as an attribute: to get them in JSON format, apply the `json` filter to the repetition. | ```{"item":"Value"}``` |
| **asset_field.pdf_thumbnail_url**         | Always empty. | |
| **asset_field.temp_url**                  | The same URL of the referenced asset. It isn't ephemeral and doesn't expire. | ```/uploads/7b1b3f82-c9f5-4c51-87dc-b93fc9918c9c/original/photo.jpg``` |
| **asset_field.special_image?**            | Indicates special image variant.               | ```false```                           |

## form

These objects allow you to get information via Liquid for a form in the Customers module.

| Object        | Description | Example            |
|---------------|-------------|--------------------|
| **form.slug** | Form slug.  | ```the-new-form``` |

### alternative

| Object                   | Description           | Example                  |
|--------------------------|-----------------------|--------------------------|
| **alternative.id**       | Alternative ID.       | ```The first question``` |
| **alternative.question** | Question type object. |                          |

### answer

| Object                        | Description                                        | Example                                                                                        |
|-------------------------------|----------------------------------------------------|------------------------------------------------------------------------------------------------|
| **answer.edit_url**           | Response editing URL.                              | ```"https://test.modyo.com/forms/el-nuevo-formulario/edit_answer?question_id=3&answer_id=8"``` |
| **answer.id**                 | Answer ID.                                         | ```5```                                                                                        |
| **answer.question**           | Question type object associated with the answer.   |                                                                                                |
| **answer.response**           | Response type object associated with the response. |                                                                                                |
| **answer.text_field**         | Text field associated with the answer.             | ```This is the answer in the text field```                                                     |
| **answer.type**               | Response type.                                     | ```text_answer```                                                                              |
| **answer.alternative**        | Selected alternative (for multiple choice).        |                                                                                                |
| **answer.dynamic_target_url** | Dynamic URL based on answer value.                 | ```https://example.com/path```                                                                 |

### form_response

| Object                        | Description                    | Example                                                                                              |
|-------------------------------|--------------------------------|------------------------------------------------------------------------------------------------------|
| **form_response.description** | Form description.              | ```This form is the new user form```                                                                 |
| **form_response.name**        | Form name.                     | ```The new form```                                                                                   |
| **form_response.questions**   | Array with the form questions that capture an answer. Content fields, such as **Rich Text**, are not included. | ```[{"title"=>"What is your job title?", "type"=>"textquestion", "answer"=>"Software developer"}]``` |

Each element of `form_response.questions` has `title`, `type`, and `answer`. `title` and `answer` come HTML-escaped (except dates), and `answer` is also formatted according to the question type: dates and date ranges use the format configured in the question, the country is returned by its name, and in paragraphs and addresses each line is separated with `<br/>` (an address is built as `Label: value` lines). If the question has no answer, `answer` is empty. If a question has several answers, such as a **Checkboxes** question with several options selected, it appears once per answer.

### question

These objects allow you to get information via Liquid for questions on a form in the Customers module.

| Object                           | Description                                            | Example                  |
|----------------------------------|--------------------------------------------------------|--------------------------|
| **question.allow_alternatives?** | Boolean to check if the question accepts alternatives. | ```false```              |
| **question.alternatives**        | Array with alternatives type objects.                  |                          |
| **question.allow_alternatives?** | Boolean to check if the question accepts alternatives. | ```false```              |
| **question.form**                | Form-type object.                                      |                          |
| **question.id**                  | Returns the question id.                               | ```3```                  |
| **question.label**               | The label of the question.                             | ```The first question``` |
| **question.name**                | The name of the question.                              | ```The first question``` |
| **question.uid**                 | The identifier of the question.                        | ```text-question-1```    |

## grid

Contains the definition of a Grid on a Page.

| Object                | Description                         | Example                            |
|-----------------------|-------------------------------------|------------------------------------|
| **grid.id**           | Grid ID.                            | ```508```                          |
| **grid.cache_key**    | Cache key associated with the grid. | ```layouts/grids/full_grids/508``` |
| **grid.resolve_type** | Grid type with underscore.          | ```full_grid```                    |

### full_grid

Extends the functionality of the Grid object and contains the following additional attributes:

| Object                     | Description                   | Example |
|----------------------------|-------------------------------|---------|
| **full_grid.main_widgets** | Array of widget type objects. |         |

### full_three_cols_grid

Extends the functionality of the Grid object and contains the following additional attributes:

| Object                                      | Description                   | Example |
|---------------------------------------------|-------------------------------|---------|
| **full_three_cols_grid.main_widgets**       | Array of widget type objects. |         |
| **full_three_cols_grid.col1_widgets**       | Array of widget type objects. |         |
| **full_three_cols_grid.col2_widgets**       | Array of widget type objects. |         |
| **full_three_cols_grid.col3_widgets**       | Array of widget type objects. |         |

### full_two_cols_grid

Extends the functionality of the Grid object and contains the following additional attributes:

| Object                              | Description                   | Example |
|-------------------------------------|-------------------------------|---------|
| **full_two_cols_grid.main_widgets** | Array of widget type objects. |         |
| **full_two_cols_grid.col1_widgets** | Array of widget type objects. |         |
| **full_two_cols_grid.col2_widgets** | Array of widget type objects. |         |

### side_left_grid

Extends the functionality of the Grid object and contains the following additional attributes:

| Object                               | Description                   | Example |
|--------------------------------------|-------------------------------|---------|
| **side_left_grid.main_widgets**      | Array of widget type objects. |         |
| **side_left_grid.side_left_widgets** | Array of widget type objects. |         |

### side_left_one_col_grid

Extends the functionality of the Grid object and contains the following additional attributes:

| Object                                       | Description                   | Example |
|----------------------------------------------|-------------------------------|---------|
| **side_left_one_col_grid.main_widgets**      | Array of widget type objects. |         |
| **side_left_one_col_grid.side_left_widgets** | Array of widget type objects. |         |
| **side_left_one_col_grid.full_widgets**      | Array of widget type objects. |         |

### side_left_three_cols_grid

Extends the functionality of the Grid object and contains the following additional attributes:

| Object                                          | Description                   | Example |
|-------------------------------------------------|-------------------------------|---------|
| **side_left_three_cols_grid.main_widgets**      | Array of widget type objects. |         |
| **side_left_three_cols_grid.side_left_widgets** | Array of widget type objects. |         |
| **side_left_three_cols_grid.col1_widgets**      | Array of widget type objects. |         |
| **side_left_three_cols_grid.col2_widgets**      | Array of widget type objects. |         |
| **side_left_three_cols_grid.col3_widgets**      | Array of widget type objects. |         |

### side_right_grid

Extends the functionality of the Grid object and contains the following additional attributes:

| Object                                 | Description                   | Example |
|----------------------------------------|-------------------------------|---------|
| **side_right_grid.main_widgets**       | Array of widget type objects. |         |
| **side_right_grid.side_right_widgets** | Array of widget type objects. |         |

### side_right_one_col_grid

Extends the functionality of the Grid object and contains the following additional attributes:

| Object                                         | Description                   | Example |
|------------------------------------------------|-------------------------------|---------|
| **side_right_one_col_grid.main_widgets**       | Array of widget type objects. |         |
| **side_right_one_col_grid.side_right_widgets** | Array of widget type objects. |         |
| **side_right_one_col_grid.full_widgets**       | Array of widget type objects. |         |

### side_right_three_cols_grid

Extends the functionality of the Grid object and contains the following additional attributes:

| Object                                            | Description                   | Example |
|---------------------------------------------------|-------------------------------|---------|
| **side_right_three_cols_grid.main_widgets**       | Array of widget type objects. |         |
| **side_right_three_cols_grid.side_right_widgets** | Array of widget type objects. |         |
| **side_right_three_cols_grid.col1_widgets**       | Array of widget type objects. |         |
| **side_right_three_cols_grid.col2_widgets**       | Array of widget type objects. |         |
| **side_right_three_cols_grid.col3_widgets**       | Array of widget type objects. |         |

## group

Group objects represent a group of account administrators. They are not an end user segment: they group the people who work in the admin. The available attributes are:

| Object         | Description         | Example                                    |
|----------------|---------------------|--------------------------------------------|
| **group.uuid** | The group's UUID.   | ```9f1c0c2e-3f5a-4a1b-9c3d-2b6f8a1e4d70``` |
| **group.name** | The group's name.   | ```Risk analysts```                        |

You reach this object from the `assignee_group` attribute of a pending review, a task validation or a pending review task response, which is where the group the work was assigned to is recorded.

## location

Location type object. Contains relevant information about a geolocation point.

| Object                                   | Description                            | Example                     |
|------------------------------------------|----------------------------------------|-----------------------------|
| **location.location_street**             | Location name in Google Maps.          | ```Main street 3883```      |
| **location.latitude**                    | Latitude of the point in Google Maps.  | ```-33.3982607```           |
| **location.longitude**                   | Longitude of the point in Google Maps. | ```-70.6003616```           |
| **location.location**                    | Hash with the point's latitude in `lat` and longitude in `lon`, for example `location.location.lat`. |                             |
| **location.country**                     | Country name/code.                     | ```Chile```                 |
| **location.administrative_area_level_1** | First-level administrative division.   | ```Santiago Metropolitan``` |
| **location.administrative_area_level_2** | Second-level administrative division.  | ```Santiago```              |
| **location.administrative_area_level_3** | Third-level administrative division.   |                             |
| **location.administrative_area_level_4** | Fourth-level administrative division.  |                             |
| **location.administrative_area_level_5** | Fifth-level administrative division.   |                             |

## menu

Menu type object. Contains relevant information about menu items.

| Object         | Description                                                   | Example |
|----------------|---------------------------------------------------------------|---------|
| **menu.items** | Array of `menu_items` type objects associated with this menu. |         |

### menu_item

| Object                            | Description                                                   | Example                               |
|-----------------------------------|---------------------------------------------------------------|---------------------------------------|
| **menu_item.child_items**         | Array of child item objects of the current item.              |                                       |
| **menu_item.classes**             | CSS classes associated with this item.                        | ```mdi, mdi-circle```                 |
| **menu_item.description**         | Description for this item.                                    |                                       |
| **menu_item.label**               | Menu item label.                                              | ```Home```                            |
| **menu_item.parameterized_label** | Parameterized label associated with the menu item.            | ```home```                            |
| **menu_item.position**            | Position associated with the menu item (0 as first position). | ```0```                               |
| **menu_item.url**                 | URL associated with the menu item.                            | ```https://test.modyo.com/newsite/``` |
| **menu_item.target**              | Link target (e.g. _blank, _self).                             | ```_blank```                          |

## notification

These objects allow you to get information via Liquid for notifications in the Customers module.

| Object                    | Description                                        | Example                                                            |
|---------------------------|----------------------------------------------------|--------------------------------------------------------------------|
| **notification.opened**   | Boolean indicating if the notification was opened. | ```true```                                                         |
| **notification.sent_at**  | Notification sent date.                            | ```2012-11-16 00:46:40```                                          |
| **notification.body**     | Notification body.                                 | ```<p>This is a test message in campaigns via notifications</p>``` |
| **notification.subject**  | Notification subject.                              | ```Modyo Developers Update```                                      |
| **notification.url**      | Notification URL.                                  | ```https://test.modyo.com/realms/default/profile?notification_id=65345``` |

## order

These objects allow you to get information via Liquid for Commerce module orders.

| Object                       | Description                                                  | Example                   |
|------------------------------|--------------------------------------------------------------|---------------------------|
| **order.created_at**         | String with the order creation date.                         |                           |
| **order.current_state**      | String with the current order status: `paying`, `paid`, `rejected`, `confirming`, `completed`, or `confirmation_failed`. | ```completed```           |
| **order.id**                 | Order ID.                                                    |                           |
| **order.order_items**        | Array of `order_item` type objects.                          |                           |
| **order.payment_info**       | Hash with the order payment information.                     |                           |
| **order.short_uuid**         | String with the short UUID of the order.                     |                           |
| **order.tax_total**          | Float with the total amount of taxes paid for the order.     |                           |
| **order.total**              | Float with the total amount of the order.                    |                           |
| **order.updated_at**         | String with the last modification date.                      |                           |
| **order.url**                | String with the order URL.                                   |                           |
| **order.uuid**               | String with the full UUID of the order.                      |                           |
| **order.confirmation_code**  | String with the order confirmation code.                     |                           |
| **order.document_id**        | String with the document ID of the receipt returned by the order confirmation. Empty if there is none. |                           |
| **order.customer_email**     | String with the customer's email associated with this order. |                           |
| **order.customer_name**      | String with the full name of the associated customer.        |                           |
| **order.order_description**  | String with the order description.                           |                           |
| **order.reference_id**       | String with the reference ID for this order.                 |                           |
| **order.reference_order**    | Identifier for a related/reference order.                    | ```REF-2025-01```         |

### order_item

| Object                    | Description                         | Example |
|---------------------------|-------------------------------------|---------|
| **order_item.created_at** | Order item creation date.           |         |
| **order_item.id**         | Order item ID.                      |         |
| **order_item.name**       | Order item name.                    |         |
| **order_item.price**      | Order item price.                   |         |
| **order_item.quantity**   | Number of items in the order.       |         |
| **order_item.updated_at** | Last update date of the order item. |         |

## origination

These objects obtain the information relevant to originations.

| Object                             | Description                                                                | Example                                                                                                 |
|------------------------------------|----------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------|
| **origination.name**               | The name of the origination flow.                                          | ```My new Origination```                                                                                |
| **origination.description**        | The description of the origination flow.                                   | ```Origination process to guide customers from personal information register to bank data validation``` |
| **origination.due_months**         | Calendar months of the due date period of the origination flow. | ```1``` |
| **origination.due_days**           | Days of the due date period of the origination flow. | ```3``` |
| **origination.due_hours**          | Hours of the due date period of the origination flow. | ```2``` |
| **origination.uid**                | The unique identifier of the origination flow.                             | ```my-origination```                                                                                    |
| **origination.url**                | The URL of the origination flow page.                                      | ```https://test.modyo.com/new-site/myorigination```                                                     |
| **origination.steps**              | List of step objects.                                                      | [view step documentation](/en/platform/channels/liquid-markup/objects.html#step)                        |
| **origination.can_begin**          | `true` when the flow has at least one task. It does not evaluate the user: to know whether they can create a new submission, use `origination.can_create`. | ```true``` |
| **origination.can_create**         | Whether the user can create a new submission for the origination flow.     | ```true```                                                                                              |
| **origination.can_resume**         | `true` when there is a submission in the page context and the flow has at least one task. Without a submission in the context it is `false`. | ```true``` |
| **origination.begin_message**      | The origination flow description, rendered with Liquid. When the description is empty, it returns the default text "To start the process, click on the following button." | ```"Welcome!"``` |
| **origination.completion_message** | The message to display upon completion of the origination flow.            | ```"All done"```                                                                                        |
| **origination.ordered_steps**      | Whether the steps of the origination flow are ordered.                     | ```true```                                                                                              |
| **origination.new_submission_url** | The URL to create a new submission for the flow, with the UUID of the origination page. It is empty when the flow has no origination page. | ```https://test.modyo.com/new-site/origination/0f8e2c1a-5b7d-4e3f-9a6c-2d4b8e1f7a90/new``` |
| **origination.cancel_overdue**     | Whether the origination automatically cancels the submissions that exceed their due date.  | ```false```                                                                                             |

## page

These objects are very useful for creating dynamic pages using Liquid.

| Object                | Description                                                                                     | Example                                                    |
|-----------------------|-------------------------------------------------------------------------------------------------|------------------------------------------------------------|
| **page.content**      | Page content.                                                                                   | ```Home Main Sectionx Build better digital products ...``` |
| **page.name**         | Name associated with the page.                                                                  | ```Home```                                                 |
| **page.parent**       | Page type object that is the parent of the page; if it does not exist, it returns empty (void). |                                                            |
| **page.url**          | Page URL.                                                                                       | ```https://test.modyo.com/newsite/```                      |
| **page.current_path** | Path associated with the page.                                                                  | ```/examples```                                            |
| **page.description**  | Page description.                                                                               | ```This is the description of a very cool page```          |
| **page.excerpt**      | Excerpt associated with the page.                                                               | ```This is the excerpt of a very cool page```              |
| **page.grid**         | Grid type object associated with the page.                                                      |                                                            |
| **page.meta_tags**    | String with the HTML of the page's [meta tags](/en/platform/channels/pages.html#meta-tags), one tag per line, ready to print inside `<head>`. Each meta tag value is processed as Liquid and escaped. On a content page, it returns the meta tags of the **Index** or the **Show**, depending on which one is being displayed. | ```<meta name='author' content='Modyo'>``` |
| **page.title**        | Title associated with the page.                                                                 | ```Home```                                                 |

## realm

| Object                              | Description                                                                                   | Example |
|-------------------------------------|-----------------------------------------------------------------------------------------------|---------|
| **realm.disable_modyo_credentials** | Boolean that determines if Modyo credentials are deactivated. `true` deactivates credentials. |         |
| **realm.oauth2_callback_url**       | String that determines the OAuth2 callback URL. Uses the realm's custom domain if it has one. |         |
| **realm.oidc_callback_url**         | String that determines the OIDC callback URL. Uses the realm's custom domain if it has one.   |         |

## request

These drops allow you to get information when making a request.

| Object                    | Description                                                                    | Example                                                       |
|---------------------------|--------------------------------------------------------------------------------|---------------------------------------------------------------|
| **request.domain**        | Request domain.                                                                | ```modyo.com```                                               |
| **request.host**          | Request host.                                                                  | ```test.modyo.com```                                          |
| **request.protocol**      | Protocol associated with the request.                                          | ```https://```                                                |
| **request.user_agent**    | User agent details.                                                            | ```mozilla/5.0 (macintosh; intel mac os x 10_15_2) ...```     |
| **request.is_app_shell?** | Boolean indicating if the request's user agent belongs to a Modyo application. | ```false```                                                   |
| **request.path**          | Request path.                                                                  | ```/newsite/the-new-type/newentry```                          |
| **request.url**           | Request URL.                                                                   | ```https://test.modyo.com/ivansite/the-new-type/newentry```   |

## segment

These drops allow you to obtain information from Segments. The available attributes are:

| Object           | Description                                         | Example |
|------------------|-----------------------------------------------------|---------|
| **segment.id**   | A string with the ID associated with the segment.   |         |
| **segment.name** | A string with the name associated with the segment. |         |

## site

Site objects are used to get all the information about a site. The available attributes are:

| Object                          | Description                                                                                            | Example                |
|---------------------------------|--------------------------------------------------------------------------------------------------------|------------------------|
| **site.account**                | The Account-type object associated with this site.                                                     |                        |
| **site.apple_touch_icons**      | String with the link for the Apple touch icon.                                                         |                        |
| **site.cache_key**              | The cache key associated with the site.                                                                |                        |
| **site.description**            | A string with the description of the site.                                                             |                        |
| **site.favicon_link**           | A string with the link to the favicon.                                                                 |                        |
| **site.host**                   | A string with the site host.                                                                           |                        |
| **site.language**               | A string containing the language of the site.                                                          |                        |
| **site.login_url**              | A string with the URL to log in to the site.                                                           |                        |
| **site.logo**                   | A string with the location of the logo for the site.                                                   |                        |
| **site.logout_url**             | A string containing the site's logout URL.                                                             |                        |
| **site.name**                   | A string with the name of the site.                                                                    |                        |
| **site.profile_url**            | A string with the profile link for the site.                                                           |                        |
| **site.pwa_icon**               | Asset type object that contains the PWA icon information.                                              |                        |
| **site.search_url**             | A string with the URL for the site's search bar.                                                       |                        |
| **site.tag_manager_id**         | A string with the Google Tag Manager ID of the site.                                                   |                        |
| **site.tagline**                | A string describing the site's tagline.                                                                |                        |
| **site.use_pwa_manifest**       | Boolean that determines if the site uses PWA manifest.                                                 |                        |
| **site.uuid**                   | A string with the UUID of the site.                                                                    |                        |
| **site.account_url**            | A string with the URL of the account associated with the site.                                         |                        |
| **site.breadcrumb**             | A string with the HTML of the current page's breadcrumb, ready to print: a `<div class='breadcrumb'>` with the crumbs from the site home, through the parent pages, to the current page (on a content page, also its categories and the entry), separated by `/`. |                        |
| **site.cache_version**          | A string with the cache key for this version of the site.                                              |                        |
| **site.css_path**               | A string with the location of the site's CSS file.                                                     |                        |
| **site.current_year**           | A string with the current year of the site.                                                            |                        |
| **site.js_path**                | A string with the location of the site's JS file.                                                      |                        |
| **site.login_enabled**          | Boolean that determines if the site uses login.                                                        |                        |
| **site.manifest_url**           | A string with the URL of the manifest for the site.                                                    |                        |
| **site.meta_tags**              | A string with the HTML of the site's custom meta tags, one tag per line, ready to print inside `<head>`. The value is escaped but, unlike `page.meta_tags`, it is not processed as Liquid. |                        |
| **site.originations**           | Origination object array containing all originations with associated origination page on current site. |                        |
| **site.root_path**              | A string with the root location of the site.                                                           |                        |
| **site.service_worker_enabled** | Boolean that determines if the top-level service worker is activated (alias: sw_enabled)               |                        |
| **site.service_worker_scope**   | A string with the scope of the site's service worker.                                                  |                        |
| **site.service_worker_url**     | A string with the service worker URL for the site.                                                     |                        |
| **site.url**                    | A string with the URL associated with the site.                                                        |                        |
| **site.vapid_public_key**       | Public VAPID key for Web Push.                                                                         | ```BNa...xyz```        |
| **site.time_zone**              | Site time zone identifier.                                                                             | ```America/New_York``` |
| **site.realm_slug**             | Slug of the realm the site belongs to.                                                                 | ```default```          |

## site_search

These drops hold the web app's search already resolved, with its results. The variable is injected under the name `site_search` and only exists on the search results page; see [Context variables](/en/platform/channels/liquid-markup/variables.html#from-the-search-results-page).

| Object | Description | Example |
|--------|-------------|---------|
| **site_search.have_results** | Boolean that determines if the search has results. It is false when the URL carries no `query` parameter. | |
| **site_search.results** | Paginated collection with the search results. Each result has only four keys: `title`, `description`, `url` and `site_name`. It accepts the `pagination_links` filter to print the navigation between pages. | |
| **site_search.have_less_relevant_results** | Boolean that determines if there are more results that exceed the maximum limit of 100. | |
| **site_search.multi** | Boolean that determines if the search spans several web apps in the account. It is true only when the web app has **Enable search** and **Enable search on multiple sites** checked. Use it to show `site_name` only when the result may come from another web app. | |

:::warning Warning
The object is named `site_search`, with an underscore. `sitesearch` does not exist in the Liquid context: a template that uses it does not fail, it simply prints nothing and leaves no clue about why.
:::

## space

Displays dynamic content created in your spaces from anywhere on your site. In this object you have access to all relevant information about entries, content types, and the file manager. The available attributes are:

| Object                              | Description                                                            | Example         |
|-------------------------------------|------------------------------------------------------------------------|-----------------|
| **spaces['space_identifier'].categories** | Array of [category](/en/platform/channels/liquid-markup/objects.html#category) objects with the space's top-level categories. Subcategories are read with `category.children`. | |
| **spaces['space_identifier'].entries** | Array of [entry](/en/platform/channels/liquid-markup/objects.html#entry) objects with the space's entries in its default language. Without a signed-in user, it excludes private entries; with a signed-in user, it also includes private entries without segments and those targeted to any of the user's segments. | |
| **spaces['space_identifier'].name** | Space name. | ```New Space``` |
| **spaces['space_identifier'].types['type_identifier']** | [type](/en/platform/channels/liquid-markup/objects.html#type) object for the content type with that identifier. | |

Index `spaces` with the space's **Identifier**, the same one `entry.meta.space_uid` returns, and `types` with the type's **Identifier**, not with their names. If the account has no space with that identifier, or the space has no such type, the published HTML contains the `<!-- Liquid Error -->` comment instead of the expression or tag that uses it.

## submission

These objects obtain the information relevant to the Submissions.

| Object                                  | Description                                                      | Example                                                                                                        |
|-----------------------------------------|------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------|
| **submission.status**                   | The status of the submission: `not_started`, `pending`, `completed`, or `canceled`. You can review their meaning and transitions in the [submission lifecycle](/en/platform/customers/origination.html#submission-lifecycle). | ```completed```                                                                                                |
| **submission.progress**                 | The progress of the submission as a percentage.                  | ```100```                                                                                                      |
| **submission.assignee**                 | Assigned admin user object                                       | [view adminuser documentation](/en/platform/channels/liquid-markup/objects.html#adminuser)                     |
| **submission.created_at**               | The date and time when the submission was created.               | ```Tue, 15 Feb 2025 15:14:03 UTC +00:00```                                                                     |
| **submission.updated_at**               | The date and time when the submission was last updated.          | ```Tue, 15 Feb 2025 20:30:10 UTC +00:00```                                                                     |
| **submission.started_at**               | The date and time when the submission was started.               | ```Tue, 15 Feb 2025 15:14:03 UTC +00:00```                                                                     |
| **submission.completed_at**             | The date and time when the submission was completed.             | ```Tue, 15 Feb 2025 20:30:10 UTC +00:00```                                                                     |
| **submission.due_date**                 | The due date of the submission. It is calculated by adding to the trigger configured in the origination flow —the submission start (default), the completion of a task, or the answer to a date field in the flow— the due date period in months, days, and hours, plus that submission's extension days. It is empty if the flow has no due date configured or if the trigger hasn't happened yet. | ```Tue, 22 Feb 2025 12:00:00 UTC +00:00```                                                                     |
| **submission.origination**              | Origination object.                                              | [view origination documentation](/en/platform/channels/liquid-markup/objects.html#origination)                 |
| **submission.url**                      | The URL of the submission page.                                  | ```https://test.modyo.com/new-site/myorigination```                                                            |
| **submission.uuid**                     | The unique identifier of the submission.                         | ```abcd-1234-5678-0000```                                                                                      |
| **submission.tasks['task_identifier']** | The response of the user viewing the page to the task with that uid. It returns `nil` when there is no signed-in user or that user does not have a response to that task yet. In a multi-user origination, each participant only gets their own responses. | [view task response types documentation](/en/platform/channels/liquid-markup/objects.html#task-response-types) |
| **submission.resume_url**               | The URL to resume the submission. It only accepts POST requests, so it does not work as a link. It is empty when the flow has no origination page. | ```https://test.modyo.com/new-site/origination/0f8e2c1a-5b7d-4e3f-9a6c-2d4b8e1f7a90/abcd-1234-5678-0000/begin``` |
| **submission.start_info**               | Translated text, ready to display, with the submission UUID and its start date, or a notice that it has not started yet. | ```#abcd-1234-5678-0000 - Started at February 15, 2025 15:14``` |
| **submission.steps**                    | The steps of the submission. In a completed or canceled submission, they are those of the version of the flow it was closed with. | ```[{"uid"=>"step-1", "name"=>"step 1", "is_completed"=>true, "link"=>"step 1"}{"uid"=>"step-2", "name"=>"step 2", "is_completed"=>false, "link"=>"step 2"}]```                                                                                     |

::: tip Origination forms
`origination.new_submission_url` and `submission.resume_url` receive form submissions: use them as the `action` of a `<form>` with `method="post"` and include the [csrf_param](/en/platform/channels/liquid-markup/tags.html#csrf-tags) tag inside the form, as the default origination page templates do.
:::

### step

| Object         | Description                  | Example                    |
|----------------|------------------------------|----------------------------|
| **step.uid**   | Identifier of the step.      | ```step-01```              |
| **step.name**  | Step name.                   | ```Personal Information``` |
| **step.tasks** | Step tasks (array of tasks). | ```[{"uid":"task-01"}]```  |

### task

| Object               | Description                     | Example                                |
|----------------------|---------------------------------|----------------------------------------|
| **task.uid**         | Identifier of the task.         | ```task-01```                          |
| **task.step**        | Step to which the task belongs. |                                        |
| **task.name**        | Name of the task.               | ```Enter your personal information:``` |
| **task.type**        | Task type, as a class name.     | ```Origination::UserInputTask```       |
| **task.description** | Task description.               | ```Collect user data```                |

The values of `task.type` match the [task types](/en/platform/customers/origination.html#task-types): `Origination::UserInputTask`, `Origination::ValidationTask`, `Origination::DigitalSignatureTask`, `Origination::PendingReviewTask`, `Origination::CodeSnippetTask`, `Origination::OriginationFlowTask`, `Origination::InvitationTask`, `Origination::IdentityVerificationTask`, and `Origination::ConfirmationTask`. Compare them against the full name, for example `task.type == 'Origination::UserInputTask'`.

Additionally, depending on the task type, there may be further attributes.

#### user_input_task

| Object                     | Description           | Example                                                                                  |
|----------------------------|-----------------------|------------------------------------------------------------------------------------------|
| **user_input_task.fields** | Lists question object | [view question documentation](/en/platform/channels/liquid-markup/objects.html#question) |

#### invitation_task

| Object                              | Description                                                                                         | Example                                                                          |
|-------------------------------------|-----------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------|
| **invitation_task.target_tasks**    | Lists the task objects the guest has to complete. Empty when the task has no invitation configured. | [view task documentation](/en/platform/channels/liquid-markup/objects.html#task) |
| **invitation_task.max_invitations** | Maximum number of invitations you can send from this task.                                          | ```12```                                                                         |

#### validation_task

| Object | Description | Example |
|--------|-------------|---------|
| **validation_task.validation** | Validation settings. | |
| **validation_task.validation.assignee** | Administrator set as the task **Assignee**. Returns an adminuser object. Empty when the task has no administrator assigned. | [view adminuser documentation](/en/platform/channels/liquid-markup/objects.html#adminuser) |
| **validation_task.validation.assignee_group** | Administrator group set as the task **Assignee**. Returns a group object. Empty when the task is not assigned to a group. | [view group documentation](/en/platform/channels/liquid-markup/objects.html#group) |
| **validation_task.validation.assignee_context_group** | Group within which the assigned administrator was chosen, when you assign the task to a specific user of a group. Returns a group object. | [view group documentation](/en/platform/channels/liquid-markup/objects.html#group) |
| **validation_task.validation.validation_task_items** | Lists the task objects whose responses are validated in this task. | [view task documentation](/en/platform/channels/liquid-markup/objects.html#task) |

#### digital_signature_task

| Object | Description | Example |
|--------|-------------|---------|
| **digital_signature_task.signature** | Signature settings. | |
| **digital_signature_task.signature.document** | Document the user signs, in HTML. | ```<p>Product terms and conditions</p>``` |
| **digital_signature_task.signature.acceptance_label** | **Acceptance text**: the text of the checkbox the user must accept. | ```I declare that I have read and agree with the above text.``` |
| **digital_signature_task.signature.acceptance_action** | **Acceptance action**: the text of the sign button. | ```Sign and continue``` |

#### pending_review_task

| Object | Description | Example |
|--------|-------------|---------|
| **pending_review_task.review** | Review settings. | |
| **pending_review_task.review.message** | Content of **Pending review page content**, as configured. It is what the user sees while waiting for the review. | ```<p>We are reviewing your request.</p>``` |
| **pending_review_task.review.assignee** | Administrator set as **Agent** in the task. Returns an adminuser object. Empty when the task has no administrator assigned. | [view adminuser documentation](/en/platform/channels/liquid-markup/objects.html#adminuser) |
| **pending_review_task.review.assignee_group** | Administrator group set as **Agent** in the task. Returns a group object. Empty when the task is not assigned to a group. | [view group documentation](/en/platform/channels/liquid-markup/objects.html#group) |
| **pending_review_task.review.assignee_context_group** | Group within which the assigned administrator was chosen, when you assign the task to a specific user of a group. Returns a group object. | [view group documentation](/en/platform/channels/liquid-markup/objects.html#group) |

#### code_snippet_task

| Object | Description | Example |
|--------|-------------|---------|
| **code_snippet_task.snippet** | Code snippet settings. | |
| **code_snippet_task.snippet.code** | The snippet's HTML, JavaScript, and CSS code, as configured. | ```<div id="simulator"></div>``` |
| **code_snippet_task.snippet.next_disabled** | It is `true` when **Complete the task using the submission API** is enabled: the continue button appears disabled until the snippet enables it with `enableButton()`. See [Completing the task from the code snippet](/en/platform/customers/origination.html#completing-the-task-from-the-code-snippet). | ```false``` |

#### origination_flow_task

| Object | Description | Example |
|--------|-------------|---------|
| **origination_flow_task.flow** | Origination process settings. | |
| **origination_flow_task.flow.origination_uuid** | UUID of the origination chosen in **Origination Flow**. | ```0f8e2c1a-5b7d-4e3f-9a6c-2d4b8e1f7a90``` |
| **origination_flow_task.flow.allow_previously_completed_submissions** | It is `true` when **Allow the selection of previously completed submission if they exist.** is enabled. | ```true``` |
| **origination_flow_task.flow.no_longer_than_value** | Amount set in **Completed no longer than**: the maximum age of the completed submissions the user can reuse. Empty when it is not configured. | ```30``` |
| **origination_flow_task.flow.no_longer_than_unit** | Unit of that amount: `days`, `weeks`, or `months`. | ```days``` |

#### identity_verification_task

| Object | Description | Example |
|--------|-------------|---------|
| **identity_verification_task.identity_verification_config** | Hash with the task settings: the provider (`provider`), the enabled checks (`features`), and the provider-specific settings. | ```{"provider"=>"amazon_rekognition", "features"=>{"document_verification"=>true, "selfie_verification"=>true, "liveness_detection"=>true}}``` |
| **identity_verification_task.verification_required** | It is always `true`. | ```true``` |
| **identity_verification_task.verification_status** | Verification status in the submission: `not_started`, `in_progress`, `pending_review`, `verified`, `rejected`, `expired`, or `error`. It depends on the template's `submission` object: when it is not available or the task has no response yet, it returns `not_started`. | ```verified``` |
| **identity_verification_task.requires_manual_review** | It is `true` when the verification was left in manual review, that is, with status `pending_review`. It depends on the template's `submission` object: when it is not available or the task has no response yet, it returns `false`. | ```false``` |

### Task Response Types

To get the response to a task, use `submission.tasks` with the task uid. It returns the response of the user viewing the page, or `nil` when there is no signed-in user or that user does not have a response to that task yet, so check it before reading its attributes:

```liquid
{% assign response = submission.tasks['personal-data'] %}
{% if response %}
  <p>Status of your response: {{ response.status }}</p>
{% endif %}
```

Every task response shares the attributes it inherits from the base response: `task`, `user`, `created_at`, `updated_at`, `started_at`, `completed_at`, and `status`. In `status` you get `not_started`, `pending`, or `completed`, according to the [task response status](/en/platform/customers/origination.html#task-response-statuses); if you only compare against `completed`, your template cannot tell a task nobody opened from one that was left half answered. The table below lists only the attributes specific to each response type.

| Object                                        | Description                                                         | Example                                                                                                                                           |
|-----------------------------------------------|---------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------|
| **pending_review_task_response.approved**     | It is `true` when the response to the review task is completed, that is, when `status` is `completed`. | ```true```                                                                                                                                        |
| **pending_review_task_response.content**      | The content of the review.                                          | ```This is the content of the review```                                                                                                           |
| **pending_review_task_response.assignee**     | Administrator assigned to the review. Returns an adminuser object.  |                                                                                                                                                   |
| **pending_review_task_response.assignee_group** | Administrator group assigned to the review. Returns a group object. |                                                                                                                                                 |
| **code_snippet_task_response.data**           | The content of the code snippet. Alias for the `content` attribute. | ```{"submission"=>{"fields"=>{"car"=>"fiat", "year"=>1999, "color"=>"black", "extras"=>["ac", "gps", "sunroof"], "expiration"=>"2026-02-01"}}}``` |
| **code_snippet_task_response.completed**      | Whether the task has been completed.                                | ```false```                                                                                                                                       |
| **code_snippet_task_response.content**        | The content of the code snippet.                                    | ```{"submission"=>{"fields"=>{"car"=>"fiat", "year"=>1999, "color"=>"black", "extras"=>["ac", "gps", "sunroof"], "expiration"=>"2026-02-01"}}}``` |
| **validation_task_response.validated**        | It is `true` whenever the task response exists, even if it is still pending validation. To know whether the task is finished, compare `status` with `completed`. | ```true``` |
| **digital_signature_task_response.signed**    | Whether the task has been signed.                                   | ```false```                                                                                                                                       |
| **origination_flow_task_response.submission** | The submission of the origination flow task.                        | [view submission documentation](/en/platform/channels/liquid-markup/objects.html#submission)                                                      |
| **invitation_task_response.completed** | It is `true` whenever the task response exists, even if it is still pending. To know whether the task is finished, compare `status` with `completed`. | ```true``` |
| **confirmation_task_response.confirmed_items** | Array with the uids of the user input tasks that were confirmed. It only includes those whose response was completed at the time of confirming; before confirming, it is empty. | ```["personal-data", "employment-data"]``` |
| **confirmation_task_response.confirmation_metadata** | Hash with confirmation metadata. Confirmations made from the origination page leave it empty. | ```{}``` |
| **identity_verification_task_response.verification_details** | Hash with the verification detail: `document_type`, `document_status`, `biometric_status`, `verification_date`, `face_match_score`, and `liveness_score`. | ```{:document_type=>"national_id", :document_status=>"document_verified", :biometric_status=>"biometric_verified", :verification_date=>"2026-02-11T09:26:49.257-03:00", :face_match_score=>95.93251037597656, :liveness_score=>98.41004943847656}``` |
| **identity_verification_task_response.ocr_data** | Unified, provider-agnostic accessor: it returns `ocr` and falls back to `extracted_information` when `ocr` is empty. Use it to iterate the document fields without branching per provider. | ```{"nombre"=>"Ivan Modyo", "numero_documento"=>"12.345.678-9"}``` |
| **identity_verification_task_response.ocr** | Hash with the field/value pairs the provider extracted from the document. Empty when the provider does not return that structure. | ```{"nombre"=>"Ivan Modyo", "numero_documento"=>"12.345.678-9"}``` |
| **identity_verification_task_response.extracted_information** | Hash with the fields the provider already parsed from the document. Empty when the provider does not return that structure. | ```{"first_name"=>"Ivan", "last_name"=>"Modyo"}``` |
| **identity_verification_task_response.provider_raw_response** | The identity provider's response exactly as it arrived. | ```{"document_ocr":{"all_key_value_pairs":{"nombre":"Ivan Modyo"}}}``` |
| **identity_verification_task_response.provider_raw_response_data** | The same raw response, already parsed into a hash. Returns an empty hash when the response is not valid JSON. | ```{"document_ocr"=>{"all_key_value_pairs"=>{"nombre"=>"Ivan Modyo"}}}``` |

:::warning Warning
`provider_raw_response` and `provider_raw_response_data` return the identity provider's response exactly as it arrived, with sensitive personal data: document number and type, and biometric indicators. Do not print them in templates for pages or widgets that are reachable without a session, and do not leave them in the HTML for debugging. To show information to the user, rely on `verification_details` or `ocr_data`, and limit the output to the fields you need.
:::

### user_input_task_response

| Object                                                     | Description                                        | Example        |
|------------------------------------------------------------|----------------------------------------------------|----------------|
| **user_input_task_response.task**                          | The user input task to which the response belongs. |                |
| **user_input_task_response.fields['question_identifier']** | The answers for the user input task response.      | ```response``` |

### repeatable_group

A repeatable group brings together several questions the user can answer more than once, for example to enter the details of each dependent. To read the answers, index `fields` with the identifier of the group question: you get the collection of answered groups, and on each element you index `fields` again with the identifier of the question you want to read.

| Object                                                  | Description                                            | Example        |
|---------------------------------------------------------|--------------------------------------------------------|----------------|
| **repeatable_group.fields['question_identifier']**      | The answer to that question inside the repeatable group. | ```response``` |

```liquid
{% for answered_group in user_input_task_response.fields['group_identifier'] %}
  {{ answered_group.fields['question_identifier'] }}
{% endfor %}
```

:::warning Attention
Do not confuse this object with `repeatable_group_field`, which appears in the [field](/en/platform/channels/liquid-markup/objects.html#field) reference. That one is a content field from the Content module; `repeatable_group` holds the answers to a form from the Customers module. They share the name and are unrelated.
:::

## target

These drops allow you to obtain information from Targets. A target is the same object as [segment](/en/platform/channels/liquid-markup/objects.html#segment): `user.targets` returns the user's segments and `user.target_names`, their names. The available attributes are:

| Object          | Description                                        | Example |
|-----------------|----------------------------------------------------|---------|
| **target.id**   | A string with the ID associated with the target.   |         |
| **target.name** | A string with the name associated with the target. |         |

## type

Use Content Type objects to get information about your content types from the Content module.

| Object           | Description                                                                                        | Example       |
|------------------|----------------------------------------------------------------------------------------------------|---------------|
| **type.entries** | Array of entry objects containing all entries of the type.                                         |               |
| **type.fields**  | Array of field objects within the selected content type.                                           |               |
| **type.entry**   | Object of the first entry of the selected type. This is also used with single cardinality entries. |               |
| **type.name**    | Type name.                                                                                         | ```NewType``` |

## user

Use user objects to get information about your users from the Customers module.

| Object                               | Description                                             | Example                                              |
|--------------------------------------|---------------------------------------------------------|------------------------------------------------------|
| **user.access_token**                | The user's access token.                                | ```Uel7k61VuWhSxX3dJDILB7BtM1I_KQi1wEkV9PtnHLQ```    |
| **user.age**                         | The user's age                                          | ```39```                                             |
| **user.avatar**                      | Asset type object that represents the user avatar.      |                                                      |
| **user.birth_at**                    | The user's date of birth.                               | ```1982-09-01```                                     |
| **user.change_password_url**         | The password change URL.                                | ```https://test.modyo.com/realms/default/password/change``` |
| **user.custom_fields**               | Hash with the user's custom field data.                 | ```{"_UCF_Job"=>"Software Engineer"}```              |
| **user.email**                       | The user's email.                                       | ```ivan@modyo.com```                                 |
| **user.external_access_token**       | The user's external access token, or empty if none.     | ```UEL7K69VUWhSXxX9DjDil...```                       |
| **user.external_user_id**            | The user's external user id if they have one.           | ```ext-12345```                                      |
| **user.female_sex_value**            | Constant value for female gender.                       | ```1```                                              |
| **user.first_name**                  | Returns the user's first name.                          | ```Ivan```                                           |
| **user.genders**                     | The list of the platform's five genders, each with its value (from `0` to `4`) and its name in the site language. | ```{:id=>0, :name=>"Male"}{:id=>1, :name=>"Female"}{:id=>2, :name=>"Non binary"}{:id=>3, :name=>"Other (not listed)"}{:id=>4, :name=>"Prefer not to say"}``` |
| **user.generated_password**          | Password auto-generated (true) or user-created (false). | ```false```                                          |
| **user.id**                          | The user's id.                                          | ```16```                                             |
| **user.impersonated**                | `true` if an administrator impersonating the user is browsing, `false` if it is the user themselves. It gives no information about who is impersonating. | ```false``` |
| **user.initials**                    | The initials of the username.                           | ```IM```                                             |
| **user.last_name**                   | The last name of the user.                              | ```Modyo```                                          |
| **user.male_sex_value**              | Constant value for male gender.                         | ```0```                                              |
| **user.member_since**                | Date since user has been a member.                      | ```2021-11-23 18:25:07 UTC```                        |
| **user.name**                        | The user's full name.                                   | ```Ivan Modyo Gonzalez```                            |
| **user.notifications**               | Array with the user's latest 20 notifications (notification objects), from newest to oldest. |                                                      |
| **user.profile_url**                 | The URL of the user's profile.                          | ```https://test.modyo.com/realms/default/profile```  |
| **user.sex**                         | Current gender value configured for user.               | ```0```                                              |
| **user.submissions**                 | Collection of the user's own [submissions](/en/platform/channels/liquid-markup/objects.html#submission) in **Pending** or **Completed** status, from newest to oldest. It doesn't include the **Not started** or **Canceled** ones, nor the submissions the user was invited to, which are in `user.invited_submissions`. It composes with the [by_origination](/en/platform/channels/liquid-markup/filters.html#by-origination) and [by_status](/en/platform/channels/liquid-markup/filters.html#by-status) filters. |                                                      |
| **user.segments**                    | Array of segment objects.                               |                                                      |
| **user.unread_notifications**        | Array with up to 20 of the user's unread notifications (notification objects). For the total, use `user.unread_notifications_count`. |                                                      |
| **user.unread_notifications_count**  | Count of unread notifications.                          | ```2```                                              |
| **user.username**                    | The user's username.                                    | ```ivan@modyo.com```                                 |
| **user.uuid**                        | The uuid of the user.                                   | ```cdc7f0e2-b5c3-4b92-aa34-962ffa0bi572```           |
| **user.realm_uid**                   | The user's realm.                                       | ```my-realm```                                       |
| **user.invited_submissions**         | Collection of submissions the user was invited to through an active invitation. Cancelled invitations are excluded and the order goes from the most recent to the oldest. |                     |
| **user.unsubscribe_link**            | The user's unsubscribe link, for messaging templates.   | ```https://test.modyo.com/realms/default/mailing/unsubscribe?unsubscribe_token=ab12cd34``` |
| **user.url**                         | The user's URL in the Modyo admin.                      | ```https://test.modyo.com/admin/customers/default/users/cdc7f0e2-b5c3-4b92-aa34-962ffa0bi572``` |
| **user.current_login_at**            | Timestamp of current login.                             | ```2025-10-21 11:00:00 UTC```                        |
| **user.current_login_ip**            | IP used for current login.                              | ```203.0.113.10```                                   |
| **user.last_login_at**               | Timestamp of previous login.                            | ```2025-10-19 09:30:01 UTC```                        |
| **user.last_login_ip**               | IP of previous login.                                   | ```198.51.100.7```                                   |
| **user.phone**                       | User phone number.                                      | ```+1 555 123 4567```                                |
| **user.responses**                   | Collection with the user's latest 100 form responses (form_response objects), from newest to oldest. | ```[{"name":"Onboarding"}]```                        |
| **user.segment_names**               | Array of segment names.                                 | ```["vip","beta"]```                                 |
| **user.target_names**                | Array of target audience names.                         | ```["retail","premium"]```                           |
| **user.targets**                     | Array of target audience group objects.                 | ```[{"name":"retail"}]```                            |
| **user.realm_base_url**              | Public base URL of the user's realm: its [custom domain](/en/platform/customers/settings.html#domains) if active, otherwise the account URL. Use it to call the realm's Customers API. | ```https://login.mybank.com``` |
| **user.realm_default_avatar**        | String with the URL of the realm's default avatar. Empty if the realm has none. |                                                      |
| **user.non_binary_sex_value**        | Constant value for non-binary gender.                   | ```2```                                              |
| **user.other_sex_value**             | Constant value for other gender.                        | ```3```                                              |
| **user.prefer_not_to_say_sex_value** | Constant for prefer-not-to-say gender.                  | ```4```                                              |

`user.invited_submissions` returns a collection, so it composes with the [by_origination](/en/platform/channels/liquid-markup/filters.html) filter to keep only the submissions of a given origination:

```liquid
{% assign source = user.invited_submissions | by_origination: origination.uid | first %}
```

`user.impersonated` lets content behave differently when an administrator is impersonating the user; for example, to hide an action that only the user should perform:

```liquid
{% unless user.impersonated %}
  <a href="/sign">Sign contract</a>
{% endunless %}
```

In messaging templates it is always `false`, since there is no browsing session.

## user_agent

Use user agent objects to get information from the web browser agent.

:::warning Public sites
Does not apply to public sites, as in these cases server responses are served from a cache.
:::

| Object                          | Description                                                                  | Example      |
|---------------------------------|------------------------------------------------------------------------------|--------------|
| **user_agent.agent**            | Type of agent: `mobile` (phone or tablet), `desktop`, or `modyo-shell` (Modyo app).                 | ```mobile``` |
| **user_agent.as_json**          | A string in JSON format with all the agent configuration running.            |              |
| **user_agent.browser**          | A string with the browser name for the agent.                                |              |
| **user_agent.browser_version**  | A string with the browser version for the agent.                             |              |
| **user_agent.is_modyo_shell**   | Boolean that determines if the agent is being managed by a Modyo application |              |
| **user_agent.platform**         | Name of the agent's operating system, or `modyo-shell` inside a Modyo app. The version is in `user_agent.platform_version`. | ```macOS```  |
| **user_agent.platform_version** | Version of user's OS/platform.                                               | ```"14.7"``` |

## widget

These objects obtain relevant information about Widgets. The current subtypes are `custom_widget`, `rich_text_widget`, and `text_widget`.

| Object                       | Description                                              | Example                                                     |
|------------------------------|----------------------------------------------------------|-------------------------------------------------------------|
| **widget.cache_key**         | The cache key associated with the widget.                | ```widgets/rich_text_widgets/506-20220215151403000000```    |
| **widget.created_at**        | The date the widget was created.                         | ```Tue, 15 Feb 2022 15:14:03 UTC +00:00```                  |
| **widget.id**                | The ID associated with the respective widget.            | ```506```                                                   |
| **widget.resolve_type**      | The type of the widget with underscore.                  | ```rich_text_widget```                                      |
| **widget.title**             | The widget title.                                        | ```Welcome```                                               |
| **widget.css_class**         | The CSS class associated with the widget.                | ```rich-text-widget```                                      |
| **widget.name**              | The widget name.                                         | ```Welcome```                                               |
| **widget.type**              | The widget type.                                         | ```rich-text```                                             |
| **widget.use_default_title** | Boolean indicating if the widget uses the default title. | ```false```                                                 |
| **widget.wid**               | The widget's wid.                                        | ```63ae60e2-d152-4c70-a5b0-ffa9916162e3```                  |
| **widget.width**             | The width configured in the widget.                      | ```full```                                                  |

### custom_widget

| Object                         | Description                                      | Example                                                                |
|--------------------------------|--------------------------------------------------|------------------------------------------------------------------------|
| **custom_widget.manager_uuid** | The UUID of the custom widget.                   | ```a6090e3f-1d46-44e3-885c-14971ca8fc27```                             |
| **custom_widget.sync**         | Load synchronous (true) or asynchronous (false). | ```true```                                                             |
| **custom_widget.css**          | CSS associated with the widget.                  |                                                                        |
| **custom_widget.html**         | HTML associated with the widget.                 |                                                                        |
| **custom_widget.js**           | JavaScript associated with the widget.           |                                                                        |
| **custom_widget.version**      | Hashed version of the custom widget.             | ```a666a9243ea76806e4fcebfcd99650b27f162ff5f9e4c4719ab9e0f5c7d159fe``` |

### rich_text_widget

| Object                    | Description                     | Example                                                                                 |
|---------------------------|---------------------------------|-----------------------------------------------------------------------------------------|
| **rich_text_widget.html** | The HTML content of the widget. | ```<p><strong><span style="color: rgb(216, 55, 98);">Hello World</span></strong></p>``` |

### text_widget

| Object               | Description                               | Example           |
|----------------------|-------------------------------------------|-------------------|
| **text_widget.html** | The HTML associated with the text widget. | ```Hello world``` |

## Deprecated Attributes

The following attributes are deprecated or were removed, and you should avoid them in new development. Where possible, use the suggested replacement.

:::warning Warning
When a template calls an attribute that no longer exists, Liquid resolves it as empty and the page renders without any visible error. If a block comes out blank for no apparent reason, check first that the attribute is still listed in this reference.
:::

| Attribute                                        | Replacement                   | Notes                                           |
|--------------------------------------------------|-------------------------------|-------------------------------------------------|
| entry.created_at                                 | entry.meta.created_at         | Direct accessor deprecated; it still works.         |
| entry.updated_at                                 | entry.meta.updated_at         | Direct accessor deprecated; it still works.         |
| entry.published_at                               | entry.meta.published_at       | Direct accessor deprecated; it still works.         |
| entry.unpublished_at                             | entry.meta.unpublished_at     | Direct accessor deprecated; it still works.         |
| entry.slug                                       | entry.meta.slug               | Direct accessor deprecated; it still works.         |
| entry.uuid                                       | entry.meta.uuid               | Direct accessor deprecated; it still works.         |
| entry.private                                    | entry.meta.private            | Direct accessor deprecated; it still works.         |
| entry.locale                                     | entry.meta.locale             | Direct accessor deprecated; it still works.         |
| widget.uuid                                      | widget.wid                    | Deprecated. Returns the widget's numeric ID, same as `widget.id`; the UUID is in `widget.wid`. |
| entry.match_path_url                             | entry.meta.url                | Deprecated alias: it still works and returns the same as `entry.meta.url`. |
| entry.without_category_url                       | entry.meta.url                | Deprecated alias: it still works and returns the same as `entry.meta.url`. |
| location.latitude / location.longitude           | location.location             | Deprecated; they still work. `location.location` returns both values in `lat` and `lon`. |
| request.comments_url                             | (remove)                      | Removed in 10.2; now resolves as empty.         |
| request.interact_url                             | (remove)                      | Removed in 10.2; now resolves as empty.         |
| request.refresh_url                              | (remove)                      | Removed in 10.2; now resolves as empty.         |
| site.csrf_meta_tag                               | `{% csrf_meta %}`             | Always resolves as empty; use the tag instead.  |
