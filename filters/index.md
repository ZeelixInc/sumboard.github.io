# Introduction

Filters let the people who view a dashboard focus on the data they need, and they are also how an embedded dashboard shows each customer only their own data.

Filters are created once for the workspace, in the **Filters** section of the top navigation, and can then be used in any dashboard.

## How a filter works

A filter has three parts:

- a **Filter name**, shown in the filter bar of the dashboard
- a **Filter key**, the name you use in queries
- a **type**, which decides what the filter looks like and what values it has

A chart reacts to a filter when its query references the filter key, for example `WHERE {created_at:time_range}`. See [Filters in queries](/dashboard-editor/query-editor/#filters-in-queries).

## Filter types

When you click **Add a filter**, you choose one of five types:

| Type | What viewers see | Where the value comes from |
|---|---|---|
| **Time range filter** | A calendar | The viewer picks a range |
| **Aggregation filter** | A dropdown: hour, day, week, month, quarter, year | The viewer picks an interval |
| **Custom filter** | A dropdown with your values | The viewer picks from the result of a query you write |
| **External filter** | Nothing inside the dashboard | Your application sets it through the SDK |
| **Token filter** | Nothing | Your back-end sets it in the embed token |

- [Default filters](/filters/default/): time range and aggregation.
- [Custom filters](/filters/custom/): dropdowns filled by a query.
- [External and token filters](/filters/external/): filters controlled by your application.

## Which value a filter gets

A filter can receive a value from several places. Sumboard uses the first one that is set, in this order:

1. the embed token signed by your back-end
2. a value locked on the share link
3. the viewer's selection
4. the filter's default value

Values from the token always win. This is what makes token filters safe to use for separating customers; see [Safeguards](/data-sources/safeguards/).

## Editing and deleting filters

Changing a filter's name or default value applies to every dashboard that uses it. The filter key ties the filter to your queries, so decide on it before you start using the filter.
