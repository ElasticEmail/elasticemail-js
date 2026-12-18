# ElasticEmail.SmtpCredentialDetails

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **String** | The SMTP username, an email address, unique across Elastic Email. Used in the credential&#39;s path. | 
**createdAt** | **Date** | When the credential was created. | 
**lastUsedAt** | **Date** | When the credential was last used, when it has been. | [optional] 
**expiresAt** | **Date** | When the credential stops working, when it was given an expiry. | [optional] 
**allowedIpRanges** | **[String]** | IP addresses and ranges (single address, CIDR or a-b range) the credential can be used from. Empty when it can be used from any address. | 


