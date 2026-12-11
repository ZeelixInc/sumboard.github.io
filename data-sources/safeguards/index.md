# Safeguards

A safeguard is a condition that Sumboard adds to every query that reads a protected table. The usual case is a tenant filter: each customer may only see the rows that belong to them.

You define the rule once on the data source. Nobody has to remember to add it to each query, so a single forgotten `WHERE` cannot expose one customer's data to another.

Safeguards are available for SQL data sources: PostgreSQL, MySQL, Microsoft SQL Server and MariaDB.

## Create a safeguard

Open **Data Sources**, open the menu of a data source and choose **Safeguards**. Add a safeguard and fill in:

- **Name**: a unique name on this data source.
- **Enforcement**:
  - **Mandatory** (default): always applied. Query authors cannot turn it off, and a query that cannot be combined with it is blocked.
  - **Optional**: applied by default. An editor can turn it off for a single query.
- **Description** (optional).
- **Protected tables**: **All** tables, only the tables you **Include**, or all tables except the ones you **Exclude**.
- **Conditions**: one or more conditions, combined with `AND`. Write them without `WHERE`, using [filter placeholders](/dashboard-editor/query-editor/#filters-in-queries).

A typical condition limits a table to the customer in the embed token:

```sql
{customer_id:customer}
```

Here `customer` is a [token filter](/filters/external/). Its value comes from the token your back-end signs, so the viewer cannot change it. See [Embed with a static token parameter](/embedding/static-token/).

A data source can have several safeguards, and you can reorder them. Every change creates a new revision; saved queries pick it up the next time they run.

## How safeguards are enforced

When a query runs, Sumboard adds the conditions of every matching safeguard on the server before the query is sent to your database. This applies to:

- custom chart queries
- reusable queries from the [Query library](/query-library/), including queries that reference other queries with `rq.`
- queries written by AI

The query editor shows the SQL that was actually run, with the safeguards applied.

## When a safeguard cannot be applied

A query that is covered by a mandatory safeguard does not run if the safeguard cannot be applied. The chart shows an error instead of data. This happens when:

- Sumboard cannot safely add the condition to the query, for example because the query cannot be parsed.
- The value for the condition is missing, for example the token has no `customer` value.

### Empty values

By default, a missing or empty value blocks the query. If some users are allowed to see all rows, turn on **Empty value means no restriction**. The safeguard is then skipped only when the value is an explicitly empty list (`[]`) that comes from the token or from a locked filter. A value typed by a viewer never lifts the restriction.

## Safeguards and AI

When AI writes a query, for example in an [Analytics portal](/customer-facing/portals/), the same rules apply: the query has to be a single read-only `SELECT`, and the tenant conditions are added by Sumboard on the server, never by the AI model. AI can only build charts on data sources that have at least one mandatory safeguard.
