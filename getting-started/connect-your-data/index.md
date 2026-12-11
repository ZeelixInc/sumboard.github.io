# Connect your data

Sumboard reads data from your SQL database or from your own REST API. It runs your queries when a dashboard is opened; it does not copy your database.

![Connect data source](connect-data-1.jpg)

:::tip
Every new workspace comes with a demo connection, **[Demo] Sumboard public**, and a demo dashboard built on it. You can explore Sumboard with it before connecting your own data. You find it under **Data Sources**.
:::

## Add a data source

1. Open **Data Sources** in the top navigation.
2. Click **Connect data source** and choose the type: PostgreSQL, MySQL, Microsoft SQL Server, MariaDB or REST API.
3. Fill in the connection details and click **Test connection**.
4. Save the connection.

If your database is behind a firewall, [allow connections from Sumboard's IP address](/data-sources/allow-sumboard/) first.

See [Data connections](/data-sources/) for the fields of each type, and [API data source connection](/data-sources/api-connection/) for REST APIs.

:::tip
A dashboard can combine charts from several data sources.
:::

## Next steps

- If several of your customers share one database, set up [safeguards](/data-sources/safeguards/) so every query is limited to the right customer.
- [Create your first dashboard](/getting-started/create-dashboard/).
