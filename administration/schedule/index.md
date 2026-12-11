# Schedule settings

Normally a [schedule](/customer-facing/schedules/) sends its report at fixed times. The **Schedule** page turns on a second kind: a schedule that is sent when your own system triggers it. Use it when a report only makes sense after something has happened on your side, for example after a nightly import, a month-end close or a finished production run.

## Turn on the custom schedule type

1. Open **Settings > Schedule**.
2. Tick **Enable custom schedule type in Schedule form**.
3. Enter a **Title**. This is the name your viewers see as a send method when they create a schedule. Use words from your own product, such as "After the daily import". The default is "Custom (API)".
4. Optionally add a **Description** that explains to viewers when this report is sent.

A dashboard can follow this workspace setting or override it, with its own title and description in each language. See **Custom schedule type** in the [dashboard settings](/dashboard-editor/configuration/#custom-schedule-type).

## How it works for viewers

When a viewer creates a schedule, they choose your custom type as the **Send method** instead of fixed times. They still set the recipients, subject, message and file formats. The schedule is saved and waits for your trigger.

## Trigger a schedule from your system

Send a `POST` request for the schedule you want to send:

```
POST https://app.sumboard.io/api/schedules/v1/public/custom-triggers/<scheduleId>/send
Content-Type: application/json
Authorization: Bearer <token>
```

- `<token>` is a Sumboard token signed by your back-end for the same embed, the kind you already create for the dashboard. See [Back-end setup](/embedding/backend/).
- `<scheduleId>` is the ID of the schedule. To get the custom schedules that exist, send a `GET` request with the same authorisation to:

```
GET https://app.sumboard.io/api/schedules/v1/public/custom-triggers/company
```

The body of the `POST` request can carry filter values for this run: a JSON object in the same format as `params` in the token, see [Embed with a static token parameter](/embedding/static-token/). The body can also be empty.

Filters saved with the schedule and values in the token take priority over the values in the body.

When the email has been handed over for sending, the response is:

```json
{ "status": 201, "message": "Mail sent" }
```

## Requirements

- **Allow schedules** has to be on for the embed or share link. See [Sharing and embedding](/dashboard-editor/sharing/).
- Whether scheduled emails are available depends on your plan.
