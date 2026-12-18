# ElasticEmail.ApiKeyDetails

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **String** | Name of the key, unique on the account, used in its path. | 
**accessLevels** | [**[AccessLevel]**](AccessLevel.md) | Access levels the key holds. An operation the key calls is refused with forbidden unless the key holds the access level the operation names in x-access-level. | 
**createdAt** | **Date** | When the key was created. | 
**lastUsedAt** | **Date** | When the key was last used, when it has been. | [optional] 
**expiresAt** | **Date** | When the key stops working, when it was given an expiry. A key without one works until it is deleted. | [optional] 
**allowedIpRanges** | **[String]** | IP addresses and ranges (single address, CIDR or a-b range) the key can be used from. Empty when it can be used from any address. | 


