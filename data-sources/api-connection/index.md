# API data source connection

![Api data connection](api.jpg)

With a REST API data source, charts get their data from your own API instead of a database. Each chart's query is a URL, and your API returns the rows as JSON.

## Add an API connection

Open **Data Sources**, click **Connect data source** and choose **Rest API**. Fill in:

- **Connection name**
- **Refresh token URL**: an endpoint of your API that exchanges the refresh token for an access token
- **Refresh token**: a long-lived token (a JWT) that Sumboard stores encrypted

Click **Test connection**. Sumboard asks your API for an access token and reports whether it worked.

## How Sumboard authenticates

1. Sumboard sends a `POST` request to the refresh token URL with this JSON body:

```json
{ "refreshToken": "<your refresh token>" }
```

2. Your API answers with an access token:

```json
{ "token": "<access token>" }
```

3. Sumboard sends the access token with every data request, in the `Authorization: Bearer <access token>` header.

Sumboard reuses the access token until your API answers with `401`. It then asks for a new one and retries the request once.

## Allow the Sumboard domains

Add these domains to the CORS policy of your API:

```
sumboard.io
app.sumboard.io
editor.sumboard.io
```

## Writing an API query

The query of a chart is the full URL of an endpoint. Sumboard calls it with a `GET` request. Use placeholders to pass the dashboard's filter values:

```
https://api.example.com/v1/analytics/{:customer}/sales?{period:aggregation}&{range:time_range}
```

- `{name:filterKey}` adds the query parameter `name=<value of the filter>`. If the filter has no value, the parameter is left out.
- `{:filterKey}` inserts the value itself, for example in the path.

See [Filters in queries](/dashboard-editor/query-editor/#filters-in-queries) for the filter keys.

## Response format

Your API must return either a JSON array of rows:

```json
[
  { "month": "2026-01", "revenue": 1200 },
  { "month": "2026-02", "revenue": 1450 }
]
```

or an object with the rows in `data`. In this form you can also return display labels for filter values in `filters`:

```json
{
  "data": [
    { "month": "2026-01", "revenue": 1200 },
    { "month": "2026-02", "revenue": 1450 }
  ],
  "filters": {
    "customer": "Acme Inc."
  }
}
```

## Limits

- Each request to your API can take up to 60 seconds.
- [Safeguards](/data-sources/safeguards/) and `rq.` references to [reusable queries](/query-library/) work with SQL data sources only. For an API source, apply the customer's restrictions in your API, using the values Sumboard passes from the token.
