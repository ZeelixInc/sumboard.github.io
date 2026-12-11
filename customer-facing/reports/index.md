# Exports and reports

Viewers can download a dashboard or a single chart, or have a dashboard sent by email with [Schedules](/customer-facing/schedules/). Exports use the filters that are applied at that moment.

| | PDF | Excel | CSV | Image |
|---|---|---|---|---|
| Whole dashboard | Yes | Yes | | Yes |
| Single chart | | Yes | Yes | Yes |

Dashboard exports are in the menu of the dashboard, chart exports in the menu of each chart.

## Excel

A dashboard export creates one workbook with a worksheet for each chart, named after the chart. It contains the data, the applied filters and the date it was generated.

![Excel export](excel-demo.jpg)

When the viewer is [comparing periods](/customer-facing/compare/), the comparison values are added as extra columns.

To make Excel files match your brand, upload your own Excel template in the [Export settings](/administration/export/#excel-template).

## CSV

Every chart can be exported to CSV, with up to 50,000 rows. A CSV file contains the current period only, without comparison values.

## PDF

A PDF export follows the dashboard's [PDF view](/layouts/pdf/), so it can have its own chart order, sizes and hidden charts. Tables keep the sort order the viewer has on screen.

The PDF shows the dashboard's title, description and your logo, the applied filters and the date it was generated. Paper size, orientation, font size and logo are set in the [Export settings](/administration/export/#pdf-settings) and can be changed per dashboard.

![PDF export](pdf-export.jpg)

## Image

An image export is a picture of the whole dashboard or of one chart.

![Image export](dashboard.jpg)

## File names

By default a file is named after the dashboard and the date it was generated. You can change the pattern, for example to include the time range, in the [Export settings](/administration/export/#file-name).

:::info
Which export formats are available depends on your plan.
:::
