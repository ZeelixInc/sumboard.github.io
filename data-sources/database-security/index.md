# Database security

Sumboard connects to your database to run the queries behind your charts. These steps keep that connection as limited as it needs to be.

## Use a read-only user

Create a dedicated database user for Sumboard with read rights only, and give it access only to the tables or views your dashboards need. Sumboard never needs to write to your database.

## Encrypt the connection

Turn on **Connect via SSL** in the data source dialog so that data is encrypted between Sumboard and your database.

## Restrict network access

If your database is behind a firewall, allow only [Sumboard's IP address](/data-sources/allow-sumboard/) rather than opening the database to the internet.

## Limit every query to the right customer

If several of your customers share one database, use [safeguards](/data-sources/safeguards/). A safeguard adds a condition, such as a tenant filter, to every query that reads a protected table. When a mandatory safeguard cannot be applied, the query does not run.

## Protect your credentials

- Database credentials are encrypted in transit and at rest.
- Keep your workspace **secret key** on your server. It signs the tokens of your embedded dashboards. See [Back-end setup](/embedding/backend/).

For specific security questions, see the [Data privacy and security FAQ](/trust-security/) or write to support@sumboard.io.
