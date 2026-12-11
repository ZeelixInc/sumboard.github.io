# Sharing and embedding

A dashboard reaches its viewers in one of two ways: a share link, or an embed inside your application. Both are created from the **Share** button in the editor, and both always show the last [published version](/versioning/) of the dashboard.

## Share links

On the **Share dashboard** tab, click **Add new link**. A dashboard can have several links, each with its own settings. Use **Copy link** to copy a link and **Edit link** to change it.

### Link settings

- **Link name**: a name for your own reference.
- **Language**: the language the dashboard opens in.
- **Dashboard width**: Full width, 2048, 1440 or 1024 pixels.
- **Allow filters**: lets viewers use the filter bar.
  - **Filters to share**: choose which filters viewers see.
  - Filters you do not share are fixed. Choose whether they use their **Default** value or the **Current** value you have selected in the editor.
  - External filters are always fixed on a share link, to their default or current value.
- **Password protection**: viewers have to enter a password (at least 8 characters) before they see the dashboard. Changing the password signs out everyone who opened the link before.
- **Allow schedules**: lets viewers [schedule email reports](/customer-facing/schedules/).
- **Override localisation**: a time zone, locale and currency for this link.

**Delete link** removes the link. Anyone who has it loses access.

:::info
Dashboards opened through a share link show a "Made with Sumboard" badge.
:::

## Embedding

On the **Embed in your app** tab, click **Add new embed**. Sumboard creates a **shared token** for the dashboard.

![Embedding](embed.jpg)

The shared token is not used in the browser directly. Your back-end signs it together with your workspace secret key, and can add the customer's identity and filter values. The result is the token your front-end gives to the Sumboard SDK. This is what makes the same dashboard show each customer only their own data.

Embed settings:

- **Allow filters**: lets viewers use the filter bar inside the embedded dashboard, and lets your application set filters through the SDK. When it is off, only the values in the token and the filters' defaults are used.
- **Allow schedules**: lets viewers [schedule email reports](/customer-facing/schedules/).
- **Revoke token**: invalidates the shared token. Embeds that use it stop working until you update your integration with a new one.

The tab also shows code examples for your back-end and front-end. The full guide is in [Embedding](/embedding/).

## Sharing a portal

To give your customers several dashboards with navigation, group them in an [Analytics portal](/customer-facing/portals/) and embed the portal.
