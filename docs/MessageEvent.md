# ElasticEmail.MessageEvent

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | [**EventType**](EventType.md) |  | 
**date** | **Date** | UTC time at which the event was recorded. | 
**nextTryOn** | **Date** | UTC time at which a temporarily failed delivery will be retried. | [optional] 
**message** | **String** | Error or bounce detail when the event includes one. | [optional] 
**to** | **String** | Recipient address associated with the event. | [optional] 
**messageCategory** | [**EventMessageCategory**](EventMessageCategory.md) |  | [optional] 
**ipAddress** | **String** | Sending IP address, when the event records one. | [optional] 
**poolName** | **String** | Name of the sending pool, when the event records one. | [optional] 


