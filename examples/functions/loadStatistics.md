# Load Statistics

This guide will walk you through steps of loading basic delivery statistics from your account using the NodeJS library. 

*Required Access Level: ViewReports*

## What statistics are returned?
When using Elastic Email you send emails to your contacts from that we create some statistics reports for you eg. number of emails sent, number of delivered messages, number of bounced messages, number of unsubscribed messages etc.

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

Create an instance of StatisticsApi that will be used to get basic send statistics.

```javascript
const statisticsApi = new ElasticEmail.StatisticsApi();
```

First you need to specify a date range:
- from date
- to date – optional

> Find out more by checking our API's documentation: https://docs.elasticemail.com/docs/api-reference/v5/statistics/load-account-statistics

```javascript
const fromDate = new Date('2026-11-01T00:00:00Z').toJSON();
const toDate = new Date('2026-11-30T00:00:00Z').toJSON();
const options = {
    to: toDate // optional
};
```

Create a callback function that will be called when response comes back.

In case of error it will display the HTTP status and the error `code`, otherwise it will display the date range and the main counters.

```javascript
const callback = (error, data, response) => {
    if (error) {
        console.error(`Elastic Email API error ${error.status}: ${error.response?.body?.code}`);
    } else {
        console.log('Statistics from 2026-11-01 to 2026-11-30');
        console.log(`Recipients: ${data.data.Recipients}`);
        console.log(`Delivered: ${data.data.Delivered}`);
        console.log(`Opened: ${data.data.Opened}`);
        console.log(`Clicked: ${data.data.Clicked}`);
        console.log(`Bounced: ${data.data.Bounced}`);
        console.log(`Unsubscribed: ${data.data.Unsubscribed}`);
    }
};
```

And finally, call `statisticsGet` method from the API to fetch statistics: 

```javascript
statisticsApi.statisticsGet(fromDate, options, callback); 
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

const statisticsApi = new ElasticEmail.StatisticsApi();
const fromDate = new Date('2026-11-01T00:00:00Z').toJSON();
const toDate = new Date('2026-11-30T00:00:00Z').toJSON();
const options = {
    to: toDate // optional
};

const callback = (error, data, response) => {
    if (error) {
        console.error(`Elastic Email API error ${error.status}: ${error.response?.body?.code}`);
    } else {
        console.log('Statistics from 2026-11-01 to 2026-11-30');
        console.log(`Recipients: ${data.data.Recipients}`);
        console.log(`Delivered: ${data.data.Delivered}`);
        console.log(`Opened: ${data.data.Opened}`);
        console.log(`Clicked: ${data.data.Clicked}`);
        console.log(`Bounced: ${data.data.Bounced}`);
        console.log(`Unsubscribed: ${data.data.Unsubscribed}`);
    }
};
statisticsApi.statisticsGet(fromDate, options, callback); 
```

## Run the code
Set your API key in the environment, then run the file:
```
export ELASTICEMAIL_API_KEY=...
node snippet.js
```
