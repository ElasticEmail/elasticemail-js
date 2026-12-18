# ElasticEmail.WebhookChanges

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **String** | New name, at most 150 characters. Left out or null keeps the current one; a blank name is refused. | [optional] 
**url** | **String** | New absolute http or https URL, at most 200 characters, that leads to a public internet address, not a private, loopback or other internal one. A URL other than the current one must answer a test notification, sent and signed the way the webhook sends, with a 2xx status before it is saved; the current URL sent back unchanged is not tested again. Left out or null keeps the current one; an empty URL is refused. | [optional] 
**isEnabled** | **Boolean** | True to send notifications, false to stop sending them. Left out or null keeps the current state. | [optional] 
**events** | [**WebhookEventChanges**](WebhookEventChanges.md) |  | [optional] 
**notifyOncePerEmail** | **Boolean** | True to send only the first occurrence of each event for an email, false to send every occurrence. Left out or null keeps the current setting. | [optional] 


