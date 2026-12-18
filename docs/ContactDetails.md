# ElasticEmail.ContactDetails

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**email** | **String** | The contact&#39;s email address. | 
**status** | [**ContactStatus**](ContactStatus.md) |  | 
**marketingBlockedReason** | **String** | Why the contact&#39;s status stops marketing email, such as campaigns and automations; null when it does not. Only the status is considered here. When an email is sent, it can also be stopped by the account&#39;s block list, its plan, a remediation or the contact&#39;s score. | [optional] 
**transactionalBlockedReason** | **String** | Why the contact&#39;s status stops transactional email; null when it does not. Only the status is considered here, as for marketing email. | [optional] 
**firstName** | **String** | The contact&#39;s first name. | [optional] 
**lastName** | **String** | The contact&#39;s last name. | [optional] 
**customFields** | [**[ContactCustomField]**](ContactCustomField.md) | The contact&#39;s values for the account&#39;s custom contact fields. | [optional] 
**consent** | [**ContactConsent**](ContactConsent.md) |  | [optional] 
**source** | [**ContactSource**](ContactSource.md) |  | 
**sourceInfo** | **String** | More about where the contact was added from, when recorded. | [optional] 
**dateAdded** | **Date** | When the contact was added. | [optional] 
**dateUpdated** | **Date** | When the contact was last changed. | [optional] 
**statusChangeDate** | **Date** | When the contact&#39;s status last changed. | [optional] 
**activity** | [**ContactActivity**](ContactActivity.md) |  | [optional] 


