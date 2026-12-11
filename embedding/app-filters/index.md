# Embed dashboards with your application filters

Your application can set the filters of an embedded dashboard from its own code: when the dashboard loads, and at any time afterwards. Use this to connect the dashboard to controls you already have, such as a date picker or an account switcher in your own UI.

The filters you set have to exist in Sumboard and be used in the dashboard's queries. The key of each filter in your code is the **Filter key** from the **Filters** section of the Editor. See [Filtering](/filters/).

The enums and types on this page come from the `@sumboard/types` package.

## Filter structure

Every filter you send has the same shape:

```ts
{
  type: FilterType;
  place: FilterPlace;
  values: { value: unknown; label?: string }[];
  name?: string;
  order?: number;
}
```

- **type**: the type of the filter. See [Filter types](#filter-types).
- **place**: where the filter is controlled from. See [FilterPlace](#filterplace).
- **values**: a list of values. The first entry is the filter's value. For a time range, further entries are the periods to compare with.
- **name** (optional): the name shown in the filter bar.
- **order** (optional): the position of the filter in the filter bar.

Each value can have a `label`, the text shown for it in the filter bar and in exports.

## `FilterPlace`

```ts
export enum FilterPlace {
  Apps = 'apps',
  Extern = 'extern',
  Token = 'token',
}
```

- `FilterPlace.Apps`: the filter is shown in the filter bar above the charts. Viewers can change it there, and you can change it through the SDK or the token.
- `FilterPlace.Extern`: the filter has no control inside the dashboard. You change it through the SDK or the token.
- `FilterPlace.Token`: the filter is set in the token by your back-end and can only be changed there. See [Embed with a static token parameter](/embedding/static-token/).

## Filter types

```ts
export enum FilterType {
  TimeRange = 'time_range',
  Aggregation = 'aggregation',
  Select = 'select',
  Unknown = 'unknown',
}
```

| `FilterType` | Filter in the Editor |
|---|---|
| `TimeRange` | Time range filter |
| `Aggregation` | Aggregation filter |
| `Select` | Custom filter |
| `Unknown` | External filter and Token filter |

## Time range filter (`FilterType.TimeRange`)

The value is either a relative range or an absolute range.

```ts
export enum CustomRange {
  Today = 'today',
  Yesterday = 'yesterday',
  LastWeek = 'lastWeek',
  LastMonth = 'lastMonth',
  Last7Days = 'last7Days',
  Last30Days = 'last30Days',
}

// a relative range
{ relative: CustomRange.Last30Days }

// an absolute range; from and to are Date objects or date strings
{ from: '2026-01-01T00:00:00Z', to: '2026-03-31T23:59:59Z' }

// open-ended ranges
{ from: '2026-01-01T00:00:00Z' }
{ to: '2026-03-31T23:59:59Z' }
```

:::warning Changed format
Older versions of this page described time ranges as a string, `from~to`. The current SDK uses the object form shown above.
:::

## Aggregation filter (`FilterType.Aggregation`)

The value is one of the intervals in `DateFormat`:

```ts
export enum DateFormat {
  Hour = 'hour',
  Day = 'day',
  Week = 'week',
  Month = 'month',
  Quarter = 'quarter',
  Year = 'year',
}
```

## Custom filter (`FilterType.Select`)

The value is a list of the selected options, strings or numbers:

```ts
{ value: ['FR', 'DE'], label: 'France, Germany' }
```

Instead of a list you can pass `'all'`, `'first'` or `'none'` to select every option, the first option or nothing.

## External filter (`FilterType.Unknown`)

An external filter accepts any value your queries can use, usually a string, a number or a list:

```ts
{ value: 'open' }
```

Use it with `FilterPlace.Extern` when your application controls the value, or with `FilterPlace.Token` when your back-end sets it.

## Set filters when the dashboard loads

Pass a `filters` object to `init`. Each key is a filter key:

```ts
import { Sumboard } from '@sumboard/sdk';
import { CustomRange, DateFormat, FilterPlace, FilterType } from '@sumboard/types';

const sumboard = new Sumboard();

const filters = {
  aggregation: {
    type: FilterType.Aggregation,
    place: FilterPlace.Apps,
    values: [{ value: DateFormat.Month, label: 'Month' }],
  },
  time_range: {
    type: FilterType.TimeRange,
    place: FilterPlace.Apps,
    values: [{ value: { relative: CustomRange.Last30Days }, label: 'Last 30 days' }],
  },
  country: {
    type: FilterType.Select,
    place: FilterPlace.Apps,
    values: [{ value: ['FR', 'DE'], label: 'France, Germany' }],
  },
};

fetch('https://your-backend.com/api/token')
  .then((response) => response.json())
  .then(({ token }) => sumboard.init({ token, filters, dashboardId: '<DASHBOARD_ID>' }));
```

Replace `https://your-backend.com/api/token` with your token endpoint and `<DASHBOARD_ID>` with the ID of the dashboard.

## Change filters after the dashboard has loaded

Call `changeFilters` with the filters you want to change. Filters you leave out keep their value.

```ts
document.getElementById('aggregation').onchange = ({ target }) => {
  const value = target.value; // 'day', 'week', 'month', ...

  sumboard.changeFilters({
    aggregation: {
      type: FilterType.Aggregation,
      place: FilterPlace.Extern,
      values: [{ value }],
    },
  });
};
```

Here the dashboard's aggregation follows a select element in your own page. `changeFilters` can change one filter or several at once.

## Good to know

- A value set in the token always wins over a value sent through the SDK. Use the token for anything the viewer must not be able to change.
- **Allow filters** has to be on for the embed. When it is off, Sumboard ignores filter values sent from the page, and the dashboard uses only the values in the token and the filters' defaults.
- In an embedded [portal](/embedding/portal/), the filters you pass apply to the dashboards the viewer opens.
