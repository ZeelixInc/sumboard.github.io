# Build your dashboard

In the dashboard editor you add charts, give each chart a query, and arrange the result. This page walks through one chart from start to finish.

## Add a chart

Click **Add chart** in the top bar and choose a chart type. The chart is added to the dashboard, where you can drag and resize it.

![Add a chart](add_a_chart.jpg)

## Choose where the data comes from

Select the chart to open its sidebar. Under **Data source**, choose the **Query type**:

- **Query library**: use a query that your team has already published. The chart uses that query as it is. See the [Query library](/query-library/).
- **Custom query**: write a query for this chart.

![Choose data](choose-data.jpg)

## Write a query

For a custom query, open the query editor, choose the data source and write your SQL (or an API URL for a REST API source). Click **Run Query** or press `Ctrl/Cmd + Enter`.

![Working with query editor](query-data.jpg)

The results table shows a preview of the first rows (100 by default). When the result looks right, click **Save** or press `Ctrl/Cmd + S`.

To make the chart react to dashboard filters, add filter placeholders such as `{created_at:time_range}` to the query. See the [Query editor](/dashboard-editor/query-editor/).

## Configure the chart

Back in the sidebar, the **Data** tab maps your columns to the chart (axes, values, formats) and the **Style** tab controls how it looks (title, legend, labels, sorting).

![Chart config](chart-config.jpg)

See [Chart configuration](/dashboard-editor/chart-configs/) and the page of each [chart type](/charts/).

## Publish

Your changes are saved as a draft. Viewers keep seeing the last published version until you click **Publish**. See [Versioning](/versioning/).

## Next step

[Share or embed](/getting-started/share-embed/) your dashboard.
