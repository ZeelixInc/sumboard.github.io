# Filters

Filters let viewers explore a dashboard: pick a date range, change the grouping, or narrow the data to certain values. A filter appears on a dashboard when at least one of its charts uses it in a query.

![Time range filter](filter.jpg)

## How filters get onto a dashboard

1. Create the filter once for the workspace, in the **Filters** section. See [Filtering](/filters/).
2. Reference it in a chart's query with a placeholder, for example `WHERE {created_at:time_range}`. See [Filters in queries](/dashboard-editor/query-editor/#filters-in-queries).

The filter then shows in the filter bar at the top of the dashboard and applies to every chart whose query references it. Charts show how many filters apply to them.

## Filter types

- **Time range**: a calendar for picking a date range, with an option to compare it to another period.
- **Aggregation**: groups dates by hour, day, week, month, quarter or year.
- **Custom**: a dropdown with values that come from a query you write.
- **External**: a filter whose control lives in your own application, outside the dashboard.
- **Token**: a value set by your back-end in the embed token, such as the customer's ID. Viewers cannot see or change it.

## Calendar options

The calendar of the time range filter is configured per dashboard, under **Calendar** in the [dashboard settings](/dashboard-editor/configuration/): whether viewers can compare periods, the maximum number of days a range can cover, and whether the time of day is shown.

## Filter names

Each filter has a display name that is shown in the filter bar. Set it when you create the filter. Filter names are translated together with the rest of the dashboard; see [Localization](/dashboard-editor/localization/).

## Filters for viewers

On a share link or an embed you decide whether viewers can use filters at all, and which ones. See [Sharing and embedding](/dashboard-editor/sharing/).
