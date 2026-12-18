# ElasticEmail.InboundRouteChanges

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **String** | New name, at most 255 characters. Left out or null keeps the current one; a blank name is refused. | [optional] 
**filterType** | [**InboundFilterType**](InboundFilterType.md) |  | [optional] 
**filter** | **String** | New pattern, as InboundRouteToAdd describes. Left out or null keeps the current one. | [optional] 
**action** | [**InboundAction**](InboundAction.md) |  | [optional] 
**destination** | **String** | New destination, as InboundRouteToAdd describes. Left out or null keeps the current one where it suits the action: an email address for ForwardToEmail, a URL for NotifyViaHttp and NotifyViaHttpRaw. | [optional] 


