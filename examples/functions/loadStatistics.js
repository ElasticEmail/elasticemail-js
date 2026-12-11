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

/**
 * Load statistics
 * Example api call that loads basic statistics.
 */

const statisticsApi = new ElasticEmail.StatisticsApi();
const fromDate = new Date('2026-11-01T00:00:00Z').toJSON();
const toDate = new Date('2026-11-30T00:00:00Z').toJSON();
const options = {
    to: toDate // optional
};

const callback = (error, data, response) => {
    if (error) {
        console.error(error);
    } else {
        console.log('Statistics from 2026-11-01 to 2026-11-30');
        console.log(`Recipients: ${data.Recipients}`);
        console.log(`Delivered: ${data.Delivered}`);
        console.log(`Opened: ${data.Opened}`);
        console.log(`Clicked: ${data.Clicked}`);
        console.log(`Bounced: ${data.Bounced}`);
        console.log(`Unsubscribed: ${data.Unsubscribed}`);
    }
};
statisticsApi.statisticsGet(fromDate, options, callback); 
