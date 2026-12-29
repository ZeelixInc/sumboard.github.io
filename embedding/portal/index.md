# Embed a portal

An [Analytics portal](/customer-facing/portals/) is a set of dashboards with its own navigation. You embed it the same way as a single dashboard, with two differences: you pass a `portalId` to the SDK, and the token says which tenant and user the viewer is.

## 1. Create the embed

In the Editor, open **Portals**, open your portal and click **Embed**. Sumboard shows the portal's **shared token**. Creating the embed publishes the portal if it has never been published.

## 2. Sign the token

```js
import { sign } from 'jsonwebtoken';

const st = '<PORTAL_SHARED_TOKEN>';
const companySecretKey = '<COMPANY_SECRET_KEY>';

const token = sign(
  {
    st,
    params: {
      customer: [{ value: 'customer-42' }],
    },
    visibilityScope: {
      tenantId: 'customer-42',
      tenantUserId: 'user-7',
    },
  },
  companySecretKey,
  { expiresIn: '1h' },
);
```

- `params` holds the filter values the viewer cannot change, exactly as for a dashboard. See [Embed with a static token parameter](/embedding/static-token/).
- `visibilityScope` tells Sumboard who the viewer is, so the dashboards they create are stored for them:
  - `tenantId`: the customer (the company or account) the viewer belongs to.
  - `tenantUserId`: the individual user.

Both are plain strings from your own system. A viewer needs both to create and edit their own dashboards. Without them, the viewer can still browse the dashboards you published in the portal. Both are also needed to [connect an AI app](/customer-facing/mcp/).

You can also pass `config` to set the language, time zone and formats. See [Dashboard localization](/embedding/localization/).

## 3. Show the portal

Add the container element and initialise the SDK with `portalId`:

```html
<div id="sumboard" style="width: 100%; height: 100vh;"></div>
```

```js
import { Sumboard } from '@sumboard/sdk';

const sumboard = new Sumboard();

fetch('https://your-backend.com/api/portal-token')
  .then((response) => response.json())
  .then(({ token }) => sumboard.init({ token, portalId: '<PORTAL_ID>' }));
```

`<PORTAL_ID>` is the ID of the portal. You find it in the address bar when the portal is open in the Editor: it is the part after `/portals/`.

A portal has its own sidebar and pages, so give it the full height of your page.

## Why the tenant matters

`params` and `visibilityScope` do two different jobs:

- `params` limits the **data**: your queries and [safeguards](/data-sources/safeguards/) filter on it.
- `visibilityScope` limits the **dashboards**: which user-made dashboards the viewer can see and edit.

Set both from your own session on the server, never from a value sent by the browser.

In the Editor, the dashboards your customers created are listed under **Dashboards > Created by users**, with the tenant they belong to.
