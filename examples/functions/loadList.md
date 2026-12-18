# Load List

This guide will walk you through the process of loading details about contacts list on your account using the NodeJS library. 

*Required Access Level: ViewContacts*

## What's a list?
When using Elastic Email, you send emails to contacts – recipients who receive your emails. Contacts can be grouped by created segments or lists. Segments add contacts automatically when specfied conditions are met, and contacts on lists are managed manually.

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

Create an instance of ListsApi that will be used to load a list.

```javascript
const listsApi = new ElasticEmail.ListsApi();
```

The only thing needed is a list name.

> Find out more by checking our API's documentation: https://docs.elasticemail.com/docs/api-reference/v5/lists/get-list

```javascript
const listName = 'Best contacts';
```

Create a callback function that will be called when response comes back.

In case of error it will display the HTTP status and the error `code`, otherwise it will display a success message and `Name` and `PublicListID`. Other fields returned are: `DateAdded` and `AllowUnsubscribe`.

```javascript
const callback = (error, data, response) => {
    if (error) {
        console.error(`Elastic Email API error ${error.status}: ${error.response?.body?.code}`);
    } else {
        console.log('API called successfully.');
        console.log('List loaded', data.data.Name);
        console.log('PublicListID', data.data.PublicListID);
    }
};
```

And finally, call `listsByListnameGet` method from the API to load list details: 

```javascript
listsApi.listsByListnameGet(listName, {}, callback);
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


const listsApi = new ElasticEmail.ListsApi();
const listName = 'Best contacts';

const callback = (error, data, response) => {
    if (error) {
        console.error(`Elastic Email API error ${error.status}: ${error.response?.body?.code}`);
    } else {
        console.log('API called successfully.');
        console.log('List loaded', data.data.Name);
        console.log('PublicListID', data.data.PublicListID);
    }
};
listsApi.listsByListnameGet(listName, {}, callback);
```

## Run the code
Set your API key in the environment, then run the file:
```
export ELASTICEMAIL_API_KEY=...
node snippet.js
```
