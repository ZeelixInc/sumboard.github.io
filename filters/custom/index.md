# Custom filters

A custom filter is a dropdown whose options come from your own data: countries, product categories, sales reps, stores. You write a query that returns the options, and viewers pick one or several.

## Create a custom filter

Open **Filters** and click **Add a filter**.

![Custom filter](custom-filter.jpg)

Fill in:

- **Filter name**: the title shown in the filter bar.
- **Filter type**: **Custom filter**.
- **Filter key**: the name used in queries, for example `country`.
- **Single select**: turn it on if viewers may pick only one value. By default they can pick several.
- **Data source**: the connection the options are queried from. It starts on your default data source.
- **Query**: a query that returns the options. Click **Run** to see them.
- **Default value**: the selection the filter has when a dashboard opens. Pick specific values from the query result, or use **All**, **First** or **None**.

## Use it in a chart

Reference the filter key in the chart's query:

```sql
SELECT country, SUM(amount) AS revenue
FROM orders
WHERE {country:country}
GROUP BY country
```

With several values selected, the condition becomes `country IN (...)`. With nothing selected it does not restrict the result.

## Options that depend on another filter

The query of a custom filter can itself use token filters and other custom filters. This gives you:

- **Options per customer.** Use a [token filter](/filters/external/) in the query, so each customer only sees their own options:

```sql
SELECT DISTINCT store_name FROM stores WHERE {customer_id:customer}
```

- **Dependent dropdowns.** Use another custom filter in the query, so that picking a country limits the list of cities:

```sql
SELECT DISTINCT city FROM stores WHERE {country:country}
```

When a filter's options depend on other filters, its default value is **All**, **First** or **None**, because the actual options are only known when the dashboard loads.
