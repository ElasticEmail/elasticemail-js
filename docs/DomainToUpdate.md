# ElasticEmail.DomainToUpdate

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**usesVerp** | **Boolean** | Whether bounces for this domain are returned to a VERP address rather than the sender. | [optional] 
**customBouncesDomain** | **String** | Domain that bounces are addressed to, e.g. bounces.example.com. Null leaves it unset. | [optional] 
**isCustomBouncesDomainDefault** | **Boolean** | Whether the custom bounces domain is used by default. | [optional] 
**certificateStatus** | [**DomainCertificateStatus**](DomainCertificateStatus.md) |  | [optional] 


