# Dashboard settings

Dashboard settings apply to one dashboard. Most of them start from your [workspace defaults](/administration/): a setting shows the organisation default until you override it, and **Reset** returns it to the default.

Open them with the **Settings** button in the editor.

## Appearance & performance

- **Theme**: the colour palette of the charts. Choose a predefined palette (Default, Classic, Muted, Bright, Grayscale) or one of your own. See [Dashboard themes](/administration/customization/).
- **Background color**: the background colour of the dashboard page.
- **Use cached results**: stores query results for a number of minutes so the dashboard loads faster. See [Caching](/dashboard-editor/caching/).

## Calendar

Settings for the time range filter on this dashboard:

- **Compare with**: lets viewers compare the selected range with another period. On by default.
- **Calendar range limit**: the maximum number of days a time range can cover. 0 means no limit.
- **Include time**: shows the time of day next to the start and end dates. On by default.

## Localisation

Overrides the workspace defaults for this dashboard. Empty fields fall back to the organisation default.

- **Language**
- **Timezone**
- **Locale**
- **Date format**
- **Currency**
- **Precision**

See [Localization](/dashboard-editor/localization/).

## PDF layout

Settings for PDF exports and scheduled PDF reports of this dashboard. Each one shows the organisation default; click **Override** to change it for this dashboard.

- **Orientation**: Portrait or Landscape.
- **Paper size**: A0 to A4.
- **Font size**: Extra Small, Small, Base, Large or Extra Large.
- **Show filters in PDF export**

See [PDF view](/layouts/pdf/).

## Custom schedule type

Controls whether viewers of this dashboard can create schedules that are triggered by your own system instead of a fixed time. By default the dashboard follows the workspace setting; override it to turn the option on or off for this dashboard and to set its title and description in each language. See [Schedule settings](/administration/schedule/).

## Dashboard translation

**Edit translation JSON file** opens all translations of the dashboard as JSON. See [Localization](/dashboard-editor/localization/).
