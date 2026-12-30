---
search: true
---

# Realm Settings

In the realm's Settings section, you can customize the interaction between users and the Modyo platform.

Here you can modify both the user's visual experience and the settings related to registration, access control, and personalization. It is important to exercise caution when making modifications to this section, as this may affect the proper functioning of the platform.


## General

In this section, you can configure general aspects of the realm, such as:

- **Name**: The name of the realm or stage. It's the text you have to type to confirm its deletion.
- **Identifier**: The URL of the realm's profile, login, registration, and password recovery views. See the full list in [Realm routes](/en/platform/customers/profile.html#realm-routes). If the realm has a [custom domain](/en/platform/customers/settings.html#domains), its routes on that domain don't include the identifier.
- **Disable platform credentials**: By checking this box, you deactivate Modyo credentials in the realm and only allow access via SSO.

:::danger Danger
Before enabling the option to disable Modyo credentials in the realm, make sure that you have configured an SSO identity provider for the realm. Otherwise, users won't be able to sign in.
:::

- **After login redirect to**: Allows you to choose a specific URL to direct the user to, once they have entered the realm. If you don't activate **Force redirect to**, the user will be redirected to the URL entered only if it is not possible to return to the URL from which they logged in. It must be an absolute URL, with protocol and domain, on your account's domain, on the domain of one of your web apps, or on the realm's [custom domain](#domains), and it can't point to the realm's login pages (login, login with code, or code screen), because the user would land back on the login screen. If it doesn't meet these conditions, the settings aren't saved.
- **Force redirect to**: By activating this option, the user will always be redirected to the URL specified in the login redirect field, regardless of where they started the session. The exception is a login link with the `redirect_to` parameter, described in [Redirect Login](#redirect-login): if it points to a valid page, it takes precedence over this option.
- **On session required redirect to**: Defines where a visitor without a session is sent when trying to access content that requires authentication: to the **Login page** (default option) or to the realm's **Signup page**. In both cases, after authenticating, the user returns to the URL they were trying to access.
- **Account Activation**:
  - Direct: Users who register can log in directly.
  - OTP activation: Users who register don't go through an activation email: they receive a one-time code and their account becomes active as soon as they enter it correctly. You can only select this option if the realm has **Enable soft login** active; if it isn't, the option appears disabled. See the details in [Soft login](#soft-login).
  - Activation email: Users who register must activate their account by clicking on a link sent to their email before being able to log in.
  - Moderate: Users who register must wait for a realm administrator to activate their account before they can log in.
  - Invitation only: New users cannot register from the site, same as with **Disabled**, but the new users you invite from an origination are created active and can complete the flow right away. A user who already existed and was deactivated is not reactivated when invited. See the details in [invite users](/en/platform/customers/origination.html#invite-users).
  - Disabled: New users cannot be registered in the realm. Already registered and activated users can still log in.
- **Default Avatar Image**: Image shown on the avatar of users who do not have a custom image.
- **Soft login**: Enables logging in with a one-time code (OTP) instead of a password, and defines its validity, the wait time to resend it, and the channels used to send it. See the details in [Soft login](#soft-login).
- **Signup form**: Here you can enable or disable different attributes in the registration form, such as the second surname, email confirmation, user avatar, date of birth, gender, and phone number.
- **Username label**: Defines what users identify themselves with when they sign up and log in to the realm: their email, which is the default option, or a username with the label you choose. See the details in [Username label](#username-label).
- **Delete realm**: Deletes the realm and all its stages. The realm disappears from the list when you confirm, and the deletion of its data continues in the background. To confirm the deletion, you must enter the full name of the realm. It only shows up if you have the **Admin General** permission, and you can't use it while a web app or space has the realm or any of its stages selected. In a stage, the button is called **Delete stage** and asks for the stage's full **Name**, for example **qa Customers**. See the details in [Delete a Realm](/en/platform/customers/realms.html#delete-a-realm) and [Delete a stage](/en/platform/customers/realms.html#delete-a-stage).


### Soft login

Soft login lets your users log in with a 6-digit one-time code (OTP) instead of a password. When you turn on **Enable soft login**:

- The realm's login view asks for the user's identifier and sends them the code, instead of asking for a password.
- The realm's registration form stops asking for a password and its confirmation.
- The **Disable platform credentials** checkbox is locked, because logging in with a code uses the platform credentials.
- The **OTP activation** option of **Account Activation** becomes available.

Next to the switch you can configure these fields, which can only be edited with soft login active:

- **OTP validity duration (in minutes)**: Minutes the code stays valid after it is sent, between 1 and 30. It defaults to 5. Once it expires, the user has to request a new one.
- **OTP resend wait time (in minutes)**: Minutes the user waits on the code screen before the **Resend code** link appears, between 1 and 5. It defaults to 5.
- **OTP delivery channel**: Channels used to send the code. **Email** sends it to the user's address and **Phone** sends it through the messaging integrations enabled in the realm: [Auronix](#auronix) via WhatsApp and [Custom SMS](#custom-sms) via SMS. You can check both channels at the same time and, with soft login active, you must leave at least one checked. **Phone** is only available if the realm has an enabled phone OTP integration, and if you have both Auronix and Custom SMS enabled, the code is sent through both. If the realm has no phone OTP integration, **Email** stays checked and locked as the only channel.

:::warning Attention
The user has 5 attempts to enter the code. Once they are exceeded, the code is invalidated: even if they later type the right one, they won't be able to log in and will have to request a new code.
:::

:::warning Attention
If you turn off **Enable soft login** while **Account Activation** is set to **OTP activation**, the realm goes back to **Activation email** when you save, without warning you.
:::


### Username label

The username label defines what the realm's users identify themselves with when they sign up and log in. In the **Danger zone** section of **General**, you can see the current label next to **Username label**. To change it, click **Change username label** and choose one of these options:

- **Use "Email"**: This is the default option. Users who sign up on their own, through a public form, or with an origination invitation get their email as their username, and the login and login with code views ask for the **Email**. The signup form doesn't ask for a separate username. Users you add from the admin panel get the **Username** you type when you create them, even if it isn't their email.
- **Use other**: In the text field, type the label you want to show, for example **Tax ID** or **Customer number**, up to 255 characters. The label is required: if you leave it empty, the change isn't saved. With this option, the signup form asks for the username with that label, in addition to the email, and the login and login with code views ask for the value with that label. In their profile, users see their username with that label, but they can't edit it.

To save, click **Change username label** in the window.

With **Use other**, [public forms](/en/platform/customers/forms.html#create-a-form) and [origination invitations](/en/platform/customers/origination.html#invite-users) also ask for the username with that label. When you [add a user](/en/platform/customers/users.html#add-a-user) from the admin panel, the **Username** field shows the realm's current label in parentheses.

:::warning Attention
Changing the label doesn't change the username of existing users, and it can affect how they log in:

- If you switch from **Use "Email"** to **Use other**, users whose username is their email have to keep entering it even though the login view asks for the value with the new label.
- If you switch from **Use other** to **Use "Email"**, users whose username isn't an email have to keep entering it even though the view asks for the **Email**, and they can't request the [Soft login](#soft-login) code, because login with code requires a valid email.
:::


## Redirect Login ##

In Modyo, you can customize the login page that your users access once they enter your site.

To redirect the login follow these steps:
1. Click on Channels in the side menu.
2. Select Sites.
3. Choose the site you want to work on.
4. In the side menu, click Templates.
5. In the header template, look for the line that contains the login information.
6. Redirect to the desired page using this code:
`login?redirect_to=/your-page` where “/your-page” is the URL of the page you want to redirect the login to.
7. Click **Save**.
8. Click **Publish**.

:::tip Tip
Modyo is programmed so that the login information is in the header of the site. If your site is programmed differently, use the magnifying glass icon to find the term login in your templates.
:::

:::warning Attention
The login address must be a page within your account. You cannot redirect the login to an external URL.
:::





### Appearance

In this section, you can customize the appearance of the realm.

#### Primary Color

The primary color is the one shown on the main buttons related to the session, such as login, registration, password modifications and other attributes. To modify it, enter the HEX code of the desired color and click on the **Save** button located at the top of the screen.

#### Show the account logo

Click the**Upload** button to upload a custom logo. The logo will be displayed on the respective forms of these views.

#### Custom CSS

To use a custom CSS style sheet in session views, follow these steps:
1. Copy the CSS code you want to use.
2. Opens the editor in the window.
3. Paste the CSS code into the editor.
4. Click the **Save** button to save the changes.

Click the [File Manager](/en/platform/content/asset-manager) icon to upload linked files in the CSS code.

It's important to note that the editor doesn't automatically generate the link to the file after uploading it. After uploading the file, click the paste button on the side of each file to generate its link. Then, copy this link and paste it into the CSS code.

:::tip Tip
If you have problems with keyboard codes when editing the CSS, click on the keyboard icon above the editor to display keyboard shortcuts that will make editing easier.
:::


### Mails

Modyo allows you to configure the sending address and the appearance of the emails you send to users in the realm.

To modify the address of the sender who sends your email, enter the address in the **Default email sender** field and click the **Save** button. The automated emails described in this section, such as the activation, welcome, or password recovery emails, come from that address, with the site name or, if there is no associated site, the account name as the sender name. [Mailing campaigns](/en/platform/customers/messaging.html#mailing-campaigns) also use this address when their **Reply to email** field is left blank. If you want to send from an address on your own domain, see [Use your own domain in the default email sender](#use-your-own-domain-in-the-default-email-sender).

Here you can also enable, disable and customize the sending of automated emails in response to specific actions taken by users. To enable or disable sending an email, click the Enabled/Disabled button next to each function and click the Save button.

 If you activate them, an email is sent when:


- **Activation Email**: A user has completed their registration, to confirm their details.
- **Welcome Email**: A user has registered on a specific site.
- **Added by the Admin**: An administrator creates a user manually.
- **Password Recovery**: A user requests to recover their password.
- **Awaiting Confirmation**: The user has been confirmed, but requires manual activation by an administrator.
- **Confirmation**: The user has been confirmed and activated.
- **Verification of email update**: A change has been made to the email address.

**Custom footer**: Allows you to customize the footer of all the emails mentioned above.

To enable or disable sending an email, click the Enabled/Disabled button next to each function and click the **Save** button.

#### Use your own domain in the default email sender

When you create a realm, the **Default email sender** field comes with the Modyo platform's sending address. You can replace it with an address on your own domain, for example `notifications@yourcompany.com`, so users receive the automated emails in this section and mailing campaigns from your brand.

Sending domains require prior validation at the DNS level, as described in [Mailing/SMS](/en/connect/infrastructure/email-sms.html). The Modyo team coordinates that validation, so follow these steps:

1. Create a ticket in the [Modyo Support Center](https://support.modyo.com) stating the domain you want to use as the sender and the realm where you'll configure it.
2. Complete the domain validation with the Modyo team.
3. Once the domain is validated, enter the address in the **Default email sender** field and click the **Save** button.

::: warning Warning
When you save, Modyo only checks that the value has a valid email format. It doesn't verify that the domain is validated for sending, so it accepts the address and starts using it right away as the sender of the automated emails and mailing campaigns. Validate the domain before you change the address.
:::

In trial accounts, the **Default email sender** field isn't editable.

#### Personalize emails

You can also enter customizable codes in each email, these codes allow the platform to include user information in the designated field, at the time of sending.

:::danger Danger
It is essential that each email includes the customizable codes that allow the platform to include the random data of the user requesting the sending.

To do this, insert the attributes below the editor into the code and paste them into the corresponding part of the code.
:::

Every time you make a change to the code, you must click on the **Save** button located at the top of the screen.

You can use [liquid drops](/en/platform/channels/liquid-markup/objects.html) in the email to access the following information: user, site, account, origination, submission and assignee.

:::tip Tip
The assignee liquid drop refers to the adminuser drop.
:::

### Identity Providers

To facilitate access to the platform, you can set up login and registration through standard services.

The services compatible with Modyo login are:

- Google
- SAML
- Oauth2
- OpenID Connect
- Keycloak
- Microsoft Entra ID

You must have the correct configuration of the associated service so that Modyo can connect to it. Be sure to complete all required fields.

For more information on integrations, see the [Identity Providers](/en/platform/core/integrations/identity-providers) section



## Integrations

Modyo allows you to integrate with other services and applications.

### Zendesk

To integrate with Zendesk you need:

- Integration name
- Zendesk Shared Secret
- Integration URL: e.g. mysubdomain.zendesk.com

### Salesforce

A Salesforce integration with Modyo allows you to link your Modyo users to your Salesforce contacts.

To carry out this integration you must:

1. Enable the use of the Salesforce API in Modyo. This allows you to create, update, or delete Salesforce contacts directly from Modyo.
1. Enable the Modyo API in Salesforce. This way, you can create, update, or delete Modyo users from Salesforce.

#### Enable the use of the Salesforce API in Modyo.
To enable the use of the Salesforce API in Modyo, you must first create a Connected App in Salesforce. Follow this guide for detailed information on how to create a Connected App and obtain the credentials needed to use the Salesforce API from an external application.

In Salesforce, you should get:
- **Consumer Key** Click the **Copy** button under the key in Salesforce to copy it.
- **Private Key** To find this text in Salseforce, click the **Select File** button on the document in .crt format and copy the text. The text should look like this:

```
-----BEGIN PRIVATE KEY-----

MIIEvwIBADANBgkqhkiG9w0BAQEFAASCBKkwggSlAgEAAoIBAQC9ZT/LC/DtmxCm
......
......
S/nw7vM0Lsv3Ri3BURATfMXx+Q==

-----END PRIVATE KEY-----
```
- **Email of a user with access to the Connected App** Confirm in Salesforce if a user has access to the Connected App in Setup > User > Profile.

Once you have obtained this information in Salesforce, go to **Modyo** and perform these steps:

1. Enter the realm you want to link.
1. Access the realm settings.
1. Click on **Integrations**.
1. Click **Add** and select the Salesforce integration.
1. Enter a name for the integration. It can be any text that is at least 3 characters long.
1. In the **Subject** field, use the email of a user who has access to the Connected App in Salesforce.
1. In **Issuer** enter your Consumer Key.
1. In the **Private Key** field, enter -in text format- the certificate used when creating the Connected App.

:::tip Tip
If the credentials you entered are not valid, the system will alert you and ask you to enter them again.
:::

Once you have successfully entered your credentials, you can select the fields you want to synchronize between users and contacts.

The integration with Modyo requires synchronizing three required fields with their corresponding Salesforce equivalents:

- Email
- First name
- Last name

You can also link other fields. Take into consideration that:
- Modyo fields are shown on the left and Salesforce fields on the right.
- The fields must match in type (text, date, number, etc.) in order to be linked. If there is a discrepancy in the data type between the Modyo and Salesforce fields, an alert appears in the interface to inform you of the incompatibility.
- You can't link a field more than once.
- If a field has not been linked, no synchronization will take place for that specific field.
- You can link custom or custom Modyo fields. To do this, you must first create the custom field in Modyo and the field must be enabled to be used in synchronization.

Once you've linked the fields, select the type of synchronization:
- **Always use Salesforce**: This option uses data from Salesforce to update (create, update, delete) Modyo users. In this case, no user information is sent from Modyo to Salesforce. The synchronization is unidirectional, and information flows only from Salesforce to Modyo.
- **Always use Modyo**: Selecting this option sends Modyo user data to Salesforce to update contacts in Salesforce. Modyo users are not updated with Salesforce information. The synchronization is unidirectional and information flows only from Modyo to Salesforce.
- **Two-way**: This option sends information from Modyo to Salesforce and information from Salesforce is used in Modyo, allowing contacts and users to be updated respectively. In this case, users and contacts are kept up to date with the most recent information available.
- **Don't Sync**: By selecting this option, you turn off the integration, preventing users and contacts from being synchronized between Modyo and Salesforce. This option can be useful if you need to pause syncing for any reason.

Once you have completed both steps, when you make a change to a Modyo user, the modification is reflected in Salesforce and the same is reflected from Salesforce to Modyo, depending on the selected link configuration.

To ensure proper data synchronization between Modyo and Salesforce and maintain the integrity and consistency of information between both platforms, the following specifications exist:

- It is allowed to use a single “issuer” per account, which means that between realms they cannot be repeated.
- Update contacts in Salesforce:
  * If the linking settings allow it, when updating a contact in Salesforce, Modyo searches for the corresponding user using the “secondary_user_id” field.
  * If the Modyo user does not exist, a new one is created, and if it already exists, it is updated according to the synchronized fields.
  * If the Modyo user didn't exist previously, their “secondary_user_id” is defined as the ID of the Salesforce contact.
- Update a user in Modyo:
  * When updating a Modyo user, the corresponding contact is searched in Salesforce using their “contact ID”.
  * If the Modyo user is new or doesn't have “secondary_user_id”, a new contact is created in Salesforce and the “secondary_user_id” field is updated with the ID of the newly created contact.
- Contact creation in Salesforce:
  * A contact in Salesforce only requires the “Last Name” field to be created.
  * When a contact is created only with “Last Name”, in Modyo, the “username” and the “first name” will be completed with placeholders or placeholders that indicate that they were created as a result of the link.
- Create a user in Modyo:
  * A Modyo user can be created without “Last Name”, but this field, when required in Salesforce, is sent with a placeholder that indicates that it was created from the linking process.
- The primitive types of Salesforce fields available for linking are:
  * Boolean
  * Date
  * Datetime
  * Decimal
  * Double
  * ID
  * Integer
  * Long
  * Object
  * String
- Fields not included in the list, such as references or composite fields, are disabled in the field linking view. This indicates that they are not available for linking.

#### Enable the Modyo API in Salesforce.
For changes to Salesforce contacts to reach Modyo, set up Salesforce to notify Modyo every time a contact is created, modified, deleted, or restored. Each notification is a `POST` request to the realm's Administration API, where `{realm_uid}` is the realm **Identifier**:

```
POST [account.url]/api/admin/customers/{realm_uid}/salesforce/event_callback
```

The body follows the format of the Salesforce change event header (Change Data Capture), so you can forward the `ChangeEventHeader` of each Contact event, for example from an Apex trigger. The required fields are `changeType` and `recordIds`:

```json
{
  "entityName": "Contact",
  "changeType": "UPDATE",
  "recordIds": ["0035w00001XYZAb"]
}
```

Modyo processes each ID in `recordIds` according to the value of `changeType`:

- `CREATE`, `UPDATE`, `UNDELETE`, and their `GAP_CREATE`, `GAP_UPDATE`, and `GAP_UNDELETE` variants create or update the user following the specifications above, with the linked fields that Modyo reads from the contact in Salesforce using the credentials from the first step.
- `DELETE` and `GAP_DELETE` delete the user linked to the contact from Modyo.
- Any other value is ignored.

The request is authenticated with a [Bearer token](/en/platform/core/api.html#bearer-token) of the account owner or of an administrator with the **Manage Customers** permission. Steps 2 to 5 of [Integration with Salesforce](/en/platform/core/integrations/connect-modyo-salesforce.html) show how to set up in Salesforce a Named Credential authenticated against the Modyo Administration API.

Modyo responds with:

- `200` when it receives the event. Users are updated a few moments later, so this response doesn't confirm that the synchronization has finished.
- `401` if the token isn't valid or its administrator doesn't have permission.
- `403` if the synchronization type is neither **Always use Salesforce** nor **Two-way**.
- `404` if the realm doesn't exist or doesn't have a Salesforce integration.
- `409` if the field mapping doesn't link Email, First name, and Last name to their Salesforce equivalents.

:::warning Important
If you chose **Always use Salesforce** or **Two-way** and don't complete this second step, the changes you make in Salesforce aren't reflected in Modyo.
:::

### OAuth client

Use an authentication client to send your integration access tokens to your resources. You need the following values:

- Name
- Redirect URI: The URI to which the authentication server will redirect the user after successful authentication.
- Logout URI: URI to which the authentication server will redirect the user after closing the session.
- Description
- Confidential: There are two types of OAuth clients, confidential or public. Select the confidential option if your application can securely authenticate with the authentication server. Public clients are usually applications that run on mobile devices or browsers.
- Scopes: Scopes this client can request when authorizing, comma-separated. Use `public`, the default scope of the realm's authorization server and the one requested by the authorization URL shown in the panel; a scope the server doesn't recognize makes the authorization fail. If you fill in the field, the client can only request the scopes on the list.

Clicking the client name shows its **UID** and its **Secret**, plus two blocks ready to copy: **Client Web**, with the ready-made authorization URL, and **Client Mobile**, with the authorization, token, revocation and logout endpoints of the realm. With those values your application completes the realm `authorization_code` flow and gets the access token it uses to call the public Customers API on behalf of the user. The step by step is in [Authentication](/en/platform/customers/api.html#authentication).

### Amazon Rekognition

The Amazon Rekognition integration, of the **Identity Verification** category, enables biometric verification in the realm's originations: identity document capture, face comparison, and liveness detection.

To configure it, you need:

- **AWS Region**: The region where the AWS services operate.
- **AWS Access Key ID** and **AWS Secret Access Key**: IAM credentials with Rekognition permissions.
- **Cognito Identity Pool ID**: Required for liveness detection in the browser.
- **S3 Bucket Name**: Bucket where session results and images are stored.
- **SNS Topic ARN**: Optional.
- **Confidence Threshold (%)**: Minimum score to approve the verification. Defaults to 90.
- **Enable Audit Images**: Stores audit images of each liveness detection session.
- **Enable Photosensitivity Check**: Enables the color challenge during liveness detection and includes a photosensitivity warning for the user.

Once enabled, the provider becomes available in the [Identity Verification](/en/platform/customers/origination.html#identity-verification) tasks of the realm's originations. If the site defines its own content security policy (CSP), it must include the sources listed in [Identity verification CSP requirements](/en/platform/customers/origination.html#identity-verification-csp-requirements).

### Incode

The Incode integration, of the **Identity Verification** category, lets you verify the user's identity in the realm's originations with document validation and OCR, liveness, face match, and government database validation. It can be enabled at the same time as the realm's other identity verification integrations.

To configure it, you need:

- **API URL**: Base URL of the Incode environment API, for example `https://demo-api.incodesmile.com`. It must use HTTPS and belong to an Incode domain (`incodesmile.com`).
- **API key**: The Incode API key.
- **Administrator user email** and **Administrator user password**: The credentials of a user with the Admin role in the Incode Dashboard. Incode only allows reading verification results with the token of a user with that role.

When you change a credential or enable the integration, Modyo validates the credentials against Incode and does not save the changes if Incode rejects them or does not respond. The password is stored encrypted and is never shown again: when editing the integration, leave the field blank to keep it.

::: warning Use a dedicated administrator user
If the administrator user is deleted or its password changes in Incode, Modyo stops getting verification results. Use a user dedicated to this integration and update the password in Modyo when it changes.
:::

#### Incode webhook

After you save the integration, the **Incode webhook** section shows the **Webhook URL**, the **Header name**, and the **Header value**, in read-only fields with a button to copy them. In the Incode Dashboard, configure the onboarding status webhook with that URL and add a custom header with that name and value.

- The webhook belongs to the account: it is the same for all its realms and is configured once in each Incode organization you use.
- It is required: a manual review decision made in Incode more than 24 hours after the verification started only reaches Modyo through this webhook.

Once enabled, Incode becomes available as a provider in the Identity Verification tasks of the realm's originations. The task configuration is described in [Verification with Incode](/en/platform/customers/origination.html#verification-with-incode).

### Auronix

The Auronix integration, of the messaging category, allows sending WhatsApp messages using Meta-approved templates. It is used to send the soft login OTP code via WhatsApp.

To enable it, the realm's registration form must have the phone field **enabled and required**. While the integration is enabled, those registration form options remain locked.

In the **Credentials** section, fill in the following fields:

- **API Key**: Auronix API Key for authentication.
- **WhatsApp Channel**: WhatsApp outgoing line number. It must be a valid Mexican phone number.
- **Base URL**: Required. When you create the integration, it may come prefilled with the platform's Auronix URL; only change it for sandbox or custom environments. It must be an HTTPS URL on the `auronix.com` domain or one of its subdomains, and meet the same rules as the endpoint URL of [Custom SMS](#custom-sms). When editing the integration, if you leave the field blank, the saved URL is kept.

In the **OTP Configuration** section, fill in the following fields:

- **OTP Template ID**: Template ID for OTP messages in Auronix.
- **OTP Locale**: Locale code for the template. For example: `es_MX`, `en_US`, `pt_BR`.
- **OTP Template Variables**: Comma-separated variables. The available ones are `otp_code`, `realm_name`, `user_name`, and `user_first_name`.

Once the integration is enabled, select **Phone** in the **OTP delivery channel** of the General settings so that soft login codes are sent via WhatsApp. If WhatsApp delivery fails, the user can request the code by email with the **Send code by email instead** option.

:::warning Attention
You cannot disable or remove the last enabled phone OTP integration while the realm's OTP delivery channel is set to Phone.
:::

### Custom SMS

The Custom SMS integration, of the messaging category, allows sending the soft login OTP code via SMS through your own service, using a generic HTTP endpoint.

To enable it, the realm's registration form must have the phone field **enabled and required**. While a phone OTP integration is enabled, those registration form options remain locked.

In the **Credentials** section, fill in the following fields:

- **Endpoint URL**: The OTP code is sent as a POST request to this URL, with a JSON body containing `phone` and `code`. It must be an HTTPS URL on port 443 or 8443, with a fully qualified domain name or a public IP as host, and without a username or password embedded in the URL. These rules are checked every time you save a new or modified URL. Also, if at sending time the domain points to an internal network address, the request is blocked and the code isn't delivered through this channel.
- **Auth Token**: Sent in the `X-API-Key` header of each request, along with `Content-Type: application/json`. Modyo doesn't send the `Authorization` header, so your endpoint must validate the token in `X-API-Key`.

Once the integration is enabled, select **Phone** in the **OTP delivery channel** of the General settings. Custom SMS can coexist with other phone OTP integrations, such as Auronix: both send the code on each login independently, and the failure of one does not interrupt the other.

:::warning Attention
You cannot disable or remove the last enabled phone OTP integration while the realm's OTP delivery channel is set to Phone.
:::

### Webhooks

In this section you create the realm's webhooks: automatic _POST_ calls to a URL of yours every time an event of the realm's end users occurs, such as a sign-in, a signup, a form submission, or the progress of an origination submission. To manage them you need the **Admin Webhooks** permission.

To create a realm webhook, follow these steps:

1. Click **+ New Webhook**.
2. Type the name and the URL you want to call.
3. In **Trigger (Log types)**, select one or more triggers.
4. Add the necessary headers for the call.
5. Click **Save**.

The form has no **Context type** or **Context** selectors: the webhook is always scoped to this realm.

The 24 triggers in **Trigger (Log types)** cover these groups of events:

- **Session**: **Login**, **Login with code**, **Logout**, **Login attempt failed**, and **Login with code attempt failed**.
- **User account**: **User created**, **User signup**, **User updated**, **User enabled**, **User password reset**, and **User deleted**.
- **Forms**: **Form response created** and **Form response updated**.
- **Origination**: the seven origination submission triggers, such as **Origination submission created** or **Origination submission completed**, and the four origination task response ones, which notify you when a task is started, completed, reopened, or assigned.

For example, to notify your CRM every time someone signs up in the realm with the signup form, create a webhook with **User signup** pointing to the CRM's endpoint.

From the account's **Settings** > **Webhooks** you can also create **Realm** context type webhooks. Those offer only five user management triggers, among them **User disabled**, which is not in this section. If you need both groups of events, create one webhook in each place.

See in [Webhooks](/en/platform/core/webhooks.html#create-a-realm-webhook) which action fires each event, the example payloads, and the two shapes a notification can reach you in. The same page explains how to [enable or disable a webhook](/en/platform/core/webhooks.html#enable-or-disable-a-webhook), [test it](/en/platform/core/webhooks.html#test-a-webhook), and check its [delivery log](/en/platform/core/webhooks.html#delivery-log).

### Stages

In this section you create the realm's stages: copies of its configuration where you can try out changes without affecting its users, and that you later sync with another stage of the same realm. The list shows each stage with its **Original stage** and its creation date, and marks with **Cloning** or **Failed** the ones that are still being created or whose cloning failed.

To see this section you need the **Admin Stages** permission. See how to create, sync, and delete stages in [Stages](/en/platform/customers/realms.html#stages).

### Team Members

Modyo allows you to select the team members that work in each realm, and thus control access to the different aspects of the realms.

To add, modify, or remove members you need the **Admin Team Members** permission. If the realm has [stages](/en/platform/customers/realms.html#stages), each stage has its own team: creating a stage copies the members of the source stage and, from then on, the changes in one stage don't affect the others.

To add a member to a realm, follow these steps:
1. Click the **Add Member** button at the top right.
2. In the modal, select a user and assign a role.
3. Click on **Add**.

To modify the role of a team member:

1. Click on the user's name in the modal.
2. Assign the desired role to the user.
3. Click **Update**.

You can assign any realm role, including [custom roles](/en/platform/core/roles.html#custom-roles) with the **Customers** scope. The default roles are:

- **Realm User**: Can view the realm's users, but cannot create, edit, or delete them. Manages campaigns, campaign templates, forms, and segments, and can view payment orders.
- **Realm Admin**: Has access to all the settings and sections of the realms, can add and remove users and team members. Can also delete the realm, and create and sync its [stages](/en/platform/customers/realms.html#stages).
- **Realm Viewer**: A read-only role: can view the realm's information, but cannot create or modify anything. See its permissions in [Roles by realm](/en/platform/core/roles.html#roles-by-realm).

To remove an administrator from the realm, check the box to the left of their name and click the **Delete** button at the bottom.

#### Restrict scope with segments

When adding or editing a realm team member, you can assign one or more [segments](/en/platform/customers/segments.html) to their role using the **Segments** field. The role defines which actions the member can perform, while the segments limit which realm users they can apply them to:

- **Without segments**: The role grants access to all users in the realm.
- **With segments**: The member only sees and operates on the users that belong to those segments.

This applies both to roles assigned directly to a member and to those assigned through their [groups](/en/platform/core/roles.html#groups). In the team members list, the **Segments** column shows the segments assigned to each member or group.

The effective scope of a member considers all the roles they have in the realm:

- Account-level roles with full access to realms (such as **Owner** or **Full Admin**) are not restricted by segments.
- If any of their roles in the realm has no segments assigned, the member has access to all users in the realm.
- If all of their roles in the realm have segments assigned, their scope is the union of the segments of all of them.

The scope is enforced in every realm section that displays or operates on users: the user list and their profiles, bulk actions and exports, form responses, origination submissions, payment orders, business events, notes, direct messaging, and campaigns.

A member restricted by segments also has the following considerations:

- **Users**: They cannot access the profile of a user outside their scope.
- **Segments**: They cannot create new segments, since these start from the realm's entire universe of users. They can edit and delete the segments within their scope.
- **Campaigns**: They can only target campaigns to segments within their scope. Campaigns targeting segments outside their scope are displayed in **Read only** mode: they can see their metadata (name, status, author, dates, and segments), but not their metrics or recipients, and they cannot edit, send, duplicate, or delete them.
- **Origination submissions**: Submissions assigned to them remain visible and operable even if the user belongs to segments outside their scope.
- **Team members**: They can only assign segments within their scope and cannot leave realm roles without segments. Members whose segments are outside their scope are displayed with the **Out of your scope** label and cannot be edited.

:::tip Scope updates
User membership in segments is updated in a background process, so segment changes may take a few minutes to be reflected in the members' scope. You can learn more in the [Segments](/en/platform/customers/segments.html#filters) section.
:::

### Custom fields

In this section, you can create custom fields to distinguish the user's profile. For best use, it is important that these fields are correctly identified.

The types of custom fields you can add are:

- Checkbox
- Date
- Drop-down list
- Paragraph
- Number
- Choice
- Simple Text Line

You can rearrange the custom fields by dragging them. Remember that the order in which you arrange them will be the same order in which they appear in the editing views and in the user profiles.

:::tip Tip
You can create a maximum of 20 custom fields in each realm.
:::

Custom fields have standard properties that you should consider:

- **Must be a unique answer**: The value must be unique for each user, avoiding duplicates.
- **This is a required field**: Must be completed when modifying or creating a user. If the field is visible and editable to users, it will be shown in the registration form and will be mandatory when creating new users.
- **Visible to users of the sites**: It will be visible in the user's profile.
    - **Editable by site users**: Users will be able to view and modify the value.
- **Searchable by administrators**: The value will be indexed and administrators will be able to search for users in the Modyo administrator user index, by the value of this field.
- **Suggestion Text**: Provides an example or guide for the field.
- **Default Value**.

Customizable fields can be enabled or disabled. If they are enabled, an administrator can use them and, depending on their configuration, they can also be available to users.

When a customizable field is disabled, it doesn't appear on any form, however, its values are still saved.

You can't disable a field that is used in a [segments](/en/platform/customers/segments.html) filter: if you try, you'll see the message **You can't deactivate a User Custom Field with associated Segment filters**. First remove that filter from the segments that use it. You also can't delete a field while a segment filter uses it.


:::danger Danger
When a customizable field is disabled, it can be deleted.

Deleting a customizable field permanently deletes all user values associated with that field.
:::

:::tip Tip
In addition to saving user-specific values, you can use customizable field values to create [segments](/en/platform/customers/segments) filters, allowing you to separate users based on their custom values.
:::

### Data Sets

A data set is a reusable list of alternatives that lives inside the realm. Instead of repeating the same options in every form, you define them once and use them in **forms**, in **originations**, and in **user custom fields** of the dropdown type.

You will find them in the realm side menu, under **Realm settings** → **Data Set**. To manage them you need the **Admin Data Sets** grouped permission.

#### Data set types

When you create a data set you choose its type, and that choice cannot be changed later:

- **Simple**: A flat list of alternatives. It feeds **Dropdown** fields and user custom fields of the dropdown type.
- **Nested**: A tree of alternatives, where each option can have child options. It feeds **Nested Questions** fields. It supports up to 5 levels of depth by default; if you go beyond that, saving fails and points to the alternative that exceeds the limit.

Alternative labels cannot be repeated, regardless of case. In a simple data set the restriction covers the whole list; in a nested one it applies **between sibling alternatives**, so two different branches can each have an option with the same name.

#### Using a data set in a field

In the field editor, check **Use data set** and pick the data set from the selector. The checkbox is only available while the field is new: once saved, a regular field cannot be turned into a data set field, nor the other way around.

The data set editor shows a **Data set usage** panel with the forms, originations, and custom fields that use it. A data set in use cannot be deleted.

#### Bulk load of alternatives

To load many alternatives at once, check **Use bulk alternatives** and paste the list. The checkbox is only available while the data set has no alternatives: it is meant to populate it, not to add to what is already there.

- In a **simple** data set, one alternative per line.
- In a **nested** data set, one full branch per line, with levels separated by a semicolon or a tab. The latter lets you paste straight from a spreadsheet.

Blank lines are discarded and repeated ones are ignored. In nested data sets, branches that share their first levels are merged: `Chile;Región Metropolitana;Providencia` and `Chile;Región Metropolitana;Las Condes` produce a single `Chile` with a single `Región Metropolitana`.

#### External identifiers

An alternative is identified by its label, which is a text meant for the end user: it can carry accents and spaces, and it changes over time. If an external system needs to recognize the chosen option, tying itself to that text is fragile. That is what external identifiers are for: a stable code per alternative, which you define and integrators receive along with the answer.

To turn them on, check **Use external ids** in the data set editor. An **EXTERNAL ID** column appears with one field per alternative; in nested data sets, at every level of the tree.

##### External identifier rules

- **It is mandatory on every alternative.** With the checkbox on, you cannot save if any one is empty. That includes turning it on for a data set that already had alternatives: you have to fill them all in before you can save.
- **It only accepts letters, numbers, hyphens, and underscores.** No spaces, dots, or accents. The editor normalizes what you type as you type it, so you cannot enter invalid characters by hand.
- **It is always stored in lowercase**, with no leading or trailing spaces.
- **It is unique across the whole data set.** Unlike labels, uniqueness is not limited to sibling alternatives: a code used in one branch cannot be repeated in another one or at another level. The comparison ignores case.

Turning the checkbox **off** deletes the external identifiers of every alternative in the data set. The platform asks for confirmation before applying it, with the message **Disabling external ids will delete the external id of every alternative in this data set. Do you want to continue?**

##### Bulk load with external identifiers

With the checkbox on, the bulk load format changes: each alternative is written as `label:identifier`.

- In a **simple** data set, one alternative per line:

```text
Checking Account:001
Sight Account:002
Savings Account:003
```

- In a **nested** data set, one branch per line, with each level in the same format:

```text
Chile:cl; Región Metropolitana:rm; Providencia:prov
Chile:cl; Región Metropolitana:rm; Las Condes:lcd
Perú:pe; Lima:lim; Miraflores:mir
```

If a single line is malformed, **no alternative is imported**: the whole load is rejected and the message points to the line and the text that caused the problem. A line with no `:`, one with no identifier, one with no label, and one whose identifier does not match the format are all rejected. The same label arriving with two different identifiers is rejected too.

:::warning Attention
In nested data sets the help example mentions only the semicolon as the level separator, but a tab works as well, just like in the bulk load without identifiers.
:::

##### How they are consumed

Once configured, external identifiers are available where integrators need them:

- When you query the data set through the **Admin API**, each alternative includes its `external_id`, and the data set reports whether the option is on through `use_external_ids`.
- When you query a user's answer through the **Admin API**, the `external_id` of the chosen alternative is included.
- In **Liquid templates**, the answer exposes `answer.external_id`.

In a nested data set, the identifier delivered is the one of the selected **leaf**, not the one of the whole branch: the answer points to a single alternative, the one at the last level.

:::tip Data sets without external identifiers
Reading `external_id` from a data set that does not have the option enabled never raises an error. In Liquid it returns an empty string, and the same happens when reading it from an answer that is not a data set answer. You can add the read to your templates before you finish configuring the data sets without breaking anything.
:::

Turning external identifiers on does not change how an answer is chosen or stored, and it does not affect the conditional logic of originations. The data sets you already had keep working the same way as long as you do not check the box.

### Security

#### Password Policy

The options available to set a password policy on the Modyo platform are:

- Minimum password length value: Sets the minimum number of characters a password must have, between 12 and 128 characters.
- Require at least one lowercase letter (a - z)
- Require at least one capital letter (A - Z)
- **Require at least one of these special characters**: Requires the password to contain at least one of the symbols that the checkbox itself lists in parentheses. The default set is `! @ # $ % ^ & * ( ) _ + º - = [ ] { } | " . ' ¿ / ¡ : ;`, and the list you see on screen is always the one your installation validates.

:::warning Attention
When you enable **Require at least one of these special characters**, the password of the realm's users is also limited to that alphabet: only letters from `a` to `z`, uppercase or lowercase, digits, and the symbols on the list are accepted. Any other character causes the password to be rejected, even if it meets all the other conditions. This includes spaces, accented vowels, `ñ`, and symbols such as `~`, `<`, or `>`.
:::

#### reCAPTCHA

You can enable reCAPTCHA in the realm or not, once enabled, enter:

- **Site Key**
- **Secret**
- **Threshold**

In addition to registration, form submission, sign in, and password recovery, the realm's captcha protects the submission and confirmation of [origination](/en/platform/customers/origination.html) tasks on the site. If the verification fails, the task response isn't saved, the task shows the error, and the user can try again.

#### Cross Origin Resource Sharing (CORS)

In **Cross Origin Resource Sharing** you define which origins can call the realm's [Customers API](/en/platform/customers/api.html) from the browser, that is, the endpoints under `/api/customers/realms/{realm_uid}/`, both on your account's domain and on the realm's [custom domain](/en/platform/customers/settings.html#domains). Since version 10.1.7, the Customers API uses this configuration instead of the [account's CORS](/en/platform/core/security.html#http-access-control-cross-origin-resource-sharing-cors), so changes you make in the account don't affect it.

The section has three controls:

- **Enable CORS**: turns on CORS for the realm's Customers API. While it's unchecked, the API doesn't add CORS headers to its responses and the browser blocks calls from other origins.
- **Allow all origins**: allows calls from any origin. When you check or uncheck it, Modyo asks for confirmation. We don't recommend using it in production; instead, list the origins in **Alternative origins**.
- **Alternative origins**: the origins from which the API will be called, in addition to the ones included automatically.

When you're done, click **Save**.

When entering the origins, keep the following in mind:
- Enter each origin in full, with its scheme, its domain, and, if it isn't the standard one, its port (for example, `https://app.mydomain.com`). Separate the origins with commas.
- The match against the calling origin is exact, so write the domain in lowercase and use the same scheme and port as the front end that makes the calls.
- Wildcards aren't allowed: if any origin includes `*`, the settings aren't saved.
- When you save, the path and query parameters of each URL are removed.

With CORS enabled, the realm also allows, without you having to add it, the origin each web app associated with the realm is published on: its custom domain, if it has one enabled, or your account's domain, if not. The web apps' alternative domains aren't included. Add any other origin, such as a front end outside Modyo, in **Alternative origins**.

The changes you save in this section apply immediately. However, if you associate a web app with the realm, remove it from the realm, or change its domain, the change can take up to 15 minutes to be reflected in the allowed origins.

When you enable CORS:
- When a call is made to the API from an allowed origin, the `Access-Control-Allow-Origin` header with that origin and `Access-Control-Allow-Credentials: true` are added to the response.
- The response to the browser's preliminary request (preflight, with the `OPTIONS` method) allows the `GET`, `OPTIONS`, `PUT`, `POST`, and `DELETE` methods, and the `Content-Type` and `Authorization` headers. If the call includes a header that isn't in that list or among the ones the browser always allows, such as `Accept` or `Accept-Language`, for example a custom header, the browser blocks it.
- If the origin isn't allowed, the response doesn't include CORS headers and the browser blocks the call.

To authenticate calls from another origin, use the access token in the `Authorization` header, as explained in [Authentication](/en/platform/customers/api.html#authentication).

:::tip Tip
The CORS configuration is copied when you [create a stage](/en/platform/customers/realms.html#what-is-copied-to-a-stage) of the realm, and you can carry it from one stage to another when you [sync](/en/platform/customers/realms.html#sync-a-stage) the **Configuration**. Each stage uses its own configuration and automatically allows the web apps associated with that stage.
:::

#### Request limits and lockouts

The realm screens that send an email or ask for the current password are protected against abuse, both the ones used without a session and the ones in the user's profile. These limits are fixed and are not configured from the panel.

**Password recovery**

The recovery screen always answers with the same message, whether the user exists or not and whether the email is sent or discarded:

_If a valid username has been entered, you will receive a temporary password to your email._

Underneath, two limits apply:

- Two requests in a row for the same user, less than 10 seconds apart, cause the second one to be discarded and no email to be sent.
- When more than three requests pile up for the same user, the following ones are discarded for 24 hours, counted from the last accepted request.

In both cases the user sees the success message and the email never arrives. This is the most frequent cause of the "I asked for the recovery and nothing arrived" report.

**Password change from the profile**

Once a user changes their password, they cannot change it again from their profile for the next 24 hours. If they try, they are sent back to the profile with the message _The number of password change request has exceeded the maximum permitted_. The clock also starts when the password was set from a recovery link.

**Email change from the profile**

To change their email address, the user has to type their current password. If they get it wrong, they see the message _The password you provided is incorrect_ and can try again. When they exceed the attempt limit, however, they see _You exceeded the amount of possible tries_ and the platform closes their session right away and takes them to the logout screen.

When the password is correct, the new address stays pending and the user receives a verification email, with the notice _If you provided a valid email address you will receive a verification email._ The address is not replaced until the user opens that link.

:::tip Tip
Password recovery attempts and email change attempts share the same counter, so requests from one flow count towards the lockout of the other. And these lockouts clear only by waiting: there is no action in the user's record or in the panel to release them ahead of time.
:::

### Security headers

From **Security headers** you control the security policy of the realm's own pages, independent from the web app. See how to enable it and which headers you can configure in [Security headers](/en/platform/customers/realms.html#security-headers).

### Payment settings

If your account's plan includes Payments, the **Payment settings** section shows up in the realm settings for those with the **Admin Payment Settings** permission. It has the following options:

- **Currency format**: Defines the thousands separator, the decimal separator, and the number of decimals (0, 1, or 2) used to display amounts. You can choose between six formats, such as `$123.457`, which is the default, or `$123,456.79`.
- **Currency unit**: Free text with the symbol placed before amounts. This unit is reflected in orders and reports. If you leave it empty, Modyo uses `$`.
- **Enable email notification**: When this option is selected, the user receives an email when their paid order is completed. You can also resend it from the detail of a completed order with **Resend Email**.
- **Email subject**: Header of the email sent to users. It's plain text: it doesn't support Liquid.
- **Email body**: Content of the message sent to users. It supports Liquid with the order data described below.

#### Email body variables

The email body variables are at the root level, without a prefix, for example `customer_name` or `total`:

| Variable | Content |
| --- | --- |
| `id`, `uuid`, and `short_uuid` | Order identifiers. |
| `created_at` and `updated_at` | Order creation and last update dates. |
| `current_state` | Order state. |
| `customer_name` and `customer_email` | Name and email of the order's user. |
| `order_description` | Order description. |
| `order_items` | Collection with the order items. Each item has `id`, `name`, `quantity`, `price`, `created_at`, and `updated_at`. |
| `total` and `tax_total` | Order total and tax total. |
| `payment_info` | Data of the accepted payment provided by the payment method. |
| `confirmation_code` and `document_id` | Confirmation code and document ID of the receipt, when the payment method provides them. |
| `reference_id` and `reference_order` | Reference values set when creating the order. |
| `url` | Redirect URL set when creating the order. |

For example:

```liquid
<p>Hi {{ customer_name }}, we received the payment for your order {{ short_uuid }}.</p>
<ul>
  {% for item in order_items %}
    <li>{{ item.name }} x {{ item.quantity }}: {{ item.price }}</li>
  {% endfor %}
</ul>
<p>Total: {{ total }}</p>
```

### Domains

From **Domains** you serve the realm's login, signup, password recovery, and profile pages on your own domain, for example `login.mybank.com`, instead of your account's domain. On that domain the realm routes go under `/realms` and without the realm identifier: `https://login.mybank.com/realms/login` instead of `https://my_account.modyo.com/realms/my_realm/login`.

To view this section you need the **View Domains** grouped permission, and to modify it, **Admin Domains**.

#### Configure the domain

Check **Enable custom domains** and fill in the fields:

- **Primary domain**: Domain the realm is served on. Write only the domain, without path or port: the screen already adds `https://`.
- **Alternative domain 1 (optional)** and **Alternative domain 2 (optional)**: Additional domains that always redirect to the primary domain, keeping the path and parameters: with a 301 on GET and HEAD requests, and with a 308 on the rest, such as the POST of a SAML callback, to keep the method and body. The only exception is the [Customers API](/en/platform/customers/api.html), which answers 404 on these domains, without redirecting. Unlike [web apps](/en/platform/channels/sites.html#domains), you can't choose the redirection type.

Below the checkbox, the screen shows the target the domain's CNAME record in your DNS must point to. When you're done, click **Save**.

:::warning Attention
Activating or changing the domain signs out every user with an open session on the previous domain. That's why the platform asks for confirmation when you save. Changing only the alternative domains doesn't sign anyone out.
:::

:::tip Tip
Modyo enables the domain on its infrastructure. Coordinate that step with the [Modyo Support Center](https://support.modyo.com) before activating the domain: if you activate it earlier, the links in the realm's emails will point to a domain that doesn't respond yet.
:::

Keep these rules in mind:

- No other realm on the platform can use the same domain, and the three domains of a realm must be different from each other.
- It can't be the platform domain or the domain of an account.
- It can be the same domain as a web app of your account: the `/realms` and `/api/customers/realms` routes are answered by the realm and the rest by the web app. It can't be the domain of a web app of another account. That's why `realms` is a [reserved path](/en/platform/channels/pages.html) for pages.
- It isn't available in trial accounts, and in non-production environments it's saved but not applied: the screen shows a notice about it.

#### What changes when you activate the domain

- The realm routes on your account's domain redirect to the custom domain, without the identifier and keeping the parameters, such as `site` or `return_to`. They use the same codes as the alternative domains: 301 on GET and HEAD, and 308 on the rest of the requests.
- On the custom domain, a `/realms` or `/api/customers/realms` route that doesn't match any realm view or endpoint answers 404, even if the domain also serves a web app.
- The realm's emails (activation, password recovery, confirmation, invitations, campaigns, and unsubscription), the URLs of the realm and user [Liquid objects](/en/platform/channels/liquid-markup/objects.html), **Go to realm**, impersonation, and the endpoints shown by **OAuth Client** use the realm's domain. Unsubscription links sent before the change keep working.
- Sign in from your web apps, and the sign out, profile, and signup opened from them, happen on the realm's domain.
- The [Customers API](/en/platform/customers/api.html) also answers on the custom domain, with the realm identifier in the path, for example `https://login.mybank.com/api/customers/realms/my_realm/me`. On your account's domain it keeps answering the same way, without redirecting, and the OAuth token, revocation, and introspection endpoints keep working there.

:::tip Notifications in your web apps
The base template of web apps marks notifications as read by calling the Customers API on the realm's domain. If the web app is on another domain, such as your account's, turn on **Enable CORS** in the [Cross Origin Resource Sharing](/en/platform/customers/settings.html#cross-origin-resource-sharing-cors) section of **Security**: the web apps associated with the realm are allowed without adding them as origins.

Existing web apps keep the call to your account's domain, which still works. They pick up the change when you restore their [templates](/en/platform/channels/templates.html) with **Restore All**.
:::

#### Identity provider URLs

In **Public profile URL** you see the realm's base address, and in **Identity provider URLs**, the callback URL of each [identity provider](/en/platform/core/integrations/identity-providers.html) enabled in the realm. After saving, update them on each provider; otherwise, signing in with that provider will fail.

| Provider | URL with custom domain |
| --- | --- |
| SAML | `https://<your-domain>/realms/auth/saml/callback` |
| OpenID Connect, Keycloak, and Microsoft Entra ID | `https://<your-domain>/realms/auth/openidc/callback` |
| Google | `https://<your-domain>/realms/auth/google_oauth2/callback` |
| OAuth2 | `https://<your-domain>/realms/auth/oauth2/authorize` |

In OpenID Connect, the URL the user returns to after signing out becomes `https://<your-domain>/realms/logout`.
