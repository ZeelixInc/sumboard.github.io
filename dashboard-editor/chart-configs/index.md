# Chart configuration

Select a chart to open its configuration sidebar. Every chart type has the same structure there; the options inside depend on the type.

![configuration sidebar](config-sidebar.jpg)

## The sidebar

- **Type**: the chart type. You can switch it at any time; Sumboard keeps the query and maps the columns again.
- **Data source**: where the chart's data comes from. **Query type** is either **Query library** (a published query from the [Query library](/query-library/)) or **Custom query** (a query written for this chart in the [query editor](/dashboard-editor/query-editor/)).
- **Data** tab: which columns are used and how each one is formatted.
- **Style** tab: how the chart looks.

## Configuring a chart

1. Add a chart and choose its type.
2. Choose a query from the Query library, or write a custom query.
3. In the **Data** tab, map your columns to the chart. Sumboard picks columns that fit the chart type, and you can change them.
4. In the **Style** tab, set the title, legend, labels and sorting.

![Columns config](column-config.jpg)

## Column types and formats

Each column has a **Display name** and a **Column Type**: **Date/Time**, **Number**, **Text** or **Duration**. The type decides how values are shown and which format options you get. The full list is on the [Charts](/charts/#column-types-and-formats) page.

Defaults such as currency, number precision and date formats come from your [Workspace settings](/administration/) and can be changed for one dashboard in its [settings](/dashboard-editor/configuration/).

## Options on every chart

In the **Style** tab:

- **Chart title**: show or hide the title.
- **Hide border**: remove the border around the chart.
- **Display options**: **Hide on desktop** and **Hide on PDF**. Tables also have **Hide when empty**.

## Interactive charts

Charts are interactive in the Editor and for your viewers:

- Hovering over a data point shows its values.
- Clicking a legend item hides or shows that series.
- Table columns can be sorted by clicking the header.

![Charts interactivity](interactions.jpg)

## Chart colours

Charts take their colours from a colour palette. Create palettes under **Settings > Customisation**, and choose one for a dashboard with **Theme** in its dashboard settings. See [Dashboard themes](/administration/customization/).

![Select a custom theme](theme.jpg)

## Time zones

Dates and times are shown in the time zone of the dashboard. The default comes from the workspace, can be changed for one dashboard in its settings, and can be set for each viewer in the [embed token](/embedding/localization/).
