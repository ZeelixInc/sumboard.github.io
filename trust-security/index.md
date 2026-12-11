# Data privacy and security FAQ
:::warning
The following Data privacy and security FAQ and answers may change at any time. The [Terms and conditions](https://www.sumboard.io/terms-of-use/) and [Privacy policy](https://www.sumboard.io/privacy-policy/) take precedence over this FAQ.

**Last modified: 11.12.2026**
:::

## How does Sumboard connect to my database?
Sumboard connects from its servers directly to the data source you specify, with the credentials you provide. You can turn on SSL for each connection so that data is encrypted in transit, and you can restrict access on your side to [Sumboard's IP address](/data-sources/allow-sumboard/). We recommend a database user with read-only rights. See [Database security](/data-sources/database-security/).

## Do you store any data on your server?
We do not store your data on our servers. Sumboard queries your data sources when a dashboard is opened and shows the result. Your data stays in your own database.

:::info
The only exception is caching, which is off by default. When you turn it on for a dashboard, query results are kept for the time you set and removed when it expires.
:::

## Do you have access to my data? Can you see my dashboards?
We do not look at your data or your dashboards unless you ask us to, for support or troubleshooting. Your dashboards are accessible only to the users of your workspace and to the people you share them with.

## How do you keep one customer from seeing another customer's data?
In an embedded dashboard, your back-end signs a token that says who the viewer is. The viewer cannot change it. Your queries filter on that value, and with [safeguards](/data-sources/safeguards/) Sumboard adds the tenant condition to every query on the tables you protect. If a mandatory safeguard cannot be applied, the query does not run.

## Is AI allowed to read my data?
AI features follow the same rules as everything else. A query written by AI is checked before it runs: it has to be a single read-only `SELECT`, and the customer's tenant filter is added by Sumboard on the server, never by the AI model. You can limit AI to the published queries in your Query library, and you can use your own AI provider key. See [AI in Sumboard](/ai/).

## What measures do you have in place to prevent unauthorized access to data?
Access to the Editor requires a user account in your workspace, with roles for owners, admins and editors. Embedded dashboards require a token signed with your secret key, share links can be protected with a password, and you can revoke a link or an embed at any time. Credentials for your data sources are encrypted in transit and at rest.

## Are data transmissions encrypted? If so, what encryption protocols do you use?
Yes. Traffic between your users and Sumboard is encrypted with TLS, and connections between Sumboard and your data sources can be encrypted with SSL/TLS.

## Where are your servers located?
Our servers are hosted in Europe, on OVH infrastructure.

## Are there any compliance certifications or standards that your platform adheres to?
Sumboard operates under the GDPR. Our hosting provider, OVH, is certified for ISO 27001, SOC 1 and SOC 2. These are certifications of OVH's infrastructure.

## Can I run Sumboard on my own infrastructure?
Yes, Sumboard can be deployed on-premise. Write to support@sumboard.io to discuss it.
