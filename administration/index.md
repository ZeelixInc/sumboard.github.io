# Workspace settings

Workspace settings are the defaults for everything in your workspace. Open them from the workspace menu in the top bar of the Editor.

![Workspace settings](workspace-settings.jpg)

**Settings** has these pages:

| Page | What it is for |
|---|---|
| **Workspace** | Organisation name, default language, formats, limits and the secret key. Described on this page. |
| [Users](/administration/users/) | Invite and remove team members. |
| **Billing** | Your plan and subscription. Visible to the workspace owner. |
| [Customisation](/administration/customization/) | Colour palettes for your charts. |
| [Notifications](/administration/notifications/) | Sender, support address and unsubscribe pages for scheduled emails. |
| [Export](/administration/export/) | File names, Excel template and PDF settings. |
| [Schedule](/administration/schedule/) | The custom schedule type. |
| [AI](/administration/ai/) | Your own AI provider key. Visible to admins and the owner. |

## Organisation settings

Most of these are defaults that a single dashboard can override in its [dashboard settings](/dashboard-editor/configuration/), and that an embed can set per viewer in the [token](/embedding/localization/).

- **Organization name**: the name of your workspace. It is not shown to your viewers.
- **Language**: the default language of dashboards in share links and embeds.
- **Timezone**: the default time zone for dates and times.
- **Locale**: how numbers, currencies and dates are formatted, for example English (United States).
- **Date and time formats**: whether date values show the date, the time or both by default.
- **Query Editor row limit**: how many rows the query editor previews. 100 by default.
- **Chart row limit**: how many rows a chart loads in the Editor. 5,000 by default. It applies to the Editor only, not to exports or to the dashboards your viewers open.
- **Currency** and **Precision value**: the default currency symbol and number of decimals.

Click **Update settings** to save.

## Secret key

The secret key signs the tokens of your embedded dashboards. See [Back-end setup](/embedding/backend/).

:::warning
Treat your secret key like a password. Anyone who has it can sign tokens for your dashboards. Keep it on your server, and never put it in front-end code or a public repository.
:::

**Generate new key** replaces the key. Applications that sign tokens with the old key lose access immediately, and this cannot be undone, so update your back-end at the same moment.

## Billing

The **Billing** page shows your plan and lets you change it or manage your subscription. Some features described in this documentation depend on your plan; the current plans are on the [pricing page](https://www.sumboard.io/pricing).
