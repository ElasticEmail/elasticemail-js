# ElasticEmail.TemplateToSave

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **String** | Unique name for the template. It is required for create and update; an update may rename the template by supplying a different name. Renames preserve letter case exactly. | 
**subject** | **String** | The email subject, or null to clear it on an update. | [optional] 
**body** | [**[TemplateBodyPart]**](TemplateBodyPart.md) | The HTML, CSS, plain-text and AMP body parts, or null to clear the body on an update. Each ContentType may appear at most once. | [optional] 
**templateScope** | [**TemplateScope**](TemplateScope.md) |  | 


