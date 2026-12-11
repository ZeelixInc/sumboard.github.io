# Installation

You embed Sumboard in your web application with the Sumboard SDK, a small JavaScript package. The SDK places the dashboard on your page in a frame it manages, and passes it a token that your back-end has signed.

## How embedding works

1. In the Editor, you create an embed for a dashboard (or a portal) and get its **shared token**.
2. Your **back-end** signs a token with the shared token and your workspace **secret key**. The token can also carry who the viewer is and how the dashboard should be localised.
3. Your **front-end** gives the signed token to the SDK, which loads the dashboard.

The secret key never leaves your server, and the viewer cannot change what is inside the signed token.

## What you can embed

- **A dashboard**, exactly as you built it in the Editor. See [Simple embed](/embedding/simple/).
- **A dashboard that shows each customer their own data**, by putting the customer's identity in the token. See [Embed with a static token parameter](/embedding/static-token/).
- **A dashboard controlled by your own filters**, set from your application's UI. See [Embed with your application filters](/embedding/app-filters/).
- **An Analytics portal**, a set of dashboards with navigation where your customers can also build their own. See [Embed a portal](/embedding/portal/).

These can be combined. A typical integration uses a token parameter for the customer and lets viewers use the dashboard's own filters.

## Install the SDK

```sh
npm install @sumboard/sdk
```

If you use TypeScript and set filters from your code, also install the types:

```sh
npm install @sumboard/types
```

:::warning Upgrading from `@zeelix/sdk`
Earlier versions of the SDK were published as `@zeelix/sdk`. If your integration still uses it, switch to `@sumboard/sdk`. Three things change:

- the package name: `@sumboard/sdk` (and `@sumboard/types`)
- the class name: `Sumboard` instead of `Zeelix`
- the id of the container element: `sumboard` instead of `zeelix`
:::

## Next

1. [Back-end setup](/embedding/backend/): sign the token.
2. [Simple embed](/embedding/simple/): show the dashboard.
