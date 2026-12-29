# Connect Claude or ChatGPT to a portal (MCP)

The people who use your [Analytics portal](/customer-facing/portals/) can connect their own AI app, such as Claude or ChatGPT, through MCP. They ask questions about their data and create charts from the AI app, and the charts are saved to their own dashboards in the portal.

They do not need a Sumboard account. Each connection belongs to one user of one tenant and reaches only that user's data.

:::warning A connection can stay active for one year
A connection lasts **up to one year** and does not depend on the user's login in your product. Sumboard is not told when you remove a user or a customer from your product, so **their AI app keeps its access until the connection is ended**. When you remove someone, end their connections from your server. See [End access when you remove a user or a tenant](#end-access-when-you-remove-a-user-or-a-tenant).
:::

## Before you start

- The portal is embedded, and your token names both the tenant and the user in `visibilityScope`. See [Embed a portal](/embedding/portal/). Without both, viewers do not see the option to connect.
- Every SQL data source you want to offer has at least one mandatory [safeguard](/data-sources/safeguards/). The AI app can use only the tables and reusable queries that your safeguards cover.
- For an API data source, the AI app can use a published reusable query only if its URL is filtered by a value from the token or by a locked filter.

## Turn it on

External AI apps are off by default. In the Editor:

1. Open **Portals** and open your portal.
2. Under **Data sources**, choose the data sources the AI app may use.
3. In the **AI Ask Bar** card, turn on **External AI apps**. The Ask Bar itself can stay off.
4. Optional: turn on **Use only reusable queries**, so the AI app builds only on published queries from your [Query library](/query-library/) and never reads your tables directly. This setting is shared with the Ask Bar.
5. Click **Publish**.

## How a user connects

1. In the portal's sidebar, the user clicks **Connect an external AI app (Claude, ChatGPT…)**.
2. They click **Connect AI assistant**. Sumboard creates a personal address.
3. They copy the address and add it to their AI app as a custom connector (a remote MCP server). Whether this is available depends on the AI app and the user's plan.
4. The AI app opens the address and is connected. There is no Sumboard login.

### The personal address

The address is a link made for one user. It replaces a login: it proves that the user created it from inside your portal.

- **It connects one AI app.** Once an app has connected, nobody else can connect with the same address. A second AI app needs its own address.
- **It has to be used within 10 minutes.** After that, the user creates a new one.
- **It is personal.** Whoever uses the address first gets that user's access, so users should not share it.

These limits apply to connecting only. After connecting, the user can keep working in their AI app until the connection ends.

## What the AI app can do

| It can | It cannot |
|---|---|
| See which data sources, tables and reusable queries are available to it | See tables that no safeguard covers |
| Create, change and run charts on the user's own dashboards | Change the dashboards you published |
| Create, rename and delete the user's own dashboards | See another tenant's data |
| | Change data in your database |

Sumboard checks every query before it runs. It has to be a single read-only `SELECT` that uses only built-in database functions, and your safeguards are added on the server, never by the AI app.

The values in `params` are saved with the connection, and updated each time the user opens the portal. If you reduce what a user may see, their AI app keeps the previous values until they open the portal again. To apply the change at once, end their connection and let them connect again.

## How a connection ends

| What happens | Effect on the connection |
|---|---|
| The user clicks **Disconnect** in the portal | Ends at once |
| Your server [ends it through the API](#end-access-when-you-remove-a-user-or-a-tenant) | Ends at once |
| One year passes | Ends |
| You turn off **External AI apps** and publish the portal | Paused. It works again if you turn the setting back on |
| You remove the user or the tenant from your product | <mark>**Nothing. The connection stays active**</mark> |

Users find their connections in the portal, under **Connect an external AI app (Claude, ChatGPT…)**, with the date each one lasts until. Charts and dashboards made through a connection stay in the portal after it ends.

## End access when you remove a user or a tenant

Call this from your server as part of removing a user or a customer:

```
POST https://app.sumboard.io/api/sso/v1/extern/oauth/embed/connections/end
```

1. **Sign a short-lived token** with your secret key from **Organization settings**. This is a different token from the embed token.
2. **Send the request** with the same `tenantId` and `tenantUserId` you use in `visibilityScope`.

```js
import { sign } from 'jsonwebtoken';

const companyId = '<COMPANY_ID>';
const companySecretKey = '<COMPANY_SECRET_KEY>';

async function endAiConnections({ tenantId, tenantUserId }) {
  // An empty tenantId would end the connections of every tenant.
  if (!tenantId) throw new Error('tenantId is required');

  const token = sign({ companyId, purpose: 'mcp-connections' }, companySecretKey);

  const response = await fetch(
    'https://app.sumboard.io/api/sso/v1/extern/oauth/embed/connections/end',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ tenantId, tenantUserId }),
    },
  );

  if (!response.ok) throw new Error(`Could not end AI connections: ${response.status}`);

  return response.json(); // { ended: 2 }
}

// One user of a tenant
await endAiConnections({ tenantId: 'customer-42', tenantUserId: 'user-7' });

// Every user of a tenant
await endAiConnections({ tenantId: 'customer-42' });
```

:::danger Always send a tenantId
A request without `tenantId` ends the connections of **all** your tenants.
:::

- The token is accepted for five minutes after it is signed, so sign a new one for each request.
- `<COMPANY_ID>` is the ID of your Sumboard workspace. If you do not know it, write to support@sumboard.io.
- The response says how many connections were ended, including addresses that were created but not used yet.
- To limit the request to one portal, add that portal's shared token as `linkId` in the body.

### See who is connected

A `GET` request to `https://app.sumboard.io/api/sso/v1/extern/oauth/embed/connections`, with a token signed the same way, lists the active connections of all your portals. Each one has the tenant, the user, the name of the AI app and the date access ends (`accessExpiresAt`).
