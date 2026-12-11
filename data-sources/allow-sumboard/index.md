# Allow connections from Sumboard IP addresses

Many databases are behind a firewall that only accepts connections from known IP addresses. If yours is, add Sumboard's IP address to the allow list in your firewall or your cloud provider's network settings:

```
149.202.76.240
```

The same address is shown in the Editor when you add a SQL data source.

After you have added it, use **Test connection** in the data source dialog to check that Sumboard can reach your database.

For REST API data sources there is no IP address to allow. Instead, your API has to accept requests from the Sumboard domains. See [API data source connection](/data-sources/api-connection/).
