# ElasticEmail.EmailOptions

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**delayMinutes** | **Number** | How many minutes to hold the email before sending it, at most 50400 (35 days). Leave it out to send now. | [optional] 
**poolName** | **String** | Name of the account&#39;s IP pool to send through. | [optional] 
**channelName** | **String** | Name of the channel the send is reported under. | [optional] 
**encoding** | [**EmailEncoding**](EmailEncoding.md) |  | [optional] 
**trackOpens** | **Boolean** | Whether opens are tracked. Leave it out for the account&#39;s setting; only some accounts may turn it off. | [optional] 
**trackClicks** | **Boolean** | Whether clicks are tracked. Leave it out for the account&#39;s setting; only some accounts may turn it off. | [optional] 


