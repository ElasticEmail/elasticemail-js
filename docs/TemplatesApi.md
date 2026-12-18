# ElasticEmail.TemplatesApi

All URIs are relative to *https://api.elasticemail.com/v5*

Method | HTTP request | Description
------------- | ------------- | -------------
[**templatesByTemplatenameDelete**](TemplatesApi.md#templatesByTemplatenameDelete) | **DELETE** /templates/{templateName} | Delete Template
[**templatesByTemplatenameGet**](TemplatesApi.md#templatesByTemplatenameGet) | **GET** /templates/{templateName} | Get Template
[**templatesByTemplatenamePut**](TemplatesApi.md#templatesByTemplatenamePut) | **PUT** /templates/{templateName} | Update Template
[**templatesCategoriesListGet**](TemplatesApi.md#templatesCategoriesListGet) | **GET** /templates/categories/list | List Templates by Category
[**templatesGet**](TemplatesApi.md#templatesGet) | **GET** /templates | List Templates
[**templatesPost**](TemplatesApi.md#templatesPost) | **POST** /templates | Add Template



## templatesByTemplatenameDelete

> Api5Envelope templatesByTemplatenameDelete(templateName, opts)

Delete Template

Permanently deletes one template that is not used by a campaign that is sending or scheduled, or by an automation that has not been deleted. Required Access Level: ModifyTemplates

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.TemplatesApi();
let templateName = "templateName_example"; // String | Exact template name.
let opts = {
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.templatesByTemplatenameDelete(templateName, opts, (error, data, response) => {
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
 **templateName** | **String**| Exact template name. | 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**Api5Envelope**](Api5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## templatesByTemplatenameGet

> TemplateDetailsApi5Envelope templatesByTemplatenameGet(templateName, opts)

Get Template

Returns the complete definition of one template on this account. Required Access Level: ViewTemplates

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.TemplatesApi();
let templateName = "templateName_example"; // String | Exact template name.
let opts = {
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.templatesByTemplatenameGet(templateName, opts, (error, data, response) => {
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
 **templateName** | **String**| Exact template name. | 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**TemplateDetailsApi5Envelope**](TemplateDetailsApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## templatesByTemplatenamePut

> TemplateDetailsApi5Envelope templatesByTemplatenamePut(templateName, templateToSave, opts)

Update Template

Replaces an existing template. This is a full, destructive replacement: fields left out of the request are cleared. The body Name may change the template name. Required Access Level: ModifyTemplates

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.TemplatesApi();
let templateName = "templateName_example"; // String | Exact current template name.
let templateToSave = new ElasticEmail.TemplateToSave(); // TemplateToSave | Complete replacement definition.
let opts = {
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.templatesByTemplatenamePut(templateName, templateToSave, opts, (error, data, response) => {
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
 **templateName** | **String**| Exact current template name. | 
 **templateToSave** | [**TemplateToSave**](TemplateToSave.md)| Complete replacement definition. | 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**TemplateDetailsApi5Envelope**](TemplateDetailsApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, application/problem+json


## templatesCategoriesListGet

> TemplateCategoryItemListApi5Envelope templatesCategoriesListGet(category, opts)

List Templates by Category

Lists account templates, gallery templates and campaign drafts by category. Results are ordered by creation date descending, then account and template identifiers for ties. The combined offset and limit must not exceed 100,000. Gallery and campaign draft entries are summaries and may not be readable through the account template operation. Required Access Level: ViewTemplates

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.TemplatesApi();
let category = [new ElasticEmail.TemplateListCategory()]; // [TemplateListCategory] | One or more categories to include.
let opts = {
  'templateTypes': [new ElasticEmail.TemplateType()], // [TemplateType] | Editor types to include. Omit for all supported email template types.
  'limit': 50, // Number | How many templates to return.
  'offset': 0, // Number | How many templates to skip.
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.templatesCategoriesListGet(category, opts, (error, data, response) => {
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
 **category** | [**[TemplateListCategory]**](TemplateListCategory.md)| One or more categories to include. | 
 **templateTypes** | [**[TemplateType]**](TemplateType.md)| Editor types to include. Omit for all supported email template types. | [optional] 
 **limit** | **Number**| How many templates to return. | [optional] [default to 50]
 **offset** | **Number**| How many templates to skip. | [optional] [default to 0]
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**TemplateCategoryItemListApi5Envelope**](TemplateCategoryItemListApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## templatesGet

> TemplateDetailsListApi5Envelope templatesGet(opts)

List Templates

Returns templates in the requested scopes and optional editor types. Without scopes, returns both Personal and Global templates. The response contains summary data; read one template to receive its body. Required Access Level: ViewTemplates

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.TemplatesApi();
let opts = {
  'scopeType': [new ElasticEmail.TemplateScope()], // [TemplateScope] | Scopes to include. Omit to include both Personal and Global.
  'templateTypes': [new ElasticEmail.TemplateType()], // [TemplateType] | Editor types to include. Omit to include RawHTML, DragDropEditor and TemplateEditor.
  'limit': 50, // Number | How many templates to return.
  'offset': 0, // Number | How many templates to skip.
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.templatesGet(opts, (error, data, response) => {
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
 **scopeType** | [**[TemplateScope]**](TemplateScope.md)| Scopes to include. Omit to include both Personal and Global. | [optional] 
 **templateTypes** | [**[TemplateType]**](TemplateType.md)| Editor types to include. Omit to include RawHTML, DragDropEditor and TemplateEditor. | [optional] 
 **limit** | **Number**| How many templates to return. | [optional] [default to 50]
 **offset** | **Number**| How many templates to skip. | [optional] [default to 0]
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**TemplateDetailsListApi5Envelope**](TemplateDetailsListApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/problem+json


## templatesPost

> TemplateDetailsApi5Envelope templatesPost(templateToSave, opts)

Add Template

Creates a new email template and returns its complete definition. Required Access Level: ModifyTemplates

### Example

```javascript
import ElasticEmail from '@elasticemail/elasticemail-client';
let defaultClient = ElasticEmail.ApiClient.instance;
// Configure API key authorization: apikey
let apikey = defaultClient.authentications['apikey'];
apikey.apiKey = 'YOUR API KEY';
// Uncomment the following line to set a prefix for the API key, e.g. "Token" (defaults to null)
//apikey.apiKeyPrefix = 'Token';

let apiInstance = new ElasticEmail.TemplatesApi();
let templateToSave = new ElasticEmail.TemplateToSave(); // TemplateToSave | Template definition to create.
let opts = {
  'xElasticEmailImpersonateAs': "xElasticEmailImpersonateAs_example" // String | Email of a sub-account of the API key's account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key's own account.
};
apiInstance.templatesPost(templateToSave, opts, (error, data, response) => {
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
 **templateToSave** | [**TemplateToSave**](TemplateToSave.md)| Template definition to create. | 
 **xElasticEmailImpersonateAs** | **String**| Email of a sub-account of the API key&#39;s account. The call then acts on that sub-account, as if made with its own key: for example, an email is sent from the sub-account. Leave it out to act on the key&#39;s own account. | [optional] 

### Return type

[**TemplateDetailsApi5Envelope**](TemplateDetailsApi5Envelope.md)

### Authorization

[apikey](../README.md#apikey)

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: application/json, application/problem+json

