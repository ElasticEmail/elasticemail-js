# ElasticEmail.StatisticsApi

All URIs are relative to *https://api.elasticemail.com/v5*

Method | HTTP request | Description
------------- | ------------- | -------------
[**statisticsCampaignsByNameGet**](StatisticsApi.md#statisticsCampaignsByNameGet) | **GET** /statistics/campaigns/{name} | Load Campaign Statistics
[**statisticsCampaignsGet**](StatisticsApi.md#statisticsCampaignsGet) | **GET** /statistics/campaigns | List Campaign Statistics
[**statisticsChannelsByNameGet**](StatisticsApi.md#statisticsChannelsByNameGet) | **GET** /statistics/channels/{name} | Load Channel Statistics
[**statisticsChannelsGet**](StatisticsApi.md#statisticsChannelsGet) | **GET** /statistics/channels | List Channel Statistics
[**statisticsGet**](StatisticsApi.md#statisticsGet) | **GET** /statistics | Load Account Statistics



## statisticsCampaignsByNameGet

> ChannelStatisticsSummaryApi5Envelope statisticsCampaignsByNameGet(name, opts)

Load Campaign Statistics

Returns delivery and engagement totals for one campaign. Required Access Level: ViewChannels

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.StatisticsApi();
let name = "name_example"; // String | Name of the campaign to retrieve.
let opts = {
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.statisticsCampaignsByNameGet(name, opts, (error, data, response) => {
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
 **name** | **String**| Name of the campaign to retrieve. | 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**ChannelStatisticsSummaryApi5Envelope**](ChannelStatisticsSummaryApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## statisticsCampaignsGet

> ChannelStatisticsSummaryListApi5Envelope statisticsCampaignsGet(opts)

List Campaign Statistics

Returns statistics for the account&#39;s campaigns. Follow the page.next operation when page.has_more is true. Required Access Level: ViewChannels

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.StatisticsApi();
let opts = {
  'limit': 50, // Number | How many campaign statistics to return.
  'offset': 0, // Number | How many campaign statistics to skip.
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.statisticsCampaignsGet(opts, (error, data, response) => {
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
 **limit** | **Number**| How many campaign statistics to return. | [optional] [default to 50]
 **offset** | **Number**| How many campaign statistics to skip. | [optional] [default to 0]
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**ChannelStatisticsSummaryListApi5Envelope**](ChannelStatisticsSummaryListApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## statisticsChannelsByNameGet

> ChannelStatisticsSummaryApi5Envelope statisticsChannelsByNameGet(name, opts)

Load Channel Statistics

Returns delivery and engagement totals for one named channel. Required Access Level: ViewChannels

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.StatisticsApi();
let name = "name_example"; // String | Name of the channel to retrieve.
let opts = {
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.statisticsChannelsByNameGet(name, opts, (error, data, response) => {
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
 **name** | **String**| Name of the channel to retrieve. | 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**ChannelStatisticsSummaryApi5Envelope**](ChannelStatisticsSummaryApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## statisticsChannelsGet

> ChannelStatisticsSummaryListApi5Envelope statisticsChannelsGet(opts)

List Channel Statistics

Returns statistics for the account&#39;s active non-campaign channels. Follow the page.next operation when page.has_more is true. Required Access Level: ViewChannels

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.StatisticsApi();
let opts = {
  'limit': 50, // Number | How many channel statistics to return.
  'offset': 0, // Number | How many channel statistics to skip.
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.statisticsChannelsGet(opts, (error, data, response) => {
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
 **limit** | **Number**| How many channel statistics to return. | [optional] [default to 50]
 **offset** | **Number**| How many channel statistics to skip. | [optional] [default to 0]
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**ChannelStatisticsSummaryListApi5Envelope**](ChannelStatisticsSummaryListApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## statisticsGet

> StatisticsSummaryApi5Envelope statisticsGet(from, opts)

Load Account Statistics

Returns aggregate account statistics for whole UTC calendar days from from through to, inclusive. When to is omitted, the range ends on the current UTC day. Required Access Level: ViewReports

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.StatisticsApi();
let from = new Date("2013-10-20T19:20:30+01:00"); // Date | UTC date and time. Its UTC calendar day is included as the first day in the range.
let opts = {
  'to': new Date("2013-10-20T19:20:30+01:00"), // Date | Optional UTC date and time. Its UTC calendar day is included as the last day in the range; it must be later than from.
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.statisticsGet(from, opts, (error, data, response) => {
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
 **from** | **Date**| UTC date and time. Its UTC calendar day is included as the first day in the range. | 
 **to** | **Date**| Optional UTC date and time. Its UTC calendar day is included as the last day in the range; it must be later than from. | [optional] 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**StatisticsSummaryApi5Envelope**](StatisticsSummaryApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json

