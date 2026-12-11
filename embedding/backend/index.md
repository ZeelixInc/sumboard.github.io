# Generating a Sumboard token

The embedded dashboard is authorised by a token that your back-end signs. Create an endpoint in your back-end that returns this token to your logged-in user, and call it from your front-end before you load the dashboard.

## What you need

- The **shared token** of the dashboard. In the Editor, open the dashboard, click **Share**, go to **Embed in your app** and add an embed.
- The **secret key** of your workspace, from **Settings > Workspace**.

## Sign the token

The token is a standard JSON Web Token (JWT), signed with your secret key. Any JWT library works. Here is an example for **Node.js**:

```js
import { sign } from 'jsonwebtoken';

const st = '<DASHBOARD_SHARED_TOKEN>';
const companySecretKey = '<COMPANY_SECRET_KEY>';

const token = sign({ st }, companySecretKey, { expiresIn: '1h' });
```

Replace `<DASHBOARD_SHARED_TOKEN>` with the dashboard's shared token and `<COMPANY_SECRET_KEY>` with your secret key. Return the token to your front-end and pass it to the SDK's `init` method. See [Simple embed](/embedding/simple/).

## What the token can contain

| Field | Required | Purpose |
|---|---|---|
| `st` | Yes | The shared token of the dashboard or portal. |
| `params` | No | Filter values that the viewer cannot change, such as the customer's ID. See [Embed with a static token parameter](/embedding/static-token/). |
| `config` | No | Language, time zone and formats for this viewer. See [Dashboard localization](/embedding/localization/). |
| `visibilityScope` | For portals | The tenant and user the viewer belongs to. See [Embed a portal](/embedding/portal/). |
| `exp` | Recommended | Expiry time. Sumboard rejects an expired token. Most JWT libraries set it with an option such as `expiresIn`. |

## Keep the secret key safe

:::warning
Treat the secret key like a password. Anyone who has it can sign tokens for your dashboards.

- Sign tokens on your server only. Never put the secret key in front-end code or in a mobile app.
- Do not commit it to a repository. Load it from your secret store or an environment variable.
- Give tokens an expiry, so a leaked token stops working.
:::

If the key is exposed, generate a new one with **Generate new key** in **Settings > Workspace**. Tokens signed with the old key stop working immediately, so update your back-end at the same time.

To cut off one dashboard without changing the key, use **Revoke token** on its embed. See [Sharing and embedding](/dashboard-editor/sharing/#embedding).
