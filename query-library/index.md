# Query library

The Query library is where your team keeps the queries it trusts. You write a query once, review it and publish it. Charts, other queries and AI can then build on it, so a metric such as "active customers" means the same thing everywhere.

Open it from **Query library** in the top navigation.

## Browse the library

- Organise queries in **folders**. Drag a query to move it to another folder.
- **Search** by name or description.
- Each query shows its status:
  - **Draft**: not published yet.
  - **Published**: the published version is up to date.
  - **Unpublished changes**: the query was edited after its last publish.
  - **Archived**: hidden from new charts, kept for the charts that already use it.
- **Used by N charts** and **Used by N queries** show where a query is in use.

## Create a reusable query

Click **New query** and fill in:

- **Name**
- **Key**: a short identifier in lowercase letters, digits and underscores, for example `active_customers`. Other queries use it to reference this one. It cannot be changed later.
- **Description** (optional)
- **Data source**: locked after the first publish.

Write the query in the editor and click **Run** to preview the result. You can use [filter placeholders](/dashboard-editor/query-editor/#filters-in-queries), as in any chart query.

The editor has these tabs:

- **Reusable Query SQL**: the query you wrote.
- **Executed SQL**: the exact SQL that runs on your database, after [safeguards](/data-sources/safeguards/) are applied.
- **Changes**: what changed since the last published version.

A reusable query has to be a single read-only `SELECT` (it may start with `WITH`). Statements that change data are not allowed.

You can also start from an existing chart: in the chart's query editor, click **Add as reusable query**.

## Publish

A draft is only visible in the library. Click **Review & publish** to make it available to charts. Before publishing, Sumboard:

- runs the query to check that it works
- shows which columns were added or removed
- shows the SQL changes
- shows which safeguards are applied
- lists the charts and queries that use this query

Add an optional **change note** and publish. Every publish creates a new version.

If a mandatory safeguard cannot be applied to the query, Sumboard blocks running and publishing it and tells you why.

## Versions

Charts are pinned to the version they were built on. Publishing a new version does not change any dashboard by itself: each chart shows that an update is available, and someone chooses to update it.

You can view older versions of a query and restore one.

## Use a reusable query in a chart

In the chart sidebar, under **Data source**, set **Query type** to **Query library** and pick a query and a version. The chart uses the query as it is.

When several charts on a dashboard use the same query, Sumboard runs it once and uses the result for all of them.

## Build on a reusable query

To add your own filters, sorting or joins on top of a published query, reference it in SQL with `rq.` and its key:

```sql
SELECT region, SUM(revenue) AS revenue
FROM rq.sales_by_day
WHERE {day:time_range}
GROUP BY region
```

- `rq.<key>` uses the latest published version.
- `rq.<key>@<n>` pins version `n`, for example `rq.sales_by_day@3`.

The editor suggests queries after you type `rq.` and versions after `@`.

References work in a chart's custom query and inside other reusable queries, so you can define shared logic once and build several queries on it. The rules:

- The referenced query has to be published and not archived.
- Both queries have to use the same data source.
- References can be nested up to five levels deep, and cannot form a loop.
- `rq.` references work with SQL data sources only.

Safeguards also apply to the SQL of the referenced queries.

## Archive or delete

A query that is in use cannot be deleted. Archive it instead: existing charts keep working, and it is no longer offered for new charts. A draft that was never published can be deleted.
