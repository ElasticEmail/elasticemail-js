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
 * Add contacts
 * Example api call that adds new contacts.
 * Pass array with contact details to add up to 1000 contacts.
 * Give list names in ListNames, or leave it out to add the contacts to no list.
 */

const contactsApi = new ElasticEmail.ContactsApi();
const contacts = {
    Contacts: [{
        Email: "johnsmith@domain.com",
        FirstName: "John",
        LastName: "Smith"
    }],
    ListNames: ["New list"]
};

const callback = (error, data, response) => {
    if (error) {
        console.error(`Elastic Email API error ${error.status}: ${error.response?.body?.code}`);
    } else {
        console.log('API called successfully.');
        console.log('Contacts added.');
    }
};
contactsApi.contactsPost(contacts, {}, callback);
