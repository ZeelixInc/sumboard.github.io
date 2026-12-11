# Caching

Caching stores the results of a dashboard's queries for a short time. When the same chart is opened again with the same filters, Sumboard shows the stored result instead of querying your database again. Dashboards load faster and your database gets fewer queries.

**Caching is off by default.**

## Turn on caching

Open the [dashboard settings](/dashboard-editor/configuration/) and turn on **Use cached results** under **Appearance & performance**. Then set for how many minutes a result is kept. The default is 15 minutes.

## How it works

- The first time a chart is opened, Sumboard runs its query and stores the result.
- Until the time you set has passed, the same chart with the same filters, time zone and dashboard version is served from the cache.
- After that, the next view runs the query again and stores the new result.
- Every combination of filter values is cached separately, so viewers with different filters, and customers with different token values, never share a result.
- Only results of up to 10,000 rows and 10 MB are cached. Larger results are always queried live.

Publishing a new version of the dashboard starts a fresh cache.

:::info
Cached results are the only data from your database that Sumboard stores. They are removed when the cache time expires.
:::

:::info
Whether caching is available depends on your plan.
:::
