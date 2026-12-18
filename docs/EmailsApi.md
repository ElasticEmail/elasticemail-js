# ElasticEmail.EmailsApi

All URIs are relative to *https://api.elasticemail.com/v5*

Method | HTTP request | Description
------------- | ------------- | -------------
[**emailsByMessageidViewGet**](EmailsApi.md#emailsByMessageidViewGet) | **GET** /emails/{messageId}/view | View Email
[**emailsByTransactionidStatusGet**](EmailsApi.md#emailsByTransactionidStatusGet) | **GET** /emails/{transactionId}/status | Get Send Status
[**emailsMergeFilePost**](EmailsApi.md#emailsMergeFilePost) | **POST** /emails/merge-file | Send Email To A CSV File
[**emailsPost**](EmailsApi.md#emailsPost) | **POST** /emails | Send Bulk Email
[**emailsTransactionalPost**](EmailsApi.md#emailsTransactionalPost) | **POST** /emails/transactional | Send Transactional Email
[**emailsTransactionalWithAttachmentsPost**](EmailsApi.md#emailsTransactionalWithAttachmentsPost) | **POST** /emails/transactional/with-attachments | Send Transactional Email With Attachments
[**emailsWithAttachmentsPost**](EmailsApi.md#emailsWithAttachmentsPost) | **POST** /emails/with-attachments | Send Bulk Email With Attachments



## emailsByMessageidViewGet

> EmailMessageApi5Envelope emailsByMessageidViewGet(messageId, opts)

View Email

Returns one sent email: its content, the files it carried and what happened to it. The content of older emails is no longer kept. Required Access Level: ViewReports

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.EmailsApi();
let messageId = "messageId_example"; // String | The email's message id, as a single-recipient send or the status operation returns it.
let opts = {
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.emailsByMessageidViewGet(messageId, opts, (error, data, response) => {
  if (error) {
    console.error(error);
  } else {
    console.log('API called successfully. Returned data: ' + data);
  }
});
```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **messageId** | **String**| The email&#39;s message id, as a single-recipient send or the status operation returns it. | 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**EmailMessageApi5Envelope**](EmailMessageApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## emailsByTransactionidStatusGet

> EmailTransactionStatusApi5Envelope emailsByTransactionidStatusGet(transactionId, opts)

Get Send Status

Says what has happened to a send: how far it has got, how many emails were delivered, and which recipients were not delivered and why. While the send is still going, the response&#39;s poll says when to ask again. Required Access Level: ViewReports

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.EmailsApi();
let transactionId = "transactionId_example"; // String | The TransactionId the send returned.
let opts = {
  'includeRecipients': false, // Boolean | Whether to list the addresses behind each count.
  'includeMessageIds': false, // Boolean | Whether to list the message id of every email in the send.
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.emailsByTransactionidStatusGet(transactionId, opts, (error, data, response) => {
  if (error) {
    console.error(error);
  } else {
    console.log('API called successfully. Returned data: ' + data);
  }
});
```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **transactionId** | **String**| The TransactionId the send returned. | 
 **includeRecipients** | **Boolean**| Whether to list the addresses behind each count. | [optional] [default to false]
 **includeMessageIds** | **Boolean**| Whether to list the message id of every email in the send. | [optional] [default to false]
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**EmailTransactionStatusApi5Envelope**](EmailTransactionStatusApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## emailsMergeFilePost

> EmailSendResultApi5Envelope emailsMergeFilePost(message, files, opts)

Send Email To A CSV File

Sends the email separately to each recipient listed in a CSV file sent with the request, each copy merged with the fields of the recipient&#39;s row. The CSV is the &#39;files&#39; part whose file name the message gives as MergeFileName; any other files are attached. The response says the send was accepted; follow its poll to learn whether it was delivered. Send the request as multipart/form-data, not JSON: first a &#39;message&#39; part holding the JSON metadata, then one &#39;files&#39; part per file, carrying the file&#39;s raw bytes rather than base64. Required Access Level: SendHttp

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.EmailsApi();
let message = new ElasticEmail.MergeFileEmail(); // MergeFileEmail | 
let files = ["null"]; // [File] | The CSV of recipients, then any files to attach, one part per file, each with a file name.
let opts = {
  'idempotencyKey': "6f1c2a7e-3b4d-4e8f-9a1b-2c3d4e5f6a7b", // String | Makes a retry of this request safe. A repeated request with the same key and the same body gets the stored response of the first one and is not executed again. Generate a new key, e.g. a UUID v4, for each request and reuse it only to retry that request. Keys are scoped to the account and kept for 24 hours after the first request.
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.emailsMergeFilePost(message, files, opts, (error, data, response) => {
  if (error) {
    console.error(error);
  } else {
    console.log('API called successfully. Returned data: ' + data);
  }
});
```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **message** | [**MergeFileEmail**](MergeFileEmail.md)|  | 
 **files** | **[File]**| The CSV of recipients, then any files to attach, one part per file, each with a file name. | 
 **idempotencyKey** | **String**| Makes a retry of this request safe. A repeated request with the same key and the same body gets the stored response of the first one and is not executed again. Generate a new key, e.g. a UUID v4, for each request and reuse it only to retry that request. Keys are scoped to the account and kept for 24 hours after the first request. | [optional] 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**EmailSendResultApi5Envelope**](EmailSendResultApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: multipart/form-data
- **Accept**: application/json, application/problem+json


## emailsPost

> EmailSendResultApi5Envelope emailsPost(bulkEmail, opts)

Send Bulk Email

Sends the email separately to each recipient, each copy merged with that recipient&#39;s fields. The response says the send was accepted; follow its poll to learn whether it was delivered. To attach files sent with the request, use /emails/with-attachments, which takes the same message as multipart/form-data. Required Access Level: SendHttp

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.EmailsApi();
let bulkEmail = new ElasticEmail.BulkEmail(); // BulkEmail | The email to send.
let opts = {
  'idempotencyKey': "6f1c2a7e-3b4d-4e8f-9a1b-2c3d4e5f6a7b", // String | Makes a retry of this request safe. A repeated request with the same key and the same body gets the stored response of the first one and is not executed again. Generate a new key, e.g. a UUID v4, for each request and reuse it only to retry that request. Keys are scoped to the account and kept for 24 hours after the first request.
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.emailsPost(bulkEmail, opts, (error, data, response) => {
  if (error) {
    console.error(error);
  } else {
    console.log('API called successfully. Returned data: ' + data);
  }
});
```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **bulkEmail** | [**BulkEmail**](BulkEmail.md)| The email to send. | 
 **idempotencyKey** | **String**| Makes a retry of this request safe. A repeated request with the same key and the same body gets the stored response of the first one and is not executed again. Generate a new key, e.g. a UUID v4, for each request and reuse it only to retry that request. Keys are scoped to the account and kept for 24 hours after the first request. | [optional] 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**EmailSendResultApi5Envelope**](EmailSendResultApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, application/problem+json


## emailsTransactionalPost

> EmailSendResultApi5Envelope emailsTransactionalPost(transactionalEmail, opts)

Send Transactional Email

Sends one email to a few recipients who all see one another. The response says the send was accepted; follow its poll to learn whether it was delivered. To attach files sent with the request, use the operation at /emails/transactional/with-attachments, which takes the same message as multipart/form-data. Required Access Level: SendHttp

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.EmailsApi();
let transactionalEmail = new ElasticEmail.TransactionalEmail(); // TransactionalEmail | The email to send.
let opts = {
  'idempotencyKey': "6f1c2a7e-3b4d-4e8f-9a1b-2c3d4e5f6a7b", // String | Makes a retry of this request safe. A repeated request with the same key and the same body gets the stored response of the first one and is not executed again. Generate a new key, e.g. a UUID v4, for each request and reuse it only to retry that request. Keys are scoped to the account and kept for 24 hours after the first request.
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.emailsTransactionalPost(transactionalEmail, opts, (error, data, response) => {
  if (error) {
    console.error(error);
  } else {
    console.log('API called successfully. Returned data: ' + data);
  }
});
```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **transactionalEmail** | [**TransactionalEmail**](TransactionalEmail.md)| The email to send. | 
 **idempotencyKey** | **String**| Makes a retry of this request safe. A repeated request with the same key and the same body gets the stored response of the first one and is not executed again. Generate a new key, e.g. a UUID v4, for each request and reuse it only to retry that request. Keys are scoped to the account and kept for 24 hours after the first request. | [optional] 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**EmailSendResultApi5Envelope**](EmailSendResultApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, application/problem+json


## emailsTransactionalWithAttachmentsPost

> EmailSendResultApi5Envelope emailsTransactionalWithAttachmentsPost(message, attachments, opts)

Send Transactional Email With Attachments

Sends one email to a few recipients who all see one another, with files attached. The response says the send was accepted; follow its poll to learn whether it was delivered. Without files to send, use /emails/transactional, which takes the same message as JSON. Send the request as multipart/form-data, not JSON: first a &#39;message&#39; part holding the JSON metadata, then one &#39;attachments&#39; part per file, carrying the file&#39;s raw bytes rather than base64. Required Access Level: SendHttp

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.EmailsApi();
let message = new ElasticEmail.TransactionalEmail(); // TransactionalEmail | 
let attachments = ["null"]; // [File] | The files to attach, one part per file, each with a file name.
let opts = {
  'idempotencyKey': "6f1c2a7e-3b4d-4e8f-9a1b-2c3d4e5f6a7b", // String | Makes a retry of this request safe. A repeated request with the same key and the same body gets the stored response of the first one and is not executed again. Generate a new key, e.g. a UUID v4, for each request and reuse it only to retry that request. Keys are scoped to the account and kept for 24 hours after the first request.
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.emailsTransactionalWithAttachmentsPost(message, attachments, opts, (error, data, response) => {
  if (error) {
    console.error(error);
  } else {
    console.log('API called successfully. Returned data: ' + data);
  }
});
```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **message** | [**TransactionalEmail**](TransactionalEmail.md)|  | 
 **attachments** | **[File]**| The files to attach, one part per file, each with a file name. | 
 **idempotencyKey** | **String**| Makes a retry of this request safe. A repeated request with the same key and the same body gets the stored response of the first one and is not executed again. Generate a new key, e.g. a UUID v4, for each request and reuse it only to retry that request. Keys are scoped to the account and kept for 24 hours after the first request. | [optional] 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**EmailSendResultApi5Envelope**](EmailSendResultApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: multipart/form-data
- **Accept**: application/json, application/problem+json


## emailsWithAttachmentsPost

> EmailSendResultApi5Envelope emailsWithAttachmentsPost(message, attachments, opts)

Send Bulk Email With Attachments

Sends the email separately to each recipient, each copy merged with that recipient&#39;s fields, with files attached. The response says the send was accepted; follow its poll to learn whether it was delivered. Without files to send, use /emails, which takes the same message as JSON. Send the request as multipart/form-data, not JSON: first a &#39;message&#39; part holding the JSON metadata, then one &#39;attachments&#39; part per file, carrying the file&#39;s raw bytes rather than base64. Required Access Level: SendHttp

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.EmailsApi();
let message = new ElasticEmail.BulkEmail(); // BulkEmail | 
let attachments = ["null"]; // [File] | The files to attach, one part per file, each with a file name.
let opts = {
  'idempotencyKey': "6f1c2a7e-3b4d-4e8f-9a1b-2c3d4e5f6a7b", // String | Makes a retry of this request safe. A repeated request with the same key and the same body gets the stored response of the first one and is not executed again. Generate a new key, e.g. a UUID v4, for each request and reuse it only to retry that request. Keys are scoped to the account and kept for 24 hours after the first request.
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.emailsWithAttachmentsPost(message, attachments, opts, (error, data, response) => {
  if (error) {
    console.error(error);
  } else {
    console.log('API called successfully. Returned data: ' + data);
  }
});
```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **message** | [**BulkEmail**](BulkEmail.md)|  | 
 **attachments** | **[File]**| The files to attach, one part per file, each with a file name. | 
 **idempotencyKey** | **String**| Makes a retry of this request safe. A repeated request with the same key and the same body gets the stored response of the first one and is not executed again. Generate a new key, e.g. a UUID v4, for each request and reuse it only to retry that request. Keys are scoped to the account and kept for 24 hours after the first request. | [optional] 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**EmailSendResultApi5Envelope**](EmailSendResultApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: multipart/form-data
- **Accept**: application/json, application/problem+json

