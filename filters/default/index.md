# Default filters

Time range and aggregation are the two filters almost every dashboard uses. New workspaces already have one of each, with the keys `time_range` and `aggregation`.

## Adding a default filter

Open **Filters** and click **Add a filter**.

![Add a default filter](add_filter.jpg)

Fill in:

- **Filter name**: the title shown in the filter bar.
- **Filter type**: **Time range filter** or **Aggregation filter**.
- **Filter key**: the name used in queries, for example `time_range`.
- **Default value**: the value the filter has when a dashboard opens.

## Time range filter

Viewers pick a date range from a calendar.

**Relative ranges:** Today, Yesterday, Last week, Last month, Last 7 days and Last 30 days. A relative range moves with the calendar: a dashboard set to "Last 30 days" always shows the most recent 30 days.

**Custom range:** any start and end date. The time of day can be included; **Set default time of day** in the filter's settings gives the range a default start and end time.

**Compare:** viewers can compare the range with another period:

- Preceding period
- Preceding period (match day of week)
- Same period last year
- Same period last year (match day of week)
- Custom

See [Compare](/customer-facing/compare/).

In a query, use the filter as a condition on a date column:

```sql
WHERE {created_at:time_range}
```

Per dashboard you can limit how many days a range may cover, turn comparing off, and hide the time of day. See **Calendar** in the [dashboard settings](/dashboard-editor/configuration/#calendar).

## Aggregation filter

Viewers choose how dates are grouped: **Hour**, **Day**, **Week**, **Month**, **Quarter** or **Year**.

In a query, wrap the date column you group by:

```sql
SELECT {created_at:aggregation} AS period, COUNT(*) AS orders
FROM orders
WHERE {created_at:time_range}
GROUP BY 1
ORDER BY 1
```

The same chart then shows orders per day, per week or per month, depending on what the viewer picks.
