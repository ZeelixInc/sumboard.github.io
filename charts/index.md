# Introduction

A chart is one unit of a dashboard: it runs a query on a data source and shows the result. A dashboard is built from several charts, which can use different data sources.

All chart settings are in the sidebar that opens when you select a chart.

![Sidebar config](sidebar-config.jpg)

## Chart types

| Type | Use it for |
|---|---|
| [Bar, Grouped bar, Stacked bar](/charts/bar/) | Comparing values across categories |
| [Line, Grouped Line](/charts/line/) | Trends over time, with optional area fill |
| [Pie](/charts/pie/) | Shares of a total |
| [Doughnut](/charts/doughnut/) | Shares of a total, with the total in the centre |
| [Number](/charts/number/) | A single key metric |
| [Text](/charts/text/) | Custom HTML, with values from a query |
| [Table](/charts/table/) | Detailed rows and columns |
| [Transpose table](/charts/table-transpose/) | A table with rows and columns swapped |
| [Pivot table](/charts/table-pivot/) | Summaries across two dimensions |

You can change a chart's type at any time with the **Type** select in the sidebar.

## Configuring a chart

1. **Add a chart**: click **Add chart** and choose a type.
2. **Give it data**: under **Data source**, choose a published query from the [Query library](/query-library/), or write a **Custom query** in the [query editor](/dashboard-editor/query-editor/).
3. **Map the columns**: in the **Data** tab, choose which columns the chart uses. Sumboard picks columns that fit the chart type, and you can change them.
4. **Style it**: in the **Style** tab, set the title, legend, labels and sorting.

## Column types and formats

Every column has a **Display name** and a **Column Type**. The type decides how values are shown.

| Column Type | Format options |
|---|---|
| **Number** | **Format**: Default, Currency or Percentage. **Compact format** (1.2K instead of 1,200), **Round** with a number of decimals, **Thousands separator**. For Currency, also the currency symbol. |
| **Date/Time** | Show the date, the time or both, each as **Short**, **Medium**, **Long** or **Full**. |
| **Duration** | **Style**: Narrow, Short or Long, for example "3s", "3 sec" or "3 seconds". |
| **Text** | Shown as it is. |

Defaults for currency, decimals, locale and date formats come from your [Workspace settings](/administration/). A dashboard can override them in its [settings](/dashboard-editor/configuration/#localisation), and an embed can set them per viewer in the [token](/embedding/localization/).

## Filters

A chart reacts to a dashboard filter when its query references the filter, for example `WHERE {created_at:time_range}`. See [Filters in queries](/dashboard-editor/query-editor/#filters-in-queries).

## Query examples

**SQL**

```sql
SELECT
  {t.created_at:aggregation} AS period,
  COUNT(*) AS orders,
  SUM(t.amount) / 100 AS total_amount
FROM orders o
INNER JOIN transactions t ON t.order_id = o.id
WHERE {t.created_at:time_range}
GROUP BY 1
ORDER BY 1
```

**REST API**

```
https://api.example.com/v1/analytics/{:customer}/sales?{aggregation:aggregation}&{time_range:time_range}
```

See [API data source connection](/data-sources/api-connection/) for the response format your API has to return.

:::info
A placeholder only works for a filter that exists in the workspace **Filters** section.
:::

## Options on every chart

- **Chart title** and **Hide border**, in the **Style** tab.
- **Display options**: **Hide on desktop** and **Hide on PDF**. See [Layouts](/layouts/).
- **Duplicate** and **Delete**, from the chart's actions on the dashboard.

## For viewers

Viewers can export every chart to Excel, CSV or an image from its menu. See [Exports and reports](/customer-facing/reports/).
