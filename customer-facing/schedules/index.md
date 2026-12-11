# Schedules

With schedules, viewers get a dashboard by email at regular times, as PDF, Excel or image. They set it up once and the report arrives without anyone opening the dashboard.

:::info
Viewers can use schedules when **Allow schedules** is turned on for the share link or embed they use. See [Sharing and embedding](/dashboard-editor/sharing/).
:::

## Creating a schedule

Viewers open the menu in the top-right corner of the dashboard and choose **Schedules**. The list shows their existing schedules, which they can edit or delete.

![Creating a scheduled list](schedules-list.jpg)

A new schedule has these settings:

- **To**: one or more email addresses.
- **Subject** and **Message**: the subject and text of the email. Both can contain variables, see below.
- **Attach files**: **Excel**, **PDF** or **Image**, at least one.
- **Send method**: **Schedule** sends at fixed times. If the [custom schedule type](#custom-schedule-type) is turned on, there is a second option.
- **Frequency**:
  - **Daily**
  - **Weekly**: on the days of the week you pick.
  - **Monthly**: on the days of the month you pick, including "last day of the month" and options such as "last Friday of the month".
  - **Yearly**: in the months and on the days you pick.
- **Time**: the time of day, in steps of 15 minutes, in the viewer's own time zone.
- **Filters**: send the report with the filters currently selected, or with the dashboard's default filters.

**Send test email** sends the report once, right away, so the viewer can check it before saving.

A dashboard can have any number of schedules, each with its own settings.

## Variables in the subject and message

| Variable | Replaced with |
|---|---|
| <code v-pre>{{dashboardName}}</code> | The name of the dashboard |
| <code v-pre>{{time_range}}</code> | The time range of the report |
| <code v-pre>{{aggregation}}</code> | The selected aggregation |
| <code v-pre>{{filterCount}}</code> | The number of applied filters |
| <code v-pre>{{generatedDate}}</code> | The date and time the report was generated |

A relative time range such as "Last 30 days" is worked out again every time the report is sent.

## Who sees which schedules

In an embedded dashboard, schedules belong to the token parameters they were created with. A viewer sees and manages only the schedules created with the same `params`, so one customer never sees another customer's schedules. See [Embed with a static token parameter](/embedding/static-token/).

Recipients do not need to log in to receive a report.

## Unsubscribing

Every email has an unsubscribe link. A recipient who unsubscribes is removed from that schedule, and a schedule with no recipients left is deleted. By default the link leads to a Sumboard page; you can send people to your own page instead, see [Notifications](/administration/notifications/).

## Custom schedule type

Besides fixed times, a schedule can be sent when your own system says so, for example right after your nightly import has finished.

Turn this on in [Schedule settings](/administration/schedule/), where you also give the option the name your viewers see. Viewers then choose it as the **Send method** when they create a schedule, and your system triggers the email with an API call.

## Email sender

Emails are sent from a Sumboard address unless you have set up your own sender. See [Notifications](/administration/notifications/).

:::info
Whether scheduled emails are available, and how many you can send per month, depends on your plan.
:::
