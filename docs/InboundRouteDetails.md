# ElasticEmail.InboundRouteDetails

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **String** | Identifier of the route, a UUID, used in its path. | 
**name** | **String** | Name the route is listed under, unique on the account. | 
**filterType** | [**InboundFilterType**](InboundFilterType.md) |  | 
**filter** | **String** | Pattern the recipient address or subject is matched against, ignoring case. See FilterType for the patterns. | 
**action** | [**InboundAction**](InboundAction.md) |  | 
**destination** | **String** | Email address mail is forwarded to (ForwardToEmail) or URL it is posted to (NotifyViaHttp, NotifyViaHttpRaw). Absent for Stop. | [optional] 
**position** | **Number** | Where the route runs among the account&#39;s routes, 1 being first. Every route whose filter matches runs, in this order, until a matching Stop route ends the run. | 


