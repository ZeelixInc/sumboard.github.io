# Compare

Compare shows how a period did against an earlier one: this month against last month, or this quarter against the same quarter last year.

## How viewers use it

Compare is part of the **Time range** filter. In the calendar, the viewer picks a range and then a period to compare with:

- **Preceding period**: the period of the same length right before the selected range.
- **Preceding period (match day of week)**: the same, shifted so that weekdays line up.
- **Same period last year**
- **Same period last year (match day of week)**
- **Custom**: any other range.

![Compare to feature](../../dashboard-editor/filters/filter.jpg)

## What charts show

Once a comparison is selected, the charts on the dashboard show both periods:

- **Bar charts** (simple, grouped, stacked and 100% stacked) show the current and the comparison period side by side, with the difference in the tooltip.
- **Line charts** show a line for each period.
- **Number charts** show the difference from the comparison period.
- **Tables** show the comparison values next to the current ones.
- **Text charts** show an up or down arrow with the difference next to each value.

![Compare in table chart](<compare in table chart.jpg>)

Excel exports include the comparison values as extra columns. CSV exports contain the current period only.

## Setting it up in the Editor

- A chart can only be compared if its query uses a time range filter, for example `WHERE {created_at:time_range}`. Sumboard runs the query once for each period.
- To leave a column out of the comparison, turn on **Skip compare** for it in the chart's **Data** tab.
- A [Number chart](/charts/number/) can always compare with a fixed period, whatever the viewer picks, with its **Compare with** setting.
- To turn comparing off for a dashboard, switch off **Compare with** under **Calendar** in the [dashboard settings](/dashboard-editor/configuration/#calendar).
