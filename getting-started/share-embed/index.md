# Share or embed

There are two ways to put a dashboard in front of people: a share link, or an embed inside your own application. Both are set up from the **Share** button in the editor.

Viewers always see the last published version of the dashboard, so [publish](/versioning/) it first.

## Share a dashboard with a link

Open **Share**, stay on the **Share dashboard** tab and add a link. Each link has its own settings: a name and language, the dashboard width, which filters viewers can use, an optional password, and whether viewers can schedule emails.

A dashboard can have several links, for example one per audience.

See [Sharing and embedding](/dashboard-editor/sharing/) for all link settings.

## Embed a dashboard in your application

Open **Share**, go to the **Embed in your app** tab and add an embed. Sumboard shows the dashboard's **shared token**.

![embedding](embed.jpg)

To embed the dashboard:

1. Your back-end signs a token with the shared token and your workspace **secret key**. This token can also carry the customer's identity, so each customer sees only their own data.
2. Your front-end passes that token to the [Sumboard SDK](/embedding/), which shows the dashboard on your page.

Follow the [embedding guide](/embedding/) for the code.

## Embed a whole portal

If you want to give your customers several dashboards at once, with navigation and the option to build their own, embed an [Analytics portal](/customer-facing/portals/) instead of a single dashboard.
