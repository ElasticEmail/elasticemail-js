# ElasticEmail.ListToAdd

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **String** | Name for the list, at most 128 characters, without an apostrophe, slash, backslash, newline or tab. It must not be the name of another list or segment on the account, nor &#39;All Contacts&#39;, the built-in segment of every contact. | 
**allowUnsubscribe** | **Boolean** | Whether the unsubscribe page lets a recipient leave only this list, rather than unsubscribe from all email. Left out, it does not. | [optional] 
**emails** | **[String]** | Addresses of existing contacts to put on the list, at most 1,000. Left out or empty creates an empty list. | [optional] 


