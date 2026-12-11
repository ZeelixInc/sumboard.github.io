# Data connections

A data source is a connection to one of your databases or to your REST API. Charts, custom filters and reusable queries all run their queries through a data source.

## Supported data sources

You can connect these types from the Editor:

- PostgreSQL
- MySQL
- Microsoft SQL Server
- MariaDB
- REST API

:::info
To connect a MongoDB database, or if you need a data source that is not on this list, write to support@sumboard.io.
:::

## Add a connection

:::info
Create a database user with read-only rights for Sumboard. See [Database security](/data-sources/database-security/).
:::

Open **Data Sources** in the top navigation and click **Connect data source**. Choose the connection type and fill in the details. If your database is behind a firewall, first [allow connections from Sumboard's IP address](/data-sources/allow-sumboard/).

![Connect a SQL data source](sql-final.jpg)

For **PostgreSQL**, **MySQL**, **Microsoft SQL Server** and **MariaDB**, fill in:

- Connection name
- Host
- Port
- Database
- Username and password
- **Connect via SSL**: turn it on to encrypt the connection to your database

For a **REST API**, see [API data source connection](/data-sources/api-connection/).

Click **Test connection** to check the details before you save. Sumboard opens a connection and reports whether it succeeded, or shows the error from your database.

:::info
Connection credentials are encrypted in transit and at rest.
:::

## Default data source

One data source is the workspace default, marked with a **Default** badge. New charts and custom filters start with it selected. To change it, open the menu of another data source and choose **Set default**.

## Demo data

Every new workspace has a read-only demo connection, **[Demo] Sumboard public**, with a demo dashboard and a few demo queries in the Query library. It cannot be edited.

## Safeguards

For SQL data sources you can define safeguards: conditions, such as a tenant filter, that Sumboard adds to every query on the tables you protect. See [Safeguards](/data-sources/safeguards/).

## Limits

- A query can run for up to 10 minutes before it is stopped.
- In the Editor, a chart loads up to 5,000 rows and the query editor previews up to 100 rows. Both limits can be changed in [Workspace settings](/administration/). They do not apply to exports or to dashboards opened by your viewers.
