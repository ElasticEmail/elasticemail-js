# ElasticEmail.WebhookDetails

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **String** | Identifier of the webhook, a UUID, used in its path and sent with every signed notification as X-ElasticEmail-Webhook-Id. | 
**name** | **String** | Name the webhook is listed under, when it was given one. | [optional] 
**url** | **String** | Endpoint the notifications are sent to. | 
**isEnabled** | **Boolean** | Whether notifications are sent. A disabled webhook keeps its settings and sends nothing. | 
**events** | [**WebhookEvents**](WebhookEvents.md) |  | 
**notifyOncePerEmail** | **Boolean** | Whether only the first occurrence of each event is sent for an email, rather than every occurrence. | 
**signingEnabled** | **Boolean** | Whether every request carries an HMAC-SHA256 signature made with the webhook&#39;s signing secret. Chosen when the webhook is added and cannot be changed. | 
**deliveryMethod** | [**WebhookDelivery**](WebhookDelivery.md) |  | 
**signingSecret** | **String** | Secret the signatures are made with. Present only in the response that adds a signed webhook and in the one that rotates its secret, and never returned again: store it when it is returned. | [optional] 
**createdAt** | **Date** | When the webhook was added, when known. | [optional] 
**updatedAt** | **Date** | When the webhook was last changed, when it has been. | [optional] 


