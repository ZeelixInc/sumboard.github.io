# Dashboard localization

An embedded dashboard can be shown in each viewer's own language, time zone and number format. Your back-end sets these in the token, under `config`, so the same dashboard can look right for a customer in Paris and a customer in New York.

## Set the localisation in the token

```ts
import { sign } from 'jsonwebtoken';

const st = '<DASHBOARD_SHARED_TOKEN>';
const companySecretKey = '<COMPANY_SECRET_KEY>';

const config = {
  language: 'fr',
  timezone: 'Europe/Paris',
  locale: 'fr-FR',
  columns: {
    currency: { locale: 'fr-FR' },
    number: { locale: 'fr-FR' },
    date: { locale: 'fr-FR' },
  },
};

const token = sign({ st, config }, companySecretKey, { expiresIn: '1h' });
```

## `config` options

All options are optional.

- `language`: the language of the dashboard's texts, for example `'fr'`. The dashboard needs a translation in this language; see [Localization](/dashboard-editor/localization/).
- `timezone`: the time zone dates and times are shown in, as an IANA name such as `'Europe/Paris'`.
- `locale`: the locale used to format numbers, currencies and dates, for example `'fr-FR'`.
- `columns`: a locale for one kind of column, if it should differ from `locale`:
  - `currency`: `{ locale: string }` for currency columns
  - `number`: `{ locale: string }` for number columns
  - `date`: `{ locale: string }` for date columns

## Which setting wins

Localisation is set at three levels. From general to specific:

1. the workspace defaults, in [Workspace settings](/administration/)
2. the dashboard, under **Localisation** in the [dashboard settings](/dashboard-editor/configuration/#localisation)
3. the viewer: the token `config` for an embed, or **Override localisation** on a share link

A more specific setting replaces a more general one, and anything you leave out falls back to the level above.

## Portals

The same `config` works in the token of an [embedded portal](/embedding/portal/). `language` also sets the language of the portal's navigation.
