# ElasticEmail.AccountsApi

All URIs are relative to *https://api.elasticemail.com/v4*

Method | HTTP request | Description
------------- | ------------- | -------------
[**accountsGet**](AccountsApi.md#accountsGet) | **GET** /accounts | Load Available Accounts



## accountsGet

> [AccountSummary] accountsGet(opts)

Load Available Accounts

Returns the authenticated account and, when permitted, its direct subaccounts. Required Access Level: ViewAccount

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.AccountsApi();
let opts = {
  'limit': 56, // Number | Maximum number of accounts to return. Use 0 to return all accounts. Must not be negative.
  'offset': 56 // Number | Number of accounts to skip. Must not be negative.
};
apiInstance.accountsGet(opts, (error, data, response) => {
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
 **limit** | **Number**| Maximum number of accounts to return. Use 0 to return all accounts. Must not be negative. | [optional] 
 **offset** | **Number**| Number of accounts to skip. Must not be negative. | [optional] 

### Return type

[**[AccountSummary]**](AccountSummary.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

