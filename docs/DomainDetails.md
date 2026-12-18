# ElasticEmail.DomainDetails

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **String** | The domain name, e.g. example.com. | 
**isDefault** | **Boolean** | Whether the account&#39;s default sender uses this domain. | 
**requiresVerification** | **Boolean** | True while SPF, DKIM or the tracking domain still fail verification; emails from the domain may be delivered poorly until fixed. | 
**hasEverBeenVerified** | **Boolean** | Whether the domain passed verification at least once. | 
**dns** | [**DomainDnsChecks**](DomainDnsChecks.md) |  | 
**dkimRecord** | [**DomainDkimRecord**](DomainDkimRecord.md) |  | [optional] 
**tracking** | [**DomainTracking**](DomainTracking.md) |  | 
**bounces** | [**DomainBounces**](DomainBounces.md) |  | 
**isMarkedForDeletion** | **Boolean** | Whether the domain&#39;s HTTPS tracking is scheduled for removal. | 


