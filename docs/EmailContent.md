# ElasticEmail.EmailContent

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**from** | **String** | The sender, with an optional name, e.g. John Doe &lt;john@example.com&gt;. Its domain must be verified on the account. May be left out when TemplateName names a template that has a sender. | [optional] 
**replyTo** | **String** | Where replies go, with an optional name, e.g. Support &lt;support@example.com&gt;. | [optional] 
**subject** | **String** | The subject line. | [optional] 
**templateName** | **String** | Name of a template on the account to send. Body parts given as well replace the template&#39;s own. | [optional] 
**body** | [**[EmailBodyPart]**](EmailBodyPart.md) | The body, at most one part of each type. | [optional] 
**merge** | [**[EmailMergeField]**](EmailMergeField.md) | Merge fields shared by every recipient, used in the content as {name}. | [optional] 
**headers** | [**[EmailHeader]**](EmailHeader.md) | Custom email headers. | [optional] 
**postback** | **String** | Value returned in the email&#39;s delivery notifications, to tie them to this send. | [optional] 
**envelopeFrom** | **String** | The envelope (return-path) sender, with an optional name, when it should differ from From. | [optional] 
**attachFiles** | **[String]** | Names of files already uploaded to the account, to attach. Files sent with the request itself go as parts of the operation that takes attachments, never here. | [optional] 
**utm** | [**EmailUtm**](EmailUtm.md) |  | [optional] 


