# Add Campaign

This guide will walk you through the process of creating your first campaign using the NodeJS library. 

*Required Access Level: ModifyCampaigns*

## What's a campaign?
When using Elastic Email, when you send an email to any group of contacts we call that a "campaign".

To send a campaign you need a template (which becomes the email body itself) and you need contacts (the recipients who receive the email).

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

Create an instance of CampaignsApi that will be used to create a campaign.

```javascript
const campaignsApi = new ElasticEmail.CampaignsApi()
```


Create an example campaign object:
- Name: defines campaign name by which you can identify it later
- Recipients: define your audience
- Conent: define your message details
- Status: define status in which campaign should be created

> Find out more by checking our API's documentation: https://docs.elasticemail.com/docs/api-reference/v5/campaigns/add-campaign

Send will be triggered immediately or postponed, depending on given options. 
Because we define `Status` as `Draft`, so in this case it will be postponed and campaign will be added to drafts.


```javascript
const campaign = {
    Name: 'hello campaign',
    Recipients: {
        ListNames: ["my list name"],
        SegmentNames: null,
    },
    Content: [{
        From: 'myemail@domain.com',
        ReplyTo: 'myemail@domain.com',
        TemplateName: "hello_template",
        Subject: 'Hello'
    }],
    Status: "Draft"
};
```

Create a callback function that will be called when response comes back.

In case of error it will display the HTTP status and the error `code`, otherwise it will display a success message and chosen details about newly created campaign.

```javascript
const callback = (error, data, response) => {
    if (error) {
        console.error(`Elastic Email API error ${error.status}: ${error.response?.body?.code}`);
    } else {
        console.log('API called successfully.');
        console.log('Campaign name', data.data.Name);
        console.log('Campaign status', data.data.Status);
    }
};
```

And finally, call `campaignsPost` method from the API to create a campaign: 

```javascript
campaignsApi.campaignsPost(campaign, {}, callback);
```


## The whole code to copy and paste:

```javascript
/* Initialization */
const ElasticEmail = require('@elasticemail/elasticemail-client');

const client = ElasticEmail.ApiClient.instance;

/* Read your API key from the ELASTICEMAIL_API_KEY environment variable */
if (!process.env.ELASTICEMAIL_API_KEY) {
    console.error('Set the ELASTICEMAIL_API_KEY environment variable to your Elastic Email API key.');
    process.exit(1);
}
const apikey = client.authentications['apikey'];
apikey.apiKey = process.env.ELASTICEMAIL_API_KEY;

const campaignsApi = new ElasticEmail.CampaignsApi()

const campaign = {
    Name: 'hello campaign',
    Recipients: {
        ListNames: ["my list name"],
        SegmentNames: null,
    },
    Content: [{
        From: 'myemail@domain.com',
        ReplyTo: 'myemail@domain.com',
        TemplateName: "hello_template",
        Subject: 'Hello'
    }],
    Status: "Draft"
};

const callback = (error, data, response) => {
    if (error) {
        console.error(`Elastic Email API error ${error.status}: ${error.response?.body?.code}`);
    } else {
        console.log('API called successfully.');
        console.log('Campaign name', data.data.Name);
        console.log('Campaign status', data.data.Status);
    }
};
campaignsApi.campaignsPost(campaign, {}, callback);
```

## Run the code
Set your API key in the environment, then run the file:
```
export ELASTICEMAIL_API_KEY=...
node snippet.js
```
