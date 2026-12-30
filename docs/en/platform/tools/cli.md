---
search: true
---

# Modyo CLI

The Modyo Command Line Interface (CLI) is a tool based on two fundamental principles: acceleration and integration, implemented through the `get` and `push` commands, respectively.

## Benefits of the Modyo CLI

- **Local work**: Allows you to create widgets of any size or complexity from your local environment.
- **Local repository storage**: Facilitates widget management and collaboration with other developers through version control systems.
- **Widget reusability**: Allows you to create a widget once and reuse it across multiple sites and occasions.

## Installation

To use the Modyo Command Line, you must first install it globally on your local machine. This will enable the `modyo-cli` command, which allows you to initialize a project with predefined front-end architectural decisions using Modyo's base template or with an experience from the [Dynamic Framework](https://dynamicframework.dev) catalog.

You have two options to use the Modyo CLI:

- Global installation via NPM or Yarn
```bash
$ npm i -g @modyo/cli #via npm
$ yarn global add @modyo/cli #via yarn
```

- Run it without installation using npx

```bash
$ npx @modyo/cli #via npx
$ npx @modyo/cli@latest #via npx - pointing to a particular version
```


To check the installation and confirm the CLI version, run this command:

```bash
$ modyo-cli version
@modyo/cli/3.3.0 darwin-arm64v8 node-v21.2.0
```

:::tip Tip
In some cases, it's necessary to reload the terminal profile or start a new session for the `modyo-cli` command to be available.
:::

Modyo offers the ability to configure autocompletion for CLI commands. To get instructions on how to set it up, run one of the following commands:

```bash
$ modyo-cli autocomplete zsh
# or
$ modyo-cli autocomplete bash
```

## Environment Configuration

The next step is to configure your project to facilitate widget loading on the Modyo platform and their inclusion in pages. Although you can specify everything as parameters in the `push` call, it's recommended to define a set of variables in a `.modyo` file at the project root. This file will allow you to specify attributes such as the account URL, the site where it will be hosted, and the access token, among others.

### Previous actions

- **Get a Modyo access token**: To get the token, you need to have a user or [create one](/en/platform/core/roles.html#create-user) with at least the [role](/en/platform/core/roles.html#roles) of `site developer-cli` on the sites or stages where you'll deploy your widget. Once the user is created, you can [configure an access token](/en/platform/core/api.html#authentication) for them. This token will be used to configure and activate deployments on the platform.

- **Identify the application where you'll publish**:
To get your application's ID, go to your application summary. It's recommended to use this value whenever possible. If you need to use the site host, you'll find it in the general section of your application configuration.

### .modyo file configuration

After obtaining your application information and generating the required tokens, create the `.modyo` file at the project root, the directory you run `modyo-cli` from, with the corresponding data.

The base template includes the example file `.modyo.example`, with the required variables and the optional ones commented out. Copy it and fill in the values:

```bash
$ cp .modyo.example .modyo
```

The file uses the `VARIABLE=value` format, with one variable per line, and lines that start with `#` are comments. For example:

```bash
# Base URL of your Modyo organization
MODYO_ACCOUNT_URL=https://advocate.modyo.cloud/
# Either the host or the ID where you will deploy your micro frontend (not both)
# MODYO_SITE_HOST=my-site
MODYO_SITE_ID=77
# Token for authorizing the deployment, obtained from Modyo
MODYO_TOKEN=gT0ogW43lSy4nV9cYtc_hH0i_sUNq01q-12ptFzoW8
# Major version of the Modyo platform where the deployment will take place (8, 9 or 10)
MODYO_VERSION=10
# Directory containing the micro frontend bundle
MODYO_BUILD_DIRECTORY=build
# Name to identify your Micro Frontend in Modyo
MODYO_WIDGET_NAME=my-project
# Directive necessary for safely removing some libraries from the liquid parser
MODYO_DISABLE_LIQUID_REGEX=raw
# Enable ZIP deployment for code splitting (optional)
MODYO_ZIP=true
# Main JavaScript entry file for code splitting (optional, default: main.js)
MODYO_ZIP_ENTRY_JS=main.js
# Main CSS entry file for code splitting (optional, default: main.css)
MODYO_ZIP_ENTRY_CSS=main.css
```

All variables in the file must start with `MODYO_`. If the file has any other variable, the CLI stops with an error that lists the unsupported variables.

:::warning Attention
The `.modyo` file contains your access token. Add it to `.gitignore` to keep it out of your repository; the base template already ignores it.
:::

### Variable descriptions

- `MODYO_ACCOUNT_URL` URL of the domain where the deployment will be made in Modyo.
- `MODYO_SITE_HOST` Host of the site where you want to deploy the widget. Not necessary if you specify the site ID.
- `MODYO_SITE_ID` ID of the site where the deployment will be made.
- `MODYO_TOKEN` User access token for deployments.
- `MODYO_VERSION` Modyo platform version. For older versions it's 8 and the current one is 10.
- `MODYO_BUILD_DIRECTORY` Name of the folder containing the build result, such as "dist" or "build" depending on the framework used.
- `MODYO_WIDGET_NAME` Name the widget will have after being deployed to the platform.
- `MODYO_DISABLE_LIQUID_REGEX` Defines a regular expression to select files that need to disable Liquid usage, for example, template files where the definition or use of variables is likely to collide with Liquid usage.
- `MODYO_ZIP` Enables ZIP deployment mode for code splitting. Set to `true` for widgets with multiple files (default: `false`).
- `MODYO_ZIP_ENTRY_JS` Specifies the main JavaScript entry file when using ZIP deployment (default: `main.js`).
- `MODYO_ZIP_ENTRY_CSS` Specifies the main CSS entry file when using ZIP deployment (default: `main.css`).

:::warning Code splitting on existing sites
The dynamic loading of chunks requires the site's custom widget template to define the `resourceBasePath-<widget id>` global variable (one per widget). Sites created before this functionality must update their template; see [Code splitting](/en/platform/channels/widgets.html#code-splitting).
:::

### Environment variables

You can also define the same variables as environment variables, with or without a `.modyo` file. This is the recommended approach for continuous integration (CI): store the token as a secret in your CI platform and expose it as `MODYO_TOKEN` in the step that runs `modyo-cli push`.

As of CLI version 3.6.0, when the same value comes from more than one source, the CLI uses this order of precedence:

1. The command line option, for example `--site-id`.
2. The `.modyo` file, or `.env` if there is no `.modyo`.
3. Environment variables.

:::warning Attention
Values from the file replace environment variables with the same name. If a `.modyo` or `.env` file is left in your CI working directory, its values override the secrets you configured.

In versions earlier than 3.6.0, the precedence between these two sources is reversed: environment variables override the values in the `.env` file.
:::

### Migrating from .env

The `.env` file still works for backward compatibility, but it's deprecated as of CLI version 3.6.0 and will be removed in a future version. When the CLI uses it, it shows this warning:

```
.env file is deprecated and will be removed in future versions. Please use .modyo instead.
```

The CLI handles the two files differently:

- If both `.modyo` and `.env` exist, the CLI uses only `.modyo` and ignores `.env`, without a warning.
- In `.env`, the CLI ignores variables that don't start with `MODYO_` and shows a warning that lists them. In `.modyo`, those variables stop the command with an error.

To migrate, rename `.env` to `.modyo` and keep only the variables that start with `MODYO_`. If your project uses `.env` for other tools, such as Vite's `VITE_` variables, keep that file for them and move the `MODYO_` variables to `.modyo`.

## Initializing a New Project

The quickest and easiest way to create your first widget is by using our framework's React base template through the `get` command.

```bash
$ modyo-cli get dynamic-react-vite-base-template my-project-name
```
This initializes a functional project to start new development.

Modyo also has a set of financial experience templates that further streamline the development of solutions in the digital banking and financial industry realm. You can find information about these experiences and how to obtain their templates in the [Experiences](https://dynamicframework.dev) section of the [Dynamic Framework](https://dynamicframework.dev) documentation.

:::tip Tip
All [Dynamic Framework](https://dynamicframework.dev) templates have a README file with information about their requirements and usage.
:::

An organization can also create its own templates to customize the initialization process. To obtain a custom template, use the `organization` option.

```bash
$ modyo-cli get --organization=myOrganization my-custom-template-repo my-project-name
```
From this point, you already have a functional project and can get its dependencies and run the integrated server.

```bash
$ cd my-project-name
$ npm install
$ npm run start
```
In a web browser, visit [`http://localhost:8081/`](http://localhost:8081/) to see the initialized project.


## CLI Commands
The available commands in the Modyo CLI and the description of each of their options are:

### `modyo-cli (-v|--version|version)`
Prints the version of `modyo-cli`.

```bash
$ modyo-cli (-v|--version|version)
@modyo/cli/3.3.0 darwin-arm64v8 node-v21.2.0
```

### `modyo-cli help`
Shows contextual help for the indicated command.

```bash
USAGE
  $ modyo-cli help [COMMAND]

ARGUMENTS
  autocomplete Display autocomplete installation instructions
  get          Pull a widget from our catalog into a new directory
  help         Display help for modyo-cli
  push         Push widget to Modyo platform
```

### `modyo-cli autocomplete`

Shows autocomplete instructions, if the option is configured.

```bash
USAGE
  $ modyo-cli autocomplete [SHELL]

ARGUMENTS
  SHELL       shell type

OPTIONS
  -r, --refresh-cache   Refresh cache (ignores displaying instructions)

EXAMPLE
  $ modyo-cli autocomplete
  $ modyo-cli autocomplete bash
  $ modyo-cli autocomplete zsh
  $ modyo-cli autocomplete --refresh-cache
```

### `modyo-cli get`

The `get` command is used to obtain a widget template from our [experience catalog](https://dynamicframework.dev) using a token provided by Modyo.

```bash
USAGE
  $ modyo-cli get NAME [DIRECTORY]

ARGUMENTS
  NAME       The name of the widget
  DIRECTORY  Name of directory to init

OPTIONS
  -f, --force        Override folder if exist
  -h, --help         Output usage information
  -o, --organization [default: modyo] Github organization
  -x, --no-install   Don't install packages

EXAMPLE
  $ modyo-cli get name [directory]
```

### `modyo-cli push`

Integrates a Vue-written widget to the selected Modyo Platform site.

```bash
USAGE
  $ modyo-cli push NAME

ARGUMENTS
  NAME  The name of the widget

OPTIONS
  -b, --build-command=build-command      [default: build] Build command in package.json
  -d, --build-directory=build-directory  [default: dist] Build directory path
  -h, --help                             Output usage information
  -i, --site-id=site-id                  Id of the site where the widget will be pushed
  -l, --disable-liquid                   Disable Liquid
  -n, --site-host=site-host              Host of the site where the widget will be pushed
  -p, --publish                          Force widget publication
  -t, --token=token                      (required) Modyo Api token
  -u, --account-url=account-url          (required) URL of your Modyo account ex("https://account.modyo.com")
  -v, --version=9|10                      [default: 10] Version of Modyo platform

EXAMPLE
  $ modyo-cli push <NAME>

```

### `modyo-cli preview`

The `preview` command allows you to preview a widget locally to debug its code in a local environment before publishing it.

#### Requirements

To use the `preview` command, make sure you meet the following requirements:

- An active administrator session in your browser, on the same Modyo account. The command opens the preview in your default browser, and that URL requires an administrator session: if there is none, it takes you to the admin login instead of showing the widget. Neither the CLI configuration nor the local server replaces this requirement.
- The [CLI configuration](/en/platform/tools/cli.html#environment-configuration), in a `.modyo` file or in environment variables. The `MODYO_ACCOUNT_URL`, `MODYO_SITE_HOST` or `MODYO_SITE_ID` and `MODYO_TOKEN` fields are required.
- A local server running with the widget you want to preview.

#### Steps to preview a widget

Once you have the CLI configuration ready, your administrator session open, and your project running on the local server, follow these steps:

- Open a new terminal window.
- Run the `modyo-cli preview` command.

:::warning Important

To visualize a change, you must manually refresh your web app. Click **Refresh** to load the changes.

:::

#### Default variables

Modyo uses default variables for widget previewing, you can modify them as needed. The predefined variables are:

- `MODYO_LOCAL_PORT`: Local server port (default: `8080`)
- `MODYO_LOCAL_DOM_ID`: The ID of the widget container element (default: `widgetName`)
- `MODYO_LOCAL_ENTRY_JS`: The main JavaScript file (default: `main.js`)
- `MODYO_LOCAL_MODULE`: Loads the entry file as an ES module (default: `false`)

Each variable has an equivalent command line option, and the option takes precedence over the `.modyo` file and environment variables:

```bash
USAGE
  $ modyo-cli preview -t <value> -u <value> [-h] [-v 8|9|10] [-i <value> | -n <value>] [-p <value>] [-s <value>] [-j <value>] [-m]

FLAGS
  -h, --help                 Output usage information
  -i, --site-id=<value>      [env: MODYO_SITE_ID] Id of the site where the widget will be previewed
  -j, --entry-js=<value>     [default: main.js, env: MODYO_LOCAL_ENTRY_JS] Entry JS file of the widget
  -m, --module               [env: MODYO_LOCAL_MODULE] Load entry JS as an ES module (type="module")
  -n, --site-host=<value>    [env: MODYO_SITE_HOST] Host of the site where the widget will be previewed
  -p, --port=<value>         [default: 8080, env: MODYO_LOCAL_PORT] Deploy port local widget running
  -s, --dom-id=<value>       [default: widgetName, env: MODYO_LOCAL_DOM_ID] Container id of the widget
  -t, --token=<value>        (required) [env: MODYO_TOKEN] Modyo Api token
  -u, --account-url=<value>  (required) [env: MODYO_ACCOUNT_URL] URL of your Modyo account ex("https://account.modyo.com")
  -v, --version=<option>     [default: 9, env: MODYO_VERSION] Version of Modyo platform <options: 8|9|10>

EXAMPLE
  $ modyo-cli preview -p 5173 -j main.js -m
```

#### Previewing a widget loaded as an ES Module

By default, the preview inserts your entry file with the `defer` attribute. A project that compiles to ES modules, such as the React base template with Vite, does not start that way and the preview stays empty.

With the `-m` option (or `MODYO_LOCAL_MODULE=true`) the script is inserted with `type="module"`. This is the local equivalent of the **Load as ES Module (Experimental)** option for widgets instantiated on a page, described in [ES Module loading](/en/platform/channels/widgets.html#es-module-loading).

:::warning Attention
Module mode travels in the URL opened by the command and the preview bar does not preserve it: as soon as you change any option in the bar or click **Refresh**, the widget loads with `defer` again. To get it back, run `modyo-cli preview -m` again.
:::

#### Preview bar options

The preview opens inside your site, with the preview bar at the edge of the window. For a local widget, the bar offers:

- **Templates**: choose whether the widget is mounted on the site's **Published** or **Draft** templates.
- **Global Snippets**: the same **Published** / **Draft** switch for global snippets.
- **Layout**: choose the site layout the widget is mounted with; the default is `base`. The list is built from the layouts of the template set selected in **Templates**, so it changes when you switch from published to draft. If the chosen layout does not exist in the active set, the preview falls back to `base`.
- **Port**, **Mount DOM element** and **Entry JS**: the same values as the command, editable without going back to the terminal.
- **Refresh**, **Share** and **Exit**: reload the preview with the chosen options, copy its URL to share it, or leave the preview.

A local widget does not offer the **Content SDK** or **Navigation** options, nor the **Edit widget** button, because its code lives in your project and not on the platform.

#### Chrome blocks the local widget

The preview opens on your site, with its HTTPS domain, and from there it loads your widget's entry file from `http://localhost:<port>`. Chrome treats that request as a public site accessing another app on your computer, and only lets it through if you give that site permission.

If the site doesn't have the permission, the preview opens but the widget doesn't appear, and the browser console shows an error similar to this one:

```text
Access to script at 'http://localhost:8080/main.js' from origin 'https://my-account.modyo.cloud' has been blocked by CORS policy: Permission was denied for this request to access the `loopback` address space.
```

To grant the permission:

1. When the preview opens, Chrome may ask you to let the site access other apps and services on your device. Accept that request.
1. If you blocked it or it doesn't appear, click the icon to the left of the URL (**View site information**). If the **Apps on device** permission is on the list, turn it on. If it isn't, click **Site settings** and, under **Apps on device**, choose **Allow**.
1. Reload the page so Chrome applies the change.

The permission is granted to the domain where the preview opens, not to `localhost`. Whether you accept Chrome's request or allow it from the site settings, it is saved for that domain and you don't need to repeat it for every preview.

:::tip Tip
The names in these steps are the ones Chrome shows in English. If Chrome is set to another language, look for the translated names of the same options.
:::

## Code Splitting

[Widgets](/en/platform/channels/widgets.html#widgets) allow you to develop complex functionalities in your Modyo web applications, thus increasing the functionality of your sites.

However, when including external libraries or increasing the complexity of a widget, you may face excessive loading times or exceed the size limits established for widgets in Modyo, which negatively affects both the development and user experience.

The _code splitting_ technique allows you to divide your widget code into components that load on demand or in parallel, solving these problems. The benefits of code splitting include:

- Significant reduction in initial load time (up to 99% smaller initial bundle).
- Faster Time to Interactive (TTI) and improved Core Web Vitals.
- Elimination of widget size restrictions.
- Better caching strategy for vendor and custom code.
- Improved overall performance and user experience.

### How code splitting works in Modyo

Code splitting divides your widget into multiple files:
- **Entry point** (`main.js`): A small file (typically 4-10 KB) that loads immediately.
- **Chunks**: Larger files containing the main application code, loaded asynchronously.
- **CSS file** (`main.css`): The widget's own styles, which the platform publishes as the widget's CSS.

The entry point configures the runtime environment and then dynamically imports the main application code, allowing the browser to start rendering faster while the rest of the application loads in the background.

### When to use code splitting

Code splitting adds configuration to the widget's build and deployment, so apply it only when the benefit outweighs it. Answer these questions in order:

1. **Does the widget use all of its code on initial load?** If so, code splitting does not reduce what the browser downloads when the page opens: keep a single entry file. If not, continue with question 2.
2. **Do the parts not used at startup have a meaningful size?** For example, secondary screens or tabs, heavy modals, optional features, or libraries that only one section uses. If they weigh only a few kilobytes, the extra request and the configuration are not worth it. If they have a meaningful size, continue with question 3.
3. **Can you load the widget as an ES module on the pages where you instantiate it?** The Vite build in this guide generates ES modules, which do not support [synchronous loading](/en/platform/channels/widgets.html#synchronous-loading). If the widget needs synchronous loading, do not use this configuration. If it can load asynchronously as an ES module, continue with question 4.
4. **Were the sites where you deploy the widget created before code splitting existed?** If so, update their **custom_widget** template before deploying, as described in [Template requirement on existing sites](/en/platform/channels/widgets.html#template-requirement-on-existing-sites). Then implement code splitting following the steps in this section.

### Requirements for code splitting

To implement code splitting in Modyo widgets, you need:

1. **Build tool with dynamic import support**: The reference template uses Vite. You can also use Webpack 5 or later.
2. **Multiple output files**: Your build must generate a main entry file and one or more chunks.
3. **Runtime path resolution**: The widget must resolve the URL of its chunks at runtime from the variable the platform defines, described in [Platform integration](#platform-integration).
4. **ZIP deployment**: All files must be packaged and deployed together using the `--zip` flag.
5. **ES module loading (with Vite)**: The `main.js` that Vite generates is an ES module, so the widget must be loaded with the **Load as ES Module (Experimental)** option on every page where you instantiate it.

### Platform integration

Modyo provides runtime information about where widget assets are hosted through a global variable. This enables your widget to load chunks from the correct CDN location regardless of the environment (development, staging, production).

The site's **custom_widget** template defines the following variable before loading your widget. Sites created before code splitting existed must add it manually, as described in [Template requirement on existing sites](/en/platform/channels/widgets.html#template-requirement-on-existing-sites):

```javascript
window['resourceBasePath-{​{widget.wid}}'] = "https://site.com/widget_manager/{​{widget.wid}}/{​{widget.version}}/";
```

Your widget must use this variable to resolve the URL of its chunks. With Vite, the `@dynamic-framework/vite-plugin-transform-dynamic-imports` plugin handles it, and with Webpack, the `public-path.js` file that configures the bundler's public path.

### Implementing code splitting with Vite

The [reference template](#reference-implementation) uses Vite. For a Vite-based widget, follow these steps:

#### 1. Install the dynamic imports plugin

```bash
npm install --save-dev @dynamic-framework/vite-plugin-transform-dynamic-imports
```

The plugin rewrites the imports from `main.js` to its chunks so they resolve from the widget's folder in Modyo, based on the widget's `resourceBasePath` variable, instead of the domain root.

#### 2. Configure the build output

In `vite.config.ts`, add the plugin and configure the build output:

```typescript
import react from '@vitejs/plugin-react';
import transformDynamicImports from '@dynamic-framework/vite-plugin-transform-dynamic-imports';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    react(),
    transformDynamicImports(),
  ],
  build: {
    cssCodeSplit: false,
    assetsDir: '',
    rollupOptions: {
      output: {
        format: 'es',
        entryFileNames: 'main.js',
        chunkFileNames: '[name].[hash].chunk.js',
        assetFileNames: (assetInfo) => (
          assetInfo.name?.endsWith('.css') ? 'main.css' : '[name].[ext]'
        ),
        manualChunks(id) {
          if (id.includes('@dynamic-framework/ui-react')) {
            return 'dynamic-ui-react';
          }
          if (id.includes('/node_modules/') || id.includes('vite/preload-helper')) {
            return 'vendor';
          }
          if (/\/src\/(config|shared|locales)\//.test(id)) {
            return 'app-shared';
          }
          return undefined;
        },
      },
    },
  },
});
```

Each option serves a purpose:

- `format: 'es'`: The plugin needs ES output to rewrite the imports. With `iife`, no chunks or `import()` calls are generated.
- `entryFileNames` and `assetFileNames`: Generate `main.js` and `main.css`, the entry files the CLI uses by default in ZIP deployment.
- `cssCodeSplit: false`: Bundles the widget's styles into a single `main.css`, the file the platform publishes as the widget's CSS.
- `chunkFileNames`: Names each chunk with a hash of its content and the `.chunk.js` suffix.
- `manualChunks`: Moves shared code out of the entry file, as explained in the next step.

#### 3. Separate shared code with manualChunks

No chunk should import `main.js`. A dynamic `import()` can be rewritten at runtime, but a static import cannot. If a chunk needs code that stayed in the entry file, such as React, your component library, or a configuration module that startup also uses, the plugin points it to the widget's published URL. Outside the published version, such as in a page's **Preview** mode, that URL does not guarantee a single entry file, and the widget can end up with several copies of React.

The `manualChunks` function from the previous step groups shared code into three chunks:

| Chunk | Contents |
| --- | --- |
| `vendor` | The `node_modules` dependencies and Vite's preload helper. |
| `dynamic-ui-react` | The Dynamic Framework component library. Its condition goes first because its path also contains `/node_modules/`. |
| `app-shared` | The widget's cross-cutting code (`src/config/`, `src/shared/`, and `src/locales/`), used by both startup and the sections loaded on demand. |

Adjust the `app-shared` paths to your project's structure: any module used by the startup code and also by a section loaded on demand must end up in one of these chunks. You do not need one chunk per dependency; what matters is that the entry file keeps no shared code.

The `vendor` condition includes every `node_modules` dependency, including the ones used only by a section loaded on demand. Since startup needs React from that chunk, the browser downloads the whole `vendor` chunk when the widget opens. If a heavy library is used only by a section loaded on demand, give it its own chunk with a condition before the `vendor` one, for example `if (id.includes('/node_modules/chart.js/')) return 'charts';`. This way, the browser downloads it only when it loads that section.

#### 4. Load sections on demand

Use `import()` for the parts of the widget that are not needed on initial load. In React, combine `lazy` with `Suspense`:

```tsx
import { lazy, Suspense } from 'react';

const SettingsPage = lazy(() => import('./pages/SettingsPage'));

export default function App() {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <SettingsPage />
    </Suspense>
  );
}
```

Each `import()` generates its own chunk. To show a message if a chunk fails to download, see [Handling chunk loading errors](#handling-chunk-loading-errors).

#### 5. Load the widget as an ES module

On every page where you instantiate the widget, select it in the page's edit view and check the **Load as ES Module (Experimental)** option in the properties panel, as described in [ES Module loading](/en/platform/channels/widgets.html#es-module-loading). Keep asynchronous loading: with **Sync loading (Experimental)**, the widget's code is wrapped in a function and does not support module syntax.

For local preview with the CLI, use the `-m` option, described in [Previewing a widget loaded as an ES Module](#previewing-a-widget-loaded-as-an-es-module).

### Implementing code splitting with Webpack

If your widget uses Webpack, follow these steps:

#### 1. Create a public path configuration file

Create a `src/public-path.js` file (plain JavaScript, not TypeScript):

```javascript
// eslint-disable-next-line no-undef
__webpack_public_path__ = process.env.NODE_ENV === 'development'
  ? '/'
  : window['resourceBasePath-{​{widget.wid}}'];
```

This file must be imported **first** in your entry point, before any other imports.

#### 2. Update your entry point

Modify your `src/index.tsx` (or `index.js`) to lazy load the main application:

```typescript
// MUST BE FIRST IMPORT
import './public-path';

// Import CSS synchronously (ensures styles load immediately)
import './styles/base.scss';

// Lazy load the main application
import('./bootstrap')
  .then(() => console.log('App loaded successfully'))
  .catch((error) => console.error('Error loading app:', error));
```

To show a message to the user instead of only logging the error to the console, see [Handling chunk loading errors](#handling-chunk-loading-errors).

#### 3. Create a bootstrap file

Create `src/bootstrap.tsx` with your main application initialization:

```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Initialize React
const root = ReactDOM.createRoot(
  document.getElementById('widgetName') as Element
);

root.render(<App />);
```

#### 4. Configure Webpack output

Ensure your Webpack configuration does **not** include a hardcoded `publicPath`:

```javascript
// .config/webpack.config.js
module.exports = {
  output: {
    path: path.resolve(__dirname, '../build'),
    filename: '[name].js',
    chunkFilename: '[name].[contenthash:8].chunk.js',
    // ⚠️ DO NOT set publicPath here
  },
  optimization: {
    splitChunks: {
      chunks: 'initial',
      cacheGroups: {
        defaultVendors: {
          test: /[\\/]node_modules[\\/]/,
          name: 'app-modules',
        },
      },
    },
  },
};
```

### CLI commands for code splitting

When deploying a widget with code splitting, you must use the `--zip` flag to package all files together:

```bash
# Basic deployment with ZIP
modyo-cli push --zip

# Specify custom entry points
modyo-cli push --zip --zip-entry-css=main.css --zip-entry-js=main.js

# Deploy and publish immediately
modyo-cli push --zip -p
```

#### Available options

- `--zip` or `-z`: Packages the widget bundle as a ZIP file (required for code splitting).
- `--zip-entry-css`: Specifies the main CSS file (default: `main.css`).
- `--zip-entry-js`: Specifies the main JavaScript file (default: `main.js`).

#### Using environment variables

Alternatively, you can configure these options in your `.modyo` file or as environment variables to avoid passing flags every time:

```bash
MODYO_ZIP=true
MODYO_ZIP_ENTRY_JS=main.js
MODYO_ZIP_ENTRY_CSS=main.css
```

With these environment variables set, you can simply run:

```bash
modyo-cli push
```

:::warning Important
The `--zip` flag (or `MODYO_ZIP=true` in `.modyo`) is **mandatory** for widgets with code splitting. Without it, only the main.js file will be uploaded, and chunks will fail to load in production.
:::

### Build output structure

After building a widget with the Vite configuration in this guide, your build directory (`dist/` by default) should look similar to this:

```
dist/
├── main.js                          # Entry file: mounts the app and loads the chunks
├── main.css                         # Widget styles
├── vendor.[hash].chunk.js           # node_modules dependencies
├── dynamic-ui-react.[hash].chunk.js # Component library
├── app-shared.[hash].chunk.js       # Widget shared code
└── [Page].[hash].chunk.js           # One chunk per import()
```

With Webpack, file names depend on the `filename` and `chunkFilename` options in your configuration. In both cases, the CLI uploads the `js`, `css`, `map`, and `wasm` files other than the entry files as the widget's chunks.

### Verifying code splitting works

After deploying your widget, verify it works correctly:

1. **Open browser DevTools** and go to the Network tab.
2. **Reload the page** containing your widget.
3. **Check the waterfall**:
   - `main.js` should load first (small file, 4-10 KB).
   - The widget's CSS file should load along with the page.
   - Chunks (`*.chunk.js`) should load shortly after, all from the same widget folder.
4. **Check the Console** for any error messages related to chunk loading.

### Common issues and solutions

#### Chunks return 404 errors

**Cause**: The widget does not resolve the URL of its chunks at runtime.

**Solution**:
- Check that the `resourceBasePath-<widget id>` variable is defined in the page's HTML. If it is not, update the site template as described in [Template requirement on existing sites](/en/platform/channels/widgets.html#template-requirement-on-existing-sites).
- With Vite, check that `transformDynamicImports()` is in the `vite.config.ts` plugins and that the output uses `format: 'es'`.
- With Webpack, verify that `public-path.js` is imported **first** in your entry point.
- Ensure you deployed with the `--zip` flag.

#### Widget does not load and the console shows a syntax error

**Cause**: The `main.js` that Vite generates is an ES module, and the page is loading it as a classic script or with synchronous loading. The console shows errors such as `Cannot use import statement outside a module` or `await is only valid in async functions and the top level bodies of modules`.

**Solution**: On every page where you instantiate the widget, check the **Load as ES Module (Experimental)** option and keep asynchronous loading. See step 5 of [Implementing code splitting with Vite](#implementing-code-splitting-with-vite).

#### Widget works when published but fails in preview

**Cause**: A chunk imports `main.js`, so the page can run more than one copy of the entry file and of React. The console shows errors such as `Minified React error #321` or `NotFoundError: Failed to execute 'removeChild' on 'Node'`, and the messages the entry file logs appear more than once.

**Solution**: Move shared code into the `manualChunks` chunks, as described in step 3 of [Implementing code splitting with Vite](#implementing-code-splitting-with-vite). To identify the chunks that import the entry file, check the plugin's `chunk(s) import the entry` warning when running the build, or run this command, which should not list any file:

```bash
grep -l widget_manager dist/*.chunk.js
```

#### Styles load late (FOUC - Flash of Unstyled Content)

**Cause**: With Webpack, styles are imported in `bootstrap.tsx`, which is loaded on demand, instead of the entry file.

**Solution**: Move all CSS imports to `index.tsx` (entry point), not `bootstrap.tsx`. With the Vite configuration in this guide, you don't need to move the imports: `cssCodeSplit: false` bundles all the widget's styles into `main.css`, including the ones imported by the sections loaded on demand. If you use Vite and the styles of those sections are missing, check that `cssCodeSplit: false` is still in `vite.config.ts`.

#### Widget fails silently after deployment

**Cause**: Missing `--zip` flag during deployment.

**Solution**: Redeploy using `modyo-cli push --zip`.

### Performance recommendations

- **Analyze bundle composition**: Use a tool such as rollup-plugin-visualizer with Vite or webpack-bundle-analyzer with Webpack to identify large dependencies.
- **Split by routes**: For multi-page widgets, lazy load route components.
- **Monitor metrics**: Track First Contentful Paint (FCP) and Time to Interactive (TTI).
- **Target bundle sizes**:
  - Entry point: < 10 KB
  - Total CSS: < 100 KB (gzipped)
  - Main chunk: < 500 KB (gzipped)

### Handling chunk loading errors

A chunk download can fail, for example, due to an unstable connection, a browser extension that blocks content, or an incomplete deployment. If the widget does not handle that error, it stays empty or partially rendered and the user gets no notice.

Wrap the sections loaded on demand in an error boundary that shows a message and lets the user reload the page. The reference template uses Dynamic UI's `DErrorBoundary`:

```tsx
import { DErrorBoundary } from '@dynamic-framework/ui-react';
import { lazy, Suspense } from 'react';

const SettingsPage = lazy(() => import('./pages/SettingsPage'));

function ChunkError() {
  return (
    <div role="alert">
      <p>We couldn't load this section.</p>
      <button type="button" onClick={() => window.location.reload()}>
        Reload
      </button>
    </div>
  );
}

export default function App() {
  return (
    <DErrorBoundary
      fallback={() => <ChunkError />}
      onError={(error) => console.error('Error loading a section', error)}
    >
      <Suspense fallback={<p>Loading…</p>}>
        <SettingsPage />
      </Suspense>
    </DErrorBoundary>
  );
}
```

Keep these recommendations in mind:

- **Offer a page reload, not a render retry**: React keeps the result of `lazy`, including the error, so rendering the same component again does not download the chunk again.
- **Place the error boundary close to the section**: That way, if a chunk fails, the rest of the widget keeps working.
- **Log the error**: Use `onError` to send the error to your monitoring tool and detect failures in production.
- **Do not leave the container empty if startup fails**: With Webpack, the `import('./bootstrap')` in the entry file can also fail. In the `.catch`, show a message in the widget container in addition to logging the error:

```typescript
import('./bootstrap').catch((error) => {
  console.error('Error loading app:', error);
  const container = document.getElementById('widgetName');
  if (container) {
    container.textContent = "We couldn't load this content. Reload the page to try again.";
  }
});
```

### Testing before production

Before publishing a widget with code splitting, check that it works on the platform and not only in your local environment:

1. **Review the build**: Check that the build directory contains the entry file, the CSS, and the expected chunks, and that the entry file stays small. With Vite, the build should not show the `chunk(s) import the entry` warning, and the `grep -l widget_manager dist/*.chunk.js` command should not list any file.
2. **Deploy without publishing**: Run `modyo-cli push --zip` without the `-p` option and open a [page](/en/platform/channels/pages.html) that uses the widget in [preview mode](/en/platform/core/#preview-modes). In the preview bar, open the **Widgets** menu and switch the widget from **Published** to **Draft**, then click **Refresh** to apply the selection: by default, the preview loads the published version of each widget, not the one you just uploaded. The widget should load only once and without errors in the console.
3. **Simulate a slow network**: In the Network tab of the browser DevTools, throttle the connection speed and reload the page. The `Suspense` loading indicators should show while the chunks download.
4. **Simulate a chunk failure**: In DevTools, block the URL of the chunk for a section loaded with `lazy` inside the error boundary and reload the page. If that section does not show at startup, open it so the browser tries to download the chunk. The widget should show the error message instead of staying empty. Do not block the chunks that startup needs, such as `vendor`, `dynamic-ui-react`, or `app-shared` in this guide's Vite configuration: without them, the widget cannot mount or show the error boundary.
5. **Test with and without cache**: Reload the page with the cache disabled and then with the cache enabled, to review the first visit and the following ones.
6. **Compare sizes**: Review the build sizes against the targets in [Performance recommendations](#performance-recommendations).
7. **Test in your users' browsers**: Include the browsers and mobile devices your site supports.
8. **Verify after publishing**: Publish the widget and repeat the review in [Verifying code splitting works](#verifying-code-splitting-works) on the published site.

### Reference implementation

Modyo provides a reference template with code splitting already configured. Use the `feat/with-chunks` branch:

```bash
modyo-cli get dynamic-react-vite-base-template@feat/with-chunks my-widget
```

This template includes:
- Vite configuration with `manualChunks` and ES output
- Dynamic import rewriting with `@dynamic-framework/vite-plugin-transform-dynamic-imports`
- Lazy loading pattern with `Suspense` and an error boundary
- A single `main.css` for the widget's styles
- Tests that fail if any chunk imports `main.js`

**GitHub Repository**: [dynamic-react-vite-base-template](https://github.com/dynamic-framework/dynamic-react-vite-base-template) (branch: `feat/with-chunks`)

The repository's `docs/code-splitting.md` file explains in detail why `manualChunks` is mandatory and how to detect chunks that import the entry file. If your widget does not need code splitting, use the template's `master` branch, which generates a single `main.js`.

## Deployment
Once your widget is finished, you can prepare it for publication with the `build` command.

This command will perform the necessary actions to prepare your widget for production, including cleaning and minification of the final files:

```bash
$ npm run build
```

To send it to Modyo, use the `push` command. This command uses your configurations to select a target site or stage and check if the widget already exists in Modyo. Depending on the case, it will create or update it on the platform.

```bash
$ modyo-cli push
```

You can immediately publish the micro-frontend on the platform using the `-p` parameter.

```bash
$ modyo-cli push -p
```

:::warning Attention
The token owner user must have a role of [site reviewer or admin](/en/platform/core/roles.html#roles) on the site where you are deploying the widget for publication to be carried out correctly.
:::

Once a widget is deployed and published in Modyo, it's available to be used on the pages of the site it belongs to.

If you have defined [variables](/en/platform/channels/global-variables.html), their values can be specified at a global level or particular to each widget instance.

## CLI widgets in the admin

A widget **created** with `modyo-cli push` is marked in the platform as a read-only widget, because its source code lives in your repository and not in Modyo. This is a direct consequence of deploying with the CLI, and it's worth knowing before adopting it.

The mark is decided at that moment and is never re-evaluated: a widget that already existed in the panel and later receives a CLI deploy keeps its editing and does not become read-only.

In the site's widget list, these widgets are identified by the **CLI** badge next to their name. When you open one you won't find the code tabs, but the **Widget summary** screen, with:

- **Name**: the widget's name in Modyo.
- **Type**: the CLI badge.
- **Size**: the total weight of the widget's files.
- **Chunks**: the number of files beyond the entry points, not counting source maps.
- **Last updated at**: the date and time of the last deployment.
- **Last updated by**: the user who performed the last deployment.

Above the summary, the notice "CLI Widgets can't be edited in Modyo. Download it to review its content." is displayed next to the **Download** button.

The rest of the lifecycle is that of any widget: it keeps an editable and a published version, supports [variables](/en/platform/channels/widgets.html#widget-variables), goes through [team review](/en/platform/core/#team-review), and is instantiated on pages from the [Page Builder](/en/platform/channels/pages.html). The properties column still shows the name, the tags, and the list of pages using the widget.

### Code differences

When comparing versions of a CLI widget, whether in the widget's **Differences** view, in [review and joint publication](/en/platform/channels/sites.html#review-and-joint-publication), or in [synchronization between stages](/en/platform/channels/sites.html#stages), the platform detects that there are changes but does not show the line-by-line diff. Instead, the message "The file has differences but CLI Widgets can not be displayed" is shown.

The same behavior applies to any template that exceeds the allowed size limit, with the message "The file has differences but the size of the file surpass the limit permitted and can not be displayed".

You also can't use **Reset to this version** to take a CLI widget back to a previous version. To review or revert changes between deployments, use your repository history and run `modyo-cli push` again with the version you need.

### The ZIP from the Download button

The **Download** button calls `GET /api/admin/sites/{site_id}/widget_definitions/{id}/download` and builds a ZIP on the fly from the templates stored in the platform. It is not the file you uploaded, and its content does not match your build:

- Entry files are renamed with the widget identifier: `<uuid>.js`, `<uuid>.css`, and `<uuid>.html`, instead of `main.js` and `main.css`.
- Chunks lose their path: only the last segment of the name is kept, so the folder structure is not rebuilt.
- `.wasm` files are delivered decoded.
- The ZIP always carries three more files than the **Chunks** counter shows: that counter only counts chunks, while the ZIP also includes the three entry files.

:::warning Attention
The ZIP from **Download** is meant to inspect what code is running on the platform, not as a backup: it can't be redeployed as is. The source of truth for a CLI widget is always your repository.
:::

### Permissions and deployments from your own pipeline

To deploy with `push`, the user who owns the token needs the **Create Widgets CLI** permission, included in the [Site Developer CLI](/en/platform/core/roles.html#roles) role and above. To use the **Download** button, the **View Widgets** permission is enough.

The read-only mark is decided by the platform when the widget is created, based on how the request identifies itself: it is only applied when the `User-Agent` header corresponds to one of the CLIs the platform recognizes. Those are the Modyo and Dynamic ones, and the list is configurable per installation, so check with whoever administers yours if you are unsure.

:::warning Attention
If you integrate the deployment from your own pipeline that calls the same endpoint without identifying itself as one of those CLIs, the widget is created as editable, the regular widget editing permission is required instead of **Create Widgets CLI**, and it stays open to changes from the admin that your next deployment will overwrite. If the widget was already marked as a CLI widget, a request that doesn't identify itself as the CLI responds successfully but does not update its code.
:::