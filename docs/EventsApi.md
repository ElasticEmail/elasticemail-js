# ElasticEmail.EventsApi

All URIs are relative to *https://api.elasticemail.com/v5*

Method | HTTP request | Description
------------- | ------------- | -------------
[**eventsByTransactionidGet**](EventsApi.md#eventsByTransactionidGet) | **GET** /events/{transactionId} | List Transaction Events
[**eventsChannelsByNameExportPost**](EventsApi.md#eventsChannelsByNameExportPost) | **POST** /events/channels/{name}/export | Export Channel Events
[**eventsChannelsByNameGet**](EventsApi.md#eventsChannelsByNameGet) | **GET** /events/channels/{name} | List Channel Events
[**eventsChannelsExportByIdStatusGet**](EventsApi.md#eventsChannelsExportByIdStatusGet) | **GET** /events/channels/export/{id}/status | Get Channel Event Export Status
[**eventsExportByIdStatusGet**](EventsApi.md#eventsExportByIdStatusGet) | **GET** /events/export/{id}/status | Get Event Export Status
[**eventsExportPost**](EventsApi.md#eventsExportPost) | **POST** /events/export | Export Events
[**eventsGet**](EventsApi.md#eventsGet) | **GET** /events | List Events
[**eventsMessagesByMsgidGet**](EventsApi.md#eventsMessagesByMsgidGet) | **GET** /events/messages/{msgid} | Load Message Event History



## eventsByTransactionidGet

> EventDetailsListApi5Envelope eventsByTransactionidGet(transactionId, opts)

List Transaction Events

Returns a page of delivery and engagement events for one transaction. Follow the page.next operation when page.has_more is true. Required Access Level: ViewReports

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.EventsApi();
let transactionId = "transactionId_example"; // String | Transaction identifier returned when the email was sent.
let opts = {
  'from': new Date("2013-10-20T19:20:30+01:00"), // Date | Inclusive RFC 3339 UTC timestamp ending in Z at which to start the range.
  'to': new Date("2013-10-20T19:20:30+01:00"), // Date | Inclusive RFC 3339 UTC timestamp ending in Z at which to end the range.
  'orderBy': new ElasticEmail.EventOrderBy(), // EventOrderBy | Ordering for event timestamps.
  'limit': 50, // Number | How many events to return.
  'offset': 0, // Number | How many matching events to skip.
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.eventsByTransactionidGet(transactionId, opts, (error, data, response) => {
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
 **transactionId** | **String**| Transaction identifier returned when the email was sent. | 
 **from** | **Date**| Inclusive RFC 3339 UTC timestamp ending in Z at which to start the range. | [optional] 
 **to** | **Date**| Inclusive RFC 3339 UTC timestamp ending in Z at which to end the range. | [optional] 
 **orderBy** | [**EventOrderBy**](.md)| Ordering for event timestamps. | [optional] 
 **limit** | **Number**| How many events to return. | [optional] [default to 50]
 **offset** | **Number**| How many matching events to skip. | [optional] [default to 0]
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**EventDetailsListApi5Envelope**](EventDetailsListApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## eventsChannelsByNameExportPost

> EventExportApi5Envelope eventsChannelsByNameExportPost(name, opts)

Export Channel Events

Starts an asynchronous export of delivery and engagement events for one channel. Poll the returned status operation until the export is Ready. Required Access Level: Export

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.EventsApi();
let name = "name_example"; // String | Name of the channel whose events are exported.
let opts = {
  'eventTypes': [new ElasticEmail.EventType()], // [EventType] | Event types to include. Omit to include every public event type.
  'from': new Date("2013-10-20T19:20:30+01:00"), // Date | Inclusive RFC 3339 UTC timestamp ending in Z at which to start the range.
  'to': new Date("2013-10-20T19:20:30+01:00"), // Date | Inclusive RFC 3339 UTC timestamp ending in Z at which to end the range.
  'fileFormat': new ElasticEmail.EventExportFileFormat(), // EventExportFileFormat | Format of the generated export file.
  'compressionFormat': new ElasticEmail.EventExportCompressionFormat(), // EventExportCompressionFormat | Compression applied to the generated export file.
  'fileName': "fileName_example", // String | Optional name for the generated export file.
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.eventsChannelsByNameExportPost(name, opts, (error, data, response) => {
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
 **name** | **String**| Name of the channel whose events are exported. | 
 **eventTypes** | [**[EventType]**](EventType.md)| Event types to include. Omit to include every public event type. | [optional] 
 **from** | **Date**| Inclusive RFC 3339 UTC timestamp ending in Z at which to start the range. | [optional] 
 **to** | **Date**| Inclusive RFC 3339 UTC timestamp ending in Z at which to end the range. | [optional] 
 **fileFormat** | [**EventExportFileFormat**](.md)| Format of the generated export file. | [optional] 
 **compressionFormat** | [**EventExportCompressionFormat**](.md)| Compression applied to the generated export file. | [optional] 
 **fileName** | **String**| Optional name for the generated export file. | [optional] 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**EventExportApi5Envelope**](EventExportApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## eventsChannelsByNameGet

> EventDetailsListApi5Envelope eventsChannelsByNameGet(name, opts)

List Channel Events

Returns a page of delivery and engagement events for one channel. Follow the page.next operation when page.has_more is true. Required Access Level: ViewReports

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.EventsApi();
let name = "name_example"; // String | Name of the channel whose events are returned.
let opts = {
  'eventTypes': [new ElasticEmail.EventType()], // [EventType] | Event types to include. Omit to include every public event type.
  'from': new Date("2013-10-20T19:20:30+01:00"), // Date | Inclusive RFC 3339 UTC timestamp ending in Z at which to start the range.
  'to': new Date("2013-10-20T19:20:30+01:00"), // Date | Inclusive RFC 3339 UTC timestamp ending in Z at which to end the range.
  'orderBy': new ElasticEmail.EventOrderBy(), // EventOrderBy | Ordering for event timestamps.
  'limit': 50, // Number | How many events to return.
  'offset': 0, // Number | How many matching events to skip.
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.eventsChannelsByNameGet(name, opts, (error, data, response) => {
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
 **name** | **String**| Name of the channel whose events are returned. | 
 **eventTypes** | [**[EventType]**](EventType.md)| Event types to include. Omit to include every public event type. | [optional] 
 **from** | **Date**| Inclusive RFC 3339 UTC timestamp ending in Z at which to start the range. | [optional] 
 **to** | **Date**| Inclusive RFC 3339 UTC timestamp ending in Z at which to end the range. | [optional] 
 **orderBy** | [**EventOrderBy**](.md)| Ordering for event timestamps. | [optional] 
 **limit** | **Number**| How many events to return. | [optional] [default to 50]
 **offset** | **Number**| How many matching events to skip. | [optional] [default to 0]
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**EventDetailsListApi5Envelope**](EventDetailsListApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## eventsChannelsExportByIdStatusGet

> EventExportStatusApi5Envelope eventsChannelsExportByIdStatusGet(id, opts)

Get Channel Event Export Status

Returns the current status of a channel event export. Required Access Level: Export

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.EventsApi();
let id = "id_example"; // String | Export identifier returned when the export was started.
let opts = {
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.eventsChannelsExportByIdStatusGet(id, opts, (error, data, response) => {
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
 **id** | **String**| Export identifier returned when the export was started. | 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**EventExportStatusApi5Envelope**](EventExportStatusApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## eventsExportByIdStatusGet

> EventExportStatusApi5Envelope eventsExportByIdStatusGet(id, opts)

Get Event Export Status

Returns the current status of an account event export. Required Access Level: Export

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.EventsApi();
let id = "id_example"; // String | Export identifier returned when the export was started.
let opts = {
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.eventsExportByIdStatusGet(id, opts, (error, data, response) => {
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
 **id** | **String**| Export identifier returned when the export was started. | 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**EventExportStatusApi5Envelope**](EventExportStatusApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## eventsExportPost

> EventExportApi5Envelope eventsExportPost(opts)

Export Events

Starts an asynchronous export of account delivery and engagement events. Poll the returned status operation until the export is Ready. Required Access Level: Export

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.EventsApi();
let opts = {
  'eventTypes': [new ElasticEmail.EventType()], // [EventType] | Event types to include. Omit to include every public event type.
  'from': new Date("2013-10-20T19:20:30+01:00"), // Date | Inclusive RFC 3339 UTC timestamp ending in Z at which to start the range.
  'to': new Date("2013-10-20T19:20:30+01:00"), // Date | Inclusive RFC 3339 UTC timestamp ending in Z at which to end the range.
  'fileFormat': new ElasticEmail.EventExportFileFormat(), // EventExportFileFormat | Format of the generated export file.
  'compressionFormat': new ElasticEmail.EventExportCompressionFormat(), // EventExportCompressionFormat | Compression applied to the generated export file.
  'fileName': "fileName_example", // String | Optional name for the generated export file.
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.eventsExportPost(opts, (error, data, response) => {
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
 **eventTypes** | [**[EventType]**](EventType.md)| Event types to include. Omit to include every public event type. | [optional] 
 **from** | **Date**| Inclusive RFC 3339 UTC timestamp ending in Z at which to start the range. | [optional] 
 **to** | **Date**| Inclusive RFC 3339 UTC timestamp ending in Z at which to end the range. | [optional] 
 **fileFormat** | [**EventExportFileFormat**](.md)| Format of the generated export file. | [optional] 
 **compressionFormat** | [**EventExportCompressionFormat**](.md)| Compression applied to the generated export file. | [optional] 
 **fileName** | **String**| Optional name for the generated export file. | [optional] 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**EventExportApi5Envelope**](EventExportApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## eventsGet

> EventDetailsListApi5Envelope eventsGet(opts)

List Events

Returns a page of delivery and engagement events for the account. Follow the page.next operation when page.has_more is true. Required Access Level: ViewReports

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.EventsApi();
let opts = {
  'eventTypes': [new ElasticEmail.EventType()], // [EventType] | Event types to include. Omit to include every public event type.
  'from': new Date("2013-10-20T19:20:30+01:00"), // Date | Inclusive RFC 3339 UTC timestamp ending in Z at which to start the range.
  'to': new Date("2013-10-20T19:20:30+01:00"), // Date | Inclusive RFC 3339 UTC timestamp ending in Z at which to end the range.
  'orderBy': new ElasticEmail.EventOrderBy(), // EventOrderBy | Ordering for event timestamps.
  'limit': 50, // Number | How many events to return.
  'offset': 0, // Number | How many matching events to skip.
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.eventsGet(opts, (error, data, response) => {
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
 **eventTypes** | [**[EventType]**](EventType.md)| Event types to include. Omit to include every public event type. | [optional] 
 **from** | **Date**| Inclusive RFC 3339 UTC timestamp ending in Z at which to start the range. | [optional] 
 **to** | **Date**| Inclusive RFC 3339 UTC timestamp ending in Z at which to end the range. | [optional] 
 **orderBy** | [**EventOrderBy**](.md)| Ordering for event timestamps. | [optional] 
 **limit** | **Number**| How many events to return. | [optional] [default to 50]
 **offset** | **Number**| How many matching events to skip. | [optional] [default to 0]
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**EventDetailsListApi5Envelope**](EventDetailsListApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## eventsMessagesByMsgidGet

> MessageEventHistoryApi5Envelope eventsMessagesByMsgidGet(msgid, opts)

Load Message Event History

Returns the complete retained event history for one message ID. When the retained partition exists but no event has arrived yet, the response is Pending and its poll tells the caller how to wait. A false EventHorizon.HistoryComplete means delivery is still pending or the message&#39;s log partition has expired; inspect EventHorizon.Detail to distinguish them. Required Access Level: ViewReports

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.EventsApi();
let msgid = "msgid_example"; // String | Message identifier returned when the email was sent.
let opts = {
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.eventsMessagesByMsgidGet(msgid, opts, (error, data, response) => {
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
 **msgid** | **String**| Message identifier returned when the email was sent. | 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**MessageEventHistoryApi5Envelope**](MessageEventHistoryApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json

