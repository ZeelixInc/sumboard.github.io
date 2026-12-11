# External and token filters

External and token filters get their values from your application instead of from the dashboard's filter bar. Use them when your product already knows what the viewer should see.

| | External filter | Token filter |
|---|---|---|
| Who sets the value | Your front-end, through the SDK | Your back-end, in the embed token |
| Can the viewer change it | Yes, through your own controls | No |
| Typical use | Your application has its own filter controls | The customer or user the dashboard is for |

## Adding an external or token filter

Open **Filters** and click **Add a filter**.

![Add a external filter](/filters/default/add_filter.jpg)

Fill in:

- **Filter name**: a descriptive name.
- **Filter type**: **External filter** or **Token filter**.
- **Filter key**: the name used in queries and in your code.
- **Default value**: the value used when your application does not send one.

## Token filters

A token filter is set when your back-end signs the embed token. The viewer cannot see or change it, which makes it the right place for the identity of the customer:

```js
const token = sign({ st, params: { customer: [{ value: 'customer-42' }] } }, companySecretKey);
```

In queries, use it like any other filter:

```sql
WHERE {customer_id:customer}
```

To apply such a condition to every query automatically, define it as a [safeguard](/data-sources/safeguards/) on the data source.

See [Embed with a static token parameter](/embedding/static-token/).

## External filters

An external filter has no control inside the dashboard. Your application shows its own control, a dropdown or a search box for example, and passes the value to the embedded dashboard with the SDK:

```js
sumboard.changeFilters({
  status: {
    type: FilterType.Unknown,
    place: FilterPlace.Extern,
    values: [{ value: 'open' }],
  },
});
```

See [Embed with your application filters](/embedding/app-filters/).

On a share link there is no application to set the value, so external filters are fixed to their default or current value. See [Sharing and embedding](/dashboard-editor/sharing/#link-settings).
