<!-- BEGIN GENERATED:logo -->
<div align="center">

<img src=".github/ee-logo.png" alt="Elastic Email" width="96" />
<!-- END GENERATED:logo -->

# Elastic Email JavaScript SDK

<!-- BEGIN GENERATED:header -->
The official JavaScript / Node.js client library for the [Elastic Email](https://elasticemail.com) REST API v5.

[![npm](https://img.shields.io/npm/v/@elasticemail/elasticemail-client?logo=npm&label=npm&color=CB3837)](https://www.npmjs.com/package/@elasticemail/elasticemail-client)
[![npm downloads](https://img.shields.io/npm/dm/@elasticemail/elasticemail-client?logo=npm&label=downloads&color=CB3837)](https://www.npmjs.com/package/@elasticemail/elasticemail-client)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D%207-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![API](https://img.shields.io/badge/API-v5-0A7BBB)](https://docs.elasticemail.com/docs/api-reference/v5)
[![OpenAPI Generator](https://img.shields.io/badge/generated%20by-OpenAPI%20Generator-6BA539?logo=openapiinitiative&logoColor=white)](https://openapi-generator.tech)
[![MCP](https://img.shields.io/badge/MCP-compatible-5A45FF)](#use-with-ai-agents)
[![License: MIT](https://img.shields.io/github/license/ElasticEmail/elasticemail-js?color=yellow)](LICENSE)

[![Latest release](https://img.shields.io/github/v/release/ElasticEmail/elasticemail-js?logo=github&label=release)](https://github.com/ElasticEmail/elasticemail-js/releases)
[![Last commit](https://img.shields.io/github/last-commit/ElasticEmail/elasticemail-js?logo=github)](https://github.com/ElasticEmail/elasticemail-js/commits/master)
[![Open issues](https://img.shields.io/github/issues/ElasticEmail/elasticemail-js?logo=github)](https://github.com/ElasticEmail/elasticemail-js/issues)
[![GitHub stars](https://img.shields.io/github/stars/ElasticEmail/elasticemail-js?style=flat&logo=github)](https://github.com/ElasticEmail/elasticemail-js/stargazers)

[What it does](#what-it-does) •
[Installation](#installation) •
[Quick start](#quick-start) •
[Examples](#more-examples) •
[API reference](#api-reference) •
[Models](#models) •
[Contributing](#contributing)

</div>

---
<!-- END GENERATED:header -->

<p align="center">
  <img src=".github/quickstart.gif" alt="Sending a transactional email and loading delivery statistics with the Elastic Email JavaScript SDK" width="820" />
</p>

## What it does

Elastic Email sends email for businesses: the receipts, password resets and other messages an app sends one at a time, and the newsletters and campaigns that go out to a whole contact list.

This library lets your own software use Elastic Email without anyone opening the Elastic Email app. It could send an order confirmation the moment someone buys, add every new sign-up to a mailing list, pause a campaign when a product sells out, or put last week's open and click numbers on your company dashboard.

You'll need an Elastic Email account with an API key, and someone comfortable writing JavaScript. If you'd rather have an AI assistant such as Claude do this work, see [Use with AI agents](#use-with-ai-agents). That route needs no programming.

## What you can do

You can send one email or thousands, with your own content or a saved template, and attach files. Every send gets a transaction ID that you can use later to see what happened to it.

Contacts can be added, updated, imported from a CSV file and exported. You can group them into lists, or into segments that follow a rule, such as everyone who opened an email in the last 30 days. Campaigns go out to those lists and segments, and you can schedule them, pause them or split-test versions against each other.

Statistics show how many emails were delivered, opened, clicked or bounced, for the whole account or for one campaign, and the event log has the same detail for each message. Addresses that bounced or unsubscribed go on a suppression list, so you don't email them again by mistake. You can also check that addresses are valid before you send to them.

Elastic Email can tell your software when something happens to a message, such as a delivery, an open or a bounce, by posting it to a web address you choose (a webhook). Email that arrives at your domain can be forwarded or passed to your server too.

Setup is covered as well: verifying your sending domains, managing API keys, and running sub-accounts for clients or teams.

### For JavaScript developers

- **Transactional and bulk email.** Send single messages, bulk campaigns or CSV merge-file sends.
- **Safe retries.** Add an optional `Idempotency-Key` to a send so a retried request never delivers the same email twice.
- **Contacts, lists and segments.** Add, update, import, export and bulk-delete contacts.
- **Campaigns and automations.** Create, update, pause and trigger automations for a contact.
- **Templates, files and attachments.** Manage templates and uploaded files.
- **Domains.** Verify sending domains and check SPF, DKIM, tracking and certificate status.
- **Webhooks and inbound routes.** Receive delivery events, optionally signed with HMAC-SHA256 and sent as JSON, and route incoming mail.
- **Statistics, events and suppressions.** Track delivery, bounces, complaints and unsubscribes.
- **Subaccounts and security.** Manage subaccounts and API keys.
- **Node.js and browsers.** Built on [superagent](https://github.com/ladjs/superagent), so it runs in Node.js and in bundlers such as webpack or browserify.

## How it works

<p align="center">
  <img src=".github/how-it-works.svg" alt="Your app calls the Elastic Email REST API through this SDK, AI agents use the hosted MCP server, and Elastic Email posts message events to your webhook endpoint" width="900" />
</p>

Your program talks to Elastic Email through this library, using an API key. AI assistants such as Claude can do many of the same things through the Elastic Email MCP server. When something happens to a message you sent, Elastic Email can post the news straight to your server as a webhook, or your program can read it from the event log later. Webhooks can be signed, so your server can check they really came from Elastic Email.

## Requirements

| Platform | Version |
| --- | --- |
| Node.js | 7 or later (required by superagent 5); current LTS recommended |
| Browsers | Via a bundler (webpack, browserify). See [Browser and webpack](#browser-and-webpack) |

You'll also need an Elastic Email **API key**. You can create one in your [API settings](https://app.elasticemail.com/marketing/settings/new/manage-api). Each endpoint's documentation lists the access level it needs.

## Installation

Install the [`@elasticemail/elasticemail-client`](https://www.npmjs.com/package/@elasticemail/elasticemail-client) package from npm:

<!-- BEGIN GENERATED:install -->
```bash
npm install @elasticemail/elasticemail-client
```
<!-- END GENERATED:install -->

Or with yarn or pnpm:

```bash
yarn add @elasticemail/elasticemail-client
pnpm add @elasticemail/elasticemail-client
```

npm installs the runtime dependency ([superagent](https://www.npmjs.com/package/superagent)) for you. The package ships prebuilt CommonJS in `dist/`, so there's nothing to compile.

## Quick start

> [!IMPORTANT]
> Elastic Email only sends from verified domains. Before your first send, [verify your sending domain](https://docs.elasticemail.com/docs/verify-domain) and use an address on that domain as the sender.

### Configure the client

```javascript
const ElasticEmail = require('@elasticemail/elasticemail-client');

const client = ElasticEmail.ApiClient.instance;
client.authentications['apikey'].apiKey = process.env.ELASTICEMAIL_API_KEY;
```

The key is sent as the `X-Auth-Token` header, and the client calls `https://api.elasticemail.com/v5` by default.

> [!TIP]
> Keep your API key out of source code. Load it from an environment variable, a `.env` file that isn't committed, or a secrets manager.

### Send a transactional email

```javascript
const emails = new ElasticEmail.EmailsApi();

const message = {
  Recipients: {
    To: ['john.doe@example.com'],
  },
  Content: {
    From: 'My App <no-reply@yourdomain.com>',
    Subject: 'Welcome aboard!',
    Body: [
      { ContentType: 'Html', Content: '<h1>Hello!</h1><p>Thanks for signing up.</p>' },
      { ContentType: 'PlainText', Content: 'Hello! Thanks for signing up.' },
    ],
  },
};

emails.emailsTransactionalPost(message, {}, (error, data, response) => {
  if (error) {
    // The body is application/problem+json with a stable code, e.g. validation_failed.
    console.error(`Elastic Email API error ${error.status}: ${error.response?.body?.code}`);
    return;
  }
  console.log(`Sent. TransactionId: ${data.data.TransactionId}, MessageId: ${data.data.MessageId}`);
});
```

The `from` address must use a domain you've [verified in your Elastic Email account](https://docs.elasticemail.com/docs/verify-domain).

> [!NOTE]
> Request bodies are sent as JSON exactly as you pass them, so use the API's PascalCase field names (`Recipients`, `Content`, `From`…). Every response is an envelope (`state`, `data`, `blockers`, `next_steps`, …) with the result in `data`, an array plus `page` for lists, so read `data.data.TransactionId`. Every method takes an optional `opts` object before the callback; pass `{}` when you have no options.

### Retry a send safely (Idempotency-Key)

Pass an idempotency key with a send so that retrying after a timeout or a dropped connection can't deliver the email twice. If the same key comes back with the same body within 24 hours, the API returns the stored response (same `TransactionId`) instead of sending again. Generate a new key for every send and reuse it only to retry that send with an identical body: a different body gets `422` (`idempotency_key_reused`), a retry while the first request is still running gets `409` (`idempotency_key_in_progress`), and `503` (`idempotency_key_unconfirmed`) means the key couldn't be checked, so retry later with the same key. Sends without a key work as before.

```javascript
const { randomUUID } = require('crypto');

const opts = { idempotencyKey: randomUUID() }; // one key per send, reused only for its retries

emails.emailsTransactionalPost(message, opts, (error, data, response) => {
  if (error) {
    // Timeout, network error or 503: retry with the same message and the same opts.
    console.error(`Elastic Email API error ${error.status}: ${error.response?.body?.code}`);
    return;
  }
  console.log(`TransactionId: ${data.data.TransactionId}`);
});
```

The same `opts` argument works for `emailsPost`, `emailsMergeFilePost` and the `...WithAttachmentsPost` sends.

### Use promises and `async`/`await`

API methods take a Node-style callback, so they work with `util.promisify`:

```javascript
const { promisify } = require('util');

const sendTransactional = promisify(emails.emailsTransactionalPost.bind(emails));

const result = await sendTransactional(message, {});
console.log(result.data.TransactionId);
```

### Send from a template with merge fields

```javascript
const message = {
  Recipients: { To: ['john.doe@example.com'] },
  Content: {
    From: 'My App <no-reply@yourdomain.com>',
    TemplateName: 'welcome-template',
    Merge: [{ Name: 'firstname', Value: 'John' }],
  },
};

emails.emailsTransactionalPost(message, {}, (error, data) => { /* ... */ });
```

### Timeouts, proxies and HTTP agents

`ApiClient` exposes the underlying superagent settings:

```javascript
const client = ElasticEmail.ApiClient.instance;

client.timeout = 30000;                      // ms, default 60000
client.defaultHeaders['X-My-Header'] = 'x';  // sent with every request

// Route requests through a proxy (npm install https-proxy-agent)
const { HttpsProxyAgent } = require('https-proxy-agent');
client.requestAgent = new HttpsProxyAgent('http://myProxyUrl:80/');
```

### Browser and webpack

The library works in the browser through a bundler. With webpack you may see `Module not found: Error: Cannot resolve module`. Disable the AMD loader to fix it:

```javascript
module: {
  rules: [
    {
      parser: {
        amd: false
      }
    }
  ]
}
```

> [!IMPORTANT]
> Never ship your API key to a browser. Call the Elastic Email API from your server and expose only what your front end needs.

### Create a signed webhook

Webhooks can sign every request with HMAC-SHA256 and send events as a `POST` with a JSON body. Both options are set when you create the webhook and can't be changed later. Webhooks created without them keep working as unsigned `GET` requests.

```javascript
const webhooks = new ElasticEmail.WebhooksApi();

const payload = {
  Name: 'my-webhook',
  Url: 'https://your-app.example.com/webhook',
  Events: { Sent: true, Opened: true, Clicked: true },
  SigningEnabled: true,
  DeliveryMethod: 'PostJson',
};

webhooks.webhooksPost(payload, {}, (error, data) => {
  if (error) return console.error(`Elastic Email API error ${error.status}: ${error.response?.body?.code}`);
  // Returned only now: store it, e.g. as ELASTICEMAIL_WEBHOOK_SECRET.
  console.log('Signing secret:', data.data.SigningSecret);
});
```

`SigningSecret` is returned only when the webhook is created and when you rotate it with `webhooksByWebhookidSecretRotatePost`, so store it right away. Each signed request carries `X-ElasticEmail-Timestamp` and `X-ElasticEmail-Signature: v1=<hex>`, where the signature is `hex(HMAC-SHA256(secret, "{timestamp}\n{METHOD}\n{path and query}\n{raw body}"))`. Verify it against the raw body before you parse the JSON, reject timestamps more than 5 minutes old, and compare in constant time. The [webhooks guide](https://github.com/ElasticEmail/elasticemail-examples/blob/main/docs/webhooks.md) and the [examples repository](https://github.com/ElasticEmail/elasticemail-examples) have ready-made handlers.

## More examples

More complete, runnable samples are in the **[Elastic Email examples repository](https://github.com/ElasticEmail/elasticemail-examples)**. It covers transactional email, SMTP, webhooks, inbound email, contacts and serverless platforms across 20+ languages and frameworks.

- 🟢 [Node.js examples](https://github.com/ElasticEmail/elasticemail-examples/tree/main/nodejs-elasticemail-examples) (JavaScript and TypeScript)
- 📂 [All examples](https://github.com/ElasticEmail/elasticemail-examples)

<details>
<summary><strong>Snippets in this repository</strong></summary>

The [`examples/`](examples) folder has one small script per common task. See [examples/README.md](examples/README.md) for how to run them.

Function ||
------------ | ------------- 
[addCampaign](examples/functions/addCampaign.js) | [readme](examples/functions/addCampaign.md)
[addContacts](examples/functions/addContacts.js) | [readme](examples/functions/addContacts.md)
[addList](examples/functions/addList.js) | [readme](examples/functions/addList.md)
[addTemplate](examples/functions/addTemplate.js) | [readme](examples/functions/addTemplate.md)
[deleteCampaign](examples/functions/deleteCampaign.js) | [readme](examples/functions/deleteCampaign.md)
[deleteContact](examples/functions/deleteContact.js) | [readme](examples/functions/deleteContact.md)
[deleteContacts](examples/functions/deleteContacts.js) | [readme](examples/functions/deleteContacts.md)
[deleteList](examples/functions/deleteList.js) | [readme](examples/functions/deleteList.md)
[deleteTemplate](examples/functions/deleteTemplate.js) | [readme](examples/functions/deleteTemplate.md)
[exportContacts](examples/functions/exportContacts.js) | [readme](examples/functions/exportContacts.md)
[loadCampaign](examples/functions/loadCampaign.js) | [readme](examples/functions/loadCampaign.md)
[loadCampaignsStats](examples/functions/loadCampaignsStats.js) | [readme](examples/functions/loadCampaignsStats.md)
[loadChannelsStats](examples/functions/loadChannelsStats.js) | [readme](examples/functions/loadChannelsStats.md)
[loadList](examples/functions/loadList.js) | [readme](examples/functions/loadList.md)
[loadStatistics](examples/functions/loadStatistics.js) | [readme](examples/functions/loadStatistics.md)
[loadTemplate](examples/functions/loadTemplate.js) | [readme](examples/functions/loadTemplate.md)
[sendBulkEmails](examples/functions/sendBulkEmails.js) | [readme](examples/functions/sendBulkEmails.md)
[sendTransactionalEmails](examples/functions/sendTransactionalEmails.js) | [readme](examples/functions/sendTransactionalEmails.md)
[sendTransactionalEmailsWithAttachment](examples/functions/sendTransactionalEmailsWithAttachment.js) | [readme](examples/functions/sendTransactionalEmailsWithAttachment.md)
[updateCampaign](examples/functions/updateCampaign.js) | [readme](examples/functions/updateCampaign.md)
[uploadContacts](examples/functions/uploadContacts.js) | [readme](examples/functions/uploadContacts.md)

</details>

## Authentication

| Scheme | Header | Used for |
| --- | --- | --- |
| `apikey` | `X-Auth-Token` | All API calls |

## Use with AI agents

Elastic Email hosts an MCP server at `https://mcp.elasticemail.com`. Connect Claude, Cursor, VS Code or another MCP client to it and sign in with your Elastic Email account, or send an API key in the `X-Auth-Token` header. The assistant can then send email, manage contacts, lists, segments and campaigns, and read campaign statistics for you. Setup for each client is in [elasticemail-mcp-server](https://github.com/ElasticEmail/elasticemail-mcp-server).

Things to ask an agent once it's connected:

- "How did my campaigns do this month? Rank them by click rate."
- "Add jane@example.com and tom@example.com to the Newsletter list."
- "Send a test of the Spring Sale template to me at me@example.com."
- "Pause the Black Friday campaign and tell me how many people it has reached so far."

## API limits

<!-- BEGIN GENERATED:api-limits -->
- Up to **20 concurrent connections** per account. Past the rate limit the API returns `429` with the code `rate_limited`: wait the `poll.after_seconds` it gives and retry
- A request with no response for about **50 seconds** fails with a gateway error (`5xx`)
- Up to **50 recipients** per `POST /emails/transactional` and **1000 contacts or suppressions** per upload (`413` above that). For more recipients, send one bulk `POST /emails`
<!-- END GENERATED:api-limits -->

## API reference

<!-- BEGIN GENERATED:api-reference -->
All URIs are relative to `https://api.elasticemail.com/v5`. The SDK covers **130 endpoints** across 16 API classes: `CampaignsApi`, `ContactsApi`, `DomainsApi`, `EmailsApi`, `EventsApi`, `FilesApi`, `InboundRoutesApi`, `ListsApi`, `SecurityApi`, `SegmentsApi`, `StatisticsApi`, `SubAccountsApi`, `SuppressionsApi`, `TemplatesApi`, `VerificationsApi` and `WebhooksApi`.

<details>
<summary><strong>Show all endpoints</strong></summary>

Class | Method | HTTP request | Description
------------ | ------------- | ------------- | -------------
*ElasticEmail.CampaignsApi* | [**campaignsAutomationByAutomationnameTriggerPost**](docs/CampaignsApi.md#campaignsAutomationByAutomationnameTriggerPost) | **POST** /campaigns/automation/{automationName}/trigger | Trigger Automation for Contact
*ElasticEmail.CampaignsApi* | [**campaignsByCampaignnameDelete**](docs/CampaignsApi.md#campaignsByCampaignnameDelete) | **DELETE** /campaigns/{campaignName} | Delete Campaign
*ElasticEmail.CampaignsApi* | [**campaignsByCampaignnameGet**](docs/CampaignsApi.md#campaignsByCampaignnameGet) | **GET** /campaigns/{campaignName} | Load Campaign
*ElasticEmail.CampaignsApi* | [**campaignsByCampaignnamePausePut**](docs/CampaignsApi.md#campaignsByCampaignnamePausePut) | **PUT** /campaigns/{campaignName}/pause | Pause Campaign
*ElasticEmail.CampaignsApi* | [**campaignsByCampaignnamePut**](docs/CampaignsApi.md#campaignsByCampaignnamePut) | **PUT** /campaigns/{campaignName} | Update Campaign
*ElasticEmail.CampaignsApi* | [**campaignsGet**](docs/CampaignsApi.md#campaignsGet) | **GET** /campaigns | List Campaigns
*ElasticEmail.CampaignsApi* | [**campaignsPost**](docs/CampaignsApi.md#campaignsPost) | **POST** /campaigns | Add Campaign
*ElasticEmail.ContactsApi* | [**contactsByEmailDelete**](docs/ContactsApi.md#contactsByEmailDelete) | **DELETE** /contacts/{email} | Delete Contact
*ElasticEmail.ContactsApi* | [**contactsByEmailGet**](docs/ContactsApi.md#contactsByEmailGet) | **GET** /contacts/{email} | Get Contact
*ElasticEmail.ContactsApi* | [**contactsByEmailHistoryGet**](docs/ContactsApi.md#contactsByEmailHistoryGet) | **GET** /contacts/{email}/history | Load Contact History
*ElasticEmail.ContactsApi* | [**contactsByEmailPatch**](docs/ContactsApi.md#contactsByEmailPatch) | **PATCH** /contacts/{email} | Update Contact
*ElasticEmail.ContactsApi* | [**contactsDeleteBy-rulePost**](docs/ContactsApi.md#contactsDeleteBy-rulePost) | **POST** /contacts/delete/by-rule | Delete Contacts by Rule
*ElasticEmail.ContactsApi* | [**contactsDeletePost**](docs/ContactsApi.md#contactsDeletePost) | **POST** /contacts/delete | Delete Contacts
*ElasticEmail.ContactsApi* | [**contactsExportAllPost**](docs/ContactsApi.md#contactsExportAllPost) | **POST** /contacts/export/all | Export All Contacts
*ElasticEmail.ContactsApi* | [**contactsExportBy-rulePost**](docs/ContactsApi.md#contactsExportBy-rulePost) | **POST** /contacts/export/by-rule | Export Contacts by Rule
*ElasticEmail.ContactsApi* | [**contactsExportByIdStatusGet**](docs/ContactsApi.md#contactsExportByIdStatusGet) | **GET** /contacts/export/{id}/status | Get Contact Export Status
*ElasticEmail.ContactsApi* | [**contactsExportPost**](docs/ContactsApi.md#contactsExportPost) | **POST** /contacts/export | Export Contacts
*ElasticEmail.ContactsApi* | [**contactsGet**](docs/ContactsApi.md#contactsGet) | **GET** /contacts | List Contacts
*ElasticEmail.ContactsApi* | [**contactsImportFrom-urlPost**](docs/ContactsApi.md#contactsImportFrom-urlPost) | **POST** /contacts/import/from-url | Import Contacts from URL
*ElasticEmail.ContactsApi* | [**contactsImportPost**](docs/ContactsApi.md#contactsImportPost) | **POST** /contacts/import | Import Contacts
*ElasticEmail.ContactsApi* | [**contactsPost**](docs/ContactsApi.md#contactsPost) | **POST** /contacts | Add Contacts
*ElasticEmail.DomainsApi* | [**domainsByDomainDelete**](docs/DomainsApi.md#domainsByDomainDelete) | **DELETE** /domains/{domain} | Delete Domain
*ElasticEmail.DomainsApi* | [**domainsByDomainDkimPost**](docs/DomainsApi.md#domainsByDomainDkimPost) | **POST** /domains/{domain}/dkim | Generate DKIM Keys
*ElasticEmail.DomainsApi* | [**domainsByDomainGet**](docs/DomainsApi.md#domainsByDomainGet) | **GET** /domains/{domain} | Load Domain
*ElasticEmail.DomainsApi* | [**domainsByDomainPut**](docs/DomainsApi.md#domainsByDomainPut) | **PUT** /domains/{domain} | Update Domain
*ElasticEmail.DomainsApi* | [**domainsByDomainRestrictedGet**](docs/DomainsApi.md#domainsByDomainRestrictedGet) | **GET** /domains/{domain}/restricted | Check Domain Restriction
*ElasticEmail.DomainsApi* | [**domainsByDomainVerificationPut**](docs/DomainsApi.md#domainsByDomainVerificationPut) | **PUT** /domains/{domain}/verification | Verify Domain
*ElasticEmail.DomainsApi* | [**domainsByEmailDefaultPatch**](docs/DomainsApi.md#domainsByEmailDefaultPatch) | **PATCH** /domains/{email}/default | Set Default Sender
*ElasticEmail.DomainsApi* | [**domainsGet**](docs/DomainsApi.md#domainsGet) | **GET** /domains | List Domains
*ElasticEmail.DomainsApi* | [**domainsPost**](docs/DomainsApi.md#domainsPost) | **POST** /domains | Add Domain
*ElasticEmail.EmailsApi* | [**emailsByMessageidViewGet**](docs/EmailsApi.md#emailsByMessageidViewGet) | **GET** /emails/{messageId}/view | View Email
*ElasticEmail.EmailsApi* | [**emailsByTransactionidStatusGet**](docs/EmailsApi.md#emailsByTransactionidStatusGet) | **GET** /emails/{transactionId}/status | Get Send Status
*ElasticEmail.EmailsApi* | [**emailsMerge-filePost**](docs/EmailsApi.md#emailsMerge-filePost) | **POST** /emails/merge-file | Send Email To A CSV File
*ElasticEmail.EmailsApi* | [**emailsPost**](docs/EmailsApi.md#emailsPost) | **POST** /emails | Send Bulk Email
*ElasticEmail.EmailsApi* | [**emailsTransactionalPost**](docs/EmailsApi.md#emailsTransactionalPost) | **POST** /emails/transactional | Send Transactional Email
*ElasticEmail.EmailsApi* | [**emailsTransactionalWith-attachmentsPost**](docs/EmailsApi.md#emailsTransactionalWith-attachmentsPost) | **POST** /emails/transactional/with-attachments | Send Transactional Email With Attachments
*ElasticEmail.EmailsApi* | [**emailsWith-attachmentsPost**](docs/EmailsApi.md#emailsWith-attachmentsPost) | **POST** /emails/with-attachments | Send Bulk Email With Attachments
*ElasticEmail.EventsApi* | [**eventsByTransactionidGet**](docs/EventsApi.md#eventsByTransactionidGet) | **GET** /events/{transactionId} | List Transaction Events
*ElasticEmail.EventsApi* | [**eventsChannelsByNameExportPost**](docs/EventsApi.md#eventsChannelsByNameExportPost) | **POST** /events/channels/{name}/export | Export Channel Events
*ElasticEmail.EventsApi* | [**eventsChannelsByNameGet**](docs/EventsApi.md#eventsChannelsByNameGet) | **GET** /events/channels/{name} | List Channel Events
*ElasticEmail.EventsApi* | [**eventsChannelsExportByIdStatusGet**](docs/EventsApi.md#eventsChannelsExportByIdStatusGet) | **GET** /events/channels/export/{id}/status | Get Channel Event Export Status
*ElasticEmail.EventsApi* | [**eventsExportByIdStatusGet**](docs/EventsApi.md#eventsExportByIdStatusGet) | **GET** /events/export/{id}/status | Get Event Export Status
*ElasticEmail.EventsApi* | [**eventsExportPost**](docs/EventsApi.md#eventsExportPost) | **POST** /events/export | Export Events
*ElasticEmail.EventsApi* | [**eventsGet**](docs/EventsApi.md#eventsGet) | **GET** /events | List Events
*ElasticEmail.EventsApi* | [**eventsMessagesByMsgidGet**](docs/EventsApi.md#eventsMessagesByMsgidGet) | **GET** /events/messages/{msgid} | Load Message Event History
*ElasticEmail.FilesApi* | [**filesByNameDelete**](docs/FilesApi.md#filesByNameDelete) | **DELETE** /files/{name} | Delete File
*ElasticEmail.FilesApi* | [**filesByNameGet**](docs/FilesApi.md#filesByNameGet) | **GET** /files/{name} | Download File
*ElasticEmail.FilesApi* | [**filesByNameInfoGet**](docs/FilesApi.md#filesByNameInfoGet) | **GET** /files/{name}/info | Load File Details
*ElasticEmail.FilesApi* | [**filesGet**](docs/FilesApi.md#filesGet) | **GET** /files | List Files
*ElasticEmail.FilesApi* | [**filesPost**](docs/FilesApi.md#filesPost) | **POST** /files | Upload File
*ElasticEmail.InboundRoutesApi* | [**inboundroutesByRouteidDelete**](docs/InboundRoutesApi.md#inboundroutesByRouteidDelete) | **DELETE** /inbound-routes/{routeId} | Delete Inbound Route
*ElasticEmail.InboundRoutesApi* | [**inboundroutesByRouteidGet**](docs/InboundRoutesApi.md#inboundroutesByRouteidGet) | **GET** /inbound-routes/{routeId} | Load Inbound Route
*ElasticEmail.InboundRoutesApi* | [**inboundroutesByRouteidPatch**](docs/InboundRoutesApi.md#inboundroutesByRouteidPatch) | **PATCH** /inbound-routes/{routeId} | Update Inbound Route
*ElasticEmail.InboundRoutesApi* | [**inboundroutesGet**](docs/InboundRoutesApi.md#inboundroutesGet) | **GET** /inbound-routes | List Inbound Routes
*ElasticEmail.InboundRoutesApi* | [**inboundroutesOrderPut**](docs/InboundRoutesApi.md#inboundroutesOrderPut) | **PUT** /inbound-routes/order | Change Inbound Route Order
*ElasticEmail.InboundRoutesApi* | [**inboundroutesPost**](docs/InboundRoutesApi.md#inboundroutesPost) | **POST** /inbound-routes | Add Inbound Route
*ElasticEmail.ListsApi* | [**listsByListnameContactsAllPost**](docs/ListsApi.md#listsByListnameContactsAllPost) | **POST** /lists/{listName}/contacts/all | Add All Contacts to List
*ElasticEmail.ListsApi* | [**listsByListnameContactsBy-rulePost**](docs/ListsApi.md#listsByListnameContactsBy-rulePost) | **POST** /lists/{listName}/contacts/by-rule | Add Contacts to List by Rule
*ElasticEmail.ListsApi* | [**listsByListnameContactsGet**](docs/ListsApi.md#listsByListnameContactsGet) | **GET** /lists/{listName}/contacts | List Contacts in List
*ElasticEmail.ListsApi* | [**listsByListnameContactsPost**](docs/ListsApi.md#listsByListnameContactsPost) | **POST** /lists/{listName}/contacts | Add Contacts to List
*ElasticEmail.ListsApi* | [**listsByListnameContactsRemoveAllPost**](docs/ListsApi.md#listsByListnameContactsRemoveAllPost) | **POST** /lists/{listName}/contacts/remove/all | Remove All Contacts from List
*ElasticEmail.ListsApi* | [**listsByListnameContactsRemoveBy-rulePost**](docs/ListsApi.md#listsByListnameContactsRemoveBy-rulePost) | **POST** /lists/{listName}/contacts/remove/by-rule | Remove Contacts from List by Rule
*ElasticEmail.ListsApi* | [**listsByListnameContactsRemovePost**](docs/ListsApi.md#listsByListnameContactsRemovePost) | **POST** /lists/{listName}/contacts/remove | Remove Contacts from List
*ElasticEmail.ListsApi* | [**listsByListnameDelete**](docs/ListsApi.md#listsByListnameDelete) | **DELETE** /lists/{listName} | Delete List
*ElasticEmail.ListsApi* | [**listsByListnameGet**](docs/ListsApi.md#listsByListnameGet) | **GET** /lists/{listName} | Get List
*ElasticEmail.ListsApi* | [**listsByListnamePatch**](docs/ListsApi.md#listsByListnamePatch) | **PATCH** /lists/{listName} | Update List
*ElasticEmail.ListsApi* | [**listsGet**](docs/ListsApi.md#listsGet) | **GET** /lists | List Lists
*ElasticEmail.ListsApi* | [**listsPost**](docs/ListsApi.md#listsPost) | **POST** /lists | Add List
*ElasticEmail.SecurityApi* | [**securityApikeysByNameDelete**](docs/SecurityApi.md#securityApikeysByNameDelete) | **DELETE** /security/apikeys/{name} | Delete API Key
*ElasticEmail.SecurityApi* | [**securityApikeysByNameGet**](docs/SecurityApi.md#securityApikeysByNameGet) | **GET** /security/apikeys/{name} | Load API Key
*ElasticEmail.SecurityApi* | [**securityApikeysByNamePatch**](docs/SecurityApi.md#securityApikeysByNamePatch) | **PATCH** /security/apikeys/{name} | Update API Key
*ElasticEmail.SecurityApi* | [**securityApikeysGet**](docs/SecurityApi.md#securityApikeysGet) | **GET** /security/apikeys | List API Keys
*ElasticEmail.SecurityApi* | [**securityApikeysPost**](docs/SecurityApi.md#securityApikeysPost) | **POST** /security/apikeys | Add API Key
*ElasticEmail.SecurityApi* | [**securitySmtpByNameDelete**](docs/SecurityApi.md#securitySmtpByNameDelete) | **DELETE** /security/smtp/{name} | Delete SMTP Credential
*ElasticEmail.SecurityApi* | [**securitySmtpByNameGet**](docs/SecurityApi.md#securitySmtpByNameGet) | **GET** /security/smtp/{name} | Load SMTP Credential
*ElasticEmail.SecurityApi* | [**securitySmtpByNamePatch**](docs/SecurityApi.md#securitySmtpByNamePatch) | **PATCH** /security/smtp/{name} | Update SMTP Credential
*ElasticEmail.SecurityApi* | [**securitySmtpGet**](docs/SecurityApi.md#securitySmtpGet) | **GET** /security/smtp | List SMTP Credentials
*ElasticEmail.SecurityApi* | [**securitySmtpPost**](docs/SecurityApi.md#securitySmtpPost) | **POST** /security/smtp | Add SMTP Credential
*ElasticEmail.SegmentsApi* | [**segmentsBySegmentnameDelete**](docs/SegmentsApi.md#segmentsBySegmentnameDelete) | **DELETE** /segments/{segmentName} | Delete Segment
*ElasticEmail.SegmentsApi* | [**segmentsBySegmentnameGet**](docs/SegmentsApi.md#segmentsBySegmentnameGet) | **GET** /segments/{segmentName} | Get Segment
*ElasticEmail.SegmentsApi* | [**segmentsBySegmentnamePatch**](docs/SegmentsApi.md#segmentsBySegmentnamePatch) | **PATCH** /segments/{segmentName} | Update Segment
*ElasticEmail.SegmentsApi* | [**segmentsGet**](docs/SegmentsApi.md#segmentsGet) | **GET** /segments | List Segments
*ElasticEmail.SegmentsApi* | [**segmentsPost**](docs/SegmentsApi.md#segmentsPost) | **POST** /segments | Add Segment
*ElasticEmail.StatisticsApi* | [**statisticsCampaignsByNameGet**](docs/StatisticsApi.md#statisticsCampaignsByNameGet) | **GET** /statistics/campaigns/{name} | Load Campaign Statistics
*ElasticEmail.StatisticsApi* | [**statisticsCampaignsGet**](docs/StatisticsApi.md#statisticsCampaignsGet) | **GET** /statistics/campaigns | List Campaign Statistics
*ElasticEmail.StatisticsApi* | [**statisticsChannelsByNameGet**](docs/StatisticsApi.md#statisticsChannelsByNameGet) | **GET** /statistics/channels/{name} | Load Channel Statistics
*ElasticEmail.StatisticsApi* | [**statisticsChannelsGet**](docs/StatisticsApi.md#statisticsChannelsGet) | **GET** /statistics/channels | List Channel Statistics
*ElasticEmail.StatisticsApi* | [**statisticsGet**](docs/StatisticsApi.md#statisticsGet) | **GET** /statistics | Load Account Statistics
*ElasticEmail.SubAccountsApi* | [**subaccountsByEmailCreditsPatch**](docs/SubAccountsApi.md#subaccountsByEmailCreditsPatch) | **PATCH** /subaccounts/{email}/credits | Change Subaccount Credits
*ElasticEmail.SubAccountsApi* | [**subaccountsByEmailDelete**](docs/SubAccountsApi.md#subaccountsByEmailDelete) | **DELETE** /subaccounts/{email} | Request Subaccount Deletion
*ElasticEmail.SubAccountsApi* | [**subaccountsByEmailGet**](docs/SubAccountsApi.md#subaccountsByEmailGet) | **GET** /subaccounts/{email} | Load Subaccount
*ElasticEmail.SubAccountsApi* | [**subaccountsByEmailSettingsEmailPatch**](docs/SubAccountsApi.md#subaccountsByEmailSettingsEmailPatch) | **PATCH** /subaccounts/{email}/settings/email | Update Subaccount Email Settings
*ElasticEmail.SubAccountsApi* | [**subaccountsGet**](docs/SubAccountsApi.md#subaccountsGet) | **GET** /subaccounts | List Subaccounts
*ElasticEmail.SubAccountsApi* | [**subaccountsPost**](docs/SubAccountsApi.md#subaccountsPost) | **POST** /subaccounts | Add Subaccount
*ElasticEmail.SuppressionsApi* | [**suppressionsBouncesGet**](docs/SuppressionsApi.md#suppressionsBouncesGet) | **GET** /suppressions/bounces | List Bounced Suppressions
*ElasticEmail.SuppressionsApi* | [**suppressionsBouncesImportPost**](docs/SuppressionsApi.md#suppressionsBouncesImportPost) | **POST** /suppressions/bounces/import | Import Bounced Suppressions
*ElasticEmail.SuppressionsApi* | [**suppressionsBouncesPost**](docs/SuppressionsApi.md#suppressionsBouncesPost) | **POST** /suppressions/bounces | Add Bounced Suppressions
*ElasticEmail.SuppressionsApi* | [**suppressionsByEmailDelete**](docs/SuppressionsApi.md#suppressionsByEmailDelete) | **DELETE** /suppressions/{email} | Delete Suppression
*ElasticEmail.SuppressionsApi* | [**suppressionsByEmailGet**](docs/SuppressionsApi.md#suppressionsByEmailGet) | **GET** /suppressions/{email} | Get Suppression
*ElasticEmail.SuppressionsApi* | [**suppressionsComplaintsGet**](docs/SuppressionsApi.md#suppressionsComplaintsGet) | **GET** /suppressions/complaints | List Complaint Suppressions
*ElasticEmail.SuppressionsApi* | [**suppressionsComplaintsImportPost**](docs/SuppressionsApi.md#suppressionsComplaintsImportPost) | **POST** /suppressions/complaints/import | Import Complaint Suppressions
*ElasticEmail.SuppressionsApi* | [**suppressionsComplaintsPost**](docs/SuppressionsApi.md#suppressionsComplaintsPost) | **POST** /suppressions/complaints | Add Complaint Suppressions
*ElasticEmail.SuppressionsApi* | [**suppressionsGet**](docs/SuppressionsApi.md#suppressionsGet) | **GET** /suppressions | List Suppressions
*ElasticEmail.SuppressionsApi* | [**suppressionsPost**](docs/SuppressionsApi.md#suppressionsPost) | **POST** /suppressions | Add Suppressions
*ElasticEmail.SuppressionsApi* | [**suppressionsUnsubscribesGet**](docs/SuppressionsApi.md#suppressionsUnsubscribesGet) | **GET** /suppressions/unsubscribes | List Unsubscribed Suppressions
*ElasticEmail.SuppressionsApi* | [**suppressionsUnsubscribesImportPost**](docs/SuppressionsApi.md#suppressionsUnsubscribesImportPost) | **POST** /suppressions/unsubscribes/import | Import Unsubscribed Suppressions
*ElasticEmail.SuppressionsApi* | [**suppressionsUnsubscribesPost**](docs/SuppressionsApi.md#suppressionsUnsubscribesPost) | **POST** /suppressions/unsubscribes | Add Unsubscribed Suppressions
*ElasticEmail.TemplatesApi* | [**templatesByTemplatenameDelete**](docs/TemplatesApi.md#templatesByTemplatenameDelete) | **DELETE** /templates/{templateName} | Delete Template
*ElasticEmail.TemplatesApi* | [**templatesByTemplatenameGet**](docs/TemplatesApi.md#templatesByTemplatenameGet) | **GET** /templates/{templateName} | Get Template
*ElasticEmail.TemplatesApi* | [**templatesByTemplatenamePut**](docs/TemplatesApi.md#templatesByTemplatenamePut) | **PUT** /templates/{templateName} | Update Template
*ElasticEmail.TemplatesApi* | [**templatesCategoriesListGet**](docs/TemplatesApi.md#templatesCategoriesListGet) | **GET** /templates/categories/list | List Templates by Category
*ElasticEmail.TemplatesApi* | [**templatesGet**](docs/TemplatesApi.md#templatesGet) | **GET** /templates | List Templates
*ElasticEmail.TemplatesApi* | [**templatesPost**](docs/TemplatesApi.md#templatesPost) | **POST** /templates | Add Template
*ElasticEmail.VerificationsApi* | [**verificationsByEmailDelete**](docs/VerificationsApi.md#verificationsByEmailDelete) | **DELETE** /verifications/{email} | Delete Email Verification
*ElasticEmail.VerificationsApi* | [**verificationsByEmailGet**](docs/VerificationsApi.md#verificationsByEmailGet) | **GET** /verifications/{email} | Get Email Verification
*ElasticEmail.VerificationsApi* | [**verificationsByEmailPost**](docs/VerificationsApi.md#verificationsByEmailPost) | **POST** /verifications/{email} | Verify Email
*ElasticEmail.VerificationsApi* | [**verificationsFilesByIdDelete**](docs/VerificationsApi.md#verificationsFilesByIdDelete) | **DELETE** /verifications/files/{id} | Delete Verification File
*ElasticEmail.VerificationsApi* | [**verificationsFilesByIdDownloadGet**](docs/VerificationsApi.md#verificationsFilesByIdDownloadGet) | **GET** /verifications/files/{id}/download | Get Verification File Download
*ElasticEmail.VerificationsApi* | [**verificationsFilesByIdGet**](docs/VerificationsApi.md#verificationsFilesByIdGet) | **GET** /verifications/files/{id} | Get Verification File
*ElasticEmail.VerificationsApi* | [**verificationsFilesByIdResultsGet**](docs/VerificationsApi.md#verificationsFilesByIdResultsGet) | **GET** /verifications/files/{id}/results | List Verification File Results
*ElasticEmail.VerificationsApi* | [**verificationsFilesByIdStartPost**](docs/VerificationsApi.md#verificationsFilesByIdStartPost) | **POST** /verifications/files/{id}/start | Start Verification File
*ElasticEmail.VerificationsApi* | [**verificationsFilesGet**](docs/VerificationsApi.md#verificationsFilesGet) | **GET** /verifications/files | List Verification Files
*ElasticEmail.VerificationsApi* | [**verificationsFilesPost**](docs/VerificationsApi.md#verificationsFilesPost) | **POST** /verifications/files | Upload Verification File
*ElasticEmail.VerificationsApi* | [**verificationsGet**](docs/VerificationsApi.md#verificationsGet) | **GET** /verifications | List Email Verifications
*ElasticEmail.WebhooksApi* | [**webhooksByWebhookidDelete**](docs/WebhooksApi.md#webhooksByWebhookidDelete) | **DELETE** /webhooks/{webhookId} | Delete Webhook
*ElasticEmail.WebhooksApi* | [**webhooksByWebhookidGet**](docs/WebhooksApi.md#webhooksByWebhookidGet) | **GET** /webhooks/{webhookId} | Load Webhook
*ElasticEmail.WebhooksApi* | [**webhooksByWebhookidPatch**](docs/WebhooksApi.md#webhooksByWebhookidPatch) | **PATCH** /webhooks/{webhookId} | Update Webhook
*ElasticEmail.WebhooksApi* | [**webhooksByWebhookidSecretRotatePost**](docs/WebhooksApi.md#webhooksByWebhookidSecretRotatePost) | **POST** /webhooks/{webhookId}/secret/rotate | Rotate Webhook Signing Secret
*ElasticEmail.WebhooksApi* | [**webhooksGet**](docs/WebhooksApi.md#webhooksGet) | **GET** /webhooks | List Webhooks
*ElasticEmail.WebhooksApi* | [**webhooksPost**](docs/WebhooksApi.md#webhooksPost) | **POST** /webhooks | Add Webhook


</details>
<!-- END GENERATED:api-reference -->

## Models

<!-- BEGIN GENERATED:models -->
<details>
<summary><strong>Show all 221 models</strong></summary>

 - [ElasticEmail.AccessLevel](docs/AccessLevel.md)
 - [ElasticEmail.Api5Actor](docs/Api5Actor.md)
 - [ElasticEmail.Api5AgentNote](docs/Api5AgentNote.md)
 - [ElasticEmail.Api5Blocker](docs/Api5Blocker.md)
 - [ElasticEmail.Api5DnsRecord](docs/Api5DnsRecord.md)
 - [ElasticEmail.Api5Envelope](docs/Api5Envelope.md)
 - [ElasticEmail.Api5Meta](docs/Api5Meta.md)
 - [ElasticEmail.Api5NextStep](docs/Api5NextStep.md)
 - [ElasticEmail.Api5Operation](docs/Api5Operation.md)
 - [ElasticEmail.Api5Page](docs/Api5Page.md)
 - [ElasticEmail.Api5Poll](docs/Api5Poll.md)
 - [ElasticEmail.Api5Problem](docs/Api5Problem.md)
 - [ElasticEmail.Api5RequestBody](docs/Api5RequestBody.md)
 - [ElasticEmail.Api5RequestPart](docs/Api5RequestPart.md)
 - [ElasticEmail.Api5State](docs/Api5State.md)
 - [ElasticEmail.ApiKeyChanges](docs/ApiKeyChanges.md)
 - [ElasticEmail.ApiKeyDetails](docs/ApiKeyDetails.md)
 - [ElasticEmail.ApiKeyDetailsApi5Envelope](docs/ApiKeyDetailsApi5Envelope.md)
 - [ElasticEmail.ApiKeyDetailsListApi5Envelope](docs/ApiKeyDetailsListApi5Envelope.md)
 - [ElasticEmail.ApiKeyPreset](docs/ApiKeyPreset.md)
 - [ElasticEmail.ApiKeyToAdd](docs/ApiKeyToAdd.md)
 - [ElasticEmail.BulkEmail](docs/BulkEmail.md)
 - [ElasticEmail.BulkEmailRecipient](docs/BulkEmailRecipient.md)
 - [ElasticEmail.CampaignContent](docs/CampaignContent.md)
 - [ElasticEmail.CampaignDeliveryOptimization](docs/CampaignDeliveryOptimization.md)
 - [ElasticEmail.CampaignDetails](docs/CampaignDetails.md)
 - [ElasticEmail.CampaignDetailsApi5Envelope](docs/CampaignDetailsApi5Envelope.md)
 - [ElasticEmail.CampaignDetailsListApi5Envelope](docs/CampaignDetailsListApi5Envelope.md)
 - [ElasticEmail.CampaignOptions](docs/CampaignOptions.md)
 - [ElasticEmail.CampaignRecipients](docs/CampaignRecipients.md)
 - [ElasticEmail.CampaignSplitOptimization](docs/CampaignSplitOptimization.md)
 - [ElasticEmail.CampaignSplitOptions](docs/CampaignSplitOptions.md)
 - [ElasticEmail.CampaignStatus](docs/CampaignStatus.md)
 - [ElasticEmail.CampaignToSave](docs/CampaignToSave.md)
 - [ElasticEmail.CampaignUtm](docs/CampaignUtm.md)
 - [ElasticEmail.ChannelStatisticsSummary](docs/ChannelStatisticsSummary.md)
 - [ElasticEmail.ChannelStatisticsSummaryApi5Envelope](docs/ChannelStatisticsSummaryApi5Envelope.md)
 - [ElasticEmail.ChannelStatisticsSummaryListApi5Envelope](docs/ChannelStatisticsSummaryListApi5Envelope.md)
 - [ElasticEmail.ConsentTracking](docs/ConsentTracking.md)
 - [ElasticEmail.ContactActivity](docs/ContactActivity.md)
 - [ElasticEmail.ContactAddOutcome](docs/ContactAddOutcome.md)
 - [ElasticEmail.ContactAddition](docs/ContactAddition.md)
 - [ElasticEmail.ContactAdditions](docs/ContactAdditions.md)
 - [ElasticEmail.ContactAdditionsApi5Envelope](docs/ContactAdditionsApi5Envelope.md)
 - [ElasticEmail.ContactChanges](docs/ContactChanges.md)
 - [ElasticEmail.ContactConsent](docs/ContactConsent.md)
 - [ElasticEmail.ContactCustomField](docs/ContactCustomField.md)
 - [ElasticEmail.ContactDeleteOutcome](docs/ContactDeleteOutcome.md)
 - [ElasticEmail.ContactDeletion](docs/ContactDeletion.md)
 - [ElasticEmail.ContactDeletions](docs/ContactDeletions.md)
 - [ElasticEmail.ContactDeletionsApi5Envelope](docs/ContactDeletionsApi5Envelope.md)
 - [ElasticEmail.ContactDetails](docs/ContactDetails.md)
 - [ElasticEmail.ContactDetailsApi5Envelope](docs/ContactDetailsApi5Envelope.md)
 - [ElasticEmail.ContactDetailsListApi5Envelope](docs/ContactDetailsListApi5Envelope.md)
 - [ElasticEmail.ContactExport](docs/ContactExport.md)
 - [ElasticEmail.ContactExportApi5Envelope](docs/ContactExportApi5Envelope.md)
 - [ElasticEmail.ContactExportCompressionFormat](docs/ContactExportCompressionFormat.md)
 - [ElasticEmail.ContactExportFileFormat](docs/ContactExportFileFormat.md)
 - [ElasticEmail.ContactExportStatus](docs/ContactExportStatus.md)
 - [ElasticEmail.ContactExportStatusApi5Envelope](docs/ContactExportStatusApi5Envelope.md)
 - [ElasticEmail.ContactHistoryEvent](docs/ContactHistoryEvent.md)
 - [ElasticEmail.ContactHistoryEventListApi5Envelope](docs/ContactHistoryEventListApi5Envelope.md)
 - [ElasticEmail.ContactHistoryEventType](docs/ContactHistoryEventType.md)
 - [ElasticEmail.ContactImport](docs/ContactImport.md)
 - [ElasticEmail.ContactImportApi5Envelope](docs/ContactImportApi5Envelope.md)
 - [ElasticEmail.ContactImportFromUrl](docs/ContactImportFromUrl.md)
 - [ElasticEmail.ContactSelectionByEmails](docs/ContactSelectionByEmails.md)
 - [ElasticEmail.ContactSelectionByRule](docs/ContactSelectionByRule.md)
 - [ElasticEmail.ContactSource](docs/ContactSource.md)
 - [ElasticEmail.ContactStatus](docs/ContactStatus.md)
 - [ElasticEmail.ContactToAdd](docs/ContactToAdd.md)
 - [ElasticEmail.ContactsDeleted](docs/ContactsDeleted.md)
 - [ElasticEmail.ContactsDeletedApi5Envelope](docs/ContactsDeletedApi5Envelope.md)
 - [ElasticEmail.ContactsToAdd](docs/ContactsToAdd.md)
 - [ElasticEmail.CreditChange](docs/CreditChange.md)
 - [ElasticEmail.DomainBounces](docs/DomainBounces.md)
 - [ElasticEmail.DomainCertificate](docs/DomainCertificate.md)
 - [ElasticEmail.DomainCertificateStatus](docs/DomainCertificateStatus.md)
 - [ElasticEmail.DomainDetails](docs/DomainDetails.md)
 - [ElasticEmail.DomainDetailsApi5Envelope](docs/DomainDetailsApi5Envelope.md)
 - [ElasticEmail.DomainDetailsListApi5Envelope](docs/DomainDetailsListApi5Envelope.md)
 - [ElasticEmail.DomainDkimRecord](docs/DomainDkimRecord.md)
 - [ElasticEmail.DomainDkimRecordApi5Envelope](docs/DomainDkimRecordApi5Envelope.md)
 - [ElasticEmail.DomainDnsChecks](docs/DomainDnsChecks.md)
 - [ElasticEmail.DomainRestriction](docs/DomainRestriction.md)
 - [ElasticEmail.DomainRestrictionApi5Envelope](docs/DomainRestrictionApi5Envelope.md)
 - [ElasticEmail.DomainToAdd](docs/DomainToAdd.md)
 - [ElasticEmail.DomainToUpdate](docs/DomainToUpdate.md)
 - [ElasticEmail.DomainTracking](docs/DomainTracking.md)
 - [ElasticEmail.DomainTrackingStatus](docs/DomainTrackingStatus.md)
 - [ElasticEmail.DomainTrackingType](docs/DomainTrackingType.md)
 - [ElasticEmail.EmailBodyPart](docs/EmailBodyPart.md)
 - [ElasticEmail.EmailBodyType](docs/EmailBodyType.md)
 - [ElasticEmail.EmailContent](docs/EmailContent.md)
 - [ElasticEmail.EmailEncoding](docs/EmailEncoding.md)
 - [ElasticEmail.EmailFailureReason](docs/EmailFailureReason.md)
 - [ElasticEmail.EmailHeader](docs/EmailHeader.md)
 - [ElasticEmail.EmailMergeField](docs/EmailMergeField.md)
 - [ElasticEmail.EmailMessage](docs/EmailMessage.md)
 - [ElasticEmail.EmailMessageApi5Envelope](docs/EmailMessageApi5Envelope.md)
 - [ElasticEmail.EmailMessageAttachment](docs/EmailMessageAttachment.md)
 - [ElasticEmail.EmailMessageStatus](docs/EmailMessageStatus.md)
 - [ElasticEmail.EmailOptions](docs/EmailOptions.md)
 - [ElasticEmail.EmailPredictedVerificationStatus](docs/EmailPredictedVerificationStatus.md)
 - [ElasticEmail.EmailRecipientFailure](docs/EmailRecipientFailure.md)
 - [ElasticEmail.EmailSendResult](docs/EmailSendResult.md)
 - [ElasticEmail.EmailSendResultApi5Envelope](docs/EmailSendResultApi5Envelope.md)
 - [ElasticEmail.EmailSettings](docs/EmailSettings.md)
 - [ElasticEmail.EmailSettingsChanges](docs/EmailSettingsChanges.md)
 - [ElasticEmail.EmailTransactionProgress](docs/EmailTransactionProgress.md)
 - [ElasticEmail.EmailTransactionRecipients](docs/EmailTransactionRecipients.md)
 - [ElasticEmail.EmailTransactionStatus](docs/EmailTransactionStatus.md)
 - [ElasticEmail.EmailTransactionStatusApi5Envelope](docs/EmailTransactionStatusApi5Envelope.md)
 - [ElasticEmail.EmailUtm](docs/EmailUtm.md)
 - [ElasticEmail.EmailVerification](docs/EmailVerification.md)
 - [ElasticEmail.EmailVerificationApi5Envelope](docs/EmailVerificationApi5Envelope.md)
 - [ElasticEmail.EmailVerificationListApi5Envelope](docs/EmailVerificationListApi5Envelope.md)
 - [ElasticEmail.EmailVerificationStatus](docs/EmailVerificationStatus.md)
 - [ElasticEmail.EmailsToSuppress](docs/EmailsToSuppress.md)
 - [ElasticEmail.EventDetails](docs/EventDetails.md)
 - [ElasticEmail.EventDetailsListApi5Envelope](docs/EventDetailsListApi5Envelope.md)
 - [ElasticEmail.EventExport](docs/EventExport.md)
 - [ElasticEmail.EventExportApi5Envelope](docs/EventExportApi5Envelope.md)
 - [ElasticEmail.EventExportCompressionFormat](docs/EventExportCompressionFormat.md)
 - [ElasticEmail.EventExportFileFormat](docs/EventExportFileFormat.md)
 - [ElasticEmail.EventExportStatus](docs/EventExportStatus.md)
 - [ElasticEmail.EventExportStatusApi5Envelope](docs/EventExportStatusApi5Envelope.md)
 - [ElasticEmail.EventHorizon](docs/EventHorizon.md)
 - [ElasticEmail.EventMessageCategory](docs/EventMessageCategory.md)
 - [ElasticEmail.EventOrderBy](docs/EventOrderBy.md)
 - [ElasticEmail.EventType](docs/EventType.md)
 - [ElasticEmail.InboundAction](docs/InboundAction.md)
 - [ElasticEmail.InboundFilterType](docs/InboundFilterType.md)
 - [ElasticEmail.InboundRouteChanges](docs/InboundRouteChanges.md)
 - [ElasticEmail.InboundRouteDetails](docs/InboundRouteDetails.md)
 - [ElasticEmail.InboundRouteDetailsApi5Envelope](docs/InboundRouteDetailsApi5Envelope.md)
 - [ElasticEmail.InboundRouteDetailsListApi5Envelope](docs/InboundRouteDetailsListApi5Envelope.md)
 - [ElasticEmail.InboundRouteOrder](docs/InboundRouteOrder.md)
 - [ElasticEmail.InboundRouteToAdd](docs/InboundRouteToAdd.md)
 - [ElasticEmail.ListChanges](docs/ListChanges.md)
 - [ElasticEmail.ListContactChange](docs/ListContactChange.md)
 - [ElasticEmail.ListContactChanges](docs/ListContactChanges.md)
 - [ElasticEmail.ListContactChangesApi5Envelope](docs/ListContactChangesApi5Envelope.md)
 - [ElasticEmail.ListContactEmails](docs/ListContactEmails.md)
 - [ElasticEmail.ListContactOutcome](docs/ListContactOutcome.md)
 - [ElasticEmail.ListContactRule](docs/ListContactRule.md)
 - [ElasticEmail.ListDetails](docs/ListDetails.md)
 - [ElasticEmail.ListDetailsApi5Envelope](docs/ListDetailsApi5Envelope.md)
 - [ElasticEmail.ListDetailsListApi5Envelope](docs/ListDetailsListApi5Envelope.md)
 - [ElasticEmail.ListToAdd](docs/ListToAdd.md)
 - [ElasticEmail.ListedTemplateScope](docs/ListedTemplateScope.md)
 - [ElasticEmail.MergeFileEmail](docs/MergeFileEmail.md)
 - [ElasticEmail.MessageEvent](docs/MessageEvent.md)
 - [ElasticEmail.MessageEventHistory](docs/MessageEventHistory.md)
 - [ElasticEmail.MessageEventHistoryApi5Envelope](docs/MessageEventHistoryApi5Envelope.md)
 - [ElasticEmail.NewApiKey](docs/NewApiKey.md)
 - [ElasticEmail.NewApiKeyApi5Envelope](docs/NewApiKeyApi5Envelope.md)
 - [ElasticEmail.NewSmtpCredential](docs/NewSmtpCredential.md)
 - [ElasticEmail.NewSmtpCredentialApi5Envelope](docs/NewSmtpCredentialApi5Envelope.md)
 - [ElasticEmail.SegmentChanges](docs/SegmentChanges.md)
 - [ElasticEmail.SegmentDetails](docs/SegmentDetails.md)
 - [ElasticEmail.SegmentDetailsApi5Envelope](docs/SegmentDetailsApi5Envelope.md)
 - [ElasticEmail.SegmentDetailsListApi5Envelope](docs/SegmentDetailsListApi5Envelope.md)
 - [ElasticEmail.SegmentToAdd](docs/SegmentToAdd.md)
 - [ElasticEmail.SmtpCredentialChanges](docs/SmtpCredentialChanges.md)
 - [ElasticEmail.SmtpCredentialDetails](docs/SmtpCredentialDetails.md)
 - [ElasticEmail.SmtpCredentialDetailsApi5Envelope](docs/SmtpCredentialDetailsApi5Envelope.md)
 - [ElasticEmail.SmtpCredentialDetailsListApi5Envelope](docs/SmtpCredentialDetailsListApi5Envelope.md)
 - [ElasticEmail.SmtpCredentialToAdd](docs/SmtpCredentialToAdd.md)
 - [ElasticEmail.StatisticsSummary](docs/StatisticsSummary.md)
 - [ElasticEmail.StatisticsSummaryApi5Envelope](docs/StatisticsSummaryApi5Envelope.md)
 - [ElasticEmail.StoredFile](docs/StoredFile.md)
 - [ElasticEmail.StoredFileApi5Envelope](docs/StoredFileApi5Envelope.md)
 - [ElasticEmail.StoredFileListApi5Envelope](docs/StoredFileListApi5Envelope.md)
 - [ElasticEmail.SubaccountCreated](docs/SubaccountCreated.md)
 - [ElasticEmail.SubaccountCreatedApi5Envelope](docs/SubaccountCreatedApi5Envelope.md)
 - [ElasticEmail.SubaccountDetails](docs/SubaccountDetails.md)
 - [ElasticEmail.SubaccountDetailsApi5Envelope](docs/SubaccountDetailsApi5Envelope.md)
 - [ElasticEmail.SubaccountDetailsListApi5Envelope](docs/SubaccountDetailsListApi5Envelope.md)
 - [ElasticEmail.SubaccountStatus](docs/SubaccountStatus.md)
 - [ElasticEmail.SubaccountToAdd](docs/SubaccountToAdd.md)
 - [ElasticEmail.Suppression](docs/Suppression.md)
 - [ElasticEmail.SuppressionApi5Envelope](docs/SuppressionApi5Envelope.md)
 - [ElasticEmail.SuppressionImport](docs/SuppressionImport.md)
 - [ElasticEmail.SuppressionImportApi5Envelope](docs/SuppressionImportApi5Envelope.md)
 - [ElasticEmail.SuppressionListApi5Envelope](docs/SuppressionListApi5Envelope.md)
 - [ElasticEmail.SuppressionType](docs/SuppressionType.md)
 - [ElasticEmail.SuppressionsAdded](docs/SuppressionsAdded.md)
 - [ElasticEmail.SuppressionsAddedApi5Envelope](docs/SuppressionsAddedApi5Envelope.md)
 - [ElasticEmail.SuppressionsToAdd](docs/SuppressionsToAdd.md)
 - [ElasticEmail.TemplateBodyPart](docs/TemplateBodyPart.md)
 - [ElasticEmail.TemplateBodyType](docs/TemplateBodyType.md)
 - [ElasticEmail.TemplateCategoryItem](docs/TemplateCategoryItem.md)
 - [ElasticEmail.TemplateCategoryItemListApi5Envelope](docs/TemplateCategoryItemListApi5Envelope.md)
 - [ElasticEmail.TemplateDetails](docs/TemplateDetails.md)
 - [ElasticEmail.TemplateDetailsApi5Envelope](docs/TemplateDetailsApi5Envelope.md)
 - [ElasticEmail.TemplateDetailsListApi5Envelope](docs/TemplateDetailsListApi5Envelope.md)
 - [ElasticEmail.TemplateListCategory](docs/TemplateListCategory.md)
 - [ElasticEmail.TemplateScope](docs/TemplateScope.md)
 - [ElasticEmail.TemplateToSave](docs/TemplateToSave.md)
 - [ElasticEmail.TemplateType](docs/TemplateType.md)
 - [ElasticEmail.TransactionalEmail](docs/TransactionalEmail.md)
 - [ElasticEmail.TransactionalEmailRecipients](docs/TransactionalEmailRecipients.md)
 - [ElasticEmail.VerificationFile](docs/VerificationFile.md)
 - [ElasticEmail.VerificationFileApi5Envelope](docs/VerificationFileApi5Envelope.md)
 - [ElasticEmail.VerificationFileDownload](docs/VerificationFileDownload.md)
 - [ElasticEmail.VerificationFileDownloadApi5Envelope](docs/VerificationFileDownloadApi5Envelope.md)
 - [ElasticEmail.VerificationFileListApi5Envelope](docs/VerificationFileListApi5Envelope.md)
 - [ElasticEmail.VerificationFileStart](docs/VerificationFileStart.md)
 - [ElasticEmail.VerificationFileStartApi5Envelope](docs/VerificationFileStartApi5Envelope.md)
 - [ElasticEmail.VerificationFileState](docs/VerificationFileState.md)
 - [ElasticEmail.VerificationFileUpload](docs/VerificationFileUpload.md)
 - [ElasticEmail.WebhookChanges](docs/WebhookChanges.md)
 - [ElasticEmail.WebhookDelivery](docs/WebhookDelivery.md)
 - [ElasticEmail.WebhookDetails](docs/WebhookDetails.md)
 - [ElasticEmail.WebhookDetailsApi5Envelope](docs/WebhookDetailsApi5Envelope.md)
 - [ElasticEmail.WebhookDetailsListApi5Envelope](docs/WebhookDetailsListApi5Envelope.md)
 - [ElasticEmail.WebhookEventChanges](docs/WebhookEventChanges.md)
 - [ElasticEmail.WebhookEvents](docs/WebhookEvents.md)
 - [ElasticEmail.WebhookEventsToAdd](docs/WebhookEventsToAdd.md)
 - [ElasticEmail.WebhookToAdd](docs/WebhookToAdd.md)

</details>
<!-- END GENERATED:models -->

## Tests

The generated test suite uses [Mocha](https://mochajs.org) and lives in [`test/`](test):

```bash
npm install
npm test
```

## Versioning

<!-- BEGIN GENERATED:versioning -->
The SDK follows the Elastic Email API v5. Package versions are listed on [npm](https://www.npmjs.com/package/@elasticemail/elasticemail-client?activeTab=versions) and release notes in [GitHub Releases](https://github.com/ElasticEmail/elasticemail-js/releases).

<details>
<summary>Build details</summary>

- API version: 5.0.0
- SDK version: 5.0.0
- Generator version: 7.27.0
- Build package: `org.openapitools.codegen.languages.JavascriptClientCodegen`

</details>
<!-- END GENERATED:versioning -->

## Contributing

<!-- BEGIN GENERATED:contributing -->
Contributions are welcome! Most of this SDK is generated from the Elastic Email OpenAPI specification, so please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

- 🐛 [Report a bug](https://github.com/ElasticEmail/elasticemail-js/issues/new?template=bug_report.md)
- 💡 [Request a feature](https://github.com/ElasticEmail/elasticemail-js/issues/new?template=feature_request.md)
- 🔒 [Report a security issue](SECURITY.md)

This project follows the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md).
<!-- END GENERATED:contributing -->

## Support

<!-- BEGIN GENERATED:support -->
> [!IMPORTANT]
> The fastest way to get help is the **chat widget on [elasticemail.com](https://elasticemail.com)**. Our support team can help with your account, sending, deliverability and API questions.

- 💬 [Chat with support on elasticemail.com](https://elasticemail.com) (preferred)
- 📚 [API documentation](https://docs.elasticemail.com/docs/api-reference/v5)
- 🧪 [Examples repository](https://github.com/ElasticEmail/elasticemail-examples)
- 🐛 [GitHub issues](https://github.com/ElasticEmail/elasticemail-js/issues), for bugs in this SDK only
<!-- END GENERATED:support -->

## License

<!-- BEGIN GENERATED:license -->
Released under the [MIT License](LICENSE). Copyright © 2021–2026 Elastic Email.
<!-- END GENERATED:license -->
