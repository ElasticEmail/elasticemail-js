# Upload Contacts

This guide will walk you through the process of adding new contacts to your account, by uploading them from a CSV file, using the NodeJS library. 

*Required Access Level: ModifyContacts*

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

In this example we will load a CSV file that contains a list of contacts.

We will use built-in `fs` api for handling files in NodeJS.

```javascript
const fs = require('fs');
```

Create an instance of ContactsApi that will be used to upload contacts.

```javascript
const contactsApi = new ElasticEmail.ContactsApi();
```

Read the file's data. It's sent as the whole request body.

```javascript
const fileData = fs.readFileSync('./files/contacts.csv');
```

The simplest CSV file requires only one column `Email`, eg.:

```
Email
john@johnsmith.com
```

> Find out more by checking our API's documentation: https://docs.elasticemail.com/docs/api-reference/v5/contacts/import-contacts

Create an options object where we will pass the file's encoding, its name and optionaly a list name to which contacts should be added, otherwise contacts won't be added to any list.

```javascript
const options = {
    listName: "New list",
    encodingName: 'utf-8',
    contentDisposition: 'attachment; filename="contacts.csv"',
};
```

Create a callback function that will be called when response comes back.

In case of error it will display the HTTP status and the error `code`, otherwise it will display a success message.

```javascript
const callback = (error, data, response) => {
    if (error) {
        console.error(`Elastic Email API error ${error.status}: ${error.response?.body?.code}`);
    } else {
        console.log('API called successfully.');
        console.log('Contacts added.');
    }
};
```

And finally, call `contactsImportPost` method from the API to upload contacts: 

```javascript
contactsApi.contactsImportPost(fileData, options, callback);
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

const fs = require('fs');
const contactsApi = new ElasticEmail.ContactsApi()

const fileData = fs.readFileSync('./files/contacts.csv');

const options = {
    listName: "New list",
    encodingName: 'utf-8',
    contentDisposition: 'attachment; filename="contacts.csv"',
};


const callback = (error, data, response) => {
    if (error) {
        console.error(`Elastic Email API error ${error.status}: ${error.response?.body?.code}`);
    } else {
        console.log('API called successfully.');
        console.log('Contacts added.');
    }
};
contactsApi.contactsImportPost(fileData, options, callback);
```

## Run the code
Set your API key in the environment, then run the file:
```
export ELASTICEMAIL_API_KEY=...
node snippet.js
```
