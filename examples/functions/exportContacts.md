# Export Contacts

This guide will walk you through the process of exporting selected contacts to downloadable file using the NodeJS library. 

*Required Access Level: Export*

## What's a contact?
When using Elastic Email, you send emails to contacts – recipients who receive your emails. Contacts can be grouped by created segments or lists.

## Preparation
It's NodeJS code, so make sure you have it installed or download it here: https://nodejs.org/en/download/

Create a new JavaScript file `snippet.js` and open it in editor of your preference eg. Visual Studio Code (https://code.visualstudio.com/)

## Let's dig into the code

Put the below code to your file.

Load library using below line:

```javascript
const ElasticEmail = require('@elasticemail/elasticemail-client');
```

Get client instance:

```javascript
const client = ElasticEmail.ApiClient.instance;
```

Read your API key from the `ELASTICEMAIL_API_KEY` environment variable and stop with a clear message if it isn't set (remember to check a required access level):

```javascript
if (!process.env.ELASTICEMAIL_API_KEY) {
    console.error('Set the ELASTICEMAIL_API_KEY environment variable to your Elastic Email API key.');
    process.exit(1);
}
const apikey = client.authentications['apikey'];
apikey.apiKey = process.env.ELASTICEMAIL_API_KEY;
```

In this example we will export contacts to a CSV file.

Create an instance of ContactsApi that will be used to export contacts.

```javascript
const contactsApi = new ElasticEmail.ContactsApi();
```

Select contacts to export by providing an array of emails (at most 1000) in `Emails`.

Create an options object:
- fileFormat - specify format in which file should be created, options are: "Csv" "Xml" "Json".
- fileName - you can specify file name of your choice

Other options:
- compressionFormat - "None" "Zip"

To export contacts matching a query, eg. `Status = Engaged`, use `contactsExportByRulePost` instead, and `contactsExportAllPost` to export all contacts.

> Find out more by checking our API's documentation: https://docs.elasticemail.com/docs/api-reference/v5/contacts/export-contacts

```javascript
const contacts = {
    Emails: ["johnsmith@domain.com"]
};
const options = {
    fileFormat: 'Csv',
    fileName: 'exported.csv'
};
```

Create a callback function that will be called when response comes back.

In case of error it will display the HTTP status and the error `code`, otherwise it will display a success messages and link to a file.

```javascript
const callback = (error, data, response) => {
    if (error) {
        console.error(`Elastic Email API error ${error.status}: ${error.response?.body?.code}`);
    } else {
        console.log('API called successfully.');
        console.log('Contacts exported');
        console.log('Link', data.data.DownloadUrl);
    }
};
```

And finally, call `contactsExportPost` method from the API to export contacts: 

```javascript
contactsApi.contactsExportPost(contacts, options, callback);
```


## The whole code to copy and paste:

```javascript
const ElasticEmail = require('@elasticemail/elasticemail-client');

const client = ElasticEmail.ApiClient.instance;

if (!process.env.ELASTICEMAIL_API_KEY) {
    console.error('Set the ELASTICEMAIL_API_KEY environment variable to your Elastic Email API key.');
    process.exit(1);
}
const apikey = client.authentications['apikey'];
apikey.apiKey = process.env.ELASTICEMAIL_API_KEY;

const contactsApi = new ElasticEmail.ContactsApi()
const contacts = {
    Emails: ["johnsmith@domain.com"]
};
const options = {
    fileFormat: 'Csv',
    fileName: 'exported.csv'
};

const callback = (error, data, response) => {
    if (error) {
        console.error(`Elastic Email API error ${error.status}: ${error.response?.body?.code}`);
    } else {
        console.log('API called successfully.');
        console.log('Contacts exported');
        console.log('Link', data.data.DownloadUrl);
    }
};
contactsApi.contactsExportPost(contacts, options, callback);
```

## Run the code
Set your API key in the environment, then run the file:
```
export ELASTICEMAIL_API_KEY=...
node snippet.js
```
