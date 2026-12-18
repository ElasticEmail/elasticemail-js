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
 * Load list
 * Example api call that loads given contacts list.
 */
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
