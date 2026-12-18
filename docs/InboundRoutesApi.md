# ElasticEmail.InboundRoutesApi

All URIs are relative to *https://api.elasticemail.com/v5*

Method | HTTP request | Description
------------- | ------------- | -------------
[**inboundroutesByRouteidDelete**](InboundRoutesApi.md#inboundroutesByRouteidDelete) | **DELETE** /inbound-routes/{routeId} | Delete Inbound Route
[**inboundroutesByRouteidGet**](InboundRoutesApi.md#inboundroutesByRouteidGet) | **GET** /inbound-routes/{routeId} | Load Inbound Route
[**inboundroutesByRouteidPatch**](InboundRoutesApi.md#inboundroutesByRouteidPatch) | **PATCH** /inbound-routes/{routeId} | Update Inbound Route
[**inboundroutesGet**](InboundRoutesApi.md#inboundroutesGet) | **GET** /inbound-routes | List Inbound Routes
[**inboundroutesOrderPut**](InboundRoutesApi.md#inboundroutesOrderPut) | **PUT** /inbound-routes/order | Change Inbound Route Order
[**inboundroutesPost**](InboundRoutesApi.md#inboundroutesPost) | **POST** /inbound-routes | Add Inbound Route



## inboundroutesByRouteidDelete

> Api5Envelope inboundroutesByRouteidDelete(routeId, opts)

Delete Inbound Route

Deletes an inbound route. When it was the last EmailAddress route for its domain, Elastic Email stops receiving that domain&#39;s mail for the account; the domain&#39;s MX record is not changed. Required Access Level: ModifySettings

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.InboundRoutesApi();
let routeId = "routeId_example"; // String | Identifier of the route (a UUID), as returned when it was added.
let opts = {
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.inboundroutesByRouteidDelete(routeId, opts, (error, data, response) => {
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
 **routeId** | **String**| Identifier of the route (a UUID), as returned when it was added. | 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**Api5Envelope**](Api5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## inboundroutesByRouteidGet

> InboundRouteDetailsApi5Envelope inboundroutesByRouteidGet(routeId, opts)

Load Inbound Route

Returns an inbound route, and whether anything stops it from receiving mail: its domain&#39;s MX record not leading to Elastic Email, no domain receiving mail for a subject route, or an earlier Stop route matching everything it does. The MX record is looked up on every call, so load the route again to see whether a published record took effect. Required Access Level: ViewSettings

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.InboundRoutesApi();
let routeId = "routeId_example"; // String | Identifier of the route (a UUID), as returned when it was added.
let opts = {
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.inboundroutesByRouteidGet(routeId, opts, (error, data, response) => {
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
 **routeId** | **String**| Identifier of the route (a UUID), as returned when it was added. | 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**InboundRouteDetailsApi5Envelope**](InboundRouteDetailsApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## inboundroutesByRouteidPatch

> InboundRouteDetailsApi5Envelope inboundroutesByRouteidPatch(routeId, inboundRouteChanges, opts)

Update Inbound Route

Changes an inbound route. Only the fields in the body change: a field left out, or sent as null, keeps its current value. The changed route is then checked as a whole, as when it is added, so changing the filter type may need a new filter, and changing the action to ForwardToEmail a new destination. Its position does not change; use Change Inbound Route Order for that. Required Access Level: ModifySettings

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.InboundRoutesApi();
let routeId = "routeId_example"; // String | Identifier of the route (a UUID), as returned when it was added.
let inboundRouteChanges = new ElasticEmail.InboundRouteChanges(); // InboundRouteChanges | Values to change
let opts = {
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.inboundroutesByRouteidPatch(routeId, inboundRouteChanges, opts, (error, data, response) => {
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
 **routeId** | **String**| Identifier of the route (a UUID), as returned when it was added. | 
 **inboundRouteChanges** | [**InboundRouteChanges**](InboundRouteChanges.md)| Values to change | 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**InboundRouteDetailsApi5Envelope**](InboundRouteDetailsApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, application/problem+json


## inboundroutesGet

> InboundRouteDetailsListApi5Envelope inboundroutesGet(opts)

List Inbound Routes

Returns the account&#39;s inbound routes in the order they run. For each email, every route whose filter matches runs, first to last, until a matching Stop route ends the run; so a Stop route placed first keeps the routes after it from ever seeing what it matches. Whether anything stops a route from receiving mail is answered for one route at a time. Required Access Level: ViewSettings

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.InboundRoutesApi();
let opts = {
  'limit': 50, // Number | How many routes to return.
  'offset': 0, // Number | How many routes to skip.
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.inboundroutesGet(opts, (error, data, response) => {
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
 **limit** | **Number**| How many routes to return. | [optional] [default to 50]
 **offset** | **Number**| How many routes to skip. | [optional] [default to 0]
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**InboundRouteDetailsListApi5Envelope**](InboundRouteDetailsListApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## inboundroutesOrderPut

> InboundRouteDetailsListApi5Envelope inboundroutesOrderPut(inboundRouteOrder, opts)

Change Inbound Route Order

Sets the order the account&#39;s inbound routes run in, and returns them in that order. Send the ids of all the routes, each once, first to run first. For each email, every route whose filter matches runs in this order until a matching Stop route ends the run, so put a Stop route after the routes that should still see what it matches. Required Access Level: ModifySettings

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.InboundRoutesApi();
let inboundRouteOrder = new ElasticEmail.InboundRouteOrder(); // InboundRouteOrder | The new order
let opts = {
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.inboundroutesOrderPut(inboundRouteOrder, opts, (error, data, response) => {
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
 **inboundRouteOrder** | [**InboundRouteOrder**](InboundRouteOrder.md)| The new order | 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**InboundRouteDetailsListApi5Envelope**](InboundRouteDetailsListApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, application/problem+json


## inboundroutesPost

> InboundRouteDetailsApi5Envelope inboundroutesPost(inboundRouteToAdd, opts)

Add Inbound Route

Adds an inbound route, which runs after the account&#39;s existing routes. An EmailAddress route&#39;s domain must be one of the account&#39;s domains, and starts receiving mail once its MX record leads to Elastic Email; the response says when it does not yet, with the record to publish, and how to send a test email through the route. An account has at most 25 routes, with unique names. Required Access Level: ModifySettings

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.InboundRoutesApi();
let inboundRouteToAdd = new ElasticEmail.InboundRouteToAdd(); // InboundRouteToAdd | Route to add
let opts = {
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.inboundroutesPost(inboundRouteToAdd, opts, (error, data, response) => {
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
 **inboundRouteToAdd** | [**InboundRouteToAdd**](InboundRouteToAdd.md)| Route to add | 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**InboundRouteDetailsApi5Envelope**](InboundRouteDetailsApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, application/problem+json

