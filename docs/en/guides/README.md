---
search: true
title: Guides
meta:
  - name: description
    content: Step-by-step guides and example and reference pages to solve specific use cases with Modyo, from developing widgets with AI agents to integrating identity providers and CRMs.
---

# Guides

This section brings together, grouped by what you want to achieve, the step-by-step guides in the documentation along with the example, reference, and review pages that are useful to have at hand in each case.

## Develop with AI

These pages help you use AI agents to create content and code in Modyo, or build tools and agents that work with Dynamic UI.

- **[Develop widgets with the MCP](/en/platform/tools/mcp-widgets.html)**: an agent creates a widget from the Dynamic Framework base template, validates it, and gets it ready to publish to your site.
- **[Manage the platform from an agent](/en/platform/tools/mcp.html#usage-examples)**: example requests to explore, create, publish, and audit spaces, sites, and users with the Modyo MCP.
- **[Artifacts for Tools and Agents](/en/dynamic/development/agent-artifacts.html)**: the files each Dynamic UI version publishes so a tool or an agent can read its API, examples, and tokens.

## Build applications with Dynamic Framework

- **[Quick Start with Dynamic Framework](/en/dynamic/getting-started/installation.html)**: create a project with the Dynamic template and deploy it to Modyo.
- **[First Application](/en/dynamic/getting-started/first-app.html)**: build a banking application with an accounts dashboard, transactions, and transfers.
- **[Generating and validating a theme](/en/dynamic/customization/theme-tools.html)**: write a theme from a JSON file and check it before you publish it.
- **[Migrate to Dynamic UI 2.0](/en/dynamic/getting-started/migration-v2.html)**: upgrade a Dynamic UI 1.36.x project to version 2.0.
- **[Production Checklist](/en/dynamic/getting-started/production-checklist.html)**: review performance, security, accessibility, and deployment before going to production.

## Develop widgets in your local environment

- **[Preview and deploy widgets with the CLI](/en/platform/channels/cli.html)**: mount a local widget inside your site and deploy it to the site or stage you choose.
- **[Liquid examples](/en/platform/channels/liquid-markup/examples.html)**: list, filter, and sort content entries in your templates and widgets.

## Manage identity and access

- **[Managing private sessions using OpenID Connect (OIDC)](/en/platform/core/integrations/oidc.html)**: make a site private and use your users' session to call a private API.
- **[Provisioning SCIM groups and users with Microsoft Entra ID](/en/platform/core/integrations/scim.html)**: sync users and groups from Microsoft Entra ID to Modyo.

## Integrate business systems

- **[Integration with Salesforce](/en/platform/core/integrations/connect-modyo-salesforce.html)**: create a Salesforce flow that updates your users' custom fields in Modyo through the Administration API. It doesn't use the [Salesforce integration](/en/platform/customers/settings.html#salesforce) that you set up in the realm integrations.
