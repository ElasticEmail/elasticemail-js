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
 * Export contacts
 * Example api call that exports selected contacts to downloadable file.
 * Emails: [mail@contact.com,mail1@contact.com,mail2@contact.com] – Array of contact emails, at most 1000
 * Options:
 * fileFormat: "Csv" "Xml" "Json" – Format of the exported file
 * compressionFormat: "None" "Zip"
 * fileName=filename.txt – Name of your file including extension.
 * To export by a query use contactsExportByRulePost, to export everything contactsExportAllPost.
 */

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
