# Number chart

![Number chart](number.jpg)

The Number chart shows a single value. Use it for key metrics and KPIs.

## Data tab

- **Column**: the column with the value to show.
- **Display name**, **Column Type** and format. See [column types and formats](/charts/#column-types-and-formats).
- **Alignment**: left, centre or right.
- **Skip compare**: never show a comparison for this value.

If your query returns more than one row, use the **Aggregation** dropdown on the chart card to combine them: **None**, **Sum**, **Average**, **Min**, **Max**, **Count** or **Count distinct**.

## Style tab

- **Chart title** and **Hide border**.
- **Compare with**: shows the difference between the current value and an earlier period.
  - **Same as calendar** (default): follows the comparison the viewer picks in the time range filter.
  - **Preceding period**
  - **Preceding period (match day of week)**
  - **Same period last year**
  - **Same period last year (match day of week)**

The comparison needs a time range filter in the chart's query. Without one, there is no period to compare with. See [Compare with](/customer-facing/compare/).
