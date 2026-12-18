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
 * Load campaigns stats
 * Example api call that loads a list of your campaigns' stats.
 */
const statisticsApi = new ElasticEmail.StatisticsApi();
const pageinationOptions = {
    limit: 50,
    offset: 0,
};
const callback = (error, data, response) => {
    if (error) {
        console.error(`Elastic Email API error ${error.status}: ${error.response?.body?.code}`);
    } else {
        console.log('API called successfully.');
        data.data.forEach((campaign) => {
            console.log(JSON.stringify(campaign));
        });
    }
};
statisticsApi.statisticsCampaignsGet(pageinationOptions, callback);
