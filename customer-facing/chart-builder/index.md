# Chart builder

With the chart builder, the people who use your [Analytics portal](/customer-facing/portals/) create their own charts by dragging columns onto a chart. They do not need SQL, and they never see your tables or queries.

They can build only on queries your team has published in the [Query library](/query-library/), so their charts use the same definitions as yours.

![Building a bar chart: columns on the left, and Filters, Values, Group by and Compare by around the chart](chart-builder.jpg)

## Before you start

- The portal is embedded, and your token names both the tenant and the user in `visibilityScope`, so that viewers can have dashboards of their own. See [Embed a portal](/embedding/portal/).
- At least one reusable query is **published** in the Query library. Give it a clear name and description: viewers see these when they choose their data.
- Every SQL data source you want to offer has at least one mandatory [safeguard](/data-sources/safeguards/). Without one, viewers cannot save a chart built on it.
- For an API data source, a reusable query is offered only if its URL is filtered by a value from the token or by a locked filter.

## Turn it on

The chart builder is off by default. In the Editor:

1. Open **Portals** and open your portal.
2. Under **Data sources**, choose the data sources viewers may build on.
3. In the **Customization** card, turn on **Customization**, then **Create charts**.
4. Click **Publish**.

The chart builder does not depend on the AI Ask Bar. You can offer either one, or both.

## How a viewer builds a chart

A viewer starts with **New chart** on the portal's home page, or with **Build chart** on one of their own dashboards.

1. **Chart type.** Choose a number, bar, line, pie or table chart. It can be changed later.
2. **Select data.** Choose one of the published reusable queries. Viewers can search by name or description, and filter by folder.
3. **Build chart.** Drag columns onto the chart. The preview updates after each change.
4. **Save chart.** The chart is added to the viewer's own dashboard.

### Where columns go

| Area | What it does | Available for |
|---|---|---|
| **Values** | What is measured, for example revenue | All chart types |
| **Group by** | One bar, point, slice or row per group | Bar, line, pie and table |
| **Compare by** | Splits each group, for example by region | Bar, line and table |
| **Filters** | Limits which data the chart uses | All chart types |

An area appears when it is useful: a viewer adds a value first, then a group, then a comparison. A line chart needs a date in **Group by**. A table without a **Group by** shows a plain list of rows.

### Options for a column

The menu of a column on the chart offers, depending on the column:

- **Summarize by**: sum, average, minimum, maximum, count or distinct count.
- **Group dates by**: day, week, month, quarter or year.
- **Sort**: by size, by date or alphabetically.
- **Show**: all groups, the top 5 or the top 10.
- **Format**: how the values are displayed.

### Filters

A filter can have a **fixed value**, set inside the chart, or follow a **dashboard filter**. Filters that are already part of the reusable query appear on their own, and follow the dashboard.

## Limits

| | Bar and line | Number and pie | Table |
|---|---|---|---|
| Values | Up to 3 | 1 | Up to 3, or 10 columns in a plain list |
| Group by | 1 | Pie: 1. Number: none | Up to 3 |

A chart shows at most 10,000 rows. If an API returns more than that, the viewer is asked to narrow the data with a filter.

## How the data stays safe

- Viewers can use only published reusable queries from the data sources you chose for the portal.
- Sumboard writes the query on the server from the viewer's choices. Nothing a viewer types becomes SQL.
- Your safeguards are added to every query, as in any other chart. A chart whose safeguard cannot be applied does not run.

## If a reusable query is missing from the list

Check that:

- it is published, not only saved as a draft
- its data source is selected in the portal, and the portal is published
- for an API data source, its URL is filtered by a token or locked filter value
