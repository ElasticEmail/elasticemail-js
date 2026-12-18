# ElasticEmail.EmailTransactionStatus

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**transactionId** | **String** | The send&#39;s transaction id. | 
**progress** | [**EmailTransactionProgress**](EmailTransactionProgress.md) |  | 
**recipientCount** | **Number** | How many recipients the send has. | 
**pendingCount** | **Number** | How many emails are still waiting to be sent or retried. | 
**deliveredCount** | **Number** | How many emails were delivered. | 
**failedCount** | **Number** | How many emails were not delivered; Failed says which and why. | 
**openedCount** | **Number** | How many delivered emails were opened. | 
**clickedCount** | **Number** | How many delivered emails had a link clicked. | 
**unsubscribedCount** | **Number** | How many recipients unsubscribed. | 
**abuseReportCount** | **Number** | How many recipients reported the email as spam. | 
**failed** | [**[EmailRecipientFailure]**](EmailRecipientFailure.md) | Every recipient that was not delivered, and why. Empty when there is none. | 
**recipients** | [**EmailTransactionRecipients**](EmailTransactionRecipients.md) |  | [optional] 
**messageIds** | **[String]** | The message id of every email in the send, when includeMessageIds was asked for. | [optional] 


