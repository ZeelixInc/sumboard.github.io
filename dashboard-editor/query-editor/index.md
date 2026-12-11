# Query editor

Every chart gets its data from a query. In the query editor you write that query: SQL for a database, or a URL for a REST API data source.

![query editor](query.jpg)

To open it, select a chart, set **Query type** to **Custom query** in the sidebar and edit the query. To use a published query from the [Query library](/query-library/) instead, set **Query type** to **Query library**.

## Running a query

- **Run Query** (`Ctrl/Cmd + Enter`): runs the query and shows a preview of the result. While it runs, the button becomes **Cancel**.
- **Save** (`Ctrl/Cmd + S`): saves the query and applies the data to the chart.
- **Format** (`Shift + Alt + F`): formats your SQL.

The preview shows the first rows of the result, 100 by default. You can change this limit in [Workspace settings](/administration/).

:::warning
Running a query sends it to your database. To reduce the load from dashboards that are opened often, turn on [caching](/dashboard-editor/caching/).
:::

## Tools in the editor

- **Data source**: choose which connection the query runs on.
- **Schema browser**: for SQL data sources, a tree of your schemas, tables and columns with their types.
- **Raw query**: shows the SQL that Sumboard actually sent to your database, with filter values and [safeguards](/data-sources/safeguards/) applied.
- **Safeguards**: the shield icon shows which safeguards apply to this query. If the query is blocked by a mandatory safeguard, it cannot be run until the problem is fixed.
- **Add as reusable query**: creates a draft in the [Query library](/query-library/) from this query.

## Filters in queries

Filters make a dashboard interactive. A filter only affects a chart when the chart's query references it with a placeholder. Filters are created in the workspace **Filters** section; see [Filtering](/filters/).

![filters](filters.jpg)

To insert a filter, type `@` and pick it from the list, or type a column name followed by `=` and pick the filter.

### Column conditions

`{column:filterKey}` writes the whole condition for a column. What it becomes depends on the filter type.

**Time range filter.** The placeholder becomes a date condition on the column:

```sql
SELECT id, created_at, amount
FROM orders
WHERE {created_at:time_range}
```

**Aggregation filter.** The placeholder groups a date column by the interval the viewer picks (hour, day, week, month, quarter or year). Use it in the `SELECT` list:

```sql
SELECT
  {created_at:aggregation} AS period,
  SUM(amount) AS revenue
FROM orders
WHERE {created_at:time_range}
GROUP BY 1
ORDER BY 1
```

**Custom, external and token filters.** The placeholder becomes `column = value`, or `column IN (...)` when the filter has several values:

```sql
SELECT *
FROM orders
WHERE {country:country}
  AND {customer_id:customer}
```

When a filter has no value, its condition becomes `1=1`, so the query still runs and that filter does not restrict the result.

### Values only

`{:filterKey}` inserts just the value of a filter, so you can write the condition yourself:

```sql
WHERE amount >= {:min_amount}
```

For a time range filter, `{:time_range.from}` and `{:time_range.to}` give the start and the end of the range. When a filter has no value, `{:filterKey}` becomes `NULL`.

`{:time_zone}` inserts the time zone of the dashboard.

Filter values are always passed to your database as parameters, never pasted into the SQL text.

### API queries

For a REST API data source the query is a URL, and the placeholders become query parameters. See [API data source connection](/data-sources/api-connection/#writing-an-api-query).

## Reusable queries in a custom query

Reference a published query from the Query library with `rq.` and its key, and add your own filters or joins on top:

```sql
SELECT * FROM rq.active_customers WHERE {signup_date:time_range}
```

See [Build on a reusable query](/query-library/#build-on-a-reusable-query).

## Errors

If the query fails, the error from your database is shown below the results. **Raw query** shows the SQL that was sent, which helps to find the problem.

## Ask AI

The **Ask AI** button opens an assistant that helps you write and refine SQL, with an **Insert to editor** button on its suggestions. See [AI in Sumboard](/ai/) for availability.
