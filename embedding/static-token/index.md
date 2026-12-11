# Embed dashboard with a static token parameter

Use this method when many customers use the same dashboard and each of them must see only their own data. Your back-end puts the customer's identity into the token, and the dashboard's queries filter on it. The viewer cannot see or change the value.

## 1. Create a token filter

In the Editor, open **Filters**, click **Add a filter** and create a filter of type **Token filter**. Give it a key, for example `customer`. See [External and token filters](/filters/external/).

## 2. Use it in your queries

Reference the filter wherever the data has to be limited to the customer:

```sql
SELECT order_date, amount
FROM orders
WHERE {customer_id:customer}
  AND {order_date:time_range}
```

:::tip
Instead of adding this condition to every query by hand, define it once as a [safeguard](/data-sources/safeguards/) on the data source. Sumboard then adds it to every query on the protected tables, and blocks a query when the value is missing.
:::

## 3. Put the value in the token

Add the value under `params` when your back-end signs the token. Each key in `params` is a filter key, and its value is a list of filter values:

```js
import { sign } from 'jsonwebtoken';

const st = '<DASHBOARD_SHARED_TOKEN>';
const companySecretKey = '<COMPANY_SECRET_KEY>';

const params = {
  customer: [{ value: 'customer-42', label: 'Acme Inc.' }],
};

const token = sign({ st, params }, companySecretKey, { expiresIn: '1h' });
```

- `value` is what the query receives. Take it from your own session or database, never from a value the browser sends.
- `label` is optional. It is the text shown for this value in the filter bar and in exports.

With TypeScript, the types come from `@sumboard/types`:

```ts
import { FiltersValues, FilterUnknown } from '@sumboard/types';

const customer: FilterUnknown['values'] = [{ value: 'customer-42', label: 'Acme Inc.' }];

const params: FiltersValues = { customer };
```

When the dashboard is loaded with this token, the `customer` filter is applied to every query that references it.

## Good to know

- Values in the token take priority over everything else. A viewer's selection, a value sent through the SDK or a filter's default cannot replace them.
- You can put any filter in `params`, not only token filters. A time range or custom filter set in the token is fixed for that viewer.
- [Scheduled reports](/customer-facing/schedules/) belong to the token parameters they were created with. A viewer only sees the schedules created with the same `params`.

:::warning
The token is signed, not encrypted: anyone who has it can read its contents. Put identifiers in `params`, not secrets, and give the token an expiry.
:::
