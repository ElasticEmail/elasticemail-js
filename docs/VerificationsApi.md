# ElasticEmail.VerificationsApi

All URIs are relative to *https://api.elasticemail.com/v5*

Method | HTTP request | Description
------------- | ------------- | -------------
[**verificationsByEmailDelete**](VerificationsApi.md#verificationsByEmailDelete) | **DELETE** /verifications/{email} | Delete Email Verification
[**verificationsByEmailGet**](VerificationsApi.md#verificationsByEmailGet) | **GET** /verifications/{email} | Get Email Verification
[**verificationsByEmailPost**](VerificationsApi.md#verificationsByEmailPost) | **POST** /verifications/{email} | Verify Email
[**verificationsFilesByIdDelete**](VerificationsApi.md#verificationsFilesByIdDelete) | **DELETE** /verifications/files/{id} | Delete Verification File
[**verificationsFilesByIdDownloadGet**](VerificationsApi.md#verificationsFilesByIdDownloadGet) | **GET** /verifications/files/{id}/download | Get Verification File Download
[**verificationsFilesByIdGet**](VerificationsApi.md#verificationsFilesByIdGet) | **GET** /verifications/files/{id} | Get Verification File
[**verificationsFilesByIdResultsGet**](VerificationsApi.md#verificationsFilesByIdResultsGet) | **GET** /verifications/files/{id}/results | List Verification File Results
[**verificationsFilesByIdStartPost**](VerificationsApi.md#verificationsFilesByIdStartPost) | **POST** /verifications/files/{id}/start | Start Verification File
[**verificationsFilesGet**](VerificationsApi.md#verificationsFilesGet) | **GET** /verifications/files | List Verification Files
[**verificationsFilesPost**](VerificationsApi.md#verificationsFilesPost) | **POST** /verifications/files | Upload Verification File
[**verificationsGet**](VerificationsApi.md#verificationsGet) | **GET** /verifications | List Email Verifications



## verificationsByEmailDelete

> EmailVerificationApi5Envelope verificationsByEmailDelete(email, opts)

Delete Email Verification

Permanently deletes the recorded result for one email address. Required Access Level: VerifyEmails

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.VerificationsApi();
let email = "email_example"; // String | Email address whose result to delete.
let opts = {
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.verificationsByEmailDelete(email, opts, (error, data, response) => {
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
 **email** | **String**| Email address whose result to delete. | 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**EmailVerificationApi5Envelope**](EmailVerificationApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## verificationsByEmailGet

> EmailVerificationApi5Envelope verificationsByEmailGet(email, opts)

Get Email Verification

Returns the recorded result for one email address. Required Access Level: ViewVerifyEmails

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.VerificationsApi();
let email = "email_example"; // String | Email address whose result to return.
let opts = {
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.verificationsByEmailGet(email, opts, (error, data, response) => {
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
 **email** | **String**| Email address whose result to return. | 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**EmailVerificationApi5Envelope**](EmailVerificationApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## verificationsByEmailPost

> EmailVerificationApi5Envelope verificationsByEmailPost(email, opts)

Verify Email

Verifies one email address immediately and records its result for later retrieval. Required Access Level: VerifyEmails

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.VerificationsApi();
let email = "email_example"; // String | Email address to verify.
let opts = {
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.verificationsByEmailPost(email, opts, (error, data, response) => {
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
 **email** | **String**| Email address to verify. | 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**EmailVerificationApi5Envelope**](EmailVerificationApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## verificationsFilesByIdDelete

> VerificationFileApi5Envelope verificationsFilesByIdDelete(id, opts)

Delete Verification File

Permanently deletes an uploaded verification file and its results. Required Access Level: VerifyEmails

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.VerificationsApi();
let id = "id_example"; // String | Verification file identifier.
let opts = {
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.verificationsFilesByIdDelete(id, opts, (error, data, response) => {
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
 **id** | **String**| Verification file identifier. | 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**VerificationFileApi5Envelope**](VerificationFileApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## verificationsFilesByIdDownloadGet

> VerificationFileDownloadApi5Envelope verificationsFilesByIdDownloadGet(id, opts)

Get Verification File Download

Returns the direct ZIP download URL for a completed verification file. This preserves the v5 JSON envelope while the result itself stays binary. Required Access Level: ViewVerifyEmails

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.VerificationsApi();
let id = "id_example"; // String | Completed verification file identifier.
let opts = {
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.verificationsFilesByIdDownloadGet(id, opts, (error, data, response) => {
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
 **id** | **String**| Completed verification file identifier. | 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**VerificationFileDownloadApi5Envelope**](VerificationFileDownloadApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## verificationsFilesByIdGet

> VerificationFileApi5Envelope verificationsFilesByIdGet(id, opts)

Get Verification File

Returns a verification file&#39;s state. While it is processing, follow poll; when complete, follow the results or download step. Required Access Level: ViewVerifyEmails

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.VerificationsApi();
let id = "id_example"; // String | Verification file identifier.
let opts = {
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.verificationsFilesByIdGet(id, opts, (error, data, response) => {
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
 **id** | **String**| Verification file identifier. | 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**VerificationFileApi5Envelope**](VerificationFileApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## verificationsFilesByIdResultsGet

> EmailVerificationListApi5Envelope verificationsFilesByIdResultsGet(id, opts)

List Verification File Results

Returns a page of verified addresses from a completed verification file. When the file is still processing, follow poll on the empty page. Required Access Level: ViewVerifyEmails

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.VerificationsApi();
let id = "id_example"; // String | Verification file identifier.
let opts = {
  'limit': 50, // Number | Maximum number of result rows to return.
  'offset': 0, // Number | Number of result rows to skip.
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.verificationsFilesByIdResultsGet(id, opts, (error, data, response) => {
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
 **id** | **String**| Verification file identifier. | 
 **limit** | **Number**| Maximum number of result rows to return. | [optional] [default to 50]
 **offset** | **Number**| Number of result rows to skip. | [optional] [default to 0]
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**EmailVerificationListApi5Envelope**](EmailVerificationListApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## verificationsFilesByIdStartPost

> VerificationFileStartApi5Envelope verificationsFilesByIdStartPost(id, opts)

Start Verification File

Starts asynchronous verification of an uploaded file. This consumes verification credits; follow poll until the file completes. Required Access Level: VerifyEmails

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.VerificationsApi();
let id = "id_example"; // String | Verification file identifier.
let opts = {
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.verificationsFilesByIdStartPost(id, opts, (error, data, response) => {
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
 **id** | **String**| Verification file identifier. | 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**VerificationFileStartApi5Envelope**](VerificationFileStartApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## verificationsFilesGet

> VerificationFileListApi5Envelope verificationsFilesGet(opts)

List Verification Files

Returns a page of uploaded verification files. Follow the page.next operation when page.has_more is true. Required Access Level: ViewVerifyEmails

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.VerificationsApi();
let opts = {
  'limit': 50, // Number | Maximum number of files to return.
  'offset': 0, // Number | Number of files to skip.
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.verificationsFilesGet(opts, (error, data, response) => {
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
 **limit** | **Number**| Maximum number of files to return. | [optional] [default to 50]
 **offset** | **Number**| Number of files to skip. | [optional] [default to 0]
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**VerificationFileListApi5Envelope**](VerificationFileListApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## verificationsFilesPost

> VerificationFileApi5Envelope verificationsFilesPost(body, opts)

Upload Verification File

Uploads a CSV file with an email or e-mail column. Send the file&#39;s raw bytes as the whole request body, then follow the start step. Send the file&#39;s raw bytes as the whole body, not JSON or multipart, with the file&#39;s own Content-Type (such as application/pdf, or application/octet-stream) and its name in a Content-Disposition header; give the operation&#39;s other values as query parameters. A file that is itself JSON goes as application/octet-stream, since a JSON body is taken for a mistake, such as base64 in JSON. Required Access Level: VerifyEmails

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.VerificationsApi();
let body = "/path/to/file"; // File | Send the file's raw bytes as the whole body, not JSON or multipart, with the file's own Content-Type (such as application/pdf, or application/octet-stream) and its name in a Content-Disposition header; give the operation's other values as query parameters. A file that is itself JSON goes as application/octet-stream, since a JSON body is taken for a mistake, such as base64 in JSON. CSV file sent as the raw request body.
let opts = {
  'contentDisposition': "contentDisposition_example", // String | The file's name, as attachment; filename=\"name.ext\" (or filename*= for a non-ASCII name).
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.verificationsFilesPost(body, opts, (error, data, response) => {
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
 **body** | **File**| Send the file&#39;s raw bytes as the whole body, not JSON or multipart, with the file&#39;s own Content-Type (such as application/pdf, or application/octet-stream) and its name in a Content-Disposition header; give the operation&#39;s other values as query parameters. A file that is itself JSON goes as application/octet-stream, since a JSON body is taken for a mistake, such as base64 in JSON. CSV file sent as the raw request body. | 
 **contentDisposition** | **String**| The file&#39;s name, as attachment; filename&#x3D;\&quot;name.ext\&quot; (or filename*&#x3D; for a non-ASCII name). | [optional] 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**VerificationFileApi5Envelope**](VerificationFileApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: application/octet-stream
- **Accept**: application/json, application/problem+json


## verificationsGet

> EmailVerificationListApi5Envelope verificationsGet(opts)

List Email Verifications

Returns a page of the account&#39;s recorded single-email verification results. Required Access Level: ViewVerifyEmails

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.VerificationsApi();
let opts = {
  'limit': 50, // Number | Maximum number of results to return.
  'offset': 0, // Number | Number of results to skip.
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.verificationsGet(opts, (error, data, response) => {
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
 **limit** | **Number**| Maximum number of results to return. | [optional] [default to 50]
 **offset** | **Number**| Number of results to skip. | [optional] [default to 0]
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**EmailVerificationListApi5Envelope**](EmailVerificationListApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json

