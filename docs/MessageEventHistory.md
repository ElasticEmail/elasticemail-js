# ElasticEmail.MessageEventHistory

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**messageId** | **String** | The message identifier that was read. | 
**transactionId** | **String** | The transaction that sent this message, when retained event records identify it. | [optional] 
**events** | [**[MessageEvent]**](MessageEvent.md) | Every retained public event for this recipient, in chronological order. | 
**eventHorizon** | [**EventHorizon**](EventHorizon.md) |  | 


