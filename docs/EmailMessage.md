# ElasticEmail.EmailMessage

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**messageId** | **String** | The email&#39;s message id. | 
**transactionId** | **String** | The send it belongs to. | 
**from** | **String** | The sender. | [optional] 
**envelopeFrom** | **String** | The envelope (return-path) sender. | [optional] 
**to** | **String** | The recipient. | 
**subject** | **String** | The subject line. | [optional] 
**body** | **String** | The body as HTML. | [optional] 
**status** | [**EmailMessageStatus**](EmailMessageStatus.md) |  | 
**statusChangedAt** | **Date** | When the status last changed. | 
**sentAt** | **Date** | When the email was sent, once it has been. | [optional] 
**openedAt** | **Date** | When the email was first opened, if it has been. | [optional] 
**clickedAt** | **Date** | When a link in the email was first clicked, if one has been. | [optional] 
**error** | **String** | Why the email was not delivered, when it was not. | [optional] 
**attachments** | [**[EmailMessageAttachment]**](EmailMessageAttachment.md) | The files the email carried. | 


