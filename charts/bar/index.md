# Bar charts

![Bar chart](bar.jpg)

Bar charts compare values across categories. Sumboard has three bar chart types, and you can switch between them at any time from the **Type** select in the chart sidebar:

- **Bar Chart**: one bar per category, for one or more measures.
- **Grouped bar**: bars split by a second dimension, shown side by side.
- **Stacked bar**: bars split by a second dimension, stacked on top of each other.

## Data tab

- **X-axis**: the column with the categories or dates.
- **Y-axis**: the column with the values. Use **Add axis** to show more than one measure.
- **Group by**: the column that splits each bar into groups. Choosing a **Group by** column on a Bar Chart turns it into a Grouped bar; clearing it turns it back.
- **Line**: draws a line over the bars, for example a target or a trend. See [Line on a bar chart](#line-on-a-bar-chart).

For each column you can set a **Display name**, the **Column Type** and its format. See [column types and formats](/charts/#column-types-and-formats).

**Skip compare** excludes a column from the comparison period when viewers use [Compare with](/customer-facing/compare/).

## Style tab

- **Chart title** and **Hide border**.
- **Orientation**: **Vertical** or **Horizontal**.
- **Default sort**: the column to sort by and the order, **Ascending** or **Descending**.
- **Data labels**: show the value on each bar, with a **Position** (**Inside** or **Outside**) and a **Background** (**None** or **Filled**).
- **Grid lines**: both directions, horizontal only, or none.
- **Legend position** (**Top**, **Bottom**, **Left**, **Right**) and **Legend alignment**.
- **Show totals**: shows a total for each series in the legend. Choose the **Aggregation** (**Sum**, **Avg** or **Count**) and the **Total chip size** (**Small** or **Large**).

## Stacked bar options

Stacked bars have a few extra settings:

- **Stack totals**: shows the total above each stack. Totals update when a viewer filters the dashboard or hides a series.
- **100% stacked**: shows every stack as 100%, to compare proportions.
- **Data labels** get a **Content** setting: **Value**, **Percent** or **Both**. The original values stay in the tooltip.

## Line on a bar chart

Use **Line** in the Data tab to draw one of your numeric measures as a line on top of the bars.

- **Shows**: **Values**, **Rolling average** or **Cumulative total**. For a rolling average, **Window** sets how many points are averaged (2 to 365, 3 by default).
- **Use the bars' axis**: turn it off to give the line its own axis on the right. The second axis has its own **Axis title** and **Format**.

## Aggregation

Grouped bar charts have an **Aggregation** dropdown on the chart card: **None**, **Sum**, **Average**, **Min**, **Max**, **Count** or **Count distinct**. It controls how values are combined when several rows fall into the same bar.

## Compare with

Every bar type supports [Compare with](/customer-facing/compare/). The current and the comparison period are shown side by side, with the difference in the tooltip.
